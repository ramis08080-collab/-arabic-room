import{f as Ta,g as Xe,h as Ma,p as ps,i as ms,j as ie,k as Rt,l as Js,s as x,m as _e,a as P,n as we,q as Ke,r as lt,e as s,t as L,I as oe,v as ae,w as Me,x as Lt,y as Xt,z as Jt,A as Et,B as He,C as Se,D as Ys,E as Zs,F as yt,G as _t,H as Ca,J as hs,K as fs,L as gs,M as Ra,N as Na,O as za,P as Pa,Q as ja,R as Oa,S as Da,T as Ba,c as wt,U as Ha,V as vs,W as ea,X as Yt,Y as ta,Z as Wa,_ as Ua,o as sa,$ as Fa,a0 as Ga,b as Va,a1 as Ka,u as aa,d as ia,a2 as bs,a3 as Qa,a4 as ys}from"./ChatOverlay-NE2fqxRq.js";const Xa=1200,Ja=12e3,Ya=15e5,_s="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";function Nt(i){const e=new Uint8Array(i),t=32768;let a="";for(let d=0;d<e.length;d+=t){const n=e.subarray(d,Math.min(d+t,e.length));a+=String.fromCharCode.apply(null,Array.from(n))}return btoa(a)}class Za{sharedAudio=null;sharedAudioUnlocked=!1;currentSource=null;audioCtx=null;activeCleanup=null;stopTimer=null;sequenceToken=0;lifecycleBound=!1;studioRate=1;fallbackTtsRate=.9;constructor(){this.bindLifecycleListeners()}bindLifecycleListeners(){if(this.lifecycleBound||typeof document>"u")return;this.lifecycleBound=!0;const e=()=>{if(document.visibilityState==="hidden")return;const t=this.audioCtx;t&&(t.state==="suspended"||t.state==="interrupted")&&t.resume().catch(()=>{})};document.addEventListener("visibilitychange",e),window.addEventListener("pageshow",e)}getSharedAudio(){if(typeof Audio>"u")return null;if(!this.sharedAudio){const e=new Audio;e.preload="auto",e.setAttribute?.("playsinline","true"),this.sharedAudio=e}return this.sharedAudio}unlockSharedAudioSync(){if(this.sharedAudioUnlocked)return;const e=this.getSharedAudio();if(e){this.sharedAudioUnlocked=!0;try{e.src=_s;const t=e.play();t&&typeof t.then=="function"&&t.then(()=>{e.src===_s&&e.pause()}).catch(()=>{this.sharedAudioUnlocked=!1})}catch{this.sharedAudioUnlocked=!1}}}createFreshAudioContext(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;if(this.audioCtx&&this.audioCtx.state!=="closed"){const t=this.audioCtx;this.audioCtx=null,t.close().catch(()=>{})}return this.audioCtx=new e,this.audioCtx}catch{return this.audioCtx=null,null}}ensureAudioContextSync(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;(!this.audioCtx||this.audioCtx.state==="closed")&&(this.audioCtx=new e);const t=this.audioCtx.state;return(t==="suspended"||t==="interrupted")&&this.audioCtx.resume().catch(()=>{}),this.audioCtx}catch{return null}}async resumeWithTimeout(e){const t=e.state;if(t==="running")return!0;if(t==="closed")return!1;try{return await Promise.race([e.resume().then(()=>e.state==="running"),new Promise(d=>window.setTimeout(()=>d(e.state==="running"),Xa))])}catch{return!1}}async getRunningAudioContext(){let e=this.ensureAudioContextSync();return e?await this.resumeWithTimeout(e)?e:(e=this.createFreshAudioContext(),e&&await this.resumeWithTimeout(e)?e:null):null}stopSharedAudioElement(){const e=this.sharedAudio;if(e)try{e.onended=null,e.onerror=null,e.onabort=null,e.oncanplay=null,e.pause()}catch{}}stop(){if(this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.currentSource){try{this.currentSource.onended=null,this.currentSource.stop(),this.currentSource.disconnect()}catch{}this.currentSource=null}if(this.stopSharedAudioElement(),Ta(),this.activeCleanup){const e=this.activeCleanup;this.activeCleanup=null,e()}if("speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}}async speakArabic(e,t="m",a,d=!0){this.stop(),Xe()!=="ios"&&this.unlockSharedAudioSync();const n=this.sequenceToken;return this.playSingleInternal(e,t,a,n,d)}playSrcViaHtmlAudio(e,t){if(t!==this.sequenceToken)return Promise.resolve("aborted");const a=this.getSharedAudio();return a?new Promise(d=>{let n=!1,o=null;const l=r=>{n||(n=!0,o!==null&&(window.clearTimeout(o),o=null),this.activeCleanup===u&&(this.activeCleanup=null),t===this.sequenceToken&&(a.onended=null,a.onerror=null,a.oncanplay=null),d(r))},u=()=>l("aborted");this.activeCleanup=u,o=window.setTimeout(()=>{this.stopSharedAudioElement(),l("failed")},Ja),a.onended=null,a.onerror=null,a.oncanplay=null;try{a.pause()}catch{}const p=Math.max(.5,Math.min(2,this.studioRate||1));a.src=e,a.playbackRate=p,a.oncanplay=()=>{o!==null&&(window.clearTimeout(o),o=null)},a.onended=()=>l("played"),a.onerror=()=>l("failed");const m=a.play();m&&typeof m.then=="function"&&m.then(()=>{this.sharedAudioUnlocked=!0,o!==null&&(window.clearTimeout(o),o=null)}).catch(()=>l("failed"))}):Promise.resolve("failed")}async playBufferViaWebAudio(e,t){const a=await this.getRunningAudioContext();if(t!==this.sequenceToken)return"aborted";if(!a)return"context_unavailable";let d;try{d=await a.decodeAudioData(e.slice(0))}catch{return"decode_failed"}return t!==this.sequenceToken?"aborted":!d||d.duration<=0?"decode_failed":new Promise(n=>{let o=!1;const l=c=>{if(!o){o=!0,this.activeCleanup===u&&(this.activeCleanup=null),f!==null&&(window.clearTimeout(f),f=null),this.currentSource===p&&(this.currentSource=null);try{p.onended=null,p.disconnect()}catch{}n(c)}},u=()=>l("aborted");this.activeCleanup=u;const p=a.createBufferSource();p.buffer=d;const m=Math.max(.5,Math.min(2,this.studioRate||1));p.playbackRate.value=m,p.connect(a.destination),this.currentSource=p;const r=Math.ceil(d.duration/m*1e3)+2500;let f=window.setTimeout(()=>l("played"),r);p.onended=()=>l("played");try{p.start(0)}catch{l("context_unavailable")}})}async playSingleInternal(e,t,a,d,n=!0){if(d===this.sequenceToken){if(a){let o=!1;const l=await Ma(a);if(d!==this.sequenceToken)return;if(l){if(Xe()==="ios"){const m=Nt(l.buffer),r=await ps(m,this.studioRate);if(r==="played"||r==="aborted"||d!==this.sequenceToken)return;r==="decode_failed"&&(o=!0,await ms(a))}if(d!==this.sequenceToken)return;if(!o&&l.buffer.byteLength<=Ya)try{const m=`data:${l.mime||"audio/mpeg"};base64,${Nt(l.buffer)}`,r=await this.playSrcViaHtmlAudio(m,d);if(r==="played"||r==="aborted"||d!==this.sequenceToken)return}catch{}if(d!==this.sequenceToken)return;if(!o){const m=await this.playBufferViaWebAudio(l.buffer,d);if(m==="played"||m==="aborted"||d!==this.sequenceToken)return;o=!0,await ms(a)}}if(d!==this.sequenceToken)return;if(!ie())return n?this.speakWithBrowserTts(e,t,d):void 0;if(Xe()==="ios"){const m=await Rt(a,{bypassHttpCache:o});if(d!==this.sequenceToken)return;if(m){const r=await ps(Nt(m.buffer),this.studioRate);if(r==="played"||r==="aborted"||d!==this.sequenceToken)return}}if(d!==this.sequenceToken)return;Rt(a,{bypassHttpCache:o});const u=await this.playSrcViaHtmlAudio(a,d);if(u==="played"||u==="aborted"||d!==this.sequenceToken)return;const p=await Rt(a,{bypassHttpCache:o});if(d!==this.sequenceToken)return;if(p){const m=await this.playBufferViaWebAudio(p.buffer,d);if(m==="played"||m==="aborted"||d!==this.sequenceToken)return}return n?this.speakWithBrowserTts(e,t,d):void 0}if(n)return this.speakWithBrowserTts(e,t,d)}}speakWithBrowserTts(e,t,a){return a!==this.sequenceToken||!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(d=>{let n=!1;const o=()=>{n||(n=!0,this.activeCleanup===o&&(this.activeCleanup=null),d())};this.activeCleanup=o;try{window.speechSynthesis.cancel();const l=e.replace(/___/g," ").trim(),u=new SpeechSynthesisUtterance(l);u.lang="ar-SA",u.rate=this.fallbackTtsRate,u.pitch=t==="f"?1.08:.98;const m=window.speechSynthesis.getVoices().filter(r=>r.lang.toLowerCase().startsWith("ar"));m.length>0&&(u.voice=m[0]),u.onend=o,u.onerror=o,window.speechSynthesis.speak(u)}catch{o()}})}async playDialogSequence(e,t){this.stop(),Xe()!=="ios"&&this.unlockSharedAudioSync();const a=this.sequenceToken;for(const d of e){if(a!==this.sequenceToken||(t(d.id),await this.playSingleInternal(d.ar_vocalized,d.voice,d.audio_url,a,!0),a!==this.sequenceToken))break;await new Promise(n=>{let o=!1;const l=()=>{o||(o=!0,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.activeCleanup===l&&(this.activeCleanup=null),n())};this.activeCleanup=l,this.stopTimer=window.setTimeout(l,300)})}a===this.sequenceToken&&t(null)}}const Q=new Za;class na{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;await Js(!1),this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=t=>{t.data&&t.data.size>0&&this.chunks.push(t.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,t)=>{const a=this.mediaRecorder;if(!a){t(new Error("Запись не была запущена"));return}a.onstop=async()=>{const d=a.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const n=new Blob(this.chunks,{type:d}),o=await ei(n,24e3),l=URL.createObjectURL(o.blob);e({blob:o.blob,url:l,durationSec:o.durationSec})}catch(n){t(n)}},a.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function ei(i,e){const t=await i.arrayBuffer(),a=window.AudioContext||window.webkitAudioContext,d=new a;try{const n=await d.decodeAudioData(t.slice(0)),o=n.getChannelData(0),l=n.numberOfChannels>1?n.getChannelData(1):null,u=new Float32Array(n.length);for(let b=0;b<n.length;b++)u[b]=l?(o[b]+l[b])*.5:o[b];const p=n.sampleRate/e,m=Math.max(1,Math.round(u.length/p)),r=new Float32Array(m);for(let b=0;b<m;b++){const $=Math.min(u.length-1,Math.floor(b*p));r[b]=u[$]}const f=.012,c=Math.round(e*.08);let h=0,v=r.length-1;for(;h<v&&Math.abs(r[h])<f;)h++;for(;v>h&&Math.abs(r[v])<f;)v--;h=Math.max(0,h-c),v=Math.min(r.length-1,v+c);const w=v>h+400?r.subarray(h,v+1):r;let y=0;for(let b=0;b<w.length;b++){const $=Math.abs(w[b]);$>y&&(y=$)}const q=y>.02?Math.min(3.2,.89/y):1,S=ti(w,e,q);return{blob:new Blob([S],{type:"audio/wav"}),durationSec:Number((w.length/e).toFixed(2))}}finally{await d.close().catch(()=>{})}}function ti(i,e,t){const a=i.length*2,d=new ArrayBuffer(44+a),n=new DataView(d),o=(u,p)=>{for(let m=0;m<p.length;m++)n.setUint8(u+m,p.charCodeAt(m))};o(0,"RIFF"),n.setUint32(4,36+a,!0),o(8,"WAVE"),o(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,e,!0),n.setUint32(28,e*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),o(36,"data"),n.setUint32(40,a,!0);let l=44;for(let u=0;u<i.length;u++){const p=Math.max(-1,Math.min(1,i[u]*t));n.setInt16(l,p<0?p*32768:p*32767,!0),l+=2}return d}const si=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],ws={3:8,5:12,7:15,10:20},ut=20,ai={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function ii(i,e){const t=Math.abs(i)%10,a=Math.abs(i)%100;return t===1&&a!==11?e[0]:t>=2&&t<=4&&(a<10||a>=20)?e[1]:e[2]}function Zt(i="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:i})}catch{return new Date().toISOString().slice(0,10)}}const la="arabic_room_fav_words_v1";function st(){try{const i=localStorage.getItem(la);return i?new Set(JSON.parse(i)):new Set}catch{return new Set}}function ra(i){try{localStorage.setItem(la,JSON.stringify([...i]))}catch{}}async function es(i,e,t){const a=!t,d=st();return a?d.add(e):d.delete(e),ra(d),i&&(a?await x.from("favorite_words").upsert({student_id:i,word_id:e}):await x.from("favorite_words").delete().eq("student_id",i).eq("word_id",e)),a}async function Ht(i,e="Europe/Moscow",t=null){const a=Zt(e),d=P.prefs.lang,n=`srs_snap_v2:${i||"anon"}:${d}`,o=l=>({words:l.words,totalProgramWords:l.totalProgramWords,progressMap:new Map(l.progressEntries),favorites:new Set(l.favorites),todayStr:a,todayLog:l.todayStr===a?l.todayLog:null,todayTraining:l.todayStr===a?l.todayTraining:null,history:l.history});if(!ie()){const l=await we(n);return l?o(l):{words:[],totalProgramWords:0,progressMap:new Map,favorites:st(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}try{const[l,u,p,m,r,f,c]=await Promise.all([Ke(()=>x.from("words").select("*").eq("status","published").order("id")),Ke(()=>x.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort").order("word_id")),x.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number"),x.from("chapters").select("id, module_id").eq("status","published"),x.from("modules").select("id, level_id").eq("status","published"),x.from("levels").select("id").eq("status","published"),d!=="ru"?Ke(()=>x.from("translations").select("entity_id, field, text").eq("entity_type","word").eq("lang",d).eq("status","published").in("field",["ru","text"]).order("id")):Promise.resolve({data:[],error:null})]);if(l.error)throw l.error;const h=new Map;for(const D of c.data??[])D.text&&(D.field==="text"||D.field==="ru")&&h.set(D.entity_id,D.text);const v=new Map((l.data??[]).map(D=>[D.id,h.has(String(D.id))?{...D,ru:h.get(String(D.id))}:D])),w=new Set((f.data??[]).map(D=>D.id)),y=new Set((r.data??[]).filter(D=>w.has(D.level_id)).map(D=>D.id)),q=new Set((m.data??[]).filter(D=>y.has(D.module_id)).map(D=>D.id)),S=(p.data??[]).filter(D=>q.has(D.chapter_id)),b=new Set(S.map(D=>D.id)),$=[],R=new Set,T=new Map;S.forEach((D,K)=>T.set(D.id,K));const C=(u.data??[]).filter(D=>b.has(D.lesson_id)).sort((D,K)=>(T.get(D.lesson_id)??9999)-(T.get(K.lesson_id)??9999)||D.sort-K.sort);for(const D of C){const K=v.get(D.word_id);K&&!R.has(K.id)&&(R.add(K.id),$.push(K))}const B=$.length,j=ts();if(!i){const D=new Map;for(const I of j)D.set(I,{student_id:"guest",word_id:I,stage:1,known:!1,mistakes:0,lapses:0,interval_days:1,first_seen:a,next_review:null,last_rating:2,learned_at:a,updated_at:a});return{words:t?$.filter(I=>t.has(I.id)||j.has(I.id)):$,totalProgramWords:B,progressMap:D,favorites:st(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}const[N,_,k,E,A]=await Promise.all([Ke(()=>x.from("word_progress").select("*").eq("student_id",i).order("word_id")),Ke(()=>x.from("favorite_words").select("word_id").eq("student_id",i).order("word_id")),x.from("daily_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),x.from("training_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),x.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",i).order("reviewed_at",{ascending:!1}).limit(40)]),G=new Map((N.data??[]).map(D=>[D.word_id,D])),re=new Set((_.data??[]).map(D=>D.word_id));ra(re);const Y=t?$.filter(D=>{if(t.has(D.id))return!0;const K=G.get(D.id);return!!(K&&(K.stage>0||K.known))}):$,z={words:Y,totalProgramWords:B,progressMap:G,favorites:re,todayStr:a,todayLog:k.data??null,todayTraining:E.data??null,history:A.data??[]};return lt(n,{words:Y,totalProgramWords:B,progressEntries:[...G.entries()],favorites:[...re],todayStr:a,todayLog:z.todayLog,todayTraining:z.todayTraining,history:z.history}),z}catch(l){const u=await we(n);if(u)return o(u);throw l}}function $s(i){return!!(i&&(i.stage>0||i.known))}function at(i){return!!(i&&(i.stage>=3||i.known))}function ni(i){return!!(i&&i.stage>=3)}function $t(i){return!!(i&&i.stage>0&&(i.mistakes>=2||i.lapses>=1))}function Je(i,e,t,a=999){return i.filter(d=>{const n=e.get(d.id);return!!(n&&n.stage>0&&n.next_review&&n.next_review<=t)}).sort((d,n)=>{const o=e.get(d.id),l=e.get(n.id),u=(o.next_review||"").localeCompare(l.next_review||"");return u!==0?u:(l.mistakes||0)-(o.mistakes||0)}).slice(0,a)}function pt(i,e,t,a=[]){const d=new Set(a),n=new Set;for(const l of i)$s(e.get(l.id))&&n.add(`${l.ar_plain}|${l.ru}`);const o=[];for(const l of i){if(o.length>=t)break;if(d.has(l.id)||$s(e.get(l.id)))continue;const u=`${l.ar_plain}|${l.ru}`;n.has(u)||(n.add(u),o.push(l))}return o}function zt(i,e){return pt(i,e,99999).length}function xs(i,e){return e>ut?Math.max(3,Math.ceil(i/2)):i}function Wt(i,e){const t=[];return i.length>0&&t.push("intro","speak","practice"),e.length>0&&t.push("review"),i.length>0&&t.push("final"),t}function ks(i){const{words:e,progressMap:t,todayStr:a,todayLog:d}=i,n=new Set(d?.review_ids??[]),o=[],l=new Set,u=m=>{o.length>=10||l.has(m.id)||(l.add(m.id),o.push(m))},p=!!d?.completed_at;for(const m of e){const r=t.get(m.id);if(!r||r.stage<=0||r.first_seen!==a)continue;const f=r.learned_at?Date.now()-Date.parse(r.learned_at):0;(p||f>=4*3600*1e3)&&u(m)}for(const m of Je(e,t,a,30))n.has(m.id)||u(m);for(const m of e)$t(t.get(m.id))&&u(m);for(const m of e)i.favorites.has(m.id)&&(t.get(m.id)?.stage??0)>0&&u(m);return o}async function li(i){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:i}}});return}try{const{error:e}=await x.rpc("set_daily_goal",{g:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"set_daily_goal",args:{g:i}}})}}async function ri(i,e){const{data:t,error:a}=await x.rpc("start_day",{p_new:i,p_review:e});if(a)throw a;return t}async function oi(i){const{data:e,error:t}=await x.rpc("day_step",{p_step:i});if(t)throw t;return e}async function di(i){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:i}}});return}try{const{error:e}=await x.rpc("mark_word_known",{p_word_id:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"mark_word_known",args:{p_word_id:i}}})}}async function Pt(i){if(i.length){if(!ie()){await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:i}}});return}try{const{error:e}=await x.rpc("record_words",{items:i});if(e)throw e}catch{await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"record_words",args:{items:i}}})}}}async function ci(i){if(!ie())return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:i}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:i};try{const{data:e,error:t}=await x.rpc("complete_day",{p_accuracy:i});if(t)throw t;return e}catch{return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_day",args:{p_accuracy:i}}}),{day_date:new Date().toISOString().slice(0,10),completed_at:new Date().toISOString(),accuracy_pct:i}}}async function ui(i,e){if(!ie())return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:i,p_accuracy:e}}}),{words_count:i,accuracy_pct:e};try{const{data:t,error:a}=await x.rpc("complete_training",{p_words:i,p_accuracy:e});if(a)throw a;return t}catch{return await _e({kind:"rpc",createdAt:Date.now(),payload:{fn:"complete_training",args:{p_words:i,p_accuracy:e}}}),{words_count:i,accuracy_pct:e}}}function Ce(i){const e=[...i];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function pi(i,e,t){const a=t==="ar"?i.ar_vocalized:i.ru,d=Ce(e.filter(l=>l.id!==i.id).map(l=>t==="ar"?l.ar_vocalized:l.ru).filter(l=>l&&l!==a)),n=[];for(const l of d)if(n.includes(l)||n.push(l),n.length>=3)break;const o=Ce([a,...n]);return{options:o,correctIdx:o.indexOf(a)}}function Qe(i,e,t){const a=i==="listen"&&!e.audio_url?"ar2ru":i,{options:d,correctIdx:n}=pi(e,t,a==="ru2ar"?"ar":"ru");return{kind:a,word:e,options:d,correctIdx:n}}class mi{recorder=new na;clip=null;openDailyNorm(e){this.close();const t=this.createBackdrop(),a=new Map(e.allWords.map(v=>[v.id,v]));let d={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},n=d.accuracy??null;const o=v=>v.map(w=>a.get(w)).filter(w=>!!w),l=()=>{const v=Wt(d.new_ids,d.review_ids),w=v.find(S=>!d.steps[S]);if(!w){h();return}const y=v.indexOf(w)+1,q=v.length;if(w==="intro")f("intro",y,q);else if(w==="speak")f("speak",y,q);else if(w==="practice"){const S=o(d.new_ids),b=Ce(S).map((R,T)=>Qe(T%2===0?"listen":"ar2ru",R,e.allWords)),$=Ce(S).map(R=>Qe("ru2ar",R,e.allWords));b.length>1&&$[0]?.word.id===b[b.length-1]?.word.id&&$.push($.shift()),c("practice",[...b,...$],y,q,!1)}else if(w==="review"){const S=o(d.review_ids),b=["ar2ru","ru2ar","listen"],$=Ce(S).map((R,T)=>Qe(b[T%3],R,e.allWords));c("review",$,y,q,!0)}else{const S=o(d.new_ids),b=Ce(S).map($=>Qe("ru2ar",$,e.allWords));c("final",b,y,q,!1)}},u=async v=>{e.extraMode?d.steps[v]=!0:d=await oi(v)},p=(v,w,y)=>{const q=Math.round((v-1)/Math.max(1,w)*100);return`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="${s(m("modal_close"))}">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${q}%"></i></div>
          <span class="small muted" style="font-weight:700">${v}/${w} · ${s(y)}</span>
        </div>
      `},m=v=>L(P.prefs.lang,v),r=v=>m(v==="intro"?"srs_step_intro":v==="speak"?"srs_step_speak":v==="practice"?"srs_step_practice":v==="review"?"srs_step_review":"srs_step_final"),f=(v,w,y)=>{let q=0;const S=()=>{const b=o(d.new_ids);if(q>=b.length){u(v).then(l);return}const $=b[q];this.clearClip(),t.innerHTML=`
          <div class="card srs-modal">
            ${p(w,y,r(v))}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${s(m(v==="intro"?"quiz_new_word":"quiz_pron_word"))} ${q+1} / ${b.length}
            </div>

            <div class="ar srs-big-word">${s(ae($.ar_vocalized,e.harakatMode))}</div>
            ${$.transcription?`<div class="small muted" style="text-align:center">[${s(Lt($.transcription,P.prefs.lang))}]</div>`:""}
            <div class="srs-word-ru">${s($.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="${s(m("les_listen"))}">
                ${oe}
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
                ${s(q+1<b.length?m("quiz_next"):m(v==="intro"?"quiz_to_speak":"quiz_to_practice"))}
              </button>
              ${v==="intro"&&!e.extraMode&&b.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       ${s(m("quiz_know_already"))}
                     </button>`:""}
            </div>
          </div>
        `,t.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),t.querySelector("#srs-say-word")?.addEventListener("click",()=>{Q.speakArabic($.ar_vocalized,"m",$.audio_url)}),v==="intro"&&Q.speakArabic($.ar_vocalized,"m",$.audio_url);const R=t.querySelector("#srs-rec-btn");R?.addEventListener("click",async()=>{if(this.recorder.isRecording){R.disabled=!0,R.textContent=m("quiz_rec_processing");try{this.clip=await this.recorder.stop();const T=t.querySelector("#srs-rec-slot");T&&this.clip&&(T.innerHTML=`<audio controls autoplay src="${s(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}R.disabled=!1,R.textContent=m("quiz_rec_again");return}try{Q.stop(),await this.recorder.start(),R.textContent=m("quiz_rec_stop")}catch{R.textContent=m("quiz_rec_no_mic")}}),t.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{jt([$.id]),await di($.id),d.new_ids=d.new_ids.filter(T=>T!==$.id),S()}),t.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),q++,S()})};S()},c=(v,w,y,q,S)=>{this.mountQuizLoop({backdrop:t,questions:w,harakatMode:e.harakatMode,headerHtml:b=>p(y,q,`${r(v)} (${b+1}/${w.length})`),askSelfRating:S,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(b,$)=>{t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${s(m("quiz_saving"))}</p></div>`;const R=b.size,T=[...b.values()].filter(Boolean).length;if(v==="review"){const M=[...b.entries()].map(([C,B])=>({id:C,ok:B,r:B?$.get(C)??2:0}));await Pt(M)}else if(v==="final"){n=R>0?Math.round(T/R*100):100;const M=[...b.entries()].map(([C,B])=>({id:C,ok:B,new:!0}));await Pt(M)}await u(v),l()}})},h=async()=>{t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${s(m("srs_finishing_day"))}</p></div>`,jt([...d.new_ids,...d.review_ids]);let v=e.currentStreak;!e.extraMode&&!d.completed_at&&(d=await ci(n??100),v=Math.max(1,e.currentStreak||1));const w=o(d.new_ids);t.innerHTML=`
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
                  <span class="ar" style="font-size:25px;color:var(--brand)">${s(ae(y.ar_vocalized,e.harakatMode))}</span>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="list-stack" style="margin-top:18px">
            ${e.onStartExtra?`<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">${s(m("srs_extra_3"))}</button>`:""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">${s(m("set_done"))}</button>
          </div>
        </div>
      `,t.querySelectorAll("[data-done-say]").forEach(y=>{y.addEventListener("click",()=>{const q=a.get(Number(y.dataset.doneSay));q&&Q.speakArabic(q.ar_vocalized,"m",q.audio_url)})}),t.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),t.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};l()}openWorkout(e){this.close();const t=this.createBackdrop(),a=["ar2ru","ru2ar","listen"],d=e.allWords.length>=4?e.allWords:e.targetWords,n=Ce(e.targetWords).map((o,l)=>Qe(a[l%3],o,d));this.mountQuizLoop({backdrop:t,questions:n,harakatMode:e.harakatMode,headerHtml:o=>{const l=Math.round(o/Math.max(1,n.length)*100);return`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="${s(L(P.prefs.lang,"modal_close"))}">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${l}%"></i></div>
            <span class="small muted" style="font-weight:700">${o+1}/${n.length} · ${s(e.title)}</span>
          </div>
        `},askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(o,l)=>{const u=o.size,p=[...o.values()].filter(Boolean).length,m=u>0?Math.round(p/u*100):100,r=[...o.entries()].filter(([,c])=>c).map(([c])=>c);jt(r.length>0?r:[...o.keys()]);const f=c=>L(P.prefs.lang,c);if(e.studentSignedIn){t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${s(f("quiz_saving"))}</p></div>`;const c=[...o.entries()].map(([h,v])=>({id:h,ok:v,r:v?l.get(h)??2:0}));await Pt(c),e.isOfficialDailyTraining&&await ui(u,m)}t.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${s(e.title)} — ${s(f("quiz_done"))}</h2>
            <p class="muted" style="margin:0">${s(f("quiz_correct_of"))}: <b>${p}</b> / <b>${u}</b> · ${s(f("quiz_accuracy"))} <b>${m}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 XP</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">${s(f("set_done"))}</button>
          </div>
        `,t.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let t=0,a=null;const d=new Map,n=new Map,o=()=>{if(t>=e.questions.length){e.onComplete(d,n);return}const l=r=>L(P.prefs.lang,r),u=e.questions[t],p=a!==null,m=p&&a===u.correctIdx;e.backdrop.innerHTML=`
        <div class="card srs-modal">
          ${e.headerHtml(t)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${s(u.kind==="listen"?l("quiz_listen_pick"):u.kind==="ar2ru"?l("quiz_pick_tr"):l("quiz_how_ar"))}
          </div>

          ${u.kind==="listen"?`<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${oe}</button>
                 </div>`:u.kind==="ar2ru"?`<div class="ar srs-big-word">${s(ae(u.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${oe} ${s(l("les_listen"))}</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${s(u.word.ru)}</div>`}

          <div class="options-grid">
            ${u.options.map((r,f)=>{let c="opt-btn";p&&(f===u.correctIdx?c+=" correct":f===a&&(c+=" wrong"));const h=Me(r,e.harakatMode,24);return`
                  <button type="button" class="${c}" data-srs-opt="${f}" ${p?"disabled":""}>
                    ${h}
                  </button>
                `}).join("")}
          </div>

          ${p?e.askSelfRating&&m?`
                <div style="margin-top:16px;text-align:center">
                  <p class="small muted" style="margin:0 0 8px">
                    ${s(l("quiz_rate_prompt"))}
                  </p>
                  <div class="srs-rate-row">
                    <button type="button" class="btn outline sm" data-srs-rate="1">${s(l("quiz_rate_hard"))}</button>
                    <button type="button" class="btn sm" data-srs-rate="2">${s(l("quiz_rate_ok"))}</button>
                    <button type="button" class="btn gold sm" data-srs-rate="3">${s(l("quiz_rate_easy"))}</button>
                  </div>
                </div>
              `:`
                <div class="ex-footer">
                  <button type="button" class="btn" id="srs-q-next" style="width:100%">${s(l("quiz_next"))}</button>
                </div>
              `:""}
        </div>
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{Q.speakArabic(u.word.ar_vocalized,"m",u.word.audio_url)}),!p&&u.kind==="listen"&&Q.speakArabic(u.word.ar_vocalized,"m",u.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(r=>{r.addEventListener("click",()=>{a=Number(r.dataset.srsOpt);const f=a===u.correctIdx;d.has(u.word.id)?f||d.set(u.word.id,!1):d.set(u.word.id,f),Q.speakArabic(u.word.ar_vocalized,"m",u.word.audio_url),o()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(r=>{r.addEventListener("click",()=>{n.set(u.word.id,Number(r.dataset.srsRate)),a=null,t++,o()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{a=null,t++,o()})};o()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),Q.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const Ye=new mi,he=75,hi=.7,oa="arabic_room_local_practiced_words_v1",da="arabic_room_local_passed_exams_v1",ca="ar_placement_level_num";function ts(){try{const i=localStorage.getItem(oa);return i?new Set(JSON.parse(i).filter(e=>typeof e=="number")):new Set}catch{return new Set}}function jt(i){try{const e=ts();for(const t of i)typeof t=="number"&&t>0&&e.add(t);localStorage.setItem(oa,JSON.stringify([...e]))}catch{}}function ua(){try{const i=localStorage.getItem(da);return i?new Set(JSON.parse(i).filter(Boolean)):new Set}catch{return new Set}}function fi(i){if(i)try{const e=ua();e.add(i),localStorage.setItem(da,JSON.stringify([...e]))}catch{}}function gi(){try{const i=localStorage.getItem(ca);if(i===null||i==="")return null;const e=Number(i);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function Ss(i){try{localStorage.setItem(ca,String(i))}catch{}}async function it(i,e,t){const a=t?.role==="admin"||t?.role==="teacher",d=Xt(),n=new Map;for(const[k,E]of Object.entries(d)){const A=Number(k);Number.isFinite(A)&&n.set(A,{bestScore:E.best_score??0,golden:!!E.golden})}const o=ts(),l=ua();let u={exams:[],lp:[],wp:[],att:[]};const p=`prog_snap:${e||"anon"}`;if(ie())try{const[k,E,A,G]=await Promise.all([x.from("exams").select("id, scope, title, level_id, module_id, chapter_id, status").eq("status","published"),e?x.from("lesson_progress").select("lesson_id, best_score, golden").eq("student_id",e):Promise.resolve({data:[]}),e?x.from("word_progress").select("word_id, stage, known").eq("student_id",e):Promise.resolve({data:[]}),e?x.from("exam_attempts").select("exam_id, passed").eq("student_id",e).eq("passed",!0):Promise.resolve({data:[]})]);u={exams:k.data??[],lp:E.data??[],wp:A.data??[],att:G.data??[]},lt(p,u)}catch{u=await we(p)??u}else u=await we(p)??u;const m={data:u.exams};for(const k of u.lp){const E=n.get(k.lesson_id);n.set(k.lesson_id,{bestScore:Math.max(E?.bestScore??0,k.best_score??0),golden:!!(E?.golden||k.golden)})}for(const k of u.wp)(k.stage>0||k.known)&&o.add(k.word_id);for(const k of u.att)k.passed&&l.add(k.exam_id);const r=new Map,f=new Map,c=new Map,h=new Map,v=new Set,w=new Set,y=new Set,q=new Set,S=new Set(o);if(!i)return{bypassLocks:a,levels:r,modules:f,chapters:c,lessons:h,unlockedLevelIds:v,unlockedModuleIds:w,unlockedChapterIds:y,unlockedLessonIds:q,unlockedWordIds:S,practicedWordIds:o,passedExamIds:l,isExamUnlocked:()=>({unlocked:!0,reason:null})};const b=P.prefs.lang,$=k=>L(b,k);let R=m.data??[];if(b!=="ru"&&R.length>0){const{data:k}=await x.from("translations").select("entity_id, text").eq("entity_type","exam").eq("field","title").eq("lang",b).eq("status","published").in("entity_id",R.map(E=>E.id));if(k?.length){const E=new Map;for(const A of k)A.text&&E.set(A.entity_id,A.text);R=R.map(A=>({...A,title:E.get(A.id)??A.title}))}}const T=new Map,M=new Map,C=new Map;for(const k of R)k.scope==="chapter"&&k.chapter_id!==null&&!T.has(k.chapter_id)?T.set(k.chapter_id,k):k.scope==="module"&&k.module_id!==null&&!M.has(k.module_id)?M.set(k.module_id,k):k.scope==="level"&&k.level_id!==null&&!C.has(k.level_id)&&C.set(k.level_id,k);const B=new Map;for(const k of i.lessonWordLinks){const E=B.get(k.lesson_id)??[];E.push(k.word_id),B.set(k.lesson_id,E)}let j=null;if(t?.current_level_id){const k=i.levels.find(E=>E.id===t.current_level_id);k&&(j=k.number)}if(j===null){const k=gi();k!==null&&(j=k)}const N=[...i.levels];for(let k=0;k<N.length;k++){const E=N[k],A=j!==null&&E.number<j;let G=a||k===0||j!==null&&E.number<=j,re=null;if(!G&&k>0){const Z=N[k-1];r.get(Z.id)?.completed?G=!0:re=$("gate_open_after").replace("{name}",Z.title)}const Y=i.modules.filter(Z=>Z.level_id===E.id);let z=0;for(let Z=0;Z<Y.length;Z++){const te=Y[Z];let ne=a||A,H=null;if(!ne)if(!G)ne=!1,H=re;else if(Z===0)ne=!0;else{const X=Y[Z-1],se=f.get(X.id);se?.completed?ne=!0:se&&!se.chaptersOk?H=$("gate_open_after").replace("{name}",`${X.title} (${se.chaptersCompleted}/${se.chaptersTotal})`):H=$("gate_open_after").replace("{name}",X.title)}const xe=i.chapters.filter(X=>X.module_id===te.id);let fe=0;for(let X=0;X<xe.length;X++){const se=xe[X];let le=a||A,be=null;if(!le)if(!ne)le=!1,be=H;else if(X===0)le=!0;else{const ge=xe[X-1],ce=c.get(ge.id);if(ce?.completed)le=!0;else if(ce){const Ie=[];ce.lessonsOk||Ie.push(`${$("gate_ch_lessons")} ≥ ${he}% (${ce.lessonsPassed}/${ce.lessonsTotal})`),ce.wordsOk||Ie.push(`${$("gate_ch_words")} 70% (${ce.wordsPracticed}/${ce.wordsRequired})`),!ce.examPassed&&ce.chapterExamId&&Ie.push(`${$("gate_ch_exam")} ≥ 80%`),be=`${ge.title}: ${Ie.join(" · ")}.`}}const $e=i.lessons.filter(ge=>ge.chapter_id===se.id);let ye=0;const Ve=new Set;for(let ge=0;ge<$e.length;ge++){const ce=$e[ge],Ie=B.get(ce.id)??[];for(const De of Ie)Ve.add(De);const ds=n.get(ce.id),cs=ds?.bestScore??0,Aa=!!ds?.golden,us=A||cs>=he;us&&ye++;let Ae=a||A,Ct=null;if(!Ae)if(!le)Ae=!1,Ct=be;else if(ge===0)Ae=!0;else{const De=$e[ge-1];h.get(De.id)?.passed?Ae=!0:Ct=$("gate_pass_lesson").replace("{name}",De.title).replace("{pct}",String(he))}if(Ae){q.add(ce.id);for(const De of Ie)S.add(De)}h.set(ce.id,{lessonId:ce.id,chapterId:se.id,unlocked:Ae,lockReason:Ae?null:Ct,passed:us,golden:Aa,bestScore:cs})}const ue=[...Ve],ns=ue.filter(ge=>!o.has(ge)),qe=ue.length,It=A?qe:qe-ns.length,ls=Math.ceil(qe*hi),qa=qe>0?Math.round(It/qe*100):100,At=A||qe===0||It>=ls,Tt=$e.length,Mt=A||Tt===0||ye>=Tt,ot=T.get(se.id)??null,Ia=Mt&&At,rs=A||!ot||l.has(ot.id),os=Mt&&At&&rs;le&&y.add(se.id),os&&fe++,c.set(se.id,{chapterId:se.id,moduleId:te.id,unlocked:le,lockReason:le?null:be,lessonsPassed:ye,lessonsTotal:Tt,lessonsOk:Mt,wordIds:ue,unpracticedWordIds:ns,wordsPracticed:It,wordsRequired:ls,wordsTotal:qe,wordsPct:qa,wordsOk:At,chapterExamId:ot?.id??null,chapterExamTitle:ot?.title??null,examReady:Ia,examPassed:rs,completed:os})}const ve=xe.length,je=A||ve>0&&fe>=ve,Oe=M.get(te.id)??null,rt=je,O=A||!Oe||l.has(Oe.id),F=je&&O;ne&&w.add(te.id),F&&z++,f.set(te.id,{moduleId:te.id,levelId:E.id,unlocked:ne,lockReason:ne?null:H,chaptersCompleted:fe,chaptersTotal:ve,chaptersOk:je,moduleExamId:Oe?.id??null,moduleExamTitle:Oe?.title??null,examReady:rt,examPassed:O,completed:F})}const D=Y.length,K=A||D>0&&z>=D,I=C.get(E.id)??null,U=K,V=A||!I||l.has(I.id),W=K&&V;G&&v.add(E.id),r.set(E.id,{levelId:E.id,levelNumber:E.number,unlocked:G,lockReason:G?null:re,modulesCompleted:z,modulesTotal:D,modulesOk:K,levelExamId:I?.id??null,levelExamTitle:I?.title??null,examReady:U,examPassed:V,completed:W})}return{bypassLocks:a,levels:r,modules:f,chapters:c,lessons:h,unlockedLevelIds:v,unlockedModuleIds:w,unlockedChapterIds:y,unlockedLessonIds:q,unlockedWordIds:S,practicedWordIds:o,passedExamIds:l,isExamUnlocked:k=>{if(a||k.scope==="placement"||k.scope==="group_custom")return{unlocked:!0,reason:null};if(l.has(k.id))return{unlocked:!0,reason:null};if(k.scope==="chapter"&&k.chapter_id!==null){const E=c.get(k.chapter_id);if(!E)return{unlocked:!0,reason:null};if(!E.unlocked)return{unlocked:!1,reason:$("gate_reach_ch")};if(!E.lessonsOk||!E.wordsOk){const A=[];return E.lessonsOk||A.push(`${$("gate_ch_lessons")} ≥ ${he}% (${E.lessonsPassed}/${E.lessonsTotal})`),E.wordsOk||A.push(`${$("gate_ch_words")} 70% (${E.wordsPracticed}/${E.wordsRequired})`),{unlocked:!1,reason:A.join(" · ")}}return{unlocked:!0,reason:null}}if(k.scope==="module"&&k.module_id!==null){const E=f.get(k.module_id);return E?E.unlocked?E.chaptersOk?{unlocked:!0,reason:null}:{unlocked:!1,reason:`${$("gate_ch_lessons")} (${E.chaptersCompleted}/${E.chaptersTotal})`}:{unlocked:!1,reason:$("gate_reach_mod")}:{unlocked:!0,reason:null}}if(k.scope==="level"&&k.level_id!==null){const E=r.get(k.level_id);return E?!E.unlocked||!E.modulesOk?{unlocked:!1,reason:$("gate_complete_mods").replace("{done}",String(E.modulesCompleted)).replace("{tot}",String(E.modulesTotal))}:{unlocked:!0,reason:null}:{unlocked:!0,reason:null}}return{unlocked:!0,reason:null}}}}async function Ls(i){const e=[...new Set([...i.targetWordIds,...i.fallbackAllWordIds??[]])];if(e.length===0)return;const{data:t}=await x.from("words").select("*").in("id",e).eq("status","published"),a=t??[];if(a.length===0)return;const d=new Map(a.map(o=>[o.id,o])),n=i.targetWordIds.map(o=>d.get(o)).filter(o=>!!o).slice(0,14);n.length!==0&&Ye.openWorkout({title:i.title,targetWords:n,allWords:a.length>=4?a:n,harakatMode:i.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:i.studentSignedIn,onFinished:i.onFinished})}const Ue={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",grammar:"📘 Грамматика (выбор и пропуски)",translate:"🌍 Перевод предложений (русский → арабский)",ar2ru:"📖 Словарь (арабский → русский и пары)",reading:"📄 Чтение и понимание текста",listen_pick:"🎧 Аудирование (Уровни 0–2)",build_sentence:"🧱 Сборка предложений (Уровни 0–2)",ru2ar:"🌍 Перевод (русский → арабский)",cards:"🧩 Интерактивный тест по уроку (микс)"},vi=["written","mix","grammar","translate","ar2ru","reading","listen_pick","build_sentence"];function mt(i){return i==="male"?"Мужская группа":i==="female"?"Женская группа":"Общая группа"}async function pa(i,e){let t=x.from("groups").select("*").order("created_at",{ascending:!1});e||(t=t.eq("teacher_id",i));const{data:a,error:d}=await t;if(d)throw d;return a??[]}async function bi(i){const{data:e,error:t}=await x.from("groups").insert({teacher_id:i.teacherId,name:i.name.trim(),section:i.section,current_level_id:i.currentLevelId}).select("*").single();if(t)throw t;return e}async function Es(i,e){const{error:t}=await x.from("groups").update(e).eq("id",i);if(t)throw t;e.name&&await x.from("chat_rooms").update({title:e.name.trim()}).eq("group_id",i)}async function yi(i){const{error:e}=await x.from("groups").delete().eq("id",i);if(e)throw e}async function _i(i){const{data:e,error:t}=await x.rpc("regenerate_group_invite_code",{p_group_id:i});if(t)throw t;return String(e||"")}async function wi(i,e){const{error:t}=await x.from("group_members").delete().eq("group_id",i).eq("student_id",e);if(t)throw t}async function ma(i,e){const{error:t}=await x.rpc("teacher_set_student_level",{p_student_id:i,p_level_id:e});if(t)throw t}async function $i(i,e){const{data:t,error:a}=await x.rpc("teacher_set_group_students_level",{p_group_id:i,p_level_id:e});if(a)throw a;return Number(t??0)}async function xi(i,e){const{data:t,error:a}=await x.rpc("teacher_rename_student",{p_student_id:i,p_full_name:e});if(a)throw a;return String(t??e)}async function ki(i,e,t){const{error:a}=await x.rpc("teacher_transfer_student_group",{p_student_id:i,p_from_group_id:e,p_to_group_id:t});if(a)throw a}async function Ut(i){const{data:e,error:t}=await x.rpc("get_group_gradebook",{p_group_id:i});if(t)throw t;return Array.isArray(e)?e:[]}async function Si(i){const{data:e,error:t}=await x.from("assignments").select("*").eq("group_id",i).order("created_at",{ascending:!1});if(t)throw t;return e??[]}async function Li(i){const{data:e,error:t}=await x.rpc("create_group_assignment",{p_group_id:i.groupId,p_lesson_id:i.lessonId,p_title:i.title,p_type:i.type,p_question_count:i.questionCount,p_instructions:i.instructions||null,p_due_date:i.dueDate||null,p_ref_body:i.refBody||null,p_notify:i.notify,p_lesson_ids:i.lessonIds&&i.lessonIds.length>0?i.lessonIds:null});if(t)throw t;return e}async function Ei(i){const{error:e}=await x.from("assignments").delete().eq("id",i);if(e)throw e}async function qi(i){const[e,t]=await Promise.all([x.from("submissions").select("*, profiles(full_name)").eq("assignment_id",i).order("submitted_at",{ascending:!1}),x.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",i).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(t.error)throw t.error;return{quiz:e.data??[],written:t.data??[]}}async function Ii(i){const{data:e,error:t}=await x.rpc("review_written_homework",{p_submission_id:i.submissionId,p_status:i.status,p_comment:i.comment});if(t)throw t;return e}async function Ai(i,e){const{error:t}=await x.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",i);if(t)throw t}async function ha(i){if(!i.length)return[];const e=[];for(const t of i){const{data:a}=await x.storage.from("homework").createSignedUrl(t,3600);if(a?.signedUrl){const d=t.split("/");e.push({path:t,url:a.signedUrl,name:d[d.length-1]||"Файл"})}}return e}async function Ft(i){const{data:e,error:t}=await x.rpc("send_teacher_message",{p_title:i.title,p_body:i.body,p_audience:i.audience,p_audience_ref:i.audienceRef,p_assignment_id:null});if(t)throw t;return(async()=>{try{let a=[];if(i.audience==="student"&&i.audienceRef)a=[i.audienceRef];else if(i.audience==="group"&&i.audienceRef){const{data:d}=await x.from("group_members").select("student_id").eq("group_id",i.audienceRef);a=(d??[]).map(n=>n.student_id)}a.length>0&&await x.functions.invoke("send-push",{body:{student_ids:a,title:i.title,body:i.body,data:{target:"notifications",audience:i.audience}}})}catch{}})(),Number(e??0)}async function Ti(i){const{data:e,error:t}=await x.from("messages").select("*").eq("sender_id",i).order("created_at",{ascending:!1}).limit(25);if(t)throw t;return e??[]}async function Mi(i){const{data:e,error:t}=await x.from("group_members").select("group_id, groups(*)").eq("student_id",i);if(t)throw t;const a=[];for(const c of e??[])c.groups&&!c.groups.archived_at&&a.push(c.groups);if(!a.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const d=a.map(c=>c.id),[n,o,l,u]=await Promise.all([x.from("assignments").select("*").in("group_id",d).order("created_at",{ascending:!1}),x.from("submissions").select("*").eq("student_id",i),x.from("written_subs").select("*").eq("student_id",i),x.from("assignment_refs").select("assignment_id, body")]),p=n.data??[],m={};for(const c of o.data??[])m[c.assignment_id]=c;const r={};for(const c of l.data??[])r[c.assignment_id]=c;const f={};for(const c of u.data??[])c.body&&(f[c.assignment_id]=c.body);return{groups:a,assignments:p,quizSubs:m,writtenSubs:r,refs:f}}async function Ci(i){const{error:e}=await x.rpc("leave_group",{p_group_id:i});if(e)throw e}async function Ri(i){const{data:e,error:t}=await x.rpc("get_homework_questions",{p_assignment_id:i});if(t)throw t;return e??[]}async function Ni(i,e,t){const{data:a,error:d}=await x.rpc("submit_homework_quiz",{p_assignment_id:i,p_score:Math.round(e),p_answers:t??[]});if(d)throw d;return a}async function zi(i,e,t){const a=Array.from(t).slice(0,10),d=[];for(let n=0;n<a.length;n++){const o=a[n],l=o.name.replace(/[^a-zA-Z0-9._-]/g,"_"),u=`${i}/${e}/${Date.now()}_${n+1}_${l}`,{error:p}=await x.storage.from("homework").upload(u,o,{upsert:!0,contentType:o.type||"image/jpeg"});if(p)throw p;d.push(u)}return d}async function Pi(i){const{data:e,error:t}=await x.rpc("submit_written_homework",{p_assignment_id:i.assignmentId,p_note:i.note,p_files:i.files});if(t)throw t;return e}async function ji(i){const{data:e,error:t}=await x.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",i).order("message_id",{ascending:!1}).limit(30);if(t)throw t;const a=[];for(const d of e??[])d.messages&&a.push({message_id:d.message_id,read_at:d.read_at,title:d.messages.title,body:d.messages.body,audience_label:d.messages.audience_label,assignment_id:d.messages.assignment_id,created_at:d.messages.created_at});return a.sort((d,n)=>d.created_at<n.created_at?1:-1),a}async function Ot(i){await x.rpc("mark_message_read",{p_message_id:i})}async function Oi(){await x.rpc("mark_all_messages_read")}async function Di(i){const{error:e}=await x.rpc("delete_my_notification",{p_message_id:i});if(e)throw e}async function Bi(){const{error:i}=await x.rpc("clear_my_notifications");if(i)throw i}const Gt=[{id:"el:TL2AdQgi37ZHBi9kafrE",label:"Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)",gender:"m",sampleUrl:"./demo-el/mohammed_v4_r1.mp3"},{id:"el:BrKeRgI6Ivb2zWjD6qte",label:"Celil · ElevenLabs v4 (Ясир · классическая Фусха)",gender:"m",sampleUrl:"./demo-el/celil_v4_r1.mp3"},{id:"el:AaPQgKx5hTECmrEMhiZn",label:"Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)",gender:"m",sampleUrl:"./demo-el/mahmoud_v4_r1.mp3"},{id:"el:brtiSvnurnJNVsq4iW0N",label:"Farah · ElevenLabs v4 (Женский · Устаза Сальма)",gender:"f",sampleUrl:"./demo-el-f/farah_r7.mp3"},{id:"el:XqBsupHsDWDlQoYIcsuE",label:"Zagu · ElevenLabs v4 (Женский · Марьям)",gender:"f",sampleUrl:"./demo-el-f/zagu_r7.mp3"},{id:"el:AHbaqQt1RVWdzjGu18Q4",label:"Leen · ElevenLabs v4 (Женский · Амина)",gender:"f",sampleUrl:"./demo-el-f/leen_r7.mp3"},{id:"ar-SA-HamedNeural",label:"Хамед (Azure · Сауд. Аравия)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function Le(i){const{data:e}=await x.from("lessons").select("content_version").eq("id",i).maybeSingle();e&&await x.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",i)}async function qs(i){const e=String(i.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),t=`human/${i.targetKind}/${e}.${i.ext}`,a=await x.storage.from("audio").upload(t,i.fileOrBlob,{contentType:i.contentType,upsert:!0});if(a.error)throw a.error;const d=`${x.storage.from("audio").getPublicUrl(t).data.publicUrl}?v=${Date.now()}`;if(i.targetKind==="w"){const{error:n}=await x.from("words").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="we"){const{error:n}=await x.from("word_examples").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="l"){const{error:n}=await x.from("dialog_lines").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="ex"){const{error:n}=await x.from("exercises").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="source"){const{error:n}=await x.from("islamic_sources").update({audio_url:d}).eq("id",String(i.targetId));if(n)throw n}else if(i.targetKind==="alpha"&&i.lessonId&&i.alphaKey){const{data:n,error:o}=await x.from("lesson_sections").select("id, config").eq("lesson_id",i.lessonId).eq("kind","alphabet").maybeSingle();if(o)throw o;if(n){const l=n.config||{},u={...l.audio_map||{},[i.alphaKey]:d},{error:p}=await x.from("lesson_sections").update({config:{...l,audio_map:u}}).eq("id",n.id);if(p)throw p}}return i.lessonId&&await Le(i.lessonId),d}async function Vt(i){const{data:e,error:t}=await x.functions.invoke("tts",{body:i});if(t)throw new Error(t.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function Is(){const[i,e,t,a,d]=await Promise.all([x.from("levels").select("*").order("sort").order("number"),x.from("modules").select("*").order("sort").order("number"),x.from("chapters").select("*").order("sort").order("number"),x.from("lessons").select("*").order("sort").order("number"),x.from("characters").select("*").order("id")]);if(i.error)throw i.error;return{levels:i.data??[],modules:e.data??[],chapters:t.data??[],lessons:a.data??[],characters:d.data??[]}}async function Hi(){const[i,e]=await Promise.all([x.from("islamic_sources").select("*").order("created_at",{ascending:!1}),x.from("content_source_links").select("*").order("id",{ascending:!1})]);if(i.error)throw i.error;return{sources:i.data??[],links:e.data??[]}}async function Wi(){const[i,e]=await Promise.all([x.from("languages").select("*").order("sort"),x.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(i.error)throw i.error;return{languages:i.data??[],translations:e.data??[]}}async function Ui(){const[i,e,t,a,d,n,o,l]=await Promise.all([x.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),x.from("levels").select("id",{count:"exact",head:!0}),x.from("modules").select("id",{count:"exact",head:!0}),x.from("chapters").select("id",{count:"exact",head:!0}),x.from("lessons").select("id",{count:"exact",head:!0}),x.from("words").select("id",{count:"exact",head:!0}),x.from("exercises").select("id",{count:"exact",head:!0}),x.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:i.data??[],counts:{levels:e.count??0,modules:t.count??0,chapters:a.count??0,lessons:d.count??0,words:n.count??0,exercises:o.count??0,verifiedSources:l.count??0}}}async function Fi(i,e){const{error:t}=await x.from("profiles").update({role:e}).eq("id",i);if(t)throw t}const Gi=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat","listening_comprehension"]),Vi=new Set(["listening","speaking","reading","writing","grammar_vocab"]),Ki=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function Qi(i){const e=i.replace(/\r\n/g,`
`).split(`
`).map(o=>o.trim()).filter(o=>o.length>0);if(e.length<2)return[];const t=e[0],a=t.split(";").length>t.split(",").length?";":",",d=o=>{const l=[];let u="",p=!1;for(let m=0;m<o.length;m++){const r=o[m];r==='"'?p&&o[m+1]==='"'?(u+='"',m++):p=!p:r===a&&!p?(l.push(u.trim()),u=""):u+=r}return l.push(u.trim()),l},n=d(t).map(o=>o.replace(/^\uFEFF/,"").trim());return e.slice(1).map(o=>{const l=d(o),u={};return n.forEach((p,m)=>{p&&(u[p]=l[m]??"")}),u})}function Xi(i,e,t){let a=[];if(e==="json"){const o=JSON.parse(t);if(!Array.isArray(o))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");a=o}else if(a=Qi(t),!a.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const d=a.map((o,l)=>{const u=[],p=l+1;if(i==="words"){const v=String(o.ar_vocalized??o.ar??"").trim(),w=String(o.ru??"").trim(),y=String(o.part_of_speech??"").trim()||null,q=String(o.gender??"").trim()||null;return v?/[\u0600-\u06FF]/.test(v)||u.push("Поле ar_vocalized не содержит арабских букв"):u.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),w||u.push("Отсутствует русский перевод (ru)"),y&&!Ki.has(y)&&u.push(`Недопустимая часть речи: ${y}`),q&&q!=="m"&&q!=="f"&&u.push("Пол (gender) должен быть m, f или пустым"),{rowNum:p,valid:u.length===0,errors:u,summaryAr:v||"—",summaryRu:w||"—",normalized:{ar_vocalized:v,ru:w,transcription:String(o.transcription??"").trim()||null,part_of_speech:y,gender:q,plural_ar:String(o.plural_ar??"").trim()||null,root:String(o.root??"").trim()||null,grammar_notes:String(o.grammar_notes??"").trim()||null,tts_hint:String(o.tts_hint??"").trim()||null,status:o.status==="published"||o.status==="reviewed"?o.status:"published"}}}if(i==="dialog_lines"){const v=String(o.ar_vocalized??o.ar??"").trim(),w=String(o.ru??"").trim(),y=String(o.speaker_slot??"a").trim(),q=String(o.voice??"m").trim();return v||u.push("Отсутствует арабская реплика (ar_vocalized)"),w||u.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(y)||u.push("speaker_slot должен быть a, b, c или narrator"),q!=="m"&&q!=="f"&&u.push("voice должен быть m или f"),{rowNum:p,valid:u.length===0,errors:u,summaryAr:v||"—",summaryRu:w||"—",normalized:{speaker_slot:y,speaker_name_ar:String(o.speaker_name_ar??"").trim()||null,voice:q,ar_vocalized:v,ru:w,tts_hint:String(o.tts_hint??"").trim()||null,sort:Number(o.sort??p)}}}const m=String(o.type??"").trim(),r=String(o.skill??"grammar_vocab").trim(),f=String(o.prompt_ru??"").trim(),c=String(o.prompt_ar??"").trim()||null;let h={};if(Gi.has(m)||u.push(`Неизвестный тип упражнения: "${m}"`),Vi.has(r)||u.push(`Неизвестный навык (skill): "${r}"`),f||u.push("Отсутствует формулировка задания (prompt_ru)"),typeof o.payload=="object"&&o.payload!==null)h=o.payload;else if(typeof o.payload=="string"&&o.payload.trim())try{h=JSON.parse(o.payload)}catch{u.push("Поле payload содержит некорректный JSON")}else typeof o.options=="string"&&o.options.trim()&&(h={options:o.options.split("|").map(v=>v.trim()),correct:Number(o.correct??0)});return{rowNum:p,valid:u.length===0,errors:u,summaryAr:c||m,summaryRu:f||"—",normalized:{type:m,skill:r,prompt_ru:f,prompt_ar:c,payload:h,explanation:String(o.explanation??"").trim()||null,difficulty:Number(o.difficulty??1),status:"published",sort:Number(o.sort??p)}}}),n=d.filter(o=>o.valid).length;return{kind:i,total:d.length,validCount:n,errorCount:d.length-n,rows:d}}async function Ji(i,e,t){if(t.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const a=t.rows.map(o=>o.normalized);if(!a.length)return 0;if(t.kind==="words"){const{data:o,error:l}=await x.from("words").insert(a).select("id");if(l)throw l;const u=(o??[]).map((p,m)=>({lesson_id:i,word_id:p.id,is_new:!0,sort:m+1}));if(u.length){const{error:p}=await x.from("lesson_words").insert(u);if(p)throw p}return await Le(i),u.length}if(t.kind==="dialog_lines"){const o=a.map(u=>({...u,lesson_id:i,section_id:e})),{error:l}=await x.from("dialog_lines").insert(o);if(l)throw l;return await Le(i),o.length}const d=a.map(o=>({...o,lesson_id:i,section_id:e})),{error:n}=await x.from("exercises").insert(d);if(n)throw n;return await Le(i),d.length}function Ze(i){return i?i.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':i.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':i.includes("/el/")?'<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class Yi{recorder=new na;clip=null;timerHandle=null;elapsedSec=0;open(e,t){this.close();const a=document.createElement("div");a.className="studio-backdrop",a.id="arabic-room-audio-studio";let d=e.defaultGender==="f"?"el:brtiSvnurnJNVsq4iW0N":"el:TL2AdQgi37ZHBi9kafrE",n="-12%",o=e.currentTtsHint??"",l="",u=!1;const p=()=>{a.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${s(e.label)}</b>
              ${Ze(e.currentAudioUrl)}
            </div>
            <button type="button" class="btn outline sm" id="studio-close">✕ Закрыть</button>
          </div>

          <div class="studio-ar-preview">
            <div class="ar" style="font-size:28px">${s(e.arText)}</div>
            ${e.currentAudioUrl?`<button type="button" class="btn outline sm" id="studio-play-current">
                     ${oe} <span>Прослушать текущую запись</span>
                   </button>`:""}
          </div>

          ${l?`<div class="studio-status">${s(l)}</div>`:""}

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
                    value="${s(o)}"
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
                      ${Gt.map(h=>`<option value="${s(h.id)}" ${h.id===d?"selected":""}>${s(h.label)}</option>`).join("")}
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
      `,a.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),a.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&Q.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const m=a.querySelector("#studio-tts-hint");m?.addEventListener("input",()=>{o=m.value}),a.querySelector("#ins-ana")?.addEventListener("click",()=>{o=(o?o+" ":"")+"{ph:ˈʔa.na|أَنَا}",p()}),a.querySelector("#ins-break")?.addEventListener("click",()=>{o=o+"{br:240}",p()}),a.querySelector("#ins-clear")?.addEventListener("click",()=>{o="",p()});const r=a.querySelector("#studio-voice-sel");r?.addEventListener("change",()=>{d=r.value}),a.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const h=Gt.find(v=>v.id===d);h&&Q.speakArabic("",h.gender,h.sampleUrl,!1)});const f=a.querySelector("#studio-rate-sel");f?.addEventListener("change",()=>{n=f.value}),a.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{l="Обработка и нормализация WAV…",p(),this.clip=await this.recorder.stop(),l="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(h){l=`Ошибка обработки записи: ${h.message}`}p();return}try{Q.stop(),await this.recorder.start(),this.elapsedSec=0,l="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,p()},1e3),p()}catch(h){l=`Не удалось получить доступ к микрофону: ${h.message}`,p()}}),a.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){u=!0,l="Загрузка живой записи WAV в Supabase Storage…",p();try{const h=await qs({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=h,l="✓ Живая запись диктора сохранена и подключена к уроку!",u=!1,p(),t(h)}catch(h){u=!1,l=`Ошибка сохранения: ${h.message}`,p()}}});const c=a.querySelector("#studio-file-input");c?.addEventListener("change",async()=>{const h=c.files?.[0];if(h){u=!0,l=`Загрузка файла «${h.name}» в Supabase Storage…`,p();try{const v=(h.name.split(".").pop()||"mp3").toLowerCase(),w=await qs({fileOrBlob:h,ext:v,contentType:h.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=w,l="✓ Аудиофайл успешно загружен и привязан к уроку!",u=!1,p(),t(w)}catch(v){u=!1,l=`Ошибка загрузки файла: ${v.message}`,p()}}}),a.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{u=!0,l="Генерация озвучки через облачный Azure Neural TTS…",p();try{const h=`${e.kind}:${e.id}`,v=await Vt({item:h,tts_hint:o,voice_override:d,rate:n});if(v.errors.length)throw new Error(v.errors.join("; "));const w=v.urls[h];w&&(e.currentAudioUrl=w,e.currentTtsHint=o||null,Q.speakArabic(e.arText,e.defaultGender||"m",w,!1),t(w)),u=!1,l="✓ Новая озвучка сгенерирована и воспроизводится!",p()}catch(h){u=!1,l=`Ошибка синтеза TTS: ${h.message}`,p()}})};document.body.appendChild(a),p()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const Be=new Yi;class Zi{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,t){const a=t.profile?.role;if(a!=="admin"&&a!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const d=a==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const n=await Is();if(!this.selectedLessonId&&n.lessons.length>0){const l=n.lessons.find(u=>u.lesson_type==="standard")||n.lessons[0];this.selectedLessonId=l.id}const o=async()=>{const l=await Is(),u=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",d],["sources","🕌 Исламские источники",d],["translations","🌍 Переводы",d],["import","📥 Массовый импорт (Dry-Run)",d],["stats","📊 Статистика и роли",d]];e.innerHTML=`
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
            ${u.filter(([,,m])=>m).map(([m,r])=>`<button type="button" class="ltab ${this.tab===m?"active":""}" data-admin-tab="${m}">${r}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>t.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>t.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>t.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(m=>{m.addEventListener("click",()=>{Q.stop(),this.tab=m.dataset.adminTab||"lesson_studio",this.flash=null,o()})});const p=e.querySelector("#admin-tab-slot");p&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(p,l,d,t,o):this.tab==="tree"?this.renderTreeTab(p,l,t,o):this.tab==="sources"?await this.renderSourcesTab(p,l.lessons,t.profile?.id||null,o):this.tab==="translations"?await this.renderTranslationsTab(p,o):this.tab==="import"?this.renderImportTab(p,l.lessons,t,o):this.tab==="stats"&&await this.renderStatsTab(p,t.profile?.id||"",l.levels,o))};await o()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${s(n.message)}</p></div>`}}async renderLessonStudioTab(e,t,a,d,n){if(!t.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const o=t.lessons.find(c=>c.id===this.selectedLessonId)||t.lessons[0];this.selectedLessonId=o.id,this.bundle=await Jt(o,!0);const l=this.bundle,p=l.sections.find(c=>c.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${t.lessons.map(c=>`<option value="${c.id}" ${c.id===o.id?"selected":""}>[${c.status.toUpperCase()}] #${c.id} · ${s(c.title)}</option>`).join("")}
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
          <h3 style="margin:0">📖 Диалоги и тексты урока (${l.lines.length} реплик)</h3>
        </div>

        <div class="list-stack">
          ${l.lines.map(c=>`
            <div class="admin-item-row">
              <div style="flex:1;min-width:260px">
                <div class="row" style="gap:8px;margin-bottom:4px">
                  <span class="badge">Реплика #${c.sort} · ${c.voice==="f"?"Жен.":"Муж."}</span>
                  ${Ze(c.audio_url)}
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
                    ${l.sections.filter(c=>c.kind==="dialog"||c.kind==="text").map(c=>`<option value="${c.id}">${s(c.title)}</option>`).join("")}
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
        <h3 style="margin:0 0 10px">🔤 Словарь урока (${l.words.length} слов)</h3>
        <div class="list-stack">
          ${l.words.map(c=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:8px;margin-bottom:2px">
                  ${c.part_of_speech?`<span class="badge">${s(Et(c.part_of_speech))}</span>`:""}
                  ${c.root?`<span class="badge ar">${s(c.root)}</span>`:""}
                  ${Ze(c.audio_url)}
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
        <h3 style="margin:0 0 10px">🧩 Упражнения урока (${l.exercises.length})</h3>
        <div class="list-stack">
          ${l.exercises.map(c=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:6px;margin-bottom:2px">
                  <span class="badge">${s(c.type)} · ${s(c.skill)}</span>
                  ${c.audio_url?Ze(c.audio_url):""}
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
    `;const m=e.querySelector("#adm-lesson-picker");m?.addEventListener("change",()=>{this.selectedLessonId=Number(m.value),n()});const r=e.querySelector("#adm-lesson-status");r?.addEventListener("change",async()=>{const c=r.value,{error:h}=await x.from("lessons").update({status:c}).eq("id",o.id);h?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${h.message}`:(this.flash=`Статус урока обновлён на «${c}».`,await d.onCurriculumChanged()),n()});const f=async c=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await n();try{const h=await Vt({lesson_id:o.id,force:c});this.flash=h.errors.length?`Озвучено: ${h.done}, ошибки: ${h.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${h.done}!`,await d.onCurriculumChanged()}catch(h){this.flash=`Ошибка пакетной озвучки: ${h.message}`}await n()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>f(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>f(!0)),e.querySelectorAll("[data-audition-url]").forEach(c=>{c.addEventListener("click",()=>{Q.speakArabic("","m",c.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(c=>{c.addEventListener("click",()=>{Q.speakArabic("","m",c.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(c=>{c.addEventListener("click",()=>{const h=c.dataset.openAlphaStudio||"",v=c.dataset.alphaUrl||null;Be.open({kind:"alpha",id:`l${o.id}_${h}`,label:`Буква / слог «${h}»`,arText:h,currentAudioUrl:v,lessonId:o.id,alphaKey:h},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-play-line]").forEach(c=>{c.addEventListener("click",()=>{const h=l.lines.find(v=>v.id===Number(c.dataset.playLine));h&&Q.speakArabic(h.ar_vocalized,h.voice,h.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(c=>{c.addEventListener("click",()=>{const h=l.lines.find(v=>v.id===Number(c.dataset.studioLine));h&&Be.open({kind:"l",id:h.id,label:`Реплика #${h.sort}`,arText:h.ar_vocalized,currentAudioUrl:h.audio_url,currentTtsHint:h.tts_hint,defaultGender:h.voice,lessonId:o.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-del-line]").forEach(c=>{c.addEventListener("click",async()=>{const h=Number(c.dataset.delLine);await x.from("dialog_lines").delete().eq("id",h),await Le(o.id),this.flash="Реплика удалена.",n()})}),e.querySelectorAll("[data-play-word]").forEach(c=>{c.addEventListener("click",()=>{const h=l.words.find(v=>v.id===Number(c.dataset.playWord));h&&Q.speakArabic(h.ar_vocalized,"m",h.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(c=>{c.addEventListener("click",()=>{const h=l.words.find(v=>v.id===Number(c.dataset.studioWord));h&&Be.open({kind:"w",id:h.id,label:`Слово «${h.ru}»`,arText:h.ar_vocalized,currentAudioUrl:h.audio_url,currentTtsHint:h.tts_hint,defaultGender:"m",lessonId:o.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-we]").forEach(c=>{c.addEventListener("click",()=>{const h=Number(c.dataset.studioWe),v=c.dataset.weAr||"",w=c.dataset.weUrl||null;Be.open({kind:"we",id:h,label:"Пример к слову",arText:v,currentAudioUrl:w,defaultGender:"m",lessonId:o.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-ex]").forEach(c=>{c.addEventListener("click",()=>{const h=l.exercises.find(w=>w.id===Number(c.dataset.studioEx));if(!h)return;const v=String(h.payload?.tts_text||h.prompt_ar||"");Be.open({kind:"ex",id:h.id,label:`Упражнение #${h.sort}`,arText:v||h.prompt_ru,currentAudioUrl:h.audio_url,currentTtsHint:typeof h.payload?.tts_text=="string"?h.payload.tts_text:null,defaultGender:"m",lessonId:o.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async c=>{c.preventDefault();const h=new FormData(c.currentTarget),v=(l.lines[l.lines.length-1]?.sort??0)+1,{error:w}=await x.from("dialog_lines").insert({lesson_id:o.id,section_id:h.get("section_id")?Number(h.get("section_id")):null,character_id:h.get("character_id")?Number(h.get("character_id")):null,speaker_slot:String(h.get("speaker_slot")||"a"),voice:String(h.get("voice")||"m"),ar_vocalized:String(h.get("ar_vocalized")||"").trim(),ru:String(h.get("ru")||"").trim(),tts_hint:String(h.get("tts_hint")||"").trim()||null,sort:v});this.flash=w?`Ошибка: ${w.message}`:"✓ Реплика добавлена в урок!",w||await Le(o.id),n()}),e.querySelector("#form-add-word")?.addEventListener("submit",async c=>{c.preventDefault();const h=new FormData(c.currentTarget),{data:v,error:w}=await x.from("words").insert({ar_vocalized:String(h.get("ar_vocalized")||"").trim(),ru:String(h.get("ru")||"").trim(),transcription:String(h.get("transcription")||"").trim()||null,root:String(h.get("root")||"").trim()||null,plural_ar:String(h.get("plural_ar")||"").trim()||null,part_of_speech:String(h.get("part_of_speech")||"noun"),gender:String(h.get("gender")||"")||null,grammar_notes:String(h.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(w||!v){this.flash=`Ошибка сохранения слова: ${w?.message||""}`,n();return}await x.from("lesson_words").insert({lesson_id:o.id,word_id:v.id,is_new:!0,sort:l.words.length+1}),await Le(o.id),this.flash="✓ Слово добавлено в словарь урока!",n()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async c=>{c.preventDefault();const h=new FormData(c.currentTarget),v=String(h.get("options_pipe")||"").split("|").map(b=>b.trim()).filter(Boolean),w=String(h.get("type")||"ar2ru"),y=String(h.get("prompt_ar")||"").trim()||null,q={options:v,correct:0};w==="listen_pick"&&y&&(q.tts_text=y);const{error:S}=await x.from("exercises").insert({lesson_id:o.id,type:w,skill:String(h.get("skill")||"grammar_vocab"),prompt_ru:String(h.get("prompt_ru")||"").trim(),prompt_ar:w==="listen_pick"?null:y,payload:q,explanation:String(h.get("explanation")||"").trim()||null,status:"published",sort:l.exercises.length+1});this.flash=S?`Ошибка: ${S.message}`:"✓ Упражнение создано!",S||await Le(o.id),n()})}renderTreeTab(e,t,a,d){e.innerHTML=`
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
          ${t.levels.map(n=>{const o=t.modules.filter(l=>l.level_id===n.id);return`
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
                  ${o.map(l=>{const u=t.chapters.filter(p=>p.module_id===l.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${s(l.title)} <span class="badge">${l.status}</span></div>
                          ${u.map(p=>{const m=t.lessons.filter(r=>r.chapter_id===p.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${s(p.title)}:</span>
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
    `,e.querySelectorAll("[data-lv-status]").forEach(n=>{n.addEventListener("change",async()=>{const o=n.value,l=n.dataset.lvTitle||"Уровень";await x.from("levels").update({status:o}).eq("id",Number(n.dataset.lvStatus)),navigator.serviceWorker?.controller?.postMessage("clear-api"),this.flash=o==="published"?`✓ «${l}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`:`✓ «${l}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`,await a.onCurriculumChanged(),d()})}),e.querySelectorAll("[data-jump-lesson]").forEach(n=>{n.addEventListener("click",()=>{this.selectedLessonId=Number(n.dataset.jumpLesson),this.tab="lesson_studio",d()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async n=>{n.preventDefault();const o=new FormData(n.currentTarget),l=Number(o.get("number")||1),{error:u}=await x.from("modules").insert({level_id:Number(o.get("level_id")),number:l,title:String(o.get("title")||"").trim(),title_ar:String(o.get("title_ar")||"").trim()||null,status:String(o.get("status")||"draft"),sort:l});this.flash=u?`Ошибка: ${u.message}`:"✓ Модуль создан!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async n=>{n.preventDefault();const o=new FormData(n.currentTarget),l=Number(o.get("number")||1),{error:u}=await x.from("chapters").insert({module_id:Number(o.get("module_id")),number:l,title:String(o.get("title")||"").trim(),theme:String(o.get("theme")||"").trim()||null,status:String(o.get("status")||"draft"),sort:l});this.flash=u?`Ошибка: ${u.message}`:"✓ Глава создана!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async n=>{n.preventDefault();const o=new FormData(n.currentTarget),l=Number(o.get("number")||1),u=String(o.get("lesson_type")||"standard"),{data:p,error:m}=await x.from("lessons").insert({chapter_id:Number(o.get("chapter_id")),number:l,title:String(o.get("title")||"").trim(),title_ar:String(o.get("title_ar")||"").trim()||null,lesson_type:u,status:"draft",sort:l}).select("id").single();if(m||!p){this.flash=`Ошибка: ${m?.message||""}`,d();return}await x.from("lesson_sections").insert([{lesson_id:p.id,kind:u==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:p.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:p.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:p.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:p.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=p.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await a.onCurriculumChanged(),d()})}async renderSourcesTab(e,t,a,d){const{sources:n,links:o}=await Hi();e.innerHTML=`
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
                ${t.map(l=>`<option value="${l.id}">#${l.id} · ${s(l.title)}</option>`).join("")}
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
        ${n.map(l=>{const u=o.filter(m=>m.source_id===l.id).map(m=>t.find(r=>r.id===m.lesson_id)?.title||`Урок #${m.lesson_id}`),p=l.source_type==="quran"&&l.surah_number&&l.ayah_from?`${String(l.surah_number).padStart(3,"0")}${String(l.ayah_from).padStart(3,"0")}`:null;return`
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${l.verification_status==="verified"?"ok":"warn"}">
                      ${l.verification_status==="verified"?"✓ Проверено редактором":l.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${s(l.source_type)}</span>
                    ${Ze(l.audio_url)}
                  </div>
                  <div class="row">
                    ${l.audio_url?`<button type="button" class="icon-btn" data-play-src="${s(l.audio_url)}">${oe}</button>`:""}
                    ${p?`<button type="button" class="btn outline sm" data-mirror-husary="${s(l.id)}" data-ayah-code="${p}">
                             🕌 Загрузить чтение аль-Хусари (${p})
                           </button>`:""}
                    <button type="button" class="btn gold sm" data-studio-src="${s(l.id)}">🎙 Загрузить запись</button>
                  </div>
                </div>

                <h3 style="margin:8px 0 4px">${s(l.title)}</h3>
                <div class="ar" style="font-size:24px;margin:6px 0">${s(l.ar_text)}</div>
                <div class="small">«${s(l.ru_translation)}»</div>
                <div class="small muted" style="margin-top:6px">
                  ${l.source_type==="quran"?`Сура ${l.surah_number} «${s(l.surah_name_ru||"")}», аят ${l.ayah_from}`:`Сборник: ${s(l.collection_name||"—")} № ${s(l.hadith_number||"—")} (${s(l.authenticity_grade||"—")})`}
                  ${u.length?` · Привязан к: <b>${s(u.join(", "))}</b>`:""}
                </div>

                <!-- 6 обязательных пунктов проверки редактора (п. 9.6 ТЗ) -->
                <details style="margin-top:12px">
                  <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                    📋 Лист редакционной проверки (6 пунктов ТЗ п. 9.6) и утверждение публикации
                  </summary>
                  <form class="admin-form-box" data-verify-form="${s(l.id)}">
                    <div class="list-stack" style="gap:6px;margin-bottom:10px">
                      <label class="small"><input type="checkbox" required ${l.verification_status==="verified"?"checked":""} /> 1. Арабский оригинал и огласовки сверены по мусхафу / первоисточнику</label>
                      <label class="small"><input type="checkbox" required ${l.verification_status==="verified"?"checked":""} /> 2. Точно указан первоисточник (сура/аят или сборник/номер)</label>
                      <label class="small"><input type="checkbox" required ${l.verification_status==="verified"?"checked":""} /> 3. Проверена достоверность (слабые/вымышленные хадисы не выдаются за достоверные)</label>
                      <label class="small"><input type="checkbox" name="aqeedah" required ${l.aqeedah_checked?"checked":""} /> 4. Полное соответствие акыде ахлю-с-Сунна валь-Джамаа (понимание праведных предшественников)</label>
                      <label class="small"><input type="checkbox" required ${l.verification_status==="verified"?"checked":""} /> 5. Русский смысловой перевод точен и не искажает смысл</label>
                      <label class="small"><input type="checkbox" required ${l.verification_status==="verified"?"checked":""} /> 6. Оформление библиографической ссылки корректно</label>
                    </div>
                    <div class="field">
                      <label class="small">Заключение / комментарий ответственного редактора *</label>
                      <input name="reviewer_notes" required value="${s(l.reviewer_notes||"")}" placeholder="Сверено по первоисточнику, одобрено к публикации." />
                    </div>
                    <div class="row">
                      <button type="submit" class="btn sm">✓ Подтвердить проверку (Verified)</button>
                      <button type="button" class="btn outline sm" data-set-draft="${s(l.id)}">Вернуть в Draft</button>
                    </div>
                  </form>
                </details>
              </article>
            `}).join("")}
      </div>
    `,e.querySelectorAll("[data-play-src]").forEach(l=>{l.addEventListener("click",()=>{Q.speakArabic("","m",l.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(l=>{l.addEventListener("click",async()=>{const u=l.dataset.mirrorHusary||"",p=l.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${p}) в наш Supabase Storage…`,await d();try{const m=await Vt({quran_sources:[{source_id:u,ayah_code:p}]});this.flash=m.errors.length?`Ошибка загрузки: ${m.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${p}) сохранена в Supabase Storage!`}catch(m){this.flash=`Ошибка: ${m.message}`}await d()})}),e.querySelectorAll("[data-studio-src]").forEach(l=>{l.addEventListener("click",()=>{const u=n.find(p=>p.id===l.dataset.studioSrc);u&&Be.open({kind:"source",id:u.id,label:u.title,arText:u.ar_text,currentAudioUrl:u.audio_url,disableAiTts:u.source_type==="quran"},()=>d())})}),e.querySelectorAll("[data-verify-form]").forEach(l=>{l.addEventListener("submit",async u=>{u.preventDefault();const p=l.dataset.verifyForm||"",m=new FormData(l),{error:r}=await x.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:a,reviewed_at:new Date().toISOString(),reviewer_notes:String(m.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",p);this.flash=r?`Ошибка верификации: ${r.message}`:"✓ Источник верифицирован и разрешён к публикации!",d()})}),e.querySelectorAll("[data-set-draft]").forEach(l=>{l.addEventListener("click",async()=>{const u=l.dataset.setDraft||"",{error:p}=await x.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",u);this.flash=p?`Ошибка: ${p.message}`:"Источник переведён в статус Draft.",d()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async l=>{l.preventDefault();const u=new FormData(l.currentTarget),m={source_type:String(u.get("source_type")||"quran"),title:String(u.get("title")||"").trim(),ar_text:String(u.get("ar_text")||"").trim(),ru_translation:String(u.get("ru_translation")||"").trim(),surah_number:u.get("surah_number")?Number(u.get("surah_number")):null,surah_name_ru:String(u.get("surah_name_ru")||"").trim()||null,ayah_from:u.get("ayah_from")?Number(u.get("ayah_from")):null,ayah_to:u.get("ayah_from")?Number(u.get("ayah_from")):null,collection_name:String(u.get("collection_name")||"").trim()||null,hadith_number:String(u.get("hadith_number")||"").trim()||null,authenticity_grade:String(u.get("authenticity_grade")||"")||null,bibliography_ref:String(u.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:r,error:f}=await x.from("islamic_sources").insert(m).select("id").single();if(f||!r){this.flash=`Ошибка сохранения источника: ${f?.message||""}`,d();return}const c=Number(u.get("lesson_id")||0);c>0&&await x.from("content_source_links").insert({source_id:r.id,lesson_id:c,target_type:"lesson",target_id:c}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",d()})}async renderTranslationsTab(e,t){const{languages:a,translations:d}=await Wi();e.innerHTML=`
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
    `,e.querySelectorAll("[data-toggle-lang]").forEach(n=>{n.addEventListener("change",async()=>{await x.from("languages").update({is_active:n.checked}).eq("code",n.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",t()})}),e.querySelectorAll("[data-tr-entity]").forEach(n=>{n.addEventListener("change",async()=>{await x.from("translations").update({status:n.value,updated_at:new Date().toISOString()}).eq("entity_type",n.dataset.trEntity||"").eq("entity_id",n.dataset.trId||"").eq("field",n.dataset.trField||"").eq("lang",n.dataset.trLang||""),this.flash="Статус перевода обновлён.",t()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async n=>{n.preventDefault();const o=new FormData(n.currentTarget),{error:l}=await x.from("translations").upsert({lang:String(o.get("lang")),entity_type:String(o.get("entity_type")),entity_id:String(o.get("entity_id")).trim(),field:String(o.get("field")).trim(),text:String(o.get("text")).trim(),status:String(o.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=l?`Ошибка: ${l.message}`:"✓ Перевод сохранён!",t()})}renderImportTab(e,t,a,d){const n=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),o=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
    `;const l=e.querySelector("#imp-lesson"),u=e.querySelector("#imp-kind"),p=e.querySelector("#imp-format"),m=e.querySelector("#imp-textarea");l?.addEventListener("change",()=>{this.selectedLessonId=Number(l.value)}),u?.addEventListener("change",()=>{this.importKind=u.value,this.dryRunReport=null,d()}),p?.addEventListener("change",()=>{this.importFormat=p.value,this.dryRunReport=null,d()}),m?.addEventListener("input",()=>{this.importRawText=m.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?o:n,this.dryRunReport=null,d()});const r=e.querySelector("#imp-file");r?.addEventListener("change",async()=>{const f=r.files?.[0];f&&(this.importFormat=f.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await f.text(),this.dryRunReport=null,d())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=Xi(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(f){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${f.message}`}d()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const f=await Ji(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${f}!`,this.dryRunReport=null,await a.onCurriculumChanged()}catch(f){this.flash=`Ошибка записи в БД: ${f.message}`}d()}})}async renderStatsTab(e,t,a,d){const{profiles:n,counts:o}=await Ui(),l=a.filter(u=>u.status==="published").sort((u,p)=>u.number-p.number);e.innerHTML=`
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
                  ${l.map(p=>`<option value="${p.id}" ${p.id===u.current_level_id?"selected":""}>${s(p.title)}</option>`).join("")}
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
    `,e.querySelectorAll("[data-level-user]").forEach(u=>{u.addEventListener("change",async()=>{const p=u.dataset.levelUser||"",m=u.dataset.levelUname||"Ученик",r=Number(u.value||0),f=l.find(c=>c.id===r)?.title||"выбранный уровень";if(!(!p||!r)){if(!window.confirm(`Перевести пользователя «${m}» на «${f}»?`)){d();return}try{await ma(p,r),this.flash=`✓ Пользователь «${m}» переведён на «${f}».`}catch(c){this.flash=`Ошибка изменения уровня: ${c.message}`}d()}})}),e.querySelectorAll("[data-role-user]").forEach(u=>{u.addEventListener("change",async()=>{try{await Fi(u.dataset.roleUser||"",u.value),this.flash="Роль пользователя успешно обновлена."}catch(p){this.flash=`Ошибка изменения роли: ${p.message}`}d()})})}}const en=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],tn=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function fa(i){const e=[...i];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function dt(i,e=t=>String(t)){if(i.length<2)return[...i];const t=i.map(e);if(new Set(t).size<2)return[...i];for(let a=0;a<12;a++){const d=fa(i);if(d.some((n,o)=>e(n)!==t[o]))return d}return[...i.slice(1),i[0]]}function sn(i){const e=P.prefs.lang,t={ar2ru:"ex_type_ar2ru",ru2ar:"ex_type_ru2ar",listen_pick:"ex_type_listen",build_sentence:"ex_type_build",fill_blank:"ex_type_fill",compose_sentence:"ex_type_compose",matching:"ex_type_match",grammar_choice:"ex_type_grammar",dialog_comprehension:"ex_type_dlg_comp",reading_comprehension:"ex_type_read_comp",translate_sentence:"ex_type_translate",writing_prompt:"ex_type_writing",pronunciation_repeat:"ex_type_pron",listening_comprehension:"lc_badge"};return t[i]?L(e,t[i]):i}class ze{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;shuffledOptions=[];shuffledCorrectIdx=0;tilesPool=[];hintWordsPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,t){const a=t.exercises;if(!a.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(a[0],t.finalCheckMode);const d=()=>{if(this.index>=a.length){this.renderSummary(e,a.length,t,()=>{this.mount(e,t)});return}const n=a[this.index],o=Math.round(this.index/a.length*100),l=t.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${l?s(L(P.prefs.lang,"ex_final_badge")):s(sn(n.type))}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} / ${a.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${o}%"></i></div>

          <h3 class="ex-prompt">${s(n.prompt_ru)}</h3>

          ${this.renderPromptStimulus(n,t)}
          ${this.renderInteractiveArea(n,t)}
          ${this.renderFeedbackAndActions(n,t,a.length)}
        </div>
      `,this.bindEvents(e,n,t,d),this.answered!==null&&window.requestAnimationFrame(()=>{e.querySelector("#ex-next")?.scrollIntoView({behavior:"smooth",block:"nearest"})})};d()}prepareQuestion(e,t){this.answered=null,this.lastExpected="",this.selectedOption=null,this.shuffledOptions=[],this.shuffledCorrectIdx=0,this.tilesPool=[],this.hintWordsPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const a=e.payload;if(Array.isArray(a.options)){const d=a.options.map(p=>String(p)),n=Number(a.correct??0),o=d.map((p,m)=>({text:p,origIdx:m})),l=o.length>1?fa(o):o;this.shuffledOptions=l.map(p=>p.text);const u=l.findIndex(p=>p.origIdx===n);this.shuffledCorrectIdx=u>=0?u:0}if(e.type==="build_sentence"||e.type==="compose_sentence"){const d=a.target_tokens||[],n=a.distractors||[];this.tilesPool=dt([...d,...n])}else if(e.type==="dictation"){const d=a.tiles||[];this.tilesPool=t?[]:dt(d)}else if(e.type==="matching"){const d=a.pairs||[];this.matchRightPool=dt(d.map(n=>n.right))}if(!t&&(e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt")&&Array.isArray(a.hint_words)){const d=a.hint_words.map(n=>String(n).trim()).filter(Boolean);this.hintWordsPool=dt(d)}if(e.type==="listen_pick"||e.type==="dictation"){const d=String(a.tts_text||e.prompt_ar||"");(d||e.audio_url)&&window.setTimeout(()=>{Q.speakArabic(d,"m",e.audio_url)},220)}}renderPromptStimulus(e,t){const a=n=>L(P.prefs.lang,n),d=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const n=String(d.tts_text||e.prompt_ar||"");return`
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
          <div class="ar" style="font-size:24px">${s(ae(e.prompt_ar,t.harakatMode))}</div>
          ${n?`<div class="small muted" style="margin-top:8px">${s(n)}</div>`:""}
        </div>
      `}if(e.prompt_ar){const n=!!e.audio_url||!e.prompt_ar.includes("___")&&!e.prompt_ar.includes("...");return`
        <div class="stimulus-ar">
          <span class="ar">${s(ae(e.prompt_ar,t.harakatMode))}</span>
          ${n?`<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${s(e.prompt_ar)}">
                   ${oe}
                 </button>`:""}
        </div>
      `}return""}renderInteractiveArea(e,t){const a=e.payload,d=this.answered!==null;if(Array.isArray(a.options)){const n=this.shuffledOptions.length?this.shuffledOptions:a.options,o=this.shuffledOptions.length?this.shuffledCorrectIdx:Number(a.correct??0);return`
        <div class="options-grid">
          ${n.map((l,u)=>{let p="opt-btn";this.selectedOption===u&&(p+=" selected"),d&&!t.finalCheckMode&&(u===o?p+=" correct":u===this.selectedOption&&(p+=" wrong"));const m=Me(l,t.harakatMode,22);return`<button type="button" class="${p}" data-opt="${u}" ${d?"disabled":""}>${m}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((n,o)=>`<button type="button" class="word-tile active" data-unpick="${o}" ${d?"disabled":""}>${s(ae(this.tilesPool[n],t.harakatMode))}</button>`).join(""):`<span class="small muted" dir="ltr">${s(L(P.prefs.lang,"ex_tap_order"))}</span>`}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((n,o)=>{const l=this.builtIndices.includes(o);return`<button type="button" class="word-tile ${l?"used":""}" data-pick-tile="${o}" ${l||d?"disabled":""}>${s(ae(n,t.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const n=a.pairs||[],o=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${n.map((l,u)=>{const p=this.matchedPairs.has(u);return`
                  <button type="button" class="match-item ${this.matchLeftPick===u?"active":""} ${p?"matched":""}" data-match-left="${u}" ${d?"disabled":""}>
                    ${Me(l.left,t.harakatMode,21)}
                    ${p?`<span class="match-tag">#${u+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((l,u)=>{let p=null;for(const[m,r]of this.matchedPairs.entries())r===u&&(p=m+1);return`
                  <button type="button" class="match-item ${o.has(u)?"matched":""}" data-match-right="${u}" ${d?"disabled":""}>
                    ${p?`<span class="match-tag">#${p}</span>`:""}
                    ${Me(l,t.harakatMode,21)}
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

          ${e.type==="dictation"&&this.tilesPool.length?`<div class="small muted" style="margin-top:10px">${s(L(P.prefs.lang,"ex_syllables_label"))}</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${this.tilesPool.map(o=>`<button type="button" class="word-tile" data-insert-syllable="${s(o)}" ${d?"disabled":""}><span class="ar">${s(o)}</span></button>`).join("")}
                 </div>`:""}

          ${n.length?`<div class="small muted" style="margin-top:10px">${s(L(P.prefs.lang,"ex_hint_words_label"))}</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${n.map(o=>`<button type="button" class="word-tile" data-insert-word="${s(o)}" ${d?"disabled":""}><span class="ar">${s(o)}</span></button>`).join("")}
                 </div>`:""}

          <details id="ar-kbd-details" style="margin-top:10px" ${this.keyboardOpen?"open":""}>
            <summary class="small muted" style="cursor:pointer;user-select:none">${s(L(P.prefs.lang,"ex_kbd"))}</summary>
            <div class="ar-kbd" dir="rtl">
              ${en.map(o=>`<button type="button" class="kbd-key ar" data-kbd="${o}" ${d?"disabled":""}>${o}</button>`).join("")}
              ${tn.map(o=>`<button type="button" class="kbd-key ar" title="${s(o.title)}" data-kbd="${o.char}" ${d?"disabled":""}>${o.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${d?"disabled":""}>${s(L(P.prefs.lang,"ex_space"))}</button>
              <button type="button" class="kbd-key" data-kbd="BACK" ${d?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" data-kbd="CLEAR" ${d?"disabled":""}>${s(L(P.prefs.lang,"ex_clear"))}</button>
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
      `}return""}renderFeedbackAndActions(e,t,a){const d=o=>L(P.prefs.lang,o),n=this.canSubmitCurrent(e);return this.answered===null?`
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
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">${s(d("ex_right_answer"))}: <b>${Me(this.lastExpected,t.harakatMode,20)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${He(e.explanation,t.harakatMode)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${s(this.index+1<a?d("quiz_next"):d("ex_show_result"))}
        </button>
      </div>
    `}canSubmitCurrent(e){const t=e.payload;if(Array.isArray(t.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const a=t.pairs||[];return this.matchedPairs.size===a.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const t=e.payload;let a=!1,d="",n="";if(Array.isArray(t.options)){const o=this.shuffledOptions.length?this.shuffledOptions:t.options,l=this.shuffledOptions.length?this.shuffledCorrectIdx:Number(t.correct??0);d=this.selectedOption!==null?o[this.selectedOption]:"—",n=o[l]??"",a=this.selectedOption===l}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const o=(t.target_tokens||[]).join(" ");d=this.builtIndices.map(l=>this.tilesPool[l]).join(" "),n=o,a=Se(d)===Se(o)}else if(e.type==="matching"){const o=t.pairs||[];a=o.every((l,u)=>{const p=this.matchedPairs.get(u);return p!==void 0&&this.matchRightPool[p]===l.right}),d=a?"Все пары верны":"Допущена ошибка в сопоставлении пар",n=o.map(l=>`${l.left} → ${l.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const o=t.accepted||[];d=this.textAnswer.trim(),n=o[0]||"";const l=Se(d);a=o.some(u=>Se(u)===l)}else if(e.type==="writing_prompt"){const o=Number(t.min_words||2),l=t.required_any||[];d=this.textAnswer.trim(),n=String(t.sample_answer||"");const u=Se(d),p=u.split(" ").filter(Boolean).length,m=l.length===0||l.some(r=>u.includes(Se(r)));a=p>=o&&m}else e.type==="pronunciation_repeat"&&(a=!0);this.answered=a,this.lastExpected=n,a?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:d,expected:n,explanation:e.explanation})}bindEvents(e,t,a,d){e.querySelectorAll("[data-play-stimulus]").forEach(p=>{p.addEventListener("click",()=>{Q.speakArabic(p.dataset.playStimulus||"","m",t.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(p=>{p.addEventListener("click",()=>{this.selectedOption=Number(p.dataset.opt),d()})}),e.querySelectorAll("[data-pick-tile]").forEach(p=>{p.addEventListener("click",()=>{this.builtIndices.push(Number(p.dataset.pickTile)),d()})}),e.querySelectorAll("[data-unpick]").forEach(p=>{p.addEventListener("click",()=>{this.builtIndices.splice(Number(p.dataset.unpick),1),d()})}),e.querySelectorAll("[data-match-left]").forEach(p=>{p.addEventListener("click",()=>{const m=Number(p.dataset.matchLeft);this.matchedPairs.has(m)?this.matchedPairs.delete(m):this.matchLeftPick=m,d()})}),e.querySelectorAll("[data-match-right]").forEach(p=>{p.addEventListener("click",()=>{const m=Number(p.dataset.matchRight);if(this.matchLeftPick!==null){for(const[r,f]of this.matchedPairs.entries())f===m&&this.matchedPairs.delete(r);this.matchedPairs.set(this.matchLeftPick,m),this.matchLeftPick=null,d()}})});const n=e.querySelector("#ar-input"),o=e.querySelector("#ar-kbd-details");o&&o.addEventListener("toggle",()=>{this.keyboardOpen=o.open});const l=(p,m)=>{if(this.textAnswer=p,n){n.value=p;const f=m??p.length;n.focus();try{n.setSelectionRange(f,f)}catch{}}const r=e.querySelector("#ex-submit");r&&(r.disabled=!this.canSubmitCurrent(t))};n&&n.addEventListener("input",()=>{this.textAnswer=n.value;const p=e.querySelector("#ex-submit");p&&(p.disabled=!this.canSubmitCurrent(t))}),e.querySelectorAll("[data-insert-word]").forEach(p=>{p.addEventListener("mousedown",m=>m.preventDefault()),p.addEventListener("click",()=>{const m=(p.dataset.insertWord||"").trim();if(!m)return;const r=n?n.value:this.textAnswer,f=n?n.selectionStart??r.length:r.length,c=n?n.selectionEnd??r.length:r.length,h=r.slice(0,f),v=r.slice(c),w=h.length>0&&!/\s$/.test(h),y=v.length===0||!/^\s/.test(v),q=`${w?" ":""}${m}${y?" ":""}`,S=h+q+v;l(S,h.length+q.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(p=>{p.addEventListener("mousedown",m=>m.preventDefault()),p.addEventListener("click",()=>{const m=p.dataset.insertSyllable||"";if(!m)return;const r=n?n.value:this.textAnswer,f=n?n.selectionStart??r.length:r.length,c=n?n.selectionEnd??r.length:r.length,h=r.slice(0,f),v=r.slice(c),w=h+m+v;l(w,h.length+m.length)})}),e.querySelectorAll("[data-kbd]").forEach(p=>{p.addEventListener("mousedown",m=>m.preventDefault()),p.addEventListener("click",()=>{const m=p.dataset.kbd||"",r=n?n.value:this.textAnswer,f=n?n.selectionStart??r.length:r.length,c=n?n.selectionEnd??r.length:r.length;if(m==="CLEAR"){l("",0);return}if(m==="BACK"){if(f!==c){const y=r.slice(0,f)+r.slice(c);l(y,f)}else if(f>0){const y=Array.from(r.slice(0,f));y.pop();const q=y.join("");l(q+r.slice(c),q.length)}return}const h=r.slice(0,f),v=r.slice(c),w=h+m+v;l(w,h.length+m.length)})});const u=e.querySelector("#rec-toggle");u&&u.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{await Js(!1);const p=await navigator.mediaDevices.getUserMedia({audio:!0}),m=new MediaRecorder(p),r=[];m.ondataavailable=f=>r.push(f.data),m.onstop=()=>{p.getTracks().forEach(c=>c.stop());const f=new Blob(r,{type:m.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(f),d()},this.mediaRecorder=m,m.start(),u.textContent="■ Остановить запись"}catch{u.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(t),a.finalCheckMode&&(this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],!0)),d()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],a.finalCheckMode),d(),window.requestAnimationFrame(()=>{e.scrollIntoView({behavior:"smooth",block:"nearest"})})})}renderSummary(e,t,a,d){const n=t>0?Math.round(this.correctCount/t*100):100,o=n>=90;a.onComplete&&a.onComplete(n,this.mistakes);const l=P.prefs.lang,u=p=>L(l,p);e.innerHTML=`
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${o?"ok":"warn"}">
          ${s(a.finalCheckMode?u(o?"ex_golden_badge":"ex_check_done_badge"):u("ex_practice_done_badge"))}
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${n}%</div>
        <p class="muted" style="margin:0 0 16px">
          ${s(u("ex_correct_of").replace("{ok}",String(this.correctCount)).replace("{tot}",String(t)))}
          ${a.finalCheckMode&&!o?` ${s(u("ex_golden_hint"))}`:""}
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
              <div class="small muted">${s(u("ex_your_answer"))}: <span style="color:var(--danger)">${Me(p.yours,a.harakatMode,18)}</span></div>
              <div class="small">${s(u("ex_correct_answer"))}: <b>${Me(p.expected,a.harakatMode,18)}</b></div>
              ${p.explanation?`<div class="small muted" style="margin-top:6px">${He(p.explanation,a.harakatMode)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",()=>{a.onRestart?a.onRestart():d()})}}const As='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',Ts='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',Ms='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',Cs='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',Rs='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',an='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',ga='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',va='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',nn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',ln='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',rn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',on='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',dn='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',me='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',Kt='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function Ns(i){const e=P.prefs.lang;return i==="placement"?L(e,"ex_scope_placement"):i==="chapter"?L(e,"ex_scope_chapter"):i==="module"?L(e,"ex_scope_module"):i==="level"?L(e,"ex_scope_level"):L(e,"ex_scope_custom")}async function zs(i){const e=P.prefs.lang,t=`exams_snap:${i||"anon"}:${e}`;if(!ie())return await we(t)??{exams:[],attempts:[],levels:[]};try{const[a,d,n,o,l]=await Promise.all([x.from("exams").select("*").order("created_at",{ascending:!0}),x.from("levels").select("*").order("number"),x.from("modules").select("id, level_id, status"),x.from("chapters").select("id, module_id, status"),i?x.from("exam_attempts").select("*").eq("student_id",i).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(a.error)throw a.error;const u=(d.data??[]).filter(y=>y.status==="published"),p=new Set(u.map(y=>y.id)),m=new Set((n.data??[]).filter(y=>y.status==="published"&&p.has(y.level_id)).map(y=>y.id)),r=new Set((o.data??[]).filter(y=>y.status==="published"&&m.has(y.module_id)).map(y=>y.id)),f=(a.data??[]).filter(y=>y.status==="published"&&(y.level_id===null||p.has(y.level_id))&&(y.module_id===null||m.has(y.module_id))&&(y.chapter_id===null||r.has(y.chapter_id))),c=P.prefs.lang;let h=f,v=u;if(c!=="ru"&&(f.length>0||u.length>0)){const y=[...f.map(S=>S.id),...u.map(S=>String(S.id))],{data:q}=await x.from("translations").select("entity_type, entity_id, field, text").eq("lang",c).eq("status","published").in("entity_type",["exam","level"]).in("entity_id",y);if(q?.length){const S=new Map;for(const b of q)b.text&&S.set(`${b.entity_type}:${b.entity_id}:${b.field}`,b.text);h=f.map(b=>({...b,title:S.get(`exam:${b.id}:title`)??b.title})),v=u.map(b=>({...b,title:S.get(`level:${b.id}:title`)??b.title}))}}const w={exams:h,attempts:l.data??[],levels:v};return lt(t,w),w}catch(a){const d=await we(t);if(d)return d;if(!ie())return{exams:[],attempts:[],levels:[]};throw a}}async function cn(i){const{data:e,error:t}=await x.rpc("get_exam_questions",{p_exam_id:i});if(t)throw t;const a=e??[],d=P.prefs.lang;if(d==="ru"||!a.length)return a;const{data:n}=await x.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",d).eq("status","published").in("entity_id",a.map(l=>String(l.id)));if(!n?.length)return a;const o=new Map;for(const l of n)l.text&&o.set(`${l.entity_id}:${l.field}`,l.text);return a.map(l=>({...l,prompt_ru:o.get(`${l.id}:prompt_ru`)??o.get(`${l.id}:text`)??l.prompt_ru,explanation:o.get(`${l.id}:explanation`)??l.explanation,payload:Ys(l.payload,o.get(`${l.id}:payload_json`))}))}async function Ps(i){const{data:e,error:t}=await x.rpc("submit_exam_attempt",{p_exam_id:i.examId,p_score_pct:i.scorePct,p_answers:i.mistakes,p_breakdown:i.breakdown,p_recommended_level_num:i.recommendedLevelNumber??null});if(t)throw t;return e}async function un(i){const{error:e}=await x.rpc("apply_placement_level",{p_level_number:i});if(e)throw e}async function pn(i){const{data:e,error:t}=await x.from("exams").insert({scope:i.scope,title:i.title,level_id:i.level_id,module_id:i.module_id,chapter_id:i.chapter_id,group_id:i.group_id??null,student_ids:i.student_ids&&i.student_ids.length>0?i.student_ids:null,config:{question_count:i.question_count},time_limit_min:i.time_limit_min,pass_pct:i.pass_pct,status:i.status,created_by:i.created_by,show_results:!0}).select("id").single();if(t)throw t;return e?.id??null}async function mn(i){const{error:e}=await x.from("exams").delete().eq("id",i);if(e)throw e}async function hn(i,e,t){const{data:a,error:d}=await x.rpc("count_exam_pool_questions",{p_level_id:i,p_module_id:e,p_chapter_id:t});if(d)throw d;return Number(a??0)}function fn(i,e,t=!0,a){const d=P.prefs.lang,n={t0:{label:L(d,"ex_diag_t0"),correct:0,total:0},t1:{label:L(d,"ex_diag_t1"),correct:0,total:0},t2:{label:L(d,"ex_diag_t2"),correct:0,total:0}},o=e.has("Время экзамена истекло")||typeof a=="number"&&a<=0||e.size===0&&typeof a=="number"&&a<100;let l=0,u=0,p=0,m=0,r=0,f=0;for(const q of i){const S=Number(q.payload?.placement_tier??0),b=!o&&!e.has(q.prompt_ru);S===0?(u++,b&&l++,n.t0.total++,b&&n.t0.correct++):S===1?(m++,b&&p++,n.t1.total++,b&&n.t1.correct++):(f++,b&&r++,n.t2.total++,b&&n.t2.correct++)}let c=t?0:1,h=t?L(d,"ex_diag_sum_l0"):L(d,"ex_diag_sum_l1");const v=.85;(!t||u===0||l>=Math.ceil(u*v))&&(t&&u>0&&(c=1,h=L(d,"ex_diag_sum_l1")),m>0&&p>=Math.ceil(m*v)&&(c=2,h=L(d,"ex_diag_sum_l2"),f>0&&r>=Math.ceil(f*v)&&(c=3,h=L(d,"ex_diag_sum_l3"))));const y=t&&u>0?[n.t0,n.t1,n.t2]:[n.t1,n.t2];return{recommendedLevelNumber:c,tierScores:y,summaryText:h}}class gn{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,t){this.stopTimer();const a=d=>L(P.prefs.lang,d);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(a("ex_loading"))}</p></div>`;try{let{exams:d,attempts:n,levels:o}=await zs(t.studentId);const l=t.profile?.role==="admin"||t.profile?.role==="teacher";let u=[];if(l&&t.studentId)try{u=(await pa(t.studentId,t.profile?.role==="admin")).filter(h=>!h.archived_at)}catch{u=[]}const p=async()=>{await t.onProfileUpdated();const c=await zs(t.studentId);d=c.exams,n=c.attempts,o=c.levels,f()},m=async c=>{const h=t.progression?.isExamUnlocked(c)??{unlocked:!0,reason:null};if(!h.unlocked){this.flash=h.reason||a("ex_card_locked_btn"),f();return}t.onClearFocusExam?.(),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(a("ex_preparing"))}</p></div>`;try{const v=await cn(c.id);if(!v.length){this.flash=a("ex_no_questions"),f();return}this.activeExam=c,this.activeQuestions=v,this.remainingSec=c.time_limit_min*60,r()}catch(v){this.flash=`${a("ex_start_err")}: ${v.message}`,f()}},r=()=>{const c=this.activeExam;if(!c)return;this.stopTimer();const h=b=>{const $=Math.floor(Math.max(0,b)/60),R=Math.max(0,b)%60;return`${String($).padStart(2,"0")}:${String(R).padStart(2,"0")}`},v=o.some(b=>b.number===0),w=v?c.title:c.title.replace(/Уровни\s*0[–-][35]/gi,"Уровни 1–3");e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">${s(a("ex_abort"))}</button>
            <div class="row" style="gap:10px">
              <span class="badge">${s(Ns(c.scope))}</span>
              ${c.scope!=="placement"?`<span class="badge warn">${s(a("ex_pass_pct"))}: ${c.pass_pct}%</span>`:`<span class="badge ok">${s(a("ex_placement_badge"))} (${v?"0":"1"}–3)</span>`}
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
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),Q.stop(),this.activeExam=null,f()});let y=!1;const q=async(b,$,R=!1)=>{if(y)return;y=!0,this.stopTimer();const T=e.querySelector("#exam-runner-slot");if(!T)return;if(c.scope==="placement"){if(R){Q.stop(),T.innerHTML=`
                <div class="card" style="border-color:var(--danger)">
                  <span class="badge danger-badge">${s(a("ex_diag_timeout_title"))}</span>
                  <h2 style="margin:10px 0 6px">${s(a("ex_diag_timeout_title"))}</h2>
                  <p class="muted" style="margin:0 0 16px">${s(a("ex_diag_timeout_desc"))}</p>
                  <div class="row" style="gap:10px;flex-wrap:wrap">
                    <button type="button" class="btn gold" id="exam-retry-placement">${s(a("ex_diag_retry_btn"))}</button>
                    <button type="button" class="btn outline" id="exam-back-hub">${s(a("ex_back_hub"))}</button>
                  </div>
                </div>
              `,T.querySelector("#exam-retry-placement")?.addEventListener("click",()=>{m(c)}),T.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,p()});return}try{localStorage.setItem("ar_placement_done","1")}catch{}const j=new Set($.map(A=>A.prompt)),N=o.some(A=>A.number===0),_=fn(this.activeQuestions,j,N,b),k=o.find(A=>A.number===_.recommendedLevelNumber);if(t.studentId)try{await Ps({examId:c.id,scorePct:b,mistakes:$.map(A=>({prompt:A.prompt,yours:A.yours,expected:A.expected})),breakdown:{tiers:_.tierScores},recommendedLevelNumber:_.recommendedLevelNumber}),await t.onProfileUpdated()}catch{}const E=document.createElement("div");E.className="card",E.style.marginBottom="16px",E.style.borderColor="var(--brand)",E.innerHTML=`
              <span class="badge ok">${s(a("ex_diag_result"))}</span>
              <h2 style="margin:8px 0 6px">
                ${s(a("ex_diag_rec_start"))}: ${s(k?k.title:`L${_.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${s(_.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${_.tierScores.map(A=>{const G=A.total>0?Math.round(A.correct/A.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${s(A.label)}</span>
                          <b>${A.correct} ${s(a("ex_diag_of"))} ${A.total} (${G}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${G}%"></i></div>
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
            `,T.prepend(E),E.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{Ss(_.recommendedLevelNumber),await un(_.recommendedLevelNumber),this.activeExam=null;const A=k?k.title:`L${_.recommendedLevelNumber}`;if(await t.onProfileUpdated(),t.onPlacementApplied){t.onPlacementApplied(k?.id??null,A);return}this.flash=`${a("ex_diag_applied")}: ${A}!`,await p()}),E.querySelector("#exam-guest-apply-level")?.addEventListener("click",async()=>{Ss(_.recommendedLevelNumber),this.activeExam=null;const A=k?k.title:`L${_.recommendedLevelNumber}`;if(t.onPlacementApplied){t.onPlacementApplied(k?.id??null,A);return}this.flash=`${a("ex_diag_guest_applied")}: ${A}!`,await p()}),E.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,t.onRequireSignIn()}),E.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,p()});return}const M=b>=c.pass_pct;M&&fi(c.id);let C=null;if(t.studentId)try{C=await Ps({examId:c.id,scorePct:b,mistakes:$.map(j=>({prompt:j.prompt,yours:j.yours,expected:j.expected})),breakdown:{total:this.activeQuestions.length,mistakes:$.length}})}catch{}M&&await t.onProfileUpdated();const B=document.createElement("div");B.className="card",B.style.marginBottom="16px",B.style.borderColor=M?"var(--ok)":"var(--danger)",B.innerHTML=`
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
          `,R&&(Q.stop(),T.innerHTML=""),T.prepend(B),B.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,p()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const b=e.querySelector("#exam-timer-badge");b&&(b.textContent=`⏱ ${h(this.remainingSec)}`,this.remainingSec<=60&&(b.classList.remove("ok"),b.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),q(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}],!0))},1e3);const S=e.querySelector("#exam-runner-slot");S&&new ze().mount(S,{exercises:this.activeQuestions,harakatMode:t.harakatMode,finalCheckMode:!0,onComplete:q})},f=()=>{const c=o.some(I=>I.number===0),h=o[0]?.number??(c?0:1),v=d.filter(I=>I.scope!=="placement"),w=this.scopeFilter==="all"?v:v.filter(I=>I.scope===this.scopeFilter),y=t.profile?.role==="admin"||t.profile?.role==="teacher",q=[...o].sort((I,U)=>I.number-U.number),S=new Map(q.map(I=>[I.id,I.number])),b=[...t.overview?.modules??[]].filter(I=>I.status==="published").sort((I,U)=>{const V=S.get(I.level_id)??99,W=S.get(U.level_id)??99;return V!==W?V-W:(I.sort??I.number)-(U.sort??U.number)}),$=new Map(b.map(I=>[I.id,I])),R=[...t.overview?.chapters??[]].filter(I=>I.status==="published").sort((I,U)=>{const V=$.get(I.module_id),W=$.get(U.module_id),Z=V?S.get(V.level_id)??99:99,te=W?S.get(W.level_id)??99:99;if(Z!==te)return Z-te;const ne=V?V.sort??V.number:99,H=W?W.sort??W.number:99;return ne!==H?ne-H:(I.sort??I.number)-(U.sort??U.number)}),T=I=>['<option value="">Все модули</option>',...(I?b.filter(V=>V.level_id===I):b).map(V=>{const W=S.get(V.level_id),Z=!I&&W!==void 0?`L${W} · `:"";return`<option value="${V.id}">${s(Z+V.title)}</option>`})].join(""),M=(I,U)=>['<option value="">Все главы выбранного уровня/модуля</option>',...R.filter(W=>{const Z=$.get(W.module_id);return!(U&&W.module_id!==U||I&&Z?.level_id!==I)}).map(W=>{const Z=$.get(W.module_id),te=Z?S.get(Z.level_id):void 0,ne=!I&&te!==void 0?`L${te} · `:"";return`<option value="${W.id}">${s(ne+W.title)}</option>`})].join(""),C=t.focusExamId?v.find(I=>I.id===t.focusExamId):void 0,B=C?t.progression?.isExamUnlocked(C)??{unlocked:!0,reason:null}:null;e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${s(this.flash)}</b></div>`:""}

          ${C&&B?.unlocked?`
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
                      ${q.map(I=>`<option value="${I.id}">${s(I.title)}</option>`).join("")}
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
                      ${u.map(I=>`<option value="${I.id}">${s(I.name)}</option>`).join("")}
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
            ${w.map(I=>{const U=n.filter(ne=>ne.exam_id===I.id),V=U.reduce((ne,H)=>Math.max(ne,H.score_pct??0),0),W=U.some(ne=>ne.passed)||!!t.progression?.passedExamIds.has(I.id),Z=I.config?.question_count??10,te=t.progression?.isExamUnlocked(I)??{unlocked:!0,reason:null};return`
                  <article class="card ${te.unlocked?"":"is-locked"}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${s(Ns(I.scope))}</span>
                        <div class="row" style="gap:6px">
                          ${te.unlocked?W?`<span class="badge ok">${s(a("ex_passed_badge"))}${V>0?` · ${V}%`:""}</span>`:U.length>0?`<span class="badge warn">${s(a("ex_best_badge"))}: ${V}%</span>`:"":`<span class="badge lock-badge">${me} <span>${s(a("home_in_order"))}</span></span>`}
                          ${y&&I.scope==="group_custom"?`<button type="button" class="btn outline sm" style="padding:2px 8px" title="Удалить авторский экзамен" data-del-exam="${s(I.id)}" data-del-exam-title="${s(I.title)}">🗑</button>`:""}
                        </div>
                      </div>
                      <h3 style="margin:10px 0 6px">${s(I.title)}</h3>
                      ${y&&I.group_id?`<div class="small muted" style="margin:0 0 6px">👥 ${s(u.find(ne=>ne.id===I.group_id)?.name||"Учебная группа")}${I.student_ids&&I.student_ids.length>0?` · лично для ${I.student_ids.length} уч.`:" · вся группа"}</div>`:""}
                      <p class="small muted" style="margin:0 0 12px">
                        ${s(a("ex_card_meta").replace("{q}",String(Z)).replace("{m}",String(I.time_limit_min)).replace("{p}",String(I.pass_pct)))}
                      </p>
                      ${!te.unlocked&&te.reason?`<div class="gate-lock-note" style="margin:0 0 12px">${me} <span>${s(te.reason)}</span></div>`:""}
                    </div>
                    <button
                      type="button"
                      class="btn ${te.unlocked?W?"outline":"":"outline"} sm"
                      data-start-exam="${s(I.id)}"
                      ${te.unlocked?"":"disabled"}
                    >
                      ${s(te.unlocked?U.length>0||W?a("ex_card_retake_btn"):a("ex_card_start_btn"):a("ex_card_locked_btn"))}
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
                    ${n.map(I=>{const U=d.find(Z=>Z.id===I.exam_id),V=I.recommended_level_id?o.find(Z=>Z.id===I.recommended_level_id):void 0,W=I.finished_at?new Date(I.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${s(U?.title||a("ex_default_name"))}</b></td>
                            <td>#${I.attempt_no}</td>
                            <td><b>${I.score_pct??0}%</b></td>
                            <td>
                              ${U?.scope==="placement"?`<span class="badge ok">${s(a("ex_rec_badge"))}: ${s(V?.code||`L${h}`)}</span>`:I.passed?`<span class="badge ok">${s(a("ex_status_passed"))}</span>`:`<span class="badge danger-badge">${s(a("ex_status_failed"))}</span>`}
                            </td>
                            <td class="small muted">${s(W)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:`<p class="small muted" style="margin:0">${s(a("auth_desc_signin"))}</p>`}
          </section>
        `,e.querySelectorAll("[data-ex-filter]").forEach(I=>{I.addEventListener("click",()=>{this.scopeFilter=I.dataset.exFilter||"all",f()})}),e.querySelectorAll("[data-start-exam]").forEach(I=>{I.addEventListener("click",()=>{const U=d.find(V=>V.id===I.dataset.startExam);U&&m(U)})});const j=e.querySelector("#ex-create-level"),N=e.querySelector("#ex-create-module"),_=e.querySelector("#ex-create-chapter"),k=e.querySelector("#ex-create-qcount"),E=e.querySelector("#ex-pool-hint"),A=async()=>{if(!E||!k)return;const I=Number(j?.value||0)||null,U=Number(N?.value||0)||null,V=Number(_?.value||0)||null;E.textContent="Подсчёт доступных вопросов…";try{const W=await hn(I,U,V),Z=Math.max(3,Math.min(100,W));k.max=String(Z),W>0&&Number(k.value)>Z&&(k.value=String(Z)),W===0?E.innerHTML='<span style="color:var(--danger)">В выбранной области пока нет опубликованных вопросов.</span>':W>=100?E.innerHTML=`Доступно вопросов: <b style="color:var(--ok)">${W}</b> (можно задать до 100)`:E.innerHTML=`Доступно вопросов: <b style="color:var(--brand)">${W}</b> (максимум здесь: ${W})`}catch{E.textContent="Можно задать от 3 до 100 вопросов."}};y&&A(),j?.addEventListener("change",()=>{const I=Number(j.value)||null;N&&(N.innerHTML=T(I)),_&&(_.innerHTML=M(I,null)),A()}),N?.addEventListener("change",()=>{const I=Number(j?.value||0)||null,U=Number(N.value)||null;_&&(_.innerHTML=M(I,U)),A()}),_?.addEventListener("change",()=>{A()});const G=e.querySelector("#ex-create-group"),re=e.querySelector("#ex-create-students-wrap"),Y=e.querySelector("#ex-create-students-list"),z=e.querySelector("#ex-students-summary"),D=new Set,K=()=>{z&&(D.size===0?(z.textContent="Вся группа (или отметьте конкретных 1, 2, 3… учеников)",z.style.color="var(--ink)"):(z.textContent=`✓ Назначено лично выбранным ученикам: ${D.size} чел.`,z.style.color="var(--brand)"))};G?.addEventListener("change",async()=>{const I=G.value;if(D.clear(),K(),!I){re&&(re.style.display="none"),Y&&(Y.innerHTML="");return}re&&(re.style.display=""),Y&&(Y.innerHTML='<span class="small muted">Загрузка списка учеников…</span>');try{const U=await Ut(I);if(!Y)return;if(!U.length){Y.innerHTML='<span class="small muted">В этой группе пока нет учеников.</span>';return}Y.innerHTML=U.map(V=>`
                  <label class="row small" style="gap:8px;cursor:pointer">
                    <input type="checkbox" class="ex-student-cb" value="${s(V.student_id)}" style="width:16px;height:16px;accent-color:var(--brand)" />
                    <span><b>${s(V.full_name||"Ученик")}</b> <span class="muted">(${s(V.level_title||"L0")})</span></span>
                  </label>
                `).join(""),Y.querySelectorAll(".ex-student-cb").forEach(V=>{V.addEventListener("change",()=>{V.checked?D.add(V.value):D.delete(V.value),K()})})}catch(U){Y&&(Y.innerHTML=`<span class="small" style="color:var(--danger)">Не удалось загрузить учеников: ${s(U.message)}</span>`)}}),e.querySelector("#ex-students-clear")?.addEventListener("click",()=>{D.clear(),Y?.querySelectorAll(".ex-student-cb").forEach(I=>{I.checked=!1}),K()}),e.querySelector("#ex-students-all")?.addEventListener("click",()=>{Y?.querySelectorAll(".ex-student-cb").forEach(I=>{I.checked=!0,D.add(I.value)}),K()}),e.querySelectorAll("[data-del-exam]").forEach(I=>{I.addEventListener("click",async()=>{const U=I.dataset.delExam||"",V=I.dataset.delExamTitle||"экзамен";if(U&&window.confirm(`Удалить авторский экзамен «${V}»?`))try{await mn(U),this.flash=`Экзамен «${V}» удалён.`,await p()}catch(W){this.flash=`Ошибка удаления экзамена: ${W.message}`,f()}})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async I=>{I.preventDefault();const U=new FormData(I.currentTarget);try{const V=U.get("chapter_id")?Number(U.get("chapter_id")):null;let W=U.get("module_id")?Number(U.get("module_id")):null,Z=U.get("level_id")?Number(U.get("level_id")):null;if(V&&t.overview){const fe=t.overview.chapters.find(ve=>ve.id===V);fe&&(W=fe.module_id)}if(W&&!Z&&t.overview){const fe=t.overview.modules.find(ve=>ve.id===W);fe&&(Z=fe.level_id)}const te=String(U.get("title")||"").trim(),ne=String(U.get("group_id")||"").trim()||null,H=ne&&D.size>0?[...D]:null,xe=U.get("notify_students")!==null;if(await pn({scope:String(U.get("scope")||"group_custom"),title:te,level_id:Z,module_id:W,chapter_id:V,group_id:ne,student_ids:H,question_count:Number(U.get("question_count")||10),time_limit_min:Number(U.get("time_limit_min")||15),pass_pct:Number(U.get("pass_pct")||80),status:"published",created_by:t.studentId}),ne&&xe)try{if(H&&H.length>0)for(const fe of H)await Ft({title:`Назначен экзамен: ${te}`,body:`Преподаватель назначил вам экзамен «${te}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"student",audienceRef:fe});else await Ft({title:`Новый экзамен: ${te}`,body:`Преподаватель открыл экзамен «${te}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"group",audienceRef:ne})}catch{}this.flash=H&&H.length>0?`✓ Экзамен назначен лично выбранным ученикам (${H.length} чел.)!`:ne?"✓ Экзамен опубликован для выбранной группы!":"✓ Новый экзамен создан и опубликован!",await p()}catch(V){this.flash=`Ошибка создания экзамена: ${V.message}`,f()}})};if(t.autoStartPlacement){t.onClearAutoStartPlacement?.();const c=d.find(h=>h.scope==="placement"&&h.status==="published");if(c){await m(c);return}}f()}catch(d){e.innerHTML=`<div class="card"><p style="color:var(--danger)">${s(a("ex_load_err"))}: ${s(d.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const js={ru:{title:"Рейтинг группы",week:"Неделя",today:"Сегодня",all:"Всё время",words:"выучено слов",you:"Вы",showAll:"Показать всю группу",showTop:"Свернуть до Топ-5",weekNote:"Очки с понедельника. Каждую неделю рейтинг начинается заново.",todayNote:"Очки, набранные учениками группы за сегодняшний день.",allNote:"Общий рейтинг группы за всё время обучения.",empty:"В группе пока нет участников.",loading:"Загрузка рейтинга…"},tt:{title:"Төркем рейтингы",week:"Атна",today:"Бүген",all:"Бөтен вакыт",words:"өйрәнелгән сүз",you:"Сез",showAll:"Бөтен төркемне күрсәтү",showTop:"Топ-5 кә калдыру",weekNote:"Очколар дүшәмбедән санала. Һәр атна саен рейтинг яңадан башлана.",todayNote:"Төркем укучылары бүген җыйган очколар.",allNote:"Бөтен уку дәверендәге гомуми төркем рейтингы.",empty:"Төркемдә әлегә катнашучылар юк.",loading:"Рейтинг йөкләнә…"},uz:{title:"Guruh reytingi",week:"Hafta",today:"Bugun",all:"Barcha vaqt",words:"oʻrganilgan soʻz",you:"Siz",showAll:"Butun guruhni koʻrsatish",showTop:"Top-5 ga yigʻish",weekNote:"Ballar dushanbadan hisoblanadi. Har hafta reyting qaytadan boshlanadi.",todayNote:"Guruh oʻquvchilari bugun toʻplagan ballar.",allNote:"Barcha oʻqish davridagi umumiy guruh reytingi.",empty:"Guruhda hozircha ishtirokchilar yoʻq.",loading:"Reyting yuklanmoqda…"},"uz-Cyrl":{title:"Гуруҳ рейтинги",week:"Ҳафта",today:"Бугун",all:"Барча вақт",words:"ўрганилган сўз",you:"Сиз",showAll:"Бутун гуруҳни кўрсатиш",showTop:"Топ-5 га йиғиш",weekNote:"Баллар душанбадан ҳисобланади. Ҳар ҳафта рейтинг қайтадан бошланади.",todayNote:"Гуруҳ ўқувчилари бугун тўплаган баллар.",allNote:"Барча ўқиш давридаги умумий гуруҳ рейтинги.",empty:"Гуруҳда ҳозирча иштирокчилар йўқ.",loading:"Рейтинг юкланмоқда…"},tg:{title:"Рейтинги гурӯҳ",week:"Ҳафта",today:"Имрӯз",all:"Ҳама вақт",words:"калимаи омӯхташуда",you:"Шумо",showAll:"Нишон додани тамоми гурӯҳ",showTop:"Ҷамъ кардан то Топ-5",weekNote:"Имтиёзҳо аз рӯзи душанбе ҳисоб мешаванд. Ҳар ҳафта рейтинг аз нав оғоз мешавад.",todayNote:"Имтиёзҳое, ки шогирдони гурӯҳ имрӯз ба даст овардаанд.",allNote:"Рейтинги умумии гурӯҳ барои тамоми давраи омӯзиш.",empty:"Дар гурӯҳ ҳанӯз иштирокчиён нестанд.",loading:"Боркунии рейтинг…"}};function vn(i){return i===1?"🥇":i===2?"🥈":i===3?"🥉":String(i)}async function bn(i,e){if(!e){i.innerHTML="";return}const{data:t,error:a}=await x.from("group_members").select("group_id, groups(id, name, archived_at)").eq("student_id",e);if(a||!t?.length){i.innerHTML="";return}const d=[];for(const c of t)c.groups&&!c.groups.archived_at&&d.push({id:c.groups.id,name:c.groups.name});if(!d.length){i.innerHTML="";return}let n=d[0].id,o="week",l=!1,u=[],p=!0;const m=async()=>{p=!0,f();const{data:c,error:h}=await x.rpc("get_group_leaderboard",{p_group_id:n,p_period:o});p=!1,u=!h&&Array.isArray(c)?c:[],f()},r=(c,h,v)=>{const w=v?"border-color:var(--gold);background:rgba(228,173,59,.14)":"border-color:var(--border);background:var(--bg)",y=c.is_me?`${c.full_name} (${h.you})`:c.full_name;return`
      <div class="row" style="justify-content:space-between;padding:10px 14px;border-radius:14px;border:1px solid;${w}">
        <div class="row" style="gap:12px;min-width:0">
          <div style="min-width:26px;text-align:center;font-weight:800;font-size:${c.rank<=3?"18px":"15px"}">
            ${vn(c.rank)}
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
    `},f=()=>{const c=js[P.prefs.lang]||js.ru,h=d.find(S=>S.id===n)??d[0],v=l?u:u.slice(0,5),w=u.find(S=>S.is_me),y=!l&&w&&!v.some(S=>S.is_me),q=o==="week"?c.weekNote:o==="today"?c.todayNote:c.allNote;i.innerHTML=`
      <section class="card" style="margin-top:16px;margin-bottom:16px">
        <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <h3 style="margin:0;font-size:19px">🏆 ${s(c.title)} «${s(h.name)}»</h3>
          ${d.length>1?`<select id="lb-group-select" class="admin-select" style="width:auto;padding:4px 10px;font-size:13px">
                   ${d.map(S=>`<option value="${S.id}" ${S.id===n?"selected":""}>${s(S.name)}</option>`).join("")}
                 </select>`:""}
        </div>

        <div class="row" style="gap:6px;margin-bottom:12px;flex-wrap:wrap">
          <button type="button" class="seg-btn ${o==="week"?"active":""}" data-lb-period="week">${s(c.week)}</button>
          <button type="button" class="seg-btn ${o==="today"?"active":""}" data-lb-period="today">${s(c.today)}</button>
          <button type="button" class="seg-btn ${o==="all"?"active":""}" data-lb-period="all">${s(c.all)}</button>
        </div>

        ${p?`<p class="small muted" style="margin:0">${s(c.loading)}</p>`:u.length===0?`<p class="small muted" style="margin:0">${s(c.empty)}</p>`:`
          <div class="list-stack" style="gap:8px">
            ${v.map(S=>r(S,c,S.is_me)).join("")}
            ${y&&w?`<div style="margin-top:4px">${r(w,c,!0)}</div>`:""}
          </div>
          ${u.length>5?`<button type="button" class="btn outline sm" id="lb-toggle-all" style="margin-top:10px;width:100%">
                   ${s(l?c.showTop:`${c.showAll} (${u.length})`)}
                 </button>`:""}
          <p class="small muted" style="margin:10px 0 0">${s(q)}</p>
        `}
      </section>
    `,i.querySelector("#lb-group-select")?.addEventListener("change",S=>{n=S.target.value||d[0].id,l=!1,m()}),i.querySelectorAll("[data-lb-period]").forEach(S=>{S.addEventListener("click",()=>{const b=S.dataset.lbPeriod||"week";b!==o&&(o=b,m())})}),i.querySelector("#lb-toggle-all")?.addEventListener("click",()=>{l=!l,f()})};await m()}const ba="ar_last_lesson_id",yn="ar_placement_done";function _n(i){try{localStorage.setItem(ba,String(i))}catch{}}function wn(){try{const i=localStorage.getItem(ba),e=i?Number(i):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function $n(i,e){const t=e.overview,a=t?.levels??[],d=t?.modules??[],n=t?.chapters??[],o=(t?.lessons??[]).filter(O=>O.status==="published"),l=new Set(o.map(O=>O.id)),u=e.profile,p=Xt(),m=new Set,r=new Set;for(const[O,F]of Object.entries(p)){const X=Number(O);l.has(X)&&(F.best_score>=he&&m.add(X),F.golden&&r.add(X))}let f=0,c=0,h=!1;if(e.userId){const O=Zt(u?.tz||"Europe/Moscow"),F=`home_stats:${e.userId}`,X=se=>{if(se){for(const le of se.completedIds)l.has(le)&&m.add(le);for(const le of se.goldenIds)l.has(le)&&r.add(le);f=se.learnedWords,c=se.passedExams,h=se.dayIso===O?se.normDoneToday:!1}};if(!ie())X(await we(F));else try{const[se,le,be,$e]=await Promise.all([x.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),x.from("word_progress").select("stage, known").eq("student_id",e.userId),x.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),x.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",O).maybeSingle()]);for(const ue of se.data??[])l.has(ue.lesson_id)&&((ue.best_score>=he||ue.completed_at)&&m.add(ue.lesson_id),ue.golden&&r.add(ue.lesson_id));f=(le.data??[]).filter(ue=>at(ue)).length,c=(be.data??[]).filter(ue=>ue.passed&&ue.exams?.scope!=="placement").length,h=!!$e.data?.completed_at,lt(F,{completedIds:[...m],goldenIds:[...r],learnedWords:f,passedExams:c,normDoneToday:h,dayIso:O})}catch{X(await we(F))}}const v=e.progression??null,w=O=>!v||v.unlockedLessonIds.has(O),y=u?.current_level_id?a.find(O=>O.id===u.current_level_id):void 0,q=wn(),S=q&&w(q)?o.find(O=>O.id===q):void 0,b=(()=>{if(!S)return;const O=n.find(X=>X.id===S.chapter_id),F=O?d.find(X=>X.id===O.module_id):void 0;return F?a.find(X=>X.id===F.level_id):void 0})(),$=a.find(O=>d.some(F=>F.level_id===O.id)&&(!v||v.unlockedLevelIds.has(O.id))),R=a.find(O=>d.some(F=>F.level_id===O.id)),T=(y&&(!v||v.unlockedLevelIds.has(y.id))?y:void 0)??b??$??R??a[0]??null,M=T?d.filter(O=>O.level_id===T.id):[],C=M.flatMap(O=>n.filter(F=>F.module_id===O.id).flatMap(F=>o.filter(X=>X.chapter_id===F.id))),B=C.filter(O=>m.has(O.id)).length,j=Math.max(1,C.length),N=C.length>0?Math.min(100,Math.round(B/j*100)):0,_=C.filter(O=>w(O.id)),k=o.filter(O=>w(O.id));let E;if(S&&!m.has(S.id))E=S;else if(S&&m.has(S.id)){const O=_.findIndex(F=>F.id===S.id);O>=0&&(E=_.slice(O+1).find(F=>!m.has(F.id))||_.find(F=>!m.has(F.id)))}E||(E=_.find(O=>!m.has(O.id))||k.find(O=>!m.has(O.id))||S||_[_.length-1]||k[0]||o[0]);const A=(()=>{const O=C.length>0?C:o,F=O.filter(le=>w(le.id)&&!m.has(le.id)),X=O.find(le=>!w(le.id)),se=[...F.slice(0,3)];return X&&se.length<3&&se.push(X),se.length>0?se:_.slice(0,3)})(),G=(()=>{try{return localStorage.getItem(yn)==="1"}catch{return!1}})(),re=!u?.placement_completed_at&&!G&&u?.study_mode!=="group"&&m.size===0;let Y="Следующий шаг",z=E?E.title:"Выберите модуль для старта",D="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",K="Продолжить урок →",I=()=>{E?e.onOpenLesson(E):e.onOpenStudyAll()};const U=M.flatMap(O=>n.filter(F=>F.module_id===O.id)),V=v?U.find(O=>{const F=v.chapters.get(O.id);return!!(F&&F.unlocked&&!F.completed)}):void 0,W=V?v?.chapters.get(V.id):void 0,Z=v?M.find(O=>{const F=v.modules.get(O.id);return!!(F&&F.unlocked&&F.chaptersOk&&!F.completed)}):void 0,te=Z?v?.modules.get(Z.id):void 0,ne=P.prefs.lang,H=O=>L(ne,O);re&&m.size===0?(Y=H("home_rec_start_badge"),z=H("home_rec_start_title"),D=H("home_rec_start_desc"),K=H("home_rec_start_cta"),I=e.onOpenPlacement):te?.moduleExamId&&e.onOpenExamId?(Y="Рубеж модуля",z=te.moduleExamTitle||"Сдайте итоговый экзамен модуля",D="Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.",K="Сдать экзамен модуля →",I=()=>e.onOpenExamId?.(te.moduleExamId)):V&&W&&W.lessonsOk&&!W.wordsOk?(Y="Рубеж главы · Слова",z=`Закрепите 70% слов: ${V.title}`,D=`Все уроки главы сданы! В Практике освоено ${W.wordsPracticed} из ${W.wordsTotal} слов (нужно минимум ${W.wordsRequired}).`,K="Закрепить слова главы →",I=()=>{if(e.onPracticeChapterWords){const O=W.unpracticedWordIds.length>0?W.unpracticedWordIds:W.wordIds;e.onPracticeChapterWords(V.title,O,W.wordIds)}else e.onOpenDailyNorm()}):W&&W.examReady&&!W.examPassed&&W.chapterExamId?(Y="Рубеж главы · Экзамен",z=W.chapterExamTitle||"Сдайте экзамен главы",D="Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.",K="Сдать экзамен главы →",I=()=>{e.onOpenExamId?e.onOpenExamId(W.chapterExamId):e.onOpenExams()}):e.userId&&!h?(Y=H("home_rec_daily_badge"),z=u?.daily_goal?H("home_rec_daily_title").replace("{n}",String(u.daily_goal)):H("home_rec_daily_setup"),D=H("home_rec_daily_desc"),K=H("home_rec_daily_cta"),I=e.onOpenDailyNorm):C.length>0&&B>=C.length&&(Y="Аттестация уровня",z="Все уроки текущего уровня пройдены",D="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",K="Открыть экзамены →",I=e.onOpenExams);const xe=[{label:H("home_lessons_passed"),value:`${m.size} ${r.size>0?`(${H("study_golden")}: ${r.size})`:""}`.trim(),accent:m.size>0},{label:H("home_words_and_exams"),value:`${f} ${H("home_unit_words")} · ${c} ${H("home_unit_exams")}`,accent:f>0||c>0},{label:H("home_streak_and_xp"),value:`${u?.streak??0} ${H("home_unit_days")} · ${u?.xp??0} XP`,accent:(u?.streak??0)>0||(u?.xp??0)>0}],fe=u?.role==="teacher"||u?.role==="admin",ve=u?.role==="admin";Y==="Следующий шаг"&&(Y=H("home_next_step")),K==="Продолжить урок →"&&(K=H("home_continue_lesson"));const je=(e.profile?.full_name||"").trim().split(/\s+/)[0]||"",Oe=`${H("home_hero_title")}${je?`, ${je}`:""}!`;i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${s(e.flash)}</div>`:""}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">${s(H("home_badge"))}</span>
          ${T?`<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   ${s(H("home_cur_level"))}: ${s(T.code)} · ${s(T.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}
                 </span>`:""}
        </div>
        <h1>${s(Oe)}</h1>
        <p class="hero-sub">
          ${s(H("home_hero_sub"))}
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>${s(H("home_progress_level"))} (${s(T?.code||"L1")})</span>
            <b>${B} / ${C.length} · ${N}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${N}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${E?`<button type="button" class="btn gold" id="home-btn-continue" title="${s(E.title)}">
                   ${s(H("home_continue"))}
                 </button>`:`<button type="button" class="btn gold" id="home-btn-study">${s(H("home_goto_study"))}</button>`}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">${s(H("home_daily_norm"))}</button>
          ${re?`<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">${s(H("home_placement"))}</button>`:""}
        </div>
        ${E?`<div class="small" style="margin-top:10px;opacity:0.88">
                 ${s(H("home_cur_lesson"))}: <b>${s(E.title)}</b>
               </div>`:""}
      </div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${h?"ok":""}">${s(H(h?"home_daily_norm_done":"home_daily_norm"))}</span>
          <span class="small muted">${u?.daily_goal?`${u.daily_goal} ${s(H("home_unit_words_day"))}`:""}</span>
        </div>
        <h3 style="margin:10px 0 4px">${s(H(h?"home_great_streak":"home_words_of_day"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${s(H("prac_sub"))}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">${s(H("home_open_words_practice"))}</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${s(Y)}</span>
        <h3 style="margin:10px 0 4px">${s(z)}</h3>
        <p class="small muted" style="margin:0 0 12px">${s(D)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${s(K)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">${s(H("home_achievements"))}</span>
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
            <b>${s(H(ve?"home_staff_admin":"home_staff_teacher"))}</b>
            <div class="small muted">${s(H(ve?"home_staff_desc_admin":"home_staff_desc_teacher"))}</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">${s(H("home_btn_teacher"))}</button>
            ${ve?`<button type="button" class="btn sm" id="home-open-admin">${s(H("home_btn_admin"))}</button>`:""}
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
            <span class="ar" style="font-size:20px;color:var(--brand)">${Zs(T.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${s(T.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">${s(H("home_all_levels"))}</button>
      </div>

      <div class="modules-grid">
        ${M.map(O=>{const F=v?.modules.get(O.id),X=!F||F.unlocked,se=n.filter(ye=>ye.module_id===O.id),le=se.flatMap(ye=>o.filter(Ve=>Ve.chapter_id===ye.id)),be=le.filter(ye=>m.has(ye.id)).length,$e=le.length>0?Math.round(be/le.length*100):0;return`
              <button
                type="button"
                class="card module-card ${X?"":"is-locked"}"
                data-home-module="${O.id}"
                ${X?"":"disabled"}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${se.length} ${s(H("home_unit_ch"))} · ${le.length} ${s(H("home_unit_les"))}</span>
                  ${X?F?.completed?`<span class="badge ok">${Kt} <span>${s(H("home_completed"))}</span></span>`:`<span class="badge ${be>0?"ok":""}">${$e}%</span>`:`<span class="badge lock-badge">${me} <span>${s(H("home_in_order"))}</span></span>`}
                </div>
                <div class="module-card-title">${s(O.title)}</div>
                ${O.title_ar?`<div class="ar module-card-ar">${s(O.title_ar)}</div>`:""}
                ${O.description?`<p class="small muted module-card-desc">${s(O.description)}</p>`:""}
                <div class="module-card-footer">
                  ${!X&&F?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${me} <span>${s(F.lockReason)}</span></div>`:""}
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${$e}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">${s(H("home_passed_of"))}: <b>${be}</b> / ${le.length}</span>
                    <span class="module-card-cta">${s(H(X?"home_open_module":"home_locked"))}</span>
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
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">${s(H("home_upcoming_title"))}</h2>
          <p class="small muted" style="margin:2px 0 0">${s(H("home_upcoming_sub"))}</p>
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
                    ${m.has(O.id)?'<span class="badge ok">Пройден</span>':X?"":`<span class="badge lock-badge">${me} <span>Следующий по очереди</span></span>`}
                  </div>
                  <div class="lesson-row-title">${s(O.title)}</div>
                  ${O.title_ar?`<div class="ar small muted lesson-row-ar">${s(O.title_ar)}</div>`:""}
                  ${!X&&F?.lockReason?`<div class="small muted" style="margin-top:3px">${s(F.lockReason)}</div>`:""}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">${X?"→":me}</span>
              </button>
            `}).join("")}
      </div>
    `:""}
  `,i.querySelector("#home-btn-continue")?.addEventListener("click",()=>{E&&e.onOpenLesson(E)}),i.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),i.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#widget-rec-action")?.addEventListener("click",I),i.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.());const rt=i.querySelector("#home-group-leaderboard-slot");rt&&e.userId&&ie()&&bn(rt,e.userId),i.querySelectorAll("[data-home-module]").forEach(O=>{O.addEventListener("click",()=>{const F=Number(O.dataset.homeModule);v&&v.modules.get(F)?.unlocked===!1||T&&F&&e.onOpenModuleInStudy(T.id,F)})}),i.querySelectorAll("[data-home-lesson]").forEach(O=>{O.addEventListener("click",()=>{const F=Number(O.dataset.homeLesson);if(v&&v.lessons.get(F)?.unlocked===!1)return;const X=o.find(se=>se.id===F);X&&e.onOpenLesson(X)})})}const et="https://live.darulmaarif.ru";async function xn(){const{data:i}=await x.from("app_settings").select("value").eq("key","live_server_url").maybeSingle(),e=i?.value?.trim();return e?e.replace(/\/+$/,""):et}async function kn(i){const{data:e,error:t}=await x.rpc("set_live_server_url",{p_url:i});if(t)throw t;return String(e||et)}async function Sn(){const{data:i,error:e}=await x.rpc("live_whoami");if(e)throw e;return i??null}async function Qt(){const{data:i,error:e}=await x.rpc("live_audience_get");if(e)throw e;const t=i??{};return{male:t.male??{mode:"all",students:[]},female:t.female??{mode:"all",students:[]}}}async function Ln(i,e,t){const{error:a}=await x.rpc("live_audience_set",{p_section:i,p_mode:e,p_ids:e==="selected"?t:[]});if(a)throw a}async function En(i){const{data:e,error:t}=await x.rpc("live_notify",{p_title:i.title,p_body:i.body,p_section:i.section});if(t)throw t;const d=(Array.isArray(e)?e:[]).reduce((n,o)=>n+Number(o.count??0),0);return(async()=>{try{const n=await Qt(),o=p=>p.students.filter(m=>p.mode==="all"||m.on).map(m=>m.id),l=new Set;(i.section==="male"||i.section===null)&&o(n.male).forEach(p=>l.add(p)),(i.section==="female"||i.section===null)&&o(n.female).forEach(p=>l.add(p));const u=[...l];u.length>0&&await x.functions.invoke("send-push",{body:{student_ids:u,title:i.title,body:i.body,data:{target:"live"}}})}catch{}})(),d}function qn(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class In{liveFrame=null;liveOrigin=et;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,t=!1){if(!(e===this.keepAwakeActive&&!t)){this.keepAwakeActive=e;try{const a=window.Capacitor?.Plugins?.KeepAwake;a&&(e?await a.keepAwake():await a.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const a=this.wakeLock;this.wakeLock=null,await a.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await x.auth.getSession(),t=e.session?.access_token;t&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:t},this.liveOrigin)}catch{}}async mount(e,t){if(this.unmount(),!t.userId||!t.profile){e.innerHTML=`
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
      `,e.querySelector("#live-offline-retry")?.addEventListener("click",()=>{this.mount(e,t)});return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const a=t.profile.role==="admin",d=a||t.profile.role==="teacher";let n=et,o=null;try{[n,o]=await Promise.all([xn(),Sn()])}catch(c){const h=String(c?.message||"").toLowerCase(),v=!ie()||h.includes("load failed")||h.includes("failed to fetch");e.innerHTML=v?`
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
        `,e.querySelector("#live-offline-retry")?.addEventListener("click",()=>{this.mount(e,t)});return}if(!d){const c=o?.classes??[];if(c.length===0){e.innerHTML=`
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
        `;return}}try{this.liveOrigin=new URL(n).origin}catch{this.liveOrigin=et}const l=qn()?"camera; microphone; autoplay; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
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
    `;const u=e.querySelector("#live-iframe-host");if(u){const c=document.createElement("iframe");c.title=d?"Видеокласс":"Прямой эфир",c.allow=l,c.src=`${n}/`,u.appendChild(c),this.liveFrame=c,c.addEventListener("load",()=>{this.sendVkAuthToken()})}this.boundOnMessage=c=>{if(c.origin!==this.liveOrigin||!this.liveFrame||c.source!==this.liveFrame.contentWindow||!c.data)return;const h=c.data.type;h==="vk-ready"?this.sendVkAuthToken():h==="vk-need-auth"&&x.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken())},window.addEventListener("message",this.boundOnMessage);const{data:p}=x.auth.onAuthStateChange(c=>{(c==="TOKEN_REFRESHED"||c==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>p.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",t.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${n}/`)});const m=e.querySelector("#live-stage-wrap"),r=e.querySelector("#live-exit-fs"),f=c=>{this.fullscreenMode=c,m?.classList.toggle("fullscreen",c),document.body.classList.toggle("live-fullscreen-on",c),r&&(r.hidden=!c)};e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{f(!this.fullscreenMode)}),r?.addEventListener("click",()=>f(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async c=>{c.preventDefault();const h=new FormData(c.target),v=String(h.get("url")||"").trim();if(v)try{const w=await kn(v);this.flash=`✓ Адрес видеосервера обновлён: ${w}`,await this.mount(e,t)}catch(w){this.flash=`Ошибка сохранения адреса: ${w.message}`,await this.mount(e,t)}})}}const ss="ar_listening_comp_progress_v1";function Fe(){try{const i=localStorage.getItem(ss);if(!i)return{};const e=JSON.parse(i);return e&&typeof e=="object"?e:{}}catch{return{}}}function Os(i,e,t,a){if(!(!i||t<=0))try{const d=Fe(),n=d[i];d[i]={bestCorrect:Math.max(n?.bestCorrect??0,e),total:t,xpAwarded:!!(n?.xpAwarded||a),updatedAt:new Date().toISOString()},localStorage.setItem(ss,JSON.stringify(d))}catch{}}async function ya(i){if(i)try{const{data:e,error:t}=await x.from("listening_progress").select("code, best_correct, total, xp_awarded, updated_at").eq("student_id",i);if(t||!e)return;const a=Fe();for(const d of e){const n=a[d.code];a[d.code]={bestCorrect:Math.max(n?.bestCorrect??0,Number(d.best_correct||0)),total:Number(d.total||4),xpAwarded:!!(n?.xpAwarded||d.xp_awarded),updatedAt:d.updated_at||n?.updatedAt||new Date().toISOString()}}localStorage.setItem(ss,JSON.stringify(a))}catch{}}function as(i){const e=i.payload;if(!e||!Array.isArray(e.questions)||!Array.isArray(e.transcript))return null;const t=String(e.audio_url||i.audio_url||"").trim();return t?{code:String(e.code||`ex_${i.id}`),title_ar:String(e.title_ar||i.prompt_ar||""),title_ru:String(e.title_ru||i.prompt_ru||""),title_i18n:e.title_i18n??void 0,mode:e.mode==="monolog"?"monolog":"dialog",audio_url:t,transcript:e.transcript,questions:e.questions}:null}function _a(i,e){return i.title_i18n?.[e]||i.title_ru||i.title_ar}function An(i,e){return i.tr_i18n?.[e]||i.ru||""}function Tn(i,e){if(i.length<2)return{options:[...i],correctIdx:e};const t=i.map((a,d)=>({text:a,origIdx:d}));for(let a=0;a<8;a++){const d=[...t];for(let n=d.length-1;n>0;n--){const o=Math.floor(Math.random()*(n+1));[d[n],d[o]]=[d[o],d[n]]}if(d.some((n,o)=>n.origIdx!==o)||a===7)return{options:d.map(n=>n.text),correctIdx:d.findIndex(n=>n.origIdx===e)}}return{options:[...i],correctIdx:e}}function ct(i){if(!Number.isFinite(i)||i<0)return"0:00";const e=Math.floor(i),t=Math.floor(e/60),a=e%60;return`${t}:${a<10?"0":""}${a}`}let Ne=null;function Ee(){if(Ne){try{Ne.pause(),Ne.currentTime=0}catch{}Ne=null}}class wa{audio=null;speed=1;answers=new Map;checked=!1;awardedXpNow=0;prepared=[];unmount(){if(this.audio){try{this.audio.pause()}catch{}Ne===this.audio&&(Ne=null),this.audio=null}}mount(e,t){Ee(),this.unmount();const a=as(t.exercise);if(!a){e.innerHTML='<div class="card"><p class="muted" style="margin:0">Аудирование недоступно.</p></div>';return}const d=()=>{this.answers=new Map,this.checked=!1,this.awardedXpNow=0,this.prepared=a.questions.map(u=>{if(u.kind==="tf")return{id:u.id,kind:"tf",prompt_ar:u.prompt_ar,options:[...u.options_ar],correctIdx:u.correct_index};const p=Tn(u.options_ar,u.correct_index);return{id:u.id,kind:"mcq",prompt_ar:u.prompt_ar,options:p.options,correctIdx:p.correctIdx}})};d();const n=new Audio(a.audio_url);n.preload="metadata",this.audio=n,Ne=n;const o=()=>{if(!e.isConnected){this.unmount();return}const u=e.querySelector("#lc-play"),p=e.querySelector("#lc-seek"),m=e.querySelector("#lc-time"),r=!n.paused&&!n.ended,f=P.prefs.lang;u&&(u.innerHTML=r?`${yt} <span>${s(L(f,"lc_pause"))}</span>`:`${_t} <span>${s(L(f,"lc_play"))}</span>`,u.classList.toggle("gold",r));const c=Number.isFinite(n.duration)&&n.duration>0?n.duration:0,h=Number.isFinite(n.currentTime)?n.currentTime:0;p&&(p.max=String(c>0?Math.round(c*10):100),p.value=String(c>0?Math.round(h*10):0)),m&&(m.textContent=`${ct(h)} / ${ct(c)}`)};n.addEventListener("play",()=>{n.playbackRate=this.speed,o()}),n.addEventListener("pause",o),n.addEventListener("ended",o),n.addEventListener("loadedmetadata",o),n.addEventListener("timeupdate",o);const l=()=>{const u=P.prefs.lang,p=b=>L(u,b),m=_a(a,u),r=this.prepared.length,f=this.answers.size,c=f>=r&&r>0,h=this.checked?this.prepared.filter(b=>this.answers.get(b.id)===b.correctIdx).length:0,v=!n.paused&&!n.ended,w=Number.isFinite(n.duration)&&n.duration>0?n.duration:0,y=Number.isFinite(n.currentTime)?n.currentTime:0,q=t.harakatMode;e.innerHTML=`
        <div class="card lc-card">
          <div class="lc-head">
            <div>
              <div class="row" style="gap:6px;flex-wrap:wrap">
                <span class="badge ok">🎧 ${s(p("lc_badge"))}</span>
                <span class="badge">${s(a.mode==="dialog"?p("lc_mode_dialog"):p("lc_mode_monolog"))}</span>
              </div>
              <div class="ar lc-title-ar" dir="rtl">${s(ae(a.title_ar,q))}</div>
              <div class="small muted">${s(m)}</div>
            </div>
          </div>

          <div class="lc-player">
            <div class="lc-player-top">
              <button type="button" class="btn sm ${v?"gold":""}" id="lc-play">
                ${v?`${yt} <span>${s(p("lc_pause"))}</span>`:`${_t} <span>${s(p("lc_play"))}</span>`}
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
              <span class="small muted lc-time" id="lc-time">${ct(y)} / ${ct(w)}</span>
            </div>
            <p class="small muted" style="margin:8px 0 0">${s(p("lc_hint"))}</p>
          </div>

          ${this.checked?`
            <div class="feedback-box ${h===r||h>=Math.ceil(r*.75)?"ok":"bad"}" style="margin-bottom:16px">
              <div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
                <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">
                  <b>${s(p("lc_result").replace("{c}",String(h)).replace("{t}",String(r)))}</b>
                  ${this.awardedXpNow>0?`<span class="badge ok">★ ${s(p("lc_xp_awarded"))}</span>`:""}
                </div>
                <button type="button" class="btn outline sm" id="lc-retry">↻ ${s(p("lc_retry"))}</button>
              </div>
              ${h*100<r*75&&!Fe()[a.code]?.xpAwarded?`<div class="small muted" style="margin-top:6px">${s(p("lc_xp_need_pass"))}</div>`:""}
            </div>
          `:""}

          <div class="lc-questions">
            ${this.prepared.map((b,$)=>{const R=this.answers.get(b.id);return`
                  <div class="lc-q-box">
                    <div class="lc-q-prompt" dir="rtl">
                      <span class="lc-q-num">${$+1}.</span>
                      <span class="ar">${s(ae(b.prompt_ar,q))}</span>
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
                              <span class="ar" dir="rtl">${s(ae(T,q))}</span>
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
                    ${a.mode==="dialog"&&b.speaker_ar?`<span class="lc-t-speaker ar">${s(ae(b.speaker_ar,q))}:</span> `:""}
                    <span class="ar lc-t-ar">${s(ae(b.ar_vocalized,q))}</span>
                  </div>
                `).join("")}
              </div>

              <details class="lc-tr-details">
                <summary class="btn outline sm lc-tr-summary">${s(p("lc_show_translation"))}</summary>
                <div class="lc-tr-list">
                  ${a.transcript.map(b=>`
                    <div class="lc-tr-line">
                      ${a.mode==="dialog"&&b.speaker_ru?`<b>${s(b.speaker_ru)}:</b> `:""}
                      <span>${s(An(b,u))}</span>
                    </div>
                  `).join("")}
                </div>
              </details>
            </div>
          `:`
            <div class="ex-footer" style="margin-top:18px">
              <button type="button" class="btn" id="lc-check" style="width:100%" ${c?"":"disabled"}>
                ${s(p("lc_check_answers"))} (${f} / ${r})
              </button>
            </div>
          `}
        </div>
      `,e.querySelector("#lc-play")?.addEventListener("click",()=>{n.paused||n.ended?(Q.stop(),n.playbackRate=this.speed,n.play().catch(()=>{})):n.pause()}),e.querySelector("#lc-restart")?.addEventListener("click",()=>{Q.stop(),n.currentTime=0,n.playbackRate=this.speed,n.play().catch(()=>{})}),e.querySelectorAll("[data-lc-speed]").forEach(b=>{b.addEventListener("click",()=>{const $=Number(b.dataset.lcSpeed)===.85?.85:1;this.speed=$,n.playbackRate=$,e.querySelectorAll("[data-lc-speed]").forEach(R=>{R.classList.toggle("active",Number(R.dataset.lcSpeed)===$)})})});const S=e.querySelector("#lc-seek");S?.addEventListener("input",()=>{const b=Number(S.value)/10;Number.isFinite(b)&&(n.currentTime=b)}),e.querySelectorAll("[data-lc-q]").forEach(b=>{b.addEventListener("click",()=>{if(this.checked)return;const $=Number(b.dataset.lcQ),R=Number(b.dataset.lcOpt);this.answers.set($,R),l()})}),e.querySelector("#lc-check")?.addEventListener("click",()=>{if(!c)return;this.checked=!0;const b=this.prepared.filter($=>this.answers.get($.id)===$.correctIdx).length;Os(a.code,b,r),t.onChecked?.(b,r),l(),window.requestAnimationFrame(()=>{e.querySelector(".lc-transcript-box")?.scrollIntoView({behavior:"smooth",block:"nearest"})}),t.studentId&&x.rpc("complete_listening_comprehension",{p_code:a.code,p_correct:b,p_total:r}).then(async({data:$,error:R})=>{if(R||!$)return;const T=$;Os(a.code,Number(T.best_correct??b),Number(T.total??r),!!T.xp_awarded);const M=Number(T.awarded_now??0);M>0&&(this.awardedXpNow=M,l(),await t.onProfileUpdated?.())})}),e.querySelector("#lc-retry")?.addEventListener("click",()=>{n.pause(),n.currentTime=0,d(),l()})};l()}}function Mn(i){try{return new Intl.DateTimeFormat("en-CA",{timeZone:i||"Europe/Moscow"}).format(new Date)}catch{return new Date().toISOString().slice(0,10)}}function Ds(i){if(i.length<2)return[...i];const e=i.map(t=>t.id);for(let t=0;t<10;t++){const a=[...i];for(let d=a.length-1;d>0;d--){const n=Math.floor(Math.random()*(d+1));[a[d],a[n]]=[a[n],a[d]]}if(a.some((d,n)=>d.id!==e[n]))return a}return[...i.slice(1),i[0]]}class $a{direction="ar2tr";queue=[];idx=0;knownIds=new Set;flipped=!1;claimedDirs=new Set;awardedXpNow=0;completionSubmittedForDir=null;mount(e,t){const a=t.words.length;if(!a)return;this.direction=t.initialDirection??"ar2tr",this.queue=[...t.words],this.idx=0,this.knownIds=new Set,this.flipped=!1,this.claimedDirs=new Set,this.awardedXpNow=0,this.completionSubmittedForDir=null;const d=st(),n=c=>t.rewardScope?t.rewardScope==="lesson"&&t.lessonId?`lesson:${t.lessonId}:${c}`:t.rewardScope==="practice"?`practice:${Mn(t.tz)}:${c}`:null:null,o=async()=>{if(!t.studentId||!t.rewardScope)return;const c=n("ar2tr"),h=n("tr2ar");if(!(!c||!h))try{const{data:v}=await x.from("flashcard_rewards").select("reward_key").eq("student_id",t.studentId).in("reward_key",[c,h]);if(!v||!e.isConnected)return;let w=!1;for(const y of v)y.reward_key===c&&!this.claimedDirs.has("ar2tr")&&(this.claimedDirs.add("ar2tr"),w=!0),y.reward_key===h&&!this.claimedDirs.has("tr2ar")&&(this.claimedDirs.add("tr2ar"),w=!0);w&&f()}catch{}},l=()=>{if(!t.studentId||!t.rewardScope||this.completionSubmittedForDir===this.direction)return;const c=this.direction;this.completionSubmittedForDir=c,x.rpc("complete_flashcards",{p_scope:t.rewardScope,p_direction:c,p_lesson_id:t.rewardScope==="lesson"?t.lessonId??null:null,p_cards_count:a}).then(async({data:h,error:v})=>{if(v||!h||!e.isConnected)return;const w=h;this.claimedDirs.add(c);const y=c==="ar2tr"?"tr2ar":"ar2tr";w.opposite_claimed&&this.claimedDirs.add(y);const q=Number(w.awarded_now??0);q>0&&(this.awardedXpNow=q,await t.onProfileUpdated?.()),this.queue.length===0&&e.isConnected&&f()})},u=(c,h=!1)=>{Q.stop(),this.direction=c,t.onDirectionChange?.(c),this.queue=h?Ds(t.words):[...t.words],this.idx=0,this.knownIds=new Set,this.flipped=!1,this.awardedXpNow=0,this.completionSubmittedForDir=null,f()},p=()=>{const c=P.prefs.lang,h=w=>L(c,w);if(this.flipped)return`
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
      `},m=()=>{e.querySelector("#fc-flip-btn")?.addEventListener("click",()=>{r(!0)}),e.querySelector("#fc-prev")?.addEventListener("click",()=>{this.queue.length<=1||(Q.stop(),this.idx=(this.idx-1+this.queue.length)%this.queue.length,this.flipped=!1,f())}),e.querySelector("#fc-next")?.addEventListener("click",()=>{this.queue.length<=1||(Q.stop(),this.idx=(this.idx+1)%this.queue.length,this.flipped=!1,f())}),e.querySelector("#fc-repeat")?.addEventListener("click",()=>{if(Q.stop(),this.queue.length>1){const[c]=this.queue.splice(this.idx,1);this.queue.push(c),this.idx>=this.queue.length&&(this.idx=0)}this.flipped=!1,f()}),e.querySelector("#fc-know")?.addEventListener("click",()=>{Q.stop();const c=this.queue[this.idx];c&&(this.knownIds.add(c.id),this.queue.splice(this.idx,1),this.idx>=this.queue.length&&(this.idx=0)),this.flipped=!1,f()})},r=c=>{if(this.flipped===c)return;this.flipped=c,e.querySelector(".fc-card-inner")?.classList.toggle("is-flipped",this.flipped);const v=e.querySelector("#fc-actions-slot");v&&(v.innerHTML=p(),m())},f=()=>{const c=P.prefs.lang,h=_=>L(c,_),v=this.knownIds.size,w=Math.round(v/a*100),y=t.studentId&&t.rewardScope?this.claimedDirs.has("ar2tr")?" ✓":" · +5 XP":"",q=t.studentId&&t.rewardScope?this.claimedDirs.has("tr2ar")?" ✓":" · +5 XP":"",S=`
        <div class="fc-toolbar">
          <div class="seg-group fc-dir-seg" role="group">
            <button type="button" class="seg-btn ${this.direction==="ar2tr"?"active":""}" data-fc-dir="ar2tr">
              ${s(h("fc_dir_ar2tr"))}${y}
            </button>
            <button type="button" class="seg-btn ${this.direction==="tr2ar"?"active":""}" data-fc-dir="tr2ar">
              ${s(h("fc_dir_tr2ar"))}${q}
            </button>
          </div>
          ${this.queue.length>1?`<button type="button" class="btn outline sm" id="fc-shuffle">${s(h("fc_shuffle"))}</button>`:""}
        </div>
      `;if(this.queue.length===0){l();const _=this.direction==="ar2tr"?"tr2ar":"ar2tr",k=h(_==="ar2tr"?"fc_dir_ar2tr":"fc_dir_tr2ar"),E=!!(t.studentId&&t.rewardScope&&!this.claimedDirs.has(_)),A=!!(t.studentId&&t.rewardScope&&this.claimedDirs.has("ar2tr")&&this.claimedDirs.has("tr2ar"));e.innerHTML=`
          <div class="fc-wrap">
            ${S}
            <div class="card fc-done-card">
              <div class="srs-done-check">✓</div>
              <h2 style="margin:10px 0 6px">${s(h("fc_done_title"))}</h2>
              ${this.awardedXpNow>0||A?`<div class="row" style="justify-content:center;gap:8px;margin-bottom:10px;flex-wrap:wrap">
                       ${this.awardedXpNow>0?`<span class="badge ok">★ ${s(h("fc_xp_awarded"))}</span>`:""}
                       ${A?`<span class="badge ok">${s(h("fc_xp_both_done"))}</span>`:""}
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
        `,e.querySelectorAll("[data-fc-dir]").forEach(G=>{G.addEventListener("click",()=>{const re=G.dataset.fcDir||"ar2tr";u(re)})}),e.querySelector("#fc-done-switch")?.addEventListener("click",()=>{u(_)}),e.querySelector("#fc-done-restart")?.addEventListener("click",()=>{u(this.direction,!0)});return}const b=this.queue[this.idx],$=d.has(b.id),R=ae(b.ar_vocalized,t.harakatMode),T=b.transcription?Lt(b.transcription,c):"",M=b.examples?.[0]??null,C=`
        <div class="row" style="gap:6px">
          ${b.part_of_speech?`<span class="badge">${s(Et(b.part_of_speech))}</span>`:""}
          ${b.gender?`<span class="badge">${s(L(c,b.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
        </div>
      `,B=this.direction==="ar2tr"?`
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
          `,j=`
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
                  ${b.plural_ar?`<span><span class="muted">${s(h("srs_plural"))}:</span> <b class="ar">${s(ae(b.plural_ar,t.harakatMode))}</b></span>`:""}
                </div>
              `:""}
          ${M?`
                <div class="fc-example-box" data-fc-say="example" data-no-flip="1" role="button" tabindex="0">
                  <div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px">
                    <div class="ar" dir="rtl" style="font-size:19px">${s(ae(M.ar_vocalized,t.harakatMode))}</div>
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
              <div class="card fc-face fc-face-front">${B}</div>
              <div class="card fc-face fc-face-back">${j}</div>
            </div>
          </div>

          <div id="fc-actions-slot" style="margin-top:16px">
            ${p()}
          </div>
        </div>
      `,e.querySelectorAll("[data-fc-dir]").forEach(_=>{_.addEventListener("click",()=>{const k=_.dataset.fcDir||"ar2tr";k!==this.direction&&u(k)})}),e.querySelector("#fc-shuffle")?.addEventListener("click",()=>{Q.stop(),this.queue=Ds(this.queue),this.idx=0,this.flipped=!1,f()}),e.querySelectorAll('[data-fc-say="word"]').forEach(_=>{_.addEventListener("click",k=>{k.stopPropagation(),Q.speakArabic(b.ar_vocalized,"m",b.audio_url)})}),e.querySelectorAll('[data-fc-say="example"]').forEach(_=>{_.addEventListener("click",k=>{k.stopPropagation(),M&&Q.speakArabic(M.ar_vocalized,"m",M.audio_url)})}),e.querySelectorAll("[data-fc-fav]").forEach(_=>{_.addEventListener("click",async k=>{k.stopPropagation();const E=Number(_.dataset.fcFav),A=await es(t.studentId,E,d.has(E));A?d.add(E):d.delete(E),e.querySelectorAll(`[data-fc-fav="${E}"]`).forEach(G=>{G.textContent=A?"★":"☆",G.classList.toggle("fav-active",A)})})});const N=e.querySelector("#fc-card");if(N){let _=0,k=0,E=!1;N.addEventListener("touchstart",A=>{A.touches.length===1&&(_=A.touches[0].clientX,k=A.touches[0].clientY,E=!1)},{passive:!0}),N.addEventListener("touchend",A=>{if(A.changedTouches.length!==1||this.queue.length<=1)return;const G=A.changedTouches[0].clientX-_,re=A.changedTouches[0].clientY-k;Math.abs(G)>55&&Math.abs(G)>Math.abs(re)*1.4&&(E=!0,Q.stop(),this.idx=G<0?(this.idx+1)%this.queue.length:(this.idx-1+this.queue.length)%this.queue.length,this.flipped=!1,f())},{passive:!0}),N.addEventListener("click",A=>{if(E){E=!1;return}A.target?.closest("[data-no-flip], button, a")||r(!this.flipped)})}m()};f(),o()}}function Cn(i,e){if(e==="all"||i.length<=e)return[...i];const t=[...i];for(let a=t.length-1;a>0;a--){const d=Math.floor(Math.random()*(a+1));[t[a],t[d]]=[t[d],t[a]]}return t.slice(0,e)}function Rn(i,e){if(!i||e.length===0)return[];const t=new Set(e.map(u=>u.id)),a=new Map;for(const u of i.levels)a.set(u.id,u.number);const d=new Map;for(const u of i.modules){const p=a.get(u.level_id);p!==void 0&&d.set(u.id,p)}const n=new Map;for(const u of i.chapters){const p=d.get(u.module_id);p!==void 0&&n.set(u.id,p)}const o=new Map;for(const u of i.lessons){const p=n.get(u.chapter_id);p!==void 0&&o.set(u.id,p)}const l=new Map;for(const u of i.lessonWordLinks){if(!t.has(u.word_id))continue;const p=o.get(u.lesson_id);if(p===void 0||p<1)continue;let m=l.get(p);m||(m=new Set,l.set(p,m)),m.add(u.word_id)}return[...l.entries()].filter(([,u])=>u.size>0).sort((u,p)=>u[0]-p[0]).map(([u,p])=>({levelNumber:u,wordIds:p}))}class Nn{filter="all";selectedLevels=new Set;deckSize=15;direction="ar2tr";harakat=null;mountSeq=0;async mount(e,t){const a=++this.mountSeq,d=P.prefs.lang,n=o=>L(d,o);this.harakat||(this.harakat=t.harakatMode),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(n("srs_loading"))}</p></div>`;try{const o=await Ht(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null);if(a!==this.mountSeq)return;const l=Rn(t.overview,o.words),u=new Set(l.map(f=>f.levelNumber));for(const f of[...this.selectedLevels])u.has(f)||this.selectedLevels.delete(f);const p=new Map(l.map(f=>[f.levelNumber,f.wordIds])),m=()=>{if(this.selectedLevels.size===0||l.length<2)return o.words;const f=new Set;for(const c of this.selectedLevels){const h=p.get(c);if(h)for(const v of h)f.add(v)}return o.words.filter(c=>f.has(c.id))},r=()=>{Q.stop();const f=P.prefs.lang,c=C=>L(f,C),h=this.harakat??t.harakatMode,v=m(),w=v.filter(C=>o.favorites.has(C.id)),y=v.filter(C=>$t(o.progressMap.get(C.id))),q=v.filter(C=>{const B=o.progressMap.get(C.id);return!!(B&&B.stage>0&&B.stage<3&&!B.known)}),S=v.filter(C=>at(o.progressMap.get(C.id))),b=this.filter==="favorites"?w:this.filter==="difficult"?y:this.filter==="learning"?q:this.filter==="learned"?S:v,$=Cn(b,this.deckSize),R=b.length>15,T=this.deckSize!=="all"&&b.length>this.deckSize;e.innerHTML=`
          <div class="card fc-practice-filters">
            ${l.length>=2?`
              <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
                <span class="small muted">${s(c("prac_cards_levels_label"))}</span>
                <button type="button" class="seg-btn ${this.selectedLevels.size===0?"active":""}" data-pfc-level="all">
                  ${s(c("prac_cards_levels_all"))}
                </button>
                ${l.map(({levelNumber:C})=>`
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
                ${s(c("srs_filter_learning"))} (${q.length})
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
                ${[["full",c("les_harakat_full")],["endings",c("les_harakat_endings")],["plain",c("les_harakat_plain")]].map(([C,B])=>`<button type="button" class="seg-btn ${h===C?"active":""}" data-pfc-harakat="${C}">${s(B)}</button>`).join("")}
              </div>
            </div>
          </div>

          <div id="pfc-deck-slot" style="margin-top:16px"></div>
        `,e.querySelectorAll("[data-pfc-level]").forEach(C=>{C.addEventListener("click",()=>{const B=C.dataset.pfcLevel;if(B==="all"){this.selectedLevels.size>0&&(this.selectedLevels.clear(),r());return}const j=Number(B);Number.isFinite(j)&&(this.selectedLevels.has(j)?this.selectedLevels.delete(j):this.selectedLevels.add(j),r())})}),e.querySelectorAll("[data-pfc-filter]").forEach(C=>{C.addEventListener("click",()=>{const B=C.dataset.pfcFilter||"all";B!==this.filter&&(this.filter=B,r())})}),e.querySelectorAll("[data-pfc-size]").forEach(C=>{C.addEventListener("click",()=>{const B=C.dataset.pfcSize,j=B==="all"?"all":B==="30"?30:15;j!==this.deckSize&&(this.deckSize=j,r())})}),e.querySelector("#pfc-new-pack")?.addEventListener("click",()=>{r()}),e.querySelectorAll("[data-pfc-harakat]").forEach(C=>{C.addEventListener("click",()=>{const B=C.dataset.pfcHarakat||"full";B!==this.harakat&&(this.harakat=B,r())})});const M=e.querySelector("#pfc-deck-slot");if(M){if($.length===0){M.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(c("srs_empty_cat"))}</p></div>`;return}new $a().mount(M,{words:$,harakatMode:h,studentId:t.studentId,tz:t.profile?.tz??null,rewardScope:"practice",initialDirection:this.direction,onDirectionChange:C=>{this.direction=C},onProfileUpdated:t.onProfileUpdated})}};r()}catch(o){if(a!==this.mountSeq)return;e.innerHTML=`<div class="card"><p style="color:var(--danger);margin:0">${s(o.message)}</p></div>`}}}const zn=new Nn,Bs=[{key:"listening",icon:nn,titleKey:"skill_listening",descKey:"skill_listening_desc"},{key:"speaking",icon:ln,titleKey:"skill_speaking",descKey:"skill_speaking_desc"},{key:"reading",icon:rn,titleKey:"skill_reading",descKey:"skill_reading_desc"},{key:"writing",icon:on,titleKey:"skill_writing",descKey:"skill_writing_desc"},{key:"grammar_vocab",icon:dn,titleKey:"skill_grammar",descKey:"skill_grammar_desc"}];function Pn(i,e){Ee();const t=P.prefs.lang,a=n=>L(t,n);if(e.subTab==="skills"&&e.activeSkill==="listening"&&e.listeningCompExercises.length>0){jn(i,e);return}if(e.subTab==="skills"&&e.activeSkill){const n=Bs.find(l=>l.key===e.activeSkill);i.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${s(a("prac_back_all"))}</button>
        <span class="badge ok">${s(n?a(n.titleKey):"")}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `,i.querySelector("#practice-skill-back")?.addEventListener("click",e.onClearActiveSkill);const o=i.querySelector("#practice-skill-runner");o&&new ze().mount(o,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}i.innerHTML=`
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
  `,i.querySelectorAll("[data-practice-sub]").forEach(n=>{n.addEventListener("click",()=>{const o=n.dataset.practiceSub||"words";e.onChangeSubTab(o)})});const d=i.querySelector("#practice-sub-slot");if(d){if(e.subTab==="words"){e.wordsSrsView.mount(d,{studentId:e.studentId,profile:e.profile,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null,onRequireSignIn:e.onRequireSignIn,onProfileUpdated:e.onProfileUpdated});return}if(e.subTab==="cards"){zn.mount(d,{studentId:e.studentId,profile:e.profile,overview:e.overview,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null,onProfileUpdated:e.onProfileUpdated});return}d.innerHTML=`
    <div class="grid" style="margin-top:0">
      ${Bs.map(n=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${n.icon}</div>
          <h3>${s(a(n.titleKey))}</h3>
          <p class="small muted" style="margin:6px 0 14px">${s(a(n.descKey))}</p>
          <button type="button" class="btn outline sm" data-start-skill="${n.key}">${s(a("prac_start_ex"))}</button>
        </article>
      `).join("")}
    </div>
  `,d.querySelectorAll("[data-start-skill]").forEach(n=>{n.addEventListener("click",()=>{e.onStartSkill(n.dataset.startSkill)})})}}function jn(i,e){let t="hub",a=null;const d=new Map;if(e.overview){const o=new Map(e.overview.chapters.map(l=>[l.id,l.title]));for(const l of e.overview.lessons){const u=o.get(l.chapter_id);u&&d.set(l.id,u)}}const n=()=>{Ee(),Q.stop();const o=P.prefs.lang,l=p=>L(o,p);if(t==="comp"&&a){i.innerHTML=`
        <div class="row" style="justify-content:space-between;margin-bottom:14px">
          <button type="button" class="btn outline sm" id="lc-hub-back">${s(l("lc_back_list"))}</button>
          <span class="badge ok">🎧 ${s(l("lc_badge"))}</span>
        </div>
        <div id="lc-hub-runner"></div>
      `,i.querySelector("#lc-hub-back")?.addEventListener("click",()=>{t="hub",a=null,n()});const p=i.querySelector("#lc-hub-runner");p&&new wa().mount(p,{exercise:a,harakatMode:e.harakatMode,studentId:e.studentId,onProfileUpdated:e.onProfileUpdated});return}if(t==="drill"){i.innerHTML=`
        <div class="row" style="justify-content:space-between;margin-bottom:14px">
          <button type="button" class="btn outline sm" id="lc-hub-back">${s(l("lc_back_list"))}</button>
          <span class="badge ok">${s(l("skill_listening"))}</span>
        </div>
        <div id="lc-hub-runner"></div>
      `,i.querySelector("#lc-hub-back")?.addEventListener("click",()=>{t="hub",n()});const p=i.querySelector("#lc-hub-runner");p&&new ze().mount(p,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}const u=Fe();i.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${s(l("prac_back_all"))}</button>
        <span class="badge ok">${s(l("skill_listening"))}</span>
      </div>

      <div class="section-page-head" style="margin-bottom:12px">
        <div>
          <h2 style="margin:0 0 4px;font-size:21px">🎧 ${s(l("lc_practice_title"))}</h2>
          <p class="small muted" style="margin:0">${s(l("lc_practice_sub"))}</p>
        </div>
      </div>

      <div class="grid" style="margin-top:0">
        ${e.listeningCompExercises.map((p,m)=>{const r=as(p);if(!r)return"";const f=u[r.code],c=p.lesson_id?d.get(p.lesson_id):void 0,h=_a(r,o);return`
              <article class="card lc-hub-card">
                <div class="row" style="justify-content:space-between;gap:6px;margin-bottom:8px;flex-wrap:wrap">
                  <span class="badge">${s(r.mode==="dialog"?l("lc_mode_dialog"):l("lc_mode_monolog"))}</span>
                  ${f?`<span class="badge ok">✓ ${s(l("lc_status_done").replace("{c}",String(f.bestCorrect)).replace("{t}",String(f.total)))}</span>`:`<span class="badge warn">${s(l("lc_status_new"))}</span>`}
                </div>
                ${c?`<div class="small muted" style="margin-bottom:4px">${s(c)}</div>`:""}
                <div class="ar" dir="rtl" style="font-size:22px;color:var(--brand);margin-bottom:4px">${s(ae(r.title_ar,e.harakatMode))}</div>
                <div style="font-weight:700;margin-bottom:14px">${s(h)}</div>
                <button type="button" class="btn outline sm" data-open-lc="${m}">${s(l("lc_open_btn"))}</button>
              </article>
            `}).join("")}
      </div>

      ${e.skillExercises.length>0?`
        <div class="card" style="margin-top:18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
          <div>
            <h3 style="margin:0 0 4px">🎯 ${s(l("lc_short_drill_title"))}</h3>
            <p class="small muted" style="margin:0">${s(l("lc_short_drill_sub"))}</p>
          </div>
          <button type="button" class="btn sm" id="lc-start-short-drill">
            ${s(l("lc_short_drill_btn").replace("{n}",String(e.skillExercises.length)))}
          </button>
        </div>
      `:""}
    `,i.querySelector("#practice-skill-back")?.addEventListener("click",()=>{Ee(),e.onClearActiveSkill()}),i.querySelectorAll("[data-open-lc]").forEach(p=>{p.addEventListener("click",()=>{const m=Number(p.dataset.openLc),r=e.listeningCompExercises[m];r&&(a=r,t="comp",n())})}),i.querySelector("#lc-start-short-drill")?.addEventListener("click",()=>{t="drill",n()})};n(),e.studentId&&ya(e.studentId).then(()=>{t==="hub"&&i.isConnected&&n()})}class On{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,t){const a=P.prefs.lang,d=n=>L(a,n);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(d("srs_loading"))}</p></div>`;try{let n=await Ht(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null);const o=async()=>{await t.onProfileUpdated(),n=await Ht(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null),l()},l=()=>{const u=n.words.filter(f=>$t(n.progressMap.get(f.id))),p=n.words.filter(f=>n.favorites.has(f.id)),m=n.words.filter(f=>{const c=n.progressMap.get(f.id);return!!(c&&c.stage>0&&c.stage<3&&!c.known)}),r=n.words.filter(f=>at(n.progressMap.get(f.id)));e.innerHTML=`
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

          ${this.subTab==="dictionary"?this.renderPersonalDictionary(n,t,{favWords:p,difficultWords:u,learningWords:m,learnedWords:r}):this.renderRetentionStatsAndHistory(n,t,{favCount:p.length,difficultCount:u.length,learningCount:m.length,learnedCount:r.length})}
        `,this.bindEvents(e,n,t,l,o,{favWords:p,difficultWords:u,learningWords:m,learnedWords:r})};l()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${s(n.message)}</p></div>`}}renderDailyNormCard(e,t){const a=t.profile?.daily_goal||null,d=Math.max(1,zt(e.words,e.progressMap));if(!a||this.choosingGoal){const $=P.prefs.lang,R=T=>L($,T);return`
        <section class="card srs-norm-card">
          <span class="badge warn">${s(R("home_daily_norm"))}</span>
          <h2 style="margin:10px 0 6px;font-size:22px">${s(R("srs_how_many_words"))}</h2>
          <p class="muted small" style="margin:0 0 14px">
            ${s(R("srs_pick_tier_sub"))}
          </p>

          <div class="srs-goals-grid">
            ${si.map(T=>{const M=T.goal===3?R("srs_tier_3"):T.goal===5?R("srs_tier_5"):T.goal===7?R("srs_tier_7"):R("srs_tier_10");return`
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
      `}const n=P.prefs.lang,o=$=>L(n,$),l=$=>o($===3?"srs_tier_3":$===5?"srs_tier_5":$===7?"srs_tier_7":"srs_tier_10"),u=$=>$==="intro"?o("srs_step_intro"):$==="speak"?o("srs_step_speak"):$==="practice"?o("srs_step_practice"):$==="review"?o("srs_step_review"):$==="final"?o("srs_step_final"):ai[$]||$,p=e.words.filter($=>at(e.progressMap.get($.id))).length,m=e.words.filter($=>ni(e.progressMap.get($.id))).length,r=Je(e.words,e.progressMap,e.todayStr,999).length,f=e.todayLog,c=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${s(l(a))} · ${a} ${s(o("home_unit_words_day"))}</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">${s(o("srs_change_goal"))}</button>
      </div>
    `,h=`
      <p class="muted small" style="margin:12px 0 0">
        ${s(o("srs_total_learned"))}: <b style="color:var(--ink)">${p}</b> / ${e.words.length} · ${s(o("srs_due_today"))}: <b style="color:var(--ink)">${r}</b><br />
        ${s(o("srs_confirmed"))}: <b style="color:var(--ink)">${m}</b>
      </p>
      <div style="margin-top:8px">
        ${r>0?`<span class="badge ${r>ut?"danger-badge":"warn"}">${s(o("srs_waiting_review"))}: <b>${r}</b></span>`:`<span class="badge ok">${s(o("srs_no_reviews"))}</span>`}
      </div>
      ${r>ut?`<p class="muted small" style="margin:8px 0 0">
               ${s(o("srs_waiting_review"))}: ${r}
             </p>`:""}
    `;if(f?.completed_at){const $=zt(e.words,e.progressMap)>0&&r<=ut;return`
        <section class="card srs-norm-card">
          ${c}
          <div style="margin-top:12px">
            <span class="badge ok">${s(o("srs_norm_done_badge"))}</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            ${f.new_ids.length} / ${f.review_ids.length}${f.accuracy!=null?` · ${f.accuracy}%`:""}
          </h3>
          ${h}
          ${$?`<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">${s(o("srs_extra_3"))}</button>
                 </div>`:""}
        </section>
      `}let v=0,w=0,y=[];if(f?(v=f.new_ids.length,w=f.review_ids.length,y=Wt(f.new_ids,f.review_ids).map($=>[u($),!!f.steps[$]])):(v=pt(e.words,e.progressMap,xs(a,r)).length,w=Je(e.words,e.progressMap,e.todayStr,ws[a]).length,y=Wt(Array.from({length:v},($,R)=>R),Array.from({length:w},($,R)=>R)).map($=>[u($),!1])),v===0&&w===0){const $=e.totalProgramWords>e.words.length;return`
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
              ${s(w>0?o("srs_today_plan_rev").replace("{n}",String(v)).replace("{r}",String(w)):o("srs_today_plan").replace("{n}",String(v)))}
            </h3>
            <p class="muted small" style="margin:0">${s(o("srs_pass_steps_hint"))}</p>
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
          ${s(q>0?o("srs_continue_norm"):o("srs_start_norm"))}
        </button>

        ${h}
      </section>
    `}renderTrainingOfDayCard(e,t){const a=l=>L(P.prefs.lang,l),d=ks(e),n=!!e.todayTraining,o=d.length;return`
      <section class="card srs-train-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge warn">${s(a("srs_train_badge"))}</span>
          ${n?`<span class="badge ok">${s(a("srs_train_done"))}</span>`:""}
        </div>

        ${t.studentId?o===0&&!n?`<p class="muted small" style="margin:12px 0 0">
                 ${s(a("srs_empty_cat"))}
               </p>`:`<p class="muted small" style="margin:12px 0 16px">
                 ${o>0?s(a("srs_train_desc").replace("{n}",String(o))):s(a("srs_no_reviews"))}
               </p>
               ${o>0?`<button type="button" class="btn ${n?"outline":""}" id="srs-start-training">
                        ${s(a(n?"srs_train_again":"srs_train_btn"))}
                      </button>`:""}`:`<p class="muted small" style="margin:12px 0 14px">
                 ${s(a("auth_desc_signin"))}
               </p>
               <button type="button" class="btn outline sm" id="srs-goto-signin">${s(a("sign_in"))}</button>`}
      </section>
    `}renderPersonalDictionary(e,t,a){const d=this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:e.words,n=this.searchQuery.trim().toLowerCase(),o=n?d.filter(u=>u.ru.toLowerCase().includes(n)||u.ar_vocalized.includes(n)||u.ar_plain.includes(n)||u.root&&u.root.includes(n)||u.transcription&&u.transcription.toLowerCase().includes(n)):d,l=u=>L(P.prefs.lang,u);return`
      <div class="card" style="margin-bottom:14px">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div class="row" style="gap:6px">
            <button type="button" class="seg-btn ${this.filter==="all"?"active":""}" data-dict-filter="all">
              ${s(l("srs_filter_all"))} (${e.words.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="favorites"?"active":""}" data-dict-filter="favorites">
              ${s(l("srs_filter_fav"))} (${a.favWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="difficult"?"active":""}" data-dict-filter="difficult">
              ${s(l("srs_filter_hard"))} (${a.difficultWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learning"?"active":""}" data-dict-filter="learning">
              ${s(l("srs_filter_learning"))} (${a.learningWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learned"?"active":""}" data-dict-filter="learned">
              ${s(l("srs_filter_learned"))} (${a.learnedWords.length})
            </button>
          </div>

          ${o.length>=2?`<button type="button" class="btn gold sm" id="srs-custom-drill">
                   ${s(l("srs_drill_list"))} (${Math.min(12,o.length)})
                 </button>`:""}
        </div>

        <div style="margin-top:12px">
          <input
            type="search"
            id="srs-dict-search"
            class="admin-select"
            placeholder="${s(l("srs_search_ph"))}"
            value="${s(this.searchQuery)}"
          />
        </div>
      </div>

      ${o.length===0?`<div class="card"><p class="muted" style="margin:0">${s(l("srs_empty_cat"))}</p></div>`:`
        <div class="vocab-grid">
          ${o.map(u=>{const p=e.progressMap.get(u.id),m=e.favorites.has(u.id);return this.renderWordCard(u,p,m,t.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,t,a,d){const n=u=>L(P.prefs.lang,u);let o=`<span class="badge">${s(n("srs_badge_new"))}</span>`;t?.known||t&&t.stage>=3?o=`<span class="badge ok">${s(n("srs_badge_learned"))}${t.interval_days?` · ${t.interval_days} ${s(n("home_unit_days"))}`:""}</span>`:t&&t.stage>0&&(o=`<span class="badge warn">${s(n("srs_badge_stage"))} ${t.stage}/5${t.next_review?` · ${s(n("srs_badge_rev"))} ${t.next_review.slice(5)}`:""}</span>`);const l=$t(t)?`<span class="badge danger-badge">${s(n("srs_badge_hard"))}</span>`:"";return`
      <article class="card vocab-card">
        <div class="row" style="justify-content:space-between">
          <div class="row" style="gap:6px">
            ${o}
            ${l}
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

        <div class="ar vocab-ar">${s(ae(e.ar_vocalized,d))}</div>
        ${e.transcription?`<div class="small muted">[${s(Lt(e.transcription,P.prefs.lang))}]</div>`:""}
        <div class="vocab-ru">${s(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${s(Et(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>${s(n("srs_root"))}: <b class="ar">${s(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>${s(n("srs_plural"))}: <b class="ar">${s(ae(e.plural_ar,d))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,t,a){const d=m=>L(P.prefs.lang,m),n=Math.max(1,e.words.length),o=Math.max(0,e.words.length-a.learningCount-a.learnedCount),l=e.history.filter(m=>m.is_correct).length,u=e.history.length>0?Math.round(l/e.history.length*100):100,p=new Map(e.words.map(m=>[m.id,m]));return`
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
              <b>${o}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(o/n*100)}%"></i></div>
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
                ${e.history.map(m=>{const r=m.word_id?p.get(m.word_id):void 0,f=new Date(m.reviewed_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                      <tr>
                        <td class="ar" style="font-size:21px">${s(r?ae(r.ar_vocalized,t.harakatMode):"—")}</td>
                        <td>${s(r?.ru||"—")}</td>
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
    `}bindEvents(e,t,a,d,n,o){e.querySelectorAll("[data-srs-sub]").forEach(p=>{p.addEventListener("click",()=>{this.subTab=p.dataset.srsSub||"dictionary",d()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",a.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,d()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,d()}),e.querySelectorAll("[data-pick-goal]").forEach(p=>{p.addEventListener("click",async()=>{if(!a.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",a.onRequireSignIn();return}const m=Number(p.dataset.pickGoal);try{await li(m),this.choosingGoal=!1,this.flash=t.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${m} ${ii(m,["новое слово","новых слова","новых слов"])} в день!`,await n()}catch(r){this.flash=`Ошибка сохранения уровня: ${r.message}`,await n()}})});const l=()=>{const p=pt(t.words,t.progressMap,3,t.todayLog?.new_ids??[]);if(!p.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,a);return}Ye.openDailyNorm({log:{student_id:a.studentId||"",day:t.todayStr,goal:3,new_ids:p.map(m=>m.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:t.words,harakatMode:a.harakatMode,currentStreak:a.profile?.streak??0,onFinished:n})};e.querySelector("#srs-start-extra")?.addEventListener("click",l),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!a.studentId||!a.profile?.daily_goal){a.onRequireSignIn();return}try{let p=t.todayLog;if(!p){const m=a.profile.daily_goal,r=Je(t.words,t.progressMap,t.todayStr,999).length,f=pt(t.words,t.progressMap,xs(m,r)),c=Je(t.words,t.progressMap,t.todayStr,ws[m]);p=await ri(f.map(h=>h.id),c.map(h=>h.id))}Ye.openDailyNorm({log:p,extraMode:!1,allWords:t.words,harakatMode:a.harakatMode,currentStreak:a.profile.streak,onFinished:n,onStartExtra:zt(t.words,t.progressMap)>p.new_ids.length?l:void 0})}catch(p){this.flash=`Не удалось запустить норму: ${p.message}`,await n()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const p=ks(t);p.length&&Ye.openWorkout({title:L(P.prefs.lang,"srs_train_badge"),targetWords:p,allWords:t.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!t.todayTraining,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-filter]").forEach(p=>{p.addEventListener("click",()=>{this.filter=p.dataset.dictFilter||"all",d()})});const u=e.querySelector("#srs-dict-search");u?.addEventListener("input",()=>{this.searchQuery=u.value;const p=u.selectionStart??this.searchQuery.length;d();const m=e.querySelector("#srs-dict-search");m&&(m.focus(),m.setSelectionRange(p,p))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const m=(this.filter==="favorites"?o.favWords:this.filter==="difficult"?o.difficultWords:this.filter==="learning"?o.learningWords:this.filter==="learned"?o.learnedWords:t.words).slice(0,12);m.length<2||Ye.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:m,allWords:t.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-say]").forEach(p=>{p.addEventListener("click",()=>{const m=t.words.find(r=>r.id===Number(p.dataset.dictSay));m&&Q.speakArabic(m.ar_vocalized,"m",m.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(p=>{p.addEventListener("click",async()=>{const m=Number(p.dataset.toggleFav),r=t.favorites.has(m),f=await es(a.studentId,m,r);f?t.favorites.add(m):t.favorites.delete(m),p.textContent=f?"★":"☆",p.classList.toggle("fav-active",f)})})}}async function Dn(i,e){let t={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},a=null,d=[],n={},o=null,l={};const u=async()=>{t=await Mi(e.studentId),n={};for(const[m,r]of Object.entries(t.writtenSubs))r.files?.length&&(n[m]=await ha(r.files))},p=()=>{if(a){const m=a;i.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${s(Ue[m.type])}</span>
              <h3 style="margin:6px 0 0">${s(m.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,i.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{a=null,p()});const r=i.querySelector("#hw-runner-slot");r&&new ze().mount(r,{exercises:d,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(f,c)=>{await Ni(m.id,f,c),a=null,o=`✓ Домашнее задание «${m.title}» сдано (${f}%)! Начислено +25 XP за первое выполнение.`,await u(),p(),await e.onChanged()}});return}i.innerHTML=`
      ${o?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${s(o)}</b></div>`:""}

      <div class="srs-top-cards" style="margin-bottom:16px">
        <!-- Мои группы + Вход по коду приглашения -->
        <section class="card">
          <h3 style="margin:0 0 8px">${s(L(P.prefs.lang,"hw_group_title"))}</h3>
          ${t.groups.length===0?`<p class="small muted" style="margin:0 0 12px">
                   ${s(L(P.prefs.lang,"hw_group_solo_desc"))}
                 </p>`:`
                <div class="list-stack" style="margin-bottom:12px">
                  ${t.groups.map(m=>`
                    <div class="admin-item-row" style="padding:10px 12px">
                      <div>
                        <b>${s(m.name)}</b>
                        <div class="small muted">${s(mt(m.section))}</div>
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
              placeholder="${s(L(P.prefs.lang,"hw_group_code_ph"))}"
              maxlength="12"
              class="admin-select"
              style="width:170px;text-transform:uppercase;font-weight:700"
            />
            <button class="btn sm" type="submit">${s(L(P.prefs.lang,"hw_group_join"))}</button>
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
            ${t.assignments.map(m=>{const r=t.groups.find(c=>c.id===m.group_id)?.name||"Группа";if(m.type==="written"){const c=t.writtenSubs[m.id],h=n[m.id]??[],v=t.refs[m.id],w=c?c.status==="checked"?'<span class="badge ok">✓ Зачтено преподавателем</span>':c.status==="redo"?'<span class="badge danger-badge">↻ Отправлено на доработку</span>':'<span class="badge">⏳ Отправлено на проверку</span>':'<span class="badge">Не сдано</span>';return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${s(r)}</span>
                          <span class="badge">${s(Ue[m.type])}</span>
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

                      ${l[m.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>${s(l[m.id])}</b>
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
                        <span class="badge">${s(r)}</span>
                        <span class="badge">${s(Ue[m.type])}</span>
                        ${m.due_date?`<span class="small muted">Срок: <b>${s(m.due_date)}</b></span>`:""}
                      </div>
                      ${f?`<span class="badge ok">✓ Сдано: ${f.score}%</span>`:`<span class="badge">Вопросов: ${m.question_count}</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${s(m.title)}</h4>
                    ${m.instructions?`<p class="small muted" style="margin:0 0 10px">${s(m.instructions)}</p>`:""}
                    ${f?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>Комментарий преподавателя:</b> ${s(f.teacher_comment)}
                           </div>`:""}
                    ${l[m.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>${s(l[m.id])}</b>
                           </div>`:""}
                    <button type="button" class="btn sm" data-start-hw-quiz="${m.id}">
                      ${f?"Пройти повторно для улучшения балла":"▶ Начать выполнение (+25 XP)"}
                    </button>
                  </div>
                `}).join("")}
          </div>
        </section>
      `:""}
    `,i.querySelectorAll("[data-leave-group]").forEach(m=>{m.addEventListener("click",async()=>{const r=m.dataset.leaveGroup||"",f=m.dataset.groupName||"группы";window.confirm(`Покинуть учебную группу «${f}»?`)&&(await Ci(r),o=`Вы покинули группу «${f}».`,await u(),p(),await e.onChanged())})}),i.querySelectorAll("[data-start-hw-quiz]").forEach(m=>{m.addEventListener("click",async()=>{const r=m.dataset.startHwQuiz||"",f=t.assignments.find(c=>c.id===r);if(f){m.setAttribute("disabled","true"),m.textContent="Загрузка заданий…";try{delete l[r];const c=await Ri(r);if(!c.length){l[r]="В выбранном уроке пока нет опубликованных тестовых упражнений.",p();return}a=f,d=c,p()}catch(c){l[r]=`Ошибка загрузки задания: ${c.message}`,p()}}})}),i.querySelectorAll(".form-submit-written").forEach(m=>{m.addEventListener("submit",async r=>{r.preventDefault();const f=m.dataset.asgId||"",c=m.querySelector('textarea[name="note"]'),h=m.querySelector('input[type="file"]'),v=m.querySelector('button[type="submit"]'),w=(c?.value||"").trim(),y=h?.files,q=t.writtenSubs[f]?.files??[];if(!w&&(!y||y.length===0)&&q.length===0){l[f]="Напишите ответ или прикрепите хотя бы одно фото тетради.",p();return}v&&(v.disabled=!0,v.textContent="Загрузка файлов в защищённое хранилище…");try{let S=[...q];if(y&&y.length>0){const b=await zi(e.studentId,f,y);S=[...q,...b].slice(-10)}await Pi({assignmentId:f,note:w,files:S}),l[f]="✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!",await u(),p(),await e.onChanged()}catch(S){l[f]=`Не удалось отправить работу: ${S.message}`,p()}})})};await u(),p()}const Bn={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function Hn(i,e){const t=e.profile,a=e.overview,d=Zt(t?.tz||"Europe/Moscow"),n=`cabinet_snap:${e.userId}`;let o={lp:[],wp:[],att:[],xp:[],day:null};if(ie())try{const[z,D,K,I,U]=await Promise.all([x.from("lesson_progress").select("*").eq("student_id",e.userId),x.from("word_progress").select("*").eq("student_id",e.userId),x.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),x.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),x.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",d).maybeSingle()]);o={lp:z.data??[],wp:D.data??[],att:K.data??[],xp:I.data??[],day:U.data??null},lt(n,o)}catch{o=await we(n)??o}else o=await we(n)??o;const l={data:o.lp},u={data:o.wp},p={data:o.att},m={data:o.xp};o.day;const r=Xt(),f=l.data??[],c=(a?.lessons??[]).filter(z=>z.status==="published"),h=new Set(c.map(z=>z.id)),v=new Set,w=new Set;for(const[z,D]of Object.entries(r)){const K=Number(z);h.has(K)&&(D.best_score>=he&&v.add(K),D.golden&&w.add(K))}for(const z of f)h.has(z.lesson_id)&&((z.best_score>=he||z.completed_at)&&v.add(z.lesson_id),z.golden&&w.add(z.lesson_id));const y=Math.max(1,c.length),q=Math.min(100,Math.round(v.size/y*100)),S=u.data??[],b=S.filter(z=>at(z)).length,$=S.filter(z=>z.stage>0&&z.stage<3&&!z.known).length,R=p.data??[],T=R.filter(z=>z.passed&&z.exams?.scope!=="placement").length,M=m.data??[],C=M.filter(z=>z.day===d).reduce((z,D)=>z+D.amount,0),B=a?.levels.find(z=>z.id===t?.current_level_id)||a?.levels.find(z=>z.number===1)||a?.levels.find(z=>z.number===0)||null,j=a?.modules.find(z=>z.id===t?.current_module_id)||a?.modules.find(z=>z.level_id===B?.id)||null,N=P.prefs.lang,_=z=>L(N,z),k=z=>z==="norm"?_("src_norm"):z==="training"?_("src_training"):z==="lesson_check"?_("src_lesson"):z==="skill"?_("src_skill"):z==="exam"?_("src_exam"):z==="hw"?_("src_hw"):Bn[z]||z,E=[{title:_("ach_1_t"),sub:_("ach_1_s"),unlocked:v.size>=1},{title:_("ach_2_t"),sub:_("ach_2_s"),unlocked:w.size>=1},{title:_("ach_3_t"),sub:_("ach_3_s"),unlocked:(t?.streak??0)>=3},{title:_("ach_4_t"),sub:_("ach_4_s"),unlocked:b>=25},{title:_("ach_5_t"),sub:_("ach_5_s"),unlocked:T>=1},{title:_("ach_6_t"),sub:_("ach_6_s"),unlocked:v.size>=12}],A=t?.role==="teacher"||t?.role==="admin",G=t?.role==="admin",re=G?_("role_admin"):t?.role==="teacher"?_("role_teacher"):_("role_student");i.innerHTML=`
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
          ${s(_("home_cur_level"))}: <b style="color:var(--ink)">${s(B?.title||"L1")}</b>
          ${j?` · ${s(_("study_module_word"))}: <b style="color:var(--ink)">${s(j.title)}</b>`:""}
        </p>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>${s(_("prof_total_prog"))}</span>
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
            <span class="badge ok">${s(_("prof_staff_badge"))}</span>
            <h3 style="margin:8px 0 4px">${s(_(G?"prof_staff_title_admin":"home_btn_teacher"))}</h3>
            <p class="small muted" style="margin:0">
              ${s(_(G?"prof_staff_desc_admin":"prof_staff_desc_teacher"))}
            </p>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="prof-open-teacher">
              ${ga} <span>${s(_("home_btn_teacher"))}</span>
            </button>
            ${G?`<button type="button" class="btn sm" id="prof-open-admin">
                     ${va} <span>${s(_("home_btn_admin"))}</span>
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
              ${M.map((z,D)=>{const K=new Date(z.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                    <div class="admin-item-row" ${D>=5?'data-hist-extra="1" style="display:none;padding:10px 12px"':'style="padding:10px 12px"'}>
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
  `,i.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),i.querySelector("#cab-history-more")?.addEventListener("click",z=>{i.querySelectorAll('[data-hist-extra="1"]').forEach(D=>{D.style.display=""}),z.currentTarget.remove()});const Y=i.querySelector("#student-groups-hw-slot");Y&&await Dn(Y,{studentId:e.userId,harakatMode:t?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}function de(i){const e=[...i];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function Hs(i){return(i||"").trim().split(/\s+/).map(e=>e.replace(/^[.,!?:;،؛؟«»"()[\]…–—-]+|[.,!?:;،؛؟«»"()[\]…–—-]+$/g,"").trim()).filter(e=>e.length>0&&/[\u0600-\u06FF]/.test(e))}function Ws(i,e,t,a=3){const d=t==="ru"?i.ru.trim().toLowerCase():Se(i.ar_vocalized),n=new Set([d]),o=[];for(const l of de(e)){const u=(t==="ru"?l.ru:l.ar_vocalized).trim();if(!u)continue;const p=t==="ru"?u.toLowerCase():Se(u);if(!(!p||n.has(p))&&(n.add(p),o.push(u),o.length>=a))break}return o}function Wn(i,e,t=3){const a=i.ru.trim().toLowerCase(),d=new Set([a]),n=[];for(const o of de(e)){const l=(o.ru||"").trim();if(!l)continue;const u=l.toLowerCase();if(!d.has(u)&&(d.add(u),n.push(l),n.length>=t))break}return n}function Us(i,e){const t=b=>L(e,b),a=i.lesson.id,d=i.lesson.lesson_type==="alphabet"||i.lines.length<2,n=d?10:12,o=i.words.filter(b=>b.ar_vocalized?.trim()&&b.ru?.trim()),l=i.lines.filter(b=>b.ar_vocalized?.trim()&&b.ru?.trim()),u=i.exercises.filter(b=>b.type!=="pronunciation_repeat"&&b.type!=="listening_comprehension");let p=-1e3;const m=()=>--p,r=[],f=new Set,c=new Set,h=new Set,v=new Set,w=b=>{const $=Ws(b,o,"ru",3);return $.length<2?null:(f.add(b.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"listening",type:"listen_pick",prompt_ru:t("fc_listen_word"),prompt_ar:b.ar_vocalized,audio_url:b.audio_url,payload:{tts_text:b.ar_vocalized,options:[b.ru.trim(),...$],correct:0},explanation:`${b.ar_vocalized} — ${b.ru.trim()}`,difficulty:1,is_exam_pool:!1,status:"published",sort:0})},y=b=>{const $=Ws(b,o,"ar_vocalized",3);return $.length<2?null:(c.add(b.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"grammar_vocab",type:"ru2ar",prompt_ru:t("fc_ru2ar_word").replace("{meaning}",b.ru.trim()),prompt_ar:null,audio_url:null,payload:{options:[b.ar_vocalized.trim(),...$],correct:0},explanation:`${b.ar_vocalized} — ${b.ru.trim()}`,difficulty:1,is_exam_pool:!1,status:"published",sort:0})},q=b=>{const $=Hs(b.ar_vocalized);return $.length<3||$.length>8?null:(h.add(b.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"writing",type:"build_sentence",prompt_ru:t("fc_build_phrase").replace("{meaning}",b.ru.trim()),prompt_ar:null,audio_url:null,payload:{target_tokens:$,distractors:[]},explanation:`${b.ar_vocalized} — ${b.ru.trim()}`,difficulty:2,is_exam_pool:!1,status:"published",sort:0})},S=b=>{const $=Wn(b,l,3);return $.length<2?null:(h.add(b.id),{id:m(),lesson_id:a,section_id:null,grammar_block_id:null,skill:"listening",type:"listen_pick",prompt_ru:t("fc_listen_phrase"),prompt_ar:b.ar_vocalized,audio_url:b.audio_url,payload:{tts_text:b.ar_vocalized,options:[b.ru.trim(),...$],correct:0},explanation:`${b.ar_vocalized} — ${b.ru.trim()}`,difficulty:2,is_exam_pool:!1,status:"published",sort:0})};if(d){for(const $ of de(o)){if(f.size>=2)break;const R=w($);R&&r.push(R)}const b=de(o).filter($=>!f.has($.id));for(const $ of[...b,...de(o)]){if(c.size>=2)break;if(c.has($.id))continue;const R=y($);R&&r.push(R)}for(const $ of de(u)){if(r.length>=n)break;v.add($.id),r.push($)}}else{const b=[...de(o.filter(N=>!!N.audio_url)),...de(o.filter(N=>!N.audio_url))];for(const N of b){if(f.size>=3)break;if(f.has(N.id))continue;const _=w(N);_&&r.push(_)}const $=[...de(o.filter(N=>!f.has(N.id))),...de(o.filter(N=>f.has(N.id)))];for(const N of $){if(c.size>=3)break;if(c.has(N.id))continue;const _=y(N);_&&r.push(_)}let R=0;const T=de(l.filter(N=>{const _=Hs(N.ar_vocalized).length;return _>=3&&_<=8}));for(const N of T){if(R>=2)break;const _=q(N);_&&(r.push(_),R++)}const M=[...de(l.filter(N=>!h.has(N.id)&&!!N.audio_url)),...de(l.filter(N=>!h.has(N.id)&&!N.audio_url)),...de(l.filter(N=>h.has(N.id)))];for(const N of M){const _=S(N);if(_){r.push(_);break}}const C=new Set(["grammar_choice","reading_comprehension","dialog_comprehension","fill_blank","translate_sentence","matching"]),B=[...de(u.filter(N=>C.has(N.type))),...de(u.filter(N=>!C.has(N.type)))];let j=0;for(const N of B){if(j>=3||r.length>=n)break;v.add(N.id),r.push(N),j++}}for(const b of de(u)){if(r.length>=n)break;v.has(b.id)||(v.add(b.id),r.push(b))}for(const b of de(o)){if(r.length>=n)break;if(!f.has(b.id)){const $=w(b);$&&r.push($)}if(r.length>=n)break;if(!c.has(b.id)){const $=y(b);$&&r.push($)}}for(const b of de(l)){if(r.length>=n)break;if(h.has(b.id))continue;const $=S(b);$&&r.push($)}return de(r)}function pe(i,e){let t=L(document.documentElement.lang,i);if(e)for(const[a,d]of Object.entries(e))t=t.replace(`{${a}}`,d);return t}class Un{selectedIndex=0;selectedForm="isolated";mount(e,t){const a=t.letters??[],d=t.harakat??[],n=t.audio_map??{};if(!a.length){e.innerHTML=`<p class="muted">${s(pe("alpha_empty"))}</p>`;return}const o=()=>{const l=a[this.selectedIndex]||a[0],u=[["isolated",pe("alpha_form_isolated")],["initial",pe("alpha_form_initial")],["medial",pe("alpha_form_medial")],["final",pe("alpha_form_final")]],p=l.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${a.map((r,f)=>`
            <button type="button" class="alpha-tab ${f===this.selectedIndex?"active":""}" data-letter-idx="${f}">
              <span class="ar alpha-tab-char">${s(r.char)}</span>
              <span>${s(r.name_ru)}</span>
            </button>
          `).join("")}
        </div>

        <div class="card alpha-spotlight">
          <div class="alpha-main">
            <div class="alpha-glyph-box">
              <div class="ar alpha-big-glyph">${s(l.char)}</div>
              <button type="button" class="btn outline sm" data-speak="${s(l.name_ar)}">
                ${oe} <span>${s(l.name_ru)} (${s(l.name_ar)})</span>
              </button>
            </div>
            <div class="alpha-details">
              <div class="row">
                <span class="badge ${l.connects_left?"ok":"warn"}">
                  ${s(l.connects_left?pe("alpha_connects_both"):pe("alpha_no_connect_left"))}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">${s(pe("alpha_sound_prefix"))}: ${s(l.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${s(l.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">${s(pe("alpha_positions_title"))}</div>
              <div class="forms-grid">
                ${u.map(([r,f])=>`
                  <button type="button" class="form-box ${this.selectedForm===r?"active":""}" data-form-key="${r}">
                    <span class="ar form-glyph">${s(l.forms[r])}</span>
                    <span class="small muted">${s(f)}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">${s(pe("alpha_syllables_title"))}</div>
              <div class="row">
                ${l.syllables.map(r=>`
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
      `,e.querySelectorAll("[data-letter-idx]").forEach(r=>{r.addEventListener("click",()=>{this.selectedIndex=Number(r.dataset.letterIdx||0),this.selectedForm="isolated",o()})}),e.querySelectorAll("[data-form-key]").forEach(r=>{r.addEventListener("click",()=>{this.selectedForm=r.dataset.formKey||"isolated",o()})}),e.querySelectorAll("[data-speak]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.speak||"";Q.speakArabic(f,"m",n[f]||null)})});const m=e.querySelector("#trace-canvas");m&&(this.initTracingCanvas(m,p),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(m,p)}))};o()}initTracingCanvas(e,t){const a=e.getContext("2d");if(!a)return;const d=e.width,n=e.height;a.clearRect(0,0,d,n),a.save(),a.strokeStyle="rgba(15, 110, 86, 0.25)",a.setLineDash([8,6]),a.lineWidth=2,a.beginPath(),a.moveTo(32,n*.68),a.lineTo(d-32,n*.68),a.stroke(),a.setLineDash([]),a.fillStyle="rgba(15, 110, 86, 0.55)",a.font="600 13px Manrope, sans-serif",a.textAlign="right",a.fillText(pe("alpha_rtl_arrow"),d-36,26),a.fillStyle="rgba(15, 110, 86, 0.16)",a.font='700 126px "Noto Naskh Arabic", "Amiri", serif',a.textAlign="center",a.textBaseline="alphabetic",a.direction="rtl",a.fillText(t,d/2,n*.68),a.restore();let o=!1;const l=p=>{const m=e.getBoundingClientRect();return{x:(p.clientX-m.left)*e.width/m.width,y:(p.clientY-m.top)*e.height/m.height}};e.onpointerdown=p=>{o=!0,e.setPointerCapture(p.pointerId);const m=l(p);a.strokeStyle="#0f6e56",a.lineWidth=7,a.lineCap="round",a.lineJoin="round",a.beginPath(),a.moveTo(m.x,m.y)},e.onpointermove=p=>{if(!o)return;const m=l(p);a.lineTo(m.x,m.y),a.stroke()};const u=()=>{o=!1};e.onpointerup=u,e.onpointercancel=u}}class Fn{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;cardDirection="ar2tr";exercisesSubMode="regular";playingSectionId=null;activeLineId=null;mount(e,t){this.harakat=t.initialHarakat,this.tab="main",this.rootFilter=null,this.exercisesSubMode="regular";const{bundle:a}=t,d=a.lesson.lesson_type==="alphabet",n=a.sections.some(f=>f.kind==="dialog"),o=a.sections.some(f=>f.kind==="text")||a.lesson.lesson_type==="reading",l=P.prefs.lang,u=f=>L(l,f),p=u(d?"les_tab_alphabet":o&&!n?"les_tab_reading":o&&n?"les_tab_dialog_text":"les_tab_dialog"),m=new Map(t.characters.map(f=>[f.id,f])),r=()=>{Q.stop(),Ee(),this.playingSectionId=null,this.activeLineId=null;const f=[["main",p],["vocabulary",`${u("les_tab_vocab")} (${a.words.length})`],...a.words.length>0?[["cards",u("les_tab_cards")]]:[],["grammar",u("les_tab_grammar")],["exercises",`${u("les_tab_exercises")} (${a.exercises.length})`],["final_check",u("les_tab_final")]];e.innerHTML=`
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
            <span class="badge ok">${s(u(d?"les_tab_alphabet":o&&!n?"les_tab_reading":"les_main_course"))} · ~${a.lesson.estimated_min} ${s(u("study_min"))}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,30px)">${s(a.lesson.title)}</h1>
          ${a.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${s(ae(a.lesson.title_ar,this.harakat))}</div>`:""}
          ${a.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${s(a.lesson.summary)}</p>`:""}
        </section>

        ${a.sources.length?this.renderIslamicSources(a.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${f.map(([h,v])=>`<button type="button" class="ltab ${this.tab===h?"active":""}" data-ltab="${h}">${v}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{Q.stop(),Ee(),t.onBack()}),e.querySelectorAll("[data-harakat]").forEach(h=>{h.addEventListener("click",()=>{this.harakat=h.dataset.harakat||"full",r()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,r()}),e.querySelectorAll("[data-ltab]").forEach(h=>{h.addEventListener("click",()=>{this.tab=h.dataset.ltab||"main",r()})}),e.querySelectorAll("[data-speak-source]").forEach(h=>{h.addEventListener("click",()=>{const v=h.dataset.speakSource||"",w=h.dataset.sourceAudio||null,y=h.dataset.sourceType==="quran";Q.speakArabic(v,"m",w,!y)})});const c=e.querySelector("#lesson-tab-body");if(c)if(this.tab==="main")if(d){const h=a.sections.find(v=>v.kind==="alphabet");new Un().mount(c,h?.config||{})}else this.renderDialogs(c,a,m);else if(this.tab==="vocabulary")this.renderVocabulary(c,a,t.studentId,t);else if(this.tab==="cards")new $a().mount(c,{words:a.words,harakatMode:this.harakat,studentId:t.studentId,rewardScope:"lesson",lessonId:a.lesson.id,initialDirection:this.cardDirection,onDirectionChange:h=>{this.cardDirection=h},onProfileUpdated:t.onProgressUpdated});else if(this.tab==="grammar")this.renderGrammar(c,a);else if(this.tab==="exercises"){const h=a.exercises.filter(w=>w.type!=="listening_comprehension"),v=a.exercises.filter(w=>w.type==="listening_comprehension");v.length===0?new ze().mount(c,{exercises:h,harakatMode:this.harakat,finalCheckMode:!1}):this.renderExercisesWithListening(c,h,v,t)}else this.tab==="final_check"&&this.renderFinalCheck(c,t)};r()}renderIslamicSources(e){return e.map(t=>{let a=t.title;const d=P.prefs.lang;if(t.source_type==="quran"&&t.surah_name_ru&&t.ayah_from){const n=t.ayah_to&&t.ayah_to!==t.ayah_from?`${t.ayah_from}–${t.ayah_to}`:`${t.ayah_from}`;a=L(d,"les_quran_cite").replace("{num}",String(t.surah_number??"")).replace("{name}",t.surah_name_ru).replace("{ayah}",n)}else if(t.source_type==="hadith"&&t.collection_name){const n=t.authenticity_grade==="sahih"?L(d,"les_hadith_sahih"):t.authenticity_grade||"";a=L(d,"les_hadith_cite").replace("{col}",t.collection_name).replace("{num}",t.hadith_number?`, № ${t.hadith_number}`:"").replace("{grade}",n)}return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">${s(L(P.prefs.lang,"les_source_verified"))}</span>
                ${t.source_type==="quran"?`<span class="badge">${s(L(P.prefs.lang,"les_reciter_husary"))}</span>`:""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${s(t.ar_text)}"
                data-source-audio="${s(t.audio_url||"")}"
                data-source-type="${s(t.source_type)}"
              >
                ${oe} <span>${s(L(P.prefs.lang,"les_listen"))}</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${s(ae(t.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${s(t.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${s(a)}</div>
          </aside>
        `}).join("")}renderDialogs(e,t,a){const d=t.sections.filter(p=>p.kind==="dialog"||p.kind==="text"),n=t.lesson.lesson_type==="reading",o=d.length>0?d.map(p=>({id:p.id,kind:p.kind==="text"||n?"text":"dialog",title:p.title,titleAr:p.title_ar,lines:t.lines.filter(m=>m.section_id===p.id)})):[{id:0,kind:n?"text":"dialog",title:n?"Текст для чтения":"Диалог урока",titleAr:null,lines:t.lines}],l=o.every(p=>p.kind==="text"),u=()=>{const p=P.prefs.lang,m=r=>L(p,r);e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${s(m(l?"les_reading_hint":"les_dialog_hint"))}
        </p>
        ${o.map(r=>r.kind==="text"?`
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
                        ${this.playingSectionId===r.id?`${yt} <span>${s(m("les_stop"))}</span>`:`${_t} <span>${s(m("les_play_all_text"))}</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${r.lines.map((f,c)=>`
                            <div class="reading-sentence-row ${this.activeLineId===f.id?"speaking":""}" data-line-id="${f.id}">
                              <div class="reading-sentence-num">${c+1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${s(ae(f.ar_vocalized,this.harakat))}</div>
                                <div class="reading-ru-line">${s(f.ru)}</div>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `:`
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${r.lines.map(f=>`<span class="reading-sentence ${this.activeLineId===f.id?"speaking":""}" data-line-id="${f.id}" title="Нажмите, чтобы прослушать это предложение">${s(ae(f.ar_vocalized,this.harakat))}</span>`).join(" ")}
                      </div>
                      ${this.showTranslation?`
                        <div class="reading-divider" aria-hidden="true"><span>${s(m("les_tr_divider"))}</span></div>
                        <div class="reading-tr-prose">
                          ${r.lines.map(f=>`<span class="reading-tr-sentence ${this.activeLineId===f.id?"speaking":""}" data-line-id="${f.id}">${s(f.ru)}</span>`).join(" ")}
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
                    ${this.playingSectionId===r.id?`${yt} <span>${s(m("les_stop"))}</span>`:`${_t} <span>${s(m("les_play_all_dialog"))}</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${r.lines.map(f=>{const c=f.character_id?a.get(f.character_id):void 0,h=c?.name_ru||"",v=f.speaker_name_ar||c?.name_ar||"",w=this.activeLineId===f.id;return`
                        <div class="dlg-line slot-${f.speaker_slot} ${w?"speaking":""}" data-line-id="${f.id}">
                          <div class="dlg-avatar slot-${f.speaker_slot}">
                            <span class="ar">${s((v||"أ").slice(0,1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${s(h)}</span>
                              ${v?`<span class="ar small muted">${s(ae(v,this.harakat))}</span>`:""}
                            </div>
                            <div class="ar dlg-ar">${s(ae(f.ar_vocalized,this.harakat))}</div>
                            ${this.showTranslation?`<div class="dlg-ru">${s(f.ru)}</div>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `).join("")}
      `,e.querySelectorAll("[data-tr-mode]").forEach(r=>{r.addEventListener("click",()=>{this.readingTrMode=r.dataset.trMode||"paragraph",u()})}),e.querySelectorAll("[data-line-id]").forEach(r=>{r.addEventListener("click",()=>{const f=Number(r.dataset.lineId),c=t.lines.find(h=>h.id===f);c&&(this.playingSectionId=null,this.activeLineId=c.id,u(),Q.speakArabic(c.ar_vocalized,c.voice,c.audio_url).then(()=>{this.activeLineId===c.id&&(this.activeLineId=null,u())}))})}),e.querySelectorAll("[data-play-scene]").forEach(r=>{r.addEventListener("click",()=>{const f=Number(r.dataset.playScene);if(this.playingSectionId===f){Q.stop(),this.playingSectionId=null,this.activeLineId=null,u();return}const c=o.find(h=>h.id===f);c&&(this.playingSectionId=f,Q.playDialogSequence(c.lines,h=>{this.activeLineId=h,h===null&&(this.playingSectionId=null),u()}))})})};u()}renderVocabulary(e,t,a,d){const n=[...new Set(t.words.map(r=>r.root).filter(r=>!!r))],o=this.rootFilter?t.words.filter(r=>r.root===this.rootFilter):t.words,l=st(),u=d?.practicedWordIds??new Set,p=t.words.filter(r=>u.has(r.id)).length,m=r=>L(P.prefs.lang,r);e.innerHTML=`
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
            ${n.map(r=>`<button type="button" class="seg-btn ${this.rootFilter===r?"active":""}" data-root="${s(r)}"><span class="ar">${s(r)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${o.map(r=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${r.part_of_speech?`<span class="badge">${s(Et(r.part_of_speech))}</span>`:""}
                ${r.gender?`<span class="badge">${s(L(P.prefs.lang,r.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
                ${u.has(r.id)?`<span class="badge ok">${s(m("les_in_practice"))}</span>`:""}
              </div>
              <div class="row" style="gap:6px">
                <button
                  type="button"
                  class="icon-btn ${l.has(r.id)?"fav-active":""}"
                  title="${l.has(r.id)?"Убрать из избранного":"В избранное"}"
                  data-fav-word="${r.id}"
                >${l.has(r.id)?"★":"☆"}</button>
                <button type="button" class="icon-btn" title="Прослушать слово" data-speak-word="${r.id}">
                  ${oe}
                </button>
              </div>
            </div>

            <div class="ar vocab-ar">${s(ae(r.ar_vocalized,this.harakat))}</div>
            ${r.transcription?`<div class="small muted">[${s(Lt(r.transcription,P.prefs.lang))}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${s(r.ru)}</div>`:""}

            <div class="vocab-meta">
              ${r.plural_ar?`<div><span class="muted">${s(m("srs_plural"))}:</span> <span class="ar" style="font-size:18px">${s(ae(r.plural_ar,this.harakat))}</span></div>`:""}
              ${r.root?`<div><span class="muted">${s(m("srs_root"))}:</span> <button type="button" class="link-chip ar" data-root="${s(r.root)}">${s(r.root)}</button></div>`:""}
            </div>

            ${r.grammar_notes?`<p class="small muted" style="margin:8px 0 0" dir="ltr">${He(r.grammar_notes,this.harakat)}</p>`:""}

            ${r.examples.length?`
              <div class="vocab-examples">
                ${r.examples.map(f=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${s(f.ar_vocalized)}" data-speak-we-url="${s(f.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${s(ae(f.ar_vocalized,this.harakat))}</div>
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
    `,e.querySelector("#lesson-practice-words")?.addEventListener("click",()=>{d?.onPracticeLessonWords?.()}),e.querySelectorAll("[data-root]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.root||"";this.rootFilter=f||null,this.renderVocabulary(e,t,a,d)})}),e.querySelectorAll("[data-fav-word]").forEach(r=>{r.addEventListener("click",async()=>{const f=Number(r.dataset.favWord),c=await es(a,f,l.has(f));c?l.add(f):l.delete(f),r.textContent=c?"★":"☆",r.classList.toggle("fav-active",c)})}),e.querySelectorAll("[data-speak-word]").forEach(r=>{r.addEventListener("click",()=>{const f=Number(r.dataset.speakWord),c=t.words.find(h=>h.id===f);c&&Q.speakArabic(c.ar_vocalized,"m",c.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.speakWe||"",c=r.dataset.speakWeUrl||null;Q.speakArabic(f,"m",c)})})}renderGrammar(e,t){if(!t.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=t.grammar.map(a=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${s(a.title)}</h2>
        ${a.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${s(a.title_ar)}</div>`:""}
        <div class="gram-prose">${Ca(a.explanation_md)}</div>

        ${(a.tables_json||[]).map(d=>`
          <div class="table-wrap" style="margin-top:16px">
            ${d.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${s(d.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${d.headers.map(n=>`<th>${s(n)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${d.rows.map(n=>`<tr>${n.map(o=>{const l=fs(o),u=gs(o);return l&&!u?`<td class="ar" dir="rtl" style="font-size:20px">${s(hs(ae(o,this.harakat)))}</td>`:l?`<td dir="ltr">${He(o,this.harakat)}</td>`:`<td>${s(o)}</td>`}).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(a.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">${s(L(P.prefs.lang,"les_gram_compare"))}</h3>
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
          <h3 style="margin:18px 0 8px">${s(L(P.prefs.lang,"les_gram_examples"))}</h3>
          <div class="list-stack">
            ${a.examples_json.map(d=>`
              <div class="gram-example" data-speak-gram="${s(d.ar)}" data-speak-gram-url="${s(d.audio_url||"")}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${s(ae(d.ar,this.harakat))}</div>
                  <span class="muted">${oe}</span>
                </div>
                <div class="muted small">${s(d.ru)}</div>
              </div>
            `).join("")}
          </div>
        `:""}
      </section>
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(a=>{a.addEventListener("click",()=>{Q.speakArabic(a.dataset.speakGram||"","m",a.dataset.speakGramUrl||null)})})}renderExercisesWithListening(e,t,a,d){const n=()=>{Ee(),Q.stop();const o=P.prefs.lang,l=f=>L(o,f),u=a[0],p=as(u),m=p?Fe()[p.code]:void 0;e.innerHTML=`
        <div class="lc-lesson-subnav">
          <button type="button" class="seg-btn ${this.exercisesSubMode==="regular"?"active":""}" data-ex-sub="regular">
            ${s(l("les_tab_exercises"))} (${t.length})
          </button>
          <button type="button" class="seg-btn ${this.exercisesSubMode==="listening"?"active":""}" data-ex-sub="listening">
            🎧 ${s(l("lc_lesson_tab"))}${m?` · ✓ ${m.bestCorrect}/${m.total}`:""}
          </button>
        </div>
        <div id="lesson-ex-sub-slot" style="margin-top:14px"></div>
      `,e.querySelectorAll("[data-ex-sub]").forEach(f=>{f.addEventListener("click",()=>{const c=f.dataset.exSub==="listening"?"listening":"regular";c!==this.exercisesSubMode&&(this.exercisesSubMode=c,n())})});const r=e.querySelector("#lesson-ex-sub-slot");r&&(this.exercisesSubMode==="listening"?new wa().mount(r,{exercise:u,harakatMode:this.harakat,studentId:d.studentId,onProfileUpdated:d.onProgressUpdated,onChecked:()=>{const f=e.querySelector('[data-ex-sub="listening"]'),c=p?Fe()[p.code]:void 0;f&&c&&(f.textContent=`🎧 ${l("lc_lesson_tab")} · ✓ ${c.bestCorrect}/${c.total}`)}}):new ze().mount(r,{exercises:t,harakatMode:this.harakat,finalCheckMode:!1}))};n()}renderFinalCheck(e,t){const a=P.prefs.lang,d=u=>L(a,u);let n=Us(t.bundle,a);e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">${s(d("les_final_title"))}</h3>
        <p class="small muted" style="margin:0 0 6px">${s(d("les_final_desc"))}</p>
        <p class="small muted" style="margin:0 0 12px">
          ≥ <b>${he}%</b> (≥ <b>90%</b> — ${s(d("study_golden"))})
        </p>
        <button type="button" class="btn gold" id="start-final-check">${s(d("les_final_start"))} (${n.length})</button>
      </div>
      <div id="final-runner-slot"></div>
    `;const o=u=>{const p=e.querySelector("#final-runner-slot");if(!p)return;const m=u?n:Us(t.bundle,P.prefs.lang);n=m,new ze().mount(p,{exercises:m,harakatMode:this.harakat,finalCheckMode:!0,onRestart:()=>o(!1),onComplete:async(r,f)=>{await Ra(t.studentId,t.bundle.lesson.id,r,f.map(w=>({prompt:w.prompt,yours:w.yours,expected:w.expected}))),await t.onProgressUpdated();const c=r>=he,h=P.prefs.lang,v=document.createElement("div");v.className="card",v.style.marginBottom="14px",v.style.borderColor=c?"var(--ok)":"var(--danger)",v.innerHTML=`
            <span class="badge ${c?"ok":"danger-badge"}">
              ${s((c?L(h,"les_passed_badge"):L(h,"les_failed_badge")).replace("{pct}",String(r)).replace("{need}",String(he)))}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${s((c?L(h,"les_passed_desc"):L(h,"les_failed_desc")).replace("{need}",String(he)))}
            </p>
            <div class="row" style="gap:8px">
              ${t.bundle.words.length>0&&t.onPracticeLessonWords?`<button type="button" class="btn sm" id="final-practice-words">${s(L(h,"les_practice_words_btn"))}</button>`:""}
              <button type="button" class="btn outline sm" id="final-back-module">${s(L(h,"les_back_module_btn"))}</button>
            </div>
          `,p.prepend(v),v.querySelector("#final-practice-words")?.addEventListener("click",()=>{t.onPracticeLessonWords?.()}),v.querySelector("#final-back-module")?.addEventListener("click",()=>{Q.stop(),t.onBack()})}})};let l=!1;e.querySelector("#start-final-check")?.addEventListener("click",()=>{o(!l),l=!0})}renderCompareSide(e){const t=fs(e),a=gs(e);return t&&!a?`<div class="ar" dir="rtl" style="font-size:20px">${s(hs(ae(e,this.harakat)))}</div>`:t?`<div dir="ltr" style="font-size:15px;line-height:1.5">${He(e,this.harakat)}</div>`:`<div style="font-size:15px">${s(e)}</div>`}}const Fs='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',Gn='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';function xa(i){return`ar_inbox_cache_${i}`}function Vn(i){try{const e=localStorage.getItem(xa(i));if(!e)return null;const t=JSON.parse(e);return Array.isArray(t)?t:null}catch{return null}}function Te(i,e){try{localStorage.setItem(xa(i),JSON.stringify(e))}catch{}}async function ka(i){document.getElementById("ar-notif-backdrop")?.remove();const e=Vn(i.studentId);let t=e?[...e]:[];const a=document.createElement("div");a.id="ar-notif-backdrop",a.className="settings-backdrop",a.innerHTML=`
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top" aria-label="Закрыть">✕</button>
      </div>
      <div id="notif-body-slot"></div>
    </div>
  `;const d=()=>{a.remove()};a.addEventListener("click",l=>{l.target===a&&d()}),a.querySelector("#notif-close-top")?.addEventListener("click",d);const n=a.querySelector("#notif-body-slot");if(!n)return;const o=(l=!1)=>{const u=t.filter(p=>!p.read_at).length;if(i.onUnreadChanged(u),l&&t.length===0){n.innerHTML=`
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
                    >${Gn}</button>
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
    `,n.querySelector("#notif-done-btn")?.addEventListener("click",d),n.querySelector("#notif-read-all")?.addEventListener("click",async()=>{const p=new Date().toISOString();t=t.map(m=>({...m,read_at:m.read_at||p})),Te(i.studentId,t),o(),ie()&&await Oi().catch(()=>{})}),n.querySelector("#notif-clear-all")?.addEventListener("click",async()=>{t=[],Te(i.studentId,t),o(),ie()&&await Bi().catch(()=>{})}),n.querySelectorAll("[data-del-notif]").forEach(p=>{p.addEventListener("click",async m=>{m.stopPropagation();const r=p.dataset.delNotif||"";r&&(t=t.filter(f=>f.message_id!==r),Te(i.studentId,t),o(),ie()&&await Di(r).catch(()=>{}))})}),n.querySelectorAll("[data-notif-id]").forEach(p=>{p.addEventListener("click",async()=>{const m=p.dataset.notifId||"",r=t.find(f=>f.message_id===m);r&&!r.read_at&&(r.read_at=new Date().toISOString(),Te(i.studentId,t),o(),ie()&&await Ot(m).catch(()=>{}))})}),n.querySelectorAll("[data-goto-hw]").forEach(p=>{p.addEventListener("click",async m=>{m.stopPropagation();const r=p.dataset.gotoHw||"",f=t.find(c=>c.message_id===r);f&&!f.read_at&&(f.read_at=new Date().toISOString(),Te(i.studentId,t)),i.onUnreadChanged(t.filter(c=>!c.read_at&&c.message_id!==r).length),d(),ie()&&Ot(r).catch(()=>{}),i.onOpenHomework()})}),n.querySelectorAll("[data-goto-live]").forEach(p=>{p.addEventListener("click",async m=>{m.stopPropagation();const r=p.dataset.gotoLive||"",f=t.find(c=>c.message_id===r);f&&!f.read_at&&(f.read_at=new Date().toISOString(),Te(i.studentId,t)),i.onUnreadChanged(t.filter(c=>!c.read_at&&c.message_id!==r).length),d(),ie()&&Ot(r).catch(()=>{}),i.onOpenLive&&i.onOpenLive()})})};if(o(e===null&&ie()),document.body.appendChild(a),!!ie())try{const l=await ji(i.studentId),u=JSON.stringify(t),p=JSON.stringify(l);t=l,Te(i.studentId,t),a.isConnected&&(e===null||u!==p)?o(!1):i.onUnreadChanged(t.filter(m=>!m.read_at).length)}catch(l){if(e===null&&a.isConnected){const u=String(l?.message||"").toLowerCase();!ie()||u.includes("load failed")||u.includes("failed to fetch")?o(!1):(n.innerHTML=`
          <p class="small muted">Не удалось загрузить уведомления: ${s(l.message)}</p>
          <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
        `,n.querySelector("#notif-done-btn")?.addEventListener("click",d))}}}function Kn(i,e){const t=P.prefs.lang,a=y=>L(t,y),d=e.overview,n=e.progression,o=d?.lessons??[],l=d?.chapters??[],u=d?.modules??[],p=d?.levels??[];let m=e.selectedLevelId;if(m===null||!p.some(y=>y.id===m)){const y=e.profile?.current_level_id?p.find(b=>b.id===e.profile?.current_level_id&&(!n||n.unlockedLevelIds.has(b.id))):void 0,q=p.find(b=>u.some($=>$.level_id===b.id)&&(!n||n.unlockedLevelIds.has(b.id))),S=p.find(b=>u.some($=>$.level_id===b.id));m=(y??q??S??p[0])?.id??null}const r=e.activeModuleId!==null?u.find(y=>y.id===e.activeModuleId):void 0,f=r?n?.modules.get(r.id):void 0;if(r&&(!f||f.unlocked)){const y=p.find(T=>T.id===r.level_id),q=l.filter(T=>T.module_id===r.id),S=q.flatMap(T=>o.filter(M=>M.chapter_id===T.id)),b=S.filter(T=>!!n?.lessons.get(T.id)?.passed).length,$=S.length>0?Math.round(b/S.length*100):0,R=Array.isArray(r.objectives)?r.objectives:[];i.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${s(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">${s(a("study_all_modules"))}</button>
        <div class="row" style="gap:8px">
          ${y?`<span class="badge">${s(y.code)} · ${s(y.title)}</span>`:""}
          <span class="badge ok">${s(a("study_credited"))}: ${b}/${S.length} (${$}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${s(r.title)}</h1>
        ${r.title_ar?`<div class="ar" style="font-size:24px;color:var(--brand)">${s(r.title_ar)}</div>`:""}
        ${r.description?`<p class="small muted" style="margin:8px 0 0">${s(r.description)}</p>`:""}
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
        ${q.map(T=>{const M=n?.chapters.get(T.id),C=!M||M.unlocked,B=o.filter(N=>N.chapter_id===T.id),j=B.filter(N=>!!n?.lessons.get(N.id)?.passed).length;return`
              <section class="card chapter-group-card ${C?"":"is-locked"}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${s(T.title)}</div>
                      ${C?M?.completed?`<span class="badge ok">${Kt} <span>${s(a("study_chapter_done"))}</span></span>`:"":`<span class="badge lock-badge">${me} <span>${s(a("home_in_order"))}</span></span>`}
                    </div>
                    ${T.theme?`<div class="small muted">${s(T.theme)}</div>`:""}
                  </div>
                  <span class="badge ${j===B.length&&B.length>0?"ok":""}">
                    ${j}/${B.length} ${s(a("home_unit_les"))}
                  </span>
                </div>

                ${!C&&M?.lockReason?`<div class="gate-lock-note">${me} <span>${s(M.lockReason)}</span></div>`:""}

                <div class="list-stack" style="margin-top:10px">
                  ${B.map(N=>{const _=n?.lessons.get(N.id),k=!_||_.unlocked,E=N.lesson_type==="alphabet"?a("study_lesson_alphabet"):N.lesson_type==="reading"?a("study_lesson_reading"):a("study_lesson_dialog");return`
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
    `,i.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),i.querySelectorAll("[data-study-lesson]").forEach(T=>{T.addEventListener("click",()=>{const M=Number(T.dataset.studyLesson),C=n?.lessons.get(M);if(C&&!C.unlocked)return;const B=o.find(j=>j.id===M);B&&e.onOpenLesson(B)})}),i.querySelectorAll("[data-practice-chapter]").forEach(T=>{T.addEventListener("click",()=>{const M=Number(T.dataset.practiceChapter),C=q.find(N=>N.id===M),B=n?.chapters.get(M);if(!C||!B||!e.onPracticeChapterWords)return;const j=B.unpracticedWordIds.length>0?B.unpracticedWordIds:B.wordIds;e.onPracticeChapterWords(C.title,j,B.wordIds)})}),i.querySelectorAll("[data-open-exam]").forEach(T=>{T.addEventListener("click",()=>{const M=T.dataset.openExam;M&&e.onOpenExam&&e.onOpenExam(M)})});return}const c=p.find(y=>y.id===m)??p[0],h=c?n?.levels.get(c.id):void 0,v=c?u.filter(y=>y.level_id===c.id):[],w=v.flatMap(y=>l.filter(q=>q.module_id===y.id).flatMap(q=>o.filter(S=>S.chapter_id===q.id)));i.innerHTML=`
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
          ${p.map(y=>{const q=u.filter(T=>T.level_id===y.id).length,S=c?.id===y.id,b=n?.levels.get(y.id),$=!b||b.unlocked,R=y.status==="published"&&q>0;return`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${S}"
                  class="level-pill ${S?"active":""} ${R?"":"soon"}"
                  data-study-level="${y.id}"
                >
                  <span class="level-pill-code">${$?"":`${me} `}${s(y.code)}</span>
                  <span class="level-pill-name">${s(y.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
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
              ${c.cefr_hint?s(c.cefr_hint)+" · ":""}${c.status==="published"&&v.length>0?`${w.length} ${s(a("study_lessons_in_prog"))}`:"…"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${Zs(c.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${s(c.title)}</h2>
          ${c.description?`<p class="small muted" style="margin:4px 0 0">${s(c.description)}</p>`:""}
        </div>
      </div>

      ${h&&!h.unlocked&&h.lockReason?`<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${me} <span>${s(h.lockReason)}</span></div></div>`:""}

      ${v.length>0?`
        <div class="modules-grid">
          ${v.map(y=>{const q=n?.modules.get(y.id),S=!q||q.unlocked,b=l.filter(C=>C.module_id===y.id),$=b.flatMap(C=>o.filter(B=>B.chapter_id===C.id)),R=$.filter(C=>!!n?.lessons.get(C.id)?.passed).length,T=$.filter(C=>!!n?.lessons.get(C.id)?.golden).length,M=$.length>0?Math.round(R/$.length*100):0;return`
                <button
                  type="button"
                  class="card module-card ${S?"":"is-locked"}"
                  data-study-module="${y.id}"
                  ${S?"":"disabled"}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${b.length} ${s(a("home_unit_ch"))} · ${$.length} ${s(a("home_unit_les"))}</span>
                    ${S?q?.completed?`<span class="badge ok">${Kt} <span>${s(a("home_completed"))}</span></span>`:T>0?`<span class="badge ok">${s(a("study_golden"))}: ${T}</span>`:R>0?`<span class="badge ok">${M}%</span>`:`<span class="small muted">${s(a("study_module_word"))} ${y.number}</span>`:`<span class="badge lock-badge">${me} <span>${s(a("home_in_order"))}</span></span>`}
                  </div>
                  <div class="module-card-title">${s(y.title)}</div>
                  ${y.title_ar?`<div class="ar module-card-ar">${s(y.title_ar)}</div>`:""}
                  ${y.description?`<p class="small muted module-card-desc">${s(y.description)}</p>`:""}

                  <div class="module-card-footer">
                    ${!S&&q?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${me} <span>${s(q.lockReason)}</span></div>`:""}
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
  `,i.querySelectorAll("[data-study-level]").forEach(y=>{y.addEventListener("click",()=>{e.onSelectLevel(Number(y.dataset.studyLevel))})}),i.querySelectorAll("[data-study-module]").forEach(y=>{y.addEventListener("click",()=>{const q=Number(y.dataset.studyModule),S=n?.modules.get(q);S&&!S.unlocked||(e.onSelectModule(q),window.scrollTo(0,0))})}),i.querySelector("[data-open-level-exam]")?.addEventListener("click",y=>{const q=y.currentTarget.dataset.openLevelExam;q&&e.onOpenExam&&e.onOpenExam(q)})}const Dt={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function Qn(i,e){i.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let t;try{t=await Qt()}catch(r){i.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${s(r.message)}</p></div>`;return}const a={male:{mode:t.male.mode,selected:new Set(t.male.students.filter(r=>r.on).map(r=>r.id)),query:"",inviteText:"",dirty:!1},female:{mode:t.female.mode,selected:new Set(t.female.students.filter(r=>r.on).map(r=>r.id)),query:"",inviteText:"",dirty:!1}};let d=null;const n=r=>{const f=a[r],c=t[r].students;return[f.mode==="all"?c.length:c.filter(v=>f.selected.has(v.id)).length,c.length]},o=r=>{const[f,c]=n(r);return c===0?"В этом отделении пока нет учеников":f>0?`Доступ к эфиру и ссылку получат: ${f} из ${c}`:"Никто из отделения не получит доступ к эфиру"},l=`${window.location.origin}${window.location.pathname}#live`,u=r=>{const f=a[r],c=t[r].students,h=f.mode==="selected",[v]=n(r),w=f.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${r}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${s(Dt[r])}</h3>
          <span class="badge ${v>0?"ok":""}">${v} уч.</span>
        </div>

        <div class="row" style="gap:8px;margin-bottom:12px">
          <button
            type="button"
            class="seg-btn ${h?"":"active"}"
            data-lv-mode="${r}"
            data-val="all"
          >
            Всем ученикам класса
          </button>
          <button
            type="button"
            class="seg-btn ${h?"active":""}"
            data-lv-mode="${r}"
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
              data-lv-search="${r}"
              value="${s(f.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${r}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${r}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${r}">
            ${c.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':c.map(y=>{const q=w&&!y.name.toLowerCase().includes(w);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${s(y.name.toLowerCase())}"
                          ${q?"hidden":""}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${r}"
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
          data-lv-counter="${r}"
          style="font-weight:700;margin:10px 0;color:${v>0?"var(--ok)":"var(--danger)"}"
        >
          ${s(o(r))}
        </div>

        <button
          type="button"
          class="btn sm"
          data-lv-save="${r}"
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
              data-lv-msg="${r}"
              value="${s(f.inviteText)}"
            />
          </div>
          <button
            type="button"
            class="btn gold sm"
            data-lv-send="${r}"
            style="width:100%"
            ${v>0&&!f.dirty?"":"disabled"}
          >
            ${f.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${v} уч.`}
          </button>
        </div>
      </section>
    `},p=r=>{const f=a[r],[c]=n(r),h=i.querySelector(`[data-lv-counter="${r}"]`);h&&(h.textContent=o(r),h.style.color=c>0?"var(--ok)":"var(--danger)");const v=i.querySelector(`[data-lv-save="${r}"]`);v&&(v.disabled=!f.dirty,v.textContent=f.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const w=i.querySelector(`[data-lv-send="${r}"]`);w&&(w.disabled=!(c>0&&!f.dirty),w.textContent=f.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${c} уч.`)},m=()=>{i.innerHTML=`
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
    `,i.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),i.querySelectorAll("[data-lv-mode]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.lvMode,c=r.dataset.val;a[f].mode!==c&&(a[f].mode=c,a[f].dirty=!0,m())})}),i.querySelectorAll("[data-lv-search]").forEach(r=>{r.addEventListener("input",()=>{const f=r.dataset.lvSearch;a[f].query=r.value;const c=r.value.trim().toLowerCase();i.querySelectorAll(`[data-lv-list="${f}"] .lv-student-row`).forEach(h=>{const v=h.dataset.stName||"";h.hidden=!!c&&!v.includes(c)})})}),i.querySelectorAll("[data-lv-msg]").forEach(r=>{r.addEventListener("input",()=>{const f=r.dataset.lvMsg;a[f].inviteText=r.value})}),i.querySelectorAll("[data-lv-check]").forEach(r=>{r.addEventListener("change",()=>{const f=r.dataset.lvCheck;r.checked?a[f].selected.add(r.value):a[f].selected.delete(r.value),a[f].dirty=!0,p(f)})}),i.querySelectorAll("[data-lv-bulk]").forEach(r=>{r.addEventListener("click",()=>{const f=r.dataset.sec,c=r.dataset.lvBulk==="all";i.querySelectorAll(`[data-lv-list="${f}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(h=>{h.checked=c,c?a[f].selected.add(h.value):a[f].selected.delete(h.value)}),a[f].dirty=!0,p(f)})}),i.querySelectorAll("[data-lv-save]").forEach(r=>{r.addEventListener("click",async()=>{const f=r.dataset.lvSave,c=a[f];r.disabled=!0,r.textContent="Сохранение…";try{await Ln(f,c.mode,[...c.selected]),t=await Qt(),c.mode=t[f].mode,c.selected=new Set(t[f].students.filter(h=>h.on).map(h=>h.id)),c.dirty=!1,d=`✓ Настройки допуска к эфиру (${Dt[f]}) сохранены.`,m()}catch(h){d=`Ошибка сохранения: ${h.message}`,m()}})}),i.querySelectorAll("[data-lv-send]").forEach(r=>{r.addEventListener("click",async()=>{const f=r.dataset.lvSend,c=a[f],[h]=n(f);if(!(c.dirty||h===0)&&window.confirm(`Отправить приглашение на прямой эфир (${h} уч. · ${Dt[f]})?`)){r.disabled=!0,r.textContent="Отправка…";try{const v=c.inviteText.trim(),w=(v?`${v}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${l}`,y=await En({title:"🔴 Прямой эфир урока в Видеоклассе",body:w,section:f});c.inviteText="",d=`✓ Приглашение на эфир отправлено допущенным ученикам (${y} уч.).`,m()}catch(v){d=`Ошибка рассылки: ${v.message}`,m()}}})})};m()}class Xn{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,t){const a=t.profile?.role==="admin";if(!(a||t.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let n=[],o=[],l=[],u={quiz:[],written:[]},p={},m=[];const r=async()=>{n=await pa(t.userId,a);const h=n.filter(v=>!v.archived_at);if((!this.selectedGroupId||!n.some(v=>v.id===this.selectedGroupId))&&(this.selectedGroupId=h[0]?.id??n[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?o=await Ut(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(o=await Ut(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(l=await Si(this.selectedGroupId),this.selectedAssignmentId&&!l.some(v=>v.id===this.selectedAssignmentId)?this.selectedAssignmentId=l[0]?.id??null:!this.selectedAssignmentId&&l.length>0&&(this.selectedAssignmentId=l[0].id),this.selectedAssignmentId){u=await qi(this.selectedAssignmentId),p={};for(const v of u.written)v.files?.length&&(p[v.id]=await ha(v.files))}else u={quiz:[],written:[]},p={};this.subTab==="messages"&&(m=await Ti(t.userId))},f=async()=>{try{await r(),c()}catch(h){this.flash=`Ошибка: ${h.message}`,c()}},c=()=>{const h=t.overview?.levels??[],v=n.find(y=>y.id===this.selectedGroupId)??null;e.innerHTML=`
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
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>t.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>t.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>t.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(y=>{y.addEventListener("click",()=>{this.subTab=y.dataset.tTab||"groups",this.flash=null,f()})});const w=e.querySelector("#teacher-sub-slot");w&&(this.subTab==="groups"?this.renderGroupsTab(w,n,h,t.userId,a,f):this.subTab==="gradebook"?this.renderGradebookTab(w,n,v,h,o,f):this.subTab==="homework"?this.renderHomeworkTab(w,n,v,t.overview,l,u,p,f):this.subTab==="live_audience"?Qn(w,{onEnterLiveClassroom:()=>{t.onOpenLiveClassroom&&t.onOpenLiveClassroom()}}):this.renderMessagesTab(w,n,o,m,f))};await f()}renderGroupsTab(e,t,a,d,n,o){e.innerHTML=`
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
                  ${a.map(l=>`<option value="${l.id}">${s(l.title)}</option>`).join("")}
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
          ${t.map(l=>{const u=a.find(m=>m.id===l.current_level_id),p=!!l.archived_at;return`
                <article class="card" style="${p?"opacity:.68":""}">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px">
                    <span class="badge ${p?"":"ok"}">${p?"В архиве":s(mt(l.section))}</span>
                    <span class="small muted">${new Date(l.created_at).toLocaleDateString("ru-RU")}</span>
                  </div>
                  <h3 style="margin:0 0 4px">${s(l.name)}</h3>
                  <div class="small muted" style="margin-bottom:12px">
                    Уровень: <b>${s(u?.title||"Любой уровень")}</b>
                  </div>

                  <div style="padding:10px 12px;border-radius:12px;background:var(--bg);border:1.5px dashed var(--brand);margin-bottom:12px">
                    <div class="small muted">Код приглашения для учеников:</div>
                    <div class="row" style="justify-content:space-between;margin-top:4px">
                      <code style="font-size:22px;font-weight:800;letter-spacing:2px;color:var(--brand)">${s(l.invite_code)}</code>
                      <div class="row" style="gap:6px">
                        <button type="button" class="btn outline sm" data-copy-code="${s(l.invite_code)}">Код</button>
                        <button type="button" class="btn outline sm" data-copy-link="${s(l.invite_code)}" title="Скопировать ссылку-приглашение">Ссылка</button>
                        <button type="button" class="btn outline sm" title="Сгенерировать новый код" data-regen-code="${l.id}">↻</button>
                      </div>
                    </div>
                  </div>

                  <div class="row" style="gap:8px;flex-wrap:wrap">
                    <button type="button" class="btn sm" data-open-gradebook="${l.id}">📊 Журнал</button>
                    <button type="button" class="btn outline sm" data-open-hw="${l.id}">✍️ Задания</button>
                    <button type="button" class="btn outline sm" data-edit-group="${l.id}">✏️ Изменить</button>
                    <button type="button" class="btn outline sm" data-toggle-archive="${l.id}" data-archived="${p?"1":"0"}">
                      ${p?"Вернуть из архива":"В архив"}
                    </button>
                    <button type="button" class="btn outline sm" data-delete-group="${l.id}" style="color:var(--danger);border-color:color-mix(in srgb, var(--danger) 40%, var(--border))">
                      🗑 Удалить
                    </button>
                  </div>

                  <form class="form-edit-group" data-edit-form="${l.id}" style="display:none;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);gap:8px">
                    <label class="field" style="margin:0">
                      <span class="small muted">Название группы</span>
                      <input type="text" name="name" required maxlength="80" value="${s(l.name)}" />
                    </label>
                    <div class="row" style="gap:8px;flex-wrap:wrap">
                      <label class="field" style="margin:0;flex:1;min-width:140px">
                        <span class="small muted">Раздел</span>
                        <select name="section">
                          <option value="male" ${l.section==="male"?"selected":""}>Мужская группа</option>
                          <option value="female" ${l.section==="female"?"selected":""}>Женская группа</option>
                          <option value="" ${l.section?"":"selected"}>Общая группа</option>
                        </select>
                      </label>
                      <label class="field" style="margin:0;flex:1;min-width:160px">
                        <span class="small muted">Уровень</span>
                        <select name="level_id">
                          <option value="">Любой уровень</option>
                          ${a.map(m=>`<option value="${m.id}" ${l.current_level_id===m.id?"selected":""}>${s(m.title)}</option>`).join("")}
                        </select>
                      </label>
                    </div>
                    <div class="row" style="gap:8px">
                      <button type="submit" class="btn sm">Сохранить</button>
                      <button type="button" class="btn outline sm" data-cancel-edit-group="${l.id}">Отмена</button>
                    </div>
                  </form>
                </article>
              `}).join("")}
        </div>
      `}
    `,e.querySelector("#btn-open-family-chat-modal")?.addEventListener("click",()=>{this.openFamilyChatModal(o)}),e.querySelector("#form-create-group")?.addEventListener("submit",async l=>{l.preventDefault();const u=new FormData(l.target),p=String(u.get("name")||"").trim(),m=String(u.get("section")||""),r=m==="male"||m==="female"?m:null,f=String(u.get("level_id")||""),c=f?Number(f):null;if(p)try{const h=await bi({teacherId:d,name:p,section:r,currentLevelId:c});this.selectedGroupId=h.id,this.flash=`✓ Группа «${h.name}» создана! Код приглашения для учеников: ${h.invite_code}`,await o()}catch(h){this.flash=`Ошибка создания группы: ${h.message}`,await o()}}),e.querySelectorAll("[data-copy-code]").forEach(l=>{l.addEventListener("click",async()=>{const u=l.dataset.copyCode||"";try{await navigator.clipboard.writeText(u),l.textContent="✓ Код",window.setTimeout(()=>{l.textContent="Код"},1500)}catch{this.flash=`Код приглашения: ${u}`,await o()}})}),e.querySelectorAll("[data-copy-link]").forEach(l=>{l.addEventListener("click",async()=>{const u=l.dataset.copyLink||"",p=`${window.location.origin}${window.location.pathname}?invite=${encodeURIComponent(u)}`;try{await navigator.clipboard.writeText(p),l.textContent="✓ Ссылка",window.setTimeout(()=>{l.textContent="Ссылка"},1500)}catch{this.flash=`Ссылка-приглашение: ${p}`,await o()}})}),e.querySelectorAll("[data-regen-code]").forEach(l=>{l.addEventListener("click",async()=>{const u=l.dataset.regenCode||"";if(!u)return;const p=await _i(u);this.flash=`✓ Выпущен новый код приглашения группы: ${p}`,await o()})}),e.querySelectorAll("[data-open-gradebook]").forEach(l=>{l.addEventListener("click",()=>{this.selectedGroupId=l.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,o()})}),e.querySelectorAll("[data-open-hw]").forEach(l=>{l.addEventListener("click",()=>{this.selectedGroupId=l.dataset.openHw||null,this.subTab="homework",this.flash=null,o()})}),e.querySelectorAll("[data-toggle-archive]").forEach(l=>{l.addEventListener("click",async()=>{const u=l.dataset.toggleArchive||"",p=l.dataset.archived==="1";await Es(u,{archived_at:p?null:new Date().toISOString()}),this.flash=p?"Группа возвращена из архива.":"Группа перенесена в архив.",await o()})}),e.querySelectorAll("[data-edit-group]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.editGroup||"",p=e.querySelector(`[data-edit-form="${u}"]`);if(!p)return;const m=p.style.display==="none";p.style.display=m?"grid":"none",m&&p.querySelector('input[name="name"]')?.focus()})}),e.querySelectorAll("[data-cancel-edit-group]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.cancelEditGroup||"",p=e.querySelector(`[data-edit-form="${u}"]`);p&&(p.style.display="none")})}),e.querySelectorAll("[data-edit-form]").forEach(l=>{l.addEventListener("submit",async u=>{u.preventDefault();const p=l.dataset.editForm||"",m=new FormData(l),r=String(m.get("name")||"").trim(),f=String(m.get("section")||""),c=f==="male"||f==="female"?f:null,h=String(m.get("level_id")||""),v=h?Number(h):null;if(!(!p||!r))try{await Es(p,{name:r,section:c,current_level_id:v}),this.flash=`✓ Группа «${r}» обновлена.`,await o()}catch(w){this.flash=`Ошибка обновления группы: ${w.message}`,await o()}})}),e.querySelectorAll("[data-delete-group]").forEach(l=>{l.addEventListener("click",()=>{const u=l.dataset.deleteGroup||"",p=t.find(f=>f.id===u);if(!u||!p)return;document.getElementById("ar-confirm-delete-group")?.remove();const m=document.createElement("div");m.id="ar-confirm-delete-group",m.className="settings-backdrop",m.innerHTML=`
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
        `;const r=()=>m.remove();m.addEventListener("click",f=>{f.target===m&&r()}),m.querySelector("#btn-cancel-del-grp")?.addEventListener("click",r),m.querySelector("#btn-confirm-del-grp")?.addEventListener("click",async()=>{const f=m.querySelector("#btn-confirm-del-grp");f&&(f.disabled=!0,f.textContent="Удаление…");try{await yi(u),r(),this.selectedGroupId===u&&(this.selectedGroupId=null),this.flash=`✓ Группа «${p.name}» удалена.`,await o()}catch(c){r(),this.flash=`Ошибка удаления группы: ${c.message}`,await o()}}),document.body.appendChild(m)})})}renderGradebookTab(e,t,a,d,n,o){const l=d.filter(r=>r.status==="published").sort((r,f)=>r.number-f.number);if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const u=n.reduce((r,f)=>r+f.words_learned,0),p=n.length?Math.round(u/n.length):0,m=n.reduce((r,f)=>r+f.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${t.map(r=>`<option value="${r.id}" ${r.id===a?.id?"selected":""}>${s(r.name)} · код ${s(r.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${a?`<span class="badge ok">Код входа: ${s(a.invite_code)} · ${s(mt(a.section))}</span>`:""}
        </div>
        ${a&&n.length>0&&l.length>0?`
          <div class="row" style="gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);flex-wrap:wrap">
            <span class="small muted" style="font-weight:700">Перевести всю группу на уровень:</span>
            <select id="gb-bulk-level" class="admin-select" style="width:auto">
              ${l.map(r=>`<option value="${r.id}" ${r.id===a.current_level_id?"selected":""}>${s(r.title)}</option>`).join("")}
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
              ${n.map(r=>`
                <tr>
                  <td>
                    <b>${s(r.full_name||"Ученик")}</b>
                    <div class="small muted">В группе с ${new Date(r.joined_at).toLocaleDateString("ru-RU")}</div>
                  </td>
                  <td>
                    <select class="admin-select" style="width:auto;min-width:155px;padding:4px 8px;font-size:13px" data-st-level="${r.student_id}" data-st-name="${s(r.full_name||"Ученик")}">
                      ${l.map(f=>`<option value="${f.id}" ${f.id===r.current_level_id?"selected":""}>${s(f.title)}</option>`).join("")}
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
                      ${t.filter(f=>!f.archived_at&&f.id!==a?.id).length>0?`<button type="button" class="btn outline sm" title="Перевести в другую группу" data-transfer-student="${r.student_id}" data-transfer-name="${s(r.full_name||"Ученик")}">⇄</button>`:""}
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
    `,e.querySelector("#gb-group-select")?.addEventListener("change",r=>{this.selectedGroupId=r.target.value||null,o()}),e.querySelector("#gb-apply-group-level")?.addEventListener("click",async()=>{if(!a)return;const r=e.querySelector("#gb-bulk-level"),f=Number(r?.value||0),c=l.find(h=>h.id===f)?.title||"выбранный уровень";if(f&&window.confirm(`Перевести всех учеников группы «${a.name}» (${n.length} чел.) на «${c}»?`)){try{const h=await $i(a.id,f);this.flash=`✓ Группа «${a.name}» (${h} уч.) переведена на «${c}»!`}catch(h){this.flash=`Ошибка перевода группы: ${h.message}`}await o()}}),e.querySelectorAll("[data-st-level]").forEach(r=>{r.addEventListener("change",async()=>{const f=r.dataset.stLevel||"",c=r.dataset.stName||"Ученик",h=Number(r.value||0),v=l.find(w=>w.id===h)?.title||"выбранный уровень";if(!(!f||!h)){if(!window.confirm(`Перевести ученика «${c}» на «${v}»?`)){await o();return}try{await ma(f,h),this.flash=`✓ Ученик «${c}» переведён на «${v}»!`}catch(w){this.flash=`Ошибка смены уровня: ${w.message}`}await o()}})}),e.querySelectorAll("[data-rename-student]").forEach(r=>{r.addEventListener("click",async()=>{const f=r.dataset.renameStudent||"",c=r.dataset.renameName||"";if(!f)return;const h=window.prompt("Введите правильное имя ученика:",c);if(h===null)return;const v=h.trim();if(!(!v||v===c)){try{const w=await xi(f,v);this.flash=`✓ Имя ученика изменено на «${w}».`}catch(w){this.flash=`Ошибка изменения имени: ${w.message}`}await o()}})}),e.querySelectorAll("[data-transfer-student]").forEach(r=>{r.addEventListener("click",()=>{if(!a)return;const f=r.dataset.transferStudent||"",c=r.dataset.transferName||"Ученик",h=t.filter(y=>!y.archived_at&&y.id!==a.id);if(!f||!h.length)return;document.getElementById("transfer-student-overlay")?.remove();const v=document.createElement("div");v.id="transfer-student-overlay",v.className="settings-backdrop",v.innerHTML=`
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
                ${h.map(y=>`<option value="${y.id}">${s(y.name)} (${s(mt(y.section))})</option>`).join("")}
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
        `;const w=()=>v.remove();v.addEventListener("click",y=>{y.target===v&&w()}),v.querySelector("#tr-close")?.addEventListener("click",w),v.querySelector("#tr-cancel")?.addEventListener("click",w),v.querySelector("#tr-confirm")?.addEventListener("click",async y=>{const q=y.currentTarget,S=v.querySelector("#tr-target-group")?.value||"",b=h.find($=>$.id===S)?.name||"новую группу";if(S){q.disabled=!0,q.textContent="Перевод…";try{await ki(f,a.id,S),this.flash=`✓ Ученик «${c}» переведён в группу «${b}»!`,w(),await o()}catch($){this.flash=`Ошибка перевода: ${$.message}`,w(),await o()}}}),document.body.appendChild(v)})}),e.querySelectorAll("[data-dm-student]").forEach(r=>{r.addEventListener("click",()=>{this.dmTargetStudent={id:r.dataset.dmStudent||"",name:r.dataset.dmName||"Ученик"},this.subTab="messages",o()})}),e.querySelectorAll("[data-kick-student]").forEach(r=>{r.addEventListener("click",()=>{if(!a)return;const f=r.dataset.kickStudent||"",c=r.dataset.kickName||"Ученик";if(!f)return;document.getElementById("kick-student-overlay")?.remove();const h=document.createElement("div");h.id="kick-student-overlay",h.className="settings-backdrop",h.innerHTML=`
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
        `;const v=()=>h.remove();h.addEventListener("click",w=>{w.target===h&&v()}),h.querySelector("#kick-close")?.addEventListener("click",v),h.querySelector("#kick-cancel")?.addEventListener("click",v),h.querySelector("#kick-confirm")?.addEventListener("click",async w=>{const y=w.currentTarget;y.disabled=!0,y.textContent="Исключение…";try{await wi(a.id,f),this.flash=`Ученик «${c}» исключён из группы «${a.name}».`}catch(q){this.flash=`Ошибка исключения: ${q.message}`}v(),await o()}),document.body.appendChild(h)})})}renderHomeworkTab(e,t,a,d,n,o,l,u){if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const p=(d?.levels??[]).filter(_=>_.status==="published").sort((_,k)=>_.number-k.number),m=(d?.modules??[]).filter(_=>_.status==="published"),r=(d?.chapters??[]).filter(_=>_.status==="published"),f=(d?.lessons??[]).filter(_=>_.status==="published"),c=new Map(f.map(_=>[_.id,_])),h=(a?.current_level_id&&p.some(_=>_.id===a.current_level_id)?a.current_level_id:p[0]?.id)??null,v=(_,k)=>{if(!_)return'<p class="small muted" style="margin:6px 0">Нет доступных опубликованных уроков.</p>';const E=m.filter(A=>A.level_id===_).sort((A,G)=>(A.sort??A.number)-(G.sort??G.number));return E.length?E.map(A=>{const re=r.filter(Y=>Y.module_id===A.id).sort((Y,z)=>(Y.sort??Y.number)-(z.sort??z.number)).map(Y=>{const z=f.filter(K=>K.chapter_id===Y.id).sort((K,I)=>(K.sort??K.number)-(I.sort??I.number));if(!z.length)return"";const D=z.map(K=>K.id).join(",");return`
                <div style="margin:8px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;gap:8px;margin-bottom:6px">
                    <span class="small" style="font-weight:700;color:var(--brand)">${s(Y.title)}</span>
                    <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" data-hw-toggle-ch="${D}">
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
                ${s(A.title)}
              </div>
              ${re}
            </div>
          `:""}).join(""):'<p class="small muted" style="margin:6px 0">В этом уровне пока нет опубликованных модулей.</p>'},w=_=>{const k=_.lesson_ids?.length?_.lesson_ids:_.lesson_id?[_.lesson_id]:[];if(!k.length)return"";if(k.length===1){const G=c.get(k[0]);return G?`<div class="small muted">Урок: ${s(G.title)}</div>`:""}const E=k.map(G=>c.get(G)).filter(Boolean).map(G=>`Ур. ${G.number}`),A=E.length?E.join(", "):`${k.length} ур.`;return`<div class="small muted">Уроки (${k.length}): ${s(A)}</div>`},y=n.find(_=>_.id===this.selectedAssignmentId)??null,q=t.filter(_=>!_.archived_at);e.innerHTML=`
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
                  ${vi.map(_=>`<option value="${_}">${s(Ue[_])}</option>`).join("")}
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
                          <span class="badge">${s(Ue[_.type]||_.type)}</span>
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
                <span class="badge ok">${s(Ue[y.type])}</span>
                ${y.due_date?`<span class="small muted">Срок: <b>${s(y.due_date)}</b></span>`:""}
              </div>
              <h3 style="margin:0 0 6px">${s(y.title)}</h3>
              ${y.instructions?`<p class="small muted" style="margin:0 0 14px">${s(y.instructions)}</p>`:""}

              ${y.type==="written"?this.renderWrittenSubmissionsReview(o.written,l):this.renderQuizSubmissionsReview(o.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",_=>{this.selectedGroupId=_.target.value||null,this.selectedAssignmentId=null,u()});const S=new Set,b=e.querySelector("#hw-lessons-summary"),$=e.querySelector("#hw-lessons-list"),R=e.querySelector("#hw-level-filter"),T=()=>{if(!b)return;if(S.size===0){b.textContent="По всему уровню группы (нажмите, чтобы выбрать конкретные уроки)",b.style.color="var(--text)";return}const _=[...S].map(A=>c.get(A)).filter(Boolean).sort((A,G)=>(A.sort??A.number)-(G.sort??G.number)),k=_.slice(0,6).map(A=>`Ур. ${A.number}`).join(", "),E=_.length>6?` и ещё ${_.length-6}`:"";b.textContent=`✓ Выбрано уроков: ${S.size} (${k}${E})`,b.style.color="var(--brand)"},M=()=>{$&&($.querySelectorAll(".hw-lesson-cb").forEach(_=>{_.addEventListener("change",()=>{const k=Number(_.value);_.checked?S.add(k):S.delete(k),T()})}),$.querySelectorAll("[data-hw-toggle-ch]").forEach(_=>{_.addEventListener("click",()=>{const k=(_.dataset.hwToggleCh||"").split(",").map(Number).filter(A=>Number.isFinite(A)&&A>0),E=k.every(A=>S.has(A));for(const A of k)E?S.delete(A):S.add(A);$.querySelectorAll(".hw-lesson-cb").forEach(A=>{A.checked=S.has(Number(A.value))}),T()})}))};M(),R?.addEventListener("change",()=>{const _=Number(R.value)||null;$&&($.innerHTML=v(_,S),M())}),e.querySelector("#hw-lessons-clear")?.addEventListener("click",()=>{S.clear(),$?.querySelectorAll(".hw-lesson-cb").forEach(_=>{_.checked=!1}),T()}),e.querySelector("#hw-lessons-all")?.addEventListener("click",()=>{$?.querySelectorAll(".hw-lesson-cb").forEach(_=>{_.checked=!0,S.add(Number(_.value))}),T()});const C=e.querySelector("#hw-type-select"),B=e.querySelector("#hw-qcount-field"),j=e.querySelector("#hw-ref-field"),N=()=>{const _=(C?.value||"written")==="written";B&&(B.style.display=_?"none":""),j&&(j.style.display=_?"":"none")};N(),C?.addEventListener("change",N),e.querySelector("#hw-target-groups-all")?.addEventListener("click",()=>{const _=Array.from(e.querySelectorAll(".hw-target-group-cb")),k=_.every(E=>E.checked);_.forEach(E=>{E.checked=!k||E.value===a?.id})}),e.querySelector("#form-create-hw")?.addEventListener("submit",async _=>{if(_.preventDefault(),!a)return;const k=new FormData(_.target),E=String(k.get("title")||"").trim(),A=String(k.get("type")||"written")||"written",G=[...S],re=G.length>0?G[0]:null,Y=Number(k.get("question_count")||8),z=String(k.get("due_date")||"").trim()||null,D=String(k.get("instructions")||"").trim(),K=String(k.get("ref_body")||"").trim(),I=k.get("notify")!==null;if(!E)return;const U=Array.from(e.querySelectorAll(".hw-target-group-cb:checked")).map(Z=>Z.value),V=U.length>0?U:[a.id];let W=null;for(const Z of V){const te=await Li({groupId:Z,lessonId:re,lessonIds:G,title:E,type:A,questionCount:Y,instructions:D,dueDate:z,refBody:K,notify:I});Z===a.id&&(W=te)}W&&(this.selectedAssignmentId=W.id),this.flash=V.length>1?`✓ Домашнее задание «${E}» опубликовано сразу для ${V.length} групп${I?" и отправлено ученикам в уведомления":""}!`:`✓ Домашнее задание «${E}» опубликовано${I?" и отправлено ученикам в уведомления":""}!`,await u()}),e.querySelectorAll("[data-pick-asg]").forEach(_=>{_.addEventListener("click",k=>{k.target.closest("[data-del-asg]")||(this.selectedAssignmentId=_.dataset.pickAsg||null,u())})}),e.querySelectorAll("[data-del-asg]").forEach(_=>{_.addEventListener("click",async k=>{k.stopPropagation();const E=_.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await Ei(E),this.selectedAssignmentId===E&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await u())})}),e.querySelectorAll("[data-review-ws]").forEach(_=>{_.addEventListener("click",async()=>{const k=_.dataset.reviewWs||"",E=_.dataset.status||"checked",G=e.querySelector(`#ws-comment-${k}`)?.value||"";await Ii({submissionId:k,status:E,comment:G}),this.flash=E==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await u()})}),e.querySelectorAll("[data-save-qcomment]").forEach(_=>{_.addEventListener("click",async()=>{const k=_.dataset.saveQcomment||"",E=e.querySelector(`#qz-comment-${k}`);await Ai(k,E?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await u()})})}renderWrittenSubmissionsReview(e,t){return e.length?`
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
                         ${d.map(o=>o.name.toLowerCase().endsWith(".pdf")?`<a href="${s(o.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${s(o.name)}</a>`:`<a href="${s(o.url)}" target="_blank" rel="noopener" title="Открыть фото в полном размере">
                                    <img src="${s(o.url)}" alt="${s(o.name)}" style="width:96px;height:96px;object-fit:cover;border-radius:10px;border:1.5px solid var(--border)" />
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
    `:'<p class="small muted" style="margin:0">Пока никто из учеников не прошёл этот тест.</p>'}renderMessagesTab(e,t,a,d,n){const o=this.dmTargetStudent;e.innerHTML=`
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
                ${o?`<option value="student:${s(o.id)}" selected>Лично ученику: ${s(o.name)}</option>`:""}
                ${t.filter(l=>!l.archived_at).map(l=>`<option value="group:${l.id}">Группа: ${s(l.name)}</option>`).join("")}
                <option value="section:male">Все мужские группы (братья)</option>
                <option value="section:female">Все женские группы (сёстры)</option>
                <option value="all:">Все ученики моих групп</option>
                ${a.filter(l=>!o||l.student_id!==o.id).map(l=>`<option value="student:${l.student_id}">Лично: ${s(l.full_name||"Ученик")}</option>`).join("")}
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
              ${d.map(l=>`
                <div style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;margin-bottom:4px">
                    <span class="badge">${s(l.audience_label||l.audience)}</span>
                    <span class="small muted">${new Date(l.created_at).toLocaleString("ru-RU")}</span>
                  </div>
                  <b>${s(l.title)}</b>
                  ${l.body?`<div class="small muted" style="margin-top:4px;white-space:pre-wrap">${s(l.body)}</div>`:""}
                </div>
              `).join("")}
            </div>
          `}
        </section>
      </div>
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async l=>{l.preventDefault();const u=new FormData(l.target),p=String(u.get("audience_combo")||"all:"),[m,r]=p.split(":"),f=m||"all",c=r||null,h=String(u.get("title")||"").trim(),v=String(u.get("body")||"").trim();if(!h)return;const w=await Ft({title:h,body:v,audience:f,audienceRef:c});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${h}» отправлено (получателей: ${w}).`,await n()})}async openFamilyChatModal(e){document.getElementById("ar-family-chat-modal")?.remove();const t=document.createElement("div");t.id="ar-family-chat-modal",t.className="settings-backdrop";let a=[],d=[],n="create",o=null,l=!0,u=!1,p=null,m=null,r="",f="";const c=new Set,h=()=>t.remove(),v=async()=>{const[y,q]=await Promise.all([Na(),za()]);a=y,d=q},w=()=>{const y=o&&d.find(j=>j.room_id===o)||null,q=new Set(y?.member_ids||[]),S=f.trim().toLowerCase(),b=y?a.filter(j=>!q.has(j.user_id)):a,$=S?b.filter(j=>j.full_name.toLowerCase().includes(S)||j.group_name.toLowerCase().includes(S)):b,R=$.filter(j=>j.section==="male"),T=$.filter(j=>j.section==="female"),M=$.filter(j=>j.section!=="male"&&j.section!=="female"),C=(j,N)=>N.length?`
          <div class="small muted" style="font-weight:700;margin:10px 0 6px">${s(j)}</div>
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
                   ${l?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка…</p>':d.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Семейных чатов пока нет. Создайте первый во вкладке «+ Создать новый».</p>':d.map(j=>`
                               <div class="card" style="padding:12px 14px">
                                 <div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
                                   <strong style="font-size:15px">👨‍👩‍👧 ${s(j.title)}</strong>
                                   <button type="button" class="btn outline sm" data-fam-add-to="${j.room_id}">+ Добавить участника</button>
                                 </div>
                                 <div class="small muted">
                                   Участники (${j.member_names.length}): ${s(j.member_names.join(", ")||"—")}
                                 </div>
                               </div>
                             `).join("")}
                 </div>`:`
                ${y?`<div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px;padding:8px 12px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border)">
                         <span class="small"><b>Добавление в:</b> ${s(y.title)}</span>
                         <button type="button" class="btn outline sm" id="fam-back-list">← Назад</button>
                       </div>`:`<div class="field" style="margin-bottom:10px">
                         <label class="small">Название семейного чата *</label>
                         <input type="text" id="fam-title-input" value="${s(r)}" maxlength="80" placeholder="Например: Семья Ахмадовых" style="font-size:16px" />
                       </div>`}

                <div class="field" style="margin-bottom:8px">
                  <input type="search" id="fam-search-input" value="${s(f)}" placeholder="🔍 Поиск ученика по имени или группе…" style="font-size:16px" />
                </div>

                <div style="max-height:240px;overflow-y:auto;padding-right:2px;margin-bottom:14px">
                  ${l?'<p class="small muted" style="text-align:center;padding:18px 0">Загрузка учеников…</p>':$.length===0?'<p class="small muted" style="text-align:center;padding:18px 0">Нет доступных учеников</p>':`${C("Мужские группы",R)}${C("Женские группы",T)}${C("Другие группы",M)}`}
                </div>

                <div class="row" style="justify-content:space-between;align-items:center;gap:10px">
                  <span class="small muted">Выбрано: <b>${c.size}</b></span>
                  <button type="button" class="btn" id="fam-create-submit" ${u?"disabled":""}>
                    ${u?"Сохранение…":y?"Добавить в семейный чат":"Создать семейный чат"}
                  </button>
                </div>
              `}
        </div>
      `,t.querySelector("#fam-modal-close")?.addEventListener("click",h),t.querySelector("#fam-tab-create")?.addEventListener("click",()=>{n="create",o=null,c.clear(),p=null,m=null,w()}),t.querySelector("#fam-tab-manage")?.addEventListener("click",()=>{n="manage",o=null,c.clear(),p=null,m=null,w()}),t.querySelector("#fam-back-list")?.addEventListener("click",()=>{o=null,c.clear(),f="",p=null,w()}),t.querySelectorAll("[data-fam-add-to]").forEach(j=>{j.addEventListener("click",()=>{o=j.dataset.famAddTo||null,c.clear(),f="",p=null,m=null,w()})}),t.querySelector("#fam-title-input")?.addEventListener("input",j=>{r=j.target.value}),t.querySelector("#fam-search-input")?.addEventListener("input",j=>{f=j.target.value,w();const N=t.querySelector("#fam-search-input");N&&(N.focus(),N.setSelectionRange(f.length,f.length))}),t.querySelectorAll("[data-fam-uid]").forEach(j=>{j.addEventListener("change",()=>{const N=j.dataset.famUid;N&&(j.checked?c.add(N):c.delete(N),w())})}),t.querySelector("#fam-create-submit")?.addEventListener("click",async()=>{if(y){if(c.size<1){p="Выберите хотя бы 1 ученика для добавления",w();return}u=!0,p=null,w();try{const N=await Pa(y.room_id,[...c]);await v(),o=null,c.clear(),f="",u=!1,m=`✓ В чат «${y.title}» добавлено участников: ${N}`,w()}catch(N){u=!1,p=N.message,w()}return}const j=r.trim();if(j.length<2){p="Введите название чата (минимум 2 символа)",w();return}if(c.size<2){p="Выберите минимум 2 членов семьи",w();return}u=!0,p=null,w();try{await ja(j,[...c]),h(),this.flash=`✓ Приватный семейный чат «${j}» создан (участников: ${c.size}). Он уже появился в их чатах.`,await e()}catch(N){u=!1,p=N.message,w()}})};t.addEventListener("click",y=>{y.target===t&&h()}),document.body.appendChild(t),w();try{await v()}catch(y){p=y.message}finally{l=!1,w()}}}const Jn=new Zi,Yn=new On,Zn=new gn,Gs=new Xn,We=new In;let ht=null;function is(i){const e=document.getElementById("chat-open-btn");e&&(e.innerHTML=`<span class="chat-pill-label">Чат</span>${i>0?`<span class="bell-badge">${i>99?"99+":i}</span>`:""}`)}let ft=null;function nt(){Fa(),ht&&(ht(),ht=null),ft&&(ft(),ft=null)}function el(){if(nt(),!g.userId)return;const i=g.profile?.hide_online_status;Ga(g.userId,i),ft=Va(g.userId),ht=Ka(async()=>{if(!g.userId)return;const e=await ta();g.unreadChat=e,is(e)},g.userId)}const Vs=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function Sa(i){switch(i.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"cards":return{tab:"practice",practiceSub:"cards"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function xt(i){if(window.location.hash.includes("type=recovery"))return;const e=i==="home"?"":`#${i}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const Ks=Sa(window.location.hash),g={loading:!0,tab:Vs?"profile":Ks.tab,practiceSubTab:Ks.practiceSub??"words",overview:null,progression:null,focusExamId:null,autoStartPlacement:!1,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],listeningCompExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,unreadChat:0,authMode:"signin",passwordRecoveryMode:Vs,flash:null},Ge={ru:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Всё в порядке, интернет есть",offlineMsg:"Работает в офлайн-режиме"},tt:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Барысы да тәртиптә, интернет бар",offlineMsg:"Офлайн-режимда эшли"},uz:{online:"Onlayn",offline:"Oflayn",onlineMsg:"Hammasi joyida, internet bor",offlineMsg:"Oflayn rejimda ishlayapti"},"uz-Cyrl":{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳаммаси жойида, интернет бор",offlineMsg:"Офлайн режимда ишлаяпти"},tg:{online:"Онлайн",offline:"Офлайн",onlineMsg:"Ҳамааш хуб, интернет ҳаст",offlineMsg:"Дар режими офлайн кор мекунад"}};let gt=null,vt=null;function Bt(){gt!==null&&(window.clearTimeout(gt),gt=null),vt&&(vt(),vt=null),document.getElementById("ar-net-toast")?.remove()}function tl(i){Bt();const e=Ge[P.prefs.lang]||Ge.ru,t=document.createElement("div");t.id="ar-net-toast",t.className=`ar-net-toast ${i?"online":"offline"}`,t.setAttribute("role","status"),t.innerHTML=`<span class="topbar-net-dot" aria-hidden="true"></span><span>${s(i?e.onlineMsg:e.offlineMsg)}</span>`,document.body.appendChild(t);const a=d=>{d.target?.closest("#ar-net-status-btn")||Bt()};window.setTimeout(()=>{document.addEventListener("pointerdown",a,{capture:!0,passive:!0}),vt=()=>{document.removeEventListener("pointerdown",a,{capture:!0})}},40),gt=window.setTimeout(()=>{Bt()},3e3)}function sl(i,e){const t=document.getElementById("ar-net-status-btn");if(!t)return;const a=Ge[P.prefs.lang]||Ge.ru;t.classList.toggle("online",i),t.classList.toggle("offline",!i),t.classList.toggle("syncing",e);const d=t.querySelector(".topbar-net-label");d&&(d.textContent=i?a.online:a.offline),t.setAttribute("aria-label",i?a.onlineMsg:a.offlineMsg)}function al(i,e){return i==="admin"?L(e,"role_admin"):i==="teacher"?L(e,"role_teacher"):L(e,"role_student")}function J(i,e){Q.stop(),Ee(),g.tab==="live"&&i!=="live"&&We.unmount(),e?.practiceSub&&(g.practiceSubTab=e.practiceSub),(e?.resetModule||i==="study"&&g.tab==="study")&&(g.activeModuleId=null),g.activeLesson=null,g.activeSkill=null,g.tab=i,xt(i),ee(),window.scrollTo(0,0)}async function Re(){if(g.userId){const{data:i}=await x.from("profiles").select("*").eq("id",g.userId).maybeSingle();i&&(g.profile=i),ya(g.userId)}g.progression=await it(g.overview,g.userId,g.profile)}function kt(){P.openModal({userId:g.userId,userEmail:g.userEmail,profile:g.profile,onProfileNameUpdated:i=>{g.profile&&(g.profile.full_name=i),ee()},onLanguageChanged:async i=>{if(g.profile&&(g.profile.lang=i),g.overview=await Yt(i),g.progression=await it(g.overview,g.userId,g.profile),g.activeLesson){const e=g.overview.lessons.find(t=>t.id===g.activeLesson.lesson.id)??g.activeLesson.lesson;g.activeLesson=await Jt(e,!0,i)}ee()},onSignOut:async()=>{g.userId&&await Promise.all([aa(g.userId),ia()]).catch(()=>{}),await x.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,wt(),nt(),g.flash=L(P.prefs.lang,"auth_signed_out"),ee()},onAccountDeleted:async()=>{g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,wt(),nt(),g.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",J("home")}})}const qt="arabic_room_pending_invite_v1";function il(){try{const i=new URLSearchParams(window.location.search),e=(i.get("invite")||"").trim().toUpperCase();if(e&&e.length>=4){localStorage.setItem(qt,e),i.delete("invite");const t=i.toString();history.replaceState(null,"",`${window.location.pathname}${t?`?${t}`:""}${window.location.hash}`)}}catch{}}function La(){try{return(localStorage.getItem(qt)||"").trim().toUpperCase()}catch{return""}}function Qs(){try{localStorage.removeItem(qt)}catch{}}let ke=0,tt=null;function Xs(i){if(!g.userId||!g.overview){tt=i;return}if(tt=null,i.lessonId){const e=g.overview.lessons.find(t=>t.id===i.lessonId);e?St(e,"study"):J("study");return}if(i.examId){g.focusExamId=i.examId,J("exams");return}switch(i.target){case"chat":g.userId&&sa({userId:g.userId,userName:g.profile?.full_name||void 0,userEmail:g.userEmail||void 0,initialRoomId:i.roomId,onUnreadChanged:e=>{g.unreadChat=e,is(e)}});return;case"live":J("live");return;case"exams":J("exams");return;case"study":J("study");return;case"practice":J("practice");return;case"homework":case"profile":J("profile");return;case"notifications":default:g.userId&&ka({studentId:g.userId,onUnreadChanged:e=>{g.unreadNotifications=e,ee()},onOpenHomework:()=>J("profile"),onOpenLive:()=>J("live")});return}}async function Pe(){const i=++ke;il(),Oa({onOAuthCompleted:()=>{g.flash=null,Pe()},onPasswordRecovery:()=>{g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",ee()},onInviteCodeReceived:e=>{try{localStorage.setItem(qt,e)}catch{}Pe()},onPushTapped:e=>{Xs(e)},onBackButton:()=>{if(Qa())return!0;const e=document.getElementById("ar-notif-backdrop");if(e)return e.remove(),!0;if(document.getElementById("arabic-room-settings-overlay"))return P.closeModal(),!0;const t=document.querySelector(".settings-backdrop, .modal-backdrop, .srs-modal-backdrop");return t?(t.remove(),!0):g.activeLesson?(Q.stop(),g.activeLesson=null,g.tab=g.activeLessonReturnTab,xt(g.tab),ee(),!0):g.activeSkill?(Q.stop(),g.activeSkill=null,g.skillExercises=[],ee(),!0):g.tab!=="home"?(g.tab="home",xt("home"),ee(),!0):!1}}),P.init(),Da(()=>{g.overview&&g.userId&&it(g.overview,g.userId,g.profile).then(e=>{g.progression=e,ee()})}),Ba(({online:e,syncing:t})=>{sl(e,t)}),g.loading=!0,ee();try{const{data:e}=await x.auth.getSession(),t=e.session?.user??null;if(g.userId=t?.id??null,g.userEmail=t?.email??null,t&&g.flash===L(P.prefs.lang,"auth_signed_out")&&(g.flash=null),!t){g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,wt(),nt();const u=new URLSearchParams(window.location.search),p=u.get("error_description")||u.get("error");p&&(g.flash=`Ошибка входа через Google: ${p}`,history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`));return}let a=null;if(ie())try{const u=await x.from("profiles").select("*").eq("id",t.id).maybeSingle();if(i!==ke)return;a=u.data??null,a&&Ha(t.id,a)}catch{a=await vs(t.id)}else a=await vs(t.id);if(i!==ke)return;g.profile=a;try{const u=localStorage.getItem("arabic_room_preauth_lang");if(u&&ea.some(p=>p.code===u)&&(P.prefs.lang=u,g.profile))if(g.profile.lang!==u){g.profile.lang=u;const{error:p}=await x.from("profiles").update({lang:u}).eq("id",t.id);p||localStorage.removeItem("arabic_room_preauth_lang")}else localStorage.removeItem("arabic_room_preauth_lang")}catch{}if(i!==ke)return;P.syncFromProfile(g.profile);const d=P.prefs.lang,[n,o,l]=await Promise.all([Yt(d),ie()?x.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",t.id).is("read_at",null).then(u=>u.count??0,()=>0):Promise.resolve(0),ie()?ta().catch(()=>0):Promise.resolve(0)]);if(i!==ke||(g.overview=n,g.progression=await it(n,g.userId,g.profile),i!==ke))return;g.unreadNotifications=o,g.unreadChat=l,ie()&&(el(),Wa(t.id))}catch(e){if(i!==ke)return;g.flash=`Ошибка загрузки данных: ${e.message}`}finally{if(i===ke&&(g.loading=!1,ee(),tt&&g.userId&&g.overview)){const e=tt;tt=null,Xs(e)}}}async function St(i,e){if(g.progression&&!g.progression.bypassLocks){const t=g.progression.lessons.get(i.id);if(t&&!t.unlocked){g.flash=t.lockReason||"Этот урок откроется после прохождения предыдущего этапа.",ee();return}}if(_n(i.id),g.activeLessonReturnTab=e??(g.tab==="home"?"home":"study"),g.overview){const t=g.overview.chapters.find(a=>a.id===i.chapter_id);if(t){g.activeModuleId=t.module_id;const a=g.overview.modules.find(d=>d.id===t.module_id);a&&(g.selectedLevelId=a.level_id)}}g.loading=!0,ee();try{g.activeLesson=await Jt(i,!1,P.prefs.lang)}catch(t){g.flash=`Не удалось открыть урок: ${t.message}`}finally{g.loading=!1,ee(),window.scrollTo(0,0)}}async function nl(i){g.loading=!0,ee();try{const e=(g.overview?.lessons??[]).map(r=>r.id),t=g.progression&&!g.progression.bypassLocks?e.filter(r=>g.progression.unlockedLessonIds.has(r)):e;let a=x.from("exercises").select("*").eq("skill",i).neq("type","listening_comprehension").eq("status","published").eq("is_exam_pool",!1);t.length>0&&(a=a.in("lesson_id",t));let d=[];if(i==="listening"){let r=x.from("exercises").select("*").eq("type","listening_comprehension").eq("status","published");t.length>0&&(r=r.in("lesson_id",t));const{data:f}=await r,c=new Map((g.overview?.lessons??[]).map(h=>[h.id,h.sort]));d=[...f??[]].sort((h,v)=>(c.get(h.lesson_id??0)??999)-(c.get(v.lesson_id??0)??999))}const{data:n,error:o}=await a.order("sort").limit(48);if(o)throw o;const l=[...n??[]];for(let r=l.length-1;r>0;r--){const f=Math.floor(Math.random()*(r+1));[l[r],l[f]]=[l[f],l[r]]}const u=l.slice(0,12),p=P.prefs.lang;let m=u;if(p!=="ru"&&u.length>0){const{data:r}=await x.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",p).eq("status","published").in("entity_id",u.map(f=>String(f.id)));if(r?.length){const f=new Map;for(const c of r)c.text&&f.set(`${c.entity_id}:${c.field}`,c.text);m=u.map(c=>({...c,prompt_ru:f.get(`${c.id}:prompt_ru`)??f.get(`${c.id}:text`)??c.prompt_ru,explanation:f.get(`${c.id}:explanation`)??c.explanation,payload:Ys(c.payload,f.get(`${c.id}:payload_json`))}))}}m.length===0&&d.length===0?(g.flash="В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».",g.activeSkill=null,g.skillExercises=[],g.listeningCompExercises=[]):(g.flash=null,g.activeSkill=i,g.skillExercises=m,g.listeningCompExercises=d)}catch(e){g.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{g.loading=!1,ee()}}function ee(){const i=document.getElementById("app");if(!i)return;const e=g.profile,t=P.prefs.lang,a=e?.role==="teacher"||e?.role==="admin",d=e?.role==="admin",n=a||e?.study_mode==="group",o=!g.userId||g.passwordRecoveryMode,l=!!(g.profile?.onboarding_completed_at||g.profile?.study_mode==="group"||(g.profile?.xp??0)>0),u=!!(!o&&g.profile&&g.profile.role==="student"&&(!l||La())),p=o||u,m=g.tab==="teacher"||g.tab==="admin"?"profile":g.tab;i.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span class="brand-title">Arabic Room</span>
        </div>

        ${p?"":(()=>{const h=ie(),v=Ge[t]||Ge.ru;return`<button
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
                 title="${s(a?L(t,"nav_live_teacher"):L(t,"nav_live_student"))}"
               >
                 ${an}
                 <span>${s(a?L(t,"nav_live_teacher"):L(t,"nav_live_student"))}</span>
               </button>`}

        ${g.userEmail&&!p?`<span class="topbar-user-meta small muted">${s(e?.full_name||g.userEmail)} · <b>${s(al(e?.role,t))}</b></span>`:""}

        ${g.userId&&!p&&n?`<button type="button" class="bell-btn" id="chat-open-btn" title="Чат" aria-label="Чат">
                 <span class="chat-pill-label">Чат</span>
                 ${g.unreadChat>0?`<span class="bell-badge">${g.unreadChat>99?"99+":g.unreadChat}</span>`:""}
               </button>
               <button type="button" class="bell-btn" id="notif-bell-btn" title="${s(L(t,"notifications"))}" aria-label="${s(L(t,"notifications"))}">
                 ${Fs}
                 ${g.unreadNotifications>0?`<span class="bell-badge">${g.unreadNotifications>99?"99+":g.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${s(L(t,"settings"))}" aria-label="${s(L(t,"settings"))}">
          ${Ua}
        </button>
      </div>

      ${g.activeLesson||p?"":`
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${g.tab==="home"?"active":""}" data-goto-tab="home">
            ${As}<span>${s(L(t,"nav_home"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="study"?"active":""}" data-goto-tab="study">
            ${Ts}<span>${s(L(t,"nav_study"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="practice"?"active":""}" data-goto-tab="practice">
            ${Ms}<span>${s(L(t,"nav_practice"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="exams"?"active":""}" data-goto-tab="exams">
            ${Cs}<span>${s(L(t,"nav_exams"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="profile"?"active":""}" data-goto-tab="profile">
            ${Rs}<span>${s(L(t,"nav_profile"))}</span>
          </button>
          ${a?`<button type="button" class="nav-tab ${g.tab==="teacher"?"active":""}" data-goto-tab="teacher">
                   ${ga}<span>${s(L(t,"nav_teacher"))}</span>
                 </button>`:""}
          ${d?`<button type="button" class="nav-tab ${g.tab==="admin"?"active":""}" data-goto-tab="admin">
                   ${va}<span>${s(L(t,"nav_admin"))}</span>
                 </button>`:""}
        </nav>
      `}
    </header>

    <main class="container ${g.activeLesson?"container-lesson":""} ${p?"container-auth-gate":""}" id="main-slot"></main>

    ${g.activeLesson||p?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${m==="home"?"active":""}" data-goto-tab="home">
          ${As}
          <span>${s(L(t,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="study"?"active":""}" data-goto-tab="study">
          ${Ts}
          <span>${s(L(t,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="practice"?"active":""}" data-goto-tab="practice">
          ${Ms}
          <span>${s(L(t,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="exams"?"active":""}" data-goto-tab="exams">
          ${Cs}
          <span>${s(L(t,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${m==="profile"?"active":""}" data-goto-tab="profile">
          ${Rs}
          <span>${s(L(t,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,i.querySelector("#brand-home")?.addEventListener("click",()=>{J("home",{resetModule:!0})}),i.querySelector("#ar-net-status-btn")?.addEventListener("click",h=>{h.stopPropagation(),tl(ie())}),i.querySelector("#chat-open-btn")?.addEventListener("click",()=>{g.userId&&sa({userId:g.userId,userName:g.profile?.full_name||void 0,userEmail:g.userEmail||void 0,onUnreadChanged:h=>{g.unreadChat=h,is(h)}})}),i.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{g.userId&&ka({studentId:g.userId,onUnreadChanged:h=>{g.unreadNotifications=h;const v=document.getElementById("notif-bell-btn");v&&(v.innerHTML=`${Fs}${h>0?`<span class="bell-badge">${h>99?"99+":h}</span>`:""}`)},onOpenHomework:()=>{J("profile")},onOpenLive:()=>{J("live")}})}),i.querySelector("#settings-btn")?.addEventListener("click",kt),i.querySelectorAll("[data-goto-tab]").forEach(h=>{h.addEventListener("click",()=>{const v=h.dataset.gotoTab||"home";J(v)})});const r=i.querySelector("#main-slot");if(!r)return;if(g.loading){r.innerHTML=`<div class="card"><p class="muted" style="margin:0">${s(L(t,"loading"))}</p></div>`;return}if(o){bt(r);return}if(u){ll(r);return}if(g.activeLesson&&g.overview){const h=g.activeLesson;new Fn().mount(r,{bundle:h,characters:g.overview.characters,studentId:g.userId,initialHarakat:g.profile?.harakat_mode||"full",practicedWordIds:g.progression?.practicedWordIds,onPracticeLessonWords:()=>{const v=h.words.map(w=>w.id);Ls({title:`Слова урока: ${h.lesson.title}`,targetWordIds:v,fallbackAllWordIds:[...g.progression?.unlockedWordIds??v],harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await Re(),ee()}})},onBack:()=>{g.activeLesson=null,g.tab=g.activeLessonReturnTab,xt(g.tab),ee()},onProgressUpdated:async()=>{await Re()}});return}const f=(h,v,w)=>{Ls({title:`Слова главы: ${h}`,targetWordIds:v,fallbackAllWordIds:w,harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await Re(),ee()}})},c=h=>{g.focusExamId=h,J("exams")};if(g.tab==="home")$n(r,{userId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onOpenLesson:h=>St(h,"home"),onOpenModuleInStudy:(h,v)=>{g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(v)?.unlocked===!1||(g.selectedLevelId=h,g.activeModuleId=v,J("study"))},onOpenStudyAll:()=>J("study",{resetModule:!0}),onOpenDailyNorm:()=>J("practice",{practiceSub:"words"}),onOpenPlacement:()=>{g.autoStartPlacement=!0,J("exams")},onOpenExams:()=>J("exams"),onOpenExamId:c,onPracticeChapterWords:f,onOpenLive:()=>J("live"),onOpenTeacher:()=>J("teacher"),onOpenAdmin:()=>J("admin")});else if(g.tab==="study")Kn(r,{overview:g.overview,profile:g.profile,progression:g.progression,selectedLevelId:g.selectedLevelId,activeModuleId:g.activeModuleId,flash:g.flash,onSelectLevel:h=>{g.selectedLevelId=h,g.activeModuleId=null,ee()},onSelectModule:h=>{h!==null&&g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(h)?.unlocked===!1||(g.activeModuleId=h,ee())},onOpenLesson:h=>St(h,"study"),onPracticeChapterWords:f,onOpenExam:c});else if(g.tab==="practice"){const h=!!(g.progression&&!g.progression.bypassLocks);Pn(r,{subTab:g.practiceSubTab,activeSkill:g.activeSkill,skillExercises:g.skillExercises,listeningCompExercises:g.listeningCompExercises,studentId:g.userId,profile:g.profile,overview:g.overview,harakatMode:g.profile?.harakat_mode||"full",unlockedWordIds:h?g.progression.unlockedWordIds:null,unlockedLessonsCount:h?g.progression.unlockedLessonIds.size:void 0,totalLessonsCount:g.overview?.lessons.length,wordsSrsView:Yn,onChangeSubTab:v=>{g.practiceSubTab=v,g.activeSkill=null,ee()},onStartSkill:v=>nl(v),onClearActiveSkill:()=>{g.activeSkill=null,ee()},onRequireSignIn:()=>J("profile"),onProfileUpdated:async()=>{await Re()}})}else if(g.tab==="exams")Zn.mount(r,{studentId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,focusExamId:g.focusExamId,onClearFocusExam:()=>{g.focusExamId=null},autoStartPlacement:g.autoStartPlacement,onClearAutoStartPlacement:()=>{g.autoStartPlacement=!1},harakatMode:g.profile?.harakat_mode||"full",onRequireSignIn:()=>J("profile"),onProfileUpdated:async()=>{await Re()},onPlacementApplied:(h,v)=>{h&&(g.selectedLevelId=h,g.activeModuleId=null),g.flash=`${L(P.prefs.lang,"ex_diag_applied")}: ${v}!`,J("study")}});else if(g.tab==="live"){if(!n){r.innerHTML=`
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
      `,r.querySelector("#solo-live-goto-profile")?.addEventListener("click",()=>J("profile")),r.querySelector("#solo-live-goto-home")?.addEventListener("click",()=>J("home"));return}We.mount(r,{userId:g.userId,profile:g.profile,onRequireSignIn:()=>{We.unmount(),J("profile")},onOpenJoinGroup:()=>{We.unmount(),J("profile")},onOpenAudienceSettings:()=>{We.unmount(),Gs.selectSubTab("live_audience"),J("teacher")}})}else g.tab==="teacher"?g.userId?a?Gs.mount(r,{userId:g.userId,profile:g.profile,overview:g.overview,onOpenLiveClassroom:()=>J("live"),onOpenCourses:()=>J("study",{resetModule:!0}),onOpenExams:()=>J("exams")}):Ea(r,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):bt(r):g.tab==="admin"?rl(r):bt(r)}function Ea(i,e){i.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${s(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,i.querySelector("#denied-go-home")?.addEventListener("click",()=>J("home"))}function ll(i){const e=P.prefs.lang,t=La();i.innerHTML=`
    ${g.flash?`<div class="card" style="margin:0 auto 16px;max-width:720px;border-color:var(--brand)">${s(g.flash)}</div>`:""}
    <div class="onboarding-wrap">
      <div class="auth-gate-hero">
        <div class="auth-gate-emblem">ض</div>
        <h1 class="auth-gate-title">${s(L(e,"ob_title"))}</h1>
        <p class="auth-gate-subtitle">${s(L(e,"ob_subtitle"))}</p>
      </div>

      ${t?`<div class="card" style="border-color:var(--brand);text-align:center;padding:12px 16px">
               <b>${s(L(e,"ob_invite_detected"))}</b>
             </div>`:""}

      <div class="onboarding-grid">
        <section class="card onboarding-card ${t?"":"onboarding-card-featured"}">
          <div class="onboarding-icon">🧭</div>
          <h3 style="margin:0 0 8px">${s(L(e,"ob_solo_title"))}</h3>
          <p class="small muted" style="margin:0 0 18px;flex:1">${s(L(e,"ob_solo_desc"))}</p>
          <button type="button" class="btn ${t?"outline":""}" id="ob-choose-solo" style="width:100%">
            ${s(L(e,"ob_solo_cta"))}
          </button>
        </section>

        <section class="card onboarding-card ${t?"onboarding-card-featured":""}">
          <div class="onboarding-icon">🎓</div>
          <h3 style="margin:0 0 8px">${s(L(e,"ob_group_title"))}</h3>
          <p class="small muted" style="margin:0 0 14px;flex:1">${s(L(e,"ob_group_desc"))}</p>
          <form id="ob-group-form" style="display:flex;flex-direction:column;gap:10px">
            <input
              name="invite_code"
              value="${s(t)}"
              maxlength="12"
              required
              autocomplete="off"
              style="text-transform:uppercase;letter-spacing:2px;font-weight:700;text-align:center"
              placeholder="${s(L(e,"ob_code_placeholder"))}"
            />
            <button type="submit" class="btn ${t?"":"outline"}" style="width:100%">
              ${s(L(e,"ob_code_submit"))}
            </button>
          </form>
        </section>
      </div>

      <p class="small muted" style="text-align:center;margin:0">${s(L(e,"ob_footer_note"))}</p>
    </div>
  `,i.querySelector("#ob-choose-solo")?.addEventListener("click",async a=>{const d=a.currentTarget;d.disabled=!0,Qs();const n=new Date().toISOString();if(g.userId){const{error:o}=await x.rpc("complete_onboarding",{p_mode:"solo"});if(o){d.disabled=!1,g.flash=`Не удалось сохранить выбор: ${o.message}`,ee();return}g.profile&&(g.profile.study_mode="solo",g.profile.onboarding_completed_at=n)}g.flash=null,J("home")}),i.querySelector("#ob-group-form")?.addEventListener("submit",async a=>{a.preventDefault();const d=a.currentTarget,n=d.querySelector('button[type="submit"]'),o=new FormData(d),l=String(o.get("invite_code")||"").trim().toUpperCase();if(!l)return;n&&(n.disabled=!0);const{error:u}=await x.rpc("join_group",{p_code:l});if(u){n&&(n.disabled=!1),g.flash=`Не удалось присоединиться к группе: ${u.message}`,ee();return}Qs(),g.userId&&(await x.rpc("complete_onboarding",{p_mode:"group"}),await Re()),g.flash="✓ Вы успешно присоединились к учебной группе преподавателя!",J("home")})}function bt(i){if(g.passwordRecoveryMode){i.innerHTML=`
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
            <p class="auth-gate-subtitle">${s(L(a,"auth_subtitle"))}</p>
          </div>

          <div class="auth-lang-box">
            <div class="auth-lang-label">${s(L(a,"auth_choose_lang"))}</div>
            <div class="auth-lang-bar" role="group" aria-label="${s(L(a,"auth_choose_lang"))}">
              ${ea.map(d=>`<button type="button" class="auth-lang-pill ${a===d.code?"active":""}" data-auth-lang="${d.code}">${s(d.native)}</button>`).join("")}
            </div>
          </div>
        </div>

        <section class="card auth-gate-card">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0">
              ${t?s(L(a,"auth_title_forgot")):e?s(L(a,"auth_title_signup")):s(L(a,"auth_title_signin"))}
            </h3>
            ${t?`<button class="btn outline sm" type="button" id="back-to-signin">${s(L(a,"auth_back_signin"))}</button>`:`<button class="btn outline sm" type="button" id="toggle-auth">
                     ${e?s(L(a,"auth_toggle_signin")):s(L(a,"auth_toggle_signup"))}
                   </button>`}
          </div>
          <p class="small muted" style="margin:0 0 14px">
            ${t?s(L(a,"auth_desc_forgot")):s(L(a,"auth_desc_signin"))}
          </p>
          ${t?"":`<button class="btn-google" type="button" id="google-auth-btn">
                   <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                     <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                     <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                     <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                     <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                   </svg>
                   <span>${s(L(a,"auth_btn_google"))}</span>
                 </button>
                 ${Xe()==="ios"?`<button class="btn-apple" type="button" id="apple-auth-btn" style="margin-top:8px">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                          </svg>
                          <span>Sign in with Apple</span>
                        </button>`:""}
                 <div class="auth-divider"><span>${s(L(a,"auth_or_email"))}</span></div>`}
          <form id="auth-form">
            ${e?`<div class="field"><label class="small">${s(L(a,"auth_label_name"))}</label><input name="full_name" required minlength="2" placeholder="Ясир Ахмадов" /></div>`:""}
            <div class="field"><label class="small">${s(L(a,"auth_label_email"))}</label><input name="email" type="email" required placeholder="name@example.com" /></div>
            ${t?"":`<div class="field"><label class="small">${s(L(a,"auth_label_pass"))}</label><input name="password" type="password" required minlength="6" placeholder="••••••••" /></div>`}
            <button class="btn" type="submit" style="width:100%">
              ${t?s(L(a,"auth_btn_forgot")):e?s(L(a,"auth_btn_signup")):s(L(a,"auth_btn_signin"))}
            </button>
            ${!e&&!t?`<div class="row" style="justify-content:space-between;margin-top:12px">
                     <button type="button" class="btn outline sm" id="goto-forgot">${s(L(a,"auth_forgot_link"))}</button>
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${s(L(a,"auth_privacy"))}</a>
                   </div>`:`<div style="text-align:center;margin-top:12px">
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${s(L(a,"auth_privacy"))}</a>
                   </div>`}
          </form>
        </section>
      </div>
    `,i.querySelectorAll("[data-auth-lang]").forEach(d=>{d.addEventListener("click",()=>{const n=d.dataset.authLang;if(n){P.prefs.lang=n;try{localStorage.setItem("arabic_room_prefs_v1",JSON.stringify(P.prefs)),localStorage.setItem("arabic_room_preauth_lang",n)}catch{}document.documentElement.lang=n,ee()}})}),i.querySelector("#google-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",P.prefs.lang)}catch{}const{error:o}=await bs("google");o&&(n.disabled=!1,g.flash=`Не удалось войти через Google: ${o}`,ee())}),i.querySelector("#apple-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",P.prefs.lang)}catch{}const{error:o}=await bs("apple");o&&(n.disabled=!1,g.flash=`Не удалось войти через Apple: ${o}`,ee())}),i.querySelector("#toggle-auth")?.addEventListener("click",()=>{g.authMode=g.authMode==="signin"?"signup":"signin",g.flash=null,ee()}),i.querySelector("#goto-forgot")?.addEventListener("click",()=>{g.authMode="forgot",g.flash=null,ee()}),i.querySelector("#back-to-signin")?.addEventListener("click",()=>{g.authMode="signin",g.flash=null,ee()}),i.querySelector("#guest-open-settings")?.addEventListener("click",kt),i.querySelector("#guest-open-live")?.addEventListener("click",()=>J("live"));return}i.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',Hn(i,{userId:g.userId,userEmail:g.userEmail,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onSignOut:async()=>{g.userId&&await Promise.all([aa(g.userId),ia()]).catch(()=>{}),await x.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,wt(),nt(),g.flash=L(P.prefs.lang,"auth_signed_out"),ee()},onOpenSettings:kt,onOpenLive:()=>J("live"),onOpenTeacher:()=>J("teacher"),onOpenAdmin:()=>J("admin"),onOpenTab:e=>{g.flash=null,J(e)},onOpenLesson:e=>{g.flash=null,St(e,"profile")},onProfileRefresh:async()=>{await Re()}})}function rl(i){if(g.profile?.role==="admin"){Jn.mount(i,{profile:g.profile,onCurriculumChanged:async()=>{g.overview=await Yt(P.prefs.lang),g.progression=await it(g.overview,g.userId,g.profile)},onOpenExamsManager:()=>J("exams"),onOpenLiveConfig:()=>J("live"),onOpenPlatformSettings:kt});return}if(!g.userId){bt(i);return}Ea(i,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async i=>{const e=i.target;if(e.id==="auth-form"){i.preventDefault();const t=new FormData(e),a=String(t.get("email")||"").trim(),d=String(t.get("password")||""),n=String(t.get("full_name")||"").trim();if(g.authMode==="forgot"){const o=ys(),{error:l}=await x.auth.resetPasswordForEmail(a,{redirectTo:o});g.flash=l?`Не удалось отправить письмо: ${l.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",g.authMode="signin",ee();return}if(g.authMode==="signup"){const{error:o}=await x.auth.signUp({email:a,password:d,options:{emailRedirectTo:ys(),data:{full_name:n,lang:P.prefs.lang}}});g.flash=o?`Ошибка регистрации: ${o.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:o}=await x.auth.signInWithPassword({email:a,password:d});g.flash=o?`Ошибка входа: ${o.message}`:null}await Pe()}else if(e.id==="new-password-form"){i.preventDefault();const t=new FormData(e),a=String(t.get("new_password")||""),d=String(t.get("confirm_password")||"");if(a.length<6){g.flash="Пароль должен содержать не менее 6 символов.",ee();return}if(a!==d){g.flash="Введённые пароли не совпадают.",ee();return}const{error:n}=await x.auth.updateUser({password:a});if(n){g.flash=`Ошибка обновления пароля: ${n.message}`,ee();return}g.passwordRecoveryMode=!1,g.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await Pe()}else if(e.id==="join-group-form"){i.preventDefault();const t=new FormData(e),a=String(t.get("code")||"").trim();if(!a)return;const{error:d}=await x.rpc("join_group",{p_code:a});g.flash=d?`Ошибка: ${d.message}`:"Вы успешно присоединились к учебной группе!",await Pe()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const i=Sa(window.location.hash);i.practiceSub&&(g.practiceSubTab=i.practiceSub),g.tab!==i.tab&&(g.tab==="live"&&i.tab!=="live"&&We.unmount(),g.activeLesson=null,g.activeSkill=null,g.tab=i.tab,ee())});x.auth.onAuthStateChange((i,e)=>{if(i==="PASSWORD_RECOVERY"){g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",ee();return}i==="SIGNED_IN"&&e?.user&&(g.flash=null,window.location.search.includes("code=")&&history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`),g.userId!==e.user.id&&Pe())});Pe();
