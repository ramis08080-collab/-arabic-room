import{b as Ma,g as Qe,c as Ca,p as ms,d as hs,i as ie,f as Tt,h as Zs,s as x,j as _e,a as P,k as we,l as Ge,m as it,e as t,n as L,I as oe,o as ae,r as Me,q as xt,t as Xt,v as Jt,w as Yt,x as kt,y as He,z as Se,A as ea,B as gt,C as vt,D as Ra,E as fs,F as gs,G as vs,H as Na,J as za,K as ja,L as Oa,M as Pa,N as bs,O as ta,P as Zt,Q as Da,R as Ba,u as sa,S as ys,T as _s,U as Ha}from"./SettingsManager-20_r2ufl.js";import{f as Wa,a as Ua,b as Fa,d as Va,c as bt,e as aa,o as ia,g as Ga,h as Ka,s as Qa,i as Xa,u as na,j as Ja}from"./ChatOverlay-DNhYSIdV.js";import{D as Mt,f as Ya,a as Za,s as ei,b as ws,c as ti,d as si}from"./liveApi-CkxSSvzJ.js";const ai=1200,ii=12e3,ni=15e5,$s="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";function Ct(n){const e=new Uint8Array(n),s=32768;let a="";for(let d=0;d<e.length;d+=s){const i=e.subarray(d,Math.min(d+s,e.length));a+=String.fromCharCode.apply(null,Array.from(i))}return btoa(a)}class li{sharedAudio=null;sharedAudioUnlocked=!1;currentSource=null;audioCtx=null;activeCleanup=null;stopTimer=null;sequenceToken=0;lifecycleBound=!1;studioRate=1;fallbackTtsRate=.9;constructor(){this.bindLifecycleListeners()}bindLifecycleListeners(){if(this.lifecycleBound||typeof document>"u")return;this.lifecycleBound=!0;const e=()=>{if(document.visibilityState==="hidden")return;const s=this.audioCtx;s&&(s.state==="suspended"||s.state==="interrupted")&&s.resume().catch(()=>{})};document.addEventListener("visibilitychange",e),window.addEventListener("pageshow",e)}getSharedAudio(){if(typeof Audio>"u")return null;if(!this.sharedAudio){const e=new Audio;e.preload="auto",e.setAttribute?.("playsinline","true"),this.sharedAudio=e}return this.sharedAudio}unlockSharedAudioSync(){if(this.sharedAudioUnlocked)return;const e=this.getSharedAudio();if(e){this.sharedAudioUnlocked=!0;try{e.src=$s;const s=e.play();s&&typeof s.then=="function"&&s.then(()=>{e.src===$s&&e.pause()}).catch(()=>{this.sharedAudioUnlocked=!1})}catch{this.sharedAudioUnlocked=!1}}}createFreshAudioContext(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;if(this.audioCtx&&this.audioCtx.state!=="closed"){const s=this.audioCtx;this.audioCtx=null,s.close().catch(()=>{})}return this.audioCtx=new e,this.audioCtx}catch{return this.audioCtx=null,null}}ensureAudioContextSync(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;(!this.audioCtx||this.audioCtx.state==="closed")&&(this.audioCtx=new e);const s=this.audioCtx.state;return(s==="suspended"||s==="interrupted")&&this.audioCtx.resume().catch(()=>{}),this.audioCtx}catch{return null}}async resumeWithTimeout(e){const s=e.state;if(s==="running")return!0;if(s==="closed")return!1;try{return await Promise.race([e.resume().then(()=>e.state==="running"),new Promise(d=>window.setTimeout(()=>d(e.state==="running"),ai))])}catch{return!1}}async getRunningAudioContext(){let e=this.ensureAudioContextSync();return e?await this.resumeWithTimeout(e)?e:(e=this.createFreshAudioContext(),e&&await this.resumeWithTimeout(e)?e:null):null}stopSharedAudioElement(){const e=this.sharedAudio;if(e)try{e.onended=null,e.onerror=null,e.onabort=null,e.oncanplay=null,e.pause()}catch{}}stop(){if(this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.currentSource){try{this.currentSource.onended=null,this.currentSource.stop(),this.currentSource.disconnect()}catch{}this.currentSource=null}if(this.stopSharedAudioElement(),Ma(),this.activeCleanup){const e=this.activeCleanup;this.activeCleanup=null,e()}if("speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}async speakArabic(e,s="m",a,d=!0){this.stop(),Qe()!=="ios"&&this.unlockSharedAudioSync();const i=this.sequenceToken;return this.playSingleInternal(e,s,a,i,d)}playSrcViaHtmlAudio(e,s){if(s!==this.sequenceToken)return Promise.resolve("aborted");const a=this.getSharedAudio();return a?new Promise(d=>{let i=!1,o=null;const r=l=>{i||(i=!0,o!==null&&(window.clearTimeout(o),o=null),this.activeCleanup===u&&(this.activeCleanup=null),s===this.sequenceToken&&(a.onended=null,a.onerror=null,a.oncanplay=null),d(l))},u=()=>r("aborted");this.activeCleanup=u,o=window.setTimeout(()=>{this.stopSharedAudioElement(),r("failed")},ii),a.onended=null,a.onerror=null,a.oncanplay=null;try{a.pause()}catch{}const p=Math.max(.5,Math.min(2,this.studioRate||1));a.src=e,a.playbackRate=p,a.oncanplay=()=>{o!==null&&(window.clearTimeout(o),o=null)},a.onended=()=>r("played"),a.onerror=()=>r("failed");const f=a.play();f&&typeof f.then=="function"&&f.then(()=>{this.sharedAudioUnlocked=!0,o!==null&&(window.clearTimeout(o),o=null)}).catch(()=>r("failed"))}):Promise.resolve("failed")}async playBufferViaWebAudio(e,s){const a=await this.getRunningAudioContext();if(s!==this.sequenceToken)return"aborted";if(!a)return"context_unavailable";let d;try{d=await a.decodeAudioData(e.slice(0))}catch{return"decode_failed"}return s!==this.sequenceToken?"aborted":!d||d.duration<=0?"decode_failed":new Promise(i=>{let o=!1;const r=c=>{if(!o){o=!0,this.activeCleanup===u&&(this.activeCleanup=null),m!==null&&(window.clearTimeout(m),m=null),this.currentSource===p&&(this.currentSource=null);try{p.onended=null,p.disconnect()}catch{}i(c)}},u=()=>r("aborted");this.activeCleanup=u;const p=a.createBufferSource();p.buffer=d;const f=Math.max(.5,Math.min(2,this.studioRate||1));p.playbackRate.value=f,p.connect(a.destination),this.currentSource=p;const l=Math.ceil(d.duration/f*1e3)+2500;let m=window.setTimeout(()=>r("played"),l);p.onended=()=>r("played");try{p.start(0)}catch{r("context_unavailable")}})}async playSingleInternal(e,s,a,d,i=!0){if(d===this.sequenceToken){if(a){let o=!1;const r=await Ca(a);if(d!==this.sequenceToken)return;if(r){if(Qe()==="ios"){const f=Ct(r.buffer),l=await ms(f,this.studioRate);if(l==="played"||l==="aborted"||d!==this.sequenceToken)return;l==="decode_failed"&&(o=!0,await hs(a))}if(d!==this.sequenceToken)return;if(!o&&r.buffer.byteLength<=ni)try{const f=`data:${r.mime||"audio/mpeg"};base64,${Ct(r.buffer)}`,l=await this.playSrcViaHtmlAudio(f,d);if(l==="played"||l==="aborted"||d!==this.sequenceToken)return}catch{}if(d!==this.sequenceToken)return;if(!o){const f=await this.playBufferViaWebAudio(r.buffer,d);if(f==="played"||f==="aborted"||d!==this.sequenceToken)return;o=!0,await hs(a)}}if(d!==this.sequenceToken)return;if(!ie())return i?this.speakWithBrowserTts(e,s,d):void 0;if(Qe()==="ios"){const f=await Tt(a,{bypassHttpCache:o});if(d!==this.sequenceToken)return;if(f){const l=await ms(Ct(f.buffer),this.studioRate);if(l==="played"||l==="aborted"||d!==this.sequenceToken)return}}if(d!==this.sequenceToken)return;Tt(a,{bypassHttpCache:o});const u=await this.playSrcViaHtmlAudio(a,d);if(u==="played"||u==="aborted"||d!==this.sequenceToken)return;const p=await Tt(a,{bypassHttpCache:o});if(d!==this.sequenceToken)return;if(p){const f=await this.playBufferViaWebAudio(p.buffer,d);if(f==="played"||f==="aborted"||d!==this.sequenceToken)return}return i?this.speakWithBrowserTts(e,s,d):void 0}if(i)return this.speakWithBrowserTts(e,s,d)}}speakWithBrowserTts(e,s,a){return a!==this.sequenceToken||!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(d=>{let i=!1;const o=()=>{i||(i=!0,this.activeCleanup===o&&(this.activeCleanup=null),d())};this.activeCleanup=o;try{window.speechSynthesis.cancel();const r=e.replace(/___/g," ").trim(),u=new SpeechSynthesisUtterance(r);u.lang="ar-SA",u.rate=this.fallbackTtsRate,u.pitch=s==="f"?1.08:.98;const f=window.speechSynthesis.getVoices().filter(l=>l.lang.toLowerCase().startsWith("ar"));f.length>0&&(u.voice=f[0]),u.onend=o,u.onerror=o,window.speechSynthesis.speak(u)}catch{o()}})}async playDialogSequence(e,s){this.stop(),Qe()!=="ios"&&this.unlockSharedAudioSync();const a=this.sequenceToken;for(const d of e){if(a!==this.sequenceToken||(s(d.id),await this.playSingleInternal(d.ar_vocalized,d.voice,d.audio_url,a,!0),a!==this.sequenceToken))break;await new Promise(i=>{let o=!1;const r=()=>{o||(o=!0,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.activeCleanup===r&&(this.activeCleanup=null),i())};this.activeCleanup=r,this.stopTimer=window.setTimeout(r,300)})}a===this.sequenceToken&&s(null)}}const Q=new li;class la{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;await Zs(!1),this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=s=>{s.data&&s.data.size>0&&this.chunks.push(s.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,s)=>{const a=this.mediaRecorder;if(!a){s(new Error("Запись не была запущена"));return}a.onstop=async()=>{const d=a.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const i=new Blob(this.chunks,{type:d}),o=await ri(i,24e3),r=URL.createObjectURL(o.blob);e({blob:o.blob,url:r,durationSec:o.durationSec})}catch(i){s(i)}},a.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function ri(n,e){const s=await n.arrayBuffer(),a=window.AudioContext||window.webkitAudioContext,d=new a;try{const i=await d.decodeAudioData(s.slice(0)),o=i.getChannelData(0),r=i.numberOfChannels>1?i.getChannelData(1):null,u=new Float32Array(i.length);for(let b=0;b<i.length;b++)u[b]=r?(o[b]+r[b])*.5:o[b];const p=i.sampleRate/e,f=Math.max(1,Math.round(u.length/p)),l=new Float32Array(f);for(let b=0;b<f;b++){const $=Math.min(u.length-1,Math.floor(b*p));l[b]=u[$]}const m=.012,c=Math.round(e*.08);let h=0,v=l.length-1;for(;h<v&&Math.abs(l[h])<m;)h++;for(;v>h&&Math.abs(l[v])<m;)v--;h=Math.max(0,h-c),v=Math.min(l.length-1,v+c);const w=v>h+400?l.subarray(h,v+1):l;let y=0;for(let b=0;b<w.length;b++){const $=Math.abs(w[b]);$>y&&(y=$)}const q=y>.02?Math.min(3.2,.89/y):1,S=oi(w,e,q);return{blob:new Blob([S],{type:"audio/wav"}),durationSec:Number((w.length/e).toFixed(2))}}finally{await d.close().catch(()=>{})}}function oi(n,e,s){const a=n.length*2,d=new ArrayBuffer(44+a),i=new DataView(d),o=(u,p)=>{for(let f=0;f<p.length;f++)i.setUint8(u+f,p.charCodeAt(f))};o(0,"RIFF"),i.setUint32(4,36+a,!0),o(8,"WAVE"),o(12,"fmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,1,!0),i.setUint32(24,e,!0),i.setUint32(28,e*2,!0),i.setUint16(32,2,!0),i.setUint16(34,16,!0),o(36,"data"),i.setUint32(40,a,!0);let r=44;for(let u=0;u<n.length;u++){const p=Math.max(-1,Math.min(1,n[u]*s));i.setInt16(r,p<0?p*32768:p*32767,!0),r+=2}return d}const di=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],xs={3:8,5:12,7:15,10:20},dt=20,ci={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function ui(n,e){const s=Math.abs(n)%10,a=Math.abs(n)%100;return s===1&&a!==11?e[0]:s>=2&&s<=4&&(a<10||a>=20)?e[1]:e[2]}function es(n="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:n})}catch{return new Date().toISOString().slice(0,10)}}const ra="arabic_room_fav_words_v1";function et(){try{const n=localStorage.getItem(ra);return n?new Set(JSON.parse(n)):new Set}catch{return new Set}}function oa(n){try{localStorage.setItem(ra,JSON.stringify([...n]))}catch{}}async function ts(n,e,s){const a=!s,d=et();return a?d.add(e):d.delete(e),oa(d),n&&(a?await x.from("favorite_words").upsert({student_id:n,word_id:e}):await x.from("favorite_words").delete().eq("student_id",n).eq("word_id",e)),a}async function Wt(n,e="Europe/Moscow",s=null){const a=es(e),d=P.prefs.lang,i=`srs_snap_v2:${n||"anon"}:${d}`,o=r=>({words:r.words,totalProgramWords:r.totalProgramWords,progressMap:new Map(r.progressEntries),favorites:new Set(r.favorites),todayStr:a,todayLog:r.todayStr===a?r.todayLog:null,todayTraining:r.todayStr===a?r.todayTraining:null,history:r.history});if(!ie()){const r=await we(i);return r?o(r):{words:[],totalProgramWords:0,progressMap:new Map,favorites:et(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}try{const[r,u,p,f,l,m,c]=await Promise.all([Ge(()=>x.from("words").select("*").eq("status","published").order("id")),Ge(()=>x.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort").order("word_id")),x.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number"),x.from("chapters").select("id, module_id").eq("status","published"),x.from("modules").select("id, level_id").eq("status","published"),x.from("levels").select("id").eq("status","published"),d!=="ru"?Ge(()=>x.from("translations").select("entity_id, field, text").eq("entity_type","word").eq("lang",d).eq("status","published").in("field",["ru","text"]).order("id")):Promise.resolve({data:[],error:null})]);if(r.error)throw r.error;const h=new Map;for(const D of c.data??[])D.text&&(D.field==="text"||D.field==="ru")&&h.set(D.entity_id,D.text);const v=new Map((r.data??[]).map(D=>[D.id,h.has(String(D.id))?{...D,ru:h.get(String(D.id))}:D])),w=new Set((m.data??[]).map(D=>D.id)),y=new Set((l.data??[]).filter(D=>w.has(D.level_id)).map(D=>D.id)),q=new Set((f.data??[]).filter(D=>y.has(D.module_id)).map(D=>D.id)),S=(p.data??[]).filter(D=>q.has(D.chapter_id)),b=new Set(S.map(D=>D.id)),$=[],R=new Set,T=new Map;S.forEach((D,K)=>T.set(D.id,K));const C=(u.data??[]).filter(D=>b.has(D.lesson_id)).sort((D,K)=>(T.get(D.lesson_id)??9999)-(T.get(K.lesson_id)??9999)||D.sort-K.sort);for(const D of C){const K=v.get(D.word_id);K&&!R.has(K.id)&&(R.add(K.id),$.push(K))}const B=$.length,j=ss();if(!n){const D=new Map;for(const I of j)D.set(I,{student_id:"guest",word_id:I,stage:1,known:!1,mistakes:0,lapses:0,interval_days:1,first_seen:a,next_review:null,last_rating:2,learned_at:a,updated_at:a});return{words:s?$.filter(I=>s.has(I.id)||j.has(I.id)):$,totalProgramWords:B,progressMap:D,favorites:et(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}const[N,_,k,E,A]=await Promise.all([Ge(()=>x.from("word_progress").select("*").eq("student_id",n).order("word_id")),Ge(()=>x.from("favorite_words").select("word_id").eq("student_id",n).order("word_id")),x.from("daily_log").select("*").eq("student_id",n).eq("day",a).maybeSingle(),x.from("training_log").select("*").eq("student_id",n).eq("day",a).maybeSingle(),x.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",n).order("reviewed_at",{ascending:!1}).limit(40)]),V=new Map((N.data??[]).map(D=>[D.word_id,D])),re=new Set((_.data??[]).map(D=>D.word_id));oa(re);const Y=s?$.filter(D=>{if(s.has(D.id))return!0;const K=V.get(D.id);return!!(K&&(K.stage>0||K.known))}):$,z={words:Y,totalProgramWords:B,progressMap:V,favorites:re,todayStr:a,todayLog:k.data??null,todayTraining:E.data??null,history:A.data??[]};return it(i,{words:Y,totalProgramWords:B,progressEntries:[...V.entries()],favorites:[...re],todayStr:a,todayLog:z.todayLog,todayTraining:z.todayTraining,history:z.history}),z}catch(r){const u=await we(i);if(u)return o(u);throw r}}function ks(n){return!!(n&&(n.stage>0||n.known))}function tt(n){return!!(n&&(n.stage>=3||n.known))}function pi(n){return!!(n&&n.stage>=3)}function yt(n){return!!(n&&n.stage>0&&(n.mistakes>=2||n.lapses>=1))}function Xe(n,e,s,a=999){return n.filter(d=>{const i=e.get(d.id);return!!(i&&i.stage>0&&i.next_review&&i.next_review<=s)}).sort((d,i)=>{const o=e.get(d.id),r=e.get(i.id),u=(o.next_review||"").localeCompare(r.next_review||"");return u!==0?u:(r.mistakes||0)-(o.mistakes||0)}).slice(0,a)}function ct(n,e,s,a=[]){const d=new Set(a),i=new Set;for(const r of n)ks(e.get(r.id))&&i.add(`${r.ar_plain}|${r.ru}`);const o=[];for(const r of n){if(o.length>=s)break;if(d.has(r.id)||ks(e.get(r.id)))continue;const u=`${r.ar_plain}|${r.ru}`;i.has(u)||(i.add(u),o.push(r))}return o}function Rt(n,e){return ct(n,e,99999).length}function Ss(n,e){return e>dt?Math.max(3,Math.ceil(n/2)):n}function Ut(n,e){const s=[];return n.length>0&&s.push("intro","speak","practice"),e.length>0&&s.push("review"),n.length>0&&s.push("final"),s}function Ls(n){const{words:e,progressMap:s,todayStr:a,todayLog:d}=n,i=new Set(d?.review_ids??[]),o=[],r=new Set,u=f=>{o.length>=10||r.has(f.id)||(r.add(f.id),o.push(f))},p=!!d?.completed_at;for(const f of e){const l=s.get(f.id);if(!l||l.stage<=0||l.first_seen!==a)continue;const m=l.learned_at?Date.now()-Date.parse(l.learned_at):0;(p||m>=4*3600*1e3)&&u(f)}for(const f of Xe(e,s,a,30))i.has(f.id)||u(f);for(const f of e)yt(s.get(f.id))&&u(f);for(const f of e)n.favorites.has(f.id)&&(s.get(f.id)?.stage??0)>0&&u(f);return o}async function mi(n){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:n}}});return}try{const{error:e}=await x.rpc("set_daily_goal",{g:n});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:n}}})}}async function hi(n,e){const{data:s,error:a}=await x.rpc("start_day",{p_new:n,p_review:e});if(a)throw a;return s}async function fi(n){const{data:e,error:s}=await x.rpc("day_step",{p_step:n});if(s)throw s;return e}async function gi(n){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:n}}});return}try{const{error:e}=await x.rpc("mark_word_known",{p_word_id:n});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:n}}})}}async function Nt(n){if(n.length){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:n}}});return}try{const{error:e}=await x.rpc("record_words",{items:n});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:n}}})}}}async function vi(n){if(!ie())return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:n}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:n};try{const{data:e,error:s}=await x.rpc("complete_day",{p_accuracy:n});if(s)throw s;return e}catch{return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:n}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:n}}}async function bi(n,e){if(!ie())return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:n,p_accuracy:e}}}),{words_count:n,accuracy_pct:e};try{const{data:s,error:a}=await x.rpc("complete_training",{p_words:n,p_accuracy:e});if(a)throw a;return s}catch{return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:n,p_accuracy:e}}}),{words_count:n,accuracy_pct:e}}}function Ce(n){const e=[...n];for(let s=e.length-1;s>0;s--){const a=Math.floor(Math.random()*(s+1));[e[s],e[a]]=[e[a],e[s]]}return e}function yi(n,e,s){const a=s==="ar"?n.ar_vocalized:n.ru,d=Ce(e.filter(r=>r.id!==n.id).map(r=>s==="ar"?r.ar_vocalized:r.ru).filter(r=>r&&r!==a)),i=[];for(const r of d)if(i.includes(r)||i.push(r),i.length>=3)break;const o=Ce([a,...i]);return{options:o,correctIdx:o.indexOf(a)}}function Ke(n,e,s){const a=n==="listen"&&!e.audio_url?"ar2ru":n,{options:d,correctIdx:i}=yi(e,s,a==="ru2ar"?"ar":"ru");return{kind:a,word:e,options:d,correctIdx:i}}class _i{recorder=new la;clip=null;openDailyNorm(e){this.close();const s=this.createBackdrop(),a=new Map(e.allWords.map(v=>[v.id,v]));let d={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},i=d.accuracy??null;const o=v=>v.map(w=>a.get(w)).filter(w=>!!w),r=()=>{const v=Ut(d.new_ids,d.review_ids),w=v.find(S=>!d.steps[S]);if(!w){h();return}const y=v.indexOf(w)+1,q=v.length;if(w==="intro")m("intro",y,q);else if(w==="speak")m("speak",y,q);else if(w==="practice"){const S=o(d.new_ids),b=Ce(S).map((R,T)=>Ke(T%2===0?"listen":"ar2ru",R,e.allWords)),$=Ce(S).map(R=>Ke("ru2ar",R,e.allWords));b.length>1&&$[0]?.word.id===b[b.length-1]?.word.id&&$.push($.shift()),c("practice",[...b,...$],y,q,!1)}else if(w==="review"){const S=o(d.review_ids),b=["ar2ru","ru2ar","listen"],$=Ce(S).map((R,T)=>Ke(b[T%3],R,e.allWords));c("review",$,y,q,!0)}else{const S=o(d.new_ids),b=Ce(S).map($=>Ke("ru2ar",$,e.allWords));c("final",b,y,q,!1)}},u=async v=>{e.extraMode?d.steps[v]=!0:d=await fi(v)},p=(v,w,y)=>{const q=Math.round((v-1)/Math.max(1,w)*100);return`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="${t(f("modal_close"))}">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${q}%"></i></div>
          <span class="small muted" style="font-weight:700">${v}/${w} · ${t(y)}</span>
        </div>
      `},f=v=>L(P.prefs.lang,v),l=v=>f(v==="intro"?"srs_step_intro":v==="speak"?"srs_step_speak":v==="practice"?"srs_step_practice":v==="review"?"srs_step_review":"srs_step_final"),m=(v,w,y)=>{let q=0;const S=()=>{const b=o(d.new_ids);if(q>=b.length){u(v).then(r);return}const $=b[q];this.clearClip(),s.innerHTML=`
          <div class="card srs-modal">
            ${p(w,y,l(v))}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${t(f(v==="intro"?"quiz_new_word":"quiz_pron_word"))} ${q+1} / ${b.length}
            </div>

            <div class="ar srs-big-word">${t(ae($.ar_vocalized,e.harakatMode))}</div>
            ${$.transcription?`<div class="small muted" style="text-align:center">[${t(xt($.transcription,P.prefs.lang))}]</div>`:""}
            <div class="srs-word-ru">${t($.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="${t(f("les_listen"))}">
                ${oe}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${$.root?`<span class="small muted">${t(f("srs_root"))}: <b class="ar" style="font-size:18px">${t($.root)}</b></span>`:""}
              ${$.plural_ar?`<span class="small muted">${t(f("srs_plural"))}: <b class="ar" style="font-size:18px">${t(ae($.plural_ar,e.harakatMode))}</b></span>`:""}
            </div>

            ${v==="speak"?`
              <div class="speak-box" style="margin-bottom:14px">
                <p class="small muted" style="margin:0 0 10px">
                  ${t(f("quiz_speak_hint"))}
                </p>
                <button type="button" class="btn outline sm" id="srs-rec-btn">${t(f("quiz_rec_self"))}</button>
                <div id="srs-rec-slot" style="margin-top:10px"></div>
              </div>
            `:""}

            <div class="list-stack" style="margin-top:14px">
              <button type="button" class="btn" id="srs-card-next" style="width:100%">
                ${t(q+1<b.length?f("quiz_next"):f(v==="intro"?"quiz_to_speak":"quiz_to_practice"))}
              </button>
              ${v==="intro"&&!e.extraMode&&b.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       ${t(f("quiz_know_already"))}
                     </button>`:""}
            </div>
          </div>
        `,s.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),s.querySelector("#srs-say-word")?.addEventListener("click",()=>{Q.speakArabic($.ar_vocalized,"m",$.audio_url)}),v==="intro"&&Q.speakArabic($.ar_vocalized,"m",$.audio_url);const R=s.querySelector("#srs-rec-btn");R?.addEventListener("click",async()=>{if(this.recorder.isRecording){R.disabled=!0,R.textContent=f("quiz_rec_processing");try{this.clip=await this.recorder.stop();const T=s.querySelector("#srs-rec-slot");T&&this.clip&&(T.innerHTML=`<audio controls autoplay src="${t(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}R.disabled=!1,R.textContent=f("quiz_rec_again");return}try{Q.stop(),await this.recorder.start(),R.textContent=f("quiz_rec_stop")}catch{R.textContent=f("quiz_rec_no_mic")}}),s.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{zt([$.id]),await gi($.id),d.new_ids=d.new_ids.filter(T=>T!==$.id),S()}),s.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),q++,S()})};S()},c=(v,w,y,q,S)=>{this.mountQuizLoop({backdrop:s,questions:w,harakatMode:e.harakatMode,headerHtml:b=>p(y,q,`${l(v)} (${b+1}/${w.length})`),askSelfRating:S,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(b,$)=>{s.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${t(f("quiz_saving"))}</p></div>`;const R=b.size,T=[...b.values()].filter(Boolean).length;if(v==="review"){const M=[...b.entries()].map(([C,B])=>({id:C,ok:B,r:B?$.get(C)??2:0}));await Nt(M)}else if(v==="final"){i=R>0?Math.round(T/R*100):100;const M=[...b.entries()].map(([C,B])=>({id:C,ok:B,new:!0}));await Nt(M)}await u(v),r()}})},h=async()=>{s.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${t(f("srs_finishing_day"))}</p></div>`,zt([...d.new_ids,...d.review_ids]);let v=e.currentStreak;!e.extraMode&&!d.completed_at&&(d=await vi(i??100),v=Math.max(1,e.currentStreak||1));const w=o(d.new_ids);s.innerHTML=`
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${t(e.extraMode?f("quiz_extra_done_title"):f("quiz_norm_done_title"))}
          </h2>
          <p class="muted" style="margin:0">
            ${e.extraMode?`${w.length}`:`${w.length} / ${d.review_ids.length}${d.accuracy!=null?` · ${d.accuracy}%`:""}`}
          </p>
          ${e.extraMode?"":`<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${v} ${t(f("home_unit_days"))}</span>
                   <span class="badge ok">+50 XP</span>
                 </div>`}

          ${w.length?`
            <h3 style="text-align:left;margin:20px 0 8px">${t(f("quiz_session_words"))}</h3>
            <div class="list-stack" style="text-align:left">
              ${w.map(y=>`
                <div class="admin-item-row" style="padding:10px 14px">
                  <div class="row">
                    <button type="button" class="icon-btn" data-done-say="${y.id}">${oe}</button>
                    <b>${t(y.ru)}</b>
                  </div>
                  <span class="ar" style="font-size:25px;color:var(--brand)">${t(ae(y.ar_vocalized,e.harakatMode))}</span>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="list-stack" style="margin-top:18px">
            ${e.onStartExtra?`<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">${t(f("srs_extra_3"))}</button>`:""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">${t(f("set_done"))}</button>
          </div>
        </div>
      `,s.querySelectorAll("[data-done-say]").forEach(y=>{y.addEventListener("click",()=>{const q=a.get(Number(y.dataset.doneSay));q&&Q.speakArabic(q.ar_vocalized,"m",q.audio_url)})}),s.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),s.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};r()}openWorkout(e){this.close();const s=this.createBackdrop(),a=["ar2ru","ru2ar","listen"],d=e.allWords.length>=4?e.allWords:e.targetWords,i=Ce(e.targetWords).map((o,r)=>Ke(a[r%3],o,d));this.mountQuizLoop({backdrop:s,questions:i,harakatMode:e.harakatMode,headerHtml:o=>{const r=Math.round(o/Math.max(1,i.length)*100);return`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="${t(L(P.prefs.lang,"modal_close"))}">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${r}%"></i></div>
            <span class="small muted" style="font-weight:700">${o+1}/${i.length} · ${t(e.title)}</span>
          </div>
        `},askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(o,r)=>{const u=o.size,p=[...o.values()].filter(Boolean).length,f=u>0?Math.round(p/u*100):100,l=[...o.entries()].filter(([,c])=>c).map(([c])=>c);zt(l.length>0?l:[...o.keys()]);const m=c=>L(P.prefs.lang,c);if(e.studentSignedIn){s.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${t(m("quiz_saving"))}</p></div>`;const c=[...o.entries()].map(([h,v])=>({id:h,ok:v,r:v?r.get(h)??2:0}));await Nt(c),e.isOfficialDailyTraining&&await bi(u,f)}s.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${t(e.title)} — ${t(m("quiz_done"))}</h2>
            <p class="muted" style="margin:0">${t(m("quiz_correct_of"))}: <b>${p}</b> / <b>${u}</b> · ${t(m("quiz_accuracy"))} <b>${f}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 XP</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">${t(m("set_done"))}</button>
          </div>
        `,s.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let s=0,a=null;const d=new Map,i=new Map,o=()=>{if(s>=e.questions.length){e.onComplete(d,i);return}const r=l=>L(P.prefs.lang,l),u=e.questions[s],p=a!==null,f=p&&a===u.correctIdx;e.backdrop.innerHTML=`
        <div class="card srs-modal">
          ${e.headerHtml(s)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${t(u.kind==="listen"?r("quiz_listen_pick"):u.kind==="ar2ru"?r("quiz_pick_tr"):r("quiz_how_ar"))}
          </div>

          ${u.kind==="listen"?`<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${oe}</button>
                 </div>`:u.kind==="ar2ru"?`<div class="ar srs-big-word">${t(ae(u.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${oe} ${t(r("les_listen"))}</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${t(u.word.ru)}</div>`}

          <div class="options-grid">
            ${u.options.map((l,m)=>{let c="opt-btn";p&&(m===u.correctIdx?c+=" correct":m===a&&(c+=" wrong"));const h=Me(l,e.harakatMode,24);return`
                  <button type="button" class="${c}" data-srs-opt="${m}" ${p?"disabled":""}>
                    ${h}
                  </button>
                `}).join("")}
          </div>

          ${p?e.askSelfRating&&f?`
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
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{Q.speakArabic(u.word.ar_vocalized,"m",u.word.audio_url)}),!p&&u.kind==="listen"&&Q.speakArabic(u.word.ar_vocalized,"m",u.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(l=>{l.addEventListener("click",()=>{a=Number(l.dataset.srsOpt);const m=a===u.correctIdx;d.has(u.word.id)?m||d.set(u.word.id,!1):d.set(u.word.id,m),Q.speakArabic(u.word.ar_vocalized,"m",u.word.audio_url),o()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(l=>{l.addEventListener("click",()=>{i.set(u.word.id,Number(l.dataset.srsRate)),a=null,s++,o()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{a=null,s++,o()})};o()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),Q.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const Je=new _i,he=75,wi=.7,da="arabic_room_local_practiced_words_v1",ca="arabic_room_local_passed_exams_v1",ua="ar_placement_level_num";function ss(){try{const n=localStorage.getItem(da);return n?new Set(JSON.parse(n).filter(e=>typeof e=="number")):new Set}catch{return new Set}}function zt(n){try{const e=ss();for(const s of n)typeof s=="number"&&s>0&&e.add(s);localStorage.setItem(da,JSON.stringify([...e]))}catch{}}function pa(){try{const n=localStorage.getItem(ca);return n?new Set(JSON.parse(n).filter(Boolean)):new Set}catch{return new Set}}function $i(n){if(n)try{const e=pa();e.add(n),localStorage.setItem(ca,JSON.stringify([...e]))}catch{}}function xi(){try{const n=localStorage.getItem(ua);if(n===null||n==="")return null;const e=Number(n);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function Es(n){try{localStorage.setItem(ua,String(n))}catch{}}async function st(n,e,s){const a=s?.role==="admin"||s?.role==="teacher",d=Xt(),i=new Map;for(const[k,E]of Object.entries(d)){const A=Number(k);Number.isFinite(A)&&i.set(A,{bestScore:E.best_score??0,golden:!!E.golden})}const o=ss(),r=pa();let u={exams:[],lp:[],wp:[],att:[]};const p=`prog_snap:${e||"anon"}`;if(ie())try{const[k,E,A,V]=await Promise.all([x.from("exams").select("id, scope, title, level_id, module_id, chapter_id, status").eq("status","published"),e?x.from("lesson_progress").select("lesson_id, best_score, golden").eq("student_id",e):Promise.resolve({data:[]}),e?x.from("word_progress").select("word_id, stage, known").eq("student_id",e):Promise.resolve({data:[]}),e?x.from("exam_attempts").select("exam_id, passed").eq("student_id",e).eq("passed",!0):Promise.resolve({data:[]})]);u={exams:k.data??[],lp:E.data??[],wp:A.data??[],att:V.data??[]},it(p,u)}catch{u=await we(p)??u}else u=await we(p)??u;const f={data:u.exams};for(const k of u.lp){const E=i.get(k.lesson_id);i.set(k.lesson_id,{bestScore:Math.max(E?.bestScore??0,k.best_score??0),golden:!!(E?.golden||k.golden)})}for(const k of u.wp)(k.stage>0||k.known)&&o.add(k.word_id);for(const k of u.att)k.passed&&r.add(k.exam_id);const l=new Map,m=new Map,c=new Map,h=new Map,v=new Set,w=new Set,y=new Set,q=new Set,S=new Set(o);if(!n)return{bypassLocks:a,levels:l,modules:m,chapters:c,lessons:h,unlockedLevelIds:v,unlockedModuleIds:w,unlockedChapterIds:y,unlockedLessonIds:q,unlockedWordIds:S,practicedWordIds:o,passedExamIds:r,isExamUnlocked:()=>({unlocked:!0,reason:null})};const b=P.prefs.lang,$=k=>L(b,k);let R=f.data??[];if(b!=="ru"&&R.length>0){const{data:k}=await x.from("translations").select("entity_id, text").eq("entity_type","exam").eq("field","title").eq("lang",b).eq("status","published").in("entity_id",R.map(E=>E.id));if(k?.length){const E=new Map;for(const A of k)A.text&&E.set(A.entity_id,A.text);R=R.map(A=>({...A,title:E.get(A.id)??A.title}))}}const T=new Map,M=new Map,C=new Map;for(const k of R)k.scope==="chapter"&&k.chapter_id!==null&&!T.has(k.chapter_id)?T.set(k.chapter_id,k):k.scope==="module"&&k.module_id!==null&&!M.has(k.module_id)?M.set(k.module_id,k):k.scope==="level"&&k.level_id!==null&&!C.has(k.level_id)&&C.set(k.level_id,k);const B=new Map;for(const k of n.lessonWordLinks){const E=B.get(k.lesson_id)??[];E.push(k.word_id),B.set(k.lesson_id,E)}let j=null;if(s?.current_level_id){const k=n.levels.find(E=>E.id===s.current_level_id);k&&(j=k.number)}if(j===null){const k=xi();k!==null&&(j=k)}const N=[...n.levels];for(let k=0;k<N.length;k++){const E=N[k],A=j!==null&&E.number<j;let V=a||k===0||j!==null&&E.number<=j,re=null;if(!V&&k>0){const Z=N[k-1];l.get(Z.id)?.completed?V=!0:re=$("gate_open_after").replace("{name}",Z.title)}const Y=n.modules.filter(Z=>Z.level_id===E.id);let z=0;for(let Z=0;Z<Y.length;Z++){const te=Y[Z];let ne=a||A,H=null;if(!ne)if(!V)ne=!1,H=re;else if(Z===0)ne=!0;else{const X=Y[Z-1],se=m.get(X.id);se?.completed?ne=!0:se&&!se.chaptersOk?H=$("gate_open_after").replace("{name}",`${X.title} (${se.chaptersCompleted}/${se.chaptersTotal})`):H=$("gate_open_after").replace("{name}",X.title)}const xe=n.chapters.filter(X=>X.module_id===te.id);let fe=0;for(let X=0;X<xe.length;X++){const se=xe[X];let le=a||A,be=null;if(!le)if(!ne)le=!1,be=H;else if(X===0)le=!0;else{const ge=xe[X-1],ce=c.get(ge.id);if(ce?.completed)le=!0;else if(ce){const Ie=[];ce.lessonsOk||Ie.push(`${$("gate_ch_lessons")} ≥ ${he}% (${ce.lessonsPassed}/${ce.lessonsTotal})`),ce.wordsOk||Ie.push(`${$("gate_ch_words")} 70% (${ce.wordsPracticed}/${ce.wordsRequired})`),!ce.examPassed&&ce.chapterExamId&&Ie.push(`${$("gate_ch_exam")} ≥ 80%`),be=`${ge.title}: ${Ie.join(" · ")}.`}}const $e=n.lessons.filter(ge=>ge.chapter_id===se.id);let ye=0;const Ve=new Set;for(let ge=0;ge<$e.length;ge++){const ce=$e[ge],Ie=B.get(ce.id)??[];for(const De of Ie)Ve.add(De);const cs=i.get(ce.id),us=cs?.bestScore??0,Ta=!!cs?.golden,ps=A||us>=he;ps&&ye++;let Ae=a||A,At=null;if(!Ae)if(!le)Ae=!1,At=be;else if(ge===0)Ae=!0;else{const De=$e[ge-1];h.get(De.id)?.passed?Ae=!0:At=$("gate_pass_lesson").replace("{name}",De.title).replace("{pct}",String(he))}if(Ae){q.add(ce.id);for(const De of Ie)S.add(De)}h.set(ce.id,{lessonId:ce.id,chapterId:se.id,unlocked:Ae,lockReason:Ae?null:At,passed:ps,golden:Ta,bestScore:us})}const ue=[...Ve],ls=ue.filter(ge=>!o.has(ge)),qe=ue.length,Lt=A?qe:qe-ls.length,rs=Math.ceil(qe*wi),Ia=qe>0?Math.round(Lt/qe*100):100,Et=A||qe===0||Lt>=rs,qt=$e.length,It=A||qt===0||ye>=qt,lt=T.get(se.id)??null,Aa=It&&Et,os=A||!lt||r.has(lt.id),ds=It&&Et&&os;le&&y.add(se.id),ds&&fe++,c.set(se.id,{chapterId:se.id,moduleId:te.id,unlocked:le,lockReason:le?null:be,lessonsPassed:ye,lessonsTotal:qt,lessonsOk:It,wordIds:ue,unpracticedWordIds:ls,wordsPracticed:Lt,wordsRequired:rs,wordsTotal:qe,wordsPct:Ia,wordsOk:Et,chapterExamId:lt?.id??null,chapterExamTitle:lt?.title??null,examReady:Aa,examPassed:os,completed:ds})}const ve=xe.length,Oe=A||ve>0&&fe>=ve,Pe=M.get(te.id)??null,nt=Oe,O=A||!Pe||r.has(Pe.id),F=Oe&&O;ne&&w.add(te.id),F&&z++,m.set(te.id,{moduleId:te.id,levelId:E.id,unlocked:ne,lockReason:ne?null:H,chaptersCompleted:fe,chaptersTotal:ve,chaptersOk:Oe,moduleExamId:Pe?.id??null,moduleExamTitle:Pe?.title??null,examReady:nt,examPassed:O,completed:F})}const D=Y.length,K=A||D>0&&z>=D,I=C.get(E.id)??null,U=K,G=A||!I||r.has(I.id),W=K&&G;V&&v.add(E.id),l.set(E.id,{levelId:E.id,levelNumber:E.number,unlocked:V,lockReason:V?null:re,modulesCompleted:z,modulesTotal:D,modulesOk:K,levelExamId:I?.id??null,levelExamTitle:I?.title??null,examReady:U,examPassed:G,completed:W})}return{bypassLocks:a,levels:l,modules:m,chapters:c,lessons:h,unlockedLevelIds:v,unlockedModuleIds:w,unlockedChapterIds:y,unlockedLessonIds:q,unlockedWordIds:S,practicedWordIds:o,passedExamIds:r,isExamUnlocked:k=>{if(a||k.scope==="placement"||k.scope==="group_custom")return{unlocked:!0,reason:null};if(r.has(k.id))return{unlocked:!0,reason:null};if(k.scope==="chapter"&&k.chapter_id!==null){const E=c.get(k.chapter_id);if(!E)return{unlocked:!0,reason:null};if(!E.unlocked)return{unlocked:!1,reason:$("gate_reach_ch")};if(!E.lessonsOk||!E.wordsOk){const A=[];return E.lessonsOk||A.push(`${$("gate_ch_lessons")} ≥ ${he}% (${E.lessonsPassed}/${E.lessonsTotal})`),E.wordsOk||A.push(`${$("gate_ch_words")} 70% (${E.wordsPracticed}/${E.wordsRequired})`),{unlocked:!1,reason:A.join(" · ")}}return{unlocked:!0,reason:null}}if(k.scope==="module"&&k.module_id!==null){const E=m.get(k.module_id);return E?E.unlocked?E.chaptersOk?{unlocked:!0,reason:null}:{unlocked:!1,reason:`${$("gate_ch_lessons")} (${E.chaptersCompleted}/${E.chaptersTotal})`}:{unlocked:!1,reason:$("gate_reach_mod")}:{unlocked:!0,reason:null}}if(k.scope==="level"&&k.level_id!==null){const E=l.get(k.level_id);return E?!E.unlocked||!E.modulesOk?{unlocked:!1,reason:$("gate_complete_mods").replace("{done}",String(E.modulesCompleted)).replace("{tot}",String(E.modulesTotal))}:{unlocked:!0,reason:null}:{unlocked:!0,reason:null}}return{unlocked:!0,reason:null}}}}async function qs(n){const e=[...new Set([...n.targetWordIds,...n.fallbackAllWordIds??[]])];if(e.length===0)return;const{data:s}=await x.from("words").select("*").in("id",e).eq("status","published"),a=s??[];if(a.length===0)return;const d=new Map(a.map(o=>[o.id,o])),i=n.targetWordIds.map(o=>d.get(o)).filter(o=>!!o).slice(0,14);i.length!==0&&Je.openWorkout({title:n.title,targetWords:i,allWords:a.length>=4?a:i,harakatMode:n.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:n.studentSignedIn,onFinished:n.onFinished})}const jt={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",grammar:"📘 Грамматика (выбор и пропуски)",translate:"🌍 Перевод предложений (русский → арабский)",ar2ru:"📖 Словарь (арабский → русский и пары)",reading:"📄 Чтение и понимание текста",listen_pick:"🎧 Аудирование (Уровни 0–2)",build_sentence:"🧱 Сборка предложений (Уровни 0–2)",ru2ar:"🌍 Перевод (русский → арабский)",cards:"🧩 Интерактивный тест по уроку (микс)"},ki=["written","mix","grammar","translate","ar2ru","reading","listen_pick","build_sentence"];function Ot(n){return n==="male"?"Мужская группа":n==="female"?"Женская группа":"Общая группа"}function Si(n,e){return e==="male"?L(n,"hw_sec_male"):e==="female"?L(n,"hw_sec_female"):L(n,"hw_sec_general")}function Pt(n,e){return L(n,{written:"hw_type_written",mix:"hw_type_mix",grammar:"hw_type_grammar",translate:"hw_type_translate",ar2ru:"hw_type_ar2ru",reading:"hw_type_reading",listen_pick:"hw_type_listen_pick",build_sentence:"hw_type_build_sentence",ru2ar:"hw_type_ru2ar",cards:"hw_type_mix"}[e]??"hw_type_mix")}async function ma(n,e){let s=x.from("groups").select("*").order("created_at",{ascending:!1});e||(s=s.eq("teacher_id",n));const{data:a,error:d}=await s;if(d)throw d;return a??[]}async function Li(n){const{data:e,error:s}=await x.from("groups").insert({teacher_id:n.teacherId,name:n.name.trim(),section:n.section,current_level_id:n.currentLevelId}).select("*").single();if(s)throw s;return e}async function Is(n,e){const{error:s}=await x.from("groups").update(e).eq("id",n);if(s)throw s;e.name&&await x.from("chat_rooms").update({title:e.name.trim()}).eq("group_id",n)}async function Ei(n){const{error:e}=await x.from("groups").delete().eq("id",n);if(e)throw e}async function qi(n){const{data:e,error:s}=await x.rpc("regenerate_group_invite_code",{p_group_id:n});if(s)throw s;return String(e||"")}async function Ii(n,e){const{error:s}=await x.from("group_members").delete().eq("group_id",n).eq("student_id",e);if(s)throw s}async function ha(n,e){const{error:s}=await x.rpc("teacher_set_student_level",{p_student_id:n,p_level_id:e});if(s)throw s}async function Ai(n,e){const{data:s,error:a}=await x.rpc("teacher_set_group_students_level",{p_group_id:n,p_level_id:e});if(a)throw a;return Number(s??0)}async function Ti(n,e){const{data:s,error:a}=await x.rpc("teacher_rename_student",{p_student_id:n,p_full_name:e});if(a)throw a;return String(s??e)}async function Mi(n,e,s){const{error:a}=await x.rpc("teacher_transfer_student_group",{p_student_id:n,p_from_group_id:e,p_to_group_id:s});if(a)throw a}async function Ft(n){const{data:e,error:s}=await x.rpc("get_group_gradebook",{p_group_id:n});if(s)throw s;return Array.isArray(e)?e:[]}async function Ci(n){const{data:e,error:s}=await x.from("assignments").select("*").eq("group_id",n).order("created_at",{ascending:!1});if(s)throw s;return e??[]}async function Ri(n){const{data:e,error:s}=await x.rpc("create_group_assignment",{p_group_id:n.groupId,p_lesson_id:n.lessonId,p_title:n.title,p_type:n.type,p_question_count:n.questionCount,p_instructions:n.instructions||null,p_due_date:n.dueDate||null,p_ref_body:n.refBody||null,p_notify:n.notify,p_lesson_ids:n.lessonIds&&n.lessonIds.length>0?n.lessonIds:null});if(s)throw s;return e}async function Ni(n){const{error:e}=await x.from("assignments").delete().eq("id",n);if(e)throw e}async function zi(n){const[e,s]=await Promise.all([x.from("submissions").select("*, profiles(full_name)").eq("assignment_id",n).order("submitted_at",{ascending:!1}),x.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",n).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(s.error)throw s.error;return{quiz:e.data??[],written:s.data??[]}}async function ji(n){const{data:e,error:s}=await x.rpc("review_written_homework",{p_submission_id:n.submissionId,p_status:n.status,p_comment:n.comment});if(s)throw s;return e}async function Oi(n,e){const{error:s}=await x.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",n);if(s)throw s}async function fa(n){if(!n.length)return[];const e=[];for(const s of n){const{data:a}=await x.storage.from("homework").createSignedUrl(s,3600);if(a?.signedUrl){const d=s.split("/");e.push({path:s,url:a.signedUrl,name:d[d.length-1]||"Файл"})}}return e}async function Vt(n){const{data:e,error:s}=await x.rpc("send_teacher_message",{p_title:n.title,p_body:n.body,p_audience:n.audience,p_audience_ref:n.audienceRef,p_assignment_id:null});if(s)throw s;return(async()=>{try{let a=[];if(n.audience==="student"&&n.audienceRef)a=[n.audienceRef];else if(n.audience==="group"&&n.audienceRef){const{data:d}=await x.from("group_members").select("student_id").eq("group_id",n.audienceRef);a=(d??[]).map(i=>i.student_id)}a.length>0&&await x.functions.invoke("send-push",{body:{student_ids:a,title:n.title,body:n.body,data:{target:"notifications",audience:n.audience}}})}catch{}})(),Number(e??0)}async function Pi(n){const{data:e,error:s}=await x.from("messages").select("*").eq("sender_id",n).order("created_at",{ascending:!1}).limit(25);if(s)throw s;return e??[]}async function Di(n){const{data:e,error:s}=await x.from("group_members").select("group_id, groups(*)").eq("student_id",n);if(s)throw s;const a=[];for(const c of e??[])c.groups&&!c.groups.archived_at&&a.push(c.groups);if(!a.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const d=a.map(c=>c.id),[i,o,r,u]=await Promise.all([x.from("assignments").select("*").in("group_id",d).order("created_at",{ascending:!1}),x.from("submissions").select("*").eq("student_id",n),x.from("written_subs").select("*").eq("student_id",n),x.from("assignment_refs").select("assignment_id, body")]),p=i.data??[],f={};for(const c of o.data??[])f[c.assignment_id]=c;const l={};for(const c of r.data??[])l[c.assignment_id]=c;const m={};for(const c of u.data??[])c.body&&(m[c.assignment_id]=c.body);return{groups:a,assignments:p,quizSubs:f,writtenSubs:l,refs:m}}async function Bi(n){const{error:e}=await x.rpc("leave_group",{p_group_id:n});if(e)throw e}async function Hi(n){const{data:e,error:s}=await x.rpc("get_homework_questions",{p_assignment_id:n});if(s)throw s;const a=e??[],d=P.prefs.lang;if(d==="ru"||!a.length)return a;const{data:i}=await x.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",d).eq("status","published").in("entity_id",a.map(r=>String(r.id)));if(!i?.length)return a;const o=new Map;for(const r of i)r.text&&o.set(`${r.entity_id}:${r.field}`,r.text);return a.map(r=>({...r,prompt_ru:o.get(`${r.id}:prompt_ru`)??o.get(`${r.id}:text`)??r.prompt_ru,explanation:o.get(`${r.id}:explanation`)??r.explanation,payload:Jt(r.payload,o.get(`${r.id}:payload_json`))}))}async function Wi(n,e,s){const{data:a,error:d}=await x.rpc("submit_homework_quiz",{p_assignment_id:n,p_score:Math.round(e),p_answers:s??[]});if(d)throw d;return a}async function Ui(n,e,s){const a=Array.from(s).slice(0,10),d=[];for(let i=0;i<a.length;i++){const o=a[i],r=o.name.replace(/[^a-zA-Z0-9._-]/g,"_"),u=`${n}/${e}/${Date.now()}_${i+1}_${r}`,{error:p}=await x.storage.from("homework").upload(u,o,{upsert:!0,contentType:o.type||"image/jpeg"});if(p)throw p;d.push(u)}return d}async function Fi(n){const{data:e,error:s}=await x.rpc("submit_written_homework",{p_assignment_id:n.assignmentId,p_note:n.note,p_files:n.files});if(s)throw s;return e}async function Vi(n){const{data:e,error:s}=await x.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",n).order("message_id",{ascending:!1}).limit(30);if(s)throw s;const a=[];for(const d of e??[])d.messages&&a.push({message_id:d.message_id,read_at:d.read_at,title:d.messages.title,body:d.messages.body,audience_label:d.messages.audience_label,assignment_id:d.messages.assignment_id,created_at:d.messages.created_at});return a.sort((d,i)=>d.created_at<i.created_at?1:-1),a}async function Dt(n){await x.rpc("mark_message_read",{p_message_id:n})}async function Gi(){await x.rpc("mark_all_messages_read")}async function Ki(n){const{error:e}=await x.rpc("delete_my_notification",{p_message_id:n});if(e)throw e}async function Qi(){const{error:n}=await x.rpc("clear_my_notifications");if(n)throw n}const Gt=[{id:"el:TL2AdQgi37ZHBi9kafrE",label:"Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)",gender:"m",sampleUrl:"./demo-el/mohammed_v4_r1.mp3"},{id:"el:BrKeRgI6Ivb2zWjD6qte",label:"Celil · ElevenLabs v4 (Ясир · классическая Фусха)",gender:"m",sampleUrl:"./demo-el/celil_v4_r1.mp3"},{id:"el:AaPQgKx5hTECmrEMhiZn",label:"Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)",gender:"m",sampleUrl:"./demo-el/mahmoud_v4_r1.mp3"},{id:"el:brtiSvnurnJNVsq4iW0N",label:"Farah · ElevenLabs v4 (Женский · Устаза Сальма)",gender:"f",sampleUrl:"./demo-el-f/farah_r7.mp3"},{id:"el:XqBsupHsDWDlQoYIcsuE",label:"Zagu · ElevenLabs v4 (Женский · Марьям)",gender:"f",sampleUrl:"./demo-el-f/zagu_r7.mp3"},{id:"el:AHbaqQt1RVWdzjGu18Q4",label:"Leen · ElevenLabs v4 (Женский · Амина)",gender:"f",sampleUrl:"./demo-el-f/leen_r7.mp3"},{id:"ar-SA-HamedNeural",label:"Хамед (Azure · Сауд. Аравия)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function Le(n){const{data:e}=await x.from("lessons").select("content_version").eq("id",n).maybeSingle();e&&await x.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",n)}async function As(n){const e=String(n.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),s=`human/${n.targetKind}/${e}.${n.ext}`,a=await x.storage.from("audio").upload(s,n.fileOrBlob,{contentType:n.contentType,upsert:!0});if(a.error)throw a.error;const d=`${x.storage.from("audio").getPublicUrl(s).data.publicUrl}?v=${Date.now()}`;if(n.targetKind==="w"){const{error:i}=await x.from("words").update({audio_url:d}).eq("id",Number(n.targetId));if(i)throw i}else if(n.targetKind==="we"){const{error:i}=await x.from("word_examples").update({audio_url:d}).eq("id",Number(n.targetId));if(i)throw i}else if(n.targetKind==="l"){const{error:i}=await x.from("dialog_lines").update({audio_url:d}).eq("id",Number(n.targetId));if(i)throw i}else if(n.targetKind==="ex"){const{error:i}=await x.from("exercises").update({audio_url:d}).eq("id",Number(n.targetId));if(i)throw i}else if(n.targetKind==="source"){const{error:i}=await x.from("islamic_sources").update({audio_url:d}).eq("id",String(n.targetId));if(i)throw i}else if(n.targetKind==="alpha"&&n.lessonId&&n.alphaKey){const{data:i,error:o}=await x.from("lesson_sections").select("id, config").eq("lesson_id",n.lessonId).eq("kind","alphabet").maybeSingle();if(o)throw o;if(i){const r=i.config||{},u={...r.audio_map||{},[n.alphaKey]:d},{error:p}=await x.from("lesson_sections").update({config:{...r,audio_map:u}}).eq("id",i.id);if(p)throw p}}return n.lessonId&&await Le(n.lessonId),d}async function Kt(n){const{data:e,error:s}=await x.functions.invoke("tts",{body:n});if(s)throw new Error(s.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function Ts(){const[n,e,s,a,d]=await Promise.all([x.from("levels").select("*").order("sort").order("number"),x.from("modules").select("*").order("sort").order("number"),x.from("chapters").select("*").order("sort").order("number"),x.from("lessons").select("*").order("sort").order("number"),x.from("characters").select("*").order("id")]);if(n.error)throw n.error;return{levels:n.data??[],modules:e.data??[],chapters:s.data??[],lessons:a.data??[],characters:d.data??[]}}async function Xi(){const[n,e]=await Promise.all([x.from("islamic_sources").select("*").order("created_at",{ascending:!1}),x.from("content_source_links").select("*").order("id",{ascending:!1})]);if(n.error)throw n.error;return{sources:n.data??[],links:e.data??[]}}async function Ji(){const[n,e]=await Promise.all([x.from("languages").select("*").order("sort"),x.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(n.error)throw n.error;return{languages:n.data??[],translations:e.data??[]}}async function Yi(){const[n,e,s,a,d,i,o,r]=await Promise.all([x.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),x.from("levels").select("id",{count:"exact",head:!0}),x.from("modules").select("id",{count:"exact",head:!0}),x.from("chapters").select("id",{count:"exact",head:!0}),x.from("lessons").select("id",{count:"exact",head:!0}),x.from("words").select("id",{count:"exact",head:!0}),x.from("exercises").select("id",{count:"exact",head:!0}),x.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:n.data??[],counts:{levels:e.count??0,modules:s.count??0,chapters:a.count??0,lessons:d.count??0,words:i.count??0,exercises:o.count??0,verifiedSources:r.count??0}}}async function Zi(n,e){const{error:s}=await x.from("profiles").update({role:e}).eq("id",n);if(s)throw s}const en=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat","listening_comprehension"]),tn=new Set(["listening","speaking","reading","writing","grammar_vocab"]),sn=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function an(n){const e=n.replace(/\r\n/g,`
`).split(`
`).map(o=>o.trim()).filter(o=>o.length>0);if(e.length<2)return[];const s=e[0],a=s.split(";").length>s.split(",").length?";":",",d=o=>{const r=[];let u="",p=!1;for(let f=0;f<o.length;f++){const l=o[f];l==='"'?p&&o[f+1]==='"'?(u+='"',f++):p=!p:l===a&&!p?(r.push(u.trim()),u=""):u+=l}return r.push(u.trim()),r},i=d(s).map(o=>o.replace(/^\uFEFF/,"").trim());return e.slice(1).map(o=>{const r=d(o),u={};return i.forEach((p,f)=>{p&&(u[p]=r[f]??"")}),u})}function nn(n,e,s){let a=[];if(e==="json"){const o=JSON.parse(s);if(!Array.isArray(o))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");a=o}else if(a=an(s),!a.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const d=a.map((o,r)=>{const u=[],p=r+1;if(n==="words"){const v=String(o.ar_vocalized??o.ar??"").trim(),w=String(o.ru??"").trim(),y=String(o.part_of_speech??"").trim()||null,q=String(o.gender??"").trim()||null;return v?/[\u0600-\u06FF]/.test(v)||u.push("Поле ar_vocalized не содержит арабских букв"):u.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),w||u.push("Отсутствует русский перевод (ru)"),y&&!sn.has(y)&&u.push(`Недопустимая часть речи: ${y}`),q&&q!=="m"&&q!=="f"&&u.push("Пол (gender) должен быть m, f или пустым"),{rowNum:p,valid:u.length===0,errors:u,summaryAr:v||"—",summaryRu:w||"—",normalized:{ar_vocalized:v,ru:w,transcription:String(o.transcription??"").trim()||null,part_of_speech:y,gender:q,plural_ar:String(o.plural_ar??"").trim()||null,root:String(o.root??"").trim()||null,grammar_notes:String(o.grammar_notes??"").trim()||null,tts_hint:String(o.tts_hint??"").trim()||null,status:o.status==="published"||o.status==="reviewed"?o.status:"published"}}}if(n==="dialog_lines"){const v=String(o.ar_vocalized??o.ar??"").trim(),w=String(o.ru??"").trim(),y=String(o.speaker_slot??"a").trim(),q=String(o.voice??"m").trim();return v||u.push("Отсутствует арабская реплика (ar_vocalized)"),w||u.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(y)||u.push("speaker_slot должен быть a, b, c или narrator"),q!=="m"&&q!=="f"&&u.push("voice должен быть m или f"),{rowNum:p,valid:u.length===0,errors:u,summaryAr:v||"—",summaryRu:w||"—",normalized:{speaker_slot:y,speaker_name_ar:String(o.speaker_name_ar??"").trim()||null,voice:q,ar_vocalized:v,ru:w,tts_hint:String(o.tts_hint??"").trim()||null,sort:Number(o.sort??p)}}}const f=String(o.type??"").trim(),l=String(o.skill??"grammar_vocab").trim(),m=String(o.prompt_ru??"").trim(),c=String(o.prompt_ar??"").trim()||null;let h={};if(en.has(f)||u.push(`Неизвестный тип упражнения: "${f}"`),tn.has(l)||u.push(`Неизвестный навык (skill): "${l}"`),m||u.push("Отсутствует формулировка задания (prompt_ru)"),typeof o.payload=="object"&&o.payload!==null)h=o.payload;else if(typeof o.payload=="string"&&o.payload.trim())try{h=JSON.parse(o.payload)}catch{u.push("Поле payload содержит некорректный JSON")}else typeof o.options=="string"&&o.options.trim()&&(h={options:o.options.split("|").map(v=>v.trim()),correct:Number(o.correct??0)});return{rowNum:p,valid:u.length===0,errors:u,summaryAr:c||f,summaryRu:m||"—",normalized:{type:f,skill:l,prompt_ru:m,prompt_ar:c,payload:h,explanation:String(o.explanation??"").trim()||null,difficulty:Number(o.difficulty??1),status:"published",sort:Number(o.sort??p)}}}),i=d.filter(o=>o.valid).length;return{kind:n,total:d.length,validCount:i,errorCount:d.length-i,rows:d}}async function ln(n,e,s){if(s.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const a=s.rows.map(o=>o.normalized);if(!a.length)return 0;if(s.kind==="words"){const{data:o,error:r}=await x.from("words").insert(a).select("id");if(r)throw r;const u=(o??[]).map((p,f)=>({lesson_id:n,word_id:p.id,is_new:!0,sort:f+1}));if(u.length){const{error:p}=await x.from("lesson_words").insert(u);if(p)throw p}return await Le(n),u.length}if(s.kind==="dialog_lines"){const o=a.map(u=>({...u,lesson_id:n,section_id:e})),{error:r}=await x.from("dialog_lines").insert(o);if(r)throw r;return await Le(n),o.length}const d=a.map(o=>({...o,lesson_id:n,section_id:e})),{error:i}=await x.from("exercises").insert(d);if(i)throw i;return await Le(n),d.length}function Ye(n){return n?n.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':n.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':n.includes("/el/")?'<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class rn{recorder=new la;clip=null;timerHandle=null;elapsedSec=0;open(e,s){this.close();const a=document.createElement("div");a.className="studio-backdrop",a.id="arabic-room-audio-studio";let d=e.defaultGender==="f"?"el:brtiSvnurnJNVsq4iW0N":"el:TL2AdQgi37ZHBi9kafrE",i="-12%",o=e.currentTtsHint??"",r="",u=!1;const p=()=>{a.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${t(e.label)}</b>
              ${Ye(e.currentAudioUrl)}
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
                <button type="button" class="btn ${this.recorder.isRecording?"danger-btn":"gold"}" id="studio-rec-btn" ${u?"disabled":""}>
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
                    value="${t(o)}"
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
                      ${Gt.map(h=>`<option value="${t(h.id)}" ${h.id===d?"selected":""}>${t(h.label)}</option>`).join("")}
                    </select>
                    <button type="button" class="btn outline sm" id="studio-audition-voice" title="Послушать образец голоса диктора">
                      ${oe} Образец
                    </button>
                  </div>
                </div>

                <div class="field">
                  <label class="small" style="font-weight:700">Темп чтения:</label>
                  <select id="studio-rate-sel" class="admin-select">
                    <option value="-18%" ${i==="-18%"?"selected":""}>Медленно для начинающих (-18%)</option>
                    <option value="-12%" ${i==="-12%"?"selected":""}>Учебный темп по умолчанию (-12%)</option>
                    <option value="-6%" ${i==="-6%"?"selected":""}>Умеренный темп (-6%)</option>
                    <option value="0%" ${i==="0%"?"selected":""}>Естественный разговорный (0%)</option>
                  </select>
                </div>

                <button type="button" class="btn" id="studio-run-tts" style="width:100%" ${u?"disabled":""}>
                  ⚡ Сгенерировать и сохранить через Azure TTS
                </button>
              `}
            </div>
          </div>
        </div>
      `,a.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),a.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&Q.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const f=a.querySelector("#studio-tts-hint");f?.addEventListener("input",()=>{o=f.value}),a.querySelector("#ins-ana")?.addEventListener("click",()=>{o=(o?o+" ":"")+"{ph:ˈʔa.na|أَنَا}",p()}),a.querySelector("#ins-break")?.addEventListener("click",()=>{o=o+"{br:240}",p()}),a.querySelector("#ins-clear")?.addEventListener("click",()=>{o="",p()});const l=a.querySelector("#studio-voice-sel");l?.addEventListener("change",()=>{d=l.value}),a.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const h=Gt.find(v=>v.id===d);h&&Q.speakArabic("",h.gender,h.sampleUrl,!1)});const m=a.querySelector("#studio-rate-sel");m?.addEventListener("change",()=>{i=m.value}),a.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{r="Обработка и нормализация WAV…",p(),this.clip=await this.recorder.stop(),r="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(h){r=`Ошибка обработки записи: ${h.message}`}p();return}try{Q.stop(),await this.recorder.start(),this.elapsedSec=0,r="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,p()},1e3),p()}catch(h){r=`Не удалось получить доступ к микрофону: ${h.message}`,p()}}),a.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){u=!0,r="Загрузка живой записи WAV в Supabase Storage…",p();try{const h=await As({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=h,r="✓ Живая запись диктора сохранена и подключена к уроку!",u=!1,p(),s(h)}catch(h){u=!1,r=`Ошибка сохранения: ${h.message}`,p()}}});const c=a.querySelector("#studio-file-input");c?.addEventListener("change",async()=>{const h=c.files?.[0];if(h){u=!0,r=`Загрузка файла «${h.name}» в Supabase Storage…`,p();try{const v=(h.name.split(".").pop()||"mp3").toLowerCase(),w=await As({fileOrBlob:h,ext:v,contentType:h.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=w,r="✓ Аудиофайл успешно загружен и привязан к уроку!",u=!1,p(),s(w)}catch(v){u=!1,r=`Ошибка загрузки файла: ${v.message}`,p()}}}),a.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{u=!0,r="Генерация озвучки через облачный Azure Neural TTS…",p();try{const h=`${e.kind}:${e.id}`,v=await Kt({item:h,tts_hint:o,voice_override:d,rate:i});if(v.errors.length)throw new Error(v.errors.join("; "));const w=v.urls[h];w&&(e.currentAudioUrl=w,e.currentTtsHint=o||null,Q.speakArabic(e.arText,e.defaultGender||"m",w,!1),s(w)),u=!1,r="✓ Новая озвучка сгенерирована и воспроизводится!",p()}catch(h){u=!1,r=`Ошибка синтеза TTS: ${h.message}`,p()}})};document.body.appendChild(a),p()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const Be=new rn;class on{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,s){const a=s.profile?.role;if(a!=="admin"&&a!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const d=a==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const i=await Ts();if(!this.selectedLessonId&&i.lessons.length>0){const r=i.lessons.find(u=>u.lesson_type==="standard")||i.lessons[0];this.selectedLessonId=r.id}const o=async()=>{const r=await Ts(),u=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",d],["sources","🕌 Исламские источники",d],["translations","🌍 Переводы",d],["import","📥 Массовый импорт (Dry-Run)",d],["stats","📊 Статистика и роли",d]];e.innerHTML=`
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
            ${u.filter(([,,f])=>f).map(([f,l])=>`<button type="button" class="ltab ${this.tab===f?"active":""}" data-admin-tab="${f}">${l}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>s.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>s.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>s.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(f=>{f.addEventListener("click",()=>{Q.stop(),this.tab=f.dataset.adminTab||"lesson_studio",this.flash=null,o()})});const p=e.querySelector("#admin-tab-slot");p&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(p,r,d,s,o):this.tab==="tree"?this.renderTreeTab(p,r,s,o):this.tab==="sources"?await this.renderSourcesTab(p,r.lessons,s.profile?.id||null,o):this.tab==="translations"?await this.renderTranslationsTab(p,o):this.tab==="import"?this.renderImportTab(p,r.lessons,s,o):this.tab==="stats"&&await this.renderStatsTab(p,s.profile?.id||"",r.levels,o))};await o()}catch(i){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${t(i.message)}</p></div>`}}async renderLessonStudioTab(e,s,a,d,i){if(!s.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const o=s.lessons.find(c=>c.id===this.selectedLessonId)||s.lessons[0];this.selectedLessonId=o.id,this.bundle=await Yt(o,!0);const r=this.bundle,p=r.sections.find(c=>c.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${s.lessons.map(c=>`<option value="${c.id}" ${c.id===o.id?"selected":""}>[${c.status.toUpperCase()}] #${c.id} · ${t(c.title)}</option>`).join("")}
            </select>
          </div>

          <div class="row">
            ${a?`
              <select id="adm-lesson-status" class="admin-select">
                <option value="draft" ${o.status==="draft"?"selected":""}>Статус: Черновик (draft)</option>
                <option value="reviewed" ${o.status==="reviewed"?"selected":""}>Статус: Проверен (reviewed)</option>
                <option value="published" ${o.status==="published"?"selected":""}>Статус: Опубликован (published)</option>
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
            ${Gt.map(c=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${t(c.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${t(c.sampleUrl)}">${oe} Слушать</button>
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
                <button type="button" class="icon-btn" data-quick-play="${t(h)}" title="Слушать">${oe}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${t(c)}</span>
                ${h.includes("/human/")?'<span class="badge ok">🎙</span>':""}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${t(c)}" data-alpha-url="${t(h)}">🎙</button>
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
                  ${Ye(c.audio_url)}
                  ${c.tts_hint?`<span class="badge" title="${t(c.tts_hint)}">🔧 Настроена фонетика TTS</span>`:""}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${t(c.ar_vocalized)}</div>
                <div class="small muted">${t(c.ru)}</div>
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
                    ${r.sections.filter(c=>c.kind==="dialog"||c.kind==="text").map(c=>`<option value="${c.id}">${t(c.title)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Персонаж</label>
                  <select name="character_id" class="admin-select">
                    <option value="">—</option>
                    ${s.characters.map(c=>`<option value="${c.id}" data-gender="${c.gender}">${t(c.name_ru)} (${t(c.name_ar)})</option>`).join("")}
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
                  ${c.part_of_speech?`<span class="badge">${t(kt(c.part_of_speech))}</span>`:""}
                  ${c.root?`<span class="badge ar">${t(c.root)}</span>`:""}
                  ${Ye(c.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${t(c.ar_vocalized)}</span>
                  <span>— <b>${t(c.ru)}</b></span>
                  ${c.transcription?`<span class="small muted">[${t(c.transcription)}]</span>`:""}
                </div>
                ${c.examples.length?`<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${c.examples.map(h=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${t(h.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${h.id}" data-we-ar="${t(h.ar_vocalized)}" data-we-url="${t(h.audio_url||"")}">🎙 пример</button>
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
                  <span class="badge">${t(c.type)} · ${t(c.skill)}</span>
                  ${c.audio_url?Ye(c.audio_url):""}
                </div>
                <div style="font-weight:700">${t(c.prompt_ru)}</div>
                ${c.prompt_ar?`<div class="ar" style="font-size:21px">${t(c.prompt_ar)}</div>`:""}
              </div>
              <div class="row">
                ${c.audio_url?`<button type="button" class="icon-btn" data-quick-play="${t(c.audio_url)}">${oe}</button>`:""}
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
    `;const f=e.querySelector("#adm-lesson-picker");f?.addEventListener("change",()=>{this.selectedLessonId=Number(f.value),i()});const l=e.querySelector("#adm-lesson-status");l?.addEventListener("change",async()=>{const c=l.value,{error:h}=await x.from("lessons").update({status:c}).eq("id",o.id);h?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${h.message}`:(this.flash=`Статус урока обновлён на «${c}».`,await d.onCurriculumChanged()),i()});const m=async c=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await i();try{const h=await Kt({lesson_id:o.id,force:c});this.flash=h.errors.length?`Озвучено: ${h.done}, ошибки: ${h.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${h.done}!`,await d.onCurriculumChanged()}catch(h){this.flash=`Ошибка пакетной озвучки: ${h.message}`}await i()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>m(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>m(!0)),e.querySelectorAll("[data-audition-url]").forEach(c=>{c.addEventListener("click",()=>{Q.speakArabic("","m",c.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(c=>{c.addEventListener("click",()=>{Q.speakArabic("","m",c.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(c=>{c.addEventListener("click",()=>{const h=c.dataset.openAlphaStudio||"",v=c.dataset.alphaUrl||null;Be.open({kind:"alpha",id:`l${o.id}_${h}`,label:`Буква / слог «${h}»`,arText:h,currentAudioUrl:v,lessonId:o.id,alphaKey:h},async()=>{await d.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-play-line]").forEach(c=>{c.addEventListener("click",()=>{const h=r.lines.find(v=>v.id===Number(c.dataset.playLine));h&&Q.speakArabic(h.ar_vocalized,h.voice,h.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(c=>{c.addEventListener("click",()=>{const h=r.lines.find(v=>v.id===Number(c.dataset.studioLine));h&&Be.open({kind:"l",id:h.id,label:`Реплика #${h.sort}`,arText:h.ar_vocalized,currentAudioUrl:h.audio_url,currentTtsHint:h.tts_hint,defaultGender:h.voice,lessonId:o.id},async()=>{await d.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-del-line]").forEach(c=>{c.addEventListener("click",async()=>{const h=Number(c.dataset.delLine);await x.from("dialog_lines").delete().eq("id",h),await Le(o.id),this.flash="Реплика удалена.",i()})}),e.querySelectorAll("[data-play-word]").forEach(c=>{c.addEventListener("click",()=>{const h=r.words.find(v=>v.id===Number(c.dataset.playWord));h&&Q.speakArabic(h.ar_vocalized,"m",h.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(c=>{c.addEventListener("click",()=>{const h=r.words.find(v=>v.id===Number(c.dataset.studioWord));h&&Be.open({kind:"w",id:h.id,label:`Слово «${h.ru}»`,arText:h.ar_vocalized,currentAudioUrl:h.audio_url,currentTtsHint:h.tts_hint,defaultGender:"m",lessonId:o.id},async()=>{await d.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-studio-we]").forEach(c=>{c.addEventListener("click",()=>{const h=Number(c.dataset.studioWe),v=c.dataset.weAr||"",w=c.dataset.weUrl||null;Be.open({kind:"we",id:h,label:"Пример к слову",arText:v,currentAudioUrl:w,defaultGender:"m",lessonId:o.id},async()=>{await d.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-studio-ex]").forEach(c=>{c.addEventListener("click",()=>{const h=r.exercises.find(w=>w.id===Number(c.dataset.studioEx));if(!h)return;const v=String(h.payload?.tts_text||h.prompt_ar||"");Be.open({kind:"ex",id:h.id,label:`Упражнение #${h.sort}`,arText:v||h.prompt_ru,currentAudioUrl:h.audio_url,currentTtsHint:typeof h.payload?.tts_text=="string"?h.payload.tts_text:null,defaultGender:"m",lessonId:o.id},async()=>{await d.onCurriculumChanged(),i()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async c=>{c.preventDefault();const h=new FormData(c.currentTarget),v=(r.lines[r.lines.length-1]?.sort??0)+1,{error:w}=await x.from("dialog_lines").insert({lesson_id:o.id,section_id:h.get("section_id")?Number(h.get("section_id")):null,character_id:h.get("character_id")?Number(h.get("character_id")):null,speaker_slot:String(h.get("speaker_slot")||"a"),voice:String(h.get("voice")||"m"),ar_vocalized:String(h.get("ar_vocalized")||"").trim(),ru:String(h.get("ru")||"").trim(),tts_hint:String(h.get("tts_hint")||"").trim()||null,sort:v});this.flash=w?`Ошибка: ${w.message}`:"✓ Реплика добавлена в урок!",w||await Le(o.id),i()}),e.querySelector("#form-add-word")?.addEventListener("submit",async c=>{c.preventDefault();const h=new FormData(c.currentTarget),{data:v,error:w}=await x.from("words").insert({ar_vocalized:String(h.get("ar_vocalized")||"").trim(),ru:String(h.get("ru")||"").trim(),transcription:String(h.get("transcription")||"").trim()||null,root:String(h.get("root")||"").trim()||null,plural_ar:String(h.get("plural_ar")||"").trim()||null,part_of_speech:String(h.get("part_of_speech")||"noun"),gender:String(h.get("gender")||"")||null,grammar_notes:String(h.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(w||!v){this.flash=`Ошибка сохранения слова: ${w?.message||""}`,i();return}await x.from("lesson_words").insert({lesson_id:o.id,word_id:v.id,is_new:!0,sort:r.words.length+1}),await Le(o.id),this.flash="✓ Слово добавлено в словарь урока!",i()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async c=>{c.preventDefault();const h=new FormData(c.currentTarget),v=String(h.get("options_pipe")||"").split("|").map(b=>b.trim()).filter(Boolean),w=String(h.get("type")||"ar2ru"),y=String(h.get("prompt_ar")||"").trim()||null,q={options:v,correct:0};w==="listen_pick"&&y&&(q.tts_text=y);const{error:S}=await x.from("exercises").insert({lesson_id:o.id,type:w,skill:String(h.get("skill")||"grammar_vocab"),prompt_ru:String(h.get("prompt_ru")||"").trim(),prompt_ar:w==="listen_pick"?null:y,payload:q,explanation:String(h.get("explanation")||"").trim()||null,status:"published",sort:r.exercises.length+1});this.flash=S?`Ошибка: ${S.message}`:"✓ Упражнение создано!",S||await Le(o.id),i()})}renderTreeTab(e,s,a,d){e.innerHTML=`
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <!-- Создание Модуля -->
        <form id="form-create-module" class="card">
          <h3 style="margin-top:0">+ Новый модуль</h3>
          <div class="field">
            <label class="small">Уровень</label>
            <select name="level_id" class="admin-select" required>
              ${s.levels.map(i=>`<option value="${i.id}">${t(i.title)}</option>`).join("")}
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
              ${s.modules.map(i=>`<option value="${i.id}">${t(i.title)}</option>`).join("")}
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
              ${s.chapters.map(i=>`<option value="${i.id}">${t(i.title)}</option>`).join("")}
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
          ${s.levels.map(i=>{const o=s.modules.filter(r=>r.level_id===i.id);return`
                <div style="padding:12px 14px;border-radius:14px;background:var(--bg);border:1px solid var(--border)">
                  <div class="row" style="justify-content:space-between;gap:10px">
                    <div class="row" style="gap:8px">
                      <b>${t(i.title)} (${t(i.code)})</b>
                      <span class="badge ${i.status==="published"?"ok":"warn"}">
                        ${i.status==="published"?"Виден ученикам":"Скрыт от учеников"}
                      </span>
                    </div>
                    <select class="admin-select" data-lv-status="${i.id}" data-lv-title="${t(i.title)}" style="width:auto">
                      <option value="draft" ${i.status==="draft"?"selected":""}>Скрыт от учеников (draft)</option>
                      <option value="published" ${i.status==="published"?"selected":""}>Виден ученикам (published)</option>
                    </select>
                  </div>
                  ${o.map(r=>{const u=s.chapters.filter(p=>p.module_id===r.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${t(r.title)} <span class="badge">${r.status}</span></div>
                          ${u.map(p=>{const f=s.lessons.filter(l=>l.chapter_id===p.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${t(p.title)}:</span>
                                  ${f.map(l=>`<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${l.id}">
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
    `,e.querySelectorAll("[data-lv-status]").forEach(i=>{i.addEventListener("change",async()=>{const o=i.value,r=i.dataset.lvTitle||"Уровень";await x.from("levels").update({status:o}).eq("id",Number(i.dataset.lvStatus)),navigator.serviceWorker?.controller?.postMessage("clear-api"),this.flash=o==="published"?`✓ «${r}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`:`✓ «${r}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`,await a.onCurriculumChanged(),d()})}),e.querySelectorAll("[data-jump-lesson]").forEach(i=>{i.addEventListener("click",()=>{this.selectedLessonId=Number(i.dataset.jumpLesson),this.tab="lesson_studio",d()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async i=>{i.preventDefault();const o=new FormData(i.currentTarget),r=Number(o.get("number")||1),{error:u}=await x.from("modules").insert({level_id:Number(o.get("level_id")),number:r,title:String(o.get("title")||"").trim(),title_ar:String(o.get("title_ar")||"").trim()||null,status:String(o.get("status")||"draft"),sort:r});this.flash=u?`Ошибка: ${u.message}`:"✓ Модуль создан!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async i=>{i.preventDefault();const o=new FormData(i.currentTarget),r=Number(o.get("number")||1),{error:u}=await x.from("chapters").insert({module_id:Number(o.get("module_id")),number:r,title:String(o.get("title")||"").trim(),theme:String(o.get("theme")||"").trim()||null,status:String(o.get("status")||"draft"),sort:r});this.flash=u?`Ошибка: ${u.message}`:"✓ Глава создана!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async i=>{i.preventDefault();const o=new FormData(i.currentTarget),r=Number(o.get("number")||1),u=String(o.get("lesson_type")||"standard"),{data:p,error:f}=await x.from("lessons").insert({chapter_id:Number(o.get("chapter_id")),number:r,title:String(o.get("title")||"").trim(),title_ar:String(o.get("title_ar")||"").trim()||null,lesson_type:u,status:"draft",sort:r}).select("id").single();if(f||!p){this.flash=`Ошибка: ${f?.message||""}`,d();return}await x.from("lesson_sections").insert([{lesson_id:p.id,kind:u==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:p.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:p.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:p.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:p.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=p.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await a.onCurriculumChanged(),d()})}async renderSourcesTab(e,s,a,d){const{sources:i,links:o}=await Xi();e.innerHTML=`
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
        ${i.map(r=>{const u=o.filter(f=>f.source_id===r.id).map(f=>s.find(l=>l.id===f.lesson_id)?.title||`Урок #${f.lesson_id}`),p=r.source_type==="quran"&&r.surah_number&&r.ayah_from?`${String(r.surah_number).padStart(3,"0")}${String(r.ayah_from).padStart(3,"0")}`:null;return`
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${r.verification_status==="verified"?"ok":"warn"}">
                      ${r.verification_status==="verified"?"✓ Проверено редактором":r.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${t(r.source_type)}</span>
                    ${Ye(r.audio_url)}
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
                  ${u.length?` · Привязан к: <b>${t(u.join(", "))}</b>`:""}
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
    `,e.querySelectorAll("[data-play-src]").forEach(r=>{r.addEventListener("click",()=>{Q.speakArabic("","m",r.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.mirrorHusary||"",p=r.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${p}) в наш Supabase Storage…`,await d();try{const f=await Kt({quran_sources:[{source_id:u,ayah_code:p}]});this.flash=f.errors.length?`Ошибка загрузки: ${f.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${p}) сохранена в Supabase Storage!`}catch(f){this.flash=`Ошибка: ${f.message}`}await d()})}),e.querySelectorAll("[data-studio-src]").forEach(r=>{r.addEventListener("click",()=>{const u=i.find(p=>p.id===r.dataset.studioSrc);u&&Be.open({kind:"source",id:u.id,label:u.title,arText:u.ar_text,currentAudioUrl:u.audio_url,disableAiTts:u.source_type==="quran"},()=>d())})}),e.querySelectorAll("[data-verify-form]").forEach(r=>{r.addEventListener("submit",async u=>{u.preventDefault();const p=r.dataset.verifyForm||"",f=new FormData(r),{error:l}=await x.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:a,reviewed_at:new Date().toISOString(),reviewer_notes:String(f.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",p);this.flash=l?`Ошибка верификации: ${l.message}`:"✓ Источник верифицирован и разрешён к публикации!",d()})}),e.querySelectorAll("[data-set-draft]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.setDraft||"",{error:p}=await x.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",u);this.flash=p?`Ошибка: ${p.message}`:"Источник переведён в статус Draft.",d()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async r=>{r.preventDefault();const u=new FormData(r.currentTarget),f={source_type:String(u.get("source_type")||"quran"),title:String(u.get("title")||"").trim(),ar_text:String(u.get("ar_text")||"").trim(),ru_translation:String(u.get("ru_translation")||"").trim(),surah_number:u.get("surah_number")?Number(u.get("surah_number")):null,surah_name_ru:String(u.get("surah_name_ru")||"").trim()||null,ayah_from:u.get("ayah_from")?Number(u.get("ayah_from")):null,ayah_to:u.get("ayah_from")?Number(u.get("ayah_from")):null,collection_name:String(u.get("collection_name")||"").trim()||null,hadith_number:String(u.get("hadith_number")||"").trim()||null,authenticity_grade:String(u.get("authenticity_grade")||"")||null,bibliography_ref:String(u.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:l,error:m}=await x.from("islamic_sources").insert(f).select("id").single();if(m||!l){this.flash=`Ошибка сохранения источника: ${m?.message||""}`,d();return}const c=Number(u.get("lesson_id")||0);c>0&&await x.from("content_source_links").insert({source_id:l.id,lesson_id:c,target_type:"lesson",target_id:c}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",d()})}async renderTranslationsTab(e,s){const{languages:a,translations:d}=await Ji();e.innerHTML=`
      <div class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 8px">🌍 Поддерживаемые языки платформы (п. 10 ТЗ)</h3>
        <div class="row">
          ${a.map(i=>`
            <label class="seg-btn ${i.is_active?"active":""}" style="cursor:pointer">
              <input type="checkbox" data-toggle-lang="${t(i.code)}" ${i.is_active?"checked":""} style="margin-right:6px" />
              ${t(i.name)} (${t(i.code)})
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
              ${a.map(i=>`<option value="${t(i.code)}">${t(i.name)} (${t(i.code)})</option>`).join("")}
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
            ${d.map(i=>`
              <div class="admin-item-row">
                <div>
                  <span class="badge">${t(i.lang)}</span>
                  <span class="badge">${t(i.entity_type)} #${t(i.entity_id)} · ${t(i.field)}</span>
                  <div style="font-weight:700;margin-top:4px">${t(i.text)}</div>
                </div>
                <select
                  class="admin-select"
                  data-tr-entity="${t(i.entity_type)}"
                  data-tr-id="${t(i.entity_id)}"
                  data-tr-field="${t(i.field)}"
                  data-tr-lang="${t(i.lang)}"
                  style="width:auto"
                >
                  <option value="draft" ${i.status==="draft"?"selected":""}>draft</option>
                  <option value="reviewed" ${i.status==="reviewed"?"selected":""}>reviewed</option>
                  <option value="published" ${i.status==="published"?"selected":""}>published</option>
                </select>
              </div>
            `).join("")}
          </div>
        `}
      </section>
    `,e.querySelectorAll("[data-toggle-lang]").forEach(i=>{i.addEventListener("change",async()=>{await x.from("languages").update({is_active:i.checked}).eq("code",i.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",s()})}),e.querySelectorAll("[data-tr-entity]").forEach(i=>{i.addEventListener("change",async()=>{await x.from("translations").update({status:i.value,updated_at:new Date().toISOString()}).eq("entity_type",i.dataset.trEntity||"").eq("entity_id",i.dataset.trId||"").eq("field",i.dataset.trField||"").eq("lang",i.dataset.trLang||""),this.flash="Статус перевода обновлён.",s()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async i=>{i.preventDefault();const o=new FormData(i.currentTarget),{error:r}=await x.from("translations").upsert({lang:String(o.get("lang")),entity_type:String(o.get("entity_type")),entity_id:String(o.get("entity_id")).trim(),field:String(o.get("field")).trim(),text:String(o.get("text")).trim(),status:String(o.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=r?`Ошибка: ${r.message}`:"✓ Перевод сохранён!",s()})}renderImportTab(e,s,a,d){const i=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),o=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
              ${s.map(m=>`<option value="${m.id}" ${m.id===this.selectedLessonId?"selected":""}>#${m.id} · ${t(m.title)}</option>`).join("")}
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
                ${this.dryRunReport.rows.map(m=>`
                  <tr>
                    <td>${m.rowNum}</td>
                    <td>${m.valid?'<span class="badge ok">✓ OK</span>':'<span class="badge" style="color:var(--danger)">✕ Ошибка</span>'}</td>
                    <td class="ar" style="font-size:20px">${t(m.summaryAr)}</td>
                    <td>${t(m.summaryRu)}</td>
                    <td class="small" style="color:var(--danger)">${t(m.errors.join("; "))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `:""}
    `;const r=e.querySelector("#imp-lesson"),u=e.querySelector("#imp-kind"),p=e.querySelector("#imp-format"),f=e.querySelector("#imp-textarea");r?.addEventListener("change",()=>{this.selectedLessonId=Number(r.value)}),u?.addEventListener("change",()=>{this.importKind=u.value,this.dryRunReport=null,d()}),p?.addEventListener("change",()=>{this.importFormat=p.value,this.dryRunReport=null,d()}),f?.addEventListener("input",()=>{this.importRawText=f.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?o:i,this.dryRunReport=null,d()});const l=e.querySelector("#imp-file");l?.addEventListener("change",async()=>{const m=l.files?.[0];m&&(this.importFormat=m.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await m.text(),this.dryRunReport=null,d())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=nn(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(m){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${m.message}`}d()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const m=await ln(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${m}!`,this.dryRunReport=null,await a.onCurriculumChanged()}catch(m){this.flash=`Ошибка записи в БД: ${m.message}`}d()}})}async renderStatsTab(e,s,a,d){const{profiles:i,counts:o}=await Yi(),r=a.filter(u=>u.status==="published").sort((u,p)=>u.number-p.number);e.innerHTML=`
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <div class="card">
          <div class="small muted">Структура программы</div>
          <div style="font-size:28px;font-weight:800">${o.levels} уровней · ${o.lessons} уроков</div>
          <div class="small muted">Модулей: ${o.modules} · Глав: ${o.chapters}</div>
        </div>
        <div class="card">
          <div class="small muted">Учебная база</div>
          <div style="font-size:28px;font-weight:800">${o.words} слов · ${o.exercises} заданий</div>
          <div class="small muted">Верифицированных исламских источников: <b>${o.verifiedSources}</b></div>
        </div>
        <div class="card">
          <div class="small muted">Пользователи</div>
          <div style="font-size:28px;font-weight:800">${i.length}</div>
          <div class="small muted">Администраторы, преподаватели и ученики</div>
        </div>
      </div>

      <section class="card">
        <h3 style="margin:0 0 10px">Управление ролями пользователей (Администратор / Преподаватель / Ученик)</h3>
        <div class="list-stack">
          ${i.map(u=>`
            <div class="admin-item-row">
              <div>
                <b>${t(u.full_name||"Без имени")}</b>
                <div class="small muted">ID: ${t(u.id.slice(0,8))}… · XP: ${u.xp} · Серия: ${u.streak} дн.</div>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap">
                <select class="admin-select" data-level-user="${t(u.id)}" data-level-uname="${t(u.full_name||"Ученик")}" style="width:auto">
                  ${r.map(p=>`<option value="${p.id}" ${p.id===u.current_level_id?"selected":""}>${t(p.title)}</option>`).join("")}
                </select>
                <select class="admin-select" data-role-user="${t(u.id)}" style="width:auto" ${u.id===s?'disabled title="Нельзя снять роль администратора с самого себя"':""}>
                  <option value="student" ${u.role==="student"?"selected":""}>Ученик (student)</option>
                  <option value="teacher" ${u.role==="teacher"?"selected":""}>Преподаватель (teacher)</option>
                  <option value="admin" ${u.role==="admin"?"selected":""}>Администратор (admin)</option>
                </select>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-level-user]").forEach(u=>{u.addEventListener("change",async()=>{const p=u.dataset.levelUser||"",f=u.dataset.levelUname||"Ученик",l=Number(u.value||0),m=r.find(c=>c.id===l)?.title||"выбранный уровень";if(!(!p||!l)){if(!window.confirm(`Перевести пользователя «${f}» на «${m}»?`)){d();return}try{await ha(p,l),this.flash=`✓ Пользователь «${f}» переведён на «${m}».`}catch(c){this.flash=`Ошибка изменения уровня: ${c.message}`}d()}})}),e.querySelectorAll("[data-role-user]").forEach(u=>{u.addEventListener("change",async()=>{try{await Zi(u.dataset.roleUser||"",u.value),this.flash="Роль пользователя успешно обновлена."}catch(p){this.flash=`Ошибка изменения роли: ${p.message}`}d()})})}}const dn=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],cn=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function ga(n){const e=[...n];for(let s=e.length-1;s>0;s--){const a=Math.floor(Math.random()*(s+1));[e[s],e[a]]=[e[a],e[s]]}return e}function rt(n,e=s=>String(s)){if(n.length<2)return[...n];const s=n.map(e);if(new Set(s).size<2)return[...n];for(let a=0;a<12;a++){const d=ga(n);if(d.some((i,o)=>e(i)!==s[o]))return d}return[...n.slice(1),n[0]]}function un(n){const e=P.prefs.lang,s={ar2ru:"ex_type_ar2ru",ru2ar:"ex_type_ru2ar",listen_pick:"ex_type_listen",build_sentence:"ex_type_build",fill_blank:"ex_type_fill",compose_sentence:"ex_type_compose",matching:"ex_type_match",grammar_choice:"ex_type_grammar",dialog_comprehension:"ex_type_dlg_comp",reading_comprehension:"ex_type_read_comp",translate_sentence:"ex_type_translate",writing_prompt:"ex_type_writing",pronunciation_repeat:"ex_type_pron",listening_comprehension:"lc_badge"};return s[n]?L(e,s[n]):n}class ze{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;shuffledOptions=[];shuffledCorrectIdx=0;tilesPool=[];hintWordsPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,s){const a=s.exercises;if(!a.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(a[0],s.finalCheckMode);const d=()=>{if(this.index>=a.length){this.renderSummary(e,a.length,s,()=>{this.mount(e,s)});return}const i=a[this.index],o=Math.round(this.index/a.length*100),r=s.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${r?t(L(P.prefs.lang,"ex_final_badge")):t(un(i.type))}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} / ${a.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${o}%"></i></div>

          <h3 class="ex-prompt">${t(i.prompt_ru)}</h3>

          ${this.renderPromptStimulus(i,s)}
          ${this.renderInteractiveArea(i,s)}
          ${this.renderFeedbackAndActions(i,s,a.length)}
        </div>
      `,this.bindEvents(e,i,s,d),this.answered!==null&&window.requestAnimationFrame(()=>{e.querySelector("#ex-next")?.scrollIntoView({behavior:"smooth",block:"nearest"})})};d()}prepareQuestion(e,s){this.answered=null,this.lastExpected="",this.selectedOption=null,this.shuffledOptions=[],this.shuffledCorrectIdx=0,this.tilesPool=[],this.hintWordsPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const a=e.payload;if(Array.isArray(a.options)){const d=a.options.map(p=>String(p)),i=Number(a.correct??0),o=d.map((p,f)=>({text:p,origIdx:f})),r=o.length>1?ga(o):o;this.shuffledOptions=r.map(p=>p.text);const u=r.findIndex(p=>p.origIdx===i);this.shuffledCorrectIdx=u>=0?u:0}if(e.type==="build_sentence"||e.type==="compose_sentence"){const d=a.target_tokens||[],i=a.distractors||[];this.tilesPool=rt([...d,...i])}else if(e.type==="dictation"){const d=a.tiles||[];this.tilesPool=s?[]:rt(d)}else if(e.type==="matching"){const d=a.pairs||[];this.matchRightPool=rt(d.map(i=>i.right))}if(!s&&(e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt")&&Array.isArray(a.hint_words)){const d=a.hint_words.map(i=>String(i).trim()).filter(Boolean);this.hintWordsPool=rt(d)}if(e.type==="listen_pick"||e.type==="dictation"){const d=String(a.tts_text||e.prompt_ar||"");(d||e.audio_url)&&window.setTimeout(()=>{Q.speakArabic(d,"m",e.audio_url)},220)}}renderPromptStimulus(e,s){const a=i=>L(P.prefs.lang,i),d=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const i=String(d.tts_text||e.prompt_ar||"");return`
        <div class="listen-box">
          <button type="button" class="btn gold" data-play-stimulus="${t(i)}">
            ${oe} <span>${t(a("ex_play_audio"))}</span>
          </button>
        </div>
      `}if(e.type==="reading_comprehension"&&e.prompt_ar){const i=!s.finalCheckMode&&d.passage_ru?String(d.passage_ru):"";return`
        <div class="reading-passage">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="small muted" style="font-weight:700">${t(a("ex_reading_text"))}</span>
            ${e.audio_url?`<button type="button" class="btn outline sm" data-play-stimulus="${t(e.prompt_ar)}">${oe} <span>${t(a("ex_play_text"))}</span></button>`:""}
          </div>
          <div class="ar" style="font-size:24px">${t(ae(e.prompt_ar,s.harakatMode))}</div>
          ${i?`<div class="small muted" style="margin-top:8px">${t(i)}</div>`:""}
        </div>
      `}if(e.prompt_ar){const i=!!e.audio_url||!e.prompt_ar.includes("___")&&!e.prompt_ar.includes("...");return`
        <div class="stimulus-ar">
          <span class="ar">${t(ae(e.prompt_ar,s.harakatMode))}</span>
          ${i?`<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${t(e.prompt_ar)}">
                   ${oe}
                 </button>`:""}
        </div>
      `}return""}renderInteractiveArea(e,s){const a=e.payload,d=this.answered!==null;if(Array.isArray(a.options)){const i=this.shuffledOptions.length?this.shuffledOptions:a.options,o=this.shuffledOptions.length?this.shuffledCorrectIdx:Number(a.correct??0);return`
        <div class="options-grid">
          ${i.map((r,u)=>{let p="opt-btn";this.selectedOption===u&&(p+=" selected"),d&&!s.finalCheckMode&&(u===o?p+=" correct":u===this.selectedOption&&(p+=" wrong"));const f=Me(r,s.harakatMode,22);return`<button type="button" class="${p}" data-opt="${u}" ${d?"disabled":""}>${f}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((i,o)=>`<button type="button" class="word-tile active" data-unpick="${o}" ${d?"disabled":""}>${t(ae(this.tilesPool[i],s.harakatMode))}</button>`).join(""):`<span class="small muted" dir="ltr">${t(L(P.prefs.lang,"ex_tap_order"))}</span>`}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((i,o)=>{const r=this.builtIndices.includes(o);return`<button type="button" class="word-tile ${r?"used":""}" data-pick-tile="${o}" ${r||d?"disabled":""}>${t(ae(i,s.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const i=a.pairs||[],o=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${i.map((r,u)=>{const p=this.matchedPairs.has(u);return`
                  <button type="button" class="match-item ${this.matchLeftPick===u?"active":""} ${p?"matched":""}" data-match-left="${u}" ${d?"disabled":""}>
                    ${Me(r.left,s.harakatMode,21)}
                    ${p?`<span class="match-tag">#${u+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((r,u)=>{let p=null;for(const[f,l]of this.matchedPairs.entries())l===u&&(p=f+1);return`
                  <button type="button" class="match-item ${o.has(u)?"matched":""}" data-match-right="${u}" ${d?"disabled":""}>
                    ${p?`<span class="match-tag">#${p}</span>`:""}
                    ${Me(r,s.harakatMode,21)}
                  </button>
                `}).join("")}
          </div>
        </div>
      `}if(e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"){const i=this.hintWordsPool;return`
        <div class="writing-area">
          <textarea
            id="ar-input"
            class="ar ar-textarea"
            dir="rtl"
            rows="2"
            placeholder="اُكْتُبْ هُنا..."
            ${d?"disabled":""}
          >${t(this.textAnswer)}</textarea>

          ${e.type==="dictation"&&this.tilesPool.length?`<div class="small muted" style="margin-top:10px">${t(L(P.prefs.lang,"ex_syllables_label"))}</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${this.tilesPool.map(o=>`<button type="button" class="word-tile" data-insert-syllable="${t(o)}" ${d?"disabled":""}><span class="ar">${t(o)}</span></button>`).join("")}
                 </div>`:""}

          ${i.length?`<div class="small muted" style="margin-top:10px">${t(L(P.prefs.lang,"ex_hint_words_label"))}</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${i.map(o=>`<button type="button" class="word-tile" data-insert-word="${t(o)}" ${d?"disabled":""}><span class="ar">${t(o)}</span></button>`).join("")}
                 </div>`:""}

          <details id="ar-kbd-details" style="margin-top:10px" ${this.keyboardOpen?"open":""}>
            <summary class="small muted" style="cursor:pointer;user-select:none">${t(L(P.prefs.lang,"ex_kbd"))}</summary>
            <div class="ar-kbd" dir="rtl">
              ${dn.map(o=>`<button type="button" class="kbd-key ar" data-kbd="${o}" ${d?"disabled":""}>${o}</button>`).join("")}
              ${cn.map(o=>`<button type="button" class="kbd-key ar" title="${t(o.title)}" data-kbd="${o.char}" ${d?"disabled":""}>${o.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${d?"disabled":""}>${t(L(P.prefs.lang,"ex_space"))}</button>
              <button type="button" class="kbd-key" data-kbd="BACK" ${d?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" data-kbd="CLEAR" ${d?"disabled":""}>${t(L(P.prefs.lang,"ex_clear"))}</button>
            </div>
          </details>
        </div>
      `}if(e.type==="pronunciation_repeat"){const i=String(a.target_ru||"");return`
        <div class="speak-box">
          ${i?`<p class="muted small" style="margin:0 0 12px">Транскрипция: <b>${t(i)}</b></p>`:""}
          <div class="row" style="justify-content:center">
            <button type="button" class="btn outline" id="rec-toggle">🎙 Записать свой голос</button>
          </div>
          ${this.recordedAudioUrl?`<div style="margin-top:12px"><audio controls src="${t(this.recordedAudioUrl)}" style="width:100%;max-width:340px"></audio></div>`:'<p class="small muted" style="margin:10px 0 0">Послушайте образец, повторите вслух 2–3 раза и нажмите «Проверить».</p>'}
        </div>
      `}return""}renderFeedbackAndActions(e,s,a){const d=o=>L(P.prefs.lang,o),i=this.canSubmitCurrent(e);return this.answered===null?`
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-submit" style="width:100%" ${i?"":"disabled"}>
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
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">${t(d("ex_right_answer"))}: <b>${Me(this.lastExpected,s.harakatMode,20)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${He(e.explanation,s.harakatMode)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${t(this.index+1<a?d("quiz_next"):d("ex_show_result"))}
        </button>
      </div>
    `}canSubmitCurrent(e){const s=e.payload;if(Array.isArray(s.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const a=s.pairs||[];return this.matchedPairs.size===a.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const s=e.payload;let a=!1,d="",i="";if(Array.isArray(s.options)){const o=this.shuffledOptions.length?this.shuffledOptions:s.options,r=this.shuffledOptions.length?this.shuffledCorrectIdx:Number(s.correct??0);d=this.selectedOption!==null?o[this.selectedOption]:"—",i=o[r]??"",a=this.selectedOption===r}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const o=(s.target_tokens||[]).join(" ");d=this.builtIndices.map(r=>this.tilesPool[r]).join(" "),i=o,a=Se(d)===Se(o)}else if(e.type==="matching"){const o=s.pairs||[];a=o.every((r,u)=>{const p=this.matchedPairs.get(u);return p!==void 0&&this.matchRightPool[p]===r.right}),d=a?"Все пары верны":"Допущена ошибка в сопоставлении пар",i=o.map(r=>`${r.left} → ${r.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const o=s.accepted||[];d=this.textAnswer.trim(),i=o[0]||"";const r=Se(d);a=o.some(u=>Se(u)===r)}else if(e.type==="writing_prompt"){const o=Number(s.min_words||2),r=s.required_any||[];d=this.textAnswer.trim(),i=String(s.sample_answer||"");const u=Se(d),p=u.split(" ").filter(Boolean).length,f=r.length===0||r.some(l=>u.includes(Se(l)));a=p>=o&&f}else e.type==="pronunciation_repeat"&&(a=!0);this.answered=a,this.lastExpected=i,a?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:d,expected:i,explanation:e.explanation})}bindEvents(e,s,a,d){e.querySelectorAll("[data-play-stimulus]").forEach(p=>{p.addEventListener("click",()=>{Q.speakArabic(p.dataset.playStimulus||"","m",s.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(p=>{p.addEventListener("click",()=>{this.selectedOption=Number(p.dataset.opt),d()})}),e.querySelectorAll("[data-pick-tile]").forEach(p=>{p.addEventListener("click",()=>{this.builtIndices.push(Number(p.dataset.pickTile)),d()})}),e.querySelectorAll("[data-unpick]").forEach(p=>{p.addEventListener("click",()=>{this.builtIndices.splice(Number(p.dataset.unpick),1),d()})}),e.querySelectorAll("[data-match-left]").forEach(p=>{p.addEventListener("click",()=>{const f=Number(p.dataset.matchLeft);this.matchedPairs.has(f)?this.matchedPairs.delete(f):this.matchLeftPick=f,d()})}),e.querySelectorAll("[data-match-right]").forEach(p=>{p.addEventListener("click",()=>{const f=Number(p.dataset.matchRight);if(this.matchLeftPick!==null){for(const[l,m]of this.matchedPairs.entries())m===f&&this.matchedPairs.delete(l);this.matchedPairs.set(this.matchLeftPick,f),this.matchLeftPick=null,d()}})});const i=e.querySelector("#ar-input"),o=e.querySelector("#ar-kbd-details");o&&o.addEventListener("toggle",()=>{this.keyboardOpen=o.open});const r=(p,f)=>{if(this.textAnswer=p,i){i.value=p;const m=f??p.length;i.focus();try{i.setSelectionRange(m,m)}catch{}}const l=e.querySelector("#ex-submit");l&&(l.disabled=!this.canSubmitCurrent(s))};i&&i.addEventListener("input",()=>{this.textAnswer=i.value;const p=e.querySelector("#ex-submit");p&&(p.disabled=!this.canSubmitCurrent(s))}),e.querySelectorAll("[data-insert-word]").forEach(p=>{p.addEventListener("mousedown",f=>f.preventDefault()),p.addEventListener("click",()=>{const f=(p.dataset.insertWord||"").trim();if(!f)return;const l=i?i.value:this.textAnswer,m=i?i.selectionStart??l.length:l.length,c=i?i.selectionEnd??l.length:l.length,h=l.slice(0,m),v=l.slice(c),w=h.length>0&&!/\s$/.test(h),y=v.length===0||!/^\s/.test(v),q=`${w?" ":""}${f}${y?" ":""}`,S=h+q+v;r(S,h.length+q.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(p=>{p.addEventListener("mousedown",f=>f.preventDefault()),p.addEventListener("click",()=>{const f=p.dataset.insertSyllable||"";if(!f)return;const l=i?i.value:this.textAnswer,m=i?i.selectionStart??l.length:l.length,c=i?i.selectionEnd??l.length:l.length,h=l.slice(0,m),v=l.slice(c),w=h+f+v;r(w,h.length+f.length)})}),e.querySelectorAll("[data-kbd]").forEach(p=>{p.addEventListener("mousedown",f=>f.preventDefault()),p.addEventListener("click",()=>{const f=p.dataset.kbd||"",l=i?i.value:this.textAnswer,m=i?i.selectionStart??l.length:l.length,c=i?i.selectionEnd??l.length:l.length;if(f==="CLEAR"){r("",0);return}if(f==="BACK"){if(m!==c){const y=l.slice(0,m)+l.slice(c);r(y,m)}else if(m>0){const y=Array.from(l.slice(0,m));y.pop();const q=y.join("");r(q+l.slice(c),q.length)}return}const h=l.slice(0,m),v=l.slice(c),w=h+f+v;r(w,h.length+f.length)})});const u=e.querySelector("#rec-toggle");u&&u.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{await Zs(!1);const p=await navigator.mediaDevices.getUserMedia({audio:!0}),f=new MediaRecorder(p),l=[];f.ondataavailable=m=>l.push(m.data),f.onstop=()=>{p.getTracks().forEach(c=>c.stop());const m=new Blob(l,{type:f.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(m),d()},this.mediaRecorder=f,f.start(),u.textContent="■ Остановить запись"}catch{u.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(s),a.finalCheckMode&&(this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],!0)),d()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],a.finalCheckMode),d(),window.requestAnimationFrame(()=>{e.scrollIntoView({behavior:"smooth",block:"nearest"})})})}renderSummary(e,s,a,d){const i=s>0?Math.round(this.correctCount/s*100):100,o=i>=90;a.onComplete&&a.onComplete(i,this.mistakes);const r=P.prefs.lang,u=p=>L(r,p);e.innerHTML=`
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${o?"ok":"warn"}">
          ${t(a.finalCheckMode?u(o?"ex_golden_badge":"ex_check_done_badge"):u("ex_practice_done_badge"))}
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${i}%</div>
        <p class="muted" style="margin:0 0 16px">
          ${t(u("ex_correct_of").replace("{ok}",String(this.correctCount)).replace("{tot}",String(s)))}
          ${a.finalCheckMode&&!o?` ${t(u("ex_golden_hint"))}`:""}
        </p>
        <div class="row" style="justify-content:center">
          <button type="button" class="btn" id="ex-restart">${t(u("srs_train_again"))}</button>
        </div>
      </div>

      ${this.mistakes.length?`
        <h3 style="margin:22px 0 10px">${t(u("ex_mistakes_title").replace("{n}",String(this.mistakes.length)))}</h3>
        <div class="list-stack">
          ${this.mistakes.map(p=>`
            <div class="card">
              <div style="font-weight:700;margin-bottom:6px">${t(p.prompt)}</div>
              <div class="small muted">${t(u("ex_your_answer"))}: <span style="color:var(--danger)">${Me(p.yours,a.harakatMode,18)}</span></div>
              <div class="small">${t(u("ex_correct_answer"))}: <b>${Me(p.expected,a.harakatMode,18)}</b></div>
              ${p.explanation?`<div class="small muted" style="margin-top:6px">${He(p.explanation,a.harakatMode)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",()=>{a.onRestart?a.onRestart():d()})}}const Ms='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',Cs='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',Rs='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',Ns='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',zs='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',pn='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',va='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',ba='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',mn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',hn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',fn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',gn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',vn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',me='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',Qt='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function js(n){const e=P.prefs.lang;return n==="placement"?L(e,"ex_scope_placement"):n==="chapter"?L(e,"ex_scope_chapter"):n==="module"?L(e,"ex_scope_module"):n==="level"?L(e,"ex_scope_level"):L(e,"ex_scope_custom")}async function Os(n){const e=P.prefs.lang,s=`exams_snap:${n||"anon"}:${e}`;if(!ie())return await we(s)??{exams:[],attempts:[],levels:[]};try{const[a,d,i,o,r]=await Promise.all([x.from("exams").select("*").order("created_at",{ascending:!0}),x.from("levels").select("*").order("number"),x.from("modules").select("id, level_id, status"),x.from("chapters").select("id, module_id, status"),n?x.from("exam_attempts").select("*").eq("student_id",n).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(a.error)throw a.error;const u=(d.data??[]).filter(y=>y.status==="published"),p=new Set(u.map(y=>y.id)),f=new Set((i.data??[]).filter(y=>y.status==="published"&&p.has(y.level_id)).map(y=>y.id)),l=new Set((o.data??[]).filter(y=>y.status==="published"&&f.has(y.module_id)).map(y=>y.id)),m=(a.data??[]).filter(y=>y.status==="published"&&(y.level_id===null||p.has(y.level_id))&&(y.module_id===null||f.has(y.module_id))&&(y.chapter_id===null||l.has(y.chapter_id))),c=P.prefs.lang;let h=m,v=u;if(c!=="ru"&&(m.length>0||u.length>0)){const y=[...m.map(S=>S.id),...u.map(S=>String(S.id))],{data:q}=await x.from("translations").select("entity_type, entity_id, field, text").eq("lang",c).eq("status","published").in("entity_type",["exam","level"]).in("entity_id",y);if(q?.length){const S=new Map;for(const b of q)b.text&&S.set(`${b.entity_type}:${b.entity_id}:${b.field}`,b.text);h=m.map(b=>({...b,title:S.get(`exam:${b.id}:title`)??b.title})),v=u.map(b=>({...b,title:S.get(`level:${b.id}:title`)??b.title}))}}const w={exams:h,attempts:r.data??[],levels:v};return it(s,w),w}catch(a){const d=await we(s);if(d)return d;if(!ie())return{exams:[],attempts:[],levels:[]};throw a}}async function bn(n){const{data:e,error:s}=await x.rpc("get_exam_questions",{p_exam_id:n});if(s)throw s;const a=e??[],d=P.prefs.lang;if(d==="ru"||!a.length)return a;const{data:i}=await x.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",d).eq("status","published").in("entity_id",a.map(r=>String(r.id)));if(!i?.length)return a;const o=new Map;for(const r of i)r.text&&o.set(`${r.entity_id}:${r.field}`,r.text);return a.map(r=>({...r,prompt_ru:o.get(`${r.id}:prompt_ru`)??o.get(`${r.id}:text`)??r.prompt_ru,explanation:o.get(`${r.id}:explanation`)??r.explanation,payload:Jt(r.payload,o.get(`${r.id}:payload_json`))}))}async function Ps(n){const{data:e,error:s}=await x.rpc("submit_exam_attempt",{p_exam_id:n.examId,p_score_pct:n.scorePct,p_answers:n.mistakes,p_breakdown:n.breakdown,p_recommended_level_num:n.recommendedLevelNumber??null});if(s)throw s;return e}async function yn(n){const{error:e}=await x.rpc("apply_placement_level",{p_level_number:n});if(e)throw e}async function _n(n){const{data:e,error:s}=await x.from("exams").insert({scope:n.scope,title:n.title,level_id:n.level_id,module_id:n.module_id,chapter_id:n.chapter_id,group_id:n.group_id??null,student_ids:n.student_ids&&n.student_ids.length>0?n.student_ids:null,config:{question_count:n.question_count},time_limit_min:n.time_limit_min,pass_pct:n.pass_pct,status:n.status,created_by:n.created_by,show_results:!0}).select("id").single();if(s)throw s;return e?.id??null}async function wn(n){const{error:e}=await x.from("exams").delete().eq("id",n);if(e)throw e}async function $n(n,e,s){const{data:a,error:d}=await x.rpc("count_exam_pool_questions",{p_level_id:n,p_module_id:e,p_chapter_id:s});if(d)throw d;return Number(a??0)}function xn(n,e,s=!0,a){const d=P.prefs.lang,i={t0:{label:L(d,"ex_diag_t0"),correct:0,total:0},t1:{label:L(d,"ex_diag_t1"),correct:0,total:0},t2:{label:L(d,"ex_diag_t2"),correct:0,total:0}},o=e.has("Время экзамена истекло")||typeof a=="number"&&a<=0||e.size===0&&typeof a=="number"&&a<100;let r=0,u=0,p=0,f=0,l=0,m=0;for(const q of n){const S=Number(q.payload?.placement_tier??0),b=!o&&!e.has(q.prompt_ru);S===0?(u++,b&&r++,i.t0.total++,b&&i.t0.correct++):S===1?(f++,b&&p++,i.t1.total++,b&&i.t1.correct++):(m++,b&&l++,i.t2.total++,b&&i.t2.correct++)}let c=s?0:1,h=s?L(d,"ex_diag_sum_l0"):L(d,"ex_diag_sum_l1");const v=.85;(!s||u===0||r>=Math.ceil(u*v))&&(s&&u>0&&(c=1,h=L(d,"ex_diag_sum_l1")),f>0&&p>=Math.ceil(f*v)&&(c=2,h=L(d,"ex_diag_sum_l2"),m>0&&l>=Math.ceil(m*v)&&(c=3,h=L(d,"ex_diag_sum_l3"))));const y=s&&u>0?[i.t0,i.t1,i.t2]:[i.t1,i.t2];return{recommendedLevelNumber:c,tierScores:y,summaryText:h}}class kn{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,s){this.stopTimer();const a=d=>L(P.prefs.lang,d);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(a("ex_loading"))}</p></div>`;try{let{exams:d,attempts:i,levels:o}=await Os(s.studentId);const r=s.profile?.role==="admin"||s.profile?.role==="teacher";let u=[];if(r&&s.studentId)try{u=(await ma(s.studentId,s.profile?.role==="admin")).filter(h=>!h.archived_at)}catch{u=[]}const p=async()=>{await s.onProfileUpdated();const c=await Os(s.studentId);d=c.exams,i=c.attempts,o=c.levels,m()},f=async c=>{const h=s.progression?.isExamUnlocked(c)??{unlocked:!0,reason:null};if(!h.unlocked){this.flash=h.reason||a("ex_card_locked_btn"),m();return}s.onClearFocusExam?.(),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(a("ex_preparing"))}</p></div>`;try{const v=await bn(c.id);if(!v.length){this.flash=a("ex_no_questions"),m();return}this.activeExam=c,this.activeQuestions=v,this.remainingSec=c.time_limit_min*60,l()}catch(v){this.flash=`${a("ex_start_err")}: ${v.message}`,m()}},l=()=>{const c=this.activeExam;if(!c)return;this.stopTimer();const h=b=>{const $=Math.floor(Math.max(0,b)/60),R=Math.max(0,b)%60;return`${String($).padStart(2,"0")}:${String(R).padStart(2,"0")}`},v=o.some(b=>b.number===0),w=v?c.title:c.title.replace(/Уровни\s*0[–-][35]/gi,"Уровни 1–3");e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">${t(a("ex_abort"))}</button>
            <div class="row" style="gap:10px">
              <span class="badge">${t(js(c.scope))}</span>
              ${c.scope!=="placement"?`<span class="badge warn">${t(a("ex_pass_pct"))}: ${c.pass_pct}%</span>`:`<span class="badge ok">${t(a("ex_placement_badge"))} (${v?"0":"1"}–3)</span>`}
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${h(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${t(w)}</h2>
            <p class="small muted" style="margin:0">
              ${t(a("ex_active_hint").replace("{n}",String(this.activeQuestions.length)))}
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),Q.stop(),this.activeExam=null,m()});let y=!1;const q=async(b,$,R=!1)=>{if(y)return;y=!0,this.stopTimer();const T=e.querySelector("#exam-runner-slot");if(!T)return;if(c.scope==="placement"){if(R){Q.stop(),T.innerHTML=`
                <div class="card" style="border-color:var(--danger)">
                  <span class="badge danger-badge">${t(a("ex_diag_timeout_title"))}</span>
                  <h2 style="margin:10px 0 6px">${t(a("ex_diag_timeout_title"))}</h2>
                  <p class="muted" style="margin:0 0 16px">${t(a("ex_diag_timeout_desc"))}</p>
                  <div class="row" style="gap:10px;flex-wrap:wrap">
                    <button type="button" class="btn gold" id="exam-retry-placement">${t(a("ex_diag_retry_btn"))}</button>
                    <button type="button" class="btn outline" id="exam-back-hub">${t(a("ex_back_hub"))}</button>
                  </div>
                </div>
              `,T.querySelector("#exam-retry-placement")?.addEventListener("click",()=>{f(c)}),T.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,p()});return}try{localStorage.setItem("ar_placement_done","1")}catch{}const j=new Set($.map(A=>A.prompt)),N=o.some(A=>A.number===0),_=xn(this.activeQuestions,j,N,b),k=o.find(A=>A.number===_.recommendedLevelNumber);if(s.studentId)try{await Ps({examId:c.id,scorePct:b,mistakes:$.map(A=>({prompt:A.prompt,yours:A.yours,expected:A.expected})),breakdown:{tiers:_.tierScores},recommendedLevelNumber:_.recommendedLevelNumber}),await s.onProfileUpdated()}catch{}const E=document.createElement("div");E.className="card",E.style.marginBottom="16px",E.style.borderColor="var(--brand)",E.innerHTML=`
              <span class="badge ok">${t(a("ex_diag_result"))}</span>
              <h2 style="margin:8px 0 6px">
                ${t(a("ex_diag_rec_start"))}: ${t(k?k.title:`L${_.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${t(_.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${_.tierScores.map(A=>{const V=A.total>0?Math.round(A.correct/A.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${t(A.label)}</span>
                          <b>${A.correct} ${t(a("ex_diag_of"))} ${A.total} (${V}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${V}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${s.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ${t(a("ex_diag_apply").replace("{lv}",k?k.title:`L${_.recommendedLevelNumber}`))}
                       </button>`:`<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ${t(a("ex_diag_guest_apply").replace("{lv}",k?k.title:`L${_.recommendedLevelNumber}`))}
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         ${t(a("ex_diag_signin"))}
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">${t(a("ex_back_hub"))}</button>
              </div>
            `,T.prepend(E),E.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{Es(_.recommendedLevelNumber),await yn(_.recommendedLevelNumber),this.activeExam=null;const A=k?k.title:`L${_.recommendedLevelNumber}`;if(await s.onProfileUpdated(),s.onPlacementApplied){s.onPlacementApplied(k?.id??null,A);return}this.flash=`${a("ex_diag_applied")}: ${A}!`,await p()}),E.querySelector("#exam-guest-apply-level")?.addEventListener("click",async()=>{Es(_.recommendedLevelNumber),this.activeExam=null;const A=k?k.title:`L${_.recommendedLevelNumber}`;if(s.onPlacementApplied){s.onPlacementApplied(k?.id??null,A);return}this.flash=`${a("ex_diag_guest_applied")}: ${A}!`,await p()}),E.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,s.onRequireSignIn()}),E.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,p()});return}const M=b>=c.pass_pct;M&&$i(c.id);let C=null;if(s.studentId)try{C=await Ps({examId:c.id,scorePct:b,mistakes:$.map(j=>({prompt:j.prompt,yours:j.yours,expected:j.expected})),breakdown:{total:this.activeQuestions.length,mistakes:$.length}})}catch{}M&&await s.onProfileUpdated();const B=document.createElement("div");B.className="card",B.style.marginBottom="16px",B.style.borderColor=M?"var(--ok)":"var(--danger)",B.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${M?"ok":"danger-badge"}">
                ${t(a(M?"ex_passed_banner":"ex_failed_banner").replace("{pct}",String(c.pass_pct)))}
              </span>
              ${C?`<span class="small muted">${t(a("ex_attempt_saved").replace("{n}",String(C.attempt_no)))}</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${t(a(M?"ex_passed_desc":"ex_failed_desc"))}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">${t(a("ex_return_list"))}</button>
          `,R&&(Q.stop(),T.innerHTML=""),T.prepend(B),B.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,p()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const b=e.querySelector("#exam-timer-badge");b&&(b.textContent=`⏱ ${h(this.remainingSec)}`,this.remainingSec<=60&&(b.classList.remove("ok"),b.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),q(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}],!0))},1e3);const S=e.querySelector("#exam-runner-slot");S&&new ze().mount(S,{exercises:this.activeQuestions,harakatMode:s.harakatMode,finalCheckMode:!0,onComplete:q})},m=()=>{const c=o.some(I=>I.number===0),h=o[0]?.number??(c?0:1),v=d.filter(I=>I.scope!=="placement"),w=this.scopeFilter==="all"?v:v.filter(I=>I.scope===this.scopeFilter),y=s.profile?.role==="admin"||s.profile?.role==="teacher",q=[...o].sort((I,U)=>I.number-U.number),S=new Map(q.map(I=>[I.id,I.number])),b=[...s.overview?.modules??[]].filter(I=>I.status==="published").sort((I,U)=>{const G=S.get(I.level_id)??99,W=S.get(U.level_id)??99;return G!==W?G-W:(I.sort??I.number)-(U.sort??U.number)}),$=new Map(b.map(I=>[I.id,I])),R=[...s.overview?.chapters??[]].filter(I=>I.status==="published").sort((I,U)=>{const G=$.get(I.module_id),W=$.get(U.module_id),Z=G?S.get(G.level_id)??99:99,te=W?S.get(W.level_id)??99:99;if(Z!==te)return Z-te;const ne=G?G.sort??G.number:99,H=W?W.sort??W.number:99;return ne!==H?ne-H:(I.sort??I.number)-(U.sort??U.number)}),T=I=>['<option value="">Все модули</option>',...(I?b.filter(G=>G.level_id===I):b).map(G=>{const W=S.get(G.level_id),Z=!I&&W!==void 0?`L${W} · `:"";return`<option value="${G.id}">${t(Z+G.title)}</option>`})].join(""),M=(I,U)=>['<option value="">Все главы выбранного уровня/модуля</option>',...R.filter(W=>{const Z=$.get(W.module_id);return!(U&&W.module_id!==U||I&&Z?.level_id!==I)}).map(W=>{const Z=$.get(W.module_id),te=Z?S.get(Z.level_id):void 0,ne=!I&&te!==void 0?`L${te} · `:"";return`<option value="${W.id}">${t(ne+W.title)}</option>`})].join(""),C=s.focusExamId?v.find(I=>I.id===s.focusExamId):void 0,B=C?s.progression?.isExamUnlocked(C)??{unlocked:!0,reason:null}:null;e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${t(this.flash)}</b></div>`:""}

          ${C&&B?.unlocked?`
            <div class="card" style="margin-bottom:16px;border-color:var(--gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
              <div>
                <span class="badge ok">${t(a("ex_ready_badge"))}</span>
                <h3 style="margin:6px 0 2px">${t(C.title)}</h3>
                <div class="small muted">${t(a("ex_ready_desc").replace("{min}",String(C.time_limit_min)).replace("{pct}",String(C.pass_pct)))}</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${t(C.id)}">${t(a("ex_start_now"))}</button>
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
                      ${q.map(I=>`<option value="${I.id}">${t(I.title)}</option>`).join("")}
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
                      ${u.map(I=>`<option value="${I.id}">${t(I.name)}</option>`).join("")}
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
            ${w.map(I=>{const U=i.filter(ne=>ne.exam_id===I.id),G=U.reduce((ne,H)=>Math.max(ne,H.score_pct??0),0),W=U.some(ne=>ne.passed)||!!s.progression?.passedExamIds.has(I.id),Z=I.config?.question_count??10,te=s.progression?.isExamUnlocked(I)??{unlocked:!0,reason:null};return`
                  <article class="card ${te.unlocked?"":"is-locked"}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${t(js(I.scope))}</span>
                        <div class="row" style="gap:6px">
                          ${te.unlocked?W?`<span class="badge ok">${t(a("ex_passed_badge"))}${G>0?` · ${G}%`:""}</span>`:U.length>0?`<span class="badge warn">${t(a("ex_best_badge"))}: ${G}%</span>`:"":`<span class="badge lock-badge">${me} <span>${t(a("home_in_order"))}</span></span>`}
                          ${y&&I.scope==="group_custom"?`<button type="button" class="btn outline sm" style="padding:2px 8px" title="Удалить авторский экзамен" data-del-exam="${t(I.id)}" data-del-exam-title="${t(I.title)}">🗑</button>`:""}
                        </div>
                      </div>
                      <h3 style="margin:10px 0 6px">${t(I.title)}</h3>
                      ${y&&I.group_id?`<div class="small muted" style="margin:0 0 6px">👥 ${t(u.find(ne=>ne.id===I.group_id)?.name||"Учебная группа")}${I.student_ids&&I.student_ids.length>0?` · лично для ${I.student_ids.length} уч.`:" · вся группа"}</div>`:""}
                      <p class="small muted" style="margin:0 0 12px">
                        ${t(a("ex_card_meta").replace("{q}",String(Z)).replace("{m}",String(I.time_limit_min)).replace("{p}",String(I.pass_pct)))}
                      </p>
                      ${!te.unlocked&&te.reason?`<div class="gate-lock-note" style="margin:0 0 12px">${me} <span>${t(te.reason)}</span></div>`:""}
                    </div>
                    <button
                      type="button"
                      class="btn ${te.unlocked?W?"outline":"":"outline"} sm"
                      data-start-exam="${t(I.id)}"
                      ${te.unlocked?"":"disabled"}
                    >
                      ${t(te.unlocked?U.length>0||W?a("ex_card_retake_btn"):a("ex_card_start_btn"):a("ex_card_locked_btn"))}
                    </button>
                  </article>
                `}).join("")}
          </div>

          <!-- История попыток экзаменов ученика -->
          <section class="card" style="margin-top:22px">
            <h3 style="margin:0 0 10px">${t(a("ex_history_title"))} (${i.length})</h3>
            ${s.studentId?i.length===0?`<p class="small muted" style="margin:0">${t(a("ex_history_empty"))}</p>`:`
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
                    ${i.map(I=>{const U=d.find(Z=>Z.id===I.exam_id),G=I.recommended_level_id?o.find(Z=>Z.id===I.recommended_level_id):void 0,W=I.finished_at?new Date(I.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${t(U?.title||a("ex_default_name"))}</b></td>
                            <td>#${I.attempt_no}</td>
                            <td><b>${I.score_pct??0}%</b></td>
                            <td>
                              ${U?.scope==="placement"?`<span class="badge ok">${t(a("ex_rec_badge"))}: ${t(G?.code||`L${h}`)}</span>`:I.passed?`<span class="badge ok">${t(a("ex_status_passed"))}</span>`:`<span class="badge danger-badge">${t(a("ex_status_failed"))}</span>`}
                            </td>
                            <td class="small muted">${t(W)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:`<p class="small muted" style="margin:0">${t(a("auth_desc_signin"))}</p>`}
          </section>
        `,e.querySelectorAll("[data-ex-filter]").forEach(I=>{I.addEventListener("click",()=>{this.scopeFilter=I.dataset.exFilter||"all",m()})}),e.querySelectorAll("[data-start-exam]").forEach(I=>{I.addEventListener("click",()=>{const U=d.find(G=>G.id===I.dataset.startExam);U&&f(U)})});const j=e.querySelector("#ex-create-level"),N=e.querySelector("#ex-create-module"),_=e.querySelector("#ex-create-chapter"),k=e.querySelector("#ex-create-qcount"),E=e.querySelector("#ex-pool-hint"),A=async()=>{if(!E||!k)return;const I=Number(j?.value||0)||null,U=Number(N?.value||0)||null,G=Number(_?.value||0)||null;E.textContent="Подсчёт доступных вопросов…";try{const W=await $n(I,U,G),Z=Math.max(3,Math.min(100,W));k.max=String(Z),W>0&&Number(k.value)>Z&&(k.value=String(Z)),W===0?E.innerHTML='<span style="color:var(--danger)">В выбранной области пока нет опубликованных вопросов.</span>':W>=100?E.innerHTML=`Доступно вопросов: <b style="color:var(--ok)">${W}</b> (можно задать до 100)`:E.innerHTML=`Доступно вопросов: <b style="color:var(--brand)">${W}</b> (максимум здесь: ${W})`}catch{E.textContent="Можно задать от 3 до 100 вопросов."}};y&&A(),j?.addEventListener("change",()=>{const I=Number(j.value)||null;N&&(N.innerHTML=T(I)),_&&(_.innerHTML=M(I,null)),A()}),N?.addEventListener("change",()=>{const I=Number(j?.value||0)||null,U=Number(N.value)||null;_&&(_.innerHTML=M(I,U)),A()}),_?.addEventListener("change",()=>{A()});const V=e.querySelector("#ex-create-group"),re=e.querySelector("#ex-create-students-wrap"),Y=e.querySelector("#ex-create-students-list"),z=e.querySelector("#ex-students-summary"),D=new Set,K=()=>{z&&(D.size===0?(z.textContent="Вся группа (или отметьте конкретных 1, 2, 3… учеников)",z.style.color="var(--ink)"):(z.textContent=`✓ Назначено лично выбранным ученикам: ${D.size} чел.`,z.style.color="var(--brand)"))};V?.addEventListener("change",async()=>{const I=V.value;if(D.clear(),K(),!I){re&&(re.style.display="none"),Y&&(Y.innerHTML="");return}re&&(re.style.display=""),Y&&(Y.innerHTML='<span class="small muted">Загрузка списка учеников…</span>');try{const U=await Ft(I);if(!Y)return;if(!U.length){Y.innerHTML='<span class="small muted">В этой группе пока нет учеников.</span>';return}Y.innerHTML=U.map(G=>`
                  <label class="row small" style="gap:8px;cursor:pointer">
                    <input type="checkbox" class="ex-student-cb" value="${t(G.student_id)}" style="width:16px;height:16px;accent-color:var(--brand)" />
                    <span><b>${t(G.full_name||"Ученик")}</b> <span class="muted">(${t(G.level_title||"L0")})</span></span>
                  </label>
                `).join(""),Y.querySelectorAll(".ex-student-cb").forEach(G=>{G.addEventListener("change",()=>{G.checked?D.add(G.value):D.delete(G.value),K()})})}catch(U){Y&&(Y.innerHTML=`<span class="small" style="color:var(--danger)">Не удалось загрузить учеников: ${t(U.message)}</span>`)}}),e.querySelector("#ex-students-clear")?.addEventListener("click",()=>{D.clear(),Y?.querySelectorAll(".ex-student-cb").forEach(I=>{I.checked=!1}),K()}),e.querySelector("#ex-students-all")?.addEventListener("click",()=>{Y?.querySelectorAll(".ex-student-cb").forEach(I=>{I.checked=!0,D.add(I.value)}),K()}),e.querySelectorAll("[data-del-exam]").forEach(I=>{I.addEventListener("click",async()=>{const U=I.dataset.delExam||"",G=I.dataset.delExamTitle||"экзамен";if(U&&window.confirm(`Удалить авторский экзамен «${G}»?`))try{await wn(U),this.flash=`Экзамен «${G}» удалён.`,await p()}catch(W){this.flash=`Ошибка удаления экзамена: ${W.message}`,m()}})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async I=>{I.preventDefault();const U=new FormData(I.currentTarget);try{const G=U.get("chapter_id")?Number(U.get("chapter_id")):null;let W=U.get("module_id")?Number(U.get("module_id")):null,Z=U.get("level_id")?Number(U.get("level_id")):null;if(G&&s.overview){const fe=s.overview.chapters.find(ve=>ve.id===G);fe&&(W=fe.module_id)}if(W&&!Z&&s.overview){const fe=s.overview.modules.find(ve=>ve.id===W);fe&&(Z=fe.level_id)}const te=String(U.get("title")||"").trim(),ne=String(U.get("group_id")||"").trim()||null,H=ne&&D.size>0?[...D]:null,xe=U.get("notify_students")!==null;if(await _n({scope:String(U.get("scope")||"group_custom"),title:te,level_id:Z,module_id:W,chapter_id:G,group_id:ne,student_ids:H,question_count:Number(U.get("question_count")||10),time_limit_min:Number(U.get("time_limit_min")||15),pass_pct:Number(U.get("pass_pct")||80),status:"published",created_by:s.studentId}),ne&&xe)try{if(H&&H.length>0)for(const fe of H)await Vt({title:`Назначен экзамен: ${te}`,body:`Преподаватель назначил вам экзамен «${te}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"student",audienceRef:fe});else await Vt({title:`Новый экзамен: ${te}`,body:`Преподаватель открыл экзамен «${te}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"group",audienceRef:ne})}catch{}this.flash=H&&H.length>0?`✓ Экзамен назначен лично выбранным ученикам (${H.length} чел.)!`:ne?"✓ Экзамен опубликован для выбранной группы!":"✓ Новый экзамен создан и опубликован!",await p()}catch(G){this.flash=`Ошибка создания экзамена: ${G.message}`,m()}})};if(s.autoStartPlacement){s.onClearAutoStartPlacement?.();const c=d.find(h=>h.scope==="placement"&&h.status==="published");if(c){await f(c);return}}m()}catch(d){e.innerHTML=`<div class="card"><p style="color:var(--danger)">${t(a("ex_load_err"))}: ${t(d.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const Ds={ru:{title:"Рейтинг группы",week:"Неделя",today:"Сегодня",all:"Всё время",words:"выучено слов",you:"Вы",showAll:"Показать всю группу",showTop:"Свернуть до Топ-5",weekNote:"Очки с понедельника. Каждую неделю рейтинг начинается заново.",todayNote:"Очки, набранные учениками группы за сегодняшний день.",allNote:"Общий рейтинг группы за всё время обучения.",empty:"В группе пока нет участников.",loading:"Загрузка рейтинга…"},tt:{title:"Төркем рейтингы",week:"Атна",today:"Бүген",all:"Бөтен вакыт",words:"өйрәнелгән сүз",you:"Сез",showAll:"Бөтен төркемне күрсәтү",showTop:"Топ-5 кә калдыру",weekNote:"Очколар дүшәмбедән санала. Һәр атна саен рейтинг яңадан башлана.",todayNote:"Төркем укучылары бүген җыйган очколар.",allNote:"Бөтен уку дәверендәге гомуми төркем рейтингы.",empty:"Төркемдә әлегә катнашучылар юк.",loading:"Рейтинг йөкләнә…"},uz:{title:"Guruh reytingi",week:"Hafta",today:"Bugun",all:"Barcha vaqt",words:"oʻrganilgan soʻz",you:"Siz",showAll:"Butun guruhni koʻrsatish",showTop:"Top-5 ga yigʻish",weekNote:"Ballar dushanbadan hisoblanadi. Har hafta reyting qaytadan boshlanadi.",todayNote:"Guruh oʻquvchilari bugun toʻplagan ballar.",allNote:"Barcha oʻqish davridagi umumiy guruh reytingi.",empty:"Guruhda hozircha ishtirokchilar yoʻq.",loading:"Reyting yuklanmoqda…"},"uz-Cyrl":{title:"Гуруҳ рейтинги",week:"Ҳафта",today:"Бугун",all:"Барча вақт",words:"ўрганилган сўз",you:"Сиз",showAll:"Бутун гуруҳни кўрсатиш",showTop:"Топ-5 га йиғиш",weekNote:"Баллар душанбадан ҳисобланади. Ҳар ҳафта рейтинг қайтадан бошланади.",todayNote:"Гуруҳ ўқувчилари бугун тўплаган баллар.",allNote:"Барча ўқиш давридаги умумий гуруҳ рейтинги.",empty:"Гуруҳда ҳозирча иштирокчилар йўқ.",loading:"Рейтинг юкланмоқда…"},tg:{title:"Рейтинги гурӯҳ",week:"Ҳафта",today:"Имрӯз",all:"Ҳама вақт",words:"калимаи омӯхташуда",you:"Шумо",showAll:"Нишон додани тамоми гурӯҳ",showTop:"Ҷамъ кардан то Топ-5",weekNote:"Имтиёзҳо аз рӯзи душанбе ҳисоб мешаванд. Ҳар ҳафта рейтинг аз нав оғоз мешавад.",todayNote:"Имтиёзҳое, ки шогирдони гурӯҳ имрӯз ба даст овардаанд.",allNote:"Рейтинги умумии гурӯҳ барои тамоми давраи омӯзиш.",empty:"Дар гурӯҳ ҳанӯз иштирокчиён нестанд.",loading:"Боркунии рейтинг…"}};function Sn(n){return n===1?"🥇":n===2?"🥈":n===3?"🥉":String(n)}async function Ln(n,e){if(!e){n.innerHTML="";return}const{data:s,error:a}=await x.from("group_members").select("group_id, groups(id, name, archived_at)").eq("student_id",e);if(a||!s?.length){n.innerHTML="";return}const d=[];for(const c of s)c.groups&&!c.groups.archived_at&&d.push({id:c.groups.id,name:c.groups.name});if(!d.length){n.innerHTML="";return}let i=d[0].id,o="week",r=!1,u=[],p=!0;const f=async()=>{p=!0,m();const{data:c,error:h}=await x.rpc("get_group_leaderboard",{p_group_id:i,p_period:o});p=!1,u=!h&&Array.isArray(c)?c:[],m()},l=(c,h,v)=>{const w=v?"border-color:var(--gold);background:rgba(228,173,59,.14)":"border-color:var(--border);background:var(--bg)",y=c.is_me?`${c.full_name} (${h.you})`:c.full_name;return`
      <div class="row" style="justify-content:space-between;padding:10px 14px;border-radius:14px;border:1px solid;${w}">
        <div class="row" style="gap:12px;min-width:0">
          <div style="min-width:26px;text-align:center;font-weight:800;font-size:${c.rank<=3?"18px":"15px"}">
            ${Sn(c.rank)}
          </div>
          <div style="min-width:0">
            <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t(y)}</div>
            <div class="small muted">${t(h.words)}: ${c.words_learned}</div>
          </div>
        </div>
        <div style="font-weight:800;font-size:17px;color:${v?"var(--gold)":"var(--brand)"};flex-shrink:0">
          ${c.xp}
        </div>
      </div>
    `},m=()=>{const c=Ds[P.prefs.lang]||Ds.ru,h=d.find(S=>S.id===i)??d[0],v=r?u:u.slice(0,5),w=u.find(S=>S.is_me),y=!r&&w&&!v.some(S=>S.is_me),q=o==="week"?c.weekNote:o==="today"?c.todayNote:c.allNote;n.innerHTML=`
      <section class="card" style="margin-top:16px;margin-bottom:16px">
        <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <h3 style="margin:0;font-size:19px">🏆 ${t(c.title)} «${t(h.name)}»</h3>
          ${d.length>1?`<select id="lb-group-select" class="admin-select" style="width:auto;padding:4px 10px;font-size:13px">
                   ${d.map(S=>`<option value="${S.id}" ${S.id===i?"selected":""}>${t(S.name)}</option>`).join("")}
                 </select>`:""}
        </div>

        <div class="row" style="gap:6px;margin-bottom:12px;flex-wrap:wrap">
          <button type="button" class="seg-btn ${o==="week"?"active":""}" data-lb-period="week">${t(c.week)}</button>
          <button type="button" class="seg-btn ${o==="today"?"active":""}" data-lb-period="today">${t(c.today)}</button>
          <button type="button" class="seg-btn ${o==="all"?"active":""}" data-lb-period="all">${t(c.all)}</button>
        </div>

        ${p?`<p class="small muted" style="margin:0">${t(c.loading)}</p>`:u.length===0?`<p class="small muted" style="margin:0">${t(c.empty)}</p>`:`
          <div class="list-stack" style="gap:8px">
            ${v.map(S=>l(S,c,S.is_me)).join("")}
            ${y&&w?`<div style="margin-top:4px">${l(w,c,!0)}</div>`:""}
          </div>
          ${u.length>5?`<button type="button" class="btn outline sm" id="lb-toggle-all" style="margin-top:10px;width:100%">
                   ${t(r?c.showTop:`${c.showAll} (${u.length})`)}
                 </button>`:""}
          <p class="small muted" style="margin:10px 0 0">${t(q)}</p>
        `}
      </section>
    `,n.querySelector("#lb-group-select")?.addEventListener("change",S=>{i=S.target.value||d[0].id,r=!1,f()}),n.querySelectorAll("[data-lb-period]").forEach(S=>{S.addEventListener("click",()=>{const b=S.dataset.lbPeriod||"week";b!==o&&(o=b,f())})}),n.querySelector("#lb-toggle-all")?.addEventListener("click",()=>{r=!r,m()})};await f()}const ya="ar_last_lesson_id",En="ar_placement_done";function qn(n){try{localStorage.setItem(ya,String(n))}catch{}}function In(){try{const n=localStorage.getItem(ya),e=n?Number(n):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function An(n,e){const s=e.overview,a=s?.levels??[],d=s?.modules??[],i=s?.chapters??[],o=(s?.lessons??[]).filter(O=>O.status==="published"),r=new Set(o.map(O=>O.id)),u=e.profile,p=Xt(),f=new Set,l=new Set;for(const[O,F]of Object.entries(p)){const X=Number(O);r.has(X)&&(F.best_score>=he&&f.add(X),F.golden&&l.add(X))}let m=0,c=0,h=!1;if(e.userId){const O=es(u?.tz||"Europe/Moscow"),F=`home_stats:${e.userId}`,X=se=>{if(se){for(const le of se.completedIds)r.has(le)&&f.add(le);for(const le of se.goldenIds)r.has(le)&&l.add(le);m=se.learnedWords,c=se.passedExams,h=se.dayIso===O?se.normDoneToday:!1}};if(!ie())X(await we(F));else try{const[se,le,be,$e]=await Promise.all([x.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),x.from("word_progress").select("stage, known").eq("student_id",e.userId),x.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),x.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",O).maybeSingle()]);for(const ue of se.data??[])r.has(ue.lesson_id)&&((ue.best_score>=he||ue.completed_at)&&f.add(ue.lesson_id),ue.golden&&l.add(ue.lesson_id));m=(le.data??[]).filter(ue=>tt(ue)).length,c=(be.data??[]).filter(ue=>ue.passed&&ue.exams?.scope!=="placement").length,h=!!$e.data?.completed_at,it(F,{completedIds:[...f],goldenIds:[...l],learnedWords:m,passedExams:c,normDoneToday:h,dayIso:O})}catch{X(await we(F))}}const v=e.progression??null,w=O=>!v||v.unlockedLessonIds.has(O),y=u?.current_level_id?a.find(O=>O.id===u.current_level_id):void 0,q=In(),S=q&&w(q)?o.find(O=>O.id===q):void 0,b=(()=>{if(!S)return;const O=i.find(X=>X.id===S.chapter_id),F=O?d.find(X=>X.id===O.module_id):void 0;return F?a.find(X=>X.id===F.level_id):void 0})(),$=a.find(O=>d.some(F=>F.level_id===O.id)&&(!v||v.unlockedLevelIds.has(O.id))),R=a.find(O=>d.some(F=>F.level_id===O.id)),T=(y&&(!v||v.unlockedLevelIds.has(y.id))?y:void 0)??b??$??R??a[0]??null,M=T?d.filter(O=>O.level_id===T.id):[],C=M.flatMap(O=>i.filter(F=>F.module_id===O.id).flatMap(F=>o.filter(X=>X.chapter_id===F.id))),B=C.filter(O=>f.has(O.id)).length,j=Math.max(1,C.length),N=C.length>0?Math.min(100,Math.round(B/j*100)):0,_=C.filter(O=>w(O.id)),k=o.filter(O=>w(O.id));let E;if(S&&!f.has(S.id))E=S;else if(S&&f.has(S.id)){const O=_.findIndex(F=>F.id===S.id);O>=0&&(E=_.slice(O+1).find(F=>!f.has(F.id))||_.find(F=>!f.has(F.id)))}E||(E=_.find(O=>!f.has(O.id))||k.find(O=>!f.has(O.id))||S||_[_.length-1]||k[0]||o[0]);const A=(()=>{const O=C.length>0?C:o,F=O.filter(le=>w(le.id)&&!f.has(le.id)),X=O.find(le=>!w(le.id)),se=[...F.slice(0,3)];return X&&se.length<3&&se.push(X),se.length>0?se:_.slice(0,3)})(),V=(()=>{try{return localStorage.getItem(En)==="1"}catch{return!1}})(),re=!u?.placement_completed_at&&!V&&u?.study_mode!=="group"&&f.size===0;let Y="Следующий шаг",z=E?E.title:"Выберите модуль для старта",D="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",K="Продолжить урок →",I=()=>{E?e.onOpenLesson(E):e.onOpenStudyAll()};const U=M.flatMap(O=>i.filter(F=>F.module_id===O.id)),G=v?U.find(O=>{const F=v.chapters.get(O.id);return!!(F&&F.unlocked&&!F.completed)}):void 0,W=G?v?.chapters.get(G.id):void 0,Z=v?M.find(O=>{const F=v.modules.get(O.id);return!!(F&&F.unlocked&&F.chaptersOk&&!F.completed)}):void 0,te=Z?v?.modules.get(Z.id):void 0,ne=P.prefs.lang,H=O=>L(ne,O);re&&f.size===0?(Y=H("home_rec_start_badge"),z=H("home_rec_start_title"),D=H("home_rec_start_desc"),K=H("home_rec_start_cta"),I=e.onOpenPlacement):te?.moduleExamId&&e.onOpenExamId?(Y="Рубеж модуля",z=te.moduleExamTitle||"Сдайте итоговый экзамен модуля",D="Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.",K="Сдать экзамен модуля →",I=()=>e.onOpenExamId?.(te.moduleExamId)):G&&W&&W.lessonsOk&&!W.wordsOk?(Y="Рубеж главы · Слова",z=`Закрепите 70% слов: ${G.title}`,D=`Все уроки главы сданы! В Практике освоено ${W.wordsPracticed} из ${W.wordsTotal} слов (нужно минимум ${W.wordsRequired}).`,K="Закрепить слова главы →",I=()=>{if(e.onPracticeChapterWords){const O=W.unpracticedWordIds.length>0?W.unpracticedWordIds:W.wordIds;e.onPracticeChapterWords(G.title,O,W.wordIds)}else e.onOpenDailyNorm()}):W&&W.examReady&&!W.examPassed&&W.chapterExamId?(Y="Рубеж главы · Экзамен",z=W.chapterExamTitle||"Сдайте экзамен главы",D="Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.",K="Сдать экзамен главы →",I=()=>{e.onOpenExamId?e.onOpenExamId(W.chapterExamId):e.onOpenExams()}):e.userId&&!h?(Y=H("home_rec_daily_badge"),z=u?.daily_goal?H("home_rec_daily_title").replace("{n}",String(u.daily_goal)):H("home_rec_daily_setup"),D=H("home_rec_daily_desc"),K=H("home_rec_daily_cta"),I=e.onOpenDailyNorm):C.length>0&&B>=C.length&&(Y="Аттестация уровня",z="Все уроки текущего уровня пройдены",D="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",K="Открыть экзамены →",I=e.onOpenExams);const xe=[{label:H("home_lessons_passed"),value:`${f.size} ${l.size>0?`(${H("study_golden")}: ${l.size})`:""}`.trim(),accent:f.size>0},{label:H("home_words_and_exams"),value:`${m} ${H("home_unit_words")} · ${c} ${H("home_unit_exams")}`,accent:m>0||c>0},{label:H("home_streak_and_xp"),value:`${u?.streak??0} ${H("home_unit_days")} · ${u?.xp??0} XP`,accent:(u?.streak??0)>0||(u?.xp??0)>0}],fe=u?.role==="teacher"||u?.role==="admin",ve=u?.role==="admin";Y==="Следующий шаг"&&(Y=H("home_next_step")),K==="Продолжить урок →"&&(K=H("home_continue_lesson"));const Oe=(e.profile?.full_name||"").trim().split(/\s+/)[0]||"",Pe=`${H("home_hero_title")}${Oe?`, ${Oe}`:""}!`;n.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">${t(H("home_badge"))}</span>
          ${T?`<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   ${t(H("home_cur_level"))}: ${t(T.code)} · ${t(T.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}
                 </span>`:""}
        </div>
        <h1>${t(Pe)}</h1>
        <p class="hero-sub">
          ${t(H("home_hero_sub"))}
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>${t(H("home_progress_level"))} (${t(T?.code||"L1")})</span>
            <b>${B} / ${C.length} · ${N}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${N}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${E?`<button type="button" class="btn gold" id="home-btn-continue" title="${t(E.title)}">
                   ${t(H("home_continue"))}
                 </button>`:`<button type="button" class="btn gold" id="home-btn-study">${t(H("home_goto_study"))}</button>`}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">${t(H("home_daily_norm"))}</button>
          ${re?`<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">${t(H("home_placement"))}</button>`:""}
        </div>
        ${E?`<div class="small" style="margin-top:10px;opacity:0.88">
                 ${t(H("home_cur_lesson"))}: <b>${t(E.title)}</b>
               </div>`:""}
      </div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${h?"ok":""}">${t(H(h?"home_daily_norm_done":"home_daily_norm"))}</span>
          <span class="small muted">${u?.daily_goal?`${u.daily_goal} ${t(H("home_unit_words_day"))}`:""}</span>
        </div>
        <h3 style="margin:10px 0 4px">${t(H(h?"home_great_streak":"home_words_of_day"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${t(H("prac_sub"))}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">${t(H("home_open_words_practice"))}</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${t(Y)}</span>
        <h3 style="margin:10px 0 4px">${t(z)}</h3>
        <p class="small muted" style="margin:0 0 12px">${t(D)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${t(K)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">${t(H("home_achievements"))}</span>
        <div class="home-ach-list">
          ${xe.map(O=>`
            <div class="home-ach-row">
              <span class="small muted">${t(O.label)}</span>
              <b class="small ${O.accent?"text-brand":""}">${t(O.value)}</b>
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
            <b>${t(H(ve?"home_staff_admin":"home_staff_teacher"))}</b>
            <div class="small muted">${t(H(ve?"home_staff_desc_admin":"home_staff_desc_teacher"))}</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">${t(H("home_btn_teacher"))}</button>
            ${ve?`<button type="button" class="btn sm" id="home-open-admin">${t(H("home_btn_admin"))}</button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Текущий уровень обучения и список модулей (п. 6 ТЗ) -->
    ${T?`
      <div class="home-section-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ok">${t(T.code)}${T.cefr_hint?` · ${t(T.cefr_hint)}`:""}</span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${ea(T.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${t(T.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">${t(H("home_all_levels"))}</button>
      </div>

      <div class="modules-grid">
        ${M.map(O=>{const F=v?.modules.get(O.id),X=!F||F.unlocked,se=i.filter(ye=>ye.module_id===O.id),le=se.flatMap(ye=>o.filter(Ve=>Ve.chapter_id===ye.id)),be=le.filter(ye=>f.has(ye.id)).length,$e=le.length>0?Math.round(be/le.length*100):0;return`
              <button
                type="button"
                class="card module-card ${X?"":"is-locked"}"
                data-home-module="${O.id}"
                ${X?"":"disabled"}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${se.length} ${t(H("home_unit_ch"))} · ${le.length} ${t(H("home_unit_les"))}</span>
                  ${X?F?.completed?`<span class="badge ok">${Qt} <span>${t(H("home_completed"))}</span></span>`:`<span class="badge ${be>0?"ok":""}">${$e}%</span>`:`<span class="badge lock-badge">${me} <span>${t(H("home_in_order"))}</span></span>`}
                </div>
                <div class="module-card-title">${t(O.title)}</div>
                ${O.title_ar?`<div class="ar module-card-ar">${t(O.title_ar)}</div>`:""}
                ${O.description?`<p class="small muted module-card-desc">${t(O.description)}</p>`:""}
                <div class="module-card-footer">
                  ${!X&&F?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${me} <span>${t(F.lockReason)}</span></div>`:""}
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${$e}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">${t(H("home_passed_of"))}: <b>${be}</b> / ${le.length}</span>
                    <span class="module-card-cta">${t(H(X?"home_open_module":"home_locked"))}</span>
                  </div>
                </div>
              </button>
            `}).join("")}
      </div>
    `:""}

    <!-- Следующие доступные уроки (п. 6 ТЗ) -->
    ${A.length>0?`
      <div class="home-section-head" style="margin-top:24px">
        <div>
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">${t(H("home_upcoming_title"))}</h2>
          <p class="small muted" style="margin:2px 0 0">${t(H("home_upcoming_sub"))}</p>
        </div>
      </div>
      <div class="list-stack">
        ${A.map(O=>{const F=v?.lessons.get(O.id),X=!F||F.unlocked,se=O.lesson_type==="alphabet"?"Письменность":O.lesson_type==="reading"?"Текст для чтения":"Диалог и практика";return`
              <button
                type="button"
                class="lesson-row-btn ${X?"":"is-locked"}"
                data-home-lesson="${O.id}"
                ${X?"":"disabled"}
              >
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${se}</span>
                    <span class="small muted">~${O.estimated_min} мин</span>
                    ${f.has(O.id)?'<span class="badge ok">Пройден</span>':X?"":`<span class="badge lock-badge">${me} <span>Следующий по очереди</span></span>`}
                  </div>
                  <div class="lesson-row-title">${t(O.title)}</div>
                  ${O.title_ar?`<div class="ar small muted lesson-row-ar">${t(O.title_ar)}</div>`:""}
                  ${!X&&F?.lockReason?`<div class="small muted" style="margin-top:3px">${t(F.lockReason)}</div>`:""}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">${X?"→":me}</span>
              </button>
            `}).join("")}
      </div>
    `:""}
  `,n.querySelector("#home-btn-continue")?.addEventListener("click",()=>{E&&e.onOpenLesson(E)}),n.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),n.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),n.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),n.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),n.querySelector("#widget-rec-action")?.addEventListener("click",I),n.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),n.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),n.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.());const nt=n.querySelector("#home-group-leaderboard-slot");nt&&e.userId&&ie()&&Ln(nt,e.userId),n.querySelectorAll("[data-home-module]").forEach(O=>{O.addEventListener("click",()=>{const F=Number(O.dataset.homeModule);v&&v.modules.get(F)?.unlocked===!1||T&&F&&e.onOpenModuleInStudy(T.id,F)})}),n.querySelectorAll("[data-home-lesson]").forEach(O=>{O.addEventListener("click",()=>{const F=Number(O.dataset.homeLesson);if(v&&v.lessons.get(F)?.unlocked===!1)return;const X=o.find(se=>se.id===F);X&&e.onOpenLesson(X)})})}function Tn(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class Mn{liveFrame=null;liveOrigin=Mt;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,s=!1){if(!(e===this.keepAwakeActive&&!s)){this.keepAwakeActive=e;try{const a=window.Capacitor?.Plugins?.KeepAwake;a&&(e?await a.keepAwake():await a.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const a=this.wakeLock;this.wakeLock=null,await a.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await x.auth.getSession(),s=e.session?.access_token;s&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:s},this.liveOrigin)}catch{}}async mount(e,s){if(this.unmount(),!s.userId||!s.profile){e.innerHTML=`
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
      `,e.querySelector("#live-offline-retry")?.addEventListener("click",()=>{this.mount(e,s)});return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const a=s.profile.role==="admin",d=a||s.profile.role==="teacher";let i=Mt,o=null;try{[i,o]=await Promise.all([Ya(),Za()])}catch(c){const h=String(c?.message||"").toLowerCase(),v=!ie()||h.includes("load failed")||h.includes("failed to fetch");e.innerHTML=v?`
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
            <p class="small muted" style="margin:0">${t(c.message)}</p>
          </div>
        `,e.querySelector("#live-offline-retry")?.addEventListener("click",()=>{this.mount(e,s)});return}if(!d){const c=o?.classes??[];if(c.length===0){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">👨‍🏫</div>
            <h2 style="margin:0 0 8px">Прямой эфир доступен участникам учебных групп</h2>
            <p class="small muted" style="margin:0 0 16px">
              Чтобы заходить на живые онлайн-трансляции уроков, введите 6-значный код приглашения вашей мужской или женской группы в Личном кабинете.
            </p>
            <button type="button" class="btn gold" id="live-join-grp-btn">Ввести код группы в Личном кабинете →</button>
          </section>
        `,e.querySelector("#live-join-grp-btn")?.addEventListener("click",s.onOpenJoinGroup);return}if(!c.some(v=>v.live)){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">🔒</div>
            <h2 style="margin:0 0 8px">Эфир сейчас закрыт или идёт для отдельной подгруппы</h2>
            <p class="small muted" style="margin:0">
              Преподаватель включил выборочный доступ к текущему эфиру. Когда начнётся урок для вашей группы, вам придёт уведомление в колокольчик 🔔.
            </p>
          </section>
        `;return}}try{this.liveOrigin=new URL(i).origin}catch{this.liveOrigin=Mt}const r=Tn()?"camera; microphone; autoplay; fullscreen; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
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
            <a href="${t(i)}/" target="_blank" rel="noopener" class="btn outline sm">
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
              🌐 Настройка адреса видеосервера (текущий: ${t(i)})
            </summary>
            <form id="form-live-url" class="row" style="margin-top:8px">
              <input
                name="url"
                value="${t(i)}"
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
    `;const u=e.querySelector("#live-iframe-host");if(u){const c=document.createElement("iframe");c.title=d?"Видеокласс":"Прямой эфир",c.allow=r,c.allowFullscreen=!0,c.src=`${i}/`,u.appendChild(c),this.liveFrame=c,c.addEventListener("load",()=>{this.sendVkAuthToken()})}const p=e.querySelector("#live-stage-wrap"),f=e.querySelector("#live-exit-fs"),l=c=>{this.fullscreenMode=c,p?.classList.toggle("fullscreen",c),document.body.classList.toggle("live-fullscreen-on",c),f&&(f.hidden=!c)};this.boundOnMessage=c=>{if(c.origin!==this.liveOrigin||!this.liveFrame||c.source!==this.liveFrame.contentWindow||!c.data)return;const h=c.data;h.type==="vk-ready"?this.sendVkAuthToken():h.type==="vk-need-auth"?x.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken()):h.type==="vk-fullscreen"&&l(typeof h.on=="boolean"?h.on:!this.fullscreenMode)},window.addEventListener("message",this.boundOnMessage);const{data:m}=x.auth.onAuthStateChange(c=>{(c==="TOKEN_REFRESHED"||c==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>m.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",s.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${i}/`)}),e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{l(!this.fullscreenMode)}),f?.addEventListener("click",()=>l(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async c=>{c.preventDefault();const h=new FormData(c.target),v=String(h.get("url")||"").trim();if(v)try{const w=await ei(v);this.flash=`✓ Адрес видеосервера обновлён: ${w}`,await this.mount(e,s)}catch(w){this.flash=`Ошибка сохранения адреса: ${w.message}`,await this.mount(e,s)}})}}const as="ar_listening_comp_progress_v1";function Ue(){try{const n=localStorage.getItem(as);if(!n)return{};const e=JSON.parse(n);return e&&typeof e=="object"?e:{}}catch{return{}}}function Bs(n,e,s,a){if(!(!n||s<=0))try{const d=Ue(),i=d[n];d[n]={bestCorrect:Math.max(i?.bestCorrect??0,e),total:s,xpAwarded:!!(i?.xpAwarded||a),updatedAt:new Date().toISOString()},localStorage.setItem(as,JSON.stringify(d))}catch{}}async function _a(n){if(n)try{const{data:e,error:s}=await x.from("listening_progress").select("code, best_correct, total, xp_awarded, updated_at").eq("student_id",n);if(s||!e)return;const a=Ue();for(const d of e){const i=a[d.code];a[d.code]={bestCorrect:Math.max(i?.bestCorrect??0,Number(d.best_correct||0)),total:Number(d.total||4),xpAwarded:!!(i?.xpAwarded||d.xp_awarded),updatedAt:d.updated_at||i?.updatedAt||new Date().toISOString()}}localStorage.setItem(as,JSON.stringify(a))}catch{}}function is(n){const e=n.payload;if(!e||!Array.isArray(e.questions)||!Array.isArray(e.transcript))return null;const s=String(e.audio_url||n.audio_url||"").trim();return s?{code:String(e.code||`ex_${n.id}`),title_ar:String(e.title_ar||n.prompt_ar||""),title_ru:String(e.title_ru||n.prompt_ru||""),title_i18n:e.title_i18n??void 0,mode:e.mode==="monolog"?"monolog":"dialog",audio_url:s,transcript:e.transcript,questions:e.questions}:null}function wa(n,e){return n.title_i18n?.[e]||n.title_ru||n.title_ar}function Cn(n,e){return n.tr_i18n?.[e]||n.ru||""}function Rn(n,e){if(n.length<2)return{options:[...n],correctIdx:e};const s=n.map((a,d)=>({text:a,origIdx:d}));for(let a=0;a<8;a++){const d=[...s];for(let i=d.length-1;i>0;i--){const o=Math.floor(Math.random()*(i+1));[d[i],d[o]]=[d[o],d[i]]}if(d.some((i,o)=>i.origIdx!==o)||a===7)return{options:d.map(i=>i.text),correctIdx:d.findIndex(i=>i.origIdx===e)}}return{options:[...n],correctIdx:e}}function ot(n){if(!Number.isFinite(n)||n<0)return"0:00";const e=Math.floor(n),s=Math.floor(e/60),a=e%60;return`${s}:${a<10?"0":""}${a}`}let Ne=null;function Ee(){if(Ne){try{Ne.pause(),Ne.currentTime=0}catch{}Ne=null}}class $a{audio=null;speed=1;answers=new Map;checked=!1;awardedXpNow=0;prepared=[];unmount(){if(this.audio){try{this.audio.pause()}catch{}Ne===this.audio&&(Ne=null),this.audio=null}}mount(e,s){Ee(),this.unmount();const a=is(s.exercise);if(!a){e.innerHTML='<div class="card"><p class="muted" style="margin:0">Аудирование недоступно.</p></div>';return}const d=()=>{this.answers=new Map,this.checked=!1,this.awardedXpNow=0,this.prepared=a.questions.map(u=>{if(u.kind==="tf")return{id:u.id,kind:"tf",prompt_ar:u.prompt_ar,options:[...u.options_ar],correctIdx:u.correct_index};const p=Rn(u.options_ar,u.correct_index);return{id:u.id,kind:"mcq",prompt_ar:u.prompt_ar,options:p.options,correctIdx:p.correctIdx}})};d();const i=new Audio(a.audio_url);i.preload="metadata",this.audio=i,Ne=i;const o=()=>{if(!e.isConnected){this.unmount();return}const u=e.querySelector("#lc-play"),p=e.querySelector("#lc-seek"),f=e.querySelector("#lc-time"),l=!i.paused&&!i.ended,m=P.prefs.lang;u&&(u.innerHTML=l?`${gt} <span>${t(L(m,"lc_pause"))}</span>`:`${vt} <span>${t(L(m,"lc_play"))}</span>`,u.classList.toggle("gold",l));const c=Number.isFinite(i.duration)&&i.duration>0?i.duration:0,h=Number.isFinite(i.currentTime)?i.currentTime:0;p&&(p.max=String(c>0?Math.round(c*10):100),p.value=String(c>0?Math.round(h*10):0)),f&&(f.textContent=`${ot(h)} / ${ot(c)}`)};i.addEventListener("play",()=>{i.playbackRate=this.speed,o()}),i.addEventListener("pause",o),i.addEventListener("ended",o),i.addEventListener("loadedmetadata",o),i.addEventListener("timeupdate",o);const r=()=>{const u=P.prefs.lang,p=b=>L(u,b),f=wa(a,u),l=this.prepared.length,m=this.answers.size,c=m>=l&&l>0,h=this.checked?this.prepared.filter(b=>this.answers.get(b.id)===b.correctIdx).length:0,v=!i.paused&&!i.ended,w=Number.isFinite(i.duration)&&i.duration>0?i.duration:0,y=Number.isFinite(i.currentTime)?i.currentTime:0,q=s.harakatMode;e.innerHTML=`
        <div class="card lc-card">
          <div class="lc-head">
            <div>
              <div class="row" style="gap:6px;flex-wrap:wrap">
                <span class="badge ok">🎧 ${t(p("lc_badge"))}</span>
                <span class="badge">${t(a.mode==="dialog"?p("lc_mode_dialog"):p("lc_mode_monolog"))}</span>
              </div>
              <div class="ar lc-title-ar" dir="rtl">${t(ae(a.title_ar,q))}</div>
              <div class="small muted">${t(f)}</div>
            </div>
          </div>

          <div class="lc-player">
            <div class="lc-player-top">
              <button type="button" class="btn sm ${v?"gold":""}" id="lc-play">
                ${v?`${gt} <span>${t(p("lc_pause"))}</span>`:`${vt} <span>${t(p("lc_play"))}</span>`}
              </button>
              <button type="button" class="btn outline sm" id="lc-restart">↺ ${t(p("lc_from_start"))}</button>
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
            <p class="small muted" style="margin:8px 0 0">${t(p("lc_hint"))}</p>
          </div>

          ${this.checked?`
            <div class="feedback-box ${h===l||h>=Math.ceil(l*.75)?"ok":"bad"}" style="margin-bottom:16px">
              <div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
                <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">
                  <b>${t(p("lc_result").replace("{c}",String(h)).replace("{t}",String(l)))}</b>
                  ${this.awardedXpNow>0?`<span class="badge ok">★ ${t(p("lc_xp_awarded"))}</span>`:""}
                </div>
                <button type="button" class="btn outline sm" id="lc-retry">↻ ${t(p("lc_retry"))}</button>
              </div>
              ${h*100<l*75&&!Ue()[a.code]?.xpAwarded?`<div class="small muted" style="margin-top:6px">${t(p("lc_xp_need_pass"))}</div>`:""}
            </div>
          `:""}

          <div class="lc-questions">
            ${this.prepared.map((b,$)=>{const R=this.answers.get(b.id);return`
                  <div class="lc-q-box">
                    <div class="lc-q-prompt" dir="rtl">
                      <span class="lc-q-num">${$+1}.</span>
                      <span class="ar">${t(ae(b.prompt_ar,q))}</span>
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
                              <span class="ar" dir="rtl">${t(ae(T,q))}</span>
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
                <span class="small muted">${t(p("lc_transcript_title"))}</span>
              </div>
              <div class="lc-transcript-lines">
                ${a.transcript.map(b=>`
                  <div class="lc-t-line" dir="rtl">
                    ${a.mode==="dialog"&&b.speaker_ar?`<span class="lc-t-speaker ar">${t(ae(b.speaker_ar,q))}:</span> `:""}
                    <span class="ar lc-t-ar">${t(ae(b.ar_vocalized,q))}</span>
                  </div>
                `).join("")}
              </div>

              <details class="lc-tr-details">
                <summary class="btn outline sm lc-tr-summary">${t(p("lc_show_translation"))}</summary>
                <div class="lc-tr-list">
                  ${a.transcript.map(b=>`
                    <div class="lc-tr-line">
                      ${a.mode==="dialog"&&b.speaker_ru?`<b>${t(b.speaker_ru)}:</b> `:""}
                      <span>${t(Cn(b,u))}</span>
                    </div>
                  `).join("")}
                </div>
              </details>
            </div>
          `:`
            <div class="ex-footer" style="margin-top:18px">
              <button type="button" class="btn" id="lc-check" style="width:100%" ${c?"":"disabled"}>
                ${t(p("lc_check_answers"))} (${m} / ${l})
              </button>
            </div>
          `}
        </div>
      `,e.querySelector("#lc-play")?.addEventListener("click",()=>{i.paused||i.ended?(Q.stop(),i.playbackRate=this.speed,i.play().catch(()=>{})):i.pause()}),e.querySelector("#lc-restart")?.addEventListener("click",()=>{Q.stop(),i.currentTime=0,i.playbackRate=this.speed,i.play().catch(()=>{})}),e.querySelectorAll("[data-lc-speed]").forEach(b=>{b.addEventListener("click",()=>{const $=Number(b.dataset.lcSpeed)===.85?.85:1;this.speed=$,i.playbackRate=$,e.querySelectorAll("[data-lc-speed]").forEach(R=>{R.classList.toggle("active",Number(R.dataset.lcSpeed)===$)})})});const S=e.querySelector("#lc-seek");S?.addEventListener("input",()=>{const b=Number(S.value)/10;Number.isFinite(b)&&(i.currentTime=b)}),e.querySelectorAll("[data-lc-q]").forEach(b=>{b.addEventListener("click",()=>{if(this.checked)return;const $=Number(b.dataset.lcQ),R=Number(b.dataset.lcOpt);this.answers.set($,R),r()})}),e.querySelector("#lc-check")?.addEventListener("click",()=>{if(!c)return;this.checked=!0;const b=this.prepared.filter($=>this.answers.get($.id)===$.correctIdx).length;Bs(a.code,b,l),s.onChecked?.(b,l),r(),window.requestAnimationFrame(()=>{e.querySelector(".lc-transcript-box")?.scrollIntoView({behavior:"smooth",block:"nearest"})}),s.studentId&&x.rpc("complete_listening_comprehension",{p_code:a.code,p_correct:b,p_total:l}).then(async({data:$,error:R})=>{if(R||!$)return;const T=$;Bs(a.code,Number(T.best_correct??b),Number(T.total??l),!!T.xp_awarded);const M=Number(T.awarded_now??0);M>0&&(this.awardedXpNow=M,r(),await s.onProfileUpdated?.())})}),e.querySelector("#lc-retry")?.addEventListener("click",()=>{i.pause(),i.currentTime=0,d(),r()})};r()}}function Nn(n){try{return new Intl.DateTimeFormat("en-CA",{timeZone:n||"Europe/Moscow"}).format(new Date)}catch{return new Date().toISOString().slice(0,10)}}function Hs(n){if(n.length<2)return[...n];const e=n.map(s=>s.id);for(let s=0;s<10;s++){const a=[...n];for(let d=a.length-1;d>0;d--){const i=Math.floor(Math.random()*(d+1));[a[d],a[i]]=[a[i],a[d]]}if(a.some((d,i)=>d.id!==e[i]))return a}return[...n.slice(1),n[0]]}class xa{direction="ar2tr";queue=[];idx=0;knownIds=new Set;flipped=!1;claimedDirs=new Set;awardedXpNow=0;completionSubmittedForDir=null;mount(e,s){const a=s.words.length;if(!a)return;this.direction=s.initialDirection??"ar2tr",this.queue=[...s.words],this.idx=0,this.knownIds=new Set,this.flipped=!1,this.claimedDirs=new Set,this.awardedXpNow=0,this.completionSubmittedForDir=null;const d=et(),i=c=>s.rewardScope?s.rewardScope==="lesson"&&s.lessonId?`lesson:${s.lessonId}:${c}`:s.rewardScope==="practice"?`practice:${Nn(s.tz)}:${c}`:null:null,o=async()=>{if(!s.studentId||!s.rewardScope)return;const c=i("ar2tr"),h=i("tr2ar");if(!(!c||!h))try{const{data:v}=await x.from("flashcard_rewards").select("reward_key").eq("student_id",s.studentId).in("reward_key",[c,h]);if(!v||!e.isConnected)return;let w=!1;for(const y of v)y.reward_key===c&&!this.claimedDirs.has("ar2tr")&&(this.claimedDirs.add("ar2tr"),w=!0),y.reward_key===h&&!this.claimedDirs.has("tr2ar")&&(this.claimedDirs.add("tr2ar"),w=!0);w&&m()}catch{}},r=()=>{if(!s.studentId||!s.rewardScope||this.completionSubmittedForDir===this.direction)return;const c=this.direction;this.completionSubmittedForDir=c,x.rpc("complete_flashcards",{p_scope:s.rewardScope,p_direction:c,p_lesson_id:s.rewardScope==="lesson"?s.lessonId??null:null,p_cards_count:a}).then(async({data:h,error:v})=>{if(v||!h||!e.isConnected)return;const w=h;this.claimedDirs.add(c);const y=c==="ar2tr"?"tr2ar":"ar2tr";w.opposite_claimed&&this.claimedDirs.add(y);const q=Number(w.awarded_now??0);q>0&&(this.awardedXpNow=q,await s.onProfileUpdated?.()),this.queue.length===0&&e.isConnected&&m()})},u=(c,h=!1)=>{Q.stop(),this.direction=c,s.onDirectionChange?.(c),this.queue=h?Hs(s.words):[...s.words],this.idx=0,this.knownIds=new Set,this.flipped=!1,this.awardedXpNow=0,this.completionSubmittedForDir=null,m()},p=()=>{const c=P.prefs.lang,h=w=>L(c,w);if(this.flipped)return`
          <div class="fc-rate-row">
            <button type="button" class="btn outline fc-btn-repeat" id="fc-repeat">${t(h("fc_repeat_again"))}</button>
            <button type="button" class="btn fc-btn-know" id="fc-know">${t(h("fc_know"))}</button>
          </div>
        `;const v=this.queue.length<=1;return`
        <div class="fc-nav-row">
          <button type="button" class="btn outline fc-nav-arrow" id="fc-prev" aria-label="Previous" ${v?"disabled":""}>←</button>
          <button type="button" class="btn fc-btn-flip" id="fc-flip-btn">${t(h("fc_show_answer"))}</button>
          <button type="button" class="btn outline fc-nav-arrow" id="fc-next" aria-label="Next" ${v?"disabled":""}>→</button>
        </div>
      `},f=()=>{e.querySelector("#fc-flip-btn")?.addEventListener("click",()=>{l(!0)}),e.querySelector("#fc-prev")?.addEventListener("click",()=>{this.queue.length<=1||(Q.stop(),this.idx=(this.idx-1+this.queue.length)%this.queue.length,this.flipped=!1,m())}),e.querySelector("#fc-next")?.addEventListener("click",()=>{this.queue.length<=1||(Q.stop(),this.idx=(this.idx+1)%this.queue.length,this.flipped=!1,m())}),e.querySelector("#fc-repeat")?.addEventListener("click",()=>{if(Q.stop(),this.queue.length>1){const[c]=this.queue.splice(this.idx,1);this.queue.push(c),this.idx>=this.queue.length&&(this.idx=0)}this.flipped=!1,m()}),e.querySelector("#fc-know")?.addEventListener("click",()=>{Q.stop();const c=this.queue[this.idx];c&&(this.knownIds.add(c.id),this.queue.splice(this.idx,1),this.idx>=this.queue.length&&(this.idx=0)),this.flipped=!1,m()})},l=c=>{if(this.flipped===c)return;this.flipped=c,e.querySelector(".fc-card-inner")?.classList.toggle("is-flipped",this.flipped);const v=e.querySelector("#fc-actions-slot");v&&(v.innerHTML=p(),f())},m=()=>{const c=P.prefs.lang,h=_=>L(c,_),v=this.knownIds.size,w=Math.round(v/a*100),y=s.studentId&&s.rewardScope?this.claimedDirs.has("ar2tr")?" ✓":" · +5 XP":"",q=s.studentId&&s.rewardScope?this.claimedDirs.has("tr2ar")?" ✓":" · +5 XP":"",S=`
        <div class="fc-toolbar">
          <div class="seg-group fc-dir-seg" role="group">
            <button type="button" class="seg-btn ${this.direction==="ar2tr"?"active":""}" data-fc-dir="ar2tr">
              ${t(h("fc_dir_ar2tr"))}${y}
            </button>
            <button type="button" class="seg-btn ${this.direction==="tr2ar"?"active":""}" data-fc-dir="tr2ar">
              ${t(h("fc_dir_tr2ar"))}${q}
            </button>
          </div>
          ${this.queue.length>1?`<button type="button" class="btn outline sm" id="fc-shuffle">${t(h("fc_shuffle"))}</button>`:""}
        </div>
      `;if(this.queue.length===0){r();const _=this.direction==="ar2tr"?"tr2ar":"ar2tr",k=h(_==="ar2tr"?"fc_dir_ar2tr":"fc_dir_tr2ar"),E=!!(s.studentId&&s.rewardScope&&!this.claimedDirs.has(_)),A=!!(s.studentId&&s.rewardScope&&this.claimedDirs.has("ar2tr")&&this.claimedDirs.has("tr2ar"));e.innerHTML=`
          <div class="fc-wrap">
            ${S}
            <div class="card fc-done-card">
              <div class="srs-done-check">✓</div>
              <h2 style="margin:10px 0 6px">${t(h("fc_done_title"))}</h2>
              ${this.awardedXpNow>0||A?`<div class="row" style="justify-content:center;gap:8px;margin-bottom:10px;flex-wrap:wrap">
                       ${this.awardedXpNow>0?`<span class="badge ok">★ ${t(h("fc_xp_awarded"))}</span>`:""}
                       ${A?`<span class="badge ok">${t(h("fc_xp_both_done"))}</span>`:""}
                     </div>`:""}
              <p class="small muted" style="margin:0 0 18px">
                ${t(E?h("fc_xp_other_dir"):h("fc_done_sub").replace("{t}",String(a)))}
              </p>
              <div class="list-stack">
                <button type="button" class="btn gold" id="fc-done-switch" style="width:100%">
                  ${t(h("fc_switch_dir").replace("{dir}",k))}${E?" (+5 XP)":""}
                </button>
                <button type="button" class="btn outline" id="fc-done-restart" style="width:100%">
                  ${t(h("fc_restart"))}
                </button>
              </div>
            </div>
          </div>
        `,e.querySelectorAll("[data-fc-dir]").forEach(V=>{V.addEventListener("click",()=>{const re=V.dataset.fcDir||"ar2tr";u(re)})}),e.querySelector("#fc-done-switch")?.addEventListener("click",()=>{u(_)}),e.querySelector("#fc-done-restart")?.addEventListener("click",()=>{u(this.direction,!0)});return}const b=this.queue[this.idx],$=d.has(b.id),R=ae(b.ar_vocalized,s.harakatMode),T=b.transcription?xt(b.transcription,c):"",M=b.examples?.[0]??null,C=`
        <div class="row" style="gap:6px">
          ${b.part_of_speech?`<span class="badge">${t(kt(b.part_of_speech))}</span>`:""}
          ${b.gender?`<span class="badge">${t(L(c,b.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
        </div>
      `,B=this.direction==="ar2tr"?`
            <div class="fc-face-top">
              ${C}
              <button type="button" class="icon-btn ${$?"fav-active":""}" data-fc-fav="${b.id}" data-no-flip="1" aria-label="Favorite">
                ${$?"★":"☆"}
              </button>
            </div>
            <div class="fc-face-center">
              <div class="ar fc-ar-main" dir="rtl">${t(R)}</div>
              <button type="button" class="btn outline sm fc-say-btn" data-fc-say="word" data-no-flip="1">
                ${oe} <span>${t(h("les_listen"))}</span>
              </button>
            </div>
            <div class="fc-tap-hint small muted">${t(h("fc_tap_flip"))}</div>
          `:`
            <div class="fc-face-top">
              ${C}
              <button type="button" class="icon-btn ${$?"fav-active":""}" data-fc-fav="${b.id}" data-no-flip="1" aria-label="Favorite">
                ${$?"★":"☆"}
              </button>
            </div>
            <div class="fc-face-center">
              <div class="fc-tr-main">${t(b.ru)}</div>
            </div>
            <div class="fc-tap-hint small muted">${t(h("fc_tap_flip"))}</div>
          `,j=`
        <div class="fc-face-top">
          ${C}
          <button type="button" class="icon-btn ${$?"fav-active":""}" data-fc-fav="${b.id}" data-no-flip="1" aria-label="Favorite">
            ${$?"★":"☆"}
          </button>
        </div>
        <div class="fc-face-center">
          ${this.direction==="ar2tr"?`
                <div class="fc-tr-answer">${t(b.ru)}</div>
                <div class="ar fc-ar-sub" dir="rtl">${t(R)}</div>
              `:`
                <div class="ar fc-ar-main" dir="rtl">${t(R)}</div>
                <div class="fc-tr-sub muted">${t(b.ru)}</div>
              `}
          ${T?`<div class="small muted">[${t(T)}]</div>`:""}
          <button type="button" class="btn outline sm fc-say-btn" data-fc-say="word" data-no-flip="1">
            ${oe} <span>${t(h("les_listen"))}</span>
          </button>
          ${b.root||b.plural_ar?`
                <div class="fc-meta-row small">
                  ${b.root?`<span><span class="muted">${t(h("srs_root"))}:</span> <b class="ar">${t(b.root)}</b></span>`:""}
                  ${b.plural_ar?`<span><span class="muted">${t(h("srs_plural"))}:</span> <b class="ar">${t(ae(b.plural_ar,s.harakatMode))}</b></span>`:""}
                </div>
              `:""}
          ${M?`
                <div class="fc-example-box" data-fc-say="example" data-no-flip="1" role="button" tabindex="0">
                  <div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px">
                    <div class="ar" dir="rtl" style="font-size:19px">${t(ae(M.ar_vocalized,s.harakatMode))}</div>
                    <span class="muted" style="opacity:.75;flex-shrink:0">${oe}</span>
                  </div>
                  <div class="small muted" style="margin-top:3px">${t(M.ru)}</div>
                </div>
              `:""}
        </div>
      `;e.innerHTML=`
        <div class="fc-wrap">
          ${S}

          <div class="fc-progress-meta small muted">
            <span>${t(h("fc_known_stat").replace("{k}",String(v)).replace("{t}",String(a)))}</span>
            <b>${this.idx+1} / ${this.queue.length}</b>
          </div>
          <div class="progress-track" style="margin:6px 0 16px"><i style="width:${w}%"></i></div>

          <div class="fc-card" id="fc-card">
            <div class="fc-card-inner ${this.flipped?"is-flipped":""}">
              <div class="card fc-face fc-face-front">${B}</div>
              <div class="card fc-face fc-face-back">${j}</div>
            </div>
          </div>

          <div id="fc-actions-slot" style="margin-top:16px">
            ${p()}
          </div>
        </div>
      `,e.querySelectorAll("[data-fc-dir]").forEach(_=>{_.addEventListener("click",()=>{const k=_.dataset.fcDir||"ar2tr";k!==this.direction&&u(k)})}),e.querySelector("#fc-shuffle")?.addEventListener("click",()=>{Q.stop(),this.queue=Hs(this.queue),this.idx=0,this.flipped=!1,m()}),e.querySelectorAll('[data-fc-say="word"]').forEach(_=>{_.addEventListener("click",k=>{k.stopPropagation(),Q.speakArabic(b.ar_vocalized,"m",b.audio_url)})}),e.querySelectorAll('[data-fc-say="example"]').forEach(_=>{_.addEventListener("click",k=>{k.stopPropagation(),M&&Q.speakArabic(M.ar_vocalized,"m",M.audio_url)})}),e.querySelectorAll("[data-fc-fav]").forEach(_=>{_.addEventListener("click",async k=>{k.stopPropagation();const E=Number(_.dataset.fcFav),A=await ts(s.studentId,E,d.has(E));A?d.add(E):d.delete(E),e.querySelectorAll(`[data-fc-fav="${E}"]`).forEach(V=>{V.textContent=A?"★":"☆",V.classList.toggle("fav-active",A)})})});const N=e.querySelector("#fc-card");if(N){let _=0,k=0,E=!1;N.addEventListener("touchstart",A=>{A.touches.length===1&&(_=A.touches[0].clientX,k=A.touches[0].clientY,E=!1)},{passive:!0}),N.addEventListener("touchend",A=>{if(A.changedTouches.length!==1||this.queue.length<=1)return;const V=A.changedTouches[0].clientX-_,re=A.changedTouches[0].clientY-k;Math.abs(V)>55&&Math.abs(V)>Math.abs(re)*1.4&&(E=!0,Q.stop(),this.idx=V<0?(this.idx+1)%this.queue.length:(this.idx-1+this.queue.length)%this.queue.length,this.flipped=!1,m())},{passive:!0}),N.addEventListener("click",A=>{if(E){E=!1;return}A.target?.closest("[data-no-flip], button, a")||l(!this.flipped)})}f()};m(),o()}}function zn(n,e){if(e==="all"||n.length<=e)return[...n];const s=[...n];for(let a=s.length-1;a>0;a--){const d=Math.floor(Math.random()*(a+1));[s[a],s[d]]=[s[d],s[a]]}return s.slice(0,e)}function jn(n,e){if(!n||e.length===0)return[];const s=new Set(e.map(u=>u.id)),a=new Map;for(const u of n.levels)a.set(u.id,u.number);const d=new Map;for(const u of n.modules){const p=a.get(u.level_id);p!==void 0&&d.set(u.id,p)}const i=new Map;for(const u of n.chapters){const p=d.get(u.module_id);p!==void 0&&i.set(u.id,p)}const o=new Map;for(const u of n.lessons){const p=i.get(u.chapter_id);p!==void 0&&o.set(u.id,p)}const r=new Map;for(const u of n.lessonWordLinks){if(!s.has(u.word_id))continue;const p=o.get(u.lesson_id);if(p===void 0||p<1)continue;let f=r.get(p);f||(f=new Set,r.set(p,f)),f.add(u.word_id)}return[...r.entries()].filter(([,u])=>u.size>0).sort((u,p)=>u[0]-p[0]).map(([u,p])=>({levelNumber:u,wordIds:p}))}class On{filter="all";selectedLevels=new Set;deckSize=15;direction="ar2tr";harakat=null;mountSeq=0;async mount(e,s){const a=++this.mountSeq,d=P.prefs.lang,i=o=>L(d,o);this.harakat||(this.harakat=s.harakatMode),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(i("srs_loading"))}</p></div>`;try{const o=await Wt(s.studentId,s.profile?.tz||"Europe/Moscow",s.unlockedWordIds??null);if(a!==this.mountSeq)return;const r=jn(s.overview,o.words),u=new Set(r.map(m=>m.levelNumber));for(const m of[...this.selectedLevels])u.has(m)||this.selectedLevels.delete(m);const p=new Map(r.map(m=>[m.levelNumber,m.wordIds])),f=()=>{if(this.selectedLevels.size===0||r.length<2)return o.words;const m=new Set;for(const c of this.selectedLevels){const h=p.get(c);if(h)for(const v of h)m.add(v)}return o.words.filter(c=>m.has(c.id))},l=()=>{Q.stop();const m=P.prefs.lang,c=C=>L(m,C),h=this.harakat??s.harakatMode,v=f(),w=v.filter(C=>o.favorites.has(C.id)),y=v.filter(C=>yt(o.progressMap.get(C.id))),q=v.filter(C=>{const B=o.progressMap.get(C.id);return!!(B&&B.stage>0&&B.stage<3&&!B.known)}),S=v.filter(C=>tt(o.progressMap.get(C.id))),b=this.filter==="favorites"?w:this.filter==="difficult"?y:this.filter==="learning"?q:this.filter==="learned"?S:v,$=zn(b,this.deckSize),R=b.length>15,T=this.deckSize!=="all"&&b.length>this.deckSize;e.innerHTML=`
          <div class="card fc-practice-filters">
            ${r.length>=2?`
              <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
                <span class="small muted">${t(c("prac_cards_levels_label"))}</span>
                <button type="button" class="seg-btn ${this.selectedLevels.size===0?"active":""}" data-pfc-level="all">
                  ${t(c("prac_cards_levels_all"))}
                </button>
                ${r.map(({levelNumber:C})=>`
                  <button type="button" class="seg-btn ${this.selectedLevels.has(C)?"active":""}" data-pfc-level="${C}">
                    ${t(c("prac_cards_level_short").replace("{n}",String(C)))}
                  </button>
                `).join("")}
              </div>
            `:""}

            <div class="row" style="gap:6px;flex-wrap:wrap">
              <button type="button" class="seg-btn ${this.filter==="all"?"active":""}" data-pfc-filter="all">
                ${t(c("prac_cards_open_lessons"))} (${v.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="favorites"?"active":""}" data-pfc-filter="favorites">
                ${t(c("srs_filter_fav"))} (${w.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="difficult"?"active":""}" data-pfc-filter="difficult">
                ${t(c("srs_filter_hard"))} (${y.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="learning"?"active":""}" data-pfc-filter="learning">
                ${t(c("srs_filter_learning"))} (${q.length})
              </button>
              <button type="button" class="seg-btn ${this.filter==="learned"?"active":""}" data-pfc-filter="learned">
                ${t(c("srs_filter_learned"))} (${S.length})
              </button>
            </div>

            <div class="fc-practice-subrow">
              ${R?`
                <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
                  <span class="small muted">${t(c("prac_cards_pack"))}</span>
                  <div class="seg-group" role="group">
                    <button type="button" class="seg-btn ${this.deckSize===15?"active":""}" data-pfc-size="15">15</button>
                    ${b.length>30?`<button type="button" class="seg-btn ${this.deckSize===30?"active":""}" data-pfc-size="30">30</button>`:""}
                    <button type="button" class="seg-btn ${this.deckSize==="all"?"active":""}" data-pfc-size="all">${t(c("prac_cards_levels_all"))} (${b.length})</button>
                  </div>
                  ${T?`<button type="button" class="btn outline sm" id="pfc-new-pack">${t(c("prac_cards_new_pack"))}</button>`:""}
                </div>
              `:""}

              <div class="seg-group" role="group">
                ${[["full",c("les_harakat_full")],["endings",c("les_harakat_endings")],["plain",c("les_harakat_plain")]].map(([C,B])=>`<button type="button" class="seg-btn ${h===C?"active":""}" data-pfc-harakat="${C}">${t(B)}</button>`).join("")}
              </div>
            </div>
          </div>

          <div id="pfc-deck-slot" style="margin-top:16px"></div>
        `,e.querySelectorAll("[data-pfc-level]").forEach(C=>{C.addEventListener("click",()=>{const B=C.dataset.pfcLevel;if(B==="all"){this.selectedLevels.size>0&&(this.selectedLevels.clear(),l());return}const j=Number(B);Number.isFinite(j)&&(this.selectedLevels.has(j)?this.selectedLevels.delete(j):this.selectedLevels.add(j),l())})}),e.querySelectorAll("[data-pfc-filter]").forEach(C=>{C.addEventListener("click",()=>{const B=C.dataset.pfcFilter||"all";B!==this.filter&&(this.filter=B,l())})}),e.querySelectorAll("[data-pfc-size]").forEach(C=>{C.addEventListener("click",()=>{const B=C.dataset.pfcSize,j=B==="all"?"all":B==="30"?30:15;j!==this.deckSize&&(this.deckSize=j,l())})}),e.querySelector("#pfc-new-pack")?.addEventListener("click",()=>{l()}),e.querySelectorAll("[data-pfc-harakat]").forEach(C=>{C.addEventListener("click",()=>{const B=C.dataset.pfcHarakat||"full";B!==this.harakat&&(this.harakat=B,l())})});const M=e.querySelector("#pfc-deck-slot");if(M){if($.length===0){M.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(c("srs_empty_cat"))}</p></div>`;return}new xa().mount(M,{words:$,harakatMode:h,studentId:s.studentId,tz:s.profile?.tz??null,rewardScope:"practice",initialDirection:this.direction,onDirectionChange:C=>{this.direction=C},onProfileUpdated:s.onProfileUpdated})}};l()}catch(o){if(a!==this.mountSeq)return;e.innerHTML=`<div class="card"><p style="color:var(--danger);margin:0">${t(o.message)}</p></div>`}}}const Pn=new On,Ws=[{key:"listening",icon:mn,titleKey:"skill_listening",descKey:"skill_listening_desc"},{key:"speaking",icon:hn,titleKey:"skill_speaking",descKey:"skill_speaking_desc"},{key:"reading",icon:fn,titleKey:"skill_reading",descKey:"skill_reading_desc"},{key:"writing",icon:gn,titleKey:"skill_writing",descKey:"skill_writing_desc"},{key:"grammar_vocab",icon:vn,titleKey:"skill_grammar",descKey:"skill_grammar_desc"}];function Dn(n,e){Ee();const s=P.prefs.lang,a=i=>L(s,i);if(e.subTab==="skills"&&e.activeSkill==="listening"&&e.listeningCompExercises.length>0){Bn(n,e);return}if(e.subTab==="skills"&&e.activeSkill){const i=Ws.find(r=>r.key===e.activeSkill);n.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${t(a("prac_back_all"))}</button>
        <span class="badge ok">${t(i?a(i.titleKey):"")}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `,n.querySelector("#practice-skill-back")?.addEventListener("click",e.onClearActiveSkill);const o=n.querySelector("#practice-skill-runner");o&&new ze().mount(o,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}n.innerHTML=`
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
  `,n.querySelectorAll("[data-practice-sub]").forEach(i=>{i.addEventListener("click",()=>{const o=i.dataset.practiceSub||"words";e.onChangeSubTab(o)})});const d=n.querySelector("#practice-sub-slot");if(d){if(e.subTab==="words"){e.wordsSrsView.mount(d,{studentId:e.studentId,profile:e.profile,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null,onRequireSignIn:e.onRequireSignIn,onProfileUpdated:e.onProfileUpdated});return}if(e.subTab==="cards"){Pn.mount(d,{studentId:e.studentId,profile:e.profile,overview:e.overview,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null,onProfileUpdated:e.onProfileUpdated});return}d.innerHTML=`
    <div class="grid" style="margin-top:0">
      ${Ws.map(i=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${i.icon}</div>
          <h3>${t(a(i.titleKey))}</h3>
          <p class="small muted" style="margin:6px 0 14px">${t(a(i.descKey))}</p>
          <button type="button" class="btn outline sm" data-start-skill="${i.key}">${t(a("prac_start_ex"))}</button>
        </article>
      `).join("")}
    </div>
  `,d.querySelectorAll("[data-start-skill]").forEach(i=>{i.addEventListener("click",()=>{e.onStartSkill(i.dataset.startSkill)})})}}function Bn(n,e){let s="hub",a=null;const d=new Map;if(e.overview){const o=new Map(e.overview.chapters.map(r=>[r.id,r.title]));for(const r of e.overview.lessons){const u=o.get(r.chapter_id);u&&d.set(r.id,u)}}const i=()=>{Ee(),Q.stop();const o=P.prefs.lang,r=p=>L(o,p);if(s==="comp"&&a){n.innerHTML=`
        <div class="row" style="justify-content:space-between;margin-bottom:14px">
          <button type="button" class="btn outline sm" id="lc-hub-back">${t(r("lc_back_list"))}</button>
          <span class="badge ok">🎧 ${t(r("lc_badge"))}</span>
        </div>
        <div id="lc-hub-runner"></div>
      `,n.querySelector("#lc-hub-back")?.addEventListener("click",()=>{s="hub",a=null,i()});const p=n.querySelector("#lc-hub-runner");p&&new $a().mount(p,{exercise:a,harakatMode:e.harakatMode,studentId:e.studentId,onProfileUpdated:e.onProfileUpdated});return}if(s==="drill"){n.innerHTML=`
        <div class="row" style="justify-content:space-between;margin-bottom:14px">
          <button type="button" class="btn outline sm" id="lc-hub-back">${t(r("lc_back_list"))}</button>
          <span class="badge ok">${t(r("skill_listening"))}</span>
        </div>
        <div id="lc-hub-runner"></div>
      `,n.querySelector("#lc-hub-back")?.addEventListener("click",()=>{s="hub",i()});const p=n.querySelector("#lc-hub-runner");p&&new ze().mount(p,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}const u=Ue();n.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${t(r("prac_back_all"))}</button>
        <span class="badge ok">${t(r("skill_listening"))}</span>
      </div>

      <div class="section-page-head" style="margin-bottom:12px">
        <div>
          <h2 style="margin:0 0 4px;font-size:21px">🎧 ${t(r("lc_practice_title"))}</h2>
          <p class="small muted" style="margin:0">${t(r("lc_practice_sub"))}</p>
        </div>
      </div>

      <div class="grid" style="margin-top:0">
        ${e.listeningCompExercises.map((p,f)=>{const l=is(p);if(!l)return"";const m=u[l.code],c=p.lesson_id?d.get(p.lesson_id):void 0,h=wa(l,o);return`
              <article class="card lc-hub-card">
                <div class="row" style="justify-content:space-between;gap:6px;margin-bottom:8px;flex-wrap:wrap">
                  <span class="badge">${t(l.mode==="dialog"?r("lc_mode_dialog"):r("lc_mode_monolog"))}</span>
                  ${m?`<span class="badge ok">✓ ${t(r("lc_status_done").replace("{c}",String(m.bestCorrect)).replace("{t}",String(m.total)))}</span>`:`<span class="badge warn">${t(r("lc_status_new"))}</span>`}
                </div>
                ${c?`<div class="small muted" style="margin-bottom:4px">${t(c)}</div>`:""}
                <div class="ar" dir="rtl" style="font-size:22px;color:var(--brand);margin-bottom:4px">${t(ae(l.title_ar,e.harakatMode))}</div>
                <div style="font-weight:700;margin-bottom:14px">${t(h)}</div>
                <button type="button" class="btn outline sm" data-open-lc="${f}">${t(r("lc_open_btn"))}</button>
              </article>
            `}).join("")}
      </div>

      ${e.skillExercises.length>0?`
        <div class="card" style="margin-top:18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
          <div>
            <h3 style="margin:0 0 4px">🎯 ${t(r("lc_short_drill_title"))}</h3>
            <p class="small muted" style="margin:0">${t(r("lc_short_drill_sub"))}</p>
          </div>
          <button type="button" class="btn sm" id="lc-start-short-drill">
            ${t(r("lc_short_drill_btn").replace("{n}",String(e.skillExercises.length)))}
          </button>
        </div>
      `:""}
    `,n.querySelector("#practice-skill-back")?.addEventListener("click",()=>{Ee(),e.onClearActiveSkill()}),n.querySelectorAll("[data-open-lc]").forEach(p=>{p.addEventListener("click",()=>{const f=Number(p.dataset.openLc),l=e.listeningCompExercises[f];l&&(a=l,s="comp",i())})}),n.querySelector("#lc-start-short-drill")?.addEventListener("click",()=>{s="drill",i()})};i(),e.studentId&&_a(e.studentId).then(()=>{s==="hub"&&n.isConnected&&i()})}class Hn{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,s){const a=P.prefs.lang,d=i=>L(a,i);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(d("srs_loading"))}</p></div>`;try{let i=await Wt(s.studentId,s.profile?.tz||"Europe/Moscow",s.unlockedWordIds??null);const o=async()=>{await s.onProfileUpdated(),i=await Wt(s.studentId,s.profile?.tz||"Europe/Moscow",s.unlockedWordIds??null),r()},r=()=>{const u=i.words.filter(m=>yt(i.progressMap.get(m.id))),p=i.words.filter(m=>i.favorites.has(m.id)),f=i.words.filter(m=>{const c=i.progressMap.get(m.id);return!!(c&&c.stage>0&&c.stage<3&&!c.known)}),l=i.words.filter(m=>tt(i.progressMap.get(m.id)));e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)"><b>${t(this.flash)}</b></div>`:""}

          <!-- Верхний блок: Ежедневная норма + Тренировка дня (точно по эталону движка) -->
          <div class="srs-top-cards">
            ${this.renderDailyNormCard(i,s)}
            ${this.renderTrainingOfDayCard(i,s)}
          </div>

          <!-- Переключатель разделов Части 7 ТЗ: Личный словарь / Статистика и история -->
          <nav class="lesson-tabs" style="margin:22px 0 14px">
            <button type="button" class="ltab ${this.subTab==="dictionary"?"active":""}" data-srs-sub="dictionary">
              ${t(d("srs_dict_tab"))} (${i.words.length}${i.totalProgramWords>i.words.length?` / ${i.totalProgramWords}`:""})
            </button>
            <button type="button" class="ltab ${this.subTab==="stats"?"active":""}" data-srs-sub="stats">
              ${t(d("srs_stats_tab"))} (${i.history.length})
            </button>
          </nav>

          ${this.subTab==="dictionary"?this.renderPersonalDictionary(i,s,{favWords:p,difficultWords:u,learningWords:f,learnedWords:l}):this.renderRetentionStatsAndHistory(i,s,{favCount:p.length,difficultCount:u.length,learningCount:f.length,learnedCount:l.length})}
        `,this.bindEvents(e,i,s,r,o,{favWords:p,difficultWords:u,learningWords:f,learnedWords:l})};r()}catch(i){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${t(i.message)}</p></div>`}}renderDailyNormCard(e,s){const a=s.profile?.daily_goal||null,d=Math.max(1,Rt(e.words,e.progressMap));if(!a||this.choosingGoal){const $=P.prefs.lang,R=T=>L($,T);return`
        <section class="card srs-norm-card">
          <span class="badge warn">${t(R("home_daily_norm"))}</span>
          <h2 style="margin:10px 0 6px;font-size:22px">${t(R("srs_how_many_words"))}</h2>
          <p class="muted small" style="margin:0 0 14px">
            ${t(R("srs_pick_tier_sub"))}
          </p>

          <div class="srs-goals-grid">
            ${di.map(T=>{const M=T.goal===3?R("srs_tier_3"):T.goal===5?R("srs_tier_5"):T.goal===7?R("srs_tier_7"):R("srs_tier_10");return`
              <button
                type="button"
                class="srs-goal-card ${a===T.goal?"active":""}"
                data-pick-goal="${T.goal}"
              >
                <b style="font-size:18px">${t(M)}</b>
                <span style="font-weight:600">${T.goal} ${t(R("home_unit_words_day"))}</span>
                <span class="small muted">
                  ${t(R("srs_approx_min").replace("{m}",String(T.minutes)))} · ${Math.ceil(d/T.goal)} ${t(R("home_unit_days"))}
                </span>
              </button>
            `}).join("")}
          </div>

          ${a?`<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">${t(R("srs_cancel"))}</button></div>`:""}
        </section>
      `}const i=P.prefs.lang,o=$=>L(i,$),r=$=>o($===3?"srs_tier_3":$===5?"srs_tier_5":$===7?"srs_tier_7":"srs_tier_10"),u=$=>$==="intro"?o("srs_step_intro"):$==="speak"?o("srs_step_speak"):$==="practice"?o("srs_step_practice"):$==="review"?o("srs_step_review"):$==="final"?o("srs_step_final"):ci[$]||$,p=e.words.filter($=>tt(e.progressMap.get($.id))).length,f=e.words.filter($=>pi(e.progressMap.get($.id))).length,l=Xe(e.words,e.progressMap,e.todayStr,999).length,m=e.todayLog,c=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${t(r(a))} · ${a} ${t(o("home_unit_words_day"))}</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">${t(o("srs_change_goal"))}</button>
      </div>
    `,h=`
      <p class="muted small" style="margin:12px 0 0">
        ${t(o("srs_total_learned"))}: <b style="color:var(--ink)">${p}</b> / ${e.words.length} · ${t(o("srs_due_today"))}: <b style="color:var(--ink)">${l}</b><br />
        ${t(o("srs_confirmed"))}: <b style="color:var(--ink)">${f}</b>
      </p>
      <div style="margin-top:8px">
        ${l>0?`<span class="badge ${l>dt?"danger-badge":"warn"}">${t(o("srs_waiting_review"))}: <b>${l}</b></span>`:`<span class="badge ok">${t(o("srs_no_reviews"))}</span>`}
      </div>
      ${l>dt?`<p class="muted small" style="margin:8px 0 0">
               ${t(o("srs_waiting_review"))}: ${l}
             </p>`:""}
    `;if(m?.completed_at){const $=Rt(e.words,e.progressMap)>0&&l<=dt;return`
        <section class="card srs-norm-card">
          ${c}
          <div style="margin-top:12px">
            <span class="badge ok">${t(o("srs_norm_done_badge"))}</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            ${m.new_ids.length} / ${m.review_ids.length}${m.accuracy!=null?` · ${m.accuracy}%`:""}
          </h3>
          ${h}
          ${$?`<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">${t(o("srs_extra_3"))}</button>
                 </div>`:""}
        </section>
      `}let v=0,w=0,y=[];if(m?(v=m.new_ids.length,w=m.review_ids.length,y=Ut(m.new_ids,m.review_ids).map($=>[u($),!!m.steps[$]])):(v=ct(e.words,e.progressMap,Ss(a,l)).length,w=Xe(e.words,e.progressMap,e.todayStr,xs[a]).length,y=Ut(Array.from({length:v},($,R)=>R),Array.from({length:w},($,R)=>R)).map($=>[u($),!1])),v===0&&w===0){const $=e.totalProgramWords>e.words.length;return`
        <section class="card srs-norm-card">
          ${c}
          <h3 style="margin:14px 0 4px">${$?"Все слова открытых уроков уже взяты в изучение!":"Все доступные слова программы освоены!"}</h3>
          <p class="muted small" style="margin:0">${$?"Сдайте следующий урок в разделе «Обучение», чтобы открыть новую порцию слов, или возвращайтесь завтра на интервальное повторение.":"Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра."}</p>
          ${h}
        </section>
      `}const q=y.filter(([,$])=>$).length,S=Math.max(1,y.length),b=2*Math.PI*34;return`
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
                stroke-dasharray="${b*q/S} ${b}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${q}/${S}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              ${t(w>0?o("srs_today_plan_rev").replace("{n}",String(v)).replace("{r}",String(w)):o("srs_today_plan").replace("{n}",String(v)))}
            </h3>
            <p class="muted small" style="margin:0">${t(o("srs_pass_steps_hint"))}</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${y.map(([$,R])=>`
            <span class="srs-step-chip ${R?"done":""}">
              <i>${R?"✓":"•"}</i> ${t($)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${t(q>0?o("srs_continue_norm"):o("srs_start_norm"))}
        </button>

        ${h}
      </section>
    `}renderTrainingOfDayCard(e,s){const a=r=>L(P.prefs.lang,r),d=Ls(e),i=!!e.todayTraining,o=d.length;return`
      <section class="card srs-train-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge warn">${t(a("srs_train_badge"))}</span>
          ${i?`<span class="badge ok">${t(a("srs_train_done"))}</span>`:""}
        </div>

        ${s.studentId?o===0&&!i?`<p class="muted small" style="margin:12px 0 0">
                 ${t(a("srs_empty_cat"))}
               </p>`:`<p class="muted small" style="margin:12px 0 16px">
                 ${o>0?t(a("srs_train_desc").replace("{n}",String(o))):t(a("srs_no_reviews"))}
               </p>
               ${o>0?`<button type="button" class="btn ${i?"outline":""}" id="srs-start-training">
                        ${t(a(i?"srs_train_again":"srs_train_btn"))}
                      </button>`:""}`:`<p class="muted small" style="margin:12px 0 14px">
                 ${t(a("auth_desc_signin"))}
               </p>
               <button type="button" class="btn outline sm" id="srs-goto-signin">${t(a("sign_in"))}</button>`}
      </section>
    `}renderPersonalDictionary(e,s,a){const d=this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:e.words,i=this.searchQuery.trim().toLowerCase(),o=i?d.filter(u=>u.ru.toLowerCase().includes(i)||u.ar_vocalized.includes(i)||u.ar_plain.includes(i)||u.root&&u.root.includes(i)||u.transcription&&u.transcription.toLowerCase().includes(i)):d,r=u=>L(P.prefs.lang,u);return`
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

          ${o.length>=2?`<button type="button" class="btn gold sm" id="srs-custom-drill">
                   ${t(r("srs_drill_list"))} (${Math.min(12,o.length)})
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

      ${o.length===0?`<div class="card"><p class="muted" style="margin:0">${t(r("srs_empty_cat"))}</p></div>`:`
        <div class="vocab-grid">
          ${o.map(u=>{const p=e.progressMap.get(u.id),f=e.favorites.has(u.id);return this.renderWordCard(u,p,f,s.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,s,a,d){const i=u=>L(P.prefs.lang,u);let o=`<span class="badge">${t(i("srs_badge_new"))}</span>`;s?.known||s&&s.stage>=3?o=`<span class="badge ok">${t(i("srs_badge_learned"))}${s.interval_days?` · ${s.interval_days} ${t(i("home_unit_days"))}`:""}</span>`:s&&s.stage>0&&(o=`<span class="badge warn">${t(i("srs_badge_stage"))} ${s.stage}/5${s.next_review?` · ${t(i("srs_badge_rev"))} ${s.next_review.slice(5)}`:""}</span>`);const r=yt(s)?`<span class="badge danger-badge">${t(i("srs_badge_hard"))}</span>`:"";return`
      <article class="card vocab-card">
        <div class="row" style="justify-content:space-between">
          <div class="row" style="gap:6px">
            ${o}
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

        <div class="ar vocab-ar">${t(ae(e.ar_vocalized,d))}</div>
        ${e.transcription?`<div class="small muted">[${t(xt(e.transcription,P.prefs.lang))}]</div>`:""}
        <div class="vocab-ru">${t(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${t(kt(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>${t(i("srs_root"))}: <b class="ar">${t(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>${t(i("srs_plural"))}: <b class="ar">${t(ae(e.plural_ar,d))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,s,a){const d=f=>L(P.prefs.lang,f),i=Math.max(1,e.words.length),o=Math.max(0,e.words.length-a.learningCount-a.learnedCount),r=e.history.filter(f=>f.is_correct).length,u=e.history.length>0?Math.round(r/e.history.length*100):100,p=new Map(e.words.map(f=>[f.id,f]));return`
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
          <div style="font-size:30px;font-weight:800;color:var(--brand)">${u}%</div>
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
            <div class="progress-track"><i style="width:${Math.round(a.learnedCount/i*100)}%;background:var(--ok)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>${t(d("stat_mem_short"))}</span>
              <b>${a.learningCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(a.learningCount/i*100)}%;background:var(--gold)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>${t(d("stat_mem_new"))}</span>
              <b>${o}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(o/i*100)}%"></i></div>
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
                ${e.history.map(f=>{const l=f.word_id?p.get(f.word_id):void 0,m=new Date(f.reviewed_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                      <tr>
                        <td class="ar" style="font-size:21px">${t(l?ae(l.ar_vocalized,s.harakatMode):"—")}</td>
                        <td>${t(l?.ru||"—")}</td>
                        <td>${f.is_correct?`<span class="badge ok">${t(d("stat_res_ok"))}${f.rating===3?` · ${t(d("quiz_rate_easy"))}`:f.rating===1?` · ${t(d("quiz_rate_hard"))}`:""}</span>`:`<span class="badge danger-badge">${t(d("stat_res_err"))}</span>`}</td>
                        <td class="small muted">${f.stage_before??0} → <b>${f.stage_after??0}</b></td>
                        <td class="small muted">${t(m)}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `}bindEvents(e,s,a,d,i,o){e.querySelectorAll("[data-srs-sub]").forEach(p=>{p.addEventListener("click",()=>{this.subTab=p.dataset.srsSub||"dictionary",d()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",a.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,d()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,d()}),e.querySelectorAll("[data-pick-goal]").forEach(p=>{p.addEventListener("click",async()=>{if(!a.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",a.onRequireSignIn();return}const f=Number(p.dataset.pickGoal);try{await mi(f),this.choosingGoal=!1,this.flash=s.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${f} ${ui(f,["новое слово","новых слова","новых слов"])} в день!`,await i()}catch(l){this.flash=`Ошибка сохранения уровня: ${l.message}`,await i()}})});const r=()=>{const p=ct(s.words,s.progressMap,3,s.todayLog?.new_ids??[]);if(!p.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,a);return}Je.openDailyNorm({log:{student_id:a.studentId||"",day:s.todayStr,goal:3,new_ids:p.map(f=>f.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:s.words,harakatMode:a.harakatMode,currentStreak:a.profile?.streak??0,onFinished:i})};e.querySelector("#srs-start-extra")?.addEventListener("click",r),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!a.studentId||!a.profile?.daily_goal){a.onRequireSignIn();return}try{let p=s.todayLog;if(!p){const f=a.profile.daily_goal,l=Xe(s.words,s.progressMap,s.todayStr,999).length,m=ct(s.words,s.progressMap,Ss(f,l)),c=Xe(s.words,s.progressMap,s.todayStr,xs[f]);p=await hi(m.map(h=>h.id),c.map(h=>h.id))}Je.openDailyNorm({log:p,extraMode:!1,allWords:s.words,harakatMode:a.harakatMode,currentStreak:a.profile.streak,onFinished:i,onStartExtra:Rt(s.words,s.progressMap)>p.new_ids.length?r:void 0})}catch(p){this.flash=`Не удалось запустить норму: ${p.message}`,await i()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const p=Ls(s);p.length&&Je.openWorkout({title:L(P.prefs.lang,"srs_train_badge"),targetWords:p,allWords:s.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!s.todayTraining,studentSignedIn:!!a.studentId,onFinished:i})}),e.querySelectorAll("[data-dict-filter]").forEach(p=>{p.addEventListener("click",()=>{this.filter=p.dataset.dictFilter||"all",d()})});const u=e.querySelector("#srs-dict-search");u?.addEventListener("input",()=>{this.searchQuery=u.value;const p=u.selectionStart??this.searchQuery.length;d();const f=e.querySelector("#srs-dict-search");f&&(f.focus(),f.setSelectionRange(p,p))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const f=(this.filter==="favorites"?o.favWords:this.filter==="difficult"?o.difficultWords:this.filter==="learning"?o.learningWords:this.filter==="learned"?o.learnedWords:s.words).slice(0,12);f.length<2||Je.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:f,allWords:s.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!a.studentId,onFinished:i})}),e.querySelectorAll("[data-dict-say]").forEach(p=>{p.addEventListener("click",()=>{const f=s.words.find(l=>l.id===Number(p.dataset.dictSay));f&&Q.speakArabic(f.ar_vocalized,"m",f.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(p=>{p.addEventListener("click",async()=>{const f=Number(p.dataset.toggleFav),l=s.favorites.has(f),m=await ts(a.studentId,f,l);m?s.favorites.add(f):s.favorites.delete(f),p.textContent=m?"★":"☆",p.classList.toggle("fav-active",m)})})}}async function Wn(n,e){let s={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},a=null,d=[],i={},o=null,r={};const u=async()=>{s=await Di(e.studentId),i={};for(const[f,l]of Object.entries(s.writtenSubs))l.files?.length&&(i[f]=await fa(l.files))},p=()=>{const f=P.prefs.lang,l=m=>L(f,m);if(a){const m=a;n.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${t(Pt(f,m.type))}</span>
              <h3 style="margin:6px 0 0">${t(m.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">${t(l("hw_back_list"))}</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,n.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{a=null,p()});const c=n.querySelector("#hw-runner-slot");c&&new ze().mount(c,{exercises:d,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(h,v)=>{await Wi(m.id,h,v),a=null,o=l("hw_quiz_submitted").replace("{title}",m.title).replace("{pct}",String(h)),await u(),p(),await e.onChanged()}});return}n.innerHTML=`
      ${o?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${t(o)}</b></div>`:""}

      <div class="srs-top-cards" style="margin-bottom:16px">
        <!-- Мои группы + Вход по коду приглашения -->
        <section class="card">
          <h3 style="margin:0 0 8px">${t(l("hw_group_title"))}</h3>
          ${s.groups.length===0?`<p class="small muted" style="margin:0 0 12px">
                   ${t(l("hw_group_solo_desc"))}
                 </p>`:`
                <div class="list-stack" style="margin-bottom:12px">
                  ${s.groups.map(m=>`
                    <div class="admin-item-row" style="padding:10px 12px">
                      <div>
                        <b>${t(m.name)}</b>
                        <div class="small muted">${t(Si(f,m.section))}</div>
                      </div>
                      <button type="button" class="btn outline sm" data-leave-group="${m.id}" data-group-name="${t(m.name)}">${t(l("hw_leave_btn"))}</button>
                    </div>
                  `).join("")}
                </div>
                <p class="small muted" style="margin:0 0 8px">${t(l("hw_join_another"))}</p>
              `}
          <form id="join-group-form" class="row">
            <input
              name="code"
              placeholder="${t(l("hw_group_code_ph"))}"
              maxlength="12"
              class="admin-select"
              style="width:170px;text-transform:uppercase;font-weight:700"
            />
            <button class="btn sm" type="submit">${t(l("hw_group_join"))}</button>
          </form>
        </section>

        ${s.groups.length===0&&s.assignments.length===0?"":`<!-- Сводка по домашним заданиям -->
        <section class="card">
          <h3 style="margin:0 0 8px">${t(l("hw_my_title"))} (${s.assignments.length})</h3>
          ${s.assignments.length===0?`<p class="small muted" style="margin:0">
                   ${t(l("hw_empty_desc"))}
                 </p>`:`
                <p class="small muted" style="margin:0">
                  ${t(l("hw_xp_desc"))}
                </p>
              `}
        </section>`}
      </div>

      ${s.assignments.length>0?`
        <section class="card" style="margin-bottom:16px">
          <h3 style="margin:0 0 12px">${t(l("hw_list_title"))}</h3>
          <div class="list-stack">
            ${s.assignments.map(m=>{const c=s.groups.find(v=>v.id===m.group_id)?.name||l("hw_group_fallback");if(m.type==="written"){const v=s.writtenSubs[m.id],w=i[m.id]??[],y=s.refs[m.id],q=v?v.status==="checked"?`<span class="badge ok">${t(l("hw_status_checked"))}</span>`:v.status==="redo"?`<span class="badge danger-badge">${t(l("hw_status_redo"))}</span>`:`<span class="badge">${t(l("hw_status_pending"))}</span>`:`<span class="badge">${t(l("hw_status_not_done"))}</span>`;return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${t(c)}</span>
                          <span class="badge">${t(Pt(f,m.type))}</span>
                          ${m.due_date?`<span class="small muted">${t(l("hw_due"))}: <b>${t(m.due_date)}</b></span>`:""}
                        </div>
                        ${q}
                      </div>

                      <h4 style="margin:4px 0 6px;font-size:17px">${t(m.title)}</h4>
                      ${m.instructions?`<p class="small muted" style="margin:0 0 10px">${t(m.instructions)}</p>`:""}

                      ${v?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>${t(l("hw_teacher_comment"))}:</b> ${t(v.teacher_comment)}
                             </div>`:""}

                      ${v&&y?`<div style="padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed var(--gold);margin-bottom:10px;font-size:14px">
                               <b>${t(l("hw_ref_title"))}:</b>
                               <div style="margin-top:4px;white-space:pre-wrap">${t(y)}</div>
                             </div>`:""}

                      ${w.length?`<div class="small muted" style="margin-bottom:6px">${t(l("hw_uploaded_files"))} (${w.length}):</div>
                             <div class="row" style="gap:8px;margin-bottom:10px">
                               ${w.map(S=>S.name.toLowerCase().endsWith(".pdf")?`<a href="${t(S.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${t(S.name)}</a>`:`<a href="${t(S.url)}" target="_blank" rel="noopener">
                                          <img src="${t(S.url)}" alt="${t(S.name)}" style="width:76px;height:76px;object-fit:cover;border-radius:10px;border:1px solid var(--border)" />
                                        </a>`).join("")}
                             </div>`:""}

                      ${r[m.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>${t(r[m.id])}</b>
                             </div>`:""}

                      <details ${!v||v.status==="redo"?"open":""}>
                        <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                          ${t(l(v?"hw_update_written":"hw_submit_written_btn"))}
                        </summary>
                        <form class="form-submit-written" data-asg-id="${m.id}" style="margin-top:10px">
                          <div class="field">
                            <label class="small">${t(l("hw_written_note_label"))}</label>
                            <textarea
                              name="note"
                              rows="2"
                              class="admin-textarea"
                              placeholder="${t(l("hw_written_note_ph"))}"
                            >${t(v?.note||"")}</textarea>
                          </div>
                          <div class="field">
                            <label class="small">${t(l("hw_written_files_label"))}</label>
                            <input type="file" name="files" accept="image/jpeg,image/png,image/webp,application/pdf" multiple />
                          </div>
                          <button type="submit" class="btn sm">${t(l("hw_send_teacher_btn"))}</button>
                        </form>
                      </details>
                    </div>
                  `}const h=s.quizSubs[m.id];return`
                  <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                    <div class="row" style="justify-content:space-between;margin-bottom:6px">
                      <div class="row" style="gap:6px">
                        <span class="badge">${t(c)}</span>
                        <span class="badge">${t(Pt(f,m.type))}</span>
                        ${m.due_date?`<span class="small muted">${t(l("hw_due"))}: <b>${t(m.due_date)}</b></span>`:""}
                      </div>
                      ${h?`<span class="badge ok">${t(l("hw_quiz_done").replace("{pct}",String(h.score)))}</span>`:`<span class="badge">${t(l("hw_quiz_qcount").replace("{n}",String(m.question_count)))}</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${t(m.title)}</h4>
                    ${m.instructions?`<p class="small muted" style="margin:0 0 10px">${t(m.instructions)}</p>`:""}
                    ${h?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>${t(l("hw_teacher_comment"))}:</b> ${t(h.teacher_comment)}
                           </div>`:""}
                    ${r[m.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>${t(r[m.id])}</b>
                           </div>`:""}
                    <button type="button" class="btn sm" data-start-hw-quiz="${m.id}">
                      ${t(l(h?"hw_quiz_retry_btn":"hw_quiz_start_btn"))}
                    </button>
                  </div>
                `}).join("")}
          </div>
        </section>
      `:""}
    `,n.querySelectorAll("[data-leave-group]").forEach(m=>{m.addEventListener("click",async()=>{const c=m.dataset.leaveGroup||"",h=m.dataset.groupName||l("hw_group_fallback");window.confirm(l("hw_leave_confirm").replace("{name}",h))&&(await Bi(c),o=l("hw_left_msg").replace("{name}",h),await u(),p(),await e.onChanged())})}),n.querySelectorAll("[data-start-hw-quiz]").forEach(m=>{m.addEventListener("click",async()=>{const c=m.dataset.startHwQuiz||"",h=s.assignments.find(v=>v.id===c);if(h){m.setAttribute("disabled","true"),m.textContent=l("hw_quiz_loading");try{delete r[c];const v=await Hi(c);if(!v.length){r[c]=l("hw_quiz_empty"),p();return}a=h,d=v,p()}catch(v){r[c]=`${l("hw_quiz_err")}: ${v.message}`,p()}}})}),n.querySelectorAll(".form-submit-written").forEach(m=>{m.addEventListener("submit",async c=>{c.preventDefault();const h=m.dataset.asgId||"",v=m.querySelector('textarea[name="note"]'),w=m.querySelector('input[type="file"]'),y=m.querySelector('button[type="submit"]'),q=(v?.value||"").trim(),S=w?.files,b=s.writtenSubs[h]?.files??[];if(!q&&(!S||S.length===0)&&b.length===0){r[h]=l("hw_written_need_input"),p();return}y&&(y.disabled=!0,y.textContent=l("hw_written_uploading"));try{let $=[...b];if(S&&S.length>0){const R=await Ui(e.studentId,h,S);$=[...b,...R].slice(-10)}await Fi({assignmentId:h,note:q,files:$}),r[h]=l("hw_written_submitted"),await u(),p(),await e.onChanged()}catch($){r[h]=`${l("hw_written_err")}: ${$.message}`,p()}})})};await u(),p()}const Un={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function Fn(n,e){const s=e.profile,a=e.overview,d=es(s?.tz||"Europe/Moscow"),i=`cabinet_snap:${e.userId}`;let o={lp:[],wp:[],att:[],xp:[],day:null};if(ie())try{const[z,D,K,I,U]=await Promise.all([x.from("lesson_progress").select("*").eq("student_id",e.userId),x.from("word_progress").select("*").eq("student_id",e.userId),x.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),x.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),x.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",d).maybeSingle()]);o={lp:z.data??[],wp:D.data??[],att:K.data??[],xp:I.data??[],day:U.data??null},it(i,o)}catch{o=await we(i)??o}else o=await we(i)??o;const r={data:o.lp},u={data:o.wp},p={data:o.att},f={data:o.xp};o.day;const l=Xt(),m=r.data??[],c=(a?.lessons??[]).filter(z=>z.status==="published"),h=new Set(c.map(z=>z.id)),v=new Set,w=new Set;for(const[z,D]of Object.entries(l)){const K=Number(z);h.has(K)&&(D.best_score>=he&&v.add(K),D.golden&&w.add(K))}for(const z of m)h.has(z.lesson_id)&&((z.best_score>=he||z.completed_at)&&v.add(z.lesson_id),z.golden&&w.add(z.lesson_id));const y=Math.max(1,c.length),q=Math.min(100,Math.round(v.size/y*100)),S=u.data??[],b=S.filter(z=>tt(z)).length,$=S.filter(z=>z.stage>0&&z.stage<3&&!z.known).length,R=p.data??[],T=R.filter(z=>z.passed&&z.exams?.scope!=="placement").length,M=f.data??[],C=M.filter(z=>z.day===d).reduce((z,D)=>z+D.amount,0),B=a?.levels.find(z=>z.id===s?.current_level_id)||a?.levels.find(z=>z.number===1)||a?.levels.find(z=>z.number===0)||null,j=a?.modules.find(z=>z.id===s?.current_module_id)||a?.modules.find(z=>z.level_id===B?.id)||null,N=P.prefs.lang,_=z=>L(N,z),k=z=>z==="norm"?_("src_norm"):z==="training"?_("src_training"):z==="lesson_check"?_("src_lesson"):z==="skill"?_("src_skill"):z==="exam"?_("src_exam"):z==="hw"?_("src_hw"):Un[z]||z,E=[{title:_("ach_1_t"),sub:_("ach_1_s"),unlocked:v.size>=1},{title:_("ach_2_t"),sub:_("ach_2_s"),unlocked:w.size>=1},{title:_("ach_3_t"),sub:_("ach_3_s"),unlocked:(s?.streak??0)>=3},{title:_("ach_4_t"),sub:_("ach_4_s"),unlocked:b>=25},{title:_("ach_5_t"),sub:_("ach_5_s"),unlocked:T>=1},{title:_("ach_6_t"),sub:_("ach_6_s"),unlocked:v.size>=12}],A=s?.role==="teacher"||s?.role==="admin",V=s?.role==="admin",re=V?_("role_admin"):s?.role==="teacher"?_("role_teacher"):_("role_student");n.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

    <!-- Шапка профиля -->
    <section class="card" style="margin-bottom:16px">
      <div>
        <div class="row" style="gap:8px">
          <span class="badge ok">${t(s?.study_mode==="group"?_("prof_mode_group"):_("prof_mode_solo"))}</span>
          <span class="badge">${t(re)}</span>
        </div>
        <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${t(s?.full_name||e.userEmail)}</h1>
        <p class="small muted" style="margin:0">${t(e.userEmail)}</p>
        <p class="small muted" style="margin:4px 0 0">
          ${t(_("home_cur_level"))}: <b style="color:var(--ink)">${t(B?.title||"L1")}</b>
          ${j?` · ${t(_("study_module_word"))}: <b style="color:var(--ink)">${t(j.title)}</b>`:""}
        </p>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>${t(_("prof_total_prog"))}</span>
          <b>${v.size} / ${c.length} (${q}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${q}%"></div></div>
      </div>
    </section>

    ${A?`
      <!-- Ролевая панель управления (отображается ТОЛЬКО преподавателю и администратору — п. 5 ТЗ) -->
      <section class="card" style="margin-bottom:16px;border-color:var(--brand)">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div>
            <span class="badge ok">${t(_("prof_staff_badge"))}</span>
            <h3 style="margin:8px 0 4px">${t(_(V?"prof_staff_title_admin":"home_btn_teacher"))}</h3>
            <p class="small muted" style="margin:0">
              ${t(_(V?"prof_staff_desc_admin":"prof_staff_desc_teacher"))}
            </p>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="prof-open-teacher">
              ${va} <span>${t(_("home_btn_teacher"))}</span>
            </button>
            ${V?`<button type="button" class="btn sm" id="prof-open-admin">
                     ${ba} <span>${t(_("home_btn_admin"))}</span>
                   </button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Статистика обучения -->
    <div class="grid" style="margin-top:0;margin-bottom:16px">
      <div class="card">
        <div class="small muted">${t(_("home_lessons_passed"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${v.size}</div>
        <div class="small muted">${t(_("prof_golden_lessons"))}: <b>${w.size}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(_("prof_vocab_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--ok);margin:4px 0">${b}</div>
        <div class="small muted">${t(_("prof_vocab_sub"))}: <b>${$}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(_("prof_exams_title"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${T}</div>
        <div class="small muted">${t(_("prof_exams_sub"))}: <b>${R.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(_("prof_activity_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--brand);margin:4px 0">${s?.streak??0} ${t(_("home_unit_days"))}</div>
        <div class="small muted">${t(_("prof_activity_sub").replace("{x}",String(s?.xp??0)).replace("{t}",String(C)))}</div>
      </div>
    </div>

    <!-- Достижения ученика -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0">${t(_("prof_achievements"))}</h3>
        <span class="badge ok">${t(_("prof_opened_of"))}: ${E.filter(z=>z.unlocked).length} / ${E.length}</span>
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
          <span style="font-size:18px;font-weight:800">${t(_("prof_history_title"))}</span>
          <span class="badge">${M.length} ▾</span>
        </summary>
        <div style="margin-top:12px">
          ${M.length===0&&R.length===0?`<p class="small muted" style="margin:0">${t(_("prof_history_empty"))}</p>`:`
            <div class="list-stack" id="cab-history-list">
              ${M.map((z,D)=>{const K=new Date(z.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                    <div class="admin-item-row" ${D>=5?'data-hist-extra="1" style="display:none;padding:10px 12px"':'style="padding:10px 12px"'}>
                      <div>
                        <b>${t(k(z.source))}</b>
                        <div class="small muted">${t(K)}</div>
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
  `,n.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),n.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),n.querySelector("#cab-history-more")?.addEventListener("click",z=>{n.querySelectorAll('[data-hist-extra="1"]').forEach(D=>{D.style.display=""}),z.currentTarget.remove()});const Y=n.querySelector("#student-groups-hw-slot");Y&&await Wn(Y,{studentId:e.userId,harakatMode:s?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}function de(n){const e=[...n];for(let s=e.length-1;s>0;s--){const a=Math.floor(Math.random()*(s+1));[e[s],e[a]]=[e[a],e[s]]}return e}function Us(n){return(n||"").trim().split(/\s+/).map(e=>e.replace(/^[.,!?:;،؛؟«»"()[\]…–—-]+|[.,!?:;،؛؟«»"()[\]…–—-]+$/g,"").trim()).filter(e=>e.length>0&&/[\u0600-\u06FF]/.test(e))}function Fs(n,e,s,a=3){const d=s==="ru"?n.ru.trim().toLowerCase():Se(n.ar_vocalized),i=new Set([d]),o=[];for(const r of de(e)){const u=(s==="ru"?r.ru:r.ar_vocalized).trim();if(!u)continue;const p=s==="ru"?u.toLowerCase():Se(u);if(!(!p||i.has(p))&&(i.add(p),o.push(u),o.length>=a))break}return o}function Vn(n,e,s=3){const a=n.ru.trim().toLowerCase(),d=new Set([a]),i=[];for(const o of de(e)){const r=(o.ru||"").trim();if(!r)continue;const u=r.toLowerCase();if(!d.has(u)&&(d.add(u),i.push(r),i.length>=s))break}return i}function Vs(n,e){const s=b=>L(e,b),a=n.lesson.id,d=n.lesson.lesson_type==="alphabet"||n.lines.length<2,i=d?10:12,o=n.words.filter(b=>b.ar_vocalized?.trim()&&b.ru?.trim()),r=n.lines.filter(b=>b.ar_vocalized?.trim()&&b.ru?.trim()),u=n.exercises.filter(b=>b.type!=="pronunciation_repeat"&&b.type!=="listening_comprehension");let p=-1e3;const f=()=>--p,l=[],m=new Set,c=new Set,h=new Set,v=new Set,w=b=>{const $=Fs(b,o,"ru",3);return $.length<2?null:(m.add(b.id),{id:f(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"listening",type:"listen_pick",prompt_ru:s("fc_listen_word"),prompt_ar:b.ar_vocalized,audio_url:b.audio_url,payload:{tts_text:b.ar_vocalized,options:[b.ru.trim(),...$],correct:0},explanation:`${b.ar_vocalized} — ${b.ru.trim()}`,difficulty:1,is_exam_pool:!1,status:"published",sort:0})},y=b=>{const $=Fs(b,o,"ar_vocalized",3);return $.length<2?null:(c.add(b.id),{id:f(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"grammar_vocab",type:"ru2ar",prompt_ru:s("fc_ru2ar_word").replace("{meaning}",b.ru.trim()),prompt_ar:null,audio_url:null,payload:{options:[b.ar_vocalized.trim(),...$],correct:0},explanation:`${b.ar_vocalized} — ${b.ru.trim()}`,difficulty:1,is_exam_pool:!1,status:"published",sort:0})},q=b=>{const $=Us(b.ar_vocalized);return $.length<3||$.length>8?null:(h.add(b.id),{id:f(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"writing",type:"build_sentence",prompt_ru:s("fc_build_phrase").replace("{meaning}",b.ru.trim()),prompt_ar:null,audio_url:null,payload:{target_tokens:$,distractors:[]},explanation:`${b.ar_vocalized} — ${b.ru.trim()}`,difficulty:2,is_exam_pool:!1,status:"published",sort:0})},S=b=>{const $=Vn(b,r,3);return $.length<2?null:(h.add(b.id),{id:f(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"listening",type:"listen_pick",prompt_ru:s("fc_listen_phrase"),prompt_ar:b.ar_vocalized,audio_url:b.audio_url,payload:{tts_text:b.ar_vocalized,options:[b.ru.trim(),...$],correct:0},explanation:`${b.ar_vocalized} — ${b.ru.trim()}`,difficulty:2,is_exam_pool:!1,status:"published",sort:0})};if(d){for(const $ of de(o)){if(m.size>=2)break;const R=w($);R&&l.push(R)}const b=de(o).filter($=>!m.has($.id));for(const $ of[...b,...de(o)]){if(c.size>=2)break;if(c.has($.id))continue;const R=y($);R&&l.push(R)}for(const $ of de(u)){if(l.length>=i)break;v.add($.id),l.push($)}}else{const b=[...de(o.filter(N=>!!N.audio_url)),...de(o.filter(N=>!N.audio_url))];for(const N of b){if(m.size>=3)break;if(m.has(N.id))continue;const _=w(N);_&&l.push(_)}const $=[...de(o.filter(N=>!m.has(N.id))),...de(o.filter(N=>m.has(N.id)))];for(const N of $){if(c.size>=3)break;if(c.has(N.id))continue;const _=y(N);_&&l.push(_)}let R=0;const T=de(r.filter(N=>{const _=Us(N.ar_vocalized).length;return _>=3&&_<=8}));for(const N of T){if(R>=2)break;const _=q(N);_&&(l.push(_),R++)}const M=[...de(r.filter(N=>!h.has(N.id)&&!!N.audio_url)),...de(r.filter(N=>!h.has(N.id)&&!N.audio_url)),...de(r.filter(N=>h.has(N.id)))];for(const N of M){const _=S(N);if(_){l.push(_);break}}const C=new Set(["grammar_choice","reading_comprehension","dialog_comprehension","fill_blank","translate_sentence","matching"]),B=[...de(u.filter(N=>C.has(N.type))),...de(u.filter(N=>!C.has(N.type)))];let j=0;for(const N of B){if(j>=3||l.length>=i)break;v.add(N.id),l.push(N),j++}}for(const b of de(u)){if(l.length>=i)break;v.has(b.id)||(v.add(b.id),l.push(b))}for(const b of de(o)){if(l.length>=i)break;if(!m.has(b.id)){const $=w(b);$&&l.push($)}if(l.length>=i)break;if(!c.has(b.id)){const $=y(b);$&&l.push($)}}for(const b of de(r)){if(l.length>=i)break;if(h.has(b.id))continue;const $=S(b);$&&l.push($)}return de(l)}function pe(n,e){let s=L(document.documentElement.lang,n);if(e)for(const[a,d]of Object.entries(e))s=s.replace(`{${a}}`,d);return s}class Gn{selectedIndex=0;selectedForm="isolated";mount(e,s){const a=s.letters??[],d=s.harakat??[],i=s.audio_map??{};if(!a.length){e.innerHTML=`<p class="muted">${t(pe("alpha_empty"))}</p>`;return}const o=()=>{const r=a[this.selectedIndex]||a[0],u=[["isolated",pe("alpha_form_isolated")],["initial",pe("alpha_form_initial")],["medial",pe("alpha_form_medial")],["final",pe("alpha_form_final")]],p=r.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${a.map((l,m)=>`
            <button type="button" class="alpha-tab ${m===this.selectedIndex?"active":""}" data-letter-idx="${m}">
              <span class="ar alpha-tab-char">${t(l.char)}</span>
              <span>${t(l.name_ru)}</span>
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
                  ${t(r.connects_left?pe("alpha_connects_both"):pe("alpha_no_connect_left"))}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">${t(pe("alpha_sound_prefix"))}: ${t(r.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${t(r.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">${t(pe("alpha_positions_title"))}</div>
              <div class="forms-grid">
                ${u.map(([l,m])=>`
                  <button type="button" class="form-box ${this.selectedForm===l?"active":""}" data-form-key="${l}">
                    <span class="ar form-glyph">${t(r.forms[l])}</span>
                    <span class="small muted">${t(m)}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">${t(pe("alpha_syllables_title"))}</div>
              <div class="row">
                ${r.syllables.map(l=>`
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
              <p class="small muted" style="margin:2px 0 0">${t(pe("alpha_tracing_hint",{g:p}))}</p>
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
      `,e.querySelectorAll("[data-letter-idx]").forEach(l=>{l.addEventListener("click",()=>{this.selectedIndex=Number(l.dataset.letterIdx||0),this.selectedForm="isolated",o()})}),e.querySelectorAll("[data-form-key]").forEach(l=>{l.addEventListener("click",()=>{this.selectedForm=l.dataset.formKey||"isolated",o()})}),e.querySelectorAll("[data-speak]").forEach(l=>{l.addEventListener("click",()=>{const m=l.dataset.speak||"";Q.speakArabic(m,"m",i[m]||null)})});const f=e.querySelector("#trace-canvas");f&&(this.initTracingCanvas(f,p),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(f,p)}))};o()}initTracingCanvas(e,s){const a=e.getContext("2d");if(!a)return;const d=e.width,i=e.height;a.clearRect(0,0,d,i),a.save(),a.strokeStyle="rgba(15, 110, 86, 0.25)",a.setLineDash([8,6]),a.lineWidth=2,a.beginPath(),a.moveTo(32,i*.68),a.lineTo(d-32,i*.68),a.stroke(),a.setLineDash([]),a.fillStyle="rgba(15, 110, 86, 0.55)",a.font="600 13px Manrope, sans-serif",a.textAlign="right",a.fillText(pe("alpha_rtl_arrow"),d-36,26),a.fillStyle="rgba(15, 110, 86, 0.16)",a.font='700 126px "Noto Naskh Arabic", "Amiri", serif',a.textAlign="center",a.textBaseline="alphabetic",a.direction="rtl",a.fillText(s,d/2,i*.68),a.restore();let o=!1;const r=p=>{const f=e.getBoundingClientRect();return{x:(p.clientX-f.left)*e.width/f.width,y:(p.clientY-f.top)*e.height/f.height}};e.onpointerdown=p=>{o=!0,e.setPointerCapture(p.pointerId);const f=r(p);a.strokeStyle="#0f6e56",a.lineWidth=7,a.lineCap="round",a.lineJoin="round",a.beginPath(),a.moveTo(f.x,f.y)},e.onpointermove=p=>{if(!o)return;const f=r(p);a.lineTo(f.x,f.y),a.stroke()};const u=()=>{o=!1};e.onpointerup=u,e.onpointercancel=u}}class Kn{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;cardDirection="ar2tr";exercisesSubMode="regular";playingSectionId=null;activeLineId=null;mount(e,s){this.harakat=s.initialHarakat,this.tab="main",this.rootFilter=null,this.exercisesSubMode="regular";const{bundle:a}=s,d=a.lesson.lesson_type==="alphabet",i=a.sections.some(m=>m.kind==="dialog"),o=a.sections.some(m=>m.kind==="text")||a.lesson.lesson_type==="reading",r=P.prefs.lang,u=m=>L(r,m),p=u(d?"les_tab_alphabet":o&&!i?"les_tab_reading":o&&i?"les_tab_dialog_text":"les_tab_dialog"),f=new Map(s.characters.map(m=>[m.id,m])),l=()=>{Q.stop(),Ee(),this.playingSectionId=null,this.activeLineId=null;const m=[["main",p],["vocabulary",`${u("les_tab_vocab")} (${a.words.length})`],...a.words.length>0?[["cards",u("les_tab_cards")]]:[],["grammar",u("les_tab_grammar")],["exercises",`${u("les_tab_exercises")} (${a.exercises.length})`],["final_check",u("les_tab_final")]];e.innerHTML=`
        <div class="lesson-topbar">
          <button type="button" class="btn outline sm" id="lesson-back">${t(u("les_back"))}</button>
          <div class="row">
            <div class="seg-group" role="group">
              ${[["full",u("les_harakat_full")],["endings",u("les_harakat_endings")],["plain",u("les_harakat_plain")]].map(([h,v])=>`<button type="button" class="seg-btn ${this.harakat===h?"active":""}" data-harakat="${h}">${t(v)}</button>`).join("")}
            </div>
            <button type="button" class="seg-btn ${this.showTranslation?"active":""}" id="toggle-tr">
              ${t(this.showTranslation?u("les_tr_on"):u("les_tr_off"))}
            </button>
          </div>
        </div>

        <section class="card lesson-banner">
          <div class="row" style="justify-content:space-between">
            <span class="badge ok">${t(u(d?"les_tab_alphabet":o&&!i?"les_tab_reading":"les_main_course"))} · ~${a.lesson.estimated_min} ${t(u("study_min"))}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,30px)">${t(a.lesson.title)}</h1>
          ${a.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${t(ae(a.lesson.title_ar,this.harakat))}</div>`:""}
          ${a.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${t(a.lesson.summary)}</p>`:""}
        </section>

        ${a.sources.length?this.renderIslamicSources(a.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${m.map(([h,v])=>`<button type="button" class="ltab ${this.tab===h?"active":""}" data-ltab="${h}">${v}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{Q.stop(),Ee(),s.onBack()}),e.querySelectorAll("[data-harakat]").forEach(h=>{h.addEventListener("click",()=>{this.harakat=h.dataset.harakat||"full",l()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,l()}),e.querySelectorAll("[data-ltab]").forEach(h=>{h.addEventListener("click",()=>{this.tab=h.dataset.ltab||"main",l()})}),e.querySelectorAll("[data-speak-source]").forEach(h=>{h.addEventListener("click",()=>{const v=h.dataset.speakSource||"",w=h.dataset.sourceAudio||null,y=h.dataset.sourceType==="quran";Q.speakArabic(v,"m",w,!y)})});const c=e.querySelector("#lesson-tab-body");if(c)if(this.tab==="main")if(d){const h=a.sections.find(v=>v.kind==="alphabet");new Gn().mount(c,h?.config||{})}else this.renderDialogs(c,a,f);else if(this.tab==="vocabulary")this.renderVocabulary(c,a,s.studentId,s);else if(this.tab==="cards")new xa().mount(c,{words:a.words,harakatMode:this.harakat,studentId:s.studentId,rewardScope:"lesson",lessonId:a.lesson.id,initialDirection:this.cardDirection,onDirectionChange:h=>{this.cardDirection=h},onProfileUpdated:s.onProgressUpdated});else if(this.tab==="grammar")this.renderGrammar(c,a);else if(this.tab==="exercises"){const h=a.exercises.filter(w=>w.type!=="listening_comprehension"),v=a.exercises.filter(w=>w.type==="listening_comprehension");v.length===0?new ze().mount(c,{exercises:h,harakatMode:this.harakat,finalCheckMode:!1}):this.renderExercisesWithListening(c,h,v,s)}else this.tab==="final_check"&&this.renderFinalCheck(c,s)};l()}renderIslamicSources(e){return e.map(s=>{let a=s.title;const d=P.prefs.lang;if(s.source_type==="quran"&&s.surah_name_ru&&s.ayah_from){const i=s.ayah_to&&s.ayah_to!==s.ayah_from?`${s.ayah_from}–${s.ayah_to}`:`${s.ayah_from}`;a=L(d,"les_quran_cite").replace("{num}",String(s.surah_number??"")).replace("{name}",s.surah_name_ru).replace("{ayah}",i)}else if(s.source_type==="hadith"&&s.collection_name){const i=s.authenticity_grade==="sahih"?L(d,"les_hadith_sahih"):s.authenticity_grade||"";a=L(d,"les_hadith_cite").replace("{col}",s.collection_name).replace("{num}",s.hadith_number?`, № ${s.hadith_number}`:"").replace("{grade}",i)}return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">${t(L(P.prefs.lang,"les_source_verified"))}</span>
                ${s.source_type==="quran"?`<span class="badge">${t(L(P.prefs.lang,"les_reciter_husary"))}</span>`:""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${t(s.ar_text)}"
                data-source-audio="${t(s.audio_url||"")}"
                data-source-type="${t(s.source_type)}"
              >
                ${oe} <span>${t(L(P.prefs.lang,"les_listen"))}</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${t(ae(s.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${t(s.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${t(a)}</div>
          </aside>
        `}).join("")}renderDialogs(e,s,a){const d=s.sections.filter(p=>p.kind==="dialog"||p.kind==="text"),i=s.lesson.lesson_type==="reading",o=d.length>0?d.map(p=>({id:p.id,kind:p.kind==="text"||i?"text":"dialog",title:p.title,titleAr:p.title_ar,lines:s.lines.filter(f=>f.section_id===p.id)})):[{id:0,kind:i?"text":"dialog",title:i?"Текст для чтения":"Диалог урока",titleAr:null,lines:s.lines}],r=o.every(p=>p.kind==="text"),u=()=>{const p=P.prefs.lang,f=l=>L(p,l);e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${t(f(r?"les_reading_hint":"les_dialog_hint"))}
        </p>
        ${o.map(l=>l.kind==="text"?`
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${t(l.title)}</h3>
                      ${l.titleAr?`<div class="ar small muted">${t(ae(l.titleAr,this.harakat))}</div>`:""}
                    </div>
                    <div class="row" style="gap:8px">
                      ${this.showTranslation?`
                        <div class="seg-group" role="group">
                          <button type="button" class="seg-btn ${this.readingTrMode==="paragraph"?"active":""}" data-tr-mode="paragraph">${t(f("les_tr_paragraph"))}</button>
                          <button type="button" class="seg-btn ${this.readingTrMode==="sentences"?"active":""}" data-tr-mode="sentences">${t(f("les_tr_sentences"))}</button>
                        </div>
                      `:""}
                      <button type="button" class="btn sm ${this.playingSectionId===l.id?"gold":""}" data-play-scene="${l.id}">
                        ${this.playingSectionId===l.id?`${gt} <span>${t(f("les_stop"))}</span>`:`${vt} <span>${t(f("les_play_all_text"))}</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${l.lines.map((m,c)=>`
                            <div class="reading-sentence-row ${this.activeLineId===m.id?"speaking":""}" data-line-id="${m.id}">
                              <div class="reading-sentence-num">${c+1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${t(ae(m.ar_vocalized,this.harakat))}</div>
                                <div class="reading-ru-line">${t(m.ru)}</div>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `:`
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${l.lines.map(m=>`<span class="reading-sentence ${this.activeLineId===m.id?"speaking":""}" data-line-id="${m.id}" title="Нажмите, чтобы прослушать это предложение">${t(ae(m.ar_vocalized,this.harakat))}</span>`).join(" ")}
                      </div>
                      ${this.showTranslation?`
                        <div class="reading-divider" aria-hidden="true"><span>${t(f("les_tr_divider"))}</span></div>
                        <div class="reading-tr-prose">
                          ${l.lines.map(m=>`<span class="reading-tr-sentence ${this.activeLineId===m.id?"speaking":""}" data-line-id="${m.id}">${t(m.ru)}</span>`).join(" ")}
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
                    ${l.titleAr?`<div class="ar small muted">${t(ae(l.titleAr,this.harakat))}</div>`:""}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId===l.id?"gold":""}" data-play-scene="${l.id}">
                    ${this.playingSectionId===l.id?`${gt} <span>${t(f("les_stop"))}</span>`:`${vt} <span>${t(f("les_play_all_dialog"))}</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${l.lines.map(m=>{const c=m.character_id?a.get(m.character_id):void 0,h=c?.name_ru||"",v=m.speaker_name_ar||c?.name_ar||"",w=this.activeLineId===m.id;return`
                        <div class="dlg-line slot-${m.speaker_slot} ${w?"speaking":""}" data-line-id="${m.id}">
                          <div class="dlg-avatar slot-${m.speaker_slot}">
                            <span class="ar">${t((v||"أ").slice(0,1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${t(h)}</span>
                              ${v?`<span class="ar small muted">${t(ae(v,this.harakat))}</span>`:""}
                            </div>
                            <div class="ar dlg-ar">${t(ae(m.ar_vocalized,this.harakat))}</div>
                            ${this.showTranslation?`<div class="dlg-ru">${t(m.ru)}</div>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `).join("")}
      `,e.querySelectorAll("[data-tr-mode]").forEach(l=>{l.addEventListener("click",()=>{this.readingTrMode=l.dataset.trMode||"paragraph",u()})}),e.querySelectorAll("[data-line-id]").forEach(l=>{l.addEventListener("click",()=>{const m=Number(l.dataset.lineId),c=s.lines.find(h=>h.id===m);c&&(this.playingSectionId=null,this.activeLineId=c.id,u(),Q.speakArabic(c.ar_vocalized,c.voice,c.audio_url).then(()=>{this.activeLineId===c.id&&(this.activeLineId=null,u())}))})}),e.querySelectorAll("[data-play-scene]").forEach(l=>{l.addEventListener("click",()=>{const m=Number(l.dataset.playScene);if(this.playingSectionId===m){Q.stop(),this.playingSectionId=null,this.activeLineId=null,u();return}const c=o.find(h=>h.id===m);c&&(this.playingSectionId=m,Q.playDialogSequence(c.lines,h=>{this.activeLineId=h,h===null&&(this.playingSectionId=null),u()}))})})};u()}renderVocabulary(e,s,a,d){const i=[...new Set(s.words.map(l=>l.root).filter(l=>!!l))],o=this.rootFilter?s.words.filter(l=>l.root===this.rootFilter):s.words,r=et(),u=d?.practicedWordIds??new Set,p=s.words.filter(l=>u.has(l.id)).length,f=l=>L(P.prefs.lang,l);e.innerHTML=`
      ${s.words.length>0&&d?.onPracticeLessonWords?`
        <div class="card" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <b>${t(f("les_vocab_practice_title"))}</b>
            <div class="small muted"><b>${p}</b> / <b>${s.words.length}</b> (≥ 70%)</div>
          </div>
          <button type="button" class="btn sm" id="lesson-practice-words">${t(f("les_vocab_practice_btn"))}</button>
        </div>
      `:""}
      ${i.length?`
        <div class="card" style="margin-bottom:14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">${t(f("les_roots_nav"))}</div>
          <div class="row">
            <button type="button" class="seg-btn ${this.rootFilter===null?"active":""}" data-root="">${t(f("srs_filter_all"))} (${s.words.length})</button>
            ${i.map(l=>`<button type="button" class="seg-btn ${this.rootFilter===l?"active":""}" data-root="${t(l)}"><span class="ar">${t(l)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${o.map(l=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${l.part_of_speech?`<span class="badge">${t(kt(l.part_of_speech))}</span>`:""}
                ${l.gender?`<span class="badge">${t(L(P.prefs.lang,l.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
                ${u.has(l.id)?`<span class="badge ok">${t(f("les_in_practice"))}</span>`:""}
              </div>
              <div class="row" style="gap:6px">
                <button
                  type="button"
                  class="icon-btn ${r.has(l.id)?"fav-active":""}"
                  title="${r.has(l.id)?"Убрать из избранного":"В избранное"}"
                  data-fav-word="${l.id}"
                >${r.has(l.id)?"★":"☆"}</button>
                <button type="button" class="icon-btn" title="Прослушать слово" data-speak-word="${l.id}">
                  ${oe}
                </button>
              </div>
            </div>

            <div class="ar vocab-ar">${t(ae(l.ar_vocalized,this.harakat))}</div>
            ${l.transcription?`<div class="small muted">[${t(xt(l.transcription,P.prefs.lang))}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${t(l.ru)}</div>`:""}

            <div class="vocab-meta">
              ${l.plural_ar?`<div><span class="muted">${t(f("srs_plural"))}:</span> <span class="ar" style="font-size:18px">${t(ae(l.plural_ar,this.harakat))}</span></div>`:""}
              ${l.root?`<div><span class="muted">${t(f("srs_root"))}:</span> <button type="button" class="link-chip ar" data-root="${t(l.root)}">${t(l.root)}</button></div>`:""}
            </div>

            ${l.grammar_notes?`<p class="small muted" style="margin:8px 0 0" dir="ltr">${He(l.grammar_notes,this.harakat)}</p>`:""}

            ${l.examples.length?`
              <div class="vocab-examples">
                ${l.examples.map(m=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${t(m.ar_vocalized)}" data-speak-we-url="${t(m.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${t(ae(m.ar_vocalized,this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${oe}</span>
                    </div>
                    ${this.showTranslation?`<div class="small muted">${t(m.ru)}</div>`:""}
                  </div>
                `).join("")}
              </div>
            `:""}
          </article>
        `).join("")}
      </div>
    `,e.querySelector("#lesson-practice-words")?.addEventListener("click",()=>{d?.onPracticeLessonWords?.()}),e.querySelectorAll("[data-root]").forEach(l=>{l.addEventListener("click",()=>{const m=l.dataset.root||"";this.rootFilter=m||null,this.renderVocabulary(e,s,a,d)})}),e.querySelectorAll("[data-fav-word]").forEach(l=>{l.addEventListener("click",async()=>{const m=Number(l.dataset.favWord),c=await ts(a,m,r.has(m));c?r.add(m):r.delete(m),l.textContent=c?"★":"☆",l.classList.toggle("fav-active",c)})}),e.querySelectorAll("[data-speak-word]").forEach(l=>{l.addEventListener("click",()=>{const m=Number(l.dataset.speakWord),c=s.words.find(h=>h.id===m);c&&Q.speakArabic(c.ar_vocalized,"m",c.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(l=>{l.addEventListener("click",()=>{const m=l.dataset.speakWe||"",c=l.dataset.speakWeUrl||null;Q.speakArabic(m,"m",c)})})}renderGrammar(e,s){if(!s.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=s.grammar.map(a=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${t(a.title)}</h2>
        ${a.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${t(a.title_ar)}</div>`:""}
        <div class="gram-prose">${Ra(a.explanation_md)}</div>

        ${(a.tables_json||[]).map(d=>`
          <div class="table-wrap" style="margin-top:16px">
            ${d.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${t(d.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${d.headers.map(i=>`<th>${t(i)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${d.rows.map(i=>`<tr>${i.map(o=>{const r=gs(o),u=vs(o);return r&&!u?`<td class="ar" dir="rtl" style="font-size:20px">${t(fs(ae(o,this.harakat)))}</td>`:r?`<td dir="ltr">${He(o,this.harakat)}</td>`:`<td>${t(o)}</td>`}).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(a.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">${t(L(P.prefs.lang,"les_gram_compare"))}</h3>
          <div class="list-stack">
            ${a.comparisons_json.map(d=>`
              <div class="compare-box">
                <div class="compare-pair">
                  ${this.renderCompareSide(d.left)}
                  <div style="font-weight:800;color:var(--brand)">↔</div>
                  ${this.renderCompareSide(d.right)}
                </div>
                <div class="small muted" style="margin-top:6px" dir="ltr">${He(d.note,this.harakat)}</div>
              </div>
            `).join("")}
          </div>
        `:""}

        ${(a.examples_json||[]).length?`
          <h3 style="margin:18px 0 8px">${t(L(P.prefs.lang,"les_gram_examples"))}</h3>
          <div class="list-stack">
            ${a.examples_json.map(d=>`
              <div class="gram-example" data-speak-gram="${t(d.ar)}" data-speak-gram-url="${t(d.audio_url||"")}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${t(ae(d.ar,this.harakat))}</div>
                  <span class="muted">${oe}</span>
                </div>
                <div class="muted small">${t(d.ru)}</div>
              </div>
            `).join("")}
          </div>
        `:""}
      </section>
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(a=>{a.addEventListener("click",()=>{Q.speakArabic(a.dataset.speakGram||"","m",a.dataset.speakGramUrl||null)})})}renderExercisesWithListening(e,s,a,d){const i=()=>{Ee(),Q.stop();const o=P.prefs.lang,r=m=>L(o,m),u=a[0],p=is(u),f=p?Ue()[p.code]:void 0;e.innerHTML=`
        <div class="lc-lesson-subnav">
          <button type="button" class="seg-btn ${this.exercisesSubMode==="regular"?"active":""}" data-ex-sub="regular">
            ${t(r("les_tab_exercises"))} (${s.length})
          </button>
          <button type="button" class="seg-btn ${this.exercisesSubMode==="listening"?"active":""}" data-ex-sub="listening">
            🎧 ${t(r("lc_lesson_tab"))}${f?` · ✓ ${f.bestCorrect}/${f.total}`:""}
          </button>
        </div>
        <div id="lesson-ex-sub-slot" style="margin-top:14px"></div>
      `,e.querySelectorAll("[data-ex-sub]").forEach(m=>{m.addEventListener("click",()=>{const c=m.dataset.exSub==="listening"?"listening":"regular";c!==this.exercisesSubMode&&(this.exercisesSubMode=c,i())})});const l=e.querySelector("#lesson-ex-sub-slot");l&&(this.exercisesSubMode==="listening"?new $a().mount(l,{exercise:u,harakatMode:this.harakat,studentId:d.studentId,onProfileUpdated:d.onProgressUpdated,onChecked:()=>{const m=e.querySelector('[data-ex-sub="listening"]'),c=p?Ue()[p.code]:void 0;m&&c&&(m.textContent=`🎧 ${r("lc_lesson_tab")} · ✓ ${c.bestCorrect}/${c.total}`)}}):new ze().mount(l,{exercises:s,harakatMode:this.harakat,finalCheckMode:!1}))};i()}renderFinalCheck(e,s){const a=P.prefs.lang,d=u=>L(a,u);let i=Vs(s.bundle,a);e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">${t(d("les_final_title"))}</h3>
        <p class="small muted" style="margin:0 0 6px">${t(d("les_final_desc"))}</p>
        <p class="small muted" style="margin:0 0 12px">
          ≥ <b>${he}%</b> (≥ <b>90%</b> — ${t(d("study_golden"))})
        </p>
        <button type="button" class="btn gold" id="start-final-check">${t(d("les_final_start"))} (${i.length})</button>
      </div>
      <div id="final-runner-slot"></div>
    `;const o=u=>{const p=e.querySelector("#final-runner-slot");if(!p)return;const f=u?i:Vs(s.bundle,P.prefs.lang);i=f,new ze().mount(p,{exercises:f,harakatMode:this.harakat,finalCheckMode:!0,onRestart:()=>o(!1),onComplete:async(l,m)=>{await Na(s.studentId,s.bundle.lesson.id,l,m.map(w=>({prompt:w.prompt,yours:w.yours,expected:w.expected}))),await s.onProgressUpdated();const c=l>=he,h=P.prefs.lang,v=document.createElement("div");v.className="card",v.style.marginBottom="14px",v.style.borderColor=c?"var(--ok)":"var(--danger)",v.innerHTML=`
            <span class="badge ${c?"ok":"danger-badge"}">
              ${t((c?L(h,"les_passed_badge"):L(h,"les_failed_badge")).replace("{pct}",String(l)).replace("{need}",String(he)))}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${t((c?L(h,"les_passed_desc"):L(h,"les_failed_desc")).replace("{need}",String(he)))}
            </p>
            <div class="row" style="gap:8px">
              ${s.bundle.words.length>0&&s.onPracticeLessonWords?`<button type="button" class="btn sm" id="final-practice-words">${t(L(h,"les_practice_words_btn"))}</button>`:""}
              <button type="button" class="btn outline sm" id="final-back-module">${t(L(h,"les_back_module_btn"))}</button>
            </div>
          `,p.prepend(v),v.querySelector("#final-practice-words")?.addEventListener("click",()=>{s.onPracticeLessonWords?.()}),v.querySelector("#final-back-module")?.addEventListener("click",()=>{Q.stop(),s.onBack()})}})};let r=!1;e.querySelector("#start-final-check")?.addEventListener("click",()=>{o(!r),r=!0})}renderCompareSide(e){const s=gs(e),a=vs(e);return s&&!a?`<div class="ar" dir="rtl" style="font-size:20px">${t(fs(ae(e,this.harakat)))}</div>`:s?`<div dir="ltr" style="font-size:15px;line-height:1.5">${He(e,this.harakat)}</div>`:`<div style="font-size:15px">${t(e)}</div>`}}const Gs='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',Qn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';function ka(n){return`ar_inbox_cache_${n}`}function Xn(n){try{const e=localStorage.getItem(ka(n));if(!e)return null;const s=JSON.parse(e);return Array.isArray(s)?s:null}catch{return null}}function Te(n,e){try{localStorage.setItem(ka(n),JSON.stringify(e))}catch{}}async function Sa(n){document.getElementById("ar-notif-backdrop")?.remove();const e=Xn(n.studentId);let s=e?[...e]:[];const a=document.createElement("div");a.id="ar-notif-backdrop",a.className="settings-backdrop",a.innerHTML=`
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top" aria-label="Закрыть">✕</button>
      </div>
      <div id="notif-body-slot"></div>
    </div>
  `;const d=()=>{a.remove()};a.addEventListener("click",r=>{r.target===a&&d()}),a.querySelector("#notif-close-top")?.addEventListener("click",d);const i=a.querySelector("#notif-body-slot");if(!i)return;const o=(r=!1)=>{const u=s.filter(p=>!p.read_at).length;if(n.onUnreadChanged(u),r&&s.length===0){i.innerHTML=`
        <p class="small muted" style="margin:8px 0 16px">Загрузка уведомлений…</p>
        <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
      `,i.querySelector("#notif-done-btn")?.addEventListener("click",d);return}if(!s.length){i.innerHTML=`
        <p class="small muted" style="margin:8px 0 16px">
          У вас пока нет уведомлений. Здесь будут появляться сообщения от преподавателя, новые домашние задания и результаты проверки ваших письменных работ.
        </p>
        <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
      `,i.querySelector("#notif-done-btn")?.addEventListener("click",d);return}i.innerHTML=`
      <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px">
        <span class="small muted">Непрочитанных: <b>${u}</b></span>
        <div class="row" style="gap:6px">
          ${u>0?'<button type="button" class="btn outline sm" id="notif-read-all">Прочитать все</button>':""}
          <button type="button" class="btn outline sm" id="notif-clear-all" style="color:var(--danger);border-color:color-mix(in srgb, var(--danger) 35%, var(--border))">Очистить все</button>
        </div>
      </div>
      <div class="list-stack" style="max-height:58vh;overflow-y:auto;margin-bottom:14px">
        ${s.map(p=>{const f=!p.read_at;return`
              <div
                class="notif-card ${f?"unread":""}"
                data-notif-id="${t(p.message_id)}"
                style="padding:12px 14px;border-radius:14px;border:1.5px solid ${f?"var(--brand)":"var(--border)"};background:${f?"var(--brand-soft)":"var(--bg)"}"
              >
                <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px">
                  <div class="row" style="gap:6px;flex-wrap:wrap;min-width:0">
                    ${f?'<span class="badge ok">Новое</span>':""}
                    ${p.audience_label?`<span class="badge">${t(p.audience_label)}</span>`:""}
                  </div>
                  <div class="row" style="gap:8px;flex-shrink:0;align-items:center">
                    <span class="small muted">${new Date(p.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}</span>
                    <button
                      type="button"
                      class="notif-del-btn"
                      data-del-notif="${t(p.message_id)}"
                      title="Удалить уведомление"
                      aria-label="Удалить уведомление"
                      style="display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--muted);cursor:pointer;padding:0"
                    >${Qn}</button>
                  </div>
                </div>
                <div style="font-weight:800;margin-bottom:4px">${t(p.title)}</div>
                ${p.body?`<div class="small" style="white-space:pre-wrap;opacity:.92">${t(p.body)}</div>`:""}
                ${p.assignment_id?`<div style="margin-top:8px">
                         <button type="button" class="btn sm" data-goto-hw="${t(p.message_id)}">Открыть задание →</button>
                       </div>`:p.audience_label&&p.audience_label.includes("эфир")||p.body.includes("#live")?`<div style="margin-top:8px">
                         <button type="button" class="btn gold sm" data-goto-live="${t(p.message_id)}">📹 Войти в прямой эфир →</button>
                       </div>`:""}
              </div>
            `}).join("")}
      </div>
      <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
    `,i.querySelector("#notif-done-btn")?.addEventListener("click",d),i.querySelector("#notif-read-all")?.addEventListener("click",async()=>{const p=new Date().toISOString();s=s.map(f=>({...f,read_at:f.read_at||p})),Te(n.studentId,s),o(),ie()&&await Gi().catch(()=>{})}),i.querySelector("#notif-clear-all")?.addEventListener("click",async()=>{s=[],Te(n.studentId,s),o(),ie()&&await Qi().catch(()=>{})}),i.querySelectorAll("[data-del-notif]").forEach(p=>{p.addEventListener("click",async f=>{f.stopPropagation();const l=p.dataset.delNotif||"";l&&(s=s.filter(m=>m.message_id!==l),Te(n.studentId,s),o(),ie()&&await Ki(l).catch(()=>{}))})}),i.querySelectorAll("[data-notif-id]").forEach(p=>{p.addEventListener("click",async()=>{const f=p.dataset.notifId||"",l=s.find(m=>m.message_id===f);l&&!l.read_at&&(l.read_at=new Date().toISOString(),Te(n.studentId,s),o(),ie()&&await Dt(f).catch(()=>{}))})}),i.querySelectorAll("[data-goto-hw]").forEach(p=>{p.addEventListener("click",async f=>{f.stopPropagation();const l=p.dataset.gotoHw||"",m=s.find(c=>c.message_id===l);m&&!m.read_at&&(m.read_at=new Date().toISOString(),Te(n.studentId,s)),n.onUnreadChanged(s.filter(c=>!c.read_at&&c.message_id!==l).length),d(),ie()&&Dt(l).catch(()=>{}),n.onOpenHomework()})}),i.querySelectorAll("[data-goto-live]").forEach(p=>{p.addEventListener("click",async f=>{f.stopPropagation();const l=p.dataset.gotoLive||"",m=s.find(c=>c.message_id===l);m&&!m.read_at&&(m.read_at=new Date().toISOString(),Te(n.studentId,s)),n.onUnreadChanged(s.filter(c=>!c.read_at&&c.message_id!==l).length),d(),ie()&&Dt(l).catch(()=>{}),n.onOpenLive&&n.onOpenLive()})})};if(o(e===null&&ie()),document.body.appendChild(a),!!ie())try{const r=await Vi(n.studentId),u=JSON.stringify(s),p=JSON.stringify(r);s=r,Te(n.studentId,s),a.isConnected&&(e===null||u!==p)?o(!1):n.onUnreadChanged(s.filter(f=>!f.read_at).length)}catch(r){if(e===null&&a.isConnected){const u=String(r?.message||"").toLowerCase();!ie()||u.includes("load failed")||u.includes("failed to fetch")?o(!1):(i.innerHTML=`
          <p class="small muted">Не удалось загрузить уведомления: ${t(r.message)}</p>
          <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
        `,i.querySelector("#notif-done-btn")?.addEventListener("click",d))}}}function Jn(n,e){const s=P.prefs.lang,a=y=>L(s,y),d=e.overview,i=e.progression,o=d?.lessons??[],r=d?.chapters??[],u=d?.modules??[],p=d?.levels??[];let f=e.selectedLevelId;if(f===null||!p.some(y=>y.id===f)){const y=e.profile?.current_level_id?p.find(b=>b.id===e.profile?.current_level_id&&(!i||i.unlockedLevelIds.has(b.id))):void 0,q=p.find(b=>u.some($=>$.level_id===b.id)&&(!i||i.unlockedLevelIds.has(b.id))),S=p.find(b=>u.some($=>$.level_id===b.id));f=(y??q??S??p[0])?.id??null}const l=e.activeModuleId!==null?u.find(y=>y.id===e.activeModuleId):void 0,m=l?i?.modules.get(l.id):void 0;if(l&&(!m||m.unlocked)){const y=p.find(T=>T.id===l.level_id),q=r.filter(T=>T.module_id===l.id),S=q.flatMap(T=>o.filter(M=>M.chapter_id===T.id)),b=S.filter(T=>!!i?.lessons.get(T.id)?.passed).length,$=S.length>0?Math.round(b/S.length*100):0,R=Array.isArray(l.objectives)?l.objectives:[];n.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">${t(a("study_all_modules"))}</button>
        <div class="row" style="gap:8px">
          ${y?`<span class="badge">${t(y.code)} · ${t(y.title)}</span>`:""}
          <span class="badge ok">${t(a("study_credited"))}: ${b}/${S.length} (${$}%)</span>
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
              ${R.map(T=>`<li class="small muted">${t(String(T))}</li>`).join("")}
            </ul>
          </details>
        `:""}
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${q.map(T=>{const M=i?.chapters.get(T.id),C=!M||M.unlocked,B=o.filter(N=>N.chapter_id===T.id),j=B.filter(N=>!!i?.lessons.get(N.id)?.passed).length;return`
              <section class="card chapter-group-card ${C?"":"is-locked"}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${t(T.title)}</div>
                      ${C?M?.completed?`<span class="badge ok">${Qt} <span>${t(a("study_chapter_done"))}</span></span>`:"":`<span class="badge lock-badge">${me} <span>${t(a("home_in_order"))}</span></span>`}
                    </div>
                    ${T.theme?`<div class="small muted">${t(T.theme)}</div>`:""}
                  </div>
                  <span class="badge ${j===B.length&&B.length>0?"ok":""}">
                    ${j}/${B.length} ${t(a("home_unit_les"))}
                  </span>
                </div>

                ${!C&&M?.lockReason?`<div class="gate-lock-note">${me} <span>${t(M.lockReason)}</span></div>`:""}

                <div class="list-stack" style="margin-top:10px">
                  ${B.map(N=>{const _=i?.lessons.get(N.id),k=!_||_.unlocked,E=N.lesson_type==="alphabet"?a("study_lesson_alphabet"):N.lesson_type==="reading"?a("study_lesson_reading"):a("study_lesson_dialog");return`
                        <button
                          type="button"
                          class="lesson-row-btn ${k?"":"is-locked"}"
                          data-study-lesson="${N.id}"
                          ${k?"":"disabled"}
                        >
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${t(E)}</span>
                              <span class="small muted">~${N.estimated_min} ${t(a("study_min"))}</span>
                              ${_&&_.bestScore>0?_.golden?`<span class="badge ok">${t(a("study_golden"))} · ${_.bestScore}%</span>`:_.passed?`<span class="badge ok">${t(a("study_passed"))} · ${_.bestScore}%</span>`:`<span class="badge warn">${_.bestScore}% (≥ ${he}%)</span>`:k?"":`<span class="badge lock-badge">${me} <span>${t(a("home_locked"))}</span></span>`}
                            </div>
                            <div class="lesson-row-title">${t(N.title)}</div>
                            ${N.title_ar?`<div class="ar small muted lesson-row-ar">${t(N.title_ar)}</div>`:""}
                            ${!k&&C&&_?.lockReason?`<div class="small muted" style="margin-top:3px">${t(_.lockReason)}</div>`:""}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">${k?"→":me}</span>
                        </button>
                      `}).join("")}
                </div>

                ${C&&M?`
                  <div class="chapter-gate-box">
                    <div class="chapter-gate-title">${t(a("study_chapter_gate"))}</div>
                    <div class="chapter-gate-steps">
                      <div class="gate-step-chip ${M.lessonsOk?"done":""}">
                        <span>${M.lessonsOk?"✓":"1."} ${t(a("gate_ch_lessons"))} (≥ ${he}%): <b>${M.lessonsPassed}/${M.lessonsTotal}</b></span>
                      </div>
                      <div class="gate-step-chip ${M.wordsOk?"done":""}">
                        <span>${M.wordsOk?"✓":"2."} ${t(a("gate_ch_words"))} (≥ 70%): <b>${M.wordsPracticed}/${M.wordsTotal}</b> (${M.wordsPct}%)</span>
                      </div>
                      ${M.chapterExamId?`<div class="gate-step-chip ${M.examPassed?"done":""}">
                               <span>${M.examPassed?"✓":"3."} ${t(a("gate_ch_exam"))} (≥ 80%): <b>${t(M.examPassed?a("gate_exam_passed"):M.examReady?a("gate_exam_open"):a("home_in_order"))}</b></span>
                             </div>`:""}
                    </div>
                    <div class="row" style="margin-top:10px;gap:8px">
                      ${M.wordsTotal>0&&e.onPracticeChapterWords?`<button
                               type="button"
                               class="btn ${!M.wordsOk&&M.lessonsOk?"":"outline"} sm"
                               data-practice-chapter="${T.id}"
                             >
                               ${t(M.wordsOk?a("study_repeat_ch_words"):`${a("study_practice_ch_words")} (${a("gate_need_more").replace("{n}",String(Math.max(1,M.wordsRequired-M.wordsPracticed)))})`)}
                             </button>`:""}
                      ${M.chapterExamId&&e.onOpenExam?M.examReady?`<button
                                 type="button"
                                 class="btn ${M.examPassed?"outline":"gold"} sm"
                                 data-open-exam="${t(M.chapterExamId)}"
                               >
                                 ${t(M.examPassed?a("study_retake_ch_exam"):a("study_take_ch_exam"))}
                               </button>`:`<span class="small muted">${t(a("gate_ch_exam_hint"))}</span>`:""}
                    </div>
                  </div>
                `:""}
              </section>
            `}).join("")}
      </div>

      ${m?.moduleExamId&&e.onOpenExam?`
        <section class="card module-exam-gate-card" style="margin-top:16px">
          <div class="row" style="justify-content:space-between;gap:12px">
            <div>
              <span class="badge ${m.examPassed?"ok":m.examReady?"warn":"lock-badge"}">
                ${m.examPassed?"✓ Итоговый рубеж модуля пройден":m.examReady?"Рубеж модуля открыт":"Итоговый рубеж модуля"}
              </span>
              <h3 style="margin:8px 0 4px">${t(m.moduleExamTitle||"Итоговый экзамен модуля")}</h3>
              <p class="small muted" style="margin:0">
                ${m.examPassed?"Экзамен модуля успешно сдан (80%+). Следующий модуль программы разблокирован!":m.examReady?"Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.":`Завершите все главы модуля (${m.chaptersCompleted} из ${m.chaptersTotal}), чтобы получить допуск к итоговому экзамену модуля.`}
              </p>
            </div>
            ${m.examReady?`<button type="button" class="btn ${m.examPassed?"outline":"gold"} sm" data-open-exam="${t(m.moduleExamId)}">
                     ${m.examPassed?"Пройти ещё раз":"Сдать экзамен модуля →"}
                   </button>`:""}
          </div>
        </section>
      `:""}
    `,n.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),n.querySelectorAll("[data-study-lesson]").forEach(T=>{T.addEventListener("click",()=>{const M=Number(T.dataset.studyLesson),C=i?.lessons.get(M);if(C&&!C.unlocked)return;const B=o.find(j=>j.id===M);B&&e.onOpenLesson(B)})}),n.querySelectorAll("[data-practice-chapter]").forEach(T=>{T.addEventListener("click",()=>{const M=Number(T.dataset.practiceChapter),C=q.find(N=>N.id===M),B=i?.chapters.get(M);if(!C||!B||!e.onPracticeChapterWords)return;const j=B.unpracticedWordIds.length>0?B.unpracticedWordIds:B.wordIds;e.onPracticeChapterWords(C.title,j,B.wordIds)})}),n.querySelectorAll("[data-open-exam]").forEach(T=>{T.addEventListener("click",()=>{const M=T.dataset.openExam;M&&e.onOpenExam&&e.onOpenExam(M)})});return}const c=p.find(y=>y.id===f)??p[0],h=c?i?.levels.get(c.id):void 0,v=c?u.filter(y=>y.level_id===c.id):[],w=v.flatMap(y=>r.filter(q=>q.module_id===y.id).flatMap(q=>o.filter(S=>S.chapter_id===q.id)));n.innerHTML=`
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
          ${p.map(y=>{const q=u.filter(T=>T.level_id===y.id).length,S=c?.id===y.id,b=i?.levels.get(y.id),$=!b||b.unlocked,R=y.status==="published"&&q>0;return`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${S}"
                  class="level-pill ${S?"active":""} ${R?"":"soon"}"
                  data-study-level="${y.id}"
                >
                  <span class="level-pill-code">${$?"":`${me} `}${t(y.code)}</span>
                  <span class="level-pill-name">${t(y.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
                  ${R?`<span class="level-pill-cnt">${q} мод.</span>`:'<span class="level-pill-cnt">Скоро</span>'}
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
              ${c.cefr_hint?t(c.cefr_hint)+" · ":""}${c.status==="published"&&v.length>0?`${w.length} ${t(a("study_lessons_in_prog"))}`:"…"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${ea(c.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${t(c.title)}</h2>
          ${c.description?`<p class="small muted" style="margin:4px 0 0">${t(c.description)}</p>`:""}
        </div>
      </div>

      ${h&&!h.unlocked&&h.lockReason?`<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${me} <span>${t(h.lockReason)}</span></div></div>`:""}

      ${v.length>0?`
        <div class="modules-grid">
          ${v.map(y=>{const q=i?.modules.get(y.id),S=!q||q.unlocked,b=r.filter(C=>C.module_id===y.id),$=b.flatMap(C=>o.filter(B=>B.chapter_id===C.id)),R=$.filter(C=>!!i?.lessons.get(C.id)?.passed).length,T=$.filter(C=>!!i?.lessons.get(C.id)?.golden).length,M=$.length>0?Math.round(R/$.length*100):0;return`
                <button
                  type="button"
                  class="card module-card ${S?"":"is-locked"}"
                  data-study-module="${y.id}"
                  ${S?"":"disabled"}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${b.length} ${t(a("home_unit_ch"))} · ${$.length} ${t(a("home_unit_les"))}</span>
                    ${S?q?.completed?`<span class="badge ok">${Qt} <span>${t(a("home_completed"))}</span></span>`:T>0?`<span class="badge ok">${t(a("study_golden"))}: ${T}</span>`:R>0?`<span class="badge ok">${M}%</span>`:`<span class="small muted">${t(a("study_module_word"))} ${y.number}</span>`:`<span class="badge lock-badge">${me} <span>${t(a("home_in_order"))}</span></span>`}
                  </div>
                  <div class="module-card-title">${t(y.title)}</div>
                  ${y.title_ar?`<div class="ar module-card-ar">${t(y.title_ar)}</div>`:""}
                  ${y.description?`<p class="small muted module-card-desc">${t(y.description)}</p>`:""}

                  <div class="module-card-footer">
                    ${!S&&q?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${me} <span>${t(q.lockReason)}</span></div>`:""}
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${M}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">${t(a("home_passed_of"))}: <b>${R}</b> / ${$.length}</span>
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
            Модули для <b>${t(c.title)}</b> готовятся к публикации по утверждённой методической программе.
          </p>
        </div>
      `}
    `:""}
  `,n.querySelectorAll("[data-study-level]").forEach(y=>{y.addEventListener("click",()=>{e.onSelectLevel(Number(y.dataset.studyLevel))})}),n.querySelectorAll("[data-study-module]").forEach(y=>{y.addEventListener("click",()=>{const q=Number(y.dataset.studyModule),S=i?.modules.get(q);S&&!S.unlocked||(e.onSelectModule(q),window.scrollTo(0,0))})}),n.querySelector("[data-open-level-exam]")?.addEventListener("click",y=>{const q=y.currentTarget.dataset.openLevelExam;q&&e.onOpenExam&&e.onOpenExam(q)})}const Bt={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function Yn(n,e){n.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let s;try{s=await ws()}catch(l){n.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${t(l.message)}</p></div>`;return}const a={male:{mode:s.male.mode,selected:new Set(s.male.students.filter(l=>l.on).map(l=>l.id)),query:"",inviteText:"",dirty:!1},female:{mode:s.female.mode,selected:new Set(s.female.students.filter(l=>l.on).map(l=>l.id)),query:"",inviteText:"",dirty:!1}};let d=null;const i=l=>{const m=a[l],c=s[l].students;return[m.mode==="all"?c.length:c.filter(v=>m.selected.has(v.id)).length,c.length]},o=l=>{const[m,c]=i(l);return c===0?"В этом отделении пока нет учеников":m>0?`Доступ к эфиру и ссылку получат: ${m} из ${c}`:"Никто из отделения не получит доступ к эфиру"},r=`${window.location.origin}${window.location.pathname}#live`,u=l=>{const m=a[l],c=s[l].students,h=m.mode==="selected",[v]=i(l),w=m.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${l}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${t(Bt[l])}</h3>
          <span class="badge ${v>0?"ok":""}">${v} уч.</span>
        </div>

        <div class="row" style="gap:8px;margin-bottom:12px">
          <button
            type="button"
            class="seg-btn ${h?"":"active"}"
            data-lv-mode="${l}"
            data-val="all"
          >
            Всем ученикам класса
          </button>
          <button
            type="button"
            class="seg-btn ${h?"active":""}"
            data-lv-mode="${l}"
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
              data-lv-search="${l}"
              value="${t(m.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${l}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${l}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${l}">
            ${c.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':c.map(y=>{const q=w&&!y.name.toLowerCase().includes(w);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${t(y.name.toLowerCase())}"
                          ${q?"hidden":""}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${l}"
                            value="${t(y.id)}"
                            ${m.selected.has(y.id)?"checked":""}
                          />
                          <span style="font-weight:700;flex:1">${t(y.name)}</span>
                          <span class="badge">${t(y.group)}</span>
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
          ${t(o(l))}
        </div>

        <button
          type="button"
          class="btn sm"
          data-lv-save="${l}"
          style="width:100%;margin-bottom:14px"
          ${m.dirty?"":"disabled"}
        >
          ${m.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены"}
        </button>

        <div style="padding-top:12px;border-top:1px solid var(--border)">
          <div class="small" style="font-weight:800;margin-bottom:6px">Отправить ссылку на эфир сейчас</div>
          <div class="field" style="margin-bottom:8px">
            <input
              type="text"
              maxlength="300"
              placeholder="Комментарий, например: эфир начнётся в 19:00 (необязательно)"
              data-lv-msg="${l}"
              value="${t(m.inviteText)}"
            />
          </div>
          <button
            type="button"
            class="btn gold sm"
            data-lv-send="${l}"
            style="width:100%"
            ${v>0&&!m.dirty?"":"disabled"}
          >
            ${m.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${v} уч.`}
          </button>
        </div>
      </section>
    `},p=l=>{const m=a[l],[c]=i(l),h=n.querySelector(`[data-lv-counter="${l}"]`);h&&(h.textContent=o(l),h.style.color=c>0?"var(--ok)":"var(--danger)");const v=n.querySelector(`[data-lv-save="${l}"]`);v&&(v.disabled=!m.dirty,v.textContent=m.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const w=n.querySelector(`[data-lv-send="${l}"]`);w&&(w.disabled=!(c>0&&!m.dirty),w.textContent=m.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${c} уч.`)},f=()=>{n.innerHTML=`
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
        ${u("male")}
        ${u("female")}
      </div>
    `,n.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),n.querySelectorAll("[data-lv-mode]").forEach(l=>{l.addEventListener("click",()=>{const m=l.dataset.lvMode,c=l.dataset.val;a[m].mode!==c&&(a[m].mode=c,a[m].dirty=!0,f())})}),n.querySelectorAll("[data-lv-search]").forEach(l=>{l.addEventListener("input",()=>{const m=l.dataset.lvSearch;a[m].query=l.value;const c=l.value.trim().toLowerCase();n.querySelectorAll(`[data-lv-list="${m}"] .lv-student-row`).forEach(h=>{const v=h.dataset.stName||"";h.hidden=!!c&&!v.includes(c)})})}),n.querySelectorAll("[data-lv-msg]").forEach(l=>{l.addEventListener("input",()=>{const m=l.dataset.lvMsg;a[m].inviteText=l.value})}),n.querySelectorAll("[data-lv-check]").forEach(l=>{l.addEventListener("change",()=>{const m=l.dataset.lvCheck;l.checked?a[m].selected.add(l.value):a[m].selected.delete(l.value),a[m].dirty=!0,p(m)})}),n.querySelectorAll("[data-lv-bulk]").forEach(l=>{l.addEventListener("click",()=>{const m=l.dataset.sec,c=l.dataset.lvBulk==="all";n.querySelectorAll(`[data-lv-list="${m}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(h=>{h.checked=c,c?a[m].selected.add(h.value):a[m].selected.delete(h.value)}),a[m].dirty=!0,p(m)})}),n.querySelectorAll("[data-lv-save]").forEach(l=>{l.addEventListener("click",async()=>{const m=l.dataset.lvSave,c=a[m];l.disabled=!0,l.textContent="Сохранение…";try{await ti(m,c.mode,[...c.selected]),s=await ws(),c.mode=s[m].mode,c.selected=new Set(s[m].students.filter(h=>h.on).map(h=>h.id)),c.dirty=!1,d=`✓ Настройки допуска к эфиру (${Bt[m]}) сохранены.`,f()}catch(h){d=`Ошибка сохранения: ${h.message}`,f()}})}),n.querySelectorAll("[data-lv-send]").forEach(l=>{l.addEventListener("click",async()=>{const m=l.dataset.lvSend,c=a[m],[h]=i(m);if(!(c.dirty||h===0)&&window.confirm(`Отправить приглашение на прямой эфир (${h} уч. · ${Bt[m]})?`)){l.disabled=!0,l.textContent="Отправка…";try{const v=c.inviteText.trim(),w=(v?`${v}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${r}`,y=await si({title:"🔴 Прямой эфир урока в Видеоклассе",body:w,section:m});c.inviteText="",d=`✓ Приглашение на эфир отправлено допущенным ученикам (${y} уч.).`,f()}catch(v){d=`Ошибка рассылки: ${v.message}`,f()}}})})};f()}class Zn{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,s){const a=s.profile?.role==="admin";if(!(a||s.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let i=[],o=[],r=[],u={quiz:[],written:[]},p={},f=[];const l=async()=>{i=await ma(s.userId,a);const h=i.filter(v=>!v.archived_at);if((!this.selectedGroupId||!i.some(v=>v.id===this.selectedGroupId))&&(this.selectedGroupId=h[0]?.id??i[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?o=await Ft(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(o=await Ft(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(r=await Ci(this.selectedGroupId),this.selectedAssignmentId&&!r.some(v=>v.id===this.selectedAssignmentId)?this.selectedAssignmentId=r[0]?.id??null:!this.selectedAssignmentId&&r.length>0&&(this.selectedAssignmentId=r[0].id),this.selectedAssignmentId){u=await zi(this.selectedAssignmentId),p={};for(const v of u.written)v.files?.length&&(p[v.id]=await fa(v.files))}else u={quiz:[],written:[]},p={};this.subTab==="messages"&&(f=await Pi(s.userId))},m=async()=>{try{await l(),c()}catch(h){this.flash=`Ошибка: ${h.message}`,c()}},c=()=>{const h=s.overview?.levels??[],v=i.find(y=>y.id===this.selectedGroupId)??null;e.innerHTML=`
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
              👥 Учебные группы (${i.filter(y=>!y.archived_at).length})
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
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>s.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>s.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>s.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(y=>{y.addEventListener("click",()=>{this.subTab=y.dataset.tTab||"groups",this.flash=null,m()})});const w=e.querySelector("#teacher-sub-slot");w&&(this.subTab==="groups"?this.renderGroupsTab(w,i,h,s.userId,a,m):this.subTab==="gradebook"?this.renderGradebookTab(w,i,v,h,o,m):this.subTab==="homework"?this.renderHomeworkTab(w,i,v,s.overview,r,u,p,m):this.subTab==="live_audience"?Yn(w,{onEnterLiveClassroom:()=>{s.onOpenLiveClassroom&&s.onOpenLiveClassroom()}}):this.renderMessagesTab(w,i,o,f,m))};await m()}renderGroupsTab(e,s,a,d,i,o){e.innerHTML=`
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
          ${i?`<div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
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
          ${s.map(r=>{const u=a.find(f=>f.id===r.current_level_id),p=!!r.archived_at;return`
                <article class="card" style="${p?"opacity:.68":""}">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px">
                    <span class="badge ${p?"":"ok"}">${p?"В архиве":t(Ot(r.section))}</span>
                    <span class="small muted">${new Date(r.created_at).toLocaleDateString("ru-RU")}</span>
                  </div>
                  <h3 style="margin:0 0 4px">${t(r.name)}</h3>
                  <div class="small muted" style="margin-bottom:12px">
                    Уровень: <b>${t(u?.title||"Любой уровень")}</b>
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
                          ${a.map(f=>`<option value="${f.id}" ${r.current_level_id===f.id?"selected":""}>${t(f.title)}</option>`).join("")}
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
    `,e.querySelector("#btn-open-family-chat-modal")?.addEventListener("click",()=>{this.openFamilyChatModal(o)}),e.querySelector("#form-create-group")?.addEventListener("submit",async r=>{r.preventDefault();const u=new FormData(r.target),p=String(u.get("name")||"").trim(),f=String(u.get("section")||""),l=f==="male"||f==="female"?f:null,m=String(u.get("level_id")||""),c=m?Number(m):null;if(p)try{const h=await Li({teacherId:d,name:p,section:l,currentLevelId:c});this.selectedGroupId=h.id,this.flash=`✓ Группа «${h.name}» создана! Код приглашения для учеников: ${h.invite_code}`,await o()}catch(h){this.flash=`Ошибка создания группы: ${h.message}`,await o()}}),e.querySelectorAll("[data-copy-code]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.copyCode||"";try{await navigator.clipboard.writeText(u),r.textContent="✓ Код",window.setTimeout(()=>{r.textContent="Код"},1500)}catch{this.flash=`Код приглашения: ${u}`,await o()}})}),e.querySelectorAll("[data-copy-link]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.copyLink||"",p=`${window.location.origin}${window.location.pathname}?invite=${encodeURIComponent(u)}`;try{await navigator.clipboard.writeText(p),r.textContent="✓ Ссылка",window.setTimeout(()=>{r.textContent="Ссылка"},1500)}catch{this.flash=`Ссылка-приглашение: ${p}`,await o()}})}),e.querySelectorAll("[data-regen-code]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.regenCode||"";if(!u)return;const p=await qi(u);this.flash=`✓ Выпущен новый код приглашения группы: ${p}`,await o()})}),e.querySelectorAll("[data-open-gradebook]").forEach(r=>{r.addEventListener("click",()=>{this.selectedGroupId=r.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,o()})}),e.querySelectorAll("[data-open-hw]").forEach(r=>{r.addEventListener("click",()=>{this.selectedGroupId=r.dataset.openHw||null,this.subTab="homework",this.flash=null,o()})}),e.querySelectorAll("[data-toggle-archive]").forEach(r=>{r.addEventListener("click",async()=>{const u=r.dataset.toggleArchive||"",p=r.dataset.archived==="1";await Is(u,{archived_at:p?null:new Date().toISOString()}),this.flash=p?"Группа возвращена из архива.":"Группа перенесена в архив.",await o()})}),e.querySelectorAll("[data-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.editGroup||"",p=e.querySelector(`[data-edit-form="${u}"]`);if(!p)return;const f=p.style.display==="none";p.style.display=f?"grid":"none",f&&p.querySelector('input[name="name"]')?.focus()})}),e.querySelectorAll("[data-cancel-edit-group]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.cancelEditGroup||"",p=e.querySelector(`[data-edit-form="${u}"]`);p&&(p.style.display="none")})}),e.querySelectorAll("[data-edit-form]").forEach(r=>{r.addEventListener("submit",async u=>{u.preventDefault();const p=r.dataset.editForm||"",f=new FormData(r),l=String(f.get("name")||"").trim(),m=String(f.get("section")||""),c=m==="male"||m==="female"?m:null,h=String(f.get("level_id")||""),v=h?Number(h):null;if(!(!p||!l))try{await Is(p,{name:l,section:c,current_level_id:v}),this.flash=`✓ Группа «${l}» обновлена.`,await o()}catch(w){this.flash=`Ошибка обновления группы: ${w.message}`,await o()}})}),e.querySelectorAll("[data-delete-group]").forEach(r=>{r.addEventListener("click",()=>{const u=r.dataset.deleteGroup||"",p=s.find(m=>m.id===u);if(!u||!p)return;document.getElementById("ar-confirm-delete-group")?.remove();const f=document.createElement("div");f.id="ar-confirm-delete-group",f.className="settings-backdrop",f.innerHTML=`
          <div class="settings-sheet" role="dialog" aria-modal="true" style="max-width:420px;text-align:center">
            <div style="font-size:34px;margin-bottom:6px">🗑</div>
            <h3 style="margin:0 0 8px">Вы точно хотите удалить группу?</h3>
            <p class="small muted" style="margin:0 0 18px;line-height:1.5">
              Группа <b>«${t(p.name)}»</b>, её чат, задания и список участников будут удалены без возможности восстановления.
            </p>
            <div class="row" style="gap:10px;justify-content:center">
              <button type="button" class="btn outline" id="btn-cancel-del-grp" style="flex:1">Отмена</button>
              <button type="button" class="btn" id="btn-confirm-del-grp" style="flex:1;background:var(--danger);border-color:var(--danger);color:#fff">Удалить</button>
            </div>
          </div>
        `;const l=()=>f.remove();f.addEventListener("click",m=>{m.target===f&&l()}),f.querySelector("#btn-cancel-del-grp")?.addEventListener("click",l),f.querySelector("#btn-confirm-del-grp")?.addEventListener("click",async()=>{const m=f.querySelector("#btn-confirm-del-grp");m&&(m.disabled=!0,m.textContent="Удаление…");try{await Ei(u),l(),this.selectedGroupId===u&&(this.selectedGroupId=null),this.flash=`✓ Группа «${p.name}» удалена.`,await o()}catch(c){l(),this.flash=`Ошибка удаления группы: ${c.message}`,await o()}}),document.body.appendChild(f)})})}renderGradebookTab(e,s,a,d,i,o){const r=d.filter(l=>l.status==="published").sort((l,m)=>l.number-m.number);if(!s.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const u=i.reduce((l,m)=>l+m.words_learned,0),p=i.length?Math.round(u/i.length):0,f=i.reduce((l,m)=>l+m.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${s.map(l=>`<option value="${l.id}" ${l.id===a?.id?"selected":""}>${t(l.name)} · код ${t(l.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${a?`<span class="badge ok">Код входа: ${t(a.invite_code)} · ${t(Ot(a.section))}</span>`:""}
        </div>
        ${a&&i.length>0&&r.length>0?`
          <div class="row" style="gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);flex-wrap:wrap">
            <span class="small muted" style="font-weight:700">Перевести всю группу на уровень:</span>
            <select id="gb-bulk-level" class="admin-select" style="width:auto">
              ${r.map(l=>`<option value="${l.id}" ${l.id===a.current_level_id?"selected":""}>${t(l.title)}</option>`).join("")}
            </select>
            <button type="button" class="btn outline sm" id="gb-apply-group-level">Перевести всех (${i.length})</button>
          </div>
        `:""}
      </section>

      <div class="grid" style="margin-top:0;margin-bottom:16px">
        <div class="card">
          <div class="small muted">Учеников в группе</div>
          <div style="font-size:28px;font-weight:800">${i.length}</div>
        </div>
        <div class="card">
          <div class="small muted">Выучено слов (в среднем)</div>
          <div style="font-size:28px;font-weight:800;color:var(--ok)">${p}</div>
        </div>
        <div class="card">
          <div class="small muted">Письменных работ ждёт проверки</div>
          <div style="font-size:28px;font-weight:800;color:${f>0?"var(--brand)":"var(--ink)"}">${f}</div>
        </div>
      </div>

      ${i.length===0?`<div class="card">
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
              ${i.map(l=>`
                <tr>
                  <td>
                    <b>${t(l.full_name||"Ученик")}</b>
                    <div class="small muted">В группе с ${new Date(l.joined_at).toLocaleDateString("ru-RU")}</div>
                  </td>
                  <td>
                    <select class="admin-select" style="width:auto;min-width:155px;padding:4px 8px;font-size:13px" data-st-level="${l.student_id}" data-st-name="${t(l.full_name||"Ученик")}">
                      ${r.map(m=>`<option value="${m.id}" ${m.id===l.current_level_id?"selected":""}>${t(m.title)}</option>`).join("")}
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
                      ${s.filter(m=>!m.archived_at&&m.id!==a?.id).length>0?`<button type="button" class="btn outline sm" title="Перевести в другую группу" data-transfer-student="${l.student_id}" data-transfer-name="${t(l.full_name||"Ученик")}">⇄</button>`:""}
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
    `,e.querySelector("#gb-group-select")?.addEventListener("change",l=>{this.selectedGroupId=l.target.value||null,o()}),e.querySelector("#gb-apply-group-level")?.addEventListener("click",async()=>{if(!a)return;const l=e.querySelector("#gb-bulk-level"),m=Number(l?.value||0),c=r.find(h=>h.id===m)?.title||"выбранный уровень";if(m&&window.confirm(`Перевести всех учеников группы «${a.name}» (${i.length} чел.) на «${c}»?`)){try{const h=await Ai(a.id,m);this.flash=`✓ Группа «${a.name}» (${h} уч.) переведена на «${c}»!`}catch(h){this.flash=`Ошибка перевода группы: ${h.message}`}await o()}}),e.querySelectorAll("[data-st-level]").forEach(l=>{l.addEventListener("change",async()=>{const m=l.dataset.stLevel||"",c=l.dataset.stName||"Ученик",h=Number(l.value||0),v=r.find(w=>w.id===h)?.title||"выбранный уровень";if(!(!m||!h)){if(!window.confirm(`Перевести ученика «${c}» на «${v}»?`)){await o();return}try{await ha(m,h),this.flash=`✓ Ученик «${c}» переведён на «${v}»!`}catch(w){this.flash=`Ошибка смены уровня: ${w.message}`}await o()}})}),e.querySelectorAll("[data-rename-student]").forEach(l=>{l.addEventListener("click",async()=>{const m=l.dataset.renameStudent||"",c=l.dataset.renameName||"";if(!m)return;const h=window.prompt("Введите правильное имя ученика:",c);if(h===null)return;const v=h.trim();if(!(!v||v===c)){try{const w=await Ti(m,v);this.flash=`✓ Имя ученика изменено на «${w}».`}catch(w){this.flash=`Ошибка изменения имени: ${w.message}`}await o()}})}),e.querySelectorAll("[data-transfer-student]").forEach(l=>{l.addEventListener("click",()=>{if(!a)return;const m=l.dataset.transferStudent||"",c=l.dataset.transferName||"Ученик",h=s.filter(y=>!y.archived_at&&y.id!==a.id);if(!m||!h.length)return;document.getElementById("transfer-student-overlay")?.remove();const v=document.createElement("div");v.id="transfer-student-overlay",v.className="settings-backdrop",v.innerHTML=`
          <div class="settings-modal" style="max-width:440px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0">⇄ Перевести ученика</h3>
              <button type="button" class="btn outline sm" id="tr-close">✕</button>
            </div>
            <p class="small muted" style="margin:0 0 12px">
              Ученик: <b style="color:var(--ink)">${t(c)}</b><br/>
              Текущая группа: <b style="color:var(--ink)">${t(a.name)}</b>
            </p>
            <div class="field">
              <label class="small">Выберите новую группу</label>
              <select id="tr-target-group" class="admin-select">
                ${h.map(y=>`<option value="${y.id}">${t(y.name)} (${t(Ot(y.section))})</option>`).join("")}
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
        `;const w=()=>v.remove();v.addEventListener("click",y=>{y.target===v&&w()}),v.querySelector("#tr-close")?.addEventListener("click",w),v.querySelector("#tr-cancel")?.addEventListener("click",w),v.querySelector("#tr-confirm")?.addEventListener("click",async y=>{const q=y.currentTarget,S=v.querySelector("#tr-target-group")?.value||"",b=h.find($=>$.id===S)?.name||"новую группу";if(S){q.disabled=!0,q.textContent="Перевод…";try{await Mi(m,a.id,S),this.flash=`✓ Ученик «${c}» переведён в группу «${b}»!`,w(),await o()}catch($){this.flash=`Ошибка перевода: ${$.message}`,w(),await o()}}}),document.body.appendChild(v)})}),e.querySelectorAll("[data-dm-student]").forEach(l=>{l.addEventListener("click",()=>{this.dmTargetStudent={id:l.dataset.dmStudent||"",name:l.dataset.dmName||"Ученик"},this.subTab="messages",o()})}),e.querySelectorAll("[data-kick-student]").forEach(l=>{l.addEventListener("click",()=>{if(!a)return;const m=l.dataset.kickStudent||"",c=l.dataset.kickName||"Ученик";if(!m)return;document.getElementById("kick-student-overlay")?.remove();const h=document.createElement("div");h.id="kick-student-overlay",h.className="settings-backdrop",h.innerHTML=`
          <div class="settings-modal" style="max-width:420px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0;color:var(--danger)">Исключить из группы?</h3>
              <button type="button" class="btn outline sm" id="kick-close">✕</button>
            </div>
            <p class="small" style="margin:0 0 10px;line-height:1.5">
              Вы точно хотите исключить ученика <b>«${t(c)}»</b> из группы <b>«${t(a.name)}»</b>?
            </p>
            <p class="small muted" style="margin:0 0 16px">
              Его пройденные уроки и слова останутся в профиле, но он больше не будет видеть задания и рейтинг этой группы.
            </p>
            <div class="row" style="justify-content:flex-end;gap:8px">
              <button type="button" class="btn outline sm" id="kick-cancel">Отмена</button>
              <button type="button" class="btn sm" id="kick-confirm" style="background:var(--danger);border-color:var(--danger);color:#fff">Да, исключить</button>
            </div>
          </div>
        `;const v=()=>h.remove();h.addEventListener("click",w=>{w.target===h&&v()}),h.querySelector("#kick-close")?.addEventListener("click",v),h.querySelector("#kick-cancel")?.addEventListener("click",v),h.querySelector("#kick-confirm")?.addEventListener("click",async w=>{const y=w.currentTarget;y.disabled=!0,y.textContent="Исключение…";try{await Ii(a.id,m),this.flash=`Ученик «${c}» исключён из группы «${a.name}».`}catch(q){this.flash=`Ошибка исключения: ${q.message}`}v(),await o()}),document.body.appendChild(h)})})}renderHomeworkTab(e,s,a,d,i,o,r,u){if(!s.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const p=(d?.levels??[]).filter(_=>_.status==="published").sort((_,k)=>_.number-k.number),f=(d?.modules??[]).filter(_=>_.status==="published"),l=(d?.chapters??[]).filter(_=>_.status==="published"),m=(d?.lessons??[]).filter(_=>_.status==="published"),c=new Map(m.map(_=>[_.id,_])),h=(a?.current_level_id&&p.some(_=>_.id===a.current_level_id)?a.current_level_id:p[0]?.id)??null,v=(_,k)=>{if(!_)return'<p class="small muted" style="margin:6px 0">Нет доступных опубликованных уроков.</p>';const E=f.filter(A=>A.level_id===_).sort((A,V)=>(A.sort??A.number)-(V.sort??V.number));return E.length?E.map(A=>{const re=l.filter(Y=>Y.module_id===A.id).sort((Y,z)=>(Y.sort??Y.number)-(z.sort??z.number)).map(Y=>{const z=m.filter(K=>K.chapter_id===Y.id).sort((K,I)=>(K.sort??K.number)-(I.sort??I.number));if(!z.length)return"";const D=z.map(K=>K.id).join(",");return`
                <div style="margin:8px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;gap:8px;margin-bottom:6px">
                    <span class="small" style="font-weight:700;color:var(--brand)">${t(Y.title)}</span>
                    <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" data-hw-toggle-ch="${D}">
                      Вся глава
                    </button>
                  </div>
                  <div style="display:grid;gap:5px">
                    ${z.map(K=>`
                          <label class="row small" style="gap:8px;cursor:pointer;align-items:flex-start;line-height:1.35">
                            <input type="checkbox" class="hw-lesson-cb" value="${K.id}" ${k.has(K.id)?"checked":""} style="margin-top:2px;width:16px;height:16px;accent-color:var(--brand);flex-shrink:0" />
                            <span>${t(K.title)}</span>
                          </label>
                        `).join("")}
                  </div>
                </div>
              `}).join("");return re?`
            <div style="margin-bottom:10px">
              <div class="small muted" style="font-weight:800;text-transform:uppercase;letter-spacing:.03em;margin-bottom:4px">
                ${t(A.title)}
              </div>
              ${re}
            </div>
          `:""}).join(""):'<p class="small muted" style="margin:6px 0">В этом уровне пока нет опубликованных модулей.</p>'},w=_=>{const k=_.lesson_ids?.length?_.lesson_ids:_.lesson_id?[_.lesson_id]:[];if(!k.length)return"";if(k.length===1){const V=c.get(k[0]);return V?`<div class="small muted">Урок: ${t(V.title)}</div>`:""}const E=k.map(V=>c.get(V)).filter(Boolean).map(V=>`Ур. ${V.number}`),A=E.length?E.join(", "):`${k.length} ур.`;return`<div class="small muted">Уроки (${k.length}): ${t(A)}</div>`},y=i.find(_=>_.id===this.selectedAssignmentId)??null,q=s.filter(_=>!_.archived_at);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Группа для домашних заданий:</label>
            <select id="hw-group-select" class="admin-select">
              ${s.map(_=>`<option value="${_.id}" ${_.id===a?.id?"selected":""}>${t(_.name)}</option>`).join("")}
            </select>
          </div>
          <span class="badge">Всего заданий группы: ${i.length}</span>
        </div>

        <details style="margin-top:12px">
          <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
            + Назначить новое домашнее задание группе «${t(a?.name||"")}»
          </summary>
          <form id="form-create-hw" class="admin-form-box">
            ${q.length>1?`
              <div class="field" style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--surface);margin-bottom:12px">
                <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                  <label class="small" style="margin:0;font-weight:700">Отправить группам *</label>
                  <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" id="hw-target-groups-all">
                    Выбрать все группы (${q.length})
                  </button>
                </div>
                <div class="row" style="gap:12px;flex-wrap:wrap">
                  ${q.map(_=>`
                        <label class="row small" style="gap:6px;cursor:pointer">
                          <input type="checkbox" class="hw-target-group-cb" value="${t(_.id)}" ${_.id===a?.id?"checked":""} style="width:16px;height:16px;accent-color:var(--brand)" />
                          <span><b>${t(_.name)}</b></span>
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
                  ${ki.map(_=>`<option value="${_}">${t(jt[_])}</option>`).join("")}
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
                      ${p.map(_=>`<option value="${_.id}" ${_.id===h?"selected":""}>${t(_.title)}</option>`).join("")}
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

      ${i.length===0?'<div class="card"><p class="small muted" style="margin:0">Для этой группы пока не назначено ни одного домашнего задания. Нажмите «+ Назначить новое домашнее задание» выше.</p></div>':`
        <div class="srs-top-cards">
          <!-- Левая колонка: список заданий -->
          <section class="card">
            <h3 style="margin:0 0 10px">Задания группы</h3>
            <div class="list-stack">
              ${i.map(_=>{const k=_.id===y?.id;return`
                    <div class="admin-item-row" style="cursor:pointer;border-color:${k?"var(--brand)":"var(--border)"};background:${k?"var(--brand-soft)":"var(--bg)"}" data-pick-asg="${_.id}">
                      <div>
                        <div class="row" style="gap:6px;margin-bottom:4px">
                          <span class="badge">${t(jt[_.type]||_.type)}</span>
                          ${_.due_date?`<span class="small muted">до ${t(_.due_date)}</span>`:""}
                        </div>
                        <b>${t(_.title)}</b>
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
                <span class="badge ok">${t(jt[y.type])}</span>
                ${y.due_date?`<span class="small muted">Срок: <b>${t(y.due_date)}</b></span>`:""}
              </div>
              <h3 style="margin:0 0 6px">${t(y.title)}</h3>
              ${y.instructions?`<p class="small muted" style="margin:0 0 14px">${t(y.instructions)}</p>`:""}

              ${y.type==="written"?this.renderWrittenSubmissionsReview(o.written,r):this.renderQuizSubmissionsReview(o.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",_=>{this.selectedGroupId=_.target.value||null,this.selectedAssignmentId=null,u()});const S=new Set,b=e.querySelector("#hw-lessons-summary"),$=e.querySelector("#hw-lessons-list"),R=e.querySelector("#hw-level-filter"),T=()=>{if(!b)return;if(S.size===0){b.textContent="По всему уровню группы (нажмите, чтобы выбрать конкретные уроки)",b.style.color="var(--text)";return}const _=[...S].map(A=>c.get(A)).filter(Boolean).sort((A,V)=>(A.sort??A.number)-(V.sort??V.number)),k=_.slice(0,6).map(A=>`Ур. ${A.number}`).join(", "),E=_.length>6?` и ещё ${_.length-6}`:"";b.textContent=`✓ Выбрано уроков: ${S.size} (${k}${E})`,b.style.color="var(--brand)"},M=()=>{$&&($.querySelectorAll(".hw-lesson-cb").forEach(_=>{_.addEventListener("change",()=>{const k=Number(_.value);_.checked?S.add(k):S.delete(k),T()})}),$.querySelectorAll("[data-hw-toggle-ch]").forEach(_=>{_.addEventListener("click",()=>{const k=(_.dataset.hwToggleCh||"").split(",").map(Number).filter(A=>Number.isFinite(A)&&A>0),E=k.every(A=>S.has(A));for(const A of k)E?S.delete(A):S.add(A);$.querySelectorAll(".hw-lesson-cb").forEach(A=>{A.checked=S.has(Number(A.value))}),T()})}))};M(),R?.addEventListener("change",()=>{const _=Number(R.value)||null;$&&($.innerHTML=v(_,S),M())}),e.querySelector("#hw-lessons-clear")?.addEventListener("click",()=>{S.clear(),$?.querySelectorAll(".hw-lesson-cb").forEach(_=>{_.checked=!1}),T()}),e.querySelector("#hw-lessons-all")?.addEventListener("click",()=>{$?.querySelectorAll(".hw-lesson-cb").forEach(_=>{_.checked=!0,S.add(Number(_.value))}),T()});const C=e.querySelector("#hw-type-select"),B=e.querySelector("#hw-qcount-field"),j=e.querySelector("#hw-ref-field"),N=()=>{const _=(C?.value||"written")==="written";B&&(B.style.display=_?"none":""),j&&(j.style.display=_?"":"none")};N(),C?.addEventListener("change",N),e.querySelector("#hw-target-groups-all")?.addEventListener("click",()=>{const _=Array.from(e.querySelectorAll(".hw-target-group-cb")),k=_.every(E=>E.checked);_.forEach(E=>{E.checked=!k||E.value===a?.id})}),e.querySelector("#form-create-hw")?.addEventListener("submit",async _=>{if(_.preventDefault(),!a)return;const k=new FormData(_.target),E=String(k.get("title")||"").trim(),A=String(k.get("type")||"written")||"written",V=[...S],re=V.length>0?V[0]:null,Y=Number(k.get("question_count")||8),z=String(k.get("due_date")||"").trim()||null,D=String(k.get("instructions")||"").trim(),K=String(k.get("ref_body")||"").trim(),I=k.get("notify")!==null;if(!E)return;const U=Array.from(e.querySelectorAll(".hw-target-group-cb:checked")).map(Z=>Z.value),G=U.length>0?U:[a.id];let W=null;for(const Z of G){const te=await Ri({groupId:Z,lessonId:re,lessonIds:V,title:E,type:A,questionCount:Y,instructions:D,dueDate:z,refBody:K,notify:I});Z===a.id&&(W=te)}W&&(this.selectedAssignmentId=W.id),this.flash=G.length>1?`✓ Домашнее задание «${E}» опубликовано сразу для ${G.length} групп${I?" и отправлено ученикам в уведомления":""}!`:`✓ Домашнее задание «${E}» опубликовано${I?" и отправлено ученикам в уведомления":""}!`,await u()}),e.querySelectorAll("[data-pick-asg]").forEach(_=>{_.addEventListener("click",k=>{k.target.closest("[data-del-asg]")||(this.selectedAssignmentId=_.dataset.pickAsg||null,u())})}),e.querySelectorAll("[data-del-asg]").forEach(_=>{_.addEventListener("click",async k=>{k.stopPropagation();const E=_.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await Ni(E),this.selectedAssignmentId===E&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await u())})}),e.querySelectorAll("[data-review-ws]").forEach(_=>{_.addEventListener("click",async()=>{const k=_.dataset.reviewWs||"",E=_.dataset.status||"checked",V=e.querySelector(`#ws-comment-${k}`)?.value||"";await ji({submissionId:k,status:E,comment:V}),this.flash=E==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await u()})}),e.querySelectorAll("[data-save-qcomment]").forEach(_=>{_.addEventListener("click",async()=>{const k=_.dataset.saveQcomment||"",E=e.querySelector(`#qz-comment-${k}`);await Oi(k,E?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await u()})})}renderWrittenSubmissionsReview(e,s){return e.length?`
      <div class="list-stack">
        ${e.map(a=>{const d=s[a.id]??[],i=a.status==="checked"?'<span class="badge ok">✓ Зачтено</span>':a.status==="redo"?'<span class="badge danger-badge">↻ На доработку</span>':'<span class="badge">⏳ Ждёт проверки</span>';return`
              <div style="padding:14px;border-radius:14px;border:1px solid var(--border);background:var(--bg)">
                <div class="row" style="justify-content:space-between;margin-bottom:6px">
                  <b>${t(a.profiles?.full_name||"Ученик")}</b>
                  <div class="row" style="gap:6px">
                    ${a.late?'<span class="badge danger-badge">Сдано после срока</span>':""}
                    ${i}
                  </div>
                </div>
                <div class="small muted" style="margin-bottom:8px">
                  Отправлено: ${new Date(a.updated_at).toLocaleString("ru-RU")}
                </div>
                ${a.note?`<div style="padding:10px 12px;border-radius:10px;background:var(--surface);border:1px solid var(--border);margin-bottom:10px;white-space:pre-wrap">${t(a.note)}</div>`:""}
                ${d.length?`<div class="small muted" style="margin-bottom:6px">Прикреплённые фото тетради / файлы (${d.length}):</div>
                       <div class="row" style="gap:10px;margin-bottom:10px">
                         ${d.map(o=>o.name.toLowerCase().endsWith(".pdf")?`<a href="${t(o.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${t(o.name)}</a>`:`<a href="${t(o.url)}" target="_blank" rel="noopener" title="Открыть фото в полном размере">
                                    <img src="${t(o.url)}" alt="${t(o.name)}" style="width:96px;height:96px;object-fit:cover;border-radius:10px;border:1.5px solid var(--border)" />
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
    `:'<p class="small muted" style="margin:0">Пока никто из учеников не прошёл этот тест.</p>'}renderMessagesTab(e,s,a,d,i){const o=this.dmTargetStudent;e.innerHTML=`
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
                ${o?`<option value="student:${t(o.id)}" selected>Лично ученику: ${t(o.name)}</option>`:""}
                ${s.filter(r=>!r.archived_at).map(r=>`<option value="group:${r.id}">Группа: ${t(r.name)}</option>`).join("")}
                <option value="section:male">Все мужские группы (братья)</option>
                <option value="section:female">Все женские группы (сёстры)</option>
                <option value="all:">Все ученики моих групп</option>
                ${a.filter(r=>!o||r.student_id!==o.id).map(r=>`<option value="student:${r.student_id}">Лично: ${t(r.full_name||"Ученик")}</option>`).join("")}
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
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async r=>{r.preventDefault();const u=new FormData(r.target),p=String(u.get("audience_combo")||"all:"),[f,l]=p.split(":"),m=f||"all",c=l||null,h=String(u.get("title")||"").trim(),v=String(u.get("body")||"").trim();if(!h)return;const w=await Vt({title:h,body:v,audience:m,audienceRef:c});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${h}» отправлено (получателей: ${w}).`,await i()})}async openFamilyChatModal(e){document.getElementById("ar-family-chat-modal")?.remove();const s=document.createElement("div");s.id="ar-family-chat-modal",s.className="settings-backdrop";let a=[],d=[],i="create",o=null,r=!0,u=!1,p=null,f=null,l="",m="";const c=new Set,h=()=>s.remove(),v=async()=>{const[y,q]=await Promise.all([Wa(),Ua()]);a=y,d=q},w=()=>{const y=o&&d.find(j=>j.room_id===o)||null,q=new Set(y?.member_ids||[]),S=m.trim().toLowerCase(),b=y?a.filter(j=>!q.has(j.user_id)):a,$=S?b.filter(j=>j.full_name.toLowerCase().includes(S)||j.group_name.toLowerCase().includes(S)):b,R=$.filter(j=>j.section==="male"),T=$.filter(j=>j.section==="female"),M=$.filter(j=>j.section!=="male"&&j.section!=="female"),C=(j,N)=>N.length?`
          <div class="small muted" style="font-weight:700;margin:10px 0 6px">${t(j)}</div>
          <div style="display:grid;gap:6px">
            ${N.map(_=>{const k=c.has(_.user_id);return`
                  <label style="display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:12px;border:1.5px solid ${k?"var(--brand)":"var(--border)"};background:var(--surface-alt);cursor:pointer">
                    <input type="checkbox" data-fam-uid="${_.user_id}" ${k?"checked":""} style="width:18px;height:18px;accent-color:var(--brand)" />
                    <div style="min-width:0;flex:1">
                      <div style="font-weight:700;font-size:14.5px">${t(_.full_name)}</div>
                      <div class="small muted">${t(_.group_name)}</div>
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
            <button type="button" class="btn sm ${i==="create"?"":"outline"}" id="fam-tab-create" style="flex:1">+ Создать новый</button>
            <button type="button" class="btn sm ${i==="manage"?"":"outline"}" id="fam-tab-manage" style="flex:1">Существующие (${d.length})</button>
          </div>

          <p class="small muted" style="margin:0 0 12px;line-height:1.45">
            🔒 <b>Полная приватность:</b> переписка и звонки доступны <b>только</b> членам семьи — администратор и учителя видят лишь название и состав участников.
          </p>

          ${p?`<div class="chat-error-bar" style="border-radius:10px;margin-bottom:10px">${t(p)}</div>`:""}
          ${f?`<div class="card" style="padding:10px 12px;margin-bottom:10px;border-color:var(--brand);background:var(--brand-soft);font-size:13.5px;font-weight:700">${t(f)}</div>`:""}

          ${i==="manage"&&!y?`<div style="max-height:340px;overflow-y:auto;display:grid;gap:10px">
                   ${r?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка…</p>':d.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Семейных чатов пока нет. Создайте первый во вкладке «+ Создать новый».</p>':d.map(j=>`
                               <div class="card" style="padding:12px 14px">
                                 <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
                                   <strong style="font-size:15px">👨‍👩‍👧 ${t(j.title)}</strong>
                                   <button type="button" class="btn outline sm" data-fam-add-to="${j.room_id}">+ Добавить участника</button>
                                 </div>
                                 <div class="small muted">
                                   Участники (${j.member_names.length}): ${t(j.member_names.join(", ")||"—")}
                                 </div>
                               </div>
                             `).join("")}
                 </div>`:`
                ${y?`<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px;padding:8px 12px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border)">
                         <span class="small"><b>Добавление в:</b> ${t(y.title)}</span>
                         <button type="button" class="btn outline sm" id="fam-back-list">← Назад</button>
                       </div>`:`<div class="field" style="margin-bottom:10px">
                         <label class="small">Название семейного чата *</label>
                         <input type="text" id="fam-title-input" value="${t(l)}" maxlength="80" placeholder="Например: Семья Ахмадовых" style="font-size:16px" />
                       </div>`}

                <div class="field" style="margin-bottom:8px">
                  <input type="search" id="fam-search-input" value="${t(m)}" placeholder="🔍 Поиск ученика по имени или группе…" style="font-size:16px" />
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
      `,s.querySelector("#fam-modal-close")?.addEventListener("click",h),s.querySelector("#fam-tab-create")?.addEventListener("click",()=>{i="create",o=null,c.clear(),p=null,f=null,w()}),s.querySelector("#fam-tab-manage")?.addEventListener("click",()=>{i="manage",o=null,c.clear(),p=null,f=null,w()}),s.querySelector("#fam-back-list")?.addEventListener("click",()=>{o=null,c.clear(),m="",p=null,w()}),s.querySelectorAll("[data-fam-add-to]").forEach(j=>{j.addEventListener("click",()=>{o=j.dataset.famAddTo||null,c.clear(),m="",p=null,f=null,w()})}),s.querySelector("#fam-title-input")?.addEventListener("input",j=>{l=j.target.value}),s.querySelector("#fam-search-input")?.addEventListener("input",j=>{m=j.target.value,w();const N=s.querySelector("#fam-search-input");N&&(N.focus(),N.setSelectionRange(m.length,m.length))}),s.querySelectorAll("[data-fam-uid]").forEach(j=>{j.addEventListener("change",()=>{const N=j.dataset.famUid;N&&(j.checked?c.add(N):c.delete(N),w())})}),s.querySelector("#fam-create-submit")?.addEventListener("click",async()=>{if(y){if(c.size<1){p="Выберите хотя бы 1 ученика для добавления",w();return}u=!0,p=null,w();try{const N=await Fa(y.room_id,[...c]);await v(),o=null,c.clear(),m="",u=!1,f=`✓ В чат «${y.title}» добавлено участников: ${N}`,w()}catch(N){u=!1,p=N.message,w()}return}const j=l.trim();if(j.length<2){p="Введите название чата (минимум 2 символа)",w();return}if(c.size<2){p="Выберите минимум 2 членов семьи",w();return}u=!0,p=null,w();try{await Va(j,[...c]),h(),this.flash=`✓ Приватный семейный чат «${j}» создан (участников: ${c.size}). Он уже появился в их чатах.`,await e()}catch(N){u=!1,p=N.message,w()}})};s.addEventListener("click",y=>{y.target===s&&h()}),document.body.appendChild(s),w();try{await v()}catch(y){p=y.message}finally{r=!1,w()}}}const el=new on,tl=new Hn,sl=new kn,Ks=new Zn,We=new Mn;let ut=null;function ns(n){const e=document.getElementById("chat-open-btn");e&&(e.innerHTML=`<span class="chat-pill-label">Чат</span>${n>0?`<span class="bell-badge">${n>99?"99+":n}</span>`:""}`)}let pt=null;function at(){Ga(),ut&&(ut(),ut=null),pt&&(pt(),pt=null)}function al(){if(at(),!g.userId)return;const n=g.profile?.hide_online_status;Ka(g.userId,n),pt=Qa(g.userId),ut=Xa(async()=>{if(!g.userId)return;const e=await aa();g.unreadChat=e,ns(e)},g.userId)}const Qs=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function La(n){switch(n.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"cards":return{tab:"practice",practiceSub:"cards"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function _t(n){if(window.location.hash.includes("type=recovery"))return;const e=n==="home"?"":`#${n}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const Xs=La(window.location.hash),g={loading:!0,tab:Qs?"profile":Xs.tab,practiceSubTab:Xs.practiceSub??"words",overview:null,progression:null,focusExamId:null,autoStartPlacement:!1,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],listeningCompExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,unreadChat:0,authMode:"signin",passwordRecoveryMode:Qs,flash:null},Fe={ru:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Всё в порядке, интернет есть",offlineMsg:"Работает в офлайн-режиме"},tt:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Барысы да тәртиптә, интернет бар",offlineMsg:"Офлайн-режимда эшли"},uz:{online:"Onlayn",offline:"Oflayn",onlineMsg:"Hammasi joyida, internet bor",offlineMsg:"Oflayn rejimda ishlayapti"},"uz-Cyrl":{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳаммаси жойида, интернет бор",offlineMsg:"Офлайн режимда ишлаяпти"},tg:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳамааш хуб, интернет ҳаст",offlineMsg:"Дар режими офлайн кор мекунад"}};let mt=null,ht=null;function Ht(){mt!==null&&(window.clearTimeout(mt),mt=null),ht&&(ht(),ht=null),document.getElementById("ar-net-toast")?.remove()}function il(n){Ht();const e=Fe[P.prefs.lang]||Fe.ru,s=document.createElement("div");s.id="ar-net-toast",s.className=`ar-net-toast ${n?"online":"offline"}`,s.setAttribute("role","status"),s.innerHTML=`<span class="topbar-net-dot" aria-hidden="true"></span><span>${t(n?e.onlineMsg:e.offlineMsg)}</span>`,document.body.appendChild(s);const a=d=>{d.target?.closest("#ar-net-status-btn")||Ht()};window.setTimeout(()=>{document.addEventListener("pointerdown",a,{capture:!0,passive:!0}),ht=()=>{document.removeEventListener("pointerdown",a,{capture:!0})}},40),mt=window.setTimeout(()=>{Ht()},3e3)}function nl(n,e){const s=document.getElementById("ar-net-status-btn");if(!s)return;const a=Fe[P.prefs.lang]||Fe.ru;s.classList.toggle("online",n),s.classList.toggle("offline",!n),s.classList.toggle("syncing",e);const d=s.querySelector(".topbar-net-label");d&&(d.textContent=n?a.online:a.offline),s.setAttribute("aria-label",n?a.onlineMsg:a.offlineMsg)}function ll(n,e){return n==="admin"?L(e,"role_admin"):n==="teacher"?L(e,"role_teacher"):L(e,"role_student")}function J(n,e){Q.stop(),Ee(),g.tab==="live"&&n!=="live"&&We.unmount(),e?.practiceSub&&(g.practiceSubTab=e.practiceSub),(e?.resetModule||n==="study"&&g.tab==="study")&&(g.activeModuleId=null),g.activeLesson=null,g.activeSkill=null,g.tab=n,_t(n),ee(),window.scrollTo(0,0)}async function Re(){if(g.userId){const{data:n}=await x.from("profiles").select("*").eq("id",g.userId).maybeSingle();n&&(g.profile=n),_a(g.userId)}g.progression=await st(g.overview,g.userId,g.profile)}function wt(){P.openModal({userId:g.userId,userEmail:g.userEmail,profile:g.profile,onProfileNameUpdated:n=>{g.profile&&(g.profile.full_name=n),ee()},onLanguageChanged:async n=>{if(g.profile&&(g.profile.lang=n),g.overview=await Zt(n),g.progression=await st(g.overview,g.userId,g.profile),g.activeLesson){const e=g.overview.lessons.find(s=>s.id===g.activeLesson.lesson.id)??g.activeLesson.lesson;g.activeLesson=await Yt(e,!0,n)}ee()},onSignOut:async()=>{g.userId&&await Promise.all([sa(g.userId),na()]).catch(()=>{}),await x.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,bt(),at(),g.flash=L(P.prefs.lang,"auth_signed_out"),ee()},onAccountDeleted:async()=>{g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,bt(),at(),g.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",J("home")}})}const St="arabic_room_pending_invite_v1";function rl(){try{const n=new URLSearchParams(window.location.search),e=(n.get("invite")||"").trim().toUpperCase();if(e&&e.length>=4){localStorage.setItem(St,e),n.delete("invite");const s=n.toString();history.replaceState(null,"",`${window.location.pathname}${s?`?${s}`:""}${window.location.hash}`)}}catch{}}function Ea(){try{return(localStorage.getItem(St)||"").trim().toUpperCase()}catch{return""}}function Js(){try{localStorage.removeItem(St)}catch{}}let ke=0,Ze=null;function Ys(n){if(!g.userId||!g.overview){Ze=n;return}if(Ze=null,n.lessonId){const e=g.overview.lessons.find(s=>s.id===n.lessonId);e?$t(e,"study"):J("study");return}if(n.examId){g.focusExamId=n.examId,J("exams");return}switch(n.target){case"chat":g.userId&&ia({userId:g.userId,userName:g.profile?.full_name||void 0,userEmail:g.userEmail||void 0,initialRoomId:n.roomId,onUnreadChanged:e=>{g.unreadChat=e,ns(e)}});return;case"live":J("live");return;case"exams":J("exams");return;case"study":J("study");return;case"practice":J("practice");return;case"homework":case"profile":J("profile");return;case"notifications":default:g.userId&&Sa({studentId:g.userId,onUnreadChanged:e=>{g.unreadNotifications=e,ee()},onOpenHomework:()=>J("profile"),onOpenLive:()=>J("live")});return}}async function je(){const n=++ke;rl(),za({onOAuthCompleted:()=>{g.flash=null,je()},onPasswordRecovery:()=>{g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",ee()},onInviteCodeReceived:e=>{try{localStorage.setItem(St,e)}catch{}je()},onPushTapped:e=>{Ys(e)},onBackButton:()=>{if(Ja())return!0;const e=document.getElementById("ar-notif-backdrop");if(e)return e.remove(),!0;if(document.getElementById("arabic-room-settings-overlay"))return P.closeModal(),!0;const s=document.querySelector(".settings-backdrop, .modal-backdrop, .srs-modal-backdrop");return s?(s.remove(),!0):g.activeLesson?(Q.stop(),g.activeLesson=null,g.tab=g.activeLessonReturnTab,_t(g.tab),ee(),!0):g.activeSkill?(Q.stop(),g.activeSkill=null,g.skillExercises=[],ee(),!0):g.tab!=="home"?(g.tab="home",_t("home"),ee(),!0):!1}}),P.init(),ja(()=>{g.overview&&g.userId&&st(g.overview,g.userId,g.profile).then(e=>{g.progression=e,ee()})}),Oa(({online:e,syncing:s})=>{nl(e,s)}),g.loading=!0,ee();try{const{data:e}=await x.auth.getSession(),s=e.session?.user??null;if(g.userId=s?.id??null,g.userEmail=s?.email??null,s&&g.flash===L(P.prefs.lang,"auth_signed_out")&&(g.flash=null),!s){g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,bt(),at();const u=new URLSearchParams(window.location.search),p=u.get("error_description")||u.get("error");p&&(g.flash=`Ошибка входа через Google: ${p}`,history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`));return}let a=null;if(ie())try{const u=await x.from("profiles").select("*").eq("id",s.id).maybeSingle();if(n!==ke)return;a=u.data??null,a&&Pa(s.id,a)}catch{a=await bs(s.id)}else a=await bs(s.id);if(n!==ke)return;g.profile=a;try{const u=localStorage.getItem("arabic_room_preauth_lang");if(u&&ta.some(p=>p.code===u)&&(P.prefs.lang=u,g.profile))if(g.profile.lang!==u){g.profile.lang=u;const{error:p}=await x.from("profiles").update({lang:u}).eq("id",s.id);p||localStorage.removeItem("arabic_room_preauth_lang")}else localStorage.removeItem("arabic_room_preauth_lang")}catch{}if(n!==ke)return;P.syncFromProfile(g.profile);const d=P.prefs.lang,[i,o,r]=await Promise.all([Zt(d),ie()?x.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",s.id).is("read_at",null).then(u=>u.count??0,()=>0):Promise.resolve(0),ie()?aa().catch(()=>0):Promise.resolve(0)]);if(n!==ke||(g.overview=i,g.progression=await st(i,g.userId,g.profile),n!==ke))return;g.unreadNotifications=o,g.unreadChat=r,ie()&&(al(),Da(s.id))}catch(e){if(n!==ke)return;g.flash=`Ошибка загрузки данных: ${e.message}`}finally{if(n===ke&&(g.loading=!1,ee(),Ze&&g.userId&&g.overview)){const e=Ze;Ze=null,Ys(e)}}}async function $t(n,e){if(g.progression&&!g.progression.bypassLocks){const s=g.progression.lessons.get(n.id);if(s&&!s.unlocked){g.flash=s.lockReason||"Этот урок откроется после прохождения предыдущего этапа.",ee();return}}if(qn(n.id),g.activeLessonReturnTab=e??(g.tab==="home"?"home":"study"),g.overview){const s=g.overview.chapters.find(a=>a.id===n.chapter_id);if(s){g.activeModuleId=s.module_id;const a=g.overview.modules.find(d=>d.id===s.module_id);a&&(g.selectedLevelId=a.level_id)}}g.loading=!0,ee();try{g.activeLesson=await Yt(n,!1,P.prefs.lang)}catch(s){g.flash=`Не удалось открыть урок: ${s.message}`}finally{g.loading=!1,ee(),window.scrollTo(0,0)}}async function ol(n){g.loading=!0,ee();try{const e=(g.overview?.lessons??[]).map(l=>l.id),s=g.progression&&!g.progression.bypassLocks?e.filter(l=>g.progression.unlockedLessonIds.has(l)):e;let a=x.from("exercises").select("*").eq("skill",n).neq("type","listening_comprehension").eq("status","published").eq("is_exam_pool",!1);s.length>0&&(a=a.in("lesson_id",s));let d=[];if(n==="listening"){let l=x.from("listening_exercises").select("*").eq("status","published");s.length>0&&(l=l.in("lesson_id",s));const{data:m}=await l,c=new Map((g.overview?.lessons??[]).map(h=>[h.id,h.sort]));d=(m??[]).map(Ha).sort((h,v)=>(c.get(h.lesson_id??0)??999)-(c.get(v.lesson_id??0)??999))}const{data:i,error:o}=await a.order("sort").limit(48);if(o)throw o;const r=[...i??[]];for(let l=r.length-1;l>0;l--){const m=Math.floor(Math.random()*(l+1));[r[l],r[m]]=[r[m],r[l]]}const u=r.slice(0,12),p=P.prefs.lang;let f=u;if(p!=="ru"&&u.length>0){const{data:l}=await x.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",p).eq("status","published").in("entity_id",u.map(m=>String(m.id)));if(l?.length){const m=new Map;for(const c of l)c.text&&m.set(`${c.entity_id}:${c.field}`,c.text);f=u.map(c=>({...c,prompt_ru:m.get(`${c.id}:prompt_ru`)??m.get(`${c.id}:text`)??c.prompt_ru,explanation:m.get(`${c.id}:explanation`)??c.explanation,payload:Jt(c.payload,m.get(`${c.id}:payload_json`))}))}}f.length===0&&d.length===0?(g.flash="В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».",g.activeSkill=null,g.skillExercises=[],g.listeningCompExercises=[]):(g.flash=null,g.activeSkill=n,g.skillExercises=f,g.listeningCompExercises=d)}catch(e){g.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{g.loading=!1,ee()}}function ee(){const n=document.getElementById("app");if(!n)return;const e=g.profile,s=P.prefs.lang,a=e?.role==="teacher"||e?.role==="admin",d=e?.role==="admin",i=a||e?.study_mode==="group",o=!g.userId||g.passwordRecoveryMode,r=!!(g.profile?.onboarding_completed_at||g.profile?.study_mode==="group"||(g.profile?.xp??0)>0),u=!!(!o&&g.profile&&g.profile.role==="student"&&(!r||Ea())),p=o||u,f=g.tab==="teacher"||g.tab==="admin"?"profile":g.tab;n.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span class="brand-title">Arabic Room</span>
        </div>

        ${p?"":(()=>{const h=ie(),v=Fe[s]||Fe.ru;return`<button
                  type="button"
                  class="topbar-net-pill ${h?"online":"offline"}"
                  id="ar-net-status-btn"
                  aria-label="${t(h?v.onlineMsg:v.offlineMsg)}"
                >
                  <span class="topbar-net-dot" aria-hidden="true"></span>
                  <span class="topbar-net-label">${t(h?v.online:v.offline)}</span>
                </button>`})()}

        ${p||!i?"":`<button
                 type="button"
                 class="topbar-live-pill ${g.tab==="live"?"active":""}"
                 data-goto-tab="live"
                 title="${t(a?L(s,"nav_live_teacher"):L(s,"nav_live_student"))}"
               >
                 ${pn}
                 <span>${t(a?L(s,"nav_live_teacher"):L(s,"nav_live_student"))}</span>
               </button>`}

        ${g.userEmail&&!p?`<span class="topbar-user-meta small muted">${t(e?.full_name||g.userEmail)} · <b>${t(ll(e?.role,s))}</b></span>`:""}

        ${g.userId&&!p&&i?`<button type="button" class="bell-btn" id="chat-open-btn" title="Чат" aria-label="Чат">
                 <span class="chat-pill-label">Чат</span>
                 ${g.unreadChat>0?`<span class="bell-badge">${g.unreadChat>99?"99+":g.unreadChat}</span>`:""}
               </button>
               <button type="button" class="bell-btn" id="notif-bell-btn" title="${t(L(s,"notifications"))}" aria-label="${t(L(s,"notifications"))}">
                 ${Gs}
                 ${g.unreadNotifications>0?`<span class="bell-badge">${g.unreadNotifications>99?"99+":g.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${t(L(s,"settings"))}" aria-label="${t(L(s,"settings"))}">
          ${Ba}
        </button>
      </div>

      ${g.activeLesson||p?"":`
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${g.tab==="home"?"active":""}" data-goto-tab="home">
            ${Ms}<span>${t(L(s,"nav_home"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="study"?"active":""}" data-goto-tab="study">
            ${Cs}<span>${t(L(s,"nav_study"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="practice"?"active":""}" data-goto-tab="practice">
            ${Rs}<span>${t(L(s,"nav_practice"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="exams"?"active":""}" data-goto-tab="exams">
            ${Ns}<span>${t(L(s,"nav_exams"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="profile"?"active":""}" data-goto-tab="profile">
            ${zs}<span>${t(L(s,"nav_profile"))}</span>
          </button>
          ${a?`<button type="button" class="nav-tab ${g.tab==="teacher"?"active":""}" data-goto-tab="teacher">
                   ${va}<span>${t(L(s,"nav_teacher"))}</span>
                 </button>`:""}
          ${d?`<button type="button" class="nav-tab ${g.tab==="admin"?"active":""}" data-goto-tab="admin">
                   ${ba}<span>${t(L(s,"nav_admin"))}</span>
                 </button>`:""}
        </nav>
      `}
    </header>

    <main class="container ${g.activeLesson?"container-lesson":""} ${p?"container-auth-gate":""}" id="main-slot"></main>

    ${g.activeLesson||p?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${f==="home"?"active":""}" data-goto-tab="home">
          ${Ms}
          <span>${t(L(s,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${f==="study"?"active":""}" data-goto-tab="study">
          ${Cs}
          <span>${t(L(s,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${f==="practice"?"active":""}" data-goto-tab="practice">
          ${Rs}
          <span>${t(L(s,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${f==="exams"?"active":""}" data-goto-tab="exams">
          ${Ns}
          <span>${t(L(s,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${f==="profile"?"active":""}" data-goto-tab="profile">
          ${zs}
          <span>${t(L(s,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,n.querySelector("#brand-home")?.addEventListener("click",()=>{J("home",{resetModule:!0})}),n.querySelector("#ar-net-status-btn")?.addEventListener("click",h=>{h.stopPropagation(),il(ie())}),n.querySelector("#chat-open-btn")?.addEventListener("click",()=>{g.userId&&ia({userId:g.userId,userName:g.profile?.full_name||void 0,userEmail:g.userEmail||void 0,onUnreadChanged:h=>{g.unreadChat=h,ns(h)}})}),n.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{g.userId&&Sa({studentId:g.userId,onUnreadChanged:h=>{g.unreadNotifications=h;const v=document.getElementById("notif-bell-btn");v&&(v.innerHTML=`${Gs}${h>0?`<span class="bell-badge">${h>99?"99+":h}</span>`:""}`)},onOpenHomework:()=>{J("profile")},onOpenLive:()=>{J("live")}})}),n.querySelector("#settings-btn")?.addEventListener("click",wt),n.querySelectorAll("[data-goto-tab]").forEach(h=>{h.addEventListener("click",()=>{const v=h.dataset.gotoTab||"home";J(v)})});const l=n.querySelector("#main-slot");if(!l)return;if(g.loading){l.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(L(s,"loading"))}</p></div>`;return}if(o){ft(l);return}if(u){dl(l);return}if(g.activeLesson&&g.overview){const h=g.activeLesson;new Kn().mount(l,{bundle:h,characters:g.overview.characters,studentId:g.userId,initialHarakat:g.profile?.harakat_mode||"full",practicedWordIds:g.progression?.practicedWordIds,onPracticeLessonWords:()=>{const v=h.words.map(w=>w.id);qs({title:`Слова урока: ${h.lesson.title}`,targetWordIds:v,fallbackAllWordIds:[...g.progression?.unlockedWordIds??v],harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await Re(),ee()}})},onBack:()=>{g.activeLesson=null,g.tab=g.activeLessonReturnTab,_t(g.tab),ee()},onProgressUpdated:async()=>{await Re()}});return}const m=(h,v,w)=>{qs({title:`Слова главы: ${h}`,targetWordIds:v,fallbackAllWordIds:w,harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await Re(),ee()}})},c=h=>{g.focusExamId=h,J("exams")};if(g.tab==="home")An(l,{userId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onOpenLesson:h=>$t(h,"home"),onOpenModuleInStudy:(h,v)=>{g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(v)?.unlocked===!1||(g.selectedLevelId=h,g.activeModuleId=v,J("study"))},onOpenStudyAll:()=>J("study",{resetModule:!0}),onOpenDailyNorm:()=>J("practice",{practiceSub:"words"}),onOpenPlacement:()=>{g.autoStartPlacement=!0,J("exams")},onOpenExams:()=>J("exams"),onOpenExamId:c,onPracticeChapterWords:m,onOpenLive:()=>J("live"),onOpenTeacher:()=>J("teacher"),onOpenAdmin:()=>J("admin")});else if(g.tab==="study")Jn(l,{overview:g.overview,profile:g.profile,progression:g.progression,selectedLevelId:g.selectedLevelId,activeModuleId:g.activeModuleId,flash:g.flash,onSelectLevel:h=>{g.selectedLevelId=h,g.activeModuleId=null,ee()},onSelectModule:h=>{h!==null&&g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(h)?.unlocked===!1||(g.activeModuleId=h,ee())},onOpenLesson:h=>$t(h,"study"),onPracticeChapterWords:m,onOpenExam:c});else if(g.tab==="practice"){const h=!!(g.progression&&!g.progression.bypassLocks);Dn(l,{subTab:g.practiceSubTab,activeSkill:g.activeSkill,skillExercises:g.skillExercises,listeningCompExercises:g.listeningCompExercises,studentId:g.userId,profile:g.profile,overview:g.overview,harakatMode:g.profile?.harakat_mode||"full",unlockedWordIds:h?g.progression.unlockedWordIds:null,unlockedLessonsCount:h?g.progression.unlockedLessonIds.size:void 0,totalLessonsCount:g.overview?.lessons.length,wordsSrsView:tl,onChangeSubTab:v=>{g.practiceSubTab=v,g.activeSkill=null,ee()},onStartSkill:v=>ol(v),onClearActiveSkill:()=>{g.activeSkill=null,ee()},onRequireSignIn:()=>J("profile"),onProfileUpdated:async()=>{await Re()}})}else if(g.tab==="exams")sl.mount(l,{studentId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,focusExamId:g.focusExamId,onClearFocusExam:()=>{g.focusExamId=null},autoStartPlacement:g.autoStartPlacement,onClearAutoStartPlacement:()=>{g.autoStartPlacement=!1},harakatMode:g.profile?.harakat_mode||"full",onRequireSignIn:()=>J("profile"),onProfileUpdated:async()=>{await Re()},onPlacementApplied:(h,v)=>{h&&(g.selectedLevelId=h,g.activeModuleId=null),g.flash=`${L(P.prefs.lang,"ex_diag_applied")}: ${v}!`,J("study")}});else if(g.tab==="live"){if(!i){l.innerHTML=`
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
      `,l.querySelector("#solo-live-goto-profile")?.addEventListener("click",()=>J("profile")),l.querySelector("#solo-live-goto-home")?.addEventListener("click",()=>J("home"));return}We.mount(l,{userId:g.userId,profile:g.profile,onRequireSignIn:()=>{We.unmount(),J("profile")},onOpenJoinGroup:()=>{We.unmount(),J("profile")},onOpenAudienceSettings:()=>{We.unmount(),Ks.selectSubTab("live_audience"),J("teacher")}})}else g.tab==="teacher"?g.userId?a?Ks.mount(l,{userId:g.userId,profile:g.profile,overview:g.overview,onOpenLiveClassroom:()=>J("live"),onOpenCourses:()=>J("study",{resetModule:!0}),onOpenExams:()=>J("exams")}):qa(l,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):ft(l):g.tab==="admin"?cl(l):ft(l)}function qa(n,e){n.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${t(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,n.querySelector("#denied-go-home")?.addEventListener("click",()=>J("home"))}function dl(n){const e=P.prefs.lang,s=Ea();n.innerHTML=`
    ${g.flash?`<div class="card" style="margin:0 auto 16px;max-width:720px;border-color:var(--brand)">${t(g.flash)}</div>`:""}
    <div class="onboarding-wrap">
      <div class="auth-gate-hero">
        <div class="auth-gate-emblem">ض</div>
        <h1 class="auth-gate-title">${t(L(e,"ob_title"))}</h1>
        <p class="auth-gate-subtitle">${t(L(e,"ob_subtitle"))}</p>
      </div>

      ${s?`<div class="card" style="border-color:var(--brand);text-align:center;padding:12px 16px">
               <b>${t(L(e,"ob_invite_detected"))}</b>
             </div>`:""}

      <div class="onboarding-grid">
        <section class="card onboarding-card ${s?"":"onboarding-card-featured"}">
          <div class="onboarding-icon">🧭</div>
          <h3 style="margin:0 0 8px">${t(L(e,"ob_solo_title"))}</h3>
          <p class="small muted" style="margin:0 0 18px;flex:1">${t(L(e,"ob_solo_desc"))}</p>
          <button type="button" class="btn ${s?"outline":""}" id="ob-choose-solo" style="width:100%">
            ${t(L(e,"ob_solo_cta"))}
          </button>
        </section>

        <section class="card onboarding-card ${s?"onboarding-card-featured":""}">
          <div class="onboarding-icon">🎓</div>
          <h3 style="margin:0 0 8px">${t(L(e,"ob_group_title"))}</h3>
          <p class="small muted" style="margin:0 0 14px;flex:1">${t(L(e,"ob_group_desc"))}</p>
          <form id="ob-group-form" style="display:flex;flex-direction:column;gap:10px">
            <input
              name="invite_code"
              value="${t(s)}"
              maxlength="12"
              required
              autocomplete="off"
              style="text-transform:uppercase;letter-spacing:2px;font-weight:700;text-align:center"
              placeholder="${t(L(e,"ob_code_placeholder"))}"
            />
            <button type="submit" class="btn ${s?"":"outline"}" style="width:100%">
              ${t(L(e,"ob_code_submit"))}
            </button>
          </form>
        </section>
      </div>

      <p class="small muted" style="text-align:center;margin:0">${t(L(e,"ob_footer_note"))}</p>
    </div>
  `,n.querySelector("#ob-choose-solo")?.addEventListener("click",async a=>{const d=a.currentTarget;d.disabled=!0,Js();const i=new Date().toISOString();if(g.userId){const{error:o}=await x.rpc("complete_onboarding",{p_mode:"solo"});if(o){d.disabled=!1,g.flash=`Не удалось сохранить выбор: ${o.message}`,ee();return}g.profile&&(g.profile.study_mode="solo",g.profile.onboarding_completed_at=i)}g.flash=null,J("home")}),n.querySelector("#ob-group-form")?.addEventListener("submit",async a=>{a.preventDefault();const d=a.currentTarget,i=d.querySelector('button[type="submit"]'),o=new FormData(d),r=String(o.get("invite_code")||"").trim().toUpperCase();if(!r)return;i&&(i.disabled=!0);const{error:u}=await x.rpc("join_group",{p_code:r});if(u){i&&(i.disabled=!1),g.flash=`Не удалось присоединиться к группе: ${u.message}`,ee();return}Js(),g.userId&&(await x.rpc("complete_onboarding",{p_mode:"group"}),await Re()),g.flash="✓ Вы успешно присоединились к учебной группе преподавателя!",J("home")})}function ft(n){if(g.passwordRecoveryMode){n.innerHTML=`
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
    `,n.querySelector("#cancel-recovery")?.addEventListener("click",()=>{g.passwordRecoveryMode=!1,g.flash=null,window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),ee()});return}if(!g.userEmail||!g.userId){const e=g.authMode==="signup",s=g.authMode==="forgot",a=P.prefs.lang;n.innerHTML=`
      ${g.flash?`<div class="auth-flash">${t(g.flash)}</div>`:""}
      <div class="auth-gate-wrap">
        <div class="auth-gate-left">
          <div class="auth-gate-hero">
            <div class="auth-gate-emblem">ض</div>
            <h1 class="auth-gate-title">Arabic Room</h1>
            <p class="auth-gate-subtitle">${t(L(a,"auth_subtitle"))}</p>
          </div>

          <div class="auth-lang-box">
            <div class="auth-lang-label">${t(L(a,"auth_choose_lang"))}</div>
            <div class="auth-lang-bar" role="group" aria-label="${t(L(a,"auth_choose_lang"))}">
              ${ta.map(d=>`<button type="button" class="auth-lang-pill ${a===d.code?"active":""}" data-auth-lang="${d.code}">${t(d.native)}</button>`).join("")}
            </div>
          </div>
        </div>

        <section class="card auth-gate-card">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0">
              ${s?t(L(a,"auth_title_forgot")):e?t(L(a,"auth_title_signup")):t(L(a,"auth_title_signin"))}
            </h3>
            ${s?`<button class="btn outline sm" type="button" id="back-to-signin">${t(L(a,"auth_back_signin"))}</button>`:`<button class="btn outline sm" type="button" id="toggle-auth">
                     ${e?t(L(a,"auth_toggle_signin")):t(L(a,"auth_toggle_signup"))}
                   </button>`}
          </div>
          <p class="small muted" style="margin:0 0 14px">
            ${s?t(L(a,"auth_desc_forgot")):t(L(a,"auth_desc_signin"))}
          </p>
          ${s?"":`<button class="btn-google" type="button" id="google-auth-btn">
                   <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                     <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                     <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                     <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                     <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                   </svg>
                   <span>${t(L(a,"auth_btn_google"))}</span>
                 </button>
                 ${Qe()==="ios"?`<button class="btn-apple" type="button" id="apple-auth-btn" style="margin-top:8px">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                          </svg>
                          <span>Sign in with Apple</span>
                        </button>`:""}
                 <div class="auth-divider"><span>${t(L(a,"auth_or_email"))}</span></div>`}
          <form id="auth-form">
            ${e?`<div class="field"><label class="small">${t(L(a,"auth_label_name"))}</label><input name="full_name" required minlength="2" placeholder="Ясир Ахмадов" /></div>`:""}
            <div class="field"><label class="small">${t(L(a,"auth_label_email"))}</label><input name="email" type="email" required placeholder="name@example.com" /></div>
            ${s?"":`<div class="field"><label class="small">${t(L(a,"auth_label_pass"))}</label><input name="password" type="password" required minlength="6" placeholder="••••••••" /></div>`}
            <button class="btn" type="submit" style="width:100%">
              ${s?t(L(a,"auth_btn_forgot")):e?t(L(a,"auth_btn_signup")):t(L(a,"auth_btn_signin"))}
            </button>
            ${!e&&!s?`<div class="row" style="justify-content:space-between;margin-top:12px">
                     <button type="button" class="btn outline sm" id="goto-forgot">${t(L(a,"auth_forgot_link"))}</button>
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${t(L(a,"auth_privacy"))}</a>
                   </div>`:`<div style="text-align:center;margin-top:12px">
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${t(L(a,"auth_privacy"))}</a>
                   </div>`}
          </form>
        </section>
      </div>
    `,n.querySelectorAll("[data-auth-lang]").forEach(d=>{d.addEventListener("click",()=>{const i=d.dataset.authLang;if(i){P.prefs.lang=i;try{localStorage.setItem("arabic_room_prefs_v1",JSON.stringify(P.prefs)),localStorage.setItem("arabic_room_preauth_lang",i)}catch{}document.documentElement.lang=i,ee()}})}),n.querySelector("#google-auth-btn")?.addEventListener("click",async d=>{const i=d.currentTarget;i.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",P.prefs.lang)}catch{}const{error:o}=await ys("google");o&&(i.disabled=!1,g.flash=`Не удалось войти через Google: ${o}`,ee())}),n.querySelector("#apple-auth-btn")?.addEventListener("click",async d=>{const i=d.currentTarget;i.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",P.prefs.lang)}catch{}const{error:o}=await ys("apple");o&&(i.disabled=!1,g.flash=`Не удалось войти через Apple: ${o}`,ee())}),n.querySelector("#toggle-auth")?.addEventListener("click",()=>{g.authMode=g.authMode==="signin"?"signup":"signin",g.flash=null,ee()}),n.querySelector("#goto-forgot")?.addEventListener("click",()=>{g.authMode="forgot",g.flash=null,ee()}),n.querySelector("#back-to-signin")?.addEventListener("click",()=>{g.authMode="signin",g.flash=null,ee()}),n.querySelector("#guest-open-settings")?.addEventListener("click",wt),n.querySelector("#guest-open-live")?.addEventListener("click",()=>J("live"));return}n.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',Fn(n,{userId:g.userId,userEmail:g.userEmail,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onSignOut:async()=>{g.userId&&await Promise.all([sa(g.userId),na()]).catch(()=>{}),await x.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,bt(),at(),g.flash=L(P.prefs.lang,"auth_signed_out"),ee()},onOpenSettings:wt,onOpenLive:()=>J("live"),onOpenTeacher:()=>J("teacher"),onOpenAdmin:()=>J("admin"),onOpenTab:e=>{g.flash=null,J(e)},onOpenLesson:e=>{g.flash=null,$t(e,"profile")},onProfileRefresh:async()=>{await Re()}})}function cl(n){if(g.profile?.role==="admin"){el.mount(n,{profile:g.profile,onCurriculumChanged:async()=>{g.overview=await Zt(P.prefs.lang),g.progression=await st(g.overview,g.userId,g.profile)},onOpenExamsManager:()=>J("exams"),onOpenLiveConfig:()=>J("live"),onOpenPlatformSettings:wt});return}if(!g.userId){ft(n);return}qa(n,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async n=>{const e=n.target;if(e.id==="auth-form"){n.preventDefault();const s=new FormData(e),a=String(s.get("email")||"").trim(),d=String(s.get("password")||""),i=String(s.get("full_name")||"").trim();if(g.authMode==="forgot"){const o=_s(),{error:r}=await x.auth.resetPasswordForEmail(a,{redirectTo:o});g.flash=r?`Не удалось отправить письмо: ${r.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",g.authMode="signin",ee();return}if(g.authMode==="signup"){const{error:o}=await x.auth.signUp({email:a,password:d,options:{emailRedirectTo:_s(),data:{full_name:i,lang:P.prefs.lang}}});g.flash=o?`Ошибка регистрации: ${o.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:o}=await x.auth.signInWithPassword({email:a,password:d});g.flash=o?`Ошибка входа: ${o.message}`:null}await je()}else if(e.id==="new-password-form"){n.preventDefault();const s=new FormData(e),a=String(s.get("new_password")||""),d=String(s.get("confirm_password")||"");if(a.length<6){g.flash="Пароль должен содержать не менее 6 символов.",ee();return}if(a!==d){g.flash="Введённые пароли не совпадают.",ee();return}const{error:i}=await x.auth.updateUser({password:a});if(i){g.flash=`Ошибка обновления пароля: ${i.message}`,ee();return}g.passwordRecoveryMode=!1,g.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await je()}else if(e.id==="join-group-form"){n.preventDefault();const s=new FormData(e),a=String(s.get("code")||"").trim();if(!a)return;const{error:d}=await x.rpc("join_group",{p_code:a});g.flash=d?`Ошибка: ${d.message}`:"Вы успешно присоединились к учебной группе!",await je()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const n=La(window.location.hash);n.practiceSub&&(g.practiceSubTab=n.practiceSub),g.tab!==n.tab&&(g.tab==="live"&&n.tab!=="live"&&We.unmount(),g.activeLesson=null,g.activeSkill=null,g.tab=n.tab,ee())});x.auth.onAuthStateChange((n,e)=>{if(n==="PASSWORD_RECOVERY"){g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",ee();return}n==="SIGNED_IN"&&e?.user&&(g.flash=null,window.location.search.includes("code=")&&history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`),g.userId!==e.user.id&&je())});je();
