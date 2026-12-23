import{s as y,a as W,e as t,I as oe,u as E,p as Lt,r as Vs,d as Bt,f as Dt,i as Ks,c as Ze,A as gs,g as bs,h as Qs,j as fs,k as Js,o as ys,b as Ys,l as Xs,m as Zs,n as Ft}from"./ChatOverlay-2nwHObL5.js";const ea="arabic_room_cache_v1",Re="lessons";function _s(){return new Promise((i,e)=>{const s=indexedDB.open(ea,1);s.onupgradeneeded=()=>{const a=s.result;a.objectStoreNames.contains(Re)||a.createObjectStore(Re,{keyPath:"key"})},s.onsuccess=()=>i(s.result),s.onerror=()=>e(s.error)})}async function ta(i,e,s="ru"){try{const a=await _s();return await new Promise(d=>{const l=a.transaction(Re,"readonly").objectStore(Re).get(`lesson:v6:${i}:${s}`);l.onsuccess=()=>{const o=l.result;d(o&&o.version===e?o.bundle:null)},l.onerror=()=>d(null)})}catch{return null}}async function sa(i,e="ru"){try{const s=await _s();await new Promise(a=>{const d=s.transaction(Re,"readwrite"),n={key:`lesson:v6:${i.lesson.id}:${e}`,version:i.lesson.content_version,savedAt:Date.now(),bundle:i};d.objectStore(Re).put(n),d.oncomplete=()=>a(),d.onerror=()=>a()})}catch{}}const $s="arabic_room_lesson_progress_v1";function at(){try{const i=localStorage.getItem($s);return i?JSON.parse(i):{}}catch{return{}}}function ws(i){const e=new Map;for(const s of i)s.text&&e.set(`${s.entity_type}:${s.entity_id}:${s.field}`,s.text);return(s,a,d="text")=>e.get(`${s}:${String(a)}:${d}`)??null}async function Et(i="ru"){const[e,s,a,d,n,l,o]=await Promise.all([y.from("levels").select("*").order("sort").order("number"),y.from("modules").select("*").order("sort").order("number"),y.from("chapters").select("*").order("sort").order("number"),y.from("lessons").select("*").order("sort").order("number"),y.from("characters").select("*").order("id"),y.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),i!=="ru"?y.from("translations").select("entity_type, entity_id, field, text").eq("lang",i).eq("status","published").in("entity_type",["level","module","chapter","lesson"]):Promise.resolve({data:null})]);if(e.error)throw e.error;let u=(e.data??[]).filter(f=>f.status==="published");const h=new Set(u.map(f=>f.id));let p=(s.data??[]).filter(f=>f.status==="published"&&h.has(f.level_id));const r=new Set(p.map(f=>f.id));let v=(a.data??[]).filter(f=>f.status==="published"&&r.has(f.module_id));const c=new Set(v.map(f=>f.id));let m=(d.data??[]).filter(f=>f.status==="published"&&c.has(f.chapter_id));if(i!=="ru"&&o.data?.length){const f=ws(o.data);u=u.map(x=>({...x,title:f("level",x.id,"title")??f("level",x.id,"text")??x.title,description:f("level",x.id,"description")??x.description})),p=p.map(x=>({...x,title:f("module",x.id,"title")??f("module",x.id,"text")??x.title,description:f("module",x.id,"description")??x.description})),v=v.map(x=>({...x,title:f("chapter",x.id,"title")??f("chapter",x.id,"text")??x.title,theme:f("chapter",x.id,"theme")??x.theme})),m=m.map(x=>({...x,title:f("lesson",x.id,"title")??f("lesson",x.id,"text")??x.title,summary:f("lesson",x.id,"summary")??x.summary}))}const b=new Set(m.map(f=>f.id)),_=(l.data??[]).filter(f=>b.has(f.lesson_id));return{levels:u,modules:p,chapters:v,lessons:m,characters:n.data??[],lessonWordLinks:_}}async function qt(i,e=!1,s="ru"){if(!e){const T=await ta(i.id,i.content_version,s);if(T)return T}const[a,d,n,l,o,u]=await Promise.all([y.from("lesson_sections").select("*").eq("lesson_id",i.id).order("sort"),y.from("dialog_lines").select("*").eq("lesson_id",i.id).order("sort"),y.from("lesson_words").select("is_new, context_note, sort, words(*)").eq("lesson_id",i.id).order("sort"),y.from("grammar_blocks").select("*").eq("lesson_id",i.id).order("sort"),y.from("exercises").select("*").eq("lesson_id",i.id).order("sort"),y.from("content_source_links").select("source_id, islamic_sources(*)").eq("lesson_id",i.id)]),h=n.data??[],p=h.map(T=>T.words?.id).filter(T=>typeof T=="number");let r=new Map;if(p.length>0){const T=await y.from("word_examples").select("*").in("word_id",p).order("sort");for(const M of T.data??[]){const O=r.get(M.word_id)??[];O.push(M),r.set(M.word_id,O)}}const v=h.filter(T=>T.words!==null).map(T=>({...T.words,is_new:T.is_new,context_note:T.context_note,examples:r.get(T.words.id)??[]})),c=u.data??[],m=new Map;for(const T of c)T.islamic_sources&&m.set(T.islamic_sources.id,T.islamic_sources);let b=a.data??[],_=d.data??[],f=l.data??[],x=o.data??[],k=[...m.values()],A=v;if(s!=="ru"){const T=new Set;b.forEach(j=>T.add(String(j.id))),_.forEach(j=>T.add(String(j.id))),A.forEach(j=>{T.add(String(j.id)),j.examples.forEach(I=>T.add(String(I.id)))}),f.forEach(j=>T.add(String(j.id))),x.forEach(j=>T.add(String(j.id))),k.forEach(j=>T.add(String(j.id)));const M=[...T],{data:O}=M.length>0?await y.from("translations").select("entity_type, entity_id, field, text").eq("lang",s).eq("status","published").in("entity_id",M).in("entity_type",["section","dialog_line","word","word_example","grammar_block","exercise","islamic_source"]):{data:null};if(O?.length){const j=ws(O);b=b.map(I=>{let Q=I.config;const R=j("section",I.id,"config_json");if(R&&I.config&&typeof I.config=="object")try{const w=JSON.parse(R),N=I.config,$=Array.isArray(N.letters)?N.letters:null,C=Array.isArray(w.letters)?w.letters:null,F=Array.isArray(N.harakat)?N.harakat:null,H=Array.isArray(w.harakat)?w.harakat:null;Q={...N,...$&&C?{letters:$.map((L,V)=>({...L,...C[V]?{name_ru:C[V].name_ru??L.name_ru,sound:C[V].sound??L.sound,tip:C[V].tip??L.tip}:{}}))}:{},...F&&H?{harakat:F.map((L,V)=>({...L,...H[V]?{name:H[V].name??L.name,desc:H[V].desc??L.desc}:{}}))}:{}}}catch{}return{...I,title:j("section",I.id,"title")??j("section",I.id,"text")??I.title,config:Q}}),_=_.map(I=>({...I,ru:j("dialog_line",I.id,"text")??j("dialog_line",I.id,"ru")??I.ru})),A=A.map(I=>({...I,ru:j("word",I.id,"text")??j("word",I.id,"ru")??I.ru,grammar_notes:j("word",I.id,"grammar_notes")??I.grammar_notes,examples:I.examples.map(Q=>({...Q,ru:j("word_example",Q.id,"text")??j("word_example",Q.id,"ru")??Q.ru}))})),f=f.map(I=>{const Q=(N,$)=>{if(!N)return $;try{return JSON.parse(N)}catch{return $}},R=Q(j("grammar_block",I.id,"examples_json"),I.examples_json),w=Array.isArray(R)?R.map((N,$)=>({...N,audio_url:I.examples_json?.[$]?.audio_url||N.audio_url})):I.examples_json;return{...I,title:j("grammar_block",I.id,"title")??I.title,explanation_md:j("grammar_block",I.id,"text")??j("grammar_block",I.id,"explanation_md")??I.explanation_md,tables_json:Q(j("grammar_block",I.id,"tables_json"),I.tables_json),comparisons_json:Q(j("grammar_block",I.id,"comparisons_json"),I.comparisons_json),examples_json:w}}),x=x.map(I=>({...I,prompt_ru:j("exercise",I.id,"prompt_ru")??j("exercise",I.id,"text")??I.prompt_ru,explanation:j("exercise",I.id,"explanation")??I.explanation,payload:It(I.payload,j("exercise",I.id,"payload_json"))})),k=k.map(I=>({...I,title:j("islamic_source",I.id,"title")??I.title,ru_translation:j("islamic_source",I.id,"text")??j("islamic_source",I.id,"ru_translation")??I.ru_translation,surah_name_ru:j("islamic_source",I.id,"surah_name_ru")??I.surah_name_ru,collection_name:j("islamic_source",I.id,"collection_name")??I.collection_name,bibliography_ref:j("islamic_source",I.id,"bibliography_ref")??I.bibliography_ref}))}}const S={lesson:i,sections:b,lines:_,words:A,grammar:f,exercises:x,sources:k};return await sa(S,s),S}function It(i,e){if(!i||!e)return i??{};try{const s=JSON.parse(e);if(!s||typeof s!="object")return i;const a={...i};return Array.isArray(s.options)&&Array.isArray(i.options)&&s.options.length===i.options.length&&(a.options=s.options),Array.isArray(s.pairs)&&Array.isArray(i.pairs)&&s.pairs.length===i.pairs.length&&(a.pairs=s.pairs),typeof s.passage_ru=="string"&&(a.passage_ru=s.passage_ru),typeof s.target_ru=="string"&&(a.target_ru=s.target_ru),a}catch{return i}}async function aa(i,e,s,a){const d=at(),n=d[e],l={best_score:Math.max(n?.best_score??0,s),golden:!!(n?.golden||s>=90),attempts:(n?.attempts??0)+1,updated_at:new Date().toISOString()};d[e]=l;try{localStorage.setItem($s,JSON.stringify(d))}catch{}return i&&await y.from("lesson_progress").upsert({student_id:i,lesson_id:e,progress_pct:l.golden?100:Math.max(60,l.best_score),best_score:l.best_score,golden:l.golden,attempts:l.attempts,last_mistakes:a,completed_at:l.best_score>=75?new Date().toISOString():null,updated_at:new Date().toISOString()}),l}class ia{current=null;stopTimer=null;sequenceToken=0;studioRate=1;fallbackTtsRate=.9;stop(){this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.current&&(this.current.pause(),this.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel()}async speakArabic(e,s="m",a,d=!0){this.stop();const n=this.sequenceToken;return this.playSingleInternal(e,s,a,n,d)}playSingleInternal(e,s,a,d,n=!0){return d!==this.sequenceToken?Promise.resolve():a?new Promise(l=>{const o=new Audio(a);o.playbackRate=this.studioRate,this.current=o,o.onended=()=>l(),o.onerror=()=>{n?this.speakWithBrowserTts(e,s).then(l):l()},o.play().catch(()=>{n?this.speakWithBrowserTts(e,s).then(l):l()})}):n?this.speakWithBrowserTts(e,s):Promise.resolve()}speakWithBrowserTts(e,s){return!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(a=>{window.speechSynthesis.cancel();const d=e.replace(/___/g," ").trim(),n=new SpeechSynthesisUtterance(d);n.lang="ar-SA",n.rate=this.fallbackTtsRate,n.pitch=s==="f"?1.08:.98;const o=window.speechSynthesis.getVoices().filter(u=>u.lang.toLowerCase().startsWith("ar"));o.length>0&&(n.voice=o[0]),n.onend=()=>a(),n.onerror=()=>a(),window.speechSynthesis.speak(n)})}async playDialogSequence(e,s){this.stop();const a=this.sequenceToken;for(const d of e){if(a!==this.sequenceToken||(s(d.id),await this.playSingleInternal(d.ar_vocalized,d.voice,d.audio_url,a,!0),a!==this.sequenceToken))break;await new Promise(n=>window.setTimeout(n,300))}a===this.sequenceToken&&s(null)}}const Z=new ia,na=/[\u064B-\u065F\u0670\u0640]/g,la=/([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;function xs(i){return(i||"").replace(na,"")}function ie(i,e="full"){return i?e==="plain"?xs(i):e==="endings"?i.replace(la,""):i:""}function Ie(i){return xs(i).replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g," ").replace(/\s+/g," ").trim()}function ks(i){return String(i).replace(/\d/g,e=>"٠١٢٣٤٥٦٧٨٩"[Number(e)]||e)}class Ss{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=s=>{s.data&&s.data.size>0&&this.chunks.push(s.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,s)=>{const a=this.mediaRecorder;if(!a){s(new Error("Запись не была запущена"));return}a.onstop=async()=>{const d=a.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const n=new Blob(this.chunks,{type:d}),l=await ra(n,24e3),o=URL.createObjectURL(l.blob);e({blob:l.blob,url:o,durationSec:l.durationSec})}catch(n){s(n)}},a.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function ra(i,e){const s=await i.arrayBuffer(),a=window.AudioContext||window.webkitAudioContext,d=new a;try{const n=await d.decodeAudioData(s.slice(0)),l=n.getChannelData(0),o=n.numberOfChannels>1?n.getChannelData(1):null,u=new Float32Array(n.length);for(let A=0;A<n.length;A++)u[A]=o?(l[A]+o[A])*.5:l[A];const h=n.sampleRate/e,p=Math.max(1,Math.round(u.length/h)),r=new Float32Array(p);for(let A=0;A<p;A++){const S=Math.min(u.length-1,Math.floor(A*h));r[A]=u[S]}const v=.012,c=Math.round(e*.08);let m=0,b=r.length-1;for(;m<b&&Math.abs(r[m])<v;)m++;for(;b>m&&Math.abs(r[b])<v;)b--;m=Math.max(0,m-c),b=Math.min(r.length-1,b+c);const _=b>m+400?r.subarray(m,b+1):r;let f=0;for(let A=0;A<_.length;A++){const S=Math.abs(_[A]);S>f&&(f=S)}const x=f>.02?Math.min(3.2,.89/f):1,k=oa(_,e,x);return{blob:new Blob([k],{type:"audio/wav"}),durationSec:Number((_.length/e).toFixed(2))}}finally{await d.close().catch(()=>{})}}function oa(i,e,s){const a=i.length*2,d=new ArrayBuffer(44+a),n=new DataView(d),l=(u,h)=>{for(let p=0;p<h.length;p++)n.setUint8(u+p,h.charCodeAt(p))};l(0,"RIFF"),n.setUint32(4,36+a,!0),l(8,"WAVE"),l(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,e,!0),n.setUint32(28,e*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),l(36,"data"),n.setUint32(40,a,!0);let o=44;for(let u=0;u<i.length;u++){const h=Math.max(-1,Math.min(1,i[u]*s));n.setInt16(o,h<0?h*32768:h*32767,!0),o+=2}return d}const da=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],Ut={3:8,5:12,7:15,10:20},Ve=20,ca={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function ua(i,e){const s=Math.abs(i)%10,a=Math.abs(i)%100;return s===1&&a!==11?e[0]:s>=2&&s<=4&&(a<10||a>=20)?e[1]:e[2]}function At(i="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:i})}catch{return new Date().toISOString().slice(0,10)}}const Ls="arabic_room_fav_words_v1";function Tt(){try{const i=localStorage.getItem(Ls);return i?new Set(JSON.parse(i)):new Set}catch{return new Set}}function Es(i){try{localStorage.setItem(Ls,JSON.stringify([...i]))}catch{}}async function qs(i,e,s){const a=!s,d=Tt();return a?d.add(e):d.delete(e),Es(d),i&&(a?await y.from("favorite_words").upsert({student_id:i,word_id:e}):await y.from("favorite_words").delete().eq("student_id",i).eq("word_id",e)),a}async function Gt(i,e="Europe/Moscow",s=null){const a=At(e),d=W.prefs.lang,[n,l,o,u,h,p,r]=await Promise.all([y.from("words").select("*").eq("status","published").order("id"),y.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),y.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number"),y.from("chapters").select("id, module_id").eq("status","published"),y.from("modules").select("id, level_id").eq("status","published"),y.from("levels").select("id").eq("status","published"),d!=="ru"?y.from("translations").select("entity_id, field, text").eq("entity_type","word").eq("lang",d).eq("status","published").limit(2e3):Promise.resolve({data:null})]);if(n.error)throw n.error;const v=new Map;for(const H of r.data??[])H.text&&(H.field==="text"||H.field==="ru")&&v.set(H.entity_id,H.text);const c=new Map((n.data??[]).map(H=>[H.id,v.has(String(H.id))?{...H,ru:v.get(String(H.id))}:H])),m=new Set((p.data??[]).map(H=>H.id)),b=new Set((h.data??[]).filter(H=>m.has(H.level_id)).map(H=>H.id)),_=new Set((u.data??[]).filter(H=>b.has(H.module_id)).map(H=>H.id)),f=(o.data??[]).filter(H=>_.has(H.chapter_id)),x=new Set(f.map(H=>H.id)),k=[],A=new Set,S=new Map;f.forEach((H,L)=>S.set(H.id,L));const M=(l.data??[]).filter(H=>x.has(H.lesson_id)).sort((H,L)=>(S.get(H.lesson_id)??9999)-(S.get(L.lesson_id)??9999)||H.sort-L.sort);for(const H of M){const L=c.get(H.word_id);L&&!A.has(L.id)&&(A.add(L.id),k.push(L))}const O=k.length,j=Mt();if(!i){const H=new Map;for(const V of j)H.set(V,{student_id:"guest",word_id:V,stage:1,known:!1,mistakes:0,lapses:0,interval_days:1,first_seen:a,next_review:null,last_rating:2,learned_at:a,updated_at:a});return{words:s?k.filter(V=>s.has(V.id)||j.has(V.id)):k,totalProgramWords:O,progressMap:H,favorites:Tt(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}const[I,Q,R,w,N]=await Promise.all([y.from("word_progress").select("*").eq("student_id",i),y.from("favorite_words").select("word_id").eq("student_id",i),y.from("daily_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),y.from("training_log").select("*").eq("student_id",i).eq("day",a).maybeSingle(),y.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",i).order("reviewed_at",{ascending:!1}).limit(40)]),$=new Map((I.data??[]).map(H=>[H.word_id,H])),C=new Set((Q.data??[]).map(H=>H.word_id));return Es(C),{words:s?k.filter(H=>{if(s.has(H.id))return!0;const L=$.get(H.id);return!!(L&&(L.stage>0||L.known))}):k,totalProgramWords:O,progressMap:$,favorites:C,todayStr:a,todayLog:R.data??null,todayTraining:w.data??null,history:N.data??[]}}function Vt(i){return!!(i&&(i.stage>0||i.known))}function et(i){return!!(i&&(i.stage>=3||i.known))}function pa(i){return!!(i&&i.stage>=3)}function ft(i){return!!(i&&i.stage>0&&(i.mistakes>=2||i.lapses>=1))}function ze(i,e,s,a=999){return i.filter(d=>{const n=e.get(d.id);return!!(n&&n.stage>0&&n.next_review&&n.next_review<=s)}).sort((d,n)=>{const l=e.get(d.id),o=e.get(n.id),u=(l.next_review||"").localeCompare(o.next_review||"");return u!==0?u:(o.mistakes||0)-(l.mistakes||0)}).slice(0,a)}function Ke(i,e,s,a=[]){const d=new Set(a),n=new Set;for(const o of i)Vt(e.get(o.id))&&n.add(`${o.ar_plain}|${o.ru}`);const l=[];for(const o of i){if(l.length>=s)break;if(d.has(o.id)||Vt(e.get(o.id)))continue;const u=`${o.ar_plain}|${o.ru}`;n.has(u)||(n.add(u),l.push(o))}return l}function pt(i,e){return Ke(i,e,99999).length}function Kt(i,e){return e>Ve?Math.max(3,Math.ceil(i/2)):i}function yt(i,e){const s=[];return i.length>0&&s.push("intro","speak","practice"),e.length>0&&s.push("review"),i.length>0&&s.push("final"),s}function Qt(i){const{words:e,progressMap:s,todayStr:a,todayLog:d}=i,n=new Set(d?.review_ids??[]),l=[],o=new Set,u=p=>{l.length>=10||o.has(p.id)||(o.add(p.id),l.push(p))},h=!!d?.completed_at;for(const p of e){const r=s.get(p.id);if(!r||r.stage<=0||r.first_seen!==a)continue;const v=r.learned_at?Date.now()-Date.parse(r.learned_at):0;(h||v>=4*3600*1e3)&&u(p)}for(const p of ze(e,s,a,30))n.has(p.id)||u(p);for(const p of e)ft(s.get(p.id))&&u(p);for(const p of e)i.favorites.has(p.id)&&(s.get(p.id)?.stage??0)>0&&u(p);return l}async function ma(i){const{error:e}=await y.rpc("set_daily_goal",{g:i});if(e)throw e}async function ha(i,e){const{data:s,error:a}=await y.rpc("start_day",{p_new:i,p_review:e});if(a)throw a;return s}async function va(i){const{data:e,error:s}=await y.rpc("day_step",{p_step:i});if(s)throw s;return e}async function ga(i){const{error:e}=await y.rpc("mark_word_known",{p_word_id:i});if(e)throw e}async function mt(i){if(!i.length)return;const{error:e}=await y.rpc("record_words",{items:i});if(e)throw e}async function ba(i){const{data:e,error:s}=await y.rpc("complete_day",{p_accuracy:i});if(s)throw s;return e}async function fa(i,e){const{data:s,error:a}=await y.rpc("complete_training",{p_words:i,p_accuracy:e});if(a)throw a;return s}function Se(i){const e=[...i];for(let s=e.length-1;s>0;s--){const a=Math.floor(Math.random()*(s+1));[e[s],e[a]]=[e[a],e[s]]}return e}function ya(i,e,s){const a=s==="ar"?i.ar_vocalized:i.ru,d=Se(e.filter(o=>o.id!==i.id).map(o=>s==="ar"?o.ar_vocalized:o.ru).filter(o=>o&&o!==a)),n=[];for(const o of d)if(n.includes(o)||n.push(o),n.length>=3)break;const l=Se([a,...n]);return{options:l,correctIdx:l.indexOf(a)}}function Oe(i,e,s){const a=i==="listen"&&!e.audio_url?"ar2ru":i,{options:d,correctIdx:n}=ya(e,s,a==="ru2ar"?"ar":"ru");return{kind:a,word:e,options:d,correctIdx:n}}class _a{recorder=new Ss;clip=null;openDailyNorm(e){this.close();const s=this.createBackdrop(),a=new Map(e.allWords.map(b=>[b.id,b]));let d={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},n=d.accuracy??null;const l=b=>b.map(_=>a.get(_)).filter(_=>!!_),o=()=>{const b=yt(d.new_ids,d.review_ids),_=b.find(k=>!d.steps[k]);if(!_){m();return}const f=b.indexOf(_)+1,x=b.length;if(_==="intro")v("intro",f,x);else if(_==="speak")v("speak",f,x);else if(_==="practice"){const k=l(d.new_ids),A=Se(k).map((T,M)=>Oe(M%2===0?"listen":"ar2ru",T,e.allWords)),S=Se(k).map(T=>Oe("ru2ar",T,e.allWords));A.length>1&&S[0]?.word.id===A[A.length-1]?.word.id&&S.push(S.shift()),c("practice",[...A,...S],f,x,!1)}else if(_==="review"){const k=l(d.review_ids),A=["ar2ru","ru2ar","listen"],S=Se(k).map((T,M)=>Oe(A[M%3],T,e.allWords));c("review",S,f,x,!0)}else{const k=l(d.new_ids),A=Se(k).map(S=>Oe("ru2ar",S,e.allWords));c("final",A,f,x,!1)}},u=async b=>{e.extraMode?d.steps[b]=!0:d=await va(b)},h=(b,_,f)=>`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${Math.round((b-1)/Math.max(1,_)*100)}%"></i></div>
          <span class="small muted" style="font-weight:700">${b}/${_} · ${t(f)}</span>
        </div>
      `,p=b=>E(W.prefs.lang,b),r=b=>p(b==="intro"?"srs_step_intro":b==="speak"?"srs_step_speak":b==="practice"?"srs_step_practice":b==="review"?"srs_step_review":"srs_step_final"),v=(b,_,f)=>{let x=0;const k=()=>{const A=l(d.new_ids);if(x>=A.length){u(b).then(o);return}const S=A[x];this.clearClip(),s.innerHTML=`
          <div class="card srs-modal">
            ${h(_,f,r(b))}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${t(p(b==="intro"?"quiz_new_word":"quiz_pron_word"))} ${x+1} / ${A.length}
            </div>

            <div class="ar srs-big-word">${t(ie(S.ar_vocalized,e.harakatMode))}</div>
            ${S.transcription?`<div class="small muted" style="text-align:center">[${t(S.transcription)}]</div>`:""}
            <div class="srs-word-ru">${t(S.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="${t(p("les_listen"))}">
                ${oe}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${S.root?`<span class="small muted">${t(p("srs_root"))}: <b class="ar" style="font-size:18px">${t(S.root)}</b></span>`:""}
              ${S.plural_ar?`<span class="small muted">${t(p("srs_plural"))}: <b class="ar" style="font-size:18px">${t(ie(S.plural_ar,e.harakatMode))}</b></span>`:""}
            </div>

            ${b==="speak"?`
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
                ${t(x+1<A.length?p("quiz_next"):p(b==="intro"?"quiz_to_speak":"quiz_to_practice"))}
              </button>
              ${b==="intro"&&!e.extraMode&&A.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       ${t(p("quiz_know_already"))}
                     </button>`:""}
            </div>
          </div>
        `,s.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),s.querySelector("#srs-say-word")?.addEventListener("click",()=>{Z.speakArabic(S.ar_vocalized,"m",S.audio_url)}),b==="intro"&&Z.speakArabic(S.ar_vocalized,"m",S.audio_url);const T=s.querySelector("#srs-rec-btn");T?.addEventListener("click",async()=>{if(this.recorder.isRecording){T.disabled=!0,T.textContent="Обработка…";try{this.clip=await this.recorder.stop();const M=s.querySelector("#srs-rec-slot");M&&this.clip&&(M.innerHTML=`<audio controls autoplay src="${t(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}T.disabled=!1,T.textContent="🎙 Записать ещё раз";return}try{Z.stop(),await this.recorder.start(),T.textContent="■ Остановить запись"}catch{T.textContent="Нет доступа к микрофону"}}),s.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{ht([S.id]),await ga(S.id),d.new_ids=d.new_ids.filter(M=>M!==S.id),k()}),s.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),x++,k()})};k()},c=(b,_,f,x,k)=>{this.mountQuizLoop({backdrop:s,questions:_,harakatMode:e.harakatMode,headerHtml:A=>h(f,x,`${r(b)} (${A+1}/${_.length})`),askSelfRating:k,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(A,S)=>{s.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${t(p("quiz_saving"))}</p></div>`;const T=A.size,M=[...A.values()].filter(Boolean).length;if(b==="review"){const O=[...A.entries()].map(([j,I])=>({id:j,ok:I,r:I?S.get(j)??2:0}));await mt(O)}else if(b==="final"){n=T>0?Math.round(M/T*100):100;const O=[...A.entries()].map(([j,I])=>({id:j,ok:I,new:!0}));await mt(O)}await u(b),o()}})},m=async()=>{s.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Завершаем дневную норму…</p></div>',ht([...d.new_ids,...d.review_ids]);let b=e.currentStreak;!e.extraMode&&!d.completed_at&&(d=await ba(n??100),b=Math.max(1,e.currentStreak||1));const _=l(d.new_ids);s.innerHTML=`
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${t(e.extraMode?p("quiz_extra_done_title"):p("quiz_norm_done_title"))}
          </h2>
          <p class="muted" style="margin:0">
            ${e.extraMode?`${_.length}`:`${_.length} / ${d.review_ids.length}${d.accuracy!=null?` · ${d.accuracy}%`:""}`}
          </p>
          ${e.extraMode?"":`<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${b} ${t(p("home_unit_days"))}</span>
                   <span class="badge ok">+50 XP</span>
                 </div>`}

          ${_.length?`
            <h3 style="text-align:left;margin:20px 0 8px">${t(p("quiz_session_words"))}</h3>
            <div class="list-stack" style="text-align:left">
              ${_.map(f=>`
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
            ${e.onStartExtra?`<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">${t(p("srs_extra_3"))}</button>`:""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">${t(p("set_done"))}</button>
          </div>
        </div>
      `,s.querySelectorAll("[data-done-say]").forEach(f=>{f.addEventListener("click",()=>{const x=a.get(Number(f.dataset.doneSay));x&&Z.speakArabic(x.ar_vocalized,"m",x.audio_url)})}),s.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),s.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};o()}openWorkout(e){this.close();const s=this.createBackdrop(),a=["ar2ru","ru2ar","listen"],d=e.allWords.length>=4?e.allWords:e.targetWords,n=Se(e.targetWords).map((l,o)=>Oe(a[o%3],l,d));this.mountQuizLoop({backdrop:s,questions:n,harakatMode:e.harakatMode,headerHtml:l=>`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${Math.round(l/Math.max(1,n.length)*100)}%"></i></div>
            <span class="small muted" style="font-weight:700">${l+1}/${n.length} · ${t(e.title)}</span>
          </div>
        `,askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(l,o)=>{const u=l.size,h=[...l.values()].filter(Boolean).length,p=u>0?Math.round(h/u*100):100,r=[...l.entries()].filter(([,c])=>c).map(([c])=>c);ht(r.length>0?r:[...l.keys()]);const v=c=>E(W.prefs.lang,c);if(e.studentSignedIn){s.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${t(v("quiz_saving"))}</p></div>`;const c=[...l.entries()].map(([m,b])=>({id:m,ok:b,r:b?o.get(m)??2:0}));await mt(c),e.isOfficialDailyTraining&&await fa(u,p)}s.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${t(e.title)} — ${t(v("quiz_done"))}</h2>
            <p class="muted" style="margin:0">${t(v("quiz_correct_of"))}: <b>${h}</b> / <b>${u}</b> · ${t(v("quiz_accuracy"))} <b>${p}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 XP</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">${t(v("set_done"))}</button>
          </div>
        `,s.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let s=0,a=null;const d=new Map,n=new Map,l=()=>{if(s>=e.questions.length){e.onComplete(d,n);return}const o=r=>E(W.prefs.lang,r),u=e.questions[s],h=a!==null,p=h&&a===u.correctIdx;e.backdrop.innerHTML=`
        <div class="card srs-modal">
          ${e.headerHtml(s)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${t(u.kind==="listen"?o("quiz_listen_pick"):u.kind==="ar2ru"?o("quiz_pick_tr"):o("quiz_how_ar"))}
          </div>

          ${u.kind==="listen"?`<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${oe}</button>
                 </div>`:u.kind==="ar2ru"?`<div class="ar srs-big-word">${t(ie(u.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${oe} ${t(o("les_listen"))}</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${t(u.word.ru)}</div>`}

          <div class="options-grid">
            ${u.options.map((r,v)=>{let c="opt-btn";h&&(v===u.correctIdx?c+=" correct":v===a&&(c+=" wrong"));const m=/[\u0600-\u06FF]/.test(r);return`
                  <button type="button" class="${c}" data-srs-opt="${v}" ${h?"disabled":""}>
                    ${m?`<span class="ar" style="font-size:24px">${t(ie(r,e.harakatMode))}</span>`:t(r)}
                  </button>
                `}).join("")}
          </div>

          ${h?e.askSelfRating&&p?`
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
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{Z.speakArabic(u.word.ar_vocalized,"m",u.word.audio_url)}),!h&&u.kind==="listen"&&Z.speakArabic(u.word.ar_vocalized,"m",u.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(r=>{r.addEventListener("click",()=>{a=Number(r.dataset.srsOpt);const v=a===u.correctIdx;d.has(u.word.id)?v||d.set(u.word.id,!1):d.set(u.word.id,v),Z.speakArabic(u.word.ar_vocalized,"m",u.word.audio_url),l()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(r=>{r.addEventListener("click",()=>{n.set(u.word.id,Number(r.dataset.srsRate)),a=null,s++,l()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{a=null,s++,l()})};l()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),Z.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const He=new _a,me=75,$a=.7,Is="arabic_room_local_practiced_words_v1",As="arabic_room_local_passed_exams_v1",Ts="ar_placement_level_num";function Mt(){try{const i=localStorage.getItem(Is);return i?new Set(JSON.parse(i).filter(e=>typeof e=="number")):new Set}catch{return new Set}}function ht(i){try{const e=Mt();for(const s of i)typeof s=="number"&&s>0&&e.add(s);localStorage.setItem(Is,JSON.stringify([...e]))}catch{}}function Ms(){try{const i=localStorage.getItem(As);return i?new Set(JSON.parse(i).filter(Boolean)):new Set}catch{return new Set}}function wa(i){if(i)try{const e=Ms();e.add(i),localStorage.setItem(As,JSON.stringify([...e]))}catch{}}function xa(){try{const i=localStorage.getItem(Ts);if(i===null||i==="")return null;const e=Number(i);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function Jt(i){try{localStorage.setItem(Ts,String(i))}catch{}}async function it(i,e,s){const a=s?.role==="admin"||s?.role==="teacher",d=at(),n=new Map;for(const[$,C]of Object.entries(d)){const F=Number($);Number.isFinite(F)&&n.set(F,{bestScore:C.best_score??0,golden:!!C.golden})}const l=Mt(),o=Ms(),[u,h,p,r]=await Promise.all([y.from("exams").select("id, scope, title, level_id, module_id, chapter_id, status").eq("status","published"),e?y.from("lesson_progress").select("lesson_id, best_score, golden").eq("student_id",e):Promise.resolve({data:[]}),e?y.from("word_progress").select("word_id, stage, known").eq("student_id",e):Promise.resolve({data:[]}),e?y.from("exam_attempts").select("exam_id, passed").eq("student_id",e).eq("passed",!0):Promise.resolve({data:[]})]);for(const $ of h.data??[]){const C=n.get($.lesson_id);n.set($.lesson_id,{bestScore:Math.max(C?.bestScore??0,$.best_score??0),golden:!!(C?.golden||$.golden)})}for(const $ of p.data??[])($.stage>0||$.known)&&l.add($.word_id);for(const $ of r.data??[])$.passed&&o.add($.exam_id);const v=new Map,c=new Map,m=new Map,b=new Map,_=new Set,f=new Set,x=new Set,k=new Set,A=new Set(l);if(!i)return{bypassLocks:a,levels:v,modules:c,chapters:m,lessons:b,unlockedLevelIds:_,unlockedModuleIds:f,unlockedChapterIds:x,unlockedLessonIds:k,unlockedWordIds:A,practicedWordIds:l,passedExamIds:o,isExamUnlocked:()=>({unlocked:!0,reason:null})};const S=W.prefs.lang,T=$=>E(S,$);let M=u.data??[];if(S!=="ru"&&M.length>0){const{data:$}=await y.from("translations").select("entity_id, text").eq("entity_type","exam").eq("field","title").eq("lang",S).eq("status","published").in("entity_id",M.map(C=>C.id));if($?.length){const C=new Map;for(const F of $)F.text&&C.set(F.entity_id,F.text);M=M.map(F=>({...F,title:C.get(F.id)??F.title}))}}const O=new Map,j=new Map,I=new Map;for(const $ of M)$.scope==="chapter"&&$.chapter_id!==null&&!O.has($.chapter_id)?O.set($.chapter_id,$):$.scope==="module"&&$.module_id!==null&&!j.has($.module_id)?j.set($.module_id,$):$.scope==="level"&&$.level_id!==null&&!I.has($.level_id)&&I.set($.level_id,$);const Q=new Map;for(const $ of i.lessonWordLinks){const C=Q.get($.lesson_id)??[];C.push($.word_id),Q.set($.lesson_id,C)}let R=null;if(s?.current_level_id){const $=i.levels.find(C=>C.id===s.current_level_id);$&&(R=$.number)}if(R===null){const $=xa();$!==null&&(R=$)}const w=[...i.levels];for(let $=0;$<w.length;$++){const C=w[$],F=R!==null&&C.number<R;let H=a||$===0||R!==null&&C.number<=R,L=null;if(!H&&$>0){const J=w[$-1];v.get(J.id)?.completed?H=!0:L=T("gate_open_after").replace("{name}",J.title)}const V=i.modules.filter(J=>J.level_id===C.id);let se=0;for(let J=0;J<V.length;J++){const ae=V[J];let z=a||F,be=null;if(!z)if(!H)z=!1,be=L;else if(J===0)z=!0;else{const ne=V[J-1],le=c.get(ne.id);le?.completed?z=!0:le&&!le.chaptersOk?be=T("gate_open_after").replace("{name}",`${ne.title} (${le.chaptersCompleted}/${le.chaptersTotal})`):be=T("gate_open_after").replace("{name}",ne.title)}const ue=i.chapters.filter(ne=>ne.module_id===ae.id);let ge=0;for(let ne=0;ne<ue.length;ne++){const le=ue[ne];let he=a||F,fe=null;if(!he)if(!z)he=!1,fe=be;else if(ne===0)he=!0;else{const ve=ue[ne-1],de=m.get(ve.id);if(de?.completed)he=!0;else if(de){const we=[];de.lessonsOk||we.push(`${T("gate_ch_lessons")} ≥ ${me}% (${de.lessonsPassed}/${de.lessonsTotal})`),de.wordsOk||we.push(`${T("gate_ch_words")} 70% (${de.wordsPracticed}/${de.wordsRequired})`),!de.examPassed&&de.chapterExamId&&we.push(`${T("gate_ch_exam")} ≥ 80%`),fe=`${ve.title}: ${we.join(" · ")}.`}}const re=i.lessons.filter(ve=>ve.chapter_id===le.id);let Ne=0;const Rt=new Set;for(let ve=0;ve<re.length;ve++){const de=re[ve],we=Q.get(de.id)??[];for(const qe of we)Rt.add(qe);const zt=n.get(de.id),Ht=zt?.bestScore??0,Gs=!!zt?.golden,Wt=F||Ht>=me;Wt&&Ne++;let xe=a||F,ut=null;if(!xe)if(!he)xe=!1,ut=fe;else if(ve===0)xe=!0;else{const qe=re[ve-1];b.get(qe.id)?.passed?xe=!0:ut=T("gate_pass_lesson").replace("{name}",qe.title).replace("{pct}",String(me))}if(xe){k.add(de.id);for(const qe of we)A.add(qe)}b.set(de.id,{lessonId:de.id,chapterId:le.id,unlocked:xe,lockReason:xe?null:ut,passed:Wt,golden:Gs,bestScore:Ht})}const lt=[...Rt],jt=lt.filter(ve=>!l.has(ve)),$e=lt.length,rt=F?$e:$e-jt.length,Nt=Math.ceil($e*$a),Fs=$e>0?Math.round(rt/$e*100):100,ot=F||$e===0||rt>=Nt,dt=re.length,ct=F||dt===0||Ne>=dt,Ge=O.get(le.id)??null,Us=ct&&ot,Ot=F||!Ge||o.has(Ge.id),Pt=ct&&ot&&Ot;he&&x.add(le.id),Pt&&ge++,m.set(le.id,{chapterId:le.id,moduleId:ae.id,unlocked:he,lockReason:he?null:fe,lessonsPassed:Ne,lessonsTotal:dt,lessonsOk:ct,wordIds:lt,unpracticedWordIds:jt,wordsPracticed:rt,wordsRequired:Nt,wordsTotal:$e,wordsPct:Fs,wordsOk:ot,chapterExamId:Ge?.id??null,chapterExamTitle:Ge?.title??null,examReady:Us,examPassed:Ot,completed:Pt})}const Ee=ue.length,je=F||Ee>0&&ge>=Ee,_e=j.get(ae.id)??null,P=je,G=F||!_e||o.has(_e.id),X=je&&G;z&&f.add(ae.id),X&&se++,c.set(ae.id,{moduleId:ae.id,levelId:C.id,unlocked:z,lockReason:z?null:be,chaptersCompleted:ge,chaptersTotal:Ee,chaptersOk:je,moduleExamId:_e?.id??null,moduleExamTitle:_e?.title??null,examReady:P,examPassed:G,completed:X})}const te=V.length,q=F||te>0&&se>=te,D=I.get(C.id)??null,U=q,B=F||!D||o.has(D.id),ee=q&&B;H&&_.add(C.id),v.set(C.id,{levelId:C.id,levelNumber:C.number,unlocked:H,lockReason:H?null:L,modulesCompleted:se,modulesTotal:te,modulesOk:q,levelExamId:D?.id??null,levelExamTitle:D?.title??null,examReady:U,examPassed:B,completed:ee})}return{bypassLocks:a,levels:v,modules:c,chapters:m,lessons:b,unlockedLevelIds:_,unlockedModuleIds:f,unlockedChapterIds:x,unlockedLessonIds:k,unlockedWordIds:A,practicedWordIds:l,passedExamIds:o,isExamUnlocked:$=>{if(a||$.scope==="placement"||$.scope==="group_custom")return{unlocked:!0,reason:null};if(o.has($.id))return{unlocked:!0,reason:null};if($.scope==="chapter"&&$.chapter_id!==null){const C=m.get($.chapter_id);if(!C)return{unlocked:!0,reason:null};if(!C.unlocked)return{unlocked:!1,reason:T("gate_reach_ch")};if(!C.lessonsOk||!C.wordsOk){const F=[];return C.lessonsOk||F.push(`${T("gate_ch_lessons")} ≥ ${me}% (${C.lessonsPassed}/${C.lessonsTotal})`),C.wordsOk||F.push(`${T("gate_ch_words")} 70% (${C.wordsPracticed}/${C.wordsRequired})`),{unlocked:!1,reason:F.join(" · ")}}return{unlocked:!0,reason:null}}if($.scope==="module"&&$.module_id!==null){const C=c.get($.module_id);return C?C.unlocked?C.chaptersOk?{unlocked:!0,reason:null}:{unlocked:!1,reason:`${T("gate_ch_lessons")} (${C.chaptersCompleted}/${C.chaptersTotal})`}:{unlocked:!1,reason:T("gate_reach_mod")}:{unlocked:!0,reason:null}}if($.scope==="level"&&$.level_id!==null){const C=v.get($.level_id);return C?!C.unlocked||!C.modulesOk?{unlocked:!1,reason:T("gate_complete_mods").replace("{done}",String(C.modulesCompleted)).replace("{tot}",String(C.modulesTotal))}:{unlocked:!0,reason:null}:{unlocked:!0,reason:null}}return{unlocked:!0,reason:null}}}}async function Yt(i){const e=[...new Set([...i.targetWordIds,...i.fallbackAllWordIds??[]])];if(e.length===0)return;const{data:s}=await y.from("words").select("*").in("id",e).eq("status","published"),a=s??[];if(a.length===0)return;const d=new Map(a.map(l=>[l.id,l])),n=i.targetWordIds.map(l=>d.get(l)).filter(l=>!!l).slice(0,14);n.length!==0&&He.openWorkout({title:i.title,targetWords:n,allWords:a.length>=4?a:n,harakatMode:i.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:i.studentSignedIn,onFinished:i.onFinished})}const Ce={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",grammar:"📘 Грамматика (выбор и пропуски)",translate:"🌍 Перевод предложений (русский → арабский)",ar2ru:"📖 Словарь (арабский → русский и пары)",reading:"📄 Чтение и понимание текста",listen_pick:"🎧 Аудирование (Уровни 0–2)",build_sentence:"🧱 Сборка предложений (Уровни 0–2)",ru2ar:"🌍 Перевод (русский → арабский)",cards:"🧩 Интерактивный тест по уроку (микс)"},ka=["written","mix","grammar","translate","ar2ru","reading","listen_pick","build_sentence"];function Qe(i){return i==="male"?"Мужская группа":i==="female"?"Женская группа":"Общая группа"}async function Cs(i,e){let s=y.from("groups").select("*").order("created_at",{ascending:!1});e||(s=s.eq("teacher_id",i));const{data:a,error:d}=await s;if(d)throw d;return a??[]}async function Sa(i){const{data:e,error:s}=await y.from("groups").insert({teacher_id:i.teacherId,name:i.name.trim(),section:i.section,current_level_id:i.currentLevelId}).select("*").single();if(s)throw s;return e}async function La(i,e){const{error:s}=await y.from("groups").update(e).eq("id",i);if(s)throw s}async function Ea(i){const{data:e,error:s}=await y.rpc("regenerate_group_invite_code",{p_group_id:i});if(s)throw s;return String(e||"")}async function qa(i,e){const{error:s}=await y.from("group_members").delete().eq("group_id",i).eq("student_id",e);if(s)throw s}async function Rs(i,e){const{error:s}=await y.rpc("teacher_set_student_level",{p_student_id:i,p_level_id:e});if(s)throw s}async function Ia(i,e){const{data:s,error:a}=await y.rpc("teacher_set_group_students_level",{p_group_id:i,p_level_id:e});if(a)throw a;return Number(s??0)}async function Aa(i,e){const{data:s,error:a}=await y.rpc("teacher_rename_student",{p_student_id:i,p_full_name:e});if(a)throw a;return String(s??e)}async function Ta(i,e,s){const{error:a}=await y.rpc("teacher_transfer_student_group",{p_student_id:i,p_from_group_id:e,p_to_group_id:s});if(a)throw a}async function _t(i){const{data:e,error:s}=await y.rpc("get_group_gradebook",{p_group_id:i});if(s)throw s;return Array.isArray(e)?e:[]}async function Ma(i){const{data:e,error:s}=await y.from("assignments").select("*").eq("group_id",i).order("created_at",{ascending:!1});if(s)throw s;return e??[]}async function Ca(i){const{data:e,error:s}=await y.rpc("create_group_assignment",{p_group_id:i.groupId,p_lesson_id:i.lessonId,p_title:i.title,p_type:i.type,p_question_count:i.questionCount,p_instructions:i.instructions||null,p_due_date:i.dueDate||null,p_ref_body:i.refBody||null,p_notify:i.notify,p_lesson_ids:i.lessonIds&&i.lessonIds.length>0?i.lessonIds:null});if(s)throw s;return e}async function Ra(i){const{error:e}=await y.from("assignments").delete().eq("id",i);if(e)throw e}async function ja(i){const[e,s]=await Promise.all([y.from("submissions").select("*, profiles(full_name)").eq("assignment_id",i).order("submitted_at",{ascending:!1}),y.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",i).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(s.error)throw s.error;return{quiz:e.data??[],written:s.data??[]}}async function Na(i){const{data:e,error:s}=await y.rpc("review_written_homework",{p_submission_id:i.submissionId,p_status:i.status,p_comment:i.comment});if(s)throw s;return e}async function Oa(i,e){const{error:s}=await y.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",i);if(s)throw s}async function js(i){if(!i.length)return[];const e=[];for(const s of i){const{data:a}=await y.storage.from("homework").createSignedUrl(s,3600);if(a?.signedUrl){const d=s.split("/");e.push({path:s,url:a.signedUrl,name:d[d.length-1]||"Файл"})}}return e}async function $t(i){const{data:e,error:s}=await y.rpc("send_teacher_message",{p_title:i.title,p_body:i.body,p_audience:i.audience,p_audience_ref:i.audienceRef,p_assignment_id:null});if(s)throw s;return(async()=>{try{let a=[];if(i.audience==="student"&&i.audienceRef)a=[i.audienceRef];else if(i.audience==="group"&&i.audienceRef){const{data:d}=await y.from("group_members").select("student_id").eq("group_id",i.audienceRef);a=(d??[]).map(n=>n.student_id)}a.length>0&&await y.functions.invoke("send-push",{body:{student_ids:a,title:i.title,body:i.body,data:{target:"notifications",audience:i.audience}}})}catch{}})(),Number(e??0)}async function Pa(i){const{data:e,error:s}=await y.from("messages").select("*").eq("sender_id",i).order("created_at",{ascending:!1}).limit(25);if(s)throw s;return e??[]}async function za(i){const{data:e,error:s}=await y.from("group_members").select("group_id, groups(*)").eq("student_id",i);if(s)throw s;const a=[];for(const c of e??[])c.groups&&!c.groups.archived_at&&a.push(c.groups);if(!a.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const d=a.map(c=>c.id),[n,l,o,u]=await Promise.all([y.from("assignments").select("*").in("group_id",d).order("created_at",{ascending:!1}),y.from("submissions").select("*").eq("student_id",i),y.from("written_subs").select("*").eq("student_id",i),y.from("assignment_refs").select("assignment_id, body")]),h=n.data??[],p={};for(const c of l.data??[])p[c.assignment_id]=c;const r={};for(const c of o.data??[])r[c.assignment_id]=c;const v={};for(const c of u.data??[])c.body&&(v[c.assignment_id]=c.body);return{groups:a,assignments:h,quizSubs:p,writtenSubs:r,refs:v}}async function Ha(i){const{error:e}=await y.rpc("leave_group",{p_group_id:i});if(e)throw e}async function Wa(i){const{data:e,error:s}=await y.rpc("get_homework_questions",{p_assignment_id:i});if(s)throw s;return e??[]}async function Ba(i,e,s){const{data:a,error:d}=await y.rpc("submit_homework_quiz",{p_assignment_id:i,p_score:Math.round(e),p_answers:s??[]});if(d)throw d;return a}async function Da(i,e,s){const a=Array.from(s).slice(0,10),d=[];for(let n=0;n<a.length;n++){const l=a[n],o=l.name.replace(/[^a-zA-Z0-9._-]/g,"_"),u=`${i}/${e}/${Date.now()}_${n+1}_${o}`,{error:h}=await y.storage.from("homework").upload(u,l,{upsert:!0,contentType:l.type||"image/jpeg"});if(h)throw h;d.push(u)}return d}async function Fa(i){const{data:e,error:s}=await y.rpc("submit_written_homework",{p_assignment_id:i.assignmentId,p_note:i.note,p_files:i.files});if(s)throw s;return e}async function Ua(i){const{data:e,error:s}=await y.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",i).order("message_id",{ascending:!1}).limit(30);if(s)throw s;const a=[];for(const d of e??[])d.messages&&a.push({message_id:d.message_id,read_at:d.read_at,title:d.messages.title,body:d.messages.body,audience_label:d.messages.audience_label,assignment_id:d.messages.assignment_id,created_at:d.messages.created_at});return a.sort((d,n)=>d.created_at<n.created_at?1:-1),a}async function vt(i){await y.rpc("mark_message_read",{p_message_id:i})}async function Ga(){await y.rpc("mark_all_messages_read")}const wt=[{id:"el:TL2AdQgi37ZHBi9kafrE",label:"Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)",gender:"m",sampleUrl:"./demo-el/mohammed_v4_r1.mp3"},{id:"el:BrKeRgI6Ivb2zWjD6qte",label:"Celil · ElevenLabs v4 (Ясир · классическая Фусха)",gender:"m",sampleUrl:"./demo-el/celil_v4_r1.mp3"},{id:"el:AaPQgKx5hTECmrEMhiZn",label:"Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)",gender:"m",sampleUrl:"./demo-el/mahmoud_v4_r1.mp3"},{id:"el:brtiSvnurnJNVsq4iW0N",label:"Farah · ElevenLabs v4 (Женский · Устаза Сальма)",gender:"f",sampleUrl:"./demo-el-f/farah_r7.mp3"},{id:"el:XqBsupHsDWDlQoYIcsuE",label:"Zagu · ElevenLabs v4 (Женский · Марьям)",gender:"f",sampleUrl:"./demo-el-f/zagu_r7.mp3"},{id:"el:AHbaqQt1RVWdzjGu18Q4",label:"Leen · ElevenLabs v4 (Женский · Амина)",gender:"f",sampleUrl:"./demo-el-f/leen_r7.mp3"},{id:"ar-SA-HamedNeural",label:"Хамед (Azure · Сауд. Аравия)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function ye(i){const{data:e}=await y.from("lessons").select("content_version").eq("id",i).maybeSingle();e&&await y.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",i)}async function Xt(i){const e=String(i.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),s=`human/${i.targetKind}/${e}.${i.ext}`,a=await y.storage.from("audio").upload(s,i.fileOrBlob,{contentType:i.contentType,upsert:!0});if(a.error)throw a.error;const d=`${y.storage.from("audio").getPublicUrl(s).data.publicUrl}?v=${Date.now()}`;if(i.targetKind==="w"){const{error:n}=await y.from("words").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="we"){const{error:n}=await y.from("word_examples").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="l"){const{error:n}=await y.from("dialog_lines").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="ex"){const{error:n}=await y.from("exercises").update({audio_url:d}).eq("id",Number(i.targetId));if(n)throw n}else if(i.targetKind==="source"){const{error:n}=await y.from("islamic_sources").update({audio_url:d}).eq("id",String(i.targetId));if(n)throw n}else if(i.targetKind==="alpha"&&i.lessonId&&i.alphaKey){const{data:n,error:l}=await y.from("lesson_sections").select("id, config").eq("lesson_id",i.lessonId).eq("kind","alphabet").maybeSingle();if(l)throw l;if(n){const o=n.config||{},u={...o.audio_map||{},[i.alphaKey]:d},{error:h}=await y.from("lesson_sections").update({config:{...o,audio_map:u}}).eq("id",n.id);if(h)throw h}}return i.lessonId&&await ye(i.lessonId),d}async function xt(i){const{data:e,error:s}=await y.functions.invoke("tts",{body:i});if(s)throw new Error(s.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function Zt(){const[i,e,s,a,d]=await Promise.all([y.from("levels").select("*").order("sort").order("number"),y.from("modules").select("*").order("sort").order("number"),y.from("chapters").select("*").order("sort").order("number"),y.from("lessons").select("*").order("sort").order("number"),y.from("characters").select("*").order("id")]);if(i.error)throw i.error;return{levels:i.data??[],modules:e.data??[],chapters:s.data??[],lessons:a.data??[],characters:d.data??[]}}async function Va(){const[i,e]=await Promise.all([y.from("islamic_sources").select("*").order("created_at",{ascending:!1}),y.from("content_source_links").select("*").order("id",{ascending:!1})]);if(i.error)throw i.error;return{sources:i.data??[],links:e.data??[]}}async function Ka(){const[i,e]=await Promise.all([y.from("languages").select("*").order("sort"),y.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(i.error)throw i.error;return{languages:i.data??[],translations:e.data??[]}}async function Qa(){const[i,e,s,a,d,n,l,o]=await Promise.all([y.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),y.from("levels").select("id",{count:"exact",head:!0}),y.from("modules").select("id",{count:"exact",head:!0}),y.from("chapters").select("id",{count:"exact",head:!0}),y.from("lessons").select("id",{count:"exact",head:!0}),y.from("words").select("id",{count:"exact",head:!0}),y.from("exercises").select("id",{count:"exact",head:!0}),y.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:i.data??[],counts:{levels:e.count??0,modules:s.count??0,chapters:a.count??0,lessons:d.count??0,words:n.count??0,exercises:l.count??0,verifiedSources:o.count??0}}}async function Ja(i,e){const{error:s}=await y.from("profiles").update({role:e}).eq("id",i);if(s)throw s}const Ya=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat"]),Xa=new Set(["listening","speaking","reading","writing","grammar_vocab"]),Za=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function ei(i){const e=i.replace(/\r\n/g,`
`).split(`
`).map(l=>l.trim()).filter(l=>l.length>0);if(e.length<2)return[];const s=e[0],a=s.split(";").length>s.split(",").length?";":",",d=l=>{const o=[];let u="",h=!1;for(let p=0;p<l.length;p++){const r=l[p];r==='"'?h&&l[p+1]==='"'?(u+='"',p++):h=!h:r===a&&!h?(o.push(u.trim()),u=""):u+=r}return o.push(u.trim()),o},n=d(s).map(l=>l.replace(/^\uFEFF/,"").trim());return e.slice(1).map(l=>{const o=d(l),u={};return n.forEach((h,p)=>{h&&(u[h]=o[p]??"")}),u})}function ti(i,e,s){let a=[];if(e==="json"){const l=JSON.parse(s);if(!Array.isArray(l))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");a=l}else if(a=ei(s),!a.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const d=a.map((l,o)=>{const u=[],h=o+1;if(i==="words"){const b=String(l.ar_vocalized??l.ar??"").trim(),_=String(l.ru??"").trim(),f=String(l.part_of_speech??"").trim()||null,x=String(l.gender??"").trim()||null;return b?/[\u0600-\u06FF]/.test(b)||u.push("Поле ar_vocalized не содержит арабских букв"):u.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),_||u.push("Отсутствует русский перевод (ru)"),f&&!Za.has(f)&&u.push(`Недопустимая часть речи: ${f}`),x&&x!=="m"&&x!=="f"&&u.push("Пол (gender) должен быть m, f или пустым"),{rowNum:h,valid:u.length===0,errors:u,summaryAr:b||"—",summaryRu:_||"—",normalized:{ar_vocalized:b,ru:_,transcription:String(l.transcription??"").trim()||null,part_of_speech:f,gender:x,plural_ar:String(l.plural_ar??"").trim()||null,root:String(l.root??"").trim()||null,grammar_notes:String(l.grammar_notes??"").trim()||null,tts_hint:String(l.tts_hint??"").trim()||null,status:l.status==="published"||l.status==="reviewed"?l.status:"published"}}}if(i==="dialog_lines"){const b=String(l.ar_vocalized??l.ar??"").trim(),_=String(l.ru??"").trim(),f=String(l.speaker_slot??"a").trim(),x=String(l.voice??"m").trim();return b||u.push("Отсутствует арабская реплика (ar_vocalized)"),_||u.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(f)||u.push("speaker_slot должен быть a, b, c или narrator"),x!=="m"&&x!=="f"&&u.push("voice должен быть m или f"),{rowNum:h,valid:u.length===0,errors:u,summaryAr:b||"—",summaryRu:_||"—",normalized:{speaker_slot:f,speaker_name_ar:String(l.speaker_name_ar??"").trim()||null,voice:x,ar_vocalized:b,ru:_,tts_hint:String(l.tts_hint??"").trim()||null,sort:Number(l.sort??h)}}}const p=String(l.type??"").trim(),r=String(l.skill??"grammar_vocab").trim(),v=String(l.prompt_ru??"").trim(),c=String(l.prompt_ar??"").trim()||null;let m={};if(Ya.has(p)||u.push(`Неизвестный тип упражнения: "${p}"`),Xa.has(r)||u.push(`Неизвестный навык (skill): "${r}"`),v||u.push("Отсутствует формулировка задания (prompt_ru)"),typeof l.payload=="object"&&l.payload!==null)m=l.payload;else if(typeof l.payload=="string"&&l.payload.trim())try{m=JSON.parse(l.payload)}catch{u.push("Поле payload содержит некорректный JSON")}else typeof l.options=="string"&&l.options.trim()&&(m={options:l.options.split("|").map(b=>b.trim()),correct:Number(l.correct??0)});return{rowNum:h,valid:u.length===0,errors:u,summaryAr:c||p,summaryRu:v||"—",normalized:{type:p,skill:r,prompt_ru:v,prompt_ar:c,payload:m,explanation:String(l.explanation??"").trim()||null,difficulty:Number(l.difficulty??1),status:"published",sort:Number(l.sort??h)}}}),n=d.filter(l=>l.valid).length;return{kind:i,total:d.length,validCount:n,errorCount:d.length-n,rows:d}}async function si(i,e,s){if(s.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const a=s.rows.map(l=>l.normalized);if(!a.length)return 0;if(s.kind==="words"){const{data:l,error:o}=await y.from("words").insert(a).select("id");if(o)throw o;const u=(l??[]).map((h,p)=>({lesson_id:i,word_id:h.id,is_new:!0,sort:p+1}));if(u.length){const{error:h}=await y.from("lesson_words").insert(u);if(h)throw h}return await ye(i),u.length}if(s.kind==="dialog_lines"){const l=a.map(u=>({...u,lesson_id:i,section_id:e})),{error:o}=await y.from("dialog_lines").insert(l);if(o)throw o;return await ye(i),l.length}const d=a.map(l=>({...l,lesson_id:i,section_id:e})),{error:n}=await y.from("exercises").insert(d);if(n)throw n;return await ye(i),d.length}function We(i){return i?i.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':i.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':i.includes("/el/")?'<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class ai{recorder=new Ss;clip=null;timerHandle=null;elapsedSec=0;open(e,s){this.close();const a=document.createElement("div");a.className="studio-backdrop",a.id="arabic-room-audio-studio";let d=e.defaultGender==="f"?"el:brtiSvnurnJNVsq4iW0N":"el:TL2AdQgi37ZHBi9kafrE",n="-12%",l=e.currentTtsHint??"",o="",u=!1;const h=()=>{a.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${t(e.label)}</b>
              ${We(e.currentAudioUrl)}
            </div>
            <button type="button" class="btn outline sm" id="studio-close">✕ Закрыть</button>
          </div>

          <div class="studio-ar-preview">
            <div class="ar" style="font-size:28px">${t(e.arText)}</div>
            ${e.currentAudioUrl?`<button type="button" class="btn outline sm" id="studio-play-current">
                     ${oe} <span>Прослушать текущую запись</span>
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
                      ${wt.map(m=>`<option value="${t(m.id)}" ${m.id===d?"selected":""}>${t(m.label)}</option>`).join("")}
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
      `,a.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),a.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&Z.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const p=a.querySelector("#studio-tts-hint");p?.addEventListener("input",()=>{l=p.value}),a.querySelector("#ins-ana")?.addEventListener("click",()=>{l=(l?l+" ":"")+"{ph:ˈʔa.na|أَنَا}",h()}),a.querySelector("#ins-break")?.addEventListener("click",()=>{l=l+"{br:240}",h()}),a.querySelector("#ins-clear")?.addEventListener("click",()=>{l="",h()});const r=a.querySelector("#studio-voice-sel");r?.addEventListener("change",()=>{d=r.value}),a.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const m=wt.find(b=>b.id===d);m&&Z.speakArabic("",m.gender,m.sampleUrl,!1)});const v=a.querySelector("#studio-rate-sel");v?.addEventListener("change",()=>{n=v.value}),a.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{o="Обработка и нормализация WAV…",h(),this.clip=await this.recorder.stop(),o="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(m){o=`Ошибка обработки записи: ${m.message}`}h();return}try{Z.stop(),await this.recorder.start(),this.elapsedSec=0,o="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,h()},1e3),h()}catch(m){o=`Не удалось получить доступ к микрофону: ${m.message}`,h()}}),a.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){u=!0,o="Загрузка живой записи WAV в Supabase Storage…",h();try{const m=await Xt({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=m,o="✓ Живая запись диктора сохранена и подключена к уроку!",u=!1,h(),s(m)}catch(m){u=!1,o=`Ошибка сохранения: ${m.message}`,h()}}});const c=a.querySelector("#studio-file-input");c?.addEventListener("change",async()=>{const m=c.files?.[0];if(m){u=!0,o=`Загрузка файла «${m.name}» в Supabase Storage…`,h();try{const b=(m.name.split(".").pop()||"mp3").toLowerCase(),_=await Xt({fileOrBlob:m,ext:b,contentType:m.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=_,o="✓ Аудиофайл успешно загружен и привязан к уроку!",u=!1,h(),s(_)}catch(b){u=!1,o=`Ошибка загрузки файла: ${b.message}`,h()}}}),a.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{u=!0,o="Генерация озвучки через облачный Azure Neural TTS…",h();try{const m=`${e.kind}:${e.id}`,b=await xt({item:m,tts_hint:l,voice_override:d,rate:n});if(b.errors.length)throw new Error(b.errors.join("; "));const _=b.urls[m];_&&(e.currentAudioUrl=_,e.currentTtsHint=l||null,Z.speakArabic(e.arText,e.defaultGender||"m",_,!1),s(_)),u=!1,o="✓ Новая озвучка сгенерирована и воспроизводится!",h()}catch(m){u=!1,o=`Ошибка синтеза TTS: ${m.message}`,h()}})};document.body.appendChild(a),h()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const Ae=new ai;class ii{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,s){const a=s.profile?.role;if(a!=="admin"&&a!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const d=a==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const n=await Zt();if(!this.selectedLessonId&&n.lessons.length>0){const o=n.lessons.find(u=>u.lesson_type==="standard")||n.lessons[0];this.selectedLessonId=o.id}const l=async()=>{const o=await Zt(),u=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",d],["sources","🕌 Исламские источники",d],["translations","🌍 Переводы",d],["import","📥 Массовый импорт (Dry-Run)",d],["stats","📊 Статистика и роли",d]];e.innerHTML=`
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
            ${u.filter(([,,p])=>p).map(([p,r])=>`<button type="button" class="ltab ${this.tab===p?"active":""}" data-admin-tab="${p}">${r}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>s.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>s.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>s.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(p=>{p.addEventListener("click",()=>{Z.stop(),this.tab=p.dataset.adminTab||"lesson_studio",this.flash=null,l()})});const h=e.querySelector("#admin-tab-slot");h&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(h,o,d,s,l):this.tab==="tree"?this.renderTreeTab(h,o,s,l):this.tab==="sources"?await this.renderSourcesTab(h,o.lessons,s.profile?.id||null,l):this.tab==="translations"?await this.renderTranslationsTab(h,l):this.tab==="import"?this.renderImportTab(h,o.lessons,s,l):this.tab==="stats"&&await this.renderStatsTab(h,s.profile?.id||"",o.levels,l))};await l()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${t(n.message)}</p></div>`}}async renderLessonStudioTab(e,s,a,d,n){if(!s.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const l=s.lessons.find(c=>c.id===this.selectedLessonId)||s.lessons[0];this.selectedLessonId=l.id,this.bundle=await qt(l,!0);const o=this.bundle,h=o.sections.find(c=>c.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${s.lessons.map(c=>`<option value="${c.id}" ${c.id===l.id?"selected":""}>[${c.status.toUpperCase()}] #${c.id} · ${t(c.title)}</option>`).join("")}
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
            ${wt.map(c=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${t(c.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${t(c.sampleUrl)}">${oe} Слушать</button>
              </div>
            `).join("")}
          </div>
        </details>
      </div>

      ${Object.keys(h).length>0?`
        <!-- Слоги и буквы Уровня 0 -->
        <section class="card" style="margin-bottom:16px">
          <h3 style="margin:0 0 8px">✍️ Буквы и краткие слоги Уровня 0 (нажмите 🎙, чтобы записать живым голосом устаза)</h3>
          <div class="row" style="gap:8px">
            ${Object.entries(h).map(([c,m])=>`
              <div class="row" style="gap:6px;padding:6px 10px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <button type="button" class="icon-btn" data-quick-play="${t(m)}" title="Слушать">${oe}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${t(c)}</span>
                ${m.includes("/human/")?'<span class="badge ok">🎙</span>':""}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${t(c)}" data-alpha-url="${t(m)}">🎙</button>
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
          ${o.lines.map(c=>`
            <div class="admin-item-row">
              <div style="flex:1;min-width:260px">
                <div class="row" style="gap:8px;margin-bottom:4px">
                  <span class="badge">Реплика #${c.sort} · ${c.voice==="f"?"Жен.":"Муж."}</span>
                  ${We(c.audio_url)}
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
                    ${o.sections.filter(c=>c.kind==="dialog"||c.kind==="text").map(c=>`<option value="${c.id}">${t(c.title)}</option>`).join("")}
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
        <h3 style="margin:0 0 10px">🔤 Словарь урока (${o.words.length} слов)</h3>
        <div class="list-stack">
          ${o.words.map(c=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:8px;margin-bottom:2px">
                  ${c.part_of_speech?`<span class="badge">${t(Lt(c.part_of_speech))}</span>`:""}
                  ${c.root?`<span class="badge ar">${t(c.root)}</span>`:""}
                  ${We(c.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${t(c.ar_vocalized)}</span>
                  <span>— <b>${t(c.ru)}</b></span>
                  ${c.transcription?`<span class="small muted">[${t(c.transcription)}]</span>`:""}
                </div>
                ${c.examples.length?`<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${c.examples.map(m=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${t(m.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${m.id}" data-we-ar="${t(m.ar_vocalized)}" data-we-url="${t(m.audio_url||"")}">🎙 пример</button>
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
        <h3 style="margin:0 0 10px">🧩 Упражнения урока (${o.exercises.length})</h3>
        <div class="list-stack">
          ${o.exercises.map(c=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:6px;margin-bottom:2px">
                  <span class="badge">${t(c.type)} · ${t(c.skill)}</span>
                  ${c.audio_url?We(c.audio_url):""}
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
    `;const p=e.querySelector("#adm-lesson-picker");p?.addEventListener("change",()=>{this.selectedLessonId=Number(p.value),n()});const r=e.querySelector("#adm-lesson-status");r?.addEventListener("change",async()=>{const c=r.value,{error:m}=await y.from("lessons").update({status:c}).eq("id",l.id);m?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${m.message}`:(this.flash=`Статус урока обновлён на «${c}».`,await d.onCurriculumChanged()),n()});const v=async c=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await n();try{const m=await xt({lesson_id:l.id,force:c});this.flash=m.errors.length?`Озвучено: ${m.done}, ошибки: ${m.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${m.done}!`,await d.onCurriculumChanged()}catch(m){this.flash=`Ошибка пакетной озвучки: ${m.message}`}await n()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>v(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>v(!0)),e.querySelectorAll("[data-audition-url]").forEach(c=>{c.addEventListener("click",()=>{Z.speakArabic("","m",c.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(c=>{c.addEventListener("click",()=>{Z.speakArabic("","m",c.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(c=>{c.addEventListener("click",()=>{const m=c.dataset.openAlphaStudio||"",b=c.dataset.alphaUrl||null;Ae.open({kind:"alpha",id:`l${l.id}_${m}`,label:`Буква / слог «${m}»`,arText:m,currentAudioUrl:b,lessonId:l.id,alphaKey:m},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-play-line]").forEach(c=>{c.addEventListener("click",()=>{const m=o.lines.find(b=>b.id===Number(c.dataset.playLine));m&&Z.speakArabic(m.ar_vocalized,m.voice,m.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(c=>{c.addEventListener("click",()=>{const m=o.lines.find(b=>b.id===Number(c.dataset.studioLine));m&&Ae.open({kind:"l",id:m.id,label:`Реплика #${m.sort}`,arText:m.ar_vocalized,currentAudioUrl:m.audio_url,currentTtsHint:m.tts_hint,defaultGender:m.voice,lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-del-line]").forEach(c=>{c.addEventListener("click",async()=>{const m=Number(c.dataset.delLine);await y.from("dialog_lines").delete().eq("id",m),await ye(l.id),this.flash="Реплика удалена.",n()})}),e.querySelectorAll("[data-play-word]").forEach(c=>{c.addEventListener("click",()=>{const m=o.words.find(b=>b.id===Number(c.dataset.playWord));m&&Z.speakArabic(m.ar_vocalized,"m",m.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(c=>{c.addEventListener("click",()=>{const m=o.words.find(b=>b.id===Number(c.dataset.studioWord));m&&Ae.open({kind:"w",id:m.id,label:`Слово «${m.ru}»`,arText:m.ar_vocalized,currentAudioUrl:m.audio_url,currentTtsHint:m.tts_hint,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-we]").forEach(c=>{c.addEventListener("click",()=>{const m=Number(c.dataset.studioWe),b=c.dataset.weAr||"",_=c.dataset.weUrl||null;Ae.open({kind:"we",id:m,label:"Пример к слову",arText:b,currentAudioUrl:_,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-ex]").forEach(c=>{c.addEventListener("click",()=>{const m=o.exercises.find(_=>_.id===Number(c.dataset.studioEx));if(!m)return;const b=String(m.payload?.tts_text||m.prompt_ar||"");Ae.open({kind:"ex",id:m.id,label:`Упражнение #${m.sort}`,arText:b||m.prompt_ru,currentAudioUrl:m.audio_url,currentTtsHint:typeof m.payload?.tts_text=="string"?m.payload.tts_text:null,defaultGender:"m",lessonId:l.id},async()=>{await d.onCurriculumChanged(),n()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async c=>{c.preventDefault();const m=new FormData(c.currentTarget),b=(o.lines[o.lines.length-1]?.sort??0)+1,{error:_}=await y.from("dialog_lines").insert({lesson_id:l.id,section_id:m.get("section_id")?Number(m.get("section_id")):null,character_id:m.get("character_id")?Number(m.get("character_id")):null,speaker_slot:String(m.get("speaker_slot")||"a"),voice:String(m.get("voice")||"m"),ar_vocalized:String(m.get("ar_vocalized")||"").trim(),ru:String(m.get("ru")||"").trim(),tts_hint:String(m.get("tts_hint")||"").trim()||null,sort:b});this.flash=_?`Ошибка: ${_.message}`:"✓ Реплика добавлена в урок!",_||await ye(l.id),n()}),e.querySelector("#form-add-word")?.addEventListener("submit",async c=>{c.preventDefault();const m=new FormData(c.currentTarget),{data:b,error:_}=await y.from("words").insert({ar_vocalized:String(m.get("ar_vocalized")||"").trim(),ru:String(m.get("ru")||"").trim(),transcription:String(m.get("transcription")||"").trim()||null,root:String(m.get("root")||"").trim()||null,plural_ar:String(m.get("plural_ar")||"").trim()||null,part_of_speech:String(m.get("part_of_speech")||"noun"),gender:String(m.get("gender")||"")||null,grammar_notes:String(m.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(_||!b){this.flash=`Ошибка сохранения слова: ${_?.message||""}`,n();return}await y.from("lesson_words").insert({lesson_id:l.id,word_id:b.id,is_new:!0,sort:o.words.length+1}),await ye(l.id),this.flash="✓ Слово добавлено в словарь урока!",n()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async c=>{c.preventDefault();const m=new FormData(c.currentTarget),b=String(m.get("options_pipe")||"").split("|").map(A=>A.trim()).filter(Boolean),_=String(m.get("type")||"ar2ru"),f=String(m.get("prompt_ar")||"").trim()||null,x={options:b,correct:0};_==="listen_pick"&&f&&(x.tts_text=f);const{error:k}=await y.from("exercises").insert({lesson_id:l.id,type:_,skill:String(m.get("skill")||"grammar_vocab"),prompt_ru:String(m.get("prompt_ru")||"").trim(),prompt_ar:_==="listen_pick"?null:f,payload:x,explanation:String(m.get("explanation")||"").trim()||null,status:"published",sort:o.exercises.length+1});this.flash=k?`Ошибка: ${k.message}`:"✓ Упражнение создано!",k||await ye(l.id),n()})}renderTreeTab(e,s,a,d){e.innerHTML=`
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
          ${s.levels.map(n=>{const l=s.modules.filter(o=>o.level_id===n.id);return`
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
                  ${l.map(o=>{const u=s.chapters.filter(h=>h.module_id===o.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${t(o.title)} <span class="badge">${o.status}</span></div>
                          ${u.map(h=>{const p=s.lessons.filter(r=>r.chapter_id===h.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${t(h.title)}:</span>
                                  ${p.map(r=>`<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${r.id}">
                                           ${t(r.title)} [${r.status}]
                                         </button>`).join("")}
                                </div>
                              `}).join("")}
                        </div>
                      `}).join("")}
                </div>
              `}).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-lv-status]").forEach(n=>{n.addEventListener("change",async()=>{const l=n.value,o=n.dataset.lvTitle||"Уровень";await y.from("levels").update({status:l}).eq("id",Number(n.dataset.lvStatus)),navigator.serviceWorker?.controller?.postMessage("clear-api"),this.flash=l==="published"?`✓ «${o}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`:`✓ «${o}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`,await a.onCurriculumChanged(),d()})}),e.querySelectorAll("[data-jump-lesson]").forEach(n=>{n.addEventListener("click",()=>{this.selectedLessonId=Number(n.dataset.jumpLesson),this.tab="lesson_studio",d()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),o=Number(l.get("number")||1),{error:u}=await y.from("modules").insert({level_id:Number(l.get("level_id")),number:o,title:String(l.get("title")||"").trim(),title_ar:String(l.get("title_ar")||"").trim()||null,status:String(l.get("status")||"draft"),sort:o});this.flash=u?`Ошибка: ${u.message}`:"✓ Модуль создан!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),o=Number(l.get("number")||1),{error:u}=await y.from("chapters").insert({module_id:Number(l.get("module_id")),number:o,title:String(l.get("title")||"").trim(),theme:String(l.get("theme")||"").trim()||null,status:String(l.get("status")||"draft"),sort:o});this.flash=u?`Ошибка: ${u.message}`:"✓ Глава создана!",await a.onCurriculumChanged(),d()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),o=Number(l.get("number")||1),u=String(l.get("lesson_type")||"standard"),{data:h,error:p}=await y.from("lessons").insert({chapter_id:Number(l.get("chapter_id")),number:o,title:String(l.get("title")||"").trim(),title_ar:String(l.get("title_ar")||"").trim()||null,lesson_type:u,status:"draft",sort:o}).select("id").single();if(p||!h){this.flash=`Ошибка: ${p?.message||""}`,d();return}await y.from("lesson_sections").insert([{lesson_id:h.id,kind:u==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:h.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:h.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:h.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:h.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=h.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await a.onCurriculumChanged(),d()})}async renderSourcesTab(e,s,a,d){const{sources:n,links:l}=await Va();e.innerHTML=`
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
        ${n.map(o=>{const u=l.filter(p=>p.source_id===o.id).map(p=>s.find(r=>r.id===p.lesson_id)?.title||`Урок #${p.lesson_id}`),h=o.source_type==="quran"&&o.surah_number&&o.ayah_from?`${String(o.surah_number).padStart(3,"0")}${String(o.ayah_from).padStart(3,"0")}`:null;return`
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${o.verification_status==="verified"?"ok":"warn"}">
                      ${o.verification_status==="verified"?"✓ Проверено редактором":o.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${t(o.source_type)}</span>
                    ${We(o.audio_url)}
                  </div>
                  <div class="row">
                    ${o.audio_url?`<button type="button" class="icon-btn" data-play-src="${t(o.audio_url)}">${oe}</button>`:""}
                    ${h?`<button type="button" class="btn outline sm" data-mirror-husary="${t(o.id)}" data-ayah-code="${h}">
                             🕌 Загрузить чтение аль-Хусари (${h})
                           </button>`:""}
                    <button type="button" class="btn gold sm" data-studio-src="${t(o.id)}">🎙 Загрузить запись</button>
                  </div>
                </div>

                <h3 style="margin:8px 0 4px">${t(o.title)}</h3>
                <div class="ar" style="font-size:24px;margin:6px 0">${t(o.ar_text)}</div>
                <div class="small">«${t(o.ru_translation)}»</div>
                <div class="small muted" style="margin-top:6px">
                  ${o.source_type==="quran"?`Сура ${o.surah_number} «${t(o.surah_name_ru||"")}», аят ${o.ayah_from}`:`Сборник: ${t(o.collection_name||"—")} № ${t(o.hadith_number||"—")} (${t(o.authenticity_grade||"—")})`}
                  ${u.length?` · Привязан к: <b>${t(u.join(", "))}</b>`:""}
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
    `,e.querySelectorAll("[data-play-src]").forEach(o=>{o.addEventListener("click",()=>{Z.speakArabic("","m",o.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(o=>{o.addEventListener("click",async()=>{const u=o.dataset.mirrorHusary||"",h=o.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${h}) в наш Supabase Storage…`,await d();try{const p=await xt({quran_sources:[{source_id:u,ayah_code:h}]});this.flash=p.errors.length?`Ошибка загрузки: ${p.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${h}) сохранена в Supabase Storage!`}catch(p){this.flash=`Ошибка: ${p.message}`}await d()})}),e.querySelectorAll("[data-studio-src]").forEach(o=>{o.addEventListener("click",()=>{const u=n.find(h=>h.id===o.dataset.studioSrc);u&&Ae.open({kind:"source",id:u.id,label:u.title,arText:u.ar_text,currentAudioUrl:u.audio_url,disableAiTts:u.source_type==="quran"},()=>d())})}),e.querySelectorAll("[data-verify-form]").forEach(o=>{o.addEventListener("submit",async u=>{u.preventDefault();const h=o.dataset.verifyForm||"",p=new FormData(o),{error:r}=await y.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:a,reviewed_at:new Date().toISOString(),reviewer_notes:String(p.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",h);this.flash=r?`Ошибка верификации: ${r.message}`:"✓ Источник верифицирован и разрешён к публикации!",d()})}),e.querySelectorAll("[data-set-draft]").forEach(o=>{o.addEventListener("click",async()=>{const u=o.dataset.setDraft||"",{error:h}=await y.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",u);this.flash=h?`Ошибка: ${h.message}`:"Источник переведён в статус Draft.",d()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async o=>{o.preventDefault();const u=new FormData(o.currentTarget),p={source_type:String(u.get("source_type")||"quran"),title:String(u.get("title")||"").trim(),ar_text:String(u.get("ar_text")||"").trim(),ru_translation:String(u.get("ru_translation")||"").trim(),surah_number:u.get("surah_number")?Number(u.get("surah_number")):null,surah_name_ru:String(u.get("surah_name_ru")||"").trim()||null,ayah_from:u.get("ayah_from")?Number(u.get("ayah_from")):null,ayah_to:u.get("ayah_from")?Number(u.get("ayah_from")):null,collection_name:String(u.get("collection_name")||"").trim()||null,hadith_number:String(u.get("hadith_number")||"").trim()||null,authenticity_grade:String(u.get("authenticity_grade")||"")||null,bibliography_ref:String(u.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:r,error:v}=await y.from("islamic_sources").insert(p).select("id").single();if(v||!r){this.flash=`Ошибка сохранения источника: ${v?.message||""}`,d();return}const c=Number(u.get("lesson_id")||0);c>0&&await y.from("content_source_links").insert({source_id:r.id,lesson_id:c,target_type:"lesson",target_id:c}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",d()})}async renderTranslationsTab(e,s){const{languages:a,translations:d}=await Ka();e.innerHTML=`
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
    `,e.querySelectorAll("[data-toggle-lang]").forEach(n=>{n.addEventListener("change",async()=>{await y.from("languages").update({is_active:n.checked}).eq("code",n.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",s()})}),e.querySelectorAll("[data-tr-entity]").forEach(n=>{n.addEventListener("change",async()=>{await y.from("translations").update({status:n.value,updated_at:new Date().toISOString()}).eq("entity_type",n.dataset.trEntity||"").eq("entity_id",n.dataset.trId||"").eq("field",n.dataset.trField||"").eq("lang",n.dataset.trLang||""),this.flash="Статус перевода обновлён.",s()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async n=>{n.preventDefault();const l=new FormData(n.currentTarget),{error:o}=await y.from("translations").upsert({lang:String(l.get("lang")),entity_type:String(l.get("entity_type")),entity_id:String(l.get("entity_id")).trim(),field:String(l.get("field")).trim(),text:String(l.get("text")).trim(),status:String(l.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=o?`Ошибка: ${o.message}`:"✓ Перевод сохранён!",s()})}renderImportTab(e,s,a,d){const n=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),l=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
              ${s.map(v=>`<option value="${v.id}" ${v.id===this.selectedLessonId?"selected":""}>#${v.id} · ${t(v.title)}</option>`).join("")}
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
                ${this.dryRunReport.rows.map(v=>`
                  <tr>
                    <td>${v.rowNum}</td>
                    <td>${v.valid?'<span class="badge ok">✓ OK</span>':'<span class="badge" style="color:var(--danger)">✕ Ошибка</span>'}</td>
                    <td class="ar" style="font-size:20px">${t(v.summaryAr)}</td>
                    <td>${t(v.summaryRu)}</td>
                    <td class="small" style="color:var(--danger)">${t(v.errors.join("; "))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `:""}
    `;const o=e.querySelector("#imp-lesson"),u=e.querySelector("#imp-kind"),h=e.querySelector("#imp-format"),p=e.querySelector("#imp-textarea");o?.addEventListener("change",()=>{this.selectedLessonId=Number(o.value)}),u?.addEventListener("change",()=>{this.importKind=u.value,this.dryRunReport=null,d()}),h?.addEventListener("change",()=>{this.importFormat=h.value,this.dryRunReport=null,d()}),p?.addEventListener("input",()=>{this.importRawText=p.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?l:n,this.dryRunReport=null,d()});const r=e.querySelector("#imp-file");r?.addEventListener("change",async()=>{const v=r.files?.[0];v&&(this.importFormat=v.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await v.text(),this.dryRunReport=null,d())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=ti(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(v){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${v.message}`}d()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const v=await si(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${v}!`,this.dryRunReport=null,await a.onCurriculumChanged()}catch(v){this.flash=`Ошибка записи в БД: ${v.message}`}d()}})}async renderStatsTab(e,s,a,d){const{profiles:n,counts:l}=await Qa(),o=a.filter(u=>u.status==="published").sort((u,h)=>u.number-h.number);e.innerHTML=`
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
                <b>${t(u.full_name||"Без имени")}</b>
                <div class="small muted">ID: ${t(u.id.slice(0,8))}… · XP: ${u.xp} · Серия: ${u.streak} дн.</div>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap">
                <select class="admin-select" data-level-user="${t(u.id)}" data-level-uname="${t(u.full_name||"Ученик")}" style="width:auto">
                  ${o.map(h=>`<option value="${h.id}" ${h.id===u.current_level_id?"selected":""}>${t(h.title)}</option>`).join("")}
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
    `,e.querySelectorAll("[data-level-user]").forEach(u=>{u.addEventListener("change",async()=>{const h=u.dataset.levelUser||"",p=u.dataset.levelUname||"Ученик",r=Number(u.value||0),v=o.find(c=>c.id===r)?.title||"выбранный уровень";if(!(!h||!r)){if(!window.confirm(`Перевести пользователя «${p}» на «${v}»?`)){d();return}try{await Rs(h,r),this.flash=`✓ Пользователь «${p}» переведён на «${v}».`}catch(c){this.flash=`Ошибка изменения уровня: ${c.message}`}d()}})}),e.querySelectorAll("[data-role-user]").forEach(u=>{u.addEventListener("change",async()=>{try{await Ja(u.dataset.roleUser||"",u.value),this.flash="Роль пользователя успешно обновлена."}catch(h){this.flash=`Ошибка изменения роли: ${h.message}`}d()})})}}const ni=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],li=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function gt(i){const e=[...i];for(let s=e.length-1;s>0;s--){const a=Math.floor(Math.random()*(s+1));[e[s],e[a]]=[e[a],e[s]]}return e}function Pe(i){return/[\u0600-\u06FF]/.test(i)}function ri(i){const e=W.prefs.lang,s={ar2ru:"ex_type_ar2ru",ru2ar:"ex_type_ru2ar",listen_pick:"ex_type_listen",build_sentence:"ex_type_build",fill_blank:"ex_type_fill",compose_sentence:"ex_type_compose",matching:"ex_type_match",grammar_choice:"ex_type_grammar",dialog_comprehension:"ex_type_dlg_comp",reading_comprehension:"ex_type_read_comp",translate_sentence:"ex_type_translate",writing_prompt:"ex_type_writing",pronunciation_repeat:"ex_type_pron"};return s[i]?E(e,s[i]):i}class Fe{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;tilesPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,s){const a=s.exercises;if(!a.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(a[0],s.finalCheckMode);const d=()=>{if(this.index>=a.length){this.renderSummary(e,a.length,s,()=>{this.mount(e,s)});return}const n=a[this.index],l=Math.round(this.index/a.length*100),o=s.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${o?t(E(W.prefs.lang,"ex_final_badge")):t(ri(n.type))}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} / ${a.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${l}%"></i></div>

          <h3 class="ex-prompt">${t(n.prompt_ru)}</h3>

          ${this.renderPromptStimulus(n,s)}
          ${this.renderInteractiveArea(n,s)}
          ${this.renderFeedbackAndActions(n,s,a.length)}
        </div>
      `,this.bindEvents(e,n,s,d),this.answered!==null&&window.requestAnimationFrame(()=>{e.querySelector("#ex-next")?.scrollIntoView({behavior:"smooth",block:"nearest"})})};d()}prepareQuestion(e,s){this.answered=null,this.lastExpected="",this.selectedOption=null,this.tilesPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const a=e.payload;if(e.type==="build_sentence"||e.type==="compose_sentence"){const d=a.target_tokens||[],n=a.distractors||[];this.tilesPool=gt([...d,...n])}else if(e.type==="dictation"){const d=a.tiles||[];this.tilesPool=s?[]:gt(d)}else if(e.type==="matching"){const d=a.pairs||[];this.matchRightPool=gt(d.map(n=>n.right))}if(e.type==="listen_pick"||e.type==="dictation"){const d=String(a.tts_text||e.prompt_ar||"");(d||e.audio_url)&&window.setTimeout(()=>{Z.speakArabic(d,"m",e.audio_url)},220)}}renderPromptStimulus(e,s){const a=n=>E(W.prefs.lang,n),d=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const n=String(d.tts_text||e.prompt_ar||"");return`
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
          ${n.map((o,u)=>{let h="opt-btn";this.selectedOption===u&&(h+=" selected"),d&&!s.finalCheckMode&&(u===l?h+=" correct":u===this.selectedOption&&(h+=" wrong"));const p=Pe(o)?`<span class="ar" style="font-size:22px">${t(ie(o,s.harakatMode))}</span>`:t(o);return`<button type="button" class="${h}" data-opt="${u}" ${d?"disabled":""}>${p}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((n,l)=>`<button type="button" class="word-tile active" data-unpick="${l}" ${d?"disabled":""}>${t(ie(this.tilesPool[n],s.harakatMode))}</button>`).join(""):`<span class="small muted" dir="ltr">${t(E(W.prefs.lang,"ex_tap_order"))}</span>`}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((n,l)=>{const o=this.builtIndices.includes(l);return`<button type="button" class="word-tile ${o?"used":""}" data-pick-tile="${l}" ${o||d?"disabled":""}>${t(ie(n,s.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const n=a.pairs||[],l=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${n.map((o,u)=>{const h=this.matchedPairs.has(u);return`
                  <button type="button" class="match-item ${this.matchLeftPick===u?"active":""} ${h?"matched":""}" data-match-left="${u}" ${d?"disabled":""}>
                    ${Pe(o.left)?`<span class="ar" style="font-size:21px">${t(o.left)}</span>`:t(o.left)}
                    ${h?`<span class="match-tag">#${u+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((o,u)=>{let h=null;for(const[p,r]of this.matchedPairs.entries())r===u&&(h=p+1);return`
                  <button type="button" class="match-item ${l.has(u)?"matched":""}" data-match-right="${u}" ${d?"disabled":""}>
                    ${h?`<span class="match-tag">#${h}</span>`:""}
                    ${Pe(o)?`<span class="ar" style="font-size:21px">${t(o)}</span>`:t(o)}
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
            <summary class="small muted" style="cursor:pointer;user-select:none">${t(E(W.prefs.lang,"ex_kbd"))}</summary>
            <div class="ar-kbd" dir="rtl">
              ${ni.map(l=>`<button type="button" class="kbd-key ar" data-kbd="${l}" ${d?"disabled":""}>${l}</button>`).join("")}
              ${li.map(l=>`<button type="button" class="kbd-key ar" title="${t(l.title)}" data-kbd="${l.char}" ${d?"disabled":""}>${l.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${d?"disabled":""}>${t(E(W.prefs.lang,"ex_space"))}</button>
              <button type="button" class="kbd-key" data-kbd="BACK" ${d?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" data-kbd="CLEAR" ${d?"disabled":""}>${t(E(W.prefs.lang,"ex_clear"))}</button>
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
      `}return""}renderFeedbackAndActions(e,s,a){const d=l=>E(W.prefs.lang,l),n=this.canSubmitCurrent(e);return this.answered===null?`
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
    `}canSubmitCurrent(e){const s=e.payload;if(Array.isArray(s.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const a=s.pairs||[];return this.matchedPairs.size===a.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const s=e.payload;let a=!1,d="",n="";if(Array.isArray(s.options)){const l=s.options,o=Number(s.correct??0);d=this.selectedOption!==null?l[this.selectedOption]:"—",n=l[o]??"",a=this.selectedOption===o}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const l=(s.target_tokens||[]).join(" ");d=this.builtIndices.map(o=>this.tilesPool[o]).join(" "),n=l,a=Ie(d)===Ie(l)}else if(e.type==="matching"){const l=s.pairs||[];a=l.every((o,u)=>{const h=this.matchedPairs.get(u);return h!==void 0&&this.matchRightPool[h]===o.right}),d=a?"Все пары верны":"Допущена ошибка в сопоставлении пар",n=l.map(o=>`${o.left} → ${o.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const l=s.accepted||[];d=this.textAnswer.trim(),n=l[0]||"";const o=Ie(d);a=l.some(u=>Ie(u)===o)}else if(e.type==="writing_prompt"){const l=Number(s.min_words||2),o=s.required_any||[];d=this.textAnswer.trim(),n=String(s.sample_answer||"");const u=Ie(d),h=u.split(" ").filter(Boolean).length,p=o.length===0||o.some(r=>u.includes(Ie(r)));a=h>=l&&p}else e.type==="pronunciation_repeat"&&(a=!0);this.answered=a,this.lastExpected=n,a?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:d,expected:n,explanation:e.explanation})}bindEvents(e,s,a,d){e.querySelectorAll("[data-play-stimulus]").forEach(h=>{h.addEventListener("click",()=>{Z.speakArabic(h.dataset.playStimulus||"","m",s.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(h=>{h.addEventListener("click",()=>{this.selectedOption=Number(h.dataset.opt),d()})}),e.querySelectorAll("[data-pick-tile]").forEach(h=>{h.addEventListener("click",()=>{this.builtIndices.push(Number(h.dataset.pickTile)),d()})}),e.querySelectorAll("[data-unpick]").forEach(h=>{h.addEventListener("click",()=>{this.builtIndices.splice(Number(h.dataset.unpick),1),d()})}),e.querySelectorAll("[data-match-left]").forEach(h=>{h.addEventListener("click",()=>{const p=Number(h.dataset.matchLeft);this.matchedPairs.has(p)?this.matchedPairs.delete(p):this.matchLeftPick=p,d()})}),e.querySelectorAll("[data-match-right]").forEach(h=>{h.addEventListener("click",()=>{const p=Number(h.dataset.matchRight);if(this.matchLeftPick!==null){for(const[r,v]of this.matchedPairs.entries())v===p&&this.matchedPairs.delete(r);this.matchedPairs.set(this.matchLeftPick,p),this.matchLeftPick=null,d()}})});const n=e.querySelector("#ar-input"),l=e.querySelector("#ar-kbd-details");l&&l.addEventListener("toggle",()=>{this.keyboardOpen=l.open});const o=(h,p)=>{if(this.textAnswer=h,n){n.value=h;const v=p??h.length;n.focus();try{n.setSelectionRange(v,v)}catch{}}const r=e.querySelector("#ex-submit");r&&(r.disabled=!this.canSubmitCurrent(s))};n&&n.addEventListener("input",()=>{this.textAnswer=n.value;const h=e.querySelector("#ex-submit");h&&(h.disabled=!this.canSubmitCurrent(s))}),e.querySelectorAll("[data-insert-word]").forEach(h=>{h.addEventListener("mousedown",p=>p.preventDefault()),h.addEventListener("click",()=>{const p=(h.dataset.insertWord||"").trim();if(!p)return;const r=n?n.value:this.textAnswer,v=n?n.selectionStart??r.length:r.length,c=n?n.selectionEnd??r.length:r.length,m=r.slice(0,v),b=r.slice(c),_=m.length>0&&!/\s$/.test(m),f=b.length===0||!/^\s/.test(b),x=`${_?" ":""}${p}${f?" ":""}`,k=m+x+b;o(k,m.length+x.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(h=>{h.addEventListener("mousedown",p=>p.preventDefault()),h.addEventListener("click",()=>{const p=h.dataset.insertSyllable||"";if(!p)return;const r=n?n.value:this.textAnswer,v=n?n.selectionStart??r.length:r.length,c=n?n.selectionEnd??r.length:r.length,m=r.slice(0,v),b=r.slice(c),_=m+p+b;o(_,m.length+p.length)})}),e.querySelectorAll("[data-kbd]").forEach(h=>{h.addEventListener("mousedown",p=>p.preventDefault()),h.addEventListener("click",()=>{const p=h.dataset.kbd||"",r=n?n.value:this.textAnswer,v=n?n.selectionStart??r.length:r.length,c=n?n.selectionEnd??r.length:r.length;if(p==="CLEAR"){o("",0);return}if(p==="BACK"){if(v!==c){const f=r.slice(0,v)+r.slice(c);o(f,v)}else if(v>0){const f=Array.from(r.slice(0,v));f.pop();const x=f.join("");o(x+r.slice(c),x.length)}return}const m=r.slice(0,v),b=r.slice(c),_=m+p+b;o(_,m.length+p.length)})});const u=e.querySelector("#rec-toggle");u&&u.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{const h=await navigator.mediaDevices.getUserMedia({audio:!0}),p=new MediaRecorder(h),r=[];p.ondataavailable=v=>r.push(v.data),p.onstop=()=>{h.getTracks().forEach(c=>c.stop());const v=new Blob(r,{type:p.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(v),d()},this.mediaRecorder=p,p.start(),u.textContent="■ Остановить запись"}catch{u.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(s),a.finalCheckMode&&(this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],!0)),d()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],a.finalCheckMode),d(),window.requestAnimationFrame(()=>{e.scrollIntoView({behavior:"smooth",block:"nearest"})})})}renderSummary(e,s,a,d){const n=s>0?Math.round(this.correctCount/s*100):100,l=n>=90;a.onComplete&&a.onComplete(n,this.mistakes);const o=W.prefs.lang,u=h=>E(o,h);e.innerHTML=`
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${l?"ok":"warn"}">
          ${t(a.finalCheckMode?u(l?"ex_golden_badge":"ex_check_done_badge"):u("ex_practice_done_badge"))}
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${n}%</div>
        <p class="muted" style="margin:0 0 16px">
          ${t(u("ex_correct_of").replace("{ok}",String(this.correctCount)).replace("{tot}",String(s)))}
          ${a.finalCheckMode&&!l?` ${t(u("ex_golden_hint"))}`:""}
        </p>
        <div class="row" style="justify-content:center">
          <button type="button" class="btn" id="ex-restart">${t(u("srs_train_again"))}</button>
        </div>
      </div>

      ${this.mistakes.length?`
        <h3 style="margin:22px 0 10px">${t(u("ex_mistakes_title").replace("{n}",String(this.mistakes.length)))}</h3>
        <div class="list-stack">
          ${this.mistakes.map(h=>`
            <div class="card">
              <div style="font-weight:700;margin-bottom:6px">${t(h.prompt)}</div>
              <div class="small muted">${t(u("ex_your_answer"))}: <span style="color:var(--danger)">${t(h.yours)}</span></div>
              <div class="small">${t(u("ex_correct_answer"))}: <b class="${Pe(h.expected)?"ar":""}">${t(h.expected)}</b></div>
              ${h.explanation?`<div class="small muted" style="margin-top:6px">${t(h.explanation)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",d)}}const es='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',ts='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',ss='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',as='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',is='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',oi='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',Ns='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',Os='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',di='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',ci='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',ui='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',pi='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',mi='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',pe='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',kt='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function ns(i){const e=W.prefs.lang;return i==="placement"?E(e,"ex_scope_placement"):i==="chapter"?E(e,"ex_scope_chapter"):i==="module"?E(e,"ex_scope_module"):i==="level"?E(e,"ex_scope_level"):E(e,"ex_scope_custom")}async function ls(i){const[e,s,a,d,n]=await Promise.all([y.from("exams").select("*").order("created_at",{ascending:!0}),y.from("levels").select("*").order("number"),y.from("modules").select("id, level_id, status"),y.from("chapters").select("id, module_id, status"),i?y.from("exam_attempts").select("*").eq("student_id",i).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(e.error)throw e.error;const l=(s.data??[]).filter(m=>m.status==="published"),o=new Set(l.map(m=>m.id)),u=new Set((a.data??[]).filter(m=>m.status==="published"&&o.has(m.level_id)).map(m=>m.id)),h=new Set((d.data??[]).filter(m=>m.status==="published"&&u.has(m.module_id)).map(m=>m.id)),p=(e.data??[]).filter(m=>m.status==="published"&&(m.level_id===null||o.has(m.level_id))&&(m.module_id===null||u.has(m.module_id))&&(m.chapter_id===null||h.has(m.chapter_id))),r=W.prefs.lang;let v=p,c=l;if(r!=="ru"&&(p.length>0||l.length>0)){const m=[...p.map(_=>_.id),...l.map(_=>String(_.id))],{data:b}=await y.from("translations").select("entity_type, entity_id, field, text").eq("lang",r).eq("status","published").in("entity_type",["exam","level"]).in("entity_id",m);if(b?.length){const _=new Map;for(const f of b)f.text&&_.set(`${f.entity_type}:${f.entity_id}:${f.field}`,f.text);v=p.map(f=>({...f,title:_.get(`exam:${f.id}:title`)??f.title})),c=l.map(f=>({...f,title:_.get(`level:${f.id}:title`)??f.title}))}}return{exams:v,attempts:n.data??[],levels:c}}async function hi(i){const{data:e,error:s}=await y.rpc("get_exam_questions",{p_exam_id:i});if(s)throw s;const a=e??[],d=W.prefs.lang;if(d==="ru"||!a.length)return a;const{data:n}=await y.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",d).eq("status","published").in("entity_id",a.map(o=>String(o.id)));if(!n?.length)return a;const l=new Map;for(const o of n)o.text&&l.set(`${o.entity_id}:${o.field}`,o.text);return a.map(o=>({...o,prompt_ru:l.get(`${o.id}:prompt_ru`)??l.get(`${o.id}:text`)??o.prompt_ru,explanation:l.get(`${o.id}:explanation`)??o.explanation,payload:It(o.payload,l.get(`${o.id}:payload_json`))}))}async function rs(i){const{data:e,error:s}=await y.rpc("submit_exam_attempt",{p_exam_id:i.examId,p_score_pct:i.scorePct,p_answers:i.mistakes,p_breakdown:i.breakdown,p_recommended_level_num:i.recommendedLevelNumber??null});if(s)throw s;return e}async function vi(i){const{error:e}=await y.rpc("apply_placement_level",{p_level_number:i});if(e)throw e}async function gi(i){const{data:e,error:s}=await y.from("exams").insert({scope:i.scope,title:i.title,level_id:i.level_id,module_id:i.module_id,chapter_id:i.chapter_id,group_id:i.group_id??null,student_ids:i.student_ids&&i.student_ids.length>0?i.student_ids:null,config:{question_count:i.question_count},time_limit_min:i.time_limit_min,pass_pct:i.pass_pct,status:i.status,created_by:i.created_by,show_results:!0}).select("id").single();if(s)throw s;return e?.id??null}async function bi(i){const{error:e}=await y.from("exams").delete().eq("id",i);if(e)throw e}async function fi(i,e,s){const{data:a,error:d}=await y.rpc("count_exam_pool_questions",{p_level_id:i,p_module_id:e,p_chapter_id:s});if(d)throw d;return Number(a??0)}function yi(i,e,s=!0){const a={t0:{label:"Уровень 0 · Письменность и чтение огласовок",correct:0,total:0},t1:{label:"Уровень 1 · Приветствие, именное предложение и род",correct:0,total:0},t2:{label:"Уровень 2 · Глагол настоящего времени, предлоги и идафа",correct:0,total:0},t35:{label:"Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста",correct:0,total:0}};let d=0,n=0,l=0,o=0,u=0,h=0,p=0,r=0;for(const _ of i){const f=Number(_.payload?.placement_tier??0),x=!e.has(_.prompt_ru);f===0?(n++,x&&d++,a.t0.total++,x&&a.t0.correct++):f===1?(o++,x&&l++,a.t1.total++,x&&a.t1.correct++):f===2?(h++,x&&u++,a.t2.total++,x&&a.t2.correct++):(r++,x&&p++,a.t35.total++,x&&a.t35.correct++)}let v=s?0:1,c=s?"Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.":"Рекомендуем начать с Уровня 1 (Начальный I), чтобы последовательно освоить приветствия, именное предложение, базовые диалоги и словарь.";(!s||n===0||d>=Math.ceil(n*.75))&&(s&&n>0&&(v=1,c="Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I)."),o>0&&l>=Math.ceil(o*.75)&&(v=2,c="Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).",h>0&&u>=Math.ceil(h*.66)&&(v=3,c="Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).",r>0&&p>=3&&(v=p===r?5:4,c=v===5?"Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).":"Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II)."))));const b=s&&n>0?[a.t0,a.t1,a.t2,a.t35]:[a.t1,a.t2,a.t35];return{recommendedLevelNumber:v,tierScores:b,summaryText:c}}class _i{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,s){this.stopTimer();const a=d=>E(W.prefs.lang,d);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(a("ex_loading"))}</p></div>`;try{let{exams:d,attempts:n,levels:l}=await ls(s.studentId);const o=s.profile?.role==="admin"||s.profile?.role==="teacher";let u=[];if(o&&s.studentId)try{u=(await Cs(s.studentId,s.profile?.role==="admin")).filter(m=>!m.archived_at)}catch{u=[]}const h=async()=>{await s.onProfileUpdated();const c=await ls(s.studentId);d=c.exams,n=c.attempts,l=c.levels,v()},p=async c=>{const m=s.progression?.isExamUnlocked(c)??{unlocked:!0,reason:null};if(!m.unlocked){this.flash=m.reason||a("ex_card_locked_btn"),v();return}s.onClearFocusExam?.(),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(a("ex_preparing"))}</p></div>`;try{const b=await hi(c.id);if(!b.length){this.flash=a("ex_no_questions"),v();return}this.activeExam=c,this.activeQuestions=b,this.remainingSec=c.time_limit_min*60,r()}catch(b){this.flash=`${a("ex_start_err")}: ${b.message}`,v()}},r=()=>{const c=this.activeExam;if(!c)return;this.stopTimer();const m=A=>{const S=Math.floor(Math.max(0,A)/60),T=Math.max(0,A)%60;return`${String(S).padStart(2,"0")}:${String(T).padStart(2,"0")}`},b=l.some(A=>A.number===0),_=b?c.title:c.title.replace(/Уровни\s*0[–-]5/gi,"Уровни 1–5");e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">${t(a("ex_abort"))}</button>
            <div class="row" style="gap:10px">
              <span class="badge">${t(ns(c.scope))}</span>
              ${c.scope!=="placement"?`<span class="badge warn">${t(a("ex_pass_pct"))}: ${c.pass_pct}%</span>`:`<span class="badge ok">${t(a("ex_placement_badge"))} (${b?"0":"1"}–5)</span>`}
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${m(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${t(_)}</h2>
            <p class="small muted" style="margin:0">
              ${t(a("ex_active_hint").replace("{n}",String(this.activeQuestions.length)))}
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),Z.stop(),this.activeExam=null,v()});let f=!1;const x=async(A,S)=>{if(f)return;f=!0,this.stopTimer();const T=e.querySelector("#exam-runner-slot");if(!T)return;if(c.scope==="placement"){try{localStorage.setItem("ar_placement_done","1")}catch{}const I=new Set(S.map($=>$.prompt)),Q=l.some($=>$.number===0),R=yi(this.activeQuestions,I,Q),w=l.find($=>$.number===R.recommendedLevelNumber);if(s.studentId)try{await rs({examId:c.id,scorePct:A,mistakes:S.map($=>({prompt:$.prompt,yours:$.yours,expected:$.expected})),breakdown:{tiers:R.tierScores},recommendedLevelNumber:R.recommendedLevelNumber}),await s.onProfileUpdated()}catch{}const N=document.createElement("div");N.className="card",N.style.marginBottom="16px",N.style.borderColor="var(--brand)",N.innerHTML=`
              <span class="badge ok">${t(a("ex_diag_result"))}</span>
              <h2 style="margin:8px 0 6px">
                ${t(a("ex_diag_rec_start"))}: ${t(w?w.title:`L${R.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${t(R.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${R.tierScores.map($=>{const C=$.total>0?Math.round($.correct/$.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${t($.label)}</span>
                          <b>${$.correct} ${t(a("ex_diag_of"))} ${$.total} (${C}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${C}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${s.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ${t(a("ex_diag_apply").replace("{lv}",w?w.title:`L${R.recommendedLevelNumber}`))}
                       </button>`:`<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ${t(a("ex_diag_guest_apply").replace("{lv}",w?w.title:`L${R.recommendedLevelNumber}`))}
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         ${t(a("ex_diag_signin"))}
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">${t(a("ex_back_hub"))}</button>
              </div>
            `,T.prepend(N),N.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{Jt(R.recommendedLevelNumber),await vi(R.recommendedLevelNumber),this.activeExam=null;const $=w?w.title:`L${R.recommendedLevelNumber}`;if(await s.onProfileUpdated(),s.onPlacementApplied){s.onPlacementApplied(w?.id??null,$);return}this.flash=`${a("ex_diag_applied")}: ${$}!`,await h()}),N.querySelector("#exam-guest-apply-level")?.addEventListener("click",async()=>{Jt(R.recommendedLevelNumber),this.activeExam=null;const $=w?w.title:`L${R.recommendedLevelNumber}`;if(s.onPlacementApplied){s.onPlacementApplied(w?.id??null,$);return}this.flash=`${a("ex_diag_guest_applied")}: ${$}!`,await h()}),N.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,s.onRequireSignIn()}),N.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,h()});return}const M=A>=c.pass_pct;M&&wa(c.id);let O=null;if(s.studentId)try{O=await rs({examId:c.id,scorePct:A,mistakes:S.map(I=>({prompt:I.prompt,yours:I.yours,expected:I.expected})),breakdown:{total:this.activeQuestions.length,mistakes:S.length}})}catch{}M&&await s.onProfileUpdated();const j=document.createElement("div");j.className="card",j.style.marginBottom="16px",j.style.borderColor=M?"var(--ok)":"var(--danger)",j.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${M?"ok":"danger-badge"}">
                ${t(a(M?"ex_passed_banner":"ex_failed_banner").replace("{pct}",String(c.pass_pct)))}
              </span>
              ${O?`<span class="small muted">${t(a("ex_attempt_saved").replace("{n}",String(O.attempt_no)))}</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${t(a(M?"ex_passed_desc":"ex_failed_desc"))}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">${t(a("ex_return_list"))}</button>
          `,T.prepend(j),j.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,h()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const A=e.querySelector("#exam-timer-badge");A&&(A.textContent=`⏱ ${m(this.remainingSec)}`,this.remainingSec<=60&&(A.classList.remove("ok"),A.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),x(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}]))},1e3);const k=e.querySelector("#exam-runner-slot");k&&new Fe().mount(k,{exercises:this.activeQuestions,harakatMode:s.harakatMode,finalCheckMode:!0,onComplete:x})},v=()=>{const c=l.some(q=>q.number===0),m=l[0]?.number??(c?0:1),b=d.filter(q=>q.scope!=="placement"),_=this.scopeFilter==="all"?b:b.filter(q=>q.scope===this.scopeFilter),f=s.profile?.role==="admin"||s.profile?.role==="teacher",x=[...l].sort((q,D)=>q.number-D.number),k=new Map(x.map(q=>[q.id,q.number])),A=[...s.overview?.modules??[]].filter(q=>q.status==="published").sort((q,D)=>{const U=k.get(q.level_id)??99,B=k.get(D.level_id)??99;return U!==B?U-B:(q.sort??q.number)-(D.sort??D.number)}),S=new Map(A.map(q=>[q.id,q])),T=[...s.overview?.chapters??[]].filter(q=>q.status==="published").sort((q,D)=>{const U=S.get(q.module_id),B=S.get(D.module_id),ee=U?k.get(U.level_id)??99:99,J=B?k.get(B.level_id)??99:99;if(ee!==J)return ee-J;const ae=U?U.sort??U.number:99,z=B?B.sort??B.number:99;return ae!==z?ae-z:(q.sort??q.number)-(D.sort??D.number)}),M=q=>['<option value="">Все модули</option>',...(q?A.filter(U=>U.level_id===q):A).map(U=>{const B=k.get(U.level_id),ee=!q&&B!==void 0?`L${B} · `:"";return`<option value="${U.id}">${t(ee+U.title)}</option>`})].join(""),O=(q,D)=>['<option value="">Все главы выбранного уровня/модуля</option>',...T.filter(B=>{const ee=S.get(B.module_id);return!(D&&B.module_id!==D||q&&ee?.level_id!==q)}).map(B=>{const ee=S.get(B.module_id),J=ee?k.get(ee.level_id):void 0,ae=!q&&J!==void 0?`L${J} · `:"";return`<option value="${B.id}">${t(ae+B.title)}</option>`})].join(""),j=s.focusExamId?b.find(q=>q.id===s.focusExamId):void 0,I=j?s.progression?.isExamUnlocked(j)??{unlocked:!0,reason:null}:null;e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${t(this.flash)}</b></div>`:""}

          ${j&&I?.unlocked?`
            <div class="card" style="margin-bottom:16px;border-color:var(--gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
              <div>
                <span class="badge ok">${t(a("ex_ready_badge"))}</span>
                <h3 style="margin:6px 0 2px">${t(j.title)}</h3>
                <div class="small muted">${t(a("ex_ready_desc").replace("{min}",String(j.time_limit_min)).replace("{pct}",String(j.pass_pct)))}</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${t(j.id)}">${t(a("ex_start_now"))}</button>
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
                      ${x.map(q=>`<option value="${q.id}">${t(q.title)}</option>`).join("")}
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
                      ${O(null,null)}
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
                      ${u.map(q=>`<option value="${q.id}">${t(q.name)}</option>`).join("")}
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
            ${_.map(q=>{const D=n.filter(ae=>ae.exam_id===q.id),U=D.reduce((ae,z)=>Math.max(ae,z.score_pct??0),0),B=D.some(ae=>ae.passed)||!!s.progression?.passedExamIds.has(q.id),ee=q.config?.question_count??10,J=s.progression?.isExamUnlocked(q)??{unlocked:!0,reason:null};return`
                  <article class="card ${J.unlocked?"":"is-locked"}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${t(ns(q.scope))}</span>
                        <div class="row" style="gap:6px">
                          ${J.unlocked?B?`<span class="badge ok">${t(a("ex_passed_badge"))}${U>0?` · ${U}%`:""}</span>`:D.length>0?`<span class="badge warn">${t(a("ex_best_badge"))}: ${U}%</span>`:"":`<span class="badge lock-badge">${pe} <span>${t(a("home_in_order"))}</span></span>`}
                          ${f&&q.scope==="group_custom"?`<button type="button" class="btn outline sm" style="padding:2px 8px" title="Удалить авторский экзамен" data-del-exam="${t(q.id)}" data-del-exam-title="${t(q.title)}">🗑</button>`:""}
                        </div>
                      </div>
                      <h3 style="margin:10px 0 6px">${t(q.title)}</h3>
                      ${f&&q.group_id?`<div class="small muted" style="margin:0 0 6px">👥 ${t(u.find(ae=>ae.id===q.group_id)?.name||"Учебная группа")}${q.student_ids&&q.student_ids.length>0?` · лично для ${q.student_ids.length} уч.`:" · вся группа"}</div>`:""}
                      <p class="small muted" style="margin:0 0 12px">
                        ${t(a("ex_card_meta").replace("{q}",String(ee)).replace("{m}",String(q.time_limit_min)).replace("{p}",String(q.pass_pct)))}
                      </p>
                      ${!J.unlocked&&J.reason?`<div class="gate-lock-note" style="margin:0 0 12px">${pe} <span>${t(J.reason)}</span></div>`:""}
                    </div>
                    <button
                      type="button"
                      class="btn ${J.unlocked?B?"outline":"":"outline"} sm"
                      data-start-exam="${t(q.id)}"
                      ${J.unlocked?"":"disabled"}
                    >
                      ${t(J.unlocked?D.length>0||B?a("ex_card_retake_btn"):a("ex_card_start_btn"):a("ex_card_locked_btn"))}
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
                    ${n.map(q=>{const D=d.find(ee=>ee.id===q.exam_id),U=q.recommended_level_id?l.find(ee=>ee.id===q.recommended_level_id):void 0,B=q.finished_at?new Date(q.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${t(D?.title||a("ex_default_name"))}</b></td>
                            <td>#${q.attempt_no}</td>
                            <td><b>${q.score_pct??0}%</b></td>
                            <td>
                              ${D?.scope==="placement"?`<span class="badge ok">${t(a("ex_rec_badge"))}: ${t(U?.code||`L${m}`)}</span>`:q.passed?`<span class="badge ok">${t(a("ex_status_passed"))}</span>`:`<span class="badge danger-badge">${t(a("ex_status_failed"))}</span>`}
                            </td>
                            <td class="small muted">${t(B)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:`<p class="small muted" style="margin:0">${t(a("auth_desc_signin"))}</p>`}
          </section>
        `,e.querySelectorAll("[data-ex-filter]").forEach(q=>{q.addEventListener("click",()=>{this.scopeFilter=q.dataset.exFilter||"all",v()})}),e.querySelectorAll("[data-start-exam]").forEach(q=>{q.addEventListener("click",()=>{const D=d.find(U=>U.id===q.dataset.startExam);D&&p(D)})});const Q=e.querySelector("#ex-create-level"),R=e.querySelector("#ex-create-module"),w=e.querySelector("#ex-create-chapter"),N=e.querySelector("#ex-create-qcount"),$=e.querySelector("#ex-pool-hint"),C=async()=>{if(!$||!N)return;const q=Number(Q?.value||0)||null,D=Number(R?.value||0)||null,U=Number(w?.value||0)||null;$.textContent="Подсчёт доступных вопросов…";try{const B=await fi(q,D,U),ee=Math.max(3,Math.min(100,B));N.max=String(ee),B>0&&Number(N.value)>ee&&(N.value=String(ee)),B===0?$.innerHTML='<span style="color:var(--danger)">В выбранной области пока нет опубликованных вопросов.</span>':B>=100?$.innerHTML=`Доступно вопросов: <b style="color:var(--ok)">${B}</b> (можно задать до 100)`:$.innerHTML=`Доступно вопросов: <b style="color:var(--brand)">${B}</b> (максимум здесь: ${B})`}catch{$.textContent="Можно задать от 3 до 100 вопросов."}};f&&C(),Q?.addEventListener("change",()=>{const q=Number(Q.value)||null;R&&(R.innerHTML=M(q)),w&&(w.innerHTML=O(q,null)),C()}),R?.addEventListener("change",()=>{const q=Number(Q?.value||0)||null,D=Number(R.value)||null;w&&(w.innerHTML=O(q,D)),C()}),w?.addEventListener("change",()=>{C()});const F=e.querySelector("#ex-create-group"),H=e.querySelector("#ex-create-students-wrap"),L=e.querySelector("#ex-create-students-list"),V=e.querySelector("#ex-students-summary"),se=new Set,te=()=>{V&&(se.size===0?(V.textContent="Вся группа (или отметьте конкретных 1, 2, 3… учеников)",V.style.color="var(--ink)"):(V.textContent=`✓ Назначено лично выбранным ученикам: ${se.size} чел.`,V.style.color="var(--brand)"))};F?.addEventListener("change",async()=>{const q=F.value;if(se.clear(),te(),!q){H&&(H.style.display="none"),L&&(L.innerHTML="");return}H&&(H.style.display=""),L&&(L.innerHTML='<span class="small muted">Загрузка списка учеников…</span>');try{const D=await _t(q);if(!L)return;if(!D.length){L.innerHTML='<span class="small muted">В этой группе пока нет учеников.</span>';return}L.innerHTML=D.map(U=>`
                  <label class="row small" style="gap:8px;cursor:pointer">
                    <input type="checkbox" class="ex-student-cb" value="${t(U.student_id)}" style="width:16px;height:16px;accent-color:var(--brand)" />
                    <span><b>${t(U.full_name||"Ученик")}</b> <span class="muted">(${t(U.level_title||"L0")})</span></span>
                  </label>
                `).join(""),L.querySelectorAll(".ex-student-cb").forEach(U=>{U.addEventListener("change",()=>{U.checked?se.add(U.value):se.delete(U.value),te()})})}catch(D){L&&(L.innerHTML=`<span class="small" style="color:var(--danger)">Не удалось загрузить учеников: ${t(D.message)}</span>`)}}),e.querySelector("#ex-students-clear")?.addEventListener("click",()=>{se.clear(),L?.querySelectorAll(".ex-student-cb").forEach(q=>{q.checked=!1}),te()}),e.querySelector("#ex-students-all")?.addEventListener("click",()=>{L?.querySelectorAll(".ex-student-cb").forEach(q=>{q.checked=!0,se.add(q.value)}),te()}),e.querySelectorAll("[data-del-exam]").forEach(q=>{q.addEventListener("click",async()=>{const D=q.dataset.delExam||"",U=q.dataset.delExamTitle||"экзамен";if(D&&window.confirm(`Удалить авторский экзамен «${U}»?`))try{await bi(D),this.flash=`Экзамен «${U}» удалён.`,await h()}catch(B){this.flash=`Ошибка удаления экзамена: ${B.message}`,v()}})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async q=>{q.preventDefault();const D=new FormData(q.currentTarget);try{const U=D.get("chapter_id")?Number(D.get("chapter_id")):null;let B=D.get("module_id")?Number(D.get("module_id")):null,ee=D.get("level_id")?Number(D.get("level_id")):null;if(U&&s.overview){const ue=s.overview.chapters.find(ge=>ge.id===U);ue&&(B=ue.module_id)}if(B&&!ee&&s.overview){const ue=s.overview.modules.find(ge=>ge.id===B);ue&&(ee=ue.level_id)}const J=String(D.get("title")||"").trim(),ae=String(D.get("group_id")||"").trim()||null,z=ae&&se.size>0?[...se]:null,be=D.get("notify_students")!==null;if(await gi({scope:String(D.get("scope")||"group_custom"),title:J,level_id:ee,module_id:B,chapter_id:U,group_id:ae,student_ids:z,question_count:Number(D.get("question_count")||10),time_limit_min:Number(D.get("time_limit_min")||15),pass_pct:Number(D.get("pass_pct")||80),status:"published",created_by:s.studentId}),ae&&be)try{if(z&&z.length>0)for(const ue of z)await $t({title:`Назначен экзамен: ${J}`,body:`Преподаватель назначил вам экзамен «${J}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"student",audienceRef:ue});else await $t({title:`Новый экзамен: ${J}`,body:`Преподаватель открыл экзамен «${J}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"group",audienceRef:ae})}catch{}this.flash=z&&z.length>0?`✓ Экзамен назначен лично выбранным ученикам (${z.length} чел.)!`:ae?"✓ Экзамен опубликован для выбранной группы!":"✓ Новый экзамен создан и опубликован!",await h()}catch(U){this.flash=`Ошибка создания экзамена: ${U.message}`,v()}})};if(s.autoStartPlacement){s.onClearAutoStartPlacement?.();const c=d.find(m=>m.scope==="placement"&&m.status==="published");if(c){await p(c);return}}v()}catch(d){e.innerHTML=`<div class="card"><p style="color:var(--danger)">${t(a("ex_load_err"))}: ${t(d.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const os={ru:{title:"Рейтинг группы",week:"Неделя",today:"Сегодня",all:"Всё время",words:"выучено слов",you:"Вы",showAll:"Показать всю группу",showTop:"Свернуть до Топ-5",weekNote:"Очки с понедельника. Каждую неделю рейтинг начинается заново.",todayNote:"Очки, набранные учениками группы за сегодняшний день.",allNote:"Общий рейтинг группы за всё время обучения.",empty:"В группе пока нет участников.",loading:"Загрузка рейтинга…"},tt:{title:"Төркем рейтингы",week:"Атна",today:"Бүген",all:"Бөтен вакыт",words:"өйрәнелгән сүз",you:"Сез",showAll:"Бөтен төркемне күрсәтү",showTop:"Топ-5 кә калдыру",weekNote:"Очколар дүшәмбедән санала. Һәр атна саен рейтинг яңадан башлана.",todayNote:"Төркем укучылары бүген җыйган очколар.",allNote:"Бөтен уку дәверендәге гомуми төркем рейтингы.",empty:"Төркемдә әлегә катнашучылар юк.",loading:"Рейтинг йөкләнә…"},uz:{title:"Guruh reytingi",week:"Hafta",today:"Bugun",all:"Barcha vaqt",words:"oʻrganilgan soʻz",you:"Siz",showAll:"Butun guruhni koʻrsatish",showTop:"Top-5 ga yigʻish",weekNote:"Ballar dushanbadan hisoblanadi. Har hafta reyting qaytadan boshlanadi.",todayNote:"Guruh oʻquvchilari bugun toʻplagan ballar.",allNote:"Barcha oʻqish davridagi umumiy guruh reytingi.",empty:"Guruhda hozircha ishtirokchilar yoʻq.",loading:"Reyting yuklanmoqda…"},"uz-Cyrl":{title:"Гуруҳ рейтинги",week:"Ҳафта",today:"Бугун",all:"Барча вақт",words:"ўрганилган сўз",you:"Сиз",showAll:"Бутун гуруҳни кўрсатиш",showTop:"Топ-5 га йиғиш",weekNote:"Баллар душанбадан ҳисобланади. Ҳар ҳафта рейтинг қайтадан бошланади.",todayNote:"Гуруҳ ўқувчилари бугун тўплаган баллар.",allNote:"Барча ўқиш давридаги умумий гуруҳ рейтинги.",empty:"Гуруҳда ҳозирча иштирокчилар йўқ.",loading:"Рейтинг юкланмоқда…"},tg:{title:"Рейтинги гурӯҳ",week:"Ҳафта",today:"Имрӯз",all:"Ҳама вақт",words:"калимаи омӯхташуда",you:"Шумо",showAll:"Нишон додани тамоми гурӯҳ",showTop:"Ҷамъ кардан то Топ-5",weekNote:"Имтиёзҳо аз рӯзи душанбе ҳисоб мешаванд. Ҳар ҳафта рейтинг аз нав оғоз мешавад.",todayNote:"Имтиёзҳое, ки шогирдони гурӯҳ имрӯз ба даст овардаанд.",allNote:"Рейтинги умумии гурӯҳ барои тамоми давраи омӯзиш.",empty:"Дар гурӯҳ ҳанӯз иштирокчиён нестанд.",loading:"Боркунии рейтинг…"}};function $i(i){return i===1?"🥇":i===2?"🥈":i===3?"🥉":String(i)}async function wi(i,e){if(!e){i.innerHTML="";return}const{data:s,error:a}=await y.from("group_members").select("group_id, groups(id, name, archived_at)").eq("student_id",e);if(a||!s?.length){i.innerHTML="";return}const d=[];for(const c of s)c.groups&&!c.groups.archived_at&&d.push({id:c.groups.id,name:c.groups.name});if(!d.length){i.innerHTML="";return}let n=d[0].id,l="week",o=!1,u=[],h=!0;const p=async()=>{h=!0,v();const{data:c,error:m}=await y.rpc("get_group_leaderboard",{p_group_id:n,p_period:l});h=!1,u=!m&&Array.isArray(c)?c:[],v()},r=(c,m,b)=>{const _=b?"border-color:var(--gold);background:rgba(228,173,59,.14)":"border-color:var(--border);background:var(--bg)",f=c.is_me?`${c.full_name} (${m.you})`:c.full_name;return`
      <div class="row" style="justify-content:space-between;padding:10px 14px;border-radius:14px;border:1px solid;${_}">
        <div class="row" style="gap:12px;min-width:0">
          <div style="min-width:26px;text-align:center;font-weight:800;font-size:${c.rank<=3?"18px":"15px"}">
            ${$i(c.rank)}
          </div>
          <div style="min-width:0">
            <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t(f)}</div>
            <div class="small muted">${t(m.words)}: ${c.words_learned}</div>
          </div>
        </div>
        <div style="font-weight:800;font-size:17px;color:${b?"var(--gold)":"var(--brand)"};flex-shrink:0">
          ${c.xp}
        </div>
      </div>
    `},v=()=>{const c=os[W.prefs.lang]||os.ru,m=d.find(k=>k.id===n)??d[0],b=o?u:u.slice(0,5),_=u.find(k=>k.is_me),f=!o&&_&&!b.some(k=>k.is_me),x=l==="week"?c.weekNote:l==="today"?c.todayNote:c.allNote;i.innerHTML=`
      <section class="card" style="margin-top:16px;margin-bottom:16px">
        <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <h3 style="margin:0;font-size:19px">🏆 ${t(c.title)} «${t(m.name)}»</h3>
          ${d.length>1?`<select id="lb-group-select" class="admin-select" style="width:auto;padding:4px 10px;font-size:13px">
                   ${d.map(k=>`<option value="${k.id}" ${k.id===n?"selected":""}>${t(k.name)}</option>`).join("")}
                 </select>`:""}
        </div>

        <div class="row" style="gap:6px;margin-bottom:12px;flex-wrap:wrap">
          <button type="button" class="seg-btn ${l==="week"?"active":""}" data-lb-period="week">${t(c.week)}</button>
          <button type="button" class="seg-btn ${l==="today"?"active":""}" data-lb-period="today">${t(c.today)}</button>
          <button type="button" class="seg-btn ${l==="all"?"active":""}" data-lb-period="all">${t(c.all)}</button>
        </div>

        ${h?`<p class="small muted" style="margin:0">${t(c.loading)}</p>`:u.length===0?`<p class="small muted" style="margin:0">${t(c.empty)}</p>`:`
          <div class="list-stack" style="gap:8px">
            ${b.map(k=>r(k,c,k.is_me)).join("")}
            ${f&&_?`<div style="margin-top:4px">${r(_,c,!0)}</div>`:""}
          </div>
          ${u.length>5?`<button type="button" class="btn outline sm" id="lb-toggle-all" style="margin-top:10px;width:100%">
                   ${t(o?c.showTop:`${c.showAll} (${u.length})`)}
                 </button>`:""}
          <p class="small muted" style="margin:10px 0 0">${t(x)}</p>
        `}
      </section>
    `,i.querySelector("#lb-group-select")?.addEventListener("change",k=>{n=k.target.value||d[0].id,o=!1,p()}),i.querySelectorAll("[data-lb-period]").forEach(k=>{k.addEventListener("click",()=>{const A=k.dataset.lbPeriod||"week";A!==l&&(l=A,p())})}),i.querySelector("#lb-toggle-all")?.addEventListener("click",()=>{o=!o,v()})};await p()}const Ps="ar_last_lesson_id",xi="ar_placement_done";function ki(i){try{localStorage.setItem(Ps,String(i))}catch{}}function Si(){try{const i=localStorage.getItem(Ps),e=i?Number(i):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function Li(i,e){const s=e.overview,a=s?.levels??[],d=s?.modules??[],n=s?.chapters??[],l=(s?.lessons??[]).filter(P=>P.status==="published"),o=new Set(l.map(P=>P.id)),u=e.profile,h=at(),p=new Set,r=new Set;for(const[P,G]of Object.entries(h)){const X=Number(P);o.has(X)&&(G.best_score>=me&&p.add(X),G.golden&&r.add(X))}let v=0,c=0,m=!1;if(e.userId){const P=At(u?.tz||"Europe/Moscow");try{const[G,X,ne,le]=await Promise.all([y.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),y.from("word_progress").select("stage, known").eq("student_id",e.userId),y.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),y.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",P).maybeSingle()]);for(const re of G.data??[])o.has(re.lesson_id)&&((re.best_score>=me||re.completed_at)&&p.add(re.lesson_id),re.golden&&r.add(re.lesson_id));v=(X.data??[]).filter(re=>et(re)).length,c=(ne.data??[]).filter(re=>re.passed&&re.exams?.scope!=="placement").length,m=!!le.data?.completed_at}catch{}}const b=e.progression??null,_=P=>!b||b.unlockedLessonIds.has(P),f=u?.current_level_id?a.find(P=>P.id===u.current_level_id):void 0,x=Si(),k=x&&_(x)?l.find(P=>P.id===x):void 0,A=(()=>{if(!k)return;const P=n.find(X=>X.id===k.chapter_id),G=P?d.find(X=>X.id===P.module_id):void 0;return G?a.find(X=>X.id===G.level_id):void 0})(),S=a.find(P=>d.some(G=>G.level_id===P.id)&&(!b||b.unlockedLevelIds.has(P.id))),T=a.find(P=>d.some(G=>G.level_id===P.id)),M=(f&&(!b||b.unlockedLevelIds.has(f.id))?f:void 0)??A??S??T??a[0]??null,O=M?d.filter(P=>P.level_id===M.id):[],j=O.flatMap(P=>n.filter(G=>G.module_id===P.id).flatMap(G=>l.filter(X=>X.chapter_id===G.id))),I=j.filter(P=>p.has(P.id)).length,Q=Math.max(1,j.length),R=j.length>0?Math.min(100,Math.round(I/Q*100)):0,w=j.filter(P=>_(P.id)),N=l.filter(P=>_(P.id));let $;if(k&&!p.has(k.id))$=k;else if(k&&p.has(k.id)){const P=w.findIndex(G=>G.id===k.id);P>=0&&($=w.slice(P+1).find(G=>!p.has(G.id))||w.find(G=>!p.has(G.id)))}$||($=w.find(P=>!p.has(P.id))||N.find(P=>!p.has(P.id))||k||w[w.length-1]||N[0]||l[0]);const C=(()=>{const P=j.length>0?j:l,G=P.filter(le=>_(le.id)&&!p.has(le.id)),X=P.find(le=>!_(le.id)),ne=[...G.slice(0,3)];return X&&ne.length<3&&ne.push(X),ne.length>0?ne:w.slice(0,3)})(),F=(()=>{try{return localStorage.getItem(xi)==="1"}catch{return!1}})(),H=!u?.placement_completed_at&&!F&&u?.study_mode!=="group"&&p.size===0;let L="Следующий шаг",V=$?$.title:"Выберите модуль для старта",se="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",te="Продолжить урок →",q=()=>{$?e.onOpenLesson($):e.onOpenStudyAll()};const D=O.flatMap(P=>n.filter(G=>G.module_id===P.id)),U=b?D.find(P=>{const G=b.chapters.get(P.id);return!!(G&&G.unlocked&&!G.completed)}):void 0,B=U?b?.chapters.get(U.id):void 0,ee=b?O.find(P=>{const G=b.modules.get(P.id);return!!(G&&G.unlocked&&G.chaptersOk&&!G.completed)}):void 0,J=ee?b?.modules.get(ee.id):void 0,ae=W.prefs.lang,z=P=>E(ae,P);H&&p.size===0?(L=z("home_rec_start_badge"),V=z("home_rec_start_title"),se=z("home_rec_start_desc"),te=z("home_rec_start_cta"),q=e.onOpenPlacement):J?.moduleExamId&&e.onOpenExamId?(L="Рубеж модуля",V=J.moduleExamTitle||"Сдайте итоговый экзамен модуля",se="Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.",te="Сдать экзамен модуля →",q=()=>e.onOpenExamId?.(J.moduleExamId)):U&&B&&B.lessonsOk&&!B.wordsOk?(L="Рубеж главы · Слова",V=`Закрепите 70% слов: ${U.title}`,se=`Все уроки главы сданы! В Практике освоено ${B.wordsPracticed} из ${B.wordsTotal} слов (нужно минимум ${B.wordsRequired}).`,te="Закрепить слова главы →",q=()=>{if(e.onPracticeChapterWords){const P=B.unpracticedWordIds.length>0?B.unpracticedWordIds:B.wordIds;e.onPracticeChapterWords(U.title,P,B.wordIds)}else e.onOpenDailyNorm()}):B&&B.examReady&&!B.examPassed&&B.chapterExamId?(L="Рубеж главы · Экзамен",V=B.chapterExamTitle||"Сдайте экзамен главы",se="Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.",te="Сдать экзамен главы →",q=()=>{e.onOpenExamId?e.onOpenExamId(B.chapterExamId):e.onOpenExams()}):e.userId&&!m?(L=z("home_rec_daily_badge"),V=u?.daily_goal?z("home_rec_daily_title").replace("{n}",String(u.daily_goal)):z("home_rec_daily_setup"),se=z("home_rec_daily_desc"),te=z("home_rec_daily_cta"),q=e.onOpenDailyNorm):j.length>0&&I>=j.length&&(L="Аттестация уровня",V="Все уроки текущего уровня пройдены",se="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",te="Открыть экзамены →",q=e.onOpenExams);const be=[{label:z("home_lessons_passed"),value:`${p.size} ${r.size>0?`(${z("study_golden")}: ${r.size})`:""}`.trim(),accent:p.size>0},{label:z("home_words_and_exams"),value:`${v} ${z("home_unit_words")} · ${c} ${z("home_unit_exams")}`,accent:v>0||c>0},{label:z("home_streak_and_xp"),value:`${u?.streak??0} ${z("home_unit_days")} · ${u?.xp??0} XP`,accent:(u?.streak??0)>0||(u?.xp??0)>0}],ue=u?.role==="teacher"||u?.role==="admin",ge=u?.role==="admin";L==="Следующий шаг"&&(L=z("home_next_step")),te==="Продолжить урок →"&&(te=z("home_continue_lesson"));const Ee=(e.profile?.full_name||"").trim().split(/\s+/)[0]||"",je=`${z("home_hero_title")}${Ee?`, ${Ee}`:""}!`;i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">${t(z("home_badge"))}</span>
          ${M?`<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   ${t(z("home_cur_level"))}: ${t(M.code)} · ${t(M.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}
                 </span>`:""}
        </div>
        <h1>${t(je)}</h1>
        <p class="hero-sub">
          ${t(z("home_hero_sub"))}
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>${t(z("home_progress_level"))} (${t(M?.code||"L1")})</span>
            <b>${I} / ${j.length} · ${R}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${R}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${$?`<button type="button" class="btn gold" id="home-btn-continue" title="${t($.title)}">
                   ${t(z("home_continue"))}
                 </button>`:`<button type="button" class="btn gold" id="home-btn-study">${t(z("home_goto_study"))}</button>`}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">${t(z("home_daily_norm"))}</button>
          ${H?`<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">${t(z("home_placement"))}</button>`:""}
        </div>
        ${$?`<div class="small" style="margin-top:10px;opacity:0.88">
                 ${t(z("home_cur_lesson"))}: <b>${t($.title)}</b>
               </div>`:""}
      </div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${m?"ok":""}">${t(z(m?"home_daily_norm_done":"home_daily_norm"))}</span>
          <span class="small muted">${u?.daily_goal?`${u.daily_goal} ${t(z("home_unit_words_day"))}`:""}</span>
        </div>
        <h3 style="margin:10px 0 4px">${t(z(m?"home_great_streak":"home_words_of_day"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${t(z("prac_sub"))}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">${t(z("home_open_words_practice"))}</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${t(L)}</span>
        <h3 style="margin:10px 0 4px">${t(V)}</h3>
        <p class="small muted" style="margin:0 0 12px">${t(se)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${t(te)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">${t(z("home_achievements"))}</span>
        <div class="home-ach-list">
          ${be.map(P=>`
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

    ${ue?`
      <section class="card home-staff-bar">
        <div class="row" style="justify-content:space-between;width:100%">
          <div>
            <b>${t(z(ge?"home_staff_admin":"home_staff_teacher"))}</b>
            <div class="small muted">${t(z(ge?"home_staff_desc_admin":"home_staff_desc_teacher"))}</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">${t(z("home_btn_teacher"))}</button>
            ${ge?`<button type="button" class="btn sm" id="home-open-admin">${t(z("home_btn_admin"))}</button>`:""}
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
            <span class="ar" style="font-size:20px;color:var(--brand)">${ks(M.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${t(M.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">${t(z("home_all_levels"))}</button>
      </div>

      <div class="modules-grid">
        ${O.map(P=>{const G=b?.modules.get(P.id),X=!G||G.unlocked,ne=n.filter(re=>re.module_id===P.id),le=ne.flatMap(re=>l.filter(Ne=>Ne.chapter_id===re.id)),he=le.filter(re=>p.has(re.id)).length,fe=le.length>0?Math.round(he/le.length*100):0;return`
              <button
                type="button"
                class="card module-card ${X?"":"is-locked"}"
                data-home-module="${P.id}"
                ${X?"":"disabled"}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${ne.length} ${t(z("home_unit_ch"))} · ${le.length} ${t(z("home_unit_les"))}</span>
                  ${X?G?.completed?`<span class="badge ok">${kt} <span>${t(z("home_completed"))}</span></span>`:`<span class="badge ${he>0?"ok":""}">${fe}%</span>`:`<span class="badge lock-badge">${pe} <span>${t(z("home_in_order"))}</span></span>`}
                </div>
                <div class="module-card-title">${t(P.title)}</div>
                ${P.title_ar?`<div class="ar module-card-ar">${t(P.title_ar)}</div>`:""}
                ${P.description?`<p class="small muted module-card-desc">${t(P.description)}</p>`:""}
                <div class="module-card-footer">
                  ${!X&&G?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${pe} <span>${t(G.lockReason)}</span></div>`:""}
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${fe}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">${t(z("home_passed_of"))}: <b>${he}</b> / ${le.length}</span>
                    <span class="module-card-cta">${t(z(X?"home_open_module":"home_locked"))}</span>
                  </div>
                </div>
              </button>
            `}).join("")}
      </div>
    `:""}

    <!-- Следующие доступные уроки (п. 6 ТЗ) -->
    ${C.length>0?`
      <div class="home-section-head" style="margin-top:24px">
        <div>
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">${t(z("home_upcoming_title"))}</h2>
          <p class="small muted" style="margin:2px 0 0">${t(z("home_upcoming_sub"))}</p>
        </div>
      </div>
      <div class="list-stack">
        ${C.map(P=>{const G=b?.lessons.get(P.id),X=!G||G.unlocked,ne=P.lesson_type==="alphabet"?"Письменность":P.lesson_type==="reading"?"Текст для чтения":"Диалог и практика";return`
              <button
                type="button"
                class="lesson-row-btn ${X?"":"is-locked"}"
                data-home-lesson="${P.id}"
                ${X?"":"disabled"}
              >
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${ne}</span>
                    <span class="small muted">~${P.estimated_min} мин</span>
                    ${p.has(P.id)?'<span class="badge ok">Пройден</span>':X?"":`<span class="badge lock-badge">${pe} <span>Следующий по очереди</span></span>`}
                  </div>
                  <div class="lesson-row-title">${t(P.title)}</div>
                  ${P.title_ar?`<div class="ar small muted lesson-row-ar">${t(P.title_ar)}</div>`:""}
                  ${!X&&G?.lockReason?`<div class="small muted" style="margin-top:3px">${t(G.lockReason)}</div>`:""}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">${X?"→":pe}</span>
              </button>
            `}).join("")}
      </div>
    `:""}
  `,i.querySelector("#home-btn-continue")?.addEventListener("click",()=>{$&&e.onOpenLesson($)}),i.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),i.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),i.querySelector("#widget-rec-action")?.addEventListener("click",q),i.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),i.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.());const _e=i.querySelector("#home-group-leaderboard-slot");_e&&e.userId&&wi(_e,e.userId),i.querySelectorAll("[data-home-module]").forEach(P=>{P.addEventListener("click",()=>{const G=Number(P.dataset.homeModule);b&&b.modules.get(G)?.unlocked===!1||M&&G&&e.onOpenModuleInStudy(M.id,G)})}),i.querySelectorAll("[data-home-lesson]").forEach(P=>{P.addEventListener("click",()=>{const G=Number(P.dataset.homeLesson);if(b&&b.lessons.get(G)?.unlocked===!1)return;const X=l.find(ne=>ne.id===G);X&&e.onOpenLesson(X)})})}const Be="https://live.darulmaarif.ru";async function Ei(){const{data:i}=await y.from("app_settings").select("value").eq("key","live_server_url").maybeSingle(),e=i?.value?.trim();return e?e.replace(/\/+$/,""):Be}async function qi(i){const{data:e,error:s}=await y.rpc("set_live_server_url",{p_url:i});if(s)throw s;return String(e||Be)}async function Ii(){const{data:i,error:e}=await y.rpc("live_whoami");if(e)throw e;return i??null}async function St(){const{data:i,error:e}=await y.rpc("live_audience_get");if(e)throw e;const s=i??{};return{male:s.male??{mode:"all",students:[]},female:s.female??{mode:"all",students:[]}}}async function Ai(i,e,s){const{error:a}=await y.rpc("live_audience_set",{p_section:i,p_mode:e,p_ids:e==="selected"?s:[]});if(a)throw a}async function Ti(i){const{data:e,error:s}=await y.rpc("live_notify",{p_title:i.title,p_body:i.body,p_section:i.section});if(s)throw s;const d=(Array.isArray(e)?e:[]).reduce((n,l)=>n+Number(l.count??0),0);return(async()=>{try{const n=await St(),l=h=>h.students.filter(p=>h.mode==="all"||p.on).map(p=>p.id),o=new Set;(i.section==="male"||i.section===null)&&l(n.male).forEach(h=>o.add(h)),(i.section==="female"||i.section===null)&&l(n.female).forEach(h=>o.add(h));const u=[...o];u.length>0&&await y.functions.invoke("send-push",{body:{student_ids:u,title:i.title,body:i.body,data:{target:"live"}}})}catch{}})(),d}function Mi(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class Ci{liveFrame=null;liveOrigin=Be;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,s=!1){if(!(e===this.keepAwakeActive&&!s)){this.keepAwakeActive=e;try{const a=window.Capacitor?.Plugins?.KeepAwake;a&&(e?await a.keepAwake():await a.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const a=this.wakeLock;this.wakeLock=null,await a.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await y.auth.getSession(),s=e.session?.access_token;s&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:s},this.liveOrigin)}catch{}}async mount(e,s){if(this.unmount(),!s.userId||!s.profile){e.innerHTML=`
        <section class="card" style="max-width:580px;margin:0 auto;text-align:center">
          <div style="font-size:38px;margin-bottom:6px">📹</div>
          <h2 style="margin:0 0 8px">Онлайн-уроки и Видеокласс</h2>
          <p class="small muted" style="margin:0 0 16px">
            Войдите в свой аккаунт Arabic Room, чтобы подключаться к живым онлайн-урокам с преподавателем.
          </p>
          <button type="button" class="btn" id="live-signin-btn">Войти в аккаунт</button>
        </section>
      `,e.querySelector("#live-signin-btn")?.addEventListener("click",s.onRequireSignIn);return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const a=s.profile.role==="admin",d=a||s.profile.role==="teacher";let n=Be,l=null;try{[n,l]=await Promise.all([Ei(),Ii()])}catch(c){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Не удалось загрузить данные Видеокласса</h3>
          <p class="small muted" style="margin:0">${t(c.message)}</p>
        </div>
      `;return}if(!d){const c=l?.classes??[];if(c.length===0){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">👨‍🏫</div>
            <h2 style="margin:0 0 8px">Прямой эфир доступен участникам учебных групп</h2>
            <p class="small muted" style="margin:0 0 16px">
              Чтобы заходить на живые онлайн-трансляции уроков, введите 6-значный код приглашения вашей мужской или женской группы в Личном кабинете.
            </p>
            <button type="button" class="btn gold" id="live-join-grp-btn">Ввести код группы в Личном кабинете →</button>
          </section>
        `,e.querySelector("#live-join-grp-btn")?.addEventListener("click",s.onOpenJoinGroup);return}if(!c.some(b=>b.live)){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">🔒</div>
            <h2 style="margin:0 0 8px">Эфир сейчас закрыт или идёт для отдельной подгруппы</h2>
            <p class="small muted" style="margin:0">
              Преподаватель включил выборочный доступ к текущему эфиру. Когда начнётся урок для вашей группы, вам придёт уведомление в колокольчик 🔔.
            </p>
          </section>
        `;return}}try{this.liveOrigin=new URL(n).origin}catch{this.liveOrigin=Be}const o=Mi()?"camera; microphone; autoplay; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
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
    `;const u=e.querySelector("#live-iframe-host");if(u){const c=document.createElement("iframe");c.title=d?"Видеокласс":"Прямой эфир",c.allow=o,c.src=`${n}/`,u.appendChild(c),this.liveFrame=c,c.addEventListener("load",()=>{this.sendVkAuthToken()})}this.boundOnMessage=c=>{if(c.origin!==this.liveOrigin||!this.liveFrame||c.source!==this.liveFrame.contentWindow||!c.data)return;const m=c.data.type;m==="vk-ready"?this.sendVkAuthToken():m==="vk-need-auth"&&y.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken())},window.addEventListener("message",this.boundOnMessage);const{data:h}=y.auth.onAuthStateChange(c=>{(c==="TOKEN_REFRESHED"||c==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>h.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",s.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${n}/`)});const p=e.querySelector("#live-stage-wrap"),r=e.querySelector("#live-exit-fs"),v=c=>{this.fullscreenMode=c,p?.classList.toggle("fullscreen",c),document.body.classList.toggle("live-fullscreen-on",c),r&&(r.hidden=!c)};e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{v(!this.fullscreenMode)}),r?.addEventListener("click",()=>v(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async c=>{c.preventDefault();const m=new FormData(c.target),b=String(m.get("url")||"").trim();if(b)try{const _=await qi(b);this.flash=`✓ Адрес видеосервера обновлён: ${_}`,await this.mount(e,s)}catch(_){this.flash=`Ошибка сохранения адреса: ${_.message}`,await this.mount(e,s)}})}}const ds=[{key:"listening",icon:di,titleKey:"skill_listening",descKey:"skill_listening_desc"},{key:"speaking",icon:ci,titleKey:"skill_speaking",descKey:"skill_speaking_desc"},{key:"reading",icon:ui,titleKey:"skill_reading",descKey:"skill_reading_desc"},{key:"writing",icon:pi,titleKey:"skill_writing",descKey:"skill_writing_desc"},{key:"grammar_vocab",icon:mi,titleKey:"skill_grammar",descKey:"skill_grammar_desc"}];function Ri(i,e){const s=W.prefs.lang,a=n=>E(s,n);if(e.subTab==="skills"&&e.activeSkill){const n=ds.find(o=>o.key===e.activeSkill);i.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${t(a("prac_back_all"))}</button>
        <span class="badge ok">${t(n?a(n.titleKey):"")}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `,i.querySelector("#practice-skill-back")?.addEventListener("click",e.onClearActiveSkill);const l=i.querySelector("#practice-skill-runner");l&&new Fe().mount(l,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}i.innerHTML=`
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
      ${ds.map(n=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${n.icon}</div>
          <h3>${t(a(n.titleKey))}</h3>
          <p class="small muted" style="margin:6px 0 14px">${t(a(n.descKey))}</p>
          <button type="button" class="btn outline sm" data-start-skill="${n.key}">${t(a("prac_start_ex"))}</button>
        </article>
      `).join("")}
    </div>
  `,d.querySelectorAll("[data-start-skill]").forEach(n=>{n.addEventListener("click",()=>{e.onStartSkill(n.dataset.startSkill)})})}}class ji{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,s){const a=W.prefs.lang,d=n=>E(a,n);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(d("srs_loading"))}</p></div>`;try{let n=await Gt(s.studentId,s.profile?.tz||"Europe/Moscow",s.unlockedWordIds??null);const l=async()=>{await s.onProfileUpdated(),n=await Gt(s.studentId,s.profile?.tz||"Europe/Moscow",s.unlockedWordIds??null),o()},o=()=>{const u=n.words.filter(v=>ft(n.progressMap.get(v.id))),h=n.words.filter(v=>n.favorites.has(v.id)),p=n.words.filter(v=>{const c=n.progressMap.get(v.id);return!!(c&&c.stage>0&&c.stage<3&&!c.known)}),r=n.words.filter(v=>et(n.progressMap.get(v.id)));e.innerHTML=`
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

          ${this.subTab==="dictionary"?this.renderPersonalDictionary(n,s,{favWords:h,difficultWords:u,learningWords:p,learnedWords:r}):this.renderRetentionStatsAndHistory(n,s,{favCount:h.length,difficultCount:u.length,learningCount:p.length,learnedCount:r.length})}
        `,this.bindEvents(e,n,s,o,l,{favWords:h,difficultWords:u,learningWords:p,learnedWords:r})};o()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${t(n.message)}</p></div>`}}renderDailyNormCard(e,s){const a=s.profile?.daily_goal||null,d=Math.max(1,pt(e.words,e.progressMap));if(!a||this.choosingGoal){const S=W.prefs.lang,T=M=>E(S,M);return`
        <section class="card srs-norm-card">
          <span class="badge warn">${t(T("home_daily_norm"))}</span>
          <h2 style="margin:10px 0 6px;font-size:22px">${t(T("srs_how_many_words"))}</h2>
          <p class="muted small" style="margin:0 0 14px">
            ${t(T("srs_pick_tier_sub"))}
          </p>

          <div class="srs-goals-grid">
            ${da.map(M=>{const O=M.goal===3?T("srs_tier_3"):M.goal===5?T("srs_tier_5"):M.goal===7?T("srs_tier_7"):T("srs_tier_10");return`
              <button
                type="button"
                class="srs-goal-card ${a===M.goal?"active":""}"
                data-pick-goal="${M.goal}"
              >
                <b style="font-size:18px">${t(O)}</b>
                <span style="font-weight:600">${M.goal} ${t(T("home_unit_words_day"))}</span>
                <span class="small muted">
                  ${t(T("srs_approx_min").replace("{m}",String(M.minutes)))} · ${Math.ceil(d/M.goal)} ${t(T("home_unit_days"))}
                </span>
              </button>
            `}).join("")}
          </div>

          ${a?`<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">${t(T("srs_cancel"))}</button></div>`:""}
        </section>
      `}const n=W.prefs.lang,l=S=>E(n,S),o=S=>l(S===3?"srs_tier_3":S===5?"srs_tier_5":S===7?"srs_tier_7":"srs_tier_10"),u=S=>S==="intro"?l("srs_step_intro"):S==="speak"?l("srs_step_speak"):S==="practice"?l("srs_step_practice"):S==="review"?l("srs_step_review"):S==="final"?l("srs_step_final"):ca[S]||S,h=e.words.filter(S=>et(e.progressMap.get(S.id))).length,p=e.words.filter(S=>pa(e.progressMap.get(S.id))).length,r=ze(e.words,e.progressMap,e.todayStr,999).length,v=e.todayLog,c=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${t(o(a))} · ${a} ${t(l("home_unit_words_day"))}</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">${t(l("srs_change_goal"))}</button>
      </div>
    `,m=`
      <p class="muted small" style="margin:12px 0 0">
        ${t(l("srs_total_learned"))}: <b style="color:var(--ink)">${h}</b> / ${e.words.length} · ${t(l("srs_due_today"))}: <b style="color:var(--ink)">${r}</b><br />
        ${t(l("srs_confirmed"))}: <b style="color:var(--ink)">${p}</b>
      </p>
      <div style="margin-top:8px">
        ${r>0?`<span class="badge ${r>Ve?"danger-badge":"warn"}">${t(l("srs_waiting_review"))}: <b>${r}</b></span>`:`<span class="badge ok">${t(l("srs_no_reviews"))}</span>`}
      </div>
      ${r>Ve?`<p class="muted small" style="margin:8px 0 0">
               ${t(l("srs_waiting_review"))}: ${r}
             </p>`:""}
    `;if(v?.completed_at){const S=pt(e.words,e.progressMap)>0&&r<=Ve;return`
        <section class="card srs-norm-card">
          ${c}
          <div style="margin-top:12px">
            <span class="badge ok">${t(l("srs_norm_done_badge"))}</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            ${v.new_ids.length} / ${v.review_ids.length}${v.accuracy!=null?` · ${v.accuracy}%`:""}
          </h3>
          ${m}
          ${S?`<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">${t(l("srs_extra_3"))}</button>
                 </div>`:""}
        </section>
      `}let b=0,_=0,f=[];if(v?(b=v.new_ids.length,_=v.review_ids.length,f=yt(v.new_ids,v.review_ids).map(S=>[u(S),!!v.steps[S]])):(b=Ke(e.words,e.progressMap,Kt(a,r)).length,_=ze(e.words,e.progressMap,e.todayStr,Ut[a]).length,f=yt(Array.from({length:b},(S,T)=>T),Array.from({length:_},(S,T)=>T)).map(S=>[u(S),!1])),b===0&&_===0){const S=e.totalProgramWords>e.words.length;return`
        <section class="card srs-norm-card">
          ${c}
          <h3 style="margin:14px 0 4px">${S?"Все слова открытых уроков уже взяты в изучение!":"Все доступные слова программы освоены!"}</h3>
          <p class="muted small" style="margin:0">${S?"Сдайте следующий урок в разделе «Обучение», чтобы открыть новую порцию слов, или возвращайтесь завтра на интервальное повторение.":"Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра."}</p>
          ${m}
        </section>
      `}const x=f.filter(([,S])=>S).length,k=Math.max(1,f.length),A=2*Math.PI*34;return`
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
                stroke-dasharray="${A*x/k} ${A}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${x}/${k}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              ${t(_>0?l("srs_today_plan_rev").replace("{n}",String(b)).replace("{r}",String(_)):l("srs_today_plan").replace("{n}",String(b)))}
            </h3>
            <p class="muted small" style="margin:0">${t(l("srs_pass_steps_hint"))}</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${f.map(([S,T])=>`
            <span class="srs-step-chip ${T?"done":""}">
              <i>${T?"✓":"•"}</i> ${t(S)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${t(x>0?l("srs_continue_norm"):l("srs_start_norm"))}
        </button>

        ${m}
      </section>
    `}renderTrainingOfDayCard(e,s){const a=o=>E(W.prefs.lang,o),d=Qt(e),n=!!e.todayTraining,l=d.length;return`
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
    `}renderPersonalDictionary(e,s,a){const d=this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:e.words,n=this.searchQuery.trim().toLowerCase(),l=n?d.filter(u=>u.ru.toLowerCase().includes(n)||u.ar_vocalized.includes(n)||u.ar_plain.includes(n)||u.root&&u.root.includes(n)||u.transcription&&u.transcription.toLowerCase().includes(n)):d,o=u=>E(W.prefs.lang,u);return`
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

          ${l.length>=2?`<button type="button" class="btn gold sm" id="srs-custom-drill">
                   ${t(o("srs_drill_list"))} (${Math.min(12,l.length)})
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

      ${l.length===0?`<div class="card"><p class="muted" style="margin:0">${t(o("srs_empty_cat"))}</p></div>`:`
        <div class="vocab-grid">
          ${l.map(u=>{const h=e.progressMap.get(u.id),p=e.favorites.has(u.id);return this.renderWordCard(u,h,p,s.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,s,a,d){const n=u=>E(W.prefs.lang,u);let l=`<span class="badge">${t(n("srs_badge_new"))}</span>`;s?.known||s&&s.stage>=3?l=`<span class="badge ok">${t(n("srs_badge_learned"))}${s.interval_days?` · ${s.interval_days} ${t(n("home_unit_days"))}`:""}</span>`:s&&s.stage>0&&(l=`<span class="badge warn">${t(n("srs_badge_stage"))} ${s.stage}/5${s.next_review?` · ${t(n("srs_badge_rev"))} ${s.next_review.slice(5)}`:""}</span>`);const o=ft(s)?`<span class="badge danger-badge">${t(n("srs_badge_hard"))}</span>`:"";return`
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
              ${oe}
            </button>
          </div>
        </div>

        <div class="ar vocab-ar">${t(ie(e.ar_vocalized,d))}</div>
        ${e.transcription?`<div class="small muted">[${t(e.transcription)}]</div>`:""}
        <div class="vocab-ru">${t(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${t(Lt(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>${t(n("srs_root"))}: <b class="ar">${t(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>${t(n("srs_plural"))}: <b class="ar">${t(ie(e.plural_ar,d))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,s,a){const d=p=>E(W.prefs.lang,p),n=Math.max(1,e.words.length),l=Math.max(0,e.words.length-a.learningCount-a.learnedCount),o=e.history.filter(p=>p.is_correct).length,u=e.history.length>0?Math.round(o/e.history.length*100):100,h=new Map(e.words.map(p=>[p.id,p]));return`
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
                ${e.history.map(p=>{const r=p.word_id?h.get(p.word_id):void 0,v=new Date(p.reviewed_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                      <tr>
                        <td class="ar" style="font-size:21px">${t(r?ie(r.ar_vocalized,s.harakatMode):"—")}</td>
                        <td>${t(r?.ru||"—")}</td>
                        <td>${p.is_correct?`<span class="badge ok">${t(d("stat_res_ok"))}${p.rating===3?` · ${t(d("quiz_rate_easy"))}`:p.rating===1?` · ${t(d("quiz_rate_hard"))}`:""}</span>`:`<span class="badge danger-badge">${t(d("stat_res_err"))}</span>`}</td>
                        <td class="small muted">${p.stage_before??0} → <b>${p.stage_after??0}</b></td>
                        <td class="small muted">${t(v)}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `}bindEvents(e,s,a,d,n,l){e.querySelectorAll("[data-srs-sub]").forEach(h=>{h.addEventListener("click",()=>{this.subTab=h.dataset.srsSub||"dictionary",d()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",a.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,d()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,d()}),e.querySelectorAll("[data-pick-goal]").forEach(h=>{h.addEventListener("click",async()=>{if(!a.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",a.onRequireSignIn();return}const p=Number(h.dataset.pickGoal);try{await ma(p),this.choosingGoal=!1,this.flash=s.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${p} ${ua(p,["новое слово","новых слова","новых слов"])} в день!`,await n()}catch(r){this.flash=`Ошибка сохранения уровня: ${r.message}`,await n()}})});const o=()=>{const h=Ke(s.words,s.progressMap,3,s.todayLog?.new_ids??[]);if(!h.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,a);return}He.openDailyNorm({log:{student_id:a.studentId||"",day:s.todayStr,goal:3,new_ids:h.map(p=>p.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:s.words,harakatMode:a.harakatMode,currentStreak:a.profile?.streak??0,onFinished:n})};e.querySelector("#srs-start-extra")?.addEventListener("click",o),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!a.studentId||!a.profile?.daily_goal){a.onRequireSignIn();return}try{let h=s.todayLog;if(!h){const p=a.profile.daily_goal,r=ze(s.words,s.progressMap,s.todayStr,999).length,v=Ke(s.words,s.progressMap,Kt(p,r)),c=ze(s.words,s.progressMap,s.todayStr,Ut[p]);h=await ha(v.map(m=>m.id),c.map(m=>m.id))}He.openDailyNorm({log:h,extraMode:!1,allWords:s.words,harakatMode:a.harakatMode,currentStreak:a.profile.streak,onFinished:n,onStartExtra:pt(s.words,s.progressMap)>h.new_ids.length?o:void 0})}catch(h){this.flash=`Не удалось запустить норму: ${h.message}`,await n()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const h=Qt(s);h.length&&He.openWorkout({title:E(W.prefs.lang,"srs_train_badge"),targetWords:h,allWords:s.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!s.todayTraining,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-filter]").forEach(h=>{h.addEventListener("click",()=>{this.filter=h.dataset.dictFilter||"all",d()})});const u=e.querySelector("#srs-dict-search");u?.addEventListener("input",()=>{this.searchQuery=u.value;const h=u.selectionStart??this.searchQuery.length;d();const p=e.querySelector("#srs-dict-search");p&&(p.focus(),p.setSelectionRange(h,h))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const p=(this.filter==="favorites"?l.favWords:this.filter==="difficult"?l.difficultWords:this.filter==="learning"?l.learningWords:this.filter==="learned"?l.learnedWords:s.words).slice(0,12);p.length<2||He.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:p,allWords:s.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!a.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-say]").forEach(h=>{h.addEventListener("click",()=>{const p=s.words.find(r=>r.id===Number(h.dataset.dictSay));p&&Z.speakArabic(p.ar_vocalized,"m",p.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(h=>{h.addEventListener("click",async()=>{const p=Number(h.dataset.toggleFav),r=s.favorites.has(p),v=await qs(a.studentId,p,r);v?s.favorites.add(p):s.favorites.delete(p),h.textContent=v?"★":"☆",h.classList.toggle("fav-active",v)})})}}async function Ni(i,e){let s={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},a=null,d=[],n={},l=null,o={};const u=async()=>{s=await za(e.studentId),n={};for(const[p,r]of Object.entries(s.writtenSubs))r.files?.length&&(n[p]=await js(r.files))},h=()=>{if(a){const p=a;i.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${t(Ce[p.type])}</span>
              <h3 style="margin:6px 0 0">${t(p.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,i.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{a=null,h()});const r=i.querySelector("#hw-runner-slot");r&&new Fe().mount(r,{exercises:d,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(v,c)=>{await Ba(p.id,v,c),a=null,l=`✓ Домашнее задание «${p.title}» сдано (${v}%)! Начислено +25 XP за первое выполнение.`,await u(),h(),await e.onChanged()}});return}i.innerHTML=`
      ${l?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${t(l)}</b></div>`:""}

      <div class="srs-top-cards" style="margin-bottom:16px">
        <!-- Мои группы + Вход по коду приглашения -->
        <section class="card">
          <h3 style="margin:0 0 8px">${t(E(W.prefs.lang,"hw_group_title"))}</h3>
          ${s.groups.length===0?`<p class="small muted" style="margin:0 0 12px">
                   ${t(E(W.prefs.lang,"hw_group_solo_desc"))}
                 </p>`:`
                <div class="list-stack" style="margin-bottom:12px">
                  ${s.groups.map(p=>`
                    <div class="admin-item-row" style="padding:10px 12px">
                      <div>
                        <b>${t(p.name)}</b>
                        <div class="small muted">${t(Qe(p.section))}</div>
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
              placeholder="${t(E(W.prefs.lang,"hw_group_code_ph"))}"
              maxlength="12"
              class="admin-select"
              style="width:170px;text-transform:uppercase;font-weight:700"
            />
            <button class="btn sm" type="submit">${t(E(W.prefs.lang,"hw_group_join"))}</button>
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
            ${s.assignments.map(p=>{const r=s.groups.find(c=>c.id===p.group_id)?.name||"Группа";if(p.type==="written"){const c=s.writtenSubs[p.id],m=n[p.id]??[],b=s.refs[p.id],_=c?c.status==="checked"?'<span class="badge ok">✓ Зачтено преподавателем</span>':c.status==="redo"?'<span class="badge danger-badge">↻ Отправлено на доработку</span>':'<span class="badge">⏳ Отправлено на проверку</span>':'<span class="badge">Не сдано</span>';return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${t(r)}</span>
                          <span class="badge">${t(Ce[p.type])}</span>
                          ${p.due_date?`<span class="small muted">Срок: <b>${t(p.due_date)}</b></span>`:""}
                        </div>
                        ${_}
                      </div>

                      <h4 style="margin:4px 0 6px;font-size:17px">${t(p.title)}</h4>
                      ${p.instructions?`<p class="small muted" style="margin:0 0 10px">${t(p.instructions)}</p>`:""}

                      ${c?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>Комментарий преподавателя:</b> ${t(c.teacher_comment)}
                             </div>`:""}

                      ${c&&b?`<div style="padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed var(--gold);margin-bottom:10px;font-size:14px">
                               <b>🔑 Эталон для самопроверки:</b>
                               <div style="margin-top:4px;white-space:pre-wrap">${t(b)}</div>
                             </div>`:""}

                      ${m.length?`<div class="small muted" style="margin-bottom:6px">Ваши загруженные фото тетради (${m.length}):</div>
                             <div class="row" style="gap:8px;margin-bottom:10px">
                               ${m.map(f=>f.name.toLowerCase().endsWith(".pdf")?`<a href="${t(f.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${t(f.name)}</a>`:`<a href="${t(f.url)}" target="_blank" rel="noopener">
                                          <img src="${t(f.url)}" alt="${t(f.name)}" style="width:76px;height:76px;object-fit:cover;border-radius:10px;border:1px solid var(--border)" />
                                        </a>`).join("")}
                             </div>`:""}

                      ${o[p.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>${t(o[p.id])}</b>
                             </div>`:""}

                      <details ${!c||c.status==="redo"?"open":""}>
                        <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                          ${c?"Обновить ответ или прикрепить новые фото тетради":"✍️ Сдать письменную работу / фото тетради (+25 XP)"}
                        </summary>
                        <form class="form-submit-written" data-asg-id="${p.id}" style="margin-top:10px">
                          <div class="field">
                            <label class="small">Письменный ответ или комментарий к работе</label>
                            <textarea
                              name="note"
                              rows="2"
                              class="admin-textarea"
                              placeholder="Можете написать арабский текст или комментарий к фото тетради..."
                            >${t(c?.note||"")}</textarea>
                          </div>
                          <div class="field">
                            <label class="small">Фото тетради или PDF (до 10 файлов, до 10 МБ)</label>
                            <input type="file" name="files" accept="image/jpeg,image/png,image/webp,application/pdf" multiple />
                          </div>
                          <button type="submit" class="btn sm">Отправить работу преподавателю</button>
                        </form>
                      </details>
                    </div>
                  `}const v=s.quizSubs[p.id];return`
                  <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                    <div class="row" style="justify-content:space-between;margin-bottom:6px">
                      <div class="row" style="gap:6px">
                        <span class="badge">${t(r)}</span>
                        <span class="badge">${t(Ce[p.type])}</span>
                        ${p.due_date?`<span class="small muted">Срок: <b>${t(p.due_date)}</b></span>`:""}
                      </div>
                      ${v?`<span class="badge ok">✓ Сдано: ${v.score}%</span>`:`<span class="badge">Вопросов: ${p.question_count}</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${t(p.title)}</h4>
                    ${p.instructions?`<p class="small muted" style="margin:0 0 10px">${t(p.instructions)}</p>`:""}
                    ${v?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>Комментарий преподавателя:</b> ${t(v.teacher_comment)}
                           </div>`:""}
                    ${o[p.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>${t(o[p.id])}</b>
                           </div>`:""}
                    <button type="button" class="btn sm" data-start-hw-quiz="${p.id}">
                      ${v?"Пройти повторно для улучшения балла":"▶ Начать выполнение (+25 XP)"}
                    </button>
                  </div>
                `}).join("")}
          </div>
        </section>
      `:""}
    `,i.querySelectorAll("[data-leave-group]").forEach(p=>{p.addEventListener("click",async()=>{const r=p.dataset.leaveGroup||"",v=p.dataset.groupName||"группы";window.confirm(`Покинуть учебную группу «${v}»?`)&&(await Ha(r),l=`Вы покинули группу «${v}».`,await u(),h(),await e.onChanged())})}),i.querySelectorAll("[data-start-hw-quiz]").forEach(p=>{p.addEventListener("click",async()=>{const r=p.dataset.startHwQuiz||"",v=s.assignments.find(c=>c.id===r);if(v){p.setAttribute("disabled","true"),p.textContent="Загрузка заданий…";try{delete o[r];const c=await Wa(r);if(!c.length){o[r]="В выбранном уроке пока нет опубликованных тестовых упражнений.",h();return}a=v,d=c,h()}catch(c){o[r]=`Ошибка загрузки задания: ${c.message}`,h()}}})}),i.querySelectorAll(".form-submit-written").forEach(p=>{p.addEventListener("submit",async r=>{r.preventDefault();const v=p.dataset.asgId||"",c=p.querySelector('textarea[name="note"]'),m=p.querySelector('input[type="file"]'),b=p.querySelector('button[type="submit"]'),_=(c?.value||"").trim(),f=m?.files,x=s.writtenSubs[v]?.files??[];if(!_&&(!f||f.length===0)&&x.length===0){o[v]="Напишите ответ или прикрепите хотя бы одно фото тетради.",h();return}b&&(b.disabled=!0,b.textContent="Загрузка файлов в защищённое хранилище…");try{let k=[...x];if(f&&f.length>0){const A=await Da(e.studentId,v,f);k=[...x,...A].slice(-10)}await Fa({assignmentId:v,note:_,files:k}),o[v]="✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!",await u(),h(),await e.onChanged()}catch(k){o[v]=`Не удалось отправить работу: ${k.message}`,h()}})})};await u(),h()}const Oi={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function Pi(i,e){const s=e.profile,a=e.overview,d=At(s?.tz||"Europe/Moscow"),[n,l,o,u,h]=await Promise.all([y.from("lesson_progress").select("*").eq("student_id",e.userId),y.from("word_progress").select("*").eq("student_id",e.userId),y.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),y.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),y.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",d).maybeSingle()]),p=at(),r=n.data??[],v=(a?.lessons??[]).filter(L=>L.status==="published"),c=new Set(v.map(L=>L.id)),m=new Set,b=new Set;for(const[L,V]of Object.entries(p)){const se=Number(L);c.has(se)&&(V.best_score>=me&&m.add(se),V.golden&&b.add(se))}for(const L of r)c.has(L.lesson_id)&&((L.best_score>=me||L.completed_at)&&m.add(L.lesson_id),L.golden&&b.add(L.lesson_id));const _=Math.max(1,v.length),f=Math.min(100,Math.round(m.size/_*100)),x=l.data??[],k=x.filter(L=>et(L)).length,A=x.filter(L=>L.stage>0&&L.stage<3&&!L.known).length,S=o.data??[],T=S.filter(L=>L.passed&&L.exams?.scope!=="placement").length,M=u.data??[],O=M.filter(L=>L.day===d).reduce((L,V)=>L+V.amount,0),j=a?.levels.find(L=>L.id===s?.current_level_id)||a?.levels.find(L=>L.number===1)||a?.levels.find(L=>L.number===0)||null,I=a?.modules.find(L=>L.id===s?.current_module_id)||a?.modules.find(L=>L.level_id===j?.id)||null,Q=W.prefs.lang,R=L=>E(Q,L),w=L=>L==="norm"?R("src_norm"):L==="training"?R("src_training"):L==="lesson_check"?R("src_lesson"):L==="skill"?R("src_skill"):L==="exam"?R("src_exam"):L==="hw"?R("src_hw"):Oi[L]||L,N=[{title:R("ach_1_t"),sub:R("ach_1_s"),unlocked:m.size>=1},{title:R("ach_2_t"),sub:R("ach_2_s"),unlocked:b.size>=1},{title:R("ach_3_t"),sub:R("ach_3_s"),unlocked:(s?.streak??0)>=3},{title:R("ach_4_t"),sub:R("ach_4_s"),unlocked:k>=25},{title:R("ach_5_t"),sub:R("ach_5_s"),unlocked:T>=1},{title:R("ach_6_t"),sub:R("ach_6_s"),unlocked:m.size>=12}],$=s?.role==="teacher"||s?.role==="admin",C=s?.role==="admin",F=C?R("role_admin"):s?.role==="teacher"?R("role_teacher"):R("role_student");i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

    <!-- Шапка профиля -->
    <section class="card" style="margin-bottom:16px">
      <div>
        <div class="row" style="gap:8px">
          <span class="badge ok">${t(s?.study_mode==="group"?R("prof_mode_group"):R("prof_mode_solo"))}</span>
          <span class="badge">${t(F)}</span>
        </div>
        <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${t(s?.full_name||e.userEmail)}</h1>
        <p class="small muted" style="margin:0">${t(e.userEmail)}</p>
        <p class="small muted" style="margin:4px 0 0">
          ${t(R("home_cur_level"))}: <b style="color:var(--ink)">${t(j?.title||"L1")}</b>
          ${I?` · ${t(R("study_module_word"))}: <b style="color:var(--ink)">${t(I.title)}</b>`:""}
        </p>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>${t(R("prof_total_prog"))}</span>
          <b>${m.size} / ${v.length} (${f}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${f}%"></div></div>
      </div>
    </section>

    ${$?`
      <!-- Ролевая панель управления (отображается ТОЛЬКО преподавателю и администратору — п. 5 ТЗ) -->
      <section class="card" style="margin-bottom:16px;border-color:var(--brand)">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div>
            <span class="badge ok">${t(R("prof_staff_badge"))}</span>
            <h3 style="margin:8px 0 4px">${t(R(C?"prof_staff_title_admin":"home_btn_teacher"))}</h3>
            <p class="small muted" style="margin:0">
              ${t(R(C?"prof_staff_desc_admin":"prof_staff_desc_teacher"))}
            </p>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="prof-open-teacher">
              ${Ns} <span>${t(R("home_btn_teacher"))}</span>
            </button>
            ${C?`<button type="button" class="btn sm" id="prof-open-admin">
                     ${Os} <span>${t(R("home_btn_admin"))}</span>
                   </button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Статистика обучения -->
    <div class="grid" style="margin-top:0;margin-bottom:16px">
      <div class="card">
        <div class="small muted">${t(R("home_lessons_passed"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${m.size}</div>
        <div class="small muted">${t(R("prof_golden_lessons"))}: <b>${b.size}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(R("prof_vocab_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--ok);margin:4px 0">${k}</div>
        <div class="small muted">${t(R("prof_vocab_sub"))}: <b>${A}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(R("prof_exams_title"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${T}</div>
        <div class="small muted">${t(R("prof_exams_sub"))}: <b>${S.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${t(R("prof_activity_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--brand);margin:4px 0">${s?.streak??0} ${t(R("home_unit_days"))}</div>
        <div class="small muted">${t(R("prof_activity_sub").replace("{x}",String(s?.xp??0)).replace("{t}",String(O)))}</div>
      </div>
    </div>

    <!-- Достижения ученика -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0">${t(R("prof_achievements"))}</h3>
        <span class="badge ok">${t(R("prof_opened_of"))}: ${N.filter(L=>L.unlocked).length} / ${N.length}</span>
      </div>
      <div class="ach-grid">
        ${N.map(L=>`
          <div class="ach-chip ${L.unlocked?"unlocked":""}">
            <div class="ach-dot">${L.unlocked?"✓":"•"}</div>
            <div>
              <div class="ach-title">${t(L.title)}</div>
              <div class="small muted">${t(L.sub)}</div>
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
          <span style="font-size:18px;font-weight:800">${t(R("prof_history_title"))}</span>
          <span class="badge">${M.length} ▾</span>
        </summary>
        <div style="margin-top:12px">
          ${M.length===0&&S.length===0?`<p class="small muted" style="margin:0">${t(R("prof_history_empty"))}</p>`:`
            <div class="list-stack" id="cab-history-list">
              ${M.map((L,V)=>{const se=new Date(L.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                    <div class="admin-item-row" ${V>=5?'data-hist-extra="1" style="display:none;padding:10px 12px"':'style="padding:10px 12px"'}>
                      <div>
                        <b>${t(w(L.source))}</b>
                        <div class="small muted">${t(se)}</div>
                      </div>
                      <span class="badge ok">+${L.amount} XP</span>
                    </div>
                  `}).join("")}
            </div>
            ${M.length>5?`<button type="button" class="btn outline sm" id="cab-history-more" style="margin-top:10px;width:100%">Показать все (${M.length})</button>`:""}
          `}
        </div>
      </details>
    </section>
  `,i.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),i.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),i.querySelector("#cab-history-more")?.addEventListener("click",L=>{i.querySelectorAll('[data-hist-extra="1"]').forEach(V=>{V.style.display=""}),L.currentTarget.remove()});const H=i.querySelector("#student-groups-hw-slot");H&&await Ni(H,{studentId:e.userId,harakatMode:s?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}function ce(i,e){let s=E(document.documentElement.lang,i);if(e)for(const[a,d]of Object.entries(e))s=s.replace(`{${a}}`,d);return s}class zi{selectedIndex=0;selectedForm="isolated";mount(e,s){const a=s.letters??[],d=s.harakat??[],n=s.audio_map??{};if(!a.length){e.innerHTML=`<p class="muted">${t(ce("alpha_empty"))}</p>`;return}const l=()=>{const o=a[this.selectedIndex]||a[0],u=[["isolated",ce("alpha_form_isolated")],["initial",ce("alpha_form_initial")],["medial",ce("alpha_form_medial")],["final",ce("alpha_form_final")]],h=o.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${a.map((r,v)=>`
            <button type="button" class="alpha-tab ${v===this.selectedIndex?"active":""}" data-letter-idx="${v}">
              <span class="ar alpha-tab-char">${t(r.char)}</span>
              <span>${t(r.name_ru)}</span>
            </button>
          `).join("")}
        </div>

        <div class="card alpha-spotlight">
          <div class="alpha-main">
            <div class="alpha-glyph-box">
              <div class="ar alpha-big-glyph">${t(o.char)}</div>
              <button type="button" class="btn outline sm" data-speak="${t(o.name_ar)}">
                ${oe} <span>${t(o.name_ru)} (${t(o.name_ar)})</span>
              </button>
            </div>
            <div class="alpha-details">
              <div class="row">
                <span class="badge ${o.connects_left?"ok":"warn"}">
                  ${t(o.connects_left?ce("alpha_connects_both"):ce("alpha_no_connect_left"))}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">${t(ce("alpha_sound_prefix"))}: ${t(o.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${t(o.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">${t(ce("alpha_positions_title"))}</div>
              <div class="forms-grid">
                ${u.map(([r,v])=>`
                  <button type="button" class="form-box ${this.selectedForm===r?"active":""}" data-form-key="${r}">
                    <span class="ar form-glyph">${t(o.forms[r])}</span>
                    <span class="small muted">${t(v)}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">${t(ce("alpha_syllables_title"))}</div>
              <div class="row">
                ${o.syllables.map(r=>`
                  <button type="button" class="syllable-btn" data-speak="${t(r)}">
                    <span class="ar">${t(r)}</span>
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
              <p class="small muted" style="margin:2px 0 0">${t(ce("alpha_tracing_hint",{g:h}))}</p>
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
            ${d.map(r=>`
              <div class="card">
                <div class="row" style="justify-content:space-between">
                  <b>${t(r.name)}</b>
                  <button type="button" class="syllable-btn sm" data-speak="${t(r.sample)}">
                    <span class="ar">${t(r.sample)}</span>
                  </button>
                </div>
                <p class="small muted" style="margin:8px 0 0">${t(r.desc)}</p>
              </div>
            `).join("")}
          </div>
        `:""}
      `,e.querySelectorAll("[data-letter-idx]").forEach(r=>{r.addEventListener("click",()=>{this.selectedIndex=Number(r.dataset.letterIdx||0),this.selectedForm="isolated",l()})}),e.querySelectorAll("[data-form-key]").forEach(r=>{r.addEventListener("click",()=>{this.selectedForm=r.dataset.formKey||"isolated",l()})}),e.querySelectorAll("[data-speak]").forEach(r=>{r.addEventListener("click",()=>{const v=r.dataset.speak||"";Z.speakArabic(v,"m",n[v]||null)})});const p=e.querySelector("#trace-canvas");p&&(this.initTracingCanvas(p,h),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(p,h)}))};l()}initTracingCanvas(e,s){const a=e.getContext("2d");if(!a)return;const d=e.width,n=e.height;a.clearRect(0,0,d,n),a.save(),a.strokeStyle="rgba(15, 110, 86, 0.25)",a.setLineDash([8,6]),a.lineWidth=2,a.beginPath(),a.moveTo(32,n*.68),a.lineTo(d-32,n*.68),a.stroke(),a.setLineDash([]),a.fillStyle="rgba(15, 110, 86, 0.55)",a.font="600 13px Manrope, sans-serif",a.textAlign="right",a.fillText(ce("alpha_rtl_arrow"),d-36,26),a.fillStyle="rgba(15, 110, 86, 0.16)",a.font='700 126px "Noto Naskh Arabic", "Amiri", serif',a.textAlign="center",a.textBaseline="alphabetic",a.direction="rtl",a.fillText(s,d/2,n*.68),a.restore();let l=!1;const o=h=>{const p=e.getBoundingClientRect();return{x:(h.clientX-p.left)*e.width/p.width,y:(h.clientY-p.top)*e.height/p.height}};e.onpointerdown=h=>{l=!0,e.setPointerCapture(h.pointerId);const p=o(h);a.strokeStyle="#0f6e56",a.lineWidth=7,a.lineCap="round",a.lineJoin="round",a.beginPath(),a.moveTo(p.x,p.y)},e.onpointermove=h=>{if(!l)return;const p=o(h);a.lineTo(p.x,p.y),a.stroke()};const u=()=>{l=!1};e.onpointerup=u,e.onpointercancel=u}}class Hi{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;playingSectionId=null;activeLineId=null;mount(e,s){this.harakat=s.initialHarakat,this.tab="main",this.rootFilter=null;const{bundle:a}=s,d=a.lesson.lesson_type==="alphabet",n=a.sections.some(v=>v.kind==="dialog"),l=a.sections.some(v=>v.kind==="text")||a.lesson.lesson_type==="reading",o=W.prefs.lang,u=v=>E(o,v),h=u(d?"les_tab_alphabet":l&&!n?"les_tab_reading":l&&n?"les_tab_dialog_text":"les_tab_dialog"),p=new Map(s.characters.map(v=>[v.id,v])),r=()=>{Z.stop(),this.playingSectionId=null,this.activeLineId=null;const v=[["main",h],["vocabulary",`${u("les_tab_vocab")} (${a.words.length})`],["grammar",u("les_tab_grammar")],["exercises",`${u("les_tab_exercises")} (${a.exercises.length})`],["final_check",u("les_tab_final")]];e.innerHTML=`
        <div class="lesson-topbar">
          <button type="button" class="btn outline sm" id="lesson-back">${t(u("les_back"))}</button>
          <div class="row">
            <div class="seg-group" role="group">
              ${[["full",u("les_harakat_full")],["endings",u("les_harakat_endings")],["plain",u("les_harakat_plain")]].map(([m,b])=>`<button type="button" class="seg-btn ${this.harakat===m?"active":""}" data-harakat="${m}">${t(b)}</button>`).join("")}
            </div>
            <button type="button" class="seg-btn ${this.showTranslation?"active":""}" id="toggle-tr">
              ${t(this.showTranslation?u("les_tr_on"):u("les_tr_off"))}
            </button>
          </div>
        </div>

        <section class="card lesson-banner">
          <div class="row" style="justify-content:space-between">
            <span class="badge ok">${t(u(d?"les_tab_alphabet":l&&!n?"les_tab_reading":"les_main_course"))} · ~${a.lesson.estimated_min} ${t(u("study_min"))}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,30px)">${t(a.lesson.title)}</h1>
          ${a.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${t(ie(a.lesson.title_ar,this.harakat))}</div>`:""}
          ${a.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${t(a.lesson.summary)}</p>`:""}
        </section>

        ${a.sources.length?this.renderIslamicSources(a.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${v.map(([m,b])=>`<button type="button" class="ltab ${this.tab===m?"active":""}" data-ltab="${m}">${b}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{Z.stop(),s.onBack()}),e.querySelectorAll("[data-harakat]").forEach(m=>{m.addEventListener("click",()=>{this.harakat=m.dataset.harakat||"full",r()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,r()}),e.querySelectorAll("[data-ltab]").forEach(m=>{m.addEventListener("click",()=>{this.tab=m.dataset.ltab||"main",r()})}),e.querySelectorAll("[data-speak-source]").forEach(m=>{m.addEventListener("click",()=>{const b=m.dataset.speakSource||"",_=m.dataset.sourceAudio||null,f=m.dataset.sourceType==="quran";Z.speakArabic(b,"m",_,!f)})});const c=e.querySelector("#lesson-tab-body");if(c)if(this.tab==="main")if(d){const m=a.sections.find(b=>b.kind==="alphabet");new zi().mount(c,m?.config||{})}else this.renderDialogs(c,a,p);else this.tab==="vocabulary"?this.renderVocabulary(c,a,s.studentId,s):this.tab==="grammar"?this.renderGrammar(c,a):this.tab==="exercises"?new Fe().mount(c,{exercises:a.exercises,harakatMode:this.harakat,finalCheckMode:!1}):this.tab==="final_check"&&this.renderFinalCheck(c,s)};r()}renderIslamicSources(e){return e.map(s=>{let a=s.title;const d=W.prefs.lang;if(s.source_type==="quran"&&s.surah_name_ru&&s.ayah_from){const n=s.ayah_to&&s.ayah_to!==s.ayah_from?`${s.ayah_from}–${s.ayah_to}`:`${s.ayah_from}`;a=E(d,"les_quran_cite").replace("{num}",String(s.surah_number??"")).replace("{name}",s.surah_name_ru).replace("{ayah}",n)}else if(s.source_type==="hadith"&&s.collection_name){const n=s.authenticity_grade==="sahih"?E(d,"les_hadith_sahih"):s.authenticity_grade||"";a=E(d,"les_hadith_cite").replace("{col}",s.collection_name).replace("{num}",s.hadith_number?`, № ${s.hadith_number}`:"").replace("{grade}",n)}return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">${t(E(W.prefs.lang,"les_source_verified"))}</span>
                ${s.source_type==="quran"?`<span class="badge">${t(E(W.prefs.lang,"les_reciter_husary"))}</span>`:""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${t(s.ar_text)}"
                data-source-audio="${t(s.audio_url||"")}"
                data-source-type="${t(s.source_type)}"
              >
                ${oe} <span>${t(E(W.prefs.lang,"les_listen"))}</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${t(ie(s.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${t(s.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${t(a)}</div>
          </aside>
        `}).join("")}renderDialogs(e,s,a){const d=s.sections.filter(h=>h.kind==="dialog"||h.kind==="text"),n=s.lesson.lesson_type==="reading",l=d.length>0?d.map(h=>({id:h.id,kind:h.kind==="text"||n?"text":"dialog",title:h.title,titleAr:h.title_ar,lines:s.lines.filter(p=>p.section_id===h.id)})):[{id:0,kind:n?"text":"dialog",title:n?"Текст для чтения":"Диалог урока",titleAr:null,lines:s.lines}],o=l.every(h=>h.kind==="text"),u=()=>{const h=W.prefs.lang,p=r=>E(h,r);e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${t(p(o?"les_reading_hint":"les_dialog_hint"))}
        </p>
        ${l.map(r=>r.kind==="text"?`
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${t(r.title)}</h3>
                      ${r.titleAr?`<div class="ar small muted">${t(ie(r.titleAr,this.harakat))}</div>`:""}
                    </div>
                    <div class="row" style="gap:8px">
                      ${this.showTranslation?`
                        <div class="seg-group" role="group">
                          <button type="button" class="seg-btn ${this.readingTrMode==="paragraph"?"active":""}" data-tr-mode="paragraph">${t(p("les_tr_paragraph"))}</button>
                          <button type="button" class="seg-btn ${this.readingTrMode==="sentences"?"active":""}" data-tr-mode="sentences">${t(p("les_tr_sentences"))}</button>
                        </div>
                      `:""}
                      <button type="button" class="btn sm ${this.playingSectionId===r.id?"gold":""}" data-play-scene="${r.id}">
                        ${this.playingSectionId===r.id?`${Bt} <span>${t(p("les_stop"))}</span>`:`${Dt} <span>${t(p("les_play_all_text"))}</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${r.lines.map((v,c)=>`
                            <div class="reading-sentence-row ${this.activeLineId===v.id?"speaking":""}" data-line-id="${v.id}">
                              <div class="reading-sentence-num">${c+1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${t(ie(v.ar_vocalized,this.harakat))}</div>
                                <div class="reading-ru-line">${t(v.ru)}</div>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `:`
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${r.lines.map(v=>`<span class="reading-sentence ${this.activeLineId===v.id?"speaking":""}" data-line-id="${v.id}" title="Нажмите, чтобы прослушать это предложение">${t(ie(v.ar_vocalized,this.harakat))}</span>`).join(" ")}
                      </div>
                      ${this.showTranslation?`
                        <div class="reading-divider" aria-hidden="true"><span>${t(p("les_tr_divider"))}</span></div>
                        <div class="reading-tr-prose">
                          ${r.lines.map(v=>`<span class="reading-tr-sentence ${this.activeLineId===v.id?"speaking":""}" data-line-id="${v.id}">${t(v.ru)}</span>`).join(" ")}
                        </div>
                      `:""}
                    </div>
                  `}
                </article>
              `:`
              <div class="card" style="margin-bottom:16px">
                <div class="row" style="justify-content:space-between;margin-bottom:14px">
                  <div>
                    <h3 style="margin:0">${t(r.title)}</h3>
                    ${r.titleAr?`<div class="ar small muted">${t(ie(r.titleAr,this.harakat))}</div>`:""}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId===r.id?"gold":""}" data-play-scene="${r.id}">
                    ${this.playingSectionId===r.id?`${Bt} <span>${t(p("les_stop"))}</span>`:`${Dt} <span>${t(p("les_play_all_dialog"))}</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${r.lines.map(v=>{const c=v.character_id?a.get(v.character_id):void 0,m=c?.name_ru||"",b=v.speaker_name_ar||c?.name_ar||"",_=this.activeLineId===v.id;return`
                        <div class="dlg-line slot-${v.speaker_slot} ${_?"speaking":""}" data-line-id="${v.id}">
                          <div class="dlg-avatar slot-${v.speaker_slot}">
                            <span class="ar">${t((b||"أ").slice(0,1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${t(m)}</span>
                              ${b?`<span class="ar small muted">${t(ie(b,this.harakat))}</span>`:""}
                            </div>
                            <div class="ar dlg-ar">${t(ie(v.ar_vocalized,this.harakat))}</div>
                            ${this.showTranslation?`<div class="dlg-ru">${t(v.ru)}</div>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `).join("")}
      `,e.querySelectorAll("[data-tr-mode]").forEach(r=>{r.addEventListener("click",()=>{this.readingTrMode=r.dataset.trMode||"paragraph",u()})}),e.querySelectorAll("[data-line-id]").forEach(r=>{r.addEventListener("click",()=>{const v=Number(r.dataset.lineId),c=s.lines.find(m=>m.id===v);c&&(this.playingSectionId=null,this.activeLineId=c.id,u(),Z.speakArabic(c.ar_vocalized,c.voice,c.audio_url).then(()=>{this.activeLineId===c.id&&(this.activeLineId=null,u())}))})}),e.querySelectorAll("[data-play-scene]").forEach(r=>{r.addEventListener("click",()=>{const v=Number(r.dataset.playScene);if(this.playingSectionId===v){Z.stop(),this.playingSectionId=null,this.activeLineId=null,u();return}const c=l.find(m=>m.id===v);c&&(this.playingSectionId=v,Z.playDialogSequence(c.lines,m=>{this.activeLineId=m,m===null&&(this.playingSectionId=null),u()}))})})};u()}renderVocabulary(e,s,a,d){const n=[...new Set(s.words.map(r=>r.root).filter(r=>!!r))],l=this.rootFilter?s.words.filter(r=>r.root===this.rootFilter):s.words,o=Tt(),u=d?.practicedWordIds??new Set,h=s.words.filter(r=>u.has(r.id)).length,p=r=>E(W.prefs.lang,r);e.innerHTML=`
      ${s.words.length>0&&d?.onPracticeLessonWords?`
        <div class="card" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <b>${t(p("les_vocab_practice_title"))}</b>
            <div class="small muted"><b>${h}</b> / <b>${s.words.length}</b> (≥ 70%)</div>
          </div>
          <button type="button" class="btn sm" id="lesson-practice-words">${t(p("les_vocab_practice_btn"))}</button>
        </div>
      `:""}
      ${n.length?`
        <div class="card" style="margin-bottom:14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">${t(p("les_roots_nav"))}</div>
          <div class="row">
            <button type="button" class="seg-btn ${this.rootFilter===null?"active":""}" data-root="">${t(p("srs_filter_all"))} (${s.words.length})</button>
            ${n.map(r=>`<button type="button" class="seg-btn ${this.rootFilter===r?"active":""}" data-root="${t(r)}"><span class="ar">${t(r)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${l.map(r=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${r.part_of_speech?`<span class="badge">${t(Lt(r.part_of_speech))}</span>`:""}
                ${r.gender?`<span class="badge">${t(E(W.prefs.lang,r.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
                ${u.has(r.id)?`<span class="badge ok">${t(p("les_in_practice"))}</span>`:""}
              </div>
              <div class="row" style="gap:6px">
                <button
                  type="button"
                  class="icon-btn ${o.has(r.id)?"fav-active":""}"
                  title="${o.has(r.id)?"Убрать из избранного":"В избранное"}"
                  data-fav-word="${r.id}"
                >${o.has(r.id)?"★":"☆"}</button>
                <button type="button" class="icon-btn" title="Прослушать слово" data-speak-word="${r.id}">
                  ${oe}
                </button>
              </div>
            </div>

            <div class="ar vocab-ar">${t(ie(r.ar_vocalized,this.harakat))}</div>
            ${r.transcription?`<div class="small muted">[${t(r.transcription)}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${t(r.ru)}</div>`:""}

            <div class="vocab-meta">
              ${r.plural_ar?`<div><span class="muted">${t(p("srs_plural"))}:</span> <span class="ar" style="font-size:18px">${t(ie(r.plural_ar,this.harakat))}</span></div>`:""}
              ${r.root?`<div><span class="muted">${t(p("srs_root"))}:</span> <button type="button" class="link-chip ar" data-root="${t(r.root)}">${t(r.root)}</button></div>`:""}
            </div>

            ${r.grammar_notes?`<p class="small muted" style="margin:8px 0 0" dir="ltr">${this.renderMixedArabic(r.grammar_notes)}</p>`:""}

            ${r.examples.length?`
              <div class="vocab-examples">
                ${r.examples.map(v=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${t(v.ar_vocalized)}" data-speak-we-url="${t(v.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${t(ie(v.ar_vocalized,this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${oe}</span>
                    </div>
                    ${this.showTranslation?`<div class="small muted">${t(v.ru)}</div>`:""}
                  </div>
                `).join("")}
              </div>
            `:""}
          </article>
        `).join("")}
      </div>
    `,e.querySelector("#lesson-practice-words")?.addEventListener("click",()=>{d?.onPracticeLessonWords?.()}),e.querySelectorAll("[data-root]").forEach(r=>{r.addEventListener("click",()=>{const v=r.dataset.root||"";this.rootFilter=v||null,this.renderVocabulary(e,s,a,d)})}),e.querySelectorAll("[data-fav-word]").forEach(r=>{r.addEventListener("click",async()=>{const v=Number(r.dataset.favWord),c=await qs(a,v,o.has(v));c?o.add(v):o.delete(v),r.textContent=c?"★":"☆",r.classList.toggle("fav-active",c)})}),e.querySelectorAll("[data-speak-word]").forEach(r=>{r.addEventListener("click",()=>{const v=Number(r.dataset.speakWord),c=s.words.find(m=>m.id===v);c&&Z.speakArabic(c.ar_vocalized,"m",c.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(r=>{r.addEventListener("click",()=>{const v=r.dataset.speakWe||"",c=r.dataset.speakWeUrl||null;Z.speakArabic(v,"m",c)})})}renderGrammar(e,s){if(!s.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=s.grammar.map(a=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${t(a.title)}</h2>
        ${a.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${t(a.title_ar)}</div>`:""}
        <div class="gram-prose">${Vs(a.explanation_md)}</div>

        ${(a.tables_json||[]).map(d=>`
          <div class="table-wrap" style="margin-top:16px">
            ${d.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${t(d.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${d.headers.map(n=>`<th>${t(n)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${d.rows.map(n=>`<tr>${n.map(l=>{const o=/[\u0600-\u06FF]/.test(l),u=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(l);return o&&!u?`<td class="ar" dir="rtl" style="font-size:20px">${t(ie(l,this.harakat))}</td>`:o?`<td dir="ltr">${this.renderMixedArabic(l)}</td>`:`<td>${t(l)}</td>`}).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(a.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">${t(E(W.prefs.lang,"les_gram_compare"))}</h3>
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
          <h3 style="margin:18px 0 8px">${t(E(W.prefs.lang,"les_gram_examples"))}</h3>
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
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(a=>{a.addEventListener("click",()=>{Z.speakArabic(a.dataset.speakGram||"","m",a.dataset.speakGramUrl||null)})})}renderFinalCheck(e,s){const a=n=>E(W.prefs.lang,n),d=s.bundle.exercises.filter(n=>n.type!=="pronunciation_repeat");e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">${t(a("les_final_title"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ≥ <b>${me}%</b> (≥ <b>90%</b> — ${t(a("study_golden"))})
        </p>
        <button type="button" class="btn gold" id="start-final-check">${t(a("les_final_start"))} (${d.length})</button>
      </div>
      <div id="final-runner-slot"></div>
    `,e.querySelector("#start-final-check")?.addEventListener("click",()=>{const n=e.querySelector("#final-runner-slot");n&&new Fe().mount(n,{exercises:d,harakatMode:this.harakat,finalCheckMode:!0,onComplete:async(l,o)=>{await aa(s.studentId,s.bundle.lesson.id,l,o.map(r=>({prompt:r.prompt,yours:r.yours,expected:r.expected}))),await s.onProgressUpdated();const u=l>=me,h=W.prefs.lang,p=document.createElement("div");p.className="card",p.style.marginBottom="14px",p.style.borderColor=u?"var(--ok)":"var(--danger)",p.innerHTML=`
            <span class="badge ${u?"ok":"danger-badge"}">
              ${t((u?E(h,"les_passed_badge"):E(h,"les_failed_badge")).replace("{pct}",String(l)).replace("{need}",String(me)))}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${t((u?E(h,"les_passed_desc"):E(h,"les_failed_desc")).replace("{need}",String(me)))}
            </p>
            <div class="row" style="gap:8px">
              ${s.bundle.words.length>0&&s.onPracticeLessonWords?`<button type="button" class="btn sm" id="final-practice-words">${t(E(h,"les_practice_words_btn"))}</button>`:""}
              <button type="button" class="btn outline sm" id="final-back-module">${t(E(h,"les_back_module_btn"))}</button>
            </div>
          `,n.prepend(p),p.querySelector("#final-practice-words")?.addEventListener("click",()=>{s.onPracticeLessonWords?.()}),p.querySelector("#final-back-module")?.addEventListener("click",()=>{Z.stop(),s.onBack()})}})})}renderMixedArabic(e){const s=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;let a="",d=0;for(const n of e.matchAll(s)){const l=n.index??0;l>d&&(a+=t(e.slice(d,l))),a+=`<span class="ar-inline" dir="rtl">${t(ie(n[0],this.harakat))}</span>`,d=l+n[0].length}return d<e.length&&(a+=t(e.slice(d))),a}renderCompareSide(e){const s=/[\u0600-\u06FF]/.test(e),a=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(e);return s&&!a?`<div class="ar" dir="rtl" style="font-size:20px">${t(ie(e,this.harakat))}</div>`:s?`<div dir="ltr" style="font-size:15px;line-height:1.5">${this.renderMixedArabic(e)}</div>`:`<div style="font-size:15px">${t(e)}</div>`}}const cs='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';async function zs(i){document.getElementById("ar-notif-backdrop")?.remove();const e=document.createElement("div");e.id="ar-notif-backdrop",e.className="settings-backdrop",e.innerHTML=`
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top">✕</button>
      </div>
      <div id="notif-body-slot">
        <p class="small muted">Загрузка уведомлений…</p>
      </div>
    </div>
  `,document.body.appendChild(e);const s=()=>{e.remove()};e.addEventListener("click",l=>{l.target===e&&s()}),e.querySelector("#notif-close-top")?.addEventListener("click",s);const a=e.querySelector("#notif-body-slot");if(!a)return;let d=[];const n=()=>{const l=d.filter(o=>!o.read_at).length;if(i.onUnreadChanged(l),!d.length){a.innerHTML=`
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
        ${d.map(o=>{const u=!o.read_at;return`
              <div
                class="notif-card ${u?"unread":""}"
                data-notif-id="${t(o.message_id)}"
                style="padding:12px 14px;border-radius:14px;border:1.5px solid ${u?"var(--brand)":"var(--border)"};background:${u?"var(--brand-soft)":"var(--bg)"}"
              >
                <div class="row" style="justify-content:space-between;margin-bottom:4px">
                  <div class="row" style="gap:6px">
                    ${u?'<span class="badge ok">Новое</span>':""}
                    ${o.audience_label?`<span class="badge">${t(o.audience_label)}</span>`:""}
                  </div>
                  <span class="small muted">${new Date(o.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}</span>
                </div>
                <div style="font-weight:800;margin-bottom:4px">${t(o.title)}</div>
                ${o.body?`<div class="small" style="white-space:pre-wrap;opacity:.92">${t(o.body)}</div>`:""}
                ${o.assignment_id?`<div style="margin-top:8px">
                         <button type="button" class="btn sm" data-goto-hw="${t(o.message_id)}">Открыть задание →</button>
                       </div>`:o.audience_label&&o.audience_label.includes("эфир")||o.body.includes("#live")?`<div style="margin-top:8px">
                         <button type="button" class="btn gold sm" data-goto-live="${t(o.message_id)}">📹 Войти в прямой эфир →</button>
                       </div>`:""}
              </div>
            `}).join("")}
      </div>
      <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
    `,a.querySelector("#notif-done-btn")?.addEventListener("click",s),a.querySelector("#notif-read-all")?.addEventListener("click",async()=>{await Ga();const o=new Date().toISOString();d=d.map(u=>({...u,read_at:u.read_at||o})),n()}),a.querySelectorAll("[data-notif-id]").forEach(o=>{o.addEventListener("click",async()=>{const u=o.dataset.notifId||"",h=d.find(p=>p.message_id===u);h&&!h.read_at&&(h.read_at=new Date().toISOString(),await vt(u),n())})}),a.querySelectorAll("[data-goto-hw]").forEach(o=>{o.addEventListener("click",async u=>{u.stopPropagation();const h=o.dataset.gotoHw||"";await vt(h),i.onUnreadChanged(d.filter(p=>!p.read_at&&p.message_id!==h).length),s(),i.onOpenHomework()})}),a.querySelectorAll("[data-goto-live]").forEach(o=>{o.addEventListener("click",async u=>{u.stopPropagation();const h=o.dataset.gotoLive||"";await vt(h),i.onUnreadChanged(d.filter(p=>!p.read_at&&p.message_id!==h).length),s(),i.onOpenLive&&i.onOpenLive()})})};try{d=await Ua(i.studentId),n()}catch(l){a.innerHTML=`<p class="small muted">Не удалось загрузить уведомления: ${t(l.message)}</p>`}}function Wi(i,e){const s=W.prefs.lang,a=f=>E(s,f),d=e.overview,n=e.progression,l=d?.lessons??[],o=d?.chapters??[],u=d?.modules??[],h=d?.levels??[];let p=e.selectedLevelId;if(p===null||!h.some(f=>f.id===p)){const f=e.profile?.current_level_id?h.find(A=>A.id===e.profile?.current_level_id&&(!n||n.unlockedLevelIds.has(A.id))):void 0,x=h.find(A=>u.some(S=>S.level_id===A.id)&&(!n||n.unlockedLevelIds.has(A.id))),k=h.find(A=>u.some(S=>S.level_id===A.id));p=(f??x??k??h[0])?.id??null}const r=e.activeModuleId!==null?u.find(f=>f.id===e.activeModuleId):void 0,v=r?n?.modules.get(r.id):void 0;if(r&&(!v||v.unlocked)){const f=h.find(M=>M.id===r.level_id),x=o.filter(M=>M.module_id===r.id),k=x.flatMap(M=>l.filter(O=>O.chapter_id===M.id)),A=k.filter(M=>!!n?.lessons.get(M.id)?.passed).length,S=k.length>0?Math.round(A/k.length*100):0,T=Array.isArray(r.objectives)?r.objectives:[];i.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">${t(a("study_all_modules"))}</button>
        <div class="row" style="gap:8px">
          ${f?`<span class="badge">${t(f.code)} · ${t(f.title)}</span>`:""}
          <span class="badge ok">${t(a("study_credited"))}: ${A}/${k.length} (${S}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${t(r.title)}</h1>
        ${r.title_ar?`<div class="ar" style="font-size:24px;color:var(--brand)">${t(r.title_ar)}</div>`:""}
        ${r.description?`<p class="small muted" style="margin:8px 0 0">${t(r.description)}</p>`:""}
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${S}%"></div>
        </div>
        ${T.length>0&&s==="ru"?`
          <details class="mod-objectives">
            <summary class="small">${t(a("study_objectives"))} (${T.length})</summary>
            <ul>
              ${T.map(M=>`<li class="small muted">${t(String(M))}</li>`).join("")}
            </ul>
          </details>
        `:""}
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${x.map(M=>{const O=n?.chapters.get(M.id),j=!O||O.unlocked,I=l.filter(R=>R.chapter_id===M.id),Q=I.filter(R=>!!n?.lessons.get(R.id)?.passed).length;return`
              <section class="card chapter-group-card ${j?"":"is-locked"}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${t(M.title)}</div>
                      ${j?O?.completed?`<span class="badge ok">${kt} <span>${t(a("study_chapter_done"))}</span></span>`:"":`<span class="badge lock-badge">${pe} <span>${t(a("home_in_order"))}</span></span>`}
                    </div>
                    ${M.theme?`<div class="small muted">${t(M.theme)}</div>`:""}
                  </div>
                  <span class="badge ${Q===I.length&&I.length>0?"ok":""}">
                    ${Q}/${I.length} ${t(a("home_unit_les"))}
                  </span>
                </div>

                ${!j&&O?.lockReason?`<div class="gate-lock-note">${pe} <span>${t(O.lockReason)}</span></div>`:""}

                <div class="list-stack" style="margin-top:10px">
                  ${I.map(R=>{const w=n?.lessons.get(R.id),N=!w||w.unlocked,$=R.lesson_type==="alphabet"?a("study_lesson_alphabet"):R.lesson_type==="reading"?a("study_lesson_reading"):a("study_lesson_dialog");return`
                        <button
                          type="button"
                          class="lesson-row-btn ${N?"":"is-locked"}"
                          data-study-lesson="${R.id}"
                          ${N?"":"disabled"}
                        >
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${t($)}</span>
                              <span class="small muted">~${R.estimated_min} ${t(a("study_min"))}</span>
                              ${w&&w.bestScore>0?w.golden?`<span class="badge ok">${t(a("study_golden"))} · ${w.bestScore}%</span>`:w.passed?`<span class="badge ok">${t(a("study_passed"))} · ${w.bestScore}%</span>`:`<span class="badge warn">${w.bestScore}% (≥ ${me}%)</span>`:N?"":`<span class="badge lock-badge">${pe} <span>${t(a("home_locked"))}</span></span>`}
                            </div>
                            <div class="lesson-row-title">${t(R.title)}</div>
                            ${R.title_ar?`<div class="ar small muted lesson-row-ar">${t(R.title_ar)}</div>`:""}
                            ${!N&&j&&w?.lockReason?`<div class="small muted" style="margin-top:3px">${t(w.lockReason)}</div>`:""}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">${N?"→":pe}</span>
                        </button>
                      `}).join("")}
                </div>

                ${j&&O?`
                  <div class="chapter-gate-box">
                    <div class="chapter-gate-title">${t(a("study_chapter_gate"))}</div>
                    <div class="chapter-gate-steps">
                      <div class="gate-step-chip ${O.lessonsOk?"done":""}">
                        <span>${O.lessonsOk?"✓":"1."} ${t(a("gate_ch_lessons"))} (≥ ${me}%): <b>${O.lessonsPassed}/${O.lessonsTotal}</b></span>
                      </div>
                      <div class="gate-step-chip ${O.wordsOk?"done":""}">
                        <span>${O.wordsOk?"✓":"2."} ${t(a("gate_ch_words"))} (≥ 70%): <b>${O.wordsPracticed}/${O.wordsTotal}</b> (${O.wordsPct}%)</span>
                      </div>
                      ${O.chapterExamId?`<div class="gate-step-chip ${O.examPassed?"done":""}">
                               <span>${O.examPassed?"✓":"3."} ${t(a("gate_ch_exam"))} (≥ 80%): <b>${t(O.examPassed?a("gate_exam_passed"):O.examReady?a("gate_exam_open"):a("home_in_order"))}</b></span>
                             </div>`:""}
                    </div>
                    <div class="row" style="margin-top:10px;gap:8px">
                      ${O.wordsTotal>0&&e.onPracticeChapterWords?`<button
                               type="button"
                               class="btn ${!O.wordsOk&&O.lessonsOk?"":"outline"} sm"
                               data-practice-chapter="${M.id}"
                             >
                               ${t(O.wordsOk?a("study_repeat_ch_words"):`${a("study_practice_ch_words")} (${a("gate_need_more").replace("{n}",String(Math.max(1,O.wordsRequired-O.wordsPracticed)))})`)}
                             </button>`:""}
                      ${O.chapterExamId&&e.onOpenExam?O.examReady?`<button
                                 type="button"
                                 class="btn ${O.examPassed?"outline":"gold"} sm"
                                 data-open-exam="${t(O.chapterExamId)}"
                               >
                                 ${t(O.examPassed?a("study_retake_ch_exam"):a("study_take_ch_exam"))}
                               </button>`:`<span class="small muted">${t(a("gate_ch_exam_hint"))}</span>`:""}
                    </div>
                  </div>
                `:""}
              </section>
            `}).join("")}
      </div>

      ${v?.moduleExamId&&e.onOpenExam?`
        <section class="card module-exam-gate-card" style="margin-top:16px">
          <div class="row" style="justify-content:space-between;gap:12px">
            <div>
              <span class="badge ${v.examPassed?"ok":v.examReady?"warn":"lock-badge"}">
                ${v.examPassed?"✓ Итоговый рубеж модуля пройден":v.examReady?"Рубеж модуля открыт":"Итоговый рубеж модуля"}
              </span>
              <h3 style="margin:8px 0 4px">${t(v.moduleExamTitle||"Итоговый экзамен модуля")}</h3>
              <p class="small muted" style="margin:0">
                ${v.examPassed?"Экзамен модуля успешно сдан (80%+). Следующий модуль программы разблокирован!":v.examReady?"Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.":`Завершите все главы модуля (${v.chaptersCompleted} из ${v.chaptersTotal}), чтобы получить допуск к итоговому экзамену модуля.`}
              </p>
            </div>
            ${v.examReady?`<button type="button" class="btn ${v.examPassed?"outline":"gold"} sm" data-open-exam="${t(v.moduleExamId)}">
                     ${v.examPassed?"Пройти ещё раз":"Сдать экзамен модуля →"}
                   </button>`:""}
          </div>
        </section>
      `:""}
    `,i.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),i.querySelectorAll("[data-study-lesson]").forEach(M=>{M.addEventListener("click",()=>{const O=Number(M.dataset.studyLesson),j=n?.lessons.get(O);if(j&&!j.unlocked)return;const I=l.find(Q=>Q.id===O);I&&e.onOpenLesson(I)})}),i.querySelectorAll("[data-practice-chapter]").forEach(M=>{M.addEventListener("click",()=>{const O=Number(M.dataset.practiceChapter),j=x.find(R=>R.id===O),I=n?.chapters.get(O);if(!j||!I||!e.onPracticeChapterWords)return;const Q=I.unpracticedWordIds.length>0?I.unpracticedWordIds:I.wordIds;e.onPracticeChapterWords(j.title,Q,I.wordIds)})}),i.querySelectorAll("[data-open-exam]").forEach(M=>{M.addEventListener("click",()=>{const O=M.dataset.openExam;O&&e.onOpenExam&&e.onOpenExam(O)})});return}const c=h.find(f=>f.id===p)??h[0],m=c?n?.levels.get(c.id):void 0,b=c?u.filter(f=>f.level_id===c.id):[],_=b.flatMap(f=>o.filter(x=>x.module_id===f.id).flatMap(x=>l.filter(k=>k.chapter_id===x.id)));i.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${t(e.flash)}</div>`:""}

    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">${t(a("study_title"))}</h1>
        <p class="small muted" style="margin:0">${t(a("study_sub"))}</p>
      </div>
    </div>

    ${h.length>1?`
      <div class="level-switcher-wrap" style="margin-top:12px">
        <div class="level-pills" role="tablist" aria-label="Уровни программы">
          ${h.map(f=>{const x=u.filter(M=>M.level_id===f.id).length,k=c?.id===f.id,A=n?.levels.get(f.id),S=!A||A.unlocked,T=f.status==="published"&&x>0;return`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${k}"
                  class="level-pill ${k?"active":""} ${T?"":"soon"}"
                  data-study-level="${f.id}"
                >
                  <span class="level-pill-code">${S?"":`${pe} `}${t(f.code)}</span>
                  <span class="level-pill-name">${t(f.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
                  ${T?`<span class="level-pill-cnt">${x} мод.</span>`:'<span class="level-pill-cnt">Скоро</span>'}
                </button>
              `}).join("")}
        </div>
      </div>
    `:""}

    ${c?`
      <div class="active-level-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ${c.status==="published"&&b.length>0?"ok":""}">
              ${c.cefr_hint?t(c.cefr_hint)+" · ":""}${c.status==="published"&&b.length>0?`${_.length} ${t(a("study_lessons_in_prog"))}`:"…"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${ks(c.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${t(c.title)}</h2>
          ${c.description?`<p class="small muted" style="margin:4px 0 0">${t(c.description)}</p>`:""}
        </div>
      </div>

      ${m&&!m.unlocked&&m.lockReason?`<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${pe} <span>${t(m.lockReason)}</span></div></div>`:""}

      ${b.length>0?`
        <div class="modules-grid">
          ${b.map(f=>{const x=n?.modules.get(f.id),k=!x||x.unlocked,A=o.filter(j=>j.module_id===f.id),S=A.flatMap(j=>l.filter(I=>I.chapter_id===j.id)),T=S.filter(j=>!!n?.lessons.get(j.id)?.passed).length,M=S.filter(j=>!!n?.lessons.get(j.id)?.golden).length,O=S.length>0?Math.round(T/S.length*100):0;return`
                <button
                  type="button"
                  class="card module-card ${k?"":"is-locked"}"
                  data-study-module="${f.id}"
                  ${k?"":"disabled"}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${A.length} ${t(a("home_unit_ch"))} · ${S.length} ${t(a("home_unit_les"))}</span>
                    ${k?x?.completed?`<span class="badge ok">${kt} <span>${t(a("home_completed"))}</span></span>`:M>0?`<span class="badge ok">${t(a("study_golden"))}: ${M}</span>`:T>0?`<span class="badge ok">${O}%</span>`:`<span class="small muted">${t(a("study_module_word"))} ${f.number}</span>`:`<span class="badge lock-badge">${pe} <span>${t(a("home_in_order"))}</span></span>`}
                  </div>
                  <div class="module-card-title">${t(f.title)}</div>
                  ${f.title_ar?`<div class="ar module-card-ar">${t(f.title_ar)}</div>`:""}
                  ${f.description?`<p class="small muted module-card-desc">${t(f.description)}</p>`:""}

                  <div class="module-card-footer">
                    ${!k&&x?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${pe} <span>${t(x.lockReason)}</span></div>`:""}
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${O}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">${t(a("home_passed_of"))}: <b>${T}</b> / ${S.length}</span>
                      <span class="module-card-cta">${t(a(k?"study_open_lessons":"home_locked"))}</span>
                    </div>
                  </div>
                </button>
              `}).join("")}
        </div>

        ${m?.levelExamId&&e.onOpenExam?`
          <section class="card module-exam-gate-card" style="margin-top:16px">
            <div class="row" style="justify-content:space-between;gap:12px">
              <div>
                <span class="badge ${m.examPassed?"ok":m.examReady?"warn":"lock-badge"}">
                  ${t(m.examPassed?a("gate_level_exam_done"):m.examReady?a("gate_level_exam_open"):a("gate_level_exam_badge"))}
                </span>
                <h3 style="margin:8px 0 4px">${t(m.levelExamTitle||a("ex_scope_level"))}</h3>
                <p class="small muted" style="margin:0">
                  ${t(m.examPassed?a("gate_level_exam_done"):m.examReady?a("gate_level_exam_open"):a("gate_complete_mods").replace("{done}",String(m.modulesCompleted)).replace("{tot}",String(m.modulesTotal)))}
                </p>
              </div>
              ${m.examReady?`<button type="button" class="btn ${m.examPassed?"outline":"gold"} sm" data-open-level-exam="${t(m.levelExamId)}">
                       ${m.examPassed?"Пройти ещё раз":"Сдать выпускной экзамен →"}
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
  `,i.querySelectorAll("[data-study-level]").forEach(f=>{f.addEventListener("click",()=>{e.onSelectLevel(Number(f.dataset.studyLevel))})}),i.querySelectorAll("[data-study-module]").forEach(f=>{f.addEventListener("click",()=>{const x=Number(f.dataset.studyModule),k=n?.modules.get(x);k&&!k.unlocked||(e.onSelectModule(x),window.scrollTo(0,0))})}),i.querySelector("[data-open-level-exam]")?.addEventListener("click",f=>{const x=f.currentTarget.dataset.openLevelExam;x&&e.onOpenExam&&e.onOpenExam(x)})}const bt={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function Bi(i,e){i.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let s;try{s=await St()}catch(r){i.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${t(r.message)}</p></div>`;return}const a={male:{mode:s.male.mode,selected:new Set(s.male.students.filter(r=>r.on).map(r=>r.id)),query:"",inviteText:"",dirty:!1},female:{mode:s.female.mode,selected:new Set(s.female.students.filter(r=>r.on).map(r=>r.id)),query:"",inviteText:"",dirty:!1}};let d=null;const n=r=>{const v=a[r],c=s[r].students;return[v.mode==="all"?c.length:c.filter(b=>v.selected.has(b.id)).length,c.length]},l=r=>{const[v,c]=n(r);return c===0?"В этом отделении пока нет учеников":v>0?`Доступ к эфиру и ссылку получат: ${v} из ${c}`:"Никто из отделения не получит доступ к эфиру"},o=`${window.location.origin}${window.location.pathname}#live`,u=r=>{const v=a[r],c=s[r].students,m=v.mode==="selected",[b]=n(r),_=v.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${r}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${t(bt[r])}</h3>
          <span class="badge ${b>0?"ok":""}">${b} уч.</span>
        </div>

        <div class="row" style="gap:8px;margin-bottom:12px">
          <button
            type="button"
            class="seg-btn ${m?"":"active"}"
            data-lv-mode="${r}"
            data-val="all"
          >
            Всем ученикам класса
          </button>
          <button
            type="button"
            class="seg-btn ${m?"active":""}"
            data-lv-mode="${r}"
            data-val="selected"
          >
            Выбранным
          </button>
        </div>

        ${m?`
          <div class="field" style="margin-bottom:8px">
            <input
              type="search"
              placeholder="Поиск ученика по имени…"
              data-lv-search="${r}"
              value="${t(v.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${r}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${r}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${r}">
            ${c.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':c.map(f=>{const x=_&&!f.name.toLowerCase().includes(_);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${t(f.name.toLowerCase())}"
                          ${x?"hidden":""}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${r}"
                            value="${t(f.id)}"
                            ${v.selected.has(f.id)?"checked":""}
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
          data-lv-counter="${r}"
          style="font-weight:700;margin:10px 0;color:${b>0?"var(--ok)":"var(--danger)"}"
        >
          ${t(l(r))}
        </div>

        <button
          type="button"
          class="btn sm"
          data-lv-save="${r}"
          style="width:100%;margin-bottom:14px"
          ${v.dirty?"":"disabled"}
        >
          ${v.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены"}
        </button>

        <div style="padding-top:12px;border-top:1px solid var(--border)">
          <div class="small" style="font-weight:800;margin-bottom:6px">Отправить ссылку на эфир сейчас</div>
          <div class="field" style="margin-bottom:8px">
            <input
              type="text"
              maxlength="300"
              placeholder="Комментарий, например: эфир начнётся в 19:00 (необязательно)"
              data-lv-msg="${r}"
              value="${t(v.inviteText)}"
            />
          </div>
          <button
            type="button"
            class="btn gold sm"
            data-lv-send="${r}"
            style="width:100%"
            ${b>0&&!v.dirty?"":"disabled"}
          >
            ${v.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${b} уч.`}
          </button>
        </div>
      </section>
    `},h=r=>{const v=a[r],[c]=n(r),m=i.querySelector(`[data-lv-counter="${r}"]`);m&&(m.textContent=l(r),m.style.color=c>0?"var(--ok)":"var(--danger)");const b=i.querySelector(`[data-lv-save="${r}"]`);b&&(b.disabled=!v.dirty,b.textContent=v.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const _=i.querySelector(`[data-lv-send="${r}"]`);_&&(_.disabled=!(c>0&&!v.dirty),_.textContent=v.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${c} уч.`)},p=()=>{i.innerHTML=`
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
    `,i.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),i.querySelectorAll("[data-lv-mode]").forEach(r=>{r.addEventListener("click",()=>{const v=r.dataset.lvMode,c=r.dataset.val;a[v].mode!==c&&(a[v].mode=c,a[v].dirty=!0,p())})}),i.querySelectorAll("[data-lv-search]").forEach(r=>{r.addEventListener("input",()=>{const v=r.dataset.lvSearch;a[v].query=r.value;const c=r.value.trim().toLowerCase();i.querySelectorAll(`[data-lv-list="${v}"] .lv-student-row`).forEach(m=>{const b=m.dataset.stName||"";m.hidden=!!c&&!b.includes(c)})})}),i.querySelectorAll("[data-lv-msg]").forEach(r=>{r.addEventListener("input",()=>{const v=r.dataset.lvMsg;a[v].inviteText=r.value})}),i.querySelectorAll("[data-lv-check]").forEach(r=>{r.addEventListener("change",()=>{const v=r.dataset.lvCheck;r.checked?a[v].selected.add(r.value):a[v].selected.delete(r.value),a[v].dirty=!0,h(v)})}),i.querySelectorAll("[data-lv-bulk]").forEach(r=>{r.addEventListener("click",()=>{const v=r.dataset.sec,c=r.dataset.lvBulk==="all";i.querySelectorAll(`[data-lv-list="${v}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(m=>{m.checked=c,c?a[v].selected.add(m.value):a[v].selected.delete(m.value)}),a[v].dirty=!0,h(v)})}),i.querySelectorAll("[data-lv-save]").forEach(r=>{r.addEventListener("click",async()=>{const v=r.dataset.lvSave,c=a[v];r.disabled=!0,r.textContent="Сохранение…";try{await Ai(v,c.mode,[...c.selected]),s=await St(),c.mode=s[v].mode,c.selected=new Set(s[v].students.filter(m=>m.on).map(m=>m.id)),c.dirty=!1,d=`✓ Настройки допуска к эфиру (${bt[v]}) сохранены.`,p()}catch(m){d=`Ошибка сохранения: ${m.message}`,p()}})}),i.querySelectorAll("[data-lv-send]").forEach(r=>{r.addEventListener("click",async()=>{const v=r.dataset.lvSend,c=a[v],[m]=n(v);if(!(c.dirty||m===0)&&window.confirm(`Отправить приглашение на прямой эфир (${m} уч. · ${bt[v]})?`)){r.disabled=!0,r.textContent="Отправка…";try{const b=c.inviteText.trim(),_=(b?`${b}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${o}`,f=await Ti({title:"🔴 Прямой эфир урока в Видеоклассе",body:_,section:v});c.inviteText="",d=`✓ Приглашение на эфир отправлено допущенным ученикам (${f} уч.).`,p()}catch(b){d=`Ошибка рассылки: ${b.message}`,p()}}})})};p()}class Di{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,s){const a=s.profile?.role==="admin";if(!(a||s.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let n=[],l=[],o=[],u={quiz:[],written:[]},h={},p=[];const r=async()=>{n=await Cs(s.userId,a);const m=n.filter(b=>!b.archived_at);if((!this.selectedGroupId||!n.some(b=>b.id===this.selectedGroupId))&&(this.selectedGroupId=m[0]?.id??n[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?l=await _t(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(l=await _t(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(o=await Ma(this.selectedGroupId),this.selectedAssignmentId&&!o.some(b=>b.id===this.selectedAssignmentId)?this.selectedAssignmentId=o[0]?.id??null:!this.selectedAssignmentId&&o.length>0&&(this.selectedAssignmentId=o[0].id),this.selectedAssignmentId){u=await ja(this.selectedAssignmentId),h={};for(const b of u.written)b.files?.length&&(h[b.id]=await js(b.files))}else u={quiz:[],written:[]},h={};this.subTab==="messages"&&(p=await Pa(s.userId))},v=async()=>{try{await r(),c()}catch(m){this.flash=`Ошибка: ${m.message}`,c()}},c=()=>{const m=s.overview?.levels??[],b=n.find(f=>f.id===this.selectedGroupId)??null;e.innerHTML=`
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
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>s.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>s.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>s.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(f=>{f.addEventListener("click",()=>{this.subTab=f.dataset.tTab||"groups",this.flash=null,v()})});const _=e.querySelector("#teacher-sub-slot");_&&(this.subTab==="groups"?this.renderGroupsTab(_,n,m,s.userId,v):this.subTab==="gradebook"?this.renderGradebookTab(_,n,b,m,l,v):this.subTab==="homework"?this.renderHomeworkTab(_,n,b,s.overview,o,u,h,v):this.subTab==="live_audience"?Bi(_,{onEnterLiveClassroom:()=>{s.onOpenLiveClassroom&&s.onOpenLiveClassroom()}}):this.renderMessagesTab(_,n,l,p,v))};await v()}renderGroupsTab(e,s,a,d,n){e.innerHTML=`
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
                  ${a.map(l=>`<option value="${l.id}">${t(l.title)}</option>`).join("")}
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
        </section>
      </div>

      <h3 style="margin:20px 0 10px">Ваши учебные группы (${s.length})</h3>
      ${s.length===0?'<div class="card"><p class="small muted" style="margin:0">У вас пока нет созданных групп. Создайте первую группу в форме выше.</p></div>':`
        <div class="grid" style="margin-top:0">
          ${s.map(l=>{const o=a.find(h=>h.id===l.current_level_id),u=!!l.archived_at;return`
                <article class="card" style="${u?"opacity:.68":""}">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px">
                    <span class="badge ${u?"":"ok"}">${u?"В архиве":t(Qe(l.section))}</span>
                    <span class="small muted">${new Date(l.created_at).toLocaleDateString("ru-RU")}</span>
                  </div>
                  <h3 style="margin:0 0 4px">${t(l.name)}</h3>
                  <div class="small muted" style="margin-bottom:12px">
                    Уровень: <b>${t(o?.title||"Любой уровень")}</b>
                  </div>

                  <div style="padding:10px 12px;border-radius:12px;background:var(--bg);border:1.5px dashed var(--brand);margin-bottom:12px">
                    <div class="small muted">Код приглашения для учеников:</div>
                    <div class="row" style="justify-content:space-between;margin-top:4px">
                      <code style="font-size:22px;font-weight:800;letter-spacing:2px;color:var(--brand)">${t(l.invite_code)}</code>
                      <div class="row" style="gap:6px">
                        <button type="button" class="btn outline sm" data-copy-code="${t(l.invite_code)}">Код</button>
                        <button type="button" class="btn outline sm" data-copy-link="${t(l.invite_code)}" title="Скопировать ссылку-приглашение">Ссылка</button>
                        <button type="button" class="btn outline sm" title="Сгенерировать новый код" data-regen-code="${l.id}">↻</button>
                      </div>
                    </div>
                  </div>

                  <div class="row" style="gap:8px">
                    <button type="button" class="btn sm" data-open-gradebook="${l.id}">📊 Журнал</button>
                    <button type="button" class="btn outline sm" data-open-hw="${l.id}">✍️ Задания</button>
                    <button type="button" class="btn outline sm" data-toggle-archive="${l.id}" data-archived="${u?"1":"0"}">
                      ${u?"Вернуть из архива":"В архив"}
                    </button>
                  </div>
                </article>
              `}).join("")}
        </div>
      `}
    `,e.querySelector("#form-create-group")?.addEventListener("submit",async l=>{l.preventDefault();const o=new FormData(l.target),u=String(o.get("name")||"").trim(),h=String(o.get("section")||""),p=h==="male"||h==="female"?h:null,r=String(o.get("level_id")||""),v=r?Number(r):null;if(u)try{const c=await Sa({teacherId:d,name:u,section:p,currentLevelId:v});this.selectedGroupId=c.id,this.flash=`✓ Группа «${c.name}» создана! Код приглашения для учеников: ${c.invite_code}`,await n()}catch(c){this.flash=`Ошибка создания группы: ${c.message}`,await n()}}),e.querySelectorAll("[data-copy-code]").forEach(l=>{l.addEventListener("click",async()=>{const o=l.dataset.copyCode||"";try{await navigator.clipboard.writeText(o),l.textContent="✓ Код",window.setTimeout(()=>{l.textContent="Код"},1500)}catch{this.flash=`Код приглашения: ${o}`,await n()}})}),e.querySelectorAll("[data-copy-link]").forEach(l=>{l.addEventListener("click",async()=>{const o=l.dataset.copyLink||"",u=`${window.location.origin}${window.location.pathname}?invite=${encodeURIComponent(o)}`;try{await navigator.clipboard.writeText(u),l.textContent="✓ Ссылка",window.setTimeout(()=>{l.textContent="Ссылка"},1500)}catch{this.flash=`Ссылка-приглашение: ${u}`,await n()}})}),e.querySelectorAll("[data-regen-code]").forEach(l=>{l.addEventListener("click",async()=>{const o=l.dataset.regenCode||"";if(!o)return;const u=await Ea(o);this.flash=`✓ Выпущен новый код приглашения группы: ${u}`,await n()})}),e.querySelectorAll("[data-open-gradebook]").forEach(l=>{l.addEventListener("click",()=>{this.selectedGroupId=l.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,n()})}),e.querySelectorAll("[data-open-hw]").forEach(l=>{l.addEventListener("click",()=>{this.selectedGroupId=l.dataset.openHw||null,this.subTab="homework",this.flash=null,n()})}),e.querySelectorAll("[data-toggle-archive]").forEach(l=>{l.addEventListener("click",async()=>{const o=l.dataset.toggleArchive||"",u=l.dataset.archived==="1";await La(o,{archived_at:u?null:new Date().toISOString()}),this.flash=u?"Группа возвращена из архива.":"Группа перенесена в архив.",await n()})})}renderGradebookTab(e,s,a,d,n,l){const o=d.filter(r=>r.status==="published").sort((r,v)=>r.number-v.number);if(!s.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const u=n.reduce((r,v)=>r+v.words_learned,0),h=n.length?Math.round(u/n.length):0,p=n.reduce((r,v)=>r+v.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${s.map(r=>`<option value="${r.id}" ${r.id===a?.id?"selected":""}>${t(r.name)} · код ${t(r.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${a?`<span class="badge ok">Код входа: ${t(a.invite_code)} · ${t(Qe(a.section))}</span>`:""}
        </div>
        ${a&&n.length>0&&o.length>0?`
          <div class="row" style="gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);flex-wrap:wrap">
            <span class="small muted" style="font-weight:700">Перевести всю группу на уровень:</span>
            <select id="gb-bulk-level" class="admin-select" style="width:auto">
              ${o.map(r=>`<option value="${r.id}" ${r.id===a.current_level_id?"selected":""}>${t(r.title)}</option>`).join("")}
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
          <div style="font-size:28px;font-weight:800;color:var(--ok)">${h}</div>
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
              ${n.map(r=>`
                <tr>
                  <td>
                    <b>${t(r.full_name||"Ученик")}</b>
                    <div class="small muted">В группе с ${new Date(r.joined_at).toLocaleDateString("ru-RU")}</div>
                  </td>
                  <td>
                    <select class="admin-select" style="width:auto;min-width:155px;padding:4px 8px;font-size:13px" data-st-level="${r.student_id}" data-st-name="${t(r.full_name||"Ученик")}">
                      ${o.map(v=>`<option value="${v.id}" ${v.id===r.current_level_id?"selected":""}>${t(v.title)}</option>`).join("")}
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
                    ${r.last_active?`<div class="small muted">был(а): ${t(r.last_active)}</div>`:""}
                  </td>
                  <td>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" title="Изменить имя ученика" data-rename-student="${r.student_id}" data-rename-name="${t(r.full_name||"Ученик")}">✏️</button>
                      ${s.filter(v=>!v.archived_at&&v.id!==a?.id).length>0?`<button type="button" class="btn outline sm" title="Перевести в другую группу" data-transfer-student="${r.student_id}" data-transfer-name="${t(r.full_name||"Ученик")}">⇄</button>`:""}
                      <button type="button" class="btn outline sm" title="Написать сообщение" data-dm-student="${r.student_id}" data-dm-name="${t(r.full_name||"Ученик")}">✉️</button>
                      <button type="button" class="btn outline sm" title="Исключить из группы" data-kick-student="${r.student_id}" data-kick-name="${t(r.full_name||"Ученик")}">✕</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      `}
    `,e.querySelector("#gb-group-select")?.addEventListener("change",r=>{this.selectedGroupId=r.target.value||null,l()}),e.querySelector("#gb-apply-group-level")?.addEventListener("click",async()=>{if(!a)return;const r=e.querySelector("#gb-bulk-level"),v=Number(r?.value||0),c=o.find(m=>m.id===v)?.title||"выбранный уровень";if(v&&window.confirm(`Перевести всех учеников группы «${a.name}» (${n.length} чел.) на «${c}»?`)){try{const m=await Ia(a.id,v);this.flash=`✓ Группа «${a.name}» (${m} уч.) переведена на «${c}»!`}catch(m){this.flash=`Ошибка перевода группы: ${m.message}`}await l()}}),e.querySelectorAll("[data-st-level]").forEach(r=>{r.addEventListener("change",async()=>{const v=r.dataset.stLevel||"",c=r.dataset.stName||"Ученик",m=Number(r.value||0),b=o.find(_=>_.id===m)?.title||"выбранный уровень";if(!(!v||!m)){if(!window.confirm(`Перевести ученика «${c}» на «${b}»?`)){await l();return}try{await Rs(v,m),this.flash=`✓ Ученик «${c}» переведён на «${b}»!`}catch(_){this.flash=`Ошибка смены уровня: ${_.message}`}await l()}})}),e.querySelectorAll("[data-rename-student]").forEach(r=>{r.addEventListener("click",async()=>{const v=r.dataset.renameStudent||"",c=r.dataset.renameName||"";if(!v)return;const m=window.prompt("Введите правильное имя ученика:",c);if(m===null)return;const b=m.trim();if(!(!b||b===c)){try{const _=await Aa(v,b);this.flash=`✓ Имя ученика изменено на «${_}».`}catch(_){this.flash=`Ошибка изменения имени: ${_.message}`}await l()}})}),e.querySelectorAll("[data-transfer-student]").forEach(r=>{r.addEventListener("click",()=>{if(!a)return;const v=r.dataset.transferStudent||"",c=r.dataset.transferName||"Ученик",m=s.filter(f=>!f.archived_at&&f.id!==a.id);if(!v||!m.length)return;document.getElementById("transfer-student-overlay")?.remove();const b=document.createElement("div");b.id="transfer-student-overlay",b.className="settings-backdrop",b.innerHTML=`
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
                ${m.map(f=>`<option value="${f.id}">${t(f.name)} (${t(Qe(f.section))})</option>`).join("")}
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
        `;const _=()=>b.remove();b.addEventListener("click",f=>{f.target===b&&_()}),b.querySelector("#tr-close")?.addEventListener("click",_),b.querySelector("#tr-cancel")?.addEventListener("click",_),b.querySelector("#tr-confirm")?.addEventListener("click",async f=>{const x=f.currentTarget,k=b.querySelector("#tr-target-group")?.value||"",A=m.find(S=>S.id===k)?.name||"новую группу";if(k){x.disabled=!0,x.textContent="Перевод…";try{await Ta(v,a.id,k),this.flash=`✓ Ученик «${c}» переведён в группу «${A}»!`,_(),await l()}catch(S){this.flash=`Ошибка перевода: ${S.message}`,_(),await l()}}}),document.body.appendChild(b)})}),e.querySelectorAll("[data-dm-student]").forEach(r=>{r.addEventListener("click",()=>{this.dmTargetStudent={id:r.dataset.dmStudent||"",name:r.dataset.dmName||"Ученик"},this.subTab="messages",l()})}),e.querySelectorAll("[data-kick-student]").forEach(r=>{r.addEventListener("click",()=>{if(!a)return;const v=r.dataset.kickStudent||"",c=r.dataset.kickName||"Ученик";if(!v)return;document.getElementById("kick-student-overlay")?.remove();const m=document.createElement("div");m.id="kick-student-overlay",m.className="settings-backdrop",m.innerHTML=`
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
        `;const b=()=>m.remove();m.addEventListener("click",_=>{_.target===m&&b()}),m.querySelector("#kick-close")?.addEventListener("click",b),m.querySelector("#kick-cancel")?.addEventListener("click",b),m.querySelector("#kick-confirm")?.addEventListener("click",async _=>{const f=_.currentTarget;f.disabled=!0,f.textContent="Исключение…";try{await qa(a.id,v),this.flash=`Ученик «${c}» исключён из группы «${a.name}».`}catch(x){this.flash=`Ошибка исключения: ${x.message}`}b(),await l()}),document.body.appendChild(m)})})}renderHomeworkTab(e,s,a,d,n,l,o,u){if(!s.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const h=(d?.levels??[]).filter(w=>w.status==="published").sort((w,N)=>w.number-N.number),p=(d?.modules??[]).filter(w=>w.status==="published"),r=(d?.chapters??[]).filter(w=>w.status==="published"),v=(d?.lessons??[]).filter(w=>w.status==="published"),c=new Map(v.map(w=>[w.id,w])),m=(a?.current_level_id&&h.some(w=>w.id===a.current_level_id)?a.current_level_id:h[0]?.id)??null,b=(w,N)=>{if(!w)return'<p class="small muted" style="margin:6px 0">Нет доступных опубликованных уроков.</p>';const $=p.filter(C=>C.level_id===w).sort((C,F)=>(C.sort??C.number)-(F.sort??F.number));return $.length?$.map(C=>{const H=r.filter(L=>L.module_id===C.id).sort((L,V)=>(L.sort??L.number)-(V.sort??V.number)).map(L=>{const V=v.filter(te=>te.chapter_id===L.id).sort((te,q)=>(te.sort??te.number)-(q.sort??q.number));if(!V.length)return"";const se=V.map(te=>te.id).join(",");return`
                <div style="margin:8px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;gap:8px;margin-bottom:6px">
                    <span class="small" style="font-weight:700;color:var(--brand)">${t(L.title)}</span>
                    <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" data-hw-toggle-ch="${se}">
                      Вся глава
                    </button>
                  </div>
                  <div style="display:grid;gap:5px">
                    ${V.map(te=>`
                          <label class="row small" style="gap:8px;cursor:pointer;align-items:flex-start;line-height:1.35">
                            <input type="checkbox" class="hw-lesson-cb" value="${te.id}" ${N.has(te.id)?"checked":""} style="margin-top:2px;width:16px;height:16px;accent-color:var(--brand);flex-shrink:0" />
                            <span>${t(te.title)}</span>
                          </label>
                        `).join("")}
                  </div>
                </div>
              `}).join("");return H?`
            <div style="margin-bottom:10px">
              <div class="small muted" style="font-weight:800;text-transform:uppercase;letter-spacing:.03em;margin-bottom:4px">
                ${t(C.title)}
              </div>
              ${H}
            </div>
          `:""}).join(""):'<p class="small muted" style="margin:6px 0">В этом уровне пока нет опубликованных модулей.</p>'},_=w=>{const N=w.lesson_ids?.length?w.lesson_ids:w.lesson_id?[w.lesson_id]:[];if(!N.length)return"";if(N.length===1){const F=c.get(N[0]);return F?`<div class="small muted">Урок: ${t(F.title)}</div>`:""}const $=N.map(F=>c.get(F)).filter(Boolean).map(F=>`Ур. ${F.number}`),C=$.length?$.join(", "):`${N.length} ур.`;return`<div class="small muted">Уроки (${N.length}): ${t(C)}</div>`},f=n.find(w=>w.id===this.selectedAssignmentId)??null,x=s.filter(w=>!w.archived_at);e.innerHTML=`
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
            ${x.length>1?`
              <div class="field" style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--surface);margin-bottom:12px">
                <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                  <label class="small" style="margin:0;font-weight:700">Отправить группам *</label>
                  <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" id="hw-target-groups-all">
                    Выбрать все группы (${x.length})
                  </button>
                </div>
                <div class="row" style="gap:12px;flex-wrap:wrap">
                  ${x.map(w=>`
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
                  ${ka.map(w=>`<option value="${w}">${t(Ce[w])}</option>`).join("")}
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
                      ${h.map(w=>`<option value="${w.id}" ${w.id===m?"selected":""}>${t(w.title)}</option>`).join("")}
                    </select>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" id="hw-lessons-clear">По всему уровню</button>
                      <button type="button" class="btn outline sm" id="hw-lessons-all">Выбрать все</button>
                    </div>
                  </div>
                  <div id="hw-lessons-list" style="max-height:300px;overflow-y:auto;padding-right:4px">
                    ${b(m,new Set)}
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
              ${n.map(w=>{const N=w.id===f?.id;return`
                    <div class="admin-item-row" style="cursor:pointer;border-color:${N?"var(--brand)":"var(--border)"};background:${N?"var(--brand-soft)":"var(--bg)"}" data-pick-asg="${w.id}">
                      <div>
                        <div class="row" style="gap:6px;margin-bottom:4px">
                          <span class="badge">${t(Ce[w.type]||w.type)}</span>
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
            ${f?`
              <div class="row" style="justify-content:space-between;margin-bottom:8px">
                <span class="badge ok">${t(Ce[f.type])}</span>
                ${f.due_date?`<span class="small muted">Срок: <b>${t(f.due_date)}</b></span>`:""}
              </div>
              <h3 style="margin:0 0 6px">${t(f.title)}</h3>
              ${f.instructions?`<p class="small muted" style="margin:0 0 14px">${t(f.instructions)}</p>`:""}

              ${f.type==="written"?this.renderWrittenSubmissionsReview(l.written,o):this.renderQuizSubmissionsReview(l.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",w=>{this.selectedGroupId=w.target.value||null,this.selectedAssignmentId=null,u()});const k=new Set,A=e.querySelector("#hw-lessons-summary"),S=e.querySelector("#hw-lessons-list"),T=e.querySelector("#hw-level-filter"),M=()=>{if(!A)return;if(k.size===0){A.textContent="По всему уровню группы (нажмите, чтобы выбрать конкретные уроки)",A.style.color="var(--text)";return}const w=[...k].map(C=>c.get(C)).filter(Boolean).sort((C,F)=>(C.sort??C.number)-(F.sort??F.number)),N=w.slice(0,6).map(C=>`Ур. ${C.number}`).join(", "),$=w.length>6?` и ещё ${w.length-6}`:"";A.textContent=`✓ Выбрано уроков: ${k.size} (${N}${$})`,A.style.color="var(--brand)"},O=()=>{S&&(S.querySelectorAll(".hw-lesson-cb").forEach(w=>{w.addEventListener("change",()=>{const N=Number(w.value);w.checked?k.add(N):k.delete(N),M()})}),S.querySelectorAll("[data-hw-toggle-ch]").forEach(w=>{w.addEventListener("click",()=>{const N=(w.dataset.hwToggleCh||"").split(",").map(Number).filter(C=>Number.isFinite(C)&&C>0),$=N.every(C=>k.has(C));for(const C of N)$?k.delete(C):k.add(C);S.querySelectorAll(".hw-lesson-cb").forEach(C=>{C.checked=k.has(Number(C.value))}),M()})}))};O(),T?.addEventListener("change",()=>{const w=Number(T.value)||null;S&&(S.innerHTML=b(w,k),O())}),e.querySelector("#hw-lessons-clear")?.addEventListener("click",()=>{k.clear(),S?.querySelectorAll(".hw-lesson-cb").forEach(w=>{w.checked=!1}),M()}),e.querySelector("#hw-lessons-all")?.addEventListener("click",()=>{S?.querySelectorAll(".hw-lesson-cb").forEach(w=>{w.checked=!0,k.add(Number(w.value))}),M()});const j=e.querySelector("#hw-type-select"),I=e.querySelector("#hw-qcount-field"),Q=e.querySelector("#hw-ref-field"),R=()=>{const w=(j?.value||"written")==="written";I&&(I.style.display=w?"none":""),Q&&(Q.style.display=w?"":"none")};R(),j?.addEventListener("change",R),e.querySelector("#hw-target-groups-all")?.addEventListener("click",()=>{const w=Array.from(e.querySelectorAll(".hw-target-group-cb")),N=w.every($=>$.checked);w.forEach($=>{$.checked=!N||$.value===a?.id})}),e.querySelector("#form-create-hw")?.addEventListener("submit",async w=>{if(w.preventDefault(),!a)return;const N=new FormData(w.target),$=String(N.get("title")||"").trim(),C=String(N.get("type")||"written")||"written",F=[...k],H=F.length>0?F[0]:null,L=Number(N.get("question_count")||8),V=String(N.get("due_date")||"").trim()||null,se=String(N.get("instructions")||"").trim(),te=String(N.get("ref_body")||"").trim(),q=N.get("notify")!==null;if(!$)return;const D=Array.from(e.querySelectorAll(".hw-target-group-cb:checked")).map(ee=>ee.value),U=D.length>0?D:[a.id];let B=null;for(const ee of U){const J=await Ca({groupId:ee,lessonId:H,lessonIds:F,title:$,type:C,questionCount:L,instructions:se,dueDate:V,refBody:te,notify:q});ee===a.id&&(B=J)}B&&(this.selectedAssignmentId=B.id),this.flash=U.length>1?`✓ Домашнее задание «${$}» опубликовано сразу для ${U.length} групп${q?" и отправлено ученикам в уведомления":""}!`:`✓ Домашнее задание «${$}» опубликовано${q?" и отправлено ученикам в уведомления":""}!`,await u()}),e.querySelectorAll("[data-pick-asg]").forEach(w=>{w.addEventListener("click",N=>{N.target.closest("[data-del-asg]")||(this.selectedAssignmentId=w.dataset.pickAsg||null,u())})}),e.querySelectorAll("[data-del-asg]").forEach(w=>{w.addEventListener("click",async N=>{N.stopPropagation();const $=w.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await Ra($),this.selectedAssignmentId===$&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await u())})}),e.querySelectorAll("[data-review-ws]").forEach(w=>{w.addEventListener("click",async()=>{const N=w.dataset.reviewWs||"",$=w.dataset.status||"checked",F=e.querySelector(`#ws-comment-${N}`)?.value||"";await Na({submissionId:N,status:$,comment:F}),this.flash=$==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await u()})}),e.querySelectorAll("[data-save-qcomment]").forEach(w=>{w.addEventListener("click",async()=>{const N=w.dataset.saveQcomment||"",$=e.querySelector(`#qz-comment-${N}`);await Oa(N,$?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await u()})})}renderWrittenSubmissionsReview(e,s){return e.length?`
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
                ${s.filter(o=>!o.archived_at).map(o=>`<option value="group:${o.id}">Группа: ${t(o.name)}</option>`).join("")}
                <option value="section:male">Все мужские группы (братья)</option>
                <option value="section:female">Все женские группы (сёстры)</option>
                <option value="all:">Все ученики моих групп</option>
                ${a.filter(o=>!l||o.student_id!==l.id).map(o=>`<option value="student:${o.student_id}">Лично: ${t(o.full_name||"Ученик")}</option>`).join("")}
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
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async o=>{o.preventDefault();const u=new FormData(o.target),h=String(u.get("audience_combo")||"all:"),[p,r]=h.split(":"),v=p||"all",c=r||null,m=String(u.get("title")||"").trim(),b=String(u.get("body")||"").trim();if(!m)return;const _=await $t({title:m,body:b,audience:v,audienceRef:c});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${m}» отправлено (получателей: ${_}).`,await n()})}}const Fi=new ii,Ui=new ji,Gi=new _i,us=new Di,Me=new Ci;let Je=null;function Ct(i){const e=document.getElementById("chat-open-btn");e&&(e.innerHTML=`${fs}${i>0?`<span class="bell-badge">${i>99?"99+":i}</span>`:""}`)}let Ye=null;function Ue(){Je&&(Je(),Je=null),Ye&&(Ye(),Ye=null)}function Vi(){Ue(),g.userId&&(Ye=Ys(g.userId),Je=Xs(async()=>{if(!g.userId)return;const i=await bs();g.unreadChat=i,Ct(i)},g.userId))}const ps=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function Hs(i){switch(i.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function Ws(i){if(window.location.hash.includes("type=recovery"))return;const e=i==="home"?"":`#${i}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const ms=Hs(window.location.hash),g={loading:!0,tab:ps?"profile":ms.tab,practiceSubTab:ms.practiceSub??"words",overview:null,progression:null,focusExamId:null,autoStartPlacement:!1,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,unreadChat:0,authMode:"signin",passwordRecoveryMode:ps,flash:null};function Ki(i,e){return i==="admin"?E(e,"role_admin"):i==="teacher"?E(e,"role_teacher"):E(e,"role_student")}function K(i,e){Z.stop(),g.tab==="live"&&i!=="live"&&Me.unmount(),e?.practiceSub&&(g.practiceSubTab=e.practiceSub),(e?.resetModule||i==="study"&&g.tab==="study")&&(g.activeModuleId=null),g.activeLesson=null,g.activeSkill=null,g.tab=i,Ws(i),Y(),window.scrollTo(0,0)}async function Te(){if(g.userId){const{data:i}=await y.from("profiles").select("*").eq("id",g.userId).maybeSingle();i&&(g.profile=i)}g.progression=await it(g.overview,g.userId,g.profile)}function tt(){W.openModal({userId:g.userId,userEmail:g.userEmail,profile:g.profile,onProfileNameUpdated:i=>{g.profile&&(g.profile.full_name=i),Y()},onLanguageChanged:async i=>{if(g.profile&&(g.profile.lang=i),g.overview=await Et(i),g.progression=await it(g.overview,g.userId,g.profile),g.activeLesson){const e=g.overview.lessons.find(s=>s.id===g.activeLesson.lesson.id)??g.activeLesson.lesson;g.activeLesson=await qt(e,!0,i)}Y()},onSignOut:async()=>{await y.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,Ze(),Ue(),g.flash=E(W.prefs.lang,"auth_signed_out"),Y()},onAccountDeleted:async()=>{g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,Ze(),Ue(),g.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",K("home")}})}const nt="arabic_room_pending_invite_v1";function Qi(){try{const i=new URLSearchParams(window.location.search),e=(i.get("invite")||"").trim().toUpperCase();if(e&&e.length>=4){localStorage.setItem(nt,e),i.delete("invite");const s=i.toString();history.replaceState(null,"",`${window.location.pathname}${s?`?${s}`:""}${window.location.hash}`)}}catch{}}function Bs(){try{return(localStorage.getItem(nt)||"").trim().toUpperCase()}catch{return""}}function hs(){try{localStorage.removeItem(nt)}catch{}}let ke=0,De=null;function vs(i){if(!g.userId||!g.overview){De=i;return}if(De=null,i.lessonId){const e=g.overview.lessons.find(s=>s.id===i.lessonId);e?st(e,"study"):K("study");return}if(i.examId){g.focusExamId=i.examId,K("exams");return}switch(i.target){case"chat":g.userId&&ys({userId:g.userId,userName:g.profile?.full_name||void 0,userEmail:g.userEmail||void 0,initialRoomId:i.roomId,onUnreadChanged:e=>{g.unreadChat=e,Ct(e)}});return;case"live":K("live");return;case"exams":K("exams");return;case"study":K("study");return;case"practice":K("practice");return;case"homework":case"profile":K("profile");return;case"notifications":default:g.userId&&zs({studentId:g.userId,onUnreadChanged:e=>{g.unreadNotifications=e,Y()},onOpenHomework:()=>K("profile"),onOpenLive:()=>K("live")});return}}async function Le(){const i=++ke;Qi(),Ks({onOAuthCompleted:()=>{g.flash=null,Le()},onInviteCodeReceived:e=>{try{localStorage.setItem(nt,e)}catch{}Le()},onPushTapped:e=>{vs(e)}}),W.init(),g.loading=!0,Y();try{const{data:e}=await y.auth.getSession(),s=e.session?.user??null;if(g.userId=s?.id??null,g.userEmail=s?.email??null,s&&g.flash===E(W.prefs.lang,"auth_signed_out")&&(g.flash=null),!s){g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,Ze(),Ue();const u=new URLSearchParams(window.location.search),h=u.get("error_description")||u.get("error");h&&(g.flash=`Ошибка входа через Google: ${h}`,history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`));return}const a=await y.from("profiles").select("*").eq("id",s.id).maybeSingle();if(i!==ke)return;g.profile=a.data??null;try{const u=localStorage.getItem("arabic_room_preauth_lang");if(u&&gs.some(h=>h.code===u)&&(W.prefs.lang=u,g.profile))if(g.profile.lang!==u){g.profile.lang=u;const{error:h}=await y.from("profiles").update({lang:u}).eq("id",s.id);h||localStorage.removeItem("arabic_room_preauth_lang")}else localStorage.removeItem("arabic_room_preauth_lang")}catch{}if(i!==ke)return;W.syncFromProfile(g.profile);const d=W.prefs.lang,[n,l,o]=await Promise.all([Et(d),y.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",s.id).is("read_at",null),bs()]);if(i!==ke||(g.overview=n,g.progression=await it(n,g.userId,g.profile),i!==ke))return;g.unreadNotifications=l.count??0,g.unreadChat=o,Vi(),Qs(s.id)}catch(e){if(i!==ke)return;g.flash=`Ошибка загрузки данных: ${e.message}`}finally{if(i===ke&&(g.loading=!1,Y(),De&&g.userId&&g.overview)){const e=De;De=null,vs(e)}}}async function st(i,e){if(g.progression&&!g.progression.bypassLocks){const s=g.progression.lessons.get(i.id);if(s&&!s.unlocked){g.flash=s.lockReason||"Этот урок откроется после прохождения предыдущего этапа.",Y();return}}if(ki(i.id),g.activeLessonReturnTab=e??(g.tab==="home"?"home":"study"),g.overview){const s=g.overview.chapters.find(a=>a.id===i.chapter_id);if(s){g.activeModuleId=s.module_id;const a=g.overview.modules.find(d=>d.id===s.module_id);a&&(g.selectedLevelId=a.level_id)}}g.loading=!0,Y();try{g.activeLesson=await qt(i,!1,W.prefs.lang)}catch(s){g.flash=`Не удалось открыть урок: ${s.message}`}finally{g.loading=!1,Y(),window.scrollTo(0,0)}}async function Ji(i){g.loading=!0,Y();try{const e=(g.overview?.lessons??[]).map(p=>p.id),s=g.progression&&!g.progression.bypassLocks?e.filter(p=>g.progression.unlockedLessonIds.has(p)):e;let a=y.from("exercises").select("*").eq("skill",i).eq("status","published").eq("is_exam_pool",!1);s.length>0&&(a=a.in("lesson_id",s));const{data:d,error:n}=await a.order("sort").limit(48);if(n)throw n;const l=[...d??[]];for(let p=l.length-1;p>0;p--){const r=Math.floor(Math.random()*(p+1));[l[p],l[r]]=[l[r],l[p]]}const o=l.slice(0,12),u=W.prefs.lang;let h=o;if(u!=="ru"&&o.length>0){const{data:p}=await y.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",u).eq("status","published").in("entity_id",o.map(r=>String(r.id)));if(p?.length){const r=new Map;for(const v of p)v.text&&r.set(`${v.entity_id}:${v.field}`,v.text);h=o.map(v=>({...v,prompt_ru:r.get(`${v.id}:prompt_ru`)??r.get(`${v.id}:text`)??v.prompt_ru,explanation:r.get(`${v.id}:explanation`)??v.explanation,payload:It(v.payload,r.get(`${v.id}:payload_json`))}))}}h.length===0?(g.flash="В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».",g.activeSkill=null,g.skillExercises=[]):(g.flash=null,g.activeSkill=i,g.skillExercises=h)}catch(e){g.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{g.loading=!1,Y()}}function Y(){const i=document.getElementById("app");if(!i)return;const e=g.profile,s=W.prefs.lang,a=e?.role==="teacher"||e?.role==="admin",d=e?.role==="admin",n=a||e?.study_mode==="group",l=!g.userId||g.passwordRecoveryMode,o=!!(g.profile?.onboarding_completed_at||g.profile?.study_mode==="group"||(g.profile?.xp??0)>0),u=!!(!l&&g.profile&&g.profile.role==="student"&&(!o||Bs())),h=l||u,p=g.tab==="teacher"||g.tab==="admin"?"profile":g.tab;i.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span class="brand-title">Arabic Room</span>
        </div>

        ${h||!n?"":`<button
                 type="button"
                 class="topbar-live-pill ${g.tab==="live"?"active":""}"
                 data-goto-tab="live"
                 title="${t(a?E(s,"nav_live_teacher"):E(s,"nav_live_student"))}"
               >
                 ${oi}
                 <span>${t(a?E(s,"nav_live_teacher"):E(s,"nav_live_student"))}</span>
               </button>`}

        ${g.userEmail&&!h?`<span class="topbar-user-meta small muted">${t(e?.full_name||g.userEmail)} · <b>${t(Ki(e?.role,s))}</b></span>`:""}

        ${g.userId&&!h&&n?`<button type="button" class="bell-btn" id="chat-open-btn" title="Чат" aria-label="Чат">
                 ${fs}
                 ${g.unreadChat>0?`<span class="bell-badge">${g.unreadChat>99?"99+":g.unreadChat}</span>`:""}
               </button>
               <button type="button" class="bell-btn" id="notif-bell-btn" title="${t(E(s,"notifications"))}" aria-label="${t(E(s,"notifications"))}">
                 ${cs}
                 ${g.unreadNotifications>0?`<span class="bell-badge">${g.unreadNotifications>99?"99+":g.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${t(E(s,"settings"))}" aria-label="${t(E(s,"settings"))}">
          ${Js}
        </button>
      </div>

      ${g.activeLesson||h?"":`
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${g.tab==="home"?"active":""}" data-goto-tab="home">
            ${es}<span>${t(E(s,"nav_home"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="study"?"active":""}" data-goto-tab="study">
            ${ts}<span>${t(E(s,"nav_study"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="practice"?"active":""}" data-goto-tab="practice">
            ${ss}<span>${t(E(s,"nav_practice"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="exams"?"active":""}" data-goto-tab="exams">
            ${as}<span>${t(E(s,"nav_exams"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="profile"?"active":""}" data-goto-tab="profile">
            ${is}<span>${t(E(s,"nav_profile"))}</span>
          </button>
          ${a?`<button type="button" class="nav-tab ${g.tab==="teacher"?"active":""}" data-goto-tab="teacher">
                   ${Ns}<span>${t(E(s,"nav_teacher"))}</span>
                 </button>`:""}
          ${d?`<button type="button" class="nav-tab ${g.tab==="admin"?"active":""}" data-goto-tab="admin">
                   ${Os}<span>${t(E(s,"nav_admin"))}</span>
                 </button>`:""}
        </nav>
      `}
    </header>

    <main class="container ${g.activeLesson?"container-lesson":""} ${h?"container-auth-gate":""}" id="main-slot"></main>

    ${g.activeLesson||h?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${p==="home"?"active":""}" data-goto-tab="home">
          ${es}
          <span>${t(E(s,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${p==="study"?"active":""}" data-goto-tab="study">
          ${ts}
          <span>${t(E(s,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${p==="practice"?"active":""}" data-goto-tab="practice">
          ${ss}
          <span>${t(E(s,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${p==="exams"?"active":""}" data-goto-tab="exams">
          ${as}
          <span>${t(E(s,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${p==="profile"?"active":""}" data-goto-tab="profile">
          ${is}
          <span>${t(E(s,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,i.querySelector("#brand-home")?.addEventListener("click",()=>{K("home",{resetModule:!0})}),i.querySelector("#chat-open-btn")?.addEventListener("click",()=>{g.userId&&ys({userId:g.userId,userName:g.profile?.full_name||void 0,userEmail:g.userEmail||void 0,onUnreadChanged:m=>{g.unreadChat=m,Ct(m)}})}),i.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{g.userId&&zs({studentId:g.userId,onUnreadChanged:m=>{g.unreadNotifications=m;const b=document.getElementById("notif-bell-btn");b&&(b.innerHTML=`${cs}${m>0?`<span class="bell-badge">${m>99?"99+":m}</span>`:""}`)},onOpenHomework:()=>{K("profile")},onOpenLive:()=>{K("live")}})}),i.querySelector("#settings-btn")?.addEventListener("click",tt),i.querySelectorAll("[data-goto-tab]").forEach(m=>{m.addEventListener("click",()=>{const b=m.dataset.gotoTab||"home";K(b)})});const r=i.querySelector("#main-slot");if(!r)return;if(g.loading){r.innerHTML=`<div class="card"><p class="muted" style="margin:0">${t(E(s,"loading"))}</p></div>`;return}if(l){Xe(r);return}if(u){Yi(r);return}if(g.activeLesson&&g.overview){const m=g.activeLesson;new Hi().mount(r,{bundle:m,characters:g.overview.characters,studentId:g.userId,initialHarakat:g.profile?.harakat_mode||"full",practicedWordIds:g.progression?.practicedWordIds,onPracticeLessonWords:()=>{const b=m.words.map(_=>_.id);Yt({title:`Слова урока: ${m.lesson.title}`,targetWordIds:b,fallbackAllWordIds:[...g.progression?.unlockedWordIds??b],harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await Te(),Y()}})},onBack:()=>{g.activeLesson=null,g.tab=g.activeLessonReturnTab,Ws(g.tab),Y()},onProgressUpdated:async()=>{await Te()}});return}const v=(m,b,_)=>{Yt({title:`Слова главы: ${m}`,targetWordIds:b,fallbackAllWordIds:_,harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await Te(),Y()}})},c=m=>{g.focusExamId=m,K("exams")};if(g.tab==="home")Li(r,{userId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onOpenLesson:m=>st(m,"home"),onOpenModuleInStudy:(m,b)=>{g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(b)?.unlocked===!1||(g.selectedLevelId=m,g.activeModuleId=b,K("study"))},onOpenStudyAll:()=>K("study",{resetModule:!0}),onOpenDailyNorm:()=>K("practice",{practiceSub:"words"}),onOpenPlacement:()=>{g.autoStartPlacement=!0,K("exams")},onOpenExams:()=>K("exams"),onOpenExamId:c,onPracticeChapterWords:v,onOpenLive:()=>K("live"),onOpenTeacher:()=>K("teacher"),onOpenAdmin:()=>K("admin")});else if(g.tab==="study")Wi(r,{overview:g.overview,profile:g.profile,progression:g.progression,selectedLevelId:g.selectedLevelId,activeModuleId:g.activeModuleId,flash:g.flash,onSelectLevel:m=>{g.selectedLevelId=m,g.activeModuleId=null,Y()},onSelectModule:m=>{m!==null&&g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(m)?.unlocked===!1||(g.activeModuleId=m,Y())},onOpenLesson:m=>st(m,"study"),onPracticeChapterWords:v,onOpenExam:c});else if(g.tab==="practice"){const m=!!(g.progression&&!g.progression.bypassLocks);Ri(r,{subTab:g.practiceSubTab,activeSkill:g.activeSkill,skillExercises:g.skillExercises,studentId:g.userId,profile:g.profile,harakatMode:g.profile?.harakat_mode||"full",unlockedWordIds:m?g.progression.unlockedWordIds:null,unlockedLessonsCount:m?g.progression.unlockedLessonIds.size:void 0,totalLessonsCount:g.overview?.lessons.length,wordsSrsView:Ui,onChangeSubTab:b=>{g.practiceSubTab=b,g.activeSkill=null,Y()},onStartSkill:b=>Ji(b),onClearActiveSkill:()=>{g.activeSkill=null,Y()},onRequireSignIn:()=>K("profile"),onProfileUpdated:async()=>{await Te()}})}else if(g.tab==="exams")Gi.mount(r,{studentId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,focusExamId:g.focusExamId,onClearFocusExam:()=>{g.focusExamId=null},autoStartPlacement:g.autoStartPlacement,onClearAutoStartPlacement:()=>{g.autoStartPlacement=!1},harakatMode:g.profile?.harakat_mode||"full",onRequireSignIn:()=>K("profile"),onProfileUpdated:async()=>{await Te()},onPlacementApplied:(m,b)=>{m&&(g.selectedLevelId=m,g.activeModuleId=null),g.flash=`${E(W.prefs.lang,"ex_diag_applied")}: ${b}!`,K("study")}});else if(g.tab==="live"){if(!n){r.innerHTML=`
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
      `,r.querySelector("#solo-live-goto-profile")?.addEventListener("click",()=>K("profile")),r.querySelector("#solo-live-goto-home")?.addEventListener("click",()=>K("home"));return}Me.mount(r,{userId:g.userId,profile:g.profile,onRequireSignIn:()=>{Me.unmount(),K("profile")},onOpenJoinGroup:()=>{Me.unmount(),K("profile")},onOpenAudienceSettings:()=>{Me.unmount(),us.selectSubTab("live_audience"),K("teacher")}})}else g.tab==="teacher"?g.userId?a?us.mount(r,{userId:g.userId,profile:g.profile,overview:g.overview,onOpenLiveClassroom:()=>K("live"),onOpenCourses:()=>K("study",{resetModule:!0}),onOpenExams:()=>K("exams")}):Ds(r,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):Xe(r):g.tab==="admin"?Xi(r):Xe(r)}function Ds(i,e){i.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${t(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,i.querySelector("#denied-go-home")?.addEventListener("click",()=>K("home"))}function Yi(i){const e=W.prefs.lang,s=Bs();i.innerHTML=`
    ${g.flash?`<div class="card" style="margin:0 auto 16px;max-width:720px;border-color:var(--brand)">${t(g.flash)}</div>`:""}
    <div class="onboarding-wrap">
      <div class="auth-gate-hero">
        <div class="auth-gate-emblem">ض</div>
        <h1 class="auth-gate-title">${t(E(e,"ob_title"))}</h1>
        <p class="auth-gate-subtitle">${t(E(e,"ob_subtitle"))}</p>
      </div>

      ${s?`<div class="card" style="border-color:var(--brand);text-align:center;padding:12px 16px">
               <b>${t(E(e,"ob_invite_detected"))}</b>
             </div>`:""}

      <div class="onboarding-grid">
        <section class="card onboarding-card ${s?"":"onboarding-card-featured"}">
          <div class="onboarding-icon">🧭</div>
          <h3 style="margin:0 0 8px">${t(E(e,"ob_solo_title"))}</h3>
          <p class="small muted" style="margin:0 0 18px;flex:1">${t(E(e,"ob_solo_desc"))}</p>
          <button type="button" class="btn ${s?"outline":""}" id="ob-choose-solo" style="width:100%">
            ${t(E(e,"ob_solo_cta"))}
          </button>
        </section>

        <section class="card onboarding-card ${s?"onboarding-card-featured":""}">
          <div class="onboarding-icon">🎓</div>
          <h3 style="margin:0 0 8px">${t(E(e,"ob_group_title"))}</h3>
          <p class="small muted" style="margin:0 0 14px;flex:1">${t(E(e,"ob_group_desc"))}</p>
          <form id="ob-group-form" style="display:flex;flex-direction:column;gap:10px">
            <input
              name="invite_code"
              value="${t(s)}"
              maxlength="12"
              required
              autocomplete="off"
              style="text-transform:uppercase;letter-spacing:2px;font-weight:700;text-align:center"
              placeholder="${t(E(e,"ob_code_placeholder"))}"
            />
            <button type="submit" class="btn ${s?"":"outline"}" style="width:100%">
              ${t(E(e,"ob_code_submit"))}
            </button>
          </form>
        </section>
      </div>

      <p class="small muted" style="text-align:center;margin:0">${t(E(e,"ob_footer_note"))}</p>
    </div>
  `,i.querySelector("#ob-choose-solo")?.addEventListener("click",async a=>{const d=a.currentTarget;d.disabled=!0,hs();const n=new Date().toISOString();if(g.userId){const{error:l}=await y.rpc("complete_onboarding",{p_mode:"solo"});if(l){d.disabled=!1,g.flash=`Не удалось сохранить выбор: ${l.message}`,Y();return}g.profile&&(g.profile.study_mode="solo",g.profile.onboarding_completed_at=n)}g.flash=null,K("home")}),i.querySelector("#ob-group-form")?.addEventListener("submit",async a=>{a.preventDefault();const d=a.currentTarget,n=d.querySelector('button[type="submit"]'),l=new FormData(d),o=String(l.get("invite_code")||"").trim().toUpperCase();if(!o)return;n&&(n.disabled=!0);const{error:u}=await y.rpc("join_group",{p_code:o});if(u){n&&(n.disabled=!1),g.flash=`Не удалось присоединиться к группе: ${u.message}`,Y();return}hs();const h=new Date().toISOString();g.userId&&(await y.rpc("complete_onboarding",{p_mode:"group"}),g.profile&&(g.profile.study_mode="group",g.profile.onboarding_completed_at=h)),g.flash="✓ Вы успешно присоединились к учебной группе преподавателя!",K("home")})}function Xe(i){if(g.passwordRecoveryMode){i.innerHTML=`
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
    `,i.querySelector("#cancel-recovery")?.addEventListener("click",()=>{g.passwordRecoveryMode=!1,g.flash=null,window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),Y()});return}if(!g.userEmail||!g.userId){const e=g.authMode==="signup",s=g.authMode==="forgot",a=W.prefs.lang;i.innerHTML=`
      ${g.flash?`<div class="auth-flash">${t(g.flash)}</div>`:""}
      <div class="auth-gate-wrap">
        <div class="auth-gate-left">
          <div class="auth-gate-hero">
            <div class="auth-gate-emblem">ض</div>
            <h1 class="auth-gate-title">Arabic Room</h1>
            <p class="auth-gate-subtitle">${t(E(a,"auth_subtitle"))}</p>
          </div>

          <div class="auth-lang-box">
            <div class="auth-lang-label">${t(E(a,"auth_choose_lang"))}</div>
            <div class="auth-lang-bar" role="group" aria-label="${t(E(a,"auth_choose_lang"))}">
              ${gs.map(d=>`<button type="button" class="auth-lang-pill ${a===d.code?"active":""}" data-auth-lang="${d.code}">${t(d.native)}</button>`).join("")}
            </div>
          </div>
        </div>

        <section class="card auth-gate-card">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0">
              ${s?t(E(a,"auth_title_forgot")):e?t(E(a,"auth_title_signup")):t(E(a,"auth_title_signin"))}
            </h3>
            ${s?`<button class="btn outline sm" type="button" id="back-to-signin">${t(E(a,"auth_back_signin"))}</button>`:`<button class="btn outline sm" type="button" id="toggle-auth">
                     ${e?t(E(a,"auth_toggle_signin")):t(E(a,"auth_toggle_signup"))}
                   </button>`}
          </div>
          <p class="small muted" style="margin:0 0 14px">
            ${s?t(E(a,"auth_desc_forgot")):t(E(a,"auth_desc_signin"))}
          </p>
          ${s?"":`<button class="btn-google" type="button" id="google-auth-btn">
                   <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                     <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                     <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                     <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                     <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                   </svg>
                   <span>${t(E(a,"auth_btn_google"))}</span>
                 </button>
                 ${Zs()==="ios"?`<button class="btn-apple" type="button" id="apple-auth-btn" style="margin-top:8px">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                          </svg>
                          <span>Sign in with Apple</span>
                        </button>`:""}
                 <div class="auth-divider"><span>${t(E(a,"auth_or_email"))}</span></div>`}
          <form id="auth-form">
            ${e?`<div class="field"><label class="small">${t(E(a,"auth_label_name"))}</label><input name="full_name" required minlength="2" placeholder="Ясир Ахмадов" /></div>`:""}
            <div class="field"><label class="small">${t(E(a,"auth_label_email"))}</label><input name="email" type="email" required placeholder="name@example.com" /></div>
            ${s?"":`<div class="field"><label class="small">${t(E(a,"auth_label_pass"))}</label><input name="password" type="password" required minlength="6" placeholder="••••••••" /></div>`}
            <button class="btn" type="submit" style="width:100%">
              ${s?t(E(a,"auth_btn_forgot")):e?t(E(a,"auth_btn_signup")):t(E(a,"auth_btn_signin"))}
            </button>
            ${!e&&!s?`<div class="row" style="justify-content:space-between;margin-top:12px">
                     <button type="button" class="btn outline sm" id="goto-forgot">${t(E(a,"auth_forgot_link"))}</button>
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${t(E(a,"auth_privacy"))}</a>
                   </div>`:`<div style="text-align:center;margin-top:12px">
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${t(E(a,"auth_privacy"))}</a>
                   </div>`}
          </form>
        </section>
      </div>
    `,i.querySelectorAll("[data-auth-lang]").forEach(d=>{d.addEventListener("click",()=>{const n=d.dataset.authLang;if(n){W.prefs.lang=n;try{localStorage.setItem("arabic_room_prefs_v1",JSON.stringify(W.prefs)),localStorage.setItem("arabic_room_preauth_lang",n)}catch{}document.documentElement.lang=n,Y()}})}),i.querySelector("#google-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",W.prefs.lang)}catch{}const{error:l}=await Ft("google");l&&(n.disabled=!1,g.flash=`Не удалось войти через Google: ${l}`,Y())}),i.querySelector("#apple-auth-btn")?.addEventListener("click",async d=>{const n=d.currentTarget;n.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",W.prefs.lang)}catch{}const{error:l}=await Ft("apple");l&&(n.disabled=!1,g.flash=`Не удалось войти через Apple: ${l}`,Y())}),i.querySelector("#toggle-auth")?.addEventListener("click",()=>{g.authMode=g.authMode==="signin"?"signup":"signin",g.flash=null,Y()}),i.querySelector("#goto-forgot")?.addEventListener("click",()=>{g.authMode="forgot",g.flash=null,Y()}),i.querySelector("#back-to-signin")?.addEventListener("click",()=>{g.authMode="signin",g.flash=null,Y()}),i.querySelector("#guest-open-settings")?.addEventListener("click",tt),i.querySelector("#guest-open-live")?.addEventListener("click",()=>K("live"));return}i.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',Pi(i,{userId:g.userId,userEmail:g.userEmail,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onSignOut:async()=>{await y.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,Ze(),Ue(),g.flash=E(W.prefs.lang,"auth_signed_out"),Y()},onOpenSettings:tt,onOpenLive:()=>K("live"),onOpenTeacher:()=>K("teacher"),onOpenAdmin:()=>K("admin"),onOpenTab:e=>{g.flash=null,K(e)},onOpenLesson:e=>{g.flash=null,st(e,"profile")},onProfileRefresh:async()=>{await Te()}})}function Xi(i){if(g.profile?.role==="admin"){Fi.mount(i,{profile:g.profile,onCurriculumChanged:async()=>{g.overview=await Et(W.prefs.lang),g.progression=await it(g.overview,g.userId,g.profile)},onOpenExamsManager:()=>K("exams"),onOpenLiveConfig:()=>K("live"),onOpenPlatformSettings:tt});return}if(!g.userId){Xe(i);return}Ds(i,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async i=>{const e=i.target;if(e.id==="auth-form"){i.preventDefault();const s=new FormData(e),a=String(s.get("email")||"").trim(),d=String(s.get("password")||""),n=String(s.get("full_name")||"").trim();if(g.authMode==="forgot"){const l=`${window.location.origin}${window.location.pathname}`,{error:o}=await y.auth.resetPasswordForEmail(a,{redirectTo:l});g.flash=o?`Не удалось отправить письмо: ${o.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",g.authMode="signin",Y();return}if(g.authMode==="signup"){const{error:l}=await y.auth.signUp({email:a,password:d,options:{data:{full_name:n,lang:W.prefs.lang}}});g.flash=l?`Ошибка регистрации: ${l.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:l}=await y.auth.signInWithPassword({email:a,password:d});g.flash=l?`Ошибка входа: ${l.message}`:null}await Le()}else if(e.id==="new-password-form"){i.preventDefault();const s=new FormData(e),a=String(s.get("new_password")||""),d=String(s.get("confirm_password")||"");if(a.length<6){g.flash="Пароль должен содержать не менее 6 символов.",Y();return}if(a!==d){g.flash="Введённые пароли не совпадают.",Y();return}const{error:n}=await y.auth.updateUser({password:a});if(n){g.flash=`Ошибка обновления пароля: ${n.message}`,Y();return}g.passwordRecoveryMode=!1,g.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await Le()}else if(e.id==="join-group-form"){i.preventDefault();const s=new FormData(e),a=String(s.get("code")||"").trim();if(!a)return;const{error:d}=await y.rpc("join_group",{p_code:a});g.flash=d?`Ошибка: ${d.message}`:"Вы успешно присоединились к учебной группе!",await Le()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const i=Hs(window.location.hash);i.practiceSub&&(g.practiceSubTab=i.practiceSub),g.tab!==i.tab&&(g.tab==="live"&&i.tab!=="live"&&Me.unmount(),g.activeLesson=null,g.activeSkill=null,g.tab=i.tab,Y())});y.auth.onAuthStateChange((i,e)=>{if(i==="PASSWORD_RECOVERY"){g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",Y();return}i==="SIGNED_IN"&&e?.user&&(g.flash=null,window.location.search.includes("code=")&&history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`),g.userId!==e.user.id&&Le())});Le();
