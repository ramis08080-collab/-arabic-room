(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(n){if(n.ep)return;n.ep=!0;const i=t(n);fetch(n.href,i)}})();const Vi=Symbol.for("@supabase/supabase-js.traceContextExtractor");function Ki(){return globalThis[Vi]}function Ss(s,e){var t={};for(var r in s)Object.prototype.hasOwnProperty.call(s,r)&&e.indexOf(r)<0&&(t[r]=s[r]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var n=0,r=Object.getOwnPropertySymbols(s);n<r.length;n++)e.indexOf(r[n])<0&&Object.prototype.propertyIsEnumerable.call(s,r[n])&&(t[r[n]]=s[r[n]]);return t}function Gi(s,e,t,r){function n(i){return i instanceof t?i:new t(function(a){a(i)})}return new(t||(t=Promise))(function(i,a){function o(d){try{l(r.next(d))}catch(u){a(u)}}function c(d){try{l(r.throw(d))}catch(u){a(u)}}function l(d){d.done?i(d.value):n(d.value).then(o,c)}l((r=r.apply(s,e||[])).next())})}const Ji=s=>s?(...e)=>s(...e):(...e)=>fetch(...e);class hr extends Error{constructor(e,t="FunctionsError",r){super(e),this.name=t,this.context=r}toJSON(){return{name:this.name,message:this.message,context:this.context}}}class Qi extends hr{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class Ir extends hr{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class Or extends hr{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var Qs;(function(s){s.Any="any",s.ApNortheast1="ap-northeast-1",s.ApNortheast2="ap-northeast-2",s.ApSouth1="ap-south-1",s.ApSoutheast1="ap-southeast-1",s.ApSoutheast2="ap-southeast-2",s.CaCentral1="ca-central-1",s.EuCentral1="eu-central-1",s.EuWest1="eu-west-1",s.EuWest2="eu-west-2",s.EuWest3="eu-west-3",s.SaEast1="sa-east-1",s.UsEast1="us-east-1",s.UsWest1="us-west-1",s.UsWest2="us-west-2"})(Qs||(Qs={}));class Yi{constructor(e,{headers:t={},customFetch:r,region:n=Qs.Any}={}){this.url=e,this.headers=t,this.region=n,this.fetch=Ji(r)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e){return Gi(this,arguments,void 0,function*(t,r={}){var n,i;let a,o,c;try{const{headers:l,method:d,body:u,signal:p,timeout:h}=r;let f={},{region:g}=r;g||(g=this.region);const b=new URL(`${this.url}/${t}`);g&&g!=="any"&&(f["x-region"]=g,b.searchParams.set("forceFunctionRegion",g));let w;const y=!!l&&Object.keys(l).some(T=>T.toLowerCase()==="content-type");u&&!y?typeof Blob<"u"&&u instanceof Blob||u instanceof ArrayBuffer?(f["Content-Type"]=u.type||"application/octet-stream",w=u):typeof u=="string"?(f["Content-Type"]="text/plain",w=u):typeof FormData<"u"&&u instanceof FormData?w=u:(f["Content-Type"]="application/json",w=JSON.stringify(u)):u&&typeof u!="string"&&!(typeof Blob<"u"&&u instanceof Blob)&&!(u instanceof ArrayBuffer)&&!(typeof FormData<"u"&&u instanceof FormData)?w=JSON.stringify(u):w=u;let _=p;h&&(o=new AbortController,a=setTimeout(()=>o.abort(),h),p?(_=o.signal,c=()=>o.abort(),p.addEventListener("abort",c)):_=o.signal);const S=yield this.fetch(b.toString(),{method:d||"POST",headers:Object.assign(Object.assign(Object.assign({},f),this.headers),l),body:w,signal:_}).catch(T=>{throw new Qi(T)}),E=S.headers.get("x-relay-error");if(E&&E==="true")throw new Ir(S);if(!S.ok)throw new Or(S);let $=((n=S.headers.get("Content-Type"))!==null&&n!==void 0?n:"text/plain").split(";")[0].trim().toLowerCase(),x;return $==="application/json"?x=yield S.json():$==="application/octet-stream"||$==="application/pdf"?x=yield S.blob():$==="text/event-stream"?x=S:$==="multipart/form-data"?x=yield S.formData():x=yield S.text(),{data:x,error:null,response:S}}catch(l){return{data:null,error:l,response:l instanceof Or||l instanceof Ir?l.context:void 0}}finally{a&&clearTimeout(a),c&&((i=r.signal)===null||i===void 0||i.removeEventListener("abort",c))}})}}var ft=class extends Error{constructor(s){super(s.message),this.name="PostgrestError",this.details=s.details,this.hint=s.hint,this.code=s.code}toJSON(){return{name:this.name,message:this.message,details:this.details,hint:this.hint,code:this.code}}};const Qn=3,Cr=s=>Math.min(1e3*2**s,3e4),Xi=[520,503],Yn=["GET","HEAD","OPTIONS"];function Nt(s){"@babel/helpers - typeof";return Nt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Nt(s)}function Zi(s,e){if(Nt(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var r=t.call(s,e);if(Nt(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function ea(s){var e=Zi(s,"string");return Nt(e)=="symbol"?e:e+""}function ta(s,e,t){return(e=ea(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function Pr(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(s);e&&(r=r.filter(function(n){return Object.getOwnPropertyDescriptor(s,n).enumerable})),t.push.apply(t,r)}return t}function Xe(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Pr(Object(t),!0).forEach(function(r){ta(s,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):Pr(Object(t)).forEach(function(r){Object.defineProperty(s,r,Object.getOwnPropertyDescriptor(t,r))})}return s}function jr(s,e){return new Promise(t=>{if(e?.aborted){t();return}const r=setTimeout(()=>{e?.removeEventListener("abort",n),t()},s);function n(){clearTimeout(r),t()}e?.addEventListener("abort",n)})}function sa(s,e,t,r){return!(!r||t>=Qn||!Yn.includes(s)||!Xi.includes(e))}async function Xn(s,e,t,r){let n=0;for(;;){const c=Xe({},t.headers);n>0&&(c["X-Retry-Count"]=String(n));let l;try{l=await s(e,{method:t.method,headers:c,body:t.body,signal:t.signal})}catch(d){var i;if(d?.name==="AbortError"||d?.code==="ABORT_ERR"||d?.name==="TimeoutError"&&(!((i=t.signal)===null||i===void 0)&&i.aborted)||!Yn.includes(t.method))throw d;if(r&&n<Qn){const u=Cr(n);n++,await jr(u,t.signal);continue}throw d}if(sa(t.method,l.status,n,r)){var a,o;const d=(a=(o=l.headers)===null||o===void 0?void 0:o.get("Retry-After"))!==null&&a!==void 0?a:null,u=d!==null?Math.max(0,parseInt(d,10)||0)*1e3:Cr(n);await l.text(),n++,await jr(u,t.signal);continue}return l}}var ra=class{constructor(s){var e,t,r,n,i;this.shouldThrowOnError=!1,this.retryEnabled=!0,this.method=s.method,this.url=s.url,this.headers=new Headers(s.headers),this.schema=s.schema,this.body=s.body,this.shouldThrowOnError=(e=s.shouldThrowOnError)!==null&&e!==void 0?e:!1,this.signal=s.signal,this.isMaybeSingle=(t=s.isMaybeSingle)!==null&&t!==void 0?t:!1,this.shouldStripNulls=(r=s.shouldStripNulls)!==null&&r!==void 0?r:!1,this.urlLengthLimit=(n=s.urlLengthLimit)!==null&&n!==void 0?n:8e3,this.retryEnabled=(i=s.retry)!==null&&i!==void 0?i:!0,s.fetch?this.fetch=s.fetch:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}stripNulls(){if(this.headers.get("Accept")==="text/csv")throw new Error("stripNulls() cannot be used with csv()");return this.shouldStripNulls=!0,this}setHeader(s,e){return this.headers=new Headers(this.headers),this.headers.set(s,e),this}retry(s){return this.retryEnabled=s,this}then(s,e){var t=this;if(this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers.set("Accept-Profile",this.schema):this.headers.set("Content-Profile",this.schema)),this.method!=="GET"&&this.method!=="HEAD"&&this.headers.set("Content-Type","application/json"),this.shouldStripNulls){const a=this.headers.get("Accept");a==="application/vnd.pgrst.object+json"?this.headers.set("Accept","application/vnd.pgrst.object+json;nulls=stripped"):(!a||a==="application/json")&&this.headers.set("Accept","application/vnd.pgrst.array+json;nulls=stripped")}const r=this.fetch;let i=(async()=>{const a={};t.headers.forEach((c,l)=>{a[l]=c});const o=await Xn(r,t.url.toString(),{method:t.method,headers:a,body:JSON.stringify(t.body,(c,l)=>typeof l=="bigint"?l.toString():l),signal:t.signal},t.retryEnabled);return await t.processResponse(o)})();return this.shouldThrowOnError||(i=i.catch(a=>{var o;let c="",l="",d="";const u=a?.cause;if(u){var p,h,f,g;const y=(p=u?.message)!==null&&p!==void 0?p:"",_=(h=u?.code)!==null&&h!==void 0?h:"";c=`${(f=a?.name)!==null&&f!==void 0?f:"FetchError"}: ${a?.message}`,c+=`

Caused by: ${(g=u?.name)!==null&&g!==void 0?g:"Error"}: ${y}`,_&&(c+=` (${_})`),u?.stack&&(c+=`
${u.stack}`)}else{var b;c=(b=a?.stack)!==null&&b!==void 0?b:""}const w=this.url.toString().length;return a?.name==="AbortError"||a?.code==="ABORT_ERR"?(d="",l="Request was aborted (timeout or manual cancellation)",w>this.urlLengthLimit&&(l+=`. Note: Your request URL is ${w} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)):(u?.name==="HeadersOverflowError"||u?.code==="UND_ERR_HEADERS_OVERFLOW")&&(d="",l="HTTP headers exceeded server limits (typically 16KB)",w>this.urlLengthLimit&&(l+=`. Your request URL is ${w} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),{success:!1,error:{message:`${(o=a?.name)!==null&&o!==void 0?o:"FetchError"}: ${a?.message}`,details:c,hint:l,code:d},data:null,count:null,status:0,statusText:""}})),i.then(s,e)}async processResponse(s){var e=this;let t=null,r=null,n=null,i=s.status,a=s.statusText;if(s.ok){var o,c;if(e.method!=="HEAD"){var l;const h=await s.text();if(h!=="")if(e.headers.get("Accept")==="text/csv")r=h;else if(e.headers.get("Accept")&&(!((l=e.headers.get("Accept"))===null||l===void 0)&&l.includes("application/vnd.pgrst.plan+text")))r=h;else try{r=JSON.parse(h)}catch{if(t={message:h},r=null,e.shouldThrowOnError)throw new ft({message:h,details:"",hint:"",code:""})}}const u=(o=e.headers.get("Prefer"))===null||o===void 0?void 0:o.match(/count=(exact|planned|estimated)/),p=(c=s.headers.get("content-range"))===null||c===void 0?void 0:c.split("/");if(u&&p&&p.length>1&&(n=parseInt(p[1])),e.isMaybeSingle&&Array.isArray(r))if(r.length>1){if(t={code:"PGRST116",details:`Results contain ${r.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},r=null,n=null,i=406,a="Not Acceptable",e.shouldThrowOnError){var d;throw new ft(Xe(Xe({},t),{},{hint:(d=t.hint)!==null&&d!==void 0?d:""}))}}else r.length===1?r=r[0]:r=null}else{const u=await s.text();try{t=JSON.parse(u),Array.isArray(t)&&s.status===404&&(r=[],t=null,i=200,a="OK")}catch{s.status===404&&u===""?(i=204,a="No Content"):t={message:u}}if(t&&e.shouldThrowOnError)throw new ft(t)}return{success:t===null,error:t,data:r,count:n,status:i,statusText:a}}returns(){return this}overrideTypes(){return this}},na=class extends ra{throwOnError(){return super.throwOnError()}select(s){let e=!1;const t=(s??"*").split("").map(r=>/\s/.test(r)&&!e?"":(r==='"'&&(e=!e),r)).join("");return this.url.searchParams.set("select",t),this.headers.append("Prefer","return=representation"),this}order(s,{ascending:e=!0,nullsFirst:t,foreignTable:r,referencedTable:n=r}={}){const i=n?`${n}.order`:"order",a=this.url.searchParams.get(i);return this.url.searchParams.set(i,`${a?`${a},`:""}${s}.${e?"asc":"desc"}${t===void 0?"":t?".nullsfirst":".nullslast"}`),this}limit(s,{foreignTable:e,referencedTable:t=e}={}){const r=typeof t>"u"?"limit":`${t}.limit`;return this.url.searchParams.set(r,`${s}`),this}range(s,e,{foreignTable:t,referencedTable:r=t}={}){const n=typeof r>"u"?"offset":`${r}.offset`,i=typeof r>"u"?"limit":`${r}.limit`;return this.url.searchParams.set(n,`${s}`),this.url.searchParams.set(i,`${e-s+1}`),this}abortSignal(s){return this.signal=s,this}single(){return this.headers.set("Accept","application/vnd.pgrst.object+json"),this}maybeSingle(){return this.isMaybeSingle=!0,this}csv(){return this.headers.set("Accept","text/csv"),this}geojson(){return this.headers.set("Accept","application/geo+json"),this}explain({analyze:s=!1,verbose:e=!1,settings:t=!1,buffers:r=!1,wal:n=!1,format:i="text"}={}){var a;const o=[s?"analyze":null,e?"verbose":null,t?"settings":null,r?"buffers":null,n?"wal":null].filter(Boolean).join("|"),c=(a=this.headers.get("Accept"))!==null&&a!==void 0?a:"application/json";return this.headers.set("Accept",`application/vnd.pgrst.plan+${i}; for="${c}"; options=${o};`),i==="json"?this:this}rollback(){return this.headers.append("Prefer","tx=rollback"),this}returns(){return this}maxAffected(s){return this.headers.append("Prefer","handling=strict"),this.headers.append("Prefer",`max-affected=${s}`),this}};const qr=new RegExp("[,()]");var dt=class extends na{throwOnError(){return super.throwOnError()}eq(s,e){return this.url.searchParams.append(s,`eq.${e}`),this}neq(s,e){return this.url.searchParams.append(s,`neq.${e}`),this}gt(s,e){return this.url.searchParams.append(s,`gt.${e}`),this}gte(s,e){return this.url.searchParams.append(s,`gte.${e}`),this}lt(s,e){return this.url.searchParams.append(s,`lt.${e}`),this}lte(s,e){return this.url.searchParams.append(s,`lte.${e}`),this}like(s,e){return this.url.searchParams.append(s,`like.${e}`),this}likeAllOf(s,e){return this.url.searchParams.append(s,`like(all).{${e.join(",")}}`),this}likeAnyOf(s,e){return this.url.searchParams.append(s,`like(any).{${e.join(",")}}`),this}ilike(s,e){return this.url.searchParams.append(s,`ilike.${e}`),this}ilikeAllOf(s,e){return this.url.searchParams.append(s,`ilike(all).{${e.join(",")}}`),this}ilikeAnyOf(s,e){return this.url.searchParams.append(s,`ilike(any).{${e.join(",")}}`),this}regexMatch(s,e){return this.url.searchParams.append(s,`match.${e}`),this}regexIMatch(s,e){return this.url.searchParams.append(s,`imatch.${e}`),this}is(s,e){return this.url.searchParams.append(s,`is.${e}`),this}isDistinct(s,e){return this.url.searchParams.append(s,`isdistinct.${e}`),this}in(s,e){const t=Array.from(new Set(e)).map(r=>typeof r=="string"&&qr.test(r)?`"${r}"`:`${r}`).join(",");return this.url.searchParams.append(s,`in.(${t})`),this}notIn(s,e){const t=Array.from(new Set(e)).map(r=>typeof r=="string"&&qr.test(r)?`"${r}"`:`${r}`).join(",");return this.url.searchParams.append(s,`not.in.(${t})`),this}contains(s,e){return typeof e=="string"?this.url.searchParams.append(s,`cs.${e}`):Array.isArray(e)?this.url.searchParams.append(s,`cs.{${e.join(",")}}`):this.url.searchParams.append(s,`cs.${JSON.stringify(e)}`),this}containedBy(s,e){return typeof e=="string"?this.url.searchParams.append(s,`cd.${e}`):Array.isArray(e)?this.url.searchParams.append(s,`cd.{${e.join(",")}}`):this.url.searchParams.append(s,`cd.${JSON.stringify(e)}`),this}rangeGt(s,e){return this.url.searchParams.append(s,`sr.${e}`),this}rangeGte(s,e){return this.url.searchParams.append(s,`nxl.${e}`),this}rangeLt(s,e){return this.url.searchParams.append(s,`sl.${e}`),this}rangeLte(s,e){return this.url.searchParams.append(s,`nxr.${e}`),this}rangeAdjacent(s,e){return this.url.searchParams.append(s,`adj.${e}`),this}overlaps(s,e){return typeof e=="string"?this.url.searchParams.append(s,`ov.${e}`):this.url.searchParams.append(s,`ov.{${e.join(",")}}`),this}textSearch(s,e,{config:t,type:r}={}){let n="";r==="plain"?n="pl":r==="phrase"?n="ph":r==="websearch"&&(n="w");const i=t===void 0?"":`(${t})`;return this.url.searchParams.append(s,`${n}fts${i}.${e}`),this}match(s){return Object.entries(s).filter(([e,t])=>t!==void 0).forEach(([e,t])=>{this.url.searchParams.append(e,`eq.${t}`)}),this}not(s,e,t){return this.url.searchParams.append(s,`not.${e}.${t}`),this}or(s,{foreignTable:e,referencedTable:t=e}={}){const r=t?`${t}.or`:"or";return this.url.searchParams.append(r,`(${s})`),this}filter(s,e,t){return this.url.searchParams.append(s,`${e}.${t}`),this}},ia=class{constructor(s,{headers:e={},schema:t,fetch:r,urlLengthLimit:n=8e3,retry:i}){this.url=s,this.headers=new Headers(e),this.schema=t,this.fetch=r,this.urlLengthLimit=n,this.retry=i}cloneRequestState(){return{url:new URL(this.url.toString()),headers:new Headers(this.headers)}}select(s,e){const{head:t=!1,count:r}=e??{},n=t?"HEAD":"GET";let i=!1;const a=(s??"*").split("").map(l=>/\s/.test(l)&&!i?"":(l==='"'&&(i=!i),l)).join(""),{url:o,headers:c}=this.cloneRequestState();return o.searchParams.set("select",a),r&&c.append("Prefer",`count=${r}`),new dt({method:n,url:o,headers:c,schema:this.schema,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}insert(s,{count:e,defaultToNull:t=!0}={}){var r;const n="POST",{url:i,headers:a}=this.cloneRequestState();if(e&&a.append("Prefer",`count=${e}`),t||a.append("Prefer","missing=default"),Array.isArray(s)){const o=s.reduce((c,l)=>c.concat(Object.keys(l)),[]);if(o.length>0){const c=[...new Set(o)].map(l=>`"${l}"`);i.searchParams.set("columns",c.join(","))}}return new dt({method:n,url:i,headers:a,schema:this.schema,body:s,fetch:(r=this.fetch)!==null&&r!==void 0?r:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}upsert(s,{onConflict:e,ignoreDuplicates:t=!1,count:r,defaultToNull:n=!0}={}){var i;const a="POST",{url:o,headers:c}=this.cloneRequestState();if(c.append("Prefer",`resolution=${t?"ignore":"merge"}-duplicates`),e!==void 0&&o.searchParams.set("on_conflict",e),r&&c.append("Prefer",`count=${r}`),n||c.append("Prefer","missing=default"),Array.isArray(s)){const l=s.reduce((d,u)=>d.concat(Object.keys(u)),[]);if(l.length>0){const d=[...new Set(l)].map(u=>`"${u}"`);o.searchParams.set("columns",d.join(","))}}return new dt({method:a,url:o,headers:c,schema:this.schema,body:s,fetch:(i=this.fetch)!==null&&i!==void 0?i:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}update(s,{count:e}={}){var t;const r="PATCH",{url:n,headers:i}=this.cloneRequestState();return e&&i.append("Prefer",`count=${e}`),new dt({method:r,url:n,headers:i,schema:this.schema,body:s,fetch:(t=this.fetch)!==null&&t!==void 0?t:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}delete({count:s}={}){var e;const t="DELETE",{url:r,headers:n}=this.cloneRequestState();return s&&n.append("Prefer",`count=${s}`),new dt({method:t,url:r,headers:n,schema:this.schema,fetch:(e=this.fetch)!==null&&e!==void 0?e:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};function aa(s,e){try{const a=JSON.parse(s);if(a&&typeof a=="object"&&!Array.isArray(a)){var t,r,n,i;return new ft({message:String((t=a.message)!==null&&t!==void 0?t:s),details:(r=a.details)!==null&&r!==void 0?r:"",hint:(n=a.hint)!==null&&n!==void 0?n:"",code:(i=a.code)!==null&&i!==void 0?i:""})}}catch{}return new ft({message:s||e,details:"",hint:"",code:""})}function Nr(s,e,t){var r;const n=s;return{success:!1,error:new ft({message:`${(r=n?.name)!==null&&r!==void 0?r:"FetchError"}: ${n?.message}`,details:"",hint:"",code:""}),data:null,count:null,status:e,statusText:t}}function oa(s,e){return e===void 0||e<=0?s:(t,r)=>{const n=new AbortController,i=setTimeout(()=>n.abort(),e),a=r?.signal;if(a){if(a.aborted)return clearTimeout(i),s(t,r);const o=()=>{clearTimeout(i),n.abort()};return a.addEventListener("abort",o,{once:!0}),s(t,Xe(Xe({},r),{},{signal:n.signal})).finally(()=>{clearTimeout(i),a.removeEventListener("abort",o)})}return s(t,Xe(Xe({},r),{},{signal:n.signal})).finally(()=>clearTimeout(i))}}var la=class Zn{constructor(e,{headers:t={},schema:r,fetch:n,timeout:i,urlLengthLimit:a=8e3,retry:o,wrapFetch:c}={}){this.url=e,this.headers=new Headers(t),this.schemaName=r,this.urlLengthLimit=a,this.timeout=i,this.wrapFetch=c,this.baseFetch=n??globalThis.fetch,this.fetch=this.baseFetch?this.decorateFetch(this.baseFetch):void 0,this.retry=o}decorateFetch(e){return oa(this.wrapFetch?this.wrapFetch(e):e,this.timeout)}from(e,t){var r,n;if(!e||typeof e!="string"||e.trim()==="")throw new Error("Invalid relation name: relation must be a non-empty string.");return new ia(new URL(`${this.url}/${e}`),{headers:new Headers(this.headers),schema:this.schemaName,fetch:t?.fetch?this.decorateFetch(t.fetch):this.fetch,urlLengthLimit:(r=t?.urlLengthLimit)!==null&&r!==void 0?r:this.urlLengthLimit,retry:(n=t?.retry)!==null&&n!==void 0?n:this.retry})}schema(e){return new Zn(this.url,{headers:this.headers,schema:e,fetch:this.baseFetch,timeout:this.timeout,wrapFetch:this.wrapFetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}async getOpenApiSpec(){var e=this,t;const r=new Headers(e.headers);r.set("Accept","application/openapi+json"),e.schemaName&&r.set("Accept-Profile",e.schemaName);const n={};r.forEach((l,d)=>{n[d]=l});const i=(t=e.fetch)!==null&&t!==void 0?t:globalThis.fetch;let a;try{var o;a=await Xn(i,`${e.url}/`,{method:"GET",headers:n},(o=e.retry)!==null&&o!==void 0?o:!0)}catch(l){return Nr(l,0,"")}let c;try{c=await a.text()}catch(l){return Nr(l,a.status,a.statusText)}if(a.ok)try{return{success:!0,error:null,data:JSON.parse(c),count:null,status:a.status,statusText:a.statusText}}catch{}return{success:!1,error:aa(c,a.statusText),data:null,count:null,status:a.status,statusText:a.statusText}}rpc(e,t={},{head:r=!1,get:n=!1,count:i}={}){var a;let o;const c=new URL(`${this.url}/rpc/${e}`);let l;const d=h=>h!==null&&typeof h=="object"&&(!Array.isArray(h)||h.some(d)),u=r&&Object.values(t).some(d);u?(o="POST",l=t):r||n?(o=r?"HEAD":"GET",Object.entries(t).filter(([h,f])=>f!==void 0).map(([h,f])=>[h,Array.isArray(f)?`{${f.join(",")}}`:`${f}`]).forEach(([h,f])=>{c.searchParams.append(h,f)})):(o="POST",l=t);const p=new Headers(this.headers);return u?p.set("Prefer",i?`count=${i},return=minimal`:"return=minimal"):i&&p.set("Prefer",`count=${i}`),new dt({method:o,url:c,headers:p,schema:this.schemaName,body:l,fetch:(a=this.fetch)!==null&&a!==void 0?a:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};class ca{constructor(){}static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",wsConstructor:WebSocket};const t=globalThis;if(typeof globalThis<"u"&&typeof t.WebSocket<"u")return{type:"native",wsConstructor:t.WebSocket};const r=typeof global<"u"?global:void 0;if(r&&typeof r.WebSocket<"u")return{type:"native",wsConstructor:r.WebSocket};if(typeof globalThis<"u"&&typeof t.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&t.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};const n=globalThis.process;if(n){const i=n.versions;if(i&&i.node)return{type:"unsupported",error:"Node.js detected but native WebSocket not found.",workaround:"Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){const e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let t=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),new Error(t)}static isWebSocketSupported(){try{return this.detectEnvironment().type==="native"}catch{return!1}}}const da="2.120.0",ua=`realtime-js/${da}`,ei="1.0.0",ti="2.0.0",ha=ti,pa=1e4,ma=15e3,fa=1e4,ga=100,Ne={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},si={close:"phx_close",error:"phx_error",join:"phx_join",leave:"phx_leave",access_token:"access_token"},Ys={connecting:"connecting",closing:"closing",closed:"closed"};class Mt{constructor(e){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT="broadcast",this.allowedMetadataKeys=Mt.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=e??Mt.DEFAULT_METADATA_KEYS}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event=="string")return t(this._binaryEncodeUserBroadcastPush(e));let r=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(r))}_binaryEncodeUserBroadcastPush(e){var t;return this._isArrayBuffer((t=e.payload)===null||t===void 0?void 0:t.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){var t,r;const n=(r=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&r!==void 0?r:new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,n)}_encodeJsonUserBroadcastPush(e){var t,r;const n=(r=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&r!==void 0?r:{},a=new TextEncoder().encode(JSON.stringify(n)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,a)}_encodeUserBroadcastPush(e,t,r){var n,i;const a=new TextEncoder,o=a.encode(e.topic),c=a.encode((n=e.ref)!==null&&n!==void 0?n:""),l=a.encode((i=e.join_ref)!==null&&i!==void 0?i:""),d=a.encode(e.payload.event),u=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},p=a.encode(Object.keys(u).length===0?"":JSON.stringify(u));if(l.length>255)throw new Error(`joinRef length ${l.length} exceeds maximum of 255`);if(c.length>255)throw new Error(`ref length ${c.length} exceeds maximum of 255`);if(o.length>255)throw new Error(`topic length ${o.length} exceeds maximum of 255`);if(d.length>255)throw new Error(`userEvent length ${d.length} exceeds maximum of 255`);if(p.length>255)throw new Error(`metadata length ${p.length} exceeds maximum of 255`);const h=this.USER_BROADCAST_PUSH_META_LENGTH+l.length+c.length+o.length+d.length+p.length,f=new ArrayBuffer(this.HEADER_LENGTH+h),g=new DataView(f),b=new Uint8Array(f);let w=0;g.setUint8(w++,this.KINDS.userBroadcastPush),g.setUint8(w++,l.length),g.setUint8(w++,c.length),g.setUint8(w++,o.length),g.setUint8(w++,d.length),g.setUint8(w++,p.length),g.setUint8(w++,t),b.set(l,w),w+=l.length,b.set(c,w),w+=c.length,b.set(o,w),w+=o.length,b.set(d,w),w+=d.length,b.set(p,w),w+=p.length;var y=new Uint8Array(f.byteLength+r.byteLength);return y.set(new Uint8Array(f),0),y.set(new Uint8Array(r),f.byteLength),y.buffer}decode(e,t){if(this._isArrayBuffer(e)){let r=this._binaryDecode(e);return t(r)}if(typeof e=="string"){const r=JSON.parse(e),[n,i,a,o,c]=r;return t({join_ref:n,ref:i,topic:a,event:o,payload:c})}return t({})}_binaryDecode(e){const t=new DataView(e),r=t.getUint8(0),n=new TextDecoder;switch(r){case this.KINDS.userBroadcast:return this._decodeUserBroadcast(e,t,n)}}_decodeUserBroadcast(e,t,r){const n=t.getUint8(1),i=t.getUint8(2),a=t.getUint8(3),o=t.getUint8(4);let c=this.HEADER_LENGTH+4;const l=r.decode(e.slice(c,c+n));c=c+n;const d=r.decode(e.slice(c,c+i));c=c+i;const u=r.decode(e.slice(c,c+a));c=c+a;const p=e.slice(c,e.byteLength),h=o===this.JSON_ENCODING?JSON.parse(r.decode(p)):p,f={type:this.BROADCAST_EVENT,event:d,payload:h};return a>0&&(f.meta=JSON.parse(u)),{join_ref:null,ref:null,topic:l,event:this.BROADCAST_EVENT,payload:f}}_isArrayBuffer(e){var t;return e instanceof ArrayBuffer||((t=e?.constructor)===null||t===void 0?void 0:t.name)==="ArrayBuffer"}_pick(e,t){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).filter(([r])=>t.includes(r)))}}Mt.DEFAULT_METADATA_KEYS=["persist"];var J;(function(s){s.abstime="abstime",s.bool="bool",s.date="date",s.daterange="daterange",s.float4="float4",s.float8="float8",s.int2="int2",s.int4="int4",s.int4range="int4range",s.int8="int8",s.int8range="int8range",s.json="json",s.jsonb="jsonb",s.money="money",s.numeric="numeric",s.oid="oid",s.reltime="reltime",s.text="text",s.time="time",s.timestamp="timestamp",s.timestamptz="timestamptz",s.timetz="timetz",s.tsrange="tsrange",s.tstzrange="tstzrange"})(J||(J={}));const Mr=(s,e,t={})=>{var r;const n=(r=t.skipTypes)!==null&&r!==void 0?r:[];return e?Object.keys(e).reduce((i,a)=>(i[a]=va(a,s,e,n),i),{}):{}},va=(s,e,t,r)=>{const n=e.find(o=>o.name===s),i=n?.type,a=t[s];return i&&!r.includes(i)?ri(i,a):Xs(a)},ri=(s,e)=>{if(s.charAt(0)==="_"){const t=s.slice(1,s.length);return _a(e,t)}switch(s){case J.bool:return ba(e);case J.float4:case J.float8:case J.int2:case J.int4:case J.int8:case J.numeric:case J.oid:return ya(e);case J.json:case J.jsonb:return wa(e);case J.timestamp:return ka(e);case J.abstime:case J.date:case J.daterange:case J.int4range:case J.int8range:case J.money:case J.reltime:case J.text:case J.time:case J.timestamptz:case J.timetz:case J.tsrange:case J.tstzrange:return Xs(e);default:return Xs(e)}},Xs=s=>s,ba=s=>{switch(s){case"t":return!0;case"f":return!1;default:return s}},ya=s=>{if(typeof s=="string"){const e=parseFloat(s);if(!Number.isNaN(e))return e}return s},wa=s=>{if(typeof s=="string")try{return JSON.parse(s)}catch{return s}return s},_a=(s,e)=>{if(typeof s!="string")return s;const t=s.length-1,r=s[t];if(s[0]==="{"&&r==="}"){let i;const a=s.slice(1,t);try{i=JSON.parse("["+a+"]")}catch{i=a?a.split(","):[]}return i.map(o=>ri(e,o))}return s},ka=s=>typeof s=="string"?s.replace(" ","T"):s,ni=s=>{const e=new URL(s);return e.protocol=e.protocol.replace(/^ws/i,"http"),e.pathname=e.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),e.pathname===""||e.pathname==="/"?e.pathname="/api/broadcast":e.pathname=e.pathname+"/api/broadcast",e.href};var gt=s=>typeof s=="function"?s:function(){return s},$a=typeof self<"u"?self:null,ut=typeof window<"u"?window:null,Te=$a||ut||globalThis,Sa="2.0.0",xa=1e4,Ea=1e3,Ta=100,Ae={connecting:0,open:1,closing:2,closed:3},he={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},Oe={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave"},Zs={longpoll:"longpoll",websocket:"websocket"},Aa={complete:4},er="base64url.bearer.phx.",Yt=class{constructor(s,e,t,r){this.channel=s,this.event=e,this.payload=t||function(){return{}},this.receivedResp=null,this.timeout=r,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(s){this.timeout=s,this.reset(),this.send()}send(){this.hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(s,e){return this.hasReceived(s)&&e(this.receivedResp.response),this.recHooks.push({status:s,callback:e}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:s,response:e,_ref:t}){this.recHooks.filter(r=>r.status===s).forEach(r=>r.callback(e))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,s=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=s,this.matchReceive(s)}),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}hasReceived(s){return this.receivedResp&&this.receivedResp.status===s}trigger(s,e){this.channel.trigger(this.refEvent,{status:s,response:e})}},ii=class{constructor(s,e){this.callback=s,this.timerCalc=e,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}},La=class{constructor(s,e,t){this.state=he.closed,this.topic=s,this.params=gt(e||{}),this.socket=t,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new Yt(this,Oe.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new ii(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive("ok",()=>{this.state=he.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(r=>r.send()),this.pushBuffer=[]}),this.joinPush.receive("error",r=>{this.state=he.errored,this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,r),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log("channel",`close ${this.topic}`),this.state=he.closed,this.socket.remove(this)}),this.onError(r=>{this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,r),this.isJoining()&&this.joinPush.reset(),this.state=he.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive("timeout",()=>{this.socket.hasLogger()&&this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),new Yt(this,Oe.leave,gt({}),this.timeout).send(),this.state=he.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(Oe.reply,(r,n)=>{this.trigger(this.replyEventName(n),r)})}join(s=this.timeout){if(this.joinedOnce)throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");return this.timeout=s,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(s=>s.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=he.closed,this.bindings=[]}onClose(s){this.on(Oe.close,s)}onError(s){return this.on(Oe.error,e=>s(e))}on(s,e){let t=this.bindingRef++;return this.bindings.push({event:s,ref:t,callback:e}),t}off(s,e){this.bindings=this.bindings.filter(t=>!(t.event===s&&(typeof e>"u"||e===t.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(s,e,t=this.timeout){if(e=e||{},!this.joinedOnce)throw new Error(`tried to push '${s}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let r=new Yt(this,s,function(){return e},t);return this.canPush()?r.send():(r.startTimeout(),this.pushBuffer.push(r)),r}leave(s=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=he.leaving;let e=()=>{this.socket.hasLogger()&&this.socket.log("channel",`leave ${this.topic}`),this.trigger(Oe.close,"leave")},t=new Yt(this,Oe.leave,gt({}),s);return t.receive("ok",()=>e()).receive("timeout",()=>e()),t.send(),this.canPush()||t.trigger("ok",{}),t}onMessage(s,e,t){return e}filterBindings(s,e,t){return!0}isMember(s,e,t,r){return this.topic!==s?!1:r&&r!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log("channel","dropping outdated message",{topic:s,event:e,payload:t,joinRef:r}),!1):!0}joinRef(){return this.joinPush.ref}rejoin(s=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=he.joining,this.joinPush.resend(s))}trigger(s,e,t,r){let n=this.onMessage(s,e,t,r);if(e&&!n)throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");let i=this.bindings.filter(a=>a.event===s&&this.filterBindings(a,e,t));for(let a=0;a<i.length;a++)i[a].callback(n,t,r||this.joinRef())}replyEventName(s){return`chan_reply_${s}`}isClosed(){return this.state===he.closed}isErrored(){return this.state===he.errored}isJoined(){return this.state===he.joined}isJoining(){return this.state===he.joining}isLeaving(){return this.state===he.leaving}},hs=class{static request(s,e,t,r,n,i,a){if(Te.XDomainRequest){let o=new Te.XDomainRequest;return this.xdomainRequest(o,s,e,r,n,i,a)}else if(Te.XMLHttpRequest){let o=new Te.XMLHttpRequest;return this.xhrRequest(o,s,e,t,r,n,i,a)}else{if(Te.fetch&&Te.AbortController)return this.fetchRequest(s,e,t,r,n,i,a);throw new Error("No suitable XMLHttpRequest implementation found")}}static fetchRequest(s,e,t,r,n,i,a){let o={method:s,headers:t,body:r},c=null;return n&&(c=new AbortController,setTimeout(()=>c.abort(),n),o.signal=c.signal),Te.fetch(e,o).then(l=>l.text()).then(l=>this.parseJSON(l)).then(l=>a&&a(l)).catch(l=>{l.name==="AbortError"&&i?i():a&&a(null)}),c}static xdomainRequest(s,e,t,r,n,i,a){return s.timeout=n,s.open(e,t),s.onload=()=>{let o=this.parseJSON(s.responseText);a&&a(o)},i&&(s.ontimeout=i),s.onprogress=()=>{},s.send(r),s}static xhrRequest(s,e,t,r,n,i,a,o){s.open(e,t,!0),s.timeout=i;for(let[c,l]of Object.entries(r))s.setRequestHeader(c,l);return s.onerror=()=>o&&o(null),s.onreadystatechange=()=>{if(s.readyState===Aa.complete&&o){let c=this.parseJSON(s.responseText);o(c)}},a&&(s.ontimeout=a),s.send(n),s}static parseJSON(s){if(!s||s==="")return null;try{return JSON.parse(s)}catch{return console&&console.log("failed to parse JSON response",s),null}}static serialize(s,e){let t=[];for(var r in s){if(!Object.prototype.hasOwnProperty.call(s,r))continue;let n=e?`${e}[${r}]`:r,i=s[r];typeof i=="object"?t.push(this.serialize(i,n)):t.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}return t.join("&")}static appendParams(s,e){if(Object.keys(e).length===0)return s;let t=s.match(/\?/)?"&":"?";return`${s}${t}${this.serialize(e)}`}},Ra=s=>{let e="",t=new Uint8Array(s),r=t.byteLength;for(let n=0;n<r;n++)e+=String.fromCharCode(t[n]);return btoa(e)},nt=class{constructor(s,e){e&&e.length===2&&e[1].startsWith(er)&&(this.authToken=atob(e[1].slice(er.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(s),this.readyState=Ae.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(s){return s.replace("ws://","http://").replace("wss://","https://").replace(new RegExp("(.*)/"+Zs.websocket),"$1/"+Zs.longpoll)}endpointURL(){return hs.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(s,e,t){this.close(s,e,t),this.readyState=Ae.connecting}ontimeout(){this.onerror("timeout"),this.closeAndRetry(1005,"timeout",!1)}isActive(){return this.readyState===Ae.open||this.readyState===Ae.connecting}poll(){const s={Accept:"application/json"};this.authToken&&(s["X-Phoenix-AuthToken"]=this.authToken),this.ajax("GET",s,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:r,messages:n}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,"session_gone",!1);return}this.token=r}else t=0;switch(t){case 200:n.forEach(i=>{setTimeout(()=>this.onmessage({data:i}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=Ae.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,"forbidden",!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,"internal server error",500);break;default:throw new Error(`unhandled poll status ${t}`)}})}send(s){typeof s!="string"&&(s=Ra(s)),this.currentBatch?this.currentBatch.push(s):this.awaitingBatchAck?this.batchBuffer.push(s):(this.currentBatch=[s],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(s,e=0){this.awaitingBatchAck=!0;const t=e+Ta,r=s.slice(e,t);this.ajax("POST",{"Content-Type":"application/x-ndjson"},r.join(`
`),()=>this.onerror("timeout"),n=>{!n||n.status!==200?(this.awaitingBatchAck=!1,this.onerror(n&&n.status),this.closeAndRetry(1011,"internal server error",!1)):t<s.length?this.batchSend(s,t):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(s,e,t){for(let n of this.reqs)n.abort();this.readyState=Ae.closed;let r=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:s,reason:e,wasClean:t});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<"u"?this.onclose(new CloseEvent("close",r)):this.onclose(r)}ajax(s,e,t,r,n){let i,a=()=>{this.reqs.delete(i),r()};i=hs.request(s,this.endpointURL(),e,t,this.timeout,a,o=>{this.reqs.delete(i),this.isActive()&&n(o)}),this.reqs.add(i)}},Ia=class At{constructor(e,t={}){let r=t.events||{state:"presence_state",diff:"presence_diff"};this.state=Object.create(null),this.pendingDiffs=[],this.channel=e,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(r.state,n=>{let{onJoin:i,onLeave:a,onSync:o}=this.caller;this.joinRef=this.channel.joinRef(),this.state=At.syncState(this.state,n,i,a),this.pendingDiffs.forEach(c=>{this.state=At.syncDiff(this.state,c,i,a)}),this.pendingDiffs=[],o()}),this.channel.on(r.diff,n=>{let{onJoin:i,onLeave:a,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(n):(this.state=At.syncDiff(this.state,n,i,a),o())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(e){return At.list(this.state,e)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,r,n){let i=this.toNullProtoObj(this.clone(e));t=this.toNullProtoObj(t);let a=Object.create(null),o=Object.create(null);return this.map(i,(c,l)=>{t[c]||(o[c]=l)}),this.map(t,(c,l)=>{let d=i[c];if(d){let u=l.metas.map(g=>g.phx_ref),p=d.metas.map(g=>g.phx_ref),h=l.metas.filter(g=>p.indexOf(g.phx_ref)<0),f=d.metas.filter(g=>u.indexOf(g.phx_ref)<0);h.length>0&&(a[c]=l,a[c].metas=h),f.length>0&&(o[c]=this.clone(d),o[c].metas=f)}else a[c]=l}),this.syncDiff(i,{joins:a,leaves:o},r,n)}static syncDiff(e,t,r,n){e=this.toNullProtoObj(e);let{joins:i,leaves:a}=this.clone(t);return r||(r=function(){}),n||(n=function(){}),this.map(i,(o,c)=>{let l=e[o];if(e[o]=this.clone(c),l){let d=e[o].metas.map(p=>p.phx_ref),u=l.metas.filter(p=>d.indexOf(p.phx_ref)<0);e[o].metas.unshift(...u)}r(o,l,c)}),this.map(a,(o,c)=>{let l=e[o];if(!l)return;let d=c.metas.map(u=>u.phx_ref);l.metas=l.metas.filter(u=>d.indexOf(u.phx_ref)<0),n(o,l,c),l.metas.length===0&&delete e[o]}),e}static list(e,t){return t||(t=function(r,n){return n}),this.map(e,(r,n)=>t(r,n))}static map(e,t){return Object.getOwnPropertyNames(e).map(r=>t(r,e[r]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let t=Object.create(null);return Object.getOwnPropertyNames(e).forEach(r=>{t[r]=e[r]}),t}static clone(e){return JSON.parse(JSON.stringify(e))}},Xt={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(s,e){if(s.payload.constructor===ArrayBuffer)return e(this.binaryEncode(s));{let t=[s.join_ref,s.ref,s.topic,s.event,s.payload];return e(JSON.stringify(t))}},decode(s,e){if(s.constructor===ArrayBuffer)return e(this.binaryDecode(s));{let[t,r,n,i,a]=JSON.parse(s);return e({join_ref:t,ref:r,topic:n,event:i,payload:a})}},binaryEncode(s){let{join_ref:e,ref:t,event:r,topic:n,payload:i}=s,a=new TextEncoder,o=a.encode(e),c=a.encode(t),l=a.encode(n),d=a.encode(r);this.assertFieldSize(o.byteLength,"join_ref"),this.assertFieldSize(c.byteLength,"ref"),this.assertFieldSize(l.byteLength,"topic"),this.assertFieldSize(d.byteLength,"event");let u=this.META_LENGTH+o.byteLength+c.byteLength+l.byteLength+d.byteLength,p=new ArrayBuffer(this.HEADER_LENGTH+u),h=new Uint8Array(p),f=new DataView(p),g=0;f.setUint8(g++,this.KINDS.push),f.setUint8(g++,o.byteLength),f.setUint8(g++,c.byteLength),f.setUint8(g++,l.byteLength),f.setUint8(g++,d.byteLength),h.set(o,g),g+=o.byteLength,h.set(c,g),g+=c.byteLength,h.set(l,g),g+=l.byteLength,h.set(d,g),g+=d.byteLength;var b=new Uint8Array(p.byteLength+i.byteLength);return b.set(h,0),b.set(new Uint8Array(i),p.byteLength),b.buffer},assertFieldSize(s,e){if(s>255)throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${s} bytes`)},binaryDecode(s){let e=new DataView(s),t=e.getUint8(0),r=new TextDecoder;switch(t){case this.KINDS.push:return this.decodePush(s,e,r);case this.KINDS.reply:return this.decodeReply(s,e,r);case this.KINDS.broadcast:return this.decodeBroadcast(s,e,r)}},decodePush(s,e,t){let r=e.getUint8(1),n=e.getUint8(2),i=e.getUint8(3),a=this.HEADER_LENGTH+this.META_LENGTH-1,o=t.decode(s.slice(a,a+r));a=a+r;let c=t.decode(s.slice(a,a+n));a=a+n;let l=t.decode(s.slice(a,a+i));a=a+i;let d=s.slice(a,s.byteLength);return{join_ref:o,ref:null,topic:c,event:l,payload:d}},decodeReply(s,e,t){let r=e.getUint8(1),n=e.getUint8(2),i=e.getUint8(3),a=e.getUint8(4),o=this.HEADER_LENGTH+this.META_LENGTH,c=t.decode(s.slice(o,o+r));o=o+r;let l=t.decode(s.slice(o,o+n));o=o+n;let d=t.decode(s.slice(o,o+i));o=o+i;let u=t.decode(s.slice(o,o+a));o=o+a;let p=s.slice(o,s.byteLength),h={status:u,response:p};return{join_ref:c,ref:l,topic:d,event:Oe.reply,payload:h}},decodeBroadcast(s,e,t){let r=e.getUint8(1),n=e.getUint8(2),i=this.HEADER_LENGTH+2,a=t.decode(s.slice(i,i+r));i=i+r;let o=t.decode(s.slice(i,i+n));i=i+n;let c=s.slice(i,s.byteLength);return{join_ref:null,ref:null,topic:a,event:o,payload:c}}},Oa=class{constructor(s,e={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=e.timeout||xa,this.transport=e.transport||Te.WebSocket||nt,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=e.longPollFallbackMs,this.fallbackTimer=null;let t=null;try{t=Te&&Te.sessionStorage}catch{}this.sessionStore=e.sessionStorage||t,this.establishedConnections=0,this.defaultEncoder=Xt.encode.bind(Xt),this.defaultDecoder=Xt.decode.bind(Xt),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=e.binaryType||"arraybuffer",this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport!==nt?(this.encode=e.encode||this.defaultEncoder,this.decode=e.decode||this.defaultDecoder):(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder);let r=null;ut&&ut.addEventListener&&(ut.addEventListener("pagehide",n=>{this.conn&&(this.disconnect(),r=this.connectClock)}),ut.addEventListener("pageshow",n=>{r===this.connectClock&&(r=null,this.connect())}),ut.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=e.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=e.autoSendHeartbeat??!0,this.heartbeatCallback=e.heartbeatCallback??(()=>{}),this.rejoinAfterMs=n=>e.rejoinAfterMs?e.rejoinAfterMs(n):[1e3,2e3,5e3][n-1]||1e4,this.reconnectAfterMs=n=>e.reconnectAfterMs?e.reconnectAfterMs(n):[10,50,100,150,200,250,500,1e3,2e3][n-1]||5e3,this.logger=e.logger||null,!this.logger&&e.debug&&(this.logger=(n,i,a)=>{console.log(`${n}: ${i}`,a)}),this.longpollerTimeout=e.longpollerTimeout||2e4,this.params=gt(e.params||{}),this.endPoint=`${s}/${Zs.websocket}`,this.vsn=e.vsn||Sa,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new ii(()=>{if(this.pageHidden){this.log("Not reconnecting as page is hidden!"),this.teardown();return}this.teardown(async()=>{e.beforeReconnect&&await e.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=e.authToken&&gt(e.authToken)}getLongPollTransport(){return nt}replaceTransport(s){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&(this.conn.close(),this.conn=null),this.transport=s}protocol(){return location.protocol.match(/^https/)?"wss":"ws"}endPointURL(){let s=hs.appendParams(hs.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return s.charAt(0)!=="/"?s:s.charAt(1)==="/"?`${this.protocol()}:${s}`:`${this.protocol()}://${location.host}${s}`}disconnect(s,e,t){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,s&&s()},e,t)}connect(s){s&&(console&&console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"),this.params=gt(s)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==nt?this.connectWithFallback(nt,this.longPollFallbackMs):this.transportConnect())}log(s,e,t){this.logger&&this.logger(s,e,t)}hasLogger(){return this.logger!==null}onOpen(s){let e=this.makeRef();return this.stateChangeCallbacks.open.push([e,s]),e}onClose(s){let e=this.makeRef();return this.stateChangeCallbacks.close.push([e,s]),e}onError(s){let e=this.makeRef();return this.stateChangeCallbacks.error.push([e,s]),e}onMessage(s){let e=this.makeRef();return this.stateChangeCallbacks.message.push([e,s]),e}onHeartbeat(s){this.heartbeatCallback=s}ping(s){if(!this.isConnected())return!1;let e=this.makeRef(),t=Date.now();this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:e});let r=this.onMessage(n=>{n.ref===e&&(this.off([r]),s(Date.now()-t))});return!0}transportName(s){switch(s){case nt:return"LongPoll";default:return s.name}}transportConnect(){this.connectClock++,this.closeWasClean=!1;let s;this.authToken&&(s=["phoenix",`${er}${btoa(this.authToken()).replace(/=/g,"")}`]),this.conn=new this.transport(this.endPointURL(),s),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(s){return this.sessionStore&&this.sessionStore.getItem(s)}storeSession(s,e){this.sessionStore&&this.sessionStore.setItem(s,e)}connectWithFallback(s,e=2500){clearTimeout(this.fallbackTimer);let t=!1,r=!0,n,i,a=this.transportName(s),o=c=>{this.log("transport",`falling back to ${a}...`,c),this.off([n,i]),r=!1,this.replaceTransport(s),this.transportConnect()};if(this.getSession(`phx:fallback:${a}`))return o("memorized");this.fallbackTimer=setTimeout(o,e),i=this.onError(c=>{this.log("transport","error",c),r&&!t&&(clearTimeout(this.fallbackTimer),o(c))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(t=!0,!r){let c=this.transportName(s);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${c}`,"true"),this.log("transport",`established ${c} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(o,e),this.ping(c=>{this.log("transport","connected to primary after",c),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log("transport",`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks("open")}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(s){this.log("error","error in heartbeat callback",s)}this.triggerChanError(new Error("heartbeat timeout")),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),Ea,"heartbeat timeout")}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(s,e,t){if(!this.conn)return s&&s();const r=this.conn;this.waitForBufferDone(r,()=>{e?r.close(e,t||""):r.close(),this.waitForSocketClosed(r,()=>{this.conn===r&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),s&&s()})})}waitForBufferDone(s,e,t=1){if(t===5||!s.bufferedAmount){e();return}setTimeout(()=>{this.waitForBufferDone(s,e,t+1)},150*t)}waitForSocketClosed(s,e,t=1){if(t===5||s.readyState===Ae.closed){e();return}setTimeout(()=>{this.waitForSocketClosed(s,e,t+1)},150*t)}onConnClose(s){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log("transport","close",s),this.triggerChanError(s),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks("close",s)}onConnError(s){this.hasLogger()&&this.log("transport","error",s);let e=this.transport,t=this.establishedConnections;this.triggerStateCallbacks("error",s,e,t),(e===this.transport||t>0)&&this.triggerChanError(s)}triggerChanError(s){this.channels.forEach(e=>{e.isErrored()||e.isLeaving()||e.isClosed()||e.trigger(Oe.error,s)})}connectionState(){switch(this.conn&&this.conn.readyState){case Ae.connecting:return"connecting";case Ae.open:return"open";case Ae.closing:return"closing";default:return"closed"}}isConnected(){return this.connectionState()==="open"}remove(s){this.off(s.stateChangeRefs),this.channels=this.channels.filter(e=>e!==s)}off(s){for(let e in this.stateChangeCallbacks)this.stateChangeCallbacks[e]=this.stateChangeCallbacks[e].filter(([t])=>s.indexOf(t)===-1)}channel(s,e={}){let t=new La(s,e,this);return this.channels.push(t),t}push(s){if(this.hasLogger()){let{topic:e,event:t,payload:r,ref:n,join_ref:i}=s;this.log("push",`${e} ${t} (${i}, ${n})`,r)}this.isConnected()?this.encode(s,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(s,e=>this.conn.send(e)))}makeRef(){let s=this.ref+1;return s===this.ref?this.ref=0:this.ref=s,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(s){this.log("error","error in heartbeat callback",s)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(s){this.log("error","error in heartbeat callback",s)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(s=>s()),this.sendBuffer=[])}onConnMessage(s){this.decode(s.data,e=>{let{topic:t,event:r,payload:n,ref:i,join_ref:a}=e;if(i&&i===this.pendingHeartbeatRef){const o=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(n.status==="ok"?"ok":"error",o)}catch(c){this.log("error","error in heartbeat callback",c)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log("receive",`${n.status||""} ${t} ${r} ${i&&"("+i+")"||""}`.trim(),n);for(let o=0;o<this.channels.length;o++){const c=this.channels[o];c.isMember(t,r,n,a)&&c.trigger(r,n,i,a)}this.triggerStateCallbacks("message",e)})}triggerStateCallbacks(s,...e){try{this.stateChangeCallbacks[s].forEach(([t,r])=>{try{r(...e)}catch(n){this.log("error",`error in ${s} callback`,n)}})}catch(t){this.log("error",`error triggering ${s} callbacks`,t)}}leaveOpenTopic(s){let e=this.channels.find(t=>t.topic===s&&(t.isJoined()||t.isJoining()));e&&(this.hasLogger()&&this.log("transport",`leaving duplicate topic "${s}"`),e.leave())}};class Pt{constructor(e,t){const r=Pa(t);this.presence=new Ia(e.getChannel(),r),this.presence.onJoin((n,i,a)=>{const o=Pt.onJoinPayload(n,i,a);e.getChannel().trigger("presence",o)}),this.presence.onLeave((n,i,a)=>{const o=Pt.onLeavePayload(n,i,a);e.getChannel().trigger("presence",o)}),this.presence.onSync(()=>{e.getChannel().trigger("presence",{event:"sync"})})}get state(){return Pt.transformState(this.presence.state)}static transformState(e){return e=Ca(e),Object.getOwnPropertyNames(e).reduce((t,r)=>{const n=e[r];return t[r]=as(n),t},{})}static onJoinPayload(e,t,r){const n=Ur(t),i=as(r);return{event:"join",key:e,currentPresences:n,newPresences:i}}static onLeavePayload(e,t,r){const n=Ur(t),i=as(r);return{event:"leave",key:e,currentPresences:n,leftPresences:i}}}function as(s){return s.metas.map(e=>{const t=Object.getOwnPropertyDescriptors(e),r=Object.defineProperties({},t);return r.presence_ref=r.phx_ref,delete r.phx_ref,delete r.phx_ref_prev,r})}function Ca(s){return JSON.parse(JSON.stringify(s))}function Pa(s){return s?.events&&{events:s.events}}function Ur(s){return s?.metas?as(s):[]}var Dr;(function(s){s.SYNC="sync",s.JOIN="join",s.LEAVE="leave"})(Dr||(Dr={}));class ja{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new Pt(this.channel.channelAdapter,t)}}function qa(s){if(s instanceof Error)return s;if(typeof s=="string")return new Error(s);if(s&&typeof s=="object"){const e=s;if(typeof e.code=="number"){const t=typeof e.reason=="string"&&e.reason?` (${e.reason})`:"";return new Error(`socket closed: ${e.code}${t}`,{cause:s})}return new Error("channel error: transport failure",{cause:s})}return new Error("channel error: connection lost")}class Na{constructor(e,t,r){const n=Ma(r);this.channel=e.getSocket().channel(t,n),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,r){let n;try{n=this.channel.push(e,t,r)}catch{throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>ga){const i=this.channel.pushBuffer.shift();i.cancelTimeout(),this.socket.log("channel",`discarded push due to buffer overflow: ${i.event}`,i.payload())}return n}updateJoinPayload(e){const t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===Ne.joined}isJoined(){return this.state===Ne.joined}isJoining(){return this.state===Ne.joining}isClosed(){return this.state===Ne.closed}isLeaving(){return this.state===Ne.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}}function Ma(s){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},s.config)}}const Ua=/[,()"\\]/,Da=s=>Ua.test(s)||s!==s.trim(),Ba=s=>`"${s.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`,Br=s=>{const e=s===null?"null":String(s);return Da(e)?Ba(e):e},Fa=s=>s===null?"null":String(s),Wa=(s,e)=>{if(s==="in"){const t=Array.isArray(e)?e:[e];if(t.length===0)throw new Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(t)).map(n=>Br(n)).join(",")})`}return s==="is"?`is.${Fa(e)}`:`${s}.${Br(e)}`};class Ha{constructor(){this.filters=[]}add(e,t,r,n=!1){const i=n?"not.":"";return this.filters.push(`${e}=${i}${Wa(t,r)}`),this}eq(e,t){return this.add(e,"eq",t)}neq(e,t){return this.add(e,"neq",t)}gt(e,t){return this.add(e,"gt",t)}gte(e,t){return this.add(e,"gte",t)}lt(e,t){return this.add(e,"lt",t)}lte(e,t){return this.add(e,"lte",t)}in(e,t){return this.add(e,"in",t)}like(e,t){return this.add(e,"like",t)}ilike(e,t){return this.add(e,"ilike",t)}match(e,t){return this.add(e,"match",t)}imatch(e,t){return this.add(e,"imatch",t)}is(e,t){return this.add(e,"is",t)}isDistinct(e,t){return this.add(e,"isdistinct",t)}not(e,t,r){return this.add(e,t,r,!0)}build(){return this.filters.join(",")}toString(){return this.build()}}var Fr;(function(s){s.ALL="*",s.INSERT="INSERT",s.UPDATE="UPDATE",s.DELETE="DELETE"})(Fr||(Fr={}));var Je;(function(s){s.BROADCAST="broadcast",s.PRESENCE="presence",s.POSTGRES_CHANGES="postgres_changes",s.SYSTEM="system"})(Je||(Je={}));var Ce;(function(s){s.SUBSCRIBED="SUBSCRIBED",s.TIMED_OUT="TIMED_OUT",s.CLOSED="CLOSED",s.CHANNEL_ERROR="CHANNEL_ERROR"})(Ce||(Ce={}));class Pe{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},r){var n,i;if(this.topic=e,this.params=t,this.socket=r,this.bindings={},this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config),this.channelAdapter=new Na(this.socket.socketAdapter,e,this.params),this.presence=new ja(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=ni(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&(!((i=(n=this.params.config)===null||n===void 0?void 0:n.broadcast)===null||i===void 0)&&i.replay))throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,t=this.timeout){var r,n,i,a;if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){const{config:{broadcast:o,presence:c,private:l,postgres_changes_options:d}}=this.params,u=(n=(r=this.bindings.postgres_changes)===null||r===void 0?void 0:r.map(b=>b.filter))!==null&&n!==void 0?n:[],p=!!this.bindings[Je.PRESENCE]&&this.bindings[Je.PRESENCE].length>0||((i=this.params.config.presence)===null||i===void 0?void 0:i.enabled)===!0,h={},f=Object.assign({broadcast:o,presence:Object.assign(Object.assign({},c),{enabled:p}),postgres_changes:u,private:l},d?{postgres_changes_options:d}:{});this.socket.accessTokenValue&&(h.access_token=this.socket.accessTokenValue),this._onError(b=>{e?.(Ce.CHANNEL_ERROR,qa(b))}),this._onClose(()=>e?.(Ce.CLOSED)),this.updateJoinPayload(Object.assign({config:f},h)),this._updateFilterMessage();const g=d?.wait&&u.length>0?Math.max(t,((a=d.timeout)!==null&&a!==void 0?a:ma)+fa):t;this.channelAdapter.subscribe(g).receive("ok",async({postgres_changes:b})=>{if(this.socket._isManualToken()||this.socket.setAuth(),b===void 0){e?.(Ce.SUBSCRIBED);return}this._updatePostgresBindings(b,e)}).receive("error",b=>{this.state=Ne.errored;const w=Object.values(b).join(", ")||"error";e?.(Ce.CHANNEL_ERROR,new Error(w,{cause:b}))}).receive("timeout",()=>{e?.(Ce.TIMED_OUT)})}return this}_updatePostgresBindings(e,t){var r;const n=this.bindings.postgres_changes,i=(r=n?.length)!==null&&r!==void 0?r:0,a=[];for(let o=0;o<i;o++){const c=n[o],{filter:{event:l,schema:d,table:u,filter:p}}=c,h=e&&e[o];if(h&&h.event===l&&Pe.isFilterValueEqual(h.schema,d)&&Pe.isFilterValueEqual(h.table,u)&&Pe.isFilterValueEqual(h.filter,p))a.push(Object.assign(Object.assign({},c),{id:h.id}));else{this.unsubscribe(),this.state=Ne.errored,t?.(Ce.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=a,this.state!=Ne.errored&&t&&t(Ce.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,r){const n=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),i=e===Je.PRESENCE||e===Je.POSTGRES_CHANGES;if(n&&i)throw this.socket.log("channel",`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,t,r)}async httpSend(e,t,r={}){var n;if(t==null)return Promise.reject(new Error("Payload is required for httpSend()"));const i=t instanceof ArrayBuffer||ArrayBuffer.isView(t),a={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":i?"application/octet-stream":"application/json"};this.socket.accessTokenValue&&(a.Authorization=`Bearer ${this.socket.accessTokenValue}`);const o=new URL(this.broadcastEndpointURL);if(o.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&o.searchParams.set("private","true"),r.persist){if(!this.private)return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));const u=typeof r.persist=="object"?r.persist.ttl:void 0;u===void 0?o.searchParams.set("persist","true"):o.searchParams.set("persist[ttl]",String(u))}const c={method:"POST",headers:a,body:i?t:JSON.stringify(t)},l=await this._fetchWithTimeout(o.toString(),c,(n=r.timeout)!==null&&n!==void 0?n:this.timeout);if(l.status===202)return{success:!0};if(l.status===404)return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));let d=l.statusText;try{const u=await l.json();d=u.error||u.message||d}catch{}return Promise.reject(new Error(d))}async send(e,t={}){var r,n;if(e.type==="broadcast"&&e.persist&&(!this.private||this.socket.vsn===ei)){const i=this.private?"Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.":"Realtime send() cannot store a message on a public channel.";return this.socket.hasLogger()?this.socket.log("channel",i):console.error(i),"error"}if(!this.channelAdapter.canPush()&&e.type==="broadcast"){const i="Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";this.socket.hasLogger()?this.socket.log("channel",i):console.warn(i);const{event:a,payload:o}=e;if(e.persist){const d="Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";return this.socket.hasLogger()?this.socket.log("channel",d):console.error(d),"error"}const c={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"};this.socket.accessTokenValue&&(c.Authorization=`Bearer ${this.socket.accessTokenValue}`);const l={method:"POST",headers:c,body:JSON.stringify({messages:[{topic:this.subTopic,event:a,payload:o,private:this.private}]})};try{const d=await this._fetchWithTimeout(this.broadcastEndpointURL,l,(r=t.timeout)!==null&&r!==void 0?r:this.timeout);return await((n=d.body)===null||n===void 0?void 0:n.cancel()),d.ok?"ok":"error"}catch(d){return d instanceof Error&&d.name==="AbortError"?"timed out":"error"}}else return new Promise(i=>{var a,o,c;const l=this.channelAdapter.push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((c=(o=(a=this.params)===null||a===void 0?void 0:a.config)===null||o===void 0?void 0:o.broadcast)===null||c===void 0)&&c.ack)&&i("ok"),l.receive("ok",()=>i("ok")),l.receive("error",d=>i(e.persist&&typeof d?.error=="string"?d.error:"error")),l.receive("timeout",()=>i("timed out"))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive("ok",()=>t("ok")).receive("timeout",()=>t("timed out")).receive("error",()=>t("error"))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,r){const n=new AbortController,i=setTimeout(()=>n.abort(),r),a=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:n.signal}));return clearTimeout(i),a}_on(e,t,r){var n;const i=e.toLocaleLowerCase(),a=t?.filter;if((a instanceof Ha||typeof a=="object"&&a!==null&&typeof a.build=="function")&&(t=Object.assign(Object.assign({},t),{filter:a.build()})),i===Je.POSTGRES_CHANGES&&((n=this.bindings[i])===null||n===void 0?void 0:n.find(d=>Pe.isSamePostgresFilter(d.filter,t))))return this.socket.log("error",`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,t),this;const o=this.channelAdapter.on(e,r),c={type:i,filter:t,callback:r,ref:o};return this.bindings[i]?this.bindings[i].push(c):this.bindings[i]=[c],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,r)=>{var n,i,a,o,c,l,d;const u=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(u,r))return!1;const p=(n=this.bindings[u])===null||n===void 0?void 0:n.find(h=>h.ref===e.ref);if(!p)return!0;if(["broadcast","presence","postgres_changes"].includes(u))if("id"in p){const h=p.id,f=(i=p.filter)===null||i===void 0?void 0:i.event;return h&&((a=t.ids)===null||a===void 0?void 0:a.includes(h))&&(f==="*"||f?.toLocaleLowerCase()===((o=t.data)===null||o===void 0?void 0:o.type.toLocaleLowerCase()))}else{const h=(l=(c=p?.filter)===null||c===void 0?void 0:c.event)===null||l===void 0?void 0:l.toLocaleLowerCase();return h==="*"||h===((d=t?.event)===null||d===void 0?void 0:d.toLocaleLowerCase())}else return p.type.toLocaleLowerCase()===u})}_notThisChannelEvent(e,t){const{close:r,error:n,leave:i,join:a}=si;return t&&[r,n,i,a].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,r)=>{if(typeof t=="object"&&"ids"in t){const n=t.data,{schema:i,table:a,commit_timestamp:o,type:c,errors:l}=n;return Object.assign(Object.assign({},{schema:i,table:a,commit_timestamp:o,eventType:c,new:{},old:{},errors:l}),this._getPayloadRecords(n))}return t})}copyBindings(e){if(this.joinedOnce)throw new Error("cannot copy bindings into joined channel");for(const t in e.bindings)for(const r of e.bindings[t])this._on(r.type,r.filter,r.callback)}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}static isSamePostgresFilter(e,t){var r,n,i,a;const o=(n=(r=e?.select)===null||r===void 0?void 0:r.join())!==null&&n!==void 0?n:void 0,c=(a=(i=t?.select)===null||i===void 0?void 0:i.join())!==null&&a!==void 0?a:void 0;return e?.event===t?.event&&Pe.isFilterValueEqual(e?.schema,t?.schema)&&Pe.isFilterValueEqual(e?.table,t?.table)&&Pe.isFilterValueEqual(e?.filter,t?.filter)&&o===c}_getPayloadRecords(e){const t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=Mr(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=Mr(e.columns,e.old_record)),t}}class za{constructor(e,t){this.socket=new Oa(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,r,n=1e4){return new Promise(i=>{setTimeout(()=>i("timeout"),n),this.socket.disconnect(()=>{e(),i("ok")},t,r)})}push(e){this.socket.push(e)}log(e,t,r){this.socket.log(e,t,r)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==Ys.connecting}isDisconnecting(){return this.socket.connectionState()==Ys.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}}const Wr={HEARTBEAT_INTERVAL:25e3},Va=[1e3,2e3,5e3,1e4],Ka=1e4;function Ga(){const s=new Map;return{get length(){return s.size},clear(){s.clear()},getItem(e){return s.has(e)?s.get(e):null},key(e){var t;return(t=Array.from(s.keys())[e])!==null&&t!==void 0?t:null},removeItem(e){s.delete(e)},setItem(e,t){s.set(e,String(t))}}}function Ja(){try{if(typeof globalThis<"u"&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return Ga()}const Qa=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;class Ya{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){var r;if(this.channels=new Array,this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint="",this.headers={},this.params={},this.ref=0,this.serializer=new Mt,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=i=>i?(...a)=>i(...a):(...a)=>fetch(...a),!(!((r=t?.params)===null||r===void 0)&&r.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=t.params.apikey;const n=this._initializeOptions(t);this.socketAdapter=new za(e,n),this.httpEndpoint=ni(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely("connect"),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){const t=e.message;throw new Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this._cancelPendingDisconnect(),this.isDisconnecting()?"ok":await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return t==="ok"&&e.teardown(),t}async removeAllChannels(){const e=this.channels.map(async r=>{const n=await r.unsubscribe();return r.teardown(),n}),t=await Promise.all(e);return await this.disconnect(),t}log(e,t,r){this.socketAdapter.log(e,t,r)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||Ys.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){const r=`realtime:${e}`,n=this.getChannels().find(i=>i.topic===r);if(n)return n;{const i=new Pe(`realtime:${e}`,t,this);return this._cancelPendingDisconnect(),this.channels.push(i),i}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){const t=++this._authGeneration,r=this._performAuth(e,t);t===this._authGeneration&&(this._authPromise=r);try{await r}finally{this._authPromise===r&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic),this.channels.length===0&&(this.log("transport","no channels remaining, scheduling disconnect"),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log("transport","disconnecting immediately - no channels"),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log("transport","deferred disconnect fired - no channels, disconnecting"),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log("transport",`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log("transport","pending disconnect cancelled - channel activity detected"),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,t){let r,n=!1;if(e)r=e,n=!0;else if(this.accessToken)try{r=await this.accessToken()}catch(i){this.log("error","Error fetching access token from callback",i),r=this.accessTokenValue}else r=this.accessTokenValue;t===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:n&&(this._manuallySetToken=!0),this.accessTokenValue!=r&&(this.accessTokenValue=r,this.channels.forEach(i=>{const a={access_token:r,version:ua};i.updateJoinPayload(a),i.joinedOnce&&i.channelAdapter.isJoined()&&i.channelAdapter.push(si.access_token,{access_token:r})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this._isManualToken()||this.setAuth().catch(t=>{this.log("error",`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(t=>{this.log("error","error waiting for auth on connect",t)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,r)=>{t!=="disconnected"&&(t=="sent"&&this._setAuthSafely(),e&&e(t,r))}}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");const e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&(this.log("worker","terminating worker"),this.workerRef.terminate(),this.workerRef=void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{const r=new Blob([Qa],{type:"application/javascript"});t=URL.createObjectURL(r)}return t}_initializeOptions(e){var t,r,n,i,a,o,c,l,d,u,p,h;this.worker=(t=e?.worker)!==null&&t!==void 0?t:!1,this.accessToken=(r=e?.accessToken)!==null&&r!==void 0?r:null;const f={};f.timeout=(n=e?.timeout)!==null&&n!==void 0?n:pa,f.heartbeatIntervalMs=(i=e?.heartbeatIntervalMs)!==null&&i!==void 0?i:Wr.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=(a=e?.disconnectOnEmptyChannelsAfterMs)!==null&&a!==void 0?a:2*((o=e?.heartbeatIntervalMs)!==null&&o!==void 0?o:Wr.HEARTBEAT_INTERVAL),f.transport=(c=e?.transport)!==null&&c!==void 0?c:ca.getWebSocketConstructor(),f.params=e?.params,f.logger=e?.logger,f.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),f.sessionStorage=(l=e?.sessionStorage)!==null&&l!==void 0?l:Ja(),f.reconnectAfterMs=(d=e?.reconnectAfterMs)!==null&&d!==void 0?d:(y=>Va[y-1]||Ka);let g,b;const w=(u=e?.vsn)!==null&&u!==void 0?u:ha;switch(w){case ei:g=(y,_)=>_(JSON.stringify(y)),b=(y,_)=>_(JSON.parse(y));break;case ti:g=this.serializer.encode.bind(this.serializer),b=this.serializer.decode.bind(this.serializer);break;default:throw new Error(`Unsupported serializer version: ${w}`)}if(f.vsn=w,f.encode=(p=e?.encode)!==null&&p!==void 0?p:g,f.decode=(h=e?.decode)!==null&&h!==void 0?h:b,f.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,f.params=Object.assign(Object.assign({},f.params),{log_level:this.logLevel})),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e?.workerUrl,f.autoSendHeartbeat=!this.worker}return f}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}}var Ut=class extends Error{constructor(s,e){super(s),this.name="IcebergError",this.status=e.status,this.icebergType=e.icebergType,this.icebergCode=e.icebergCode,this.details=e.details,this.isCommitStateUnknown=e.icebergType==="CommitStateUnknownException"||[500,502,504].includes(e.status)&&e.icebergType?.includes("CommitState")===!0}isNotFound(){return this.status===404}isConflict(){return this.status===409}isAuthenticationTimeout(){return this.status===419}};function Xa(s,e,t){const r=new URL(e,s);if(t)for(const[n,i]of Object.entries(t))i!==void 0&&r.searchParams.set(n,i);return r.toString()}async function Za(s){return!s||s.type==="none"?{}:s.type==="bearer"?{Authorization:`Bearer ${s.token}`}:s.type==="header"?{[s.name]:s.value}:s.type==="custom"?await s.getHeaders():{}}function eo(s){const e=s.fetchImpl??globalThis.fetch;return{async request({method:t,path:r,query:n,body:i,headers:a}){const o=Xa(s.baseUrl,r,n),c=await Za(s.auth),l=await e(o,{method:t,headers:{...i?{"Content-Type":"application/json"}:{},...c,...a},body:i?JSON.stringify(i):void 0}),d=await l.text(),u=(l.headers.get("content-type")||"").includes("application/json"),p=u&&d?JSON.parse(d):d;if(!l.ok){const h=u?p:void 0,f=h?.error;throw new Ut(f?.message??`Request failed with status ${l.status}`,{status:l.status,icebergType:f?.type,icebergCode:f?.code,details:h})}return{status:l.status,headers:l.headers,data:p}}}}function Zt(s){return s.join("")}var to=class{constructor(s,e=""){this.client=s,this.prefix=e}async listNamespaces(s){const e=s?{parent:Zt(s.namespace)}:void 0;return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces`,query:e})).data.namespaces.map(r=>({namespace:r}))}async createNamespace(s,e){const t={namespace:s.namespace,properties:e?.properties};return(await this.client.request({method:"POST",path:`${this.prefix}/namespaces`,body:t})).data}async dropNamespace(s){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${Zt(s.namespace)}`})}async loadNamespaceMetadata(s){return{properties:(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${Zt(s.namespace)}`})).data.properties}}async namespaceExists(s){try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${Zt(s.namespace)}`}),!0}catch(e){if(e instanceof Ut&&e.status===404)return!1;throw e}}async createNamespaceIfNotExists(s,e){try{return await this.createNamespace(s,e)}catch(t){if(t instanceof Ut&&t.status===409)return;throw t}}};function it(s){return s.join("")}var so=class{constructor(s,e="",t){this.client=s,this.prefix=e,this.accessDelegation=t}async listTables(s){return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${it(s.namespace)}/tables`})).data.identifiers}async createTable(s,e){const t={};return this.accessDelegation&&(t["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${it(s.namespace)}/tables`,body:e,headers:t})).data.metadata}async updateTable(s,e){const t=await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${it(s.namespace)}/tables/${s.name}`,body:e});return{"metadata-location":t.data["metadata-location"],metadata:t.data.metadata}}async dropTable(s,e){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${it(s.namespace)}/tables/${s.name}`,query:{purgeRequested:String(e?.purge??!1)}})}async loadTable(s){const e={};return this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${it(s.namespace)}/tables/${s.name}`,headers:e})).data.metadata}async tableExists(s){const e={};this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation);try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${it(s.namespace)}/tables/${s.name}`,headers:e}),!0}catch(t){if(t instanceof Ut&&t.status===404)return!1;throw t}}async createTableIfNotExists(s,e){try{return await this.createTable(s,e)}catch(t){if(t instanceof Ut&&t.status===409)return await this.loadTable({namespace:s.namespace,name:e.name});throw t}}},ro=class{constructor(s){let e="v1";s.catalogName&&(e+=`/${s.catalogName}`);const t=s.baseUrl.endsWith("/")?s.baseUrl:`${s.baseUrl}/`;this.client=eo({baseUrl:t,auth:s.auth,fetchImpl:s.fetch}),this.accessDelegation=s.accessDelegation?.join(","),this.namespaceOps=new to(this.client,e),this.tableOps=new so(this.client,e,this.accessDelegation)}async listNamespaces(s){return this.namespaceOps.listNamespaces(s)}async createNamespace(s,e){return this.namespaceOps.createNamespace(s,e)}async dropNamespace(s){await this.namespaceOps.dropNamespace(s)}async loadNamespaceMetadata(s){return this.namespaceOps.loadNamespaceMetadata(s)}async listTables(s){return this.tableOps.listTables(s)}async createTable(s,e){return this.tableOps.createTable(s,e)}async updateTable(s,e){return this.tableOps.updateTable(s,e)}async dropTable(s,e){await this.tableOps.dropTable(s,e)}async loadTable(s){return this.tableOps.loadTable(s)}async namespaceExists(s){return this.namespaceOps.namespaceExists(s)}async tableExists(s){return this.tableOps.tableExists(s)}async createNamespaceIfNotExists(s,e){return this.namespaceOps.createNamespaceIfNotExists(s,e)}async createTableIfNotExists(s,e){return this.tableOps.createTableIfNotExists(s,e)}};function Dt(s){"@babel/helpers - typeof";return Dt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Dt(s)}function no(s,e){if(Dt(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var r=t.call(s,e);if(Dt(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function io(s){var e=no(s,"string");return Dt(e)=="symbol"?e:e+""}function ao(s,e,t){return(e=io(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function Hr(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(s);e&&(r=r.filter(function(n){return Object.getOwnPropertyDescriptor(s,n).enumerable})),t.push.apply(t,r)}return t}function N(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Hr(Object(t),!0).forEach(function(r){ao(s,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):Hr(Object(t)).forEach(function(r){Object.defineProperty(s,r,Object.getOwnPropertyDescriptor(t,r))})}return s}var Vt=class extends Error{constructor(s,e="storage",t,r){super(s),this.__isStorageError=!0,this.namespace=e,this.name=e==="vectors"?"StorageVectorsError":"StorageError",this.status=t,this.statusCode=r}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}};function pr(s){return typeof s=="object"&&s!==null&&"__isStorageError"in s}var tr=class extends Vt{constructor(s,e,t,r="storage",n){super(s,r,e,t),this.name=r==="vectors"?"StorageVectorsApiError":"StorageApiError",this.status=e,this.statusCode=t,this.code=n}toJSON(){return N(N({},super.toJSON()),{},{code:this.code})}},oo=class extends Vt{constructor(s,e,t="storage"){super(s,t),this.name=t==="vectors"?"StorageVectorsUnknownError":"StorageUnknownError",this.originalError=e}};function ps(s,e,t){const r=N({},s),n=e.toLowerCase();for(const i of Object.keys(r))i.toLowerCase()===n&&delete r[i];return r[n]=t,r}function lo(s){const e={};for(const[t,r]of Object.entries(s))e[t.toLowerCase()]=r;return e}const co=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),uo=s=>{if(typeof s!="object"||s===null)return!1;const e=Object.getPrototypeOf(s);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in s)&&!(Symbol.iterator in s)},sr=s=>{if(Array.isArray(s))return s.map(t=>sr(t));if(typeof s=="function"||s!==Object(s))return s;const e={};return Object.entries(s).forEach(([t,r])=>{const n=t.replace(/([-_][a-z])/gi,i=>i.toUpperCase().replace(/[-_]/g,""));e[n]=sr(r)}),e},ho=s=>!s||typeof s!="string"||s.length===0||s.length>100||s.trim()!==s||s.includes("/")||s.includes("\\")?!1:/^[\w!.\*'() &$@=;:+,?-]+$/.test(s),ms=s=>s.split("/").map(encodeURIComponent).join("/"),zr=s=>{if(typeof s=="object"&&s!==null){const e=s;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error;if(typeof e.error=="object"&&e.error!==null){const t=e.error;if(typeof t.message=="string")return t.message}}return JSON.stringify(s)},po=async(s,e,t,r)=>{if(s!==null&&typeof s=="object"&&"json"in s&&typeof s.json=="function"){const n=s;let i=parseInt(String(n.status),10);Number.isFinite(i)||(i=500),n.json().then(a=>{const o=a?.statusCode||a?.code||i+"";e(new tr(zr(a),i,o,r,a?.code))}).catch(()=>{const a=i+"";e(new tr(n.statusText||`HTTP ${i} error`,i,a,r))})}else e(new oo(zr(s),s,r))},mo=(s,e,t,r)=>{const n={method:s,headers:e?.headers||{}};if(s==="GET"||s==="HEAD"||!r)return N(N({},n),t);if(uo(r)){var i;const a=e?.headers||{};let o;for(const[c,l]of Object.entries(a))c.toLowerCase()==="content-type"&&(o=l);n.headers=ps(a,"Content-Type",(i=o)!==null&&i!==void 0?i:"application/json"),n.body=JSON.stringify(r)}else n.body=r;return e?.duplex&&(n.duplex=e.duplex),N(N({},n),t)};async function $t(s,e,t,r,n,i,a){return new Promise((o,c)=>{s(t,mo(e,r,n,i)).then(l=>{if(!l.ok)throw l;if(r?.noResolveJson)return l;if(a==="vectors"){const d=l.headers.get("content-type");if(l.headers.get("content-length")==="0"||l.status===204)return{};if(!d||!d.includes("application/json"))return{}}return l.json()}).then(l=>o(l)).catch(l=>po(l,c,r,a))})}function ai(s="storage"){return{get:async(e,t,r,n)=>$t(e,"GET",t,r,n,void 0,s),post:async(e,t,r,n,i)=>$t(e,"POST",t,n,i,r,s),put:async(e,t,r,n,i)=>$t(e,"PUT",t,n,i,r,s),head:async(e,t,r,n)=>$t(e,"HEAD",t,N(N({},r),{},{noResolveJson:!0}),n,void 0,s),remove:async(e,t,r,n,i)=>$t(e,"DELETE",t,n,i,r,s)}}const fo=ai("storage"),{get:vt,post:Se,put:fs,remove:bt}=fo,be=ai("vectors");var kt=class{constructor(s,e={},t,r="storage"){this.shouldThrowOnError=!1,this.url=s,this.headers=lo(e),this.fetch=co(t),this.namespace=r}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(s,e){return this.headers=ps(this.headers,s,e),this}async handleOperation(s){var e=this;try{return{data:await s(),error:null}}catch(t){if(e.shouldThrowOnError)throw t;if(pr(t))return{data:null,error:t};throw t}}};let oi;oi=Symbol.toStringTag;var go=class{constructor(s,e){this.downloadFn=s,this.shouldThrowOnError=e,this[oi]="StreamDownloadBuilder",this.promise=null}then(s,e){return this.getPromise().then(s,e)}catch(s){return this.getPromise().catch(s)}finally(s){return this.getPromise().finally(s)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var s=this;try{return{data:(await s.downloadFn()).body,error:null}}catch(e){if(s.shouldThrowOnError)throw e;if(pr(e))return{data:null,error:e};throw e}}};let li;li=Symbol.toStringTag;var vo=class{constructor(s,e){this.downloadFn=s,this.shouldThrowOnError=e,this[li]="BlobDownloadBuilder",this.promise=null}asStream(){return new go(this.downloadFn,this.shouldThrowOnError)}then(s,e){return this.getPromise().then(s,e)}catch(s){return this.getPromise().catch(s)}finally(s){return this.getPromise().finally(s)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var s=this;try{return{data:await(await s.downloadFn()).blob(),error:null}}catch(e){if(s.shouldThrowOnError)throw e;if(pr(e))return{data:null,error:e};throw e}}};function Vr(s,e){const t=new URL(s),r=e.pathname.endsWith("/")?e.pathname:`${e.pathname}/`;if(t.origin!==e.origin||!t.pathname.startsWith(r))throw new Vt("Object path escapes the intended bucket endpoint");return t.href}const js={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},bo={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};function Kr(s){const e=Object.fromEntries(Object.entries(s??{}).filter(([,t])=>t!==void 0));return N(N({},bo),e)}var yo=class extends kt{constructor(s,e={},t,r){super(s,e,r,"storage"),this.bucketId=t}async uploadOrUpdate(s,e,t,r){var n=this;return n.handleOperation(async()=>{let i;const a=Kr(r);let o=N(N({},n.headers),s==="POST"&&{"x-upsert":String(a.upsert)});const c=a.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?i=n.prepareUploadFormData(t,a):(i=t,o["cache-control"]=`max-age=${a.cacheControl}`,o["content-type"]=a.contentType,a.contentEncoding&&(o["content-encoding"]=a.contentEncoding),c&&(o["x-metadata"]=n.toBase64(n.encodeMetadata(c))),(typeof ReadableStream<"u"&&i instanceof ReadableStream||i&&typeof i=="object"&&"pipe"in i&&typeof i.pipe=="function")&&!a.duplex&&(a.duplex="half")),r?.headers)for(const[u,p]of Object.entries(r.headers))o=ps(o,u,p);const l=n._removeEmptyFolders(e),d=await(s=="PUT"?fs:Se)(n.fetch,n._getRequestUrl("object",l),i,N({headers:o},a?.duplex?{duplex:a.duplex}:{}));return{path:l,id:d.Id,fullPath:d.Key}})}async upload(s,e,t){return this.uploadOrUpdate("POST",s,e,t)}async uploadToSignedUrl(s,e,t,r){var n=this;const i=n._removeEmptyFolders(s);return n.handleOperation(async()=>{const a=new URL(n._getRequestUrl("object/upload/sign",i));a.searchParams.set("token",e);let o;const c=Kr(r);let l=N(N({},n.headers),{"x-upsert":String(c.upsert)});const d=c.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?o=n.prepareUploadFormData(t,c):(o=t,l["cache-control"]=`max-age=${c.cacheControl}`,l["content-type"]=c.contentType,c.contentEncoding&&(l["content-encoding"]=c.contentEncoding),d&&(l["x-metadata"]=n.toBase64(n.encodeMetadata(d))),(typeof ReadableStream<"u"&&o instanceof ReadableStream||o&&typeof o=="object"&&"pipe"in o&&typeof o.pipe=="function")&&!c.duplex&&(c.duplex="half")),r?.headers)for(const[u,p]of Object.entries(r.headers))l=ps(l,u,p);return{path:i,fullPath:(await fs(n.fetch,a.toString(),o,N({headers:l},c?.duplex?{duplex:c.duplex}:{}))).Key}})}async createSignedUploadUrl(s,e){var t=this;return t.handleOperation(async()=>{const r=N({},t.headers);e?.upsert&&(r["x-upsert"]="true");const n=await Se(t.fetch,t._getRequestUrl("object/upload/sign",s),{},{headers:r}),i=new URL(t.url+n.url),a=i.searchParams.get("token");if(!a)throw new Vt("No token returned by API");return{signedUrl:i.toString(),path:s,token:a}})}async update(s,e,t){return this.uploadOrUpdate("PUT",s,e,t)}async move(s,e,t){var r=this;return r.handleOperation(async()=>await Se(r.fetch,`${r.url}/object/move`,{bucketId:r.bucketId,sourceKey:s,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId},{headers:r.headers}))}async copy(s,e,t){var r=this;return r.handleOperation(async()=>{const n=t;return{path:(await Se(r.fetch,`${r.url}/object/copy`,{bucketId:r.bucketId,sourceKey:s,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId,copyMetadata:typeof n?.copyMetadata=="boolean"?n.copyMetadata:void 0,metadata:n?.copyMetadata===!1?n.metadata:void 0},{headers:r.headers})).Key}})}async createSignedUrl(s,e,t){var r=this;return r.handleOperation(async()=>{const n=typeof t?.transform=="object"&&t.transform!==null&&Object.keys(t.transform).length>0;let i=await Se(r.fetch,r._getRequestUrl("object/sign",s),N(N({expiresIn:e},n?{transform:t.transform}:{}),t?.versionId!=null?{versionId:t.versionId}:{}),{headers:r.headers});const a=new URLSearchParams;t?.download&&a.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&a.set("cacheNonce",String(t.cacheNonce));const o=a.toString();return{signedUrl:encodeURI(`${r.url}${i.signedURL}${o?`&${o}`:""}`)}})}async createSignedUrls(s,e,t){var r=this;return r.handleOperation(async()=>{const n=await Se(r.fetch,`${r.url}/object/sign/${r.bucketId}`,{expiresIn:e,paths:s},{headers:r.headers}),i=new URLSearchParams;t?.download&&i.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&i.set("cacheNonce",String(t.cacheNonce));const a=i.toString();return n.map(o=>N(N({},o),{},{signedUrl:o.signedURL?encodeURI(`${r.url}${o.signedURL}${a?`&${a}`:""}`):null}))})}download(s,e,t){const r=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image/authenticated":"object",n=new URLSearchParams;e?.transform&&this.applyTransformOptsToQuery(n,e.transform),e?.cacheNonce!=null&&n.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&n.set("versionId",String(e.versionId));const i=n.toString(),a=()=>vt(this.fetch,this._getRequestUrl(r,s,{queryString:i}),{headers:this.headers,noResolveJson:!0},t);return new vo(a,this.shouldThrowOnError)}async info(s,e){var t=this;const r=new URLSearchParams;e?.versionId!=null&&r.set("versionId",String(e.versionId));const n=r.toString();return t.handleOperation(async()=>sr(await vt(t.fetch,t._getRequestUrl("object/info",s,{queryString:n}),{headers:t.headers})))}async exists(s){const{error:e}=await this.info(s);if(!e)return{data:!0,error:null};if(e instanceof tr&&(e.code==="NoSuchKey"||e.status===404&&e.code===void 0))return{data:!1,error:e};throw e}getPublicUrl(s,e){const t=this._getFinalPath(s),r=new URLSearchParams;e?.download&&r.set("download",e.download===!0?"":e.download),e?.transform&&this.applyTransformOptsToQuery(r,e.transform),e?.cacheNonce!=null&&r.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&r.set("versionId",String(e.versionId));const n=r.toString(),i=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image":"object";return{data:{publicUrl:encodeURI(`${this.url}/${i}/public/${t}`)+(n?`?${n}`:"")}}}async remove(s){var e=this;return e.handleOperation(async()=>await bt(e.fetch,`${e.url}/object/${e.bucketId}`,{prefixes:s},{headers:e.headers}))}async purgeCache(s,e,t){var r=this;return r.handleOperation(async()=>{const n=new URLSearchParams;e?.transformations&&n.set("transformations","true");const i=n.toString();return await bt(r.fetch,r._getRequestUrl("cdn",s,{encodePath:!0,queryString:i}),{},{headers:r.headers},t)})}async list(s,e,t){var r=this;return r.handleOperation(async()=>{const n=e?.sortBy?N(N({},js.sortBy),e.sortBy):js.sortBy,i=N(N(N({},js),e),{},{sortBy:n,prefix:s||""});return await Se(r.fetch,`${r.url}/object/list/${r.bucketId}`,i,{headers:r.headers},t)})}async listV2(s,e){var t=this;return t.handleOperation(async()=>{const r=N({},s);return await Se(t.fetch,`${t.url}/object/list-v2/${t.bucketId}`,r,{headers:t.headers},e)})}prepareUploadFormData(s,e){const t=new FormData,r=[];s instanceof FormData?s.forEach((n,i)=>{typeof n=="string"?t.append(i,n):r.push([i,n])}):r.push(["",s]),t.has("cacheControl")||t.append("cacheControl",e.cacheControl),e.metadata&&!t.has("metadata")&&t.append("metadata",this.encodeMetadata(e.metadata)),e.contentEncoding&&!t.has("contentEncoding")&&t.append("contentEncoding",e.contentEncoding);for(const[n,i]of r)t.append(n,i);return t}encodeMetadata(s){return JSON.stringify(s)}toBase64(s){return typeof Buffer<"u"?Buffer.from(s).toString("base64"):btoa(s)}_getRequestUrl(s,e,{encodePath:t=!1,queryString:r=""}={}){const n=this._getFinalPath(e),i=t?ms(String(this.bucketId)):this.bucketId,a=`${this.url}/${s}/${t?ms(n):n}${r?`?${r}`:""}`,o=new URL(`${this.url}/${s}/`),c=Vr(a,o),l=new URL(`${this.url}/${s}/${i}/`);if(l.pathname.startsWith(o.pathname)){const d=l.pathname.slice(o.pathname.length).split("/")[0];d&&(l.pathname=`${o.pathname}${d}/`)}return Vr(c,l)}_getFinalPath(s){return`${this.bucketId}/${s.replace(/^\/+/,"")}`}_removeEmptyFolders(s){return s.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}applyTransformOptsToQuery(s,e){return e.width&&s.set("width",e.width.toString()),e.height&&s.set("height",e.height.toString()),e.resize&&s.set("resize",e.resize),e.format&&s.set("format",e.format),e.quality&&s.set("quality",e.quality.toString()),s}};const wo="2.120.0",Kt={"X-Client-Info":`storage-js/${wo}`};var _o=class extends kt{constructor(s,e={},t,r){const n=new URL(s);r?.useNewHostname&&/supabase\.(co|in|red)$/.test(n.hostname)&&!n.hostname.includes("storage.supabase.")&&(n.hostname=n.hostname.replace("supabase.","storage.supabase."));const i=n.href.replace(/\/$/,""),a=N(N({},Kt),e);super(i,a,t,"storage")}async listBuckets(s){var e=this;return e.handleOperation(async()=>{const t=e.listBucketOptionsToQueryString(s);return await vt(e.fetch,`${e.url}/bucket${t}`,{headers:e.headers})})}async getBucket(s){var e=this;return e.handleOperation(async()=>await vt(e.fetch,`${e.url}/bucket/${s}`,{headers:e.headers}))}async createBucket(s,e={public:!1}){var t=this;return t.handleOperation(async()=>await Se(t.fetch,`${t.url}/bucket`,{id:s,name:s,type:e.type,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async updateBucket(s,e){var t=this;return t.handleOperation(async()=>await fs(t.fetch,`${t.url}/bucket/${s}`,{id:s,name:s,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async emptyBucket(s){var e=this;return e.handleOperation(async()=>await Se(e.fetch,`${e.url}/bucket/${s}/empty`,{},{headers:e.headers}))}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await bt(e.fetch,`${e.url}/bucket/${s}`,{},{headers:e.headers}))}async getBucketLifecycle(s){var e=this;return e.handleOperation(async()=>await vt(e.fetch,e.bucketLifecycleUrl(s),{headers:e.headers}))}async updateBucketLifecycle(s,e){var t=this;return t.handleOperation(async()=>await fs(t.fetch,t.bucketLifecycleUrl(s),e,{headers:t.headers}))}async deleteBucketLifecycle(s){var e=this;return e.handleOperation(async()=>await bt(e.fetch,e.bucketLifecycleUrl(s),{},{headers:e.headers}))}async purgeBucketCache(s,e,t){var r=this;return r.handleOperation(async()=>{const n=new URLSearchParams;e?.transformations&&n.set("transformations","true");const i=n.toString();return await bt(r.fetch,`${r.url}/cdn/${ms(s)}${i?`?${i}`:""}`,{},{headers:r.headers},t)})}bucketLifecycleUrl(s){return`${this.url}/bucket/${ms(s)}/lifecycle`}listBucketOptionsToQueryString(s){const e={};return s&&("limit"in s&&(e.limit=String(s.limit)),"offset"in s&&(e.offset=String(s.offset)),s.search&&(e.search=s.search),s.sortColumn&&(e.sortColumn=s.sortColumn),s.sortOrder&&(e.sortOrder=s.sortOrder)),Object.keys(e).length>0?"?"+new URLSearchParams(e).toString():""}},ko=class extends kt{constructor(s,e={},t){const r=s.replace(/\/$/,""),n=N(N({},Kt),e);super(r,n,t,"storage")}async createBucket(s){var e=this;return e.handleOperation(async()=>await Se(e.fetch,`${e.url}/bucket`,{name:s},{headers:e.headers}))}async listBuckets(s){var e=this;return e.handleOperation(async()=>{const t=new URLSearchParams;s?.limit!==void 0&&t.set("limit",s.limit.toString()),s?.offset!==void 0&&t.set("offset",s.offset.toString()),s?.sortColumn&&t.set("sortColumn",s.sortColumn),s?.sortOrder&&t.set("sortOrder",s.sortOrder),s?.search&&t.set("search",s.search);const r=t.toString(),n=r?`${e.url}/bucket?${r}`:`${e.url}/bucket`;return await vt(e.fetch,n,{headers:e.headers})})}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await bt(e.fetch,`${e.url}/bucket/${s}`,{},{headers:e.headers}))}from(s){var e=this;if(!ho(s))throw new Vt("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");const t=new ro({baseUrl:this.url,catalogName:s,auth:{type:"custom",getHeaders:async()=>e.headers},fetch:this.fetch}),r=this.shouldThrowOnError;return new Proxy(t,{get(n,i){const a=n[i];return typeof a!="function"?a:async(...o)=>{try{return{data:await a.apply(n,o),error:null}}catch(c){if(r)throw c;return{data:null,error:c}}}}})}},$o=class extends kt{constructor(s,e={},t){const r=s.replace(/\/$/,""),n=N(N({},Kt),{},{"Content-Type":"application/json"},e);super(r,n,t,"vectors")}async createIndex(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/CreateIndex`,s,{headers:e.headers})||{})}async getIndex(s,e){var t=this;return t.handleOperation(async()=>await be.post(t.fetch,`${t.url}/GetIndex`,{vectorBucketName:s,indexName:e},{headers:t.headers}))}async listIndexes(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/ListIndexes`,s,{headers:e.headers}))}async deleteIndex(s,e){var t=this;return t.handleOperation(async()=>await be.post(t.fetch,`${t.url}/DeleteIndex`,{vectorBucketName:s,indexName:e},{headers:t.headers})||{})}},So=class extends kt{constructor(s,e={},t){const r=s.replace(/\/$/,""),n=N(N({},Kt),{},{"Content-Type":"application/json"},e);super(r,n,t,"vectors")}async putVectors(s){var e=this;if(s.vectors.length<1||s.vectors.length>500)throw new Error("Vector batch size must be between 1 and 500 items");return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/PutVectors`,s,{headers:e.headers})||{})}async getVectors(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/GetVectors`,s,{headers:e.headers}))}async listVectors(s){var e=this;if(s.segmentCount!==void 0){if(s.segmentCount<1||s.segmentCount>16)throw new Error("segmentCount must be between 1 and 16");if(s.segmentIndex!==void 0&&(s.segmentIndex<0||s.segmentIndex>=s.segmentCount))throw new Error(`segmentIndex must be between 0 and ${s.segmentCount-1}`)}return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/ListVectors`,s,{headers:e.headers}))}async queryVectors(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/QueryVectors`,s,{headers:e.headers}))}async deleteVectors(s){var e=this;if(s.keys.length<1||s.keys.length>500)throw new Error("Keys batch size must be between 1 and 500 items");return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/DeleteVectors`,s,{headers:e.headers})||{})}},xo=class extends kt{constructor(s,e={},t){const r=s.replace(/\/$/,""),n=N(N({},Kt),{},{"Content-Type":"application/json"},e);super(r,n,t,"vectors")}async createBucket(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/CreateVectorBucket`,{vectorBucketName:s},{headers:e.headers})||{})}async getBucket(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/GetVectorBucket`,{vectorBucketName:s},{headers:e.headers}))}async listBuckets(s={}){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/ListVectorBuckets`,s,{headers:e.headers}))}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/DeleteVectorBucket`,{vectorBucketName:s},{headers:e.headers})||{})}},Eo=class extends xo{constructor(s,e={}){super(s,e.headers||{},e.fetch)}from(s){return new To(this.url,this.headers,s,this.fetch)}async createBucket(s){var e=()=>super.createBucket,t=this;return e().call(t,s)}async getBucket(s){var e=()=>super.getBucket,t=this;return e().call(t,s)}async listBuckets(s={}){var e=()=>super.listBuckets,t=this;return e().call(t,s)}async deleteBucket(s){var e=()=>super.deleteBucket,t=this;return e().call(t,s)}},To=class extends $o{constructor(s,e,t,r){super(s,e,r),this.vectorBucketName=t}async createIndex(s){var e=()=>super.createIndex,t=this;return e().call(t,N(N({},s),{},{vectorBucketName:t.vectorBucketName}))}async listIndexes(s={}){var e=()=>super.listIndexes,t=this;return e().call(t,N(N({},s),{},{vectorBucketName:t.vectorBucketName}))}async getIndex(s){var e=()=>super.getIndex,t=this;return e().call(t,t.vectorBucketName,s)}async deleteIndex(s){var e=()=>super.deleteIndex,t=this;return e().call(t,t.vectorBucketName,s)}index(s){return new Ao(this.url,this.headers,this.vectorBucketName,s,this.fetch)}},Ao=class extends So{constructor(s,e,t,r,n){super(s,e,n),this.vectorBucketName=t,this.indexName=r}async putVectors(s){var e=()=>super.putVectors,t=this;return e().call(t,N(N({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async getVectors(s){var e=()=>super.getVectors,t=this;return e().call(t,N(N({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async listVectors(s={}){var e=()=>super.listVectors,t=this;return e().call(t,N(N({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async queryVectors(s){var e=()=>super.queryVectors,t=this;return e().call(t,N(N({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async deleteVectors(s){var e=()=>super.deleteVectors,t=this;return e().call(t,N(N({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}},Lo=class extends _o{constructor(s,e={},t,r){super(s,e,t,r)}from(s){return new yo(this.url,this.headers,s,this.fetch)}get vectors(){return new Eo(this.url+"/vector",{headers:this.headers,fetch:this.fetch})}get analytics(){return new ko(this.url+"/iceberg",this.headers,this.fetch)}};const ci="2.120.0",je=30*1e3,Lt=3,qs=Lt*je,Ro=2*je,Io="http://localhost:9999",Oo="supabase.auth.token",Co={"X-Client-Info":`gotrue-js/${ci}`},rr="X-Supabase-Api-Version",di={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},Po=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,Ze="sb_flow_id",jo=5,qo=600*1e3;class Bt extends Error{constructor(e,t,r){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=r}toJSON(){return{name:this.name,message:this.message,status:this.status,code:this.code}}}function L(s){return typeof s=="object"&&s!==null&&"__isAuthError"in s}class No extends Bt{constructor(e,t,r){super(e,t,r),this.name="AuthApiError",this.status=t,this.code=r}}function Gr(s){return L(s)&&s.name==="AuthApiError"}class xe extends Bt{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class Le extends Bt{constructor(e,t,r,n){super(e,r,n),this.name=t,this.status=r}}class ee extends Le{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function es(s){return L(s)&&s.name==="AuthSessionMissingError"}class at extends Le{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class ts extends Le{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class ss extends Le{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}function Mo(s){return L(s)&&s.name==="AuthImplicitGrantRedirectError"}class Jr extends Le{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}class Uo extends Le{constructor(){super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.","AuthPKCECodeVerifierMissingError",400,"pkce_code_verifier_not_found")}}class os extends Le{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function St(s){return L(s)&&s.name==="AuthRetryableFetchError"}class Qr extends Le{constructor(e="Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)"){super(e,"AuthRefreshDiscardedError",409,void 0)}}function Yr(s){return L(s)&&s.name==="AuthRefreshDiscardedError"}class Xr extends Le{constructor(e,t,r){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=r}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{reasons:this.reasons})}}class gs extends Le{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}}const vs="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),Zr=` 	
\r=`.split(""),Do=(()=>{const s=new Array(128);for(let e=0;e<s.length;e+=1)s[e]=-1;for(let e=0;e<Zr.length;e+=1)s[Zr[e].charCodeAt(0)]=-2;for(let e=0;e<vs.length;e+=1)s[vs[e].charCodeAt(0)]=e;return s})();function en(s,e,t){if(s!==null)for(e.queue=e.queue<<8|s,e.queuedBits+=8;e.queuedBits>=6;){const r=e.queue>>e.queuedBits-6&63;t(vs[r]),e.queuedBits-=6}else if(e.queuedBits>0)for(e.queue=e.queue<<6-e.queuedBits,e.queuedBits=6;e.queuedBits>=6;){const r=e.queue>>e.queuedBits-6&63;t(vs[r]),e.queuedBits-=6}}function ui(s,e,t){const r=Do[s];if(r>-1)for(e.queue=e.queue<<6|r,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(r===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(s)}"`)}}function tn(s){const e=[],t=a=>{e.push(String.fromCodePoint(a))},r={utf8seq:0,codepoint:0},n={queue:0,queuedBits:0},i=a=>{Wo(a,r,t)};for(let a=0;a<s.length;a+=1)ui(s.charCodeAt(a),n,i);return e.join("")}function Bo(s,e){if(s<=127){e(s);return}else if(s<=2047){e(192|s>>6),e(128|s&63);return}else if(s<=65535){e(224|s>>12),e(128|s>>6&63),e(128|s&63);return}else if(s<=1114111){e(240|s>>18),e(128|s>>12&63),e(128|s>>6&63),e(128|s&63);return}throw new Error(`Unrecognized Unicode codepoint: ${s.toString(16)}`)}function Fo(s,e){for(let t=0;t<s.length;t+=1){let r=s.charCodeAt(t);if(r>55295&&r<=56319){const n=(r-55296)*1024&65535;r=(s.charCodeAt(t+1)-56320&65535|n)+65536,t+=1}Bo(r,e)}}function Wo(s,e,t){if(e.utf8seq===0){if(s<=127){t(s);return}for(let r=1;r<6;r+=1)if((s>>7-r&1)===0){e.utf8seq=r;break}if(e.utf8seq===2)e.codepoint=s&31;else if(e.utf8seq===3)e.codepoint=s&15;else if(e.utf8seq===4)e.codepoint=s&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(s<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|s&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function yt(s){const e=[],t={queue:0,queuedBits:0},r=n=>{e.push(n)};for(let n=0;n<s.length;n+=1)ui(s.charCodeAt(n),t,r);return new Uint8Array(e)}function Ho(s){const e=[];return Fo(s,t=>e.push(t)),new Uint8Array(e)}function et(s){const e=[],t={queue:0,queuedBits:0},r=n=>{e.push(n)};return s.forEach(n=>en(n,t,r)),en(null,t,r),e.join("")}function hi(s){return Math.round(Date.now()/1e3)+s}function zo(){return Symbol("auth-callback")}const ne=()=>typeof window<"u"&&typeof document<"u",Ke={tested:!1,writable:!1},pi=()=>{if(!ne())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(Ke.tested)return Ke.writable;const s=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(s,s),globalThis.localStorage.removeItem(s),Ke.tested=!0,Ke.writable=!0}catch{Ke.tested=!0,Ke.writable=!1}return Ke.writable};function sn(s){const e={},t=new URL(s);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((n,i)=>{e[i]=n})}catch{}return t.searchParams.forEach((r,n)=>{e[n]=r}),e}const mi=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),Vo=s=>typeof s=="object"&&s!==null&&"status"in s&&"ok"in s&&"json"in s&&typeof s.json=="function",qe=async(s,e,t)=>{await s.setItem(e,JSON.stringify(t))},ae=async(s,e)=>{const t=await s.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return null}},me=async(s,e)=>{await s.removeItem(e)};class xs{constructor(){this.promise=new xs.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}}xs.promiseConstructor=Promise;function rs(s){const e=s.split(".");if(e.length!==3)throw new gs("Invalid JWT structure");for(let r=0;r<e.length;r++)if(!Po.test(e[r]))throw new gs("JWT not in base64url format");return{header:JSON.parse(tn(e[0])),payload:JSON.parse(tn(e[1])),signature:yt(e[2]),raw:{header:e[0],payload:e[1]}}}async function Ko(s){return await new Promise(e=>{setTimeout(()=>e(null),s)})}function Go(s,e){return new Promise((r,n)=>{(async()=>{for(let i=0;i<1/0;i++)try{const a=await s(i);if(!e(i,null,a)){r(a);return}}catch(a){if(!e(i,a)){n(a);return}}})()})}function fi(s){return("0"+s.toString(16)).substr(-2)}function Jo(){const e=new Uint32Array(56);if(typeof crypto>"u"){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",r=t.length;let n="";for(let i=0;i<56;i++)n+=t.charAt(Math.floor(Math.random()*r));return n}return crypto.getRandomValues(e),Array.from(e,fi).join("")}async function Qo(s){const t=new TextEncoder().encode(s),r=await crypto.subtle.digest("SHA-256",t),n=new Uint8Array(r);return Array.from(n).map(i=>String.fromCharCode(i)).join("")}async function Yo(s){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),s;const t=await Qo(s);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}const Xo=/^[a-zA-Z0-9_-]{8,64}$/;function ls(s){return typeof s=="string"&&Xo.test(s)?s:null}function Zo(){if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function"){const e=new Uint8Array(16);return crypto.getRandomValues(e),Array.from(e,fi).join("")}let s="";for(let e=0;e<32;e++)s+=Math.floor(Math.random()*16).toString(16);return s}const wt=(s,e)=>`${s}-flow-${e}-code-verifier`,Ft=s=>`${s}-flows-code-verifier`;async function mr(s,e){const t=await ae(s,Ft(e));return Array.isArray(t)?t.filter(r=>ls(r)!==null):[]}async function el(s,e,t,r,n){await qe(s,wt(e,t),r);const i=(await mr(s,e)).filter(a=>a!==t);for(i.push(t);i.length>jo;){const a=i.shift();await me(s,wt(e,a)),n?.(a)}await qe(s,Ft(e),i),await qe(s,`${e}-code-verifier`,r)}async function tl(s,e,t){if(t){const n=await ae(s,wt(e,t));return{verifier:typeof n=="string"?n:null,flowId:t}}const r=await ae(s,`${e}-code-verifier`);return{verifier:typeof r=="string"?r:null,flowId:null}}async function $e(s,e,t){const r=`${e}-code-verifier`;if(!t){await me(s,r);return}const n=wt(e,t),i=await ae(s,n);await me(s,n);const a=await mr(s,e),o=a.filter(c=>c!==t);o.length!==a.length&&(o.length>0?await qe(s,Ft(e),o):await me(s,Ft(e))),i!=null&&i===await ae(s,r)&&await me(s,r)}async function sl(s,e){const t=await mr(s,e);for(const r of t)await me(s,wt(e,r));await me(s,Ft(e)),await me(s,`${e}-code-verifier`)}function rl(s,e){const t=s.indexOf("#");let r=t===-1?s:s.slice(0,t);const n=t===-1?"":s.slice(t),i=r.indexOf("?");if(i!==-1){const o=r.slice(0,i),c=r.slice(i+1).split("&").filter(l=>l!==""&&l!==Ze&&!l.startsWith(`${Ze}=`));r=c.length>0?`${o}?${c.join("&")}`:o}const a=r.includes("?")?"&":"?";return`${r}${a}${Ze}=${encodeURIComponent(e)}${n}`}async function nl(s,e,t=!1,r){const n=Jo();let i=n;t&&(i+="/recovery");const a=Zo();await el(s,e,a,i,r);const o=await Yo(n);return[o,n===o?"plain":"s256",a]}const il=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function al(s){const e=s.headers.get(rr);if(!e||!e.match(il))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function ol(s){if(!s)throw new Error("Missing exp claim");const e=Math.floor(Date.now()/1e3);if(s<=e)throw new Error("JWT has expired")}function ll(s){switch(s){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}const cl=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function Ie(s){if(!cl.test(s))throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")}function xt(s){if(!s.recoveryCodes)throw new Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).")}function Ns(){const s={};return new Proxy(s,{get:(e,t)=>{if(t==="__isUserNotAvailableProxy")return!0;if(typeof t=="symbol"){const r=t.toString();if(r==="Symbol(Symbol.toPrimitive)"||r==="Symbol(Symbol.toStringTag)"||r==="Symbol(util.inspect.custom)")return}throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function dl(s,e){return new Proxy(s,{get:(t,r,n)=>{if(r==="__isInsecureUserWarningProxy")return!0;if(typeof r=="symbol"){const i=r.toString();if(i==="Symbol(Symbol.toPrimitive)"||i==="Symbol(Symbol.toStringTag)"||i==="Symbol(util.inspect.custom)"||i==="Symbol(nodejs.util.inspect.custom)")return Reflect.get(t,r,n)}return!e.value&&typeof r=="string"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),e.value=!0),Reflect.get(t,r,n)}})}function rn(s){return JSON.parse(JSON.stringify(s))}const Ge=s=>{if(typeof s=="object"&&s!==null){const e=s;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error}return JSON.stringify(s)},nn=[500,501,502,503,504,520,521,522,523,524,525,526,527,528,529,530];async function an(s){var e;if(!Vo(s))throw new os(Ge(s),0);let t;try{t=await s.json()}catch(i){throw nn.includes(s.status)?new os(s.statusText||`HTTP ${s.status}`,s.status):new xe(Ge(i),i)}if(nn.includes(s.status))throw new os(Ge(t),s.status);let r;const n=al(s);if(n&&n.getTime()>=di["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?r=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(r=t.error_code),r){if(r==="weak_password")throw new Xr(Ge(t),s.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(r==="session_not_found")throw new ee}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((i,a)=>i&&typeof a=="string",!0))throw new Xr(Ge(t),s.status,t.weak_password.reasons);throw new No(Ge(t),s.status||500,r)}const ul=(s,e,t,r)=>{const n={method:s,headers:e?.headers||{}};return s==="GET"?n:(n.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),n.body=JSON.stringify(r),Object.assign(Object.assign({},n),t))};async function O(s,e,t,r){var n;const i=Object.assign({},r?.headers);i[rr]||(i[rr]=di["2024-01-01"].name),r?.jwt&&(i.Authorization=`Bearer ${r.jwt}`);const a=(n=r?.query)!==null&&n!==void 0?n:{};r?.redirectTo&&(a.redirect_to=r.redirectTo);const o=Object.keys(a).length?"?"+new URLSearchParams(a).toString():"",c=await hl(s,e,t+o,{headers:i,noResolveJson:r?.noResolveJson},{},r?.body);return r?.xform?r?.xform(c):{data:Object.assign({},c),error:null}}async function hl(s,e,t,r,n,i){const a=ul(e,r,n,i);let o;try{o=await s(t,Object.assign({},a))}catch(c){throw new os(Ge(c),0)}if(o.ok||await an(o),r?.noResolveJson)return o;try{return await o.json()}catch(c){await an(c)}}function _e(s){var e;let t=null;fl(s)&&(t=Object.assign({},s),s.expires_at||(t.expires_at=hi(s.expires_in)));const r=(e=s.user)!==null&&e!==void 0?e:typeof s?.id=="string"?s:null;return{data:{session:t,user:r},error:null}}function on(s){const e=_e(s);return!e.error&&s.weak_password&&typeof s.weak_password=="object"&&Array.isArray(s.weak_password.reasons)&&s.weak_password.reasons.length&&s.weak_password.message&&typeof s.weak_password.message=="string"&&s.weak_password.reasons.reduce((t,r)=>t&&typeof r=="string",!0)&&(e.data.weak_password=s.weak_password),e}function tt(s){var e;return{data:{user:(e=s.user)!==null&&e!==void 0?e:s},error:null}}function pl(s){return{data:s,error:null}}function ml(s){const{action_link:e,email_otp:t,hashed_token:r,redirect_to:n,verification_type:i}=s,a=Ss(s,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),o={action_link:e,email_otp:t,hashed_token:r,redirect_to:n,verification_type:i},c=Object.assign({},a);return{data:{properties:o,user:c},error:null}}function ln(s){return s}function fl(s){return!!s.access_token&&!!s.refresh_token&&!!s.expires_in}const Ms=["global","local","others"];class gl{constructor({url:e="",headers:t={},fetch:r,experimental:n}){this.url=e,this.headers=t,this.fetch=mi(r),this.experimental=n??{},this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)},this.oauth={listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),updateClient:this._updateOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)},this.customProviders={listProviders:this._listCustomProviders.bind(this),createProvider:this._createCustomProvider.bind(this),getProvider:this._getCustomProvider.bind(this),updateProvider:this._updateCustomProvider.bind(this),deleteProvider:this._deleteCustomProvider.bind(this)},this.passkey={listPasskeys:this._adminListPasskeys.bind(this),deletePasskey:this._adminDeletePasskey.bind(this)}}async signOut(e,t=Ms[0]){if(Ms.indexOf(t)<0)throw new Error(`@supabase/auth-js: Parameter scope must be one of ${Ms.join(", ")}`);try{return await O(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(r){if(L(r))return{data:null,error:r};throw r}}async inviteUserByEmail(e,t={}){try{return await O(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:tt})}catch(r){if(L(r))return{data:{user:null},error:r};throw r}}async generateLink(e){try{const{options:t}=e,r=Ss(e,["options"]),n=Object.assign(Object.assign({},r),t);return"newEmail"in r&&(n.new_email=r?.newEmail,delete n.newEmail),await O(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:n,headers:this.headers,xform:ml,redirectTo:t?.redirectTo})}catch(t){if(L(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await O(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:tt})}catch(t){if(L(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,r,n,i,a,o,c;try{const l={nextPage:null,lastPage:0,total:0},d=await O(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(r=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&r!==void 0?r:"",per_page:(i=(n=e?.perPage)===null||n===void 0?void 0:n.toString())!==null&&i!==void 0?i:""},xform:ln});if(d.error)throw d.error;const u=await d.json(),p=(a=d.headers.get("x-total-count"))!==null&&a!==void 0?a:0,h=(c=(o=d.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return h.length>0&&(h.forEach(f=>{const g=parseInt(f.split(";")[0].split("=")[1].substring(0,1)),b=JSON.parse(f.split(";")[1].split("=")[1]);l[`${b}Page`]=g}),l.total=parseInt(p)),{data:Object.assign(Object.assign({},u),l),error:null}}catch(l){if(L(l))return{data:{users:[]},error:l};throw l}}async getUserById(e){Ie(e);try{return await O(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:tt})}catch(t){if(L(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){Ie(e);try{return await O(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:tt})}catch(r){if(L(r))return{data:{user:null},error:r};throw r}}async deleteUser(e,t=!1){Ie(e);try{const{data:r,error:n}=await this.getUserById(e);return n?{data:{user:null},error:n}:(await O(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},noResolveJson:!0}),{data:r,error:null})}catch(r){if(L(r))return{data:{user:null},error:r};throw r}}async _listFactors(e){Ie(e.userId);try{const{data:t,error:r}=await O(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:n=>({data:{factors:n},error:null})});return{data:t,error:r}}catch(t){if(L(t))return{data:null,error:t};throw t}}async _deleteFactor(e){Ie(e.userId),Ie(e.id);try{return{data:await O(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(L(t))return{data:null,error:t};throw t}}async _listOAuthClients(e){var t,r,n,i,a,o,c;try{const l={nextPage:null,lastPage:0,total:0},d=await O(this.fetch,"GET",`${this.url}/admin/oauth/clients`,{headers:this.headers,noResolveJson:!0,query:{page:(r=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&r!==void 0?r:"",per_page:(i=(n=e?.perPage)===null||n===void 0?void 0:n.toString())!==null&&i!==void 0?i:""},xform:ln});if(d.error)throw d.error;const u=await d.json(),p=(a=d.headers.get("x-total-count"))!==null&&a!==void 0?a:0,h=(c=(o=d.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return h.length>0&&(h.forEach(f=>{const g=parseInt(f.split(";")[0].split("=")[1].substring(0,1)),b=JSON.parse(f.split(";")[1].split("=")[1]);l[`${b}Page`]=g}),l.total=parseInt(p)),{data:Object.assign(Object.assign({},u),l),error:null}}catch(l){if(L(l))return{data:{clients:[]},error:l};throw l}}async _createOAuthClient(e){try{return await O(this.fetch,"POST",`${this.url}/admin/oauth/clients`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(L(t))return{data:null,error:t};throw t}}async _getOAuthClient(e){try{return await O(this.fetch,"GET",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(L(t))return{data:null,error:t};throw t}}async _updateOAuthClient(e,t){try{return await O(this.fetch,"PUT",`${this.url}/admin/oauth/clients/${e}`,{body:t,headers:this.headers,xform:r=>({data:r,error:null})})}catch(r){if(L(r))return{data:null,error:r};throw r}}async _deleteOAuthClient(e){try{return await O(this.fetch,"DELETE",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(L(t))return{data:null,error:t};throw t}}async _regenerateOAuthClientSecret(e){try{return await O(this.fetch,"POST",`${this.url}/admin/oauth/clients/${e}/regenerate_secret`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(L(t))return{data:null,error:t};throw t}}async _listCustomProviders(e){try{const t={};return e?.type&&(t.type=e.type),await O(this.fetch,"GET",`${this.url}/admin/custom-providers`,{headers:this.headers,query:t,xform:r=>{var n;return{data:{providers:(n=r?.providers)!==null&&n!==void 0?n:[]},error:null}}})}catch(t){if(L(t))return{data:{providers:[]},error:t};throw t}}async _createCustomProvider(e){try{return await O(this.fetch,"POST",`${this.url}/admin/custom-providers`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(L(t))return{data:null,error:t};throw t}}async _getCustomProvider(e){try{return await O(this.fetch,"GET",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(L(t))return{data:null,error:t};throw t}}async _updateCustomProvider(e,t){try{return await O(this.fetch,"PUT",`${this.url}/admin/custom-providers/${e}`,{body:t,headers:this.headers,xform:r=>({data:r,error:null})})}catch(r){if(L(r))return{data:null,error:r};throw r}}async _deleteCustomProvider(e){try{return await O(this.fetch,"DELETE",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(L(t))return{data:null,error:t};throw t}}async _adminListPasskeys(e){Ie(e.userId);try{return await O(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/passkeys`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(L(t))return{data:null,error:t};throw t}}async _adminDeletePasskey(e){Ie(e.userId),Ie(e.passkeyId);try{return await O(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(L(t))return{data:null,error:t};throw t}}}function cn(s={}){return{getItem:e=>s[e]||null,setItem:(e,t)=>{s[e]=t},removeItem:e=>{delete s[e]}}}globalThis&&pi()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug");class vl extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}function bl(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}function gi(s){if(!/^0x[a-fA-F0-9]{40}$/.test(s))throw new Error(`@supabase/auth-js: Address "${s}" is invalid.`);return s.toLowerCase()}function yl(s){return parseInt(s,16)}function wl(s){const e=new TextEncoder().encode(s);return"0x"+Array.from(e,r=>r.toString(16).padStart(2,"0")).join("")}function _l(s){var e;const{chainId:t,domain:r,expirationTime:n,issuedAt:i=new Date,nonce:a,notBefore:o,requestId:c,resources:l,scheme:d,uri:u,version:p}=s;{if(!Number.isInteger(t))throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`);if(!r)throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');if(a&&a.length<8)throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${a}`);if(!u)throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');if(p!=="1")throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${p}`);if(!((e=s.statement)===null||e===void 0)&&e.includes(`
`))throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${s.statement}`)}const h=gi(s.address),f=d?`${d}://${r}`:r,g=s.statement?`${s.statement}
`:"",b=`${f} wants you to sign in with your Ethereum account:
${h}

${g}`;let w=`URI: ${u}
Version: ${p}
Chain ID: ${t}${a?`
Nonce: ${a}`:""}
Issued At: ${i.toISOString()}`;if(n&&(w+=`
Expiration Time: ${n.toISOString()}`),o&&(w+=`
Not Before: ${o.toISOString()}`),c&&(w+=`
Request ID: ${c}`),l){let y=`
Resources:`;for(const _ of l){if(!_||typeof _!="string")throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${_}`);y+=`
- ${_}`}w+=y}return`${b}
${w}`}class X extends Error{constructor({message:e,code:t,cause:r,name:n}){var i;super(e,{cause:r}),this.__isWebAuthnError=!0,this.name=(i=n??(r instanceof Error?r.name:void 0))!==null&&i!==void 0?i:"Unknown Error",this.code=t}toJSON(){return{name:this.name,message:this.message,code:this.code}}}class bs extends X{constructor(e,t){super({code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:t,message:e}),this.name="WebAuthnUnknownError",this.originalError=t}}function kl({error:s,options:e}){var t,r,n;const{publicKey:i}=e;if(!i)throw Error("options was missing required publicKey property");if(s.name==="AbortError"){if(e.signal instanceof AbortSignal)return new X({message:"Registration ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:s})}else if(s.name==="ConstraintError"){if(((t=i.authenticatorSelection)===null||t===void 0?void 0:t.requireResidentKey)===!0)return new X({message:"Discoverable credentials were required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",cause:s});if(e.mediation==="conditional"&&((r=i.authenticatorSelection)===null||r===void 0?void 0:r.userVerification)==="required")return new X({message:"User verification was required during automatic registration but it could not be performed",code:"ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",cause:s});if(((n=i.authenticatorSelection)===null||n===void 0?void 0:n.userVerification)==="required")return new X({message:"User verification was required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",cause:s})}else{if(s.name==="InvalidStateError")return new X({message:"The authenticator was previously registered",code:"ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",cause:s});if(s.name==="NotAllowedError")return new X({message:s.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s});if(s.name==="NotSupportedError")return i.pubKeyCredParams.filter(o=>o.type==="public-key").length===0?new X({message:'No entry in pubKeyCredParams was of type "public-key"',code:"ERROR_MALFORMED_PUBKEYCREDPARAMS",cause:s}):new X({message:"No available authenticator supported any of the specified pubKeyCredParams algorithms",code:"ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",cause:s});if(s.name==="SecurityError"){const a=window.location.hostname;if(vi(a)){if(i.rp.id!==a)return new X({message:`The RP ID "${i.rp.id}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:s})}else return new X({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:s})}else if(s.name==="TypeError"){if(i.user.id.byteLength<1||i.user.id.byteLength>64)return new X({message:"User ID was not between 1 and 64 characters",code:"ERROR_INVALID_USER_ID_LENGTH",cause:s})}else if(s.name==="UnknownError")return new X({message:"The authenticator was unable to process the specified options, or could not create a new credential",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:s})}return new X({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s})}function $l({error:s,options:e}){const{publicKey:t}=e;if(!t)throw Error("options was missing required publicKey property");if(s.name==="AbortError"){if(e.signal instanceof AbortSignal)return new X({message:"Authentication ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:s})}else{if(s.name==="NotAllowedError")return new X({message:s.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s});if(s.name==="SecurityError"){const r=window.location.hostname;if(vi(r)){if(t.rpId!==r)return new X({message:`The RP ID "${t.rpId}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:s})}else return new X({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:s})}else if(s.name==="UnknownError")return new X({message:"The authenticator was unable to process the specified options, or could not create a new assertion signature",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:s})}return new X({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s})}class Sl{createNewAbortSignal(){if(this.controller){const t=new Error("Cancelling existing WebAuthn API call for new one");t.name="AbortError",this.controller.abort(t)}const e=new AbortController;return this.controller=e,e.signal}cancelCeremony(){if(this.controller){const e=new Error("Manually cancelling existing WebAuthn API call");e.name="AbortError",this.controller.abort(e),this.controller=void 0}}}const nr=new Sl;function dn(s){if(!s)throw new Error("Credential creation options are required");if(typeof PublicKeyCredential<"u"&&"parseCreationOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON=="function")return PublicKeyCredential.parseCreationOptionsFromJSON(s);const{challenge:e,user:t,excludeCredentials:r}=s,n=Ss(s,["challenge","user","excludeCredentials"]),i=yt(e).buffer,a=Object.assign(Object.assign({},t),{id:yt(t.id).buffer}),o=Object.assign(Object.assign({},n),{challenge:i,user:a});if(r&&r.length>0){o.excludeCredentials=new Array(r.length);for(let c=0;c<r.length;c++){const l=r[c];o.excludeCredentials[c]=Object.assign(Object.assign({},l),{id:yt(l.id).buffer,type:l.type||"public-key",transports:l.transports})}}return o}function un(s){if(!s)throw new Error("Credential request options are required");if(typeof PublicKeyCredential<"u"&&"parseRequestOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON=="function")return PublicKeyCredential.parseRequestOptionsFromJSON(s);const{challenge:e,allowCredentials:t}=s,r=Ss(s,["challenge","allowCredentials"]),n=yt(e).buffer,i=Object.assign(Object.assign({},r),{challenge:n});if(t&&t.length>0){i.allowCredentials=new Array(t.length);for(let a=0;a<t.length;a++){const o=t[a];i.allowCredentials[a]=Object.assign(Object.assign({},o),{id:yt(o.id).buffer,type:o.type||"public-key",transports:o.transports})}}return i}function hn(s){var e;if("toJSON"in s&&typeof s.toJSON=="function")return s.toJSON();const t=s;return{id:s.id,rawId:s.id,response:{attestationObject:et(new Uint8Array(s.response.attestationObject)),clientDataJSON:et(new Uint8Array(s.response.clientDataJSON))},type:"public-key",clientExtensionResults:s.getClientExtensionResults(),authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function pn(s){var e;if("toJSON"in s&&typeof s.toJSON=="function")return s.toJSON();const t=s,r=s.getClientExtensionResults(),n=s.response;return{id:s.id,rawId:s.id,response:{authenticatorData:et(new Uint8Array(n.authenticatorData)),clientDataJSON:et(new Uint8Array(n.clientDataJSON)),signature:et(new Uint8Array(n.signature)),userHandle:n.userHandle?et(new Uint8Array(n.userHandle)):void 0},type:"public-key",clientExtensionResults:r,authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function vi(s){return s==="localhost"||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(s)}function ys(){var s,e;return!!(ne()&&"PublicKeyCredential"in window&&window.PublicKeyCredential&&"credentials"in navigator&&typeof((s=navigator?.credentials)===null||s===void 0?void 0:s.create)=="function"&&typeof((e=navigator?.credentials)===null||e===void 0?void 0:e.get)=="function")}async function bi(s){try{const e=await navigator.credentials.create(s);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new bs("Browser returned unexpected credential type",e)}:{data:null,error:new bs("Empty credential response",e)}}catch(e){return{data:null,error:kl({error:e,options:s})}}}async function yi(s){try{const e=await navigator.credentials.get(s);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new bs("Browser returned unexpected credential type",e)}:{data:null,error:new bs("Empty credential response",e)}}catch(e){return{data:null,error:$l({error:e,options:s})}}}const xl={hints:["security-key"],authenticatorSelection:{authenticatorAttachment:"cross-platform",requireResidentKey:!1,userVerification:"preferred",residentKey:"discouraged"},attestation:"direct"},El={userVerification:"preferred",hints:["security-key"],attestation:"direct"};function ws(...s){const e=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),t=n=>n instanceof ArrayBuffer||ArrayBuffer.isView(n),r={};for(const n of s)if(n)for(const i in n){const a=n[i];if(a!==void 0)if(Array.isArray(a))r[i]=a;else if(t(a))r[i]=a;else if(e(a)){const o=r[i];e(o)?r[i]=ws(o,a):r[i]=ws(a)}else r[i]=a}return r}function Tl(s,e){return ws(xl,s,e||{})}function Al(s,e){return ws(El,s,e||{})}class Ll{constructor(e){this.client=e,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}async _enroll(e){return this.client.mfa.enroll(Object.assign(Object.assign({},e),{factorType:"webauthn"}))}async _challenge({factorId:e,webauthn:t,friendlyName:r,signal:n},i){var a;try{const{data:o,error:c}=await this.client.mfa.challenge({factorId:e,webauthn:t});if(!o)return{data:null,error:c};const l=n??nr.createNewAbortSignal();if(o.webauthn.type==="create"){const{user:d}=o.webauthn.credential_options.publicKey;if(!d.name){const u=r;if(u)d.name=`${d.id}:${u}`;else{const h=(await this.client.getUser()).data.user,f=((a=h?.user_metadata)===null||a===void 0?void 0:a.name)||h?.email||h?.id||"User";d.name=`${d.id}:${f}`}}d.displayName||(d.displayName=d.name)}switch(o.webauthn.type){case"create":{const d=Tl(o.webauthn.credential_options.publicKey,i?.create),{data:u,error:p}=await bi({publicKey:d,signal:l});return u?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:u}},error:null}:{data:null,error:p}}case"request":{const d=Al(o.webauthn.credential_options.publicKey,i?.request),{data:u,error:p}=await yi(Object.assign(Object.assign({},o.webauthn.credential_options),{publicKey:d,signal:l}));return u?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:u}},error:null}:{data:null,error:p}}}}catch(o){return L(o)?{data:null,error:o}:{data:null,error:new xe("Unexpected error in challenge",o)}}}async _verify({challengeId:e,factorId:t,webauthn:r}){return this.client.mfa.verify({factorId:t,challengeId:e,webauthn:r})}async _authenticate({factorId:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:r=typeof window<"u"?[window.location.origin]:void 0,signal:n}={}},i){if(!t)return{data:null,error:new Bt("rpId is required for WebAuthn authentication")};try{if(!ys())return{data:null,error:new xe("Browser does not support WebAuthn",null)};const{data:a,error:o}=await this.challenge({factorId:e,webauthn:{rpId:t,rpOrigins:r},signal:n},{request:i});if(!a)return{data:null,error:o};const{webauthn:c}=a;return this._verify({factorId:e,challengeId:a.challengeId,webauthn:{type:c.type,rpId:t,rpOrigins:r,credential_response:c.credential_response}})}catch(a){return L(a)?{data:null,error:a}:{data:null,error:new xe("Unexpected error in authenticate",a)}}}async _register({friendlyName:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:r=typeof window<"u"?[window.location.origin]:void 0,signal:n}={}},i){if(!t)return{data:null,error:new Bt("rpId is required for WebAuthn registration")};try{if(!ys())return{data:null,error:new xe("Browser does not support WebAuthn",null)};const{data:a,error:o}=await this._enroll({friendlyName:e});if(!a)return await this.client.mfa.listFactors().then(d=>{var u;return(u=d.data)===null||u===void 0?void 0:u.all.find(p=>p.factor_type==="webauthn"&&p.friendly_name===e&&p.status==="unverified")}).then(d=>d?this.client.mfa.unenroll({factorId:d?.id}):void 0),{data:null,error:o};const{data:c,error:l}=await this._challenge({factorId:a.id,friendlyName:a.friendly_name,webauthn:{rpId:t,rpOrigins:r},signal:n},{create:i});return c?this._verify({factorId:a.id,challengeId:c.challengeId,webauthn:{rpId:t,rpOrigins:r,type:c.webauthn.type,credential_response:c.webauthn.credential_response}}):{data:null,error:l}}catch(a){return L(a)?{data:null,error:a}:{data:null,error:new xe("Unexpected error in register",a)}}}}bl();const Rl={url:Io,storageKey:Oo,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:Co,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1,throwOnError:!1,lockAcquireTimeout:5e3,skipAutoInitialize:!1,experimental:{}},ot={};let mn=!1;class Wt{get jwks(){var e,t;return(t=(e=ot[this.storageKey])===null||e===void 0?void 0:e.jwks)!==null&&t!==void 0?t:{keys:[]}}set jwks(e){ot[this.storageKey]=Object.assign(Object.assign({},ot[this.storageKey]),{jwks:e})}get jwks_cached_at(){var e,t;return(t=(e=ot[this.storageKey])===null||e===void 0?void 0:e.cachedAt)!==null&&t!==void 0?t:Number.MIN_SAFE_INTEGER}set jwks_cached_at(e){ot[this.storageKey]=Object.assign(Object.assign({},ot[this.storageKey]),{cachedAt:e})}constructor(e){var t,r,n;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.autoRefreshTickTimeout=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.lastRefreshFailure=null,this._sessionRemovalEpoch=0,this.initializePromise=null,this._pendingInitNotifications=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lock=null,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log;const i=Object.assign(Object.assign({},Rl),e);if(this.storageKey=i.storageKey,this.instanceID=(t=Wt.nextInstanceID[this.storageKey])!==null&&t!==void 0?t:0,Wt.nextInstanceID[this.storageKey]=this.instanceID+1,this.logDebugMessages=!!i.debug,typeof i.debug=="function"&&(this.logger=i.debug),this.instanceID>0&&ne()){const a=`${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;console.warn(a),this.logDebugMessages&&console.trace(a)}if(this.persistSession=i.persistSession,this.autoRefreshToken=i.autoRefreshToken,this.experimental=(r=i.experimental)!==null&&r!==void 0?r:{},this.admin=new gl({url:i.url,headers:i.headers,fetch:i.fetch,experimental:this.experimental}),this.url=i.url,this.headers=i.headers,this.fetch=mi(i.fetch),this.detectSessionInUrl=i.detectSessionInUrl,this.flowType=i.flowType,this.hasCustomAuthorizationHeader=i.hasCustomAuthorizationHeader,this.throwOnError=i.throwOnError,this.lockAcquireTimeout=i.lockAcquireTimeout,i.lock!=null&&(this.lock=i.lock,mn||(mn=!0,console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))),this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new Ll(this),recoveryCodes:{getStatus:this._getRecoveryCodesStatus.bind(this),generate:this._generateRecoveryCodes.bind(this),verify:this._verifyRecoveryCode.bind(this),regenerate:this._regenerateRecoveryCodes.bind(this),unenroll:this._unenrollRecoveryCodes.bind(this)}},this.oauth={getAuthorizationDetails:this._getAuthorizationDetails.bind(this),approveAuthorization:this._approveAuthorization.bind(this),denyAuthorization:this._denyAuthorization.bind(this),listGrants:this._listOAuthGrants.bind(this),revokeGrant:this._revokeOAuthGrant.bind(this)},this.passkey={startRegistration:this._startPasskeyRegistration.bind(this),verifyRegistration:this._verifyPasskeyRegistration.bind(this),startAuthentication:this._startPasskeyAuthentication.bind(this),verifyAuthentication:this._verifyPasskeyAuthentication.bind(this),list:this._listPasskeys.bind(this),update:this._updatePasskey.bind(this),delete:this._deletePasskey.bind(this)},this.persistSession?(i.storage?this.storage=i.storage:pi()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=cn(this.memoryStorage)),i.userStorage&&(this.userStorage=i.userStorage)):(this.memoryStorage={},this.storage=cn(this.memoryStorage)),ne()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(a){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",a)}(n=this.broadcastChannel)===null||n===void 0||n.addEventListener("message",async a=>{this._debug("received broadcast notification from other tab or client",a),(a.data.event==="TOKEN_REFRESHED"||a.data.event==="SIGNED_IN")&&(this.lastRefreshFailure=null);try{await this._notifyAllSubscribers(a.data.event,a.data.session,!1)}catch(o){this._debug("#broadcastChannel","error",o)}})}i.skipAutoInitialize||this.initialize().catch(a=>{this._debug("#initialize()","error",a)})}isThrowOnErrorEnabled(){return this.throwOnError}_returnResult(e){if(this.throwOnError&&e&&e.error)throw e.error;return e}_logPrefix(){return`GoTrueClient@${this.storageKey}:${this.instanceID} (${ci}) ${new Date().toISOString()}`}_debug(...e){return this.logDebugMessages&&this.logger(this._logPrefix(),...e),this}async initialize(){var e;if(this.initializePromise)return await this.initializePromise;this._pendingInitNotifications=[],this.initializePromise=(async()=>this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._initialize()):await this._initialize())();const t=await this.initializePromise,r=(e=this._pendingInitNotifications)!==null&&e!==void 0?e:[];this._pendingInitNotifications=null;for(const n of r)await this._notifyAllSubscribers(n.event,n.session,n.broadcast);return t}async _initialize(){var e;try{let t={},r="none";if(ne()&&(t=sn(window.location.href),this._isImplicitGrantCallback(t)?r="implicit":await this._isPKCECallback(t)&&(r="pkce")),ne()&&this.detectSessionInUrl&&r!=="none"){const{data:n,error:i}=await this._getSessionFromURL(t,r);if(i){if(this._debug("#_initialize()","error detecting session from URL",i),Mo(i)){const c=(e=i.details)===null||e===void 0?void 0:e.code;if(c==="identity_already_exists"||c==="identity_not_found"||c==="single_identity_not_deletable")return{error:i}}return{error:i}}const{session:a,redirectType:o}=n;return this._debug("#_initialize()","detected session in URL",a,"redirect type",o),await this._saveSession(a),setTimeout(async()=>{o==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",a):await this._notifyAllSubscribers("SIGNED_IN",a)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return L(t)?this._returnResult({error:t}):this._returnResult({error:new xe("Unexpected error during initialization",t)})}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,r,n;try{const i=await O(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(r=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&r!==void 0?r:{},gotrue_meta_security:{captcha_token:(n=e?.options)===null||n===void 0?void 0:n.captchaToken}},xform:_e}),{data:a,error:o}=i;if(o||!a)return this._returnResult({data:{user:null,session:null},error:o});const c=a.session,l=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",c)),this._returnResult({data:{user:l,session:c},error:null})}catch(i){if(L(i))return this._returnResult({data:{user:null,session:null},error:i});throw i}}async signUp(e){var t,r,n;let i=null;try{let a;if("email"in e){const{email:u,password:p,options:h}=e;let f=null,g=null;this.flowType==="pkce"&&([f,g,i]=await this._getCodeChallengeAndMethod()),a=await O(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(h?.emailRedirectTo,i),body:{email:u,password:p,data:(t=h?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:h?.captchaToken},code_challenge:f,code_challenge_method:g},xform:_e})}else if("phone"in e){const{phone:u,password:p,options:h}=e;a=await O(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:u,password:p,data:(r=h?.data)!==null&&r!==void 0?r:{},channel:(n=h?.channel)!==null&&n!==void 0?n:"sms",gotrue_meta_security:{captcha_token:h?.captchaToken}},xform:_e})}else throw new ts("You must provide either an email or phone number and a password");const{data:o,error:c}=a;if(c||!o)return await $e(this.storage,this.storageKey,i),this._returnResult({data:{user:null,session:null},error:c});const l=o.session,d=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",l)),this._returnResult({data:{user:d,session:l},error:null})}catch(a){if(await $e(this.storage,this.storageKey,i),L(a))return this._returnResult({data:{user:null,session:null},error:a});throw a}}async signInWithPassword(e){try{let t;if("email"in e){const{email:i,password:a,options:o}=e;t=await O(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:i,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:on})}else if("phone"in e){const{phone:i,password:a,options:o}=e;t=await O(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:i,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:on})}else throw new ts("You must provide either an email or phone number and a password");const{data:r,error:n}=t;if(n)return this._returnResult({data:{user:null,session:null},error:n});if(!r||!r.session||!r.user){const i=new at;return this._returnResult({data:{user:null,session:null},error:i})}return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",r.session)),this._returnResult({data:Object.assign({user:r.user,session:r.session},r.weak_password?{weakPassword:r.weak_password}:null),error:n})}catch(t){if(L(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOAuth(e){var t,r,n,i;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(r=e.options)===null||r===void 0?void 0:r.scopes,queryParams:(n=e.options)===null||n===void 0?void 0:n.queryParams,skipBrowserRedirect:(i=e.options)===null||i===void 0?void 0:i.skipBrowserRedirect})}async exchangeCodeForSession(e,t){return await this.initializePromise,this.lock!=null?this._acquireLock(this.lockAcquireTimeout,async()=>this._exchangeCodeForSession(e,t)):this._exchangeCodeForSession(e,t)}async signInWithWeb3(e){const{chain:t}=e;switch(t){case"ethereum":return await this.signInWithEthereum(e);case"solana":return await this.signInWithSolana(e);default:throw new Error(`@supabase/auth-js: Unsupported chain "${t}"`)}}async signInWithEthereum(e){var t,r,n,i,a,o,c,l,d,u,p;let h,f;if("message"in e)h=e.message,f=e.signature;else{const{chain:g,wallet:b,statement:w,options:y}=e;let _;if(ne())if(typeof b=="object")_=b;else{const C=window;if("ethereum"in C&&typeof C.ethereum=="object"&&"request"in C.ethereum&&typeof C.ethereum.request=="function")_=C.ethereum;else throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.")}else{if(typeof b!="object"||!y?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");_=b}const S=new URL((t=y?.url)!==null&&t!==void 0?t:window.location.href),E=await _.request({method:"eth_requestAccounts"}).then(C=>C).catch(()=>{throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")});if(!E||E.length===0)throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");const $=gi(E[0]);let x=(r=y?.signInWithEthereum)===null||r===void 0?void 0:r.chainId;if(!x){const C=await _.request({method:"eth_chainId"});x=yl(C)}const T={domain:S.host,address:$,statement:w,uri:S.href,version:"1",chainId:x,nonce:(n=y?.signInWithEthereum)===null||n===void 0?void 0:n.nonce,issuedAt:(a=(i=y?.signInWithEthereum)===null||i===void 0?void 0:i.issuedAt)!==null&&a!==void 0?a:new Date,expirationTime:(o=y?.signInWithEthereum)===null||o===void 0?void 0:o.expirationTime,notBefore:(c=y?.signInWithEthereum)===null||c===void 0?void 0:c.notBefore,requestId:(l=y?.signInWithEthereum)===null||l===void 0?void 0:l.requestId,resources:(d=y?.signInWithEthereum)===null||d===void 0?void 0:d.resources};h=_l(T),f=await _.request({method:"personal_sign",params:[wl(h),$]})}try{const{data:g,error:b}=await O(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"ethereum",message:h,signature:f},!((u=e.options)===null||u===void 0)&&u.captchaToken?{gotrue_meta_security:{captcha_token:(p=e.options)===null||p===void 0?void 0:p.captchaToken}}:null),xform:_e});if(b)throw b;if(!g||!g.session||!g.user){const w=new at;return this._returnResult({data:{user:null,session:null},error:w})}return g.session&&(await this._saveSession(g.session),await this._notifyAllSubscribers("SIGNED_IN",g.session)),this._returnResult({data:Object.assign({},g),error:b})}catch(g){if(L(g))return this._returnResult({data:{user:null,session:null},error:g});throw g}}async signInWithSolana(e){var t,r,n,i,a,o,c,l,d,u,p,h;let f,g;if("message"in e)f=e.message,g=e.signature;else{const{chain:b,wallet:w,statement:y,options:_}=e;let S;if(ne())if(typeof w=="object")S=w;else{const $=window;if("solana"in $&&typeof $.solana=="object"&&("signIn"in $.solana&&typeof $.solana.signIn=="function"||"signMessage"in $.solana&&typeof $.solana.signMessage=="function"))S=$.solana;else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")}else{if(typeof w!="object"||!_?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");S=w}const E=new URL((t=_?.url)!==null&&t!==void 0?t:window.location.href);if("signIn"in S&&S.signIn){const $=await S.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},_?.signInWithSolana),{version:"1",domain:E.host,uri:E.href}),y?{statement:y}:null));let x;if(Array.isArray($)&&$[0]&&typeof $[0]=="object")x=$[0];else if($&&typeof $=="object"&&"signedMessage"in $&&"signature"in $)x=$;else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");if("signedMessage"in x&&"signature"in x&&(typeof x.signedMessage=="string"||x.signedMessage instanceof Uint8Array)&&x.signature instanceof Uint8Array)f=typeof x.signedMessage=="string"?x.signedMessage:new TextDecoder().decode(x.signedMessage),g=x.signature;else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")}else{if(!("signMessage"in S)||typeof S.signMessage!="function"||!("publicKey"in S)||typeof S!="object"||!S.publicKey||!("toBase58"in S.publicKey)||typeof S.publicKey.toBase58!="function")throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");f=[`${E.host} wants you to sign in with your Solana account:`,S.publicKey.toBase58(),...y?["",y,""]:[""],"Version: 1",`URI: ${E.href}`,`Issued At: ${(n=(r=_?.signInWithSolana)===null||r===void 0?void 0:r.issuedAt)!==null&&n!==void 0?n:new Date().toISOString()}`,...!((i=_?.signInWithSolana)===null||i===void 0)&&i.notBefore?[`Not Before: ${_.signInWithSolana.notBefore}`]:[],...!((a=_?.signInWithSolana)===null||a===void 0)&&a.expirationTime?[`Expiration Time: ${_.signInWithSolana.expirationTime}`]:[],...!((o=_?.signInWithSolana)===null||o===void 0)&&o.chainId?[`Chain ID: ${_.signInWithSolana.chainId}`]:[],...!((c=_?.signInWithSolana)===null||c===void 0)&&c.nonce?[`Nonce: ${_.signInWithSolana.nonce}`]:[],...!((l=_?.signInWithSolana)===null||l===void 0)&&l.requestId?[`Request ID: ${_.signInWithSolana.requestId}`]:[],...!((u=(d=_?.signInWithSolana)===null||d===void 0?void 0:d.resources)===null||u===void 0)&&u.length?["Resources:",..._.signInWithSolana.resources.map(x=>`- ${x}`)]:[]].join(`
`);const $=await S.signMessage(new TextEncoder().encode(f),"utf8");if(!$||!($ instanceof Uint8Array))throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");g=$}}try{const{data:b,error:w}=await O(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"solana",message:f,signature:et(g)},!((p=e.options)===null||p===void 0)&&p.captchaToken?{gotrue_meta_security:{captcha_token:(h=e.options)===null||h===void 0?void 0:h.captchaToken}}:null),xform:_e});if(w)throw w;if(!b||!b.session||!b.user){const y=new at;return this._returnResult({data:{user:null,session:null},error:y})}return b.session&&(await this._saveSession(b.session),await this._notifyAllSubscribers("SIGNED_IN",b.session)),this._returnResult({data:Object.assign({},b),error:w})}catch(b){if(L(b))return this._returnResult({data:{user:null,session:null},error:b});throw b}}async _exchangeCodeForSession(e,t){const r=t?.flowId!=null,n=r?ls(t?.flowId):ne()?ls(sn(window.location.href)[Ze]):null;r&&!n&&this._debug("#_exchangeCodeForSession()","provided flowId is not a valid flow id",t?.flowId);const{verifier:i,flowId:a}=r&&!n?{verifier:null,flowId:null}:await tl(this.storage,this.storageKey,n),[o,c]=(i??"").split("/");try{if(!o&&this.flowType==="pkce")throw new Uo;const{data:l,error:d}=await O(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:o},xform:_e});if(await $e(this.storage,this.storageKey,a),d)throw d;if(!l||!l.session||!l.user){const u=new at;return this._returnResult({data:{user:null,session:null,redirectType:null},error:u})}return l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers(c==="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",l.session)),this._returnResult({data:Object.assign(Object.assign({},l),{redirectType:c??null}),error:d})}catch(l){if(await $e(this.storage,this.storageKey,a),L(l))return this._returnResult({data:{user:null,session:null,redirectType:null},error:l});throw l}}async signInWithIdToken(e){try{const{options:t,provider:r,token:n,access_token:i,nonce:a}=e,o=await O(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:r,id_token:n,access_token:i,nonce:a,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:_e}),{data:c,error:l}=o;if(l)return this._returnResult({data:{user:null,session:null},error:l});if(!c||!c.session||!c.user){const d=new at;return this._returnResult({data:{user:null,session:null},error:d})}return c.session&&(await this._saveSession(c.session),await this._notifyAllSubscribers("SIGNED_IN",c.session)),this._returnResult({data:c,error:l})}catch(t){if(L(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOtp(e){var t,r,n,i,a;let o=null;try{if("email"in e){const{email:c,options:l}=e;let d=null,u=null;this.flowType==="pkce"&&([d,u,o]=await this._getCodeChallengeAndMethod());const{error:p}=await O(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:c,data:(t=l?.data)!==null&&t!==void 0?t:{},create_user:(r=l?.shouldCreateUser)!==null&&r!==void 0?r:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},code_challenge:d,code_challenge_method:u},redirectTo:this._maybeAppendFlowIdToRedirect(l?.emailRedirectTo,o)});return this._returnResult({data:{user:null,session:null},error:p})}if("phone"in e){const{phone:c,options:l}=e,{data:d,error:u}=await O(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:c,data:(n=l?.data)!==null&&n!==void 0?n:{},create_user:(i=l?.shouldCreateUser)!==null&&i!==void 0?i:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},channel:(a=l?.channel)!==null&&a!==void 0?a:"sms"}});return this._returnResult({data:{user:null,session:null,messageId:d?.message_id},error:u})}throw new ts("You must provide either an email or phone number.")}catch(c){if(await $e(this.storage,this.storageKey,o),L(c))return this._returnResult({data:{user:null,session:null},error:c});throw c}}async verifyOtp(e){var t,r;try{let n,i;"options"in e&&(n=(t=e.options)===null||t===void 0?void 0:t.redirectTo,i=(r=e.options)===null||r===void 0?void 0:r.captchaToken);const{data:a,error:o}=await O(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:i}}),redirectTo:n,xform:_e});if(o)throw o;if(!a)throw new Error("An error occurred on token verification.");const c=a.session,l=a.user;return c?.access_token&&(await this._saveSession(c),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",c)),this._returnResult({data:{user:l,session:c},error:null})}catch(n){if(L(n))return this._returnResult({data:{user:null,session:null},error:n});throw n}}async signInWithSSO(e){var t,r,n,i;let a=null;try{let o=null,c=null;this.flowType==="pkce"&&([o,c,a]=await this._getCodeChallengeAndMethod());const l=await O(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:this._maybeAppendFlowIdToRedirect((t=e.options)===null||t===void 0?void 0:t.redirectTo,a)}),!((r=e?.options)===null||r===void 0)&&r.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:o,code_challenge_method:c}),headers:this.headers,xform:pl});return!((n=l.data)===null||n===void 0)&&n.url&&ne()&&!(!((i=e.options)===null||i===void 0)&&i.skipBrowserRedirect)&&window.location.assign(l.data.url),this._returnResult(l)}catch(o){if(await $e(this.storage,this.storageKey,a),L(o))return this._returnResult({data:null,error:o});throw o}}async reauthenticate(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._reauthenticate()):await this._reauthenticate()}async _reauthenticate(){try{return await this._useSession(async e=>{const{data:{session:t},error:r}=e;if(r)throw r;if(!t)throw new ee;const{error:n}=await O(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return this._returnResult({data:{user:null,session:null},error:n})})}catch(e){if(L(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async resend(e){let t=null;try{const r=`${this.url}/resend`;if("email"in e){const{email:n,type:i,options:a}=e;let o=null,c=null;this.flowType==="pkce"&&([o,c,t]=await this._getCodeChallengeAndMethod());const{error:l}=await O(this.fetch,"POST",r,{headers:this.headers,body:{email:n,type:i,gotrue_meta_security:{captcha_token:a?.captchaToken},code_challenge:o,code_challenge_method:c},redirectTo:this._maybeAppendFlowIdToRedirect(a?.emailRedirectTo,t)});return l&&await $e(this.storage,this.storageKey,t),this._returnResult({data:{user:null,session:null},error:l})}else if("phone"in e){const{phone:n,type:i,options:a}=e,{data:o,error:c}=await O(this.fetch,"POST",r,{headers:this.headers,body:{phone:n,type:i,gotrue_meta_security:{captcha_token:a?.captchaToken}}});return this._returnResult({data:{user:null,session:null,messageId:o?.message_id},error:c})}throw new ts("You must provide either an email or phone number and a type")}catch(r){if(await $e(this.storage,this.storageKey,t),L(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}}async getSession(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>this._useSession(async e=>e)):await this._useSession(async e=>e)}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const r=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),n=(async()=>(await r,await t()))();return this.pendingInLock.push((async()=>{try{await n}catch{}})()),n}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const r=t();for(this.pendingInLock.push((async()=>{try{await r}catch{}})()),await r;this.pendingInLock.length;){const n=[...this.pendingInLock];await Promise.all(n),this.pendingInLock.splice(0,n.length)}return await r}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lock!=null&&!this.lockAcquired&&this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null;const t=await ae(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const r=e.expires_at?e.expires_at*1e3-Date.now()<qs:!1;if(this._debug("#__loadSession()",`session has${r?"":" not"} expired`,"expires_at",e.expires_at),!r)return{data:{session:await this._hydrateSessionUser(e)},error:null};const{data:n,error:i}=await this._callRefreshToken(e.refresh_token);if(i){const a=await ae(this.storage,this.storageKey);return a&&this._isValidSession(a)&&a.expires_at&&a.expires_at*1e3>Date.now()?this._returnResult({data:{session:await this._hydrateSessionUser(a)},error:null}):this._returnResult({data:{session:null},error:i})}return this._returnResult({data:{session:n},error:null})}finally{this._debug("#__loadSession()","end")}}async _hydrateSessionUser(e){if(this.userStorage){const t=await ae(this.userStorage,this.storageKey+"-user");e.user=t?.user?t.user:Ns()}if(this.storage.isServer&&e.user&&!e.user.__isUserNotAvailableProxy){const t={value:this.suppressGetSessionWarning};e.user=dl(e.user,t),t.value&&(this.suppressGetSessionWarning=!0)}return e}async getUser(e){if(e)return await this._getUser(e);await this.initializePromise;let t;return this.lock!=null?t=await this._acquireLock(this.lockAcquireTimeout,async()=>await this._getUser()):t=await this._getUser(),t.data.user&&(this.suppressGetSessionWarning=!0),t}async _getUser(e){try{return e?await O(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:tt}):await this._useSession(async t=>{var r,n,i;const{data:a,error:o}=t;if(o)throw o;return!(!((r=a.session)===null||r===void 0)&&r.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new ee}:await O(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(i=(n=a.session)===null||n===void 0?void 0:n.access_token)!==null&&i!==void 0?i:void 0,xform:tt})})}catch(t){if(L(t))return es(t)&&await this._removeSession(),this._returnResult({data:{user:null},error:t});throw t}}async updateUser(e,t={}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._updateUser(e,t)):await this._updateUser(e,t)}async _updateUser(e,t={}){let r=null;try{return await this._useSession(async n=>{const{data:i,error:a}=n;if(a)throw a;if(!i.session)throw new ee;const o=i.session;let c=null,l=null;this.flowType==="pkce"&&e.email!=null&&([c,l,r]=await this._getCodeChallengeAndMethod());const{data:d,error:u}=await O(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t?.emailRedirectTo,r),body:Object.assign(Object.assign({},e),{code_challenge:c,code_challenge_method:l}),jwt:o.access_token,xform:tt});if(u)throw u;return o.user=d.user,await this._saveSession(o),await this._notifyAllSubscribers("USER_UPDATED",o),this._returnResult({data:{user:o.user},error:null})})}catch(n){if(await $e(this.storage,this.storageKey,r),L(n))return this._returnResult({data:{user:null},error:n});throw n}}async setSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._setSession(e)):await this._setSession(e)}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new ee;const t=Date.now()/1e3;let r=t,n=!0,i=null;const{payload:a}=rs(e.access_token);if(a.exp&&(r=a.exp,n=r<=t),n){const{data:o,error:c}=await this._callRefreshToken(e.refresh_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});if(!o)return{data:{user:null,session:null},error:null};i=o}else{const{data:o,error:c}=await this._getUser(e.access_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});i={access_token:e.access_token,refresh_token:e.refresh_token,user:o.user,token_type:"bearer",expires_in:r-t,expires_at:r},await this._saveSession(i),await this._notifyAllSubscribers("SIGNED_IN",i)}return this._returnResult({data:{user:i.user,session:i},error:null})}catch(t){if(L(t))return this._returnResult({data:{session:null,user:null},error:t});throw t}}async refreshSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._refreshSession(e)):await this._refreshSession(e)}async _refreshSession(e){try{return await this._useSession(async t=>{var r;if(!e){const{data:a,error:o}=t;if(o)throw o;e=(r=a.session)!==null&&r!==void 0?r:void 0}if(!e?.refresh_token)throw new ee;const{data:n,error:i}=await this._callRefreshToken(e.refresh_token);return i?this._returnResult({data:{user:null,session:null},error:i}):n?this._returnResult({data:{user:n.user,session:n},error:null}):this._returnResult({data:{user:null,session:null},error:null})})}catch(t){if(L(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async _getSessionFromURL(e,t){var r;try{if(!ne())throw new ss("No browser detected.");if(e.error||e.error_description||e.error_code)throw new ss(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new Jr("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new ss("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new Jr("No code detected.");const{data:_,error:S}=await this._exchangeCodeForSession(e.code,{flowId:e[Ze]});if(S)throw S;const E=new URL(window.location.href);return E.searchParams.delete("code"),E.searchParams.delete(Ze),window.history.replaceState(window.history.state,"",E.toString()),{data:{session:_.session,redirectType:(r=_.redirectType)!==null&&r!==void 0?r:null},error:null}}const{provider_token:n,provider_refresh_token:i,access_token:a,refresh_token:o,expires_in:c,expires_at:l,token_type:d}=e;if(!a||!c||!o||!d)throw new ss("No session defined in URL");const u=Math.round(Date.now()/1e3),p=parseInt(c);let h=u+p;l&&(h=parseInt(l));const f=h-u;f*1e3<=je&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${f}s, should have been closer to ${p}s`);const g=h-p;u-g>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",g,h,u):u-g<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",g,h,u);const{data:b,error:w}=await this._getUser(a);if(w)throw w;const y={provider_token:n,provider_refresh_token:i,access_token:a,expires_in:p,expires_at:h,refresh_token:o,token_type:d,user:b.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),this._returnResult({data:{session:y,redirectType:e.type},error:null})}catch(n){if(L(n))return this._returnResult({data:{session:null,redirectType:null},error:n});throw n}}_isImplicitGrantCallback(e){return typeof this.detectSessionInUrl=="function"?this.detectSessionInUrl(new URL(window.location.href),e):!!(e.access_token||e.error||e.error_description||e.error_code)}async _isPKCECallback(e){if(!e.code)return!1;const t=ls(e[Ze]);return t&&await ae(this.storage,wt(this.storageKey,t))?!0:!!await ae(this.storage,`${this.storageKey}-code-verifier`)}async signOut(e={scope:"global"}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._signOut(e)):await this._signOut(e)}async _signOut({scope:e="global"}={}){return await this._useSession(async t=>{var r;const n=async()=>{await this._removeSession()},{data:i,error:a}=t;if(a&&!es(a))return e==="local"&&St(a)&&await n(),this._returnResult({error:a});const o=(r=i.session)===null||r===void 0?void 0:r.access_token;let c=null;const l=d=>{if(c)throw c.thrown;return d};if(e==="local")try{await n()}catch(d){c={thrown:d}}if(o){const{error:d}=await this.admin.signOut(o,e);if(d&&!(Gr(d)&&(d.status===404||d.status===401||d.status===403)||es(d)))return l(this._returnResult({error:d}))}return e==="global"&&await n(),l(this._returnResult({error:null}))})}onAuthStateChange(e){const t=zo(),r={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,r),(async()=>(await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>{this._emitInitialSession(t)}):await this._emitInitialSession(t)))(),{data:{subscription:r}}}async _emitInitialSession(e){return await this._useSession(async t=>{var r,n;try{const{data:{session:i},error:a}=t;if(a)throw a;await((r=this.stateChangeEmitters.get(e))===null||r===void 0?void 0:r.callback("INITIAL_SESSION",i)),this._debug("INITIAL_SESSION","callback id",e,"session",i)}catch(i){if(await((n=this.stateChangeEmitters.get(e))===null||n===void 0?void 0:n.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",i),Yr(i))return;es(i)||St(i)||Gr(i)&&(i.code==="refresh_token_not_found"||i.code==="refresh_token_already_used"||i.code==="session_expired")?console.warn(i):console.error(i)}})}async resetPasswordForEmail(e,t={}){let r=null,n=null,i=null;this.flowType==="pkce"&&([r,n,i]=await this._getCodeChallengeAndMethod(!0));try{return await O(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:r,code_challenge_method:n,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t.redirectTo,i)})}catch(a){if(await $e(this.storage,this.storageKey,i),L(a))return this._returnResult({data:null,error:a});throw a}}async getUserIdentities(){var e;try{const{data:t,error:r}=await this.getUser();if(r)throw r;return this._returnResult({data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null})}catch(t){if(L(t))return this._returnResult({data:null,error:t});throw t}}async linkIdentity(e){return"token"in e?this.linkIdentityIdToken(e):this.linkIdentityOAuth(e)}async linkIdentityOAuth(e){var t;let r=null;try{const{data:n,error:i}=await this._useSession(async a=>{var o,c,l,d,u;const{data:p,error:h}=a;if(h)throw h;const{url:f,flowId:g}=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(o=e.options)===null||o===void 0?void 0:o.redirectTo,scopes:(c=e.options)===null||c===void 0?void 0:c.scopes,queryParams:(l=e.options)===null||l===void 0?void 0:l.queryParams,skipBrowserRedirect:!0});return r=g,await O(this.fetch,"GET",f,{headers:this.headers,jwt:(u=(d=p.session)===null||d===void 0?void 0:d.access_token)!==null&&u!==void 0?u:void 0})});if(i)throw i;return ne()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(n?.url),this._returnResult({data:{provider:e.provider,url:n?.url,flowId:r},error:null})}catch(n){if(L(n))return this._returnResult({data:{provider:e.provider,url:null,flowId:r},error:n});throw n}}async linkIdentityIdToken(e){return await this._useSession(async t=>{var r;try{const{error:n,data:{session:i}}=t;if(n)throw n;const{options:a,provider:o,token:c,access_token:l,nonce:d}=e,u=await O(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,jwt:(r=i?.access_token)!==null&&r!==void 0?r:void 0,body:{provider:o,id_token:c,access_token:l,nonce:d,link_identity:!0,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:_e}),{data:p,error:h}=u;return h?this._returnResult({data:{user:null,session:null},error:h}):!p||!p.session||!p.user?this._returnResult({data:{user:null,session:null},error:new at}):(p.session&&(await this._saveSession(p.session),await this._notifyAllSubscribers("USER_UPDATED",p.session)),this._returnResult({data:p,error:h}))}catch(n){if(await $e(this.storage,this.storageKey,null),L(n))return this._returnResult({data:{user:null,session:null},error:n});throw n}})}async unlinkIdentity(e){try{return await this._useSession(async t=>{var r,n;const{data:i,error:a}=t;if(a)throw a;return await O(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(n=(r=i.session)===null||r===void 0?void 0:r.access_token)!==null&&n!==void 0?n:void 0})})}catch(t){if(L(t))return this._returnResult({data:null,error:t});throw t}}async _refreshAccessToken(e){const t="#_refreshAccessToken()";this._debug(t,"begin");try{const r=Date.now();return await Go(async n=>(n>0&&await Ko(200*Math.pow(2,n-1)),this._debug(t,"refreshing attempt",n),await O(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:_e})),(n,i)=>{const a=200*Math.pow(2,n);return i&&St(i)&&Date.now()+a-r<je})}catch(r){if(this._debug(t,"error",r),L(r))return this._returnResult({data:{session:null,user:null},error:r});throw r}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const{url:r,flowId:n}=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",r),ne()&&!t.skipBrowserRedirect&&window.location.assign(r),{data:{provider:e,url:r,flowId:n},error:null}}async _recoverAndRefresh(){var e,t;const r="#_recoverAndRefresh()";this._debug(r,"begin");try{const n=await ae(this.storage,this.storageKey);if(n&&this.userStorage){let a=await ae(this.userStorage,this.storageKey+"-user");!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!a&&(a={user:n.user},await qe(this.userStorage,this.storageKey+"-user",a)),n.user=(e=a?.user)!==null&&e!==void 0?e:Ns()}else if(n&&!n.user&&!n.user){const a=await ae(this.storage,this.storageKey+"-user");a&&a?.user?(n.user=a.user,await me(this.storage,this.storageKey+"-user"),await qe(this.storage,this.storageKey,n)):n.user=Ns()}if(this._debug(r,"session from storage",n),!this._isValidSession(n)){this._debug(r,"session is not valid"),n!==null&&await this._removeSession();return}const i=((t=n.expires_at)!==null&&t!==void 0?t:1/0)*1e3-Date.now()<qs;if(this._debug(r,`session has${i?"":" not"} expired with margin of ${qs}s`),i){if(this.autoRefreshToken&&n.refresh_token){const{error:a}=await this._callRefreshToken(n.refresh_token);a&&(Yr(a)?this._debug(r,"refresh discarded by commit guard",a):this._debug(r,"refresh failed",a))}}else if(n.user&&n.user.__isUserNotAvailableProxy===!0)try{const{data:a,error:o}=await this._getUser(n.access_token);!o&&a?.user?(n.user=a.user,await this._saveSession(n),await this._notifyAllSubscribers("SIGNED_IN",n)):this._debug(r,"could not get user data, skipping SIGNED_IN notification")}catch(a){console.error("Error getting user data:",a),this._debug(r,"error getting user data, skipping SIGNED_IN notification",a)}else await this._notifyAllSubscribers("SIGNED_IN",n)}catch(n){this._debug(r,"error",n),St(n)?console.warn(n):console.error(n);return}finally{this._debug(r,"end")}}async _callRefreshToken(e){var t,r;if(!e)throw new ee;if(this.refreshingDeferred)return this.refreshingDeferred.promise;if(this.lastRefreshFailure&&this.lastRefreshFailure.refreshToken===e&&Date.now()<this.lastRefreshFailure.expiresAt)return this._debug("#_callRefreshToken()","returning cached failure (cooldown active)"),this.lastRefreshFailure.result;const n="#_callRefreshToken()";this._debug(n,"begin");try{this.refreshingDeferred=new xs,this.refreshingDeferred.promise.then(void 0,()=>{});const i=await ae(this.storage,this.storageKey),{data:a,error:o}=await this._refreshAccessToken(e);if(o)throw o;if(!a.session)throw new ee;const c=await ae(this.storage,this.storageKey);if(i!==null&&(c===null||c.refresh_token!==i.refresh_token)){this._debug(n,"commit guard: storage changed since refresh started, discarding rotated tokens",{startedWith:"present",nowHolds:c?"replaced":"cleared"});const p={data:null,error:new Qr};return this.refreshingDeferred.resolve(p),p}const d=this._sessionRemovalEpoch;if(await this._saveSession(a.session),this._sessionRemovalEpoch!==d){this._debug(n,"commit guard (post-save): _removeSession ran during _saveSession, undoing write"),await me(this.storage,this.storageKey),this.userStorage&&await me(this.userStorage,this.storageKey+"-user");const p={data:null,error:new Qr};return this.refreshingDeferred.resolve(p),p}await this._notifyAllSubscribers("TOKEN_REFRESHED",a.session);const u={data:a.session,error:null};return this.lastRefreshFailure=null,this.refreshingDeferred.resolve(u),u}catch(i){if(this._debug(n,"error",i),L(i)){const a={data:null,error:i};if(!St(i)){const o=await ae(this.storage,this.storageKey);!!(o?.expires_at&&o.expires_at*1e3>Date.now())?this._debug(n,"proactive refresh failed, access token still valid — preserving session"):await this._removeSession()}return this.lastRefreshFailure={refreshToken:e,result:a,expiresAt:Date.now()+Ro},(t=this.refreshingDeferred)===null||t===void 0||t.resolve(a),a}throw(r=this.refreshingDeferred)===null||r===void 0||r.reject(i),i}finally{this.refreshingDeferred=null,this._debug(n,"end")}}async _notifyAllSubscribers(e,t,r=!0){if(this._pendingInitNotifications!==null&&r){this._pendingInitNotifications.push({event:e,session:t,broadcast:r});return}const n=`#_notifyAllSubscribers(${e})`;this._debug(n,"begin",t,`broadcast = ${r}`);try{this.broadcastChannel&&r&&this.broadcastChannel.postMessage({event:e,session:t});const i=[],a=Array.from(this.stateChangeEmitters.values()).map(async o=>{try{await o.callback(e,t)}catch(c){i.push(c)}});if(await Promise.all(a),i.length>0){for(let o=0;o<i.length;o+=1)console.error(i[o]);throw i[0]}}finally{this._debug(n,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0;const t=Object.assign({},e),r=t.user&&t.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!r&&t.user&&await qe(this.userStorage,this.storageKey+"-user",{user:t.user});const n=Object.assign({},t);delete n.user;const i=rn(n);await qe(this.storage,this.storageKey,i)}else{const n=rn(t);await qe(this.storage,this.storageKey,n)}}async _removeSession(){this._sessionRemovalEpoch+=1,this._debug("#_removeSession()"),this.lastRefreshFailure=null,this.suppressGetSessionWarning=!1,await me(this.storage,this.storageKey),await sl(this.storage,this.storageKey),await me(this.storage,this.storageKey+"-user"),this.userStorage&&await me(this.userStorage,this.storageKey+"-user"),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&ne()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval(()=>this._autoRefreshTokenTick(),je);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e);const t=setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0);this.autoRefreshTickTimeout=t,t&&typeof t=="object"&&typeof t.unref=="function"?t.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(t)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e);const t=this.autoRefreshTickTimeout;this.autoRefreshTickTimeout=null,t&&clearTimeout(t)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async dispose(){var e;this._removeVisibilityChangedCallback(),await this._stopAutoRefresh(),(e=this.broadcastChannel)===null||e===void 0||e.close(),this.broadcastChannel=null,this.stateChangeEmitters.clear()}async _autoRefreshTokenTick(){if(this._debug("#_autoRefreshTokenTick()","begin"),this.lock!=null){try{await this._acquireLock(0,async()=>{try{const e=Date.now();try{return await this._useSession(async t=>{const{data:{session:r}}=t;if(!r||!r.refresh_token||!r.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const n=Math.floor((r.expires_at*1e3-e)/je);this._debug("#_autoRefreshTokenTick()",`access token expires in ${n} ticks, a tick lasts ${je}ms, refresh threshold is ${Lt} ticks`),n<=Lt&&await this._callRefreshToken(r.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e instanceof vl)this._debug("auto refresh token tick lock not available");else throw e}return}if(this.refreshingDeferred!==null){this._debug("#_autoRefreshTokenTick()","refresh already in flight, skipping");return}try{const e=Date.now();try{await this._useSession(async t=>{const{data:{session:r}}=t;if(!r||!r.refresh_token||!r.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const n=Math.floor((r.expires_at*1e3-e)/je);this._debug("#_autoRefreshTokenTick()",`access token expires in ${n} ticks, a tick lasts ${je}ms, refresh threshold is ${Lt} ticks`),n<=Lt&&await this._callRefreshToken(r.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!ne()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>{try{await this._onVisibilityChanged(!1)}catch(e){this._debug("#visibilityChangedCallback","error",e)}},window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;if(this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"){if(this.autoRefreshToken&&this._startAutoRefresh(),!e)if(await this.initializePromise,this.lock!=null)await this._acquireLock(this.lockAcquireTimeout,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()});else{if(document.visibilityState!=="visible"){this._debug(t,"visibilityState is no longer visible, skipping recovery");return}await this._recoverAndRefresh()}}else document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,r){let n=r?.redirectTo,i=null,a=null,o=null;this.flowType==="pkce"&&([i,a,o]=await this._getCodeChallengeAndMethod(),n=this._maybeAppendFlowIdToRedirect(n,o));const c=[`provider=${encodeURIComponent(t)}`];if(n&&c.push(`redirect_to=${encodeURIComponent(n)}`),r?.scopes&&c.push(`scopes=${encodeURIComponent(r.scopes)}`),i!=null&&a!=null){const l=new URLSearchParams({code_challenge:`${encodeURIComponent(i)}`,code_challenge_method:`${encodeURIComponent(a)}`});c.push(l.toString())}if(r?.queryParams){const l=new URLSearchParams(r.queryParams);c.push(l.toString())}return r?.skipBrowserRedirect&&c.push(`skip_http_redirect=${r.skipBrowserRedirect}`),{url:`${e}?${c.join("&")}`,flowId:o}}_maybeAppendFlowIdToRedirect(e,t){return!e||!t||!this.experimental.appendPkceFlowIdToRedirects?e??void 0:rl(e,t)}async _getCodeChallengeAndMethod(e=!1){return nl(this.storage,this.storageKey,e,t=>this._debug("#_getCodeChallengeAndMethod()","evicted oldest pending PKCE verifier slot",t))}async _unenroll(e){try{return await this._useSession(async t=>{var r;const{data:n,error:i}=t;return i?this._returnResult({data:null,error:i}):await O(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(r=n?.session)===null||r===void 0?void 0:r.access_token})})}catch(t){if(L(t))return this._returnResult({data:null,error:t});throw t}}async _enroll(e){try{return await this._useSession(async t=>{var r,n;const{data:i,error:a}=t;if(a)return this._returnResult({data:null,error:a});const o=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:e.factorType==="totp"?{issuer:e.issuer}:{}),{data:c,error:l}=await O(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:(r=i?.session)===null||r===void 0?void 0:r.access_token});return l?this._returnResult({data:null,error:l}):(e.factorType==="totp"&&c.type==="totp"&&(!((n=c?.totp)===null||n===void 0)&&n.qr_code)&&(c.totp.qr_code=`data:image/svg+xml;utf-8,${c.totp.qr_code}`),this._returnResult({data:c,error:null}))})}catch(t){if(L(t))return this._returnResult({data:null,error:t});throw t}}async _verify(e){const t=async()=>{try{return await this._useSession(async r=>{var n;const{data:i,error:a}=r;if(a)return this._returnResult({data:null,error:a});const o=Object.assign({challenge_id:e.challengeId},"webauthn"in e?{webauthn:Object.assign(Object.assign({},e.webauthn),{credential_response:e.webauthn.type==="create"?hn(e.webauthn.credential_response):pn(e.webauthn.credential_response)})}:{code:e.code}),{data:c,error:l}=await O(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:o,headers:this.headers,jwt:(n=i?.session)===null||n===void 0?void 0:n.access_token});return l?this._returnResult({data:null,error:l}):(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+c.expires_in},c)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",c),this._returnResult({data:c,error:l}))})}catch(r){if(L(r))return this._returnResult({data:null,error:r});throw r}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challenge(e){const t=async()=>{try{return await this._useSession(async r=>{var n;const{data:i,error:a}=r;if(a)return this._returnResult({data:null,error:a});const o=await O(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:e,headers:this.headers,jwt:(n=i?.session)===null||n===void 0?void 0:n.access_token});if(o.error)return o;const{data:c}=o;if(c.type!=="webauthn")return{data:c,error:null};switch(c.webauthn.type){case"create":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:dn(c.webauthn.credential_options.publicKey)})})}),error:null};case"request":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:un(c.webauthn.credential_options.publicKey)})})}),error:null}}})}catch(r){if(L(r))return this._returnResult({data:null,error:r});throw r}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challengeAndVerify(e){const{data:t,error:r}=await this._challenge({factorId:e.factorId});return r?this._returnResult({data:null,error:r}):await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){var e;const{data:{user:t},error:r}=await this.getUser();if(r)return{data:null,error:r};const n={all:[],phone:[],totp:[],webauthn:[],recovery_code:[]};for(const i of(e=t?.factors)!==null&&e!==void 0?e:[])n.all.push(i),i.status==="verified"&&i.factor_type in n&&Array.isArray(n[i.factor_type])&&n[i.factor_type].push(i);return{data:n,error:null}}async _getAuthenticatorAssuranceLevel(e){var t,r,n,i;if(e)try{const{payload:h}=rs(e);let f=null;h.aal&&(f=h.aal);let g=f;const{data:{user:b},error:w}=await this.getUser(e);if(w)return this._returnResult({data:null,error:w});((r=(t=b?.factors)===null||t===void 0?void 0:t.filter(S=>S.status==="verified"))!==null&&r!==void 0?r:[]).length>0&&(g="aal2");const _=h.amr||[];return{data:{currentLevel:f,nextLevel:g,currentAuthenticationMethods:_},error:null}}catch(h){if(L(h))return this._returnResult({data:null,error:h});throw h}const{data:{session:a},error:o}=await this.getSession();if(o)return this._returnResult({data:null,error:o});if(!a)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const{payload:c}=rs(a.access_token);let l=null;c.aal&&(l=c.aal);let d=l;((i=(n=a.user.factors)===null||n===void 0?void 0:n.filter(h=>h.status==="verified"))!==null&&i!==void 0?i:[]).length>0&&(d="aal2");const p=c.amr||[];return{data:{currentLevel:l,nextLevel:d,currentAuthenticationMethods:p},error:null}}async _getRecoveryCodesStatus(){xt(this.experimental);try{return await this._useSession(async e=>{var t;const{data:r,error:n}=e;if(n)return this._returnResult({data:null,error:n});const{data:i,error:a}=await O(this.fetch,"GET",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=r?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:i,error:null})})}catch(e){if(L(e))return this._returnResult({data:null,error:e});throw e}}async _generateRecoveryCodes(e){xt(this.experimental);try{return await this._useSession(async t=>{var r;const{data:n,error:i}=t;if(i)return this._returnResult({data:null,error:i});const{data:a,error:o}=await O(this.fetch,"POST",`${this.url}/factors/recovery-codes`,{body:e?.friendlyName?{friendly_name:e.friendlyName}:void 0,headers:this.headers,jwt:(r=n?.session)===null||r===void 0?void 0:r.access_token});return o?this._returnResult({data:null,error:o}):this._returnResult({data:a,error:null})})}catch(t){if(L(t))return this._returnResult({data:null,error:t});throw t}}async _verifyRecoveryCode(e){xt(this.experimental);const t=async()=>{try{return await this._useSession(async r=>{var n;const{data:i,error:a}=r;if(a)return this._returnResult({data:null,error:a});const{data:o,error:c}=await O(this.fetch,"POST",`${this.url}/factors/recovery-codes/verify`,{body:{code:e.code},headers:this.headers,jwt:(n=i?.session)===null||n===void 0?void 0:n.access_token});if(c)return this._returnResult({data:null,error:c});const l=Object.assign({expires_at:hi(o.expires_in)},o);return await this._saveSession(l),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",l),this._returnResult({data:o,error:null})})}catch(r){if(L(r))return this._returnResult({data:null,error:r});throw r}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _regenerateRecoveryCodes(){xt(this.experimental);try{return await this._useSession(async e=>{var t;const{data:r,error:n}=e;if(n)return this._returnResult({data:null,error:n});const{data:i,error:a}=await O(this.fetch,"POST",`${this.url}/factors/recovery-codes/regenerate`,{headers:this.headers,jwt:(t=r?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:i,error:null})})}catch(e){if(L(e))return this._returnResult({data:null,error:e});throw e}}async _unenrollRecoveryCodes(){xt(this.experimental);try{return await this._useSession(async e=>{var t;const{data:r,error:n}=e;if(n)return this._returnResult({data:null,error:n});const{data:i,error:a}=await O(this.fetch,"DELETE",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=r?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:i,error:null})})}catch(e){if(L(e))return this._returnResult({data:null,error:e});throw e}}async _getAuthorizationDetails(e){try{return await this._useSession(async t=>{const{data:{session:r},error:n}=t;return n?this._returnResult({data:null,error:n}):r?await O(this.fetch,"GET",`${this.url}/oauth/authorizations/${e}`,{headers:this.headers,jwt:r.access_token,xform:i=>({data:i,error:null})}):this._returnResult({data:null,error:new ee})})}catch(t){if(L(t))return this._returnResult({data:null,error:t});throw t}}async _approveAuthorization(e,t){try{return await this._useSession(async r=>{const{data:{session:n},error:i}=r;if(i)return this._returnResult({data:null,error:i});if(!n)return this._returnResult({data:null,error:new ee});const a=await O(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:n.access_token,body:{action:"approve"},xform:o=>({data:o,error:null})});return a.data&&a.data.redirect_url&&ne()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(r){if(L(r))return this._returnResult({data:null,error:r});throw r}}async _denyAuthorization(e,t){try{return await this._useSession(async r=>{const{data:{session:n},error:i}=r;if(i)return this._returnResult({data:null,error:i});if(!n)return this._returnResult({data:null,error:new ee});const a=await O(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:n.access_token,body:{action:"deny"},xform:o=>({data:o,error:null})});return a.data&&a.data.redirect_url&&ne()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(r){if(L(r))return this._returnResult({data:null,error:r});throw r}}async _listOAuthGrants(){try{return await this._useSession(async e=>{const{data:{session:t},error:r}=e;return r?this._returnResult({data:null,error:r}):t?await O(this.fetch,"GET",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:t.access_token,xform:n=>({data:n,error:null})}):this._returnResult({data:null,error:new ee})})}catch(e){if(L(e))return this._returnResult({data:null,error:e});throw e}}async _revokeOAuthGrant(e){try{return await this._useSession(async t=>{const{data:{session:r},error:n}=t;return n?this._returnResult({data:null,error:n}):r?(await O(this.fetch,"DELETE",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:r.access_token,query:{client_id:e.clientId},noResolveJson:!0}),{data:{},error:null}):this._returnResult({data:null,error:new ee})})}catch(t){if(L(t))return this._returnResult({data:null,error:t});throw t}}async fetchJwk(e,t={keys:[]}){let r=t.keys.find(o=>o.kid===e);if(r)return r;const n=Date.now();if(r=this.jwks.keys.find(o=>o.kid===e),r&&this.jwks_cached_at+qo>n)return r;const{data:i,error:a}=await O(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(a)throw a;return!i.keys||i.keys.length===0||(this.jwks=i,this.jwks_cached_at=n,r=i.keys.find(o=>o.kid===e),!r)?null:r}async getClaims(e,t={}){try{let r=e;if(!r){const{data:h,error:f}=await this.getSession();if(f||!h.session)return this._returnResult({data:null,error:f});r=h.session.access_token}const{header:n,payload:i,signature:a,raw:{header:o,payload:c}}=rs(r);if(!t?.allowExpired)try{ol(i.exp)}catch(h){throw new gs(h instanceof Error?h.message:"JWT validation failed")}const l=!n.alg||n.alg.startsWith("HS")||!n.kid||!("crypto"in globalThis&&"subtle"in globalThis.crypto)?null:await this.fetchJwk(n.kid,t?.keys?{keys:t.keys}:t?.jwks);if(!l){const{error:h}=await this.getUser(r);if(h)throw h;return{data:{claims:i,header:n,signature:a},error:null}}const d=ll(n.alg),u=await crypto.subtle.importKey("jwk",l,d,!0,["verify"]);if(!await crypto.subtle.verify(d,u,a,Ho(`${o}.${c}`)))throw new gs("Invalid JWT signature");return{data:{claims:i,header:n,signature:a},error:null}}catch(r){if(L(r))return this._returnResult({data:null,error:r});throw r}}async signInWithPasskey(e){var t,r,n,i;try{if(!ys())return this._returnResult({data:null,error:new xe("Browser does not support WebAuthn",null)});const{data:a,error:o}=await this._startPasskeyAuthentication({options:{captchaToken:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}});if(o||!a)return this._returnResult({data:null,error:o});const c=un(a.options),l=(n=(r=e?.options)===null||r===void 0?void 0:r.signal)!==null&&n!==void 0?n:nr.createNewAbortSignal(),{data:d,error:u}=await yi({publicKey:c,signal:l,mediation:(i=e?.options)===null||i===void 0?void 0:i.mediation});if(u||!d)return this._returnResult({data:null,error:u??new xe("WebAuthn ceremony failed",null)});const p=pn(d);return this._verifyPasskeyAuthentication({challengeId:a.challenge_id,credential:p})}catch(a){if(L(a))return this._returnResult({data:null,error:a});throw a}}async registerPasskey(e){var t,r;try{if(!ys())return this._returnResult({data:null,error:new xe("Browser does not support WebAuthn",null)});const{data:n,error:i}=await this._startPasskeyRegistration();if(i||!n)return this._returnResult({data:null,error:i});const a=dn(n.options),o=(r=(t=e?.options)===null||t===void 0?void 0:t.signal)!==null&&r!==void 0?r:nr.createNewAbortSignal(),{data:c,error:l}=await bi({publicKey:a,signal:o});if(l||!c)return this._returnResult({data:null,error:l??new xe("WebAuthn ceremony failed",null)});const d=hn(c);return this._verifyPasskeyRegistration({challengeId:n.challenge_id,credential:d})}catch(n){if(L(n))return this._returnResult({data:null,error:n});throw n}}async _startPasskeyRegistration(){try{return await this._useSession(async e=>{const{data:{session:t},error:r}=e;if(r)return this._returnResult({data:null,error:r});if(!t)return this._returnResult({data:null,error:new ee});const{data:n,error:i}=await O(this.fetch,"POST",`${this.url}/passkeys/registration/options`,{headers:this.headers,jwt:t.access_token,body:{}});return i?this._returnResult({data:null,error:i}):this._returnResult({data:n,error:null})})}catch(e){if(L(e))return this._returnResult({data:null,error:e});throw e}}async _verifyPasskeyRegistration(e){try{return await this._useSession(async t=>{const{data:{session:r},error:n}=t;if(n)return this._returnResult({data:null,error:n});if(!r)return this._returnResult({data:null,error:new ee});const{data:i,error:a}=await O(this.fetch,"POST",`${this.url}/passkeys/registration/verify`,{headers:this.headers,jwt:r.access_token,body:{challenge_id:e.challengeId,credential:e.credential}});return a?this._returnResult({data:null,error:a}):this._returnResult({data:i,error:null})})}catch(t){if(L(t))return this._returnResult({data:null,error:t});throw t}}async _startPasskeyAuthentication(e){var t;try{const{data:r,error:n}=await O(this.fetch,"POST",`${this.url}/passkeys/authentication/options`,{headers:this.headers,body:{gotrue_meta_security:{captcha_token:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}}});return n?this._returnResult({data:null,error:n}):this._returnResult({data:r,error:null})}catch(r){if(L(r))return this._returnResult({data:null,error:r});throw r}}async _verifyPasskeyAuthentication(e){try{const{data:t,error:r}=await O(this.fetch,"POST",`${this.url}/passkeys/authentication/verify`,{headers:this.headers,body:{challenge_id:e.challengeId,credential:e.credential},xform:_e});return r?this._returnResult({data:null,error:r}):(t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers("SIGNED_IN",t.session)),this._returnResult({data:t,error:null}))}catch(t){if(L(t))return this._returnResult({data:null,error:t});throw t}}async _listPasskeys(){try{return await this._useSession(async e=>{const{data:{session:t},error:r}=e;if(r)return this._returnResult({data:null,error:r});if(!t)return this._returnResult({data:null,error:new ee});const{data:n,error:i}=await O(this.fetch,"GET",`${this.url}/passkeys`,{headers:this.headers,jwt:t.access_token,xform:a=>({data:a,error:null})});return i?this._returnResult({data:null,error:i}):this._returnResult({data:n,error:null})})}catch(e){if(L(e))return this._returnResult({data:null,error:e});throw e}}async _updatePasskey(e){try{return await this._useSession(async t=>{const{data:{session:r},error:n}=t;if(n)return this._returnResult({data:null,error:n});if(!r)return this._returnResult({data:null,error:new ee});const{data:i,error:a}=await O(this.fetch,"PATCH",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:r.access_token,body:{friendly_name:e.friendlyName}});return a?this._returnResult({data:null,error:a}):this._returnResult({data:i,error:null})})}catch(t){if(L(t))return this._returnResult({data:null,error:t});throw t}}async _deletePasskey(e){try{return await this._useSession(async t=>{const{data:{session:r},error:n}=t;if(n)return this._returnResult({data:null,error:n});if(!r)return this._returnResult({data:null,error:new ee});const{error:i}=await O(this.fetch,"DELETE",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:r.access_token,noResolveJson:!0});return i?this._returnResult({data:null,error:i}):this._returnResult({data:null,error:null})})}catch(t){if(L(t))return this._returnResult({data:null,error:t});throw t}}}Wt.nextInstanceID={};const Il=Wt,Ol="2.120.0";function Ht(s){"@babel/helpers - typeof";return Ht=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Ht(s)}function Cl(s,e){if(Ht(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var r=t.call(s,e);if(Ht(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function Pl(s){var e=Cl(s,"string");return Ht(e)=="symbol"?e:e+""}function jl(s,e,t){return(e=Pl(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function fn(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(s);e&&(r=r.filter(function(n){return Object.getOwnPropertyDescriptor(s,n).enumerable})),t.push.apply(t,r)}return t}function Q(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?fn(Object(t),!0).forEach(function(r){jl(s,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):fn(Object(t)).forEach(function(r){Object.defineProperty(s,r,Object.getOwnPropertyDescriptor(t,r))})}return s}function ht(s){return typeof s=="string"&&s.length>0?s:void 0}function ql(s){return typeof s.EdgeRuntime=="object"&&s.EdgeRuntime!==null?{platform:"edge-runtime",platformVersion:ht(s.SUPABASE_VERSION)}:typeof s.Netlify<"u"?{platform:"netlify-edge"}:{}}function Nl(s){var e;const t=s==null||(e=s.match(/\bElectron\/([\w.-]+)/))===null||e===void 0?void 0:e[1];return t?{framework:"electron",frameworkVersion:t}:{}}function Ml(s=globalThis){var e,t,r,n,i;const a=ht((e=s.navigator)===null||e===void 0?void 0:e.userAgent);if(a==="Cloudflare-Workers")return{platform:"cloudflare-workers"};if(typeof s.Deno<"u"){var o;return Q(Q({},ql(s)),{},{runtime:"deno",runtimeVersion:ht((o=s.Deno.version)===null||o===void 0?void 0:o.deno)})}if(typeof s.Bun<"u")return{runtime:"bun",runtimeVersion:ht(s.Bun.version)};if(typeof s.EdgeRuntime=="string")return{platform:"vercel-edge-runtime"};if(((t=s.navigator)===null||t===void 0?void 0:t.product)==="ReactNative")return{framework:"react-native"};if(typeof s.document<"u"||typeof s.WorkerGlobalScope<"u")return Q({platform:"browser"},Nl(a));const c=(r=s.process)===null||r===void 0?void 0:r.versions,l=ht(c?.electron);return Q({runtime:"node",runtimeVersion:(n=ht((i=s.process)===null||i===void 0?void 0:i.version))===null||n===void 0?void 0:n.replace(/^v/,"")},l?{framework:"electron",frameworkVersion:l}:{})}function Ul(s){return[["platform",s.platform],["platform-version",s.platformVersion],["runtime",s.runtime],["runtime-version",s.runtimeVersion],["framework",s.framework],["framework-version",s.frameworkVersion]].filter(([,e])=>e).map(([e,t])=>`${e}=${t}`)}const fr="X-Client-Info",Dl={[fr]:[`supabase-js/${Ol}`,...Ul(Ml())].join("; ")},Bl={headers:Dl},Fl={schema:"public"},Wl={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},Hl={},zl={enabled:!1,respectSamplingDecision:!0};function Vl(s){if(!s||typeof s!="string")return null;const e=s.split("-");if(e.length!==4)return null;const[t,r,n,i]=e;if(t.length!==2||r.length!==32||n.length!==16||i.length!==2)return null;const a=/^[0-9a-f]+$/i;return!a.test(t)||!a.test(r)||!a.test(n)||!a.test(i)||r==="00000000000000000000000000000000"||n==="0000000000000000"?null:{version:t,traceId:r,parentId:n,traceFlags:i,isSampled:(parseInt(i,16)&1)===1}}function Kl(s,e){if(!s||!e||e.length===0)return!1;let t;if(s instanceof URL)t=s;else try{t=new URL(s)}catch{return!1}for(const r of e)try{if(typeof r=="string"){if(Gl(t.hostname,r))return!0}else if(r instanceof RegExp){if(r.test(t.hostname))return!0}else if(typeof r=="function"&&r(t))return!0}catch{continue}return!1}function Gl(s,e){if(e===s)return!0;if(e.startsWith("*.")){const t=e.slice(2);if(s.endsWith(t)&&(s===t||s.endsWith("."+t)))return!0}return!1}function Jl(s){const e=[];try{const t=new URL(s);e.push(t.hostname)}catch{}return e.push("*.supabase.co","*.supabase.in"),e.push("localhost","127.0.0.1","[::1]"),e}const wi=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),Ql=()=>Headers,_i=s=>s.startsWith("sb_publishable_")||s.startsWith("sb_secret_"),Yl="sb_temp_",gn=new Set,Xl=s=>{var e,t;if(!s.startsWith("sb_")||_i(s)||s.startsWith(Yl))return;const r=(e=(t=s.match(/^sb_[a-zA-Z0-9]+_/))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:"unknown";gn.has(r)||(gn.add(r),console.warn("@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type."))},Us=(s,e,t,r,n,i)=>{const a=wi(r),o=Ql(),c=n?.enabled===!0,l=n?.respectSamplingDecision!==!1,d=c?Jl(e):null,u=!(i?.omitApiKeyAsBearer&&_i(s));return async(p,h)=>{const f=await t();let g=new o(h?.headers);if(g.has("apikey")||g.set("apikey",s),!g.has("Authorization")){const b=f??(u?s:null);b&&g.set("Authorization",`Bearer ${b}`)}if(d){const b=Zl(p,d,l);b&&(b.traceparent&&!g.has("traceparent")&&g.set("traceparent",b.traceparent),b.tracestate&&!g.has("tracestate")&&g.set("tracestate",b.tracestate),b.baggage&&!g.has("baggage")&&g.set("baggage",b.baggage))}return a(p,Q(Q({},h),{},{headers:g}))}};let vn=!1,bn=!1;function Zl(s,e,t){const r=Ki();if(!r)return vn||(vn=!0,console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")),null;if(!Kl(typeof s=="string"||s instanceof URL?s:s.url,e))return null;const n=r();if(!n||!n.traceparent){var i;if(!(n==null||(i=n.carrierKeys)===null||i===void 0)&&i.length&&!bn){bn=!0;const a=n.carrierKeys.includes("sentry-trace")?" Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it.":" Configure your tracing SDK to emit W3C trace context on outgoing requests.";console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${n.carrierKeys.join(", ")}] and no W3C traceparent header, so trace headers will not be attached.`+a)}return null}if(t){const a=Vl(n.traceparent);if(a&&!a.isSampled)return{traceparent:n.traceparent}}return n}function yn(s){return typeof s=="boolean"?{enabled:s}:s}function ec(s){return s.endsWith("/")?s:s+"/"}let wn=!1;function tc(s){wn||typeof s!="object"||s===null||!("schema"in s)||s.schema===void 0||(wn=!0,console.warn(`@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`))}const Ds=s=>s.toLowerCase()===fr.toLowerCase(),sc=new Set(["platform","platform-version","platform-architecture","runtime","runtime-version","framework","framework-version","features"]);function rc(s){return s.replace(/[^\x20-\x7e]|[;%]/gu,e=>Array.from(new TextEncoder().encode(e),t=>"%"+t.toString(16).toUpperCase().padStart(2,"0")).join(""))}function nc(s){const e=new Set;for(const t of s.split(";").slice(1)){const r=t.split("=")[0].trim().toLowerCase();r&&e.add(r)}return e}function ic(s,e,t){var r,n;const i=Object.entries(t);if(i.length===0)return s;const a=Object.keys(e??{}).reverse().find(Ds),o=Object.keys(s).reverse().find(Ds);let c=String((r=(n=a!==void 0?e?.[a]:void 0)!==null&&n!==void 0?n:o!==void 0?s[o]:void 0)!==null&&r!==void 0?r:"");const l=nc(c);for(const[u,p]of i){if(!/^[A-Za-z0-9_-]+$/.test(u))throw new Error(`Invalid global.clientInfo key "${u}": expected only letters, numbers, underscores or hyphens.`);if(sc.has(u.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${u}": this parameter is reserved by the SDK.`);if(l.has(u.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${u}": the X-Client-Info header already has this parameter.`);if(typeof p!="string"||p.trim()==="")throw new Error(`Invalid global.clientInfo value for "${u}": must be a non-empty string.`);l.add(u.toLowerCase()),c+=`; ${u}=${rc(p.trim())}`}const d={};for(const[u,p]of Object.entries(s))Ds(u)||(d[u]=p);return d[fr]=c,d}function ac(s,e){var t,r,n,i,a,o,c;const{db:l,auth:d,realtime:u,global:p}=s,{db:h,auth:f,realtime:g,global:b}=e,w=yn(s.tracePropagation),y=yn(e.tracePropagation),_={db:Q(Q({},h),l),auth:Q(Q({},f),d),realtime:Q(Q({},g),u),storage:{},global:Q(Q(Q({},b),p),{},{headers:ic(Q(Q({},(t=b?.headers)!==null&&t!==void 0?t:{}),(r=p?.headers)!==null&&r!==void 0?r:{}),p?.headers,(n=p?.clientInfo)!==null&&n!==void 0?n:{})}),tracePropagation:{enabled:(i=(a=w?.enabled)!==null&&a!==void 0?a:y?.enabled)!==null&&i!==void 0?i:!1,respectSamplingDecision:(o=(c=w?.respectSamplingDecision)!==null&&c!==void 0?c:y?.respectSamplingDecision)!==null&&o!==void 0?o:!0},accessToken:async()=>""};return s.accessToken?_.accessToken=s.accessToken:delete _.accessToken,_}function oc(s){const e=s?.trim();if(!e)throw new Error("supabaseUrl is required.");if(!e.match(/^https?:\/\//i))throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");try{return new URL(ec(e))}catch{throw Error("Invalid supabaseUrl: Provided URL is malformed.")}}var lc=class extends Il{constructor(s){super(s)}},cc=class{constructor(s,e,t){var r,n;this.supabaseUrl=s,this.supabaseKey=e;const i=oc(s);if(!e)throw new Error("supabaseKey is required.");Xl(e),tc(t),this.realtimeUrl=new URL("realtime/v1",i),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace("http","ws"),this.authUrl=new URL("auth/v1",i),this.storageUrl=new URL("storage/v1",i),this.functionsUrl=new URL("functions/v1",i);const a=`sb-${i.hostname.split(".")[0]}-auth-token`,o={db:Fl,realtime:Hl,auth:Q(Q({},Wl),{},{storageKey:a}),global:Bl,tracePropagation:zl},c=ac(t??{},o);if(this.settings=c,this.storageKey=(r=c.auth.storageKey)!==null&&r!==void 0?r:"",this.headers=(n=c.global.headers)!==null&&n!==void 0?n:{},c.accessToken)this.accessToken=c.accessToken,this.auth=new Proxy({},{get:(d,u)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(u)} is not possible`)}});else{var l;this.auth=this._initSupabaseAuthClient((l=c.auth)!==null&&l!==void 0?l:{},this.headers,c.global.fetch)}this.fetch=Us(e,s,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation),this.functionsFetch=Us(e,s,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation,{omitApiKeyAsBearer:!0}),this.realtime=this._initRealtimeClient(Q({headers:this.headers,accessToken:this._getAccessToken.bind(this),fetch:this.fetch},c.realtime)),this.accessToken&&Promise.resolve(this.accessToken()).then(d=>this.realtime.setAuth(d)).catch(d=>console.warn("Failed to set initial Realtime auth token:",d)),this.rest=new la(new URL("rest/v1",i).href,{headers:this.headers,schema:c.db.schema,fetch:wi(c.global.fetch),wrapFetch:d=>Us(e,s,this._getSessionToken.bind(this),d,c.tracePropagation),timeout:c.db.timeout,urlLengthLimit:c.db.urlLengthLimit,retry:c.db.retry}),this.storage=new Lo(this.storageUrl.href,this.headers,this.fetch,t?.storage),c.accessToken||this._listenForAuthEvents()}get functions(){return new Yi(this.functionsUrl.href,{headers:this.headers,customFetch:this.functionsFetch})}from(s,e){return this.rest.from(s,e)}schema(s){return this.rest.schema(s)}getOpenApiSpec(){return this.rest.getOpenApiSpec()}rpc(s,e={},t={head:!1,get:!1,count:void 0}){return this.rest.rpc(s,e,t)}channel(s,e={config:{}}){return this.realtime.channel(s,e)}getChannels(){return this.realtime.getChannels()}removeChannel(s){return this.realtime.removeChannel(s)}removeAllChannels(){return this.realtime.removeAllChannels()}async _getSessionToken(){var s=this,e,t;if(s.accessToken)return await s.accessToken();const{data:r}=await s.auth.getSession();return(e=(t=r.session)===null||t===void 0?void 0:t.access_token)!==null&&e!==void 0?e:null}async _getAccessToken(){var s=this,e;return(e=await s._getSessionToken())!==null&&e!==void 0?e:s.supabaseKey}_initSupabaseAuthClient({autoRefreshToken:s,persistSession:e,detectSessionInUrl:t,storage:r,userStorage:n,storageKey:i,flowType:a,lock:o,debug:c,throwOnError:l,experimental:d,lockAcquireTimeout:u,skipAutoInitialize:p},h,f){const g={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new lc({url:this.authUrl.href,headers:Q(Q({},g),h),storageKey:i,autoRefreshToken:s,persistSession:e,detectSessionInUrl:t,storage:r,userStorage:n,flowType:a,lock:o,debug:c,throwOnError:l,experimental:d,fetch:f,lockAcquireTimeout:u,skipAutoInitialize:p,hasCustomAuthorizationHeader:Object.keys(this.headers).some(b=>b.toLowerCase()==="authorization")})}_initRealtimeClient(s){return new Ya(this.realtimeUrl.href,Q(Q({},s),{},{params:Q(Q({},{apikey:this.supabaseKey}),s?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((s,e)=>{this._handleTokenChanged(s,"CLIENT",e?.access_token)})}_handleTokenChanged(s,e,t){(s==="TOKEN_REFRESHED"||s==="SIGNED_IN"||s==="INITIAL_SESSION")&&this.changedAccessToken!==t?(this.changedAccessToken=t,this.realtime.setAuth(t)):s==="SIGNED_OUT"&&(this.realtime.setAuth(),e=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}};const dc=(s,e,t)=>new cc(s,e,t);function uc(){if(typeof window<"u"||globalThis.Deno!==void 0)return!1;const s=globalThis.process;if(!s)return!1;const e=s.version;if(e==null)return!1;const t=e.match(/^v(\d+)\./);return t?parseInt(t[1],10)<=20:!1}uc()&&console.warn("⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715");const hc="https://wrfqqbksykeqsmexlreu.supabase.co",pc="sb_publishable_Qdvvyhek-iHoazDX_Li70w_KSagT6gN",k=dc(hc,pc,{auth:{flowType:"pkce",persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0}}),mc="arabic_room_cache_v1",_t="lessons";function ki(){return new Promise((s,e)=>{const t=indexedDB.open(mc,1);t.onupgradeneeded=()=>{const r=t.result;r.objectStoreNames.contains(_t)||r.createObjectStore(_t,{keyPath:"key"})},t.onsuccess=()=>s(t.result),t.onerror=()=>e(t.error)})}async function fc(s,e,t="ru"){try{const r=await ki();return await new Promise(n=>{const a=r.transaction(_t,"readonly").objectStore(_t).get(`lesson:${s}:${t}`);a.onsuccess=()=>{const o=a.result;n(o&&o.version===e?o.bundle:null)},a.onerror=()=>n(null)})}catch{return null}}async function gc(s,e="ru"){try{const t=await ki();await new Promise(r=>{const n=t.transaction(_t,"readwrite"),i={key:`lesson:${s.lesson.id}:${e}`,version:s.lesson.content_version,savedAt:Date.now(),bundle:s};n.objectStore(_t).put(i),n.oncomplete=()=>r(),n.onerror=()=>r()})}catch{}}const $i="arabic_room_lesson_progress_v1";function Es(){try{const s=localStorage.getItem($i);return s?JSON.parse(s):{}}catch{return{}}}function Si(s){const e=new Map;for(const t of s)t.text&&e.set(`${t.entity_type}:${t.entity_id}:${t.field}`,t.text);return(t,r,n="text")=>e.get(`${t}:${String(r)}:${n}`)??null}async function gr(s="ru"){const[e,t,r,n,i,a,o]=await Promise.all([k.from("levels").select("*").order("sort").order("number"),k.from("modules").select("*").order("sort").order("number"),k.from("chapters").select("*").order("sort").order("number"),k.from("lessons").select("*").order("sort").order("number"),k.from("characters").select("*").order("id"),k.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),s!=="ru"?k.from("translations").select("entity_type, entity_id, field, text").eq("lang",s).eq("status","published").in("entity_type",["level","module","chapter","lesson"]):Promise.resolve({data:null})]);if(e.error)throw e.error;let c=(e.data??[]).filter(w=>w.status==="published");const l=new Set(c.map(w=>w.id));let d=(t.data??[]).filter(w=>w.status==="published"&&l.has(w.level_id));const u=new Set(d.map(w=>w.id));let p=(r.data??[]).filter(w=>w.status==="published"&&u.has(w.module_id));const h=new Set(p.map(w=>w.id));let f=(n.data??[]).filter(w=>w.status==="published"&&h.has(w.chapter_id));if(s!=="ru"&&o.data?.length){const w=Si(o.data);c=c.map(y=>({...y,title:w("level",y.id,"title")??w("level",y.id,"text")??y.title,description:w("level",y.id,"description")??y.description})),d=d.map(y=>({...y,title:w("module",y.id,"title")??w("module",y.id,"text")??y.title,description:w("module",y.id,"description")??y.description})),p=p.map(y=>({...y,title:w("chapter",y.id,"title")??w("chapter",y.id,"text")??y.title,theme:w("chapter",y.id,"theme")??y.theme})),f=f.map(y=>({...y,title:w("lesson",y.id,"title")??w("lesson",y.id,"text")??y.title,summary:w("lesson",y.id,"summary")??y.summary}))}const g=new Set(f.map(w=>w.id)),b=(a.data??[]).filter(w=>g.has(w.lesson_id));return{levels:c,modules:d,chapters:p,lessons:f,characters:i.data??[],lessonWordLinks:b}}async function vr(s,e=!1,t="ru"){if(!e&&t==="ru"){const $=await fc(s.id,s.content_version,t);if($)return $}const[r,n,i,a,o,c]=await Promise.all([k.from("lesson_sections").select("*").eq("lesson_id",s.id).order("sort"),k.from("dialog_lines").select("*").eq("lesson_id",s.id).order("sort"),k.from("lesson_words").select("is_new, context_note, sort, words(*)").eq("lesson_id",s.id).order("sort"),k.from("grammar_blocks").select("*").eq("lesson_id",s.id).order("sort"),k.from("exercises").select("*").eq("lesson_id",s.id).order("sort"),k.from("content_source_links").select("source_id, islamic_sources(*)").eq("lesson_id",s.id)]),l=i.data??[],d=l.map($=>$.words?.id).filter($=>typeof $=="number");let u=new Map;if(d.length>0){const $=await k.from("word_examples").select("*").in("word_id",d).order("sort");for(const x of $.data??[]){const T=u.get(x.word_id)??[];T.push(x),u.set(x.word_id,T)}}const p=l.filter($=>$.words!==null).map($=>({...$.words,is_new:$.is_new,context_note:$.context_note,examples:u.get($.words.id)??[]})),h=c.data??[],f=new Map;for(const $ of h)$.islamic_sources&&f.set($.islamic_sources.id,$.islamic_sources);let g=r.data??[],b=n.data??[],w=a.data??[],y=o.data??[],_=[...f.values()],S=p;if(t!=="ru"){const{data:$}=await k.from("translations").select("entity_type, entity_id, field, text").eq("lang",t).eq("status","published").in("entity_type",["section","dialog_line","word","word_example","grammar_block","exercise","islamic_source"]);if($?.length){const x=Si($);g=g.map(T=>({...T,title:x("section",T.id,"title")??x("section",T.id,"text")??T.title})),b=b.map(T=>({...T,ru:x("dialog_line",T.id,"text")??x("dialog_line",T.id,"ru")??T.ru})),S=S.map(T=>({...T,ru:x("word",T.id,"text")??x("word",T.id,"ru")??T.ru,grammar_notes:x("word",T.id,"grammar_notes")??T.grammar_notes,examples:T.examples.map(C=>({...C,ru:x("word_example",C.id,"text")??x("word_example",C.id,"ru")??C.ru}))})),w=w.map(T=>({...T,title:x("grammar_block",T.id,"title")??T.title,explanation_md:x("grammar_block",T.id,"text")??x("grammar_block",T.id,"explanation_md")??T.explanation_md})),y=y.map(T=>({...T,prompt_ru:x("exercise",T.id,"prompt_ru")??x("exercise",T.id,"text")??T.prompt_ru,explanation:x("exercise",T.id,"explanation")??T.explanation})),_=_.map(T=>({...T,title:x("islamic_source",T.id,"title")??T.title,ru_translation:x("islamic_source",T.id,"text")??x("islamic_source",T.id,"ru_translation")??T.ru_translation}))}}const E={lesson:s,sections:g,lines:b,words:S,grammar:w,exercises:y,sources:_};return t==="ru"&&await gc(E,t),E}async function vc(s,e,t,r){const n=Es(),i=n[e],a={best_score:Math.max(i?.best_score??0,t),golden:!!(i?.golden||t>=90),attempts:(i?.attempts??0)+1,updated_at:new Date().toISOString()};n[e]=a;try{localStorage.setItem($i,JSON.stringify(n))}catch{}return s&&await k.from("lesson_progress").upsert({student_id:s,lesson_id:e,progress_pct:a.golden?100:Math.max(60,a.best_score),best_score:a.best_score,golden:a.golden,attempts:a.attempts,last_mistakes:r,completed_at:a.best_score>=75?new Date().toISOString():null,updated_at:new Date().toISOString()}),a}class bc{current=null;stopTimer=null;sequenceToken=0;studioRate=1;fallbackTtsRate=.9;stop(){this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.current&&(this.current.pause(),this.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel()}async speakArabic(e,t="m",r,n=!0){this.stop();const i=this.sequenceToken;return this.playSingleInternal(e,t,r,i,n)}playSingleInternal(e,t,r,n,i=!0){return n!==this.sequenceToken?Promise.resolve():r?new Promise(a=>{const o=new Audio(r);o.playbackRate=this.studioRate,this.current=o,o.onended=()=>a(),o.onerror=()=>{i?this.speakWithBrowserTts(e,t).then(a):a()},o.play().catch(()=>{i?this.speakWithBrowserTts(e,t).then(a):a()})}):i?this.speakWithBrowserTts(e,t):Promise.resolve()}speakWithBrowserTts(e,t){return!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(r=>{window.speechSynthesis.cancel();const n=e.replace(/___/g," ").trim(),i=new SpeechSynthesisUtterance(n);i.lang="ar-SA",i.rate=this.fallbackTtsRate,i.pitch=t==="f"?1.08:.98;const o=window.speechSynthesis.getVoices().filter(c=>c.lang.toLowerCase().startsWith("ar"));o.length>0&&(i.voice=o[0]),i.onend=()=>r(),i.onerror=()=>r(),window.speechSynthesis.speak(i)})}async playDialogSequence(e,t){this.stop();const r=this.sequenceToken;for(const n of e){if(r!==this.sequenceToken||(t(n.id),await this.playSingleInternal(n.ar_vocalized,n.voice,n.audio_url,r,!0),r!==this.sequenceToken))break;await new Promise(i=>window.setTimeout(i,300))}r===this.sequenceToken&&t(null)}}const B=new bc,Rt=[{code:"ru",label:"Русский",native:"Русский"},{code:"uz",label:"Узбекский (лат.)",native:"Oʻzbek"},{code:"uz-Cyrl",label:"Узбекский (кир.)",native:"Ўзбек"},{code:"tt",label:"Татарский",native:"Татарча"},{code:"tg",label:"Таджикский",native:"Тоҷикӣ"}],_n={ru:{nav_home:"Главная",nav_study:"Обучение",nav_study_mobile:"Учёба",nav_practice:"Практика",nav_exams:"Экзамены",nav_exams_mobile:"Экзамен",nav_profile:"Профиль",nav_program:"Программа и уроки",nav_words:"Слова и норма дня",nav_skills:"5 Навыков",nav_live_teacher:"Видеокласс",nav_live_student:"Эфир",nav_cabinet:"Личный кабинет",nav_teacher:"Преподаватель",nav_admin:"Администрирование",sign_in:"Войти",settings:"Настройки"},uz:{nav_home:"Asosiy",nav_study:"Taʼlim",nav_study_mobile:"Taʼlim",nav_practice:"Mashq",nav_exams:"Imtihonlar",nav_exams_mobile:"Imtihon",nav_profile:"Profil",nav_program:"Dastur va darslar",nav_words:"Soʻzlar va kunlik meʼyor",nav_skills:"5 Koʻnikma",nav_live_teacher:"Videosinf",nav_live_student:"Efir",nav_cabinet:"Shaxsiy kabinet",nav_teacher:"Ustoz",nav_admin:"Boshqaruv",sign_in:"Kirish",settings:"Sozlamalar"},"uz-Cyrl":{nav_home:"Асосий",nav_study:"Таълим",nav_study_mobile:"Таълим",nav_practice:"Машқ",nav_exams:"Имтиҳонлар",nav_exams_mobile:"Имтиҳон",nav_profile:"Профил",nav_program:"Дастур ва дарслар",nav_words:"Сўзлар ва кунлик меъёр",nav_skills:"5 Кўникма",nav_live_teacher:"Видеосинф",nav_live_student:"Эфир",nav_cabinet:"Шахсий кабинет",nav_teacher:"Устоз",nav_admin:"Бошқарув",sign_in:"Кириш",settings:"Созламалар"},tt:{nav_home:"Баш бит",nav_study:"Уку",nav_study_mobile:"Уку",nav_practice:"Күнекмә",nav_exams:"Имтиханнар",nav_exams_mobile:"Имтихан",nav_profile:"Профиль",nav_program:"Программа һәм дәресләр",nav_words:"Сүзләр һәм көнлек норма",nav_skills:"5 Күнекмә",nav_live_teacher:"Видеосыйныф",nav_live_student:"Эфир",nav_cabinet:"Шәхси кабинет",nav_teacher:"Укытучы",nav_admin:"Идарә",sign_in:"Керү",settings:"Көйләүләр"},tg:{nav_home:"Асосӣ",nav_study:"Омӯзиш",nav_study_mobile:"Омӯзиш",nav_practice:"Машқ",nav_exams:"Имтиҳонҳо",nav_exams_mobile:"Имтиҳон",nav_profile:"Профил",nav_program:"Барнома ва дарсҳо",nav_words:"Калимаҳо ва меъёри рӯз",nav_skills:"5 Малака",nav_live_teacher:"Видеосинф",nav_live_student:"Эфир",nav_cabinet:"Утоқи шахсӣ",nav_teacher:"Омӯзгор",nav_admin:"Идоракунӣ",sign_in:"Воридшавӣ",settings:"Танзимот"}};function Z(s,e){const t=Rt.some(r=>r.code===s)?s:"ru";return _n[t][e]||_n.ru[e]}const yc=/[\u064B-\u065F\u0670\u0640]/g,wc=/([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;function xi(s){return(s||"").replace(yc,"")}function G(s,e="full"){return s?e==="plain"?xi(s):e==="endings"?s.replace(wc,""):s:""}function lt(s){return xi(s).replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g," ").replace(/\s+/g," ").trim()}function Ei(s){return String(s).replace(/\d/g,e=>"٠١٢٣٤٥٦٧٨٩"[Number(e)]||e)}function m(s){return String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]||e)}function _c(s){return m(s).replace(/\\n/g,`
`).split(/\n{2,}/).map(e=>`<p>${e.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br/>")}</p>`).join("")}function br(s){return s?{noun:"сущ.",verb:"глагол",adj:"прил.",pronoun:"мест.",preposition:"предлог",particle:"частица",numeral:"числ.",phrase:"выражение",letter:"буква"}[s]||s:""}const kn='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',$n='<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',Y='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';class Ti{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=t=>{t.data&&t.data.size>0&&this.chunks.push(t.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,t)=>{const r=this.mediaRecorder;if(!r){t(new Error("Запись не была запущена"));return}r.onstop=async()=>{const n=r.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const i=new Blob(this.chunks,{type:n}),a=await kc(i,24e3),o=URL.createObjectURL(a.blob);e({blob:a.blob,url:o,durationSec:a.durationSec})}catch(i){t(i)}},r.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function kc(s,e){const t=await s.arrayBuffer(),r=window.AudioContext||window.webkitAudioContext,n=new r;try{const i=await n.decodeAudioData(t.slice(0)),a=i.getChannelData(0),o=i.numberOfChannels>1?i.getChannelData(1):null,c=new Float32Array(i.length);for(let S=0;S<i.length;S++)c[S]=o?(a[S]+o[S])*.5:a[S];const l=i.sampleRate/e,d=Math.max(1,Math.round(c.length/l)),u=new Float32Array(d);for(let S=0;S<d;S++){const E=Math.min(c.length-1,Math.floor(S*l));u[S]=c[E]}const p=.012,h=Math.round(e*.08);let f=0,g=u.length-1;for(;f<g&&Math.abs(u[f])<p;)f++;for(;g>f&&Math.abs(u[g])<p;)g--;f=Math.max(0,f-h),g=Math.min(u.length-1,g+h);const b=g>f+400?u.subarray(f,g+1):u;let w=0;for(let S=0;S<b.length;S++){const E=Math.abs(b[S]);E>w&&(w=E)}const y=w>.02?Math.min(3.2,.89/w):1,_=$c(b,e,y);return{blob:new Blob([_],{type:"audio/wav"}),durationSec:Number((b.length/e).toFixed(2))}}finally{await n.close().catch(()=>{})}}function $c(s,e,t){const r=s.length*2,n=new ArrayBuffer(44+r),i=new DataView(n),a=(c,l)=>{for(let d=0;d<l.length;d++)i.setUint8(c+d,l.charCodeAt(d))};a(0,"RIFF"),i.setUint32(4,36+r,!0),a(8,"WAVE"),a(12,"fmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,1,!0),i.setUint32(24,e,!0),i.setUint32(28,e*2,!0),i.setUint16(32,2,!0),i.setUint16(34,16,!0),a(36,"data"),i.setUint32(40,r,!0);let o=44;for(let c=0;c<s.length;c++){const l=Math.max(-1,Math.min(1,s[c]*t));i.setInt16(o,l<0?l*32768:l*32767,!0),o+=2}return n}const Bs=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],Sn={3:8,5:12,7:15,10:20},cs=20,_s={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function Qe(s,e){const t=Math.abs(s)%10,r=Math.abs(s)%100;return t===1&&r!==11?e[0]:t>=2&&t<=4&&(r<10||r>=20)?e[1]:e[2]}function Sc(s){if(s<=0)return"0 дней";const e=Math.round(s/30);return s<60?`${s} ${Qe(s,["день","дня","дней"])}`:e<24?`${e} мес.`:`${(e/12).toFixed(1).replace(".",",")} года`}function yr(s="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:s})}catch{return new Date().toISOString().slice(0,10)}}const Ai="arabic_room_fav_words_v1";function wr(){try{const s=localStorage.getItem(Ai);return s?new Set(JSON.parse(s)):new Set}catch{return new Set}}function Li(s){try{localStorage.setItem(Ai,JSON.stringify([...s]))}catch{}}async function Ri(s,e,t){const r=!t,n=wr();return r?n.add(e):n.delete(e),Li(n),s&&(r?await k.from("favorite_words").upsert({student_id:s,word_id:e}):await k.from("favorite_words").delete().eq("student_id",s).eq("word_id",e)),r}async function xn(s,e="Europe/Moscow",t=null){const r=yr(e),[n,i,a,o,c,l]=await Promise.all([k.from("words").select("*").eq("status","published").order("id"),k.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),k.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number"),k.from("chapters").select("id, module_id").eq("status","published"),k.from("modules").select("id, level_id").eq("status","published"),k.from("levels").select("id").eq("status","published")]);if(n.error)throw n.error;const d=new Map((n.data??[]).map(I=>[I.id,I])),u=new Set((l.data??[]).map(I=>I.id)),p=new Set((c.data??[]).filter(I=>u.has(I.level_id)).map(I=>I.id)),h=new Set((o.data??[]).filter(I=>p.has(I.module_id)).map(I=>I.id)),f=(a.data??[]).filter(I=>h.has(I.chapter_id)),g=new Set(f.map(I=>I.id)),b=[],w=new Set,y=new Map;f.forEach((I,H)=>y.set(I.id,H));const S=(i.data??[]).filter(I=>g.has(I.lesson_id)).sort((I,H)=>(y.get(I.lesson_id)??9999)-(y.get(H.lesson_id)??9999)||I.sort-H.sort);for(const I of S){const H=d.get(I.word_id);H&&!w.has(H.id)&&(w.add(H.id),b.push(H))}const E=b.length,$=_r();if(!s){const I=new Map;for(const te of $)I.set(te,{student_id:"guest",word_id:te,stage:1,known:!1,mistakes:0,lapses:0,interval_days:1,first_seen:r,next_review:null,last_rating:2,learned_at:r,updated_at:r});return{words:t?b.filter(te=>t.has(te.id)||$.has(te.id)):b,totalProgramWords:E,progressMap:I,favorites:wr(),todayStr:r,todayLog:null,todayTraining:null,history:[]}}const[x,T,C,M,F]=await Promise.all([k.from("word_progress").select("*").eq("student_id",s),k.from("favorite_words").select("word_id").eq("student_id",s),k.from("daily_log").select("*").eq("student_id",s).eq("day",r).maybeSingle(),k.from("training_log").select("*").eq("student_id",s).eq("day",r).maybeSingle(),k.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",s).order("reviewed_at",{ascending:!1}).limit(40)]),W=new Map((x.data??[]).map(I=>[I.word_id,I])),R=new Set((T.data??[]).map(I=>I.word_id));return Li(R),{words:t?b.filter(I=>{if(t.has(I.id))return!0;const H=W.get(I.id);return!!(H&&(H.stage>0||H.known))}):b,totalProgramWords:E,progressMap:W,favorites:R,todayStr:r,todayLog:C.data??null,todayTraining:M.data??null,history:F.data??[]}}function En(s){return!!(s&&(s.stage>0||s.known))}function ks(s){return!!(s&&(s.stage>=3||s.known))}function xc(s){return!!(s&&s.stage>=3)}function ir(s){return!!(s&&s.stage>0&&(s.mistakes>=2||s.lapses>=1))}function It(s,e,t,r=999){return s.filter(n=>{const i=e.get(n.id);return!!(i&&i.stage>0&&i.next_review&&i.next_review<=t)}).sort((n,i)=>{const a=e.get(n.id),o=e.get(i.id),c=(a.next_review||"").localeCompare(o.next_review||"");return c!==0?c:(o.mistakes||0)-(a.mistakes||0)}).slice(0,r)}function ds(s,e,t,r=[]){const n=new Set(r),i=new Set;for(const o of s)En(e.get(o.id))&&i.add(`${o.ar_plain}|${o.ru}`);const a=[];for(const o of s){if(a.length>=t)break;if(n.has(o.id)||En(e.get(o.id)))continue;const c=`${o.ar_plain}|${o.ru}`;i.has(c)||(i.add(c),a.push(o))}return a}function Fs(s,e){return ds(s,e,99999).length}function Tn(s,e){return e>cs?Math.max(3,Math.ceil(s/2)):s}function ar(s,e){const t=[];return s.length>0&&t.push("intro","speak","practice"),e.length>0&&t.push("review"),s.length>0&&t.push("final"),t}function An(s){const{words:e,progressMap:t,todayStr:r,todayLog:n}=s,i=new Set(n?.review_ids??[]),a=[],o=new Set,c=d=>{a.length>=10||o.has(d.id)||(o.add(d.id),a.push(d))},l=!!n?.completed_at;for(const d of e){const u=t.get(d.id);if(!u||u.stage<=0||u.first_seen!==r)continue;const p=u.learned_at?Date.now()-Date.parse(u.learned_at):0;(l||p>=4*3600*1e3)&&c(d)}for(const d of It(e,t,r,30))i.has(d.id)||c(d);for(const d of e)ir(t.get(d.id))&&c(d);for(const d of e)s.favorites.has(d.id)&&(t.get(d.id)?.stage??0)>0&&c(d);return a}async function Ec(s){const{error:e}=await k.rpc("set_daily_goal",{g:s});if(e)throw e}async function Tc(s,e){const{data:t,error:r}=await k.rpc("start_day",{p_new:s,p_review:e});if(r)throw r;return t}async function Ac(s){const{data:e,error:t}=await k.rpc("day_step",{p_step:s});if(t)throw t;return e}async function Lc(s){const{error:e}=await k.rpc("mark_word_known",{p_word_id:s});if(e)throw e}async function Ws(s){if(!s.length)return;const{error:e}=await k.rpc("record_words",{items:s});if(e)throw e}async function Rc(s){const{data:e,error:t}=await k.rpc("complete_day",{p_accuracy:s});if(t)throw t;return e}async function Ic(s,e){const{data:t,error:r}=await k.rpc("complete_training",{p_words:s,p_accuracy:e});if(r)throw r;return t}function Ye(s){const e=[...s];for(let t=e.length-1;t>0;t--){const r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}function Oc(s,e,t){const r=t==="ar"?s.ar_vocalized:s.ru,n=Ye(e.filter(o=>o.id!==s.id).map(o=>t==="ar"?o.ar_vocalized:o.ru).filter(o=>o&&o!==r)),i=[];for(const o of n)if(i.includes(o)||i.push(o),i.length>=3)break;const a=Ye([r,...i]);return{options:a,correctIdx:a.indexOf(r)}}function Et(s,e,t){const r=s==="listen"&&!e.audio_url?"ar2ru":s,{options:n,correctIdx:i}=Oc(e,t,r==="ru2ar"?"ar":"ru");return{kind:r,word:e,options:n,correctIdx:i}}class Cc{recorder=new Ti;clip=null;openDailyNorm(e){this.close();const t=this.createBackdrop(),r=new Map(e.allWords.map(h=>[h.id,h]));let n={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},i=n.accuracy??null;const a=h=>h.map(f=>r.get(f)).filter(f=>!!f),o=()=>{const h=ar(n.new_ids,n.review_ids),f=h.find(w=>!n.steps[w]);if(!f){p();return}const g=h.indexOf(f)+1,b=h.length;if(f==="intro")d("intro",g,b);else if(f==="speak")d("speak",g,b);else if(f==="practice"){const w=a(n.new_ids),y=Ye(w).map((S,E)=>Et(E%2===0?"listen":"ar2ru",S,e.allWords)),_=Ye(w).map(S=>Et("ru2ar",S,e.allWords));y.length>1&&_[0]?.word.id===y[y.length-1]?.word.id&&_.push(_.shift()),u("practice",[...y,..._],g,b,!1)}else if(f==="review"){const w=a(n.review_ids),y=["ar2ru","ru2ar","listen"],_=Ye(w).map((S,E)=>Et(y[E%3],S,e.allWords));u("review",_,g,b,!0)}else{const w=a(n.new_ids),y=Ye(w).map(_=>Et("ru2ar",_,e.allWords));u("final",y,g,b,!1)}},c=async h=>{e.extraMode?n.steps[h]=!0:n=await Ac(h)},l=(h,f,g)=>`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${Math.round((h-1)/Math.max(1,f)*100)}%"></i></div>
          <span class="small muted" style="font-weight:700">${h}/${f} · ${m(g)}</span>
        </div>
      `,d=(h,f,g)=>{let b=0;const w=()=>{const y=a(n.new_ids);if(b>=y.length){c(h).then(o);return}const _=y[b];this.clearClip(),t.innerHTML=`
          <div class="card srs-modal">
            ${l(f,g,_s[h])}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${h==="intro"?"Новое слово":"Произношение: слово"} ${b+1} из ${y.length}
            </div>

            <div class="ar srs-big-word">${m(G(_.ar_vocalized,e.harakatMode))}</div>
            ${_.transcription?`<div class="small muted" style="text-align:center">[${m(_.transcription)}]</div>`:""}
            <div class="srs-word-ru">${m(_.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="Прослушать">
                ${Y}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${_.root?`<span class="small muted">Корень: <b class="ar" style="font-size:18px">${m(_.root)}</b></span>`:""}
              ${_.plural_ar?`<span class="small muted">Мн. ч.: <b class="ar" style="font-size:18px">${m(G(_.plural_ar,e.harakatMode))}</b></span>`:""}
            </div>

            ${h==="speak"?`
              <div class="speak-box" style="margin-bottom:14px">
                <p class="small muted" style="margin:0 0 10px">
                  Послушайте образец и повторите вслух 2 раза. Запишите свой голос для самопроверки — запись остаётся только на вашем устройстве.
                </p>
                <button type="button" class="btn outline sm" id="srs-rec-btn">🎙 Записать себя</button>
                <div id="srs-rec-slot" style="margin-top:10px"></div>
              </div>
            `:""}

            <div class="list-stack" style="margin-top:14px">
              <button type="button" class="btn" id="srs-card-next" style="width:100%">
                ${b+1<y.length?h==="intro"?"Дальше →":"Получилось, дальше →":h==="intro"?"К произношению →":"К практике →"}
              </button>
              ${h==="intro"&&!e.extraMode&&y.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       Уже знаю это слово (не повторять)
                     </button>`:""}
            </div>
          </div>
        `,t.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),t.querySelector("#srs-say-word")?.addEventListener("click",()=>{B.speakArabic(_.ar_vocalized,"m",_.audio_url)}),h==="intro"&&B.speakArabic(_.ar_vocalized,"m",_.audio_url);const S=t.querySelector("#srs-rec-btn");S?.addEventListener("click",async()=>{if(this.recorder.isRecording){S.disabled=!0,S.textContent="Обработка…";try{this.clip=await this.recorder.stop();const E=t.querySelector("#srs-rec-slot");E&&this.clip&&(E.innerHTML=`<audio controls autoplay src="${m(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}S.disabled=!1,S.textContent="🎙 Записать ещё раз";return}try{B.stop(),await this.recorder.start(),S.textContent="■ Остановить запись"}catch{S.textContent="Нет доступа к микрофону"}}),t.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{Hs([_.id]),await Lc(_.id),n.new_ids=n.new_ids.filter(E=>E!==_.id),w()}),t.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),b++,w()})};w()},u=(h,f,g,b,w)=>{this.mountQuizLoop({backdrop:t,questions:f,harakatMode:e.harakatMode,headerHtml:y=>l(g,b,`${_s[h]} (${y+1}/${f.length})`),askSelfRating:w,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(y,_)=>{t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Сохраняем результаты…</p></div>';const S=y.size,E=[...y.values()].filter(Boolean).length;if(h==="review"){const $=[...y.entries()].map(([x,T])=>({id:x,ok:T,r:T?_.get(x)??2:0}));await Ws($)}else if(h==="final"){i=S>0?Math.round(E/S*100):100;const $=[...y.entries()].map(([x,T])=>({id:x,ok:T,new:!0}));await Ws($)}await c(h),o()}})},p=async()=>{t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Завершаем дневную норму…</p></div>',Hs([...n.new_ids,...n.review_ids]);let h=e.currentStreak;!e.extraMode&&!n.completed_at&&(n=await Rc(i??100),h=Math.max(1,e.currentStreak||1));const f=a(n.new_ids);t.innerHTML=`
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${e.extraMode?"Дополнительные слова выучены!":"Сегодняшняя норма выполнена!"}
          </h2>
          <p class="muted" style="margin:0">
            ${e.extraMode?`Новых слов: ${f.length}`:`Новых слов: ${f.length} · повторено: ${n.review_ids.length}${n.accuracy!=null?` · точность ${n.accuracy}%`:""}`}
          </p>
          ${e.extraMode?"":`<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${h} ${Qe(h,["день","дня","дней"])} подряд</span>
                   <span class="badge ok">+50 очков</span>
                 </div>`}

          ${f.length?`
            <h3 style="text-align:left;margin:20px 0 8px">Слова сессии</h3>
            <div class="list-stack" style="text-align:left">
              ${f.map(g=>`
                <div class="admin-item-row" style="padding:10px 14px">
                  <div class="row">
                    <button type="button" class="icon-btn" data-done-say="${g.id}">${Y}</button>
                    <b>${m(g.ru)}</b>
                  </div>
                  <span class="ar" style="font-size:25px;color:var(--brand)">${m(G(g.ar_vocalized,e.harakatMode))}</span>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="list-stack" style="margin-top:18px">
            ${e.onStartExtra?'<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">Ещё 3 слова</button>':""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">Готово</button>
          </div>
        </div>
      `,t.querySelectorAll("[data-done-say]").forEach(g=>{g.addEventListener("click",()=>{const b=r.get(Number(g.dataset.doneSay));b&&B.speakArabic(b.ar_vocalized,"m",b.audio_url)})}),t.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),t.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};o()}openWorkout(e){this.close();const t=this.createBackdrop(),r=["ar2ru","ru2ar","listen"],n=e.allWords.length>=4?e.allWords:e.targetWords,i=Ye(e.targetWords).map((a,o)=>Et(r[o%3],a,n));this.mountQuizLoop({backdrop:t,questions:i,harakatMode:e.harakatMode,headerHtml:a=>`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${Math.round(a/Math.max(1,i.length)*100)}%"></i></div>
            <span class="small muted" style="font-weight:700">${a+1}/${i.length} · ${m(e.title)}</span>
          </div>
        `,askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(a,o)=>{const c=a.size,l=[...a.values()].filter(Boolean).length,d=c>0?Math.round(l/c*100):100,u=[...a.entries()].filter(([,p])=>p).map(([p])=>p);if(Hs(u.length>0?u:[...a.keys()]),e.studentSignedIn){t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Сохраняем прогресс…</p></div>';const p=[...a.entries()].map(([h,f])=>({id:h,ok:f,r:f?o.get(h)??2:0}));await Ws(p),e.isOfficialDailyTraining&&await Ic(c,d)}t.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${m(e.title)} завершена!</h2>
            <p class="muted" style="margin:0">Верно: <b>${l}</b> из <b>${c}</b> · точность <b>${d}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 очков опыта</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">Готово</button>
          </div>
        `,t.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let t=0,r=null;const n=new Map,i=new Map,a=()=>{if(t>=e.questions.length){e.onComplete(n,i);return}const o=e.questions[t],c=r!==null,l=c&&r===o.correctIdx;e.backdrop.innerHTML=`
        <div class="card srs-modal">
          ${e.headerHtml(t)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${o.kind==="listen"?"Прослушайте слово и выберите перевод":o.kind==="ar2ru"?"Выберите верный перевод слова":"Как сказать по-арабски?"}
          </div>

          ${o.kind==="listen"?`<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${Y}</button>
                 </div>`:o.kind==="ar2ru"?`<div class="ar srs-big-word">${m(G(o.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${Y} Слушать</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${m(o.word.ru)}</div>`}

          <div class="options-grid">
            ${o.options.map((d,u)=>{let p="opt-btn";c&&(u===o.correctIdx?p+=" correct":u===r&&(p+=" wrong"));const h=/[\u0600-\u06FF]/.test(d);return`
                  <button type="button" class="${p}" data-srs-opt="${u}" ${c?"disabled":""}>
                    ${h?`<span class="ar" style="font-size:24px">${m(G(d,e.harakatMode))}</span>`:m(d)}
                  </button>
                `}).join("")}
          </div>

          ${c?e.askSelfRating&&l?`
                <div style="margin-top:16px;text-align:center">
                  <p class="small muted" style="margin:0 0 8px">
                    Насколько легко вспомнили слово? От этого зависит интервал следующего повторения:
                  </p>
                  <div class="srs-rate-row">
                    <button type="button" class="btn outline sm" data-srs-rate="1">Трудно</button>
                    <button type="button" class="btn sm" data-srs-rate="2">Нормально</button>
                    <button type="button" class="btn gold sm" data-srs-rate="3">Легко</button>
                  </div>
                </div>
              `:`
                <div class="ex-footer">
                  <button type="button" class="btn" id="srs-q-next" style="width:100%">Дальше →</button>
                </div>
              `:""}
        </div>
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{B.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url)}),!c&&o.kind==="listen"&&B.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(d=>{d.addEventListener("click",()=>{r=Number(d.dataset.srsOpt);const u=r===o.correctIdx;n.has(o.word.id)?u||n.set(o.word.id,!1):n.set(o.word.id,u),B.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url),a()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(d=>{d.addEventListener("click",()=>{i.set(o.word.id,Number(d.dataset.srsRate)),r=null,t++,a()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{r=null,t++,a()})};a()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),B.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const Ot=new Cc,fe=75,Pc=.7,Ii="arabic_room_local_practiced_words_v1",Oi="arabic_room_local_passed_exams_v1",Ci="ar_placement_level_num";function _r(){try{const s=localStorage.getItem(Ii);return s?new Set(JSON.parse(s).filter(e=>typeof e=="number")):new Set}catch{return new Set}}function Hs(s){try{const e=_r();for(const t of s)typeof t=="number"&&t>0&&e.add(t);localStorage.setItem(Ii,JSON.stringify([...e]))}catch{}}function Pi(){try{const s=localStorage.getItem(Oi);return s?new Set(JSON.parse(s).filter(Boolean)):new Set}catch{return new Set}}function jc(s){if(s)try{const e=Pi();e.add(s),localStorage.setItem(Oi,JSON.stringify([...e]))}catch{}}function qc(){try{const s=localStorage.getItem(Ci);if(s===null||s==="")return null;const e=Number(s);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function Ln(s){try{localStorage.setItem(Ci,String(s))}catch{}}async function Ts(s,e,t){const r=t?.role==="admin"||t?.role==="teacher",n=Es(),i=new Map;for(const[R,q]of Object.entries(n)){const I=Number(R);Number.isFinite(I)&&i.set(I,{bestScore:q.best_score??0,golden:!!q.golden})}const a=_r(),o=Pi(),[c,l,d,u]=await Promise.all([k.from("exams").select("id, scope, title, level_id, module_id, chapter_id, status").eq("status","published"),e?k.from("lesson_progress").select("lesson_id, best_score, golden").eq("student_id",e):Promise.resolve({data:[]}),e?k.from("word_progress").select("word_id, stage, known").eq("student_id",e):Promise.resolve({data:[]}),e?k.from("exam_attempts").select("exam_id, passed").eq("student_id",e).eq("passed",!0):Promise.resolve({data:[]})]);for(const R of l.data??[]){const q=i.get(R.lesson_id);i.set(R.lesson_id,{bestScore:Math.max(q?.bestScore??0,R.best_score??0),golden:!!(q?.golden||R.golden)})}for(const R of d.data??[])(R.stage>0||R.known)&&a.add(R.word_id);for(const R of u.data??[])R.passed&&o.add(R.exam_id);const p=new Map,h=new Map,f=new Map,g=new Map,b=new Set,w=new Set,y=new Set,_=new Set,S=new Set(a);if(!s)return{bypassLocks:r,levels:p,modules:h,chapters:f,lessons:g,unlockedLevelIds:b,unlockedModuleIds:w,unlockedChapterIds:y,unlockedLessonIds:_,unlockedWordIds:S,practicedWordIds:a,passedExamIds:o,isExamUnlocked:()=>({unlocked:!0,reason:null})};const E=c.data??[],$=new Map,x=new Map,T=new Map;for(const R of E)R.scope==="chapter"&&R.chapter_id!==null&&!$.has(R.chapter_id)?$.set(R.chapter_id,R):R.scope==="module"&&R.module_id!==null&&!x.has(R.module_id)?x.set(R.module_id,R):R.scope==="level"&&R.level_id!==null&&!T.has(R.level_id)&&T.set(R.level_id,R);const C=new Map;for(const R of s.lessonWordLinks){const q=C.get(R.lesson_id)??[];q.push(R.word_id),C.set(R.lesson_id,q)}let M=null;if(t?.current_level_id){const R=s.levels.find(q=>q.id===t.current_level_id);R&&(M=R.number)}if(M===null){const R=qc();R!==null&&(M=R)}const F=[...s.levels];for(let R=0;R<F.length;R++){const q=F[R],I=M!==null&&q.number<M;let H=r||R===0||M!==null&&q.number<=M,te=null;if(!H&&R>0){const D=F[R-1];p.get(D.id)?.completed?H=!0:te=`Откроется после завершения «${D.title}» и сдачи выпускного экзамена уровня (от 80%).`}const ge=s.modules.filter(D=>D.level_id===q.id);let se=0;for(let D=0;D<ge.length;D++){const ue=ge[D];let ye=r||I,Be=null;if(!ye)if(!H)ye=!1,Be=te;else if(D===0)ye=!0;else{const de=ge[D-1],z=h.get(de.id);z?.completed?ye=!0:z&&!z.chaptersOk?Be=`Откроется после завершения всех глав «${de.title}» (${z.chaptersCompleted}/${z.chaptersTotal}) и сдачи экзамена модуля.`:Be=`Сдайте итоговый экзамен «${de.title}» на 80%+, чтобы открыть этот модуль.`}const Re=s.chapters.filter(de=>de.module_id===ue.id);let Fe=0;for(let de=0;de<Re.length;de++){const z=Re[de];let Ee=r||I,Gt=null;if(!Ee)if(!ye)Ee=!1,Gt=Be;else if(de===0)Ee=!0;else{const we=Re[de-1],ie=f.get(we.id);if(ie?.completed)Ee=!0;else if(ie){const ze=[];ie.lessonsOk||ze.push(`уроки ≥ ${fe}% (${ie.lessonsPassed}/${ie.lessonsTotal})`),ie.wordsOk||ze.push(`70% слов в Практике (${ie.wordsPracticed}/${ie.wordsRequired})`),!ie.examPassed&&ie.chapterExamId&&ze.push("экзамен главы ≥ 80%"),Gt=`Для открытия завершите «${we.title}»: ${ze.join(" · ")}.`}}const Jt=s.lessons.filter(we=>we.chapter_id===z.id);let As=0;const $r=new Set;for(let we=0;we<Jt.length;we++){const ie=Jt[we],ze=C.get(ie.id)??[];for(const rt of ze)$r.add(rt);const Ar=i.get(ie.id),Lr=Ar?.bestScore??0,zi=!!Ar?.golden,Rr=I||Lr>=fe;Rr&&As++;let Ve=r||I,Ps=null;if(!Ve)if(!Ee)Ve=!1,Ps=Gt;else if(we===0)Ve=!0;else{const rt=Jt[we-1];g.get(rt.id)?.passed?Ve=!0:Ps=`Сдайте Итоговую проверку урока «${rt.title}» на ${fe}%+`}if(Ve){_.add(ie.id);for(const rt of ze)S.add(rt)}g.set(ie.id,{lessonId:ie.id,chapterId:z.id,unlocked:Ve,lockReason:Ve?null:Ps,passed:Rr,golden:zi,bestScore:Lr})}const Ls=[...$r],Sr=Ls.filter(we=>!a.has(we)),He=Ls.length,Rs=I?He:He-Sr.length,xr=Math.ceil(He*Pc),Wi=He>0?Math.round(Rs/He*100):100,Is=I||He===0||Rs>=xr,Os=Jt.length,Cs=I||Os===0||As>=Os,Qt=$.get(z.id)??null,Hi=Cs&&Is,Er=I||!Qt||o.has(Qt.id),Tr=Cs&&Is&&Er;Ee&&y.add(z.id),Tr&&Fe++,f.set(z.id,{chapterId:z.id,moduleId:ue.id,unlocked:Ee,lockReason:Ee?null:Gt,lessonsPassed:As,lessonsTotal:Os,lessonsOk:Cs,wordIds:Ls,unpracticedWordIds:Sr,wordsPracticed:Rs,wordsRequired:xr,wordsTotal:He,wordsPct:Wi,wordsOk:Is,chapterExamId:Qt?.id??null,chapterExamTitle:Qt?.title??null,examReady:Hi,examPassed:Er,completed:Tr})}const A=Re.length,j=I||A>0&&Fe>=A,U=x.get(ue.id)??null,le=j,ce=I||!U||o.has(U.id),We=j&&ce;ye&&w.add(ue.id),We&&se++,h.set(ue.id,{moduleId:ue.id,levelId:q.id,unlocked:ye,lockReason:ye?null:Be,chaptersCompleted:Fe,chaptersTotal:A,chaptersOk:j,moduleExamId:U?.id??null,moduleExamTitle:U?.title??null,examReady:le,examPassed:ce,completed:We})}const oe=ge.length,ve=I||oe>0&&se>=oe,re=T.get(q.id)??null,ke=ve,De=I||!re||o.has(re.id),P=ve&&De;H&&b.add(q.id),p.set(q.id,{levelId:q.id,levelNumber:q.number,unlocked:H,lockReason:H?null:te,modulesCompleted:se,modulesTotal:oe,modulesOk:ve,levelExamId:re?.id??null,levelExamTitle:re?.title??null,examReady:ke,examPassed:De,completed:P})}return{bypassLocks:r,levels:p,modules:h,chapters:f,lessons:g,unlockedLevelIds:b,unlockedModuleIds:w,unlockedChapterIds:y,unlockedLessonIds:_,unlockedWordIds:S,practicedWordIds:a,passedExamIds:o,isExamUnlocked:R=>{if(r||R.scope==="placement"||R.scope==="group_custom")return{unlocked:!0,reason:null};if(o.has(R.id))return{unlocked:!0,reason:null};if(R.scope==="chapter"&&R.chapter_id!==null){const q=f.get(R.chapter_id);if(!q)return{unlocked:!0,reason:null};if(!q.unlocked)return{unlocked:!1,reason:"Сначала дойдите до этой главы в разделе «Обучение»."};if(!q.lessonsOk||!q.wordsOk){const I=[];return q.lessonsOk||I.push(`уроки главы ≥ ${fe}% (${q.lessonsPassed}/${q.lessonsTotal})`),q.wordsOk||I.push(`70% слов главы в Практике (${q.wordsPracticed}/${q.wordsRequired})`),{unlocked:!1,reason:`Для допуска к экзамену завершите: ${I.join(" и ")}.`}}return{unlocked:!0,reason:null}}if(R.scope==="module"&&R.module_id!==null){const q=h.get(R.module_id);return q?q.unlocked?q.chaptersOk?{unlocked:!0,reason:null}:{unlocked:!1,reason:`Завершите все главы модуля и их экзамены (${q.chaptersCompleted}/${q.chaptersTotal}).`}:{unlocked:!1,reason:"Сначала откройте этот модуль в разделе «Обучение»."}:{unlocked:!0,reason:null}}if(R.scope==="level"&&R.level_id!==null){const q=p.get(R.level_id);return q?!q.unlocked||!q.modulesOk?{unlocked:!1,reason:`Завершите все модули уровня (${q.modulesCompleted}/${q.modulesTotal}).`}:{unlocked:!0,reason:null}:{unlocked:!0,reason:null}}return{unlocked:!0,reason:null}}}}async function Rn(s){const e=[...new Set([...s.targetWordIds,...s.fallbackAllWordIds??[]])];if(e.length===0)return;const{data:t}=await k.from("words").select("*").in("id",e).eq("status","published"),r=t??[];if(r.length===0)return;const n=new Map(r.map(a=>[a.id,a])),i=s.targetWordIds.map(a=>n.get(a)).filter(a=>!!a).slice(0,14);i.length!==0&&Ot.openWorkout({title:s.title,targetWords:i,allWords:r.length>=4?r:i,harakatMode:s.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:s.studentSignedIn,onFinished:s.onFinished})}const or=[{id:"el:TL2AdQgi37ZHBi9kafrE",label:"Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)",gender:"m",sampleUrl:"./demo-el/mohammed_v4_r1.mp3"},{id:"el:BrKeRgI6Ivb2zWjD6qte",label:"Celil · ElevenLabs v4 (Ясир · классическая Фусха)",gender:"m",sampleUrl:"./demo-el/celil_v4_r1.mp3"},{id:"el:AaPQgKx5hTECmrEMhiZn",label:"Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)",gender:"m",sampleUrl:"./demo-el/mahmoud_v4_r1.mp3"},{id:"el:brtiSvnurnJNVsq4iW0N",label:"Farah · ElevenLabs v4 (Женский · Устаза Сальма)",gender:"f",sampleUrl:"./demo-el-f/farah_r7.mp3"},{id:"el:XqBsupHsDWDlQoYIcsuE",label:"Zagu · ElevenLabs v4 (Женский · Марьям)",gender:"f",sampleUrl:"./demo-el-f/zagu_r7.mp3"},{id:"el:AHbaqQt1RVWdzjGu18Q4",label:"Leen · ElevenLabs v4 (Женский · Амина)",gender:"f",sampleUrl:"./demo-el-f/leen_r7.mp3"},{id:"ar-SA-HamedNeural",label:"Хамед (Azure · Сауд. Аравия)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function Me(s){const{data:e}=await k.from("lessons").select("content_version").eq("id",s).maybeSingle();e&&await k.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",s)}async function In(s){const e=String(s.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),t=`human/${s.targetKind}/${e}.${s.ext}`,r=await k.storage.from("audio").upload(t,s.fileOrBlob,{contentType:s.contentType,upsert:!0});if(r.error)throw r.error;const n=`${k.storage.from("audio").getPublicUrl(t).data.publicUrl}?v=${Date.now()}`;if(s.targetKind==="w"){const{error:i}=await k.from("words").update({audio_url:n}).eq("id",Number(s.targetId));if(i)throw i}else if(s.targetKind==="we"){const{error:i}=await k.from("word_examples").update({audio_url:n}).eq("id",Number(s.targetId));if(i)throw i}else if(s.targetKind==="l"){const{error:i}=await k.from("dialog_lines").update({audio_url:n}).eq("id",Number(s.targetId));if(i)throw i}else if(s.targetKind==="ex"){const{error:i}=await k.from("exercises").update({audio_url:n}).eq("id",Number(s.targetId));if(i)throw i}else if(s.targetKind==="source"){const{error:i}=await k.from("islamic_sources").update({audio_url:n}).eq("id",String(s.targetId));if(i)throw i}else if(s.targetKind==="alpha"&&s.lessonId&&s.alphaKey){const{data:i,error:a}=await k.from("lesson_sections").select("id, config").eq("lesson_id",s.lessonId).eq("kind","alphabet").maybeSingle();if(a)throw a;if(i){const o=i.config||{},c={...o.audio_map||{},[s.alphaKey]:n},{error:l}=await k.from("lesson_sections").update({config:{...o,audio_map:c}}).eq("id",i.id);if(l)throw l}}return s.lessonId&&await Me(s.lessonId),n}async function lr(s){const{data:e,error:t}=await k.functions.invoke("tts",{body:s});if(t)throw new Error(t.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function On(){const[s,e,t,r,n]=await Promise.all([k.from("levels").select("*").order("sort").order("number"),k.from("modules").select("*").order("sort").order("number"),k.from("chapters").select("*").order("sort").order("number"),k.from("lessons").select("*").order("sort").order("number"),k.from("characters").select("*").order("id")]);if(s.error)throw s.error;return{levels:s.data??[],modules:e.data??[],chapters:t.data??[],lessons:r.data??[],characters:n.data??[]}}async function Nc(){const[s,e]=await Promise.all([k.from("islamic_sources").select("*").order("created_at",{ascending:!1}),k.from("content_source_links").select("*").order("id",{ascending:!1})]);if(s.error)throw s.error;return{sources:s.data??[],links:e.data??[]}}async function Mc(){const[s,e]=await Promise.all([k.from("languages").select("*").order("sort"),k.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(s.error)throw s.error;return{languages:s.data??[],translations:e.data??[]}}async function Uc(){const[s,e,t,r,n,i,a,o]=await Promise.all([k.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),k.from("levels").select("id",{count:"exact",head:!0}),k.from("modules").select("id",{count:"exact",head:!0}),k.from("chapters").select("id",{count:"exact",head:!0}),k.from("lessons").select("id",{count:"exact",head:!0}),k.from("words").select("id",{count:"exact",head:!0}),k.from("exercises").select("id",{count:"exact",head:!0}),k.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:s.data??[],counts:{levels:e.count??0,modules:t.count??0,chapters:r.count??0,lessons:n.count??0,words:i.count??0,exercises:a.count??0,verifiedSources:o.count??0}}}async function Dc(s,e){const{error:t}=await k.from("profiles").update({role:e}).eq("id",s);if(t)throw t}const Bc=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat"]),Fc=new Set(["listening","speaking","reading","writing","grammar_vocab"]),Wc=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function Hc(s){const e=s.replace(/\r\n/g,`
`).split(`
`).map(a=>a.trim()).filter(a=>a.length>0);if(e.length<2)return[];const t=e[0],r=t.split(";").length>t.split(",").length?";":",",n=a=>{const o=[];let c="",l=!1;for(let d=0;d<a.length;d++){const u=a[d];u==='"'?l&&a[d+1]==='"'?(c+='"',d++):l=!l:u===r&&!l?(o.push(c.trim()),c=""):c+=u}return o.push(c.trim()),o},i=n(t).map(a=>a.replace(/^\uFEFF/,"").trim());return e.slice(1).map(a=>{const o=n(a),c={};return i.forEach((l,d)=>{l&&(c[l]=o[d]??"")}),c})}function zc(s,e,t){let r=[];if(e==="json"){const a=JSON.parse(t);if(!Array.isArray(a))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");r=a}else if(r=Hc(t),!r.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const n=r.map((a,o)=>{const c=[],l=o+1;if(s==="words"){const g=String(a.ar_vocalized??a.ar??"").trim(),b=String(a.ru??"").trim(),w=String(a.part_of_speech??"").trim()||null,y=String(a.gender??"").trim()||null;return g?/[\u0600-\u06FF]/.test(g)||c.push("Поле ar_vocalized не содержит арабских букв"):c.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),b||c.push("Отсутствует русский перевод (ru)"),w&&!Wc.has(w)&&c.push(`Недопустимая часть речи: ${w}`),y&&y!=="m"&&y!=="f"&&c.push("Пол (gender) должен быть m, f или пустым"),{rowNum:l,valid:c.length===0,errors:c,summaryAr:g||"—",summaryRu:b||"—",normalized:{ar_vocalized:g,ru:b,transcription:String(a.transcription??"").trim()||null,part_of_speech:w,gender:y,plural_ar:String(a.plural_ar??"").trim()||null,root:String(a.root??"").trim()||null,grammar_notes:String(a.grammar_notes??"").trim()||null,tts_hint:String(a.tts_hint??"").trim()||null,status:a.status==="published"||a.status==="reviewed"?a.status:"published"}}}if(s==="dialog_lines"){const g=String(a.ar_vocalized??a.ar??"").trim(),b=String(a.ru??"").trim(),w=String(a.speaker_slot??"a").trim(),y=String(a.voice??"m").trim();return g||c.push("Отсутствует арабская реплика (ar_vocalized)"),b||c.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(w)||c.push("speaker_slot должен быть a, b, c или narrator"),y!=="m"&&y!=="f"&&c.push("voice должен быть m или f"),{rowNum:l,valid:c.length===0,errors:c,summaryAr:g||"—",summaryRu:b||"—",normalized:{speaker_slot:w,speaker_name_ar:String(a.speaker_name_ar??"").trim()||null,voice:y,ar_vocalized:g,ru:b,tts_hint:String(a.tts_hint??"").trim()||null,sort:Number(a.sort??l)}}}const d=String(a.type??"").trim(),u=String(a.skill??"grammar_vocab").trim(),p=String(a.prompt_ru??"").trim(),h=String(a.prompt_ar??"").trim()||null;let f={};if(Bc.has(d)||c.push(`Неизвестный тип упражнения: "${d}"`),Fc.has(u)||c.push(`Неизвестный навык (skill): "${u}"`),p||c.push("Отсутствует формулировка задания (prompt_ru)"),typeof a.payload=="object"&&a.payload!==null)f=a.payload;else if(typeof a.payload=="string"&&a.payload.trim())try{f=JSON.parse(a.payload)}catch{c.push("Поле payload содержит некорректный JSON")}else typeof a.options=="string"&&a.options.trim()&&(f={options:a.options.split("|").map(g=>g.trim()),correct:Number(a.correct??0)});return{rowNum:l,valid:c.length===0,errors:c,summaryAr:h||d,summaryRu:p||"—",normalized:{type:d,skill:u,prompt_ru:p,prompt_ar:h,payload:f,explanation:String(a.explanation??"").trim()||null,difficulty:Number(a.difficulty??1),status:"published",sort:Number(a.sort??l)}}}),i=n.filter(a=>a.valid).length;return{kind:s,total:n.length,validCount:i,errorCount:n.length-i,rows:n}}async function Vc(s,e,t){if(t.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const r=t.rows.map(a=>a.normalized);if(!r.length)return 0;if(t.kind==="words"){const{data:a,error:o}=await k.from("words").insert(r).select("id");if(o)throw o;const c=(a??[]).map((l,d)=>({lesson_id:s,word_id:l.id,is_new:!0,sort:d+1}));if(c.length){const{error:l}=await k.from("lesson_words").insert(c);if(l)throw l}return await Me(s),c.length}if(t.kind==="dialog_lines"){const a=r.map(c=>({...c,lesson_id:s,section_id:e})),{error:o}=await k.from("dialog_lines").insert(a);if(o)throw o;return await Me(s),a.length}const n=r.map(a=>({...a,lesson_id:s,section_id:e})),{error:i}=await k.from("exercises").insert(n);if(i)throw i;return await Me(s),n.length}function Ct(s){return s?s.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':s.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':s.includes("/el/")?'<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class Kc{recorder=new Ti;clip=null;timerHandle=null;elapsedSec=0;open(e,t){this.close();const r=document.createElement("div");r.className="studio-backdrop",r.id="arabic-room-audio-studio";let n=e.defaultGender==="f"?"el:brtiSvnurnJNVsq4iW0N":"el:TL2AdQgi37ZHBi9kafrE",i="-12%",a=e.currentTtsHint??"",o="",c=!1;const l=()=>{r.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${m(e.label)}</b>
              ${Ct(e.currentAudioUrl)}
            </div>
            <button type="button" class="btn outline sm" id="studio-close">✕ Закрыть</button>
          </div>

          <div class="studio-ar-preview">
            <div class="ar" style="font-size:28px">${m(e.arText)}</div>
            ${e.currentAudioUrl?`<button type="button" class="btn outline sm" id="studio-play-current">
                     ${Y} <span>Прослушать текущую запись</span>
                   </button>`:""}
          </div>

          ${o?`<div class="studio-status">${m(o)}</div>`:""}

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
                  <audio controls src="${m(this.clip.url)}" style="width:100%;height:38px"></audio>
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
                    value="${m(a)}"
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
                      ${or.map(f=>`<option value="${m(f.id)}" ${f.id===n?"selected":""}>${m(f.label)}</option>`).join("")}
                    </select>
                    <button type="button" class="btn outline sm" id="studio-audition-voice" title="Послушать образец голоса диктора">
                      ${Y} Образец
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

                <button type="button" class="btn" id="studio-run-tts" style="width:100%" ${c?"disabled":""}>
                  ⚡ Сгенерировать и сохранить через Azure TTS
                </button>
              `}
            </div>
          </div>
        </div>
      `,r.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),r.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&B.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const d=r.querySelector("#studio-tts-hint");d?.addEventListener("input",()=>{a=d.value}),r.querySelector("#ins-ana")?.addEventListener("click",()=>{a=(a?a+" ":"")+"{ph:ˈʔa.na|أَنَا}",l()}),r.querySelector("#ins-break")?.addEventListener("click",()=>{a=a+"{br:240}",l()}),r.querySelector("#ins-clear")?.addEventListener("click",()=>{a="",l()});const u=r.querySelector("#studio-voice-sel");u?.addEventListener("change",()=>{n=u.value}),r.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const f=or.find(g=>g.id===n);f&&B.speakArabic("",f.gender,f.sampleUrl,!1)});const p=r.querySelector("#studio-rate-sel");p?.addEventListener("change",()=>{i=p.value}),r.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{o="Обработка и нормализация WAV…",l(),this.clip=await this.recorder.stop(),o="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(f){o=`Ошибка обработки записи: ${f.message}`}l();return}try{B.stop(),await this.recorder.start(),this.elapsedSec=0,o="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,l()},1e3),l()}catch(f){o=`Не удалось получить доступ к микрофону: ${f.message}`,l()}}),r.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){c=!0,o="Загрузка живой записи WAV в Supabase Storage…",l();try{const f=await In({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=f,o="✓ Живая запись диктора сохранена и подключена к уроку!",c=!1,l(),t(f)}catch(f){c=!1,o=`Ошибка сохранения: ${f.message}`,l()}}});const h=r.querySelector("#studio-file-input");h?.addEventListener("change",async()=>{const f=h.files?.[0];if(f){c=!0,o=`Загрузка файла «${f.name}» в Supabase Storage…`,l();try{const g=(f.name.split(".").pop()||"mp3").toLowerCase(),b=await In({fileOrBlob:f,ext:g,contentType:f.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=b,o="✓ Аудиофайл успешно загружен и привязан к уроку!",c=!1,l(),t(b)}catch(g){c=!1,o=`Ошибка загрузки файла: ${g.message}`,l()}}}),r.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{c=!0,o="Генерация озвучки через облачный Azure Neural TTS…",l();try{const f=`${e.kind}:${e.id}`,g=await lr({item:f,tts_hint:a,voice_override:n,rate:i});if(g.errors.length)throw new Error(g.errors.join("; "));const b=g.urls[f];b&&(e.currentAudioUrl=b,e.currentTtsHint=a||null,B.speakArabic(e.arText,e.defaultGender||"m",b,!1),t(b)),c=!1,o="✓ Новая озвучка сгенерирована и воспроизводится!",l()}catch(f){c=!1,o=`Ошибка синтеза TTS: ${f.message}`,l()}})};document.body.appendChild(r),l()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const ct=new Kc;class Gc{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,t){const r=t.profile?.role;if(r!=="admin"&&r!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const n=r==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const i=await On();if(!this.selectedLessonId&&i.lessons.length>0){const o=i.lessons.find(c=>c.lesson_type==="standard")||i.lessons[0];this.selectedLessonId=o.id}const a=async()=>{const o=await On(),c=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",n],["sources","🕌 Исламские источники",n],["translations","🌍 Переводы",n],["import","📥 Массовый импорт (Dry-Run)",n],["stats","📊 Статистика и роли",n]];e.innerHTML=`
          <div class="row" style="justify-content:space-between;margin-bottom:10px;gap:12px">
            <div>
              <span class="badge ok">Администрирование · ${n?"Администратор":"Преподаватель"}</span>
              <h1 style="margin:6px 0 0;font-size:clamp(22px,3vw,28px)">Управление курсами, уроками и Аудиостудия</h1>
            </div>
            <div class="row" style="gap:8px">
              ${t.onOpenExamsManager?'<button type="button" class="btn outline sm" id="adm-goto-exams">Управление экзаменами</button>':""}
              ${t.onOpenLiveConfig?'<button type="button" class="btn outline sm" id="adm-goto-live">Эфиры</button>':""}
              ${t.onOpenPlatformSettings?'<button type="button" class="btn outline sm" id="adm-goto-settings">Настройки платформы</button>':""}
            </div>
          </div>

          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)">
                   <b>${m(this.flash)}</b>
                 </div>`:""}

          <nav class="lesson-tabs" style="margin-top:8px;margin-bottom:16px">
            ${c.filter(([,,d])=>d).map(([d,u])=>`<button type="button" class="ltab ${this.tab===d?"active":""}" data-admin-tab="${d}">${u}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>t.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>t.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>t.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(d=>{d.addEventListener("click",()=>{B.stop(),this.tab=d.dataset.adminTab||"lesson_studio",this.flash=null,a()})});const l=e.querySelector("#admin-tab-slot");l&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(l,o,n,t,a):this.tab==="tree"?this.renderTreeTab(l,o,t,a):this.tab==="sources"?await this.renderSourcesTab(l,o.lessons,t.profile?.id||null,a):this.tab==="translations"?await this.renderTranslationsTab(l,a):this.tab==="import"?this.renderImportTab(l,o.lessons,t,a):this.tab==="stats"&&await this.renderStatsTab(l,t.profile?.id||"",a))};await a()}catch(i){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${m(i.message)}</p></div>`}}async renderLessonStudioTab(e,t,r,n,i){if(!t.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const a=t.lessons.find(h=>h.id===this.selectedLessonId)||t.lessons[0];this.selectedLessonId=a.id,this.bundle=await vr(a,!0);const o=this.bundle,l=o.sections.find(h=>h.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${t.lessons.map(h=>`<option value="${h.id}" ${h.id===a.id?"selected":""}>[${h.status.toUpperCase()}] #${h.id} · ${m(h.title)}</option>`).join("")}
            </select>
          </div>

          <div class="row">
            ${r?`
              <select id="adm-lesson-status" class="admin-select">
                <option value="draft" ${a.status==="draft"?"selected":""}>Статус: Черновик (draft)</option>
                <option value="reviewed" ${a.status==="reviewed"?"selected":""}>Статус: Проверен (reviewed)</option>
                <option value="published" ${a.status==="published"?"selected":""}>Статус: Опубликован (published)</option>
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
            ${or.map(h=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${m(h.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${m(h.sampleUrl)}">${Y} Слушать</button>
              </div>
            `).join("")}
          </div>
        </details>
      </div>

      ${Object.keys(l).length>0?`
        <!-- Слоги и буквы Уровня 0 -->
        <section class="card" style="margin-bottom:16px">
          <h3 style="margin:0 0 8px">✍️ Буквы и краткие слоги Уровня 0 (нажмите 🎙, чтобы записать живым голосом устаза)</h3>
          <div class="row" style="gap:8px">
            ${Object.entries(l).map(([h,f])=>`
              <div class="row" style="gap:6px;padding:6px 10px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <button type="button" class="icon-btn" data-quick-play="${m(f)}" title="Слушать">${Y}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${m(h)}</span>
                ${f.includes("/human/")?'<span class="badge ok">🎙</span>':""}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${m(h)}" data-alpha-url="${m(f)}">🎙</button>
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
          ${o.lines.map(h=>`
            <div class="admin-item-row">
              <div style="flex:1;min-width:260px">
                <div class="row" style="gap:8px;margin-bottom:4px">
                  <span class="badge">Реплика #${h.sort} · ${h.voice==="f"?"Жен.":"Муж."}</span>
                  ${Ct(h.audio_url)}
                  ${h.tts_hint?`<span class="badge" title="${m(h.tts_hint)}">🔧 Настроена фонетика TTS</span>`:""}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${m(h.ar_vocalized)}</div>
                <div class="small muted">${m(h.ru)}</div>
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-line="${h.id}" title="Слушать текущую запись">${Y}</button>
                <button type="button" class="btn gold sm" data-studio-line="${h.id}">🎙 Аудиостудия</button>
                ${r?`<button type="button" class="btn outline sm" data-del-line="${h.id}" title="Удалить реплику">✕</button>`:""}
              </div>
            </div>
          `).join("")}
        </div>

        ${r?`
          <details style="margin-top:14px">
            <summary class="btn outline sm">+ Добавить новую реплику в урок</summary>
            <form id="form-add-line" class="admin-form-box">
              <div class="grid" style="margin-top:0">
                <div class="field">
                  <label class="small">Раздел диалога</label>
                  <select name="section_id" class="admin-select">
                    <option value="">Без привязки к сцене</option>
                    ${o.sections.filter(h=>h.kind==="dialog"||h.kind==="text").map(h=>`<option value="${h.id}">${m(h.title)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Персонаж</label>
                  <select name="character_id" class="admin-select">
                    <option value="">—</option>
                    ${t.characters.map(h=>`<option value="${h.id}" data-gender="${h.gender}">${m(h.name_ru)} (${m(h.name_ar)})</option>`).join("")}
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
          ${o.words.map(h=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:8px;margin-bottom:2px">
                  ${h.part_of_speech?`<span class="badge">${m(br(h.part_of_speech))}</span>`:""}
                  ${h.root?`<span class="badge ar">${m(h.root)}</span>`:""}
                  ${Ct(h.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${m(h.ar_vocalized)}</span>
                  <span>— <b>${m(h.ru)}</b></span>
                  ${h.transcription?`<span class="small muted">[${m(h.transcription)}]</span>`:""}
                </div>
                ${h.examples.length?`<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${h.examples.map(f=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${m(f.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${f.id}" data-we-ar="${m(f.ar_vocalized)}" data-we-url="${m(f.audio_url||"")}">🎙 пример</button>
                                </span>`).join("")}
                       </div>`:""}
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-word="${h.id}" title="Слушать слово">${Y}</button>
                <button type="button" class="btn gold sm" data-studio-word="${h.id}">🎙 Аудиостудия</button>
              </div>
            </div>
          `).join("")}
        </div>

        ${r?`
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
          ${o.exercises.map(h=>`
            <div class="admin-item-row">
              <div style="flex:1">
                <div class="row" style="gap:6px;margin-bottom:2px">
                  <span class="badge">${m(h.type)} · ${m(h.skill)}</span>
                  ${h.audio_url?Ct(h.audio_url):""}
                </div>
                <div style="font-weight:700">${m(h.prompt_ru)}</div>
                ${h.prompt_ar?`<div class="ar" style="font-size:21px">${m(h.prompt_ar)}</div>`:""}
              </div>
              <div class="row">
                ${h.audio_url?`<button type="button" class="icon-btn" data-quick-play="${m(h.audio_url)}">${Y}</button>`:""}
                <button type="button" class="btn gold sm" data-studio-ex="${h.id}">🎙 Аудио</button>
              </div>
            </div>
          `).join("")}
        </div>

        ${r?`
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
    `;const d=e.querySelector("#adm-lesson-picker");d?.addEventListener("change",()=>{this.selectedLessonId=Number(d.value),i()});const u=e.querySelector("#adm-lesson-status");u?.addEventListener("change",async()=>{const h=u.value,{error:f}=await k.from("lessons").update({status:h}).eq("id",a.id);f?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${f.message}`:(this.flash=`Статус урока обновлён на «${h}».`,await n.onCurriculumChanged()),i()});const p=async h=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await i();try{const f=await lr({lesson_id:a.id,force:h});this.flash=f.errors.length?`Озвучено: ${f.done}, ошибки: ${f.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${f.done}!`,await n.onCurriculumChanged()}catch(f){this.flash=`Ошибка пакетной озвучки: ${f.message}`}await i()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>p(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>p(!0)),e.querySelectorAll("[data-audition-url]").forEach(h=>{h.addEventListener("click",()=>{B.speakArabic("","m",h.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(h=>{h.addEventListener("click",()=>{B.speakArabic("","m",h.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(h=>{h.addEventListener("click",()=>{const f=h.dataset.openAlphaStudio||"",g=h.dataset.alphaUrl||null;ct.open({kind:"alpha",id:`l${a.id}_${f}`,label:`Буква / слог «${f}»`,arText:f,currentAudioUrl:g,lessonId:a.id,alphaKey:f},async()=>{await n.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-play-line]").forEach(h=>{h.addEventListener("click",()=>{const f=o.lines.find(g=>g.id===Number(h.dataset.playLine));f&&B.speakArabic(f.ar_vocalized,f.voice,f.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(h=>{h.addEventListener("click",()=>{const f=o.lines.find(g=>g.id===Number(h.dataset.studioLine));f&&ct.open({kind:"l",id:f.id,label:`Реплика #${f.sort}`,arText:f.ar_vocalized,currentAudioUrl:f.audio_url,currentTtsHint:f.tts_hint,defaultGender:f.voice,lessonId:a.id},async()=>{await n.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-del-line]").forEach(h=>{h.addEventListener("click",async()=>{const f=Number(h.dataset.delLine);await k.from("dialog_lines").delete().eq("id",f),await Me(a.id),this.flash="Реплика удалена.",i()})}),e.querySelectorAll("[data-play-word]").forEach(h=>{h.addEventListener("click",()=>{const f=o.words.find(g=>g.id===Number(h.dataset.playWord));f&&B.speakArabic(f.ar_vocalized,"m",f.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(h=>{h.addEventListener("click",()=>{const f=o.words.find(g=>g.id===Number(h.dataset.studioWord));f&&ct.open({kind:"w",id:f.id,label:`Слово «${f.ru}»`,arText:f.ar_vocalized,currentAudioUrl:f.audio_url,currentTtsHint:f.tts_hint,defaultGender:"m",lessonId:a.id},async()=>{await n.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-studio-we]").forEach(h=>{h.addEventListener("click",()=>{const f=Number(h.dataset.studioWe),g=h.dataset.weAr||"",b=h.dataset.weUrl||null;ct.open({kind:"we",id:f,label:"Пример к слову",arText:g,currentAudioUrl:b,defaultGender:"m",lessonId:a.id},async()=>{await n.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-studio-ex]").forEach(h=>{h.addEventListener("click",()=>{const f=o.exercises.find(b=>b.id===Number(h.dataset.studioEx));if(!f)return;const g=String(f.payload?.tts_text||f.prompt_ar||"");ct.open({kind:"ex",id:f.id,label:`Упражнение #${f.sort}`,arText:g||f.prompt_ru,currentAudioUrl:f.audio_url,currentTtsHint:typeof f.payload?.tts_text=="string"?f.payload.tts_text:null,defaultGender:"m",lessonId:a.id},async()=>{await n.onCurriculumChanged(),i()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async h=>{h.preventDefault();const f=new FormData(h.currentTarget),g=(o.lines[o.lines.length-1]?.sort??0)+1,{error:b}=await k.from("dialog_lines").insert({lesson_id:a.id,section_id:f.get("section_id")?Number(f.get("section_id")):null,character_id:f.get("character_id")?Number(f.get("character_id")):null,speaker_slot:String(f.get("speaker_slot")||"a"),voice:String(f.get("voice")||"m"),ar_vocalized:String(f.get("ar_vocalized")||"").trim(),ru:String(f.get("ru")||"").trim(),tts_hint:String(f.get("tts_hint")||"").trim()||null,sort:g});this.flash=b?`Ошибка: ${b.message}`:"✓ Реплика добавлена в урок!",b||await Me(a.id),i()}),e.querySelector("#form-add-word")?.addEventListener("submit",async h=>{h.preventDefault();const f=new FormData(h.currentTarget),{data:g,error:b}=await k.from("words").insert({ar_vocalized:String(f.get("ar_vocalized")||"").trim(),ru:String(f.get("ru")||"").trim(),transcription:String(f.get("transcription")||"").trim()||null,root:String(f.get("root")||"").trim()||null,plural_ar:String(f.get("plural_ar")||"").trim()||null,part_of_speech:String(f.get("part_of_speech")||"noun"),gender:String(f.get("gender")||"")||null,grammar_notes:String(f.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(b||!g){this.flash=`Ошибка сохранения слова: ${b?.message||""}`,i();return}await k.from("lesson_words").insert({lesson_id:a.id,word_id:g.id,is_new:!0,sort:o.words.length+1}),await Me(a.id),this.flash="✓ Слово добавлено в словарь урока!",i()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async h=>{h.preventDefault();const f=new FormData(h.currentTarget),g=String(f.get("options_pipe")||"").split("|").map(S=>S.trim()).filter(Boolean),b=String(f.get("type")||"ar2ru"),w=String(f.get("prompt_ar")||"").trim()||null,y={options:g,correct:0};b==="listen_pick"&&w&&(y.tts_text=w);const{error:_}=await k.from("exercises").insert({lesson_id:a.id,type:b,skill:String(f.get("skill")||"grammar_vocab"),prompt_ru:String(f.get("prompt_ru")||"").trim(),prompt_ar:b==="listen_pick"?null:w,payload:y,explanation:String(f.get("explanation")||"").trim()||null,status:"published",sort:o.exercises.length+1});this.flash=_?`Ошибка: ${_.message}`:"✓ Упражнение создано!",_||await Me(a.id),i()})}renderTreeTab(e,t,r,n){e.innerHTML=`
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <!-- Создание Модуля -->
        <form id="form-create-module" class="card">
          <h3 style="margin-top:0">+ Новый модуль</h3>
          <div class="field">
            <label class="small">Уровень</label>
            <select name="level_id" class="admin-select" required>
              ${t.levels.map(i=>`<option value="${i.id}">${m(i.title)}</option>`).join("")}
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
              ${t.modules.map(i=>`<option value="${i.id}">${m(i.title)}</option>`).join("")}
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
              ${t.chapters.map(i=>`<option value="${i.id}">${m(i.title)}</option>`).join("")}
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
          ${t.levels.map(i=>{const a=t.modules.filter(o=>o.level_id===i.id);return`
                <div style="padding:12px 14px;border-radius:14px;background:var(--bg);border:1px solid var(--border)">
                  <div class="row" style="justify-content:space-between;gap:10px">
                    <div class="row" style="gap:8px">
                      <b>${m(i.title)} (${m(i.code)})</b>
                      <span class="badge ${i.status==="published"?"ok":"warn"}">
                        ${i.status==="published"?"Виден ученикам":"Скрыт от учеников"}
                      </span>
                    </div>
                    <select class="admin-select" data-lv-status="${i.id}" data-lv-title="${m(i.title)}" style="width:auto">
                      <option value="draft" ${i.status==="draft"?"selected":""}>Скрыт от учеников (draft)</option>
                      <option value="published" ${i.status==="published"?"selected":""}>Виден ученикам (published)</option>
                    </select>
                  </div>
                  ${a.map(o=>{const c=t.chapters.filter(l=>l.module_id===o.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${m(o.title)} <span class="badge">${o.status}</span></div>
                          ${c.map(l=>{const d=t.lessons.filter(u=>u.chapter_id===l.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${m(l.title)}:</span>
                                  ${d.map(u=>`<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${u.id}">
                                           ${m(u.title)} [${u.status}]
                                         </button>`).join("")}
                                </div>
                              `}).join("")}
                        </div>
                      `}).join("")}
                </div>
              `}).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-lv-status]").forEach(i=>{i.addEventListener("change",async()=>{const a=i.value,o=i.dataset.lvTitle||"Уровень";await k.from("levels").update({status:a}).eq("id",Number(i.dataset.lvStatus)),navigator.serviceWorker?.controller?.postMessage("clear-api"),this.flash=a==="published"?`✓ «${o}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`:`✓ «${o}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`,await r.onCurriculumChanged(),n()})}),e.querySelectorAll("[data-jump-lesson]").forEach(i=>{i.addEventListener("click",()=>{this.selectedLessonId=Number(i.dataset.jumpLesson),this.tab="lesson_studio",n()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async i=>{i.preventDefault();const a=new FormData(i.currentTarget),o=Number(a.get("number")||1),{error:c}=await k.from("modules").insert({level_id:Number(a.get("level_id")),number:o,title:String(a.get("title")||"").trim(),title_ar:String(a.get("title_ar")||"").trim()||null,status:String(a.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Модуль создан!",await r.onCurriculumChanged(),n()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async i=>{i.preventDefault();const a=new FormData(i.currentTarget),o=Number(a.get("number")||1),{error:c}=await k.from("chapters").insert({module_id:Number(a.get("module_id")),number:o,title:String(a.get("title")||"").trim(),theme:String(a.get("theme")||"").trim()||null,status:String(a.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Глава создана!",await r.onCurriculumChanged(),n()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async i=>{i.preventDefault();const a=new FormData(i.currentTarget),o=Number(a.get("number")||1),c=String(a.get("lesson_type")||"standard"),{data:l,error:d}=await k.from("lessons").insert({chapter_id:Number(a.get("chapter_id")),number:o,title:String(a.get("title")||"").trim(),title_ar:String(a.get("title_ar")||"").trim()||null,lesson_type:c,status:"draft",sort:o}).select("id").single();if(d||!l){this.flash=`Ошибка: ${d?.message||""}`,n();return}await k.from("lesson_sections").insert([{lesson_id:l.id,kind:c==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:l.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:l.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:l.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:l.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=l.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await r.onCurriculumChanged(),n()})}async renderSourcesTab(e,t,r,n){const{sources:i,links:a}=await Nc();e.innerHTML=`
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
                ${t.map(o=>`<option value="${o.id}">#${o.id} · ${m(o.title)}</option>`).join("")}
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
        ${i.map(o=>{const c=a.filter(d=>d.source_id===o.id).map(d=>t.find(u=>u.id===d.lesson_id)?.title||`Урок #${d.lesson_id}`),l=o.source_type==="quran"&&o.surah_number&&o.ayah_from?`${String(o.surah_number).padStart(3,"0")}${String(o.ayah_from).padStart(3,"0")}`:null;return`
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${o.verification_status==="verified"?"ok":"warn"}">
                      ${o.verification_status==="verified"?"✓ Проверено редактором":o.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${m(o.source_type)}</span>
                    ${Ct(o.audio_url)}
                  </div>
                  <div class="row">
                    ${o.audio_url?`<button type="button" class="icon-btn" data-play-src="${m(o.audio_url)}">${Y}</button>`:""}
                    ${l?`<button type="button" class="btn outline sm" data-mirror-husary="${m(o.id)}" data-ayah-code="${l}">
                             🕌 Загрузить чтение аль-Хусари (${l})
                           </button>`:""}
                    <button type="button" class="btn gold sm" data-studio-src="${m(o.id)}">🎙 Загрузить запись</button>
                  </div>
                </div>

                <h3 style="margin:8px 0 4px">${m(o.title)}</h3>
                <div class="ar" style="font-size:24px;margin:6px 0">${m(o.ar_text)}</div>
                <div class="small">«${m(o.ru_translation)}»</div>
                <div class="small muted" style="margin-top:6px">
                  ${o.source_type==="quran"?`Сура ${o.surah_number} «${m(o.surah_name_ru||"")}», аят ${o.ayah_from}`:`Сборник: ${m(o.collection_name||"—")} № ${m(o.hadith_number||"—")} (${m(o.authenticity_grade||"—")})`}
                  ${c.length?` · Привязан к: <b>${m(c.join(", "))}</b>`:""}
                </div>

                <!-- 6 обязательных пунктов проверки редактора (п. 9.6 ТЗ) -->
                <details style="margin-top:12px">
                  <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                    📋 Лист редакционной проверки (6 пунктов ТЗ п. 9.6) и утверждение публикации
                  </summary>
                  <form class="admin-form-box" data-verify-form="${m(o.id)}">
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
                      <input name="reviewer_notes" required value="${m(o.reviewer_notes||"")}" placeholder="Сверено по первоисточнику, одобрено к публикации." />
                    </div>
                    <div class="row">
                      <button type="submit" class="btn sm">✓ Подтвердить проверку (Verified)</button>
                      <button type="button" class="btn outline sm" data-set-draft="${m(o.id)}">Вернуть в Draft</button>
                    </div>
                  </form>
                </details>
              </article>
            `}).join("")}
      </div>
    `,e.querySelectorAll("[data-play-src]").forEach(o=>{o.addEventListener("click",()=>{B.speakArabic("","m",o.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.mirrorHusary||"",l=o.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${l}) в наш Supabase Storage…`,await n();try{const d=await lr({quran_sources:[{source_id:c,ayah_code:l}]});this.flash=d.errors.length?`Ошибка загрузки: ${d.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${l}) сохранена в Supabase Storage!`}catch(d){this.flash=`Ошибка: ${d.message}`}await n()})}),e.querySelectorAll("[data-studio-src]").forEach(o=>{o.addEventListener("click",()=>{const c=i.find(l=>l.id===o.dataset.studioSrc);c&&ct.open({kind:"source",id:c.id,label:c.title,arText:c.ar_text,currentAudioUrl:c.audio_url,disableAiTts:c.source_type==="quran"},()=>n())})}),e.querySelectorAll("[data-verify-form]").forEach(o=>{o.addEventListener("submit",async c=>{c.preventDefault();const l=o.dataset.verifyForm||"",d=new FormData(o),{error:u}=await k.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:r,reviewed_at:new Date().toISOString(),reviewer_notes:String(d.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",l);this.flash=u?`Ошибка верификации: ${u.message}`:"✓ Источник верифицирован и разрешён к публикации!",n()})}),e.querySelectorAll("[data-set-draft]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.setDraft||"",{error:l}=await k.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",c);this.flash=l?`Ошибка: ${l.message}`:"Источник переведён в статус Draft.",n()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.currentTarget),d={source_type:String(c.get("source_type")||"quran"),title:String(c.get("title")||"").trim(),ar_text:String(c.get("ar_text")||"").trim(),ru_translation:String(c.get("ru_translation")||"").trim(),surah_number:c.get("surah_number")?Number(c.get("surah_number")):null,surah_name_ru:String(c.get("surah_name_ru")||"").trim()||null,ayah_from:c.get("ayah_from")?Number(c.get("ayah_from")):null,ayah_to:c.get("ayah_from")?Number(c.get("ayah_from")):null,collection_name:String(c.get("collection_name")||"").trim()||null,hadith_number:String(c.get("hadith_number")||"").trim()||null,authenticity_grade:String(c.get("authenticity_grade")||"")||null,bibliography_ref:String(c.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:u,error:p}=await k.from("islamic_sources").insert(d).select("id").single();if(p||!u){this.flash=`Ошибка сохранения источника: ${p?.message||""}`,n();return}const h=Number(c.get("lesson_id")||0);h>0&&await k.from("content_source_links").insert({source_id:u.id,lesson_id:h,target_type:"lesson",target_id:h}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",n()})}async renderTranslationsTab(e,t){const{languages:r,translations:n}=await Mc();e.innerHTML=`
      <div class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 8px">🌍 Поддерживаемые языки платформы (п. 10 ТЗ)</h3>
        <div class="row">
          ${r.map(i=>`
            <label class="seg-btn ${i.is_active?"active":""}" style="cursor:pointer">
              <input type="checkbox" data-toggle-lang="${m(i.code)}" ${i.is_active?"checked":""} style="margin-right:6px" />
              ${m(i.name)} (${m(i.code)})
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
              ${r.map(i=>`<option value="${m(i.code)}">${m(i.name)} (${m(i.code)})</option>`).join("")}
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
        <h3 style="margin:0 0 10px">Реестр переводов (${n.length})</h3>
        ${n.length===0?'<p class="small muted">Дополнительные переводы на узбекский, татарский и таджикский языки пока не добавлены.</p>':`
          <div class="list-stack">
            ${n.map(i=>`
              <div class="admin-item-row">
                <div>
                  <span class="badge">${m(i.lang)}</span>
                  <span class="badge">${m(i.entity_type)} #${m(i.entity_id)} · ${m(i.field)}</span>
                  <div style="font-weight:700;margin-top:4px">${m(i.text)}</div>
                </div>
                <select
                  class="admin-select"
                  data-tr-entity="${m(i.entity_type)}"
                  data-tr-id="${m(i.entity_id)}"
                  data-tr-field="${m(i.field)}"
                  data-tr-lang="${m(i.lang)}"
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
    `,e.querySelectorAll("[data-toggle-lang]").forEach(i=>{i.addEventListener("change",async()=>{await k.from("languages").update({is_active:i.checked}).eq("code",i.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",t()})}),e.querySelectorAll("[data-tr-entity]").forEach(i=>{i.addEventListener("change",async()=>{await k.from("translations").update({status:i.value,updated_at:new Date().toISOString()}).eq("entity_type",i.dataset.trEntity||"").eq("entity_id",i.dataset.trId||"").eq("field",i.dataset.trField||"").eq("lang",i.dataset.trLang||""),this.flash="Статус перевода обновлён.",t()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async i=>{i.preventDefault();const a=new FormData(i.currentTarget),{error:o}=await k.from("translations").upsert({lang:String(a.get("lang")),entity_type:String(a.get("entity_type")),entity_id:String(a.get("entity_id")).trim(),field:String(a.get("field")).trim(),text:String(a.get("text")).trim(),status:String(a.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=o?`Ошибка: ${o.message}`:"✓ Перевод сохранён!",t()})}renderImportTab(e,t,r,n){const i=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),a=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
              ${t.map(p=>`<option value="${p.id}" ${p.id===this.selectedLessonId?"selected":""}>#${p.id} · ${m(p.title)}</option>`).join("")}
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

        <textarea id="imp-textarea" class="admin-textarea" rows="8" placeholder="Вставьте сюда JSON или CSV...">${m(this.importRawText)}</textarea>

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
                ${this.dryRunReport.rows.map(p=>`
                  <tr>
                    <td>${p.rowNum}</td>
                    <td>${p.valid?'<span class="badge ok">✓ OK</span>':'<span class="badge" style="color:var(--danger)">✕ Ошибка</span>'}</td>
                    <td class="ar" style="font-size:20px">${m(p.summaryAr)}</td>
                    <td>${m(p.summaryRu)}</td>
                    <td class="small" style="color:var(--danger)">${m(p.errors.join("; "))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `:""}
    `;const o=e.querySelector("#imp-lesson"),c=e.querySelector("#imp-kind"),l=e.querySelector("#imp-format"),d=e.querySelector("#imp-textarea");o?.addEventListener("change",()=>{this.selectedLessonId=Number(o.value)}),c?.addEventListener("change",()=>{this.importKind=c.value,this.dryRunReport=null,n()}),l?.addEventListener("change",()=>{this.importFormat=l.value,this.dryRunReport=null,n()}),d?.addEventListener("input",()=>{this.importRawText=d.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?a:i,this.dryRunReport=null,n()});const u=e.querySelector("#imp-file");u?.addEventListener("change",async()=>{const p=u.files?.[0];p&&(this.importFormat=p.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await p.text(),this.dryRunReport=null,n())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=zc(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(p){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${p.message}`}n()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const p=await Vc(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${p}!`,this.dryRunReport=null,await r.onCurriculumChanged()}catch(p){this.flash=`Ошибка записи в БД: ${p.message}`}n()}})}async renderStatsTab(e,t,r){const{profiles:n,counts:i}=await Uc();e.innerHTML=`
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <div class="card">
          <div class="small muted">Структура программы</div>
          <div style="font-size:28px;font-weight:800">${i.levels} уровней · ${i.lessons} уроков</div>
          <div class="small muted">Модулей: ${i.modules} · Глав: ${i.chapters}</div>
        </div>
        <div class="card">
          <div class="small muted">Учебная база</div>
          <div style="font-size:28px;font-weight:800">${i.words} слов · ${i.exercises} заданий</div>
          <div class="small muted">Верифицированных исламских источников: <b>${i.verifiedSources}</b></div>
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
          ${n.map(a=>`
            <div class="admin-item-row">
              <div>
                <b>${m(a.full_name||"Без имени")}</b>
                <div class="small muted">ID: ${m(a.id.slice(0,8))}… · XP: ${a.xp} · Серия: ${a.streak} дн.</div>
              </div>
              <select class="admin-select" data-role-user="${m(a.id)}" style="width:auto" ${a.id===t?'disabled title="Нельзя снять роль администратора с самого себя"':""}>
                <option value="student" ${a.role==="student"?"selected":""}>Ученик (student)</option>
                <option value="teacher" ${a.role==="teacher"?"selected":""}>Преподаватель (teacher)</option>
                <option value="admin" ${a.role==="admin"?"selected":""}>Администратор (admin)</option>
              </select>
            </div>
          `).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-role-user]").forEach(a=>{a.addEventListener("change",async()=>{try{await Dc(a.dataset.roleUser||"",a.value),this.flash="Роль пользователя успешно обновлена."}catch(o){this.flash=`Ошибка изменения роли: ${o.message}`}r()})})}}const Jc=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],Qc=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function zs(s){const e=[...s];for(let t=e.length-1;t>0;t--){const r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}function Tt(s){return/[\u0600-\u06FF]/.test(s)}const Yc={ar2ru:"Словарь: арабский → русский",ru2ar:"Словарь: русский → арабский",listen_pick:"Аудирование",build_sentence:"Сборка предложения",fill_blank:"Восстановление пропуска",compose_sentence:"Составление фразы по ситуации",matching:"Установление соответствий",grammar_choice:"Грамматика",dialog_comprehension:"Понимание диалога",reading_comprehension:"Понимание текста",translate_sentence:"Перевод предложения",writing_prompt:"Письменная практика",letter_forms:"Формы букв",harakat_drill:"Огласовки (харакаты)",syllable_reading:"Чтение по слогам",dictation:"Аудиодиктант",pronunciation_repeat:"Произношение и речь"};class zt{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;tilesPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,t){const r=t.exercises;if(!r.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(r[0],t.finalCheckMode);const n=()=>{if(this.index>=r.length){this.renderSummary(e,r.length,t,()=>{this.mount(e,t)});return}const i=r[this.index],a=Math.round(this.index/r.length*100),o=t.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${o?"⭐ Проверка без подсказок":m(Yc[i.type]||i.type)}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} из ${r.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${a}%"></i></div>

          <h3 class="ex-prompt">${m(i.prompt_ru)}</h3>

          ${this.renderPromptStimulus(i,t)}
          ${this.renderInteractiveArea(i,t)}
          ${this.renderFeedbackAndActions(i,t,r.length)}
        </div>
      `,this.bindEvents(e,i,t,n),this.answered!==null&&window.requestAnimationFrame(()=>{e.querySelector("#ex-next")?.scrollIntoView({behavior:"smooth",block:"nearest"})})};n()}prepareQuestion(e,t){this.answered=null,this.lastExpected="",this.selectedOption=null,this.tilesPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const r=e.payload;if(e.type==="build_sentence"||e.type==="compose_sentence"){const n=r.target_tokens||[],i=r.distractors||[];this.tilesPool=zs([...n,...i])}else if(e.type==="dictation"){const n=r.tiles||[];this.tilesPool=t?[]:zs(n)}else if(e.type==="matching"){const n=r.pairs||[];this.matchRightPool=zs(n.map(i=>i.right))}if(e.type==="listen_pick"||e.type==="dictation"){const n=String(r.tts_text||e.prompt_ar||"");(n||e.audio_url)&&window.setTimeout(()=>{B.speakArabic(n,"m",e.audio_url)},220)}}renderPromptStimulus(e,t){const r=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const n=String(r.tts_text||e.prompt_ar||"");return`
        <div class="listen-box">
          <button type="button" class="btn gold" data-play-stimulus="${m(n)}">
            ${Y} <span>Прослушать запись</span>
          </button>
        </div>
      `}if(e.type==="reading_comprehension"&&e.prompt_ar){const n=!t.finalCheckMode&&r.passage_ru?String(r.passage_ru):"";return`
        <div class="reading-passage">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="small muted" style="font-weight:700">Текст для чтения</span>
            ${e.audio_url?`<button type="button" class="btn outline sm" data-play-stimulus="${m(e.prompt_ar)}">${Y} <span>Прослушать текст</span></button>`:""}
          </div>
          <div class="ar" style="font-size:24px">${m(G(e.prompt_ar,t.harakatMode))}</div>
          ${n?`<div class="small muted" style="margin-top:8px">${m(n)}</div>`:""}
        </div>
      `}if(e.prompt_ar){const n=!!e.audio_url||!e.prompt_ar.includes("___")&&!e.prompt_ar.includes("...");return`
        <div class="stimulus-ar">
          <span class="ar">${m(G(e.prompt_ar,t.harakatMode))}</span>
          ${n?`<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${m(e.prompt_ar)}">
                   ${Y}
                 </button>`:""}
        </div>
      `}return""}renderInteractiveArea(e,t){const r=e.payload,n=this.answered!==null;if(Array.isArray(r.options)){const i=r.options,a=Number(r.correct??0);return`
        <div class="options-grid">
          ${i.map((o,c)=>{let l="opt-btn";this.selectedOption===c&&(l+=" selected"),n&&!t.finalCheckMode&&(c===a?l+=" correct":c===this.selectedOption&&(l+=" wrong"));const d=Tt(o)?`<span class="ar" style="font-size:22px">${m(G(o,t.harakatMode))}</span>`:m(o);return`<button type="button" class="${l}" data-opt="${c}" ${n?"disabled":""}>${d}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((i,a)=>`<button type="button" class="word-tile active" data-unpick="${a}" ${n?"disabled":""}>${m(G(this.tilesPool[i],t.harakatMode))}</button>`).join(""):'<span class="small muted" dir="ltr">Нажимайте на слова ниже в правильном порядке…</span>'}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((i,a)=>{const o=this.builtIndices.includes(a);return`<button type="button" class="word-tile ${o?"used":""}" data-pick-tile="${a}" ${o||n?"disabled":""}>${m(G(i,t.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const i=r.pairs||[],a=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${i.map((o,c)=>{const l=this.matchedPairs.has(c);return`
                  <button type="button" class="match-item ${this.matchLeftPick===c?"active":""} ${l?"matched":""}" data-match-left="${c}" ${n?"disabled":""}>
                    ${Tt(o.left)?`<span class="ar" style="font-size:21px">${m(o.left)}</span>`:m(o.left)}
                    ${l?`<span class="match-tag">#${c+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((o,c)=>{let l=null;for(const[d,u]of this.matchedPairs.entries())u===c&&(l=d+1);return`
                  <button type="button" class="match-item ${a.has(c)?"matched":""}" data-match-right="${c}" ${n?"disabled":""}>
                    ${l?`<span class="match-tag">#${l}</span>`:""}
                    ${Tt(o)?`<span class="ar" style="font-size:21px">${m(o)}</span>`:m(o)}
                  </button>
                `}).join("")}
          </div>
        </div>
      `}if(e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"){const i=!t.finalCheckMode&&Array.isArray(r.hint_words)?r.hint_words:[];return`
        <div class="writing-area">
          <textarea
            id="ar-input"
            class="ar ar-textarea"
            dir="rtl"
            rows="2"
            placeholder="اُكْتُبْ هُنا..."
            ${n?"disabled":""}
          >${m(this.textAnswer)}</textarea>

          ${e.type==="dictation"&&this.tilesPool.length?`<div class="small muted" style="margin-top:10px">Слоги для сборки слова:</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${this.tilesPool.map(a=>`<button type="button" class="word-tile" data-insert-syllable="${m(a)}" ${n?"disabled":""}><span class="ar">${m(a)}</span></button>`).join("")}
                 </div>`:""}

          ${i.length?`<div class="small muted" style="margin-top:10px">Опорные слова (нажмите для вставки):</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${i.map(a=>`<button type="button" class="word-tile" data-insert-word="${m(a.trim())}" ${n?"disabled":""}><span class="ar">${m(a.trim())}</span></button>`).join("")}
                 </div>`:""}

          <details id="ar-kbd-details" style="margin-top:10px" ${this.keyboardOpen?"open":""}>
            <summary class="small muted" style="cursor:pointer;user-select:none">Экранная арабская клавиатура</summary>
            <div class="ar-kbd" dir="rtl">
              ${Jc.map(a=>`<button type="button" class="kbd-key ar" data-kbd="${a}" ${n?"disabled":""}>${a}</button>`).join("")}
              ${Qc.map(a=>`<button type="button" class="kbd-key ar" title="${m(a.title)}" data-kbd="${a.char}" ${n?"disabled":""}>${a.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${n?"disabled":""}>Пробел</button>
              <button type="button" class="kbd-key" title="Удалить символ" data-kbd="BACK" ${n?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" title="Очистить поле" data-kbd="CLEAR" ${n?"disabled":""}>Очистить</button>
            </div>
          </details>
        </div>
      `}if(e.type==="pronunciation_repeat"){const i=String(r.target_ru||"");return`
        <div class="speak-box">
          ${i?`<p class="muted small" style="margin:0 0 12px">Транскрипция: <b>${m(i)}</b></p>`:""}
          <div class="row" style="justify-content:center">
            <button type="button" class="btn outline" id="rec-toggle">🎙 Записать свой голос</button>
          </div>
          ${this.recordedAudioUrl?`<div style="margin-top:12px"><audio controls src="${m(this.recordedAudioUrl)}" style="width:100%;max-width:340px"></audio></div>`:'<p class="small muted" style="margin:10px 0 0">Послушайте образец, повторите вслух 2–3 раза и нажмите «Проверить».</p>'}
        </div>
      `}return""}renderFeedbackAndActions(e,t,r){const n=this.canSubmitCurrent(e);return this.answered===null?`
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-submit" style="width:100%" ${n?"":"disabled"}>
            ${t.finalCheckMode?"Принять ответ":"Проверить"}
          </button>
        </div>
      `:t.finalCheckMode?`
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-next" style="width:100%">
            ${this.index+1<r?"Следующий вопрос →":"Завершить проверку"}
          </button>
        </div>
      `:`
      <div class="feedback-box ${this.answered?"ok":"bad"}">
        <b>${this.answered?"✓ Верно!":"✕ Обратите внимание:"}</b>
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">Правильный ответ: <b class="${Tt(this.lastExpected)?"ar":""}">${m(this.lastExpected)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${m(e.explanation)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${this.index+1<r?"Дальше →":"Показать итог"}
        </button>
      </div>
    `}canSubmitCurrent(e){const t=e.payload;if(Array.isArray(t.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const r=t.pairs||[];return this.matchedPairs.size===r.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const t=e.payload;let r=!1,n="",i="";if(Array.isArray(t.options)){const a=t.options,o=Number(t.correct??0);n=this.selectedOption!==null?a[this.selectedOption]:"—",i=a[o]??"",r=this.selectedOption===o}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const a=(t.target_tokens||[]).join(" ");n=this.builtIndices.map(o=>this.tilesPool[o]).join(" "),i=a,r=lt(n)===lt(a)}else if(e.type==="matching"){const a=t.pairs||[];r=a.every((o,c)=>{const l=this.matchedPairs.get(c);return l!==void 0&&this.matchRightPool[l]===o.right}),n=r?"Все пары верны":"Допущена ошибка в сопоставлении пар",i=a.map(o=>`${o.left} → ${o.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const a=t.accepted||[];n=this.textAnswer.trim(),i=a[0]||"";const o=lt(n);r=a.some(c=>lt(c)===o)}else if(e.type==="writing_prompt"){const a=Number(t.min_words||2),o=t.required_any||[];n=this.textAnswer.trim(),i=String(t.sample_answer||"");const c=lt(n),l=c.split(" ").filter(Boolean).length,d=o.length===0||o.some(u=>c.includes(lt(u)));r=l>=a&&d}else e.type==="pronunciation_repeat"&&(r=!0);this.answered=r,this.lastExpected=i,r?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:n,expected:i,explanation:e.explanation})}bindEvents(e,t,r,n){e.querySelectorAll("[data-play-stimulus]").forEach(l=>{l.addEventListener("click",()=>{B.speakArabic(l.dataset.playStimulus||"","m",t.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(l=>{l.addEventListener("click",()=>{this.selectedOption=Number(l.dataset.opt),n()})}),e.querySelectorAll("[data-pick-tile]").forEach(l=>{l.addEventListener("click",()=>{this.builtIndices.push(Number(l.dataset.pickTile)),n()})}),e.querySelectorAll("[data-unpick]").forEach(l=>{l.addEventListener("click",()=>{this.builtIndices.splice(Number(l.dataset.unpick),1),n()})}),e.querySelectorAll("[data-match-left]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.matchLeft);this.matchedPairs.has(d)?this.matchedPairs.delete(d):this.matchLeftPick=d,n()})}),e.querySelectorAll("[data-match-right]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.matchRight);if(this.matchLeftPick!==null){for(const[u,p]of this.matchedPairs.entries())p===d&&this.matchedPairs.delete(u);this.matchedPairs.set(this.matchLeftPick,d),this.matchLeftPick=null,n()}})});const i=e.querySelector("#ar-input"),a=e.querySelector("#ar-kbd-details");a&&a.addEventListener("toggle",()=>{this.keyboardOpen=a.open});const o=(l,d)=>{if(this.textAnswer=l,i){i.value=l;const p=d??l.length;i.focus();try{i.setSelectionRange(p,p)}catch{}}const u=e.querySelector("#ex-submit");u&&(u.disabled=!this.canSubmitCurrent(t))};i&&i.addEventListener("input",()=>{this.textAnswer=i.value;const l=e.querySelector("#ex-submit");l&&(l.disabled=!this.canSubmitCurrent(t))}),e.querySelectorAll("[data-insert-word]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=(l.dataset.insertWord||"").trim();if(!d)return;const u=i?i.value:this.textAnswer,p=i?i.selectionStart??u.length:u.length,h=i?i.selectionEnd??u.length:u.length,f=u.slice(0,p),g=u.slice(h),b=f.length>0&&!/\s$/.test(f),w=g.length===0||!/^\s/.test(g),y=`${b?" ":""}${d}${w?" ":""}`,_=f+y+g;o(_,f.length+y.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=l.dataset.insertSyllable||"";if(!d)return;const u=i?i.value:this.textAnswer,p=i?i.selectionStart??u.length:u.length,h=i?i.selectionEnd??u.length:u.length,f=u.slice(0,p),g=u.slice(h),b=f+d+g;o(b,f.length+d.length)})}),e.querySelectorAll("[data-kbd]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=l.dataset.kbd||"",u=i?i.value:this.textAnswer,p=i?i.selectionStart??u.length:u.length,h=i?i.selectionEnd??u.length:u.length;if(d==="CLEAR"){o("",0);return}if(d==="BACK"){if(p!==h){const w=u.slice(0,p)+u.slice(h);o(w,p)}else if(p>0){const w=Array.from(u.slice(0,p));w.pop();const y=w.join("");o(y+u.slice(h),y.length)}return}const f=u.slice(0,p),g=u.slice(h),b=f+d+g;o(b,f.length+d.length)})});const c=e.querySelector("#rec-toggle");c&&c.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{const l=await navigator.mediaDevices.getUserMedia({audio:!0}),d=new MediaRecorder(l),u=[];d.ondataavailable=p=>u.push(p.data),d.onstop=()=>{l.getTracks().forEach(h=>h.stop());const p=new Blob(u,{type:d.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(p),n()},this.mediaRecorder=d,d.start(),c.textContent="■ Остановить запись"}catch{c.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(t),r.finalCheckMode&&(this.index++,this.index<r.exercises.length&&this.prepareQuestion(r.exercises[this.index],!0)),n()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<r.exercises.length&&this.prepareQuestion(r.exercises[this.index],r.finalCheckMode),n(),window.requestAnimationFrame(()=>{e.scrollIntoView({behavior:"smooth",block:"nearest"})})})}renderSummary(e,t,r,n){const i=t>0?Math.round(this.correctCount/t*100):100,a=i>=90;r.onComplete&&r.onComplete(i,this.mistakes),e.innerHTML=`
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${a?"ok":"warn"}">
          ${r.finalCheckMode?a?"⭐ Золотой результат урока!":"Проверка завершена":"Практика завершена"}
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${i}%</div>
        <p class="muted" style="margin:0 0 16px">
          Правильных ответов: <b>${this.correctCount}</b> из <b>${t}</b>.
          ${r.finalCheckMode&&!a?"Наберите 90% и выше без подсказок, чтобы закрыть урок на золото.":""}
        </p>
        <div class="row" style="justify-content:center">
          <button type="button" class="btn" id="ex-restart">Пройти ещё раз</button>
        </div>
      </div>

      ${this.mistakes.length?`
        <h3 style="margin:22px 0 10px">Разбор допущенных ошибок (${this.mistakes.length})</h3>
        <div class="list-stack">
          ${this.mistakes.map(o=>`
            <div class="card">
              <div style="font-weight:700;margin-bottom:6px">${m(o.prompt)}</div>
              <div class="small muted">Ваш ответ: <span style="color:var(--danger)">${m(o.yours)}</span></div>
              <div class="small">Правильно: <b class="${Tt(o.expected)?"ar":""}">${m(o.expected)}</b></div>
              ${o.explanation?`<div class="small muted" style="margin-top:6px">${m(o.explanation)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",n)}}const Cn='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',Pn='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',jn='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',qn='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',Nn='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',kr='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',ji='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',qi='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',Xc='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',Zc='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',ed='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',td='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',sd='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',pe='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',cr='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function Mn(s){return s==="placement"?"Вступительный тест":s==="chapter"?"Экзамен после главы":s==="module"?"Экзамен после модуля":s==="level"?"Итоговый экзамен уровня":"Авторский экзамен"}async function Un(s){const[e,t,r,n,i]=await Promise.all([k.from("exams").select("*").order("created_at",{ascending:!0}),k.from("levels").select("*").order("number"),k.from("modules").select("id, level_id, status"),k.from("chapters").select("id, module_id, status"),s?k.from("exam_attempts").select("*").eq("student_id",s).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(e.error)throw e.error;const a=(t.data??[]).filter(u=>u.status==="published"),o=new Set(a.map(u=>u.id)),c=new Set((r.data??[]).filter(u=>u.status==="published"&&o.has(u.level_id)).map(u=>u.id)),l=new Set((n.data??[]).filter(u=>u.status==="published"&&c.has(u.module_id)).map(u=>u.id));return{exams:(e.data??[]).filter(u=>u.status==="published"&&(u.level_id===null||o.has(u.level_id))&&(u.module_id===null||c.has(u.module_id))&&(u.chapter_id===null||l.has(u.chapter_id))),attempts:i.data??[],levels:a}}async function rd(s){const{data:e,error:t}=await k.rpc("get_exam_questions",{p_exam_id:s});if(t)throw t;return e??[]}async function Dn(s){const{data:e,error:t}=await k.rpc("submit_exam_attempt",{p_exam_id:s.examId,p_score_pct:s.scorePct,p_answers:s.mistakes,p_breakdown:s.breakdown,p_recommended_level_num:s.recommendedLevelNumber??null});if(t)throw t;return e}async function nd(s){const{error:e}=await k.rpc("apply_placement_level",{p_level_number:s});if(e)throw e}async function id(s){const{error:e}=await k.from("exams").insert({scope:s.scope,title:s.title,level_id:s.level_id,module_id:s.module_id,chapter_id:s.chapter_id,config:{question_count:s.question_count},time_limit_min:s.time_limit_min,pass_pct:s.pass_pct,status:s.status,created_by:s.created_by,show_results:!0});if(e)throw e}function ad(s,e,t=!0){const r={t0:{label:"Уровень 0 · Письменность и чтение огласовок",correct:0,total:0},t1:{label:"Уровень 1 · Приветствие, именное предложение и род",correct:0,total:0},t2:{label:"Уровень 2 · Глагол настоящего времени, предлоги и идафа",correct:0,total:0},t35:{label:"Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста",correct:0,total:0}};let n=0,i=0,a=0,o=0,c=0,l=0,d=0,u=0;for(const b of s){const w=Number(b.payload?.placement_tier??0),y=!e.has(b.prompt_ru);w===0?(i++,y&&n++,r.t0.total++,y&&r.t0.correct++):w===1?(o++,y&&a++,r.t1.total++,y&&r.t1.correct++):w===2?(l++,y&&c++,r.t2.total++,y&&r.t2.correct++):(u++,y&&d++,r.t35.total++,y&&r.t35.correct++)}let p=t?0:1,h=t?"Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.":"Рекомендуем начать с Уровня 1 (Начальный I), чтобы последовательно освоить приветствия, именное предложение, базовые диалоги и словарь.";(!t||i===0||n>=Math.ceil(i*.75))&&(t&&i>0&&(p=1,h="Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I)."),o>0&&a>=Math.ceil(o*.75)&&(p=2,h="Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).",l>0&&c>=Math.ceil(l*.66)&&(p=3,h="Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).",u>0&&d>=3&&(p=d===u?5:4,h=p===5?"Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).":"Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II)."))));const g=t&&i>0?[r.t0,r.t1,r.t2,r.t35]:[r.t1,r.t2,r.t35];return{recommendedLevelNumber:p,tierScores:g,summaryText:h}}class od{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,t){this.stopTimer(),e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка экзаменов и вступительного теста…</p></div>';try{let{exams:r,attempts:n,levels:i}=await Un(t.studentId);const a=async()=>{await t.onProfileUpdated();const d=await Un(t.studentId);r=d.exams,n=d.attempts,i=d.levels,l()},o=async d=>{const u=t.progression?.isExamUnlocked(d)??{unlocked:!0,reason:null};if(!u.unlocked){this.flash=u.reason||"Этот экзамен откроется после прохождения предыдущих этапов.",l();return}t.onClearFocusExam?.(),e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подготовка экзаменационного билета…</p></div>';try{const p=await rd(d.id);if(!p.length){this.flash="В этом экзамене пока нет опубликованных вопросов.",l();return}this.activeExam=d,this.activeQuestions=p,this.remainingSec=d.time_limit_min*60,c()}catch(p){this.flash=`Не удалось запустить экзамен: ${p.message}`,l()}},c=()=>{const d=this.activeExam;if(!d)return;this.stopTimer();const u=w=>{const y=Math.floor(Math.max(0,w)/60),_=Math.max(0,w)%60;return`${String(y).padStart(2,"0")}:${String(_).padStart(2,"0")}`},p=i.some(w=>w.number===0),h=p?d.title:d.title.replace(/Уровни\s*0[–-]5/gi,"Уровни 1–5");e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">← Выйти из экзамена</button>
            <div class="row" style="gap:10px">
              <span class="badge">${m(Mn(d.scope))}</span>
              ${d.scope!=="placement"?`<span class="badge warn">Проходной балл: ${d.pass_pct}%</span>`:`<span class="badge ok">Диагностика Уровней ${p?"0":"1"}–5</span>`}
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${u(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${m(h)}</h2>
            <p class="small muted" style="margin:0">
              Во время экзамена подсказки и правильные ответы скрыты. Полный результат и подробный разбор ошибок откроются сразу после ответа на все вопросы (${this.activeQuestions.length}).
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),B.stop(),this.activeExam=null,l()});let f=!1;const g=async(w,y)=>{if(f)return;f=!0,this.stopTimer();const _=e.querySelector("#exam-runner-slot");if(!_)return;if(d.scope==="placement"){try{localStorage.setItem("ar_placement_done","1")}catch{}const x=new Set(y.map(W=>W.prompt)),T=i.some(W=>W.number===0),C=ad(this.activeQuestions,x,T),M=i.find(W=>W.number===C.recommendedLevelNumber);if(t.studentId)try{await Dn({examId:d.id,scorePct:w,mistakes:y.map(W=>({prompt:W.prompt,yours:W.yours,expected:W.expected})),breakdown:{tiers:C.tierScores},recommendedLevelNumber:C.recommendedLevelNumber}),await t.onProfileUpdated()}catch{}const F=document.createElement("div");F.className="card",F.style.marginBottom="16px",F.style.borderColor="var(--brand)",F.innerHTML=`
              <span class="badge ok">🎯 Результат вступительной диагностики</span>
              <h2 style="margin:8px 0 6px">
                Рекомендуемый старт: ${m(M?M.title:`Уровень ${C.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${m(C.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${C.tierScores.map(W=>{const R=W.total>0?Math.round(W.correct/W.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${m(W.label)}</span>
                          <b>${W.correct} из ${W.total} (${R}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${R}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${t.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ✓ Установить «${m(M?M.title:`Уровень ${C.recommendedLevelNumber}`)}» как мой текущий уровень
                       </button>`:`<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ✓ Применить «${m(M?M.title:`Уровень ${C.recommendedLevelNumber}`)}» сейчас
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         Войти и сохранить в аккаунт
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">К списку экзаменов</button>
              </div>
            `,_.prepend(F),F.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{Ln(C.recommendedLevelNumber),await nd(C.recommendedLevelNumber),this.activeExam=null,this.flash=`✓ Ваш текущий уровень обучения установлен: ${M?M.title:`Уровень ${C.recommendedLevelNumber}`}!`,await a()}),F.querySelector("#exam-guest-apply-level")?.addEventListener("click",async()=>{Ln(C.recommendedLevelNumber),this.activeExam=null,this.flash=`✓ На этом устройстве применён уровень: ${M?M.title:`Уровень ${C.recommendedLevelNumber}`}!`,await a()}),F.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,t.onRequireSignIn()}),F.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,a()});return}const S=w>=d.pass_pct;S&&jc(d.id);let E=null;if(t.studentId)try{E=await Dn({examId:d.id,scorePct:w,mistakes:y.map(x=>({prompt:x.prompt,yours:x.yours,expected:x.expected})),breakdown:{total:this.activeQuestions.length,mistakes:y.length}})}catch{}S&&await t.onProfileUpdated();const $=document.createElement("div");$.className="card",$.style.marginBottom="16px",$.style.borderColor=S?"var(--ok)":"var(--danger)",$.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${S?"ok":"danger-badge"}">
                ${S?`✓ Экзамен успешно сдан! (порог ${d.pass_pct}%)`:`✕ Экзамен пока не сдан (нужно от ${d.pass_pct}%)`}
              </span>
              ${E?`<span class="small muted">Попытка № ${E.attempt_no} сохранена</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${S?"Поздравляем! При первой успешной сдаче экзамена начисляется +40 очков опыта.":"Изучите разбор ошибок ниже, повторите материал урока и попробуйте пересдать экзамен."}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">← Вернуться к экзаменам</button>
          `,_.prepend($),$.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,a()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const w=e.querySelector("#exam-timer-badge");w&&(w.textContent=`⏱ ${u(this.remainingSec)}`,this.remainingSec<=60&&(w.classList.remove("ok"),w.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),g(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}]))},1e3);const b=e.querySelector("#exam-runner-slot");b&&new zt().mount(b,{exercises:this.activeQuestions,harakatMode:t.harakatMode,finalCheckMode:!0,onComplete:g})},l=()=>{const d=i.some(_=>_.number===0),u=i[0]?.number??(d?0:1),p=r.find(_=>_.scope==="placement"&&_.status==="published"),h=r.filter(_=>_.scope!=="placement"),f=this.scopeFilter==="all"?h:h.filter(_=>_.scope===this.scopeFilter),g=t.profile?.role==="admin"||t.profile?.role==="teacher",b=i.find(_=>_.id===t.profile?.current_level_id),w=t.focusExamId?h.find(_=>_.id===t.focusExamId):void 0,y=w?t.progression?.isExamUnlocked(w)??{unlocked:!0,reason:null}:null;e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${m(this.flash)}</b></div>`:""}

          ${w&&y?.unlocked?`
            <div class="card" style="margin-bottom:16px;border-color:var(--gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
              <div>
                <span class="badge ok">Рубежный контроль готов к сдаче</span>
                <h3 style="margin:6px 0 2px">${m(w.title)}</h3>
                <div class="small muted">Лимит ${w.time_limit_min} мин. · Проходной балл ${w.pass_pct}% — после сдачи откроется следующий этап программы.</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${m(w.id)}">Начать экзамен сейчас →</button>
            </div>
          `:""}

          <!-- Карточка Вступительного тестирования (п. 13 ТЗ) -->
          ${p?`
            <section class="hero" style="margin-bottom:22px">
              <div>
                <span class="badge" style="background:rgba(255,255,255,.18);color:#fff">
                  Вступительное тестирование · Уровни ${u}–5
                </span>
                <h1 style="margin:8px 0 8px;font-size:clamp(22px,3vw,32px)">
                  Не начинайте с самого начала, если уже знаете базу
                </h1>
                <p style="margin:0 0 14px">
                  Пройдите диагностический тест (${d?"от алфавита и огласовок":"от базовых приветствий и именного предложения"} до глаголов, идафы, частиц إِنَّ / كَانَ и чтения текста). Система определит ваш уровень и настроит программу под вас.
                </p>
                <div class="row">
                  <button type="button" class="btn gold" id="btn-start-placement">
                    🧭 ${t.profile?.placement_completed_at?"Пройти диагностику повторно":"Определить мой уровень"}
                  </button>
                  ${b?`<span class="badge" style="background:rgba(255,255,255,.18);color:#fff">
                           Ваш текущий уровень: ${m(b.title)}
                         </span>`:""}
                </div>
              </div>
              <div class="hero-ar ar">تَحْدِيدُ الْمُسْتَوَى</div>
            </section>
          `:""}

          <!-- Фильтры экзаменов + конструктор для преподавателя/админа (Часть 8 ТЗ) -->
          <div class="row" style="justify-content:space-between;margin-bottom:14px">
            <div class="row" style="gap:6px">
              <button type="button" class="seg-btn ${this.scopeFilter==="all"?"active":""}" data-ex-filter="all">
                Все экзамены (${h.length})
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="chapter"?"active":""}" data-ex-filter="chapter">
                После главы
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="module"?"active":""}" data-ex-filter="module">
                После модуля
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="level"?"active":""}" data-ex-filter="level">
                После уровня
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="group_custom"?"active":""}" data-ex-filter="group_custom">
                Экзамены преподавателя
              </button>
            </div>
          </div>

          ${g?`
            <details class="card" style="margin-bottom:16px">
              <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
                + Создать новый экзамен (для главы, модуля, уровня или авторский срез преподавателя)
              </summary>
              <form id="form-create-exam" class="admin-form-box">
                <div class="grid" style="margin-top:0">
                  <div class="field">
                    <label class="small">Вид экзамена</label>
                    <select name="scope" class="admin-select">
                      <option value="chapter">Экзамен после главы (chapter)</option>
                      <option value="module">Экзамен после модуля (module)</option>
                      <option value="level">Итоговый экзамен уровня (level)</option>
                      <option value="group_custom">Авторский экзамен преподавателя (group_custom)</option>
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к уровню</label>
                    <select name="level_id" class="admin-select">
                      <option value="">Любой уровень</option>
                      ${i.map(_=>`<option value="${_.id}">${m(_.title)}</option>`).join("")}
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к главе (необязательно)</label>
                    <select name="chapter_id" class="admin-select">
                      <option value="">Все главы выбранного уровня</option>
                      ${(t.overview?.chapters??[]).map(_=>`<option value="${_.id}">${m(_.title)}</option>`).join("")}
                    </select>
                  </div>
                </div>
                <div class="field">
                  <label class="small">Название экзамена *</label>
                  <input name="title" required placeholder="Например: Контрольный срез по Модулю 1.1" />
                </div>
                <div class="grid" style="margin-top:0">
                  <div class="field">
                    <label class="small">Кол-во случайных вопросов</label>
                    <input name="question_count" type="number" min="3" max="40" value="10" required />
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
                <button type="submit" class="btn sm">Опубликовать экзамен</button>
              </form>
            </details>
          `:""}

          <!-- Список экзаменов -->
          <div class="grid" style="margin-top:0">
            ${f.map(_=>{const S=n.filter(C=>C.exam_id===_.id),E=S.reduce((C,M)=>Math.max(C,M.score_pct??0),0),$=S.some(C=>C.passed)||!!t.progression?.passedExamIds.has(_.id),x=_.config?.question_count??10,T=t.progression?.isExamUnlocked(_)??{unlocked:!0,reason:null};return`
                  <article class="card ${T.unlocked?"":"is-locked"}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${m(Mn(_.scope))}</span>
                        ${T.unlocked?$?`<span class="badge ok">✓ Сдан${E>0?` · ${E}%`:""}</span>`:S.length>0?`<span class="badge warn">Лучший: ${E}%</span>`:"":`<span class="badge lock-badge">${pe} <span>По очереди</span></span>`}
                      </div>
                      <h3 style="margin:10px 0 6px">${m(_.title)}</h3>
                      <p class="small muted" style="margin:0 0 12px">
                        Случайная выборка до <b>${x}</b> заданий · Лимит <b>${_.time_limit_min} мин.</b> · Проходной балл <b>${_.pass_pct}%</b> (+40 очков).
                      </p>
                      ${!T.unlocked&&T.reason?`<div class="gate-lock-note" style="margin:0 0 12px">${pe} <span>${m(T.reason)}</span></div>`:""}
                    </div>
                    <button
                      type="button"
                      class="btn ${T.unlocked?$?"outline":"":"outline"} sm"
                      data-start-exam="${m(_.id)}"
                      ${T.unlocked?"":"disabled"}
                    >
                      ${T.unlocked?S.length>0||$?"Пройти ещё раз →":"Начать экзамен →":"Откроется по мере учёбы"}
                    </button>
                  </article>
                `}).join("")}
          </div>

          <!-- История попыток экзаменов ученика -->
          <section class="card" style="margin-top:22px">
            <h3 style="margin:0 0 10px">📜 История ваших экзаменационных попыток (${n.length})</h3>
            ${t.studentId?n.length===0?'<p class="small muted" style="margin:0">Вы ещё не сдавали экзамены. Начните со Вступительного тестирования или экзамена первой главы.</p>':`
              <div class="table-wrap">
                <table class="gram-table">
                  <thead>
                    <tr>
                      <th>Экзамен</th>
                      <th>Попытка</th>
                      <th>Результат</th>
                      <th>Статус</th>
                      <th>Дата</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${n.map(_=>{const S=r.find(x=>x.id===_.exam_id),E=_.recommended_level_id?i.find(x=>x.id===_.recommended_level_id):void 0,$=_.finished_at?new Date(_.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${m(S?.title||"Экзамен")}</b></td>
                            <td>#${_.attempt_no}</td>
                            <td><b>${_.score_pct??0}%</b></td>
                            <td>
                              ${S?.scope==="placement"?`<span class="badge ok">Рекомендован: ${m(E?.code||`L${u}`)}</span>`:_.passed?'<span class="badge ok">✓ Сдан</span>':'<span class="badge danger-badge">Не сдан</span>'}
                            </td>
                            <td class="small muted">${m($)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:'<p class="small muted" style="margin:0">Войдите в аккаунт, чтобы сохранять историю попыток и получать очки за экзамены.</p>'}
          </section>
        `,e.querySelector("#btn-start-placement")?.addEventListener("click",()=>{p&&o(p)}),e.querySelectorAll("[data-ex-filter]").forEach(_=>{_.addEventListener("click",()=>{this.scopeFilter=_.dataset.exFilter||"all",l()})}),e.querySelectorAll("[data-start-exam]").forEach(_=>{_.addEventListener("click",()=>{const S=r.find(E=>E.id===_.dataset.startExam);S&&o(S)})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async _=>{_.preventDefault();const S=new FormData(_.currentTarget);try{const E=S.get("chapter_id")?Number(S.get("chapter_id")):null;let $=null;E&&t.overview&&($=t.overview.chapters.find(x=>x.id===E)?.module_id??null),await id({scope:String(S.get("scope")||"group_custom"),title:String(S.get("title")||"").trim(),level_id:S.get("level_id")?Number(S.get("level_id")):null,module_id:$,chapter_id:E,question_count:Number(S.get("question_count")||10),time_limit_min:Number(S.get("time_limit_min")||15),pass_pct:Number(S.get("pass_pct")||80),status:"published",created_by:t.studentId}),this.flash="✓ Новый экзамен создан и опубликован!",await a()}catch(E){this.flash=`Ошибка создания экзамена: ${E.message}`,l()}})};l()}catch(r){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки экзаменов: ${m(r.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const Ni="ar_last_lesson_id",ld="ar_placement_done";function cd(s){try{localStorage.setItem(Ni,String(s))}catch{}}function dd(){try{const s=localStorage.getItem(Ni),e=s?Number(s):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function ud(s,e){const t=e.overview,r=t?.levels??[],n=t?.modules??[],i=t?.chapters??[],a=(t?.lessons??[]).filter(A=>A.status==="published"),o=new Set(a.map(A=>A.id)),c=e.profile,l=Es(),d=new Set,u=new Set;for(const[A,j]of Object.entries(l)){const U=Number(A);o.has(U)&&(j.best_score>=fe&&d.add(U),j.golden&&u.add(U))}let p=0,h=0,f=!1;if(e.userId){const A=yr(c?.tz||"Europe/Moscow");try{const[j,U,le,ce]=await Promise.all([k.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),k.from("word_progress").select("stage, known").eq("student_id",e.userId),k.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),k.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",A).maybeSingle()]);for(const z of j.data??[])o.has(z.lesson_id)&&((z.best_score>=fe||z.completed_at)&&d.add(z.lesson_id),z.golden&&u.add(z.lesson_id));p=(U.data??[]).filter(z=>ks(z)).length,h=(le.data??[]).filter(z=>z.passed&&z.exams?.scope!=="placement").length,f=!!ce.data?.completed_at}catch{}}const g=e.progression??null,b=A=>!g||g.unlockedLessonIds.has(A),w=c?.current_level_id?r.find(A=>A.id===c.current_level_id):void 0,y=dd(),_=y&&b(y)?a.find(A=>A.id===y):void 0,S=(()=>{if(!_)return;const A=i.find(U=>U.id===_.chapter_id),j=A?n.find(U=>U.id===A.module_id):void 0;return j?r.find(U=>U.id===j.level_id):void 0})(),E=r.find(A=>n.some(j=>j.level_id===A.id)&&(!g||g.unlockedLevelIds.has(A.id))),$=r.find(A=>n.some(j=>j.level_id===A.id)),x=(w&&(!g||g.unlockedLevelIds.has(w.id))?w:void 0)??S??E??$??r[0]??null,T=x?n.filter(A=>A.level_id===x.id):[],C=T.flatMap(A=>i.filter(j=>j.module_id===A.id).flatMap(j=>a.filter(U=>U.chapter_id===j.id))),M=C.filter(A=>d.has(A.id)).length,F=Math.max(1,C.length),W=C.length>0?Math.min(100,Math.round(M/F*100)):0,R=C.filter(A=>b(A.id)),q=a.filter(A=>b(A.id));let I;if(_&&!d.has(_.id))I=_;else if(_&&d.has(_.id)){const A=R.findIndex(j=>j.id===_.id);A>=0&&(I=R.slice(A+1).find(j=>!d.has(j.id))||R.find(j=>!d.has(j.id)))}I||(I=R.find(A=>!d.has(A.id))||q.find(A=>!d.has(A.id))||_||R[R.length-1]||q[0]||a[0]);const H=(()=>{const A=C.length>0?C:a,j=A.filter(ce=>b(ce.id)&&!d.has(ce.id)),U=A.find(ce=>!b(ce.id)),le=[...j.slice(0,3)];return U&&le.length<3&&le.push(U),le.length>0?le:R.slice(0,3)})(),te=(()=>{try{return localStorage.getItem(ld)==="1"}catch{return!1}})(),ge=!c?.placement_completed_at&&!te;let se="Следующий шаг",oe=I?I.title:"Выберите модуль для старта",ve="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",re="Продолжить урок →",ke=()=>{I?e.onOpenLesson(I):e.onOpenStudyAll()};const De=T.flatMap(A=>i.filter(j=>j.module_id===A.id)),P=g?De.find(A=>{const j=g.chapters.get(A.id);return!!(j&&j.unlocked&&!j.completed)}):void 0,D=P?g?.chapters.get(P.id):void 0,ue=g?T.find(A=>{const j=g.modules.get(A.id);return!!(j&&j.unlocked&&j.chaptersOk&&!j.completed)}):void 0,ye=ue?g?.modules.get(ue.id):void 0;ge&&d.size===0?(se="Старт обучения",oe="Определите свой точный уровень за 5 минут",ve="Вступительная диагностика проверит чтение и базовую грамматику, чтобы начать с подходящего уровня.",re="Пройти тест уровня →",ke=e.onOpenPlacement):ye?.moduleExamId&&e.onOpenExamId?(se="Рубеж модуля",oe=ye.moduleExamTitle||"Сдайте итоговый экзамен модуля",ve="Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.",re="Сдать экзамен модуля →",ke=()=>e.onOpenExamId?.(ye.moduleExamId)):P&&D&&D.lessonsOk&&!D.wordsOk?(se="Рубеж главы · Слова",oe=`Закрепите 70% слов: ${P.title}`,ve=`Все уроки главы сданы! В Практике освоено ${D.wordsPracticed} из ${D.wordsTotal} слов (нужно минимум ${D.wordsRequired}).`,re="Закрепить слова главы →",ke=()=>{if(e.onPracticeChapterWords){const A=D.unpracticedWordIds.length>0?D.unpracticedWordIds:D.wordIds;e.onPracticeChapterWords(P.title,A,D.wordIds)}else e.onOpenDailyNorm()}):D&&D.examReady&&!D.examPassed&&D.chapterExamId?(se="Рубеж главы · Экзамен",oe=D.chapterExamTitle||"Сдайте экзамен главы",ve="Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.",re="Сдать экзамен главы →",ke=()=>{e.onOpenExamId?e.onOpenExamId(D.chapterExamId):e.onOpenExams()}):e.userId&&!f?(se="Ежедневный ритм",oe=c?.daily_goal?`Норма дня: ${c.daily_goal} новых слов и повторение`:"Настройте ежедневную норму слов",ve="Регулярное интервальное повторение удерживает арабскую лексику и корни в активной памяти.",re="Выполнить норму →",ke=e.onOpenDailyNorm):C.length>0&&M>=C.length&&(se="Аттестация уровня",oe="Все уроки текущего уровня пройдены",ve="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",re="Открыть экзамены →",ke=e.onOpenExams);const Be=[{label:"Пройдено уроков",value:`${d.size} ${u.size>0?`(золотых: ${u.size})`:""}`.trim(),accent:d.size>0},{label:"Слова и экзамены",value:`${p} слов · ${h} экз.`,accent:p>0||h>0},{label:"Серия и опыт",value:`${c?.streak??0} дн. · ${c?.xp??0} XP`,accent:(c?.streak??0)>0||(c?.xp??0)>0}],Re=c?.role==="teacher"||c?.role==="admin",Fe=c?.role==="admin";s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${m(e.flash)}</div>`:""}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">Arabic Room · Образовательная программа</span>
          ${x?`<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   Текущий уровень: ${m(x.code)} · ${m(x.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}
                 </span>`:""}
        </div>
        <h1>Системный путь от первой буквы до первоисточников</h1>
        <p class="hero-sub">
          Последовательное освоение арабского языка: живые диалоги, связные книжные тексты, грамматика, интервальное повторение слов и проверенные исламские источники.
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>Прогресс текущего уровня (${m(x?.code||"L1")})</span>
            <b>${M} из ${C.length} уроков · ${W}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${W}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${I?`<button type="button" class="btn gold" id="home-btn-continue" title="${m(I.title)}">
                   Продолжить обучение
                 </button>`:'<button type="button" class="btn gold" id="home-btn-study">Перейти к обучению</button>'}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">Норма дня</button>
          ${ge?'<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">Определить уровень</button>':""}
        </div>
        ${I?`<div class="small" style="margin-top:10px;opacity:0.88">
                 Текущий урок: <b>${m(I.title)}</b>
               </div>`:""}
      </div>
      <div class="hero-ar ar">${G("بِسْمِ اللَّهِ نَبْدَأُ طَريقَ العَرَبِيَّةِ")}</div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${f?"ok":""}">${f?"Норма дня выполнена":"Норма дня"}</span>
          <span class="small muted">${c?.daily_goal?`${c.daily_goal} сл./день`:"Темп не выбран"}</span>
        </div>
        <h3 style="margin:10px 0 4px">${f?"Отличная регулярность!":"Слова дня и повторение"}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${f?"Сегодняшний план закрыт. Можете пройти дополнительную тренировку дня или повторить сложные слова.":"Закрепите новые арабские слова и повторите карточки по расписанию интервальной памяти."}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">Открыть практику слов →</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${m(se)}</span>
        <h3 style="margin:10px 0 4px">${m(oe)}</h3>
        <p class="small muted" style="margin:0 0 12px">${m(ve)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${m(re)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">Последние достижения</span>
        <div class="home-ach-list">
          ${Be.map(A=>`
            <div class="home-ach-row">
              <span class="small muted">${m(A.label)}</span>
              <b class="small ${A.accent?"text-brand":""}">${m(A.value)}</b>
            </div>
          `).join("")}
        </div>
      </article>

      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge">${kr} <span>Прямой эфир</span></span>
          <span class="small muted">${Re?"Видеокласс устаза":"Онлайн-уроки"}</span>
        </div>
        <h3 style="margin:10px 0 4px">${Re?"Проведение эфира":"Эфир и живые занятия"}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${Re?"Запустите онлайн-трансляцию урока и управляйте доступом учебных групп.":"Подключайтесь к живым онлайн-урокам и аудиоэфирам вашего преподавателя."}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-live">Перейти в Эфир →</button>
      </article>
    </div>

    ${Re?`
      <section class="card home-staff-bar">
        <div class="row" style="justify-content:space-between;width:100%">
          <div>
            <b>Рабочие инструменты ${Fe?"администратора и преподавателя":"преподавателя"}</b>
            <div class="small muted">Быстрый доступ к управлению группами, проверке заданий${Fe?", редактору курсов и Аудиостудии":""}.</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">Кабинет преподавателя</button>
            ${Fe?'<button type="button" class="btn sm" id="home-open-admin">Администрирование</button>':""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Текущий уровень обучения и список модулей (п. 6 ТЗ) -->
    ${x?`
      <div class="home-section-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ok">${m(x.code)}${x.cefr_hint?` · ${m(x.cefr_hint)}`:""}</span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${Ei(x.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${m(x.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">Все уровни →</button>
      </div>

      <div class="modules-grid">
        ${T.map(A=>{const j=g?.modules.get(A.id),U=!j||j.unlocked,le=i.filter(z=>z.module_id===A.id),ce=le.flatMap(z=>a.filter(Ee=>Ee.chapter_id===z.id)),We=ce.filter(z=>d.has(z.id)).length,de=ce.length>0?Math.round(We/ce.length*100):0;return`
              <button
                type="button"
                class="card module-card ${U?"":"is-locked"}"
                data-home-module="${A.id}"
                ${U?"":"disabled"}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${le.length} гл. · ${ce.length} ур.</span>
                  ${U?j?.completed?`<span class="badge ok">${cr} <span>Завершён</span></span>`:`<span class="badge ${We>0?"ok":""}">${de}%</span>`:`<span class="badge lock-badge">${pe} <span>По очереди</span></span>`}
                </div>
                <div class="module-card-title">${m(A.title)}</div>
                ${A.title_ar?`<div class="ar module-card-ar">${m(A.title_ar)}</div>`:""}
                ${A.description?`<p class="small muted module-card-desc">${m(A.description)}</p>`:""}
                <div class="module-card-footer">
                  ${!U&&j?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${pe} <span>${m(j.lockReason)}</span></div>`:""}
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${de}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">Пройдено: <b>${We}</b> из ${ce.length}</span>
                    <span class="module-card-cta">${U?"Открыть модуль →":"Закрыт"}</span>
                  </div>
                </div>
              </button>
            `}).join("")}
      </div>
    `:""}

    <!-- Следующие доступные уроки (п. 6 ТЗ) -->
    ${H.length>0?`
      <div class="home-section-head" style="margin-top:24px">
        <div>
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">Следующие доступные уроки</h2>
          <p class="small muted" style="margin:2px 0 0">Продолжите с ближайшего урока вашей текущей программы</p>
        </div>
      </div>
      <div class="list-stack">
        ${H.map(A=>{const j=g?.lessons.get(A.id),U=!j||j.unlocked,le=A.lesson_type==="alphabet"?"Письменность":A.lesson_type==="reading"?"Текст для чтения":"Диалог и практика";return`
              <button
                type="button"
                class="lesson-row-btn ${U?"":"is-locked"}"
                data-home-lesson="${A.id}"
                ${U?"":"disabled"}
              >
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${le}</span>
                    <span class="small muted">~${A.estimated_min} мин</span>
                    ${d.has(A.id)?'<span class="badge ok">Пройден</span>':U?"":`<span class="badge lock-badge">${pe} <span>Следующий по очереди</span></span>`}
                  </div>
                  <div class="lesson-row-title">${m(A.title)}</div>
                  ${A.title_ar?`<div class="ar small muted lesson-row-ar">${m(A.title_ar)}</div>`:""}
                  ${!U&&j?.lockReason?`<div class="small muted" style="margin-top:3px">${m(j.lockReason)}</div>`:""}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">${U?"→":pe}</span>
              </button>
            `}).join("")}
      </div>
    `:""}
  `,s.querySelector("#home-btn-continue")?.addEventListener("click",()=>{I&&e.onOpenLesson(I)}),s.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),s.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),s.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),s.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),s.querySelector("#widget-rec-action")?.addEventListener("click",ke),s.querySelector("#widget-open-live")?.addEventListener("click",e.onOpenLive),s.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),s.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),s.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),s.querySelectorAll("[data-home-module]").forEach(A=>{A.addEventListener("click",()=>{const j=Number(A.dataset.homeModule);g&&g.modules.get(j)?.unlocked===!1||x&&j&&e.onOpenModuleInStudy(x.id,j)})}),s.querySelectorAll("[data-home-lesson]").forEach(A=>{A.addEventListener("click",()=>{const j=Number(A.dataset.homeLesson);if(g&&g.lessons.get(j)?.unlocked===!1)return;const U=a.find(le=>le.id===j);U&&e.onOpenLesson(U)})})}const jt="https://live.darulmaarif.ru";async function hd(){const{data:s}=await k.from("app_settings").select("value").eq("key","live_server_url").maybeSingle(),e=s?.value?.trim();return e?e.replace(/\/+$/,""):jt}async function pd(s){const{data:e,error:t}=await k.rpc("set_live_server_url",{p_url:s});if(t)throw t;return String(e||jt)}async function md(){const{data:s,error:e}=await k.rpc("live_whoami");if(e)throw e;return s??null}async function Bn(){const{data:s,error:e}=await k.rpc("live_audience_get");if(e)throw e;const t=s??{};return{male:t.male??{mode:"all",students:[]},female:t.female??{mode:"all",students:[]}}}async function fd(s,e,t){const{error:r}=await k.rpc("live_audience_set",{p_section:s,p_mode:e,p_ids:e==="selected"?t:[]});if(r)throw r}async function gd(s){const{data:e,error:t}=await k.rpc("live_notify",{p_title:s.title,p_body:s.body,p_section:s.section});if(t)throw t;return(Array.isArray(e)?e:[]).reduce((n,i)=>n+Number(i.count??0),0)}function vd(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class bd{liveFrame=null;liveOrigin=jt;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,t=!1){if(!(e===this.keepAwakeActive&&!t)){this.keepAwakeActive=e;try{const r=window.Capacitor?.Plugins?.KeepAwake;r&&(e?await r.keepAwake():await r.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const r=this.wakeLock;this.wakeLock=null,await r.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await k.auth.getSession(),t=e.session?.access_token;t&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:t},this.liveOrigin)}catch{}}async mount(e,t){if(this.unmount(),!t.userId||!t.profile){e.innerHTML=`
        <section class="card" style="max-width:580px;margin:0 auto;text-align:center">
          <div style="font-size:38px;margin-bottom:6px">📹</div>
          <h2 style="margin:0 0 8px">Онлайн-уроки и Видеокласс</h2>
          <p class="small muted" style="margin:0 0 16px">
            Войдите в свой аккаунт Arabic Room, чтобы подключаться к живым онлайн-урокам с преподавателем.
          </p>
          <button type="button" class="btn" id="live-signin-btn">Войти в аккаунт</button>
        </section>
      `,e.querySelector("#live-signin-btn")?.addEventListener("click",t.onRequireSignIn);return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const r=t.profile.role==="admin",n=r||t.profile.role==="teacher";let i=jt,a=null;try{[i,a]=await Promise.all([hd(),md()])}catch(h){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Не удалось загрузить данные Видеокласса</h3>
          <p class="small muted" style="margin:0">${m(h.message)}</p>
        </div>
      `;return}if(!n){const h=a?.classes??[];if(h.length===0){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">👨‍🏫</div>
            <h2 style="margin:0 0 8px">Прямой эфир доступен участникам учебных групп</h2>
            <p class="small muted" style="margin:0 0 16px">
              Чтобы заходить на живые онлайн-трансляции уроков, введите 6-значный код приглашения вашей мужской или женской группы в Личном кабинете.
            </p>
            <button type="button" class="btn gold" id="live-join-grp-btn">Ввести код группы в Личном кабинете →</button>
          </section>
        `,e.querySelector("#live-join-grp-btn")?.addEventListener("click",t.onOpenJoinGroup);return}if(!h.some(g=>g.live)){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">🔒</div>
            <h2 style="margin:0 0 8px">Эфир сейчас закрыт или идёт для отдельной подгруппы</h2>
            <p class="small muted" style="margin:0">
              Преподаватель включил выборочный доступ к текущему эфиру. Когда начнётся урок для вашей группы, вам придёт уведомление в колокольчик 🔔.
            </p>
          </section>
        `;return}}try{this.liveOrigin=new URL(i).origin}catch{this.liveOrigin=jt}const o=vd()?"camera; microphone; autoplay; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
      ${this.flash?`<div class="card" style="margin-bottom:12px;border-color:var(--brand);background:var(--brand-soft)"><b>${m(this.flash)}</b></div>`:""}

      <div class="live-toolbar card" id="live-toolbar-card">
        <div class="row" style="justify-content:space-between;width:100%">
          <div class="row" style="gap:8px">
            <span class="badge ok">🔴 ${n?"Видеокласс преподавателя":"Прямой эфир урока"}</span>
            <span class="small muted">Экран защищён от гашения во время эфира</span>
          </div>
          <div class="row" style="gap:8px">
            ${n?`<button type="button" class="btn outline sm" id="live-open-audience">
                     👥 Допуск учеников и рассылка ссылки
                   </button>`:""}
            <button type="button" class="btn outline sm" id="live-reload-frame" title="Переподключить окно эфира">
              ↻ Обновить
            </button>
            <a href="${m(i)}/" target="_blank" rel="noopener" class="btn outline sm">
              ↗ В новом окне
            </a>
            <button type="button" class="btn sm" id="live-toggle-fs">
              ⛶ На весь экран
            </button>
          </div>
        </div>

        ${r?`
          <details style="margin-top:10px;width:100%">
            <summary class="small muted" style="cursor:pointer;font-weight:700">
              🌐 Настройка адреса видеосервера (текущий: ${m(i)})
            </summary>
            <form id="form-live-url" class="row" style="margin-top:8px">
              <input
                name="url"
                value="${m(i)}"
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
    `;const c=e.querySelector("#live-iframe-host");if(c){const h=document.createElement("iframe");h.title=n?"Видеокласс":"Прямой эфир",h.allow=o,h.src=`${i}/`,c.appendChild(h),this.liveFrame=h,h.addEventListener("load",()=>{this.sendVkAuthToken()})}this.boundOnMessage=h=>{if(h.origin!==this.liveOrigin||!this.liveFrame||h.source!==this.liveFrame.contentWindow||!h.data)return;const f=h.data.type;f==="vk-ready"?this.sendVkAuthToken():f==="vk-need-auth"&&k.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken())},window.addEventListener("message",this.boundOnMessage);const{data:l}=k.auth.onAuthStateChange(h=>{(h==="TOKEN_REFRESHED"||h==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>l.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",t.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${i}/`)});const d=e.querySelector("#live-stage-wrap"),u=e.querySelector("#live-exit-fs"),p=h=>{this.fullscreenMode=h,d?.classList.toggle("fullscreen",h),document.body.classList.toggle("live-fullscreen-on",h),u&&(u.hidden=!h)};e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{p(!this.fullscreenMode)}),u?.addEventListener("click",()=>p(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async h=>{h.preventDefault();const f=new FormData(h.target),g=String(f.get("url")||"").trim();if(g)try{const b=await pd(g);this.flash=`✓ Адрес видеосервера обновлён: ${b}`,await this.mount(e,t)}catch(b){this.flash=`Ошибка сохранения адреса: ${b.message}`,await this.mount(e,t)}})}}const Fn=[{key:"listening",icon:Xc,title:"Аудирование",desc:"Восприятие живой арабской речи, диалогов, связных текстов и аудиодиктантов на слух."},{key:"speaking",icon:Zc,title:"Говорение",desc:"Произношение звуков (махрадж), повторение за диктором и построение фраз по ситуации."},{key:"reading",icon:ed,title:"Чтение",desc:"От букв, соединений и огласовок — к осмысленному пониманию диалогов и книжных текстов."},{key:"writing",icon:td,title:"Письмо",desc:"Сборка предложений, перевод на арабский язык и самостоятельная письменная практика."},{key:"grammar_vocab",icon:sd,title:"Грамматика и словарь",desc:"Закрепление лексики, арабских корней, падежей, идафы и грамматических моделей."}];function yd(s,e){if(e.subTab==="skills"&&e.activeSkill){const r=Fn.find(i=>i.key===e.activeSkill);s.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">← Все направления практики</button>
        <span class="badge ok">${m(r?.title||"")}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `,s.querySelector("#practice-skill-back")?.addEventListener("click",e.onClearActiveSkill);const n=s.querySelector("#practice-skill-runner");n&&new zt().mount(n,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}s.innerHTML=`
    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">Практика и повторение</h1>
        <p class="small muted" style="margin:0">
          Ежедневная норма слов, интервальное повторение и тренировки 5 навыков строго по открытым вами урокам${typeof e.unlockedLessonsCount=="number"&&typeof e.totalLessonsCount=="number"&&e.totalLessonsCount>0&&e.unlockedLessonsCount<e.totalLessonsCount?` (сейчас открыто уроков: ${e.unlockedLessonsCount} из ${e.totalLessonsCount})`:""}.
        </p>
      </div>
    </div>

    <div class="practice-subnav" role="tablist" aria-label="Подразделы практики">
      <button
        type="button"
        role="tab"
        aria-selected="${e.subTab==="words"}"
        class="practice-subbtn ${e.subTab==="words"?"active":""}"
        data-practice-sub="words"
      >
        Норма дня и повторение слов
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${e.subTab==="skills"}"
        class="practice-subbtn ${e.subTab==="skills"?"active":""}"
        data-practice-sub="skills"
      >
        5 навыков и упражнения
      </button>
    </div>

    <div id="practice-sub-slot"></div>
  `,s.querySelectorAll("[data-practice-sub]").forEach(r=>{r.addEventListener("click",()=>{const n=r.dataset.practiceSub||"words";e.onChangeSubTab(n)})});const t=s.querySelector("#practice-sub-slot");if(t){if(e.subTab==="words"){e.wordsSrsView.mount(t,{studentId:e.studentId,profile:e.profile,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null,onRequireSignIn:e.onRequireSignIn,onProfileUpdated:e.onProfileUpdated});return}t.innerHTML=`
    <div class="grid" style="margin-top:0">
      ${Fn.map(r=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${r.icon}</div>
          <h3>${m(r.title)}</h3>
          <p class="small muted" style="margin:6px 0 14px">${m(r.desc)}</p>
          <button type="button" class="btn outline sm" data-start-skill="${r.key}">Начать упражнения →</button>
        </article>
      `).join("")}
    </div>
  `,t.querySelectorAll("[data-start-skill]").forEach(r=>{r.addEventListener("click",()=>{e.onStartSkill(r.dataset.startSkill)})})}}const Mi='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',Vs=[{id:"indigo",label:"Индиго",c1:"#3530b8",c2:"#ebb63f"},{id:"emerald",label:"Изумруд",c1:"#0f7a5e",c2:"#e8b84a"},{id:"sand",label:"Песок",c1:"#a8461f",c2:"#f2c14e"},{id:"sea",label:"Синева",c1:"#1868b7",c2:"#ffbf2e"},{id:"garnet",label:"Гранат",c1:"#962b50",c2:"#f0b84a"},{id:"night",label:"Ночь и золото",c1:"#1f2433",c2:"#e3b94a"}],Ks=[{id:"auto",label:"Как в системе"},{id:"light",label:"Светлая"},{id:"dark",label:"Тёмная"}],ns=[{id:"manrope",title:"Обычный",sub:"Manrope · по умолчанию",cssFont:"'Manrope', system-ui, sans-serif"},{id:"literata",title:"Книжный",sub:"Literata",cssFont:"'Literata', Georgia, serif"},{id:"ptserif",title:"Академический",sub:"PT Serif",cssFont:"'PT Serif', Georgia, serif"},{id:"golos",title:"Спокойный",sub:"Golos Text",cssFont:"'Golos Text', system-ui, sans-serif"}],is=[{id:"amiri",label:"Amiri",cssFont:"'Amiri', 'Noto Naskh Arabic', serif"},{id:"scheherazade",label:"Scheherazade",cssFont:"'Scheherazade New', 'Amiri', serif"},{id:"notonaskh",label:"Noto Naskh",cssFont:"'Noto Naskh Arabic', 'Amiri', serif"}],Wn=[{id:"normal",label:"Обычный"},{id:"large",label:"Крупнее"},{id:"xlarge",label:"Большой"}],Hn="arabic_room_prefs_v1";class wd{prefs=this.loadLocal();mediaWatcherBound=!1;loadLocal(){const t={lang:"ru",color:"emerald",mode:localStorage.getItem("ar_theme")==="light"?"light":"dark",uiFont:"manrope",arFont:"notonaskh",textScale:"normal",notificationsOn:!1};try{const r=localStorage.getItem(Hn);if(!r)return t;const n=JSON.parse(r);return{lang:Rt.some(i=>i.code===n.lang)?n.lang:t.lang,color:Vs.some(i=>i.id===n.color)?n.color:t.color,mode:Ks.some(i=>i.id===n.mode)?n.mode:t.mode,uiFont:ns.some(i=>i.id===n.uiFont)?n.uiFont:t.uiFont,arFont:is.some(i=>i.id===n.arFont)?n.arFont:t.arFont,textScale:Wn.some(i=>i.id===n.textScale)?n.textScale:t.textScale,notificationsOn:!!n.notificationsOn}}catch{return t}}saveLocal(){try{localStorage.setItem(Hn,JSON.stringify(this.prefs))}catch{}}init(){this.applyToDocument(),!this.mediaWatcherBound&&typeof window.matchMedia=="function"&&(this.mediaWatcherBound=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>this.applyToDocument()))}syncFromProfile(e){if(!e)return;let t=!1;e.lang&&Rt.some(r=>r.code===e.lang)&&e.lang!==this.prefs.lang&&(this.prefs.lang=e.lang,t=!0),e.theme&&Vs.some(r=>r.id===e.theme)&&e.theme!==this.prefs.color&&(this.prefs.color=e.theme,t=!0),e.theme_mode&&Ks.some(r=>r.id===e.theme_mode)&&e.theme_mode!==this.prefs.mode&&(this.prefs.mode=e.theme_mode,t=!0),t&&(this.saveLocal(),this.applyToDocument())}applyToDocument(){const e=document.documentElement,t=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches,r=this.prefs.mode==="dark"||this.prefs.mode==="auto"&&t;e.lang=this.prefs.lang,e.setAttribute("data-palette",this.prefs.color),r?e.setAttribute("data-theme","dark"):e.removeAttribute("data-theme");const n=document.querySelector('meta[name="theme-color"]');n&&(n.content=r?"#0c1413":"#0f6e56");const i=ns.find(c=>c.id===this.prefs.uiFont)?.cssFont||ns[0].cssFont,a=is.find(c=>c.id===this.prefs.arFont)?.cssFont||is[2].cssFont,o=this.prefs.textScale==="xlarge"?"1.24":this.prefs.textScale==="large"?"1.12":"1";e.style.setProperty("--font-lesson",i),e.style.setProperty("--font-ar",a),e.style.setProperty("--lesson-scale",o),requestAnimationFrame(()=>{if(!document.body)return;const c=getComputedStyle(document.body).backgroundColor,l=document.querySelector('meta[name="theme-color"]');l&&c&&(l.content=c)})}async persistThemeToProfile(e){e&&await k.from("profiles").update({lang:this.prefs.lang,theme:this.prefs.color,theme_mode:this.prefs.mode}).eq("id",e)}async openModal(e){this.closeModal();let t=e.profile?.study_mode==="group"?"Учебная группа":"Самостоятельно";if(e.userId){const{data:l}=await k.from("group_members").select("groups(name)").eq("student_id",e.userId).limit(1),d=l?.[0]?.groups?.name;d?t=d:e.profile?.role==="admin"?t="Администратор":e.profile?.role==="teacher"&&(t="Преподаватель")}const r=document.createElement("div");r.className="settings-backdrop",r.id="arabic-room-settings-overlay";let n=e.profile?.full_name||"",i="";const a=()=>"Notification"in window?Notification.permission==="denied"?"Заблокированы в настройках браузера":Notification.permission==="granted"&&this.prefs.notificationsOn?"Включены на этом устройстве":"Выключены на этом устройстве":"Не поддерживаются в этом браузере",o=()=>{const l="Notification"in window&&Notification.permission==="granted"&&this.prefs.notificationsOn;r.innerHTML=`
        <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Настройки">
          <h2 class="settings-title">Настройки</h2>

          <div class="settings-section-label">Цвет</div>
          <div class="settings-color-grid">
            ${Vs.map(u=>`
              <button
                type="button"
                class="settings-color-card ${this.prefs.color===u.id?"active":""}"
                data-set-color="${u.id}"
                aria-pressed="${this.prefs.color===u.id}"
              >
                <i class="settings-swatch" style="background:linear-gradient(135deg, ${u.c1} 0 52%, ${u.c2} 52% 100%)"></i>
                <span>${m(u.label)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">Режим</div>
          <div class="settings-pills">
            ${Ks.map(u=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.mode===u.id?"active":""}"
                data-set-mode="${u.id}"
              >${m(u.label)}</button>
            `).join("")}
          </div>

          <div class="settings-section-label">Шрифт текста уроков</div>
          <div class="settings-font-grid">
            ${ns.map(u=>`
              <button
                type="button"
                class="settings-font-card ${this.prefs.uiFont===u.id?"active":""}"
                style="font-family:${u.cssFont}"
                data-set-uifont="${u.id}"
              >
                <b>${m(u.title)}</b>
                <span class="small muted">${m(u.sub)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">Арабский шрифт</div>
          <div class="settings-pills">
            ${is.map(u=>`
              <button
                type="button"
                class="settings-pill ar-font-pill ${this.prefs.arFont===u.id?"active":""}"
                data-set-arfont="${u.id}"
              >
                <span class="ar" style="font-family:${u.cssFont};font-size:21px;line-height:1.2">الْحُسْنَى</span>
                <span>${m(u.label)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">Размер текста в уроках</div>
          <div class="settings-pills">
            ${Wn.map(u=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.textScale===u.id?"active":""}"
                data-set-scale="${u.id}"
              >${m(u.label)}</button>
            `).join("")}
          </div>

          <div class="settings-section-label">Язык интерфейса и переводов</div>
          <div class="settings-pills">
            ${Rt.map(u=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.lang===u.code?"active":""}"
                data-set-lang="${u.code}"
                title="${m(u.label)}"
              >${m(u.native)}</button>
            `).join("")}
          </div>

          ${e.userId&&e.userEmail?`
            <div class="settings-section-label">Имя</div>
            <div class="settings-name-row">
              <input
                type="text"
                id="settings-name-input"
                class="settings-input"
                value="${m(n)}"
                maxlength="80"
                placeholder="Ваше имя"
              />
              <button type="button" class="settings-outline-gold" id="settings-save-name">Сохранить</button>
            </div>
            <div class="small muted" style="margin:6px 0 14px">
              Группа: <b style="color:var(--ink)">${m(t)}</b> · ${m(e.userEmail)}
            </div>
          `:""}

          <div class="settings-section-label">Уведомления</div>
          <div class="settings-notif-row">
            <div style="font-weight:700">${m(a())}</div>
            <button type="button" class="settings-outline-gold" id="settings-toggle-notif">
              ${l?"Выключить":"Включить"}
            </button>
          </div>
          <p class="small muted" style="margin:6px 0 18px">
            Сообщения учителя, новые задания и напоминание за день до срока.
          </p>

          ${i?`<div class="settings-flash">${m(i)}</div>`:""}

          <button type="button" class="btn gold settings-done-btn" id="settings-done">Готово</button>
          <div style="display:flex;justify-content:center;gap:16px;flex-wrap:wrap;margin-top:12px">
            <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">
              Политика конфиденциальности Arabic Room
            </a>
            ${e.userId&&e.profile?.role!=="admin"?`<button type="button" id="settings-delete-account" class="small" style="border:0;background:none;padding:0;color:var(--danger);text-decoration:underline;cursor:pointer">
                     Удалить аккаунт
                   </button>`:""}
          </div>
        </div>
      `,r.querySelectorAll("[data-set-color]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.color=u.dataset.setColor,this.saveLocal(),this.applyToDocument(),this.persistThemeToProfile(e.userId),o()})}),r.querySelectorAll("[data-set-mode]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.mode=u.dataset.setMode,this.saveLocal(),this.applyToDocument(),this.persistThemeToProfile(e.userId),o()})}),r.querySelectorAll("[data-set-uifont]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.uiFont=u.dataset.setUifont,this.saveLocal(),this.applyToDocument(),o()})}),r.querySelectorAll("[data-set-arfont]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.arFont=u.dataset.setArfont,this.saveLocal(),this.applyToDocument(),o()})}),r.querySelectorAll("[data-set-scale]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.textScale=u.dataset.setScale,this.saveLocal(),this.applyToDocument(),o()})}),r.querySelectorAll("[data-set-lang]").forEach(u=>{u.addEventListener("click",async()=>{const p=u.dataset.setLang;!p||p===this.prefs.lang||(this.prefs.lang=p,this.saveLocal(),this.applyToDocument(),await this.persistThemeToProfile(e.userId),i=`✓ Язык изменён (${Rt.find(h=>h.code===p)?.native||p}).`,o(),e.onLanguageChanged&&await e.onLanguageChanged(p))})});const d=r.querySelector("#settings-name-input");d?.addEventListener("input",()=>{n=d.value}),r.querySelector("#settings-save-name")?.addEventListener("click",async()=>{if(!e.userId)return;const u=n.trim();if(u.length<2){i="Введите имя длиной не менее 2 символов.",o();return}const{error:p}=await k.from("profiles").update({full_name:u}).eq("id",e.userId);p?i=`Ошибка сохранения имени: ${p.message}`:(i="✓ Имя сохранено!",e.onProfileNameUpdated(u)),o()}),r.querySelector("#settings-toggle-notif")?.addEventListener("click",async()=>{if(!("Notification"in window)){i="Уведомления не поддерживаются вашим браузером.",o();return}if(this.prefs.notificationsOn&&Notification.permission==="granted"){this.prefs.notificationsOn=!1,this.saveLocal(),i="Уведомления на этом устройстве отключены.",o();return}await Notification.requestPermission()==="granted"?(this.prefs.notificationsOn=!0,this.saveLocal(),i="✓ Уведомления включены на этом устройстве!"):(this.prefs.notificationsOn=!1,this.saveLocal(),i="Разрешите уведомления для сайта в настройках браузера."),o()}),r.querySelector("#settings-delete-account")?.addEventListener("click",async()=>{if(!e.userId||!window.confirm("Безвозвратно удалить ваш аккаунт Arabic Room, весь прогресс обучения, результаты экзаменов и файлы домашних заданий?"))return;const{error:p}=await k.rpc("delete_own_account");if(p){i=`Не удалось удалить аккаунт: ${p.message}`,o();return}await k.auth.signOut().catch(()=>{}),this.closeModal(),e.onAccountDeleted&&await e.onAccountDeleted()}),r.querySelector("#settings-done")?.addEventListener("click",()=>this.closeModal())};r.addEventListener("click",l=>{l.target===r&&this.closeModal()});const c=l=>{l.key==="Escape"&&(window.removeEventListener("keydown",c),this.closeModal())};window.addEventListener("keydown",c),document.body.appendChild(r),o()}closeModal(){document.getElementById("arabic-room-settings-overlay")?.remove()}}const Ue=new wd;class _d{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,t){e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка словаря и системы повторения…</p></div>';try{let r=await xn(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null);const n=async()=>{await t.onProfileUpdated(),r=await xn(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null),i()},i=()=>{const a=r.words.filter(d=>ir(r.progressMap.get(d.id))),o=r.words.filter(d=>r.favorites.has(d.id)),c=r.words.filter(d=>{const u=r.progressMap.get(d.id);return!!(u&&u.stage>0&&u.stage<3&&!u.known)}),l=r.words.filter(d=>ks(r.progressMap.get(d.id)));e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)"><b>${m(this.flash)}</b></div>`:""}

          <!-- Верхний блок: Ежедневная норма + Тренировка дня (точно по эталону движка) -->
          <div class="srs-top-cards">
            ${this.renderDailyNormCard(r,t)}
            ${this.renderTrainingOfDayCard(r,t)}
          </div>

          <!-- Переключатель разделов Части 7 ТЗ: Личный словарь / Статистика и история -->
          <nav class="lesson-tabs" style="margin:22px 0 14px">
            <button type="button" class="ltab ${this.subTab==="dictionary"?"active":""}" data-srs-sub="dictionary">
              📖 Личный словарь (${r.words.length}${r.totalProgramWords>r.words.length?` из ${r.totalProgramWords} открыто`:""})
            </button>
            <button type="button" class="ltab ${this.subTab==="stats"?"active":""}" data-srs-sub="stats">
              📊 Статистика запоминания и история (${r.history.length})
            </button>
          </nav>

          ${this.subTab==="dictionary"?this.renderPersonalDictionary(r,t,{favWords:o,difficultWords:a,learningWords:c,learnedWords:l}):this.renderRetentionStatsAndHistory(r,t,{favCount:o.length,difficultCount:a.length,learningCount:c.length,learnedCount:l.length})}
        `,this.bindEvents(e,r,t,i,n,{favWords:o,difficultWords:a,learningWords:c,learnedWords:l})};i()}catch(r){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${m(r.message)}</p></div>`}}renderDailyNormCard(e,t){const r=t.profile?.daily_goal||null,n=Math.max(1,Fs(e.words,e.progressMap));if(!r||this.choosingGoal)return`
        <section class="card srs-norm-card">
          <span class="badge warn">Ежедневная норма</span>
          <h2 style="margin:10px 0 6px;font-size:22px">Сколько новых слов в день?</h2>
          <p class="muted small" style="margin:0 0 14px">
            Выберите уровень, который вам по силам. Его можно сменить в любое время.
          </p>

          <div class="srs-goals-grid">
            ${Bs.map(y=>`
              <button
                type="button"
                class="srs-goal-card ${r===y.goal?"active":""}"
                data-pick-goal="${y.goal}"
              >
                <b style="font-size:18px">${m(y.title)}</b>
                <span style="font-weight:600">${y.goal} ${Qe(y.goal,["слово","слова","слов"])} в день</span>
                <span class="small muted">
                  около ${y.minutes} мин в день · доступный словарь за ${Sc(Math.ceil(n/y.goal))}
                </span>
              </button>
            `).join("")}
          </div>

          ${r?'<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">Отмена</button></div>':""}
        </section>
      `;const i=Bs.find(y=>y.goal===r)||Bs[0],a=e.words.filter(y=>ks(e.progressMap.get(y.id))).length,o=e.words.filter(y=>xc(e.progressMap.get(y.id))).length,c=It(e.words,e.progressMap,e.todayStr,999).length,l=e.todayLog,d=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${m(i.title)} · ${r} ${Qe(r,["слово","слова","слов"])} в день</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">Изменить уровень</button>
      </div>
    `,u=`
      <p class="muted small" style="margin:12px 0 0">
        Всего выучено: <b style="color:var(--ink)">${a}</b> из ${e.words.length} · на повторение сегодня: <b style="color:var(--ink)">${c}</b><br />
        закреплено повторением: <b style="color:var(--ink)">${o}</b>
      </p>
      <div style="margin-top:8px">
        ${c>0?`<span class="badge ${c>cs?"danger-badge":"warn"}">Ждут повторения: <b>${c}</b></span>`:'<span class="badge ok">Повторений нет, всё вовремя ✓</span>'}
      </div>
      ${c>cs?`<p class="muted small" style="margin:8px 0 0">
               Много слов ждут повторения, поэтому новых слов сегодня меньше. Так слова быстрее дойдут до «выучено».
             </p>`:""}
    `;if(l?.completed_at){const y=Fs(e.words,e.progressMap)>0&&c<=cs;return`
        <section class="card srs-norm-card">
          ${d}
          <div style="margin-top:12px">
            <span class="badge ok">Норма на сегодня выполнена</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            Новых слов: ${l.new_ids.length} · повторено: ${l.review_ids.length}${l.accuracy!=null?` · точность ${l.accuracy}%`:""}
          </h3>
          ${u}
          ${y?`<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">Ещё 3 слова</button>
                 </div>`:""}
        </section>
      `}let p=0,h=0,f=[];if(l?(p=l.new_ids.length,h=l.review_ids.length,f=ar(l.new_ids,l.review_ids).map(y=>[_s[y],!!l.steps[y]])):(p=ds(e.words,e.progressMap,Tn(r,c)).length,h=It(e.words,e.progressMap,e.todayStr,Sn[r]).length,f=ar(Array.from({length:p},(y,_)=>_),Array.from({length:h},(y,_)=>_)).map(y=>[_s[y],!1])),p===0&&h===0){const y=e.totalProgramWords>e.words.length;return`
        <section class="card srs-norm-card">
          ${d}
          <h3 style="margin:14px 0 4px">${y?"Все слова открытых уроков уже взяты в изучение!":"Все доступные слова программы освоены!"}</h3>
          <p class="muted small" style="margin:0">${y?"Сдайте следующий урок в разделе «Обучение», чтобы открыть новую порцию слов, или возвращайтесь завтра на интервальное повторение.":"Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра."}</p>
          ${u}
        </section>
      `}const g=f.filter(([,y])=>y).length,b=Math.max(1,f.length),w=2*Math.PI*34;return`
      <section class="card srs-norm-card">
        ${d}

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
                stroke-dasharray="${w*g/b} ${w}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${g}/${b}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              Сегодня: ${p} ${Qe(p,["новое слово","новых слова","новых слов"])}${h>0?` и ${h} на повторение`:""}
            </h3>
            <p class="muted small" style="margin:0">Пройдите все шаги, чтобы закрыть дневную норму и получить +50 очков.</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${f.map(([y,_])=>`
            <span class="srs-step-chip ${_?"done":""}">
              <i>${_?"✓":"•"}</i> ${m(y)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${g>0?"Продолжить норму →":"Начать ежедневную норму"}
        </button>

        ${u}
      </section>
    `}renderTrainingOfDayCard(e,t){const r=An(e),n=!!e.todayTraining,i=r.length;return`
      <section class="card srs-train-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge warn">Тренировка дня</span>
          ${n?'<span class="badge ok">✓ Выполнена сегодня</span>':""}
        </div>

        ${t.studentId?i===0&&!n?`<p class="muted small" style="margin:12px 0 0">
                 Пока тренировать нечего. Сначала выполните сегодняшнюю Ежедневную норму — выученные слова и те, что давались трудно, появятся здесь для закрепления.
               </p>`:`<p class="muted small" style="margin:12px 0 16px">
                 ${i>0?`${i} ${Qe(i,["слово","слова","слов"])}: свежие слова и те, что давались трудно. ${n?"Можно пройти ещё раз (очки за сегодня уже получены).":"За тренировку +10 очков."}`:"На сегодня все свежие и сложные слова повторены!"}
               </p>
               ${i>0?`<button type="button" class="btn ${n?"outline":""}" id="srs-start-training">
                        ${n?"Пройти ещё раз":"Начать тренировку"}
                      </button>`:""}`:`<p class="muted small" style="margin:12px 0 14px">
                 Войдите в аккаунт и выберите уровень ежедневной нормы, чтобы система автоматически подбирала свежие и сложные слова для закрепления (+10 очков).
               </p>
               <button type="button" class="btn outline sm" id="srs-goto-signin">Войти в аккаунт</button>`}
      </section>
    `}renderPersonalDictionary(e,t,r){const n=this.filter==="favorites"?r.favWords:this.filter==="difficult"?r.difficultWords:this.filter==="learning"?r.learningWords:this.filter==="learned"?r.learnedWords:e.words,i=this.searchQuery.trim().toLowerCase(),a=i?n.filter(o=>o.ru.toLowerCase().includes(i)||o.ar_vocalized.includes(i)||o.ar_plain.includes(i)||o.root&&o.root.includes(i)||o.transcription&&o.transcription.toLowerCase().includes(i)):n;return`
      <div class="card" style="margin-bottom:14px">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div class="row" style="gap:6px">
            <button type="button" class="seg-btn ${this.filter==="all"?"active":""}" data-dict-filter="all">
              Все слова (${e.words.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="favorites"?"active":""}" data-dict-filter="favorites">
              ⭐ Избранные (${r.favWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="difficult"?"active":""}" data-dict-filter="difficult">
              🔥 Сложные (${r.difficultWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learning"?"active":""}" data-dict-filter="learning">
              🌱 На изучении (${r.learningWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learned"?"active":""}" data-dict-filter="learned">
              ✓ Выучено (${r.learnedWords.length})
            </button>
          </div>

          ${a.length>=2?`<button type="button" class="btn gold sm" id="srs-custom-drill">
                   🎯 Тренировать список (${Math.min(12,a.length)})
                 </button>`:""}
        </div>

        <div style="margin-top:12px">
          <input
            type="search"
            id="srs-dict-search"
            class="admin-select"
            placeholder="Поиск по русскому переводу, арабскому слову, транскрипции или корню…"
            value="${m(this.searchQuery)}"
          />
        </div>
      </div>

      ${a.length===0?'<div class="card"><p class="muted" style="margin:0">В этой категории пока нет слов.</p></div>':`
        <div class="vocab-grid">
          ${a.map(o=>{const c=e.progressMap.get(o.id),l=e.favorites.has(o.id);return this.renderWordCard(o,c,l,t.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,t,r,n){let i='<span class="badge">Новое</span>';t?.known||t&&t.stage>=3?i=`<span class="badge ok">✓ Выучено${t.interval_days?` · ${t.interval_days} дн.`:""}</span>`:t&&t.stage>0&&(i=`<span class="badge warn">Этап ${t.stage}/5${t.next_review?` · повт. ${t.next_review.slice(5)}`:""}</span>`);const a=ir(t)?`<span class="badge danger-badge" title="Ошибок: ${t?.mistakes??0}">🔥 Сложное</span>`:"";return`
      <article class="card vocab-card">
        <div class="row" style="justify-content:space-between">
          <div class="row" style="gap:6px">
            ${i}
            ${a}
          </div>
          <div class="row" style="gap:6px">
            <button
              type="button"
              class="icon-btn ${r?"fav-active":""}"
              title="${r?"Убрать из избранного":"В избранное"}"
              data-toggle-fav="${e.id}"
            >${r?"★":"☆"}</button>
            <button type="button" class="icon-btn" title="Прослушать" data-dict-say="${e.id}">
              ${Y}
            </button>
          </div>
        </div>

        <div class="ar vocab-ar">${m(G(e.ar_vocalized,n))}</div>
        ${e.transcription?`<div class="small muted">[${m(e.transcription)}]</div>`:""}
        <div class="vocab-ru">${m(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${m(br(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>Корень: <b class="ar">${m(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>Мн. ч.: <b class="ar">${m(G(e.plural_ar,n))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,t,r){const n=Math.max(1,e.words.length),i=Math.max(0,e.words.length-r.learningCount-r.learnedCount),a=e.history.filter(l=>l.is_correct).length,o=e.history.length>0?Math.round(a/e.history.length*100):100,c=new Map(e.words.map(l=>[l.id,l]));return`
      <div class="grid" style="margin-top:0;margin-bottom:16px">
        <div class="card">
          <div class="small muted">Твёрдо выучено</div>
          <div style="font-size:30px;font-weight:800;color:var(--ok)">${r.learnedCount}</div>
          <div class="small muted">из ${e.words.length} доступных слов</div>
        </div>
        <div class="card">
          <div class="small muted">На интервальном закреплении</div>
          <div style="font-size:30px;font-weight:800">${r.learningCount}</div>
          <div class="small muted">Сложных слов: <b>${r.difficultCount}</b> · Избранных: <b>${r.favCount}</b></div>
        </div>
        <div class="card">
          <div class="small muted">Точность последних ответов</div>
          <div style="font-size:30px;font-weight:800;color:var(--brand)">${o}%</div>
          <div class="small muted">Серия дней: <b>${t.profile?.streak??0}</b> · Очки: <b>${t.profile?.xp??0}</b></div>
        </div>
      </div>

      <section class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 10px">Распределение словарного запаса по памяти</h3>
        <div class="list-stack" style="gap:10px">
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>✓ Выучено и закреплено (интервал 7–180 дней)</span>
              <b>${r.learnedCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(r.learnedCount/n*100)}%;background:var(--ok)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>🌱 Первичное закрепление (интервал 1–6 дней)</span>
              <b>${r.learningCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(r.learningCount/n*100)}%;background:var(--gold)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>📖 Новые слова в очереди программы</span>
              <b>${i}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(i/n*100)}%"></i></div>
          </div>
        </div>
      </section>

      <section class="card">
        <h3 style="margin:0 0 10px">История повторений (${e.history.length})</h3>
        ${e.history.length===0?'<p class="small muted" style="margin:0">История появится сразу после выполнения первой Ежедневной нормы или Тренировки дня.</p>':`
          <div class="table-wrap">
            <table class="gram-table">
              <thead>
                <tr>
                  <th>Слово</th>
                  <th>Перевод</th>
                  <th>Результат</th>
                  <th>Этап памяти</th>
                  <th>Дата и время</th>
                </tr>
              </thead>
              <tbody>
                ${e.history.map(l=>{const d=l.word_id?c.get(l.word_id):void 0,u=new Date(l.reviewed_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"});return`
                      <tr>
                        <td class="ar" style="font-size:21px">${m(d?G(d.ar_vocalized,t.harakatMode):"—")}</td>
                        <td>${m(d?.ru||"—")}</td>
                        <td>${l.is_correct?`<span class="badge ok">✓ Верно${l.rating===3?" · Легко":l.rating===1?" · Трудно":""}</span>`:'<span class="badge danger-badge">✕ Ошибка</span>'}</td>
                        <td class="small muted">${l.stage_before??0} → <b>${l.stage_after??0}</b></td>
                        <td class="small muted">${m(u)}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `}bindEvents(e,t,r,n,i,a){e.querySelectorAll("[data-srs-sub]").forEach(l=>{l.addEventListener("click",()=>{this.subTab=l.dataset.srsSub||"dictionary",n()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",r.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,n()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,n()}),e.querySelectorAll("[data-pick-goal]").forEach(l=>{l.addEventListener("click",async()=>{if(!r.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",r.onRequireSignIn();return}const d=Number(l.dataset.pickGoal);try{await Ec(d),this.choosingGoal=!1,this.flash=t.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${d} ${Qe(d,["новое слово","новых слова","новых слов"])} в день!`,await i()}catch(u){this.flash=`Ошибка сохранения уровня: ${u.message}`,await i()}})});const o=()=>{const l=ds(t.words,t.progressMap,3,t.todayLog?.new_ids??[]);if(!l.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,r);return}Ot.openDailyNorm({log:{student_id:r.studentId||"",day:t.todayStr,goal:3,new_ids:l.map(d=>d.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:t.words,harakatMode:r.harakatMode,currentStreak:r.profile?.streak??0,onFinished:i})};e.querySelector("#srs-start-extra")?.addEventListener("click",o),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!r.studentId||!r.profile?.daily_goal){r.onRequireSignIn();return}try{let l=t.todayLog;if(!l){const d=r.profile.daily_goal,u=It(t.words,t.progressMap,t.todayStr,999).length,p=ds(t.words,t.progressMap,Tn(d,u)),h=It(t.words,t.progressMap,t.todayStr,Sn[d]);l=await Tc(p.map(f=>f.id),h.map(f=>f.id))}Ot.openDailyNorm({log:l,extraMode:!1,allWords:t.words,harakatMode:r.harakatMode,currentStreak:r.profile.streak,onFinished:i,onStartExtra:Fs(t.words,t.progressMap)>l.new_ids.length?o:void 0})}catch(l){this.flash=`Не удалось запустить норму: ${l.message}`,await i()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const l=An(t);l.length&&Ot.openWorkout({title:"Тренировка дня",targetWords:l,allWords:t.words,harakatMode:r.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!t.todayTraining,studentSignedIn:!!r.studentId,onFinished:i})}),e.querySelectorAll("[data-dict-filter]").forEach(l=>{l.addEventListener("click",()=>{this.filter=l.dataset.dictFilter||"all",n()})});const c=e.querySelector("#srs-dict-search");c?.addEventListener("input",()=>{this.searchQuery=c.value;const l=c.selectionStart??this.searchQuery.length;n();const d=e.querySelector("#srs-dict-search");d&&(d.focus(),d.setSelectionRange(l,l))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const d=(this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:t.words).slice(0,12);d.length<2||Ot.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:d,allWords:t.words,harakatMode:r.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!r.studentId,onFinished:i})}),e.querySelectorAll("[data-dict-say]").forEach(l=>{l.addEventListener("click",()=>{const d=t.words.find(u=>u.id===Number(l.dataset.dictSay));d&&B.speakArabic(d.ar_vocalized,"m",d.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(l=>{l.addEventListener("click",async()=>{const d=Number(l.dataset.toggleFav),u=t.favorites.has(d),p=await Ri(r.studentId,d,u);p?t.favorites.add(d):t.favorites.delete(d),l.textContent=p?"★":"☆",l.classList.toggle("fav-active",p)})})}}const st={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",ar2ru:"📖 Словарь: арабский → русский",ru2ar:"🔤 Словарь: русский → арабский",listen_pick:"🎧 Аудирование",build_sentence:"🧱 Сборка предложений",cards:"🗂 Карточки и упражнения"};function dr(s){return s==="male"?"Мужская группа":s==="female"?"Женская группа":"Общая группа"}async function kd(s,e){let t=k.from("groups").select("*").order("created_at",{ascending:!1});e||(t=t.eq("teacher_id",s));const{data:r,error:n}=await t;if(n)throw n;return r??[]}async function $d(s){const{data:e,error:t}=await k.from("groups").insert({teacher_id:s.teacherId,name:s.name.trim(),section:s.section,current_level_id:s.currentLevelId}).select("*").single();if(t)throw t;return e}async function Sd(s,e){const{error:t}=await k.from("groups").update(e).eq("id",s);if(t)throw t}async function xd(s){const{data:e,error:t}=await k.rpc("regenerate_group_invite_code",{p_group_id:s});if(t)throw t;return String(e||"")}async function Ed(s,e){const{error:t}=await k.from("group_members").delete().eq("group_id",s).eq("student_id",e);if(t)throw t}async function zn(s){const{data:e,error:t}=await k.rpc("get_group_gradebook",{p_group_id:s});if(t)throw t;return Array.isArray(e)?e:[]}async function Td(s){const{data:e,error:t}=await k.from("assignments").select("*").eq("group_id",s).order("created_at",{ascending:!1});if(t)throw t;return e??[]}async function Ad(s){const{data:e,error:t}=await k.rpc("create_group_assignment",{p_group_id:s.groupId,p_lesson_id:s.lessonId,p_title:s.title,p_type:s.type,p_question_count:s.questionCount,p_instructions:s.instructions||null,p_due_date:s.dueDate||null,p_ref_body:s.refBody||null,p_notify:s.notify});if(t)throw t;return e}async function Ld(s){const{error:e}=await k.from("assignments").delete().eq("id",s);if(e)throw e}async function Rd(s){const[e,t]=await Promise.all([k.from("submissions").select("*, profiles(full_name)").eq("assignment_id",s).order("submitted_at",{ascending:!1}),k.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",s).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(t.error)throw t.error;return{quiz:e.data??[],written:t.data??[]}}async function Id(s){const{data:e,error:t}=await k.rpc("review_written_homework",{p_submission_id:s.submissionId,p_status:s.status,p_comment:s.comment});if(t)throw t;return e}async function Od(s,e){const{error:t}=await k.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",s);if(t)throw t}async function Ui(s){if(!s.length)return[];const e=[];for(const t of s){const{data:r}=await k.storage.from("homework").createSignedUrl(t,3600);if(r?.signedUrl){const n=t.split("/");e.push({path:t,url:r.signedUrl,name:n[n.length-1]||"Файл"})}}return e}async function Cd(s){const{data:e,error:t}=await k.rpc("send_teacher_message",{p_title:s.title,p_body:s.body,p_audience:s.audience,p_audience_ref:s.audienceRef,p_assignment_id:null});if(t)throw t;return Number(e??0)}async function Pd(s){const{data:e,error:t}=await k.from("messages").select("*").eq("sender_id",s).order("created_at",{ascending:!1}).limit(25);if(t)throw t;return e??[]}async function jd(s){const{data:e,error:t}=await k.from("group_members").select("group_id, groups(*)").eq("student_id",s);if(t)throw t;const r=[];for(const h of e??[])h.groups&&!h.groups.archived_at&&r.push(h.groups);if(!r.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const n=r.map(h=>h.id),[i,a,o,c]=await Promise.all([k.from("assignments").select("*").in("group_id",n).order("created_at",{ascending:!1}),k.from("submissions").select("*").eq("student_id",s),k.from("written_subs").select("*").eq("student_id",s),k.from("assignment_refs").select("assignment_id, body")]),l=i.data??[],d={};for(const h of a.data??[])d[h.assignment_id]=h;const u={};for(const h of o.data??[])u[h.assignment_id]=h;const p={};for(const h of c.data??[])h.body&&(p[h.assignment_id]=h.body);return{groups:r,assignments:l,quizSubs:d,writtenSubs:u,refs:p}}async function qd(s){const{error:e}=await k.rpc("leave_group",{p_group_id:s});if(e)throw e}async function Nd(s){const{data:e,error:t}=await k.rpc("get_homework_questions",{p_assignment_id:s});if(t)throw t;return e??[]}async function Md(s,e,t){const{data:r,error:n}=await k.rpc("submit_homework_quiz",{p_assignment_id:s,p_score:Math.round(e),p_answers:t??[]});if(n)throw n;return r}async function Ud(s,e,t){const r=Array.from(t).slice(0,10),n=[];for(let i=0;i<r.length;i++){const a=r[i],o=a.name.replace(/[^a-zA-Z0-9._-]/g,"_"),c=`${s}/${e}/${Date.now()}_${i+1}_${o}`,{error:l}=await k.storage.from("homework").upload(c,a,{upsert:!0,contentType:a.type||"image/jpeg"});if(l)throw l;n.push(c)}return n}async function Dd(s){const{data:e,error:t}=await k.rpc("submit_written_homework",{p_assignment_id:s.assignmentId,p_note:s.note,p_files:s.files});if(t)throw t;return e}async function Bd(s){const{data:e,error:t}=await k.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",s).order("message_id",{ascending:!1}).limit(30);if(t)throw t;const r=[];for(const n of e??[])n.messages&&r.push({message_id:n.message_id,read_at:n.read_at,title:n.messages.title,body:n.messages.body,audience_label:n.messages.audience_label,assignment_id:n.messages.assignment_id,created_at:n.messages.created_at});return r.sort((n,i)=>n.created_at<i.created_at?1:-1),r}async function Gs(s){await k.rpc("mark_message_read",{p_message_id:s})}async function Fd(){await k.rpc("mark_all_messages_read")}async function Wd(s,e){let t={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},r=null,n=[],i={},a=null;const o=async()=>{t=await jd(e.studentId),i={};for(const[l,d]of Object.entries(t.writtenSubs))d.files?.length&&(i[l]=await Ui(d.files))},c=()=>{if(r){const l=r;s.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${m(st[l.type])}</span>
              <h3 style="margin:6px 0 0">${m(l.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,s.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{r=null,c()});const d=s.querySelector("#hw-runner-slot");d&&new zt().mount(d,{exercises:n,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(u,p)=>{await Md(l.id,u,p),r=null,a=`✓ Домашнее задание «${l.title}» сдано (${u}%)! Начислено +25 XP за первое выполнение.`,await o(),c(),await e.onChanged()}});return}s.innerHTML=`
      ${a?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${m(a)}</b></div>`:""}

      <div class="srs-top-cards" style="margin-bottom:16px">
        <!-- Мои группы + Вход по коду приглашения -->
        <section class="card">
          <h3 style="margin:0 0 8px">👨‍🏫 Учебная группа преподавателя</h3>
          ${t.groups.length===0?`<p class="small muted" style="margin:0 0 12px">
                   Вы пока учитесь самостоятельно. Если у вас есть наставник, введите 6-значный код приглашения группы:
                 </p>`:`
                <div class="list-stack" style="margin-bottom:12px">
                  ${t.groups.map(l=>`
                    <div class="admin-item-row" style="padding:10px 12px">
                      <div>
                        <b>${m(l.name)}</b>
                        <div class="small muted">${m(dr(l.section))} · код ${m(l.invite_code)}</div>
                      </div>
                      <button type="button" class="btn outline sm" data-leave-group="${l.id}" data-group-name="${m(l.name)}">Выйти</button>
                    </div>
                  `).join("")}
                </div>
                <p class="small muted" style="margin:0 0 8px">Присоединиться к ещё одной группе:</p>
              `}
          <form id="join-group-form" class="row">
            <input
              name="code"
              placeholder="КОД ГРУППЫ"
              maxlength="12"
              class="admin-select"
              style="width:170px;text-transform:uppercase;font-weight:700"
            />
            <button class="btn sm" type="submit">Вступить в группу</button>
          </form>
        </section>

        <!-- Сводка по домашним заданиям -->
        <section class="card">
          <h3 style="margin:0 0 8px">📝 Мои домашние задания (${t.assignments.length})</h3>
          ${t.assignments.length===0?`<p class="small muted" style="margin:0">
                   ${t.groups.length===0?"После вступления в учебную группу здесь появятся интерактивные и письменные домашние задания от вашего преподавателя.":"Преподаватель пока не назначил новых домашних заданий вашей группе."}
                 </p>`:`
                <p class="small muted" style="margin:0">
                  За каждое сданное домашнее задание начисляется <b>+25 очков опыта (XP)</b>. В письменных заданиях можно прикрепить фото своей тетради (JPEG, PNG, WebP или PDF).
                </p>
              `}
        </section>
      </div>

      ${t.assignments.length>0?`
        <section class="card" style="margin-bottom:16px">
          <h3 style="margin:0 0 12px">Список заданий группы</h3>
          <div class="list-stack">
            ${t.assignments.map(l=>{const d=t.groups.find(p=>p.id===l.group_id)?.name||"Группа";if(l.type==="written"){const p=t.writtenSubs[l.id],h=i[l.id]??[],f=t.refs[l.id],g=p?p.status==="checked"?'<span class="badge ok">✓ Зачтено преподавателем</span>':p.status==="redo"?'<span class="badge danger-badge">↻ Отправлено на доработку</span>':'<span class="badge">⏳ Отправлено на проверку</span>':'<span class="badge">Не сдано</span>';return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${m(d)}</span>
                          <span class="badge">${m(st[l.type])}</span>
                          ${l.due_date?`<span class="small muted">Срок: <b>${m(l.due_date)}</b></span>`:""}
                        </div>
                        ${g}
                      </div>

                      <h4 style="margin:4px 0 6px;font-size:17px">${m(l.title)}</h4>
                      ${l.instructions?`<p class="small muted" style="margin:0 0 10px">${m(l.instructions)}</p>`:""}

                      ${p?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>Комментарий преподавателя:</b> ${m(p.teacher_comment)}
                             </div>`:""}

                      ${p&&f?`<div style="padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed var(--gold);margin-bottom:10px;font-size:14px">
                               <b>🔑 Эталон для самопроверки:</b>
                               <div style="margin-top:4px;white-space:pre-wrap">${m(f)}</div>
                             </div>`:""}

                      ${h.length?`<div class="small muted" style="margin-bottom:6px">Ваши загруженные фото тетради (${h.length}):</div>
                             <div class="row" style="gap:8px;margin-bottom:10px">
                               ${h.map(b=>b.name.toLowerCase().endsWith(".pdf")?`<a href="${m(b.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${m(b.name)}</a>`:`<a href="${m(b.url)}" target="_blank" rel="noopener">
                                          <img src="${m(b.url)}" alt="${m(b.name)}" style="width:76px;height:76px;object-fit:cover;border-radius:10px;border:1px solid var(--border)" />
                                        </a>`).join("")}
                             </div>`:""}

                      <details ${!p||p.status==="redo"?"open":""}>
                        <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                          ${p?"Обновить ответ или прикрепить новые фото тетради":"✍️ Сдать письменную работу / фото тетради (+25 XP)"}
                        </summary>
                        <form class="form-submit-written" data-asg-id="${l.id}" style="margin-top:10px">
                          <div class="field">
                            <label class="small">Письменный ответ или комментарий к работе</label>
                            <textarea
                              name="note"
                              rows="2"
                              class="admin-textarea"
                              placeholder="Можете написать арабский текст или комментарий к фото тетради..."
                            >${m(p?.note||"")}</textarea>
                          </div>
                          <div class="field">
                            <label class="small">Фото тетради или PDF (до 10 файлов, до 10 МБ)</label>
                            <input type="file" name="files" accept="image/jpeg,image/png,image/webp,application/pdf" multiple />
                          </div>
                          <button type="submit" class="btn sm">Отправить работу преподавателю</button>
                        </form>
                      </details>
                    </div>
                  `}const u=t.quizSubs[l.id];return`
                  <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                    <div class="row" style="justify-content:space-between;margin-bottom:6px">
                      <div class="row" style="gap:6px">
                        <span class="badge">${m(d)}</span>
                        <span class="badge">${m(st[l.type])}</span>
                        ${l.due_date?`<span class="small muted">Срок: <b>${m(l.due_date)}</b></span>`:""}
                      </div>
                      ${u?`<span class="badge ok">✓ Сдано: ${u.score}%</span>`:`<span class="badge">Вопросов: ${l.question_count}</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${m(l.title)}</h4>
                    ${l.instructions?`<p class="small muted" style="margin:0 0 10px">${m(l.instructions)}</p>`:""}
                    ${u?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>Комментарий преподавателя:</b> ${m(u.teacher_comment)}
                           </div>`:""}
                    <button type="button" class="btn sm" data-start-hw-quiz="${l.id}">
                      ${u?"Пройти повторно для улучшения балла":"▶ Начать выполнение (+25 XP)"}
                    </button>
                  </div>
                `}).join("")}
          </div>
        </section>
      `:""}
    `,s.querySelectorAll("[data-leave-group]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.leaveGroup||"",u=l.dataset.groupName||"группы";window.confirm(`Покинуть учебную группу «${u}»?`)&&(await qd(d),a=`Вы покинули группу «${u}».`,await o(),c(),await e.onChanged())})}),s.querySelectorAll("[data-start-hw-quiz]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.startHwQuiz||"",u=t.assignments.find(p=>p.id===d);if(u){l.setAttribute("disabled","true"),l.textContent="Загрузка заданий…";try{const p=await Nd(d);if(!p.length){a="В выбранном уроке пока нет опубликованных тестовых упражнений этого типа.",c();return}r=u,n=p,c()}catch(p){a=`Ошибка загрузки задания: ${p.message}`,c()}}})}),s.querySelectorAll(".form-submit-written").forEach(l=>{l.addEventListener("submit",async d=>{d.preventDefault();const u=l.dataset.asgId||"",p=l.querySelector('textarea[name="note"]'),h=l.querySelector('input[type="file"]'),f=l.querySelector('button[type="submit"]'),g=(p?.value||"").trim(),b=h?.files,w=t.writtenSubs[u]?.files??[];if(!g&&(!b||b.length===0)&&w.length===0){a="Напишите ответ или прикрепите хотя бы одно фото тетради.",c();return}f&&(f.disabled=!0,f.textContent="Загрузка файлов в защищённое хранилище…");try{let y=[...w];if(b&&b.length>0){const _=await Ud(e.studentId,u,b);y=[...w,..._].slice(-10)}await Dd({assignmentId:u,note:g,files:y}),a="✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!",await o(),c(),await e.onChanged()}catch(y){a=`Не удалось отправить работу: ${y.message}`,c()}})})};await o(),c()}const Hd={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function zd(s,e){const t=e.profile,r=e.overview,n=yr(t?.tz||"Europe/Moscow"),[i,a,o,c,l]=await Promise.all([k.from("lesson_progress").select("*").eq("student_id",e.userId),k.from("word_progress").select("*").eq("student_id",e.userId),k.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),k.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),k.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",n).maybeSingle()]),d=Es(),u=i.data??[],p=(r?.lessons??[]).filter(P=>P.status==="published"),h=new Set(p.map(P=>P.id)),f=new Set,g=new Set;for(const[P,D]of Object.entries(d)){const ue=Number(P);h.has(ue)&&(D.best_score>=fe&&f.add(ue),D.golden&&g.add(ue))}for(const P of u)h.has(P.lesson_id)&&((P.best_score>=fe||P.completed_at)&&f.add(P.lesson_id),P.golden&&g.add(P.lesson_id));const b=Math.max(1,p.length),w=Math.min(100,Math.round(f.size/b*100)),y=a.data??[],_=y.filter(P=>ks(P)).length,S=y.filter(P=>P.stage>0&&P.stage<3&&!P.known).length,E=o.data??[],$=E.filter(P=>P.passed&&P.exams?.scope!=="placement").length,x=c.data??[],T=x.filter(P=>P.day===n).reduce((P,D)=>P+D.amount,0),C=!!l.data?.completed_at,M=r?.levels.find(P=>P.id===t?.current_level_id)||r?.levels.find(P=>P.number===1)||r?.levels.find(P=>P.number===0)||null,F=r?.modules.find(P=>P.id===t?.current_module_id)||r?.modules.find(P=>P.level_id===M?.id)||null,W=e.progression??null,R=W?p.filter(P=>W.unlockedLessonIds.has(P.id)):p,q=R.find(P=>!f.has(P.id))||R[0]||null;let I="Рекомендация",H="Продолжайте движение по программе",te="Выберите следующий урок или выполните тренировку слов.",ge="К обучению →",se=()=>e.onOpenTab("study");t?.placement_completed_at?!t?.daily_goal||!C?(I="Ежедневная норма",H=t?.daily_goal?"Закройте сегодняшнюю норму слов":"Выберите комфортный темп изучения слов",te="Интервальное повторение закрепляет лексику в долговременной памяти и приносит +50 XP в день.",ge="Перейти к практике →",se=()=>e.onOpenTab("practice")):q&&!f.has(q.id)?(I="Следующий урок",H=q.title,te="Пройдите урок и закройте итоговую проверку на 90%+, чтобы получить золотую отметку.",ge="Открыть урок →",se=()=>e.onOpenLesson(q)):(I="Контроль знаний",H="Проверьте себя на экзамене главы или модуля",te="Закрепите изученный материал контрольным экзаменом с таймером (+40 XP).",ge="Перейти к экзаменам →",se=()=>e.onOpenTab("exams")):(I="Определение уровня",H="Пройдите Вступительное тестирование",te=`Узнайте свой точный стартовый уровень (от Уровня ${r?.levels[0]?.number??1} до Уровня 5), чтобы не повторять знакомые темы.`,ge="Определить уровень →",se=()=>e.onOpenTab("exams"));const oe=[{title:"Первый шаг",sub:"Завершён первый урок программы",unlocked:f.size>=1},{title:"Золотой стандарт",sub:"Урок сдан на 90%+ без подсказок",unlocked:g.size>=1},{title:"Постоянство",sub:"Серия занятий от 3 дней подряд",unlocked:(t?.streak??0)>=3},{title:"Крепкий словарь",sub:"Закреплено 25+ арабских слов",unlocked:_>=25},{title:"Испытание пройдено",sub:"Успешно сдан контрольный экзамен",unlocked:$>=1},{title:"Модуль освоен",sub:"Пройдено 12+ уроков курса",unlocked:f.size>=12}],ve=t?.role==="teacher"||t?.role==="admin",re=t?.role==="admin",ke=re?"Администратор":t?.role==="teacher"?"Преподаватель":"Ученик";s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${m(e.flash)}</div>`:""}

    <!-- Шапка профиля и настройки -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;align-items:flex-start;gap:12px">
        <div>
          <div class="row" style="gap:8px">
            <span class="badge ok">${t?.study_mode==="group"?"В группе с преподавателем":"Самостоятельное обучение"}</span>
            <span class="badge">${ke}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${m(t?.full_name||e.userEmail)}</h1>
          <p class="small muted" style="margin:0">${m(e.userEmail)}</p>
          <p class="small muted" style="margin:4px 0 0">
            Текущий уровень: <b style="color:var(--ink)">${m(M?.title||"Уровень 1")}</b>
            ${F?` · Модуль: <b style="color:var(--ink)">${m(F.title)}</b>`:""}
          </p>
        </div>

        <div class="row" style="gap:8px">
          <button type="button" class="btn outline sm" id="prof-open-settings">
            ${Mi} <span>Настройки профиля</span>
          </button>
          <button type="button" class="btn outline sm" id="prof-open-live">
            ${kr} <span>Эфир</span>
          </button>
          <button type="button" class="btn outline sm" id="btn-signout">Выйти</button>
        </div>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>Общий прогресс по опубликованной программе</span>
          <b>${f.size} из ${p.length} уроков (${w}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${w}%"></div></div>
      </div>
    </section>

    ${ve?`
      <!-- Ролевая панель управления (отображается ТОЛЬКО преподавателю и администратору — п. 5 ТЗ) -->
      <section class="card" style="margin-bottom:16px;border-color:var(--brand)">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div>
            <span class="badge ok">Управление и преподавание</span>
            <h3 style="margin:8px 0 4px">${re?"Панель администратора и преподавателя":"Кабинет преподавателя"}</h3>
            <p class="small muted" style="margin:0">
              ${re?"Управление курсами, уроками, исламскими источниками, переводами, Аудиостудией, учениками и эфирами.":"Управление учебными группами, проверка домашних заданий, назначение экзаменов и проведение эфиров."}
            </p>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="prof-open-teacher">
              ${ji} <span>Кабинет преподавателя</span>
            </button>
            ${re?`<button type="button" class="btn sm" id="prof-open-admin">
                     ${qi} <span>Администрирование</span>
                   </button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Статистика обучения -->
    <div class="grid" style="margin-top:0;margin-bottom:16px">
      <div class="card">
        <div class="small muted">Пройдено уроков</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${f.size}</div>
        <div class="small muted">Золотых уроков (90%+): <b>${g.size}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Словарный запас</div>
        <div style="font-size:28px;font-weight:800;color:var(--ok);margin:4px 0">${_}</div>
        <div class="small muted">Выучено · На закреплении: <b>${S}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Экзамены и тесты</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${$}</div>
        <div class="small muted">Успешно сдано · Попыток: <b>${E.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Активность и опыт</div>
        <div style="font-size:28px;font-weight:800;color:var(--brand);margin:4px 0">${t?.streak??0} дн.</div>
        <div class="small muted">Всего: <b>${t?.xp??0} XP</b> · Сегодня: <b>+${T}</b></div>
      </div>
    </div>

    <!-- Достижения ученика -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0">Достижения</h3>
        <span class="badge ok">Открыто: ${oe.filter(P=>P.unlocked).length} из ${oe.length}</span>
      </div>
      <div class="ach-grid">
        ${oe.map(P=>`
          <div class="ach-chip ${P.unlocked?"unlocked":""}">
            <div class="ach-dot">${P.unlocked?"✓":"•"}</div>
            <div>
              <div class="ach-title">${m(P.title)}</div>
              <div class="small muted">${m(P.sub)}</div>
            </div>
          </div>
        `).join("")}
      </div>
    </section>

    <!-- Персональная рекомендация -->
    <section class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)">
      <div class="row" style="justify-content:space-between;gap:12px">
        <div>
          <span class="badge ok">${m(I)}</span>
          <h3 style="margin:8px 0 4px">${m(H)}</h3>
          <p class="small muted" style="margin:0">${m(te)}</p>
        </div>
        <button type="button" class="btn gold sm" id="cab-rec-btn">${m(ge)}</button>
      </div>
    </section>

    <!-- Учебные группы преподавателя и домашние задания -->
    <div id="student-groups-hw-slot"></div>

    <!-- История занятий и настройки уровня -->
    <div class="srs-top-cards">
      <section class="card">
        <h3 style="margin:0 0 10px">История занятий</h3>
        ${x.length===0&&E.length===0?'<p class="small muted" style="margin:0">Завершите урок, ежедневную норму, домашнее задание или экзамен — здесь появится хронология ваших занятий.</p>':`
          <div class="list-stack">
            ${x.map(P=>{const D=new Date(P.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"});return`
                  <div class="admin-item-row" style="padding:10px 12px">
                    <div>
                      <b>${m(Hd[P.source]||P.source)}</b>
                      <div class="small muted">${m(D)}</div>
                    </div>
                    <span class="badge ok">+${P.amount} XP</span>
                  </div>
                `}).join("")}
          </div>
        `}
      </section>

      <section class="card">
        <h3 style="margin:0 0 6px">Параметры обучения и оформления</h3>
        <p class="small muted" style="margin:0 0 12px">
          Вы можете изменить цветовую тему, размер и начертание арабского шрифта, язык интерфейса или заново пройти диагностику уровня.
        </p>
        <div class="row" style="gap:8px">
          <button type="button" class="btn outline sm" id="cab-open-settings-card">Открыть настройки</button>
          <button type="button" class="btn outline sm" id="cab-open-placement">Проверить уровень</button>
        </div>
      </section>
    </div>
  `,s.querySelector("#btn-signout")?.addEventListener("click",e.onSignOut),s.querySelector("#prof-open-settings")?.addEventListener("click",e.onOpenSettings),s.querySelector("#cab-open-settings-card")?.addEventListener("click",e.onOpenSettings),s.querySelector("#prof-open-live")?.addEventListener("click",e.onOpenLive),s.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),s.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),s.querySelector("#cab-open-placement")?.addEventListener("click",()=>e.onOpenTab("exams")),s.querySelector("#cab-rec-btn")?.addEventListener("click",se);const De=s.querySelector("#student-groups-hw-slot");De&&await Wd(De,{studentId:e.userId,harakatMode:t?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}class Vd{selectedIndex=0;selectedForm="isolated";mount(e,t){const r=t.letters??[],n=t.harakat??[],i=t.audio_map??{};if(!r.length){e.innerHTML='<p class="muted">Материалы алфавита ещё не добавлены.</p>';return}const a=()=>{const o=r[this.selectedIndex]||r[0],c=[["isolated","Отдельно"],["initial","В начале"],["medial","В середине"],["final","В конце"]],l=o.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${r.map((u,p)=>`
            <button type="button" class="alpha-tab ${p===this.selectedIndex?"active":""}" data-letter-idx="${p}">
              <span class="ar alpha-tab-char">${m(u.char)}</span>
              <span>${m(u.name_ru)}</span>
            </button>
          `).join("")}
        </div>

        <div class="card alpha-spotlight">
          <div class="alpha-main">
            <div class="alpha-glyph-box">
              <div class="ar alpha-big-glyph">${m(o.char)}</div>
              <button type="button" class="btn outline sm" data-speak="${m(o.name_ar)}">
                ${Y} <span>${m(o.name_ru)} (${m(o.name_ar)})</span>
              </button>
            </div>
            <div class="alpha-details">
              <div class="row">
                <span class="badge ${o.connects_left?"ok":"warn"}">
                  ${o.connects_left?"✓ Соединяется с обеих сторон":"⊘ Не соединяется слева"}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">Звучание: ${m(o.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${m(o.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">4 позиции в слове (нажмите для прописи):</div>
              <div class="forms-grid">
                ${c.map(([u,p])=>`
                  <button type="button" class="form-box ${this.selectedForm===u?"active":""}" data-form-key="${u}">
                    <span class="ar form-glyph">${m(o.forms[u])}</span>
                    <span class="small muted">${p}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">Чтение слогов с краткими гласными (нажмите, чтобы услышать):</div>
              <div class="row">
                ${o.syllables.map(u=>`
                  <button type="button" class="syllable-btn" data-speak="${m(u)}">
                    <span class="ar">${m(u)}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top:14px">
          <div class="row" style="justify-content:space-between;margin-bottom:10px">
            <div>
              <h3 style="margin:0">✍️ Интерактивная пропись (пишем справа налево ←)</h3>
              <p class="small muted" style="margin:2px 0 0">Обведите форму «${m(l)}» пальцем, стилусом или мышью по контуру на строке.</p>
            </div>
            <div class="row">
              <button type="button" class="btn outline sm" id="canvas-clear">Очистить лист</button>
            </div>
          </div>
          <div class="canvas-wrap">
            <canvas id="trace-canvas" width="640" height="220"></canvas>
          </div>
        </div>

        ${n.length?`
          <h3 style="margin:22px 0 10px">Три краткие гласные (харакаты)</h3>
          <div class="grid" style="margin-top:0">
            ${n.map(u=>`
              <div class="card">
                <div class="row" style="justify-content:space-between">
                  <b>${m(u.name)}</b>
                  <button type="button" class="syllable-btn sm" data-speak="${m(u.sample)}">
                    <span class="ar">${m(u.sample)}</span>
                  </button>
                </div>
                <p class="small muted" style="margin:8px 0 0">${m(u.desc)}</p>
              </div>
            `).join("")}
          </div>
        `:""}
      `,e.querySelectorAll("[data-letter-idx]").forEach(u=>{u.addEventListener("click",()=>{this.selectedIndex=Number(u.dataset.letterIdx||0),this.selectedForm="isolated",a()})}),e.querySelectorAll("[data-form-key]").forEach(u=>{u.addEventListener("click",()=>{this.selectedForm=u.dataset.formKey||"isolated",a()})}),e.querySelectorAll("[data-speak]").forEach(u=>{u.addEventListener("click",()=>{const p=u.dataset.speak||"";B.speakArabic(p,"m",i[p]||null)})});const d=e.querySelector("#trace-canvas");d&&(this.initTracingCanvas(d,l),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(d,l)}))};a()}initTracingCanvas(e,t){const r=e.getContext("2d");if(!r)return;const n=e.width,i=e.height;r.clearRect(0,0,n,i),r.save(),r.strokeStyle="rgba(15, 110, 86, 0.25)",r.setLineDash([8,6]),r.lineWidth=2,r.beginPath(),r.moveTo(32,i*.68),r.lineTo(n-32,i*.68),r.stroke(),r.setLineDash([]),r.fillStyle="rgba(15, 110, 86, 0.55)",r.font="600 13px Manrope, sans-serif",r.textAlign="right",r.fillText("← направление письма справа налево",n-36,26),r.fillStyle="rgba(15, 110, 86, 0.16)",r.font='700 126px "Noto Naskh Arabic", "Amiri", serif',r.textAlign="center",r.textBaseline="alphabetic",r.direction="rtl",r.fillText(t,n/2,i*.68),r.restore();let a=!1;const o=l=>{const d=e.getBoundingClientRect();return{x:(l.clientX-d.left)*e.width/d.width,y:(l.clientY-d.top)*e.height/d.height}};e.onpointerdown=l=>{a=!0,e.setPointerCapture(l.pointerId);const d=o(l);r.strokeStyle="#0f6e56",r.lineWidth=7,r.lineCap="round",r.lineJoin="round",r.beginPath(),r.moveTo(d.x,d.y)},e.onpointermove=l=>{if(!a)return;const d=o(l);r.lineTo(d.x,d.y),r.stroke()};const c=()=>{a=!1};e.onpointerup=c,e.onpointercancel=c}}class Kd{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;playingSectionId=null;activeLineId=null;mount(e,t){this.harakat=t.initialHarakat,this.tab="main",this.rootFilter=null;const{bundle:r}=t,n=r.lesson.lesson_type==="alphabet",i=r.sections.some(d=>d.kind==="dialog"),a=r.sections.some(d=>d.kind==="text")||r.lesson.lesson_type==="reading",o=n?"✍️ Буквы и пропись":a&&!i?"📜 Текст для чтения":a&&i?"📖 Диалог и текст":"📖 Диалог",c=new Map(t.characters.map(d=>[d.id,d])),l=()=>{B.stop(),this.playingSectionId=null,this.activeLineId=null;const d=[["main",o],["vocabulary",`🔤 Словарь (${r.words.length})`],["grammar","📐 Грамматика"],["exercises",`🧩 Упражнения (${r.exercises.length})`],["final_check","⭐ Итоговая проверка"]];e.innerHTML=`
        <div class="lesson-topbar">
          <button type="button" class="btn outline sm" id="lesson-back">← К урокам модуля</button>
          <div class="row">
            <div class="seg-group" role="group" aria-label="Режим огласовок">
              ${[["full","Огласовки: все"],["endings","Окончания"],["plain","Без огласовок"]].map(([p,h])=>`<button type="button" class="seg-btn ${this.harakat===p?"active":""}" data-harakat="${p}">${h}</button>`).join("")}
            </div>
            <button type="button" class="seg-btn ${this.showTranslation?"active":""}" id="toggle-tr">
              ${this.showTranslation?"Перевод: ВКЛ":"Перевод: СКРЫТ"}
            </button>
          </div>
        </div>

        <section class="card lesson-banner">
          <div class="row" style="justify-content:space-between">
            <span class="badge ok">${n?"Уровень 0 · Письменность":a&&!i?"📜 Книжное чтение · Связный текст":"Основной курс"} · ~${r.lesson.estimated_min} мин</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,30px)">${m(r.lesson.title)}</h1>
          ${r.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${m(G(r.lesson.title_ar,this.harakat))}</div>`:""}
          ${r.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${m(r.lesson.summary)}</p>`:""}
        </section>

        ${r.sources.length?this.renderIslamicSources(r.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${d.map(([p,h])=>`<button type="button" class="ltab ${this.tab===p?"active":""}" data-ltab="${p}">${h}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{B.stop(),t.onBack()}),e.querySelectorAll("[data-harakat]").forEach(p=>{p.addEventListener("click",()=>{this.harakat=p.dataset.harakat||"full",l()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,l()}),e.querySelectorAll("[data-ltab]").forEach(p=>{p.addEventListener("click",()=>{this.tab=p.dataset.ltab||"main",l()})}),e.querySelectorAll("[data-speak-source]").forEach(p=>{p.addEventListener("click",()=>{const h=p.dataset.speakSource||"",f=p.dataset.sourceAudio||null,g=p.dataset.sourceType==="quran";B.speakArabic(h,"m",f,!g)})});const u=e.querySelector("#lesson-tab-body");if(u)if(this.tab==="main")if(n){const p=r.sections.find(h=>h.kind==="alphabet");new Vd().mount(u,p?.config||{})}else this.renderDialogs(u,r,c);else this.tab==="vocabulary"?this.renderVocabulary(u,r,t.studentId,t):this.tab==="grammar"?this.renderGrammar(u,r):this.tab==="exercises"?new zt().mount(u,{exercises:r.exercises,harakatMode:this.harakat,finalCheckMode:!1}):this.tab==="final_check"&&this.renderFinalCheck(u,t)};l()}renderIslamicSources(e){return e.map(t=>{let r=t.title;if(t.source_type==="quran"&&t.surah_name_ru&&t.ayah_from){const n=t.ayah_to&&t.ayah_to!==t.ayah_from?`${t.ayah_from}–${t.ayah_to}`:`${t.ayah_from}`;r=`Священный Коран · Сура ${t.surah_number} «${t.surah_name_ru}», аят ${n}`}else t.source_type==="hadith"&&t.collection_name&&(r=`Хадис · ${t.collection_name}${t.hadith_number?`, № ${t.hadith_number}`:""} (${t.authenticity_grade==="sahih"?"достоверный — сахих":t.authenticity_grade||""})`);return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">✓ Источник проверен · Акыда ахлю-с-Сунна</span>
                ${t.source_type==="quran"?'<span class="badge">🎙 Чтец: шейх аль-Хусари</span>':""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${m(t.ar_text)}"
                data-source-audio="${m(t.audio_url||"")}"
                data-source-type="${m(t.source_type)}"
              >
                ${Y} <span>Слушать</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${m(G(t.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${m(t.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${m(r)}</div>
          </aside>
        `}).join("")}renderDialogs(e,t,r){const n=t.sections.filter(l=>l.kind==="dialog"||l.kind==="text"),i=t.lesson.lesson_type==="reading",a=n.length>0?n.map(l=>({id:l.id,kind:l.kind==="text"||i?"text":"dialog",title:l.title,titleAr:l.title_ar,lines:t.lines.filter(d=>d.section_id===l.id)})):[{id:0,kind:i?"text":"dialog",title:i?"Текст для чтения":"Диалог урока",titleAr:null,lines:t.lines}],o=a.every(l=>l.kind==="text"),c=()=>{e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${o?"Читайте связный арабский абзац справа налево как страницу книги: нажмите на любое предложение для его озвучки или включите чтение всего текста с живой подсветкой.":"Нажмите на любую реплику или предложение, чтобы услышать их отдельно, или включите последовательное прослушивание с подсветкой."}
        </p>
        ${a.map(l=>l.kind==="text"?`
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${m(l.title)}</h3>
                      ${l.titleAr?`<div class="ar small muted">${m(G(l.titleAr,this.harakat))}</div>`:""}
                    </div>
                    <div class="row" style="gap:8px">
                      ${this.showTranslation?`
                        <div class="seg-group" role="group" aria-label="Вид перевода текста">
                          <button type="button" class="seg-btn ${this.readingTrMode==="paragraph"?"active":""}" data-tr-mode="paragraph">Абзацем</button>
                          <button type="button" class="seg-btn ${this.readingTrMode==="sentences"?"active":""}" data-tr-mode="sentences">По предложениям</button>
                        </div>
                      `:""}
                      <button type="button" class="btn sm ${this.playingSectionId===l.id?"gold":""}" data-play-scene="${l.id}">
                        ${this.playingSectionId===l.id?`${$n} <span>Остановить</span>`:`${kn} <span>Прослушать весь текст</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${l.lines.map((d,u)=>`
                            <div class="reading-sentence-row ${this.activeLineId===d.id?"speaking":""}" data-line-id="${d.id}">
                              <div class="reading-sentence-num">${u+1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${m(G(d.ar_vocalized,this.harakat))}</div>
                                <div class="reading-ru-line">${m(d.ru)}</div>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `:`
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${l.lines.map(d=>`<span class="reading-sentence ${this.activeLineId===d.id?"speaking":""}" data-line-id="${d.id}" title="Нажмите, чтобы прослушать это предложение">${m(G(d.ar_vocalized,this.harakat))}</span>`).join(" ")}
                      </div>
                      ${this.showTranslation?`
                        <div class="reading-divider" aria-hidden="true"><span>✦ Перевод текста ✦</span></div>
                        <div class="reading-tr-prose">
                          ${l.lines.map(d=>`<span class="reading-tr-sentence ${this.activeLineId===d.id?"speaking":""}" data-line-id="${d.id}">${m(d.ru)}</span>`).join(" ")}
                        </div>
                      `:""}
                    </div>
                  `}
                </article>
              `:`
              <div class="card" style="margin-bottom:16px">
                <div class="row" style="justify-content:space-between;margin-bottom:14px">
                  <div>
                    <h3 style="margin:0">${m(l.title)}</h3>
                    ${l.titleAr?`<div class="ar small muted">${m(G(l.titleAr,this.harakat))}</div>`:""}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId===l.id?"gold":""}" data-play-scene="${l.id}">
                    ${this.playingSectionId===l.id?`${$n} <span>Остановить</span>`:`${kn} <span>Прослушать весь диалог</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${l.lines.map(d=>{const u=d.character_id?r.get(d.character_id):void 0,p=u?.name_ru||"",h=d.speaker_name_ar||u?.name_ar||"",f=this.activeLineId===d.id;return`
                        <div class="dlg-line slot-${d.speaker_slot} ${f?"speaking":""}" data-line-id="${d.id}">
                          <div class="dlg-avatar slot-${d.speaker_slot}">
                            <span class="ar">${m((h||"أ").slice(0,1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${m(p)}</span>
                              ${h?`<span class="ar small muted">${m(G(h,this.harakat))}</span>`:""}
                            </div>
                            <div class="ar dlg-ar">${m(G(d.ar_vocalized,this.harakat))}</div>
                            ${this.showTranslation?`<div class="dlg-ru">${m(d.ru)}</div>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `).join("")}
      `,e.querySelectorAll("[data-tr-mode]").forEach(l=>{l.addEventListener("click",()=>{this.readingTrMode=l.dataset.trMode||"paragraph",c()})}),e.querySelectorAll("[data-line-id]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.lineId),u=t.lines.find(p=>p.id===d);u&&(this.playingSectionId=null,this.activeLineId=u.id,c(),B.speakArabic(u.ar_vocalized,u.voice,u.audio_url).then(()=>{this.activeLineId===u.id&&(this.activeLineId=null,c())}))})}),e.querySelectorAll("[data-play-scene]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.playScene);if(this.playingSectionId===d){B.stop(),this.playingSectionId=null,this.activeLineId=null,c();return}const u=a.find(p=>p.id===d);u&&(this.playingSectionId=d,B.playDialogSequence(u.lines,p=>{this.activeLineId=p,p===null&&(this.playingSectionId=null),c()}))})})};c()}renderVocabulary(e,t,r,n){const i=[...new Set(t.words.map(d=>d.root).filter(d=>!!d))],a=this.rootFilter?t.words.filter(d=>d.root===this.rootFilter):t.words,o=wr(),c=n?.practicedWordIds??new Set,l=t.words.filter(d=>c.has(d.id)).length;e.innerHTML=`
      ${t.words.length>0&&n?.onPracticeLessonWords?`
        <div class="card" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <b>Закрепление слов урока в Практике</b>
            <div class="small muted">Изучено в Практике: <b>${l}</b> из <b>${t.words.length}</b> (для перехода между главами нужно ≥ 70% слов главы)</div>
          </div>
          <button type="button" class="btn sm" id="lesson-practice-words">Тренировать слова урока →</button>
        </div>
      `:""}
      ${i.length?`
        <div class="card" style="margin-bottom:14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">🌿 Навигатор арабских корней урока (нажмите, чтобы увидеть однокоренные слова):</div>
          <div class="row">
            <button type="button" class="seg-btn ${this.rootFilter===null?"active":""}" data-root="">Все слова (${t.words.length})</button>
            ${i.map(d=>`<button type="button" class="seg-btn ${this.rootFilter===d?"active":""}" data-root="${m(d)}"><span class="ar">${m(d)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${a.map(d=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${d.part_of_speech?`<span class="badge">${m(br(d.part_of_speech))}</span>`:""}
                ${d.gender?`<span class="badge">${d.gender==="m"?"м.р.":"ж.р."}</span>`:""}
                ${c.has(d.id)?'<span class="badge ok">✓ В практике</span>':""}
              </div>
              <div class="row" style="gap:6px">
                <button
                  type="button"
                  class="icon-btn ${o.has(d.id)?"fav-active":""}"
                  title="${o.has(d.id)?"Убрать из избранного":"В избранное"}"
                  data-fav-word="${d.id}"
                >${o.has(d.id)?"★":"☆"}</button>
                <button type="button" class="icon-btn" title="Прослушать слово" data-speak-word="${d.id}">
                  ${Y}
                </button>
              </div>
            </div>

            <div class="ar vocab-ar">${m(G(d.ar_vocalized,this.harakat))}</div>
            ${d.transcription?`<div class="small muted">[${m(d.transcription)}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${m(d.ru)}</div>`:""}

            <div class="vocab-meta">
              ${d.plural_ar?`<div><span class="muted">Мн. ч.:</span> <span class="ar" style="font-size:18px">${m(G(d.plural_ar,this.harakat))}</span></div>`:""}
              ${d.root?`<div><span class="muted">Корень:</span> <button type="button" class="link-chip ar" data-root="${m(d.root)}">${m(d.root)}</button></div>`:""}
            </div>

            ${d.grammar_notes?`<p class="small muted" style="margin:8px 0 0">${m(d.grammar_notes)}</p>`:""}

            ${d.examples.length?`
              <div class="vocab-examples">
                ${d.examples.map(u=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${m(u.ar_vocalized)}" data-speak-we-url="${m(u.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${m(G(u.ar_vocalized,this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${Y}</span>
                    </div>
                    ${this.showTranslation?`<div class="small muted">${m(u.ru)}</div>`:""}
                  </div>
                `).join("")}
              </div>
            `:""}
          </article>
        `).join("")}
      </div>
    `,e.querySelector("#lesson-practice-words")?.addEventListener("click",()=>{n?.onPracticeLessonWords?.()}),e.querySelectorAll("[data-root]").forEach(d=>{d.addEventListener("click",()=>{const u=d.dataset.root||"";this.rootFilter=u||null,this.renderVocabulary(e,t,r,n)})}),e.querySelectorAll("[data-fav-word]").forEach(d=>{d.addEventListener("click",async()=>{const u=Number(d.dataset.favWord),p=await Ri(r,u,o.has(u));p?o.add(u):o.delete(u),d.textContent=p?"★":"☆",d.classList.toggle("fav-active",p)})}),e.querySelectorAll("[data-speak-word]").forEach(d=>{d.addEventListener("click",()=>{const u=Number(d.dataset.speakWord),p=t.words.find(h=>h.id===u);p&&B.speakArabic(p.ar_vocalized,"m",p.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(d=>{d.addEventListener("click",()=>{const u=d.dataset.speakWe||"",p=d.dataset.speakWeUrl||null;B.speakArabic(u,"m",p)})})}renderGrammar(e,t){if(!t.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=t.grammar.map(r=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${m(r.title)}</h2>
        ${r.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${m(r.title_ar)}</div>`:""}
        <div class="gram-prose">${_c(r.explanation_md)}</div>

        ${(r.tables_json||[]).map(n=>`
          <div class="table-wrap" style="margin-top:16px">
            ${n.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${m(n.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${n.headers.map(i=>`<th>${m(i)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${n.rows.map(i=>`<tr>${i.map(a=>/[\u0600-\u06FF]/.test(a)?`<td class="ar" style="font-size:20px">${m(G(a,this.harakat))}</td>`:`<td>${m(a)}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(r.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">Сравнение конструкций</h3>
          <div class="list-stack">
            ${r.comparisons_json.map(n=>`
              <div class="compare-box">
                <div class="compare-pair">
                  <div class="ar" style="font-size:20px">${m(n.left)}</div>
                  <div style="font-weight:800;color:var(--brand)">↔</div>
                  <div class="ar" style="font-size:20px">${m(n.right)}</div>
                </div>
                <div class="small muted" style="margin-top:6px">${m(n.note)}</div>
              </div>
            `).join("")}
          </div>
        `:""}

        ${(r.examples_json||[]).length?`
          <h3 style="margin:18px 0 8px">Примеры с озвучкой</h3>
          <div class="list-stack">
            ${r.examples_json.map(n=>`
              <div class="gram-example" data-speak-gram="${m(n.ar)}" data-speak-gram-url="${m(n.audio_url||"")}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${m(G(n.ar,this.harakat))}</div>
                  <span class="muted">${Y}</span>
                </div>
                <div class="muted small">${m(n.ru)}</div>
              </div>
            `).join("")}
          </div>
        `:""}
      </section>
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(r=>{r.addEventListener("click",()=>{B.speakArabic(r.dataset.speakGram||"","m",r.dataset.speakGramUrl||null)})})}renderFinalCheck(e,t){const r=t.bundle.exercises.filter(n=>n.type!=="pronunciation_repeat");e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">⭐ Итоговая проверка урока без подсказок</h3>
        <p class="small muted" style="margin:0 0 12px">
          Вопросы идут подряд без подсказок и без раскрытия ответов до завершения. Для зачёта урока и открытия следующего урока наберите от <b>${fe}%</b> (от <b>90%</b> — золотой статус).
        </p>
        <button type="button" class="btn gold" id="start-final-check">Начать проверку (${r.length} заданий)</button>
      </div>
      <div id="final-runner-slot"></div>
    `,e.querySelector("#start-final-check")?.addEventListener("click",()=>{const n=e.querySelector("#final-runner-slot");n&&new zt().mount(n,{exercises:r,harakatMode:this.harakat,finalCheckMode:!0,onComplete:async(i,a)=>{await vc(t.studentId,t.bundle.lesson.id,i,a.map(l=>({prompt:l.prompt,yours:l.yours,expected:l.expected}))),await t.onProgressUpdated();const o=i>=fe,c=document.createElement("div");c.className="card",c.style.marginBottom="14px",c.style.borderColor=o?"var(--ok)":"var(--danger)",c.innerHTML=`
            <span class="badge ${o?"ok":"danger-badge"}">
              ${o?`✓ Урок зачтён (${i}%) · Следующий шаг открыт`:`Пока не зачтено (${i}% из нужных ${fe}%)`}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${o?"Отличная работа! Теперь закрепите слова урока в Практике (для перехода между главами нужно ≥ 70% слов главы) или вернитесь к списку уроков модуля.":`Изучите разбор ошибок ниже и пройдите проверку повторно на ${fe}%+, чтобы открыть следующий урок.`}
            </p>
            <div class="row" style="gap:8px">
              ${t.bundle.words.length>0&&t.onPracticeLessonWords?'<button type="button" class="btn sm" id="final-practice-words">Закрепить слова урока →</button>':""}
              <button type="button" class="btn outline sm" id="final-back-module">← К урокам модуля</button>
            </div>
          `,n.prepend(c),c.querySelector("#final-practice-words")?.addEventListener("click",()=>{t.onPracticeLessonWords?.()}),c.querySelector("#final-back-module")?.addEventListener("click",()=>{B.stop(),t.onBack()})}})})}}const Vn='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';async function Gd(s){document.getElementById("ar-notif-backdrop")?.remove();const e=document.createElement("div");e.id="ar-notif-backdrop",e.className="settings-backdrop",e.innerHTML=`
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top">✕</button>
      </div>
      <div id="notif-body-slot">
        <p class="small muted">Загрузка уведомлений…</p>
      </div>
    </div>
  `,document.body.appendChild(e);const t=()=>{e.remove()};e.addEventListener("click",a=>{a.target===e&&t()}),e.querySelector("#notif-close-top")?.addEventListener("click",t);const r=e.querySelector("#notif-body-slot");if(!r)return;let n=[];const i=()=>{const a=n.filter(o=>!o.read_at).length;if(s.onUnreadChanged(a),!n.length){r.innerHTML=`
        <p class="small muted" style="margin:8px 0 16px">
          У вас пока нет уведомлений. Здесь будут появляться сообщения от преподавателя, новые домашние задания и результаты проверки ваших письменных работ.
        </p>
        <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
      `,r.querySelector("#notif-done-btn")?.addEventListener("click",t);return}r.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <span class="small muted">Непрочитанных: <b>${a}</b></span>
        ${a>0?'<button type="button" class="btn outline sm" id="notif-read-all">Отметить все прочитанными</button>':""}
      </div>
      <div class="list-stack" style="max-height:58vh;overflow-y:auto;margin-bottom:14px">
        ${n.map(o=>{const c=!o.read_at;return`
              <div
                class="notif-card ${c?"unread":""}"
                data-notif-id="${m(o.message_id)}"
                style="padding:12px 14px;border-radius:14px;border:1.5px solid ${c?"var(--brand)":"var(--border)"};background:${c?"var(--brand-soft)":"var(--bg)"}"
              >
                <div class="row" style="justify-content:space-between;margin-bottom:4px">
                  <div class="row" style="gap:6px">
                    ${c?'<span class="badge ok">Новое</span>':""}
                    ${o.audience_label?`<span class="badge">${m(o.audience_label)}</span>`:""}
                  </div>
                  <span class="small muted">${new Date(o.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}</span>
                </div>
                <div style="font-weight:800;margin-bottom:4px">${m(o.title)}</div>
                ${o.body?`<div class="small" style="white-space:pre-wrap;opacity:.92">${m(o.body)}</div>`:""}
                ${o.assignment_id?`<div style="margin-top:8px">
                         <button type="button" class="btn sm" data-goto-hw="${m(o.message_id)}">Открыть задание →</button>
                       </div>`:o.audience_label&&o.audience_label.includes("эфир")||o.body.includes("#live")?`<div style="margin-top:8px">
                         <button type="button" class="btn gold sm" data-goto-live="${m(o.message_id)}">📹 Войти в прямой эфир →</button>
                       </div>`:""}
              </div>
            `}).join("")}
      </div>
      <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
    `,r.querySelector("#notif-done-btn")?.addEventListener("click",t),r.querySelector("#notif-read-all")?.addEventListener("click",async()=>{await Fd();const o=new Date().toISOString();n=n.map(c=>({...c,read_at:c.read_at||o})),i()}),r.querySelectorAll("[data-notif-id]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.notifId||"",l=n.find(d=>d.message_id===c);l&&!l.read_at&&(l.read_at=new Date().toISOString(),await Gs(c),i())})}),r.querySelectorAll("[data-goto-hw]").forEach(o=>{o.addEventListener("click",async c=>{c.stopPropagation();const l=o.dataset.gotoHw||"";await Gs(l),s.onUnreadChanged(n.filter(d=>!d.read_at&&d.message_id!==l).length),t(),s.onOpenHomework()})}),r.querySelectorAll("[data-goto-live]").forEach(o=>{o.addEventListener("click",async c=>{c.stopPropagation();const l=o.dataset.gotoLive||"";await Gs(l),s.onUnreadChanged(n.filter(d=>!d.read_at&&d.message_id!==l).length),t(),s.onOpenLive&&s.onOpenLive()})})};try{n=await Bd(s.studentId),i()}catch(a){r.innerHTML=`<p class="small muted">Не удалось загрузить уведомления: ${m(a.message)}</p>`}}function Jd(s,e){const t=e.overview,r=e.progression,n=t?.lessons??[],i=t?.chapters??[],a=t?.modules??[],o=t?.levels??[];let c=e.selectedLevelId;if(c===null||!o.some(g=>g.id===c)){const g=e.profile?.current_level_id?o.find(y=>y.id===e.profile?.current_level_id&&(!r||r.unlockedLevelIds.has(y.id))):void 0,b=o.find(y=>a.some(_=>_.level_id===y.id)&&(!r||r.unlockedLevelIds.has(y.id))),w=o.find(y=>a.some(_=>_.level_id===y.id));c=(g??b??w??o[0])?.id??null}const l=e.activeModuleId!==null?a.find(g=>g.id===e.activeModuleId):void 0,d=l?r?.modules.get(l.id):void 0;if(l&&(!d||d.unlocked)){const g=o.find(E=>E.id===l.level_id),b=i.filter(E=>E.module_id===l.id),w=b.flatMap(E=>n.filter($=>$.chapter_id===E.id)),y=w.filter(E=>!!r?.lessons.get(E.id)?.passed).length,_=w.length>0?Math.round(y/w.length*100):0,S=Array.isArray(l.objectives)?l.objectives:[];s.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${m(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">← Все модули</button>
        <div class="row" style="gap:8px">
          ${g?`<span class="badge">${m(g.code)} · ${m(g.title)}</span>`:""}
          <span class="badge ok">Зачтено: ${y} из ${w.length} (${_}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${m(l.title)}</h1>
        ${l.title_ar?`<div class="ar" style="font-size:24px;color:var(--brand)">${m(l.title_ar)}</div>`:""}
        ${l.description?`<p class="small muted" style="margin:8px 0 0">${m(l.description)}</p>`:""}
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${_}%"></div>
        </div>
        ${S.length>0?`
          <details class="mod-objectives">
            <summary class="small">Цели обучения модуля (${S.length})</summary>
            <ul>
              ${S.map(E=>`<li class="small muted">${m(String(E))}</li>`).join("")}
            </ul>
          </details>
        `:""}
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${b.map(E=>{const $=r?.chapters.get(E.id),x=!$||$.unlocked,T=n.filter(M=>M.chapter_id===E.id),C=T.filter(M=>!!r?.lessons.get(M.id)?.passed).length;return`
              <section class="card chapter-group-card ${x?"":"is-locked"}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${m(E.title)}</div>
                      ${x?$?.completed?`<span class="badge ok">${cr} <span>Глава завершена</span></span>`:"":`<span class="badge lock-badge">${pe} <span>По очереди</span></span>`}
                    </div>
                    ${E.theme?`<div class="small muted">${m(E.theme)}</div>`:""}
                  </div>
                  <span class="badge ${C===T.length&&T.length>0?"ok":""}">
                    ${C}/${T.length} ур.
                  </span>
                </div>

                ${!x&&$?.lockReason?`<div class="gate-lock-note">${pe} <span>${m($.lockReason)}</span></div>`:""}

                <div class="list-stack" style="margin-top:10px">
                  ${T.map(M=>{const F=r?.lessons.get(M.id),W=!F||F.unlocked,R=M.lesson_type==="alphabet"?"Пропись":M.lesson_type==="reading"?"Текст":"Диалог";return`
                        <button
                          type="button"
                          class="lesson-row-btn ${W?"":"is-locked"}"
                          data-study-lesson="${M.id}"
                          ${W?"":"disabled"}
                        >
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${R}</span>
                              <span class="small muted">~${M.estimated_min} мин</span>
                              ${F&&F.bestScore>0?F.golden?`<span class="badge ok">Золотой · ${F.bestScore}%</span>`:F.passed?`<span class="badge ok">Зачтён · ${F.bestScore}%</span>`:`<span class="badge warn">${F.bestScore}% (нужно ${fe}%)</span>`:W?"":`<span class="badge lock-badge">${pe} <span>Закрыт</span></span>`}
                            </div>
                            <div class="lesson-row-title">${m(M.title)}</div>
                            ${M.title_ar?`<div class="ar small muted lesson-row-ar">${m(M.title_ar)}</div>`:""}
                            ${!W&&x&&F?.lockReason?`<div class="small muted" style="margin-top:3px">${m(F.lockReason)}</div>`:""}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">${W?"→":pe}</span>
                        </button>
                      `}).join("")}
                </div>

                ${x&&$?`
                  <div class="chapter-gate-box">
                    <div class="chapter-gate-title">Рубеж главы (для перехода к следующей главе):</div>
                    <div class="chapter-gate-steps">
                      <div class="gate-step-chip ${$.lessonsOk?"done":""}">
                        <span>${$.lessonsOk?"✓":"1."} Уроки (≥ ${fe}%): <b>${$.lessonsPassed}/${$.lessonsTotal}</b></span>
                      </div>
                      <div class="gate-step-chip ${$.wordsOk?"done":""}">
                        <span>${$.wordsOk?"✓":"2."} Слова в Практике (≥ 70%): <b>${$.wordsPracticed}/${$.wordsTotal}</b> (${$.wordsPct}%)</span>
                      </div>
                      ${$.chapterExamId?`<div class="gate-step-chip ${$.examPassed?"done":""}">
                               <span>${$.examPassed?"✓":"3."} Экзамен главы (≥ 80%): <b>${$.examPassed?"Сдан":$.examReady?"Открыт":"По очереди"}</b></span>
                             </div>`:""}
                    </div>
                    <div class="row" style="margin-top:10px;gap:8px">
                      ${$.wordsTotal>0&&e.onPracticeChapterWords?`<button
                               type="button"
                               class="btn ${!$.wordsOk&&$.lessonsOk?"":"outline"} sm"
                               data-practice-chapter="${E.id}"
                             >
                               ${$.wordsOk?"Повторить слова главы":`Закрепить слова главы (нужно ещё ${Math.max(1,$.wordsRequired-$.wordsPracticed)}) →`}
                             </button>`:""}
                      ${$.chapterExamId&&e.onOpenExam?$.examReady?`<button
                                 type="button"
                                 class="btn ${$.examPassed?"outline":"gold"} sm"
                                 data-open-exam="${m($.chapterExamId)}"
                               >
                                 ${$.examPassed?"Пересдать экзамен главы":"Сдать экзамен главы →"}
                               </button>`:'<span class="small muted">Экзамен главы откроется после сдачи уроков и 70% слов</span>':""}
                    </div>
                  </div>
                `:""}
              </section>
            `}).join("")}
      </div>

      ${d?.moduleExamId&&e.onOpenExam?`
        <section class="card module-exam-gate-card" style="margin-top:16px">
          <div class="row" style="justify-content:space-between;gap:12px">
            <div>
              <span class="badge ${d.examPassed?"ok":d.examReady?"warn":"lock-badge"}">
                ${d.examPassed?"✓ Итоговый рубеж модуля пройден":d.examReady?"Рубеж модуля открыт":"Итоговый рубеж модуля"}
              </span>
              <h3 style="margin:8px 0 4px">${m(d.moduleExamTitle||"Итоговый экзамен модуля")}</h3>
              <p class="small muted" style="margin:0">
                ${d.examPassed?"Экзамен модуля успешно сдан (80%+). Следующий модуль программы разблокирован!":d.examReady?"Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.":`Завершите все главы модуля (${d.chaptersCompleted} из ${d.chaptersTotal}), чтобы получить допуск к итоговому экзамену модуля.`}
              </p>
            </div>
            ${d.examReady?`<button type="button" class="btn ${d.examPassed?"outline":"gold"} sm" data-open-exam="${m(d.moduleExamId)}">
                     ${d.examPassed?"Пройти ещё раз":"Сдать экзамен модуля →"}
                   </button>`:""}
          </div>
        </section>
      `:""}
    `,s.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),s.querySelectorAll("[data-study-lesson]").forEach(E=>{E.addEventListener("click",()=>{const $=Number(E.dataset.studyLesson),x=r?.lessons.get($);if(x&&!x.unlocked)return;const T=n.find(C=>C.id===$);T&&e.onOpenLesson(T)})}),s.querySelectorAll("[data-practice-chapter]").forEach(E=>{E.addEventListener("click",()=>{const $=Number(E.dataset.practiceChapter),x=b.find(M=>M.id===$),T=r?.chapters.get($);if(!x||!T||!e.onPracticeChapterWords)return;const C=T.unpracticedWordIds.length>0?T.unpracticedWordIds:T.wordIds;e.onPracticeChapterWords(x.title,C,T.wordIds)})}),s.querySelectorAll("[data-open-exam]").forEach(E=>{E.addEventListener("click",()=>{const $=E.dataset.openExam;$&&e.onOpenExam&&e.onOpenExam($)})});return}const u=o.find(g=>g.id===c)??o[0],p=u?r?.levels.get(u.id):void 0,h=u?a.filter(g=>g.level_id===u.id):[],f=h.flatMap(g=>i.filter(b=>b.module_id===g.id).flatMap(b=>n.filter(w=>w.chapter_id===b.id)));s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${m(e.flash)}</div>`:""}

    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">Обучение и учебная программа</h1>
        <p class="small muted" style="margin:0">Поэтапное обучение: каждый следующий урок, глава и модуль открываются по мере освоения материала и слов.</p>
      </div>
    </div>

    ${o.length>1?`
      <div class="level-switcher-wrap" style="margin-top:12px">
        <div class="level-pills" role="tablist" aria-label="Уровни программы">
          ${o.map(g=>{const b=a.filter(E=>E.level_id===g.id).length,w=u?.id===g.id,y=r?.levels.get(g.id),_=!y||y.unlocked,S=g.status==="published"&&b>0;return`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${w}"
                  class="level-pill ${w?"active":""} ${S?"":"soon"}"
                  data-study-level="${g.id}"
                >
                  <span class="level-pill-code">${_?"":`${pe} `}${m(g.code)}</span>
                  <span class="level-pill-name">${m(g.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
                  ${S?`<span class="level-pill-cnt">${b} мод.</span>`:'<span class="level-pill-cnt">Скоро</span>'}
                </button>
              `}).join("")}
        </div>
      </div>
    `:""}

    ${u?`
      <div class="active-level-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ${u.status==="published"&&h.length>0?"ok":""}">
              ${u.cefr_hint?m(u.cefr_hint)+" · ":""}${u.status==="published"&&h.length>0?`${f.length} уроков в программе`:"В разработке"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${Ei(u.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${m(u.title)}</h2>
          ${u.description?`<p class="small muted" style="margin:4px 0 0">${m(u.description)}</p>`:""}
        </div>
      </div>

      ${p&&!p.unlocked&&p.lockReason?`<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${pe} <span>${m(p.lockReason)}</span></div></div>`:""}

      ${h.length>0?`
        <div class="modules-grid">
          ${h.map(g=>{const b=r?.modules.get(g.id),w=!b||b.unlocked,y=i.filter(x=>x.module_id===g.id),_=y.flatMap(x=>n.filter(T=>T.chapter_id===x.id)),S=_.filter(x=>!!r?.lessons.get(x.id)?.passed).length,E=_.filter(x=>!!r?.lessons.get(x.id)?.golden).length,$=_.length>0?Math.round(S/_.length*100):0;return`
                <button
                  type="button"
                  class="card module-card ${w?"":"is-locked"}"
                  data-study-module="${g.id}"
                  ${w?"":"disabled"}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${y.length} гл. · ${_.length} ур.</span>
                    ${w?b?.completed?`<span class="badge ok">${cr} <span>Завершён</span></span>`:E>0?`<span class="badge ok">Золотых: ${E}</span>`:S>0?`<span class="badge ok">${$}%</span>`:`<span class="small muted">Модуль ${g.number}</span>`:`<span class="badge lock-badge">${pe} <span>По очереди</span></span>`}
                  </div>
                  <div class="module-card-title">${m(g.title)}</div>
                  ${g.title_ar?`<div class="ar module-card-ar">${m(g.title_ar)}</div>`:""}
                  ${g.description?`<p class="small muted module-card-desc">${m(g.description)}</p>`:""}

                  <div class="module-card-footer">
                    ${!w&&b?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${pe} <span>${m(b.lockReason)}</span></div>`:""}
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${$}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">Пройдено: <b>${S}</b> из ${_.length}</span>
                      <span class="module-card-cta">${w?"Открыть уроки →":"Закрыт"}</span>
                    </div>
                  </div>
                </button>
              `}).join("")}
        </div>

        ${p?.levelExamId&&e.onOpenExam?`
          <section class="card module-exam-gate-card" style="margin-top:16px">
            <div class="row" style="justify-content:space-between;gap:12px">
              <div>
                <span class="badge ${p.examPassed?"ok":p.examReady?"warn":"lock-badge"}">
                  ${p.examPassed?"✓ Выпускной экзамен уровня сдан":p.examReady?"Выпускной экзамен открыт":"Выпускной рубеж уровня"}
                </span>
                <h3 style="margin:8px 0 4px">${m(p.levelExamTitle||"Выпускной экзамен уровня")}</h3>
                <p class="small muted" style="margin:0">
                  ${p.examPassed?"Поздравляем! Вы успешно защитили весь уровень.":p.examReady?"Все модули уровня завершены! Сдайте выпускной экзамен уровня на 80%+.":`Завершите все модули уровня (${p.modulesCompleted} из ${p.modulesTotal}), чтобы открыть выпускной экзамен.`}
                </p>
              </div>
              ${p.examReady?`<button type="button" class="btn ${p.examPassed?"outline":"gold"} sm" data-open-level-exam="${m(p.levelExamId)}">
                       ${p.examPassed?"Пройти ещё раз":"Сдать выпускной экзамен →"}
                     </button>`:""}
            </div>
          </section>
        `:""}
      `:`
        <div class="card" style="margin-top:12px">
          <p class="muted" style="margin:0">
            Модули для <b>${m(u.title)}</b> готовятся к публикации по утверждённой методической программе.
          </p>
        </div>
      `}
    `:""}
  `,s.querySelectorAll("[data-study-level]").forEach(g=>{g.addEventListener("click",()=>{e.onSelectLevel(Number(g.dataset.studyLevel))})}),s.querySelectorAll("[data-study-module]").forEach(g=>{g.addEventListener("click",()=>{const b=Number(g.dataset.studyModule),w=r?.modules.get(b);w&&!w.unlocked||(e.onSelectModule(b),window.scrollTo(0,0))})}),s.querySelector("[data-open-level-exam]")?.addEventListener("click",g=>{const b=g.currentTarget.dataset.openLevelExam;b&&e.onOpenExam&&e.onOpenExam(b)})}const Js={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function Qd(s,e){s.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let t;try{t=await Bn()}catch(u){s.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${m(u.message)}</p></div>`;return}const r={male:{mode:t.male.mode,selected:new Set(t.male.students.filter(u=>u.on).map(u=>u.id)),query:"",inviteText:"",dirty:!1},female:{mode:t.female.mode,selected:new Set(t.female.students.filter(u=>u.on).map(u=>u.id)),query:"",inviteText:"",dirty:!1}};let n=null;const i=u=>{const p=r[u],h=t[u].students;return[p.mode==="all"?h.length:h.filter(g=>p.selected.has(g.id)).length,h.length]},a=u=>{const[p,h]=i(u);return h===0?"В этом отделении пока нет учеников":p>0?`Доступ к эфиру и ссылку получат: ${p} из ${h}`:"Никто из отделения не получит доступ к эфиру"},o=`${window.location.origin}${window.location.pathname}#live`,c=u=>{const p=r[u],h=t[u].students,f=p.mode==="selected",[g]=i(u),b=p.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${u}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${m(Js[u])}</h3>
          <span class="badge ${g>0?"ok":""}">${g} уч.</span>
        </div>

        <div class="row" style="gap:8px;margin-bottom:12px">
          <button
            type="button"
            class="seg-btn ${f?"":"active"}"
            data-lv-mode="${u}"
            data-val="all"
          >
            Всем ученикам класса
          </button>
          <button
            type="button"
            class="seg-btn ${f?"active":""}"
            data-lv-mode="${u}"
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
              data-lv-search="${u}"
              value="${m(p.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${u}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${u}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${u}">
            ${h.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':h.map(w=>{const y=b&&!w.name.toLowerCase().includes(b);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${m(w.name.toLowerCase())}"
                          ${y?"hidden":""}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${u}"
                            value="${m(w.id)}"
                            ${p.selected.has(w.id)?"checked":""}
                          />
                          <span style="font-weight:700;flex:1">${m(w.name)}</span>
                          <span class="badge">${m(w.group)}</span>
                        </label>
                      `}).join("")}
          </div>
        `:`<p class="small muted" style="margin:0 0 10px">
                 Доступ к прямому эфиру открыт всем ученикам групп этого отделения, включая новых участников.
               </p>`}

        <div
          class="small"
          data-lv-counter="${u}"
          style="font-weight:700;margin:10px 0;color:${g>0?"var(--ok)":"var(--danger)"}"
        >
          ${m(a(u))}
        </div>

        <button
          type="button"
          class="btn sm"
          data-lv-save="${u}"
          style="width:100%;margin-bottom:14px"
          ${p.dirty?"":"disabled"}
        >
          ${p.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены"}
        </button>

        <div style="padding-top:12px;border-top:1px solid var(--border)">
          <div class="small" style="font-weight:800;margin-bottom:6px">Отправить ссылку на эфир сейчас</div>
          <div class="field" style="margin-bottom:8px">
            <input
              type="text"
              maxlength="300"
              placeholder="Комментарий, например: эфир начнётся в 19:00 (необязательно)"
              data-lv-msg="${u}"
              value="${m(p.inviteText)}"
            />
          </div>
          <button
            type="button"
            class="btn gold sm"
            data-lv-send="${u}"
            style="width:100%"
            ${g>0&&!p.dirty?"":"disabled"}
          >
            ${p.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${g} уч.`}
          </button>
        </div>
      </section>
    `},l=u=>{const p=r[u],[h]=i(u),f=s.querySelector(`[data-lv-counter="${u}"]`);f&&(f.textContent=a(u),f.style.color=h>0?"var(--ok)":"var(--danger)");const g=s.querySelector(`[data-lv-save="${u}"]`);g&&(g.disabled=!p.dirty,g.textContent=p.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const b=s.querySelector(`[data-lv-send="${u}"]`);b&&(b.disabled=!(h>0&&!p.dirty),b.textContent=p.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${h} уч.`)},d=()=>{s.innerHTML=`
      ${n?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${m(n)}</b></div>`:""}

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
    `,s.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),s.querySelectorAll("[data-lv-mode]").forEach(u=>{u.addEventListener("click",()=>{const p=u.dataset.lvMode,h=u.dataset.val;r[p].mode!==h&&(r[p].mode=h,r[p].dirty=!0,d())})}),s.querySelectorAll("[data-lv-search]").forEach(u=>{u.addEventListener("input",()=>{const p=u.dataset.lvSearch;r[p].query=u.value;const h=u.value.trim().toLowerCase();s.querySelectorAll(`[data-lv-list="${p}"] .lv-student-row`).forEach(f=>{const g=f.dataset.stName||"";f.hidden=!!h&&!g.includes(h)})})}),s.querySelectorAll("[data-lv-msg]").forEach(u=>{u.addEventListener("input",()=>{const p=u.dataset.lvMsg;r[p].inviteText=u.value})}),s.querySelectorAll("[data-lv-check]").forEach(u=>{u.addEventListener("change",()=>{const p=u.dataset.lvCheck;u.checked?r[p].selected.add(u.value):r[p].selected.delete(u.value),r[p].dirty=!0,l(p)})}),s.querySelectorAll("[data-lv-bulk]").forEach(u=>{u.addEventListener("click",()=>{const p=u.dataset.sec,h=u.dataset.lvBulk==="all";s.querySelectorAll(`[data-lv-list="${p}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(f=>{f.checked=h,h?r[p].selected.add(f.value):r[p].selected.delete(f.value)}),r[p].dirty=!0,l(p)})}),s.querySelectorAll("[data-lv-save]").forEach(u=>{u.addEventListener("click",async()=>{const p=u.dataset.lvSave,h=r[p];u.disabled=!0,u.textContent="Сохранение…";try{await fd(p,h.mode,[...h.selected]),t=await Bn(),h.mode=t[p].mode,h.selected=new Set(t[p].students.filter(f=>f.on).map(f=>f.id)),h.dirty=!1,n=`✓ Настройки допуска к эфиру (${Js[p]}) сохранены.`,d()}catch(f){n=`Ошибка сохранения: ${f.message}`,d()}})}),s.querySelectorAll("[data-lv-send]").forEach(u=>{u.addEventListener("click",async()=>{const p=u.dataset.lvSend,h=r[p],[f]=i(p);if(!(h.dirty||f===0)&&window.confirm(`Отправить приглашение на прямой эфир (${f} уч. · ${Js[p]})?`)){u.disabled=!0,u.textContent="Отправка…";try{const g=h.inviteText.trim(),b=(g?`${g}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${o}`,w=await gd({title:"🔴 Прямой эфир урока в Видеоклассе",body:b,section:p});h.inviteText="",n=`✓ Приглашение на эфир отправлено допущенным ученикам (${w} уч.).`,d()}catch(g){n=`Ошибка рассылки: ${g.message}`,d()}}})})};d()}class Yd{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,t){const r=t.profile?.role==="admin";if(!(r||t.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let i=[],a=[],o=[],c={quiz:[],written:[]},l={},d=[];const u=async()=>{i=await kd(t.userId,r);const f=i.filter(g=>!g.archived_at);if((!this.selectedGroupId||!i.some(g=>g.id===this.selectedGroupId))&&(this.selectedGroupId=f[0]?.id??i[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?a=await zn(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(a=await zn(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(o=await Td(this.selectedGroupId),this.selectedAssignmentId&&!o.some(g=>g.id===this.selectedAssignmentId)?this.selectedAssignmentId=o[0]?.id??null:!this.selectedAssignmentId&&o.length>0&&(this.selectedAssignmentId=o[0].id),this.selectedAssignmentId){c=await Rd(this.selectedAssignmentId),l={};for(const g of c.written)g.files?.length&&(l[g.id]=await Ui(g.files))}else c={quiz:[],written:[]},l={};this.subTab==="messages"&&(d=await Pd(t.userId))},p=async()=>{try{await u(),h()}catch(f){this.flash=`Ошибка: ${f.message}`,h()}},h=()=>{const f=t.overview?.levels??[],g=(t.overview?.lessons??[]).filter(y=>y.status==="published"),b=i.find(y=>y.id===this.selectedGroupId)??null;e.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;gap:12px">
            <div>
              <span class="badge ok">Кабинет преподавателя · ${r?"Администратор":"Преподаватель"}</span>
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
                 <b>${m(this.flash)}</b>
               </div>`:""}

        <div id="teacher-sub-slot"></div>
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>t.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>t.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>t.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(y=>{y.addEventListener("click",()=>{this.subTab=y.dataset.tTab||"groups",this.flash=null,p()})});const w=e.querySelector("#teacher-sub-slot");w&&(this.subTab==="groups"?this.renderGroupsTab(w,i,f,t.userId,p):this.subTab==="gradebook"?this.renderGradebookTab(w,i,b,a,p):this.subTab==="homework"?this.renderHomeworkTab(w,i,b,g,o,c,l,p):this.subTab==="live_audience"?Qd(w,{onEnterLiveClassroom:()=>{t.onOpenLiveClassroom&&t.onOpenLiveClassroom()}}):this.renderMessagesTab(w,i,a,d,p))};await p()}renderGroupsTab(e,t,r,n,i){e.innerHTML=`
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
                  ${r.map(a=>`<option value="${a.id}">${m(a.title)}</option>`).join("")}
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

      <h3 style="margin:20px 0 10px">Ваши учебные группы (${t.length})</h3>
      ${t.length===0?'<div class="card"><p class="small muted" style="margin:0">У вас пока нет созданных групп. Создайте первую группу в форме выше.</p></div>':`
        <div class="grid" style="margin-top:0">
          ${t.map(a=>{const o=r.find(l=>l.id===a.current_level_id),c=!!a.archived_at;return`
                <article class="card" style="${c?"opacity:.68":""}">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px">
                    <span class="badge ${c?"":"ok"}">${c?"В архиве":m(dr(a.section))}</span>
                    <span class="small muted">${new Date(a.created_at).toLocaleDateString("ru-RU")}</span>
                  </div>
                  <h3 style="margin:0 0 4px">${m(a.name)}</h3>
                  <div class="small muted" style="margin-bottom:12px">
                    Уровень: <b>${m(o?.title||"Любой уровень")}</b>
                  </div>

                  <div style="padding:10px 12px;border-radius:12px;background:var(--bg);border:1.5px dashed var(--brand);margin-bottom:12px">
                    <div class="small muted">Код приглашения для учеников:</div>
                    <div class="row" style="justify-content:space-between;margin-top:4px">
                      <code style="font-size:22px;font-weight:800;letter-spacing:2px;color:var(--brand)">${m(a.invite_code)}</code>
                      <div class="row" style="gap:6px">
                        <button type="button" class="btn outline sm" data-copy-code="${m(a.invite_code)}">Копировать</button>
                        <button type="button" class="btn outline sm" title="Сгенерировать новый код" data-regen-code="${a.id}">↻</button>
                      </div>
                    </div>
                  </div>

                  <div class="row" style="gap:8px">
                    <button type="button" class="btn sm" data-open-gradebook="${a.id}">📊 Журнал</button>
                    <button type="button" class="btn outline sm" data-open-hw="${a.id}">✍️ Задания</button>
                    <button type="button" class="btn outline sm" data-toggle-archive="${a.id}" data-archived="${c?"1":"0"}">
                      ${c?"Вернуть из архива":"В архив"}
                    </button>
                  </div>
                </article>
              `}).join("")}
        </div>
      `}
    `,e.querySelector("#form-create-group")?.addEventListener("submit",async a=>{a.preventDefault();const o=new FormData(a.target),c=String(o.get("name")||"").trim(),l=String(o.get("section")||""),d=l==="male"||l==="female"?l:null,u=String(o.get("level_id")||""),p=u?Number(u):null;if(c)try{const h=await $d({teacherId:n,name:c,section:d,currentLevelId:p});this.selectedGroupId=h.id,this.flash=`✓ Группа «${h.name}» создана! Код приглашения для учеников: ${h.invite_code}`,await i()}catch(h){this.flash=`Ошибка создания группы: ${h.message}`,await i()}}),e.querySelectorAll("[data-copy-code]").forEach(a=>{a.addEventListener("click",async()=>{const o=a.dataset.copyCode||"";try{await navigator.clipboard.writeText(o),a.textContent="✓ Скопировано",window.setTimeout(()=>{a.textContent="Копировать"},1500)}catch{this.flash=`Код приглашения: ${o}`,await i()}})}),e.querySelectorAll("[data-regen-code]").forEach(a=>{a.addEventListener("click",async()=>{const o=a.dataset.regenCode||"";if(!o)return;const c=await xd(o);this.flash=`✓ Выпущен новый код приглашения группы: ${c}`,await i()})}),e.querySelectorAll("[data-open-gradebook]").forEach(a=>{a.addEventListener("click",()=>{this.selectedGroupId=a.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,i()})}),e.querySelectorAll("[data-open-hw]").forEach(a=>{a.addEventListener("click",()=>{this.selectedGroupId=a.dataset.openHw||null,this.subTab="homework",this.flash=null,i()})}),e.querySelectorAll("[data-toggle-archive]").forEach(a=>{a.addEventListener("click",async()=>{const o=a.dataset.toggleArchive||"",c=a.dataset.archived==="1";await Sd(o,{archived_at:c?null:new Date().toISOString()}),this.flash=c?"Группа возвращена из архива.":"Группа перенесена в архив.",await i()})})}renderGradebookTab(e,t,r,n,i){if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const a=n.reduce((l,d)=>l+d.words_learned,0),o=n.length?Math.round(a/n.length):0,c=n.reduce((l,d)=>l+d.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${t.map(l=>`<option value="${l.id}" ${l.id===r?.id?"selected":""}>${m(l.name)} · код ${m(l.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${r?`<span class="badge ok">Код входа: ${m(r.invite_code)} · ${m(dr(r.section))}</span>`:""}
        </div>
      </section>

      <div class="grid" style="margin-top:0;margin-bottom:16px">
        <div class="card">
          <div class="small muted">Учеников в группе</div>
          <div style="font-size:28px;font-weight:800">${n.length}</div>
        </div>
        <div class="card">
          <div class="small muted">Выучено слов (в среднем)</div>
          <div style="font-size:28px;font-weight:800;color:var(--ok)">${o}</div>
        </div>
        <div class="card">
          <div class="small muted">Письменных работ ждёт проверки</div>
          <div style="font-size:28px;font-weight:800;color:${c>0?"var(--brand)":"var(--ink)"}">${c}</div>
        </div>
      </div>

      ${n.length===0?`<div class="card">
               <h3 style="margin:0 0 6px">В этой группе пока нет учеников</h3>
               <p class="small muted" style="margin:0">
                 Передайте ученикам код приглашения <b>${m(r?.invite_code||"")}</b> — после ввода кода в Личном кабинете они появятся в этом журнале.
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
                    <b>${m(l.full_name||"Ученик")}</b>
                    <div class="small muted">В группе с ${new Date(l.joined_at).toLocaleDateString("ru-RU")}</div>
                  </td>
                  <td><span class="badge">${m(l.level_title||"Уровень 0")}</span></td>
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
                    ${l.last_active?`<div class="small muted">был(а): ${m(l.last_active)}</div>`:""}
                  </td>
                  <td>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" data-dm-student="${l.student_id}" data-dm-name="${m(l.full_name||"Ученик")}">✉️</button>
                      <button type="button" class="btn outline sm" title="Исключить из группы" data-kick-student="${l.student_id}" data-kick-name="${m(l.full_name||"Ученик")}">✕</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      `}
    `,e.querySelector("#gb-group-select")?.addEventListener("change",l=>{this.selectedGroupId=l.target.value||null,i()}),e.querySelectorAll("[data-dm-student]").forEach(l=>{l.addEventListener("click",()=>{this.dmTargetStudent={id:l.dataset.dmStudent||"",name:l.dataset.dmName||"Ученик"},this.subTab="messages",i()})}),e.querySelectorAll("[data-kick-student]").forEach(l=>{l.addEventListener("click",async()=>{if(!r)return;const d=l.dataset.kickStudent||"",u=l.dataset.kickName||"Ученик";window.confirm(`Исключить ученика «${u}» из группы «${r.name}»?`)&&(await Ed(r.id,d),this.flash=`Ученик «${u}» удалён из группы.`,await i())})})}renderHomeworkTab(e,t,r,n,i,a,o,c){if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const l=i.find(d=>d.id===this.selectedAssignmentId)??null;e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Группа для домашних заданий:</label>
            <select id="hw-group-select" class="admin-select">
              ${t.map(d=>`<option value="${d.id}" ${d.id===r?.id?"selected":""}>${m(d.name)}</option>`).join("")}
            </select>
          </div>
          <span class="badge">Всего заданий группы: ${i.length}</span>
        </div>

        <details style="margin-top:12px">
          <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
            + Назначить новое домашнее задание группе «${m(r?.name||"")}»
          </summary>
          <form id="form-create-hw" class="admin-form-box">
            <div class="grid" style="margin-top:0">
              <div class="field">
                <label class="small">Название задания *</label>
                <input name="title" required placeholder="Например: Прописать диалог Урока 1 в тетради и прислать фото" />
              </div>
              <div class="field">
                <label class="small">Формат задания *</label>
                <select name="type" id="hw-type-select" class="admin-select">
                  ${Object.keys(st).map(d=>`<option value="${d}">${m(st[d])}</option>`).join("")}
                </select>
              </div>
            </div>

            <div class="grid" style="margin-top:0">
              <div class="field">
                <label class="small">Привязка к уроку (необязательно)</label>
                <select name="lesson_id" class="admin-select">
                  <option value="">По всему уровню группы</option>
                  ${n.map(d=>`<option value="${d.id}">${m(d.title)}</option>`).join("")}
                </select>
              </div>
              <div class="field">
                <label class="small">Кол-во вопросов (для теста)</label>
                <input name="question_count" type="number" min="3" max="30" value="8" />
              </div>
              <div class="field">
                <label class="small">Срок сдачи (необязательно)</label>
                <input name="due_date" type="date" />
              </div>
            </div>

            <div class="field">
              <label class="small">Инструкция для учеников</label>
              <textarea name="instructions" rows="2" class="admin-textarea" placeholder="Опишите, что нужно сделать (например: перепишите слова с огласовками 3 раза и составьте 3 именных предложения)..."></textarea>
            </div>

            <div class="field">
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
              ${i.map(d=>{const u=d.id===l?.id,p=n.find(h=>h.id===d.lesson_id);return`
                    <div class="admin-item-row" style="cursor:pointer;border-color:${u?"var(--brand)":"var(--border)"};background:${u?"var(--brand-soft)":"var(--bg)"}" data-pick-asg="${d.id}">
                      <div>
                        <div class="row" style="gap:6px;margin-bottom:4px">
                          <span class="badge">${m(st[d.type]||d.type)}</span>
                          ${d.due_date?`<span class="small muted">до ${m(d.due_date)}</span>`:""}
                        </div>
                        <b>${m(d.title)}</b>
                        ${p?`<div class="small muted">Урок: ${m(p.title)}</div>`:""}
                      </div>
                      <button type="button" class="btn outline sm" title="Удалить задание" data-del-asg="${d.id}">🗑</button>
                    </div>
                  `}).join("")}
            </div>
          </section>

          <!-- Правая колонка: работы учеников по выбранному заданию -->
          <section class="card">
            ${l?`
              <div class="row" style="justify-content:space-between;margin-bottom:8px">
                <span class="badge ok">${m(st[l.type])}</span>
                ${l.due_date?`<span class="small muted">Срок: <b>${m(l.due_date)}</b></span>`:""}
              </div>
              <h3 style="margin:0 0 6px">${m(l.title)}</h3>
              ${l.instructions?`<p class="small muted" style="margin:0 0 14px">${m(l.instructions)}</p>`:""}

              ${l.type==="written"?this.renderWrittenSubmissionsReview(a.written,o):this.renderQuizSubmissionsReview(a.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",d=>{this.selectedGroupId=d.target.value||null,this.selectedAssignmentId=null,c()}),e.querySelector("#form-create-hw")?.addEventListener("submit",async d=>{if(d.preventDefault(),!r)return;const u=new FormData(d.target),p=String(u.get("title")||"").trim(),h=String(u.get("type")||"written")||"written",f=String(u.get("lesson_id")||""),g=f?Number(f):null,b=Number(u.get("question_count")||8),w=String(u.get("due_date")||"").trim()||null,y=String(u.get("instructions")||"").trim(),_=String(u.get("ref_body")||"").trim(),S=u.get("notify")!==null;if(!p)return;const E=await Ad({groupId:r.id,lessonId:g,title:p,type:h,questionCount:b,instructions:y,dueDate:w,refBody:_,notify:S});this.selectedAssignmentId=E.id,this.flash=`✓ Домашнее задание «${E.title}» опубликовано${S?" и отправлено ученикам в уведомления":""}!`,await c()}),e.querySelectorAll("[data-pick-asg]").forEach(d=>{d.addEventListener("click",u=>{u.target.closest("[data-del-asg]")||(this.selectedAssignmentId=d.dataset.pickAsg||null,c())})}),e.querySelectorAll("[data-del-asg]").forEach(d=>{d.addEventListener("click",async u=>{u.stopPropagation();const p=d.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await Ld(p),this.selectedAssignmentId===p&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await c())})}),e.querySelectorAll("[data-review-ws]").forEach(d=>{d.addEventListener("click",async()=>{const u=d.dataset.reviewWs||"",p=d.dataset.status||"checked",f=e.querySelector(`#ws-comment-${u}`)?.value||"";await Id({submissionId:u,status:p,comment:f}),this.flash=p==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await c()})}),e.querySelectorAll("[data-save-qcomment]").forEach(d=>{d.addEventListener("click",async()=>{const u=d.dataset.saveQcomment||"",p=e.querySelector(`#qz-comment-${u}`);await Od(u,p?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await c()})})}renderWrittenSubmissionsReview(e,t){return e.length?`
      <div class="list-stack">
        ${e.map(r=>{const n=t[r.id]??[],i=r.status==="checked"?'<span class="badge ok">✓ Зачтено</span>':r.status==="redo"?'<span class="badge danger-badge">↻ На доработку</span>':'<span class="badge">⏳ Ждёт проверки</span>';return`
              <div style="padding:14px;border-radius:14px;border:1px solid var(--border);background:var(--bg)">
                <div class="row" style="justify-content:space-between;margin-bottom:6px">
                  <b>${m(r.profiles?.full_name||"Ученик")}</b>
                  <div class="row" style="gap:6px">
                    ${r.late?'<span class="badge danger-badge">Сдано после срока</span>':""}
                    ${i}
                  </div>
                </div>
                <div class="small muted" style="margin-bottom:8px">
                  Отправлено: ${new Date(r.updated_at).toLocaleString("ru-RU")}
                </div>
                ${r.note?`<div style="padding:10px 12px;border-radius:10px;background:var(--surface);border:1px solid var(--border);margin-bottom:10px;white-space:pre-wrap">${m(r.note)}</div>`:""}
                ${n.length?`<div class="small muted" style="margin-bottom:6px">Прикреплённые фото тетради / файлы (${n.length}):</div>
                       <div class="row" style="gap:10px;margin-bottom:10px">
                         ${n.map(a=>a.name.toLowerCase().endsWith(".pdf")?`<a href="${m(a.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${m(a.name)}</a>`:`<a href="${m(a.url)}" target="_blank" rel="noopener" title="Открыть фото в полном размере">
                                    <img src="${m(a.url)}" alt="${m(a.name)}" style="width:96px;height:96px;object-fit:cover;border-radius:10px;border:1.5px solid var(--border)" />
                                  </a>`).join("")}
                       </div>`:""}
                <div class="field" style="margin-bottom:8px">
                  <input
                    id="ws-comment-${r.id}"
                    value="${m(r.teacher_comment||"")}"
                    placeholder="Комментарий наставника (замечания по почерку, огласовкам, грамматике)..."
                  />
                </div>
                <div class="row" style="gap:8px">
                  <button type="button" class="btn sm" data-review-ws="${r.id}" data-status="checked">✓ Зачесть работу</button>
                  <button type="button" class="btn outline sm" data-review-ws="${r.id}" data-status="redo">↻ Отправить на доработку</button>
                </div>
              </div>
            `}).join("")}
      </div>
    `:'<p class="small muted" style="margin:0">Пока никто из учеников не прислал письменную работу по этому заданию.</p>'}renderQuizSubmissionsReview(e){return e.length?`
      <div class="list-stack">
        ${e.map(t=>`
          <div style="padding:12px 14px;border-radius:14px;border:1px solid var(--border);background:var(--bg)">
            <div class="row" style="justify-content:space-between;margin-bottom:6px">
              <b>${m(t.profiles?.full_name||"Ученик")}</b>
              <span class="badge ${t.score>=75?"ok":"danger-badge"}">Результат: ${t.score}%</span>
            </div>
            <div class="small muted" style="margin-bottom:8px">
              Сдано: ${new Date(t.submitted_at).toLocaleString("ru-RU")}
            </div>
            <div class="row" style="gap:8px">
              <input
                id="qz-comment-${t.id}"
                value="${m(t.teacher_comment||"")}"
                placeholder="Комментарий преподавателя..."
                style="flex:1;padding:8px 11px;border-radius:10px;border:1px solid var(--border);background:var(--surface)"
              />
              <button type="button" class="btn outline sm" data-save-qcomment="${t.id}">Сохранить</button>
            </div>
          </div>
        `).join("")}
      </div>
    `:'<p class="small muted" style="margin:0">Пока никто из учеников не прошёл этот тест.</p>'}renderMessagesTab(e,t,r,n,i){const a=this.dmTargetStudent;e.innerHTML=`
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
                ${a?`<option value="student:${m(a.id)}" selected>Лично ученику: ${m(a.name)}</option>`:""}
                ${t.filter(o=>!o.archived_at).map(o=>`<option value="group:${o.id}">Группа: ${m(o.name)}</option>`).join("")}
                <option value="section:male">Все мужские группы (братья)</option>
                <option value="section:female">Все женские группы (сёстры)</option>
                <option value="all:">Все ученики моих групп</option>
                ${r.filter(o=>!a||o.student_id!==a.id).map(o=>`<option value="student:${o.student_id}">Лично: ${m(o.full_name||"Ученик")}</option>`).join("")}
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
          <h3 style="margin:0 0 10px">История отправленных уведомлений (${n.length})</h3>
          ${n.length===0?'<p class="small muted" style="margin:0">Вы ещё не отправляли объявлений ученикам.</p>':`
            <div class="list-stack" style="max-height:420px;overflow-y:auto">
              ${n.map(o=>`
                <div style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;margin-bottom:4px">
                    <span class="badge">${m(o.audience_label||o.audience)}</span>
                    <span class="small muted">${new Date(o.created_at).toLocaleString("ru-RU")}</span>
                  </div>
                  <b>${m(o.title)}</b>
                  ${o.body?`<div class="small muted" style="margin-top:4px;white-space:pre-wrap">${m(o.body)}</div>`:""}
                </div>
              `).join("")}
            </div>
          `}
        </section>
      </div>
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.target),l=String(c.get("audience_combo")||"all:"),[d,u]=l.split(":"),p=d||"all",h=u||null,f=String(c.get("title")||"").trim(),g=String(c.get("body")||"").trim();if(!f)return;const b=await Cd({title:f,body:g,audience:p,audienceRef:h});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${f}» отправлено (получателей: ${b}).`,await i()})}}const Xd=new Gc,Zd=new _d,eu=new od,Kn=new Yd,mt=new bd,Gn=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function Di(s){switch(s.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function Bi(s){if(window.location.hash.includes("type=recovery"))return;const e=s==="home"?"":`#${s}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const Jn=Di(window.location.hash),v={loading:!0,tab:Gn?"profile":Jn.tab,practiceSubTab:Jn.practiceSub??"words",overview:null,progression:null,focusExamId:null,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,authMode:"signin",passwordRecoveryMode:Gn,flash:null};function tu(s){return s==="admin"?"Администратор":s==="teacher"?"Преподаватель":"Ученик"}function V(s,e){B.stop(),v.tab==="live"&&s!=="live"&&mt.unmount(),e?.practiceSub&&(v.practiceSubTab=e.practiceSub),(e?.resetModule||s==="study"&&v.tab==="study")&&(v.activeModuleId=null),v.activeLesson=null,v.activeSkill=null,v.tab=s,Bi(s),K(),window.scrollTo(0,0)}async function pt(){if(v.userId){const{data:s}=await k.from("profiles").select("*").eq("id",v.userId).maybeSingle();s&&(v.profile=s)}v.progression=await Ts(v.overview,v.userId,v.profile)}function $s(){Ue.openModal({userId:v.userId,userEmail:v.userEmail,profile:v.profile,onProfileNameUpdated:s=>{v.profile&&(v.profile.full_name=s),K()},onLanguageChanged:async s=>{v.profile&&(v.profile.lang=s),v.overview=await gr(s),v.progression=await Ts(v.overview,v.userId,v.profile),v.activeLesson&&(v.activeLesson=await vr(v.activeLesson.lesson,!0,s)),K()},onAccountDeleted:async()=>{v.userId=null,v.userEmail=null,v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0,v.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",V("home")}})}async function qt(){Ue.init(),v.loading=!0,K();try{const{data:s}=await k.auth.getSession(),e=s.session?.user??null;if(v.userId=e?.id??null,v.userEmail=e?.email??null,!e){v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0;const a=new URLSearchParams(window.location.search),o=a.get("error_description")||a.get("error");o&&(v.flash=`Ошибка входа через Google: ${o}`,history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`));return}const t=await k.from("profiles").select("*").eq("id",e.id).maybeSingle();v.profile=t.data??null,Ue.syncFromProfile(v.profile);const r=Ue.prefs.lang,[n,i]=await Promise.all([gr(r),k.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",e.id).is("read_at",null)]);v.overview=n,v.progression=await Ts(n,v.userId,v.profile),v.unreadNotifications=i.count??0}catch(s){v.flash=`Ошибка загрузки данных: ${s.message}`}finally{v.loading=!1,K()}}async function ur(s,e){if(v.progression&&!v.progression.bypassLocks){const t=v.progression.lessons.get(s.id);if(t&&!t.unlocked){v.flash=t.lockReason||"Этот урок откроется после прохождения предыдущего этапа.",K();return}}if(cd(s.id),v.activeLessonReturnTab=e??(v.tab==="home"?"home":"study"),v.overview){const t=v.overview.chapters.find(r=>r.id===s.chapter_id);if(t){v.activeModuleId=t.module_id;const r=v.overview.modules.find(n=>n.id===t.module_id);r&&(v.selectedLevelId=r.level_id)}}v.loading=!0,K();try{v.activeLesson=await vr(s,!1,Ue.prefs.lang)}catch(t){v.flash=`Не удалось открыть урок: ${t.message}`}finally{v.loading=!1,K(),window.scrollTo(0,0)}}async function su(s){v.loading=!0,K();try{const e=(v.overview?.lessons??[]).map(o=>o.id),t=v.progression&&!v.progression.bypassLocks?e.filter(o=>v.progression.unlockedLessonIds.has(o)):e;let r=k.from("exercises").select("*").eq("skill",s).eq("status","published").eq("is_exam_pool",!1);t.length>0&&(r=r.in("lesson_id",t));const{data:n,error:i}=await r.order("sort").limit(48);if(i)throw i;const a=[...n??[]];for(let o=a.length-1;o>0;o--){const c=Math.floor(Math.random()*(o+1));[a[o],a[c]]=[a[c],a[o]]}a.length===0?(v.flash="В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».",v.activeSkill=null,v.skillExercises=[]):(v.flash=null,v.activeSkill=s,v.skillExercises=a.slice(0,12))}catch(e){v.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{v.loading=!1,K()}}function K(){const s=document.getElementById("app");if(!s)return;const e=v.profile,t=Ue.prefs.lang,r=e?.role==="teacher"||e?.role==="admin",n=e?.role==="admin",i=!v.userId||v.passwordRecoveryMode,a=v.tab==="teacher"||v.tab==="admin"?"profile":v.tab;s.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span class="brand-title">Arabic Room</span>
        </div>

        ${i?"":`<button
                 type="button"
                 class="topbar-live-pill ${v.tab==="live"?"active":""}"
                 data-goto-tab="live"
                 title="${m(r?Z(t,"nav_live_teacher"):Z(t,"nav_live_student"))}"
               >
                 ${kr}
                 <span>${m(r?Z(t,"nav_live_teacher"):Z(t,"nav_live_student"))}</span>
               </button>`}

        ${v.userEmail&&!i?`<span class="topbar-user-meta small muted">${m(e?.full_name||v.userEmail)} · <b>${tu(e?.role)}</b></span>`:""}

        ${v.userId&&!i?`<button type="button" class="bell-btn" id="notif-bell-btn" title="Уведомления" aria-label="Уведомления">
                 ${Vn}
                 ${v.unreadNotifications>0?`<span class="bell-badge">${v.unreadNotifications>9?"9+":v.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${m(Z(t,"settings"))}" aria-label="${m(Z(t,"settings"))}">
          ${Mi}
        </button>
      </div>

      ${v.activeLesson||i?"":`
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${v.tab==="home"?"active":""}" data-goto-tab="home">
            ${Cn}<span>${m(Z(t,"nav_home"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="study"?"active":""}" data-goto-tab="study">
            ${Pn}<span>${m(Z(t,"nav_study"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="practice"?"active":""}" data-goto-tab="practice">
            ${jn}<span>${m(Z(t,"nav_practice"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="exams"?"active":""}" data-goto-tab="exams">
            ${qn}<span>${m(Z(t,"nav_exams"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="profile"?"active":""}" data-goto-tab="profile">
            ${Nn}<span>${m(Z(t,"nav_profile"))}</span>
          </button>
          ${r?`<button type="button" class="nav-tab ${v.tab==="teacher"?"active":""}" data-goto-tab="teacher">
                   ${ji}<span>${m(Z(t,"nav_teacher"))}</span>
                 </button>`:""}
          ${n?`<button type="button" class="nav-tab ${v.tab==="admin"?"active":""}" data-goto-tab="admin">
                   ${qi}<span>${m(Z(t,"nav_admin"))}</span>
                 </button>`:""}
        </nav>
      `}
    </header>

    <main class="container ${v.activeLesson?"container-lesson":""} ${i?"container-auth-gate":""}" id="main-slot"></main>

    ${v.activeLesson||i?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${a==="home"?"active":""}" data-goto-tab="home">
          ${Cn}
          <span>${m(Z(t,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${a==="study"?"active":""}" data-goto-tab="study">
          ${Pn}
          <span>${m(Z(t,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${a==="practice"?"active":""}" data-goto-tab="practice">
          ${jn}
          <span>${m(Z(t,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${a==="exams"?"active":""}" data-goto-tab="exams">
          ${qn}
          <span>${m(Z(t,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${a==="profile"?"active":""}" data-goto-tab="profile">
          ${Nn}
          <span>${m(Z(t,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,s.querySelector("#brand-home")?.addEventListener("click",()=>{V("home",{resetModule:!0})}),s.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{v.userId&&Gd({studentId:v.userId,onUnreadChanged:d=>{v.unreadNotifications=d;const u=document.getElementById("notif-bell-btn");u&&(u.innerHTML=`${Vn}${d>0?`<span class="bell-badge">${d>9?"9+":d}</span>`:""}`)},onOpenHomework:()=>{V("profile")},onOpenLive:()=>{V("live")}})}),s.querySelector("#settings-btn")?.addEventListener("click",$s),s.querySelectorAll("[data-goto-tab]").forEach(d=>{d.addEventListener("click",()=>{const u=d.dataset.gotoTab||"home";V(u)})});const o=s.querySelector("#main-slot");if(!o)return;if(v.loading){o.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка…</p></div>';return}if(i){us(o);return}if(v.activeLesson&&v.overview){const d=v.activeLesson;new Kd().mount(o,{bundle:d,characters:v.overview.characters,studentId:v.userId,initialHarakat:v.profile?.harakat_mode||"full",practicedWordIds:v.progression?.practicedWordIds,onPracticeLessonWords:()=>{const u=d.words.map(p=>p.id);Rn({title:`Слова урока: ${d.lesson.title}`,targetWordIds:u,fallbackAllWordIds:[...v.progression?.unlockedWordIds??u],harakatMode:v.profile?.harakat_mode||"full",studentSignedIn:!!v.userId,onFinished:async()=>{await pt(),K()}})},onBack:()=>{v.activeLesson=null,v.tab=v.activeLessonReturnTab,Bi(v.tab),K()},onProgressUpdated:async()=>{await pt()}});return}const c=(d,u,p)=>{Rn({title:`Слова главы: ${d}`,targetWordIds:u,fallbackAllWordIds:p,harakatMode:v.profile?.harakat_mode||"full",studentSignedIn:!!v.userId,onFinished:async()=>{await pt(),K()}})},l=d=>{v.focusExamId=d,V("exams")};if(v.tab==="home")ud(o,{userId:v.userId,profile:v.profile,overview:v.overview,progression:v.progression,flash:v.flash,onOpenLesson:d=>ur(d,"home"),onOpenModuleInStudy:(d,u)=>{v.progression&&!v.progression.bypassLocks&&v.progression.modules.get(u)?.unlocked===!1||(v.selectedLevelId=d,v.activeModuleId=u,V("study"))},onOpenStudyAll:()=>V("study",{resetModule:!0}),onOpenDailyNorm:()=>V("practice",{practiceSub:"words"}),onOpenPlacement:()=>V("exams"),onOpenExams:()=>V("exams"),onOpenExamId:l,onPracticeChapterWords:c,onOpenLive:()=>V("live"),onOpenTeacher:()=>V("teacher"),onOpenAdmin:()=>V("admin")});else if(v.tab==="study")Jd(o,{overview:v.overview,profile:v.profile,progression:v.progression,selectedLevelId:v.selectedLevelId,activeModuleId:v.activeModuleId,flash:v.flash,onSelectLevel:d=>{v.selectedLevelId=d,v.activeModuleId=null,K()},onSelectModule:d=>{d!==null&&v.progression&&!v.progression.bypassLocks&&v.progression.modules.get(d)?.unlocked===!1||(v.activeModuleId=d,K())},onOpenLesson:d=>ur(d,"study"),onPracticeChapterWords:c,onOpenExam:l});else if(v.tab==="practice"){const d=!!(v.progression&&!v.progression.bypassLocks);yd(o,{subTab:v.practiceSubTab,activeSkill:v.activeSkill,skillExercises:v.skillExercises,studentId:v.userId,profile:v.profile,harakatMode:v.profile?.harakat_mode||"full",unlockedWordIds:d?v.progression.unlockedWordIds:null,unlockedLessonsCount:d?v.progression.unlockedLessonIds.size:void 0,totalLessonsCount:v.overview?.lessons.length,wordsSrsView:Zd,onChangeSubTab:u=>{v.practiceSubTab=u,v.activeSkill=null,K()},onStartSkill:u=>su(u),onClearActiveSkill:()=>{v.activeSkill=null,K()},onRequireSignIn:()=>V("profile"),onProfileUpdated:async()=>{await pt()}})}else v.tab==="exams"?eu.mount(o,{studentId:v.userId,profile:v.profile,overview:v.overview,progression:v.progression,focusExamId:v.focusExamId,onClearFocusExam:()=>{v.focusExamId=null},harakatMode:v.profile?.harakat_mode||"full",onRequireSignIn:()=>V("profile"),onProfileUpdated:async()=>{await pt()}}):v.tab==="live"?mt.mount(o,{userId:v.userId,profile:v.profile,onRequireSignIn:()=>{mt.unmount(),V("profile")},onOpenJoinGroup:()=>{mt.unmount(),V("profile")},onOpenAudienceSettings:()=>{mt.unmount(),Kn.selectSubTab("live_audience"),V("teacher")}}):v.tab==="teacher"?v.userId?r?Kn.mount(o,{userId:v.userId,profile:v.profile,overview:v.overview,onOpenLiveClassroom:()=>V("live"),onOpenCourses:()=>V("study",{resetModule:!0}),onOpenExams:()=>V("exams")}):Fi(o,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):us(o):v.tab==="admin"?ru(o):us(o)}function Fi(s,e){s.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${m(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,s.querySelector("#denied-go-home")?.addEventListener("click",()=>V("home"))}function us(s){if(v.passwordRecoveryMode){s.innerHTML=`
      ${v.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${m(v.flash)}</div>`:""}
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
    `,s.querySelector("#cancel-recovery")?.addEventListener("click",()=>{v.passwordRecoveryMode=!1,v.flash=null,window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),K()});return}if(!v.userEmail||!v.userId){const e=v.authMode==="signup",t=v.authMode==="forgot";s.innerHTML=`
      ${v.flash?`<div class="card" style="margin:0 auto 16px;max-width:480px;border-color:var(--brand)">${m(v.flash)}</div>`:""}
      <div class="auth-gate-wrap">
        <div class="auth-gate-hero">
          <div class="auth-gate-emblem">ض</div>
          <h1 class="auth-gate-title">Arabic Room</h1>
          <p class="auth-gate-subtitle">Системный путь к пониманию арабского языка — от первых диалогов до первоисточников</p>
          <div class="auth-gate-pills">
            <span class="pill">Уровни и живые диалоги</span>
            <span class="pill">Студийная озвучка и Коран</span>
            <span class="pill">Словарь, 5 навыков и экзамены</span>
          </div>
        </div>

        <section class="card auth-gate-card">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0">
              ${t?"Восстановление пароля":e?"Регистрация":"Вход в личный кабинет"}
            </h3>
            ${t?'<button class="btn outline sm" type="button" id="back-to-signin">← Ко входу</button>':`<button class="btn outline sm" type="button" id="toggle-auth">
                     ${e?"Уже есть аккаунт":"Создать аккаунт"}
                   </button>`}
          </div>
          <p class="small muted" style="margin:0 0 14px">
            ${t?"Укажите электронную почту вашего аккаунта — мы отправим ссылку для установки нового пароля.":"Войдите, чтобы открыть учебную программу, личный словарь, практику и экзамены."}
          </p>
          ${t?"":`<button class="btn-google" type="button" id="google-auth-btn">
                   <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                     <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                     <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                     <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                     <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                   </svg>
                   <span>Продолжить через Google</span>
                 </button>
                 <div class="auth-divider"><span>или по почте</span></div>`}
          <form id="auth-form">
            ${e?'<div class="field"><label class="small">Имя и фамилия</label><input name="full_name" required minlength="2" placeholder="Например: Ясир Ахмадов" /></div>':""}
            <div class="field"><label class="small">Электронная почта</label><input name="email" type="email" required placeholder="name@example.com" /></div>
            ${t?"":'<div class="field"><label class="small">Пароль</label><input name="password" type="password" required minlength="6" placeholder="Не менее 6 символов" /></div>'}
            <button class="btn" type="submit" style="width:100%">
              ${t?"Отправить ссылку для сброса пароля":e?"Зарегистрироваться":"Войти"}
            </button>
            ${!e&&!t?`<div class="row" style="justify-content:space-between;margin-top:12px">
                     <button type="button" class="btn outline sm" id="goto-forgot">Забыли пароль?</button>
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">Политика конфиденциальности</a>
                   </div>`:`<div style="text-align:center;margin-top:12px">
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">Политика конфиденциальности</a>
                   </div>`}
          </form>
        </section>
      </div>
    `,s.querySelector("#google-auth-btn")?.addEventListener("click",async r=>{const n=r.currentTarget;n.disabled=!0;const i=`${window.location.origin}${window.location.pathname}`,{error:a}=await k.auth.signInWithOAuth({provider:"google",options:{redirectTo:i,queryParams:{prompt:"select_account"}}});a&&(n.disabled=!1,v.flash=`Не удалось войти через Google: ${a.message}`,K())}),s.querySelector("#toggle-auth")?.addEventListener("click",()=>{v.authMode=v.authMode==="signin"?"signup":"signin",v.flash=null,K()}),s.querySelector("#goto-forgot")?.addEventListener("click",()=>{v.authMode="forgot",v.flash=null,K()}),s.querySelector("#back-to-signin")?.addEventListener("click",()=>{v.authMode="signin",v.flash=null,K()}),s.querySelector("#guest-open-settings")?.addEventListener("click",$s),s.querySelector("#guest-open-live")?.addEventListener("click",()=>V("live"));return}s.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',zd(s,{userId:v.userId,userEmail:v.userEmail,profile:v.profile,overview:v.overview,progression:v.progression,flash:v.flash,onSignOut:async()=>{await k.auth.signOut(),v.userId=null,v.userEmail=null,v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0,v.flash="Вы вышли из аккаунта.",K()},onOpenSettings:$s,onOpenLive:()=>V("live"),onOpenTeacher:()=>V("teacher"),onOpenAdmin:()=>V("admin"),onOpenTab:e=>{v.flash=null,V(e)},onOpenLesson:e=>{v.flash=null,ur(e,"profile")},onProfileRefresh:async()=>{await pt()}})}function ru(s){if(v.profile?.role==="admin"){Xd.mount(s,{profile:v.profile,onCurriculumChanged:async()=>{v.overview=await gr(Ue.prefs.lang),v.progression=await Ts(v.overview,v.userId,v.profile)},onOpenExamsManager:()=>V("exams"),onOpenLiveConfig:()=>V("live"),onOpenPlatformSettings:$s});return}if(!v.userId){us(s);return}Fi(s,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async s=>{const e=s.target;if(e.id==="auth-form"){s.preventDefault();const t=new FormData(e),r=String(t.get("email")||"").trim(),n=String(t.get("password")||""),i=String(t.get("full_name")||"").trim();if(v.authMode==="forgot"){const a=`${window.location.origin}${window.location.pathname}`,{error:o}=await k.auth.resetPasswordForEmail(r,{redirectTo:a});v.flash=o?`Не удалось отправить письмо: ${o.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",v.authMode="signin",K();return}if(v.authMode==="signup"){const{error:a}=await k.auth.signUp({email:r,password:n,options:{data:{full_name:i,lang:Ue.prefs.lang}}});v.flash=a?`Ошибка регистрации: ${a.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:a}=await k.auth.signInWithPassword({email:r,password:n});v.flash=a?`Ошибка входа: ${a.message}`:null}await qt()}else if(e.id==="new-password-form"){s.preventDefault();const t=new FormData(e),r=String(t.get("new_password")||""),n=String(t.get("confirm_password")||"");if(r.length<6){v.flash="Пароль должен содержать не менее 6 символов.",K();return}if(r!==n){v.flash="Введённые пароли не совпадают.",K();return}const{error:i}=await k.auth.updateUser({password:r});if(i){v.flash=`Ошибка обновления пароля: ${i.message}`,K();return}v.passwordRecoveryMode=!1,v.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await qt()}else if(e.id==="join-group-form"){s.preventDefault();const t=new FormData(e),r=String(t.get("code")||"").trim();if(!r)return;const{error:n}=await k.rpc("join_group",{p_code:r});v.flash=n?`Ошибка: ${n.message}`:"Вы успешно присоединились к учебной группе!",await qt()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const s=Di(window.location.hash);s.practiceSub&&(v.practiceSubTab=s.practiceSub),v.tab!==s.tab&&(v.tab==="live"&&s.tab!=="live"&&mt.unmount(),v.activeLesson=null,v.activeSkill=null,v.tab=s.tab,K())});k.auth.onAuthStateChange((s,e)=>{if(s==="PASSWORD_RECOVERY"){v.passwordRecoveryMode=!0,v.activeLesson=null,v.activeSkill=null,v.tab="profile",K();return}s==="SIGNED_IN"&&e?.user&&(window.location.search.includes("code=")&&history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`),v.userId!==e.user.id&&qt())});qt();
