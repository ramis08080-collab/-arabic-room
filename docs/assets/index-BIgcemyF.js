(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&a(n)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const vn=Symbol.for("@supabase/supabase-js.traceContextExtractor");function _n(){return globalThis[vn]}function Ls(s,e){var t={};for(var a in s)Object.prototype.hasOwnProperty.call(s,a)&&e.indexOf(a)<0&&(t[a]=s[a]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,a=Object.getOwnPropertySymbols(s);i<a.length;i++)e.indexOf(a[i])<0&&Object.prototype.propertyIsEnumerable.call(s,a[i])&&(t[a[i]]=s[a[i]]);return t}function bn(s,e,t,a){function i(r){return r instanceof t?r:new t(function(n){n(r)})}return new(t||(t=Promise))(function(r,n){function o(d){try{l(a.next(d))}catch(u){n(u)}}function c(d){try{l(a.throw(d))}catch(u){n(u)}}function l(d){d.done?r(d.value):i(d.value).then(o,c)}l((a=a.apply(s,e||[])).next())})}const yn=s=>s?(...e)=>s(...e):(...e)=>fetch(...e);class ya extends Error{constructor(e,t="FunctionsError",a){super(e),this.name=t,this.context=a}toJSON(){return{name:this.name,message:this.message,context:this.context}}}class wn extends ya{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class Ba extends ya{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class za extends ya{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var aa;(function(s){s.Any="any",s.ApNortheast1="ap-northeast-1",s.ApNortheast2="ap-northeast-2",s.ApSouth1="ap-south-1",s.ApSoutheast1="ap-southeast-1",s.ApSoutheast2="ap-southeast-2",s.CaCentral1="ca-central-1",s.EuCentral1="eu-central-1",s.EuWest1="eu-west-1",s.EuWest2="eu-west-2",s.EuWest3="eu-west-3",s.SaEast1="sa-east-1",s.UsEast1="us-east-1",s.UsWest1="us-west-1",s.UsWest2="us-west-2"})(aa||(aa={}));class kn{constructor(e,{headers:t={},customFetch:a,region:i=aa.Any}={}){this.url=e,this.headers=t,this.region=i,this.fetch=yn(a)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e){return bn(this,arguments,void 0,function*(t,a={}){var i,r;let n,o,c;try{const{headers:l,method:d,body:u,signal:m,timeout:p}=a;let f={},{region:g}=a;g||(g=this.region);const y=new URL(`${this.url}/${t}`);g&&g!=="any"&&(f["x-region"]=g,y.searchParams.set("forceFunctionRegion",g));let b;const _=!!l&&Object.keys(l).some(E=>E.toLowerCase()==="content-type");u&&!_?typeof Blob<"u"&&u instanceof Blob||u instanceof ArrayBuffer?(f["Content-Type"]=u.type||"application/octet-stream",b=u):typeof u=="string"?(f["Content-Type"]="text/plain",b=u):typeof FormData<"u"&&u instanceof FormData?b=u:(f["Content-Type"]="application/json",b=JSON.stringify(u)):u&&typeof u!="string"&&!(typeof Blob<"u"&&u instanceof Blob)&&!(u instanceof ArrayBuffer)&&!(typeof FormData<"u"&&u instanceof FormData)?b=JSON.stringify(u):b=u;let w=m;p&&(o=new AbortController,n=setTimeout(()=>o.abort(),p),m?(w=o.signal,c=()=>o.abort(),m.addEventListener("abort",c)):w=o.signal);const $=yield this.fetch(y.toString(),{method:d||"POST",headers:Object.assign(Object.assign(Object.assign({},f),this.headers),l),body:b,signal:w}).catch(E=>{throw new wn(E)}),R=$.headers.get("x-relay-error");if(R&&R==="true")throw new Ba($);if(!$.ok)throw new za($);let L=((i=$.headers.get("Content-Type"))!==null&&i!==void 0?i:"text/plain").split(";")[0].trim().toLowerCase(),S;return L==="application/json"?S=yield $.json():L==="application/octet-stream"||L==="application/pdf"?S=yield $.blob():L==="text/event-stream"?S=$:L==="multipart/form-data"?S=yield $.formData():S=yield $.text(),{data:S,error:null,response:$}}catch(l){return{data:null,error:l,response:l instanceof za||l instanceof Ba?l.context:void 0}}finally{n&&clearTimeout(n),c&&((r=a.signal)===null||r===void 0||r.removeEventListener("abort",c))}})}}var yt=class extends Error{constructor(s){super(s.message),this.name="PostgrestError",this.details=s.details,this.hint=s.hint,this.code=s.code}toJSON(){return{name:this.name,message:this.message,details:this.details,hint:this.hint,code:this.code}}};const fr=3,Fa=s=>Math.min(1e3*2**s,3e4),$n=[520,503],gr=["GET","HEAD","OPTIONS"];function Ft(s){"@babel/helpers - typeof";return Ft=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Ft(s)}function xn(s,e){if(Ft(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var a=t.call(s,e);if(Ft(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function Sn(s){var e=xn(s,"string");return Ft(e)=="symbol"?e:e+""}function En(s,e,t){return(e=Sn(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function Ha(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(s);e&&(a=a.filter(function(i){return Object.getOwnPropertyDescriptor(s,i).enumerable})),t.push.apply(t,a)}return t}function Xe(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Ha(Object(t),!0).forEach(function(a){En(s,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):Ha(Object(t)).forEach(function(a){Object.defineProperty(s,a,Object.getOwnPropertyDescriptor(t,a))})}return s}function Wa(s,e){return new Promise(t=>{if(e?.aborted){t();return}const a=setTimeout(()=>{e?.removeEventListener("abort",i),t()},s);function i(){clearTimeout(a),t()}e?.addEventListener("abort",i)})}function Tn(s,e,t,a){return!(!a||t>=fr||!gr.includes(s)||!$n.includes(e))}async function vr(s,e,t,a){let i=0;for(;;){const c=Xe({},t.headers);i>0&&(c["X-Retry-Count"]=String(i));let l;try{l=await s(e,{method:t.method,headers:c,body:t.body,signal:t.signal})}catch(d){var r;if(d?.name==="AbortError"||d?.code==="ABORT_ERR"||d?.name==="TimeoutError"&&(!((r=t.signal)===null||r===void 0)&&r.aborted)||!gr.includes(t.method))throw d;if(a&&i<fr){const u=Fa(i);i++,await Wa(u,t.signal);continue}throw d}if(Tn(t.method,l.status,i,a)){var n,o;const d=(n=(o=l.headers)===null||o===void 0?void 0:o.get("Retry-After"))!==null&&n!==void 0?n:null,u=d!==null?Math.max(0,parseInt(d,10)||0)*1e3:Fa(i);await l.text(),i++,await Wa(u,t.signal);continue}return l}}var An=class{constructor(s){var e,t,a,i,r;this.shouldThrowOnError=!1,this.retryEnabled=!0,this.method=s.method,this.url=s.url,this.headers=new Headers(s.headers),this.schema=s.schema,this.body=s.body,this.shouldThrowOnError=(e=s.shouldThrowOnError)!==null&&e!==void 0?e:!1,this.signal=s.signal,this.isMaybeSingle=(t=s.isMaybeSingle)!==null&&t!==void 0?t:!1,this.shouldStripNulls=(a=s.shouldStripNulls)!==null&&a!==void 0?a:!1,this.urlLengthLimit=(i=s.urlLengthLimit)!==null&&i!==void 0?i:8e3,this.retryEnabled=(r=s.retry)!==null&&r!==void 0?r:!0,s.fetch?this.fetch=s.fetch:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}stripNulls(){if(this.headers.get("Accept")==="text/csv")throw new Error("stripNulls() cannot be used with csv()");return this.shouldStripNulls=!0,this}setHeader(s,e){return this.headers=new Headers(this.headers),this.headers.set(s,e),this}retry(s){return this.retryEnabled=s,this}then(s,e){var t=this;if(this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers.set("Accept-Profile",this.schema):this.headers.set("Content-Profile",this.schema)),this.method!=="GET"&&this.method!=="HEAD"&&this.headers.set("Content-Type","application/json"),this.shouldStripNulls){const n=this.headers.get("Accept");n==="application/vnd.pgrst.object+json"?this.headers.set("Accept","application/vnd.pgrst.object+json;nulls=stripped"):(!n||n==="application/json")&&this.headers.set("Accept","application/vnd.pgrst.array+json;nulls=stripped")}const a=this.fetch;let r=(async()=>{const n={};t.headers.forEach((c,l)=>{n[l]=c});const o=await vr(a,t.url.toString(),{method:t.method,headers:n,body:JSON.stringify(t.body,(c,l)=>typeof l=="bigint"?l.toString():l),signal:t.signal},t.retryEnabled);return await t.processResponse(o)})();return this.shouldThrowOnError||(r=r.catch(n=>{var o;let c="",l="",d="";const u=n?.cause;if(u){var m,p,f,g;const _=(m=u?.message)!==null&&m!==void 0?m:"",w=(p=u?.code)!==null&&p!==void 0?p:"";c=`${(f=n?.name)!==null&&f!==void 0?f:"FetchError"}: ${n?.message}`,c+=`

Caused by: ${(g=u?.name)!==null&&g!==void 0?g:"Error"}: ${_}`,w&&(c+=` (${w})`),u?.stack&&(c+=`
${u.stack}`)}else{var y;c=(y=n?.stack)!==null&&y!==void 0?y:""}const b=this.url.toString().length;return n?.name==="AbortError"||n?.code==="ABORT_ERR"?(d="",l="Request was aborted (timeout or manual cancellation)",b>this.urlLengthLimit&&(l+=`. Note: Your request URL is ${b} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)):(u?.name==="HeadersOverflowError"||u?.code==="UND_ERR_HEADERS_OVERFLOW")&&(d="",l="HTTP headers exceeded server limits (typically 16KB)",b>this.urlLengthLimit&&(l+=`. Your request URL is ${b} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),{success:!1,error:{message:`${(o=n?.name)!==null&&o!==void 0?o:"FetchError"}: ${n?.message}`,details:c,hint:l,code:d},data:null,count:null,status:0,statusText:""}})),r.then(s,e)}async processResponse(s){var e=this;let t=null,a=null,i=null,r=s.status,n=s.statusText;if(s.ok){var o,c;if(e.method!=="HEAD"){var l;const p=await s.text();if(p!=="")if(e.headers.get("Accept")==="text/csv")a=p;else if(e.headers.get("Accept")&&(!((l=e.headers.get("Accept"))===null||l===void 0)&&l.includes("application/vnd.pgrst.plan+text")))a=p;else try{a=JSON.parse(p)}catch{if(t={message:p},a=null,e.shouldThrowOnError)throw new yt({message:p,details:"",hint:"",code:""})}}const u=(o=e.headers.get("Prefer"))===null||o===void 0?void 0:o.match(/count=(exact|planned|estimated)/),m=(c=s.headers.get("content-range"))===null||c===void 0?void 0:c.split("/");if(u&&m&&m.length>1&&(i=parseInt(m[1])),e.isMaybeSingle&&Array.isArray(a))if(a.length>1){if(t={code:"PGRST116",details:`Results contain ${a.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},a=null,i=null,r=406,n="Not Acceptable",e.shouldThrowOnError){var d;throw new yt(Xe(Xe({},t),{},{hint:(d=t.hint)!==null&&d!==void 0?d:""}))}}else a.length===1?a=a[0]:a=null}else{const u=await s.text();try{t=JSON.parse(u),Array.isArray(t)&&s.status===404&&(a=[],t=null,r=200,n="OK")}catch{s.status===404&&u===""?(r=204,n="No Content"):t={message:u}}if(t&&e.shouldThrowOnError)throw new yt(t)}return{success:t===null,error:t,data:a,count:i,status:r,statusText:n}}returns(){return this}overrideTypes(){return this}},Ln=class extends An{throwOnError(){return super.throwOnError()}select(s){let e=!1;const t=(s??"*").split("").map(a=>/\s/.test(a)&&!e?"":(a==='"'&&(e=!e),a)).join("");return this.url.searchParams.set("select",t),this.headers.append("Prefer","return=representation"),this}order(s,{ascending:e=!0,nullsFirst:t,foreignTable:a,referencedTable:i=a}={}){const r=i?`${i}.order`:"order",n=this.url.searchParams.get(r);return this.url.searchParams.set(r,`${n?`${n},`:""}${s}.${e?"asc":"desc"}${t===void 0?"":t?".nullsfirst":".nullslast"}`),this}limit(s,{foreignTable:e,referencedTable:t=e}={}){const a=typeof t>"u"?"limit":`${t}.limit`;return this.url.searchParams.set(a,`${s}`),this}range(s,e,{foreignTable:t,referencedTable:a=t}={}){const i=typeof a>"u"?"offset":`${a}.offset`,r=typeof a>"u"?"limit":`${a}.limit`;return this.url.searchParams.set(i,`${s}`),this.url.searchParams.set(r,`${e-s+1}`),this}abortSignal(s){return this.signal=s,this}single(){return this.headers.set("Accept","application/vnd.pgrst.object+json"),this}maybeSingle(){return this.isMaybeSingle=!0,this}csv(){return this.headers.set("Accept","text/csv"),this}geojson(){return this.headers.set("Accept","application/geo+json"),this}explain({analyze:s=!1,verbose:e=!1,settings:t=!1,buffers:a=!1,wal:i=!1,format:r="text"}={}){var n;const o=[s?"analyze":null,e?"verbose":null,t?"settings":null,a?"buffers":null,i?"wal":null].filter(Boolean).join("|"),c=(n=this.headers.get("Accept"))!==null&&n!==void 0?n:"application/json";return this.headers.set("Accept",`application/vnd.pgrst.plan+${r}; for="${c}"; options=${o};`),r==="json"?this:this}rollback(){return this.headers.append("Prefer","tx=rollback"),this}returns(){return this}maxAffected(s){return this.headers.append("Prefer","handling=strict"),this.headers.append("Prefer",`max-affected=${s}`),this}};const Ka=new RegExp("[,()]");var ft=class extends Ln{throwOnError(){return super.throwOnError()}eq(s,e){return this.url.searchParams.append(s,`eq.${e}`),this}neq(s,e){return this.url.searchParams.append(s,`neq.${e}`),this}gt(s,e){return this.url.searchParams.append(s,`gt.${e}`),this}gte(s,e){return this.url.searchParams.append(s,`gte.${e}`),this}lt(s,e){return this.url.searchParams.append(s,`lt.${e}`),this}lte(s,e){return this.url.searchParams.append(s,`lte.${e}`),this}like(s,e){return this.url.searchParams.append(s,`like.${e}`),this}likeAllOf(s,e){return this.url.searchParams.append(s,`like(all).{${e.join(",")}}`),this}likeAnyOf(s,e){return this.url.searchParams.append(s,`like(any).{${e.join(",")}}`),this}ilike(s,e){return this.url.searchParams.append(s,`ilike.${e}`),this}ilikeAllOf(s,e){return this.url.searchParams.append(s,`ilike(all).{${e.join(",")}}`),this}ilikeAnyOf(s,e){return this.url.searchParams.append(s,`ilike(any).{${e.join(",")}}`),this}regexMatch(s,e){return this.url.searchParams.append(s,`match.${e}`),this}regexIMatch(s,e){return this.url.searchParams.append(s,`imatch.${e}`),this}is(s,e){return this.url.searchParams.append(s,`is.${e}`),this}isDistinct(s,e){return this.url.searchParams.append(s,`isdistinct.${e}`),this}in(s,e){const t=Array.from(new Set(e)).map(a=>typeof a=="string"&&Ka.test(a)?`"${a}"`:`${a}`).join(",");return this.url.searchParams.append(s,`in.(${t})`),this}notIn(s,e){const t=Array.from(new Set(e)).map(a=>typeof a=="string"&&Ka.test(a)?`"${a}"`:`${a}`).join(",");return this.url.searchParams.append(s,`not.in.(${t})`),this}contains(s,e){return typeof e=="string"?this.url.searchParams.append(s,`cs.${e}`):Array.isArray(e)?this.url.searchParams.append(s,`cs.{${e.join(",")}}`):this.url.searchParams.append(s,`cs.${JSON.stringify(e)}`),this}containedBy(s,e){return typeof e=="string"?this.url.searchParams.append(s,`cd.${e}`):Array.isArray(e)?this.url.searchParams.append(s,`cd.{${e.join(",")}}`):this.url.searchParams.append(s,`cd.${JSON.stringify(e)}`),this}rangeGt(s,e){return this.url.searchParams.append(s,`sr.${e}`),this}rangeGte(s,e){return this.url.searchParams.append(s,`nxl.${e}`),this}rangeLt(s,e){return this.url.searchParams.append(s,`sl.${e}`),this}rangeLte(s,e){return this.url.searchParams.append(s,`nxr.${e}`),this}rangeAdjacent(s,e){return this.url.searchParams.append(s,`adj.${e}`),this}overlaps(s,e){return typeof e=="string"?this.url.searchParams.append(s,`ov.${e}`):this.url.searchParams.append(s,`ov.{${e.join(",")}}`),this}textSearch(s,e,{config:t,type:a}={}){let i="";a==="plain"?i="pl":a==="phrase"?i="ph":a==="websearch"&&(i="w");const r=t===void 0?"":`(${t})`;return this.url.searchParams.append(s,`${i}fts${r}.${e}`),this}match(s){return Object.entries(s).filter(([e,t])=>t!==void 0).forEach(([e,t])=>{this.url.searchParams.append(e,`eq.${t}`)}),this}not(s,e,t){return this.url.searchParams.append(s,`not.${e}.${t}`),this}or(s,{foreignTable:e,referencedTable:t=e}={}){const a=t?`${t}.or`:"or";return this.url.searchParams.append(a,`(${s})`),this}filter(s,e,t){return this.url.searchParams.append(s,`${e}.${t}`),this}},Rn=class{constructor(s,{headers:e={},schema:t,fetch:a,urlLengthLimit:i=8e3,retry:r}){this.url=s,this.headers=new Headers(e),this.schema=t,this.fetch=a,this.urlLengthLimit=i,this.retry=r}cloneRequestState(){return{url:new URL(this.url.toString()),headers:new Headers(this.headers)}}select(s,e){const{head:t=!1,count:a}=e??{},i=t?"HEAD":"GET";let r=!1;const n=(s??"*").split("").map(l=>/\s/.test(l)&&!r?"":(l==='"'&&(r=!r),l)).join(""),{url:o,headers:c}=this.cloneRequestState();return o.searchParams.set("select",n),a&&c.append("Prefer",`count=${a}`),new ft({method:i,url:o,headers:c,schema:this.schema,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}insert(s,{count:e,defaultToNull:t=!0}={}){var a;const i="POST",{url:r,headers:n}=this.cloneRequestState();if(e&&n.append("Prefer",`count=${e}`),t||n.append("Prefer","missing=default"),Array.isArray(s)){const o=s.reduce((c,l)=>c.concat(Object.keys(l)),[]);if(o.length>0){const c=[...new Set(o)].map(l=>`"${l}"`);r.searchParams.set("columns",c.join(","))}}return new ft({method:i,url:r,headers:n,schema:this.schema,body:s,fetch:(a=this.fetch)!==null&&a!==void 0?a:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}upsert(s,{onConflict:e,ignoreDuplicates:t=!1,count:a,defaultToNull:i=!0}={}){var r;const n="POST",{url:o,headers:c}=this.cloneRequestState();if(c.append("Prefer",`resolution=${t?"ignore":"merge"}-duplicates`),e!==void 0&&o.searchParams.set("on_conflict",e),a&&c.append("Prefer",`count=${a}`),i||c.append("Prefer","missing=default"),Array.isArray(s)){const l=s.reduce((d,u)=>d.concat(Object.keys(u)),[]);if(l.length>0){const d=[...new Set(l)].map(u=>`"${u}"`);o.searchParams.set("columns",d.join(","))}}return new ft({method:n,url:o,headers:c,schema:this.schema,body:s,fetch:(r=this.fetch)!==null&&r!==void 0?r:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}update(s,{count:e}={}){var t;const a="PATCH",{url:i,headers:r}=this.cloneRequestState();return e&&r.append("Prefer",`count=${e}`),new ft({method:a,url:i,headers:r,schema:this.schema,body:s,fetch:(t=this.fetch)!==null&&t!==void 0?t:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}delete({count:s}={}){var e;const t="DELETE",{url:a,headers:i}=this.cloneRequestState();return s&&i.append("Prefer",`count=${s}`),new ft({method:t,url:a,headers:i,schema:this.schema,fetch:(e=this.fetch)!==null&&e!==void 0?e:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};function In(s,e){try{const n=JSON.parse(s);if(n&&typeof n=="object"&&!Array.isArray(n)){var t,a,i,r;return new yt({message:String((t=n.message)!==null&&t!==void 0?t:s),details:(a=n.details)!==null&&a!==void 0?a:"",hint:(i=n.hint)!==null&&i!==void 0?i:"",code:(r=n.code)!==null&&r!==void 0?r:""})}}catch{}return new yt({message:s||e,details:"",hint:"",code:""})}function Va(s,e,t){var a;const i=s;return{success:!1,error:new yt({message:`${(a=i?.name)!==null&&a!==void 0?a:"FetchError"}: ${i?.message}`,details:"",hint:"",code:""}),data:null,count:null,status:e,statusText:t}}function On(s,e){return e===void 0||e<=0?s:(t,a)=>{const i=new AbortController,r=setTimeout(()=>i.abort(),e),n=a?.signal;if(n){if(n.aborted)return clearTimeout(r),s(t,a);const o=()=>{clearTimeout(r),i.abort()};return n.addEventListener("abort",o,{once:!0}),s(t,Xe(Xe({},a),{},{signal:i.signal})).finally(()=>{clearTimeout(r),n.removeEventListener("abort",o)})}return s(t,Xe(Xe({},a),{},{signal:i.signal})).finally(()=>clearTimeout(r))}}var Cn=class _r{constructor(e,{headers:t={},schema:a,fetch:i,timeout:r,urlLengthLimit:n=8e3,retry:o,wrapFetch:c}={}){this.url=e,this.headers=new Headers(t),this.schemaName=a,this.urlLengthLimit=n,this.timeout=r,this.wrapFetch=c,this.baseFetch=i??globalThis.fetch,this.fetch=this.baseFetch?this.decorateFetch(this.baseFetch):void 0,this.retry=o}decorateFetch(e){return On(this.wrapFetch?this.wrapFetch(e):e,this.timeout)}from(e,t){var a,i;if(!e||typeof e!="string"||e.trim()==="")throw new Error("Invalid relation name: relation must be a non-empty string.");return new Rn(new URL(`${this.url}/${e}`),{headers:new Headers(this.headers),schema:this.schemaName,fetch:t?.fetch?this.decorateFetch(t.fetch):this.fetch,urlLengthLimit:(a=t?.urlLengthLimit)!==null&&a!==void 0?a:this.urlLengthLimit,retry:(i=t?.retry)!==null&&i!==void 0?i:this.retry})}schema(e){return new _r(this.url,{headers:this.headers,schema:e,fetch:this.baseFetch,timeout:this.timeout,wrapFetch:this.wrapFetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}async getOpenApiSpec(){var e=this,t;const a=new Headers(e.headers);a.set("Accept","application/openapi+json"),e.schemaName&&a.set("Accept-Profile",e.schemaName);const i={};a.forEach((l,d)=>{i[d]=l});const r=(t=e.fetch)!==null&&t!==void 0?t:globalThis.fetch;let n;try{var o;n=await vr(r,`${e.url}/`,{method:"GET",headers:i},(o=e.retry)!==null&&o!==void 0?o:!0)}catch(l){return Va(l,0,"")}let c;try{c=await n.text()}catch(l){return Va(l,n.status,n.statusText)}if(n.ok)try{return{success:!0,error:null,data:JSON.parse(c),count:null,status:n.status,statusText:n.statusText}}catch{}return{success:!1,error:In(c,n.statusText),data:null,count:null,status:n.status,statusText:n.statusText}}rpc(e,t={},{head:a=!1,get:i=!1,count:r}={}){var n;let o;const c=new URL(`${this.url}/rpc/${e}`);let l;const d=p=>p!==null&&typeof p=="object"&&(!Array.isArray(p)||p.some(d)),u=a&&Object.values(t).some(d);u?(o="POST",l=t):a||i?(o=a?"HEAD":"GET",Object.entries(t).filter(([p,f])=>f!==void 0).map(([p,f])=>[p,Array.isArray(f)?`{${f.join(",")}}`:`${f}`]).forEach(([p,f])=>{c.searchParams.append(p,f)})):(o="POST",l=t);const m=new Headers(this.headers);return u?m.set("Prefer",r?`count=${r},return=minimal`:"return=minimal"):r&&m.set("Prefer",`count=${r}`),new ft({method:o,url:c,headers:m,schema:this.schemaName,body:l,fetch:(n=this.fetch)!==null&&n!==void 0?n:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};class Pn{constructor(){}static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",wsConstructor:WebSocket};const t=globalThis;if(typeof globalThis<"u"&&typeof t.WebSocket<"u")return{type:"native",wsConstructor:t.WebSocket};const a=typeof global<"u"?global:void 0;if(a&&typeof a.WebSocket<"u")return{type:"native",wsConstructor:a.WebSocket};if(typeof globalThis<"u"&&typeof t.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&t.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};const i=globalThis.process;if(i){const r=i.versions;if(r&&r.node)return{type:"unsupported",error:"Node.js detected but native WebSocket not found.",workaround:"Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){const e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let t=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),new Error(t)}static isWebSocketSupported(){try{return this.detectEnvironment().type==="native"}catch{return!1}}}const jn="2.120.0",qn=`realtime-js/${jn}`,br="1.0.0",yr="2.0.0",Nn=yr,Mn=1e4,Un=15e3,Dn=1e4,Bn=100,Me={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},wr={close:"phx_close",error:"phx_error",join:"phx_join",leave:"phx_leave",access_token:"access_token"},ia={connecting:"connecting",closing:"closing",closed:"closed"};class Ht{constructor(e){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT="broadcast",this.allowedMetadataKeys=Ht.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=e??Ht.DEFAULT_METADATA_KEYS}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event=="string")return t(this._binaryEncodeUserBroadcastPush(e));let a=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(a))}_binaryEncodeUserBroadcastPush(e){var t;return this._isArrayBuffer((t=e.payload)===null||t===void 0?void 0:t.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){var t,a;const i=(a=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&a!==void 0?a:new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,i)}_encodeJsonUserBroadcastPush(e){var t,a;const i=(a=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&a!==void 0?a:{},n=new TextEncoder().encode(JSON.stringify(i)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,n)}_encodeUserBroadcastPush(e,t,a){var i,r;const n=new TextEncoder,o=n.encode(e.topic),c=n.encode((i=e.ref)!==null&&i!==void 0?i:""),l=n.encode((r=e.join_ref)!==null&&r!==void 0?r:""),d=n.encode(e.payload.event),u=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},m=n.encode(Object.keys(u).length===0?"":JSON.stringify(u));if(l.length>255)throw new Error(`joinRef length ${l.length} exceeds maximum of 255`);if(c.length>255)throw new Error(`ref length ${c.length} exceeds maximum of 255`);if(o.length>255)throw new Error(`topic length ${o.length} exceeds maximum of 255`);if(d.length>255)throw new Error(`userEvent length ${d.length} exceeds maximum of 255`);if(m.length>255)throw new Error(`metadata length ${m.length} exceeds maximum of 255`);const p=this.USER_BROADCAST_PUSH_META_LENGTH+l.length+c.length+o.length+d.length+m.length,f=new ArrayBuffer(this.HEADER_LENGTH+p),g=new DataView(f),y=new Uint8Array(f);let b=0;g.setUint8(b++,this.KINDS.userBroadcastPush),g.setUint8(b++,l.length),g.setUint8(b++,c.length),g.setUint8(b++,o.length),g.setUint8(b++,d.length),g.setUint8(b++,m.length),g.setUint8(b++,t),y.set(l,b),b+=l.length,y.set(c,b),b+=c.length,y.set(o,b),b+=o.length,y.set(d,b),b+=d.length,y.set(m,b),b+=m.length;var _=new Uint8Array(f.byteLength+a.byteLength);return _.set(new Uint8Array(f),0),_.set(new Uint8Array(a),f.byteLength),_.buffer}decode(e,t){if(this._isArrayBuffer(e)){let a=this._binaryDecode(e);return t(a)}if(typeof e=="string"){const a=JSON.parse(e),[i,r,n,o,c]=a;return t({join_ref:i,ref:r,topic:n,event:o,payload:c})}return t({})}_binaryDecode(e){const t=new DataView(e),a=t.getUint8(0),i=new TextDecoder;switch(a){case this.KINDS.userBroadcast:return this._decodeUserBroadcast(e,t,i)}}_decodeUserBroadcast(e,t,a){const i=t.getUint8(1),r=t.getUint8(2),n=t.getUint8(3),o=t.getUint8(4);let c=this.HEADER_LENGTH+4;const l=a.decode(e.slice(c,c+i));c=c+i;const d=a.decode(e.slice(c,c+r));c=c+r;const u=a.decode(e.slice(c,c+n));c=c+n;const m=e.slice(c,e.byteLength),p=o===this.JSON_ENCODING?JSON.parse(a.decode(m)):m,f={type:this.BROADCAST_EVENT,event:d,payload:p};return n>0&&(f.meta=JSON.parse(u)),{join_ref:null,ref:null,topic:l,event:this.BROADCAST_EVENT,payload:f}}_isArrayBuffer(e){var t;return e instanceof ArrayBuffer||((t=e?.constructor)===null||t===void 0?void 0:t.name)==="ArrayBuffer"}_pick(e,t){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).filter(([a])=>t.includes(a)))}}Ht.DEFAULT_METADATA_KEYS=["persist"];var Q;(function(s){s.abstime="abstime",s.bool="bool",s.date="date",s.daterange="daterange",s.float4="float4",s.float8="float8",s.int2="int2",s.int4="int4",s.int4range="int4range",s.int8="int8",s.int8range="int8range",s.json="json",s.jsonb="jsonb",s.money="money",s.numeric="numeric",s.oid="oid",s.reltime="reltime",s.text="text",s.time="time",s.timestamp="timestamp",s.timestamptz="timestamptz",s.timetz="timetz",s.tsrange="tsrange",s.tstzrange="tstzrange"})(Q||(Q={}));const Ga=(s,e,t={})=>{var a;const i=(a=t.skipTypes)!==null&&a!==void 0?a:[];return e?Object.keys(e).reduce((r,n)=>(r[n]=zn(n,s,e,i),r),{}):{}},zn=(s,e,t,a)=>{const i=e.find(o=>o.name===s),r=i?.type,n=t[s];return r&&!a.includes(r)?kr(r,n):ra(n)},kr=(s,e)=>{if(s.charAt(0)==="_"){const t=s.slice(1,s.length);return Kn(e,t)}switch(s){case Q.bool:return Fn(e);case Q.float4:case Q.float8:case Q.int2:case Q.int4:case Q.int8:case Q.numeric:case Q.oid:return Hn(e);case Q.json:case Q.jsonb:return Wn(e);case Q.timestamp:return Vn(e);case Q.abstime:case Q.date:case Q.daterange:case Q.int4range:case Q.int8range:case Q.money:case Q.reltime:case Q.text:case Q.time:case Q.timestamptz:case Q.timetz:case Q.tsrange:case Q.tstzrange:return ra(e);default:return ra(e)}},ra=s=>s,Fn=s=>{switch(s){case"t":return!0;case"f":return!1;default:return s}},Hn=s=>{if(typeof s=="string"){const e=parseFloat(s);if(!Number.isNaN(e))return e}return s},Wn=s=>{if(typeof s=="string")try{return JSON.parse(s)}catch{return s}return s},Kn=(s,e)=>{if(typeof s!="string")return s;const t=s.length-1,a=s[t];if(s[0]==="{"&&a==="}"){let r;const n=s.slice(1,t);try{r=JSON.parse("["+n+"]")}catch{r=n?n.split(","):[]}return r.map(o=>kr(e,o))}return s},Vn=s=>typeof s=="string"?s.replace(" ","T"):s,$r=s=>{const e=new URL(s);return e.protocol=e.protocol.replace(/^ws/i,"http"),e.pathname=e.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),e.pathname===""||e.pathname==="/"?e.pathname="/api/broadcast":e.pathname=e.pathname+"/api/broadcast",e.href};var wt=s=>typeof s=="function"?s:function(){return s},Gn=typeof self<"u"?self:null,gt=typeof window<"u"?window:null,Le=Gn||gt||globalThis,Jn="2.0.0",Yn=1e4,Qn=1e3,Xn=100,Re={connecting:0,open:1,closing:2,closed:3},me={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},Ce={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave"},na={longpoll:"longpoll",websocket:"websocket"},Zn={complete:4},oa="base64url.bearer.phx.",ss=class{constructor(s,e,t,a){this.channel=s,this.event=e,this.payload=t||function(){return{}},this.receivedResp=null,this.timeout=a,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(s){this.timeout=s,this.reset(),this.send()}send(){this.hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(s,e){return this.hasReceived(s)&&e(this.receivedResp.response),this.recHooks.push({status:s,callback:e}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:s,response:e,_ref:t}){this.recHooks.filter(a=>a.status===s).forEach(a=>a.callback(e))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,s=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=s,this.matchReceive(s)}),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}hasReceived(s){return this.receivedResp&&this.receivedResp.status===s}trigger(s,e){this.channel.trigger(this.refEvent,{status:s,response:e})}},xr=class{constructor(s,e){this.callback=s,this.timerCalc=e,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}},eo=class{constructor(s,e,t){this.state=me.closed,this.topic=s,this.params=wt(e||{}),this.socket=t,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new ss(this,Ce.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new xr(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive("ok",()=>{this.state=me.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(a=>a.send()),this.pushBuffer=[]}),this.joinPush.receive("error",a=>{this.state=me.errored,this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,a),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log("channel",`close ${this.topic}`),this.state=me.closed,this.socket.remove(this)}),this.onError(a=>{this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,a),this.isJoining()&&this.joinPush.reset(),this.state=me.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive("timeout",()=>{this.socket.hasLogger()&&this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),new ss(this,Ce.leave,wt({}),this.timeout).send(),this.state=me.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(Ce.reply,(a,i)=>{this.trigger(this.replyEventName(i),a)})}join(s=this.timeout){if(this.joinedOnce)throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");return this.timeout=s,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(s=>s.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=me.closed,this.bindings=[]}onClose(s){this.on(Ce.close,s)}onError(s){return this.on(Ce.error,e=>s(e))}on(s,e){let t=this.bindingRef++;return this.bindings.push({event:s,ref:t,callback:e}),t}off(s,e){this.bindings=this.bindings.filter(t=>!(t.event===s&&(typeof e>"u"||e===t.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(s,e,t=this.timeout){if(e=e||{},!this.joinedOnce)throw new Error(`tried to push '${s}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let a=new ss(this,s,function(){return e},t);return this.canPush()?a.send():(a.startTimeout(),this.pushBuffer.push(a)),a}leave(s=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=me.leaving;let e=()=>{this.socket.hasLogger()&&this.socket.log("channel",`leave ${this.topic}`),this.trigger(Ce.close,"leave")},t=new ss(this,Ce.leave,wt({}),s);return t.receive("ok",()=>e()).receive("timeout",()=>e()),t.send(),this.canPush()||t.trigger("ok",{}),t}onMessage(s,e,t){return e}filterBindings(s,e,t){return!0}isMember(s,e,t,a){return this.topic!==s?!1:a&&a!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log("channel","dropping outdated message",{topic:s,event:e,payload:t,joinRef:a}),!1):!0}joinRef(){return this.joinPush.ref}rejoin(s=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=me.joining,this.joinPush.resend(s))}trigger(s,e,t,a){let i=this.onMessage(s,e,t,a);if(e&&!i)throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");let r=this.bindings.filter(n=>n.event===s&&this.filterBindings(n,e,t));for(let n=0;n<r.length;n++)r[n].callback(i,t,a||this.joinRef())}replyEventName(s){return`chan_reply_${s}`}isClosed(){return this.state===me.closed}isErrored(){return this.state===me.errored}isJoined(){return this.state===me.joined}isJoining(){return this.state===me.joining}isLeaving(){return this.state===me.leaving}},vs=class{static request(s,e,t,a,i,r,n){if(Le.XDomainRequest){let o=new Le.XDomainRequest;return this.xdomainRequest(o,s,e,a,i,r,n)}else if(Le.XMLHttpRequest){let o=new Le.XMLHttpRequest;return this.xhrRequest(o,s,e,t,a,i,r,n)}else{if(Le.fetch&&Le.AbortController)return this.fetchRequest(s,e,t,a,i,r,n);throw new Error("No suitable XMLHttpRequest implementation found")}}static fetchRequest(s,e,t,a,i,r,n){let o={method:s,headers:t,body:a},c=null;return i&&(c=new AbortController,setTimeout(()=>c.abort(),i),o.signal=c.signal),Le.fetch(e,o).then(l=>l.text()).then(l=>this.parseJSON(l)).then(l=>n&&n(l)).catch(l=>{l.name==="AbortError"&&r?r():n&&n(null)}),c}static xdomainRequest(s,e,t,a,i,r,n){return s.timeout=i,s.open(e,t),s.onload=()=>{let o=this.parseJSON(s.responseText);n&&n(o)},r&&(s.ontimeout=r),s.onprogress=()=>{},s.send(a),s}static xhrRequest(s,e,t,a,i,r,n,o){s.open(e,t,!0),s.timeout=r;for(let[c,l]of Object.entries(a))s.setRequestHeader(c,l);return s.onerror=()=>o&&o(null),s.onreadystatechange=()=>{if(s.readyState===Zn.complete&&o){let c=this.parseJSON(s.responseText);o(c)}},n&&(s.ontimeout=n),s.send(i),s}static parseJSON(s){if(!s||s==="")return null;try{return JSON.parse(s)}catch{return console&&console.log("failed to parse JSON response",s),null}}static serialize(s,e){let t=[];for(var a in s){if(!Object.prototype.hasOwnProperty.call(s,a))continue;let i=e?`${e}[${a}]`:a,r=s[a];typeof r=="object"?t.push(this.serialize(r,i)):t.push(encodeURIComponent(i)+"="+encodeURIComponent(r))}return t.join("&")}static appendParams(s,e){if(Object.keys(e).length===0)return s;let t=s.match(/\?/)?"&":"?";return`${s}${t}${this.serialize(e)}`}},to=s=>{let e="",t=new Uint8Array(s),a=t.byteLength;for(let i=0;i<a;i++)e+=String.fromCharCode(t[i]);return btoa(e)},ct=class{constructor(s,e){e&&e.length===2&&e[1].startsWith(oa)&&(this.authToken=atob(e[1].slice(oa.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(s),this.readyState=Re.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(s){return s.replace("ws://","http://").replace("wss://","https://").replace(new RegExp("(.*)/"+na.websocket),"$1/"+na.longpoll)}endpointURL(){return vs.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(s,e,t){this.close(s,e,t),this.readyState=Re.connecting}ontimeout(){this.onerror("timeout"),this.closeAndRetry(1005,"timeout",!1)}isActive(){return this.readyState===Re.open||this.readyState===Re.connecting}poll(){const s={Accept:"application/json"};this.authToken&&(s["X-Phoenix-AuthToken"]=this.authToken),this.ajax("GET",s,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:a,messages:i}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,"session_gone",!1);return}this.token=a}else t=0;switch(t){case 200:i.forEach(r=>{setTimeout(()=>this.onmessage({data:r}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=Re.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,"forbidden",!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,"internal server error",500);break;default:throw new Error(`unhandled poll status ${t}`)}})}send(s){typeof s!="string"&&(s=to(s)),this.currentBatch?this.currentBatch.push(s):this.awaitingBatchAck?this.batchBuffer.push(s):(this.currentBatch=[s],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(s,e=0){this.awaitingBatchAck=!0;const t=e+Xn,a=s.slice(e,t);this.ajax("POST",{"Content-Type":"application/x-ndjson"},a.join(`
`),()=>this.onerror("timeout"),i=>{!i||i.status!==200?(this.awaitingBatchAck=!1,this.onerror(i&&i.status),this.closeAndRetry(1011,"internal server error",!1)):t<s.length?this.batchSend(s,t):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(s,e,t){for(let i of this.reqs)i.abort();this.readyState=Re.closed;let a=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:s,reason:e,wasClean:t});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<"u"?this.onclose(new CloseEvent("close",a)):this.onclose(a)}ajax(s,e,t,a,i){let r,n=()=>{this.reqs.delete(r),a()};r=vs.request(s,this.endpointURL(),e,t,this.timeout,n,o=>{this.reqs.delete(r),this.isActive()&&i(o)}),this.reqs.add(r)}},so=class qt{constructor(e,t={}){let a=t.events||{state:"presence_state",diff:"presence_diff"};this.state=Object.create(null),this.pendingDiffs=[],this.channel=e,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(a.state,i=>{let{onJoin:r,onLeave:n,onSync:o}=this.caller;this.joinRef=this.channel.joinRef(),this.state=qt.syncState(this.state,i,r,n),this.pendingDiffs.forEach(c=>{this.state=qt.syncDiff(this.state,c,r,n)}),this.pendingDiffs=[],o()}),this.channel.on(a.diff,i=>{let{onJoin:r,onLeave:n,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(i):(this.state=qt.syncDiff(this.state,i,r,n),o())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(e){return qt.list(this.state,e)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,a,i){let r=this.toNullProtoObj(this.clone(e));t=this.toNullProtoObj(t);let n=Object.create(null),o=Object.create(null);return this.map(r,(c,l)=>{t[c]||(o[c]=l)}),this.map(t,(c,l)=>{let d=r[c];if(d){let u=l.metas.map(g=>g.phx_ref),m=d.metas.map(g=>g.phx_ref),p=l.metas.filter(g=>m.indexOf(g.phx_ref)<0),f=d.metas.filter(g=>u.indexOf(g.phx_ref)<0);p.length>0&&(n[c]=l,n[c].metas=p),f.length>0&&(o[c]=this.clone(d),o[c].metas=f)}else n[c]=l}),this.syncDiff(r,{joins:n,leaves:o},a,i)}static syncDiff(e,t,a,i){e=this.toNullProtoObj(e);let{joins:r,leaves:n}=this.clone(t);return a||(a=function(){}),i||(i=function(){}),this.map(r,(o,c)=>{let l=e[o];if(e[o]=this.clone(c),l){let d=e[o].metas.map(m=>m.phx_ref),u=l.metas.filter(m=>d.indexOf(m.phx_ref)<0);e[o].metas.unshift(...u)}a(o,l,c)}),this.map(n,(o,c)=>{let l=e[o];if(!l)return;let d=c.metas.map(u=>u.phx_ref);l.metas=l.metas.filter(u=>d.indexOf(u.phx_ref)<0),i(o,l,c),l.metas.length===0&&delete e[o]}),e}static list(e,t){return t||(t=function(a,i){return i}),this.map(e,(a,i)=>t(a,i))}static map(e,t){return Object.getOwnPropertyNames(e).map(a=>t(a,e[a]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let t=Object.create(null);return Object.getOwnPropertyNames(e).forEach(a=>{t[a]=e[a]}),t}static clone(e){return JSON.parse(JSON.stringify(e))}},as={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(s,e){if(s.payload.constructor===ArrayBuffer)return e(this.binaryEncode(s));{let t=[s.join_ref,s.ref,s.topic,s.event,s.payload];return e(JSON.stringify(t))}},decode(s,e){if(s.constructor===ArrayBuffer)return e(this.binaryDecode(s));{let[t,a,i,r,n]=JSON.parse(s);return e({join_ref:t,ref:a,topic:i,event:r,payload:n})}},binaryEncode(s){let{join_ref:e,ref:t,event:a,topic:i,payload:r}=s,n=new TextEncoder,o=n.encode(e),c=n.encode(t),l=n.encode(i),d=n.encode(a);this.assertFieldSize(o.byteLength,"join_ref"),this.assertFieldSize(c.byteLength,"ref"),this.assertFieldSize(l.byteLength,"topic"),this.assertFieldSize(d.byteLength,"event");let u=this.META_LENGTH+o.byteLength+c.byteLength+l.byteLength+d.byteLength,m=new ArrayBuffer(this.HEADER_LENGTH+u),p=new Uint8Array(m),f=new DataView(m),g=0;f.setUint8(g++,this.KINDS.push),f.setUint8(g++,o.byteLength),f.setUint8(g++,c.byteLength),f.setUint8(g++,l.byteLength),f.setUint8(g++,d.byteLength),p.set(o,g),g+=o.byteLength,p.set(c,g),g+=c.byteLength,p.set(l,g),g+=l.byteLength,p.set(d,g),g+=d.byteLength;var y=new Uint8Array(m.byteLength+r.byteLength);return y.set(p,0),y.set(new Uint8Array(r),m.byteLength),y.buffer},assertFieldSize(s,e){if(s>255)throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${s} bytes`)},binaryDecode(s){let e=new DataView(s),t=e.getUint8(0),a=new TextDecoder;switch(t){case this.KINDS.push:return this.decodePush(s,e,a);case this.KINDS.reply:return this.decodeReply(s,e,a);case this.KINDS.broadcast:return this.decodeBroadcast(s,e,a)}},decodePush(s,e,t){let a=e.getUint8(1),i=e.getUint8(2),r=e.getUint8(3),n=this.HEADER_LENGTH+this.META_LENGTH-1,o=t.decode(s.slice(n,n+a));n=n+a;let c=t.decode(s.slice(n,n+i));n=n+i;let l=t.decode(s.slice(n,n+r));n=n+r;let d=s.slice(n,s.byteLength);return{join_ref:o,ref:null,topic:c,event:l,payload:d}},decodeReply(s,e,t){let a=e.getUint8(1),i=e.getUint8(2),r=e.getUint8(3),n=e.getUint8(4),o=this.HEADER_LENGTH+this.META_LENGTH,c=t.decode(s.slice(o,o+a));o=o+a;let l=t.decode(s.slice(o,o+i));o=o+i;let d=t.decode(s.slice(o,o+r));o=o+r;let u=t.decode(s.slice(o,o+n));o=o+n;let m=s.slice(o,s.byteLength),p={status:u,response:m};return{join_ref:c,ref:l,topic:d,event:Ce.reply,payload:p}},decodeBroadcast(s,e,t){let a=e.getUint8(1),i=e.getUint8(2),r=this.HEADER_LENGTH+2,n=t.decode(s.slice(r,r+a));r=r+a;let o=t.decode(s.slice(r,r+i));r=r+i;let c=s.slice(r,s.byteLength);return{join_ref:null,ref:null,topic:n,event:o,payload:c}}},ao=class{constructor(s,e={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=e.timeout||Yn,this.transport=e.transport||Le.WebSocket||ct,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=e.longPollFallbackMs,this.fallbackTimer=null;let t=null;try{t=Le&&Le.sessionStorage}catch{}this.sessionStore=e.sessionStorage||t,this.establishedConnections=0,this.defaultEncoder=as.encode.bind(as),this.defaultDecoder=as.decode.bind(as),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=e.binaryType||"arraybuffer",this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport!==ct?(this.encode=e.encode||this.defaultEncoder,this.decode=e.decode||this.defaultDecoder):(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder);let a=null;gt&&gt.addEventListener&&(gt.addEventListener("pagehide",i=>{this.conn&&(this.disconnect(),a=this.connectClock)}),gt.addEventListener("pageshow",i=>{a===this.connectClock&&(a=null,this.connect())}),gt.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=e.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=e.autoSendHeartbeat??!0,this.heartbeatCallback=e.heartbeatCallback??(()=>{}),this.rejoinAfterMs=i=>e.rejoinAfterMs?e.rejoinAfterMs(i):[1e3,2e3,5e3][i-1]||1e4,this.reconnectAfterMs=i=>e.reconnectAfterMs?e.reconnectAfterMs(i):[10,50,100,150,200,250,500,1e3,2e3][i-1]||5e3,this.logger=e.logger||null,!this.logger&&e.debug&&(this.logger=(i,r,n)=>{console.log(`${i}: ${r}`,n)}),this.longpollerTimeout=e.longpollerTimeout||2e4,this.params=wt(e.params||{}),this.endPoint=`${s}/${na.websocket}`,this.vsn=e.vsn||Jn,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new xr(()=>{if(this.pageHidden){this.log("Not reconnecting as page is hidden!"),this.teardown();return}this.teardown(async()=>{e.beforeReconnect&&await e.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=e.authToken&&wt(e.authToken)}getLongPollTransport(){return ct}replaceTransport(s){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&(this.conn.close(),this.conn=null),this.transport=s}protocol(){return location.protocol.match(/^https/)?"wss":"ws"}endPointURL(){let s=vs.appendParams(vs.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return s.charAt(0)!=="/"?s:s.charAt(1)==="/"?`${this.protocol()}:${s}`:`${this.protocol()}://${location.host}${s}`}disconnect(s,e,t){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,s&&s()},e,t)}connect(s){s&&(console&&console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"),this.params=wt(s)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==ct?this.connectWithFallback(ct,this.longPollFallbackMs):this.transportConnect())}log(s,e,t){this.logger&&this.logger(s,e,t)}hasLogger(){return this.logger!==null}onOpen(s){let e=this.makeRef();return this.stateChangeCallbacks.open.push([e,s]),e}onClose(s){let e=this.makeRef();return this.stateChangeCallbacks.close.push([e,s]),e}onError(s){let e=this.makeRef();return this.stateChangeCallbacks.error.push([e,s]),e}onMessage(s){let e=this.makeRef();return this.stateChangeCallbacks.message.push([e,s]),e}onHeartbeat(s){this.heartbeatCallback=s}ping(s){if(!this.isConnected())return!1;let e=this.makeRef(),t=Date.now();this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:e});let a=this.onMessage(i=>{i.ref===e&&(this.off([a]),s(Date.now()-t))});return!0}transportName(s){switch(s){case ct:return"LongPoll";default:return s.name}}transportConnect(){this.connectClock++,this.closeWasClean=!1;let s;this.authToken&&(s=["phoenix",`${oa}${btoa(this.authToken()).replace(/=/g,"")}`]),this.conn=new this.transport(this.endPointURL(),s),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(s){return this.sessionStore&&this.sessionStore.getItem(s)}storeSession(s,e){this.sessionStore&&this.sessionStore.setItem(s,e)}connectWithFallback(s,e=2500){clearTimeout(this.fallbackTimer);let t=!1,a=!0,i,r,n=this.transportName(s),o=c=>{this.log("transport",`falling back to ${n}...`,c),this.off([i,r]),a=!1,this.replaceTransport(s),this.transportConnect()};if(this.getSession(`phx:fallback:${n}`))return o("memorized");this.fallbackTimer=setTimeout(o,e),r=this.onError(c=>{this.log("transport","error",c),a&&!t&&(clearTimeout(this.fallbackTimer),o(c))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(t=!0,!a){let c=this.transportName(s);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${c}`,"true"),this.log("transport",`established ${c} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(o,e),this.ping(c=>{this.log("transport","connected to primary after",c),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log("transport",`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks("open")}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(s){this.log("error","error in heartbeat callback",s)}this.triggerChanError(new Error("heartbeat timeout")),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),Qn,"heartbeat timeout")}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(s,e,t){if(!this.conn)return s&&s();const a=this.conn;this.waitForBufferDone(a,()=>{e?a.close(e,t||""):a.close(),this.waitForSocketClosed(a,()=>{this.conn===a&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),s&&s()})})}waitForBufferDone(s,e,t=1){if(t===5||!s.bufferedAmount){e();return}setTimeout(()=>{this.waitForBufferDone(s,e,t+1)},150*t)}waitForSocketClosed(s,e,t=1){if(t===5||s.readyState===Re.closed){e();return}setTimeout(()=>{this.waitForSocketClosed(s,e,t+1)},150*t)}onConnClose(s){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log("transport","close",s),this.triggerChanError(s),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks("close",s)}onConnError(s){this.hasLogger()&&this.log("transport","error",s);let e=this.transport,t=this.establishedConnections;this.triggerStateCallbacks("error",s,e,t),(e===this.transport||t>0)&&this.triggerChanError(s)}triggerChanError(s){this.channels.forEach(e=>{e.isErrored()||e.isLeaving()||e.isClosed()||e.trigger(Ce.error,s)})}connectionState(){switch(this.conn&&this.conn.readyState){case Re.connecting:return"connecting";case Re.open:return"open";case Re.closing:return"closing";default:return"closed"}}isConnected(){return this.connectionState()==="open"}remove(s){this.off(s.stateChangeRefs),this.channels=this.channels.filter(e=>e!==s)}off(s){for(let e in this.stateChangeCallbacks)this.stateChangeCallbacks[e]=this.stateChangeCallbacks[e].filter(([t])=>s.indexOf(t)===-1)}channel(s,e={}){let t=new eo(s,e,this);return this.channels.push(t),t}push(s){if(this.hasLogger()){let{topic:e,event:t,payload:a,ref:i,join_ref:r}=s;this.log("push",`${e} ${t} (${r}, ${i})`,a)}this.isConnected()?this.encode(s,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(s,e=>this.conn.send(e)))}makeRef(){let s=this.ref+1;return s===this.ref?this.ref=0:this.ref=s,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(s){this.log("error","error in heartbeat callback",s)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(s){this.log("error","error in heartbeat callback",s)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(s=>s()),this.sendBuffer=[])}onConnMessage(s){this.decode(s.data,e=>{let{topic:t,event:a,payload:i,ref:r,join_ref:n}=e;if(r&&r===this.pendingHeartbeatRef){const o=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(i.status==="ok"?"ok":"error",o)}catch(c){this.log("error","error in heartbeat callback",c)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log("receive",`${i.status||""} ${t} ${a} ${r&&"("+r+")"||""}`.trim(),i);for(let o=0;o<this.channels.length;o++){const c=this.channels[o];c.isMember(t,a,i,n)&&c.trigger(a,i,r,n)}this.triggerStateCallbacks("message",e)})}triggerStateCallbacks(s,...e){try{this.stateChangeCallbacks[s].forEach(([t,a])=>{try{a(...e)}catch(i){this.log("error",`error in ${s} callback`,i)}})}catch(t){this.log("error",`error triggering ${s} callbacks`,t)}}leaveOpenTopic(s){let e=this.channels.find(t=>t.topic===s&&(t.isJoined()||t.isJoining()));e&&(this.hasLogger()&&this.log("transport",`leaving duplicate topic "${s}"`),e.leave())}};class Bt{constructor(e,t){const a=ro(t);this.presence=new so(e.getChannel(),a),this.presence.onJoin((i,r,n)=>{const o=Bt.onJoinPayload(i,r,n);e.getChannel().trigger("presence",o)}),this.presence.onLeave((i,r,n)=>{const o=Bt.onLeavePayload(i,r,n);e.getChannel().trigger("presence",o)}),this.presence.onSync(()=>{e.getChannel().trigger("presence",{event:"sync"})})}get state(){return Bt.transformState(this.presence.state)}static transformState(e){return e=io(e),Object.getOwnPropertyNames(e).reduce((t,a)=>{const i=e[a];return t[a]=us(i),t},{})}static onJoinPayload(e,t,a){const i=Ja(t),r=us(a);return{event:"join",key:e,currentPresences:i,newPresences:r}}static onLeavePayload(e,t,a){const i=Ja(t),r=us(a);return{event:"leave",key:e,currentPresences:i,leftPresences:r}}}function us(s){return s.metas.map(e=>{const t=Object.getOwnPropertyDescriptors(e),a=Object.defineProperties({},t);return a.presence_ref=a.phx_ref,delete a.phx_ref,delete a.phx_ref_prev,a})}function io(s){return JSON.parse(JSON.stringify(s))}function ro(s){return s?.events&&{events:s.events}}function Ja(s){return s?.metas?us(s):[]}var Ya;(function(s){s.SYNC="sync",s.JOIN="join",s.LEAVE="leave"})(Ya||(Ya={}));class no{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new Bt(this.channel.channelAdapter,t)}}function oo(s){if(s instanceof Error)return s;if(typeof s=="string")return new Error(s);if(s&&typeof s=="object"){const e=s;if(typeof e.code=="number"){const t=typeof e.reason=="string"&&e.reason?` (${e.reason})`:"";return new Error(`socket closed: ${e.code}${t}`,{cause:s})}return new Error("channel error: transport failure",{cause:s})}return new Error("channel error: connection lost")}class lo{constructor(e,t,a){const i=co(a);this.channel=e.getSocket().channel(t,i),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,a){let i;try{i=this.channel.push(e,t,a)}catch{throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>Bn){const r=this.channel.pushBuffer.shift();r.cancelTimeout(),this.socket.log("channel",`discarded push due to buffer overflow: ${r.event}`,r.payload())}return i}updateJoinPayload(e){const t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===Me.joined}isJoined(){return this.state===Me.joined}isJoining(){return this.state===Me.joining}isClosed(){return this.state===Me.closed}isLeaving(){return this.state===Me.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}}function co(s){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},s.config)}}const uo=/[,()"\\]/,ho=s=>uo.test(s)||s!==s.trim(),po=s=>`"${s.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`,Qa=s=>{const e=s===null?"null":String(s);return ho(e)?po(e):e},mo=s=>s===null?"null":String(s),fo=(s,e)=>{if(s==="in"){const t=Array.isArray(e)?e:[e];if(t.length===0)throw new Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(t)).map(i=>Qa(i)).join(",")})`}return s==="is"?`is.${mo(e)}`:`${s}.${Qa(e)}`};class go{constructor(){this.filters=[]}add(e,t,a,i=!1){const r=i?"not.":"";return this.filters.push(`${e}=${r}${fo(t,a)}`),this}eq(e,t){return this.add(e,"eq",t)}neq(e,t){return this.add(e,"neq",t)}gt(e,t){return this.add(e,"gt",t)}gte(e,t){return this.add(e,"gte",t)}lt(e,t){return this.add(e,"lt",t)}lte(e,t){return this.add(e,"lte",t)}in(e,t){return this.add(e,"in",t)}like(e,t){return this.add(e,"like",t)}ilike(e,t){return this.add(e,"ilike",t)}match(e,t){return this.add(e,"match",t)}imatch(e,t){return this.add(e,"imatch",t)}is(e,t){return this.add(e,"is",t)}isDistinct(e,t){return this.add(e,"isdistinct",t)}not(e,t,a){return this.add(e,t,a,!0)}build(){return this.filters.join(",")}toString(){return this.build()}}var Xa;(function(s){s.ALL="*",s.INSERT="INSERT",s.UPDATE="UPDATE",s.DELETE="DELETE"})(Xa||(Xa={}));var Je;(function(s){s.BROADCAST="broadcast",s.PRESENCE="presence",s.POSTGRES_CHANGES="postgres_changes",s.SYSTEM="system"})(Je||(Je={}));var Pe;(function(s){s.SUBSCRIBED="SUBSCRIBED",s.TIMED_OUT="TIMED_OUT",s.CLOSED="CLOSED",s.CHANNEL_ERROR="CHANNEL_ERROR"})(Pe||(Pe={}));class je{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},a){var i,r;if(this.topic=e,this.params=t,this.socket=a,this.bindings={},this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config),this.channelAdapter=new lo(this.socket.socketAdapter,e,this.params),this.presence=new no(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=$r(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&(!((r=(i=this.params.config)===null||i===void 0?void 0:i.broadcast)===null||r===void 0)&&r.replay))throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,t=this.timeout){var a,i,r,n;if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){const{config:{broadcast:o,presence:c,private:l,postgres_changes_options:d}}=this.params,u=(i=(a=this.bindings.postgres_changes)===null||a===void 0?void 0:a.map(y=>y.filter))!==null&&i!==void 0?i:[],m=!!this.bindings[Je.PRESENCE]&&this.bindings[Je.PRESENCE].length>0||((r=this.params.config.presence)===null||r===void 0?void 0:r.enabled)===!0,p={},f=Object.assign({broadcast:o,presence:Object.assign(Object.assign({},c),{enabled:m}),postgres_changes:u,private:l},d?{postgres_changes_options:d}:{});this.socket.accessTokenValue&&(p.access_token=this.socket.accessTokenValue),this._onError(y=>{e?.(Pe.CHANNEL_ERROR,oo(y))}),this._onClose(()=>e?.(Pe.CLOSED)),this.updateJoinPayload(Object.assign({config:f},p)),this._updateFilterMessage();const g=d?.wait&&u.length>0?Math.max(t,((n=d.timeout)!==null&&n!==void 0?n:Un)+Dn):t;this.channelAdapter.subscribe(g).receive("ok",async({postgres_changes:y})=>{if(this.socket._isManualToken()||this.socket.setAuth(),y===void 0){e?.(Pe.SUBSCRIBED);return}this._updatePostgresBindings(y,e)}).receive("error",y=>{this.state=Me.errored;const b=Object.values(y).join(", ")||"error";e?.(Pe.CHANNEL_ERROR,new Error(b,{cause:y}))}).receive("timeout",()=>{e?.(Pe.TIMED_OUT)})}return this}_updatePostgresBindings(e,t){var a;const i=this.bindings.postgres_changes,r=(a=i?.length)!==null&&a!==void 0?a:0,n=[];for(let o=0;o<r;o++){const c=i[o],{filter:{event:l,schema:d,table:u,filter:m}}=c,p=e&&e[o];if(p&&p.event===l&&je.isFilterValueEqual(p.schema,d)&&je.isFilterValueEqual(p.table,u)&&je.isFilterValueEqual(p.filter,m))n.push(Object.assign(Object.assign({},c),{id:p.id}));else{this.unsubscribe(),this.state=Me.errored,t?.(Pe.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=n,this.state!=Me.errored&&t&&t(Pe.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,a){const i=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),r=e===Je.PRESENCE||e===Je.POSTGRES_CHANGES;if(i&&r)throw this.socket.log("channel",`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,t,a)}async httpSend(e,t,a={}){var i;if(t==null)return Promise.reject(new Error("Payload is required for httpSend()"));const r=t instanceof ArrayBuffer||ArrayBuffer.isView(t),n={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":r?"application/octet-stream":"application/json"};this.socket.accessTokenValue&&(n.Authorization=`Bearer ${this.socket.accessTokenValue}`);const o=new URL(this.broadcastEndpointURL);if(o.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&o.searchParams.set("private","true"),a.persist){if(!this.private)return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));const u=typeof a.persist=="object"?a.persist.ttl:void 0;u===void 0?o.searchParams.set("persist","true"):o.searchParams.set("persist[ttl]",String(u))}const c={method:"POST",headers:n,body:r?t:JSON.stringify(t)},l=await this._fetchWithTimeout(o.toString(),c,(i=a.timeout)!==null&&i!==void 0?i:this.timeout);if(l.status===202)return{success:!0};if(l.status===404)return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));let d=l.statusText;try{const u=await l.json();d=u.error||u.message||d}catch{}return Promise.reject(new Error(d))}async send(e,t={}){var a,i;if(e.type==="broadcast"&&e.persist&&(!this.private||this.socket.vsn===br)){const r=this.private?"Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.":"Realtime send() cannot store a message on a public channel.";return this.socket.hasLogger()?this.socket.log("channel",r):console.error(r),"error"}if(!this.channelAdapter.canPush()&&e.type==="broadcast"){const r="Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";this.socket.hasLogger()?this.socket.log("channel",r):console.warn(r);const{event:n,payload:o}=e;if(e.persist){const d="Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";return this.socket.hasLogger()?this.socket.log("channel",d):console.error(d),"error"}const c={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"};this.socket.accessTokenValue&&(c.Authorization=`Bearer ${this.socket.accessTokenValue}`);const l={method:"POST",headers:c,body:JSON.stringify({messages:[{topic:this.subTopic,event:n,payload:o,private:this.private}]})};try{const d=await this._fetchWithTimeout(this.broadcastEndpointURL,l,(a=t.timeout)!==null&&a!==void 0?a:this.timeout);return await((i=d.body)===null||i===void 0?void 0:i.cancel()),d.ok?"ok":"error"}catch(d){return d instanceof Error&&d.name==="AbortError"?"timed out":"error"}}else return new Promise(r=>{var n,o,c;const l=this.channelAdapter.push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((c=(o=(n=this.params)===null||n===void 0?void 0:n.config)===null||o===void 0?void 0:o.broadcast)===null||c===void 0)&&c.ack)&&r("ok"),l.receive("ok",()=>r("ok")),l.receive("error",d=>r(e.persist&&typeof d?.error=="string"?d.error:"error")),l.receive("timeout",()=>r("timed out"))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive("ok",()=>t("ok")).receive("timeout",()=>t("timed out")).receive("error",()=>t("error"))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,a){const i=new AbortController,r=setTimeout(()=>i.abort(),a),n=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:i.signal}));return clearTimeout(r),n}_on(e,t,a){var i;const r=e.toLocaleLowerCase(),n=t?.filter;if((n instanceof go||typeof n=="object"&&n!==null&&typeof n.build=="function")&&(t=Object.assign(Object.assign({},t),{filter:n.build()})),r===Je.POSTGRES_CHANGES&&((i=this.bindings[r])===null||i===void 0?void 0:i.find(d=>je.isSamePostgresFilter(d.filter,t))))return this.socket.log("error",`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,t),this;const o=this.channelAdapter.on(e,a),c={type:r,filter:t,callback:a,ref:o};return this.bindings[r]?this.bindings[r].push(c):this.bindings[r]=[c],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,a)=>{var i,r,n,o,c,l,d;const u=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(u,a))return!1;const m=(i=this.bindings[u])===null||i===void 0?void 0:i.find(p=>p.ref===e.ref);if(!m)return!0;if(["broadcast","presence","postgres_changes"].includes(u))if("id"in m){const p=m.id,f=(r=m.filter)===null||r===void 0?void 0:r.event;return p&&((n=t.ids)===null||n===void 0?void 0:n.includes(p))&&(f==="*"||f?.toLocaleLowerCase()===((o=t.data)===null||o===void 0?void 0:o.type.toLocaleLowerCase()))}else{const p=(l=(c=m?.filter)===null||c===void 0?void 0:c.event)===null||l===void 0?void 0:l.toLocaleLowerCase();return p==="*"||p===((d=t?.event)===null||d===void 0?void 0:d.toLocaleLowerCase())}else return m.type.toLocaleLowerCase()===u})}_notThisChannelEvent(e,t){const{close:a,error:i,leave:r,join:n}=wr;return t&&[a,i,r,n].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,a)=>{if(typeof t=="object"&&"ids"in t){const i=t.data,{schema:r,table:n,commit_timestamp:o,type:c,errors:l}=i;return Object.assign(Object.assign({},{schema:r,table:n,commit_timestamp:o,eventType:c,new:{},old:{},errors:l}),this._getPayloadRecords(i))}return t})}copyBindings(e){if(this.joinedOnce)throw new Error("cannot copy bindings into joined channel");for(const t in e.bindings)for(const a of e.bindings[t])this._on(a.type,a.filter,a.callback)}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}static isSamePostgresFilter(e,t){var a,i,r,n;const o=(i=(a=e?.select)===null||a===void 0?void 0:a.join())!==null&&i!==void 0?i:void 0,c=(n=(r=t?.select)===null||r===void 0?void 0:r.join())!==null&&n!==void 0?n:void 0;return e?.event===t?.event&&je.isFilterValueEqual(e?.schema,t?.schema)&&je.isFilterValueEqual(e?.table,t?.table)&&je.isFilterValueEqual(e?.filter,t?.filter)&&o===c}_getPayloadRecords(e){const t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=Ga(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=Ga(e.columns,e.old_record)),t}}class vo{constructor(e,t){this.socket=new ao(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,a,i=1e4){return new Promise(r=>{setTimeout(()=>r("timeout"),i),this.socket.disconnect(()=>{e(),r("ok")},t,a)})}push(e){this.socket.push(e)}log(e,t,a){this.socket.log(e,t,a)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==ia.connecting}isDisconnecting(){return this.socket.connectionState()==ia.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}}const Za={HEARTBEAT_INTERVAL:25e3},_o=[1e3,2e3,5e3,1e4],bo=1e4;function yo(){const s=new Map;return{get length(){return s.size},clear(){s.clear()},getItem(e){return s.has(e)?s.get(e):null},key(e){var t;return(t=Array.from(s.keys())[e])!==null&&t!==void 0?t:null},removeItem(e){s.delete(e)},setItem(e,t){s.set(e,String(t))}}}function wo(){try{if(typeof globalThis<"u"&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return yo()}const ko=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;class $o{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){var a;if(this.channels=new Array,this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint="",this.headers={},this.params={},this.ref=0,this.serializer=new Ht,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=r=>r?(...n)=>r(...n):(...n)=>fetch(...n),!(!((a=t?.params)===null||a===void 0)&&a.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=t.params.apikey;const i=this._initializeOptions(t);this.socketAdapter=new vo(e,i),this.httpEndpoint=$r(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely("connect"),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){const t=e.message;throw new Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this._cancelPendingDisconnect(),this.isDisconnecting()?"ok":await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return t==="ok"&&e.teardown(),t}async removeAllChannels(){const e=this.channels.map(async a=>{const i=await a.unsubscribe();return a.teardown(),i}),t=await Promise.all(e);return await this.disconnect(),t}log(e,t,a){this.socketAdapter.log(e,t,a)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||ia.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){const a=`realtime:${e}`,i=this.getChannels().find(r=>r.topic===a);if(i)return i;{const r=new je(`realtime:${e}`,t,this);return this._cancelPendingDisconnect(),this.channels.push(r),r}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){const t=++this._authGeneration,a=this._performAuth(e,t);t===this._authGeneration&&(this._authPromise=a);try{await a}finally{this._authPromise===a&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic),this.channels.length===0&&(this.log("transport","no channels remaining, scheduling disconnect"),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log("transport","disconnecting immediately - no channels"),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log("transport","deferred disconnect fired - no channels, disconnecting"),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log("transport",`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log("transport","pending disconnect cancelled - channel activity detected"),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,t){let a,i=!1;if(e)a=e,i=!0;else if(this.accessToken)try{a=await this.accessToken()}catch(r){this.log("error","Error fetching access token from callback",r),a=this.accessTokenValue}else a=this.accessTokenValue;t===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:i&&(this._manuallySetToken=!0),this.accessTokenValue!=a&&(this.accessTokenValue=a,this.channels.forEach(r=>{const n={access_token:a,version:qn};r.updateJoinPayload(n),r.joinedOnce&&r.channelAdapter.isJoined()&&r.channelAdapter.push(wr.access_token,{access_token:a})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this._isManualToken()||this.setAuth().catch(t=>{this.log("error",`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(t=>{this.log("error","error waiting for auth on connect",t)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,a)=>{t!=="disconnected"&&(t=="sent"&&this._setAuthSafely(),e&&e(t,a))}}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");const e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&(this.log("worker","terminating worker"),this.workerRef.terminate(),this.workerRef=void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{const a=new Blob([ko],{type:"application/javascript"});t=URL.createObjectURL(a)}return t}_initializeOptions(e){var t,a,i,r,n,o,c,l,d,u,m,p;this.worker=(t=e?.worker)!==null&&t!==void 0?t:!1,this.accessToken=(a=e?.accessToken)!==null&&a!==void 0?a:null;const f={};f.timeout=(i=e?.timeout)!==null&&i!==void 0?i:Mn,f.heartbeatIntervalMs=(r=e?.heartbeatIntervalMs)!==null&&r!==void 0?r:Za.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=(n=e?.disconnectOnEmptyChannelsAfterMs)!==null&&n!==void 0?n:2*((o=e?.heartbeatIntervalMs)!==null&&o!==void 0?o:Za.HEARTBEAT_INTERVAL),f.transport=(c=e?.transport)!==null&&c!==void 0?c:Pn.getWebSocketConstructor(),f.params=e?.params,f.logger=e?.logger,f.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),f.sessionStorage=(l=e?.sessionStorage)!==null&&l!==void 0?l:wo(),f.reconnectAfterMs=(d=e?.reconnectAfterMs)!==null&&d!==void 0?d:(_=>_o[_-1]||bo);let g,y;const b=(u=e?.vsn)!==null&&u!==void 0?u:Nn;switch(b){case br:g=(_,w)=>w(JSON.stringify(_)),y=(_,w)=>w(JSON.parse(_));break;case yr:g=this.serializer.encode.bind(this.serializer),y=this.serializer.decode.bind(this.serializer);break;default:throw new Error(`Unsupported serializer version: ${b}`)}if(f.vsn=b,f.encode=(m=e?.encode)!==null&&m!==void 0?m:g,f.decode=(p=e?.decode)!==null&&p!==void 0?p:y,f.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,f.params=Object.assign(Object.assign({},f.params),{log_level:this.logLevel})),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e?.workerUrl,f.autoSendHeartbeat=!this.worker}return f}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}}var Wt=class extends Error{constructor(s,e){super(s),this.name="IcebergError",this.status=e.status,this.icebergType=e.icebergType,this.icebergCode=e.icebergCode,this.details=e.details,this.isCommitStateUnknown=e.icebergType==="CommitStateUnknownException"||[500,502,504].includes(e.status)&&e.icebergType?.includes("CommitState")===!0}isNotFound(){return this.status===404}isConflict(){return this.status===409}isAuthenticationTimeout(){return this.status===419}};function xo(s,e,t){const a=new URL(e,s);if(t)for(const[i,r]of Object.entries(t))r!==void 0&&a.searchParams.set(i,r);return a.toString()}async function So(s){return!s||s.type==="none"?{}:s.type==="bearer"?{Authorization:`Bearer ${s.token}`}:s.type==="header"?{[s.name]:s.value}:s.type==="custom"?await s.getHeaders():{}}function Eo(s){const e=s.fetchImpl??globalThis.fetch;return{async request({method:t,path:a,query:i,body:r,headers:n}){const o=xo(s.baseUrl,a,i),c=await So(s.auth),l=await e(o,{method:t,headers:{...r?{"Content-Type":"application/json"}:{},...c,...n},body:r?JSON.stringify(r):void 0}),d=await l.text(),u=(l.headers.get("content-type")||"").includes("application/json"),m=u&&d?JSON.parse(d):d;if(!l.ok){const p=u?m:void 0,f=p?.error;throw new Wt(f?.message??`Request failed with status ${l.status}`,{status:l.status,icebergType:f?.type,icebergCode:f?.code,details:p})}return{status:l.status,headers:l.headers,data:m}}}}function is(s){return s.join("")}var To=class{constructor(s,e=""){this.client=s,this.prefix=e}async listNamespaces(s){const e=s?{parent:is(s.namespace)}:void 0;return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces`,query:e})).data.namespaces.map(a=>({namespace:a}))}async createNamespace(s,e){const t={namespace:s.namespace,properties:e?.properties};return(await this.client.request({method:"POST",path:`${this.prefix}/namespaces`,body:t})).data}async dropNamespace(s){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${is(s.namespace)}`})}async loadNamespaceMetadata(s){return{properties:(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${is(s.namespace)}`})).data.properties}}async namespaceExists(s){try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${is(s.namespace)}`}),!0}catch(e){if(e instanceof Wt&&e.status===404)return!1;throw e}}async createNamespaceIfNotExists(s,e){try{return await this.createNamespace(s,e)}catch(t){if(t instanceof Wt&&t.status===409)return;throw t}}};function dt(s){return s.join("")}var Ao=class{constructor(s,e="",t){this.client=s,this.prefix=e,this.accessDelegation=t}async listTables(s){return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${dt(s.namespace)}/tables`})).data.identifiers}async createTable(s,e){const t={};return this.accessDelegation&&(t["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${dt(s.namespace)}/tables`,body:e,headers:t})).data.metadata}async updateTable(s,e){const t=await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${dt(s.namespace)}/tables/${s.name}`,body:e});return{"metadata-location":t.data["metadata-location"],metadata:t.data.metadata}}async dropTable(s,e){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${dt(s.namespace)}/tables/${s.name}`,query:{purgeRequested:String(e?.purge??!1)}})}async loadTable(s){const e={};return this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${dt(s.namespace)}/tables/${s.name}`,headers:e})).data.metadata}async tableExists(s){const e={};this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation);try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${dt(s.namespace)}/tables/${s.name}`,headers:e}),!0}catch(t){if(t instanceof Wt&&t.status===404)return!1;throw t}}async createTableIfNotExists(s,e){try{return await this.createTable(s,e)}catch(t){if(t instanceof Wt&&t.status===409)return await this.loadTable({namespace:s.namespace,name:e.name});throw t}}},Lo=class{constructor(s){let e="v1";s.catalogName&&(e+=`/${s.catalogName}`);const t=s.baseUrl.endsWith("/")?s.baseUrl:`${s.baseUrl}/`;this.client=Eo({baseUrl:t,auth:s.auth,fetchImpl:s.fetch}),this.accessDelegation=s.accessDelegation?.join(","),this.namespaceOps=new To(this.client,e),this.tableOps=new Ao(this.client,e,this.accessDelegation)}async listNamespaces(s){return this.namespaceOps.listNamespaces(s)}async createNamespace(s,e){return this.namespaceOps.createNamespace(s,e)}async dropNamespace(s){await this.namespaceOps.dropNamespace(s)}async loadNamespaceMetadata(s){return this.namespaceOps.loadNamespaceMetadata(s)}async listTables(s){return this.tableOps.listTables(s)}async createTable(s,e){return this.tableOps.createTable(s,e)}async updateTable(s,e){return this.tableOps.updateTable(s,e)}async dropTable(s,e){await this.tableOps.dropTable(s,e)}async loadTable(s){return this.tableOps.loadTable(s)}async namespaceExists(s){return this.namespaceOps.namespaceExists(s)}async tableExists(s){return this.tableOps.tableExists(s)}async createNamespaceIfNotExists(s,e){return this.namespaceOps.createNamespaceIfNotExists(s,e)}async createTableIfNotExists(s,e){return this.tableOps.createTableIfNotExists(s,e)}};function Kt(s){"@babel/helpers - typeof";return Kt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Kt(s)}function Ro(s,e){if(Kt(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var a=t.call(s,e);if(Kt(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function Io(s){var e=Ro(s,"string");return Kt(e)=="symbol"?e:e+""}function Oo(s,e,t){return(e=Io(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function ei(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(s);e&&(a=a.filter(function(i){return Object.getOwnPropertyDescriptor(s,i).enumerable})),t.push.apply(t,a)}return t}function D(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?ei(Object(t),!0).forEach(function(a){Oo(s,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):ei(Object(t)).forEach(function(a){Object.defineProperty(s,a,Object.getOwnPropertyDescriptor(t,a))})}return s}var Zt=class extends Error{constructor(s,e="storage",t,a){super(s),this.__isStorageError=!0,this.namespace=e,this.name=e==="vectors"?"StorageVectorsError":"StorageError",this.status=t,this.statusCode=a}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}};function wa(s){return typeof s=="object"&&s!==null&&"__isStorageError"in s}var la=class extends Zt{constructor(s,e,t,a="storage",i){super(s,a,e,t),this.name=a==="vectors"?"StorageVectorsApiError":"StorageApiError",this.status=e,this.statusCode=t,this.code=i}toJSON(){return D(D({},super.toJSON()),{},{code:this.code})}},Co=class extends Zt{constructor(s,e,t="storage"){super(s,t),this.name=t==="vectors"?"StorageVectorsUnknownError":"StorageUnknownError",this.originalError=e}};function _s(s,e,t){const a=D({},s),i=e.toLowerCase();for(const r of Object.keys(a))r.toLowerCase()===i&&delete a[r];return a[i]=t,a}function Po(s){const e={};for(const[t,a]of Object.entries(s))e[t.toLowerCase()]=a;return e}const jo=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),qo=s=>{if(typeof s!="object"||s===null)return!1;const e=Object.getPrototypeOf(s);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in s)&&!(Symbol.iterator in s)},ca=s=>{if(Array.isArray(s))return s.map(t=>ca(t));if(typeof s=="function"||s!==Object(s))return s;const e={};return Object.entries(s).forEach(([t,a])=>{const i=t.replace(/([-_][a-z])/gi,r=>r.toUpperCase().replace(/[-_]/g,""));e[i]=ca(a)}),e},No=s=>!s||typeof s!="string"||s.length===0||s.length>100||s.trim()!==s||s.includes("/")||s.includes("\\")?!1:/^[\w!.\*'() &$@=;:+,?-]+$/.test(s),bs=s=>s.split("/").map(encodeURIComponent).join("/"),ti=s=>{if(typeof s=="object"&&s!==null){const e=s;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error;if(typeof e.error=="object"&&e.error!==null){const t=e.error;if(typeof t.message=="string")return t.message}}return JSON.stringify(s)},Mo=async(s,e,t,a)=>{if(s!==null&&typeof s=="object"&&"json"in s&&typeof s.json=="function"){const i=s;let r=parseInt(String(i.status),10);Number.isFinite(r)||(r=500),i.json().then(n=>{const o=n?.statusCode||n?.code||r+"";e(new la(ti(n),r,o,a,n?.code))}).catch(()=>{const n=r+"";e(new la(i.statusText||`HTTP ${r} error`,r,n,a))})}else e(new Co(ti(s),s,a))},Uo=(s,e,t,a)=>{const i={method:s,headers:e?.headers||{}};if(s==="GET"||s==="HEAD"||!a)return D(D({},i),t);if(qo(a)){var r;const n=e?.headers||{};let o;for(const[c,l]of Object.entries(n))c.toLowerCase()==="content-type"&&(o=l);i.headers=_s(n,"Content-Type",(r=o)!==null&&r!==void 0?r:"application/json"),i.body=JSON.stringify(a)}else i.body=a;return e?.duplex&&(i.duplex=e.duplex),D(D({},i),t)};async function Rt(s,e,t,a,i,r,n){return new Promise((o,c)=>{s(t,Uo(e,a,i,r)).then(l=>{if(!l.ok)throw l;if(a?.noResolveJson)return l;if(n==="vectors"){const d=l.headers.get("content-type");if(l.headers.get("content-length")==="0"||l.status===204)return{};if(!d||!d.includes("application/json"))return{}}return l.json()}).then(l=>o(l)).catch(l=>Mo(l,c,a,n))})}function Sr(s="storage"){return{get:async(e,t,a,i)=>Rt(e,"GET",t,a,i,void 0,s),post:async(e,t,a,i,r)=>Rt(e,"POST",t,i,r,a,s),put:async(e,t,a,i,r)=>Rt(e,"PUT",t,i,r,a,s),head:async(e,t,a,i)=>Rt(e,"HEAD",t,D(D({},a),{},{noResolveJson:!0}),i,void 0,s),remove:async(e,t,a,i,r)=>Rt(e,"DELETE",t,i,r,a,s)}}const Do=Sr("storage"),{get:kt,post:Te,put:ys,remove:$t}=Do,be=Sr("vectors");var At=class{constructor(s,e={},t,a="storage"){this.shouldThrowOnError=!1,this.url=s,this.headers=Po(e),this.fetch=jo(t),this.namespace=a}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(s,e){return this.headers=_s(this.headers,s,e),this}async handleOperation(s){var e=this;try{return{data:await s(),error:null}}catch(t){if(e.shouldThrowOnError)throw t;if(wa(t))return{data:null,error:t};throw t}}};let Er;Er=Symbol.toStringTag;var Bo=class{constructor(s,e){this.downloadFn=s,this.shouldThrowOnError=e,this[Er]="StreamDownloadBuilder",this.promise=null}then(s,e){return this.getPromise().then(s,e)}catch(s){return this.getPromise().catch(s)}finally(s){return this.getPromise().finally(s)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var s=this;try{return{data:(await s.downloadFn()).body,error:null}}catch(e){if(s.shouldThrowOnError)throw e;if(wa(e))return{data:null,error:e};throw e}}};let Tr;Tr=Symbol.toStringTag;var zo=class{constructor(s,e){this.downloadFn=s,this.shouldThrowOnError=e,this[Tr]="BlobDownloadBuilder",this.promise=null}asStream(){return new Bo(this.downloadFn,this.shouldThrowOnError)}then(s,e){return this.getPromise().then(s,e)}catch(s){return this.getPromise().catch(s)}finally(s){return this.getPromise().finally(s)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var s=this;try{return{data:await(await s.downloadFn()).blob(),error:null}}catch(e){if(s.shouldThrowOnError)throw e;if(wa(e))return{data:null,error:e};throw e}}};function si(s,e){const t=new URL(s),a=e.pathname.endsWith("/")?e.pathname:`${e.pathname}/`;if(t.origin!==e.origin||!t.pathname.startsWith(a))throw new Zt("Object path escapes the intended bucket endpoint");return t.href}const Bs={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},Fo={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};function ai(s){const e=Object.fromEntries(Object.entries(s??{}).filter(([,t])=>t!==void 0));return D(D({},Fo),e)}var Ho=class extends At{constructor(s,e={},t,a){super(s,e,a,"storage"),this.bucketId=t}async uploadOrUpdate(s,e,t,a){var i=this;return i.handleOperation(async()=>{let r;const n=ai(a);let o=D(D({},i.headers),s==="POST"&&{"x-upsert":String(n.upsert)});const c=n.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?r=i.prepareUploadFormData(t,n):(r=t,o["cache-control"]=`max-age=${n.cacheControl}`,o["content-type"]=n.contentType,n.contentEncoding&&(o["content-encoding"]=n.contentEncoding),c&&(o["x-metadata"]=i.toBase64(i.encodeMetadata(c))),(typeof ReadableStream<"u"&&r instanceof ReadableStream||r&&typeof r=="object"&&"pipe"in r&&typeof r.pipe=="function")&&!n.duplex&&(n.duplex="half")),a?.headers)for(const[u,m]of Object.entries(a.headers))o=_s(o,u,m);const l=i._removeEmptyFolders(e),d=await(s=="PUT"?ys:Te)(i.fetch,i._getRequestUrl("object",l),r,D({headers:o},n?.duplex?{duplex:n.duplex}:{}));return{path:l,id:d.Id,fullPath:d.Key}})}async upload(s,e,t){return this.uploadOrUpdate("POST",s,e,t)}async uploadToSignedUrl(s,e,t,a){var i=this;const r=i._removeEmptyFolders(s);return i.handleOperation(async()=>{const n=new URL(i._getRequestUrl("object/upload/sign",r));n.searchParams.set("token",e);let o;const c=ai(a);let l=D(D({},i.headers),{"x-upsert":String(c.upsert)});const d=c.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?o=i.prepareUploadFormData(t,c):(o=t,l["cache-control"]=`max-age=${c.cacheControl}`,l["content-type"]=c.contentType,c.contentEncoding&&(l["content-encoding"]=c.contentEncoding),d&&(l["x-metadata"]=i.toBase64(i.encodeMetadata(d))),(typeof ReadableStream<"u"&&o instanceof ReadableStream||o&&typeof o=="object"&&"pipe"in o&&typeof o.pipe=="function")&&!c.duplex&&(c.duplex="half")),a?.headers)for(const[u,m]of Object.entries(a.headers))l=_s(l,u,m);return{path:r,fullPath:(await ys(i.fetch,n.toString(),o,D({headers:l},c?.duplex?{duplex:c.duplex}:{}))).Key}})}async createSignedUploadUrl(s,e){var t=this;return t.handleOperation(async()=>{const a=D({},t.headers);e?.upsert&&(a["x-upsert"]="true");const i=await Te(t.fetch,t._getRequestUrl("object/upload/sign",s),{},{headers:a}),r=new URL(t.url+i.url),n=r.searchParams.get("token");if(!n)throw new Zt("No token returned by API");return{signedUrl:r.toString(),path:s,token:n}})}async update(s,e,t){return this.uploadOrUpdate("PUT",s,e,t)}async move(s,e,t){var a=this;return a.handleOperation(async()=>await Te(a.fetch,`${a.url}/object/move`,{bucketId:a.bucketId,sourceKey:s,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId},{headers:a.headers}))}async copy(s,e,t){var a=this;return a.handleOperation(async()=>{const i=t;return{path:(await Te(a.fetch,`${a.url}/object/copy`,{bucketId:a.bucketId,sourceKey:s,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId,copyMetadata:typeof i?.copyMetadata=="boolean"?i.copyMetadata:void 0,metadata:i?.copyMetadata===!1?i.metadata:void 0},{headers:a.headers})).Key}})}async createSignedUrl(s,e,t){var a=this;return a.handleOperation(async()=>{const i=typeof t?.transform=="object"&&t.transform!==null&&Object.keys(t.transform).length>0;let r=await Te(a.fetch,a._getRequestUrl("object/sign",s),D(D({expiresIn:e},i?{transform:t.transform}:{}),t?.versionId!=null?{versionId:t.versionId}:{}),{headers:a.headers});const n=new URLSearchParams;t?.download&&n.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&n.set("cacheNonce",String(t.cacheNonce));const o=n.toString();return{signedUrl:encodeURI(`${a.url}${r.signedURL}${o?`&${o}`:""}`)}})}async createSignedUrls(s,e,t){var a=this;return a.handleOperation(async()=>{const i=await Te(a.fetch,`${a.url}/object/sign/${a.bucketId}`,{expiresIn:e,paths:s},{headers:a.headers}),r=new URLSearchParams;t?.download&&r.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&r.set("cacheNonce",String(t.cacheNonce));const n=r.toString();return i.map(o=>D(D({},o),{},{signedUrl:o.signedURL?encodeURI(`${a.url}${o.signedURL}${n?`&${n}`:""}`):null}))})}download(s,e,t){const a=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image/authenticated":"object",i=new URLSearchParams;e?.transform&&this.applyTransformOptsToQuery(i,e.transform),e?.cacheNonce!=null&&i.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&i.set("versionId",String(e.versionId));const r=i.toString(),n=()=>kt(this.fetch,this._getRequestUrl(a,s,{queryString:r}),{headers:this.headers,noResolveJson:!0},t);return new zo(n,this.shouldThrowOnError)}async info(s,e){var t=this;const a=new URLSearchParams;e?.versionId!=null&&a.set("versionId",String(e.versionId));const i=a.toString();return t.handleOperation(async()=>ca(await kt(t.fetch,t._getRequestUrl("object/info",s,{queryString:i}),{headers:t.headers})))}async exists(s){const{error:e}=await this.info(s);if(!e)return{data:!0,error:null};if(e instanceof la&&(e.code==="NoSuchKey"||e.status===404&&e.code===void 0))return{data:!1,error:e};throw e}getPublicUrl(s,e){const t=this._getFinalPath(s),a=new URLSearchParams;e?.download&&a.set("download",e.download===!0?"":e.download),e?.transform&&this.applyTransformOptsToQuery(a,e.transform),e?.cacheNonce!=null&&a.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&a.set("versionId",String(e.versionId));const i=a.toString(),r=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image":"object";return{data:{publicUrl:encodeURI(`${this.url}/${r}/public/${t}`)+(i?`?${i}`:"")}}}async remove(s){var e=this;return e.handleOperation(async()=>await $t(e.fetch,`${e.url}/object/${e.bucketId}`,{prefixes:s},{headers:e.headers}))}async purgeCache(s,e,t){var a=this;return a.handleOperation(async()=>{const i=new URLSearchParams;e?.transformations&&i.set("transformations","true");const r=i.toString();return await $t(a.fetch,a._getRequestUrl("cdn",s,{encodePath:!0,queryString:r}),{},{headers:a.headers},t)})}async list(s,e,t){var a=this;return a.handleOperation(async()=>{const i=e?.sortBy?D(D({},Bs.sortBy),e.sortBy):Bs.sortBy,r=D(D(D({},Bs),e),{},{sortBy:i,prefix:s||""});return await Te(a.fetch,`${a.url}/object/list/${a.bucketId}`,r,{headers:a.headers},t)})}async listV2(s,e){var t=this;return t.handleOperation(async()=>{const a=D({},s);return await Te(t.fetch,`${t.url}/object/list-v2/${t.bucketId}`,a,{headers:t.headers},e)})}prepareUploadFormData(s,e){const t=new FormData,a=[];s instanceof FormData?s.forEach((i,r)=>{typeof i=="string"?t.append(r,i):a.push([r,i])}):a.push(["",s]),t.has("cacheControl")||t.append("cacheControl",e.cacheControl),e.metadata&&!t.has("metadata")&&t.append("metadata",this.encodeMetadata(e.metadata)),e.contentEncoding&&!t.has("contentEncoding")&&t.append("contentEncoding",e.contentEncoding);for(const[i,r]of a)t.append(i,r);return t}encodeMetadata(s){return JSON.stringify(s)}toBase64(s){return typeof Buffer<"u"?Buffer.from(s).toString("base64"):btoa(s)}_getRequestUrl(s,e,{encodePath:t=!1,queryString:a=""}={}){const i=this._getFinalPath(e),r=t?bs(String(this.bucketId)):this.bucketId,n=`${this.url}/${s}/${t?bs(i):i}${a?`?${a}`:""}`,o=new URL(`${this.url}/${s}/`),c=si(n,o),l=new URL(`${this.url}/${s}/${r}/`);if(l.pathname.startsWith(o.pathname)){const d=l.pathname.slice(o.pathname.length).split("/")[0];d&&(l.pathname=`${o.pathname}${d}/`)}return si(c,l)}_getFinalPath(s){return`${this.bucketId}/${s.replace(/^\/+/,"")}`}_removeEmptyFolders(s){return s.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}applyTransformOptsToQuery(s,e){return e.width&&s.set("width",e.width.toString()),e.height&&s.set("height",e.height.toString()),e.resize&&s.set("resize",e.resize),e.format&&s.set("format",e.format),e.quality&&s.set("quality",e.quality.toString()),s}};const Wo="2.120.0",es={"X-Client-Info":`storage-js/${Wo}`};var Ko=class extends At{constructor(s,e={},t,a){const i=new URL(s);a?.useNewHostname&&/supabase\.(co|in|red)$/.test(i.hostname)&&!i.hostname.includes("storage.supabase.")&&(i.hostname=i.hostname.replace("supabase.","storage.supabase."));const r=i.href.replace(/\/$/,""),n=D(D({},es),e);super(r,n,t,"storage")}async listBuckets(s){var e=this;return e.handleOperation(async()=>{const t=e.listBucketOptionsToQueryString(s);return await kt(e.fetch,`${e.url}/bucket${t}`,{headers:e.headers})})}async getBucket(s){var e=this;return e.handleOperation(async()=>await kt(e.fetch,`${e.url}/bucket/${s}`,{headers:e.headers}))}async createBucket(s,e={public:!1}){var t=this;return t.handleOperation(async()=>await Te(t.fetch,`${t.url}/bucket`,{id:s,name:s,type:e.type,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async updateBucket(s,e){var t=this;return t.handleOperation(async()=>await ys(t.fetch,`${t.url}/bucket/${s}`,{id:s,name:s,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async emptyBucket(s){var e=this;return e.handleOperation(async()=>await Te(e.fetch,`${e.url}/bucket/${s}/empty`,{},{headers:e.headers}))}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await $t(e.fetch,`${e.url}/bucket/${s}`,{},{headers:e.headers}))}async getBucketLifecycle(s){var e=this;return e.handleOperation(async()=>await kt(e.fetch,e.bucketLifecycleUrl(s),{headers:e.headers}))}async updateBucketLifecycle(s,e){var t=this;return t.handleOperation(async()=>await ys(t.fetch,t.bucketLifecycleUrl(s),e,{headers:t.headers}))}async deleteBucketLifecycle(s){var e=this;return e.handleOperation(async()=>await $t(e.fetch,e.bucketLifecycleUrl(s),{},{headers:e.headers}))}async purgeBucketCache(s,e,t){var a=this;return a.handleOperation(async()=>{const i=new URLSearchParams;e?.transformations&&i.set("transformations","true");const r=i.toString();return await $t(a.fetch,`${a.url}/cdn/${bs(s)}${r?`?${r}`:""}`,{},{headers:a.headers},t)})}bucketLifecycleUrl(s){return`${this.url}/bucket/${bs(s)}/lifecycle`}listBucketOptionsToQueryString(s){const e={};return s&&("limit"in s&&(e.limit=String(s.limit)),"offset"in s&&(e.offset=String(s.offset)),s.search&&(e.search=s.search),s.sortColumn&&(e.sortColumn=s.sortColumn),s.sortOrder&&(e.sortOrder=s.sortOrder)),Object.keys(e).length>0?"?"+new URLSearchParams(e).toString():""}},Vo=class extends At{constructor(s,e={},t){const a=s.replace(/\/$/,""),i=D(D({},es),e);super(a,i,t,"storage")}async createBucket(s){var e=this;return e.handleOperation(async()=>await Te(e.fetch,`${e.url}/bucket`,{name:s},{headers:e.headers}))}async listBuckets(s){var e=this;return e.handleOperation(async()=>{const t=new URLSearchParams;s?.limit!==void 0&&t.set("limit",s.limit.toString()),s?.offset!==void 0&&t.set("offset",s.offset.toString()),s?.sortColumn&&t.set("sortColumn",s.sortColumn),s?.sortOrder&&t.set("sortOrder",s.sortOrder),s?.search&&t.set("search",s.search);const a=t.toString(),i=a?`${e.url}/bucket?${a}`:`${e.url}/bucket`;return await kt(e.fetch,i,{headers:e.headers})})}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await $t(e.fetch,`${e.url}/bucket/${s}`,{},{headers:e.headers}))}from(s){var e=this;if(!No(s))throw new Zt("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");const t=new Lo({baseUrl:this.url,catalogName:s,auth:{type:"custom",getHeaders:async()=>e.headers},fetch:this.fetch}),a=this.shouldThrowOnError;return new Proxy(t,{get(i,r){const n=i[r];return typeof n!="function"?n:async(...o)=>{try{return{data:await n.apply(i,o),error:null}}catch(c){if(a)throw c;return{data:null,error:c}}}}})}},Go=class extends At{constructor(s,e={},t){const a=s.replace(/\/$/,""),i=D(D({},es),{},{"Content-Type":"application/json"},e);super(a,i,t,"vectors")}async createIndex(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/CreateIndex`,s,{headers:e.headers})||{})}async getIndex(s,e){var t=this;return t.handleOperation(async()=>await be.post(t.fetch,`${t.url}/GetIndex`,{vectorBucketName:s,indexName:e},{headers:t.headers}))}async listIndexes(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/ListIndexes`,s,{headers:e.headers}))}async deleteIndex(s,e){var t=this;return t.handleOperation(async()=>await be.post(t.fetch,`${t.url}/DeleteIndex`,{vectorBucketName:s,indexName:e},{headers:t.headers})||{})}},Jo=class extends At{constructor(s,e={},t){const a=s.replace(/\/$/,""),i=D(D({},es),{},{"Content-Type":"application/json"},e);super(a,i,t,"vectors")}async putVectors(s){var e=this;if(s.vectors.length<1||s.vectors.length>500)throw new Error("Vector batch size must be between 1 and 500 items");return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/PutVectors`,s,{headers:e.headers})||{})}async getVectors(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/GetVectors`,s,{headers:e.headers}))}async listVectors(s){var e=this;if(s.segmentCount!==void 0){if(s.segmentCount<1||s.segmentCount>16)throw new Error("segmentCount must be between 1 and 16");if(s.segmentIndex!==void 0&&(s.segmentIndex<0||s.segmentIndex>=s.segmentCount))throw new Error(`segmentIndex must be between 0 and ${s.segmentCount-1}`)}return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/ListVectors`,s,{headers:e.headers}))}async queryVectors(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/QueryVectors`,s,{headers:e.headers}))}async deleteVectors(s){var e=this;if(s.keys.length<1||s.keys.length>500)throw new Error("Keys batch size must be between 1 and 500 items");return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/DeleteVectors`,s,{headers:e.headers})||{})}},Yo=class extends At{constructor(s,e={},t){const a=s.replace(/\/$/,""),i=D(D({},es),{},{"Content-Type":"application/json"},e);super(a,i,t,"vectors")}async createBucket(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/CreateVectorBucket`,{vectorBucketName:s},{headers:e.headers})||{})}async getBucket(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/GetVectorBucket`,{vectorBucketName:s},{headers:e.headers}))}async listBuckets(s={}){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/ListVectorBuckets`,s,{headers:e.headers}))}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/DeleteVectorBucket`,{vectorBucketName:s},{headers:e.headers})||{})}},Qo=class extends Yo{constructor(s,e={}){super(s,e.headers||{},e.fetch)}from(s){return new Xo(this.url,this.headers,s,this.fetch)}async createBucket(s){var e=()=>super.createBucket,t=this;return e().call(t,s)}async getBucket(s){var e=()=>super.getBucket,t=this;return e().call(t,s)}async listBuckets(s={}){var e=()=>super.listBuckets,t=this;return e().call(t,s)}async deleteBucket(s){var e=()=>super.deleteBucket,t=this;return e().call(t,s)}},Xo=class extends Go{constructor(s,e,t,a){super(s,e,a),this.vectorBucketName=t}async createIndex(s){var e=()=>super.createIndex,t=this;return e().call(t,D(D({},s),{},{vectorBucketName:t.vectorBucketName}))}async listIndexes(s={}){var e=()=>super.listIndexes,t=this;return e().call(t,D(D({},s),{},{vectorBucketName:t.vectorBucketName}))}async getIndex(s){var e=()=>super.getIndex,t=this;return e().call(t,t.vectorBucketName,s)}async deleteIndex(s){var e=()=>super.deleteIndex,t=this;return e().call(t,t.vectorBucketName,s)}index(s){return new Zo(this.url,this.headers,this.vectorBucketName,s,this.fetch)}},Zo=class extends Jo{constructor(s,e,t,a,i){super(s,e,i),this.vectorBucketName=t,this.indexName=a}async putVectors(s){var e=()=>super.putVectors,t=this;return e().call(t,D(D({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async getVectors(s){var e=()=>super.getVectors,t=this;return e().call(t,D(D({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async listVectors(s={}){var e=()=>super.listVectors,t=this;return e().call(t,D(D({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async queryVectors(s){var e=()=>super.queryVectors,t=this;return e().call(t,D(D({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async deleteVectors(s){var e=()=>super.deleteVectors,t=this;return e().call(t,D(D({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}},el=class extends Ko{constructor(s,e={},t,a){super(s,e,t,a)}from(s){return new Ho(this.url,this.headers,s,this.fetch)}get vectors(){return new Qo(this.url+"/vector",{headers:this.headers,fetch:this.fetch})}get analytics(){return new Vo(this.url+"/iceberg",this.headers,this.fetch)}};const Ar="2.120.0",qe=30*1e3,Nt=3,zs=Nt*qe,tl=2*qe,sl="http://localhost:9999",al="supabase.auth.token",il={"X-Client-Info":`gotrue-js/${Ar}`},da="X-Supabase-Api-Version",Lr={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},rl=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,Ze="sb_flow_id",nl=5,ol=600*1e3;class Vt extends Error{constructor(e,t,a){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=a}toJSON(){return{name:this.name,message:this.message,status:this.status,code:this.code}}}function O(s){return typeof s=="object"&&s!==null&&"__isAuthError"in s}class ll extends Vt{constructor(e,t,a){super(e,t,a),this.name="AuthApiError",this.status=t,this.code=a}}function ii(s){return O(s)&&s.name==="AuthApiError"}class Ae extends Vt{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class Ie extends Vt{constructor(e,t,a,i){super(e,a,i),this.name=t,this.status=a}}class oe extends Ie{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function rs(s){return O(s)&&s.name==="AuthSessionMissingError"}class ut extends Ie{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class ns extends Ie{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class os extends Ie{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}function cl(s){return O(s)&&s.name==="AuthImplicitGrantRedirectError"}class ri extends Ie{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}class dl extends Ie{constructor(){super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.","AuthPKCECodeVerifierMissingError",400,"pkce_code_verifier_not_found")}}class hs extends Ie{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function It(s){return O(s)&&s.name==="AuthRetryableFetchError"}class ni extends Ie{constructor(e="Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)"){super(e,"AuthRefreshDiscardedError",409,void 0)}}function oi(s){return O(s)&&s.name==="AuthRefreshDiscardedError"}class li extends Ie{constructor(e,t,a){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=a}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{reasons:this.reasons})}}class ws extends Ie{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}}const ks="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),ci=` 	
\r=`.split(""),ul=(()=>{const s=new Array(128);for(let e=0;e<s.length;e+=1)s[e]=-1;for(let e=0;e<ci.length;e+=1)s[ci[e].charCodeAt(0)]=-2;for(let e=0;e<ks.length;e+=1)s[ks[e].charCodeAt(0)]=e;return s})();function di(s,e,t){if(s!==null)for(e.queue=e.queue<<8|s,e.queuedBits+=8;e.queuedBits>=6;){const a=e.queue>>e.queuedBits-6&63;t(ks[a]),e.queuedBits-=6}else if(e.queuedBits>0)for(e.queue=e.queue<<6-e.queuedBits,e.queuedBits=6;e.queuedBits>=6;){const a=e.queue>>e.queuedBits-6&63;t(ks[a]),e.queuedBits-=6}}function Rr(s,e,t){const a=ul[s];if(a>-1)for(e.queue=e.queue<<6|a,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(a===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(s)}"`)}}function ui(s){const e=[],t=n=>{e.push(String.fromCodePoint(n))},a={utf8seq:0,codepoint:0},i={queue:0,queuedBits:0},r=n=>{ml(n,a,t)};for(let n=0;n<s.length;n+=1)Rr(s.charCodeAt(n),i,r);return e.join("")}function hl(s,e){if(s<=127){e(s);return}else if(s<=2047){e(192|s>>6),e(128|s&63);return}else if(s<=65535){e(224|s>>12),e(128|s>>6&63),e(128|s&63);return}else if(s<=1114111){e(240|s>>18),e(128|s>>12&63),e(128|s>>6&63),e(128|s&63);return}throw new Error(`Unrecognized Unicode codepoint: ${s.toString(16)}`)}function pl(s,e){for(let t=0;t<s.length;t+=1){let a=s.charCodeAt(t);if(a>55295&&a<=56319){const i=(a-55296)*1024&65535;a=(s.charCodeAt(t+1)-56320&65535|i)+65536,t+=1}hl(a,e)}}function ml(s,e,t){if(e.utf8seq===0){if(s<=127){t(s);return}for(let a=1;a<6;a+=1)if((s>>7-a&1)===0){e.utf8seq=a;break}if(e.utf8seq===2)e.codepoint=s&31;else if(e.utf8seq===3)e.codepoint=s&15;else if(e.utf8seq===4)e.codepoint=s&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(s<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|s&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function xt(s){const e=[],t={queue:0,queuedBits:0},a=i=>{e.push(i)};for(let i=0;i<s.length;i+=1)Rr(s.charCodeAt(i),t,a);return new Uint8Array(e)}function fl(s){const e=[];return pl(s,t=>e.push(t)),new Uint8Array(e)}function et(s){const e=[],t={queue:0,queuedBits:0},a=i=>{e.push(i)};return s.forEach(i=>di(i,t,a)),di(null,t,a),e.join("")}function Ir(s){return Math.round(Date.now()/1e3)+s}function gl(){return Symbol("auth-callback")}const ce=()=>typeof window<"u"&&typeof document<"u",Ke={tested:!1,writable:!1},Or=()=>{if(!ce())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(Ke.tested)return Ke.writable;const s=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(s,s),globalThis.localStorage.removeItem(s),Ke.tested=!0,Ke.writable=!0}catch{Ke.tested=!0,Ke.writable=!1}return Ke.writable};function hi(s){const e={},t=new URL(s);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((i,r)=>{e[r]=i})}catch{}return t.searchParams.forEach((a,i)=>{e[i]=a}),e}const Cr=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),vl=s=>typeof s=="object"&&s!==null&&"status"in s&&"ok"in s&&"json"in s&&typeof s.json=="function",Ne=async(s,e,t)=>{await s.setItem(e,JSON.stringify(t))},he=async(s,e)=>{const t=await s.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return null}},ge=async(s,e)=>{await s.removeItem(e)};class Rs{constructor(){this.promise=new Rs.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}}Rs.promiseConstructor=Promise;function ls(s){const e=s.split(".");if(e.length!==3)throw new ws("Invalid JWT structure");for(let a=0;a<e.length;a++)if(!rl.test(e[a]))throw new ws("JWT not in base64url format");return{header:JSON.parse(ui(e[0])),payload:JSON.parse(ui(e[1])),signature:xt(e[2]),raw:{header:e[0],payload:e[1]}}}async function _l(s){return await new Promise(e=>{setTimeout(()=>e(null),s)})}function bl(s,e){return new Promise((a,i)=>{(async()=>{for(let r=0;r<1/0;r++)try{const n=await s(r);if(!e(r,null,n)){a(n);return}}catch(n){if(!e(r,n)){i(n);return}}})()})}function Pr(s){return("0"+s.toString(16)).substr(-2)}function yl(){const e=new Uint32Array(56);if(typeof crypto>"u"){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",a=t.length;let i="";for(let r=0;r<56;r++)i+=t.charAt(Math.floor(Math.random()*a));return i}return crypto.getRandomValues(e),Array.from(e,Pr).join("")}async function wl(s){const t=new TextEncoder().encode(s),a=await crypto.subtle.digest("SHA-256",t),i=new Uint8Array(a);return Array.from(i).map(r=>String.fromCharCode(r)).join("")}async function kl(s){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),s;const t=await wl(s);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}const $l=/^[a-zA-Z0-9_-]{8,64}$/;function ps(s){return typeof s=="string"&&$l.test(s)?s:null}function xl(){if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function"){const e=new Uint8Array(16);return crypto.getRandomValues(e),Array.from(e,Pr).join("")}let s="";for(let e=0;e<32;e++)s+=Math.floor(Math.random()*16).toString(16);return s}const St=(s,e)=>`${s}-flow-${e}-code-verifier`,Gt=s=>`${s}-flows-code-verifier`;async function ka(s,e){const t=await he(s,Gt(e));return Array.isArray(t)?t.filter(a=>ps(a)!==null):[]}async function Sl(s,e,t,a,i){await Ne(s,St(e,t),a);const r=(await ka(s,e)).filter(n=>n!==t);for(r.push(t);r.length>nl;){const n=r.shift();await ge(s,St(e,n)),i?.(n)}await Ne(s,Gt(e),r),await Ne(s,`${e}-code-verifier`,a)}async function El(s,e,t){if(t){const i=await he(s,St(e,t));return{verifier:typeof i=="string"?i:null,flowId:t}}const a=await he(s,`${e}-code-verifier`);return{verifier:typeof a=="string"?a:null,flowId:null}}async function Ee(s,e,t){const a=`${e}-code-verifier`;if(!t){await ge(s,a);return}const i=St(e,t),r=await he(s,i);await ge(s,i);const n=await ka(s,e),o=n.filter(c=>c!==t);o.length!==n.length&&(o.length>0?await Ne(s,Gt(e),o):await ge(s,Gt(e))),r!=null&&r===await he(s,a)&&await ge(s,a)}async function Tl(s,e){const t=await ka(s,e);for(const a of t)await ge(s,St(e,a));await ge(s,Gt(e)),await ge(s,`${e}-code-verifier`)}function Al(s,e){const t=s.indexOf("#");let a=t===-1?s:s.slice(0,t);const i=t===-1?"":s.slice(t),r=a.indexOf("?");if(r!==-1){const o=a.slice(0,r),c=a.slice(r+1).split("&").filter(l=>l!==""&&l!==Ze&&!l.startsWith(`${Ze}=`));a=c.length>0?`${o}?${c.join("&")}`:o}const n=a.includes("?")?"&":"?";return`${a}${n}${Ze}=${encodeURIComponent(e)}${i}`}async function Ll(s,e,t=!1,a){const i=yl();let r=i;t&&(r+="/recovery");const n=xl();await Sl(s,e,n,r,a);const o=await kl(i);return[o,i===o?"plain":"s256",n]}const Rl=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function Il(s){const e=s.headers.get(da);if(!e||!e.match(Rl))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function Ol(s){if(!s)throw new Error("Missing exp claim");const e=Math.floor(Date.now()/1e3);if(s<=e)throw new Error("JWT has expired")}function Cl(s){switch(s){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}const Pl=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function Oe(s){if(!Pl.test(s))throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")}function Ot(s){if(!s.recoveryCodes)throw new Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).")}function Fs(){const s={};return new Proxy(s,{get:(e,t)=>{if(t==="__isUserNotAvailableProxy")return!0;if(typeof t=="symbol"){const a=t.toString();if(a==="Symbol(Symbol.toPrimitive)"||a==="Symbol(Symbol.toStringTag)"||a==="Symbol(util.inspect.custom)")return}throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function jl(s,e){return new Proxy(s,{get:(t,a,i)=>{if(a==="__isInsecureUserWarningProxy")return!0;if(typeof a=="symbol"){const r=a.toString();if(r==="Symbol(Symbol.toPrimitive)"||r==="Symbol(Symbol.toStringTag)"||r==="Symbol(util.inspect.custom)"||r==="Symbol(nodejs.util.inspect.custom)")return Reflect.get(t,a,i)}return!e.value&&typeof a=="string"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),e.value=!0),Reflect.get(t,a,i)}})}function pi(s){return JSON.parse(JSON.stringify(s))}const Ge=s=>{if(typeof s=="object"&&s!==null){const e=s;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error}return JSON.stringify(s)},mi=[500,501,502,503,504,520,521,522,523,524,525,526,527,528,529,530];async function fi(s){var e;if(!vl(s))throw new hs(Ge(s),0);let t;try{t=await s.json()}catch(r){throw mi.includes(s.status)?new hs(s.statusText||`HTTP ${s.status}`,s.status):new Ae(Ge(r),r)}if(mi.includes(s.status))throw new hs(Ge(t),s.status);let a;const i=Il(s);if(i&&i.getTime()>=Lr["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?a=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(a=t.error_code),a){if(a==="weak_password")throw new li(Ge(t),s.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(a==="session_not_found")throw new oe}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((r,n)=>r&&typeof n=="string",!0))throw new li(Ge(t),s.status,t.weak_password.reasons);throw new ll(Ge(t),s.status||500,a)}const ql=(s,e,t,a)=>{const i={method:s,headers:e?.headers||{}};return s==="GET"?i:(i.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),i.body=JSON.stringify(a),Object.assign(Object.assign({},i),t))};async function P(s,e,t,a){var i;const r=Object.assign({},a?.headers);r[da]||(r[da]=Lr["2024-01-01"].name),a?.jwt&&(r.Authorization=`Bearer ${a.jwt}`);const n=(i=a?.query)!==null&&i!==void 0?i:{};a?.redirectTo&&(n.redirect_to=a.redirectTo);const o=Object.keys(n).length?"?"+new URLSearchParams(n).toString():"",c=await Nl(s,e,t+o,{headers:r,noResolveJson:a?.noResolveJson},{},a?.body);return a?.xform?a?.xform(c):{data:Object.assign({},c),error:null}}async function Nl(s,e,t,a,i,r){const n=ql(e,a,i,r);let o;try{o=await s(t,Object.assign({},n))}catch(c){throw new hs(Ge(c),0)}if(o.ok||await fi(o),a?.noResolveJson)return o;try{return await o.json()}catch(c){await fi(c)}}function xe(s){var e;let t=null;Dl(s)&&(t=Object.assign({},s),s.expires_at||(t.expires_at=Ir(s.expires_in)));const a=(e=s.user)!==null&&e!==void 0?e:typeof s?.id=="string"?s:null;return{data:{session:t,user:a},error:null}}function gi(s){const e=xe(s);return!e.error&&s.weak_password&&typeof s.weak_password=="object"&&Array.isArray(s.weak_password.reasons)&&s.weak_password.reasons.length&&s.weak_password.message&&typeof s.weak_password.message=="string"&&s.weak_password.reasons.reduce((t,a)=>t&&typeof a=="string",!0)&&(e.data.weak_password=s.weak_password),e}function tt(s){var e;return{data:{user:(e=s.user)!==null&&e!==void 0?e:s},error:null}}function Ml(s){return{data:s,error:null}}function Ul(s){const{action_link:e,email_otp:t,hashed_token:a,redirect_to:i,verification_type:r}=s,n=Ls(s,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),o={action_link:e,email_otp:t,hashed_token:a,redirect_to:i,verification_type:r},c=Object.assign({},n);return{data:{properties:o,user:c},error:null}}function vi(s){return s}function Dl(s){return!!s.access_token&&!!s.refresh_token&&!!s.expires_in}const Hs=["global","local","others"];class Bl{constructor({url:e="",headers:t={},fetch:a,experimental:i}){this.url=e,this.headers=t,this.fetch=Cr(a),this.experimental=i??{},this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)},this.oauth={listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),updateClient:this._updateOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)},this.customProviders={listProviders:this._listCustomProviders.bind(this),createProvider:this._createCustomProvider.bind(this),getProvider:this._getCustomProvider.bind(this),updateProvider:this._updateCustomProvider.bind(this),deleteProvider:this._deleteCustomProvider.bind(this)},this.passkey={listPasskeys:this._adminListPasskeys.bind(this),deletePasskey:this._adminDeletePasskey.bind(this)}}async signOut(e,t=Hs[0]){if(Hs.indexOf(t)<0)throw new Error(`@supabase/auth-js: Parameter scope must be one of ${Hs.join(", ")}`);try{return await P(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(a){if(O(a))return{data:null,error:a};throw a}}async inviteUserByEmail(e,t={}){try{return await P(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:tt})}catch(a){if(O(a))return{data:{user:null},error:a};throw a}}async generateLink(e){try{const{options:t}=e,a=Ls(e,["options"]),i=Object.assign(Object.assign({},a),t);return"newEmail"in a&&(i.new_email=a?.newEmail,delete i.newEmail),await P(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:i,headers:this.headers,xform:Ul,redirectTo:t?.redirectTo})}catch(t){if(O(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await P(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:tt})}catch(t){if(O(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,a,i,r,n,o,c;try{const l={nextPage:null,lastPage:0,total:0},d=await P(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(a=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&a!==void 0?a:"",per_page:(r=(i=e?.perPage)===null||i===void 0?void 0:i.toString())!==null&&r!==void 0?r:""},xform:vi});if(d.error)throw d.error;const u=await d.json(),m=(n=d.headers.get("x-total-count"))!==null&&n!==void 0?n:0,p=(c=(o=d.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return p.length>0&&(p.forEach(f=>{const g=parseInt(f.split(";")[0].split("=")[1].substring(0,1)),y=JSON.parse(f.split(";")[1].split("=")[1]);l[`${y}Page`]=g}),l.total=parseInt(m)),{data:Object.assign(Object.assign({},u),l),error:null}}catch(l){if(O(l))return{data:{users:[]},error:l};throw l}}async getUserById(e){Oe(e);try{return await P(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:tt})}catch(t){if(O(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){Oe(e);try{return await P(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:tt})}catch(a){if(O(a))return{data:{user:null},error:a};throw a}}async deleteUser(e,t=!1){Oe(e);try{const{data:a,error:i}=await this.getUserById(e);return i?{data:{user:null},error:i}:(await P(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},noResolveJson:!0}),{data:a,error:null})}catch(a){if(O(a))return{data:{user:null},error:a};throw a}}async _listFactors(e){Oe(e.userId);try{const{data:t,error:a}=await P(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:i=>({data:{factors:i},error:null})});return{data:t,error:a}}catch(t){if(O(t))return{data:null,error:t};throw t}}async _deleteFactor(e){Oe(e.userId),Oe(e.id);try{return{data:await P(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(O(t))return{data:null,error:t};throw t}}async _listOAuthClients(e){var t,a,i,r,n,o,c;try{const l={nextPage:null,lastPage:0,total:0},d=await P(this.fetch,"GET",`${this.url}/admin/oauth/clients`,{headers:this.headers,noResolveJson:!0,query:{page:(a=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&a!==void 0?a:"",per_page:(r=(i=e?.perPage)===null||i===void 0?void 0:i.toString())!==null&&r!==void 0?r:""},xform:vi});if(d.error)throw d.error;const u=await d.json(),m=(n=d.headers.get("x-total-count"))!==null&&n!==void 0?n:0,p=(c=(o=d.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return p.length>0&&(p.forEach(f=>{const g=parseInt(f.split(";")[0].split("=")[1].substring(0,1)),y=JSON.parse(f.split(";")[1].split("=")[1]);l[`${y}Page`]=g}),l.total=parseInt(m)),{data:Object.assign(Object.assign({},u),l),error:null}}catch(l){if(O(l))return{data:{clients:[]},error:l};throw l}}async _createOAuthClient(e){try{return await P(this.fetch,"POST",`${this.url}/admin/oauth/clients`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(O(t))return{data:null,error:t};throw t}}async _getOAuthClient(e){try{return await P(this.fetch,"GET",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(O(t))return{data:null,error:t};throw t}}async _updateOAuthClient(e,t){try{return await P(this.fetch,"PUT",`${this.url}/admin/oauth/clients/${e}`,{body:t,headers:this.headers,xform:a=>({data:a,error:null})})}catch(a){if(O(a))return{data:null,error:a};throw a}}async _deleteOAuthClient(e){try{return await P(this.fetch,"DELETE",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(O(t))return{data:null,error:t};throw t}}async _regenerateOAuthClientSecret(e){try{return await P(this.fetch,"POST",`${this.url}/admin/oauth/clients/${e}/regenerate_secret`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(O(t))return{data:null,error:t};throw t}}async _listCustomProviders(e){try{const t={};return e?.type&&(t.type=e.type),await P(this.fetch,"GET",`${this.url}/admin/custom-providers`,{headers:this.headers,query:t,xform:a=>{var i;return{data:{providers:(i=a?.providers)!==null&&i!==void 0?i:[]},error:null}}})}catch(t){if(O(t))return{data:{providers:[]},error:t};throw t}}async _createCustomProvider(e){try{return await P(this.fetch,"POST",`${this.url}/admin/custom-providers`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(O(t))return{data:null,error:t};throw t}}async _getCustomProvider(e){try{return await P(this.fetch,"GET",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(O(t))return{data:null,error:t};throw t}}async _updateCustomProvider(e,t){try{return await P(this.fetch,"PUT",`${this.url}/admin/custom-providers/${e}`,{body:t,headers:this.headers,xform:a=>({data:a,error:null})})}catch(a){if(O(a))return{data:null,error:a};throw a}}async _deleteCustomProvider(e){try{return await P(this.fetch,"DELETE",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(O(t))return{data:null,error:t};throw t}}async _adminListPasskeys(e){Oe(e.userId);try{return await P(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/passkeys`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(O(t))return{data:null,error:t};throw t}}async _adminDeletePasskey(e){Oe(e.userId),Oe(e.passkeyId);try{return await P(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(O(t))return{data:null,error:t};throw t}}}function _i(s={}){return{getItem:e=>s[e]||null,setItem:(e,t)=>{s[e]=t},removeItem:e=>{delete s[e]}}}globalThis&&Or()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug");class zl extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}function Fl(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}function jr(s){if(!/^0x[a-fA-F0-9]{40}$/.test(s))throw new Error(`@supabase/auth-js: Address "${s}" is invalid.`);return s.toLowerCase()}function Hl(s){return parseInt(s,16)}function Wl(s){const e=new TextEncoder().encode(s);return"0x"+Array.from(e,a=>a.toString(16).padStart(2,"0")).join("")}function Kl(s){var e;const{chainId:t,domain:a,expirationTime:i,issuedAt:r=new Date,nonce:n,notBefore:o,requestId:c,resources:l,scheme:d,uri:u,version:m}=s;{if(!Number.isInteger(t))throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`);if(!a)throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');if(n&&n.length<8)throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${n}`);if(!u)throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');if(m!=="1")throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${m}`);if(!((e=s.statement)===null||e===void 0)&&e.includes(`
`))throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${s.statement}`)}const p=jr(s.address),f=d?`${d}://${a}`:a,g=s.statement?`${s.statement}
`:"",y=`${f} wants you to sign in with your Ethereum account:
${p}

${g}`;let b=`URI: ${u}
Version: ${m}
Chain ID: ${t}${n?`
Nonce: ${n}`:""}
Issued At: ${r.toISOString()}`;if(i&&(b+=`
Expiration Time: ${i.toISOString()}`),o&&(b+=`
Not Before: ${o.toISOString()}`),c&&(b+=`
Request ID: ${c}`),l){let _=`
Resources:`;for(const w of l){if(!w||typeof w!="string")throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${w}`);_+=`
- ${w}`}b+=_}return`${y}
${b}`}class ie extends Error{constructor({message:e,code:t,cause:a,name:i}){var r;super(e,{cause:a}),this.__isWebAuthnError=!0,this.name=(r=i??(a instanceof Error?a.name:void 0))!==null&&r!==void 0?r:"Unknown Error",this.code=t}toJSON(){return{name:this.name,message:this.message,code:this.code}}}class $s extends ie{constructor(e,t){super({code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:t,message:e}),this.name="WebAuthnUnknownError",this.originalError=t}}function Vl({error:s,options:e}){var t,a,i;const{publicKey:r}=e;if(!r)throw Error("options was missing required publicKey property");if(s.name==="AbortError"){if(e.signal instanceof AbortSignal)return new ie({message:"Registration ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:s})}else if(s.name==="ConstraintError"){if(((t=r.authenticatorSelection)===null||t===void 0?void 0:t.requireResidentKey)===!0)return new ie({message:"Discoverable credentials were required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",cause:s});if(e.mediation==="conditional"&&((a=r.authenticatorSelection)===null||a===void 0?void 0:a.userVerification)==="required")return new ie({message:"User verification was required during automatic registration but it could not be performed",code:"ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",cause:s});if(((i=r.authenticatorSelection)===null||i===void 0?void 0:i.userVerification)==="required")return new ie({message:"User verification was required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",cause:s})}else{if(s.name==="InvalidStateError")return new ie({message:"The authenticator was previously registered",code:"ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",cause:s});if(s.name==="NotAllowedError")return new ie({message:s.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s});if(s.name==="NotSupportedError")return r.pubKeyCredParams.filter(o=>o.type==="public-key").length===0?new ie({message:'No entry in pubKeyCredParams was of type "public-key"',code:"ERROR_MALFORMED_PUBKEYCREDPARAMS",cause:s}):new ie({message:"No available authenticator supported any of the specified pubKeyCredParams algorithms",code:"ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",cause:s});if(s.name==="SecurityError"){const n=window.location.hostname;if(qr(n)){if(r.rp.id!==n)return new ie({message:`The RP ID "${r.rp.id}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:s})}else return new ie({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:s})}else if(s.name==="TypeError"){if(r.user.id.byteLength<1||r.user.id.byteLength>64)return new ie({message:"User ID was not between 1 and 64 characters",code:"ERROR_INVALID_USER_ID_LENGTH",cause:s})}else if(s.name==="UnknownError")return new ie({message:"The authenticator was unable to process the specified options, or could not create a new credential",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:s})}return new ie({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s})}function Gl({error:s,options:e}){const{publicKey:t}=e;if(!t)throw Error("options was missing required publicKey property");if(s.name==="AbortError"){if(e.signal instanceof AbortSignal)return new ie({message:"Authentication ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:s})}else{if(s.name==="NotAllowedError")return new ie({message:s.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s});if(s.name==="SecurityError"){const a=window.location.hostname;if(qr(a)){if(t.rpId!==a)return new ie({message:`The RP ID "${t.rpId}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:s})}else return new ie({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:s})}else if(s.name==="UnknownError")return new ie({message:"The authenticator was unable to process the specified options, or could not create a new assertion signature",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:s})}return new ie({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s})}class Jl{createNewAbortSignal(){if(this.controller){const t=new Error("Cancelling existing WebAuthn API call for new one");t.name="AbortError",this.controller.abort(t)}const e=new AbortController;return this.controller=e,e.signal}cancelCeremony(){if(this.controller){const e=new Error("Manually cancelling existing WebAuthn API call");e.name="AbortError",this.controller.abort(e),this.controller=void 0}}}const ua=new Jl;function bi(s){if(!s)throw new Error("Credential creation options are required");if(typeof PublicKeyCredential<"u"&&"parseCreationOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON=="function")return PublicKeyCredential.parseCreationOptionsFromJSON(s);const{challenge:e,user:t,excludeCredentials:a}=s,i=Ls(s,["challenge","user","excludeCredentials"]),r=xt(e).buffer,n=Object.assign(Object.assign({},t),{id:xt(t.id).buffer}),o=Object.assign(Object.assign({},i),{challenge:r,user:n});if(a&&a.length>0){o.excludeCredentials=new Array(a.length);for(let c=0;c<a.length;c++){const l=a[c];o.excludeCredentials[c]=Object.assign(Object.assign({},l),{id:xt(l.id).buffer,type:l.type||"public-key",transports:l.transports})}}return o}function yi(s){if(!s)throw new Error("Credential request options are required");if(typeof PublicKeyCredential<"u"&&"parseRequestOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON=="function")return PublicKeyCredential.parseRequestOptionsFromJSON(s);const{challenge:e,allowCredentials:t}=s,a=Ls(s,["challenge","allowCredentials"]),i=xt(e).buffer,r=Object.assign(Object.assign({},a),{challenge:i});if(t&&t.length>0){r.allowCredentials=new Array(t.length);for(let n=0;n<t.length;n++){const o=t[n];r.allowCredentials[n]=Object.assign(Object.assign({},o),{id:xt(o.id).buffer,type:o.type||"public-key",transports:o.transports})}}return r}function wi(s){var e;if("toJSON"in s&&typeof s.toJSON=="function")return s.toJSON();const t=s;return{id:s.id,rawId:s.id,response:{attestationObject:et(new Uint8Array(s.response.attestationObject)),clientDataJSON:et(new Uint8Array(s.response.clientDataJSON))},type:"public-key",clientExtensionResults:s.getClientExtensionResults(),authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function ki(s){var e;if("toJSON"in s&&typeof s.toJSON=="function")return s.toJSON();const t=s,a=s.getClientExtensionResults(),i=s.response;return{id:s.id,rawId:s.id,response:{authenticatorData:et(new Uint8Array(i.authenticatorData)),clientDataJSON:et(new Uint8Array(i.clientDataJSON)),signature:et(new Uint8Array(i.signature)),userHandle:i.userHandle?et(new Uint8Array(i.userHandle)):void 0},type:"public-key",clientExtensionResults:a,authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function qr(s){return s==="localhost"||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(s)}function xs(){var s,e;return!!(ce()&&"PublicKeyCredential"in window&&window.PublicKeyCredential&&"credentials"in navigator&&typeof((s=navigator?.credentials)===null||s===void 0?void 0:s.create)=="function"&&typeof((e=navigator?.credentials)===null||e===void 0?void 0:e.get)=="function")}async function Nr(s){try{const e=await navigator.credentials.create(s);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new $s("Browser returned unexpected credential type",e)}:{data:null,error:new $s("Empty credential response",e)}}catch(e){return{data:null,error:Vl({error:e,options:s})}}}async function Mr(s){try{const e=await navigator.credentials.get(s);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new $s("Browser returned unexpected credential type",e)}:{data:null,error:new $s("Empty credential response",e)}}catch(e){return{data:null,error:Gl({error:e,options:s})}}}const Yl={hints:["security-key"],authenticatorSelection:{authenticatorAttachment:"cross-platform",requireResidentKey:!1,userVerification:"preferred",residentKey:"discouraged"},attestation:"direct"},Ql={userVerification:"preferred",hints:["security-key"],attestation:"direct"};function Ss(...s){const e=i=>i!==null&&typeof i=="object"&&!Array.isArray(i),t=i=>i instanceof ArrayBuffer||ArrayBuffer.isView(i),a={};for(const i of s)if(i)for(const r in i){const n=i[r];if(n!==void 0)if(Array.isArray(n))a[r]=n;else if(t(n))a[r]=n;else if(e(n)){const o=a[r];e(o)?a[r]=Ss(o,n):a[r]=Ss(n)}else a[r]=n}return a}function Xl(s,e){return Ss(Yl,s,e||{})}function Zl(s,e){return Ss(Ql,s,e||{})}class ec{constructor(e){this.client=e,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}async _enroll(e){return this.client.mfa.enroll(Object.assign(Object.assign({},e),{factorType:"webauthn"}))}async _challenge({factorId:e,webauthn:t,friendlyName:a,signal:i},r){var n;try{const{data:o,error:c}=await this.client.mfa.challenge({factorId:e,webauthn:t});if(!o)return{data:null,error:c};const l=i??ua.createNewAbortSignal();if(o.webauthn.type==="create"){const{user:d}=o.webauthn.credential_options.publicKey;if(!d.name){const u=a;if(u)d.name=`${d.id}:${u}`;else{const p=(await this.client.getUser()).data.user,f=((n=p?.user_metadata)===null||n===void 0?void 0:n.name)||p?.email||p?.id||"User";d.name=`${d.id}:${f}`}}d.displayName||(d.displayName=d.name)}switch(o.webauthn.type){case"create":{const d=Xl(o.webauthn.credential_options.publicKey,r?.create),{data:u,error:m}=await Nr({publicKey:d,signal:l});return u?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:u}},error:null}:{data:null,error:m}}case"request":{const d=Zl(o.webauthn.credential_options.publicKey,r?.request),{data:u,error:m}=await Mr(Object.assign(Object.assign({},o.webauthn.credential_options),{publicKey:d,signal:l}));return u?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:u}},error:null}:{data:null,error:m}}}}catch(o){return O(o)?{data:null,error:o}:{data:null,error:new Ae("Unexpected error in challenge",o)}}}async _verify({challengeId:e,factorId:t,webauthn:a}){return this.client.mfa.verify({factorId:t,challengeId:e,webauthn:a})}async _authenticate({factorId:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:a=typeof window<"u"?[window.location.origin]:void 0,signal:i}={}},r){if(!t)return{data:null,error:new Vt("rpId is required for WebAuthn authentication")};try{if(!xs())return{data:null,error:new Ae("Browser does not support WebAuthn",null)};const{data:n,error:o}=await this.challenge({factorId:e,webauthn:{rpId:t,rpOrigins:a},signal:i},{request:r});if(!n)return{data:null,error:o};const{webauthn:c}=n;return this._verify({factorId:e,challengeId:n.challengeId,webauthn:{type:c.type,rpId:t,rpOrigins:a,credential_response:c.credential_response}})}catch(n){return O(n)?{data:null,error:n}:{data:null,error:new Ae("Unexpected error in authenticate",n)}}}async _register({friendlyName:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:a=typeof window<"u"?[window.location.origin]:void 0,signal:i}={}},r){if(!t)return{data:null,error:new Vt("rpId is required for WebAuthn registration")};try{if(!xs())return{data:null,error:new Ae("Browser does not support WebAuthn",null)};const{data:n,error:o}=await this._enroll({friendlyName:e});if(!n)return await this.client.mfa.listFactors().then(d=>{var u;return(u=d.data)===null||u===void 0?void 0:u.all.find(m=>m.factor_type==="webauthn"&&m.friendly_name===e&&m.status==="unverified")}).then(d=>d?this.client.mfa.unenroll({factorId:d?.id}):void 0),{data:null,error:o};const{data:c,error:l}=await this._challenge({factorId:n.id,friendlyName:n.friendly_name,webauthn:{rpId:t,rpOrigins:a},signal:i},{create:r});return c?this._verify({factorId:n.id,challengeId:c.challengeId,webauthn:{rpId:t,rpOrigins:a,type:c.webauthn.type,credential_response:c.webauthn.credential_response}}):{data:null,error:l}}catch(n){return O(n)?{data:null,error:n}:{data:null,error:new Ae("Unexpected error in register",n)}}}}Fl();const tc={url:sl,storageKey:al,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:il,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1,throwOnError:!1,lockAcquireTimeout:5e3,skipAutoInitialize:!1,experimental:{}},ht={};let $i=!1;class Jt{get jwks(){var e,t;return(t=(e=ht[this.storageKey])===null||e===void 0?void 0:e.jwks)!==null&&t!==void 0?t:{keys:[]}}set jwks(e){ht[this.storageKey]=Object.assign(Object.assign({},ht[this.storageKey]),{jwks:e})}get jwks_cached_at(){var e,t;return(t=(e=ht[this.storageKey])===null||e===void 0?void 0:e.cachedAt)!==null&&t!==void 0?t:Number.MIN_SAFE_INTEGER}set jwks_cached_at(e){ht[this.storageKey]=Object.assign(Object.assign({},ht[this.storageKey]),{cachedAt:e})}constructor(e){var t,a,i;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.autoRefreshTickTimeout=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.lastRefreshFailure=null,this._sessionRemovalEpoch=0,this.initializePromise=null,this._pendingInitNotifications=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lock=null,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log;const r=Object.assign(Object.assign({},tc),e);if(this.storageKey=r.storageKey,this.instanceID=(t=Jt.nextInstanceID[this.storageKey])!==null&&t!==void 0?t:0,Jt.nextInstanceID[this.storageKey]=this.instanceID+1,this.logDebugMessages=!!r.debug,typeof r.debug=="function"&&(this.logger=r.debug),this.instanceID>0&&ce()){const n=`${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;console.warn(n),this.logDebugMessages&&console.trace(n)}if(this.persistSession=r.persistSession,this.autoRefreshToken=r.autoRefreshToken,this.experimental=(a=r.experimental)!==null&&a!==void 0?a:{},this.admin=new Bl({url:r.url,headers:r.headers,fetch:r.fetch,experimental:this.experimental}),this.url=r.url,this.headers=r.headers,this.fetch=Cr(r.fetch),this.detectSessionInUrl=r.detectSessionInUrl,this.flowType=r.flowType,this.hasCustomAuthorizationHeader=r.hasCustomAuthorizationHeader,this.throwOnError=r.throwOnError,this.lockAcquireTimeout=r.lockAcquireTimeout,r.lock!=null&&(this.lock=r.lock,$i||($i=!0,console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))),this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new ec(this),recoveryCodes:{getStatus:this._getRecoveryCodesStatus.bind(this),generate:this._generateRecoveryCodes.bind(this),verify:this._verifyRecoveryCode.bind(this),regenerate:this._regenerateRecoveryCodes.bind(this),unenroll:this._unenrollRecoveryCodes.bind(this)}},this.oauth={getAuthorizationDetails:this._getAuthorizationDetails.bind(this),approveAuthorization:this._approveAuthorization.bind(this),denyAuthorization:this._denyAuthorization.bind(this),listGrants:this._listOAuthGrants.bind(this),revokeGrant:this._revokeOAuthGrant.bind(this)},this.passkey={startRegistration:this._startPasskeyRegistration.bind(this),verifyRegistration:this._verifyPasskeyRegistration.bind(this),startAuthentication:this._startPasskeyAuthentication.bind(this),verifyAuthentication:this._verifyPasskeyAuthentication.bind(this),list:this._listPasskeys.bind(this),update:this._updatePasskey.bind(this),delete:this._deletePasskey.bind(this)},this.persistSession?(r.storage?this.storage=r.storage:Or()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=_i(this.memoryStorage)),r.userStorage&&(this.userStorage=r.userStorage)):(this.memoryStorage={},this.storage=_i(this.memoryStorage)),ce()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(n){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",n)}(i=this.broadcastChannel)===null||i===void 0||i.addEventListener("message",async n=>{this._debug("received broadcast notification from other tab or client",n),(n.data.event==="TOKEN_REFRESHED"||n.data.event==="SIGNED_IN")&&(this.lastRefreshFailure=null);try{await this._notifyAllSubscribers(n.data.event,n.data.session,!1)}catch(o){this._debug("#broadcastChannel","error",o)}})}r.skipAutoInitialize||this.initialize().catch(n=>{this._debug("#initialize()","error",n)})}isThrowOnErrorEnabled(){return this.throwOnError}_returnResult(e){if(this.throwOnError&&e&&e.error)throw e.error;return e}_logPrefix(){return`GoTrueClient@${this.storageKey}:${this.instanceID} (${Ar}) ${new Date().toISOString()}`}_debug(...e){return this.logDebugMessages&&this.logger(this._logPrefix(),...e),this}async initialize(){var e;if(this.initializePromise)return await this.initializePromise;this._pendingInitNotifications=[],this.initializePromise=(async()=>this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._initialize()):await this._initialize())();const t=await this.initializePromise,a=(e=this._pendingInitNotifications)!==null&&e!==void 0?e:[];this._pendingInitNotifications=null;for(const i of a)await this._notifyAllSubscribers(i.event,i.session,i.broadcast);return t}async _initialize(){var e;try{let t={},a="none";if(ce()&&(t=hi(window.location.href),this._isImplicitGrantCallback(t)?a="implicit":await this._isPKCECallback(t)&&(a="pkce")),ce()&&this.detectSessionInUrl&&a!=="none"){const{data:i,error:r}=await this._getSessionFromURL(t,a);if(r){if(this._debug("#_initialize()","error detecting session from URL",r),cl(r)){const c=(e=r.details)===null||e===void 0?void 0:e.code;if(c==="identity_already_exists"||c==="identity_not_found"||c==="single_identity_not_deletable")return{error:r}}return{error:r}}const{session:n,redirectType:o}=i;return this._debug("#_initialize()","detected session in URL",n,"redirect type",o),await this._saveSession(n),setTimeout(async()=>{o==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",n):await this._notifyAllSubscribers("SIGNED_IN",n)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return O(t)?this._returnResult({error:t}):this._returnResult({error:new Ae("Unexpected error during initialization",t)})}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,a,i;try{const r=await P(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(a=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&a!==void 0?a:{},gotrue_meta_security:{captcha_token:(i=e?.options)===null||i===void 0?void 0:i.captchaToken}},xform:xe}),{data:n,error:o}=r;if(o||!n)return this._returnResult({data:{user:null,session:null},error:o});const c=n.session,l=n.user;return n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers("SIGNED_IN",c)),this._returnResult({data:{user:l,session:c},error:null})}catch(r){if(O(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}}async signUp(e){var t,a,i;let r=null;try{let n;if("email"in e){const{email:u,password:m,options:p}=e;let f=null,g=null;this.flowType==="pkce"&&([f,g,r]=await this._getCodeChallengeAndMethod()),n=await P(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(p?.emailRedirectTo,r),body:{email:u,password:m,data:(t=p?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:p?.captchaToken},code_challenge:f,code_challenge_method:g},xform:xe})}else if("phone"in e){const{phone:u,password:m,options:p}=e;n=await P(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:u,password:m,data:(a=p?.data)!==null&&a!==void 0?a:{},channel:(i=p?.channel)!==null&&i!==void 0?i:"sms",gotrue_meta_security:{captcha_token:p?.captchaToken}},xform:xe})}else throw new ns("You must provide either an email or phone number and a password");const{data:o,error:c}=n;if(c||!o)return await Ee(this.storage,this.storageKey,r),this._returnResult({data:{user:null,session:null},error:c});const l=o.session,d=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",l)),this._returnResult({data:{user:d,session:l},error:null})}catch(n){if(await Ee(this.storage,this.storageKey,r),O(n))return this._returnResult({data:{user:null,session:null},error:n});throw n}}async signInWithPassword(e){try{let t;if("email"in e){const{email:r,password:n,options:o}=e;t=await P(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:r,password:n,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:gi})}else if("phone"in e){const{phone:r,password:n,options:o}=e;t=await P(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:r,password:n,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:gi})}else throw new ns("You must provide either an email or phone number and a password");const{data:a,error:i}=t;if(i)return this._returnResult({data:{user:null,session:null},error:i});if(!a||!a.session||!a.user){const r=new ut;return this._returnResult({data:{user:null,session:null},error:r})}return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",a.session)),this._returnResult({data:Object.assign({user:a.user,session:a.session},a.weak_password?{weakPassword:a.weak_password}:null),error:i})}catch(t){if(O(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOAuth(e){var t,a,i,r;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(a=e.options)===null||a===void 0?void 0:a.scopes,queryParams:(i=e.options)===null||i===void 0?void 0:i.queryParams,skipBrowserRedirect:(r=e.options)===null||r===void 0?void 0:r.skipBrowserRedirect})}async exchangeCodeForSession(e,t){return await this.initializePromise,this.lock!=null?this._acquireLock(this.lockAcquireTimeout,async()=>this._exchangeCodeForSession(e,t)):this._exchangeCodeForSession(e,t)}async signInWithWeb3(e){const{chain:t}=e;switch(t){case"ethereum":return await this.signInWithEthereum(e);case"solana":return await this.signInWithSolana(e);default:throw new Error(`@supabase/auth-js: Unsupported chain "${t}"`)}}async signInWithEthereum(e){var t,a,i,r,n,o,c,l,d,u,m;let p,f;if("message"in e)p=e.message,f=e.signature;else{const{chain:g,wallet:y,statement:b,options:_}=e;let w;if(ce())if(typeof y=="object")w=y;else{const T=window;if("ethereum"in T&&typeof T.ethereum=="object"&&"request"in T.ethereum&&typeof T.ethereum.request=="function")w=T.ethereum;else throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.")}else{if(typeof y!="object"||!_?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");w=y}const $=new URL((t=_?.url)!==null&&t!==void 0?t:window.location.href),R=await w.request({method:"eth_requestAccounts"}).then(T=>T).catch(()=>{throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")});if(!R||R.length===0)throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");const L=jr(R[0]);let S=(a=_?.signInWithEthereum)===null||a===void 0?void 0:a.chainId;if(!S){const T=await w.request({method:"eth_chainId"});S=Hl(T)}const E={domain:$.host,address:L,statement:b,uri:$.href,version:"1",chainId:S,nonce:(i=_?.signInWithEthereum)===null||i===void 0?void 0:i.nonce,issuedAt:(n=(r=_?.signInWithEthereum)===null||r===void 0?void 0:r.issuedAt)!==null&&n!==void 0?n:new Date,expirationTime:(o=_?.signInWithEthereum)===null||o===void 0?void 0:o.expirationTime,notBefore:(c=_?.signInWithEthereum)===null||c===void 0?void 0:c.notBefore,requestId:(l=_?.signInWithEthereum)===null||l===void 0?void 0:l.requestId,resources:(d=_?.signInWithEthereum)===null||d===void 0?void 0:d.resources};p=Kl(E),f=await w.request({method:"personal_sign",params:[Wl(p),L]})}try{const{data:g,error:y}=await P(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"ethereum",message:p,signature:f},!((u=e.options)===null||u===void 0)&&u.captchaToken?{gotrue_meta_security:{captcha_token:(m=e.options)===null||m===void 0?void 0:m.captchaToken}}:null),xform:xe});if(y)throw y;if(!g||!g.session||!g.user){const b=new ut;return this._returnResult({data:{user:null,session:null},error:b})}return g.session&&(await this._saveSession(g.session),await this._notifyAllSubscribers("SIGNED_IN",g.session)),this._returnResult({data:Object.assign({},g),error:y})}catch(g){if(O(g))return this._returnResult({data:{user:null,session:null},error:g});throw g}}async signInWithSolana(e){var t,a,i,r,n,o,c,l,d,u,m,p;let f,g;if("message"in e)f=e.message,g=e.signature;else{const{chain:y,wallet:b,statement:_,options:w}=e;let $;if(ce())if(typeof b=="object")$=b;else{const L=window;if("solana"in L&&typeof L.solana=="object"&&("signIn"in L.solana&&typeof L.solana.signIn=="function"||"signMessage"in L.solana&&typeof L.solana.signMessage=="function"))$=L.solana;else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")}else{if(typeof b!="object"||!w?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");$=b}const R=new URL((t=w?.url)!==null&&t!==void 0?t:window.location.href);if("signIn"in $&&$.signIn){const L=await $.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},w?.signInWithSolana),{version:"1",domain:R.host,uri:R.href}),_?{statement:_}:null));let S;if(Array.isArray(L)&&L[0]&&typeof L[0]=="object")S=L[0];else if(L&&typeof L=="object"&&"signedMessage"in L&&"signature"in L)S=L;else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");if("signedMessage"in S&&"signature"in S&&(typeof S.signedMessage=="string"||S.signedMessage instanceof Uint8Array)&&S.signature instanceof Uint8Array)f=typeof S.signedMessage=="string"?S.signedMessage:new TextDecoder().decode(S.signedMessage),g=S.signature;else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")}else{if(!("signMessage"in $)||typeof $.signMessage!="function"||!("publicKey"in $)||typeof $!="object"||!$.publicKey||!("toBase58"in $.publicKey)||typeof $.publicKey.toBase58!="function")throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");f=[`${R.host} wants you to sign in with your Solana account:`,$.publicKey.toBase58(),..._?["",_,""]:[""],"Version: 1",`URI: ${R.href}`,`Issued At: ${(i=(a=w?.signInWithSolana)===null||a===void 0?void 0:a.issuedAt)!==null&&i!==void 0?i:new Date().toISOString()}`,...!((r=w?.signInWithSolana)===null||r===void 0)&&r.notBefore?[`Not Before: ${w.signInWithSolana.notBefore}`]:[],...!((n=w?.signInWithSolana)===null||n===void 0)&&n.expirationTime?[`Expiration Time: ${w.signInWithSolana.expirationTime}`]:[],...!((o=w?.signInWithSolana)===null||o===void 0)&&o.chainId?[`Chain ID: ${w.signInWithSolana.chainId}`]:[],...!((c=w?.signInWithSolana)===null||c===void 0)&&c.nonce?[`Nonce: ${w.signInWithSolana.nonce}`]:[],...!((l=w?.signInWithSolana)===null||l===void 0)&&l.requestId?[`Request ID: ${w.signInWithSolana.requestId}`]:[],...!((u=(d=w?.signInWithSolana)===null||d===void 0?void 0:d.resources)===null||u===void 0)&&u.length?["Resources:",...w.signInWithSolana.resources.map(S=>`- ${S}`)]:[]].join(`
`);const L=await $.signMessage(new TextEncoder().encode(f),"utf8");if(!L||!(L instanceof Uint8Array))throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");g=L}}try{const{data:y,error:b}=await P(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"solana",message:f,signature:et(g)},!((m=e.options)===null||m===void 0)&&m.captchaToken?{gotrue_meta_security:{captcha_token:(p=e.options)===null||p===void 0?void 0:p.captchaToken}}:null),xform:xe});if(b)throw b;if(!y||!y.session||!y.user){const _=new ut;return this._returnResult({data:{user:null,session:null},error:_})}return y.session&&(await this._saveSession(y.session),await this._notifyAllSubscribers("SIGNED_IN",y.session)),this._returnResult({data:Object.assign({},y),error:b})}catch(y){if(O(y))return this._returnResult({data:{user:null,session:null},error:y});throw y}}async _exchangeCodeForSession(e,t){const a=t?.flowId!=null,i=a?ps(t?.flowId):ce()?ps(hi(window.location.href)[Ze]):null;a&&!i&&this._debug("#_exchangeCodeForSession()","provided flowId is not a valid flow id",t?.flowId);const{verifier:r,flowId:n}=a&&!i?{verifier:null,flowId:null}:await El(this.storage,this.storageKey,i),[o,c]=(r??"").split("/");try{if(!o&&this.flowType==="pkce")throw new dl;const{data:l,error:d}=await P(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:o},xform:xe});if(await Ee(this.storage,this.storageKey,n),d)throw d;if(!l||!l.session||!l.user){const u=new ut;return this._returnResult({data:{user:null,session:null,redirectType:null},error:u})}return l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers(c==="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",l.session)),this._returnResult({data:Object.assign(Object.assign({},l),{redirectType:c??null}),error:d})}catch(l){if(await Ee(this.storage,this.storageKey,n),O(l))return this._returnResult({data:{user:null,session:null,redirectType:null},error:l});throw l}}async signInWithIdToken(e){try{const{options:t,provider:a,token:i,access_token:r,nonce:n}=e,o=await P(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:a,id_token:i,access_token:r,nonce:n,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:xe}),{data:c,error:l}=o;if(l)return this._returnResult({data:{user:null,session:null},error:l});if(!c||!c.session||!c.user){const d=new ut;return this._returnResult({data:{user:null,session:null},error:d})}return c.session&&(await this._saveSession(c.session),await this._notifyAllSubscribers("SIGNED_IN",c.session)),this._returnResult({data:c,error:l})}catch(t){if(O(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOtp(e){var t,a,i,r,n;let o=null;try{if("email"in e){const{email:c,options:l}=e;let d=null,u=null;this.flowType==="pkce"&&([d,u,o]=await this._getCodeChallengeAndMethod());const{error:m}=await P(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:c,data:(t=l?.data)!==null&&t!==void 0?t:{},create_user:(a=l?.shouldCreateUser)!==null&&a!==void 0?a:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},code_challenge:d,code_challenge_method:u},redirectTo:this._maybeAppendFlowIdToRedirect(l?.emailRedirectTo,o)});return this._returnResult({data:{user:null,session:null},error:m})}if("phone"in e){const{phone:c,options:l}=e,{data:d,error:u}=await P(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:c,data:(i=l?.data)!==null&&i!==void 0?i:{},create_user:(r=l?.shouldCreateUser)!==null&&r!==void 0?r:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},channel:(n=l?.channel)!==null&&n!==void 0?n:"sms"}});return this._returnResult({data:{user:null,session:null,messageId:d?.message_id},error:u})}throw new ns("You must provide either an email or phone number.")}catch(c){if(await Ee(this.storage,this.storageKey,o),O(c))return this._returnResult({data:{user:null,session:null},error:c});throw c}}async verifyOtp(e){var t,a;try{let i,r;"options"in e&&(i=(t=e.options)===null||t===void 0?void 0:t.redirectTo,r=(a=e.options)===null||a===void 0?void 0:a.captchaToken);const{data:n,error:o}=await P(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:r}}),redirectTo:i,xform:xe});if(o)throw o;if(!n)throw new Error("An error occurred on token verification.");const c=n.session,l=n.user;return c?.access_token&&(await this._saveSession(c),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",c)),this._returnResult({data:{user:l,session:c},error:null})}catch(i){if(O(i))return this._returnResult({data:{user:null,session:null},error:i});throw i}}async signInWithSSO(e){var t,a,i,r;let n=null;try{let o=null,c=null;this.flowType==="pkce"&&([o,c,n]=await this._getCodeChallengeAndMethod());const l=await P(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:this._maybeAppendFlowIdToRedirect((t=e.options)===null||t===void 0?void 0:t.redirectTo,n)}),!((a=e?.options)===null||a===void 0)&&a.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:o,code_challenge_method:c}),headers:this.headers,xform:Ml});return!((i=l.data)===null||i===void 0)&&i.url&&ce()&&!(!((r=e.options)===null||r===void 0)&&r.skipBrowserRedirect)&&window.location.assign(l.data.url),this._returnResult(l)}catch(o){if(await Ee(this.storage,this.storageKey,n),O(o))return this._returnResult({data:null,error:o});throw o}}async reauthenticate(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._reauthenticate()):await this._reauthenticate()}async _reauthenticate(){try{return await this._useSession(async e=>{const{data:{session:t},error:a}=e;if(a)throw a;if(!t)throw new oe;const{error:i}=await P(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return this._returnResult({data:{user:null,session:null},error:i})})}catch(e){if(O(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async resend(e){let t=null;try{const a=`${this.url}/resend`;if("email"in e){const{email:i,type:r,options:n}=e;let o=null,c=null;this.flowType==="pkce"&&([o,c,t]=await this._getCodeChallengeAndMethod());const{error:l}=await P(this.fetch,"POST",a,{headers:this.headers,body:{email:i,type:r,gotrue_meta_security:{captcha_token:n?.captchaToken},code_challenge:o,code_challenge_method:c},redirectTo:this._maybeAppendFlowIdToRedirect(n?.emailRedirectTo,t)});return l&&await Ee(this.storage,this.storageKey,t),this._returnResult({data:{user:null,session:null},error:l})}else if("phone"in e){const{phone:i,type:r,options:n}=e,{data:o,error:c}=await P(this.fetch,"POST",a,{headers:this.headers,body:{phone:i,type:r,gotrue_meta_security:{captcha_token:n?.captchaToken}}});return this._returnResult({data:{user:null,session:null,messageId:o?.message_id},error:c})}throw new ns("You must provide either an email or phone number and a type")}catch(a){if(await Ee(this.storage,this.storageKey,t),O(a))return this._returnResult({data:{user:null,session:null},error:a});throw a}}async getSession(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>this._useSession(async e=>e)):await this._useSession(async e=>e)}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const a=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),i=(async()=>(await a,await t()))();return this.pendingInLock.push((async()=>{try{await i}catch{}})()),i}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const a=t();for(this.pendingInLock.push((async()=>{try{await a}catch{}})()),await a;this.pendingInLock.length;){const i=[...this.pendingInLock];await Promise.all(i),this.pendingInLock.splice(0,i.length)}return await a}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lock!=null&&!this.lockAcquired&&this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null;const t=await he(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const a=e.expires_at?e.expires_at*1e3-Date.now()<zs:!1;if(this._debug("#__loadSession()",`session has${a?"":" not"} expired`,"expires_at",e.expires_at),!a)return{data:{session:await this._hydrateSessionUser(e)},error:null};const{data:i,error:r}=await this._callRefreshToken(e.refresh_token);if(r){const n=await he(this.storage,this.storageKey);return n&&this._isValidSession(n)&&n.expires_at&&n.expires_at*1e3>Date.now()?this._returnResult({data:{session:await this._hydrateSessionUser(n)},error:null}):this._returnResult({data:{session:null},error:r})}return this._returnResult({data:{session:i},error:null})}finally{this._debug("#__loadSession()","end")}}async _hydrateSessionUser(e){if(this.userStorage){const t=await he(this.userStorage,this.storageKey+"-user");e.user=t?.user?t.user:Fs()}if(this.storage.isServer&&e.user&&!e.user.__isUserNotAvailableProxy){const t={value:this.suppressGetSessionWarning};e.user=jl(e.user,t),t.value&&(this.suppressGetSessionWarning=!0)}return e}async getUser(e){if(e)return await this._getUser(e);await this.initializePromise;let t;return this.lock!=null?t=await this._acquireLock(this.lockAcquireTimeout,async()=>await this._getUser()):t=await this._getUser(),t.data.user&&(this.suppressGetSessionWarning=!0),t}async _getUser(e){try{return e?await P(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:tt}):await this._useSession(async t=>{var a,i,r;const{data:n,error:o}=t;if(o)throw o;return!(!((a=n.session)===null||a===void 0)&&a.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new oe}:await P(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(r=(i=n.session)===null||i===void 0?void 0:i.access_token)!==null&&r!==void 0?r:void 0,xform:tt})})}catch(t){if(O(t))return rs(t)&&await this._removeSession(),this._returnResult({data:{user:null},error:t});throw t}}async updateUser(e,t={}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._updateUser(e,t)):await this._updateUser(e,t)}async _updateUser(e,t={}){let a=null;try{return await this._useSession(async i=>{const{data:r,error:n}=i;if(n)throw n;if(!r.session)throw new oe;const o=r.session;let c=null,l=null;this.flowType==="pkce"&&e.email!=null&&([c,l,a]=await this._getCodeChallengeAndMethod());const{data:d,error:u}=await P(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t?.emailRedirectTo,a),body:Object.assign(Object.assign({},e),{code_challenge:c,code_challenge_method:l}),jwt:o.access_token,xform:tt});if(u)throw u;return o.user=d.user,await this._saveSession(o),await this._notifyAllSubscribers("USER_UPDATED",o),this._returnResult({data:{user:o.user},error:null})})}catch(i){if(await Ee(this.storage,this.storageKey,a),O(i))return this._returnResult({data:{user:null},error:i});throw i}}async setSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._setSession(e)):await this._setSession(e)}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new oe;const t=Date.now()/1e3;let a=t,i=!0,r=null;const{payload:n}=ls(e.access_token);if(n.exp&&(a=n.exp,i=a<=t),i){const{data:o,error:c}=await this._callRefreshToken(e.refresh_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});if(!o)return{data:{user:null,session:null},error:null};r=o}else{const{data:o,error:c}=await this._getUser(e.access_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});r={access_token:e.access_token,refresh_token:e.refresh_token,user:o.user,token_type:"bearer",expires_in:a-t,expires_at:a},await this._saveSession(r),await this._notifyAllSubscribers("SIGNED_IN",r)}return this._returnResult({data:{user:r.user,session:r},error:null})}catch(t){if(O(t))return this._returnResult({data:{session:null,user:null},error:t});throw t}}async refreshSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._refreshSession(e)):await this._refreshSession(e)}async _refreshSession(e){try{return await this._useSession(async t=>{var a;if(!e){const{data:n,error:o}=t;if(o)throw o;e=(a=n.session)!==null&&a!==void 0?a:void 0}if(!e?.refresh_token)throw new oe;const{data:i,error:r}=await this._callRefreshToken(e.refresh_token);return r?this._returnResult({data:{user:null,session:null},error:r}):i?this._returnResult({data:{user:i.user,session:i},error:null}):this._returnResult({data:{user:null,session:null},error:null})})}catch(t){if(O(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async _getSessionFromURL(e,t){var a;try{if(!ce())throw new os("No browser detected.");if(e.error||e.error_description||e.error_code)throw new os(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new ri("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new os("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new ri("No code detected.");const{data:w,error:$}=await this._exchangeCodeForSession(e.code,{flowId:e[Ze]});if($)throw $;const R=new URL(window.location.href);return R.searchParams.delete("code"),R.searchParams.delete(Ze),window.history.replaceState(window.history.state,"",R.toString()),{data:{session:w.session,redirectType:(a=w.redirectType)!==null&&a!==void 0?a:null},error:null}}const{provider_token:i,provider_refresh_token:r,access_token:n,refresh_token:o,expires_in:c,expires_at:l,token_type:d}=e;if(!n||!c||!o||!d)throw new os("No session defined in URL");const u=Math.round(Date.now()/1e3),m=parseInt(c);let p=u+m;l&&(p=parseInt(l));const f=p-u;f*1e3<=qe&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${f}s, should have been closer to ${m}s`);const g=p-m;u-g>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",g,p,u):u-g<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",g,p,u);const{data:y,error:b}=await this._getUser(n);if(b)throw b;const _={provider_token:i,provider_refresh_token:r,access_token:n,expires_in:m,expires_at:p,refresh_token:o,token_type:d,user:y.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),this._returnResult({data:{session:_,redirectType:e.type},error:null})}catch(i){if(O(i))return this._returnResult({data:{session:null,redirectType:null},error:i});throw i}}_isImplicitGrantCallback(e){return typeof this.detectSessionInUrl=="function"?this.detectSessionInUrl(new URL(window.location.href),e):!!(e.access_token||e.error||e.error_description||e.error_code)}async _isPKCECallback(e){if(!e.code)return!1;const t=ps(e[Ze]);return t&&await he(this.storage,St(this.storageKey,t))?!0:!!await he(this.storage,`${this.storageKey}-code-verifier`)}async signOut(e={scope:"global"}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._signOut(e)):await this._signOut(e)}async _signOut({scope:e="global"}={}){return await this._useSession(async t=>{var a;const i=async()=>{await this._removeSession()},{data:r,error:n}=t;if(n&&!rs(n))return e==="local"&&It(n)&&await i(),this._returnResult({error:n});const o=(a=r.session)===null||a===void 0?void 0:a.access_token;let c=null;const l=d=>{if(c)throw c.thrown;return d};if(e==="local")try{await i()}catch(d){c={thrown:d}}if(o){const{error:d}=await this.admin.signOut(o,e);if(d&&!(ii(d)&&(d.status===404||d.status===401||d.status===403)||rs(d)))return l(this._returnResult({error:d}))}return e==="global"&&await i(),l(this._returnResult({error:null}))})}onAuthStateChange(e){const t=gl(),a={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,a),(async()=>(await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>{this._emitInitialSession(t)}):await this._emitInitialSession(t)))(),{data:{subscription:a}}}async _emitInitialSession(e){return await this._useSession(async t=>{var a,i;try{const{data:{session:r},error:n}=t;if(n)throw n;await((a=this.stateChangeEmitters.get(e))===null||a===void 0?void 0:a.callback("INITIAL_SESSION",r)),this._debug("INITIAL_SESSION","callback id",e,"session",r)}catch(r){if(await((i=this.stateChangeEmitters.get(e))===null||i===void 0?void 0:i.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",r),oi(r))return;rs(r)||It(r)||ii(r)&&(r.code==="refresh_token_not_found"||r.code==="refresh_token_already_used"||r.code==="session_expired")?console.warn(r):console.error(r)}})}async resetPasswordForEmail(e,t={}){let a=null,i=null,r=null;this.flowType==="pkce"&&([a,i,r]=await this._getCodeChallengeAndMethod(!0));try{return await P(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:a,code_challenge_method:i,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t.redirectTo,r)})}catch(n){if(await Ee(this.storage,this.storageKey,r),O(n))return this._returnResult({data:null,error:n});throw n}}async getUserIdentities(){var e;try{const{data:t,error:a}=await this.getUser();if(a)throw a;return this._returnResult({data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null})}catch(t){if(O(t))return this._returnResult({data:null,error:t});throw t}}async linkIdentity(e){return"token"in e?this.linkIdentityIdToken(e):this.linkIdentityOAuth(e)}async linkIdentityOAuth(e){var t;let a=null;try{const{data:i,error:r}=await this._useSession(async n=>{var o,c,l,d,u;const{data:m,error:p}=n;if(p)throw p;const{url:f,flowId:g}=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(o=e.options)===null||o===void 0?void 0:o.redirectTo,scopes:(c=e.options)===null||c===void 0?void 0:c.scopes,queryParams:(l=e.options)===null||l===void 0?void 0:l.queryParams,skipBrowserRedirect:!0});return a=g,await P(this.fetch,"GET",f,{headers:this.headers,jwt:(u=(d=m.session)===null||d===void 0?void 0:d.access_token)!==null&&u!==void 0?u:void 0})});if(r)throw r;return ce()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(i?.url),this._returnResult({data:{provider:e.provider,url:i?.url,flowId:a},error:null})}catch(i){if(O(i))return this._returnResult({data:{provider:e.provider,url:null,flowId:a},error:i});throw i}}async linkIdentityIdToken(e){return await this._useSession(async t=>{var a;try{const{error:i,data:{session:r}}=t;if(i)throw i;const{options:n,provider:o,token:c,access_token:l,nonce:d}=e,u=await P(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,jwt:(a=r?.access_token)!==null&&a!==void 0?a:void 0,body:{provider:o,id_token:c,access_token:l,nonce:d,link_identity:!0,gotrue_meta_security:{captcha_token:n?.captchaToken}},xform:xe}),{data:m,error:p}=u;return p?this._returnResult({data:{user:null,session:null},error:p}):!m||!m.session||!m.user?this._returnResult({data:{user:null,session:null},error:new ut}):(m.session&&(await this._saveSession(m.session),await this._notifyAllSubscribers("USER_UPDATED",m.session)),this._returnResult({data:m,error:p}))}catch(i){if(await Ee(this.storage,this.storageKey,null),O(i))return this._returnResult({data:{user:null,session:null},error:i});throw i}})}async unlinkIdentity(e){try{return await this._useSession(async t=>{var a,i;const{data:r,error:n}=t;if(n)throw n;return await P(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(i=(a=r.session)===null||a===void 0?void 0:a.access_token)!==null&&i!==void 0?i:void 0})})}catch(t){if(O(t))return this._returnResult({data:null,error:t});throw t}}async _refreshAccessToken(e){const t="#_refreshAccessToken()";this._debug(t,"begin");try{const a=Date.now();return await bl(async i=>(i>0&&await _l(200*Math.pow(2,i-1)),this._debug(t,"refreshing attempt",i),await P(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:xe})),(i,r)=>{const n=200*Math.pow(2,i);return r&&It(r)&&Date.now()+n-a<qe})}catch(a){if(this._debug(t,"error",a),O(a))return this._returnResult({data:{session:null,user:null},error:a});throw a}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const{url:a,flowId:i}=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",a),ce()&&!t.skipBrowserRedirect&&window.location.assign(a),{data:{provider:e,url:a,flowId:i},error:null}}async _recoverAndRefresh(){var e,t;const a="#_recoverAndRefresh()";this._debug(a,"begin");try{const i=await he(this.storage,this.storageKey);if(i&&this.userStorage){let n=await he(this.userStorage,this.storageKey+"-user");!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!n&&(n={user:i.user},await Ne(this.userStorage,this.storageKey+"-user",n)),i.user=(e=n?.user)!==null&&e!==void 0?e:Fs()}else if(i&&!i.user&&!i.user){const n=await he(this.storage,this.storageKey+"-user");n&&n?.user?(i.user=n.user,await ge(this.storage,this.storageKey+"-user"),await Ne(this.storage,this.storageKey,i)):i.user=Fs()}if(this._debug(a,"session from storage",i),!this._isValidSession(i)){this._debug(a,"session is not valid"),i!==null&&await this._removeSession();return}const r=((t=i.expires_at)!==null&&t!==void 0?t:1/0)*1e3-Date.now()<zs;if(this._debug(a,`session has${r?"":" not"} expired with margin of ${zs}s`),r){if(this.autoRefreshToken&&i.refresh_token){const{error:n}=await this._callRefreshToken(i.refresh_token);n&&(oi(n)?this._debug(a,"refresh discarded by commit guard",n):this._debug(a,"refresh failed",n))}}else if(i.user&&i.user.__isUserNotAvailableProxy===!0)try{const{data:n,error:o}=await this._getUser(i.access_token);!o&&n?.user?(i.user=n.user,await this._saveSession(i),await this._notifyAllSubscribers("SIGNED_IN",i)):this._debug(a,"could not get user data, skipping SIGNED_IN notification")}catch(n){console.error("Error getting user data:",n),this._debug(a,"error getting user data, skipping SIGNED_IN notification",n)}else await this._notifyAllSubscribers("SIGNED_IN",i)}catch(i){this._debug(a,"error",i),It(i)?console.warn(i):console.error(i);return}finally{this._debug(a,"end")}}async _callRefreshToken(e){var t,a;if(!e)throw new oe;if(this.refreshingDeferred)return this.refreshingDeferred.promise;if(this.lastRefreshFailure&&this.lastRefreshFailure.refreshToken===e&&Date.now()<this.lastRefreshFailure.expiresAt)return this._debug("#_callRefreshToken()","returning cached failure (cooldown active)"),this.lastRefreshFailure.result;const i="#_callRefreshToken()";this._debug(i,"begin");try{this.refreshingDeferred=new Rs,this.refreshingDeferred.promise.then(void 0,()=>{});const r=await he(this.storage,this.storageKey),{data:n,error:o}=await this._refreshAccessToken(e);if(o)throw o;if(!n.session)throw new oe;const c=await he(this.storage,this.storageKey);if(r!==null&&(c===null||c.refresh_token!==r.refresh_token)){this._debug(i,"commit guard: storage changed since refresh started, discarding rotated tokens",{startedWith:"present",nowHolds:c?"replaced":"cleared"});const m={data:null,error:new ni};return this.refreshingDeferred.resolve(m),m}const d=this._sessionRemovalEpoch;if(await this._saveSession(n.session),this._sessionRemovalEpoch!==d){this._debug(i,"commit guard (post-save): _removeSession ran during _saveSession, undoing write"),await ge(this.storage,this.storageKey),this.userStorage&&await ge(this.userStorage,this.storageKey+"-user");const m={data:null,error:new ni};return this.refreshingDeferred.resolve(m),m}await this._notifyAllSubscribers("TOKEN_REFRESHED",n.session);const u={data:n.session,error:null};return this.lastRefreshFailure=null,this.refreshingDeferred.resolve(u),u}catch(r){if(this._debug(i,"error",r),O(r)){const n={data:null,error:r};if(!It(r)){const o=await he(this.storage,this.storageKey);!!(o?.expires_at&&o.expires_at*1e3>Date.now())?this._debug(i,"proactive refresh failed, access token still valid — preserving session"):await this._removeSession()}return this.lastRefreshFailure={refreshToken:e,result:n,expiresAt:Date.now()+tl},(t=this.refreshingDeferred)===null||t===void 0||t.resolve(n),n}throw(a=this.refreshingDeferred)===null||a===void 0||a.reject(r),r}finally{this.refreshingDeferred=null,this._debug(i,"end")}}async _notifyAllSubscribers(e,t,a=!0){if(this._pendingInitNotifications!==null&&a){this._pendingInitNotifications.push({event:e,session:t,broadcast:a});return}const i=`#_notifyAllSubscribers(${e})`;this._debug(i,"begin",t,`broadcast = ${a}`);try{this.broadcastChannel&&a&&this.broadcastChannel.postMessage({event:e,session:t});const r=[],n=Array.from(this.stateChangeEmitters.values()).map(async o=>{try{await o.callback(e,t)}catch(c){r.push(c)}});if(await Promise.all(n),r.length>0){for(let o=0;o<r.length;o+=1)console.error(r[o]);throw r[0]}}finally{this._debug(i,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0;const t=Object.assign({},e),a=t.user&&t.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!a&&t.user&&await Ne(this.userStorage,this.storageKey+"-user",{user:t.user});const i=Object.assign({},t);delete i.user;const r=pi(i);await Ne(this.storage,this.storageKey,r)}else{const i=pi(t);await Ne(this.storage,this.storageKey,i)}}async _removeSession(){this._sessionRemovalEpoch+=1,this._debug("#_removeSession()"),this.lastRefreshFailure=null,this.suppressGetSessionWarning=!1,await ge(this.storage,this.storageKey),await Tl(this.storage,this.storageKey),await ge(this.storage,this.storageKey+"-user"),this.userStorage&&await ge(this.userStorage,this.storageKey+"-user"),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&ce()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval(()=>this._autoRefreshTokenTick(),qe);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e);const t=setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0);this.autoRefreshTickTimeout=t,t&&typeof t=="object"&&typeof t.unref=="function"?t.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(t)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e);const t=this.autoRefreshTickTimeout;this.autoRefreshTickTimeout=null,t&&clearTimeout(t)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async dispose(){var e;this._removeVisibilityChangedCallback(),await this._stopAutoRefresh(),(e=this.broadcastChannel)===null||e===void 0||e.close(),this.broadcastChannel=null,this.stateChangeEmitters.clear()}async _autoRefreshTokenTick(){if(this._debug("#_autoRefreshTokenTick()","begin"),this.lock!=null){try{await this._acquireLock(0,async()=>{try{const e=Date.now();try{return await this._useSession(async t=>{const{data:{session:a}}=t;if(!a||!a.refresh_token||!a.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const i=Math.floor((a.expires_at*1e3-e)/qe);this._debug("#_autoRefreshTokenTick()",`access token expires in ${i} ticks, a tick lasts ${qe}ms, refresh threshold is ${Nt} ticks`),i<=Nt&&await this._callRefreshToken(a.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e instanceof zl)this._debug("auto refresh token tick lock not available");else throw e}return}if(this.refreshingDeferred!==null){this._debug("#_autoRefreshTokenTick()","refresh already in flight, skipping");return}try{const e=Date.now();try{await this._useSession(async t=>{const{data:{session:a}}=t;if(!a||!a.refresh_token||!a.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const i=Math.floor((a.expires_at*1e3-e)/qe);this._debug("#_autoRefreshTokenTick()",`access token expires in ${i} ticks, a tick lasts ${qe}ms, refresh threshold is ${Nt} ticks`),i<=Nt&&await this._callRefreshToken(a.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!ce()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>{try{await this._onVisibilityChanged(!1)}catch(e){this._debug("#visibilityChangedCallback","error",e)}},window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;if(this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"){if(this.autoRefreshToken&&this._startAutoRefresh(),!e)if(await this.initializePromise,this.lock!=null)await this._acquireLock(this.lockAcquireTimeout,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()});else{if(document.visibilityState!=="visible"){this._debug(t,"visibilityState is no longer visible, skipping recovery");return}await this._recoverAndRefresh()}}else document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,a){let i=a?.redirectTo,r=null,n=null,o=null;this.flowType==="pkce"&&([r,n,o]=await this._getCodeChallengeAndMethod(),i=this._maybeAppendFlowIdToRedirect(i,o));const c=[`provider=${encodeURIComponent(t)}`];if(i&&c.push(`redirect_to=${encodeURIComponent(i)}`),a?.scopes&&c.push(`scopes=${encodeURIComponent(a.scopes)}`),r!=null&&n!=null){const l=new URLSearchParams({code_challenge:`${encodeURIComponent(r)}`,code_challenge_method:`${encodeURIComponent(n)}`});c.push(l.toString())}if(a?.queryParams){const l=new URLSearchParams(a.queryParams);c.push(l.toString())}return a?.skipBrowserRedirect&&c.push(`skip_http_redirect=${a.skipBrowserRedirect}`),{url:`${e}?${c.join("&")}`,flowId:o}}_maybeAppendFlowIdToRedirect(e,t){return!e||!t||!this.experimental.appendPkceFlowIdToRedirects?e??void 0:Al(e,t)}async _getCodeChallengeAndMethod(e=!1){return Ll(this.storage,this.storageKey,e,t=>this._debug("#_getCodeChallengeAndMethod()","evicted oldest pending PKCE verifier slot",t))}async _unenroll(e){try{return await this._useSession(async t=>{var a;const{data:i,error:r}=t;return r?this._returnResult({data:null,error:r}):await P(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(a=i?.session)===null||a===void 0?void 0:a.access_token})})}catch(t){if(O(t))return this._returnResult({data:null,error:t});throw t}}async _enroll(e){try{return await this._useSession(async t=>{var a,i;const{data:r,error:n}=t;if(n)return this._returnResult({data:null,error:n});const o=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:e.factorType==="totp"?{issuer:e.issuer}:{}),{data:c,error:l}=await P(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:(a=r?.session)===null||a===void 0?void 0:a.access_token});return l?this._returnResult({data:null,error:l}):(e.factorType==="totp"&&c.type==="totp"&&(!((i=c?.totp)===null||i===void 0)&&i.qr_code)&&(c.totp.qr_code=`data:image/svg+xml;utf-8,${c.totp.qr_code}`),this._returnResult({data:c,error:null}))})}catch(t){if(O(t))return this._returnResult({data:null,error:t});throw t}}async _verify(e){const t=async()=>{try{return await this._useSession(async a=>{var i;const{data:r,error:n}=a;if(n)return this._returnResult({data:null,error:n});const o=Object.assign({challenge_id:e.challengeId},"webauthn"in e?{webauthn:Object.assign(Object.assign({},e.webauthn),{credential_response:e.webauthn.type==="create"?wi(e.webauthn.credential_response):ki(e.webauthn.credential_response)})}:{code:e.code}),{data:c,error:l}=await P(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:o,headers:this.headers,jwt:(i=r?.session)===null||i===void 0?void 0:i.access_token});return l?this._returnResult({data:null,error:l}):(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+c.expires_in},c)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",c),this._returnResult({data:c,error:l}))})}catch(a){if(O(a))return this._returnResult({data:null,error:a});throw a}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challenge(e){const t=async()=>{try{return await this._useSession(async a=>{var i;const{data:r,error:n}=a;if(n)return this._returnResult({data:null,error:n});const o=await P(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:e,headers:this.headers,jwt:(i=r?.session)===null||i===void 0?void 0:i.access_token});if(o.error)return o;const{data:c}=o;if(c.type!=="webauthn")return{data:c,error:null};switch(c.webauthn.type){case"create":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:bi(c.webauthn.credential_options.publicKey)})})}),error:null};case"request":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:yi(c.webauthn.credential_options.publicKey)})})}),error:null}}})}catch(a){if(O(a))return this._returnResult({data:null,error:a});throw a}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challengeAndVerify(e){const{data:t,error:a}=await this._challenge({factorId:e.factorId});return a?this._returnResult({data:null,error:a}):await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){var e;const{data:{user:t},error:a}=await this.getUser();if(a)return{data:null,error:a};const i={all:[],phone:[],totp:[],webauthn:[],recovery_code:[]};for(const r of(e=t?.factors)!==null&&e!==void 0?e:[])i.all.push(r),r.status==="verified"&&r.factor_type in i&&Array.isArray(i[r.factor_type])&&i[r.factor_type].push(r);return{data:i,error:null}}async _getAuthenticatorAssuranceLevel(e){var t,a,i,r;if(e)try{const{payload:p}=ls(e);let f=null;p.aal&&(f=p.aal);let g=f;const{data:{user:y},error:b}=await this.getUser(e);if(b)return this._returnResult({data:null,error:b});((a=(t=y?.factors)===null||t===void 0?void 0:t.filter($=>$.status==="verified"))!==null&&a!==void 0?a:[]).length>0&&(g="aal2");const w=p.amr||[];return{data:{currentLevel:f,nextLevel:g,currentAuthenticationMethods:w},error:null}}catch(p){if(O(p))return this._returnResult({data:null,error:p});throw p}const{data:{session:n},error:o}=await this.getSession();if(o)return this._returnResult({data:null,error:o});if(!n)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const{payload:c}=ls(n.access_token);let l=null;c.aal&&(l=c.aal);let d=l;((r=(i=n.user.factors)===null||i===void 0?void 0:i.filter(p=>p.status==="verified"))!==null&&r!==void 0?r:[]).length>0&&(d="aal2");const m=c.amr||[];return{data:{currentLevel:l,nextLevel:d,currentAuthenticationMethods:m},error:null}}async _getRecoveryCodesStatus(){Ot(this.experimental);try{return await this._useSession(async e=>{var t;const{data:a,error:i}=e;if(i)return this._returnResult({data:null,error:i});const{data:r,error:n}=await P(this.fetch,"GET",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=a?.session)===null||t===void 0?void 0:t.access_token});return n?this._returnResult({data:null,error:n}):this._returnResult({data:r,error:null})})}catch(e){if(O(e))return this._returnResult({data:null,error:e});throw e}}async _generateRecoveryCodes(e){Ot(this.experimental);try{return await this._useSession(async t=>{var a;const{data:i,error:r}=t;if(r)return this._returnResult({data:null,error:r});const{data:n,error:o}=await P(this.fetch,"POST",`${this.url}/factors/recovery-codes`,{body:e?.friendlyName?{friendly_name:e.friendlyName}:void 0,headers:this.headers,jwt:(a=i?.session)===null||a===void 0?void 0:a.access_token});return o?this._returnResult({data:null,error:o}):this._returnResult({data:n,error:null})})}catch(t){if(O(t))return this._returnResult({data:null,error:t});throw t}}async _verifyRecoveryCode(e){Ot(this.experimental);const t=async()=>{try{return await this._useSession(async a=>{var i;const{data:r,error:n}=a;if(n)return this._returnResult({data:null,error:n});const{data:o,error:c}=await P(this.fetch,"POST",`${this.url}/factors/recovery-codes/verify`,{body:{code:e.code},headers:this.headers,jwt:(i=r?.session)===null||i===void 0?void 0:i.access_token});if(c)return this._returnResult({data:null,error:c});const l=Object.assign({expires_at:Ir(o.expires_in)},o);return await this._saveSession(l),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",l),this._returnResult({data:o,error:null})})}catch(a){if(O(a))return this._returnResult({data:null,error:a});throw a}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _regenerateRecoveryCodes(){Ot(this.experimental);try{return await this._useSession(async e=>{var t;const{data:a,error:i}=e;if(i)return this._returnResult({data:null,error:i});const{data:r,error:n}=await P(this.fetch,"POST",`${this.url}/factors/recovery-codes/regenerate`,{headers:this.headers,jwt:(t=a?.session)===null||t===void 0?void 0:t.access_token});return n?this._returnResult({data:null,error:n}):this._returnResult({data:r,error:null})})}catch(e){if(O(e))return this._returnResult({data:null,error:e});throw e}}async _unenrollRecoveryCodes(){Ot(this.experimental);try{return await this._useSession(async e=>{var t;const{data:a,error:i}=e;if(i)return this._returnResult({data:null,error:i});const{data:r,error:n}=await P(this.fetch,"DELETE",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=a?.session)===null||t===void 0?void 0:t.access_token});return n?this._returnResult({data:null,error:n}):this._returnResult({data:r,error:null})})}catch(e){if(O(e))return this._returnResult({data:null,error:e});throw e}}async _getAuthorizationDetails(e){try{return await this._useSession(async t=>{const{data:{session:a},error:i}=t;return i?this._returnResult({data:null,error:i}):a?await P(this.fetch,"GET",`${this.url}/oauth/authorizations/${e}`,{headers:this.headers,jwt:a.access_token,xform:r=>({data:r,error:null})}):this._returnResult({data:null,error:new oe})})}catch(t){if(O(t))return this._returnResult({data:null,error:t});throw t}}async _approveAuthorization(e,t){try{return await this._useSession(async a=>{const{data:{session:i},error:r}=a;if(r)return this._returnResult({data:null,error:r});if(!i)return this._returnResult({data:null,error:new oe});const n=await P(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:i.access_token,body:{action:"approve"},xform:o=>({data:o,error:null})});return n.data&&n.data.redirect_url&&ce()&&!t?.skipBrowserRedirect&&window.location.assign(n.data.redirect_url),n})}catch(a){if(O(a))return this._returnResult({data:null,error:a});throw a}}async _denyAuthorization(e,t){try{return await this._useSession(async a=>{const{data:{session:i},error:r}=a;if(r)return this._returnResult({data:null,error:r});if(!i)return this._returnResult({data:null,error:new oe});const n=await P(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:i.access_token,body:{action:"deny"},xform:o=>({data:o,error:null})});return n.data&&n.data.redirect_url&&ce()&&!t?.skipBrowserRedirect&&window.location.assign(n.data.redirect_url),n})}catch(a){if(O(a))return this._returnResult({data:null,error:a});throw a}}async _listOAuthGrants(){try{return await this._useSession(async e=>{const{data:{session:t},error:a}=e;return a?this._returnResult({data:null,error:a}):t?await P(this.fetch,"GET",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:t.access_token,xform:i=>({data:i,error:null})}):this._returnResult({data:null,error:new oe})})}catch(e){if(O(e))return this._returnResult({data:null,error:e});throw e}}async _revokeOAuthGrant(e){try{return await this._useSession(async t=>{const{data:{session:a},error:i}=t;return i?this._returnResult({data:null,error:i}):a?(await P(this.fetch,"DELETE",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:a.access_token,query:{client_id:e.clientId},noResolveJson:!0}),{data:{},error:null}):this._returnResult({data:null,error:new oe})})}catch(t){if(O(t))return this._returnResult({data:null,error:t});throw t}}async fetchJwk(e,t={keys:[]}){let a=t.keys.find(o=>o.kid===e);if(a)return a;const i=Date.now();if(a=this.jwks.keys.find(o=>o.kid===e),a&&this.jwks_cached_at+ol>i)return a;const{data:r,error:n}=await P(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(n)throw n;return!r.keys||r.keys.length===0||(this.jwks=r,this.jwks_cached_at=i,a=r.keys.find(o=>o.kid===e),!a)?null:a}async getClaims(e,t={}){try{let a=e;if(!a){const{data:p,error:f}=await this.getSession();if(f||!p.session)return this._returnResult({data:null,error:f});a=p.session.access_token}const{header:i,payload:r,signature:n,raw:{header:o,payload:c}}=ls(a);if(!t?.allowExpired)try{Ol(r.exp)}catch(p){throw new ws(p instanceof Error?p.message:"JWT validation failed")}const l=!i.alg||i.alg.startsWith("HS")||!i.kid||!("crypto"in globalThis&&"subtle"in globalThis.crypto)?null:await this.fetchJwk(i.kid,t?.keys?{keys:t.keys}:t?.jwks);if(!l){const{error:p}=await this.getUser(a);if(p)throw p;return{data:{claims:r,header:i,signature:n},error:null}}const d=Cl(i.alg),u=await crypto.subtle.importKey("jwk",l,d,!0,["verify"]);if(!await crypto.subtle.verify(d,u,n,fl(`${o}.${c}`)))throw new ws("Invalid JWT signature");return{data:{claims:r,header:i,signature:n},error:null}}catch(a){if(O(a))return this._returnResult({data:null,error:a});throw a}}async signInWithPasskey(e){var t,a,i,r;try{if(!xs())return this._returnResult({data:null,error:new Ae("Browser does not support WebAuthn",null)});const{data:n,error:o}=await this._startPasskeyAuthentication({options:{captchaToken:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}});if(o||!n)return this._returnResult({data:null,error:o});const c=yi(n.options),l=(i=(a=e?.options)===null||a===void 0?void 0:a.signal)!==null&&i!==void 0?i:ua.createNewAbortSignal(),{data:d,error:u}=await Mr({publicKey:c,signal:l,mediation:(r=e?.options)===null||r===void 0?void 0:r.mediation});if(u||!d)return this._returnResult({data:null,error:u??new Ae("WebAuthn ceremony failed",null)});const m=ki(d);return this._verifyPasskeyAuthentication({challengeId:n.challenge_id,credential:m})}catch(n){if(O(n))return this._returnResult({data:null,error:n});throw n}}async registerPasskey(e){var t,a;try{if(!xs())return this._returnResult({data:null,error:new Ae("Browser does not support WebAuthn",null)});const{data:i,error:r}=await this._startPasskeyRegistration();if(r||!i)return this._returnResult({data:null,error:r});const n=bi(i.options),o=(a=(t=e?.options)===null||t===void 0?void 0:t.signal)!==null&&a!==void 0?a:ua.createNewAbortSignal(),{data:c,error:l}=await Nr({publicKey:n,signal:o});if(l||!c)return this._returnResult({data:null,error:l??new Ae("WebAuthn ceremony failed",null)});const d=wi(c);return this._verifyPasskeyRegistration({challengeId:i.challenge_id,credential:d})}catch(i){if(O(i))return this._returnResult({data:null,error:i});throw i}}async _startPasskeyRegistration(){try{return await this._useSession(async e=>{const{data:{session:t},error:a}=e;if(a)return this._returnResult({data:null,error:a});if(!t)return this._returnResult({data:null,error:new oe});const{data:i,error:r}=await P(this.fetch,"POST",`${this.url}/passkeys/registration/options`,{headers:this.headers,jwt:t.access_token,body:{}});return r?this._returnResult({data:null,error:r}):this._returnResult({data:i,error:null})})}catch(e){if(O(e))return this._returnResult({data:null,error:e});throw e}}async _verifyPasskeyRegistration(e){try{return await this._useSession(async t=>{const{data:{session:a},error:i}=t;if(i)return this._returnResult({data:null,error:i});if(!a)return this._returnResult({data:null,error:new oe});const{data:r,error:n}=await P(this.fetch,"POST",`${this.url}/passkeys/registration/verify`,{headers:this.headers,jwt:a.access_token,body:{challenge_id:e.challengeId,credential:e.credential}});return n?this._returnResult({data:null,error:n}):this._returnResult({data:r,error:null})})}catch(t){if(O(t))return this._returnResult({data:null,error:t});throw t}}async _startPasskeyAuthentication(e){var t;try{const{data:a,error:i}=await P(this.fetch,"POST",`${this.url}/passkeys/authentication/options`,{headers:this.headers,body:{gotrue_meta_security:{captcha_token:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}}});return i?this._returnResult({data:null,error:i}):this._returnResult({data:a,error:null})}catch(a){if(O(a))return this._returnResult({data:null,error:a});throw a}}async _verifyPasskeyAuthentication(e){try{const{data:t,error:a}=await P(this.fetch,"POST",`${this.url}/passkeys/authentication/verify`,{headers:this.headers,body:{challenge_id:e.challengeId,credential:e.credential},xform:xe});return a?this._returnResult({data:null,error:a}):(t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers("SIGNED_IN",t.session)),this._returnResult({data:t,error:null}))}catch(t){if(O(t))return this._returnResult({data:null,error:t});throw t}}async _listPasskeys(){try{return await this._useSession(async e=>{const{data:{session:t},error:a}=e;if(a)return this._returnResult({data:null,error:a});if(!t)return this._returnResult({data:null,error:new oe});const{data:i,error:r}=await P(this.fetch,"GET",`${this.url}/passkeys`,{headers:this.headers,jwt:t.access_token,xform:n=>({data:n,error:null})});return r?this._returnResult({data:null,error:r}):this._returnResult({data:i,error:null})})}catch(e){if(O(e))return this._returnResult({data:null,error:e});throw e}}async _updatePasskey(e){try{return await this._useSession(async t=>{const{data:{session:a},error:i}=t;if(i)return this._returnResult({data:null,error:i});if(!a)return this._returnResult({data:null,error:new oe});const{data:r,error:n}=await P(this.fetch,"PATCH",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:a.access_token,body:{friendly_name:e.friendlyName}});return n?this._returnResult({data:null,error:n}):this._returnResult({data:r,error:null})})}catch(t){if(O(t))return this._returnResult({data:null,error:t});throw t}}async _deletePasskey(e){try{return await this._useSession(async t=>{const{data:{session:a},error:i}=t;if(i)return this._returnResult({data:null,error:i});if(!a)return this._returnResult({data:null,error:new oe});const{error:r}=await P(this.fetch,"DELETE",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:a.access_token,noResolveJson:!0});return r?this._returnResult({data:null,error:r}):this._returnResult({data:null,error:null})})}catch(t){if(O(t))return this._returnResult({data:null,error:t});throw t}}}Jt.nextInstanceID={};const sc=Jt,ac="2.120.0";function Yt(s){"@babel/helpers - typeof";return Yt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Yt(s)}function ic(s,e){if(Yt(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var a=t.call(s,e);if(Yt(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function rc(s){var e=ic(s,"string");return Yt(e)=="symbol"?e:e+""}function nc(s,e,t){return(e=rc(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function xi(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(s);e&&(a=a.filter(function(i){return Object.getOwnPropertyDescriptor(s,i).enumerable})),t.push.apply(t,a)}return t}function Z(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?xi(Object(t),!0).forEach(function(a){nc(s,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):xi(Object(t)).forEach(function(a){Object.defineProperty(s,a,Object.getOwnPropertyDescriptor(t,a))})}return s}function vt(s){return typeof s=="string"&&s.length>0?s:void 0}function oc(s){return typeof s.EdgeRuntime=="object"&&s.EdgeRuntime!==null?{platform:"edge-runtime",platformVersion:vt(s.SUPABASE_VERSION)}:typeof s.Netlify<"u"?{platform:"netlify-edge"}:{}}function lc(s){var e;const t=s==null||(e=s.match(/\bElectron\/([\w.-]+)/))===null||e===void 0?void 0:e[1];return t?{framework:"electron",frameworkVersion:t}:{}}function cc(s=globalThis){var e,t,a,i,r;const n=vt((e=s.navigator)===null||e===void 0?void 0:e.userAgent);if(n==="Cloudflare-Workers")return{platform:"cloudflare-workers"};if(typeof s.Deno<"u"){var o;return Z(Z({},oc(s)),{},{runtime:"deno",runtimeVersion:vt((o=s.Deno.version)===null||o===void 0?void 0:o.deno)})}if(typeof s.Bun<"u")return{runtime:"bun",runtimeVersion:vt(s.Bun.version)};if(typeof s.EdgeRuntime=="string")return{platform:"vercel-edge-runtime"};if(((t=s.navigator)===null||t===void 0?void 0:t.product)==="ReactNative")return{framework:"react-native"};if(typeof s.document<"u"||typeof s.WorkerGlobalScope<"u")return Z({platform:"browser"},lc(n));const c=(a=s.process)===null||a===void 0?void 0:a.versions,l=vt(c?.electron);return Z({runtime:"node",runtimeVersion:(i=vt((r=s.process)===null||r===void 0?void 0:r.version))===null||i===void 0?void 0:i.replace(/^v/,"")},l?{framework:"electron",frameworkVersion:l}:{})}function dc(s){return[["platform",s.platform],["platform-version",s.platformVersion],["runtime",s.runtime],["runtime-version",s.runtimeVersion],["framework",s.framework],["framework-version",s.frameworkVersion]].filter(([,e])=>e).map(([e,t])=>`${e}=${t}`)}const $a="X-Client-Info",uc={[$a]:[`supabase-js/${ac}`,...dc(cc())].join("; ")},hc={headers:uc},pc={schema:"public"},mc={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},fc={},gc={enabled:!1,respectSamplingDecision:!0};function vc(s){if(!s||typeof s!="string")return null;const e=s.split("-");if(e.length!==4)return null;const[t,a,i,r]=e;if(t.length!==2||a.length!==32||i.length!==16||r.length!==2)return null;const n=/^[0-9a-f]+$/i;return!n.test(t)||!n.test(a)||!n.test(i)||!n.test(r)||a==="00000000000000000000000000000000"||i==="0000000000000000"?null:{version:t,traceId:a,parentId:i,traceFlags:r,isSampled:(parseInt(r,16)&1)===1}}function _c(s,e){if(!s||!e||e.length===0)return!1;let t;if(s instanceof URL)t=s;else try{t=new URL(s)}catch{return!1}for(const a of e)try{if(typeof a=="string"){if(bc(t.hostname,a))return!0}else if(a instanceof RegExp){if(a.test(t.hostname))return!0}else if(typeof a=="function"&&a(t))return!0}catch{continue}return!1}function bc(s,e){if(e===s)return!0;if(e.startsWith("*.")){const t=e.slice(2);if(s.endsWith(t)&&(s===t||s.endsWith("."+t)))return!0}return!1}function yc(s){const e=[];try{const t=new URL(s);e.push(t.hostname)}catch{}return e.push("*.supabase.co","*.supabase.in"),e.push("localhost","127.0.0.1","[::1]"),e}const Ur=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),wc=()=>Headers,Dr=s=>s.startsWith("sb_publishable_")||s.startsWith("sb_secret_"),kc="sb_temp_",Si=new Set,$c=s=>{var e,t;if(!s.startsWith("sb_")||Dr(s)||s.startsWith(kc))return;const a=(e=(t=s.match(/^sb_[a-zA-Z0-9]+_/))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:"unknown";Si.has(a)||(Si.add(a),console.warn("@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type."))},Ws=(s,e,t,a,i,r)=>{const n=Ur(a),o=wc(),c=i?.enabled===!0,l=i?.respectSamplingDecision!==!1,d=c?yc(e):null,u=!(r?.omitApiKeyAsBearer&&Dr(s));return async(m,p)=>{const f=await t();let g=new o(p?.headers);if(g.has("apikey")||g.set("apikey",s),!g.has("Authorization")){const y=f??(u?s:null);y&&g.set("Authorization",`Bearer ${y}`)}if(d){const y=xc(m,d,l);y&&(y.traceparent&&!g.has("traceparent")&&g.set("traceparent",y.traceparent),y.tracestate&&!g.has("tracestate")&&g.set("tracestate",y.tracestate),y.baggage&&!g.has("baggage")&&g.set("baggage",y.baggage))}return n(m,Z(Z({},p),{},{headers:g}))}};let Ei=!1,Ti=!1;function xc(s,e,t){const a=_n();if(!a)return Ei||(Ei=!0,console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")),null;if(!_c(typeof s=="string"||s instanceof URL?s:s.url,e))return null;const i=a();if(!i||!i.traceparent){var r;if(!(i==null||(r=i.carrierKeys)===null||r===void 0)&&r.length&&!Ti){Ti=!0;const n=i.carrierKeys.includes("sentry-trace")?" Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it.":" Configure your tracing SDK to emit W3C trace context on outgoing requests.";console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${i.carrierKeys.join(", ")}] and no W3C traceparent header, so trace headers will not be attached.`+n)}return null}if(t){const n=vc(i.traceparent);if(n&&!n.isSampled)return{traceparent:i.traceparent}}return i}function Ai(s){return typeof s=="boolean"?{enabled:s}:s}function Sc(s){return s.endsWith("/")?s:s+"/"}let Li=!1;function Ec(s){Li||typeof s!="object"||s===null||!("schema"in s)||s.schema===void 0||(Li=!0,console.warn(`@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`))}const Ks=s=>s.toLowerCase()===$a.toLowerCase(),Tc=new Set(["platform","platform-version","platform-architecture","runtime","runtime-version","framework","framework-version","features"]);function Ac(s){return s.replace(/[^\x20-\x7e]|[;%]/gu,e=>Array.from(new TextEncoder().encode(e),t=>"%"+t.toString(16).toUpperCase().padStart(2,"0")).join(""))}function Lc(s){const e=new Set;for(const t of s.split(";").slice(1)){const a=t.split("=")[0].trim().toLowerCase();a&&e.add(a)}return e}function Rc(s,e,t){var a,i;const r=Object.entries(t);if(r.length===0)return s;const n=Object.keys(e??{}).reverse().find(Ks),o=Object.keys(s).reverse().find(Ks);let c=String((a=(i=n!==void 0?e?.[n]:void 0)!==null&&i!==void 0?i:o!==void 0?s[o]:void 0)!==null&&a!==void 0?a:"");const l=Lc(c);for(const[u,m]of r){if(!/^[A-Za-z0-9_-]+$/.test(u))throw new Error(`Invalid global.clientInfo key "${u}": expected only letters, numbers, underscores or hyphens.`);if(Tc.has(u.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${u}": this parameter is reserved by the SDK.`);if(l.has(u.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${u}": the X-Client-Info header already has this parameter.`);if(typeof m!="string"||m.trim()==="")throw new Error(`Invalid global.clientInfo value for "${u}": must be a non-empty string.`);l.add(u.toLowerCase()),c+=`; ${u}=${Ac(m.trim())}`}const d={};for(const[u,m]of Object.entries(s))Ks(u)||(d[u]=m);return d[$a]=c,d}function Ic(s,e){var t,a,i,r,n,o,c;const{db:l,auth:d,realtime:u,global:m}=s,{db:p,auth:f,realtime:g,global:y}=e,b=Ai(s.tracePropagation),_=Ai(e.tracePropagation),w={db:Z(Z({},p),l),auth:Z(Z({},f),d),realtime:Z(Z({},g),u),storage:{},global:Z(Z(Z({},y),m),{},{headers:Rc(Z(Z({},(t=y?.headers)!==null&&t!==void 0?t:{}),(a=m?.headers)!==null&&a!==void 0?a:{}),m?.headers,(i=m?.clientInfo)!==null&&i!==void 0?i:{})}),tracePropagation:{enabled:(r=(n=b?.enabled)!==null&&n!==void 0?n:_?.enabled)!==null&&r!==void 0?r:!1,respectSamplingDecision:(o=(c=b?.respectSamplingDecision)!==null&&c!==void 0?c:_?.respectSamplingDecision)!==null&&o!==void 0?o:!0},accessToken:async()=>""};return s.accessToken?w.accessToken=s.accessToken:delete w.accessToken,w}function Oc(s){const e=s?.trim();if(!e)throw new Error("supabaseUrl is required.");if(!e.match(/^https?:\/\//i))throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");try{return new URL(Sc(e))}catch{throw Error("Invalid supabaseUrl: Provided URL is malformed.")}}var Cc=class extends sc{constructor(s){super(s)}},Pc=class{constructor(s,e,t){var a,i;this.supabaseUrl=s,this.supabaseKey=e;const r=Oc(s);if(!e)throw new Error("supabaseKey is required.");$c(e),Ec(t),this.realtimeUrl=new URL("realtime/v1",r),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace("http","ws"),this.authUrl=new URL("auth/v1",r),this.storageUrl=new URL("storage/v1",r),this.functionsUrl=new URL("functions/v1",r);const n=`sb-${r.hostname.split(".")[0]}-auth-token`,o={db:pc,realtime:fc,auth:Z(Z({},mc),{},{storageKey:n}),global:hc,tracePropagation:gc},c=Ic(t??{},o);if(this.settings=c,this.storageKey=(a=c.auth.storageKey)!==null&&a!==void 0?a:"",this.headers=(i=c.global.headers)!==null&&i!==void 0?i:{},c.accessToken)this.accessToken=c.accessToken,this.auth=new Proxy({},{get:(d,u)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(u)} is not possible`)}});else{var l;this.auth=this._initSupabaseAuthClient((l=c.auth)!==null&&l!==void 0?l:{},this.headers,c.global.fetch)}this.fetch=Ws(e,s,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation),this.functionsFetch=Ws(e,s,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation,{omitApiKeyAsBearer:!0}),this.realtime=this._initRealtimeClient(Z({headers:this.headers,accessToken:this._getAccessToken.bind(this),fetch:this.fetch},c.realtime)),this.accessToken&&Promise.resolve(this.accessToken()).then(d=>this.realtime.setAuth(d)).catch(d=>console.warn("Failed to set initial Realtime auth token:",d)),this.rest=new Cn(new URL("rest/v1",r).href,{headers:this.headers,schema:c.db.schema,fetch:Ur(c.global.fetch),wrapFetch:d=>Ws(e,s,this._getSessionToken.bind(this),d,c.tracePropagation),timeout:c.db.timeout,urlLengthLimit:c.db.urlLengthLimit,retry:c.db.retry}),this.storage=new el(this.storageUrl.href,this.headers,this.fetch,t?.storage),c.accessToken||this._listenForAuthEvents()}get functions(){return new kn(this.functionsUrl.href,{headers:this.headers,customFetch:this.functionsFetch})}from(s,e){return this.rest.from(s,e)}schema(s){return this.rest.schema(s)}getOpenApiSpec(){return this.rest.getOpenApiSpec()}rpc(s,e={},t={head:!1,get:!1,count:void 0}){return this.rest.rpc(s,e,t)}channel(s,e={config:{}}){return this.realtime.channel(s,e)}getChannels(){return this.realtime.getChannels()}removeChannel(s){return this.realtime.removeChannel(s)}removeAllChannels(){return this.realtime.removeAllChannels()}async _getSessionToken(){var s=this,e,t;if(s.accessToken)return await s.accessToken();const{data:a}=await s.auth.getSession();return(e=(t=a.session)===null||t===void 0?void 0:t.access_token)!==null&&e!==void 0?e:null}async _getAccessToken(){var s=this,e;return(e=await s._getSessionToken())!==null&&e!==void 0?e:s.supabaseKey}_initSupabaseAuthClient({autoRefreshToken:s,persistSession:e,detectSessionInUrl:t,storage:a,userStorage:i,storageKey:r,flowType:n,lock:o,debug:c,throwOnError:l,experimental:d,lockAcquireTimeout:u,skipAutoInitialize:m},p,f){const g={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new Cc({url:this.authUrl.href,headers:Z(Z({},g),p),storageKey:r,autoRefreshToken:s,persistSession:e,detectSessionInUrl:t,storage:a,userStorage:i,flowType:n,lock:o,debug:c,throwOnError:l,experimental:d,fetch:f,lockAcquireTimeout:u,skipAutoInitialize:m,hasCustomAuthorizationHeader:Object.keys(this.headers).some(y=>y.toLowerCase()==="authorization")})}_initRealtimeClient(s){return new $o(this.realtimeUrl.href,Z(Z({},s),{},{params:Z(Z({},{apikey:this.supabaseKey}),s?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((s,e)=>{this._handleTokenChanged(s,"CLIENT",e?.access_token)})}_handleTokenChanged(s,e,t){(s==="TOKEN_REFRESHED"||s==="SIGNED_IN"||s==="INITIAL_SESSION")&&this.changedAccessToken!==t?(this.changedAccessToken=t,this.realtime.setAuth(t)):s==="SIGNED_OUT"&&(this.realtime.setAuth(),e=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}};const jc=(s,e,t)=>new Pc(s,e,t);function qc(){if(typeof window<"u"||globalThis.Deno!==void 0)return!1;const s=globalThis.process;if(!s)return!1;const e=s.version;if(e==null)return!1;const t=e.match(/^v(\d+)\./);return t?parseInt(t[1],10)<=20:!1}qc()&&console.warn("⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715");const Nc="https://wrfqqbksykeqsmexlreu.supabase.co",Mc="sb_publishable_Qdvvyhek-iHoazDX_Li70w_KSagT6gN",k=jc(Nc,Mc,{auth:{flowType:"pkce",persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0}}),Uc="arabic_room_cache_v1",Et="lessons";function Br(){return new Promise((s,e)=>{const t=indexedDB.open(Uc,1);t.onupgradeneeded=()=>{const a=t.result;a.objectStoreNames.contains(Et)||a.createObjectStore(Et,{keyPath:"key"})},t.onsuccess=()=>s(t.result),t.onerror=()=>e(t.error)})}async function Dc(s,e,t="ru"){try{const a=await Br();return await new Promise(i=>{const n=a.transaction(Et,"readonly").objectStore(Et).get(`lesson:v2:${s}:${t}`);n.onsuccess=()=>{const o=n.result;i(o&&o.version===e?o.bundle:null)},n.onerror=()=>i(null)})}catch{return null}}async function Bc(s,e="ru"){try{const t=await Br();await new Promise(a=>{const i=t.transaction(Et,"readwrite"),r={key:`lesson:v2:${s.lesson.id}:${e}`,version:s.lesson.content_version,savedAt:Date.now(),bundle:s};i.objectStore(Et).put(r),i.oncomplete=()=>a(),i.onerror=()=>a()})}catch{}}const zr="arabic_room_lesson_progress_v1";function Is(){try{const s=localStorage.getItem(zr);return s?JSON.parse(s):{}}catch{return{}}}function Fr(s){const e=new Map;for(const t of s)t.text&&e.set(`${t.entity_type}:${t.entity_id}:${t.field}`,t.text);return(t,a,i="text")=>e.get(`${t}:${String(a)}:${i}`)??null}async function xa(s="ru"){const[e,t,a,i,r,n,o]=await Promise.all([k.from("levels").select("*").order("sort").order("number"),k.from("modules").select("*").order("sort").order("number"),k.from("chapters").select("*").order("sort").order("number"),k.from("lessons").select("*").order("sort").order("number"),k.from("characters").select("*").order("id"),k.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),s!=="ru"?k.from("translations").select("entity_type, entity_id, field, text").eq("lang",s).eq("status","published").in("entity_type",["level","module","chapter","lesson"]):Promise.resolve({data:null})]);if(e.error)throw e.error;let c=(e.data??[]).filter(b=>b.status==="published");const l=new Set(c.map(b=>b.id));let d=(t.data??[]).filter(b=>b.status==="published"&&l.has(b.level_id));const u=new Set(d.map(b=>b.id));let m=(a.data??[]).filter(b=>b.status==="published"&&u.has(b.module_id));const p=new Set(m.map(b=>b.id));let f=(i.data??[]).filter(b=>b.status==="published"&&p.has(b.chapter_id));if(s!=="ru"&&o.data?.length){const b=Fr(o.data);c=c.map(_=>({..._,title:b("level",_.id,"title")??b("level",_.id,"text")??_.title,description:b("level",_.id,"description")??_.description})),d=d.map(_=>({..._,title:b("module",_.id,"title")??b("module",_.id,"text")??_.title,description:b("module",_.id,"description")??_.description})),m=m.map(_=>({..._,title:b("chapter",_.id,"title")??b("chapter",_.id,"text")??_.title,theme:b("chapter",_.id,"theme")??_.theme})),f=f.map(_=>({..._,title:b("lesson",_.id,"title")??b("lesson",_.id,"text")??_.title,summary:b("lesson",_.id,"summary")??_.summary}))}const g=new Set(f.map(b=>b.id)),y=(n.data??[]).filter(b=>g.has(b.lesson_id));return{levels:c,modules:d,chapters:m,lessons:f,characters:r.data??[],lessonWordLinks:y}}async function Sa(s,e=!1,t="ru"){if(!e){const L=await Dc(s.id,s.content_version,t);if(L)return L}const[a,i,r,n,o,c]=await Promise.all([k.from("lesson_sections").select("*").eq("lesson_id",s.id).order("sort"),k.from("dialog_lines").select("*").eq("lesson_id",s.id).order("sort"),k.from("lesson_words").select("is_new, context_note, sort, words(*)").eq("lesson_id",s.id).order("sort"),k.from("grammar_blocks").select("*").eq("lesson_id",s.id).order("sort"),k.from("exercises").select("*").eq("lesson_id",s.id).order("sort"),k.from("content_source_links").select("source_id, islamic_sources(*)").eq("lesson_id",s.id)]),l=r.data??[],d=l.map(L=>L.words?.id).filter(L=>typeof L=="number");let u=new Map;if(d.length>0){const L=await k.from("word_examples").select("*").in("word_id",d).order("sort");for(const S of L.data??[]){const E=u.get(S.word_id)??[];E.push(S),u.set(S.word_id,E)}}const m=l.filter(L=>L.words!==null).map(L=>({...L.words,is_new:L.is_new,context_note:L.context_note,examples:u.get(L.words.id)??[]})),p=c.data??[],f=new Map;for(const L of p)L.islamic_sources&&f.set(L.islamic_sources.id,L.islamic_sources);let g=a.data??[],y=i.data??[],b=n.data??[],_=o.data??[],w=[...f.values()],$=m;if(t!=="ru"){const L=new Set;g.forEach(T=>L.add(String(T.id))),y.forEach(T=>L.add(String(T.id))),$.forEach(T=>{L.add(String(T.id)),T.examples.forEach(A=>L.add(String(A.id)))}),b.forEach(T=>L.add(String(T.id))),_.forEach(T=>L.add(String(T.id))),w.forEach(T=>L.add(String(T.id)));const S=[...L],{data:E}=S.length>0?await k.from("translations").select("entity_type, entity_id, field, text").eq("lang",t).eq("status","published").in("entity_id",S).in("entity_type",["section","dialog_line","word","word_example","grammar_block","exercise","islamic_source"]):{data:null};if(E?.length){const T=Fr(E);g=g.map(A=>({...A,title:T("section",A.id,"title")??T("section",A.id,"text")??A.title})),y=y.map(A=>({...A,ru:T("dialog_line",A.id,"text")??T("dialog_line",A.id,"ru")??A.ru})),$=$.map(A=>({...A,ru:T("word",A.id,"text")??T("word",A.id,"ru")??A.ru,grammar_notes:T("word",A.id,"grammar_notes")??A.grammar_notes,examples:A.examples.map(z=>({...z,ru:T("word_example",z.id,"text")??T("word_example",z.id,"ru")??z.ru}))})),b=b.map(A=>({...A,title:T("grammar_block",A.id,"title")??A.title,explanation_md:T("grammar_block",A.id,"text")??T("grammar_block",A.id,"explanation_md")??A.explanation_md})),_=_.map(A=>({...A,prompt_ru:T("exercise",A.id,"prompt_ru")??T("exercise",A.id,"text")??A.prompt_ru,explanation:T("exercise",A.id,"explanation")??A.explanation})),w=w.map(A=>({...A,title:T("islamic_source",A.id,"title")??A.title,ru_translation:T("islamic_source",A.id,"text")??T("islamic_source",A.id,"ru_translation")??A.ru_translation}))}}const R={lesson:s,sections:g,lines:y,words:$,grammar:b,exercises:_,sources:w};return await Bc(R,t),R}async function zc(s,e,t,a){const i=Is(),r=i[e],n={best_score:Math.max(r?.best_score??0,t),golden:!!(r?.golden||t>=90),attempts:(r?.attempts??0)+1,updated_at:new Date().toISOString()};i[e]=n;try{localStorage.setItem(zr,JSON.stringify(i))}catch{}return s&&await k.from("lesson_progress").upsert({student_id:s,lesson_id:e,progress_pct:n.golden?100:Math.max(60,n.best_score),best_score:n.best_score,golden:n.golden,attempts:n.attempts,last_mistakes:a,completed_at:n.best_score>=75?new Date().toISOString():null,updated_at:new Date().toISOString()}),n}class Fc{current=null;stopTimer=null;sequenceToken=0;studioRate=1;fallbackTtsRate=.9;stop(){this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.current&&(this.current.pause(),this.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel()}async speakArabic(e,t="m",a,i=!0){this.stop();const r=this.sequenceToken;return this.playSingleInternal(e,t,a,r,i)}playSingleInternal(e,t,a,i,r=!0){return i!==this.sequenceToken?Promise.resolve():a?new Promise(n=>{const o=new Audio(a);o.playbackRate=this.studioRate,this.current=o,o.onended=()=>n(),o.onerror=()=>{r?this.speakWithBrowserTts(e,t).then(n):n()},o.play().catch(()=>{r?this.speakWithBrowserTts(e,t).then(n):n()})}):r?this.speakWithBrowserTts(e,t):Promise.resolve()}speakWithBrowserTts(e,t){return!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(a=>{window.speechSynthesis.cancel();const i=e.replace(/___/g," ").trim(),r=new SpeechSynthesisUtterance(i);r.lang="ar-SA",r.rate=this.fallbackTtsRate,r.pitch=t==="f"?1.08:.98;const o=window.speechSynthesis.getVoices().filter(c=>c.lang.toLowerCase().startsWith("ar"));o.length>0&&(r.voice=o[0]),r.onend=()=>a(),r.onerror=()=>a(),window.speechSynthesis.speak(r)})}async playDialogSequence(e,t){this.stop();const a=this.sequenceToken;for(const i of e){if(a!==this.sequenceToken||(t(i.id),await this.playSingleInternal(i.ar_vocalized,i.voice,i.audio_url,a,!0),a!==this.sequenceToken))break;await new Promise(r=>window.setTimeout(r,300))}a===this.sequenceToken&&t(null)}}const G=new Fc,st=[{code:"ru",label:"Русский",native:"Русский"},{code:"uz",label:"Узбекский (лат.)",native:"Oʻzbek"},{code:"uz-Cyrl",label:"Узбекский (кир.)",native:"Ўзбек"},{code:"tt",label:"Татарский",native:"Татарча"},{code:"tg",label:"Таджикский",native:"Тоҷикӣ"}],Ri={ru:{nav_home:"Главная",nav_study:"Обучение",nav_study_mobile:"Учёба",nav_practice:"Практика",nav_exams:"Экзамены",nav_exams_mobile:"Экзамен",nav_profile:"Профиль",nav_program:"Программа и уроки",nav_words:"Слова и норма дня",nav_skills:"5 Навыков",nav_live_teacher:"Видеокласс",nav_live_student:"Эфир",nav_cabinet:"Личный кабинет",nav_teacher:"Преподаватель",nav_admin:"Администрирование",sign_in:"Войти",settings:"Настройки",loading:"Загрузка…",role_student:"Ученик",role_teacher:"Преподаватель",role_admin:"Администратор",notifications:"Уведомления",auth_subtitle:"Системный путь к пониманию арабского языка — от первых диалогов до первоисточников",auth_pill_1:"Уровни и живые диалоги",auth_pill_2:"Студийная озвучка и Коран",auth_pill_3:"Словарь, 5 навыков и экзамены",auth_choose_lang:"Язык обучения",auth_title_signin:"Вход в личный кабинет",auth_title_signup:"Регистрация",auth_title_forgot:"Восстановление пароля",auth_desc_signin:"Войдите, чтобы открыть учебную программу, личный словарь, практику и экзамены.",auth_desc_forgot:"Укажите электронную почту вашего аккаунта — мы отправим ссылку для установки нового пароля.",auth_btn_google:"Продолжить через Google",auth_or_email:"или по почте",auth_label_name:"Имя и фамилия",auth_label_email:"Электронная почта",auth_label_pass:"Пароль",auth_btn_signin:"Войти",auth_btn_signup:"Зарегистрироваться",auth_btn_forgot:"Отправить ссылку для сброса пароля",auth_toggle_signup:"Создать аккаунт",auth_toggle_signin:"Уже есть аккаунт",auth_back_signin:"← Ко входу",auth_forgot_link:"Забыли пароль?",auth_privacy:"Политика конфиденциальности",ob_title:"Как вы планируете обучаться?",ob_subtitle:"Выберите удобный формат — так мы сразу настроим ваш личный кабинет.",ob_solo_title:"Учиться самостоятельно",ob_solo_desc:"Свободный ритм, личная ежедневная норма слов, поэтапное открытие уроков, 5 навыков и экзамены.",ob_solo_cta:"Начать самостоятельно",ob_group_title:"У меня есть код от преподавателя",ob_group_desc:"Присоединитесь к учебной группе: домашние задания, проверка от устаза, уведомления и живой «Эфир».",ob_code_placeholder:"Код группы (например: A1B2C3)",ob_code_submit:"Присоединиться к группе",ob_footer_note:"Формат всегда можно изменить позже в разделе «Профиль».",ob_invite_detected:"Обнаружен код приглашения от преподавателя — просто нажмите кнопку ниже!",set_color:"Цвет",set_mode:"Режим",set_mode_auto:"Как в системе",set_mode_light:"Светлая",set_mode_dark:"Тёмная",set_lesson_font:"Шрифт текста уроков",set_ar_font:"Арабский шрифт",set_text_scale:"Размер текста в уроках",set_scale_normal:"Обычный",set_scale_large:"Крупнее",set_scale_xlarge:"Большой",set_lang_label:"Язык интерфейса и переводов",set_name:"Имя",set_name_placeholder:"Ваше имя",set_save:"Сохранить",set_group:"Группа",set_solo:"Самостоятельно",set_study_group:"Учебная группа",set_notif_on:"Включить",set_notif_off:"Выключить",set_notif_hint:"Сообщения учителя, новые задания и напоминание за день до срока.",set_done:"Готово",set_delete_account:"Удалить аккаунт",set_lang_changed:"Язык изменён",set_name_saved:"Имя сохранено!",home_badge:"Arabic Room · Образовательная программа",home_cur_level:"Текущий уровень",home_hero_title:"Системный путь от первой буквы до первоисточников",home_hero_sub:"Последовательное освоение арабского языка: живые диалоги, связные книжные тексты, грамматика, интервальное повторение слов и проверенные исламские источники.",home_progress_level:"Прогресс текущего уровня",home_lessons_of:"из",home_continue:"Продолжить обучение",home_goto_study:"Перейти к обучению",home_daily_norm:"Норма дня",home_daily_norm_done:"Норма дня выполнена",home_placement:"Определить уровень",home_cur_lesson:"Текущий урок",home_words_of_day:"Слова дня и повторение",home_great_streak:"Отличная регулярность!",home_open_words_practice:"Открыть практику слов →",home_next_step:"Следующий шаг",home_continue_lesson:"Продолжить урок →",home_achievements:"Последние достижения",home_lessons_passed:"Пройдено уроков",home_words_and_exams:"Слова и экзамены",home_streak_and_xp:"Серия и опыт",home_live_badge:"Прямой эфир",home_live_title:"Эфир и живые занятия",home_live_btn:"Перейти в Эфир →",home_all_levels:"Все уровни →",home_open_module:"Открыть модуль →",home_locked:"Закрыт",home_in_order:"По очереди",home_completed:"Завершён",home_passed_of:"Пройдено",home_upcoming_title:"Следующие доступные уроки",home_upcoming_sub:"Продолжите с ближайшего урока вашей текущей программы",home_rec_daily_badge:"Ежедневный ритм",home_rec_daily_title:"Норма дня: {n} новых слов и повторение",home_rec_daily_setup:"Настройте ежедневную норму слов",home_rec_daily_desc:"Регулярное интервальное повторение удерживает арабскую лексику и корни в активной памяти.",home_rec_daily_cta:"Выполнить норму →",home_rec_start_badge:"Старт обучения",home_rec_start_title:"Определите свой точный уровень за 5 минут",home_rec_start_desc:"Вступительная диагностика проверит чтение и базовую грамматику, чтобы начать с подходящего уровня.",home_rec_start_cta:"Пройти тест уровня →",home_unit_words_day:"сл./день",home_unit_words:"слов",home_unit_exams:"экз.",home_unit_days:"дн.",home_unit_ch:"гл.",home_unit_les:"ур.",study_title:"Обучение и учебная программа",study_sub:"Поэтапное обучение: каждый следующий урок, глава и модуль открываются по мере освоения материала и слов.",study_all_modules:"← Все модули",study_credited:"Зачтено",study_objectives:"Цели обучения модуля",study_open_lessons:"Открыть уроки →",study_chapter_done:"Глава завершена",study_lesson_dialog:"Диалог",study_lesson_reading:"Текст",study_lesson_alphabet:"Пропись",study_min:"мин",study_golden:"Золотой",study_passed:"Зачтён",study_chapter_gate:"Рубеж главы (для перехода к следующей главе):",study_practice_ch_words:"Закрепить слова главы →",study_repeat_ch_words:"Повторить слова главы",study_take_ch_exam:"Сдать экзамен главы →",study_retake_ch_exam:"Пересдать экзамен главы",study_module_exam_btn:"Сдать экзамен модуля →",study_lessons_in_prog:"уроков в программе",study_module_word:"Модуль",les_back:"← К урокам модуля",les_harakat_full:"Огласовки: все",les_harakat_endings:"Окончания",les_harakat_plain:"Без огласовок",les_tr_on:"Перевод: ВКЛ",les_tr_off:"Перевод: СКРЫТ",les_tab_dialog:"📖 Диалог",les_tab_reading:"📜 Текст для чтения",les_tab_dialog_text:"📖 Диалог и текст",les_tab_alphabet:"✍️ Буквы и пропись",les_tab_vocab:"🔤 Словарь",les_tab_grammar:"📐 Грамматика",les_tab_exercises:"🧩 Упражнения",les_tab_final:"⭐ Итоговая проверка",les_main_course:"Основной курс",les_source_verified:"✓ Источник проверен · Акыда ахлю-с-Сунна",les_reciter_husary:"🎙 Чтец: шейх аль-Хусари",les_listen:"Слушать",les_stop:"Остановить",les_play_all_dialog:"Прослушать весь диалог",les_play_all_text:"Прослушать весь текст",les_tr_paragraph:"Абзацем",les_tr_sentences:"По предложениям",les_tr_divider:"✦ Перевод текста ✦",les_dialog_hint:"Нажмите на любую реплику или предложение, чтобы услышать их отдельно, или включите последовательное прослушивание с подсветкой.",les_reading_hint:"Читайте связный арабский абзац справа налево как страницу книги: нажмите на любое предложение для его озвучки или включите чтение всего текста.",prac_title:"Практика и повторение",prac_sub:"Ежедневная норма слов, интервальное повторение и тренировки 5 навыков строго по открытым вами урокам.",prac_sub_words:"Норма дня и повторение слов",prac_sub_skills:"5 навыков и упражнения",prac_back_all:"← Все направления практики",prac_start_ex:"Начать упражнения →",skill_listening:"Аудирование",skill_listening_desc:"Восприятие живой арабской речи, диалогов, связных текстов и аудиодиктантов на слух.",skill_speaking:"Говорение",skill_speaking_desc:"Произношение звуков (махрадж), повторение за диктором и построение фраз по ситуации.",skill_reading:"Чтение",skill_reading_desc:"От букв, соединений и огласовок — к осмысленному пониманию диалогов и книжных текстов.",skill_writing:"Письмо",skill_writing_desc:"Сборка предложений, перевод на арабский язык и самостоятельная письменная практика.",skill_grammar:"Грамматика и словарь",skill_grammar_desc:"Закрепление лексики, арабских корней, падежей, идафы и грамматических моделей.",srs_dict_tab:"📖 Личный словарь",srs_stats_tab:"📊 Статистика запоминания и история",srs_how_many_words:"Сколько новых слов в день?",srs_pick_tier_sub:"Выберите уровень, который вам по силам. Его можно сменить в любое время.",srs_cancel:"Отмена",srs_loading:"Загрузка словаря и системы повторения…",ex_loading:"Загрузка экзаменов и вступительного теста…",ex_abort:"← Выйти из экзамена",ex_pass_pct:"Проходной балл",ex_placement_badge:"Вступительное тестирование",ex_placement_title:"Не начинайте с самого начала, если уже знаете базу",ex_placement_btn:"Определить мой уровень",ex_placement_retake:"Пройти диагностику повторно",ex_filter_all:"Все экзамены",ex_filter_chapter:"После главы",ex_filter_module:"После модуля",ex_filter_level:"После уровня",ex_filter_custom:"Экзамены преподавателя",ex_start_now:"Начать экзамен сейчас →",prof_sign_out:"Выйти",prof_settings:"Настройки",prof_achievements:"Достижения",prof_rec:"Рекомендация"},uz:{nav_home:"Asosiy",nav_study:"Taʼlim",nav_study_mobile:"Taʼlim",nav_practice:"Mashq",nav_exams:"Imtihonlar",nav_exams_mobile:"Imtihon",nav_profile:"Profil",nav_program:"Dastur va darslar",nav_words:"Soʻzlar va kunlik meʼyor",nav_skills:"5 Koʻnikma",nav_live_teacher:"Videosinf",nav_live_student:"Efir",nav_cabinet:"Shaxsiy kabinet",nav_teacher:"Ustoz",nav_admin:"Boshqaruv",sign_in:"Kirish",settings:"Sozlamalar",loading:"Yuklanmoqda…",role_student:"Oʻquvchi",role_teacher:"Ustoz",role_admin:"Administrator",notifications:"Bildirishnomalar",auth_subtitle:"Arab tilini tizimli oʻrganish yoʻli — ilk suhbatlardan asl manbalargacha",auth_pill_1:"Darajalar va jonli dialoglar",auth_pill_2:"Studiyaviy ovoz va Qurʼon",auth_pill_3:"Lugʻat, 5 koʻnikma va imtihonlar",auth_choose_lang:"Taʼlim tili",auth_title_signin:"Shaxsiy kabinetga kirish",auth_title_signup:"Roʻyxatdan oʻtish",auth_title_forgot:"Parolni tiklash",auth_desc_signin:"Oʻquv dasturi, shaxsiy lugʻat, mashqlar va imtihonlarni ochish uchun tizimga kiring.",auth_desc_forgot:"Akkauntingiz elektron pochtasini kiriting — yangi parol oʻrnatish havolasini yuboramiz.",auth_btn_google:"Google orqali davom etish",auth_or_email:"yoki pochta orqali",auth_label_name:"Ism va familiya",auth_label_email:"Elektron pochta",auth_label_pass:"Parol",auth_btn_signin:"Kirish",auth_btn_signup:"Roʻyxatdan oʻtish",auth_btn_forgot:"Parolni tiklash havolasini yuborish",auth_toggle_signup:"Akkaunt yaratish",auth_toggle_signin:"Akkauntim bor",auth_back_signin:"← Kirishga qaytish",auth_forgot_link:"Parolni unutdingizmi?",auth_privacy:"Maxfiylik siyosati",ob_title:"Qanday tarzda taʼlim olmoqchisiz?",ob_subtitle:"Qulay formatni tanlang — shaxsiy kabinetingizni shunga moslab beramiz.",ob_solo_title:"Mustaqil oʻrganish",ob_solo_desc:"Erkin jadval, kunlik soʻz meʼyori, darslarni bosqichma-bosqich ochish, 5 koʻnikma va imtihonlar.",ob_solo_cta:"Mustaqil boshlash",ob_group_title:"Ustozdan guruh kodim bor",ob_group_desc:"Oʻquv guruhiga qoʻshiling: uy vazifalari, ustoz tekshiruvi, bildirishnomalar va jonli «Efir».",ob_code_placeholder:"Guruh kodi (masalan: A1B2C3)",ob_code_submit:"Guruhga qoʻshilish",ob_footer_note:"Formatni istalgan vaqtda «Profil» boʻlimida oʻzgartirishingiz mumkin.",ob_invite_detected:"Ustozning taklif kodi topildi — quyidagi tugmani bosing!",set_color:"Rang",set_mode:"Mavzu rejimi",set_mode_auto:"Tizim kabi",set_mode_light:"Yorugʻ",set_mode_dark:"Qorongʻi",set_lesson_font:"Dars matni shrifti",set_ar_font:"Arabcha shrift",set_text_scale:"Dars matni oʻlchami",set_scale_normal:"Odatiy",set_scale_large:"Kattaroq",set_scale_xlarge:"Katta",set_lang_label:"Interfeys va tarjima tili",set_name:"Ism",set_name_placeholder:"Ismingiz",set_save:"Saqlash",set_group:"Guruh",set_solo:"Mustaqil",set_study_group:"Oʻquv guruhi",set_notif_on:"Yoqish",set_notif_off:"Oʻchirish",set_notif_hint:"Ustoz xabarlari, yangi vazifalar va muddat eslatmalari.",set_done:"Tayyor",set_delete_account:"Akkauntni oʻchirish",set_lang_changed:"Til oʻzgartirildi",set_name_saved:"Ism saqlandi!",home_badge:"Arabic Room · Taʼlim dasturi",home_cur_level:"Joriy daraja",home_hero_title:"Ilk harfdan asl manbalargacha tizimli yoʻl",home_hero_sub:"Arab tilini bosqichma-bosqich oʻzlashtirish: jonli dialoglar, bogʻlanishli matnlar, grammatika, soʻzlarni takrorlash va sahih islomiy manbalar.",home_progress_level:"Joriy daraja natijasi",home_lessons_of:"dan",home_continue:"Taʼlimni davom ettirish",home_goto_study:"Taʼlimga oʻtish",home_daily_norm:"Kunlik meʼyor",home_daily_norm_done:"Kunlik meʼyor bajarildi",home_placement:"Darajani aniqlash",home_cur_lesson:"Joriy dars",home_words_of_day:"Kun soʻzlari va takrorlash",home_great_streak:"Ajoyib muntazamlik!",home_open_words_practice:"Soʻzlar mashqini ochish →",home_next_step:"Keyingi qadam",home_continue_lesson:"Darsni davom ettirish →",home_achievements:"Soʻnggi yutuqlar",home_lessons_passed:"Oʻtilgan darslar",home_words_and_exams:"Soʻzlar va imtihonlar",home_streak_and_xp:"Seriya va tajriba",home_live_badge:"Jonli efir",home_live_title:"Efir va jonli darslar",home_live_btn:"Efirga oʻtish →",home_all_levels:"Barcha darajalar →",home_open_module:"Modulni ochish →",home_locked:"Yopiq",home_in_order:"Navbat bilan",home_completed:"Yakunlangan",home_passed_of:"Oʻtildi",home_upcoming_title:"Keyingi ochiq darslar",home_upcoming_sub:"Joriy dasturingizning eng yaqin darsidan davom eting",home_rec_daily_badge:"Kunlik ritm",home_rec_daily_title:"Kunlik meʼyor: {n} ta yangi soʻz va takrorlash",home_rec_daily_setup:"Kunlik soʻz meʼyorini sozlang",home_rec_daily_desc:"Muntazam intervalli takrorlash arab soʻzlari va oʻzaklarini faol xotirada mustahkamlaydi.",home_rec_daily_cta:"Meʼyorni bajarish →",home_rec_start_badge:"Taʼlim starti",home_rec_start_title:"Aniq darajangizni 5 daqiqada aniqlang",home_rec_start_desc:"Kirish diagnostikasi oʻqish va asosiy grammatikani tekshirib, sizga mos darajani tanlab beradi.",home_rec_start_cta:"Daraja testidan oʻtish →",home_unit_words_day:"soʻz/kun",home_unit_words:"soʻz",home_unit_exams:"imt.",home_unit_days:"kun",home_unit_ch:"bob",home_unit_les:"dars",study_title:"Taʼlim va oʻquv dasturi",study_sub:"Bosqichma-bosqich taʼlim: har bir keyingi dars, bob va modul material oʻzlashtirilgan sari ochiladi.",study_all_modules:"← Barcha modullar",study_credited:"Topshirildi",study_objectives:"Modulning oʻquv maqsadlari",study_open_lessons:"Darslarni ochish →",study_chapter_done:"Bob yakunlandi",study_lesson_dialog:"Dialog",study_lesson_reading:"Matn",study_lesson_alphabet:"Yozuv",study_min:"daq",study_golden:"Oltin",study_passed:"Topshirildi",study_chapter_gate:"Bob bosqichi (keyingi bobga oʻtish uchun):",study_practice_ch_words:"Bob soʻzlarini mustahkamlash →",study_repeat_ch_words:"Bob soʻzlarini takrorlash",study_take_ch_exam:"Bob imtihonini topshirish →",study_retake_ch_exam:"Bob imtihonini qayta topshirish",study_module_exam_btn:"Modul imtihonini topshirish →",study_lessons_in_prog:"ta dars dasturda",study_module_word:"Modul",les_back:"← Modul darslariga",les_harakat_full:"Harakatlar: barchasi",les_harakat_endings:"Oxirgilari",les_harakat_plain:"Harakatsiz",les_tr_on:"Tarjima: YOQ",les_tr_off:"Tarjima: YASHIRIN",les_tab_dialog:"📖 Dialog",les_tab_reading:"📜 Oʻqish matni",les_tab_dialog_text:"📖 Dialog va matn",les_tab_alphabet:"✍️ Harflar va yozuv",les_tab_vocab:"🔤 Lugʻat",les_tab_grammar:"📐 Grammatika",les_tab_exercises:"🧩 Mashqlar",les_tab_final:"⭐ Yakuniy tekshiruv",les_main_course:"Asosiy kurs",les_source_verified:"✓ Manba tekshirilgan · Ahli Sunna aqidasi",les_reciter_husary:"🎙 Qori: shayx al-Husariy",les_listen:"Tinglash",les_stop:"Toʻxtatish",les_play_all_dialog:"Butun dialogni tinglash",les_play_all_text:"Butun matnni tinglash",les_tr_paragraph:"Abzats bilan",les_tr_sentences:"Gapma-gap",les_tr_divider:"✦ Matn tarjimasi ✦",les_dialog_hint:"Alohida tinglash uchun istalgan jumlani bosing yoki ketma-ket tinglashni yoqing.",les_reading_hint:"Arabcha matnni oʻngdan chapga kitob sahifasi kabi oʻqing: istalgan gapni bosib tinglang.",prac_title:"Mashq va takrorlash",prac_sub:"Kunlik soʻz meʼyori, intervalli takrorlash va ochiq darslar boʻyicha 5 koʻnikma mashqlari.",prac_sub_words:"Kunlik meʼyor va soʻzlar",prac_sub_skills:"5 koʻnikma va mashqlar",prac_back_all:"← Barcha mashq yoʻnalishlari",prac_start_ex:"Mashqlarni boshlash →",skill_listening:"Tinglab tushunish",skill_listening_desc:"Jonli arab nutqi, dialoglar, matnlar va audiodiktantlarni eshitib tushunish.",skill_speaking:"Gapirish",skill_speaking_desc:"Tovushlar talaffuzi (maxraj), suxandon ortidan qaytarish va iboralar tuzish.",skill_reading:"Oʻqish",skill_reading_desc:"Harflar va harakatlardan tortib dialog va kitobiy matnlarni tushunishgacha.",skill_writing:"Yozish",skill_writing_desc:"Gap tuzish, arab tiliga tarjima qilish va mustaqil yozma mashq.",skill_grammar:"Grammatika va lugʻat",skill_grammar_desc:"Soʻz boyligi, arab oʻzaklari, kelishiklar, izofa va grammatik qolip mashqlari.",srs_dict_tab:"📖 Shaxsiy lugʻat",srs_stats_tab:"📊 Yodlash statistikasi va tarix",srs_how_many_words:"Kuniga nechta yangi soʻz?",srs_pick_tier_sub:"Oʻzingizga qulay surʼatni tanlang. Uni istalgan vaqtda oʻzgartirish mumkin.",srs_cancel:"Bekor qilish",srs_loading:"Lugʻat va takrorlash tizimi yuklanmoqda…",ex_loading:"Imtihonlar va kirish testi yuklanmoqda…",ex_abort:"← Imtihondan chiqish",ex_pass_pct:"Oʻtish bali",ex_placement_badge:"Kirish diagnostikasi",ex_placement_title:"Asosni bilsangiz, boshidan boshlamang",ex_placement_btn:"Darajamni aniqlash",ex_placement_retake:"Diagnostikani qayta topshirish",ex_filter_all:"Barcha imtihonlar",ex_filter_chapter:"Bobdan keyin",ex_filter_module:"Moduldan keyin",ex_filter_level:"Darajadan keyin",ex_filter_custom:"Ustoz imtihonlari",ex_start_now:"Imtihonni boshlash →",prof_sign_out:"Chiqish",prof_settings:"Sozlamalar",prof_achievements:"Yutuqlar",prof_rec:"Tavsiya"},"uz-Cyrl":{nav_home:"Асосий",nav_study:"Таълим",nav_study_mobile:"Таълим",nav_practice:"Машқ",nav_exams:"Имтиҳонлар",nav_exams_mobile:"Имтиҳон",nav_profile:"Профил",nav_program:"Дастур ва дарслар",nav_words:"Сўзлар ва кунлик меъёр",nav_skills:"5 Кўникма",nav_live_teacher:"Видеосинф",nav_live_student:"Эфир",nav_cabinet:"Шахсий кабинет",nav_teacher:"Устоз",nav_admin:"Бошқарув",sign_in:"Кириш",settings:"Созламалар",loading:"Юкланмоқда…",role_student:"Ўқувчи",role_teacher:"Устоз",role_admin:"Администратор",notifications:"Билдиришномалар",auth_subtitle:"Араб тилини тизимли ўрганиш йўли — илк суҳбатлардан асл манбаларгача",auth_pill_1:"Даражалар ва жонли диалоглар",auth_pill_2:"Студиявий овоз ва Қуръон",auth_pill_3:"Луғат, 5 кўникма ва имтиҳонлар",auth_choose_lang:"Таълим тили",auth_title_signin:"Шахсий кабинетга кириш",auth_title_signup:"Рўйхатдан ўтиш",auth_title_forgot:"Паролни тиклаш",auth_desc_signin:"Ўқув дастури, шахсий луғат, машқлар ва имтиҳонларни очиш учун тизимга киринг.",auth_desc_forgot:"Аккаунтингиз электрон почтасини киритинг — янги парол ўрнатиш ҳаволасини юборамиз.",auth_btn_google:"Google орқали давом этиш",auth_or_email:"ёки почта орқали",auth_label_name:"Исм ва фамилия",auth_label_email:"Электрон почта",auth_label_pass:"Парол",auth_btn_signin:"Кириш",auth_btn_signup:"Рўйхатдан ўтиш",auth_btn_forgot:"Паролни тиклаш ҳаволасини юбориш",auth_toggle_signup:"Аккаунт яратиш",auth_toggle_signin:"Аккаунтим бор",auth_back_signin:"← Киришга қайтиш",auth_forgot_link:"Паролни унутдингизми?",auth_privacy:"Махфийлик сиёсати",ob_title:"Қандай тарзда таълим олмоқчисиз?",ob_subtitle:"Қулай форматни танланг — шахсий кабинетингизни шунга мослаб берамиз.",ob_solo_title:"Мустақил ўрганиш",ob_solo_desc:"Эркин жадвал, кунлик сўз меъёри, дарсларни босқичма-босқич очиш, 5 кўникма ва имтиҳонлар.",ob_solo_cta:"Мустақил бошлаш",ob_group_title:"Устоздан гуруҳ кодим бор",ob_group_desc:"Ўқув гуруҳига қўшилинг: уй вазифалари, устоз текшируви, билдиришномалар ва жонли «Эфир».",ob_code_placeholder:"Гуруҳ коди (масалан: A1B2C3)",ob_code_submit:"Гуруҳга қўшилиш",ob_footer_note:"Форматни исталган вақтда «Профил» бўлимида ўзгартиришингиз мумкин.",ob_invite_detected:"Устознинг таклиф коди топилди — қуйидаги тугмани босинг!",set_color:"Ранг",set_mode:"Мавзу режими",set_mode_auto:"Тизим каби",set_mode_light:"Ёруғ",set_mode_dark:"Қоронғи",set_lesson_font:"Дарс матни шрифти",set_ar_font:"Арабча шрифт",set_text_scale:"Дарс матни ўлчами",set_scale_normal:"Одатий",set_scale_large:"Каттароқ",set_scale_xlarge:"Катта",set_lang_label:"Интерфейс ва таржима тили",set_name:"Исм",set_name_placeholder:"Исмингиз",set_save:"Сақлаш",set_group:"Гуруҳ",set_solo:"Мустақил",set_study_group:"Ўқув гуруҳи",set_notif_on:"Ёқиш",set_notif_off:"Ўчириш",set_notif_hint:"Устоз хабарлари, янги вазифалар ва муддат эслатмалари.",set_done:"Тайёр",set_delete_account:"Аккаунтни ўчириш",set_lang_changed:"Тил ўзгартирилди",set_name_saved:"Исм сақланди!",home_badge:"Arabic Room · Таълим дастури",home_cur_level:"Жорий даража",home_hero_title:"Илк ҳарфдан асл манбаларгача тизимли йўл",home_hero_sub:"Араб тилини босқичма-босқич ўзлаштириш: жонли диалоглар, боғланишли матнлар, грамматика, сўзларни такрорлаш ва саҳиҳ исломий манбалар.",home_progress_level:"Жорий даража натижаси",home_lessons_of:"дан",home_continue:"Таълимни давом эттириш",home_goto_study:"Таълимга ўтиш",home_daily_norm:"Кунлик меъёр",home_daily_norm_done:"Кунлик меъёр бажарилди",home_placement:"Даражани аниқлаш",home_cur_lesson:"Жорий дарс",home_words_of_day:"Кун сўзлари ва такрорлаш",home_great_streak:"Ажойиб мунтазамлик!",home_open_words_practice:"Сўзлар машқини очиш →",home_next_step:"Кейинги қадам",home_continue_lesson:"Дарсни давом эттириш →",home_achievements:"Сўнгги ютуқлар",home_lessons_passed:"Ўтилган дарслар",home_words_and_exams:"Сўзлар ва имтиҳонлар",home_streak_and_xp:"Серия ва тажриба",home_live_badge:"Жонли эфир",home_live_title:"Эфир ва жонли дарслар",home_live_btn:"Эфирга ўтиш →",home_all_levels:"Барча даражалар →",home_open_module:"Модулни очиш →",home_locked:"Ёпиқ",home_in_order:"Навбат билан",home_completed:"Якунланган",home_passed_of:"Ўтилди",home_upcoming_title:"Кейинги очиқ дарслар",home_upcoming_sub:"Жорий дастурингизнинг энг яқин дарсидан давом этинг",home_rec_daily_badge:"Кунлик ритм",home_rec_daily_title:"Кунлик меъёр: {n} та янги сўз ва такрорлаш",home_rec_daily_setup:"Кунлик сўз меъёрини созланг",home_rec_daily_desc:"Мунтазам интервалли такрорлаш араб сўзлари ва ўзакларини фаол хотирада мустаҳкамлайди.",home_rec_daily_cta:"Меъёрни бажариш →",home_rec_start_badge:"Таълим старти",home_rec_start_title:"Аниқ даражангизни 5 дақиқада аниқланг",home_rec_start_desc:"Кириш диагностикаси ўқиш ва асосий грамматикани текшириб, сизга мос даражани танлаб беради.",home_rec_start_cta:"Даража тестидан ўтиш →",home_unit_words_day:"сўз/кун",home_unit_words:"сўз",home_unit_exams:"имт.",home_unit_days:"кун",home_unit_ch:"боб",home_unit_les:"дарс",study_title:"Таълим ва ўқув дастури",study_sub:"Босқичма-босқич таълим: ҳар бир кейинги дарс, боб ва модул материал ўзлаштирилган сари очилади.",study_all_modules:"← Барча модуллар",study_credited:"Топширилди",study_objectives:"Модулнинг ўқув мақсадлари",study_open_lessons:"Дарсларни очиш →",study_chapter_done:"Боб якунланди",study_lesson_dialog:"Диалог",study_lesson_reading:"Матн",study_lesson_alphabet:"Ёзув",study_min:"дақ",study_golden:"Олтин",study_passed:"Топширилди",study_chapter_gate:"Боб босқичи (кейинги бобга ўтиш учун):",study_practice_ch_words:"Боб сўзларини мустаҳкамлаш →",study_repeat_ch_words:"Боб сўзларини такрорлаш",study_take_ch_exam:"Боб имтиҳонини топшириш →",study_retake_ch_exam:"Боб имтиҳонини қайта топшириш",study_module_exam_btn:"Модул имтиҳонини топшириш →",study_lessons_in_prog:"та дарс дастурда",study_module_word:"Модул",les_back:"← Модул дарсларига",les_harakat_full:"Ҳаракатлар: барчаси",les_harakat_endings:"Охиргилари",les_harakat_plain:"Ҳаракатсиз",les_tr_on:"Таржима: ЁҚ",les_tr_off:"Таржима: ЯШИРИН",les_tab_dialog:"📖 Диалог",les_tab_reading:"📜 Ўқиш матни",les_tab_dialog_text:"📖 Диалог ва матн",les_tab_alphabet:"✍️ Ҳарфлар ва ёзув",les_tab_vocab:"🔤 Луғат",les_tab_grammar:"📐 Грамматика",les_tab_exercises:"🧩 Машқлар",les_tab_final:"⭐ Якуний текширув",les_main_course:"Асосий курс",les_source_verified:"✓ Манба текширилган · Аҳли Сунна ақидаси",les_reciter_husary:"🎙 Қори: шайх ал-Ҳусарий",les_listen:"Тинглаш",les_stop:"Тўхтатиш",les_play_all_dialog:"Бутун диалогни тинглаш",les_play_all_text:"Бутун матнни тинглаш",les_tr_paragraph:"Абзац билан",les_tr_sentences:"Гапма-гап",les_tr_divider:"✦ Матн таржимаси ✦",les_dialog_hint:"Алоҳида тинглаш учун исталган жумлани босинг ёки кетма-кет тинглашни ёқинг.",les_reading_hint:"Арабча матнни ўнгдан чапга китоб саҳифаси каби ўқинг: исталган гапни босиб тингланг.",prac_title:"Машқ ва такрорлаш",prac_sub:"Кунлик сўз меъёри, интервалли такрорлаш ва очиқ дарслар бўйича 5 кўникма машқлари.",prac_sub_words:"Кунлик меъёр ва сўзлар",prac_sub_skills:"5 кўникма ва машқлар",prac_back_all:"← Барча машқ йўналишлари",prac_start_ex:"Машқларни бошлаш →",skill_listening:"Тинглаб тушуниш",skill_listening_desc:"Жонли араб нутқи, диалоглар, матнлар ва аудиодиктантларни эшитиб тушуниш.",skill_speaking:"Гапириш",skill_speaking_desc:"Товушлар талаффузи (махраж), сухандон ортидан қайтариш ва иборалар тузиш.",skill_reading:"Ўқиш",skill_reading_desc:"Ҳарфлар ва ҳаракатлардан тортиб диалог ва китобий матнларни тушунишгача.",skill_writing:"Ёзиш",skill_writing_desc:"Гап тузиш, араб тилига таржима қилиш ва мустақил ёзма машқ.",skill_grammar:"Грамматика ва луғат",skill_grammar_desc:"Сўз бойлиги, араб ўзаклари, келишиклар, изофа ва грамматик қолип машқлари.",srs_dict_tab:"📖 Шахсий луғат",srs_stats_tab:"📊 Ёдлаш статистикаси ва тарих",srs_how_many_words:"Кунига нечта янги сўз?",srs_pick_tier_sub:"Ўзингизга қулай суръатни танланг. Уни исталган вақтда ўзгартириш мумкин.",srs_cancel:"Бекор қилиш",srs_loading:"Луғат ва такрорлаш тизими юкланмоқда…",ex_loading:"Имтиҳонлар ва кириш тести юкланмоқда…",ex_abort:"← Имтиҳондан чиқиш",ex_pass_pct:"Ўтиш бали",ex_placement_badge:"Кириш диагностикаси",ex_placement_title:"Асосни билсангиз, бошидан бошламанг",ex_placement_btn:"Даражамни аниқлаш",ex_placement_retake:"Диагностикани қайта топшириш",ex_filter_all:"Барча имтиҳонлар",ex_filter_chapter:"Бобдан кейин",ex_filter_module:"Модулдан кейин",ex_filter_level:"Даражадан кейин",ex_filter_custom:"Устоз имтиҳонлари",ex_start_now:"Имтиҳонни бошлаш →",prof_sign_out:"Чиқиш",prof_settings:"Созламалар",prof_achievements:"Ютуқлар",prof_rec:"Тавсия"},tt:{nav_home:"Баш бит",nav_study:"Уку",nav_study_mobile:"Уку",nav_practice:"Күнекмә",nav_exams:"Имтиханнар",nav_exams_mobile:"Имтихан",nav_profile:"Профиль",nav_program:"Программа һәм дәресләр",nav_words:"Сүзләр һәм көнлек норма",nav_skills:"5 Күнекмә",nav_live_teacher:"Видеосыйныф",nav_live_student:"Эфир",nav_cabinet:"Шәхси кабинет",nav_teacher:"Укытучы",nav_admin:"Идарә",sign_in:"Керү",settings:"Көйләүләр",loading:"Йөкләнә…",role_student:"Укучы",role_teacher:"Укытучы",role_admin:"Администратор",notifications:"Хәбәрләр",auth_subtitle:"Гарәп телен эзлекле өйрәнү юлы — беренче диалоглардан алып беренчел чыганакларга кадәр",auth_pill_1:"Дәрәҗәләр һәм җанлы диалоглар",auth_pill_2:"Студия тавышы һәм Коръән",auth_pill_3:"Сүзлек, 5 күнекмә һәм имтиханнар",auth_choose_lang:"Уку теле",auth_title_signin:"Шәхси кабинетка керү",auth_title_signup:"Теркәлү",auth_title_forgot:"Серсүзне торгызу",auth_desc_signin:"Уку программасын, шәхси сүзлекне, күнекмәләрне һәм имтиханнарны ачу өчен керегез.",auth_desc_forgot:"Электрон почтагызны языгыз — яңа серсүз кую өчен сылтама җибәрербез.",auth_btn_google:"Google аша дәвам итү",auth_or_email:"яки почта аша",auth_label_name:"Исем һәм фамилия",auth_label_email:"Электрон почта",auth_label_pass:"Серсүз",auth_btn_signin:"Керү",auth_btn_signup:"Теркәлү",auth_btn_forgot:"Серсүзне яңарту сылтамасын җибәрү",auth_toggle_signup:"Аккаунт ачу",auth_toggle_signin:"Аккаунтым бар",auth_back_signin:"← Керүгә кайту",auth_forgot_link:"Серсүзне оныттыгызмы?",auth_privacy:"Хосусыйлык сәясәте",ob_title:"Ничек укырга җыенасыз?",ob_subtitle:"Уңайлы форматны сайлагыз — шәхси кабинетыгызны шундук көйләрбез.",ob_solo_title:"Мөстәкыйль уку",ob_solo_desc:"Ирекле график, көнлек сүз нормасы, дәресләрне эзлекле ачу, 5 күнекмә һәм имтиханнар.",ob_solo_cta:"Мөстәкыйль башлау",ob_group_title:"Укытучыдан төркем кодым бар",ob_group_desc:"Уку төркеменә кушылыгыз: өй эшләре, остаз тикшерүе, хәбәрләр һәм җанлы «Эфир».",ob_code_placeholder:"Төркем коды (мәсәлән: A1B2C3)",ob_code_submit:"Төркемгә кушылу",ob_footer_note:"Форматны теләсә кайсы вакытта «Профиль» бүлегендә үзгәртеп була.",ob_invite_detected:"Укытучыдан чакыру коды табылды — түбәндәге төймәгә басыгыз!",set_color:"Төс",set_mode:"Тема режимы",set_mode_auto:"Системадагыча",set_mode_light:"Якты",set_mode_dark:"Караңгы",set_lesson_font:"Дәрес тексты шрифты",set_ar_font:"Гарәп шрифты",set_text_scale:"Дәрестә текст зурлыгы",set_scale_normal:"Гадәти",set_scale_large:"Эрерәк",set_scale_xlarge:"Зур",set_lang_label:"Интерфейс һәм тәрҗемә теле",set_name:"Исем",set_name_placeholder:"Исемегез",set_save:"Саклау",set_group:"Төркем",set_solo:"Мөстәкыйль",set_study_group:"Уку төркеме",set_notif_on:"Кабызу",set_notif_off:"Сүндерү",set_notif_hint:"Укытучы хәбәрләре, яңа биремнәр һәм вакыт искәртүләре.",set_done:"Әзер",set_delete_account:"Аккаунтны бетерү",set_lang_changed:"Тел үзгәртелде",set_name_saved:"Исем сакланды!",home_badge:"Arabic Room · Уку программасы",home_cur_level:"Хәзерге дәрәҗә",home_hero_title:"Беренче хәрефтән беренчел чыганакларга кадәр эзлекле юл",home_hero_sub:"Гарәп телен эзлекле үзләштерү: җанлы диалоглар, бәйләнешле китап текстлары, грамматика, сүзләрне кабатлау һәм тикшерелгән ислам чыганаклары.",home_progress_level:"Хәзерге дәрәҗә нәтиҗәсе",home_lessons_of:"дәрестән",home_continue:"Укуны дәвам итү",home_goto_study:"Укуга күчү",home_daily_norm:"Көнлек норма",home_daily_norm_done:"Көнлек норма үтәлде",home_placement:"Дәрәҗәне билгеләү",home_cur_lesson:"Хәзерге дәрес",home_words_of_day:"Көн сүзләре һәм кабатлау",home_great_streak:"Шәп даимилек!",home_open_words_practice:"Сүзләр күнекмәсен ачу →",home_next_step:"Киләсе адым",home_continue_lesson:"Дәресне дәвам итү →",home_achievements:"Соңгы казанышлар",home_lessons_passed:"Үтелгән дәресләр",home_words_and_exams:"Сүзләр һәм имтиханнар",home_streak_and_xp:"Серия һәм тәҗрибә",home_live_badge:"Туры эфир",home_live_title:"Эфир һәм җанлы дәресләр",home_live_btn:"Эфирга күчү →",home_all_levels:"Барлык дәрәҗәләр →",home_open_module:"Модульне ачу →",home_locked:"Ябык",home_in_order:"Чират белән",home_completed:"Тәмамланган",home_passed_of:"Үтелде",home_upcoming_title:"Киләсе ачык дәресләр",home_upcoming_sub:"Хәзерге программагызның иң якын дәресеннән дәвам итегез",home_rec_daily_badge:"Көнлек ритм",home_rec_daily_title:"Көнлек норма: {n} яңа сүз һәм кабатлау",home_rec_daily_setup:"Көнлек сүз нормасын көйләгез",home_rec_daily_desc:"Даими интерваллы кабатлау гарәп сүзләрен һәм тамырларын хәтердә нык саклый.",home_rec_daily_cta:"Норманы үтәү →",home_rec_start_badge:"Уку башы",home_rec_start_title:"Дәрәҗәгезне 5 минутта төгәл билгеләгез",home_rec_start_desc:"Кереш диагностикасы уку һәм төп грамматиканы тикшереп, сезгә туры килгән дәрәҗәне сайларга ярдәм итә.",home_rec_start_cta:"Дәрәҗә тестын узу →",home_unit_words_day:"сүз/көн",home_unit_words:"сүз",home_unit_exams:"имт.",home_unit_days:"көн",home_unit_ch:"бүл.",home_unit_les:"дәр.",study_title:"Уку һәм уку программасы",study_sub:"Эзлекле уку: һәр киләсе дәрес, бүлек һәм модуль материал үзләштерелгән саен ачыла.",study_all_modules:"← Барлык модульләр",study_credited:"Үтәлде",study_objectives:"Модульнең уку максатлары",study_open_lessons:"Дәресләрне ачу →",study_chapter_done:"Бүлек тәмамланды",study_lesson_dialog:"Диалог",study_lesson_reading:"Текст",study_lesson_alphabet:"Язу",study_min:"мин",study_golden:"Алтын",study_passed:"Үтәлде",study_chapter_gate:"Бүлек чиге (киләсе бүлеккә күчү өчен):",study_practice_ch_words:"Бүлек сүзләрен ныгыту →",study_repeat_ch_words:"Бүлек сүзләрен кабатлау",study_take_ch_exam:"Бүлек имтиханын тапшыру →",study_retake_ch_exam:"Бүлек имтиханын яңадан тапшыру",study_module_exam_btn:"Модуль имтиханын тапшыру →",study_lessons_in_prog:"дәрес программада",study_module_word:"Модуль",les_back:"← Модуль дәресләренә",les_harakat_full:"Хәрәкәләр: барысы",les_harakat_endings:"Ахыргылары",les_harakat_plain:"Хәрәкәсез",les_tr_on:"Тәрҗемә: КАБЫЗ",les_tr_off:"Тәрҗемә: ЯШЕРЕН",les_tab_dialog:"📖 Диалог",les_tab_reading:"📜 Уку тексты",les_tab_dialog_text:"📖 Диалог һәм текст",les_tab_alphabet:"✍️ Хәрефләр һәм язу",les_tab_vocab:"🔤 Сүзлек",les_tab_grammar:"📐 Грамматика",les_tab_exercises:"🧩 Күнегүләр",les_tab_final:"⭐ Йомгаклау тикшерүе",les_main_course:"Төп курс",les_source_verified:"✓ Чыганак тикшерелгән · Әһле Сөннәт гакыйдәсе",les_reciter_husary:"🎙 Коръән укучы: шәех әл-Хөсари",les_listen:"Тыңлау",les_stop:"Туктату",les_play_all_dialog:"Бөтен диалогны тыңлау",les_play_all_text:"Бөтен текстны тыңлау",les_tr_paragraph:"Абзац белән",les_tr_sentences:"Җөмләләп",les_tr_divider:"✦ Текст тәрҗемәсе ✦",les_dialog_hint:"Аерым тыңлау өчен теләсә кайсы җөмләгә басыгыз яки эзлекле тыңлауны кабызыгыз.",les_reading_hint:"Гарәп текстын уңнан сулга китап бите кебек укыгыз: тыңлау өчен теләсә кайсы җөмләгә басыгыз.",prac_title:"Күнекмә һәм кабатлау",prac_sub:"Көнлек сүз нормасы, интерваллы кабатлау һәм ачык дәресләр буенча 5 күнекмә.",prac_sub_words:"Көнлек норма һәм сүзләр",prac_sub_skills:"5 күнекмә һәм биремнәр",prac_back_all:"← Барлык күнекмә юнәлешләре",prac_start_ex:"Күнегүләрне башлау →",skill_listening:"Тыңлап аңлау",skill_listening_desc:"Җанлы гарәп сөйләмен, диалогларны, текстларны һәм аудиодиктантларны тыңлап аңлау.",skill_speaking:"Сөйләү",skill_speaking_desc:"Авазлар әйтелеше (мәхрәҗ), диктор артыннан кабатлау һәм җөмлә төзү.",skill_reading:"Уку",skill_reading_desc:"Хәрефләрдән һәм хәрәкәләрдән алып диалог һәм китап текстларын аңлап укуга кадәр.",skill_writing:"Язу",skill_writing_desc:"Җөмлә җыю, гарәп теленә тәрҗемә итү һәм мөстәкыйль язма күнегү.",skill_grammar:"Грамматика һәм сүзлек",skill_grammar_desc:"Сүз байлыгы, гарәп тамырлары, килешләр, изафә һәм грамматик калыплар.",srs_dict_tab:"📖 Шәхси сүзлек",srs_stats_tab:"📊 Истә калдыру статистикасы",srs_how_many_words:"Көнгә ничә яңа сүз?",srs_pick_tier_sub:"Үзегезгә уңайлы темпны сайлагыз. Аны теләсә кайсы вакытта үзгәртеп була.",srs_cancel:"Кире кагу",srs_loading:"Сүзлек һәм кабатлау системасы йөкләнә…",ex_loading:"Имтиханнар һәм кереш тесты йөкләнә…",ex_abort:"← Имтиханнан чыгу",ex_pass_pct:"Үтү балы",ex_placement_badge:"Кереш диагностикасы",ex_placement_title:"Нигезне белсәгез, иң баштан башламагыз",ex_placement_btn:"Дәрәҗәмне билгеләү",ex_placement_retake:"Диагностиканы яңадан узу",ex_filter_all:"Барлык имтиханнар",ex_filter_chapter:"Бүлектән соң",ex_filter_module:"Модульдән соң",ex_filter_level:"Дәрәҗәдән соң",ex_filter_custom:"Укытучы имтиханнары",ex_start_now:"Имтиханны башлау →",prof_sign_out:"Чыгу",prof_settings:"Көйләүләр",prof_achievements:"Казанышлар",prof_rec:"Киңәш"},tg:{nav_home:"Асосӣ",nav_study:"Омӯзиш",nav_study_mobile:"Омӯзиш",nav_practice:"Машқ",nav_exams:"Имтиҳонҳо",nav_exams_mobile:"Имтиҳон",nav_profile:"Профил",nav_program:"Барнома ва дарсҳо",nav_words:"Калимаҳо ва меъёри рӯз",nav_skills:"5 Малака",nav_live_teacher:"Видеосинф",nav_live_student:"Эфир",nav_cabinet:"Утоқи шахсӣ",nav_teacher:"Омӯзгор",nav_admin:"Идоракунӣ",sign_in:"Воридшавӣ",settings:"Танзимот",loading:"Боргирӣ…",role_student:"Донишҷӯ",role_teacher:"Омӯзгор",role_admin:"Маъмур",notifications:"Огоҳиномаҳо",auth_subtitle:"Роҳи низомманди омӯзиши забони арабӣ — аз нахустин муколамаҳо то сарчашмаҳои аслӣ",auth_pill_1:"Сатҳҳо ва муколамаҳои зинда",auth_pill_2:"Садогузории студиявӣ ва Қуръон",auth_pill_3:"Луғат, 5 малака ва имтиҳонҳо",auth_choose_lang:"Забони омӯзиш",auth_title_signin:"Воридшавӣ ба утоқи шахсӣ",auth_title_signup:"Сабти ном",auth_title_forgot:"Барқароркунии рамз",auth_desc_signin:"Барои кушодани барномаи таълимӣ, луғати шахсӣ, машқҳо ва имтиҳонҳо ворид шавед.",auth_desc_forgot:"Почтаи электронии худро ворид кунед — мо пайванди ивази рамзро мефиристем.",auth_btn_google:"Идома додан бо Google",auth_or_email:"ё тавассути почта",auth_label_name:"Ном ва насаб",auth_label_email:"Почтаи электронӣ",auth_label_pass:"Рамзи убур",auth_btn_signin:"Ворид шудан",auth_btn_signup:"Сабти ном кардан",auth_btn_forgot:"Фиристодани пайванди барқароркунӣ",auth_toggle_signup:"Сохтани аккаунт",auth_toggle_signin:"Аллакай аккаунт дорам",auth_back_signin:"← Бозгашт ба воридшавӣ",auth_forgot_link:"Рамзро фаромӯш кардед?",auth_privacy:"Сиёсати махфият",ob_title:"Чӣ гуна омӯхтан мехоҳед?",ob_subtitle:"Формати мувофиқро интихоб кунед — мо утоқи шахсии шуморо мувофиқан танзим мекунем.",ob_solo_title:"Омӯзиши мустақилона",ob_solo_desc:"Ҷадвали озод, меъёри рӯзонаи калимаҳо, кушодани марҳилавии дарсҳо, 5 малака ва имтиҳонҳо.",ob_solo_cta:"Мустақилона оғоз кардан",ob_group_title:"Аз устоз рамзи гурӯҳ дорам",ob_group_desc:"Ба гурӯҳи таълимӣ пайваст шавед: вазифаҳои хонагӣ, санҷиши устоз, огоҳиномаҳо ва «Эфир»-и зинда.",ob_code_placeholder:"Рамзи гурӯҳ (масалан: A1B2C3)",ob_code_submit:"Пайваст шудан ба гурӯҳ",ob_footer_note:"Форматро ҳар вақт дар бахши «Профил» иваз кардан мумкин аст.",ob_invite_detected:"Рамзи даъвати устоз ёфт шуд — тугмаи зерро пахш кунед!",set_color:"Ранг",set_mode:"Реҷаи мавзӯъ",set_mode_auto:"Мисли система",set_mode_light:"Равшан",set_mode_dark:"Торик",set_lesson_font:"Ҳуруфи матни дарсҳо",set_ar_font:"Ҳуруфи арабӣ",set_text_scale:"Андозаи матни дарсҳо",set_scale_normal:"Муқаррарӣ",set_scale_large:"Калонтар",set_scale_xlarge:"Калон",set_lang_label:"Забони интерфейс ва тарҷумаҳо",set_name:"Ном",set_name_placeholder:"Номи шумо",set_save:"Захира кардан",set_group:"Гурӯҳ",set_solo:"Мустақилона",set_study_group:"Гурӯҳи таълимӣ",set_notif_on:"Фаъол кардан",set_notif_off:"Хомӯш кардан",set_notif_hint:"Паёмҳои омӯзгор, вазифаҳои нав ва ёдоварии муҳлат.",set_done:"Тайёр",set_delete_account:"Нест кардани аккаунт",set_lang_changed:"Забон иваз карда шуд",set_name_saved:"Ном захира шуд!",home_badge:"Arabic Room · Барномаи таълимӣ",home_cur_level:"Сатҳи ҷорӣ",home_hero_title:"Роҳи низомманд аз нахустин ҳарф то сарчашмаҳои аслӣ",home_hero_sub:"Омӯзиши марҳилавии забони арабӣ: муколамаҳои зинда, матнҳои китобӣ, грамматика, такрори калимаҳо ва сарчашмаҳои саҳеҳи исломӣ.",home_progress_level:"Пешрафти сатҳи ҷорӣ",home_lessons_of:"аз",home_continue:"Идома додани омӯзиш",home_goto_study:"Гузаштан ба омӯзиш",home_daily_norm:"Меъёри рӯз",home_daily_norm_done:"Меъёри рӯз иҷро шуд",home_placement:"Муайян кардани сатҳ",home_cur_lesson:"Дарси ҷорӣ",home_words_of_day:"Калимаҳои рӯз ва такрор",home_great_streak:"Мунтазамии олӣ!",home_open_words_practice:"Кушодани машқи калимаҳо →",home_next_step:"Қадами навбатӣ",home_continue_lesson:"Идомаи дарс →",home_achievements:"Дастовардҳои охирин",home_lessons_passed:"Дарсҳои гузашта",home_words_and_exams:"Калимаҳо ва имтиҳонҳо",home_streak_and_xp:"Силсила ва таҷриба",home_live_badge:"Эфири мустақим",home_live_title:"Эфир ва дарсҳои зинда",home_live_btn:"Гузаштан ба Эфир →",home_all_levels:"Ҳамаи сатҳҳо →",home_open_module:"Кушодани модул →",home_locked:"Пӯшида",home_in_order:"Бо навбат",home_completed:"Анҷом ёфт",home_passed_of:"Гузашта",home_upcoming_title:"Дарсҳои дастраси навбатӣ",home_upcoming_sub:"Аз наздиктарин дарси барномаи ҷории худ идома диҳед",home_rec_daily_badge:"Ритми рӯзона",home_rec_daily_title:"Меъёри рӯз: {n} калимаи нав ва такрор",home_rec_daily_setup:"Меъёри рӯзонаи калимаҳоро танзим кунед",home_rec_daily_desc:"Такрори мунтазами фосилавӣ луғат ва решаҳои арабиро дар хотираи фаъол нигоҳ медорад.",home_rec_daily_cta:"Иҷрои меъёр →",home_rec_start_badge:"Оғози омӯзиш",home_rec_start_title:"Сатҳи дақиқи худро дар 5 дақиқа муайян кунед",home_rec_start_desc:"Санҷиши воридшавӣ хониш ва грамматикаи асосиро месанҷад, то аз сатҳи мувофиқ оғоз намоед.",home_rec_start_cta:"Гузаштани санҷиш →",home_unit_words_day:"калима/рӯз",home_unit_words:"кал.",home_unit_exams:"имт.",home_unit_days:"рӯз",home_unit_ch:"боб",home_unit_les:"дарс",study_title:"Омӯзиш ва барномаи таълимӣ",study_sub:"Омӯзиши марҳилавӣ: ҳар дарс, боб ва модули навбатӣ пас аз азхудкунии мавод кушода мешавад.",study_all_modules:"← Ҳамаи модулҳо",study_credited:"Қабул шуд",study_objectives:"Ҳадафҳои таълимии модул",study_open_lessons:"Кушодани дарсҳо →",study_chapter_done:"Боб анҷом ёфт",study_lesson_dialog:"Муколама",study_lesson_reading:"Матн",study_lesson_alphabet:"Хат",study_min:"дақ",study_golden:"Тиллоӣ",study_passed:"Қабул шуд",study_chapter_gate:"Марҳилаи боб (барои гузаштан ба боби навбатӣ):",study_practice_ch_words:"Мустаҳкам кардани калимаҳои боб →",study_repeat_ch_words:"Такрори калимаҳои боб",study_take_ch_exam:"Супоридани имтиҳони боб →",study_retake_ch_exam:"Бозсупории имтиҳони боб",study_module_exam_btn:"Супоридани имтиҳони модул →",study_lessons_in_prog:"дарс дар барнома",study_module_word:"Модул",les_back:"← Ба дарсҳои модул",les_harakat_full:"Ҳаракатҳо: ҳама",les_harakat_endings:"Анҷомаҳо",les_harakat_plain:"Бе ҳаракат",les_tr_on:"Тарҷума: ФАЪОЛ",les_tr_off:"Тарҷума: ПИНҲОН",les_tab_dialog:"📖 Муколама",les_tab_reading:"📜 Матни хониш",les_tab_dialog_text:"📖 Муколама ва матн",les_tab_alphabet:"✍️ Ҳарфҳо ва хат",les_tab_vocab:"🔤 Луғат",les_tab_grammar:"📐 Грамматика",les_tab_exercises:"🧩 Машқҳо",les_tab_final:"⭐ Санҷиши ниҳоӣ",les_main_course:"Курси асосӣ",les_source_verified:"✓ Сарчашма санҷида шуд · Ақидаи Аҳли Суннат",les_reciter_husary:"🎙 Қорӣ: шайх ал-Ҳусарӣ",les_listen:"Шунидан",les_stop:"Истодан",les_play_all_dialog:"Шунидани тамоми муколама",les_play_all_text:"Шунидани тамоми матн",les_tr_paragraph:"Ба шакли банд",les_tr_sentences:"Ҷумла ба ҷумла",les_tr_divider:"✦ Тарҷумаи матн ✦",les_dialog_hint:"Барои шунидани алоҳида ба ҳар ҷумла пахш кунед ё шунидани пайдарпайро фаъол намоед.",les_reading_hint:"Матни арабиро аз рост ба чап мисли саҳифаи китоб хонед: барои шунидан ба ҳар ҷумла пахш кунед.",prac_title:"Машқ ва такрор",prac_sub:"Меъёри рӯзонаи калимаҳо, такрори фосилавӣ ва машқи 5 малака аз рӯи дарсҳои кушодаи шумо.",prac_sub_words:"Меъёри рӯз ва калимаҳо",prac_sub_skills:"5 малака ва машқҳо",prac_back_all:"← Ҳамаи самтҳои машқ",prac_start_ex:"Оғози машқҳо →",skill_listening:"Шунидан",skill_listening_desc:"Дарки нутқи зиндаи арабӣ, муколамаҳо, матнҳо ва диктантҳои садоӣ.",skill_speaking:"Гуфтор",skill_speaking_desc:"Талаффузи овозҳо (махраҷ), такрор пас аз гӯянда ва сохтани ибораҳо.",skill_reading:"Хониш",skill_reading_desc:"Аз ҳарфҳо ва ҳаракатҳо то фаҳмиши пурраи муколамаҳо ва матнҳои китобӣ.",skill_writing:"Навиштор",skill_writing_desc:"Сохтани ҷумлаҳо, тарҷума ба забони арабӣ ва машқи мустақилонаи хаттӣ.",skill_grammar:"Грамматика ва луғат",skill_grammar_desc:"Мустаҳкам кардани луғат, решаҳои арабӣ, падежҳо, изофа ва қолабҳои грамматикӣ.",srs_dict_tab:"📖 Луғати шахсӣ",srs_stats_tab:"📊 Омори ёдгирӣ ва таърих",srs_how_many_words:"Рӯзе чанд калимаи нав?",srs_pick_tier_sub:"Суръати бароҳатро интихоб кунед. Онро ҳар вақт иваз кардан мумкин аст.",srs_cancel:"Бекор кардан",srs_loading:"Боргирии луғат ва низоми такрор…",ex_loading:"Боргирии имтиҳонҳо ва санҷиши воридшавӣ…",ex_abort:"← Хуруҷ аз имтиҳон",ex_pass_pct:"Холи гузариш",ex_placement_badge:"Санҷиши воридшавӣ",ex_placement_title:"Агар асосро донед, аз сифр оғоз накунед",ex_placement_btn:"Муайян кардани сатҳам",ex_placement_retake:"Такроран гузаштани санҷиш",ex_filter_all:"Ҳамаи имтиҳонҳо",ex_filter_chapter:"Пас аз боб",ex_filter_module:"Пас аз модул",ex_filter_level:"Пас аз сатҳ",ex_filter_custom:"Имтиҳонҳои омӯзгор",ex_start_now:"Оғози имтиҳон →",prof_sign_out:"Баромадан",prof_settings:"Танзимот",prof_achievements:"Дастовардҳо",prof_rec:"Тавсия"}};function C(s,e){const t=st.some(a=>a.code===s)?s:"ru";return Ri[t][e]||Ri.ru[e]}/*! Capacitor: https://capacitorjs.com/ - MIT License */var Tt;(function(s){s.Unimplemented="UNIMPLEMENTED",s.Unavailable="UNAVAILABLE"})(Tt||(Tt={}));class Vs extends Error{constructor(e,t,a){super(e),this.message=e,this.code=t,this.data=a}}const Hc=s=>{var e,t;return s?.androidBridge?"android":!((t=(e=s?.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},Wc=s=>{const e=s.CapacitorCustomPlatform||null,t=s.Capacitor||{},a=t.Plugins=t.Plugins||{},i=()=>e!==null?e.name:Hc(s),r=()=>i()!=="web",n=u=>{const m=l.get(u);return!!(m?.platforms.has(i())||o(u))},o=u=>{var m;return(m=t.PluginHeaders)===null||m===void 0?void 0:m.find(p=>p.name===u)},c=u=>s.console.error(u),l=new Map,d=(u,m={})=>{const p=l.get(u);if(p)return console.warn(`Capacitor plugin "${u}" already registered. Cannot register plugins twice.`),p.proxy;const f=i(),g=o(u);let y;const b=async()=>(!y&&f in m?y=typeof m[f]=="function"?y=await m[f]():y=m[f]:e!==null&&!y&&"web"in m&&(y=typeof m.web=="function"?y=await m.web():y=m.web),y),_=(E,T)=>{var A,z;if(g){const F=g?.methods.find(x=>T===x.name);if(F)return F.rtype==="promise"?x=>t.nativePromise(u,T.toString(),x):(x,j)=>t.nativeCallback(u,T.toString(),x,j);if(E)return(A=E[T])===null||A===void 0?void 0:A.bind(E)}else{if(E)return(z=E[T])===null||z===void 0?void 0:z.bind(E);throw new Vs(`"${u}" plugin is not implemented on ${f}`,Tt.Unimplemented)}},w=E=>{let T;const A=(...z)=>{const F=b().then(x=>{const j=_(x,E);if(j){const B=j(...z);return T=B?.remove,B}else throw new Vs(`"${u}.${E}()" is not implemented on ${f}`,Tt.Unimplemented)});return E==="addListener"&&(F.remove=async()=>T()),F};return A.toString=()=>`${E.toString()}() { [capacitor code] }`,Object.defineProperty(A,"name",{value:E,writable:!1,configurable:!1}),A},$=w("addListener"),R=w("removeListener"),L=(E,T)=>{const A=$({eventName:E},T).then(x=>x),z=async()=>{const x=await A;await R({eventName:E,callbackId:x})},F=new Promise(x=>A.then(()=>x({remove:z})));return F.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await z()},F},S=new Proxy({},{get(E,T){switch(T){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return g?L:$;case"removeListener":return R;default:return w(T)}}});return a[u]=S,l.set(u,{name:u,proxy:S,platforms:new Set([...Object.keys(m),...g?[f]:[]])}),S};return t.convertFileSrc||(t.convertFileSrc=u=>u),t.getPlatform=i,t.handleError=c,t.isNativePlatform=r,t.isPluginAvailable=n,t.registerPlugin=d,t.Exception=Vs,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},Kc=s=>s.Capacitor=Wc(s),Qt=Kc(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),rt=Qt.registerPlugin;class Ea{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let a=!1;this.listeners[e]||(this.listeners[e]=[],a=!0),this.listeners[e].push(t);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),a&&this.sendRetainedArgumentsForEvent(e);const n=async()=>this.removeListener(e,t);return Promise.resolve({remove:n})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,a){const i=this.listeners[e];if(!i){if(a){let r=this.retainedEventArguments[e];r||(r=[]),r.push(t),this.retainedEventArguments[e]=r}return}i.forEach(r=>r(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:a=>{this.notifyListeners(t,a)}}}unimplemented(e="not implemented"){return new Qt.Exception(e,Tt.Unimplemented)}unavailable(e="not available"){return new Qt.Exception(e,Tt.Unavailable)}async removeListener(e,t){const a=this.listeners[e];if(!a)return;const i=a.indexOf(t);i!==-1&&this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(a=>{this.notifyListeners(e,a)}))}}const Ii=s=>encodeURIComponent(s).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Oi=s=>s.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Vc extends Ea{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(a=>{if(a.length<=0)return;let[i,r]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=Oi(i).trim(),r=Oi(r).trim(),t[i]=r}),t}async setCookie(e){try{const t=Ii(e.key),a=Ii(e.value),i=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",r=(e.path||"/").replace("path=",""),n=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${a||""}${i}; path=${r}; ${n};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}rt("CapacitorCookies",{web:()=>new Vc});const Gc=async s=>new Promise((e,t)=>{const a=new FileReader;a.onload=()=>{const i=a.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},a.onerror=i=>t(i),a.readAsDataURL(s)}),Jc=(s={})=>{const e=Object.keys(s);return Object.keys(s).map(i=>i.toLocaleLowerCase()).reduce((i,r,n)=>(i[r]=s[e[n]],i),{})},Yc=(s,e=!0)=>s?Object.entries(s).reduce((a,i)=>{const[r,n]=i;let o,c;return Array.isArray(n)?(c="",n.forEach(l=>{o=e?encodeURIComponent(l):l,c+=`${r}=${o}&`}),c.slice(0,-1)):(o=e?encodeURIComponent(n):n,c=`${r}=${o}`),`${a}&${c}`},"").substr(1):null,Qc=(s,e={})=>{const t=Object.assign({method:s.method||"GET",headers:s.headers},e),i=Jc(s.headers)["content-type"]||"";if(typeof s.data=="string")t.body=s.data;else if(i.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[n,o]of Object.entries(s.data||{}))r.set(n,o);t.body=r.toString()}else if(i.includes("multipart/form-data")||s.data instanceof FormData){const r=new FormData;if(s.data instanceof FormData)s.data.forEach((o,c)=>{r.append(c,o)});else for(const o of Object.keys(s.data))r.append(o,s.data[o]);t.body=r;const n=new Headers(t.headers);n.delete("content-type"),t.headers=n}else(i.includes("application/json")||typeof s.data=="object")&&(t.body=JSON.stringify(s.data));return t};class Xc extends Ea{async request(e){const t=Qc(e,e.webFetchExtra),a=Yc(e.params,e.shouldEncodeUrlParams),i=a?`${e.url}?${a}`:e.url,r=await fetch(i,t),n=r.headers.get("content-type")||"";let{responseType:o="text"}=r.ok?e:{};n.includes("application/json")&&(o="json");let c,l;switch(o){case"arraybuffer":case"blob":l=await r.blob(),c=await Gc(l);break;case"json":c=await r.json();break;case"document":case"text":default:c=await r.text()}const d={};return r.headers.forEach((u,m)=>{d[m]=u}),{data:c,headers:d,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}rt("CapacitorHttp",{web:()=>new Xc});var Ci;(function(s){s.Dark="DARK",s.Light="LIGHT",s.Default="DEFAULT"})(Ci||(Ci={}));var Pi;(function(s){s.StatusBar="StatusBar",s.NavigationBar="NavigationBar"})(Pi||(Pi={}));class Zc extends Ea{async setStyle(){this.unavailable("not available for web")}async getStyle(){throw this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}rt("SystemBars",{web:()=>new Zc});const ed="modulepreload",td=function(s,e){return new URL(s,e).href},ji={},Hr=function(e,t,a){let i=Promise.resolve();if(t&&t.length>0){let n=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};const o=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");i=n(t.map(d=>{if(d=td(d,a),d in ji)return;ji[d]=!0;const u=d.endsWith(".css"),m=u?'[rel="stylesheet"]':"";if(!!a)for(let g=o.length-1;g>=0;g--){const y=o[g];if(y.href===d&&(!u||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${m}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":ed,u||(f.as="script"),f.crossOrigin="",f.href=d,l&&f.setAttribute("nonce",l),document.head.appendChild(f),u)return new Promise((g,y)=>{f.addEventListener("load",g),f.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(n){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=n,window.dispatchEvent(o),!o.defaultPrevented)throw n}return i.then(n=>{for(const o of n||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},sd=rt("App",{web:()=>Hr(()=>import("./web-D0LVVy2X.js"),[],import.meta.url).then(s=>new s.AppWeb)}),Wr=rt("Browser",{web:()=>Hr(()=>import("./web-B2l6Jd5d.js"),[],import.meta.url).then(s=>new s.BrowserWeb)}),Ct=rt("PushNotifications",{});var ha;(function(s){s.Dark="DARK",s.Light="LIGHT",s.Default="DEFAULT"})(ha||(ha={}));var qi;(function(s){s.None="NONE",s.Slide="SLIDE",s.Fade="FADE"})(qi||(qi={}));const ad=rt("StatusBar"),id="ru.darulmaarif.arabicroom",Kr=`${id}://auth-callback`;function Ta(){return Qt.isNativePlatform()}function Vr(){const s=Qt.getPlatform();return s==="ios"||s==="android"?s:"web"}let Ni=!1,Mi=null;async function Ui(s){const e=s==="google"?{prompt:"select_account"}:void 0;if(!Ta()){const i=`${window.location.origin}${window.location.pathname}`,{error:r}=await k.auth.signInWithOAuth({provider:s,options:{redirectTo:i,queryParams:e}});return{error:r?r.message:null}}const{data:t,error:a}=await k.auth.signInWithOAuth({provider:s,options:{redirectTo:Kr,skipBrowserRedirect:!0,queryParams:e}});return a||!t?.url?{error:a?.message||"Не удалось получить ссылку авторизации"}:(await Wr.open({url:t.url,presentationStyle:"popover"}),{error:null})}function rd(s){!Ta()||Ni||(Ni=!0,ad.setStyle({style:ha.Dark}).catch(()=>{}),sd.addListener("appUrlOpen",async({url:e})=>{if(e){if(e.startsWith(Kr)){await Wr.close().catch(()=>{});try{const t=new URL(e),a=t.searchParams.get("code");if(a){await k.auth.exchangeCodeForSession(a),s.onOAuthCompleted();return}const i=new URLSearchParams(t.hash.replace(/^#/,"")),r=i.get("access_token"),n=i.get("refresh_token");r&&n&&(await k.auth.setSession({access_token:r,refresh_token:n}),s.onOAuthCompleted())}catch(t){console.warn("Deep link OAuth error:",t)}return}try{const t=new URL(e),a=(t.searchParams.get("invite")||t.searchParams.get("code")||"").trim().toUpperCase();a&&a.length>=4&&s.onInviteCodeReceived&&s.onInviteCodeReceived(a)}catch{}}}).catch(()=>{}))}async function nd(s){if(!(!Ta()||!s||Mi===s)){Mi=s;try{let e=await Ct.checkPermissions();if(e.receive==="prompt"&&(e=await Ct.requestPermissions()),e.receive!=="granted")return;await Ct.addListener("registration",async t=>{const a=Vr();a==="web"||!t?.value||await k.from("device_tokens").upsert({user_id:s,platform:a,token:t.value,updated_at:new Date().toISOString()},{onConflict:"user_id,token"})}),await Ct.addListener("registrationError",t=>{console.warn("Push registration skipped/error:",t)}),await Ct.register()}catch(e){console.warn("PushNotifications init skipped:",e)}}}const od=/[\u064B-\u065F\u0670\u0640]/g,ld=/([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;function Gr(s){return(s||"").replace(od,"")}function X(s,e="full"){return s?e==="plain"?Gr(s):e==="endings"?s.replace(ld,""):s:""}function pt(s){return Gr(s).replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g," ").replace(/\s+/g," ").trim()}function Jr(s){return String(s).replace(/\d/g,e=>"٠١٢٣٤٥٦٧٨٩"[Number(e)]||e)}function h(s){return String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]||e)}function cd(s){return h(s).replace(/\\n/g,`
`).split(/\n{2,}/).map(e=>`<p>${e.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br/>")}</p>`).join("")}function Aa(s){return s?{noun:"сущ.",verb:"глагол",adj:"прил.",pronoun:"мест.",preposition:"предлог",particle:"частица",numeral:"числ.",phrase:"выражение",letter:"буква"}[s]||s:""}const Di='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',Bi='<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',ae='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';class Yr{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=t=>{t.data&&t.data.size>0&&this.chunks.push(t.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,t)=>{const a=this.mediaRecorder;if(!a){t(new Error("Запись не была запущена"));return}a.onstop=async()=>{const i=a.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const r=new Blob(this.chunks,{type:i}),n=await dd(r,24e3),o=URL.createObjectURL(n.blob);e({blob:n.blob,url:o,durationSec:n.durationSec})}catch(r){t(r)}},a.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function dd(s,e){const t=await s.arrayBuffer(),a=window.AudioContext||window.webkitAudioContext,i=new a;try{const r=await i.decodeAudioData(t.slice(0)),n=r.getChannelData(0),o=r.numberOfChannels>1?r.getChannelData(1):null,c=new Float32Array(r.length);for(let $=0;$<r.length;$++)c[$]=o?(n[$]+o[$])*.5:n[$];const l=r.sampleRate/e,d=Math.max(1,Math.round(c.length/l)),u=new Float32Array(d);for(let $=0;$<d;$++){const R=Math.min(c.length-1,Math.floor($*l));u[$]=c[R]}const m=.012,p=Math.round(e*.08);let f=0,g=u.length-1;for(;f<g&&Math.abs(u[f])<m;)f++;for(;g>f&&Math.abs(u[g])<m;)g--;f=Math.max(0,f-p),g=Math.min(u.length-1,g+p);const y=g>f+400?u.subarray(f,g+1):u;let b=0;for(let $=0;$<y.length;$++){const R=Math.abs(y[$]);R>b&&(b=R)}const _=b>.02?Math.min(3.2,.89/b):1,w=ud(y,e,_);return{blob:new Blob([w],{type:"audio/wav"}),durationSec:Number((y.length/e).toFixed(2))}}finally{await i.close().catch(()=>{})}}function ud(s,e,t){const a=s.length*2,i=new ArrayBuffer(44+a),r=new DataView(i),n=(c,l)=>{for(let d=0;d<l.length;d++)r.setUint8(c+d,l.charCodeAt(d))};n(0,"RIFF"),r.setUint32(4,36+a,!0),n(8,"WAVE"),n(12,"fmt "),r.setUint32(16,16,!0),r.setUint16(20,1,!0),r.setUint16(22,1,!0),r.setUint32(24,e,!0),r.setUint32(28,e*2,!0),r.setUint16(32,2,!0),r.setUint16(34,16,!0),n(36,"data"),r.setUint32(40,a,!0);let o=44;for(let c=0;c<s.length;c++){const l=Math.max(-1,Math.min(1,s[c]*t));r.setInt16(o,l<0?l*32768:l*32767,!0),o+=2}return i}const Qr='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',Gs=[{id:"indigo",label:"Индиго",c1:"#3530b8",c2:"#ebb63f"},{id:"emerald",label:"Изумруд",c1:"#0f7a5e",c2:"#e8b84a"},{id:"sand",label:"Песок",c1:"#a8461f",c2:"#f2c14e"},{id:"sea",label:"Синева",c1:"#1868b7",c2:"#ffbf2e"},{id:"garnet",label:"Гранат",c1:"#962b50",c2:"#f0b84a"},{id:"night",label:"Ночь и золото",c1:"#1f2433",c2:"#e3b94a"}],Js=[{id:"auto",label:"Как в системе"},{id:"light",label:"Светлая"},{id:"dark",label:"Тёмная"}],cs=[{id:"manrope",title:"Обычный",sub:"Manrope · по умолчанию",cssFont:"'Manrope', system-ui, sans-serif"},{id:"literata",title:"Книжный",sub:"Literata",cssFont:"'Literata', Georgia, serif"},{id:"ptserif",title:"Академический",sub:"PT Serif",cssFont:"'PT Serif', Georgia, serif"},{id:"golos",title:"Спокойный",sub:"Golos Text",cssFont:"'Golos Text', system-ui, sans-serif"}],ds=[{id:"amiri",label:"Amiri",cssFont:"'Amiri', 'Noto Naskh Arabic', serif"},{id:"scheherazade",label:"Scheherazade",cssFont:"'Scheherazade New', 'Amiri', serif"},{id:"notonaskh",label:"Noto Naskh",cssFont:"'Noto Naskh Arabic', 'Amiri', serif"}],zi=[{id:"normal",label:"Обычный"},{id:"large",label:"Крупнее"},{id:"xlarge",label:"Большой"}],Fi="arabic_room_prefs_v1";class hd{prefs=this.loadLocal();mediaWatcherBound=!1;loadLocal(){const t={lang:"ru",color:"emerald",mode:localStorage.getItem("ar_theme")==="light"?"light":"dark",uiFont:"manrope",arFont:"notonaskh",textScale:"normal",notificationsOn:!1};try{const a=localStorage.getItem(Fi);if(!a)return t;const i=JSON.parse(a);return{lang:st.some(r=>r.code===i.lang)?i.lang:t.lang,color:Gs.some(r=>r.id===i.color)?i.color:t.color,mode:Js.some(r=>r.id===i.mode)?i.mode:t.mode,uiFont:cs.some(r=>r.id===i.uiFont)?i.uiFont:t.uiFont,arFont:ds.some(r=>r.id===i.arFont)?i.arFont:t.arFont,textScale:zi.some(r=>r.id===i.textScale)?i.textScale:t.textScale,notificationsOn:!!i.notificationsOn}}catch{return t}}saveLocal(){try{localStorage.setItem(Fi,JSON.stringify(this.prefs))}catch{}}init(){this.applyToDocument(),!this.mediaWatcherBound&&typeof window.matchMedia=="function"&&(this.mediaWatcherBound=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>this.applyToDocument()))}syncFromProfile(e){if(!e)return;let t=!1;e.lang&&st.some(a=>a.code===e.lang)&&e.lang!==this.prefs.lang&&(this.prefs.lang=e.lang,t=!0),e.theme&&Gs.some(a=>a.id===e.theme)&&e.theme!==this.prefs.color&&(this.prefs.color=e.theme,t=!0),e.theme_mode&&Js.some(a=>a.id===e.theme_mode)&&e.theme_mode!==this.prefs.mode&&(this.prefs.mode=e.theme_mode,t=!0),t&&(this.saveLocal(),this.applyToDocument())}applyToDocument(){const e=document.documentElement,t=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches,a=this.prefs.mode==="dark"||this.prefs.mode==="auto"&&t;e.lang=this.prefs.lang,e.setAttribute("data-palette",this.prefs.color),a?e.setAttribute("data-theme","dark"):e.removeAttribute("data-theme");const i=document.querySelector('meta[name="theme-color"]');i&&(i.content=a?"#0c1413":"#0f6e56");const r=cs.find(c=>c.id===this.prefs.uiFont)?.cssFont||cs[0].cssFont,n=ds.find(c=>c.id===this.prefs.arFont)?.cssFont||ds[2].cssFont,o=this.prefs.textScale==="xlarge"?"1.24":this.prefs.textScale==="large"?"1.12":"1";e.style.setProperty("--font-lesson",r),e.style.setProperty("--font-ar",n),e.style.setProperty("--lesson-scale",o),requestAnimationFrame(()=>{if(!document.body)return;const c=getComputedStyle(document.body).backgroundColor,l=document.querySelector('meta[name="theme-color"]');l&&c&&(l.content=c)})}async persistThemeToProfile(e){e&&await k.from("profiles").update({lang:this.prefs.lang,theme:this.prefs.color,theme_mode:this.prefs.mode}).eq("id",e)}async openModal(e){this.closeModal();let t=e.profile?.study_mode==="group"?"Учебная группа":"Самостоятельно";if(e.userId){const{data:l}=await k.from("group_members").select("groups(name)").eq("student_id",e.userId).limit(1),d=l?.[0]?.groups?.name;d?t=d:e.profile?.role==="admin"?t="Администратор":e.profile?.role==="teacher"&&(t="Преподаватель")}const a=document.createElement("div");a.className="settings-backdrop",a.id="arabic-room-settings-overlay";let i=e.profile?.full_name||"",r="";const n=()=>"Notification"in window?Notification.permission==="denied"?"Заблокированы в настройках браузера":Notification.permission==="granted"&&this.prefs.notificationsOn?"Включены на этом устройстве":"Выключены на этом устройстве":"Не поддерживаются в этом браузере",o=()=>{const l=this.prefs.lang,d=g=>C(l,g),u="Notification"in window&&Notification.permission==="granted"&&this.prefs.notificationsOn,m=g=>d(g==="auto"?"set_mode_auto":g==="light"?"set_mode_light":"set_mode_dark"),p=g=>d(g==="normal"?"set_scale_normal":g==="large"?"set_scale_large":"set_scale_xlarge");a.innerHTML=`
        <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="${h(d("settings"))}">
          <h2 class="settings-title">${h(d("settings"))}</h2>

          <div class="settings-section-label">${h(d("set_color"))}</div>
          <div class="settings-color-grid">
            ${Gs.map(g=>`
              <button
                type="button"
                class="settings-color-card ${this.prefs.color===g.id?"active":""}"
                data-set-color="${g.id}"
                aria-pressed="${this.prefs.color===g.id}"
              >
                <i class="settings-swatch" style="background:linear-gradient(135deg, ${g.c1} 0 52%, ${g.c2} 52% 100%)"></i>
                <span>${h(g.label)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">${h(d("set_mode"))}</div>
          <div class="settings-pills">
            ${Js.map(g=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.mode===g.id?"active":""}"
                data-set-mode="${g.id}"
              >${h(m(g.id))}</button>
            `).join("")}
          </div>

          <div class="settings-section-label">${h(d("set_lesson_font"))}</div>
          <div class="settings-font-grid">
            ${cs.map(g=>`
              <button
                type="button"
                class="settings-font-card ${this.prefs.uiFont===g.id?"active":""}"
                style="font-family:${g.cssFont}"
                data-set-uifont="${g.id}"
              >
                <b>${h(g.title)}</b>
                <span class="small muted">${h(g.sub)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">${h(d("set_ar_font"))}</div>
          <div class="settings-pills">
            ${ds.map(g=>`
              <button
                type="button"
                class="settings-pill ar-font-pill ${this.prefs.arFont===g.id?"active":""}"
                data-set-arfont="${g.id}"
              >
                <span class="ar" style="font-family:${g.cssFont};font-size:21px;line-height:1.2">الْحُسْنَى</span>
                <span>${h(g.label)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">${h(d("set_text_scale"))}</div>
          <div class="settings-pills">
            ${zi.map(g=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.textScale===g.id?"active":""}"
                data-set-scale="${g.id}"
              >${h(p(g.id))}</button>
            `).join("")}
          </div>

          <div class="settings-section-label">${h(d("set_lang_label"))}</div>
          <div class="settings-pills">
            ${st.map(g=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.lang===g.code?"active":""}"
                data-set-lang="${g.code}"
                title="${h(g.label)}"
              >${h(g.native)}</button>
            `).join("")}
          </div>

          ${e.userId&&e.userEmail?`
            <div class="settings-section-label">${h(d("set_name"))}</div>
            <div class="settings-name-row">
              <input
                type="text"
                id="settings-name-input"
                class="settings-input"
                value="${h(i)}"
                maxlength="80"
                placeholder="${h(d("set_name_placeholder"))}"
              />
              <button type="button" class="settings-outline-gold" id="settings-save-name">${h(d("set_save"))}</button>
            </div>
            <div class="small muted" style="margin:6px 0 14px">
              ${h(d("set_group"))}: <b style="color:var(--ink)">${h(t)}</b> · ${h(e.userEmail)}
            </div>
          `:""}

          <div class="settings-section-label">${h(d("notifications"))}</div>
          <div class="settings-notif-row">
            <div style="font-weight:700">${h(n())}</div>
            <button type="button" class="settings-outline-gold" id="settings-toggle-notif">
              ${h(d(u?"set_notif_off":"set_notif_on"))}
            </button>
          </div>
          <p class="small muted" style="margin:6px 0 18px">
            ${h(d("set_notif_hint"))}
          </p>

          ${r?`<div class="settings-flash">${h(r)}</div>`:""}

          <button type="button" class="btn gold settings-done-btn" id="settings-done">${h(d("set_done"))}</button>
          <div style="display:flex;justify-content:center;gap:16px;flex-wrap:wrap;margin-top:12px">
            <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">
              ${h(d("auth_privacy"))}
            </a>
            ${e.userId&&e.profile?.role!=="admin"?`<button type="button" id="settings-delete-account" class="small" style="border:0;background:none;padding:0;color:var(--danger);text-decoration:underline;cursor:pointer">
                     ${h(d("set_delete_account"))}
                   </button>`:""}
          </div>
        </div>
      `,a.querySelectorAll("[data-set-color]").forEach(g=>{g.addEventListener("click",()=>{this.prefs.color=g.dataset.setColor,this.saveLocal(),this.applyToDocument(),this.persistThemeToProfile(e.userId),o()})}),a.querySelectorAll("[data-set-mode]").forEach(g=>{g.addEventListener("click",()=>{this.prefs.mode=g.dataset.setMode,this.saveLocal(),this.applyToDocument(),this.persistThemeToProfile(e.userId),o()})}),a.querySelectorAll("[data-set-uifont]").forEach(g=>{g.addEventListener("click",()=>{this.prefs.uiFont=g.dataset.setUifont,this.saveLocal(),this.applyToDocument(),o()})}),a.querySelectorAll("[data-set-arfont]").forEach(g=>{g.addEventListener("click",()=>{this.prefs.arFont=g.dataset.setArfont,this.saveLocal(),this.applyToDocument(),o()})}),a.querySelectorAll("[data-set-scale]").forEach(g=>{g.addEventListener("click",()=>{this.prefs.textScale=g.dataset.setScale,this.saveLocal(),this.applyToDocument(),o()})}),a.querySelectorAll("[data-set-lang]").forEach(g=>{g.addEventListener("click",async()=>{const y=g.dataset.setLang;!y||y===this.prefs.lang||(this.prefs.lang=y,this.saveLocal(),this.applyToDocument(),await this.persistThemeToProfile(e.userId),r=`✓ ${C(y,"set_lang_changed")} (${st.find(b=>b.code===y)?.native||y}).`,o(),e.onLanguageChanged&&await e.onLanguageChanged(y))})});const f=a.querySelector("#settings-name-input");f?.addEventListener("input",()=>{i=f.value}),a.querySelector("#settings-save-name")?.addEventListener("click",async()=>{if(!e.userId)return;const g=i.trim();if(g.length<2){r="Введите имя длиной не менее 2 символов.",o();return}const{error:y}=await k.from("profiles").update({full_name:g}).eq("id",e.userId);y?r=`Ошибка сохранения имени: ${y.message}`:(r=`✓ ${C(this.prefs.lang,"set_name_saved")}`,e.onProfileNameUpdated(g)),o()}),a.querySelector("#settings-toggle-notif")?.addEventListener("click",async()=>{if(!("Notification"in window)){r="Уведомления не поддерживаются вашим браузером.",o();return}if(this.prefs.notificationsOn&&Notification.permission==="granted"){this.prefs.notificationsOn=!1,this.saveLocal(),r="Уведомления на этом устройстве отключены.",o();return}await Notification.requestPermission()==="granted"?(this.prefs.notificationsOn=!0,this.saveLocal(),r="✓ Уведомления включены на этом устройстве!"):(this.prefs.notificationsOn=!1,this.saveLocal(),r="Разрешите уведомления для сайта в настройках браузера."),o()}),a.querySelector("#settings-delete-account")?.addEventListener("click",async()=>{if(!e.userId||!window.confirm("Безвозвратно удалить ваш аккаунт Arabic Room, весь прогресс обучения, результаты экзаменов и файлы домашних заданий?"))return;const{error:y}=await k.rpc("delete_own_account");if(y){r=`Не удалось удалить аккаунт: ${y.message}`,o();return}await k.auth.signOut().catch(()=>{}),this.closeModal(),e.onAccountDeleted&&await e.onAccountDeleted()}),a.querySelector("#settings-done")?.addEventListener("click",()=>this.closeModal())};a.addEventListener("click",l=>{l.target===a&&this.closeModal()});const c=l=>{l.key==="Escape"&&(window.removeEventListener("keydown",c),this.closeModal())};window.addEventListener("keydown",c),document.body.appendChild(a),o()}closeModal(){document.getElementById("arabic-room-settings-overlay")?.remove()}}const Y=new hd,Ys=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],Hi={3:8,5:12,7:15,10:20},ms=20,Es={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function Ye(s,e){const t=Math.abs(s)%10,a=Math.abs(s)%100;return t===1&&a!==11?e[0]:t>=2&&t<=4&&(a<10||a>=20)?e[1]:e[2]}function pd(s){if(s<=0)return"0 дней";const e=Math.round(s/30);return s<60?`${s} ${Ye(s,["день","дня","дней"])}`:e<24?`${e} мес.`:`${(e/12).toFixed(1).replace(".",",")} года`}function La(s="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:s})}catch{return new Date().toISOString().slice(0,10)}}const Xr="arabic_room_fav_words_v1";function Ra(){try{const s=localStorage.getItem(Xr);return s?new Set(JSON.parse(s)):new Set}catch{return new Set}}function Zr(s){try{localStorage.setItem(Xr,JSON.stringify([...s]))}catch{}}async function en(s,e,t){const a=!t,i=Ra();return a?i.add(e):i.delete(e),Zr(i),s&&(a?await k.from("favorite_words").upsert({student_id:s,word_id:e}):await k.from("favorite_words").delete().eq("student_id",s).eq("word_id",e)),a}async function Wi(s,e="Europe/Moscow",t=null){const a=La(e),i=Y.prefs.lang,[r,n,o,c,l,d,u]=await Promise.all([k.from("words").select("*").eq("status","published").order("id"),k.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),k.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number"),k.from("chapters").select("id, module_id").eq("status","published"),k.from("modules").select("id, level_id").eq("status","published"),k.from("levels").select("id").eq("status","published"),i!=="ru"?k.from("translations").select("entity_id, field, text").eq("entity_type","word").eq("lang",i).eq("status","published").limit(2e3):Promise.resolve({data:null})]);if(r.error)throw r.error;const m=new Map;for(const q of u.data??[])q.text&&(q.field==="text"||q.field==="ru")&&m.set(q.entity_id,q.text);const p=new Map((r.data??[]).map(q=>[q.id,m.has(String(q.id))?{...q,ru:m.get(String(q.id))}:q])),f=new Set((d.data??[]).map(q=>q.id)),g=new Set((l.data??[]).filter(q=>f.has(q.level_id)).map(q=>q.id)),y=new Set((c.data??[]).filter(q=>g.has(q.module_id)).map(q=>q.id)),b=(o.data??[]).filter(q=>y.has(q.chapter_id)),_=new Set(b.map(q=>q.id)),w=[],$=new Set,R=new Map;b.forEach((q,H)=>R.set(q.id,H));const S=(n.data??[]).filter(q=>_.has(q.lesson_id)).sort((q,H)=>(R.get(q.lesson_id)??9999)-(R.get(H.lesson_id)??9999)||q.sort-H.sort);for(const q of S){const H=p.get(q.word_id);H&&!$.has(H.id)&&($.add(H.id),w.push(H))}const E=w.length,T=Ia();if(!s){const q=new Map;for(const se of T)q.set(se,{student_id:"guest",word_id:se,stage:1,known:!1,mistakes:0,lapses:0,interval_days:1,first_seen:a,next_review:null,last_rating:2,learned_at:a,updated_at:a});return{words:t?w.filter(se=>t.has(se.id)||T.has(se.id)):w,totalProgramWords:E,progressMap:q,favorites:Ra(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}const[A,z,F,x,j]=await Promise.all([k.from("word_progress").select("*").eq("student_id",s),k.from("favorite_words").select("word_id").eq("student_id",s),k.from("daily_log").select("*").eq("student_id",s).eq("day",a).maybeSingle(),k.from("training_log").select("*").eq("student_id",s).eq("day",a).maybeSingle(),k.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",s).order("reviewed_at",{ascending:!1}).limit(40)]),B=new Map((A.data??[]).map(q=>[q.word_id,q])),ne=new Set((z.data??[]).map(q=>q.word_id));return Zr(ne),{words:t?w.filter(q=>{if(t.has(q.id))return!0;const H=B.get(q.id);return!!(H&&(H.stage>0||H.known))}):w,totalProgramWords:E,progressMap:B,favorites:ne,todayStr:a,todayLog:F.data??null,todayTraining:x.data??null,history:j.data??[]}}function Ki(s){return!!(s&&(s.stage>0||s.known))}function Ts(s){return!!(s&&(s.stage>=3||s.known))}function md(s){return!!(s&&s.stage>=3)}function pa(s){return!!(s&&s.stage>0&&(s.mistakes>=2||s.lapses>=1))}function Mt(s,e,t,a=999){return s.filter(i=>{const r=e.get(i.id);return!!(r&&r.stage>0&&r.next_review&&r.next_review<=t)}).sort((i,r)=>{const n=e.get(i.id),o=e.get(r.id),c=(n.next_review||"").localeCompare(o.next_review||"");return c!==0?c:(o.mistakes||0)-(n.mistakes||0)}).slice(0,a)}function fs(s,e,t,a=[]){const i=new Set(a),r=new Set;for(const o of s)Ki(e.get(o.id))&&r.add(`${o.ar_plain}|${o.ru}`);const n=[];for(const o of s){if(n.length>=t)break;if(i.has(o.id)||Ki(e.get(o.id)))continue;const c=`${o.ar_plain}|${o.ru}`;r.has(c)||(r.add(c),n.push(o))}return n}function Qs(s,e){return fs(s,e,99999).length}function Vi(s,e){return e>ms?Math.max(3,Math.ceil(s/2)):s}function ma(s,e){const t=[];return s.length>0&&t.push("intro","speak","practice"),e.length>0&&t.push("review"),s.length>0&&t.push("final"),t}function Gi(s){const{words:e,progressMap:t,todayStr:a,todayLog:i}=s,r=new Set(i?.review_ids??[]),n=[],o=new Set,c=d=>{n.length>=10||o.has(d.id)||(o.add(d.id),n.push(d))},l=!!i?.completed_at;for(const d of e){const u=t.get(d.id);if(!u||u.stage<=0||u.first_seen!==a)continue;const m=u.learned_at?Date.now()-Date.parse(u.learned_at):0;(l||m>=4*3600*1e3)&&c(d)}for(const d of Mt(e,t,a,30))r.has(d.id)||c(d);for(const d of e)pa(t.get(d.id))&&c(d);for(const d of e)s.favorites.has(d.id)&&(t.get(d.id)?.stage??0)>0&&c(d);return n}async function fd(s){const{error:e}=await k.rpc("set_daily_goal",{g:s});if(e)throw e}async function gd(s,e){const{data:t,error:a}=await k.rpc("start_day",{p_new:s,p_review:e});if(a)throw a;return t}async function vd(s){const{data:e,error:t}=await k.rpc("day_step",{p_step:s});if(t)throw t;return e}async function _d(s){const{error:e}=await k.rpc("mark_word_known",{p_word_id:s});if(e)throw e}async function Xs(s){if(!s.length)return;const{error:e}=await k.rpc("record_words",{items:s});if(e)throw e}async function bd(s){const{data:e,error:t}=await k.rpc("complete_day",{p_accuracy:s});if(t)throw t;return e}async function yd(s,e){const{data:t,error:a}=await k.rpc("complete_training",{p_words:s,p_accuracy:e});if(a)throw a;return t}function Qe(s){const e=[...s];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function wd(s,e,t){const a=t==="ar"?s.ar_vocalized:s.ru,i=Qe(e.filter(o=>o.id!==s.id).map(o=>t==="ar"?o.ar_vocalized:o.ru).filter(o=>o&&o!==a)),r=[];for(const o of i)if(r.includes(o)||r.push(o),r.length>=3)break;const n=Qe([a,...r]);return{options:n,correctIdx:n.indexOf(a)}}function Pt(s,e,t){const a=s==="listen"&&!e.audio_url?"ar2ru":s,{options:i,correctIdx:r}=wd(e,t,a==="ru2ar"?"ar":"ru");return{kind:a,word:e,options:i,correctIdx:r}}class kd{recorder=new Yr;clip=null;openDailyNorm(e){this.close();const t=this.createBackdrop(),a=new Map(e.allWords.map(p=>[p.id,p]));let i={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},r=i.accuracy??null;const n=p=>p.map(f=>a.get(f)).filter(f=>!!f),o=()=>{const p=ma(i.new_ids,i.review_ids),f=p.find(b=>!i.steps[b]);if(!f){m();return}const g=p.indexOf(f)+1,y=p.length;if(f==="intro")d("intro",g,y);else if(f==="speak")d("speak",g,y);else if(f==="practice"){const b=n(i.new_ids),_=Qe(b).map(($,R)=>Pt(R%2===0?"listen":"ar2ru",$,e.allWords)),w=Qe(b).map($=>Pt("ru2ar",$,e.allWords));_.length>1&&w[0]?.word.id===_[_.length-1]?.word.id&&w.push(w.shift()),u("practice",[..._,...w],g,y,!1)}else if(f==="review"){const b=n(i.review_ids),_=["ar2ru","ru2ar","listen"],w=Qe(b).map(($,R)=>Pt(_[R%3],$,e.allWords));u("review",w,g,y,!0)}else{const b=n(i.new_ids),_=Qe(b).map(w=>Pt("ru2ar",w,e.allWords));u("final",_,g,y,!1)}},c=async p=>{e.extraMode?i.steps[p]=!0:i=await vd(p)},l=(p,f,g)=>`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${Math.round((p-1)/Math.max(1,f)*100)}%"></i></div>
          <span class="small muted" style="font-weight:700">${p}/${f} · ${h(g)}</span>
        </div>
      `,d=(p,f,g)=>{let y=0;const b=()=>{const _=n(i.new_ids);if(y>=_.length){c(p).then(o);return}const w=_[y];this.clearClip(),t.innerHTML=`
          <div class="card srs-modal">
            ${l(f,g,Es[p])}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${p==="intro"?"Новое слово":"Произношение: слово"} ${y+1} из ${_.length}
            </div>

            <div class="ar srs-big-word">${h(X(w.ar_vocalized,e.harakatMode))}</div>
            ${w.transcription?`<div class="small muted" style="text-align:center">[${h(w.transcription)}]</div>`:""}
            <div class="srs-word-ru">${h(w.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="Прослушать">
                ${ae}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${w.root?`<span class="small muted">Корень: <b class="ar" style="font-size:18px">${h(w.root)}</b></span>`:""}
              ${w.plural_ar?`<span class="small muted">Мн. ч.: <b class="ar" style="font-size:18px">${h(X(w.plural_ar,e.harakatMode))}</b></span>`:""}
            </div>

            ${p==="speak"?`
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
                ${y+1<_.length?p==="intro"?"Дальше →":"Получилось, дальше →":p==="intro"?"К произношению →":"К практике →"}
              </button>
              ${p==="intro"&&!e.extraMode&&_.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       Уже знаю это слово (не повторять)
                     </button>`:""}
            </div>
          </div>
        `,t.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),t.querySelector("#srs-say-word")?.addEventListener("click",()=>{G.speakArabic(w.ar_vocalized,"m",w.audio_url)}),p==="intro"&&G.speakArabic(w.ar_vocalized,"m",w.audio_url);const $=t.querySelector("#srs-rec-btn");$?.addEventListener("click",async()=>{if(this.recorder.isRecording){$.disabled=!0,$.textContent="Обработка…";try{this.clip=await this.recorder.stop();const R=t.querySelector("#srs-rec-slot");R&&this.clip&&(R.innerHTML=`<audio controls autoplay src="${h(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}$.disabled=!1,$.textContent="🎙 Записать ещё раз";return}try{G.stop(),await this.recorder.start(),$.textContent="■ Остановить запись"}catch{$.textContent="Нет доступа к микрофону"}}),t.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{Zs([w.id]),await _d(w.id),i.new_ids=i.new_ids.filter(R=>R!==w.id),b()}),t.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),y++,b()})};b()},u=(p,f,g,y,b)=>{this.mountQuizLoop({backdrop:t,questions:f,harakatMode:e.harakatMode,headerHtml:_=>l(g,y,`${Es[p]} (${_+1}/${f.length})`),askSelfRating:b,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(_,w)=>{t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Сохраняем результаты…</p></div>';const $=_.size,R=[..._.values()].filter(Boolean).length;if(p==="review"){const L=[..._.entries()].map(([S,E])=>({id:S,ok:E,r:E?w.get(S)??2:0}));await Xs(L)}else if(p==="final"){r=$>0?Math.round(R/$*100):100;const L=[..._.entries()].map(([S,E])=>({id:S,ok:E,new:!0}));await Xs(L)}await c(p),o()}})},m=async()=>{t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Завершаем дневную норму…</p></div>',Zs([...i.new_ids,...i.review_ids]);let p=e.currentStreak;!e.extraMode&&!i.completed_at&&(i=await bd(r??100),p=Math.max(1,e.currentStreak||1));const f=n(i.new_ids);t.innerHTML=`
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${e.extraMode?"Дополнительные слова выучены!":"Сегодняшняя норма выполнена!"}
          </h2>
          <p class="muted" style="margin:0">
            ${e.extraMode?`Новых слов: ${f.length}`:`Новых слов: ${f.length} · повторено: ${i.review_ids.length}${i.accuracy!=null?` · точность ${i.accuracy}%`:""}`}
          </p>
          ${e.extraMode?"":`<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${p} ${Ye(p,["день","дня","дней"])} подряд</span>
                   <span class="badge ok">+50 очков</span>
                 </div>`}

          ${f.length?`
            <h3 style="text-align:left;margin:20px 0 8px">Слова сессии</h3>
            <div class="list-stack" style="text-align:left">
              ${f.map(g=>`
                <div class="admin-item-row" style="padding:10px 14px">
                  <div class="row">
                    <button type="button" class="icon-btn" data-done-say="${g.id}">${ae}</button>
                    <b>${h(g.ru)}</b>
                  </div>
                  <span class="ar" style="font-size:25px;color:var(--brand)">${h(X(g.ar_vocalized,e.harakatMode))}</span>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="list-stack" style="margin-top:18px">
            ${e.onStartExtra?'<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">Ещё 3 слова</button>':""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">Готово</button>
          </div>
        </div>
      `,t.querySelectorAll("[data-done-say]").forEach(g=>{g.addEventListener("click",()=>{const y=a.get(Number(g.dataset.doneSay));y&&G.speakArabic(y.ar_vocalized,"m",y.audio_url)})}),t.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),t.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};o()}openWorkout(e){this.close();const t=this.createBackdrop(),a=["ar2ru","ru2ar","listen"],i=e.allWords.length>=4?e.allWords:e.targetWords,r=Qe(e.targetWords).map((n,o)=>Pt(a[o%3],n,i));this.mountQuizLoop({backdrop:t,questions:r,harakatMode:e.harakatMode,headerHtml:n=>`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${Math.round(n/Math.max(1,r.length)*100)}%"></i></div>
            <span class="small muted" style="font-weight:700">${n+1}/${r.length} · ${h(e.title)}</span>
          </div>
        `,askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(n,o)=>{const c=n.size,l=[...n.values()].filter(Boolean).length,d=c>0?Math.round(l/c*100):100,u=[...n.entries()].filter(([,m])=>m).map(([m])=>m);if(Zs(u.length>0?u:[...n.keys()]),e.studentSignedIn){t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Сохраняем прогресс…</p></div>';const m=[...n.entries()].map(([p,f])=>({id:p,ok:f,r:f?o.get(p)??2:0}));await Xs(m),e.isOfficialDailyTraining&&await yd(c,d)}t.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${h(e.title)} завершена!</h2>
            <p class="muted" style="margin:0">Верно: <b>${l}</b> из <b>${c}</b> · точность <b>${d}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 очков опыта</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">Готово</button>
          </div>
        `,t.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let t=0,a=null;const i=new Map,r=new Map,n=()=>{if(t>=e.questions.length){e.onComplete(i,r);return}const o=e.questions[t],c=a!==null,l=c&&a===o.correctIdx;e.backdrop.innerHTML=`
        <div class="card srs-modal">
          ${e.headerHtml(t)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${o.kind==="listen"?"Прослушайте слово и выберите перевод":o.kind==="ar2ru"?"Выберите верный перевод слова":"Как сказать по-арабски?"}
          </div>

          ${o.kind==="listen"?`<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${ae}</button>
                 </div>`:o.kind==="ar2ru"?`<div class="ar srs-big-word">${h(X(o.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${ae} Слушать</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${h(o.word.ru)}</div>`}

          <div class="options-grid">
            ${o.options.map((d,u)=>{let m="opt-btn";c&&(u===o.correctIdx?m+=" correct":u===a&&(m+=" wrong"));const p=/[\u0600-\u06FF]/.test(d);return`
                  <button type="button" class="${m}" data-srs-opt="${u}" ${c?"disabled":""}>
                    ${p?`<span class="ar" style="font-size:24px">${h(X(d,e.harakatMode))}</span>`:h(d)}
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
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{G.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url)}),!c&&o.kind==="listen"&&G.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(d=>{d.addEventListener("click",()=>{a=Number(d.dataset.srsOpt);const u=a===o.correctIdx;i.has(o.word.id)?u||i.set(o.word.id,!1):i.set(o.word.id,u),G.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url),n()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(d=>{d.addEventListener("click",()=>{r.set(o.word.id,Number(d.dataset.srsRate)),a=null,t++,n()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{a=null,t++,n()})};n()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),G.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const Ut=new kd,ve=75,$d=.7,tn="arabic_room_local_practiced_words_v1",sn="arabic_room_local_passed_exams_v1",an="ar_placement_level_num";function Ia(){try{const s=localStorage.getItem(tn);return s?new Set(JSON.parse(s).filter(e=>typeof e=="number")):new Set}catch{return new Set}}function Zs(s){try{const e=Ia();for(const t of s)typeof t=="number"&&t>0&&e.add(t);localStorage.setItem(tn,JSON.stringify([...e]))}catch{}}function rn(){try{const s=localStorage.getItem(sn);return s?new Set(JSON.parse(s).filter(Boolean)):new Set}catch{return new Set}}function xd(s){if(s)try{const e=rn();e.add(s),localStorage.setItem(sn,JSON.stringify([...e]))}catch{}}function Sd(){try{const s=localStorage.getItem(an);if(s===null||s==="")return null;const e=Number(s);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function Ji(s){try{localStorage.setItem(an,String(s))}catch{}}async function Os(s,e,t){const a=t?.role==="admin"||t?.role==="teacher",i=Is(),r=new Map;for(const[x,j]of Object.entries(i)){const B=Number(x);Number.isFinite(B)&&r.set(B,{bestScore:j.best_score??0,golden:!!j.golden})}const n=Ia(),o=rn(),[c,l,d,u]=await Promise.all([k.from("exams").select("id, scope, title, level_id, module_id, chapter_id, status").eq("status","published"),e?k.from("lesson_progress").select("lesson_id, best_score, golden").eq("student_id",e):Promise.resolve({data:[]}),e?k.from("word_progress").select("word_id, stage, known").eq("student_id",e):Promise.resolve({data:[]}),e?k.from("exam_attempts").select("exam_id, passed").eq("student_id",e).eq("passed",!0):Promise.resolve({data:[]})]);for(const x of l.data??[]){const j=r.get(x.lesson_id);r.set(x.lesson_id,{bestScore:Math.max(j?.bestScore??0,x.best_score??0),golden:!!(j?.golden||x.golden)})}for(const x of d.data??[])(x.stage>0||x.known)&&n.add(x.word_id);for(const x of u.data??[])x.passed&&o.add(x.exam_id);const m=new Map,p=new Map,f=new Map,g=new Map,y=new Set,b=new Set,_=new Set,w=new Set,$=new Set(n);if(!s)return{bypassLocks:a,levels:m,modules:p,chapters:f,lessons:g,unlockedLevelIds:y,unlockedModuleIds:b,unlockedChapterIds:_,unlockedLessonIds:w,unlockedWordIds:$,practicedWordIds:n,passedExamIds:o,isExamUnlocked:()=>({unlocked:!0,reason:null})};const R=c.data??[],L=new Map,S=new Map,E=new Map;for(const x of R)x.scope==="chapter"&&x.chapter_id!==null&&!L.has(x.chapter_id)?L.set(x.chapter_id,x):x.scope==="module"&&x.module_id!==null&&!S.has(x.module_id)?S.set(x.module_id,x):x.scope==="level"&&x.level_id!==null&&!E.has(x.level_id)&&E.set(x.level_id,x);const T=new Map;for(const x of s.lessonWordLinks){const j=T.get(x.lesson_id)??[];j.push(x.word_id),T.set(x.lesson_id,j)}let A=null;if(t?.current_level_id){const x=s.levels.find(j=>j.id===t.current_level_id);x&&(A=x.number)}if(A===null){const x=Sd();x!==null&&(A=x)}const z=[...s.levels];for(let x=0;x<z.length;x++){const j=z[x],B=A!==null&&j.number<A;let ne=a||x===0||A!==null&&j.number<=A,ye=null;if(!ne&&x>0){const W=z[x-1];m.get(W.id)?.completed?ne=!0:ye=`Откроется после завершения «${W.title}» и сдачи выпускного экзамена уровня (от 80%).`}const q=s.modules.filter(W=>W.level_id===j.id);let H=0;for(let W=0;W<q.length;W++){const pe=q[W];let we=a||B,Be=null;if(!we)if(!ne)we=!1,Be=ye;else if(W===0)we=!0;else{const ee=q[W-1],le=p.get(ee.id);le?.completed?we=!0:le&&!le.chaptersOk?Be=`Откроется после завершения всех глав «${ee.title}» (${le.chaptersCompleted}/${le.chaptersTotal}) и сдачи экзамена модуля.`:Be=`Сдайте итоговый экзамен «${ee.title}» на 80%+, чтобы открыть этот модуль.`}const M=s.chapters.filter(ee=>ee.module_id===pe.id);let Lt=0;for(let ee=0;ee<M.length;ee++){const le=M[ee];let ke=a||B,te=null;if(!ke)if(!we)ke=!1,te=Be;else if(ee===0)ke=!0;else{const $e=M[ee-1],ue=f.get($e.id);if(ue?.completed)ke=!0;else if(ue){const He=[];ue.lessonsOk||He.push(`уроки ≥ ${ve}% (${ue.lessonsPassed}/${ue.lessonsTotal})`),ue.wordsOk||He.push(`70% слов в Практике (${ue.wordsPracticed}/${ue.wordsRequired})`),!ue.examPassed&&ue.chapterExamId&&He.push("экзамен главы ≥ 80%"),te=`Для открытия завершите «${$e.title}»: ${He.join(" · ")}.`}}const ot=s.lessons.filter($e=>$e.chapter_id===le.id);let Ps=0;const Ca=new Set;for(let $e=0;$e<ot.length;$e++){const ue=ot[$e],He=T.get(ue.id)??[];for(const lt of He)Ca.add(lt);const Ma=r.get(ue.id),Ua=Ma?.bestScore??0,gn=!!Ma?.golden,Da=B||Ua>=ve;Da&&Ps++;let We=a||B,Ds=null;if(!We)if(!ke)We=!1,Ds=te;else if($e===0)We=!0;else{const lt=ot[$e-1];g.get(lt.id)?.passed?We=!0:Ds=`Сдайте Итоговую проверку урока «${lt.title}» на ${ve}%+`}if(We){w.add(ue.id);for(const lt of He)$.add(lt)}g.set(ue.id,{lessonId:ue.id,chapterId:le.id,unlocked:We,lockReason:We?null:Ds,passed:Da,golden:gn,bestScore:Ua})}const js=[...Ca],Pa=js.filter($e=>!n.has($e)),Fe=js.length,qs=B?Fe:Fe-Pa.length,ja=Math.ceil(Fe*$d),mn=Fe>0?Math.round(qs/Fe*100):100,Ns=B||Fe===0||qs>=ja,Ms=ot.length,Us=B||Ms===0||Ps>=Ms,ts=L.get(le.id)??null,fn=Us&&Ns,qa=B||!ts||o.has(ts.id),Na=Us&&Ns&&qa;ke&&_.add(le.id),Na&&Lt++,f.set(le.id,{chapterId:le.id,moduleId:pe.id,unlocked:ke,lockReason:ke?null:te,lessonsPassed:Ps,lessonsTotal:Ms,lessonsOk:Us,wordIds:js,unpracticedWordIds:Pa,wordsPracticed:qs,wordsRequired:ja,wordsTotal:Fe,wordsPct:mn,wordsOk:Ns,chapterExamId:ts?.id??null,chapterExamTitle:ts?.title??null,examReady:fn,examPassed:qa,completed:Na})}const nt=M.length,ze=B||nt>0&&Lt>=nt,I=S.get(pe.id)??null,U=ze,K=B||!I||o.has(I.id),de=ze&&K;we&&b.add(pe.id),de&&H++,p.set(pe.id,{moduleId:pe.id,levelId:j.id,unlocked:we,lockReason:we?null:Be,chaptersCompleted:Lt,chaptersTotal:nt,chaptersOk:ze,moduleExamId:I?.id??null,moduleExamTitle:I?.title??null,examReady:U,examPassed:K,completed:de})}const se=q.length,_e=B||se>0&&H>=se,re=E.get(j.id)??null,Se=_e,De=B||!re||o.has(re.id),N=_e&&De;ne&&y.add(j.id),m.set(j.id,{levelId:j.id,levelNumber:j.number,unlocked:ne,lockReason:ne?null:ye,modulesCompleted:H,modulesTotal:se,modulesOk:_e,levelExamId:re?.id??null,levelExamTitle:re?.title??null,examReady:Se,examPassed:De,completed:N})}return{bypassLocks:a,levels:m,modules:p,chapters:f,lessons:g,unlockedLevelIds:y,unlockedModuleIds:b,unlockedChapterIds:_,unlockedLessonIds:w,unlockedWordIds:$,practicedWordIds:n,passedExamIds:o,isExamUnlocked:x=>{if(a||x.scope==="placement"||x.scope==="group_custom")return{unlocked:!0,reason:null};if(o.has(x.id))return{unlocked:!0,reason:null};if(x.scope==="chapter"&&x.chapter_id!==null){const j=f.get(x.chapter_id);if(!j)return{unlocked:!0,reason:null};if(!j.unlocked)return{unlocked:!1,reason:"Сначала дойдите до этой главы в разделе «Обучение»."};if(!j.lessonsOk||!j.wordsOk){const B=[];return j.lessonsOk||B.push(`уроки главы ≥ ${ve}% (${j.lessonsPassed}/${j.lessonsTotal})`),j.wordsOk||B.push(`70% слов главы в Практике (${j.wordsPracticed}/${j.wordsRequired})`),{unlocked:!1,reason:`Для допуска к экзамену завершите: ${B.join(" и ")}.`}}return{unlocked:!0,reason:null}}if(x.scope==="module"&&x.module_id!==null){const j=p.get(x.module_id);return j?j.unlocked?j.chaptersOk?{unlocked:!0,reason:null}:{unlocked:!1,reason:`Завершите все главы модуля и их экзамены (${j.chaptersCompleted}/${j.chaptersTotal}).`}:{unlocked:!1,reason:"Сначала откройте этот модуль в разделе «Обучение»."}:{unlocked:!0,reason:null}}if(x.scope==="level"&&x.level_id!==null){const j=m.get(x.level_id);return j?!j.unlocked||!j.modulesOk?{unlocked:!1,reason:`Завершите все модули уровня (${j.modulesCompleted}/${j.modulesTotal}).`}:{unlocked:!0,reason:null}:{unlocked:!0,reason:null}}return{unlocked:!0,reason:null}}}}async function Yi(s){const e=[...new Set([...s.targetWordIds,...s.fallbackAllWordIds??[]])];if(e.length===0)return;const{data:t}=await k.from("words").select("*").in("id",e).eq("status","published"),a=t??[];if(a.length===0)return;const i=new Map(a.map(n=>[n.id,n])),r=s.targetWordIds.map(n=>i.get(n)).filter(n=>!!n).slice(0,14);r.length!==0&&Ut.openWorkout({title:s.title,targetWords:r,allWords:a.length>=4?a:r,harakatMode:s.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:s.studentSignedIn,onFinished:s.onFinished})}const fa=[{id:"el:TL2AdQgi37ZHBi9kafrE",label:"Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)",gender:"m",sampleUrl:"./demo-el/mohammed_v4_r1.mp3"},{id:"el:BrKeRgI6Ivb2zWjD6qte",label:"Celil · ElevenLabs v4 (Ясир · классическая Фусха)",gender:"m",sampleUrl:"./demo-el/celil_v4_r1.mp3"},{id:"el:AaPQgKx5hTECmrEMhiZn",label:"Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)",gender:"m",sampleUrl:"./demo-el/mahmoud_v4_r1.mp3"},{id:"el:brtiSvnurnJNVsq4iW0N",label:"Farah · ElevenLabs v4 (Женский · Устаза Сальма)",gender:"f",sampleUrl:"./demo-el-f/farah_r7.mp3"},{id:"el:XqBsupHsDWDlQoYIcsuE",label:"Zagu · ElevenLabs v4 (Женский · Марьям)",gender:"f",sampleUrl:"./demo-el-f/zagu_r7.mp3"},{id:"el:AHbaqQt1RVWdzjGu18Q4",label:"Leen · ElevenLabs v4 (Женский · Амина)",gender:"f",sampleUrl:"./demo-el-f/leen_r7.mp3"},{id:"ar-SA-HamedNeural",label:"Хамед (Azure · Сауд. Аравия)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function Ue(s){const{data:e}=await k.from("lessons").select("content_version").eq("id",s).maybeSingle();e&&await k.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",s)}async function Qi(s){const e=String(s.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),t=`human/${s.targetKind}/${e}.${s.ext}`,a=await k.storage.from("audio").upload(t,s.fileOrBlob,{contentType:s.contentType,upsert:!0});if(a.error)throw a.error;const i=`${k.storage.from("audio").getPublicUrl(t).data.publicUrl}?v=${Date.now()}`;if(s.targetKind==="w"){const{error:r}=await k.from("words").update({audio_url:i}).eq("id",Number(s.targetId));if(r)throw r}else if(s.targetKind==="we"){const{error:r}=await k.from("word_examples").update({audio_url:i}).eq("id",Number(s.targetId));if(r)throw r}else if(s.targetKind==="l"){const{error:r}=await k.from("dialog_lines").update({audio_url:i}).eq("id",Number(s.targetId));if(r)throw r}else if(s.targetKind==="ex"){const{error:r}=await k.from("exercises").update({audio_url:i}).eq("id",Number(s.targetId));if(r)throw r}else if(s.targetKind==="source"){const{error:r}=await k.from("islamic_sources").update({audio_url:i}).eq("id",String(s.targetId));if(r)throw r}else if(s.targetKind==="alpha"&&s.lessonId&&s.alphaKey){const{data:r,error:n}=await k.from("lesson_sections").select("id, config").eq("lesson_id",s.lessonId).eq("kind","alphabet").maybeSingle();if(n)throw n;if(r){const o=r.config||{},c={...o.audio_map||{},[s.alphaKey]:i},{error:l}=await k.from("lesson_sections").update({config:{...o,audio_map:c}}).eq("id",r.id);if(l)throw l}}return s.lessonId&&await Ue(s.lessonId),i}async function ga(s){const{data:e,error:t}=await k.functions.invoke("tts",{body:s});if(t)throw new Error(t.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function Xi(){const[s,e,t,a,i]=await Promise.all([k.from("levels").select("*").order("sort").order("number"),k.from("modules").select("*").order("sort").order("number"),k.from("chapters").select("*").order("sort").order("number"),k.from("lessons").select("*").order("sort").order("number"),k.from("characters").select("*").order("id")]);if(s.error)throw s.error;return{levels:s.data??[],modules:e.data??[],chapters:t.data??[],lessons:a.data??[],characters:i.data??[]}}async function Ed(){const[s,e]=await Promise.all([k.from("islamic_sources").select("*").order("created_at",{ascending:!1}),k.from("content_source_links").select("*").order("id",{ascending:!1})]);if(s.error)throw s.error;return{sources:s.data??[],links:e.data??[]}}async function Td(){const[s,e]=await Promise.all([k.from("languages").select("*").order("sort"),k.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(s.error)throw s.error;return{languages:s.data??[],translations:e.data??[]}}async function Ad(){const[s,e,t,a,i,r,n,o]=await Promise.all([k.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),k.from("levels").select("id",{count:"exact",head:!0}),k.from("modules").select("id",{count:"exact",head:!0}),k.from("chapters").select("id",{count:"exact",head:!0}),k.from("lessons").select("id",{count:"exact",head:!0}),k.from("words").select("id",{count:"exact",head:!0}),k.from("exercises").select("id",{count:"exact",head:!0}),k.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:s.data??[],counts:{levels:e.count??0,modules:t.count??0,chapters:a.count??0,lessons:i.count??0,words:r.count??0,exercises:n.count??0,verifiedSources:o.count??0}}}async function Ld(s,e){const{error:t}=await k.from("profiles").update({role:e}).eq("id",s);if(t)throw t}const Rd=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat"]),Id=new Set(["listening","speaking","reading","writing","grammar_vocab"]),Od=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function Cd(s){const e=s.replace(/\r\n/g,`
`).split(`
`).map(n=>n.trim()).filter(n=>n.length>0);if(e.length<2)return[];const t=e[0],a=t.split(";").length>t.split(",").length?";":",",i=n=>{const o=[];let c="",l=!1;for(let d=0;d<n.length;d++){const u=n[d];u==='"'?l&&n[d+1]==='"'?(c+='"',d++):l=!l:u===a&&!l?(o.push(c.trim()),c=""):c+=u}return o.push(c.trim()),o},r=i(t).map(n=>n.replace(/^\uFEFF/,"").trim());return e.slice(1).map(n=>{const o=i(n),c={};return r.forEach((l,d)=>{l&&(c[l]=o[d]??"")}),c})}function Pd(s,e,t){let a=[];if(e==="json"){const n=JSON.parse(t);if(!Array.isArray(n))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");a=n}else if(a=Cd(t),!a.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const i=a.map((n,o)=>{const c=[],l=o+1;if(s==="words"){const g=String(n.ar_vocalized??n.ar??"").trim(),y=String(n.ru??"").trim(),b=String(n.part_of_speech??"").trim()||null,_=String(n.gender??"").trim()||null;return g?/[\u0600-\u06FF]/.test(g)||c.push("Поле ar_vocalized не содержит арабских букв"):c.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),y||c.push("Отсутствует русский перевод (ru)"),b&&!Od.has(b)&&c.push(`Недопустимая часть речи: ${b}`),_&&_!=="m"&&_!=="f"&&c.push("Пол (gender) должен быть m, f или пустым"),{rowNum:l,valid:c.length===0,errors:c,summaryAr:g||"—",summaryRu:y||"—",normalized:{ar_vocalized:g,ru:y,transcription:String(n.transcription??"").trim()||null,part_of_speech:b,gender:_,plural_ar:String(n.plural_ar??"").trim()||null,root:String(n.root??"").trim()||null,grammar_notes:String(n.grammar_notes??"").trim()||null,tts_hint:String(n.tts_hint??"").trim()||null,status:n.status==="published"||n.status==="reviewed"?n.status:"published"}}}if(s==="dialog_lines"){const g=String(n.ar_vocalized??n.ar??"").trim(),y=String(n.ru??"").trim(),b=String(n.speaker_slot??"a").trim(),_=String(n.voice??"m").trim();return g||c.push("Отсутствует арабская реплика (ar_vocalized)"),y||c.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(b)||c.push("speaker_slot должен быть a, b, c или narrator"),_!=="m"&&_!=="f"&&c.push("voice должен быть m или f"),{rowNum:l,valid:c.length===0,errors:c,summaryAr:g||"—",summaryRu:y||"—",normalized:{speaker_slot:b,speaker_name_ar:String(n.speaker_name_ar??"").trim()||null,voice:_,ar_vocalized:g,ru:y,tts_hint:String(n.tts_hint??"").trim()||null,sort:Number(n.sort??l)}}}const d=String(n.type??"").trim(),u=String(n.skill??"grammar_vocab").trim(),m=String(n.prompt_ru??"").trim(),p=String(n.prompt_ar??"").trim()||null;let f={};if(Rd.has(d)||c.push(`Неизвестный тип упражнения: "${d}"`),Id.has(u)||c.push(`Неизвестный навык (skill): "${u}"`),m||c.push("Отсутствует формулировка задания (prompt_ru)"),typeof n.payload=="object"&&n.payload!==null)f=n.payload;else if(typeof n.payload=="string"&&n.payload.trim())try{f=JSON.parse(n.payload)}catch{c.push("Поле payload содержит некорректный JSON")}else typeof n.options=="string"&&n.options.trim()&&(f={options:n.options.split("|").map(g=>g.trim()),correct:Number(n.correct??0)});return{rowNum:l,valid:c.length===0,errors:c,summaryAr:p||d,summaryRu:m||"—",normalized:{type:d,skill:u,prompt_ru:m,prompt_ar:p,payload:f,explanation:String(n.explanation??"").trim()||null,difficulty:Number(n.difficulty??1),status:"published",sort:Number(n.sort??l)}}}),r=i.filter(n=>n.valid).length;return{kind:s,total:i.length,validCount:r,errorCount:i.length-r,rows:i}}async function jd(s,e,t){if(t.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const a=t.rows.map(n=>n.normalized);if(!a.length)return 0;if(t.kind==="words"){const{data:n,error:o}=await k.from("words").insert(a).select("id");if(o)throw o;const c=(n??[]).map((l,d)=>({lesson_id:s,word_id:l.id,is_new:!0,sort:d+1}));if(c.length){const{error:l}=await k.from("lesson_words").insert(c);if(l)throw l}return await Ue(s),c.length}if(t.kind==="dialog_lines"){const n=a.map(c=>({...c,lesson_id:s,section_id:e})),{error:o}=await k.from("dialog_lines").insert(n);if(o)throw o;return await Ue(s),n.length}const i=a.map(n=>({...n,lesson_id:s,section_id:e})),{error:r}=await k.from("exercises").insert(i);if(r)throw r;return await Ue(s),i.length}function Dt(s){return s?s.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':s.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':s.includes("/el/")?'<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class qd{recorder=new Yr;clip=null;timerHandle=null;elapsedSec=0;open(e,t){this.close();const a=document.createElement("div");a.className="studio-backdrop",a.id="arabic-room-audio-studio";let i=e.defaultGender==="f"?"el:brtiSvnurnJNVsq4iW0N":"el:TL2AdQgi37ZHBi9kafrE",r="-12%",n=e.currentTtsHint??"",o="",c=!1;const l=()=>{a.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${h(e.label)}</b>
              ${Dt(e.currentAudioUrl)}
            </div>
            <button type="button" class="btn outline sm" id="studio-close">✕ Закрыть</button>
          </div>

          <div class="studio-ar-preview">
            <div class="ar" style="font-size:28px">${h(e.arText)}</div>
            ${e.currentAudioUrl?`<button type="button" class="btn outline sm" id="studio-play-current">
                     ${ae} <span>Прослушать текущую запись</span>
                   </button>`:""}
          </div>

          ${o?`<div class="studio-status">${h(o)}</div>`:""}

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
                  <audio controls src="${h(this.clip.url)}" style="width:100%;height:38px"></audio>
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
                    value="${h(n)}"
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
                      ${fa.map(f=>`<option value="${h(f.id)}" ${f.id===i?"selected":""}>${h(f.label)}</option>`).join("")}
                    </select>
                    <button type="button" class="btn outline sm" id="studio-audition-voice" title="Послушать образец голоса диктора">
                      ${ae} Образец
                    </button>
                  </div>
                </div>

                <div class="field">
                  <label class="small" style="font-weight:700">Темп чтения:</label>
                  <select id="studio-rate-sel" class="admin-select">
                    <option value="-18%" ${r==="-18%"?"selected":""}>Медленно для начинающих (-18%)</option>
                    <option value="-12%" ${r==="-12%"?"selected":""}>Учебный темп по умолчанию (-12%)</option>
                    <option value="-6%" ${r==="-6%"?"selected":""}>Умеренный темп (-6%)</option>
                    <option value="0%" ${r==="0%"?"selected":""}>Естественный разговорный (0%)</option>
                  </select>
                </div>

                <button type="button" class="btn" id="studio-run-tts" style="width:100%" ${c?"disabled":""}>
                  ⚡ Сгенерировать и сохранить через Azure TTS
                </button>
              `}
            </div>
          </div>
        </div>
      `,a.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),a.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&G.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const d=a.querySelector("#studio-tts-hint");d?.addEventListener("input",()=>{n=d.value}),a.querySelector("#ins-ana")?.addEventListener("click",()=>{n=(n?n+" ":"")+"{ph:ˈʔa.na|أَنَا}",l()}),a.querySelector("#ins-break")?.addEventListener("click",()=>{n=n+"{br:240}",l()}),a.querySelector("#ins-clear")?.addEventListener("click",()=>{n="",l()});const u=a.querySelector("#studio-voice-sel");u?.addEventListener("change",()=>{i=u.value}),a.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const f=fa.find(g=>g.id===i);f&&G.speakArabic("",f.gender,f.sampleUrl,!1)});const m=a.querySelector("#studio-rate-sel");m?.addEventListener("change",()=>{r=m.value}),a.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{o="Обработка и нормализация WAV…",l(),this.clip=await this.recorder.stop(),o="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(f){o=`Ошибка обработки записи: ${f.message}`}l();return}try{G.stop(),await this.recorder.start(),this.elapsedSec=0,o="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,l()},1e3),l()}catch(f){o=`Не удалось получить доступ к микрофону: ${f.message}`,l()}}),a.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){c=!0,o="Загрузка живой записи WAV в Supabase Storage…",l();try{const f=await Qi({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=f,o="✓ Живая запись диктора сохранена и подключена к уроку!",c=!1,l(),t(f)}catch(f){c=!1,o=`Ошибка сохранения: ${f.message}`,l()}}});const p=a.querySelector("#studio-file-input");p?.addEventListener("change",async()=>{const f=p.files?.[0];if(f){c=!0,o=`Загрузка файла «${f.name}» в Supabase Storage…`,l();try{const g=(f.name.split(".").pop()||"mp3").toLowerCase(),y=await Qi({fileOrBlob:f,ext:g,contentType:f.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=y,o="✓ Аудиофайл успешно загружен и привязан к уроку!",c=!1,l(),t(y)}catch(g){c=!1,o=`Ошибка загрузки файла: ${g.message}`,l()}}}),a.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{c=!0,o="Генерация озвучки через облачный Azure Neural TTS…",l();try{const f=`${e.kind}:${e.id}`,g=await ga({item:f,tts_hint:n,voice_override:i,rate:r});if(g.errors.length)throw new Error(g.errors.join("; "));const y=g.urls[f];y&&(e.currentAudioUrl=y,e.currentTtsHint=n||null,G.speakArabic(e.arText,e.defaultGender||"m",y,!1),t(y)),c=!1,o="✓ Новая озвучка сгенерирована и воспроизводится!",l()}catch(f){c=!1,o=`Ошибка синтеза TTS: ${f.message}`,l()}})};document.body.appendChild(a),l()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const mt=new qd;class Nd{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,t){const a=t.profile?.role;if(a!=="admin"&&a!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const i=a==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const r=await Xi();if(!this.selectedLessonId&&r.lessons.length>0){const o=r.lessons.find(c=>c.lesson_type==="standard")||r.lessons[0];this.selectedLessonId=o.id}const n=async()=>{const o=await Xi(),c=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",i],["sources","🕌 Исламские источники",i],["translations","🌍 Переводы",i],["import","📥 Массовый импорт (Dry-Run)",i],["stats","📊 Статистика и роли",i]];e.innerHTML=`
          <div class="row" style="justify-content:space-between;margin-bottom:10px;gap:12px">
            <div>
              <span class="badge ok">Администрирование · ${i?"Администратор":"Преподаватель"}</span>
              <h1 style="margin:6px 0 0;font-size:clamp(22px,3vw,28px)">Управление курсами, уроками и Аудиостудия</h1>
            </div>
            <div class="row" style="gap:8px">
              ${t.onOpenExamsManager?'<button type="button" class="btn outline sm" id="adm-goto-exams">Управление экзаменами</button>':""}
              ${t.onOpenLiveConfig?'<button type="button" class="btn outline sm" id="adm-goto-live">Эфиры</button>':""}
              ${t.onOpenPlatformSettings?'<button type="button" class="btn outline sm" id="adm-goto-settings">Настройки платформы</button>':""}
            </div>
          </div>

          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)">
                   <b>${h(this.flash)}</b>
                 </div>`:""}

          <nav class="lesson-tabs" style="margin-top:8px;margin-bottom:16px">
            ${c.filter(([,,d])=>d).map(([d,u])=>`<button type="button" class="ltab ${this.tab===d?"active":""}" data-admin-tab="${d}">${u}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>t.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>t.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>t.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(d=>{d.addEventListener("click",()=>{G.stop(),this.tab=d.dataset.adminTab||"lesson_studio",this.flash=null,n()})});const l=e.querySelector("#admin-tab-slot");l&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(l,o,i,t,n):this.tab==="tree"?this.renderTreeTab(l,o,t,n):this.tab==="sources"?await this.renderSourcesTab(l,o.lessons,t.profile?.id||null,n):this.tab==="translations"?await this.renderTranslationsTab(l,n):this.tab==="import"?this.renderImportTab(l,o.lessons,t,n):this.tab==="stats"&&await this.renderStatsTab(l,t.profile?.id||"",n))};await n()}catch(r){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${h(r.message)}</p></div>`}}async renderLessonStudioTab(e,t,a,i,r){if(!t.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const n=t.lessons.find(p=>p.id===this.selectedLessonId)||t.lessons[0];this.selectedLessonId=n.id,this.bundle=await Sa(n,!0);const o=this.bundle,l=o.sections.find(p=>p.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${t.lessons.map(p=>`<option value="${p.id}" ${p.id===n.id?"selected":""}>[${p.status.toUpperCase()}] #${p.id} · ${h(p.title)}</option>`).join("")}
            </select>
          </div>

          <div class="row">
            ${a?`
              <select id="adm-lesson-status" class="admin-select">
                <option value="draft" ${n.status==="draft"?"selected":""}>Статус: Черновик (draft)</option>
                <option value="reviewed" ${n.status==="reviewed"?"selected":""}>Статус: Проверен (reviewed)</option>
                <option value="published" ${n.status==="published"?"selected":""}>Статус: Опубликован (published)</option>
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
            ${fa.map(p=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${h(p.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${h(p.sampleUrl)}">${ae} Слушать</button>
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
            ${Object.entries(l).map(([p,f])=>`
              <div class="row" style="gap:6px;padding:6px 10px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <button type="button" class="icon-btn" data-quick-play="${h(f)}" title="Слушать">${ae}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${h(p)}</span>
                ${f.includes("/human/")?'<span class="badge ok">🎙</span>':""}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${h(p)}" data-alpha-url="${h(f)}">🎙</button>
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
                  ${Dt(p.audio_url)}
                  ${p.tts_hint?`<span class="badge" title="${h(p.tts_hint)}">🔧 Настроена фонетика TTS</span>`:""}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${h(p.ar_vocalized)}</div>
                <div class="small muted">${h(p.ru)}</div>
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-line="${p.id}" title="Слушать текущую запись">${ae}</button>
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
                    ${o.sections.filter(p=>p.kind==="dialog"||p.kind==="text").map(p=>`<option value="${p.id}">${h(p.title)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Персонаж</label>
                  <select name="character_id" class="admin-select">
                    <option value="">—</option>
                    ${t.characters.map(p=>`<option value="${p.id}" data-gender="${p.gender}">${h(p.name_ru)} (${h(p.name_ar)})</option>`).join("")}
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
                  ${p.part_of_speech?`<span class="badge">${h(Aa(p.part_of_speech))}</span>`:""}
                  ${p.root?`<span class="badge ar">${h(p.root)}</span>`:""}
                  ${Dt(p.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${h(p.ar_vocalized)}</span>
                  <span>— <b>${h(p.ru)}</b></span>
                  ${p.transcription?`<span class="small muted">[${h(p.transcription)}]</span>`:""}
                </div>
                ${p.examples.length?`<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${p.examples.map(f=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${h(f.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${f.id}" data-we-ar="${h(f.ar_vocalized)}" data-we-url="${h(f.audio_url||"")}">🎙 пример</button>
                                </span>`).join("")}
                       </div>`:""}
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-word="${p.id}" title="Слушать слово">${ae}</button>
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
                  <span class="badge">${h(p.type)} · ${h(p.skill)}</span>
                  ${p.audio_url?Dt(p.audio_url):""}
                </div>
                <div style="font-weight:700">${h(p.prompt_ru)}</div>
                ${p.prompt_ar?`<div class="ar" style="font-size:21px">${h(p.prompt_ar)}</div>`:""}
              </div>
              <div class="row">
                ${p.audio_url?`<button type="button" class="icon-btn" data-quick-play="${h(p.audio_url)}">${ae}</button>`:""}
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
    `;const d=e.querySelector("#adm-lesson-picker");d?.addEventListener("change",()=>{this.selectedLessonId=Number(d.value),r()});const u=e.querySelector("#adm-lesson-status");u?.addEventListener("change",async()=>{const p=u.value,{error:f}=await k.from("lessons").update({status:p}).eq("id",n.id);f?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${f.message}`:(this.flash=`Статус урока обновлён на «${p}».`,await i.onCurriculumChanged()),r()});const m=async p=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await r();try{const f=await ga({lesson_id:n.id,force:p});this.flash=f.errors.length?`Озвучено: ${f.done}, ошибки: ${f.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${f.done}!`,await i.onCurriculumChanged()}catch(f){this.flash=`Ошибка пакетной озвучки: ${f.message}`}await r()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>m(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>m(!0)),e.querySelectorAll("[data-audition-url]").forEach(p=>{p.addEventListener("click",()=>{G.speakArabic("","m",p.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(p=>{p.addEventListener("click",()=>{G.speakArabic("","m",p.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.openAlphaStudio||"",g=p.dataset.alphaUrl||null;mt.open({kind:"alpha",id:`l${n.id}_${f}`,label:`Буква / слог «${f}»`,arText:f,currentAudioUrl:g,lessonId:n.id,alphaKey:f},async()=>{await i.onCurriculumChanged(),r()})})}),e.querySelectorAll("[data-play-line]").forEach(p=>{p.addEventListener("click",()=>{const f=o.lines.find(g=>g.id===Number(p.dataset.playLine));f&&G.speakArabic(f.ar_vocalized,f.voice,f.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(p=>{p.addEventListener("click",()=>{const f=o.lines.find(g=>g.id===Number(p.dataset.studioLine));f&&mt.open({kind:"l",id:f.id,label:`Реплика #${f.sort}`,arText:f.ar_vocalized,currentAudioUrl:f.audio_url,currentTtsHint:f.tts_hint,defaultGender:f.voice,lessonId:n.id},async()=>{await i.onCurriculumChanged(),r()})})}),e.querySelectorAll("[data-del-line]").forEach(p=>{p.addEventListener("click",async()=>{const f=Number(p.dataset.delLine);await k.from("dialog_lines").delete().eq("id",f),await Ue(n.id),this.flash="Реплика удалена.",r()})}),e.querySelectorAll("[data-play-word]").forEach(p=>{p.addEventListener("click",()=>{const f=o.words.find(g=>g.id===Number(p.dataset.playWord));f&&G.speakArabic(f.ar_vocalized,"m",f.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(p=>{p.addEventListener("click",()=>{const f=o.words.find(g=>g.id===Number(p.dataset.studioWord));f&&mt.open({kind:"w",id:f.id,label:`Слово «${f.ru}»`,arText:f.ar_vocalized,currentAudioUrl:f.audio_url,currentTtsHint:f.tts_hint,defaultGender:"m",lessonId:n.id},async()=>{await i.onCurriculumChanged(),r()})})}),e.querySelectorAll("[data-studio-we]").forEach(p=>{p.addEventListener("click",()=>{const f=Number(p.dataset.studioWe),g=p.dataset.weAr||"",y=p.dataset.weUrl||null;mt.open({kind:"we",id:f,label:"Пример к слову",arText:g,currentAudioUrl:y,defaultGender:"m",lessonId:n.id},async()=>{await i.onCurriculumChanged(),r()})})}),e.querySelectorAll("[data-studio-ex]").forEach(p=>{p.addEventListener("click",()=>{const f=o.exercises.find(y=>y.id===Number(p.dataset.studioEx));if(!f)return;const g=String(f.payload?.tts_text||f.prompt_ar||"");mt.open({kind:"ex",id:f.id,label:`Упражнение #${f.sort}`,arText:g||f.prompt_ru,currentAudioUrl:f.audio_url,currentTtsHint:typeof f.payload?.tts_text=="string"?f.payload.tts_text:null,defaultGender:"m",lessonId:n.id},async()=>{await i.onCurriculumChanged(),r()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async p=>{p.preventDefault();const f=new FormData(p.currentTarget),g=(o.lines[o.lines.length-1]?.sort??0)+1,{error:y}=await k.from("dialog_lines").insert({lesson_id:n.id,section_id:f.get("section_id")?Number(f.get("section_id")):null,character_id:f.get("character_id")?Number(f.get("character_id")):null,speaker_slot:String(f.get("speaker_slot")||"a"),voice:String(f.get("voice")||"m"),ar_vocalized:String(f.get("ar_vocalized")||"").trim(),ru:String(f.get("ru")||"").trim(),tts_hint:String(f.get("tts_hint")||"").trim()||null,sort:g});this.flash=y?`Ошибка: ${y.message}`:"✓ Реплика добавлена в урок!",y||await Ue(n.id),r()}),e.querySelector("#form-add-word")?.addEventListener("submit",async p=>{p.preventDefault();const f=new FormData(p.currentTarget),{data:g,error:y}=await k.from("words").insert({ar_vocalized:String(f.get("ar_vocalized")||"").trim(),ru:String(f.get("ru")||"").trim(),transcription:String(f.get("transcription")||"").trim()||null,root:String(f.get("root")||"").trim()||null,plural_ar:String(f.get("plural_ar")||"").trim()||null,part_of_speech:String(f.get("part_of_speech")||"noun"),gender:String(f.get("gender")||"")||null,grammar_notes:String(f.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(y||!g){this.flash=`Ошибка сохранения слова: ${y?.message||""}`,r();return}await k.from("lesson_words").insert({lesson_id:n.id,word_id:g.id,is_new:!0,sort:o.words.length+1}),await Ue(n.id),this.flash="✓ Слово добавлено в словарь урока!",r()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async p=>{p.preventDefault();const f=new FormData(p.currentTarget),g=String(f.get("options_pipe")||"").split("|").map($=>$.trim()).filter(Boolean),y=String(f.get("type")||"ar2ru"),b=String(f.get("prompt_ar")||"").trim()||null,_={options:g,correct:0};y==="listen_pick"&&b&&(_.tts_text=b);const{error:w}=await k.from("exercises").insert({lesson_id:n.id,type:y,skill:String(f.get("skill")||"grammar_vocab"),prompt_ru:String(f.get("prompt_ru")||"").trim(),prompt_ar:y==="listen_pick"?null:b,payload:_,explanation:String(f.get("explanation")||"").trim()||null,status:"published",sort:o.exercises.length+1});this.flash=w?`Ошибка: ${w.message}`:"✓ Упражнение создано!",w||await Ue(n.id),r()})}renderTreeTab(e,t,a,i){e.innerHTML=`
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <!-- Создание Модуля -->
        <form id="form-create-module" class="card">
          <h3 style="margin-top:0">+ Новый модуль</h3>
          <div class="field">
            <label class="small">Уровень</label>
            <select name="level_id" class="admin-select" required>
              ${t.levels.map(r=>`<option value="${r.id}">${h(r.title)}</option>`).join("")}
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
              ${t.modules.map(r=>`<option value="${r.id}">${h(r.title)}</option>`).join("")}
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
              ${t.chapters.map(r=>`<option value="${r.id}">${h(r.title)}</option>`).join("")}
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
          ${t.levels.map(r=>{const n=t.modules.filter(o=>o.level_id===r.id);return`
                <div style="padding:12px 14px;border-radius:14px;background:var(--bg);border:1px solid var(--border)">
                  <div class="row" style="justify-content:space-between;gap:10px">
                    <div class="row" style="gap:8px">
                      <b>${h(r.title)} (${h(r.code)})</b>
                      <span class="badge ${r.status==="published"?"ok":"warn"}">
                        ${r.status==="published"?"Виден ученикам":"Скрыт от учеников"}
                      </span>
                    </div>
                    <select class="admin-select" data-lv-status="${r.id}" data-lv-title="${h(r.title)}" style="width:auto">
                      <option value="draft" ${r.status==="draft"?"selected":""}>Скрыт от учеников (draft)</option>
                      <option value="published" ${r.status==="published"?"selected":""}>Виден ученикам (published)</option>
                    </select>
                  </div>
                  ${n.map(o=>{const c=t.chapters.filter(l=>l.module_id===o.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${h(o.title)} <span class="badge">${o.status}</span></div>
                          ${c.map(l=>{const d=t.lessons.filter(u=>u.chapter_id===l.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${h(l.title)}:</span>
                                  ${d.map(u=>`<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${u.id}">
                                           ${h(u.title)} [${u.status}]
                                         </button>`).join("")}
                                </div>
                              `}).join("")}
                        </div>
                      `}).join("")}
                </div>
              `}).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-lv-status]").forEach(r=>{r.addEventListener("change",async()=>{const n=r.value,o=r.dataset.lvTitle||"Уровень";await k.from("levels").update({status:n}).eq("id",Number(r.dataset.lvStatus)),navigator.serviceWorker?.controller?.postMessage("clear-api"),this.flash=n==="published"?`✓ «${o}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`:`✓ «${o}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`,await a.onCurriculumChanged(),i()})}),e.querySelectorAll("[data-jump-lesson]").forEach(r=>{r.addEventListener("click",()=>{this.selectedLessonId=Number(r.dataset.jumpLesson),this.tab="lesson_studio",i()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async r=>{r.preventDefault();const n=new FormData(r.currentTarget),o=Number(n.get("number")||1),{error:c}=await k.from("modules").insert({level_id:Number(n.get("level_id")),number:o,title:String(n.get("title")||"").trim(),title_ar:String(n.get("title_ar")||"").trim()||null,status:String(n.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Модуль создан!",await a.onCurriculumChanged(),i()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async r=>{r.preventDefault();const n=new FormData(r.currentTarget),o=Number(n.get("number")||1),{error:c}=await k.from("chapters").insert({module_id:Number(n.get("module_id")),number:o,title:String(n.get("title")||"").trim(),theme:String(n.get("theme")||"").trim()||null,status:String(n.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Глава создана!",await a.onCurriculumChanged(),i()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async r=>{r.preventDefault();const n=new FormData(r.currentTarget),o=Number(n.get("number")||1),c=String(n.get("lesson_type")||"standard"),{data:l,error:d}=await k.from("lessons").insert({chapter_id:Number(n.get("chapter_id")),number:o,title:String(n.get("title")||"").trim(),title_ar:String(n.get("title_ar")||"").trim()||null,lesson_type:c,status:"draft",sort:o}).select("id").single();if(d||!l){this.flash=`Ошибка: ${d?.message||""}`,i();return}await k.from("lesson_sections").insert([{lesson_id:l.id,kind:c==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:l.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:l.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:l.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:l.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=l.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await a.onCurriculumChanged(),i()})}async renderSourcesTab(e,t,a,i){const{sources:r,links:n}=await Ed();e.innerHTML=`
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
                ${t.map(o=>`<option value="${o.id}">#${o.id} · ${h(o.title)}</option>`).join("")}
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
        ${r.map(o=>{const c=n.filter(d=>d.source_id===o.id).map(d=>t.find(u=>u.id===d.lesson_id)?.title||`Урок #${d.lesson_id}`),l=o.source_type==="quran"&&o.surah_number&&o.ayah_from?`${String(o.surah_number).padStart(3,"0")}${String(o.ayah_from).padStart(3,"0")}`:null;return`
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${o.verification_status==="verified"?"ok":"warn"}">
                      ${o.verification_status==="verified"?"✓ Проверено редактором":o.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${h(o.source_type)}</span>
                    ${Dt(o.audio_url)}
                  </div>
                  <div class="row">
                    ${o.audio_url?`<button type="button" class="icon-btn" data-play-src="${h(o.audio_url)}">${ae}</button>`:""}
                    ${l?`<button type="button" class="btn outline sm" data-mirror-husary="${h(o.id)}" data-ayah-code="${l}">
                             🕌 Загрузить чтение аль-Хусари (${l})
                           </button>`:""}
                    <button type="button" class="btn gold sm" data-studio-src="${h(o.id)}">🎙 Загрузить запись</button>
                  </div>
                </div>

                <h3 style="margin:8px 0 4px">${h(o.title)}</h3>
                <div class="ar" style="font-size:24px;margin:6px 0">${h(o.ar_text)}</div>
                <div class="small">«${h(o.ru_translation)}»</div>
                <div class="small muted" style="margin-top:6px">
                  ${o.source_type==="quran"?`Сура ${o.surah_number} «${h(o.surah_name_ru||"")}», аят ${o.ayah_from}`:`Сборник: ${h(o.collection_name||"—")} № ${h(o.hadith_number||"—")} (${h(o.authenticity_grade||"—")})`}
                  ${c.length?` · Привязан к: <b>${h(c.join(", "))}</b>`:""}
                </div>

                <!-- 6 обязательных пунктов проверки редактора (п. 9.6 ТЗ) -->
                <details style="margin-top:12px">
                  <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                    📋 Лист редакционной проверки (6 пунктов ТЗ п. 9.6) и утверждение публикации
                  </summary>
                  <form class="admin-form-box" data-verify-form="${h(o.id)}">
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
                      <input name="reviewer_notes" required value="${h(o.reviewer_notes||"")}" placeholder="Сверено по первоисточнику, одобрено к публикации." />
                    </div>
                    <div class="row">
                      <button type="submit" class="btn sm">✓ Подтвердить проверку (Verified)</button>
                      <button type="button" class="btn outline sm" data-set-draft="${h(o.id)}">Вернуть в Draft</button>
                    </div>
                  </form>
                </details>
              </article>
            `}).join("")}
      </div>
    `,e.querySelectorAll("[data-play-src]").forEach(o=>{o.addEventListener("click",()=>{G.speakArabic("","m",o.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.mirrorHusary||"",l=o.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${l}) в наш Supabase Storage…`,await i();try{const d=await ga({quran_sources:[{source_id:c,ayah_code:l}]});this.flash=d.errors.length?`Ошибка загрузки: ${d.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${l}) сохранена в Supabase Storage!`}catch(d){this.flash=`Ошибка: ${d.message}`}await i()})}),e.querySelectorAll("[data-studio-src]").forEach(o=>{o.addEventListener("click",()=>{const c=r.find(l=>l.id===o.dataset.studioSrc);c&&mt.open({kind:"source",id:c.id,label:c.title,arText:c.ar_text,currentAudioUrl:c.audio_url,disableAiTts:c.source_type==="quran"},()=>i())})}),e.querySelectorAll("[data-verify-form]").forEach(o=>{o.addEventListener("submit",async c=>{c.preventDefault();const l=o.dataset.verifyForm||"",d=new FormData(o),{error:u}=await k.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:a,reviewed_at:new Date().toISOString(),reviewer_notes:String(d.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",l);this.flash=u?`Ошибка верификации: ${u.message}`:"✓ Источник верифицирован и разрешён к публикации!",i()})}),e.querySelectorAll("[data-set-draft]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.setDraft||"",{error:l}=await k.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",c);this.flash=l?`Ошибка: ${l.message}`:"Источник переведён в статус Draft.",i()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.currentTarget),d={source_type:String(c.get("source_type")||"quran"),title:String(c.get("title")||"").trim(),ar_text:String(c.get("ar_text")||"").trim(),ru_translation:String(c.get("ru_translation")||"").trim(),surah_number:c.get("surah_number")?Number(c.get("surah_number")):null,surah_name_ru:String(c.get("surah_name_ru")||"").trim()||null,ayah_from:c.get("ayah_from")?Number(c.get("ayah_from")):null,ayah_to:c.get("ayah_from")?Number(c.get("ayah_from")):null,collection_name:String(c.get("collection_name")||"").trim()||null,hadith_number:String(c.get("hadith_number")||"").trim()||null,authenticity_grade:String(c.get("authenticity_grade")||"")||null,bibliography_ref:String(c.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:u,error:m}=await k.from("islamic_sources").insert(d).select("id").single();if(m||!u){this.flash=`Ошибка сохранения источника: ${m?.message||""}`,i();return}const p=Number(c.get("lesson_id")||0);p>0&&await k.from("content_source_links").insert({source_id:u.id,lesson_id:p,target_type:"lesson",target_id:p}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",i()})}async renderTranslationsTab(e,t){const{languages:a,translations:i}=await Td();e.innerHTML=`
      <div class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 8px">🌍 Поддерживаемые языки платформы (п. 10 ТЗ)</h3>
        <div class="row">
          ${a.map(r=>`
            <label class="seg-btn ${r.is_active?"active":""}" style="cursor:pointer">
              <input type="checkbox" data-toggle-lang="${h(r.code)}" ${r.is_active?"checked":""} style="margin-right:6px" />
              ${h(r.name)} (${h(r.code)})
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
              ${a.map(r=>`<option value="${h(r.code)}">${h(r.name)} (${h(r.code)})</option>`).join("")}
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
        <h3 style="margin:0 0 10px">Реестр переводов (${i.length})</h3>
        ${i.length===0?'<p class="small muted">Дополнительные переводы на узбекский, татарский и таджикский языки пока не добавлены.</p>':`
          <div class="list-stack">
            ${i.map(r=>`
              <div class="admin-item-row">
                <div>
                  <span class="badge">${h(r.lang)}</span>
                  <span class="badge">${h(r.entity_type)} #${h(r.entity_id)} · ${h(r.field)}</span>
                  <div style="font-weight:700;margin-top:4px">${h(r.text)}</div>
                </div>
                <select
                  class="admin-select"
                  data-tr-entity="${h(r.entity_type)}"
                  data-tr-id="${h(r.entity_id)}"
                  data-tr-field="${h(r.field)}"
                  data-tr-lang="${h(r.lang)}"
                  style="width:auto"
                >
                  <option value="draft" ${r.status==="draft"?"selected":""}>draft</option>
                  <option value="reviewed" ${r.status==="reviewed"?"selected":""}>reviewed</option>
                  <option value="published" ${r.status==="published"?"selected":""}>published</option>
                </select>
              </div>
            `).join("")}
          </div>
        `}
      </section>
    `,e.querySelectorAll("[data-toggle-lang]").forEach(r=>{r.addEventListener("change",async()=>{await k.from("languages").update({is_active:r.checked}).eq("code",r.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",t()})}),e.querySelectorAll("[data-tr-entity]").forEach(r=>{r.addEventListener("change",async()=>{await k.from("translations").update({status:r.value,updated_at:new Date().toISOString()}).eq("entity_type",r.dataset.trEntity||"").eq("entity_id",r.dataset.trId||"").eq("field",r.dataset.trField||"").eq("lang",r.dataset.trLang||""),this.flash="Статус перевода обновлён.",t()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async r=>{r.preventDefault();const n=new FormData(r.currentTarget),{error:o}=await k.from("translations").upsert({lang:String(n.get("lang")),entity_type:String(n.get("entity_type")),entity_id:String(n.get("entity_id")).trim(),field:String(n.get("field")).trim(),text:String(n.get("text")).trim(),status:String(n.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=o?`Ошибка: ${o.message}`:"✓ Перевод сохранён!",t()})}renderImportTab(e,t,a,i){const r=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),n=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
              ${t.map(m=>`<option value="${m.id}" ${m.id===this.selectedLessonId?"selected":""}>#${m.id} · ${h(m.title)}</option>`).join("")}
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

        <textarea id="imp-textarea" class="admin-textarea" rows="8" placeholder="Вставьте сюда JSON или CSV...">${h(this.importRawText)}</textarea>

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
                    <td class="ar" style="font-size:20px">${h(m.summaryAr)}</td>
                    <td>${h(m.summaryRu)}</td>
                    <td class="small" style="color:var(--danger)">${h(m.errors.join("; "))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `:""}
    `;const o=e.querySelector("#imp-lesson"),c=e.querySelector("#imp-kind"),l=e.querySelector("#imp-format"),d=e.querySelector("#imp-textarea");o?.addEventListener("change",()=>{this.selectedLessonId=Number(o.value)}),c?.addEventListener("change",()=>{this.importKind=c.value,this.dryRunReport=null,i()}),l?.addEventListener("change",()=>{this.importFormat=l.value,this.dryRunReport=null,i()}),d?.addEventListener("input",()=>{this.importRawText=d.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?n:r,this.dryRunReport=null,i()});const u=e.querySelector("#imp-file");u?.addEventListener("change",async()=>{const m=u.files?.[0];m&&(this.importFormat=m.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await m.text(),this.dryRunReport=null,i())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=Pd(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(m){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${m.message}`}i()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const m=await jd(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${m}!`,this.dryRunReport=null,await a.onCurriculumChanged()}catch(m){this.flash=`Ошибка записи в БД: ${m.message}`}i()}})}async renderStatsTab(e,t,a){const{profiles:i,counts:r}=await Ad();e.innerHTML=`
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
          <div style="font-size:28px;font-weight:800">${i.length}</div>
          <div class="small muted">Администраторы, преподаватели и ученики</div>
        </div>
      </div>

      <section class="card">
        <h3 style="margin:0 0 10px">Управление ролями пользователей (Администратор / Преподаватель / Ученик)</h3>
        <div class="list-stack">
          ${i.map(n=>`
            <div class="admin-item-row">
              <div>
                <b>${h(n.full_name||"Без имени")}</b>
                <div class="small muted">ID: ${h(n.id.slice(0,8))}… · XP: ${n.xp} · Серия: ${n.streak} дн.</div>
              </div>
              <select class="admin-select" data-role-user="${h(n.id)}" style="width:auto" ${n.id===t?'disabled title="Нельзя снять роль администратора с самого себя"':""}>
                <option value="student" ${n.role==="student"?"selected":""}>Ученик (student)</option>
                <option value="teacher" ${n.role==="teacher"?"selected":""}>Преподаватель (teacher)</option>
                <option value="admin" ${n.role==="admin"?"selected":""}>Администратор (admin)</option>
              </select>
            </div>
          `).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-role-user]").forEach(n=>{n.addEventListener("change",async()=>{try{await Ld(n.dataset.roleUser||"",n.value),this.flash="Роль пользователя успешно обновлена."}catch(o){this.flash=`Ошибка изменения роли: ${o.message}`}a()})})}}const Md=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],Ud=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function ea(s){const e=[...s];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function jt(s){return/[\u0600-\u06FF]/.test(s)}const Dd={ar2ru:"Словарь: арабский → русский",ru2ar:"Словарь: русский → арабский",listen_pick:"Аудирование",build_sentence:"Сборка предложения",fill_blank:"Восстановление пропуска",compose_sentence:"Составление фразы по ситуации",matching:"Установление соответствий",grammar_choice:"Грамматика",dialog_comprehension:"Понимание диалога",reading_comprehension:"Понимание текста",translate_sentence:"Перевод предложения",writing_prompt:"Письменная практика",letter_forms:"Формы букв",harakat_drill:"Огласовки (харакаты)",syllable_reading:"Чтение по слогам",dictation:"Аудиодиктант",pronunciation_repeat:"Произношение и речь"};class Xt{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;tilesPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,t){const a=t.exercises;if(!a.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(a[0],t.finalCheckMode);const i=()=>{if(this.index>=a.length){this.renderSummary(e,a.length,t,()=>{this.mount(e,t)});return}const r=a[this.index],n=Math.round(this.index/a.length*100),o=t.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${o?"⭐ Проверка без подсказок":h(Dd[r.type]||r.type)}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} из ${a.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${n}%"></i></div>

          <h3 class="ex-prompt">${h(r.prompt_ru)}</h3>

          ${this.renderPromptStimulus(r,t)}
          ${this.renderInteractiveArea(r,t)}
          ${this.renderFeedbackAndActions(r,t,a.length)}
        </div>
      `,this.bindEvents(e,r,t,i),this.answered!==null&&window.requestAnimationFrame(()=>{e.querySelector("#ex-next")?.scrollIntoView({behavior:"smooth",block:"nearest"})})};i()}prepareQuestion(e,t){this.answered=null,this.lastExpected="",this.selectedOption=null,this.tilesPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const a=e.payload;if(e.type==="build_sentence"||e.type==="compose_sentence"){const i=a.target_tokens||[],r=a.distractors||[];this.tilesPool=ea([...i,...r])}else if(e.type==="dictation"){const i=a.tiles||[];this.tilesPool=t?[]:ea(i)}else if(e.type==="matching"){const i=a.pairs||[];this.matchRightPool=ea(i.map(r=>r.right))}if(e.type==="listen_pick"||e.type==="dictation"){const i=String(a.tts_text||e.prompt_ar||"");(i||e.audio_url)&&window.setTimeout(()=>{G.speakArabic(i,"m",e.audio_url)},220)}}renderPromptStimulus(e,t){const a=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const i=String(a.tts_text||e.prompt_ar||"");return`
        <div class="listen-box">
          <button type="button" class="btn gold" data-play-stimulus="${h(i)}">
            ${ae} <span>Прослушать запись</span>
          </button>
        </div>
      `}if(e.type==="reading_comprehension"&&e.prompt_ar){const i=!t.finalCheckMode&&a.passage_ru?String(a.passage_ru):"";return`
        <div class="reading-passage">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="small muted" style="font-weight:700">Текст для чтения</span>
            ${e.audio_url?`<button type="button" class="btn outline sm" data-play-stimulus="${h(e.prompt_ar)}">${ae} <span>Прослушать текст</span></button>`:""}
          </div>
          <div class="ar" style="font-size:24px">${h(X(e.prompt_ar,t.harakatMode))}</div>
          ${i?`<div class="small muted" style="margin-top:8px">${h(i)}</div>`:""}
        </div>
      `}if(e.prompt_ar){const i=!!e.audio_url||!e.prompt_ar.includes("___")&&!e.prompt_ar.includes("...");return`
        <div class="stimulus-ar">
          <span class="ar">${h(X(e.prompt_ar,t.harakatMode))}</span>
          ${i?`<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${h(e.prompt_ar)}">
                   ${ae}
                 </button>`:""}
        </div>
      `}return""}renderInteractiveArea(e,t){const a=e.payload,i=this.answered!==null;if(Array.isArray(a.options)){const r=a.options,n=Number(a.correct??0);return`
        <div class="options-grid">
          ${r.map((o,c)=>{let l="opt-btn";this.selectedOption===c&&(l+=" selected"),i&&!t.finalCheckMode&&(c===n?l+=" correct":c===this.selectedOption&&(l+=" wrong"));const d=jt(o)?`<span class="ar" style="font-size:22px">${h(X(o,t.harakatMode))}</span>`:h(o);return`<button type="button" class="${l}" data-opt="${c}" ${i?"disabled":""}>${d}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((r,n)=>`<button type="button" class="word-tile active" data-unpick="${n}" ${i?"disabled":""}>${h(X(this.tilesPool[r],t.harakatMode))}</button>`).join(""):'<span class="small muted" dir="ltr">Нажимайте на слова ниже в правильном порядке…</span>'}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((r,n)=>{const o=this.builtIndices.includes(n);return`<button type="button" class="word-tile ${o?"used":""}" data-pick-tile="${n}" ${o||i?"disabled":""}>${h(X(r,t.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const r=a.pairs||[],n=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${r.map((o,c)=>{const l=this.matchedPairs.has(c);return`
                  <button type="button" class="match-item ${this.matchLeftPick===c?"active":""} ${l?"matched":""}" data-match-left="${c}" ${i?"disabled":""}>
                    ${jt(o.left)?`<span class="ar" style="font-size:21px">${h(o.left)}</span>`:h(o.left)}
                    ${l?`<span class="match-tag">#${c+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((o,c)=>{let l=null;for(const[d,u]of this.matchedPairs.entries())u===c&&(l=d+1);return`
                  <button type="button" class="match-item ${n.has(c)?"matched":""}" data-match-right="${c}" ${i?"disabled":""}>
                    ${l?`<span class="match-tag">#${l}</span>`:""}
                    ${jt(o)?`<span class="ar" style="font-size:21px">${h(o)}</span>`:h(o)}
                  </button>
                `}).join("")}
          </div>
        </div>
      `}if(e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"){const r=!t.finalCheckMode&&Array.isArray(a.hint_words)?a.hint_words:[];return`
        <div class="writing-area">
          <textarea
            id="ar-input"
            class="ar ar-textarea"
            dir="rtl"
            rows="2"
            placeholder="اُكْتُبْ هُنا..."
            ${i?"disabled":""}
          >${h(this.textAnswer)}</textarea>

          ${e.type==="dictation"&&this.tilesPool.length?`<div class="small muted" style="margin-top:10px">Слоги для сборки слова:</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${this.tilesPool.map(n=>`<button type="button" class="word-tile" data-insert-syllable="${h(n)}" ${i?"disabled":""}><span class="ar">${h(n)}</span></button>`).join("")}
                 </div>`:""}

          ${r.length?`<div class="small muted" style="margin-top:10px">Опорные слова (нажмите для вставки):</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${r.map(n=>`<button type="button" class="word-tile" data-insert-word="${h(n.trim())}" ${i?"disabled":""}><span class="ar">${h(n.trim())}</span></button>`).join("")}
                 </div>`:""}

          <details id="ar-kbd-details" style="margin-top:10px" ${this.keyboardOpen?"open":""}>
            <summary class="small muted" style="cursor:pointer;user-select:none">Экранная арабская клавиатура</summary>
            <div class="ar-kbd" dir="rtl">
              ${Md.map(n=>`<button type="button" class="kbd-key ar" data-kbd="${n}" ${i?"disabled":""}>${n}</button>`).join("")}
              ${Ud.map(n=>`<button type="button" class="kbd-key ar" title="${h(n.title)}" data-kbd="${n.char}" ${i?"disabled":""}>${n.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${i?"disabled":""}>Пробел</button>
              <button type="button" class="kbd-key" title="Удалить символ" data-kbd="BACK" ${i?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" title="Очистить поле" data-kbd="CLEAR" ${i?"disabled":""}>Очистить</button>
            </div>
          </details>
        </div>
      `}if(e.type==="pronunciation_repeat"){const r=String(a.target_ru||"");return`
        <div class="speak-box">
          ${r?`<p class="muted small" style="margin:0 0 12px">Транскрипция: <b>${h(r)}</b></p>`:""}
          <div class="row" style="justify-content:center">
            <button type="button" class="btn outline" id="rec-toggle">🎙 Записать свой голос</button>
          </div>
          ${this.recordedAudioUrl?`<div style="margin-top:12px"><audio controls src="${h(this.recordedAudioUrl)}" style="width:100%;max-width:340px"></audio></div>`:'<p class="small muted" style="margin:10px 0 0">Послушайте образец, повторите вслух 2–3 раза и нажмите «Проверить».</p>'}
        </div>
      `}return""}renderFeedbackAndActions(e,t,a){const i=this.canSubmitCurrent(e);return this.answered===null?`
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-submit" style="width:100%" ${i?"":"disabled"}>
            ${t.finalCheckMode?"Принять ответ":"Проверить"}
          </button>
        </div>
      `:t.finalCheckMode?`
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-next" style="width:100%">
            ${this.index+1<a?"Следующий вопрос →":"Завершить проверку"}
          </button>
        </div>
      `:`
      <div class="feedback-box ${this.answered?"ok":"bad"}">
        <b>${this.answered?"✓ Верно!":"✕ Обратите внимание:"}</b>
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">Правильный ответ: <b class="${jt(this.lastExpected)?"ar":""}">${h(this.lastExpected)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${h(e.explanation)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${this.index+1<a?"Дальше →":"Показать итог"}
        </button>
      </div>
    `}canSubmitCurrent(e){const t=e.payload;if(Array.isArray(t.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const a=t.pairs||[];return this.matchedPairs.size===a.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const t=e.payload;let a=!1,i="",r="";if(Array.isArray(t.options)){const n=t.options,o=Number(t.correct??0);i=this.selectedOption!==null?n[this.selectedOption]:"—",r=n[o]??"",a=this.selectedOption===o}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const n=(t.target_tokens||[]).join(" ");i=this.builtIndices.map(o=>this.tilesPool[o]).join(" "),r=n,a=pt(i)===pt(n)}else if(e.type==="matching"){const n=t.pairs||[];a=n.every((o,c)=>{const l=this.matchedPairs.get(c);return l!==void 0&&this.matchRightPool[l]===o.right}),i=a?"Все пары верны":"Допущена ошибка в сопоставлении пар",r=n.map(o=>`${o.left} → ${o.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const n=t.accepted||[];i=this.textAnswer.trim(),r=n[0]||"";const o=pt(i);a=n.some(c=>pt(c)===o)}else if(e.type==="writing_prompt"){const n=Number(t.min_words||2),o=t.required_any||[];i=this.textAnswer.trim(),r=String(t.sample_answer||"");const c=pt(i),l=c.split(" ").filter(Boolean).length,d=o.length===0||o.some(u=>c.includes(pt(u)));a=l>=n&&d}else e.type==="pronunciation_repeat"&&(a=!0);this.answered=a,this.lastExpected=r,a?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:i,expected:r,explanation:e.explanation})}bindEvents(e,t,a,i){e.querySelectorAll("[data-play-stimulus]").forEach(l=>{l.addEventListener("click",()=>{G.speakArabic(l.dataset.playStimulus||"","m",t.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(l=>{l.addEventListener("click",()=>{this.selectedOption=Number(l.dataset.opt),i()})}),e.querySelectorAll("[data-pick-tile]").forEach(l=>{l.addEventListener("click",()=>{this.builtIndices.push(Number(l.dataset.pickTile)),i()})}),e.querySelectorAll("[data-unpick]").forEach(l=>{l.addEventListener("click",()=>{this.builtIndices.splice(Number(l.dataset.unpick),1),i()})}),e.querySelectorAll("[data-match-left]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.matchLeft);this.matchedPairs.has(d)?this.matchedPairs.delete(d):this.matchLeftPick=d,i()})}),e.querySelectorAll("[data-match-right]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.matchRight);if(this.matchLeftPick!==null){for(const[u,m]of this.matchedPairs.entries())m===d&&this.matchedPairs.delete(u);this.matchedPairs.set(this.matchLeftPick,d),this.matchLeftPick=null,i()}})});const r=e.querySelector("#ar-input"),n=e.querySelector("#ar-kbd-details");n&&n.addEventListener("toggle",()=>{this.keyboardOpen=n.open});const o=(l,d)=>{if(this.textAnswer=l,r){r.value=l;const m=d??l.length;r.focus();try{r.setSelectionRange(m,m)}catch{}}const u=e.querySelector("#ex-submit");u&&(u.disabled=!this.canSubmitCurrent(t))};r&&r.addEventListener("input",()=>{this.textAnswer=r.value;const l=e.querySelector("#ex-submit");l&&(l.disabled=!this.canSubmitCurrent(t))}),e.querySelectorAll("[data-insert-word]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=(l.dataset.insertWord||"").trim();if(!d)return;const u=r?r.value:this.textAnswer,m=r?r.selectionStart??u.length:u.length,p=r?r.selectionEnd??u.length:u.length,f=u.slice(0,m),g=u.slice(p),y=f.length>0&&!/\s$/.test(f),b=g.length===0||!/^\s/.test(g),_=`${y?" ":""}${d}${b?" ":""}`,w=f+_+g;o(w,f.length+_.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=l.dataset.insertSyllable||"";if(!d)return;const u=r?r.value:this.textAnswer,m=r?r.selectionStart??u.length:u.length,p=r?r.selectionEnd??u.length:u.length,f=u.slice(0,m),g=u.slice(p),y=f+d+g;o(y,f.length+d.length)})}),e.querySelectorAll("[data-kbd]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=l.dataset.kbd||"",u=r?r.value:this.textAnswer,m=r?r.selectionStart??u.length:u.length,p=r?r.selectionEnd??u.length:u.length;if(d==="CLEAR"){o("",0);return}if(d==="BACK"){if(m!==p){const b=u.slice(0,m)+u.slice(p);o(b,m)}else if(m>0){const b=Array.from(u.slice(0,m));b.pop();const _=b.join("");o(_+u.slice(p),_.length)}return}const f=u.slice(0,m),g=u.slice(p),y=f+d+g;o(y,f.length+d.length)})});const c=e.querySelector("#rec-toggle");c&&c.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{const l=await navigator.mediaDevices.getUserMedia({audio:!0}),d=new MediaRecorder(l),u=[];d.ondataavailable=m=>u.push(m.data),d.onstop=()=>{l.getTracks().forEach(p=>p.stop());const m=new Blob(u,{type:d.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(m),i()},this.mediaRecorder=d,d.start(),c.textContent="■ Остановить запись"}catch{c.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(t),a.finalCheckMode&&(this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],!0)),i()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],a.finalCheckMode),i(),window.requestAnimationFrame(()=>{e.scrollIntoView({behavior:"smooth",block:"nearest"})})})}renderSummary(e,t,a,i){const r=t>0?Math.round(this.correctCount/t*100):100,n=r>=90;a.onComplete&&a.onComplete(r,this.mistakes),e.innerHTML=`
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${n?"ok":"warn"}">
          ${a.finalCheckMode?n?"⭐ Золотой результат урока!":"Проверка завершена":"Практика завершена"}
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${r}%</div>
        <p class="muted" style="margin:0 0 16px">
          Правильных ответов: <b>${this.correctCount}</b> из <b>${t}</b>.
          ${a.finalCheckMode&&!n?"Наберите 90% и выше без подсказок, чтобы закрыть урок на золото.":""}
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
              <div style="font-weight:700;margin-bottom:6px">${h(o.prompt)}</div>
              <div class="small muted">Ваш ответ: <span style="color:var(--danger)">${h(o.yours)}</span></div>
              <div class="small">Правильно: <b class="${jt(o.expected)?"ar":""}">${h(o.expected)}</b></div>
              ${o.explanation?`<div class="small muted" style="margin-top:6px">${h(o.explanation)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",i)}}const Zi='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',er='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',tr='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',sr='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',ar='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',Oa='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',nn='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',on='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',Bd='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',zd='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',Fd='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',Hd='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',Wd='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',fe='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',va='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function ir(s){return s==="placement"?"Вступительный тест":s==="chapter"?"Экзамен после главы":s==="module"?"Экзамен после модуля":s==="level"?"Итоговый экзамен уровня":"Авторский экзамен"}async function rr(s){const[e,t,a,i,r]=await Promise.all([k.from("exams").select("*").order("created_at",{ascending:!0}),k.from("levels").select("*").order("number"),k.from("modules").select("id, level_id, status"),k.from("chapters").select("id, module_id, status"),s?k.from("exam_attempts").select("*").eq("student_id",s).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(e.error)throw e.error;const n=(t.data??[]).filter(u=>u.status==="published"),o=new Set(n.map(u=>u.id)),c=new Set((a.data??[]).filter(u=>u.status==="published"&&o.has(u.level_id)).map(u=>u.id)),l=new Set((i.data??[]).filter(u=>u.status==="published"&&c.has(u.module_id)).map(u=>u.id));return{exams:(e.data??[]).filter(u=>u.status==="published"&&(u.level_id===null||o.has(u.level_id))&&(u.module_id===null||c.has(u.module_id))&&(u.chapter_id===null||l.has(u.chapter_id))),attempts:r.data??[],levels:n}}async function Kd(s){const{data:e,error:t}=await k.rpc("get_exam_questions",{p_exam_id:s});if(t)throw t;return e??[]}async function nr(s){const{data:e,error:t}=await k.rpc("submit_exam_attempt",{p_exam_id:s.examId,p_score_pct:s.scorePct,p_answers:s.mistakes,p_breakdown:s.breakdown,p_recommended_level_num:s.recommendedLevelNumber??null});if(t)throw t;return e}async function Vd(s){const{error:e}=await k.rpc("apply_placement_level",{p_level_number:s});if(e)throw e}async function Gd(s){const{error:e}=await k.from("exams").insert({scope:s.scope,title:s.title,level_id:s.level_id,module_id:s.module_id,chapter_id:s.chapter_id,config:{question_count:s.question_count},time_limit_min:s.time_limit_min,pass_pct:s.pass_pct,status:s.status,created_by:s.created_by,show_results:!0});if(e)throw e}function Jd(s,e,t=!0){const a={t0:{label:"Уровень 0 · Письменность и чтение огласовок",correct:0,total:0},t1:{label:"Уровень 1 · Приветствие, именное предложение и род",correct:0,total:0},t2:{label:"Уровень 2 · Глагол настоящего времени, предлоги и идафа",correct:0,total:0},t35:{label:"Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста",correct:0,total:0}};let i=0,r=0,n=0,o=0,c=0,l=0,d=0,u=0;for(const y of s){const b=Number(y.payload?.placement_tier??0),_=!e.has(y.prompt_ru);b===0?(r++,_&&i++,a.t0.total++,_&&a.t0.correct++):b===1?(o++,_&&n++,a.t1.total++,_&&a.t1.correct++):b===2?(l++,_&&c++,a.t2.total++,_&&a.t2.correct++):(u++,_&&d++,a.t35.total++,_&&a.t35.correct++)}let m=t?0:1,p=t?"Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.":"Рекомендуем начать с Уровня 1 (Начальный I), чтобы последовательно освоить приветствия, именное предложение, базовые диалоги и словарь.";(!t||r===0||i>=Math.ceil(r*.75))&&(t&&r>0&&(m=1,p="Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I)."),o>0&&n>=Math.ceil(o*.75)&&(m=2,p="Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).",l>0&&c>=Math.ceil(l*.66)&&(m=3,p="Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).",u>0&&d>=3&&(m=d===u?5:4,p=m===5?"Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).":"Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II)."))));const g=t&&r>0?[a.t0,a.t1,a.t2,a.t35]:[a.t1,a.t2,a.t35];return{recommendedLevelNumber:m,tierScores:g,summaryText:p}}class Yd{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,t){this.stopTimer();const a=i=>C(Y.prefs.lang,i);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${h(a("ex_loading"))}</p></div>`;try{let{exams:i,attempts:r,levels:n}=await rr(t.studentId);const o=async()=>{await t.onProfileUpdated();const u=await rr(t.studentId);i=u.exams,r=u.attempts,n=u.levels,d()},c=async u=>{const m=t.progression?.isExamUnlocked(u)??{unlocked:!0,reason:null};if(!m.unlocked){this.flash=m.reason||"Этот экзамен откроется после прохождения предыдущих этапов.",d();return}t.onClearFocusExam?.(),e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подготовка экзаменационного билета…</p></div>';try{const p=await Kd(u.id);if(!p.length){this.flash="В этом экзамене пока нет опубликованных вопросов.",d();return}this.activeExam=u,this.activeQuestions=p,this.remainingSec=u.time_limit_min*60,l()}catch(p){this.flash=`Не удалось запустить экзамен: ${p.message}`,d()}},l=()=>{const u=this.activeExam;if(!u)return;this.stopTimer();const m=_=>{const w=Math.floor(Math.max(0,_)/60),$=Math.max(0,_)%60;return`${String(w).padStart(2,"0")}:${String($).padStart(2,"0")}`},p=n.some(_=>_.number===0),f=p?u.title:u.title.replace(/Уровни\s*0[–-]5/gi,"Уровни 1–5");e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">${h(a("ex_abort"))}</button>
            <div class="row" style="gap:10px">
              <span class="badge">${h(ir(u.scope))}</span>
              ${u.scope!=="placement"?`<span class="badge warn">${h(a("ex_pass_pct"))}: ${u.pass_pct}%</span>`:`<span class="badge ok">${h(a("ex_placement_badge"))} (${p?"0":"1"}–5)</span>`}
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${m(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${h(f)}</h2>
            <p class="small muted" style="margin:0">
              Во время экзамена подсказки и правильные ответы скрыты. Полный результат и подробный разбор ошибок откроются сразу после ответа на все вопросы (${this.activeQuestions.length}).
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),G.stop(),this.activeExam=null,d()});let g=!1;const y=async(_,w)=>{if(g)return;g=!0,this.stopTimer();const $=e.querySelector("#exam-runner-slot");if(!$)return;if(u.scope==="placement"){try{localStorage.setItem("ar_placement_done","1")}catch{}const E=new Set(w.map(x=>x.prompt)),T=n.some(x=>x.number===0),A=Jd(this.activeQuestions,E,T),z=n.find(x=>x.number===A.recommendedLevelNumber);if(t.studentId)try{await nr({examId:u.id,scorePct:_,mistakes:w.map(x=>({prompt:x.prompt,yours:x.yours,expected:x.expected})),breakdown:{tiers:A.tierScores},recommendedLevelNumber:A.recommendedLevelNumber}),await t.onProfileUpdated()}catch{}const F=document.createElement("div");F.className="card",F.style.marginBottom="16px",F.style.borderColor="var(--brand)",F.innerHTML=`
              <span class="badge ok">🎯 Результат вступительной диагностики</span>
              <h2 style="margin:8px 0 6px">
                Рекомендуемый старт: ${h(z?z.title:`Уровень ${A.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${h(A.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${A.tierScores.map(x=>{const j=x.total>0?Math.round(x.correct/x.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${h(x.label)}</span>
                          <b>${x.correct} из ${x.total} (${j}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${j}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${t.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ✓ Установить «${h(z?z.title:`Уровень ${A.recommendedLevelNumber}`)}» как мой текущий уровень
                       </button>`:`<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ✓ Применить «${h(z?z.title:`Уровень ${A.recommendedLevelNumber}`)}» сейчас
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         Войти и сохранить в аккаунт
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">К списку экзаменов</button>
              </div>
            `,$.prepend(F),F.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{Ji(A.recommendedLevelNumber),await Vd(A.recommendedLevelNumber),this.activeExam=null,this.flash=`✓ Ваш текущий уровень обучения установлен: ${z?z.title:`Уровень ${A.recommendedLevelNumber}`}!`,await o()}),F.querySelector("#exam-guest-apply-level")?.addEventListener("click",async()=>{Ji(A.recommendedLevelNumber),this.activeExam=null,this.flash=`✓ На этом устройстве применён уровень: ${z?z.title:`Уровень ${A.recommendedLevelNumber}`}!`,await o()}),F.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,t.onRequireSignIn()}),F.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,o()});return}const R=_>=u.pass_pct;R&&xd(u.id);let L=null;if(t.studentId)try{L=await nr({examId:u.id,scorePct:_,mistakes:w.map(E=>({prompt:E.prompt,yours:E.yours,expected:E.expected})),breakdown:{total:this.activeQuestions.length,mistakes:w.length}})}catch{}R&&await t.onProfileUpdated();const S=document.createElement("div");S.className="card",S.style.marginBottom="16px",S.style.borderColor=R?"var(--ok)":"var(--danger)",S.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${R?"ok":"danger-badge"}">
                ${R?`✓ Экзамен успешно сдан! (порог ${u.pass_pct}%)`:`✕ Экзамен пока не сдан (нужно от ${u.pass_pct}%)`}
              </span>
              ${L?`<span class="small muted">Попытка № ${L.attempt_no} сохранена</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${R?"Поздравляем! При первой успешной сдаче экзамена начисляется +40 очков опыта.":"Изучите разбор ошибок ниже, повторите материал урока и попробуйте пересдать экзамен."}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">← Вернуться к экзаменам</button>
          `,$.prepend(S),S.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,o()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const _=e.querySelector("#exam-timer-badge");_&&(_.textContent=`⏱ ${m(this.remainingSec)}`,this.remainingSec<=60&&(_.classList.remove("ok"),_.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),y(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}]))},1e3);const b=e.querySelector("#exam-runner-slot");b&&new Xt().mount(b,{exercises:this.activeQuestions,harakatMode:t.harakatMode,finalCheckMode:!0,onComplete:y})},d=()=>{const u=n.some($=>$.number===0),m=n[0]?.number??(u?0:1),p=i.find($=>$.scope==="placement"&&$.status==="published"),f=i.filter($=>$.scope!=="placement"),g=this.scopeFilter==="all"?f:f.filter($=>$.scope===this.scopeFilter),y=t.profile?.role==="admin"||t.profile?.role==="teacher",b=n.find($=>$.id===t.profile?.current_level_id),_=t.focusExamId?f.find($=>$.id===t.focusExamId):void 0,w=_?t.progression?.isExamUnlocked(_)??{unlocked:!0,reason:null}:null;e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${h(this.flash)}</b></div>`:""}

          ${_&&w?.unlocked?`
            <div class="card" style="margin-bottom:16px;border-color:var(--gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
              <div>
                <span class="badge ok">Рубежный контроль готов к сдаче</span>
                <h3 style="margin:6px 0 2px">${h(_.title)}</h3>
                <div class="small muted">Лимит ${_.time_limit_min} мин. · Проходной балл ${_.pass_pct}% — после сдачи откроется следующий этап программы.</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${h(_.id)}">Начать экзамен сейчас →</button>
            </div>
          `:""}

          <!-- Карточка Вступительного тестирования (п. 13 ТЗ) -->
          ${p?`
            <section class="hero" style="margin-bottom:22px">
              <div>
                <span class="badge" style="background:rgba(255,255,255,.18);color:#fff">
                  ${h(a("ex_placement_badge"))} · ${m}–5
                </span>
                <h1 style="margin:8px 0 8px;font-size:clamp(22px,3vw,32px)">
                  ${h(a("ex_placement_title"))}
                </h1>
                <p style="margin:0 0 14px">
                  Пройдите диагностический тест (${u?"от алфавита и огласовок":"от базовых приветствий и именного предложения"} до глаголов, идафы, частиц إِنَّ / كَانَ и чтения текста). Система определит ваш уровень и настроит программу под вас.
                </p>
                <div class="row">
                  <button type="button" class="btn gold" id="btn-start-placement">
                    🧭 ${h(t.profile?.placement_completed_at?a("ex_placement_retake"):a("ex_placement_btn"))}
                  </button>
                  ${b?`<span class="badge" style="background:rgba(255,255,255,.18);color:#fff">
                           Ваш текущий уровень: ${h(b.title)}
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
                ${h(a("ex_filter_all"))} (${f.length})
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="chapter"?"active":""}" data-ex-filter="chapter">
                ${h(a("ex_filter_chapter"))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="module"?"active":""}" data-ex-filter="module">
                ${h(a("ex_filter_module"))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="level"?"active":""}" data-ex-filter="level">
                ${h(a("ex_filter_level"))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="group_custom"?"active":""}" data-ex-filter="group_custom">
                ${h(a("ex_filter_custom"))}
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
                      ${n.map($=>`<option value="${$.id}">${h($.title)}</option>`).join("")}
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к главе (необязательно)</label>
                    <select name="chapter_id" class="admin-select">
                      <option value="">Все главы выбранного уровня</option>
                      ${(t.overview?.chapters??[]).map($=>`<option value="${$.id}">${h($.title)}</option>`).join("")}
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
            ${g.map($=>{const R=r.filter(A=>A.exam_id===$.id),L=R.reduce((A,z)=>Math.max(A,z.score_pct??0),0),S=R.some(A=>A.passed)||!!t.progression?.passedExamIds.has($.id),E=$.config?.question_count??10,T=t.progression?.isExamUnlocked($)??{unlocked:!0,reason:null};return`
                  <article class="card ${T.unlocked?"":"is-locked"}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${h(ir($.scope))}</span>
                        ${T.unlocked?S?`<span class="badge ok">✓ Сдан${L>0?` · ${L}%`:""}</span>`:R.length>0?`<span class="badge warn">Лучший: ${L}%</span>`:"":`<span class="badge lock-badge">${fe} <span>По очереди</span></span>`}
                      </div>
                      <h3 style="margin:10px 0 6px">${h($.title)}</h3>
                      <p class="small muted" style="margin:0 0 12px">
                        Случайная выборка до <b>${E}</b> заданий · Лимит <b>${$.time_limit_min} мин.</b> · Проходной балл <b>${$.pass_pct}%</b> (+40 очков).
                      </p>
                      ${!T.unlocked&&T.reason?`<div class="gate-lock-note" style="margin:0 0 12px">${fe} <span>${h(T.reason)}</span></div>`:""}
                    </div>
                    <button
                      type="button"
                      class="btn ${T.unlocked?S?"outline":"":"outline"} sm"
                      data-start-exam="${h($.id)}"
                      ${T.unlocked?"":"disabled"}
                    >
                      ${T.unlocked?R.length>0||S?"Пройти ещё раз →":"Начать экзамен →":"Откроется по мере учёбы"}
                    </button>
                  </article>
                `}).join("")}
          </div>

          <!-- История попыток экзаменов ученика -->
          <section class="card" style="margin-top:22px">
            <h3 style="margin:0 0 10px">📜 История ваших экзаменационных попыток (${r.length})</h3>
            ${t.studentId?r.length===0?'<p class="small muted" style="margin:0">Вы ещё не сдавали экзамены. Начните со Вступительного тестирования или экзамена первой главы.</p>':`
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
                    ${r.map($=>{const R=i.find(E=>E.id===$.exam_id),L=$.recommended_level_id?n.find(E=>E.id===$.recommended_level_id):void 0,S=$.finished_at?new Date($.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${h(R?.title||"Экзамен")}</b></td>
                            <td>#${$.attempt_no}</td>
                            <td><b>${$.score_pct??0}%</b></td>
                            <td>
                              ${R?.scope==="placement"?`<span class="badge ok">Рекомендован: ${h(L?.code||`L${m}`)}</span>`:$.passed?'<span class="badge ok">✓ Сдан</span>':'<span class="badge danger-badge">Не сдан</span>'}
                            </td>
                            <td class="small muted">${h(S)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:'<p class="small muted" style="margin:0">Войдите в аккаунт, чтобы сохранять историю попыток и получать очки за экзамены.</p>'}
          </section>
        `,e.querySelector("#btn-start-placement")?.addEventListener("click",()=>{p&&c(p)}),e.querySelectorAll("[data-ex-filter]").forEach($=>{$.addEventListener("click",()=>{this.scopeFilter=$.dataset.exFilter||"all",d()})}),e.querySelectorAll("[data-start-exam]").forEach($=>{$.addEventListener("click",()=>{const R=i.find(L=>L.id===$.dataset.startExam);R&&c(R)})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async $=>{$.preventDefault();const R=new FormData($.currentTarget);try{const L=R.get("chapter_id")?Number(R.get("chapter_id")):null;let S=null;L&&t.overview&&(S=t.overview.chapters.find(E=>E.id===L)?.module_id??null),await Gd({scope:String(R.get("scope")||"group_custom"),title:String(R.get("title")||"").trim(),level_id:R.get("level_id")?Number(R.get("level_id")):null,module_id:S,chapter_id:L,question_count:Number(R.get("question_count")||10),time_limit_min:Number(R.get("time_limit_min")||15),pass_pct:Number(R.get("pass_pct")||80),status:"published",created_by:t.studentId}),this.flash="✓ Новый экзамен создан и опубликован!",await o()}catch(L){this.flash=`Ошибка создания экзамена: ${L.message}`,d()}})};d()}catch(i){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки экзаменов: ${h(i.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const ln="ar_last_lesson_id",Qd="ar_placement_done";function Xd(s){try{localStorage.setItem(ln,String(s))}catch{}}function Zd(){try{const s=localStorage.getItem(ln),e=s?Number(s):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function eu(s,e){const t=e.overview,a=t?.levels??[],i=t?.modules??[],r=t?.chapters??[],n=(t?.lessons??[]).filter(I=>I.status==="published"),o=new Set(n.map(I=>I.id)),c=e.profile,l=Is(),d=new Set,u=new Set;for(const[I,U]of Object.entries(l)){const K=Number(I);o.has(K)&&(U.best_score>=ve&&d.add(K),U.golden&&u.add(K))}let m=0,p=0,f=!1;if(e.userId){const I=La(c?.tz||"Europe/Moscow");try{const[U,K,de,ee]=await Promise.all([k.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),k.from("word_progress").select("stage, known").eq("student_id",e.userId),k.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),k.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",I).maybeSingle()]);for(const te of U.data??[])o.has(te.lesson_id)&&((te.best_score>=ve||te.completed_at)&&d.add(te.lesson_id),te.golden&&u.add(te.lesson_id));m=(K.data??[]).filter(te=>Ts(te)).length,p=(de.data??[]).filter(te=>te.passed&&te.exams?.scope!=="placement").length,f=!!ee.data?.completed_at}catch{}}const g=e.progression??null,y=I=>!g||g.unlockedLessonIds.has(I),b=c?.current_level_id?a.find(I=>I.id===c.current_level_id):void 0,_=Zd(),w=_&&y(_)?n.find(I=>I.id===_):void 0,$=(()=>{if(!w)return;const I=r.find(K=>K.id===w.chapter_id),U=I?i.find(K=>K.id===I.module_id):void 0;return U?a.find(K=>K.id===U.level_id):void 0})(),R=a.find(I=>i.some(U=>U.level_id===I.id)&&(!g||g.unlockedLevelIds.has(I.id))),L=a.find(I=>i.some(U=>U.level_id===I.id)),S=(b&&(!g||g.unlockedLevelIds.has(b.id))?b:void 0)??$??R??L??a[0]??null,E=S?i.filter(I=>I.level_id===S.id):[],T=E.flatMap(I=>r.filter(U=>U.module_id===I.id).flatMap(U=>n.filter(K=>K.chapter_id===U.id))),A=T.filter(I=>d.has(I.id)).length,z=Math.max(1,T.length),F=T.length>0?Math.min(100,Math.round(A/z*100)):0,x=T.filter(I=>y(I.id)),j=n.filter(I=>y(I.id));let B;if(w&&!d.has(w.id))B=w;else if(w&&d.has(w.id)){const I=x.findIndex(U=>U.id===w.id);I>=0&&(B=x.slice(I+1).find(U=>!d.has(U.id))||x.find(U=>!d.has(U.id)))}B||(B=x.find(I=>!d.has(I.id))||j.find(I=>!d.has(I.id))||w||x[x.length-1]||j[0]||n[0]);const ne=(()=>{const I=T.length>0?T:n,U=I.filter(ee=>y(ee.id)&&!d.has(ee.id)),K=I.find(ee=>!y(ee.id)),de=[...U.slice(0,3)];return K&&de.length<3&&de.push(K),de.length>0?de:x.slice(0,3)})(),ye=(()=>{try{return localStorage.getItem(Qd)==="1"}catch{return!1}})(),q=!c?.placement_completed_at&&!ye;let H="Следующий шаг",se=B?B.title:"Выберите модуль для старта",_e="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",re="Продолжить урок →",Se=()=>{B?e.onOpenLesson(B):e.onOpenStudyAll()};const De=E.flatMap(I=>r.filter(U=>U.module_id===I.id)),N=g?De.find(I=>{const U=g.chapters.get(I.id);return!!(U&&U.unlocked&&!U.completed)}):void 0,W=N?g?.chapters.get(N.id):void 0,pe=g?E.find(I=>{const U=g.modules.get(I.id);return!!(U&&U.unlocked&&U.chaptersOk&&!U.completed)}):void 0,we=pe?g?.modules.get(pe.id):void 0,Be=Y.prefs.lang,M=I=>C(Be,I);q&&d.size===0?(H=M("home_rec_start_badge"),se=M("home_rec_start_title"),_e=M("home_rec_start_desc"),re=M("home_rec_start_cta"),Se=e.onOpenPlacement):we?.moduleExamId&&e.onOpenExamId?(H="Рубеж модуля",se=we.moduleExamTitle||"Сдайте итоговый экзамен модуля",_e="Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.",re="Сдать экзамен модуля →",Se=()=>e.onOpenExamId?.(we.moduleExamId)):N&&W&&W.lessonsOk&&!W.wordsOk?(H="Рубеж главы · Слова",se=`Закрепите 70% слов: ${N.title}`,_e=`Все уроки главы сданы! В Практике освоено ${W.wordsPracticed} из ${W.wordsTotal} слов (нужно минимум ${W.wordsRequired}).`,re="Закрепить слова главы →",Se=()=>{if(e.onPracticeChapterWords){const I=W.unpracticedWordIds.length>0?W.unpracticedWordIds:W.wordIds;e.onPracticeChapterWords(N.title,I,W.wordIds)}else e.onOpenDailyNorm()}):W&&W.examReady&&!W.examPassed&&W.chapterExamId?(H="Рубеж главы · Экзамен",se=W.chapterExamTitle||"Сдайте экзамен главы",_e="Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.",re="Сдать экзамен главы →",Se=()=>{e.onOpenExamId?e.onOpenExamId(W.chapterExamId):e.onOpenExams()}):e.userId&&!f?(H=M("home_rec_daily_badge"),se=c?.daily_goal?M("home_rec_daily_title").replace("{n}",String(c.daily_goal)):M("home_rec_daily_setup"),_e=M("home_rec_daily_desc"),re=M("home_rec_daily_cta"),Se=e.onOpenDailyNorm):T.length>0&&A>=T.length&&(H="Аттестация уровня",se="Все уроки текущего уровня пройдены",_e="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",re="Открыть экзамены →",Se=e.onOpenExams);const Lt=[{label:M("home_lessons_passed"),value:`${d.size} ${u.size>0?`(${M("study_golden")}: ${u.size})`:""}`.trim(),accent:d.size>0},{label:M("home_words_and_exams"),value:`${m} ${M("home_unit_words")} · ${p} ${M("home_unit_exams")}`,accent:m>0||p>0},{label:M("home_streak_and_xp"),value:`${c?.streak??0} ${M("home_unit_days")} · ${c?.xp??0} XP`,accent:(c?.streak??0)>0||(c?.xp??0)>0}],nt=c?.role==="teacher"||c?.role==="admin",ze=c?.role==="admin";H==="Следующий шаг"&&(H=M("home_next_step")),re==="Продолжить урок →"&&(re=M("home_continue_lesson")),s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${h(e.flash)}</div>`:""}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">${h(M("home_badge"))}</span>
          ${S?`<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   ${h(M("home_cur_level"))}: ${h(S.code)} · ${h(S.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}
                 </span>`:""}
        </div>
        <h1>${h(M("home_hero_title"))}</h1>
        <p class="hero-sub">
          ${h(M("home_hero_sub"))}
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>${h(M("home_progress_level"))} (${h(S?.code||"L1")})</span>
            <b>${A} / ${T.length} · ${F}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${F}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${B?`<button type="button" class="btn gold" id="home-btn-continue" title="${h(B.title)}">
                   ${h(M("home_continue"))}
                 </button>`:`<button type="button" class="btn gold" id="home-btn-study">${h(M("home_goto_study"))}</button>`}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">${h(M("home_daily_norm"))}</button>
          ${q?`<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">${h(M("home_placement"))}</button>`:""}
        </div>
        ${B?`<div class="small" style="margin-top:10px;opacity:0.88">
                 ${h(M("home_cur_lesson"))}: <b>${h(B.title)}</b>
               </div>`:""}
      </div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${f?"ok":""}">${h(M(f?"home_daily_norm_done":"home_daily_norm"))}</span>
          <span class="small muted">${c?.daily_goal?`${c.daily_goal} ${h(M("home_unit_words_day"))}`:""}</span>
        </div>
        <h3 style="margin:10px 0 4px">${h(M(f?"home_great_streak":"home_words_of_day"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${h(M("prac_sub"))}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">${h(M("home_open_words_practice"))}</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${h(H)}</span>
        <h3 style="margin:10px 0 4px">${h(se)}</h3>
        <p class="small muted" style="margin:0 0 12px">${h(_e)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${h(re)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">${h(M("home_achievements"))}</span>
        <div class="home-ach-list">
          ${Lt.map(I=>`
            <div class="home-ach-row">
              <span class="small muted">${h(I.label)}</span>
              <b class="small ${I.accent?"text-brand":""}">${h(I.value)}</b>
            </div>
          `).join("")}
        </div>
      </article>

      ${nt||c?.study_mode==="group"?`
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge">${Oa} <span>${h(M("home_live_badge"))}</span></span>
        </div>
        <h3 style="margin:10px 0 4px">${h(M("home_live_title"))}</h3>
        <button type="button" class="btn outline sm" id="widget-open-live" style="margin-top:10px">${h(M("home_live_btn"))}</button>
      </article>
      `:""}
    </div>

    ${nt?`
      <section class="card home-staff-bar">
        <div class="row" style="justify-content:space-between;width:100%">
          <div>
            <b>Рабочие инструменты ${ze?"администратора и преподавателя":"преподавателя"}</b>
            <div class="small muted">Быстрый доступ к управлению группами, проверке заданий${ze?", редактору курсов и Аудиостудии":""}.</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">Кабинет преподавателя</button>
            ${ze?'<button type="button" class="btn sm" id="home-open-admin">Администрирование</button>':""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Текущий уровень обучения и список модулей (п. 6 ТЗ) -->
    ${S?`
      <div class="home-section-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ok">${h(S.code)}${S.cefr_hint?` · ${h(S.cefr_hint)}`:""}</span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${Jr(S.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${h(S.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">${h(M("home_all_levels"))}</button>
      </div>

      <div class="modules-grid">
        ${E.map(I=>{const U=g?.modules.get(I.id),K=!U||U.unlocked,de=r.filter(te=>te.module_id===I.id),ee=de.flatMap(te=>n.filter(ot=>ot.chapter_id===te.id)),le=ee.filter(te=>d.has(te.id)).length,ke=ee.length>0?Math.round(le/ee.length*100):0;return`
              <button
                type="button"
                class="card module-card ${K?"":"is-locked"}"
                data-home-module="${I.id}"
                ${K?"":"disabled"}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${de.length} ${h(M("home_unit_ch"))} · ${ee.length} ${h(M("home_unit_les"))}</span>
                  ${K?U?.completed?`<span class="badge ok">${va} <span>${h(M("home_completed"))}</span></span>`:`<span class="badge ${le>0?"ok":""}">${ke}%</span>`:`<span class="badge lock-badge">${fe} <span>${h(M("home_in_order"))}</span></span>`}
                </div>
                <div class="module-card-title">${h(I.title)}</div>
                ${I.title_ar?`<div class="ar module-card-ar">${h(I.title_ar)}</div>`:""}
                ${I.description?`<p class="small muted module-card-desc">${h(I.description)}</p>`:""}
                <div class="module-card-footer">
                  ${!K&&U?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${fe} <span>${h(U.lockReason)}</span></div>`:""}
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${ke}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">${h(M("home_passed_of"))}: <b>${le}</b> / ${ee.length}</span>
                    <span class="module-card-cta">${h(M(K?"home_open_module":"home_locked"))}</span>
                  </div>
                </div>
              </button>
            `}).join("")}
      </div>
    `:""}

    <!-- Следующие доступные уроки (п. 6 ТЗ) -->
    ${ne.length>0?`
      <div class="home-section-head" style="margin-top:24px">
        <div>
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">${h(M("home_upcoming_title"))}</h2>
          <p class="small muted" style="margin:2px 0 0">${h(M("home_upcoming_sub"))}</p>
        </div>
      </div>
      <div class="list-stack">
        ${ne.map(I=>{const U=g?.lessons.get(I.id),K=!U||U.unlocked,de=I.lesson_type==="alphabet"?"Письменность":I.lesson_type==="reading"?"Текст для чтения":"Диалог и практика";return`
              <button
                type="button"
                class="lesson-row-btn ${K?"":"is-locked"}"
                data-home-lesson="${I.id}"
                ${K?"":"disabled"}
              >
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${de}</span>
                    <span class="small muted">~${I.estimated_min} мин</span>
                    ${d.has(I.id)?'<span class="badge ok">Пройден</span>':K?"":`<span class="badge lock-badge">${fe} <span>Следующий по очереди</span></span>`}
                  </div>
                  <div class="lesson-row-title">${h(I.title)}</div>
                  ${I.title_ar?`<div class="ar small muted lesson-row-ar">${h(I.title_ar)}</div>`:""}
                  ${!K&&U?.lockReason?`<div class="small muted" style="margin-top:3px">${h(U.lockReason)}</div>`:""}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">${K?"→":fe}</span>
              </button>
            `}).join("")}
      </div>
    `:""}
  `,s.querySelector("#home-btn-continue")?.addEventListener("click",()=>{B&&e.onOpenLesson(B)}),s.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),s.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),s.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),s.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),s.querySelector("#widget-rec-action")?.addEventListener("click",Se),s.querySelector("#widget-open-live")?.addEventListener("click",e.onOpenLive),s.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),s.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),s.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),s.querySelectorAll("[data-home-module]").forEach(I=>{I.addEventListener("click",()=>{const U=Number(I.dataset.homeModule);g&&g.modules.get(U)?.unlocked===!1||S&&U&&e.onOpenModuleInStudy(S.id,U)})}),s.querySelectorAll("[data-home-lesson]").forEach(I=>{I.addEventListener("click",()=>{const U=Number(I.dataset.homeLesson);if(g&&g.lessons.get(U)?.unlocked===!1)return;const K=n.find(de=>de.id===U);K&&e.onOpenLesson(K)})})}const zt="https://live.darulmaarif.ru";async function tu(){const{data:s}=await k.from("app_settings").select("value").eq("key","live_server_url").maybeSingle(),e=s?.value?.trim();return e?e.replace(/\/+$/,""):zt}async function su(s){const{data:e,error:t}=await k.rpc("set_live_server_url",{p_url:s});if(t)throw t;return String(e||zt)}async function au(){const{data:s,error:e}=await k.rpc("live_whoami");if(e)throw e;return s??null}async function or(){const{data:s,error:e}=await k.rpc("live_audience_get");if(e)throw e;const t=s??{};return{male:t.male??{mode:"all",students:[]},female:t.female??{mode:"all",students:[]}}}async function iu(s,e,t){const{error:a}=await k.rpc("live_audience_set",{p_section:s,p_mode:e,p_ids:e==="selected"?t:[]});if(a)throw a}async function ru(s){const{data:e,error:t}=await k.rpc("live_notify",{p_title:s.title,p_body:s.body,p_section:s.section});if(t)throw t;return(Array.isArray(e)?e:[]).reduce((i,r)=>i+Number(r.count??0),0)}function nu(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class ou{liveFrame=null;liveOrigin=zt;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,t=!1){if(!(e===this.keepAwakeActive&&!t)){this.keepAwakeActive=e;try{const a=window.Capacitor?.Plugins?.KeepAwake;a&&(e?await a.keepAwake():await a.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const a=this.wakeLock;this.wakeLock=null,await a.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await k.auth.getSession(),t=e.session?.access_token;t&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:t},this.liveOrigin)}catch{}}async mount(e,t){if(this.unmount(),!t.userId||!t.profile){e.innerHTML=`
        <section class="card" style="max-width:580px;margin:0 auto;text-align:center">
          <div style="font-size:38px;margin-bottom:6px">📹</div>
          <h2 style="margin:0 0 8px">Онлайн-уроки и Видеокласс</h2>
          <p class="small muted" style="margin:0 0 16px">
            Войдите в свой аккаунт Arabic Room, чтобы подключаться к живым онлайн-урокам с преподавателем.
          </p>
          <button type="button" class="btn" id="live-signin-btn">Войти в аккаунт</button>
        </section>
      `,e.querySelector("#live-signin-btn")?.addEventListener("click",t.onRequireSignIn);return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const a=t.profile.role==="admin",i=a||t.profile.role==="teacher";let r=zt,n=null;try{[r,n]=await Promise.all([tu(),au()])}catch(p){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Не удалось загрузить данные Видеокласса</h3>
          <p class="small muted" style="margin:0">${h(p.message)}</p>
        </div>
      `;return}if(!i){const p=n?.classes??[];if(p.length===0){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">👨‍🏫</div>
            <h2 style="margin:0 0 8px">Прямой эфир доступен участникам учебных групп</h2>
            <p class="small muted" style="margin:0 0 16px">
              Чтобы заходить на живые онлайн-трансляции уроков, введите 6-значный код приглашения вашей мужской или женской группы в Личном кабинете.
            </p>
            <button type="button" class="btn gold" id="live-join-grp-btn">Ввести код группы в Личном кабинете →</button>
          </section>
        `,e.querySelector("#live-join-grp-btn")?.addEventListener("click",t.onOpenJoinGroup);return}if(!p.some(g=>g.live)){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">🔒</div>
            <h2 style="margin:0 0 8px">Эфир сейчас закрыт или идёт для отдельной подгруппы</h2>
            <p class="small muted" style="margin:0">
              Преподаватель включил выборочный доступ к текущему эфиру. Когда начнётся урок для вашей группы, вам придёт уведомление в колокольчик 🔔.
            </p>
          </section>
        `;return}}try{this.liveOrigin=new URL(r).origin}catch{this.liveOrigin=zt}const o=nu()?"camera; microphone; autoplay; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
      ${this.flash?`<div class="card" style="margin-bottom:12px;border-color:var(--brand);background:var(--brand-soft)"><b>${h(this.flash)}</b></div>`:""}

      <div class="live-toolbar card" id="live-toolbar-card">
        <div class="row" style="justify-content:space-between;width:100%">
          <div class="row" style="gap:8px">
            <span class="badge ok">🔴 ${i?"Видеокласс преподавателя":"Прямой эфир урока"}</span>
            <span class="small muted">Экран защищён от гашения во время эфира</span>
          </div>
          <div class="row" style="gap:8px">
            ${i?`<button type="button" class="btn outline sm" id="live-open-audience">
                     👥 Допуск учеников и рассылка ссылки
                   </button>`:""}
            <button type="button" class="btn outline sm" id="live-reload-frame" title="Переподключить окно эфира">
              ↻ Обновить
            </button>
            <a href="${h(r)}/" target="_blank" rel="noopener" class="btn outline sm">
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
              🌐 Настройка адреса видеосервера (текущий: ${h(r)})
            </summary>
            <form id="form-live-url" class="row" style="margin-top:8px">
              <input
                name="url"
                value="${h(r)}"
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
    `;const c=e.querySelector("#live-iframe-host");if(c){const p=document.createElement("iframe");p.title=i?"Видеокласс":"Прямой эфир",p.allow=o,p.src=`${r}/`,c.appendChild(p),this.liveFrame=p,p.addEventListener("load",()=>{this.sendVkAuthToken()})}this.boundOnMessage=p=>{if(p.origin!==this.liveOrigin||!this.liveFrame||p.source!==this.liveFrame.contentWindow||!p.data)return;const f=p.data.type;f==="vk-ready"?this.sendVkAuthToken():f==="vk-need-auth"&&k.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken())},window.addEventListener("message",this.boundOnMessage);const{data:l}=k.auth.onAuthStateChange(p=>{(p==="TOKEN_REFRESHED"||p==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>l.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",t.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${r}/`)});const d=e.querySelector("#live-stage-wrap"),u=e.querySelector("#live-exit-fs"),m=p=>{this.fullscreenMode=p,d?.classList.toggle("fullscreen",p),document.body.classList.toggle("live-fullscreen-on",p),u&&(u.hidden=!p)};e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{m(!this.fullscreenMode)}),u?.addEventListener("click",()=>m(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async p=>{p.preventDefault();const f=new FormData(p.target),g=String(f.get("url")||"").trim();if(g)try{const y=await su(g);this.flash=`✓ Адрес видеосервера обновлён: ${y}`,await this.mount(e,t)}catch(y){this.flash=`Ошибка сохранения адреса: ${y.message}`,await this.mount(e,t)}})}}const lr=[{key:"listening",icon:Bd,titleKey:"skill_listening",descKey:"skill_listening_desc"},{key:"speaking",icon:zd,titleKey:"skill_speaking",descKey:"skill_speaking_desc"},{key:"reading",icon:Fd,titleKey:"skill_reading",descKey:"skill_reading_desc"},{key:"writing",icon:Hd,titleKey:"skill_writing",descKey:"skill_writing_desc"},{key:"grammar_vocab",icon:Wd,titleKey:"skill_grammar",descKey:"skill_grammar_desc"}];function lu(s,e){const t=Y.prefs.lang,a=r=>C(t,r);if(e.subTab==="skills"&&e.activeSkill){const r=lr.find(o=>o.key===e.activeSkill);s.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${h(a("prac_back_all"))}</button>
        <span class="badge ok">${h(r?a(r.titleKey):"")}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `,s.querySelector("#practice-skill-back")?.addEventListener("click",e.onClearActiveSkill);const n=s.querySelector("#practice-skill-runner");n&&new Xt().mount(n,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}s.innerHTML=`
    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">${h(a("prac_title"))}</h1>
        <p class="small muted" style="margin:0">
          ${h(a("prac_sub"))}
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
        ${h(a("prac_sub_words"))}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${e.subTab==="skills"}"
        class="practice-subbtn ${e.subTab==="skills"?"active":""}"
        data-practice-sub="skills"
      >
        ${h(a("prac_sub_skills"))}
      </button>
    </div>

    <div id="practice-sub-slot"></div>
  `,s.querySelectorAll("[data-practice-sub]").forEach(r=>{r.addEventListener("click",()=>{const n=r.dataset.practiceSub||"words";e.onChangeSubTab(n)})});const i=s.querySelector("#practice-sub-slot");if(i){if(e.subTab==="words"){e.wordsSrsView.mount(i,{studentId:e.studentId,profile:e.profile,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null,onRequireSignIn:e.onRequireSignIn,onProfileUpdated:e.onProfileUpdated});return}i.innerHTML=`
    <div class="grid" style="margin-top:0">
      ${lr.map(r=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${r.icon}</div>
          <h3>${h(a(r.titleKey))}</h3>
          <p class="small muted" style="margin:6px 0 14px">${h(a(r.descKey))}</p>
          <button type="button" class="btn outline sm" data-start-skill="${r.key}">${h(a("prac_start_ex"))}</button>
        </article>
      `).join("")}
    </div>
  `,i.querySelectorAll("[data-start-skill]").forEach(r=>{r.addEventListener("click",()=>{e.onStartSkill(r.dataset.startSkill)})})}}class cu{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,t){const a=Y.prefs.lang,i=r=>C(a,r);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${h(i("srs_loading"))}</p></div>`;try{let r=await Wi(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null);const n=async()=>{await t.onProfileUpdated(),r=await Wi(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null),o()},o=()=>{const c=r.words.filter(m=>pa(r.progressMap.get(m.id))),l=r.words.filter(m=>r.favorites.has(m.id)),d=r.words.filter(m=>{const p=r.progressMap.get(m.id);return!!(p&&p.stage>0&&p.stage<3&&!p.known)}),u=r.words.filter(m=>Ts(r.progressMap.get(m.id)));e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)"><b>${h(this.flash)}</b></div>`:""}

          <!-- Верхний блок: Ежедневная норма + Тренировка дня (точно по эталону движка) -->
          <div class="srs-top-cards">
            ${this.renderDailyNormCard(r,t)}
            ${this.renderTrainingOfDayCard(r,t)}
          </div>

          <!-- Переключатель разделов Части 7 ТЗ: Личный словарь / Статистика и история -->
          <nav class="lesson-tabs" style="margin:22px 0 14px">
            <button type="button" class="ltab ${this.subTab==="dictionary"?"active":""}" data-srs-sub="dictionary">
              ${h(i("srs_dict_tab"))} (${r.words.length}${r.totalProgramWords>r.words.length?` / ${r.totalProgramWords}`:""})
            </button>
            <button type="button" class="ltab ${this.subTab==="stats"?"active":""}" data-srs-sub="stats">
              ${h(i("srs_stats_tab"))} (${r.history.length})
            </button>
          </nav>

          ${this.subTab==="dictionary"?this.renderPersonalDictionary(r,t,{favWords:l,difficultWords:c,learningWords:d,learnedWords:u}):this.renderRetentionStatsAndHistory(r,t,{favCount:l.length,difficultCount:c.length,learningCount:d.length,learnedCount:u.length})}
        `,this.bindEvents(e,r,t,o,n,{favWords:l,difficultWords:c,learningWords:d,learnedWords:u})};o()}catch(r){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${h(r.message)}</p></div>`}}renderDailyNormCard(e,t){const a=t.profile?.daily_goal||null,i=Math.max(1,Qs(e.words,e.progressMap));if(!a||this.choosingGoal){const _=Y.prefs.lang,w=$=>C(_,$);return`
        <section class="card srs-norm-card">
          <span class="badge warn">${h(w("home_daily_norm"))}</span>
          <h2 style="margin:10px 0 6px;font-size:22px">${h(w("srs_how_many_words"))}</h2>
          <p class="muted small" style="margin:0 0 14px">
            ${h(w("srs_pick_tier_sub"))}
          </p>

          <div class="srs-goals-grid">
            ${Ys.map($=>`
              <button
                type="button"
                class="srs-goal-card ${a===$.goal?"active":""}"
                data-pick-goal="${$.goal}"
              >
                <b style="font-size:18px">${h($.title)}</b>
                <span style="font-weight:600">${$.goal} ${Ye($.goal,["слово","слова","слов"])} в день</span>
                <span class="small muted">
                  около ${$.minutes} мин в день · доступный словарь за ${pd(Math.ceil(i/$.goal))}
                </span>
              </button>
            `).join("")}
          </div>

          ${a?'<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">Отмена</button></div>':""}
        </section>
      `}const r=Ys.find(_=>_.goal===a)||Ys[0],n=e.words.filter(_=>Ts(e.progressMap.get(_.id))).length,o=e.words.filter(_=>md(e.progressMap.get(_.id))).length,c=Mt(e.words,e.progressMap,e.todayStr,999).length,l=e.todayLog,d=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${h(r.title)} · ${a} ${Ye(a,["слово","слова","слов"])} в день</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">Изменить уровень</button>
      </div>
    `,u=`
      <p class="muted small" style="margin:12px 0 0">
        Всего выучено: <b style="color:var(--ink)">${n}</b> из ${e.words.length} · на повторение сегодня: <b style="color:var(--ink)">${c}</b><br />
        закреплено повторением: <b style="color:var(--ink)">${o}</b>
      </p>
      <div style="margin-top:8px">
        ${c>0?`<span class="badge ${c>ms?"danger-badge":"warn"}">Ждут повторения: <b>${c}</b></span>`:'<span class="badge ok">Повторений нет, всё вовремя ✓</span>'}
      </div>
      ${c>ms?`<p class="muted small" style="margin:8px 0 0">
               Много слов ждут повторения, поэтому новых слов сегодня меньше. Так слова быстрее дойдут до «выучено».
             </p>`:""}
    `;if(l?.completed_at){const _=Qs(e.words,e.progressMap)>0&&c<=ms;return`
        <section class="card srs-norm-card">
          ${d}
          <div style="margin-top:12px">
            <span class="badge ok">Норма на сегодня выполнена</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            Новых слов: ${l.new_ids.length} · повторено: ${l.review_ids.length}${l.accuracy!=null?` · точность ${l.accuracy}%`:""}
          </h3>
          ${u}
          ${_?`<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">Ещё 3 слова</button>
                 </div>`:""}
        </section>
      `}let m=0,p=0,f=[];if(l?(m=l.new_ids.length,p=l.review_ids.length,f=ma(l.new_ids,l.review_ids).map(_=>[Es[_],!!l.steps[_]])):(m=fs(e.words,e.progressMap,Vi(a,c)).length,p=Mt(e.words,e.progressMap,e.todayStr,Hi[a]).length,f=ma(Array.from({length:m},(_,w)=>w),Array.from({length:p},(_,w)=>w)).map(_=>[Es[_],!1])),m===0&&p===0){const _=e.totalProgramWords>e.words.length;return`
        <section class="card srs-norm-card">
          ${d}
          <h3 style="margin:14px 0 4px">${_?"Все слова открытых уроков уже взяты в изучение!":"Все доступные слова программы освоены!"}</h3>
          <p class="muted small" style="margin:0">${_?"Сдайте следующий урок в разделе «Обучение», чтобы открыть новую порцию слов, или возвращайтесь завтра на интервальное повторение.":"Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра."}</p>
          ${u}
        </section>
      `}const g=f.filter(([,_])=>_).length,y=Math.max(1,f.length),b=2*Math.PI*34;return`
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
                stroke-dasharray="${b*g/y} ${b}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${g}/${y}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              Сегодня: ${m} ${Ye(m,["новое слово","новых слова","новых слов"])}${p>0?` и ${p} на повторение`:""}
            </h3>
            <p class="muted small" style="margin:0">Пройдите все шаги, чтобы закрыть дневную норму и получить +50 очков.</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${f.map(([_,w])=>`
            <span class="srs-step-chip ${w?"done":""}">
              <i>${w?"✓":"•"}</i> ${h(_)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${g>0?"Продолжить норму →":"Начать ежедневную норму"}
        </button>

        ${u}
      </section>
    `}renderTrainingOfDayCard(e,t){const a=Gi(e),i=!!e.todayTraining,r=a.length;return`
      <section class="card srs-train-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge warn">Тренировка дня</span>
          ${i?'<span class="badge ok">✓ Выполнена сегодня</span>':""}
        </div>

        ${t.studentId?r===0&&!i?`<p class="muted small" style="margin:12px 0 0">
                 Пока тренировать нечего. Сначала выполните сегодняшнюю Ежедневную норму — выученные слова и те, что давались трудно, появятся здесь для закрепления.
               </p>`:`<p class="muted small" style="margin:12px 0 16px">
                 ${r>0?`${r} ${Ye(r,["слово","слова","слов"])}: свежие слова и те, что давались трудно. ${i?"Можно пройти ещё раз (очки за сегодня уже получены).":"За тренировку +10 очков."}`:"На сегодня все свежие и сложные слова повторены!"}
               </p>
               ${r>0?`<button type="button" class="btn ${i?"outline":""}" id="srs-start-training">
                        ${i?"Пройти ещё раз":"Начать тренировку"}
                      </button>`:""}`:`<p class="muted small" style="margin:12px 0 14px">
                 Войдите в аккаунт и выберите уровень ежедневной нормы, чтобы система автоматически подбирала свежие и сложные слова для закрепления (+10 очков).
               </p>
               <button type="button" class="btn outline sm" id="srs-goto-signin">Войти в аккаунт</button>`}
      </section>
    `}renderPersonalDictionary(e,t,a){const i=this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:e.words,r=this.searchQuery.trim().toLowerCase(),n=r?i.filter(o=>o.ru.toLowerCase().includes(r)||o.ar_vocalized.includes(r)||o.ar_plain.includes(r)||o.root&&o.root.includes(r)||o.transcription&&o.transcription.toLowerCase().includes(r)):i;return`
      <div class="card" style="margin-bottom:14px">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div class="row" style="gap:6px">
            <button type="button" class="seg-btn ${this.filter==="all"?"active":""}" data-dict-filter="all">
              Все слова (${e.words.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="favorites"?"active":""}" data-dict-filter="favorites">
              ⭐ Избранные (${a.favWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="difficult"?"active":""}" data-dict-filter="difficult">
              🔥 Сложные (${a.difficultWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learning"?"active":""}" data-dict-filter="learning">
              🌱 На изучении (${a.learningWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learned"?"active":""}" data-dict-filter="learned">
              ✓ Выучено (${a.learnedWords.length})
            </button>
          </div>

          ${n.length>=2?`<button type="button" class="btn gold sm" id="srs-custom-drill">
                   🎯 Тренировать список (${Math.min(12,n.length)})
                 </button>`:""}
        </div>

        <div style="margin-top:12px">
          <input
            type="search"
            id="srs-dict-search"
            class="admin-select"
            placeholder="Поиск по русскому переводу, арабскому слову, транскрипции или корню…"
            value="${h(this.searchQuery)}"
          />
        </div>
      </div>

      ${n.length===0?'<div class="card"><p class="muted" style="margin:0">В этой категории пока нет слов.</p></div>':`
        <div class="vocab-grid">
          ${n.map(o=>{const c=e.progressMap.get(o.id),l=e.favorites.has(o.id);return this.renderWordCard(o,c,l,t.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,t,a,i){let r='<span class="badge">Новое</span>';t?.known||t&&t.stage>=3?r=`<span class="badge ok">✓ Выучено${t.interval_days?` · ${t.interval_days} дн.`:""}</span>`:t&&t.stage>0&&(r=`<span class="badge warn">Этап ${t.stage}/5${t.next_review?` · повт. ${t.next_review.slice(5)}`:""}</span>`);const n=pa(t)?`<span class="badge danger-badge" title="Ошибок: ${t?.mistakes??0}">🔥 Сложное</span>`:"";return`
      <article class="card vocab-card">
        <div class="row" style="justify-content:space-between">
          <div class="row" style="gap:6px">
            ${r}
            ${n}
          </div>
          <div class="row" style="gap:6px">
            <button
              type="button"
              class="icon-btn ${a?"fav-active":""}"
              title="${a?"Убрать из избранного":"В избранное"}"
              data-toggle-fav="${e.id}"
            >${a?"★":"☆"}</button>
            <button type="button" class="icon-btn" title="Прослушать" data-dict-say="${e.id}">
              ${ae}
            </button>
          </div>
        </div>

        <div class="ar vocab-ar">${h(X(e.ar_vocalized,i))}</div>
        ${e.transcription?`<div class="small muted">[${h(e.transcription)}]</div>`:""}
        <div class="vocab-ru">${h(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${h(Aa(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>Корень: <b class="ar">${h(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>Мн. ч.: <b class="ar">${h(X(e.plural_ar,i))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,t,a){const i=Math.max(1,e.words.length),r=Math.max(0,e.words.length-a.learningCount-a.learnedCount),n=e.history.filter(l=>l.is_correct).length,o=e.history.length>0?Math.round(n/e.history.length*100):100,c=new Map(e.words.map(l=>[l.id,l]));return`
      <div class="grid" style="margin-top:0;margin-bottom:16px">
        <div class="card">
          <div class="small muted">Твёрдо выучено</div>
          <div style="font-size:30px;font-weight:800;color:var(--ok)">${a.learnedCount}</div>
          <div class="small muted">из ${e.words.length} доступных слов</div>
        </div>
        <div class="card">
          <div class="small muted">На интервальном закреплении</div>
          <div style="font-size:30px;font-weight:800">${a.learningCount}</div>
          <div class="small muted">Сложных слов: <b>${a.difficultCount}</b> · Избранных: <b>${a.favCount}</b></div>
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
              <b>${a.learnedCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(a.learnedCount/i*100)}%;background:var(--ok)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>🌱 Первичное закрепление (интервал 1–6 дней)</span>
              <b>${a.learningCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(a.learningCount/i*100)}%;background:var(--gold)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>📖 Новые слова в очереди программы</span>
              <b>${r}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(r/i*100)}%"></i></div>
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
                        <td class="ar" style="font-size:21px">${h(d?X(d.ar_vocalized,t.harakatMode):"—")}</td>
                        <td>${h(d?.ru||"—")}</td>
                        <td>${l.is_correct?`<span class="badge ok">✓ Верно${l.rating===3?" · Легко":l.rating===1?" · Трудно":""}</span>`:'<span class="badge danger-badge">✕ Ошибка</span>'}</td>
                        <td class="small muted">${l.stage_before??0} → <b>${l.stage_after??0}</b></td>
                        <td class="small muted">${h(u)}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `}bindEvents(e,t,a,i,r,n){e.querySelectorAll("[data-srs-sub]").forEach(l=>{l.addEventListener("click",()=>{this.subTab=l.dataset.srsSub||"dictionary",i()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",a.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,i()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,i()}),e.querySelectorAll("[data-pick-goal]").forEach(l=>{l.addEventListener("click",async()=>{if(!a.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",a.onRequireSignIn();return}const d=Number(l.dataset.pickGoal);try{await fd(d),this.choosingGoal=!1,this.flash=t.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${d} ${Ye(d,["новое слово","новых слова","новых слов"])} в день!`,await r()}catch(u){this.flash=`Ошибка сохранения уровня: ${u.message}`,await r()}})});const o=()=>{const l=fs(t.words,t.progressMap,3,t.todayLog?.new_ids??[]);if(!l.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,a);return}Ut.openDailyNorm({log:{student_id:a.studentId||"",day:t.todayStr,goal:3,new_ids:l.map(d=>d.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:t.words,harakatMode:a.harakatMode,currentStreak:a.profile?.streak??0,onFinished:r})};e.querySelector("#srs-start-extra")?.addEventListener("click",o),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!a.studentId||!a.profile?.daily_goal){a.onRequireSignIn();return}try{let l=t.todayLog;if(!l){const d=a.profile.daily_goal,u=Mt(t.words,t.progressMap,t.todayStr,999).length,m=fs(t.words,t.progressMap,Vi(d,u)),p=Mt(t.words,t.progressMap,t.todayStr,Hi[d]);l=await gd(m.map(f=>f.id),p.map(f=>f.id))}Ut.openDailyNorm({log:l,extraMode:!1,allWords:t.words,harakatMode:a.harakatMode,currentStreak:a.profile.streak,onFinished:r,onStartExtra:Qs(t.words,t.progressMap)>l.new_ids.length?o:void 0})}catch(l){this.flash=`Не удалось запустить норму: ${l.message}`,await r()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const l=Gi(t);l.length&&Ut.openWorkout({title:"Тренировка дня",targetWords:l,allWords:t.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!t.todayTraining,studentSignedIn:!!a.studentId,onFinished:r})}),e.querySelectorAll("[data-dict-filter]").forEach(l=>{l.addEventListener("click",()=>{this.filter=l.dataset.dictFilter||"all",i()})});const c=e.querySelector("#srs-dict-search");c?.addEventListener("input",()=>{this.searchQuery=c.value;const l=c.selectionStart??this.searchQuery.length;i();const d=e.querySelector("#srs-dict-search");d&&(d.focus(),d.setSelectionRange(l,l))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const d=(this.filter==="favorites"?n.favWords:this.filter==="difficult"?n.difficultWords:this.filter==="learning"?n.learningWords:this.filter==="learned"?n.learnedWords:t.words).slice(0,12);d.length<2||Ut.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:d,allWords:t.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!a.studentId,onFinished:r})}),e.querySelectorAll("[data-dict-say]").forEach(l=>{l.addEventListener("click",()=>{const d=t.words.find(u=>u.id===Number(l.dataset.dictSay));d&&G.speakArabic(d.ar_vocalized,"m",d.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(l=>{l.addEventListener("click",async()=>{const d=Number(l.dataset.toggleFav),u=t.favorites.has(d),m=await en(a.studentId,d,u);m?t.favorites.add(d):t.favorites.delete(d),l.textContent=m?"★":"☆",l.classList.toggle("fav-active",m)})})}}const at={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",ar2ru:"📖 Словарь: арабский → русский",ru2ar:"🔤 Словарь: русский → арабский",listen_pick:"🎧 Аудирование",build_sentence:"🧱 Сборка предложений",cards:"🗂 Карточки и упражнения"};function _a(s){return s==="male"?"Мужская группа":s==="female"?"Женская группа":"Общая группа"}async function du(s,e){let t=k.from("groups").select("*").order("created_at",{ascending:!1});e||(t=t.eq("teacher_id",s));const{data:a,error:i}=await t;if(i)throw i;return a??[]}async function uu(s){const{data:e,error:t}=await k.from("groups").insert({teacher_id:s.teacherId,name:s.name.trim(),section:s.section,current_level_id:s.currentLevelId}).select("*").single();if(t)throw t;return e}async function hu(s,e){const{error:t}=await k.from("groups").update(e).eq("id",s);if(t)throw t}async function pu(s){const{data:e,error:t}=await k.rpc("regenerate_group_invite_code",{p_group_id:s});if(t)throw t;return String(e||"")}async function mu(s,e){const{error:t}=await k.from("group_members").delete().eq("group_id",s).eq("student_id",e);if(t)throw t}async function cr(s){const{data:e,error:t}=await k.rpc("get_group_gradebook",{p_group_id:s});if(t)throw t;return Array.isArray(e)?e:[]}async function fu(s){const{data:e,error:t}=await k.from("assignments").select("*").eq("group_id",s).order("created_at",{ascending:!1});if(t)throw t;return e??[]}async function gu(s){const{data:e,error:t}=await k.rpc("create_group_assignment",{p_group_id:s.groupId,p_lesson_id:s.lessonId,p_title:s.title,p_type:s.type,p_question_count:s.questionCount,p_instructions:s.instructions||null,p_due_date:s.dueDate||null,p_ref_body:s.refBody||null,p_notify:s.notify});if(t)throw t;return e}async function vu(s){const{error:e}=await k.from("assignments").delete().eq("id",s);if(e)throw e}async function _u(s){const[e,t]=await Promise.all([k.from("submissions").select("*, profiles(full_name)").eq("assignment_id",s).order("submitted_at",{ascending:!1}),k.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",s).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(t.error)throw t.error;return{quiz:e.data??[],written:t.data??[]}}async function bu(s){const{data:e,error:t}=await k.rpc("review_written_homework",{p_submission_id:s.submissionId,p_status:s.status,p_comment:s.comment});if(t)throw t;return e}async function yu(s,e){const{error:t}=await k.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",s);if(t)throw t}async function cn(s){if(!s.length)return[];const e=[];for(const t of s){const{data:a}=await k.storage.from("homework").createSignedUrl(t,3600);if(a?.signedUrl){const i=t.split("/");e.push({path:t,url:a.signedUrl,name:i[i.length-1]||"Файл"})}}return e}async function wu(s){const{data:e,error:t}=await k.rpc("send_teacher_message",{p_title:s.title,p_body:s.body,p_audience:s.audience,p_audience_ref:s.audienceRef,p_assignment_id:null});if(t)throw t;return(async()=>{try{let a=[];if(s.audience==="student"&&s.audienceRef)a=[s.audienceRef];else if(s.audience==="group"&&s.audienceRef){const{data:i}=await k.from("group_members").select("student_id").eq("group_id",s.audienceRef);a=(i??[]).map(r=>r.student_id)}a.length>0&&await k.functions.invoke("send-push",{body:{student_ids:a,title:s.title,body:s.body,data:{audience:s.audience}}})}catch{}})(),Number(e??0)}async function ku(s){const{data:e,error:t}=await k.from("messages").select("*").eq("sender_id",s).order("created_at",{ascending:!1}).limit(25);if(t)throw t;return e??[]}async function $u(s){const{data:e,error:t}=await k.from("group_members").select("group_id, groups(*)").eq("student_id",s);if(t)throw t;const a=[];for(const p of e??[])p.groups&&!p.groups.archived_at&&a.push(p.groups);if(!a.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const i=a.map(p=>p.id),[r,n,o,c]=await Promise.all([k.from("assignments").select("*").in("group_id",i).order("created_at",{ascending:!1}),k.from("submissions").select("*").eq("student_id",s),k.from("written_subs").select("*").eq("student_id",s),k.from("assignment_refs").select("assignment_id, body")]),l=r.data??[],d={};for(const p of n.data??[])d[p.assignment_id]=p;const u={};for(const p of o.data??[])u[p.assignment_id]=p;const m={};for(const p of c.data??[])p.body&&(m[p.assignment_id]=p.body);return{groups:a,assignments:l,quizSubs:d,writtenSubs:u,refs:m}}async function xu(s){const{error:e}=await k.rpc("leave_group",{p_group_id:s});if(e)throw e}async function Su(s){const{data:e,error:t}=await k.rpc("get_homework_questions",{p_assignment_id:s});if(t)throw t;return e??[]}async function Eu(s,e,t){const{data:a,error:i}=await k.rpc("submit_homework_quiz",{p_assignment_id:s,p_score:Math.round(e),p_answers:t??[]});if(i)throw i;return a}async function Tu(s,e,t){const a=Array.from(t).slice(0,10),i=[];for(let r=0;r<a.length;r++){const n=a[r],o=n.name.replace(/[^a-zA-Z0-9._-]/g,"_"),c=`${s}/${e}/${Date.now()}_${r+1}_${o}`,{error:l}=await k.storage.from("homework").upload(c,n,{upsert:!0,contentType:n.type||"image/jpeg"});if(l)throw l;i.push(c)}return i}async function Au(s){const{data:e,error:t}=await k.rpc("submit_written_homework",{p_assignment_id:s.assignmentId,p_note:s.note,p_files:s.files});if(t)throw t;return e}async function Lu(s){const{data:e,error:t}=await k.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",s).order("message_id",{ascending:!1}).limit(30);if(t)throw t;const a=[];for(const i of e??[])i.messages&&a.push({message_id:i.message_id,read_at:i.read_at,title:i.messages.title,body:i.messages.body,audience_label:i.messages.audience_label,assignment_id:i.messages.assignment_id,created_at:i.messages.created_at});return a.sort((i,r)=>i.created_at<r.created_at?1:-1),a}async function ta(s){await k.rpc("mark_message_read",{p_message_id:s})}async function Ru(){await k.rpc("mark_all_messages_read")}async function Iu(s,e){let t={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},a=null,i=[],r={},n=null;const o=async()=>{t=await $u(e.studentId),r={};for(const[l,d]of Object.entries(t.writtenSubs))d.files?.length&&(r[l]=await cn(d.files))},c=()=>{if(a){const l=a;s.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${h(at[l.type])}</span>
              <h3 style="margin:6px 0 0">${h(l.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,s.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{a=null,c()});const d=s.querySelector("#hw-runner-slot");d&&new Xt().mount(d,{exercises:i,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(u,m)=>{await Eu(l.id,u,m),a=null,n=`✓ Домашнее задание «${l.title}» сдано (${u}%)! Начислено +25 XP за первое выполнение.`,await o(),c(),await e.onChanged()}});return}s.innerHTML=`
      ${n?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${h(n)}</b></div>`:""}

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
                        <b>${h(l.name)}</b>
                        <div class="small muted">${h(_a(l.section))} · код ${h(l.invite_code)}</div>
                      </div>
                      <button type="button" class="btn outline sm" data-leave-group="${l.id}" data-group-name="${h(l.name)}">Выйти</button>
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
            ${t.assignments.map(l=>{const d=t.groups.find(m=>m.id===l.group_id)?.name||"Группа";if(l.type==="written"){const m=t.writtenSubs[l.id],p=r[l.id]??[],f=t.refs[l.id],g=m?m.status==="checked"?'<span class="badge ok">✓ Зачтено преподавателем</span>':m.status==="redo"?'<span class="badge danger-badge">↻ Отправлено на доработку</span>':'<span class="badge">⏳ Отправлено на проверку</span>':'<span class="badge">Не сдано</span>';return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${h(d)}</span>
                          <span class="badge">${h(at[l.type])}</span>
                          ${l.due_date?`<span class="small muted">Срок: <b>${h(l.due_date)}</b></span>`:""}
                        </div>
                        ${g}
                      </div>

                      <h4 style="margin:4px 0 6px;font-size:17px">${h(l.title)}</h4>
                      ${l.instructions?`<p class="small muted" style="margin:0 0 10px">${h(l.instructions)}</p>`:""}

                      ${m?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>Комментарий преподавателя:</b> ${h(m.teacher_comment)}
                             </div>`:""}

                      ${m&&f?`<div style="padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed var(--gold);margin-bottom:10px;font-size:14px">
                               <b>🔑 Эталон для самопроверки:</b>
                               <div style="margin-top:4px;white-space:pre-wrap">${h(f)}</div>
                             </div>`:""}

                      ${p.length?`<div class="small muted" style="margin-bottom:6px">Ваши загруженные фото тетради (${p.length}):</div>
                             <div class="row" style="gap:8px;margin-bottom:10px">
                               ${p.map(y=>y.name.toLowerCase().endsWith(".pdf")?`<a href="${h(y.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${h(y.name)}</a>`:`<a href="${h(y.url)}" target="_blank" rel="noopener">
                                          <img src="${h(y.url)}" alt="${h(y.name)}" style="width:76px;height:76px;object-fit:cover;border-radius:10px;border:1px solid var(--border)" />
                                        </a>`).join("")}
                             </div>`:""}

                      <details ${!m||m.status==="redo"?"open":""}>
                        <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                          ${m?"Обновить ответ или прикрепить новые фото тетради":"✍️ Сдать письменную работу / фото тетради (+25 XP)"}
                        </summary>
                        <form class="form-submit-written" data-asg-id="${l.id}" style="margin-top:10px">
                          <div class="field">
                            <label class="small">Письменный ответ или комментарий к работе</label>
                            <textarea
                              name="note"
                              rows="2"
                              class="admin-textarea"
                              placeholder="Можете написать арабский текст или комментарий к фото тетради..."
                            >${h(m?.note||"")}</textarea>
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
                        <span class="badge">${h(d)}</span>
                        <span class="badge">${h(at[l.type])}</span>
                        ${l.due_date?`<span class="small muted">Срок: <b>${h(l.due_date)}</b></span>`:""}
                      </div>
                      ${u?`<span class="badge ok">✓ Сдано: ${u.score}%</span>`:`<span class="badge">Вопросов: ${l.question_count}</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${h(l.title)}</h4>
                    ${l.instructions?`<p class="small muted" style="margin:0 0 10px">${h(l.instructions)}</p>`:""}
                    ${u?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>Комментарий преподавателя:</b> ${h(u.teacher_comment)}
                           </div>`:""}
                    <button type="button" class="btn sm" data-start-hw-quiz="${l.id}">
                      ${u?"Пройти повторно для улучшения балла":"▶ Начать выполнение (+25 XP)"}
                    </button>
                  </div>
                `}).join("")}
          </div>
        </section>
      `:""}
    `,s.querySelectorAll("[data-leave-group]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.leaveGroup||"",u=l.dataset.groupName||"группы";window.confirm(`Покинуть учебную группу «${u}»?`)&&(await xu(d),n=`Вы покинули группу «${u}».`,await o(),c(),await e.onChanged())})}),s.querySelectorAll("[data-start-hw-quiz]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.startHwQuiz||"",u=t.assignments.find(m=>m.id===d);if(u){l.setAttribute("disabled","true"),l.textContent="Загрузка заданий…";try{const m=await Su(d);if(!m.length){n="В выбранном уроке пока нет опубликованных тестовых упражнений этого типа.",c();return}a=u,i=m,c()}catch(m){n=`Ошибка загрузки задания: ${m.message}`,c()}}})}),s.querySelectorAll(".form-submit-written").forEach(l=>{l.addEventListener("submit",async d=>{d.preventDefault();const u=l.dataset.asgId||"",m=l.querySelector('textarea[name="note"]'),p=l.querySelector('input[type="file"]'),f=l.querySelector('button[type="submit"]'),g=(m?.value||"").trim(),y=p?.files,b=t.writtenSubs[u]?.files??[];if(!g&&(!y||y.length===0)&&b.length===0){n="Напишите ответ или прикрепите хотя бы одно фото тетради.",c();return}f&&(f.disabled=!0,f.textContent="Загрузка файлов в защищённое хранилище…");try{let _=[...b];if(y&&y.length>0){const w=await Tu(e.studentId,u,y);_=[...b,...w].slice(-10)}await Au({assignmentId:u,note:g,files:_}),n="✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!",await o(),c(),await e.onChanged()}catch(_){n=`Не удалось отправить работу: ${_.message}`,c()}})})};await o(),c()}const Ou={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function Cu(s,e){const t=e.profile,a=e.overview,i=La(t?.tz||"Europe/Moscow"),[r,n,o,c,l]=await Promise.all([k.from("lesson_progress").select("*").eq("student_id",e.userId),k.from("word_progress").select("*").eq("student_id",e.userId),k.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),k.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),k.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",i).maybeSingle()]),d=Is(),u=r.data??[],m=(a?.lessons??[]).filter(N=>N.status==="published"),p=new Set(m.map(N=>N.id)),f=new Set,g=new Set;for(const[N,W]of Object.entries(d)){const pe=Number(N);p.has(pe)&&(W.best_score>=ve&&f.add(pe),W.golden&&g.add(pe))}for(const N of u)p.has(N.lesson_id)&&((N.best_score>=ve||N.completed_at)&&f.add(N.lesson_id),N.golden&&g.add(N.lesson_id));const y=Math.max(1,m.length),b=Math.min(100,Math.round(f.size/y*100)),_=n.data??[],w=_.filter(N=>Ts(N)).length,$=_.filter(N=>N.stage>0&&N.stage<3&&!N.known).length,R=o.data??[],L=R.filter(N=>N.passed&&N.exams?.scope!=="placement").length,S=c.data??[],E=S.filter(N=>N.day===i).reduce((N,W)=>N+W.amount,0),T=!!l.data?.completed_at,A=a?.levels.find(N=>N.id===t?.current_level_id)||a?.levels.find(N=>N.number===1)||a?.levels.find(N=>N.number===0)||null,z=a?.modules.find(N=>N.id===t?.current_module_id)||a?.modules.find(N=>N.level_id===A?.id)||null,F=e.progression??null,x=F?m.filter(N=>F.unlockedLessonIds.has(N.id)):m,j=x.find(N=>!f.has(N.id))||x[0]||null;let B="Рекомендация",ne="Продолжайте движение по программе",ye="Выберите следующий урок или выполните тренировку слов.",q="К обучению →",H=()=>e.onOpenTab("study");t?.placement_completed_at?!t?.daily_goal||!T?(B="Ежедневная норма",ne=t?.daily_goal?"Закройте сегодняшнюю норму слов":"Выберите комфортный темп изучения слов",ye="Интервальное повторение закрепляет лексику в долговременной памяти и приносит +50 XP в день.",q="Перейти к практике →",H=()=>e.onOpenTab("practice")):j&&!f.has(j.id)?(B="Следующий урок",ne=j.title,ye="Пройдите урок и закройте итоговую проверку на 90%+, чтобы получить золотую отметку.",q="Открыть урок →",H=()=>e.onOpenLesson(j)):(B="Контроль знаний",ne="Проверьте себя на экзамене главы или модуля",ye="Закрепите изученный материал контрольным экзаменом с таймером (+40 XP).",q="Перейти к экзаменам →",H=()=>e.onOpenTab("exams")):(B="Определение уровня",ne="Пройдите Вступительное тестирование",ye=`Узнайте свой точный стартовый уровень (от Уровня ${a?.levels[0]?.number??1} до Уровня 5), чтобы не повторять знакомые темы.`,q="Определить уровень →",H=()=>e.onOpenTab("exams"));const se=[{title:"Первый шаг",sub:"Завершён первый урок программы",unlocked:f.size>=1},{title:"Золотой стандарт",sub:"Урок сдан на 90%+ без подсказок",unlocked:g.size>=1},{title:"Постоянство",sub:"Серия занятий от 3 дней подряд",unlocked:(t?.streak??0)>=3},{title:"Крепкий словарь",sub:"Закреплено 25+ арабских слов",unlocked:w>=25},{title:"Испытание пройдено",sub:"Успешно сдан контрольный экзамен",unlocked:L>=1},{title:"Модуль освоен",sub:"Пройдено 12+ уроков курса",unlocked:f.size>=12}],_e=t?.role==="teacher"||t?.role==="admin",re=t?.role==="admin",Se=re?"Администратор":t?.role==="teacher"?"Преподаватель":"Ученик";s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${h(e.flash)}</div>`:""}

    <!-- Шапка профиля и настройки -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;align-items:flex-start;gap:12px">
        <div>
          <div class="row" style="gap:8px">
            <span class="badge ok">${t?.study_mode==="group"?"В группе с преподавателем":"Самостоятельное обучение"}</span>
            <span class="badge">${Se}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${h(t?.full_name||e.userEmail)}</h1>
          <p class="small muted" style="margin:0">${h(e.userEmail)}</p>
          <p class="small muted" style="margin:4px 0 0">
            Текущий уровень: <b style="color:var(--ink)">${h(A?.title||"Уровень 1")}</b>
            ${z?` · Модуль: <b style="color:var(--ink)">${h(z.title)}</b>`:""}
          </p>
        </div>

        <div class="row" style="gap:8px">
          <button type="button" class="btn outline sm" id="prof-open-settings">
            ${Qr} <span>Настройки профиля</span>
          </button>
          ${t?.role==="admin"||t?.role==="teacher"||t?.study_mode==="group"?`<button type="button" class="btn outline sm" id="prof-open-live">
                   ${Oa} <span>Эфир</span>
                 </button>`:""}
          <button type="button" class="btn outline sm" id="btn-signout">Выйти</button>
        </div>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>Общий прогресс по опубликованной программе</span>
          <b>${f.size} из ${m.length} уроков (${b}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${b}%"></div></div>
      </div>
    </section>

    ${_e?`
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
              ${nn} <span>Кабинет преподавателя</span>
            </button>
            ${re?`<button type="button" class="btn sm" id="prof-open-admin">
                     ${on} <span>Администрирование</span>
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
        <div style="font-size:28px;font-weight:800;color:var(--ok);margin:4px 0">${w}</div>
        <div class="small muted">Выучено · На закреплении: <b>${$}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Экзамены и тесты</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${L}</div>
        <div class="small muted">Успешно сдано · Попыток: <b>${R.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Активность и опыт</div>
        <div style="font-size:28px;font-weight:800;color:var(--brand);margin:4px 0">${t?.streak??0} дн.</div>
        <div class="small muted">Всего: <b>${t?.xp??0} XP</b> · Сегодня: <b>+${E}</b></div>
      </div>
    </div>

    <!-- Достижения ученика -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0">Достижения</h3>
        <span class="badge ok">Открыто: ${se.filter(N=>N.unlocked).length} из ${se.length}</span>
      </div>
      <div class="ach-grid">
        ${se.map(N=>`
          <div class="ach-chip ${N.unlocked?"unlocked":""}">
            <div class="ach-dot">${N.unlocked?"✓":"•"}</div>
            <div>
              <div class="ach-title">${h(N.title)}</div>
              <div class="small muted">${h(N.sub)}</div>
            </div>
          </div>
        `).join("")}
      </div>
    </section>

    <!-- Персональная рекомендация -->
    <section class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)">
      <div class="row" style="justify-content:space-between;gap:12px">
        <div>
          <span class="badge ok">${h(B)}</span>
          <h3 style="margin:8px 0 4px">${h(ne)}</h3>
          <p class="small muted" style="margin:0">${h(ye)}</p>
        </div>
        <button type="button" class="btn gold sm" id="cab-rec-btn">${h(q)}</button>
      </div>
    </section>

    <!-- Учебные группы преподавателя и домашние задания -->
    <div id="student-groups-hw-slot"></div>

    <!-- История занятий и настройки уровня -->
    <div class="srs-top-cards">
      <section class="card">
        <h3 style="margin:0 0 10px">История занятий</h3>
        ${S.length===0&&R.length===0?'<p class="small muted" style="margin:0">Завершите урок, ежедневную норму, домашнее задание или экзамен — здесь появится хронология ваших занятий.</p>':`
          <div class="list-stack">
            ${S.map(N=>{const W=new Date(N.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"});return`
                  <div class="admin-item-row" style="padding:10px 12px">
                    <div>
                      <b>${h(Ou[N.source]||N.source)}</b>
                      <div class="small muted">${h(W)}</div>
                    </div>
                    <span class="badge ok">+${N.amount} XP</span>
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
  `,s.querySelector("#btn-signout")?.addEventListener("click",e.onSignOut),s.querySelector("#prof-open-settings")?.addEventListener("click",e.onOpenSettings),s.querySelector("#cab-open-settings-card")?.addEventListener("click",e.onOpenSettings),s.querySelector("#prof-open-live")?.addEventListener("click",e.onOpenLive),s.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),s.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),s.querySelector("#cab-open-placement")?.addEventListener("click",()=>e.onOpenTab("exams")),s.querySelector("#cab-rec-btn")?.addEventListener("click",H);const De=s.querySelector("#student-groups-hw-slot");De&&await Iu(De,{studentId:e.userId,harakatMode:t?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}class Pu{selectedIndex=0;selectedForm="isolated";mount(e,t){const a=t.letters??[],i=t.harakat??[],r=t.audio_map??{};if(!a.length){e.innerHTML='<p class="muted">Материалы алфавита ещё не добавлены.</p>';return}const n=()=>{const o=a[this.selectedIndex]||a[0],c=[["isolated","Отдельно"],["initial","В начале"],["medial","В середине"],["final","В конце"]],l=o.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${a.map((u,m)=>`
            <button type="button" class="alpha-tab ${m===this.selectedIndex?"active":""}" data-letter-idx="${m}">
              <span class="ar alpha-tab-char">${h(u.char)}</span>
              <span>${h(u.name_ru)}</span>
            </button>
          `).join("")}
        </div>

        <div class="card alpha-spotlight">
          <div class="alpha-main">
            <div class="alpha-glyph-box">
              <div class="ar alpha-big-glyph">${h(o.char)}</div>
              <button type="button" class="btn outline sm" data-speak="${h(o.name_ar)}">
                ${ae} <span>${h(o.name_ru)} (${h(o.name_ar)})</span>
              </button>
            </div>
            <div class="alpha-details">
              <div class="row">
                <span class="badge ${o.connects_left?"ok":"warn"}">
                  ${o.connects_left?"✓ Соединяется с обеих сторон":"⊘ Не соединяется слева"}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">Звучание: ${h(o.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${h(o.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">4 позиции в слове (нажмите для прописи):</div>
              <div class="forms-grid">
                ${c.map(([u,m])=>`
                  <button type="button" class="form-box ${this.selectedForm===u?"active":""}" data-form-key="${u}">
                    <span class="ar form-glyph">${h(o.forms[u])}</span>
                    <span class="small muted">${m}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">Чтение слогов с краткими гласными (нажмите, чтобы услышать):</div>
              <div class="row">
                ${o.syllables.map(u=>`
                  <button type="button" class="syllable-btn" data-speak="${h(u)}">
                    <span class="ar">${h(u)}</span>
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
              <p class="small muted" style="margin:2px 0 0">Обведите форму «${h(l)}» пальцем, стилусом или мышью по контуру на строке.</p>
            </div>
            <div class="row">
              <button type="button" class="btn outline sm" id="canvas-clear">Очистить лист</button>
            </div>
          </div>
          <div class="canvas-wrap">
            <canvas id="trace-canvas" width="640" height="220"></canvas>
          </div>
        </div>

        ${i.length?`
          <h3 style="margin:22px 0 10px">Три краткие гласные (харакаты)</h3>
          <div class="grid" style="margin-top:0">
            ${i.map(u=>`
              <div class="card">
                <div class="row" style="justify-content:space-between">
                  <b>${h(u.name)}</b>
                  <button type="button" class="syllable-btn sm" data-speak="${h(u.sample)}">
                    <span class="ar">${h(u.sample)}</span>
                  </button>
                </div>
                <p class="small muted" style="margin:8px 0 0">${h(u.desc)}</p>
              </div>
            `).join("")}
          </div>
        `:""}
      `,e.querySelectorAll("[data-letter-idx]").forEach(u=>{u.addEventListener("click",()=>{this.selectedIndex=Number(u.dataset.letterIdx||0),this.selectedForm="isolated",n()})}),e.querySelectorAll("[data-form-key]").forEach(u=>{u.addEventListener("click",()=>{this.selectedForm=u.dataset.formKey||"isolated",n()})}),e.querySelectorAll("[data-speak]").forEach(u=>{u.addEventListener("click",()=>{const m=u.dataset.speak||"";G.speakArabic(m,"m",r[m]||null)})});const d=e.querySelector("#trace-canvas");d&&(this.initTracingCanvas(d,l),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(d,l)}))};n()}initTracingCanvas(e,t){const a=e.getContext("2d");if(!a)return;const i=e.width,r=e.height;a.clearRect(0,0,i,r),a.save(),a.strokeStyle="rgba(15, 110, 86, 0.25)",a.setLineDash([8,6]),a.lineWidth=2,a.beginPath(),a.moveTo(32,r*.68),a.lineTo(i-32,r*.68),a.stroke(),a.setLineDash([]),a.fillStyle="rgba(15, 110, 86, 0.55)",a.font="600 13px Manrope, sans-serif",a.textAlign="right",a.fillText("← направление письма справа налево",i-36,26),a.fillStyle="rgba(15, 110, 86, 0.16)",a.font='700 126px "Noto Naskh Arabic", "Amiri", serif',a.textAlign="center",a.textBaseline="alphabetic",a.direction="rtl",a.fillText(t,i/2,r*.68),a.restore();let n=!1;const o=l=>{const d=e.getBoundingClientRect();return{x:(l.clientX-d.left)*e.width/d.width,y:(l.clientY-d.top)*e.height/d.height}};e.onpointerdown=l=>{n=!0,e.setPointerCapture(l.pointerId);const d=o(l);a.strokeStyle="#0f6e56",a.lineWidth=7,a.lineCap="round",a.lineJoin="round",a.beginPath(),a.moveTo(d.x,d.y)},e.onpointermove=l=>{if(!n)return;const d=o(l);a.lineTo(d.x,d.y),a.stroke()};const c=()=>{n=!1};e.onpointerup=c,e.onpointercancel=c}}class ju{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;playingSectionId=null;activeLineId=null;mount(e,t){this.harakat=t.initialHarakat,this.tab="main",this.rootFilter=null;const{bundle:a}=t,i=a.lesson.lesson_type==="alphabet",r=a.sections.some(m=>m.kind==="dialog"),n=a.sections.some(m=>m.kind==="text")||a.lesson.lesson_type==="reading",o=Y.prefs.lang,c=m=>C(o,m),l=c(i?"les_tab_alphabet":n&&!r?"les_tab_reading":n&&r?"les_tab_dialog_text":"les_tab_dialog"),d=new Map(t.characters.map(m=>[m.id,m])),u=()=>{G.stop(),this.playingSectionId=null,this.activeLineId=null;const m=[["main",l],["vocabulary",`${c("les_tab_vocab")} (${a.words.length})`],["grammar",c("les_tab_grammar")],["exercises",`${c("les_tab_exercises")} (${a.exercises.length})`],["final_check",c("les_tab_final")]];e.innerHTML=`
        <div class="lesson-topbar">
          <button type="button" class="btn outline sm" id="lesson-back">${h(c("les_back"))}</button>
          <div class="row">
            <div class="seg-group" role="group">
              ${[["full",c("les_harakat_full")],["endings",c("les_harakat_endings")],["plain",c("les_harakat_plain")]].map(([f,g])=>`<button type="button" class="seg-btn ${this.harakat===f?"active":""}" data-harakat="${f}">${h(g)}</button>`).join("")}
            </div>
            <button type="button" class="seg-btn ${this.showTranslation?"active":""}" id="toggle-tr">
              ${h(this.showTranslation?c("les_tr_on"):c("les_tr_off"))}
            </button>
          </div>
        </div>

        <section class="card lesson-banner">
          <div class="row" style="justify-content:space-between">
            <span class="badge ok">${h(c(i?"les_tab_alphabet":n&&!r?"les_tab_reading":"les_main_course"))} · ~${a.lesson.estimated_min} ${h(c("study_min"))}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,30px)">${h(a.lesson.title)}</h1>
          ${a.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${h(X(a.lesson.title_ar,this.harakat))}</div>`:""}
          ${a.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${h(a.lesson.summary)}</p>`:""}
        </section>

        ${a.sources.length?this.renderIslamicSources(a.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${m.map(([f,g])=>`<button type="button" class="ltab ${this.tab===f?"active":""}" data-ltab="${f}">${g}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{G.stop(),t.onBack()}),e.querySelectorAll("[data-harakat]").forEach(f=>{f.addEventListener("click",()=>{this.harakat=f.dataset.harakat||"full",u()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,u()}),e.querySelectorAll("[data-ltab]").forEach(f=>{f.addEventListener("click",()=>{this.tab=f.dataset.ltab||"main",u()})}),e.querySelectorAll("[data-speak-source]").forEach(f=>{f.addEventListener("click",()=>{const g=f.dataset.speakSource||"",y=f.dataset.sourceAudio||null,b=f.dataset.sourceType==="quran";G.speakArabic(g,"m",y,!b)})});const p=e.querySelector("#lesson-tab-body");if(p)if(this.tab==="main")if(i){const f=a.sections.find(g=>g.kind==="alphabet");new Pu().mount(p,f?.config||{})}else this.renderDialogs(p,a,d);else this.tab==="vocabulary"?this.renderVocabulary(p,a,t.studentId,t):this.tab==="grammar"?this.renderGrammar(p,a):this.tab==="exercises"?new Xt().mount(p,{exercises:a.exercises,harakatMode:this.harakat,finalCheckMode:!1}):this.tab==="final_check"&&this.renderFinalCheck(p,t)};u()}renderIslamicSources(e){return e.map(t=>{let a=t.title;if(t.source_type==="quran"&&t.surah_name_ru&&t.ayah_from){const i=t.ayah_to&&t.ayah_to!==t.ayah_from?`${t.ayah_from}–${t.ayah_to}`:`${t.ayah_from}`;a=`Священный Коран · Сура ${t.surah_number} «${t.surah_name_ru}», аят ${i}`}else t.source_type==="hadith"&&t.collection_name&&(a=`Хадис · ${t.collection_name}${t.hadith_number?`, № ${t.hadith_number}`:""} (${t.authenticity_grade==="sahih"?"достоверный — сахих":t.authenticity_grade||""})`);return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">${h(C(Y.prefs.lang,"les_source_verified"))}</span>
                ${t.source_type==="quran"?`<span class="badge">${h(C(Y.prefs.lang,"les_reciter_husary"))}</span>`:""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${h(t.ar_text)}"
                data-source-audio="${h(t.audio_url||"")}"
                data-source-type="${h(t.source_type)}"
              >
                ${ae} <span>${h(C(Y.prefs.lang,"les_listen"))}</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${h(X(t.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${h(t.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${h(a)}</div>
          </aside>
        `}).join("")}renderDialogs(e,t,a){const i=t.sections.filter(l=>l.kind==="dialog"||l.kind==="text"),r=t.lesson.lesson_type==="reading",n=i.length>0?i.map(l=>({id:l.id,kind:l.kind==="text"||r?"text":"dialog",title:l.title,titleAr:l.title_ar,lines:t.lines.filter(d=>d.section_id===l.id)})):[{id:0,kind:r?"text":"dialog",title:r?"Текст для чтения":"Диалог урока",titleAr:null,lines:t.lines}],o=n.every(l=>l.kind==="text"),c=()=>{const l=Y.prefs.lang,d=u=>C(l,u);e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${h(d(o?"les_reading_hint":"les_dialog_hint"))}
        </p>
        ${n.map(u=>u.kind==="text"?`
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${h(u.title)}</h3>
                      ${u.titleAr?`<div class="ar small muted">${h(X(u.titleAr,this.harakat))}</div>`:""}
                    </div>
                    <div class="row" style="gap:8px">
                      ${this.showTranslation?`
                        <div class="seg-group" role="group">
                          <button type="button" class="seg-btn ${this.readingTrMode==="paragraph"?"active":""}" data-tr-mode="paragraph">${h(d("les_tr_paragraph"))}</button>
                          <button type="button" class="seg-btn ${this.readingTrMode==="sentences"?"active":""}" data-tr-mode="sentences">${h(d("les_tr_sentences"))}</button>
                        </div>
                      `:""}
                      <button type="button" class="btn sm ${this.playingSectionId===u.id?"gold":""}" data-play-scene="${u.id}">
                        ${this.playingSectionId===u.id?`${Bi} <span>${h(d("les_stop"))}</span>`:`${Di} <span>${h(d("les_play_all_text"))}</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${u.lines.map((m,p)=>`
                            <div class="reading-sentence-row ${this.activeLineId===m.id?"speaking":""}" data-line-id="${m.id}">
                              <div class="reading-sentence-num">${p+1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${h(X(m.ar_vocalized,this.harakat))}</div>
                                <div class="reading-ru-line">${h(m.ru)}</div>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `:`
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${u.lines.map(m=>`<span class="reading-sentence ${this.activeLineId===m.id?"speaking":""}" data-line-id="${m.id}" title="Нажмите, чтобы прослушать это предложение">${h(X(m.ar_vocalized,this.harakat))}</span>`).join(" ")}
                      </div>
                      ${this.showTranslation?`
                        <div class="reading-divider" aria-hidden="true"><span>${h(d("les_tr_divider"))}</span></div>
                        <div class="reading-tr-prose">
                          ${u.lines.map(m=>`<span class="reading-tr-sentence ${this.activeLineId===m.id?"speaking":""}" data-line-id="${m.id}">${h(m.ru)}</span>`).join(" ")}
                        </div>
                      `:""}
                    </div>
                  `}
                </article>
              `:`
              <div class="card" style="margin-bottom:16px">
                <div class="row" style="justify-content:space-between;margin-bottom:14px">
                  <div>
                    <h3 style="margin:0">${h(u.title)}</h3>
                    ${u.titleAr?`<div class="ar small muted">${h(X(u.titleAr,this.harakat))}</div>`:""}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId===u.id?"gold":""}" data-play-scene="${u.id}">
                    ${this.playingSectionId===u.id?`${Bi} <span>${h(d("les_stop"))}</span>`:`${Di} <span>${h(d("les_play_all_dialog"))}</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${u.lines.map(m=>{const p=m.character_id?a.get(m.character_id):void 0,f=p?.name_ru||"",g=m.speaker_name_ar||p?.name_ar||"",y=this.activeLineId===m.id;return`
                        <div class="dlg-line slot-${m.speaker_slot} ${y?"speaking":""}" data-line-id="${m.id}">
                          <div class="dlg-avatar slot-${m.speaker_slot}">
                            <span class="ar">${h((g||"أ").slice(0,1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${h(f)}</span>
                              ${g?`<span class="ar small muted">${h(X(g,this.harakat))}</span>`:""}
                            </div>
                            <div class="ar dlg-ar">${h(X(m.ar_vocalized,this.harakat))}</div>
                            ${this.showTranslation?`<div class="dlg-ru">${h(m.ru)}</div>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `).join("")}
      `,e.querySelectorAll("[data-tr-mode]").forEach(u=>{u.addEventListener("click",()=>{this.readingTrMode=u.dataset.trMode||"paragraph",c()})}),e.querySelectorAll("[data-line-id]").forEach(u=>{u.addEventListener("click",()=>{const m=Number(u.dataset.lineId),p=t.lines.find(f=>f.id===m);p&&(this.playingSectionId=null,this.activeLineId=p.id,c(),G.speakArabic(p.ar_vocalized,p.voice,p.audio_url).then(()=>{this.activeLineId===p.id&&(this.activeLineId=null,c())}))})}),e.querySelectorAll("[data-play-scene]").forEach(u=>{u.addEventListener("click",()=>{const m=Number(u.dataset.playScene);if(this.playingSectionId===m){G.stop(),this.playingSectionId=null,this.activeLineId=null,c();return}const p=n.find(f=>f.id===m);p&&(this.playingSectionId=m,G.playDialogSequence(p.lines,f=>{this.activeLineId=f,f===null&&(this.playingSectionId=null),c()}))})})};c()}renderVocabulary(e,t,a,i){const r=[...new Set(t.words.map(d=>d.root).filter(d=>!!d))],n=this.rootFilter?t.words.filter(d=>d.root===this.rootFilter):t.words,o=Ra(),c=i?.practicedWordIds??new Set,l=t.words.filter(d=>c.has(d.id)).length;e.innerHTML=`
      ${t.words.length>0&&i?.onPracticeLessonWords?`
        <div class="card" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <b>Закрепление слов урока в Практике</b>
            <div class="small muted">Изучено в Практике: <b>${l}</b> из <b>${t.words.length}</b> (для перехода между главами нужно ≥ 70% слов главы)</div>
          </div>
          <button type="button" class="btn sm" id="lesson-practice-words">Тренировать слова урока →</button>
        </div>
      `:""}
      ${r.length?`
        <div class="card" style="margin-bottom:14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">🌿 Навигатор арабских корней урока (нажмите, чтобы увидеть однокоренные слова):</div>
          <div class="row">
            <button type="button" class="seg-btn ${this.rootFilter===null?"active":""}" data-root="">Все слова (${t.words.length})</button>
            ${r.map(d=>`<button type="button" class="seg-btn ${this.rootFilter===d?"active":""}" data-root="${h(d)}"><span class="ar">${h(d)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${n.map(d=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${d.part_of_speech?`<span class="badge">${h(Aa(d.part_of_speech))}</span>`:""}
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
                  ${ae}
                </button>
              </div>
            </div>

            <div class="ar vocab-ar">${h(X(d.ar_vocalized,this.harakat))}</div>
            ${d.transcription?`<div class="small muted">[${h(d.transcription)}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${h(d.ru)}</div>`:""}

            <div class="vocab-meta">
              ${d.plural_ar?`<div><span class="muted">Мн. ч.:</span> <span class="ar" style="font-size:18px">${h(X(d.plural_ar,this.harakat))}</span></div>`:""}
              ${d.root?`<div><span class="muted">Корень:</span> <button type="button" class="link-chip ar" data-root="${h(d.root)}">${h(d.root)}</button></div>`:""}
            </div>

            ${d.grammar_notes?`<p class="small muted" style="margin:8px 0 0">${h(d.grammar_notes)}</p>`:""}

            ${d.examples.length?`
              <div class="vocab-examples">
                ${d.examples.map(u=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${h(u.ar_vocalized)}" data-speak-we-url="${h(u.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${h(X(u.ar_vocalized,this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${ae}</span>
                    </div>
                    ${this.showTranslation?`<div class="small muted">${h(u.ru)}</div>`:""}
                  </div>
                `).join("")}
              </div>
            `:""}
          </article>
        `).join("")}
      </div>
    `,e.querySelector("#lesson-practice-words")?.addEventListener("click",()=>{i?.onPracticeLessonWords?.()}),e.querySelectorAll("[data-root]").forEach(d=>{d.addEventListener("click",()=>{const u=d.dataset.root||"";this.rootFilter=u||null,this.renderVocabulary(e,t,a,i)})}),e.querySelectorAll("[data-fav-word]").forEach(d=>{d.addEventListener("click",async()=>{const u=Number(d.dataset.favWord),m=await en(a,u,o.has(u));m?o.add(u):o.delete(u),d.textContent=m?"★":"☆",d.classList.toggle("fav-active",m)})}),e.querySelectorAll("[data-speak-word]").forEach(d=>{d.addEventListener("click",()=>{const u=Number(d.dataset.speakWord),m=t.words.find(p=>p.id===u);m&&G.speakArabic(m.ar_vocalized,"m",m.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(d=>{d.addEventListener("click",()=>{const u=d.dataset.speakWe||"",m=d.dataset.speakWeUrl||null;G.speakArabic(u,"m",m)})})}renderGrammar(e,t){if(!t.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=t.grammar.map(a=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${h(a.title)}</h2>
        ${a.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${h(a.title_ar)}</div>`:""}
        <div class="gram-prose">${cd(a.explanation_md)}</div>

        ${(a.tables_json||[]).map(i=>`
          <div class="table-wrap" style="margin-top:16px">
            ${i.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${h(i.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${i.headers.map(r=>`<th>${h(r)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${i.rows.map(r=>`<tr>${r.map(n=>/[\u0600-\u06FF]/.test(n)?`<td class="ar" style="font-size:20px">${h(X(n,this.harakat))}</td>`:`<td>${h(n)}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(a.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">Сравнение конструкций</h3>
          <div class="list-stack">
            ${a.comparisons_json.map(i=>`
              <div class="compare-box">
                <div class="compare-pair">
                  <div class="ar" style="font-size:20px">${h(i.left)}</div>
                  <div style="font-weight:800;color:var(--brand)">↔</div>
                  <div class="ar" style="font-size:20px">${h(i.right)}</div>
                </div>
                <div class="small muted" style="margin-top:6px">${h(i.note)}</div>
              </div>
            `).join("")}
          </div>
        `:""}

        ${(a.examples_json||[]).length?`
          <h3 style="margin:18px 0 8px">Примеры с озвучкой</h3>
          <div class="list-stack">
            ${a.examples_json.map(i=>`
              <div class="gram-example" data-speak-gram="${h(i.ar)}" data-speak-gram-url="${h(i.audio_url||"")}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${h(X(i.ar,this.harakat))}</div>
                  <span class="muted">${ae}</span>
                </div>
                <div class="muted small">${h(i.ru)}</div>
              </div>
            `).join("")}
          </div>
        `:""}
      </section>
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(a=>{a.addEventListener("click",()=>{G.speakArabic(a.dataset.speakGram||"","m",a.dataset.speakGramUrl||null)})})}renderFinalCheck(e,t){const a=t.bundle.exercises.filter(i=>i.type!=="pronunciation_repeat");e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">⭐ Итоговая проверка урока без подсказок</h3>
        <p class="small muted" style="margin:0 0 12px">
          Вопросы идут подряд без подсказок и без раскрытия ответов до завершения. Для зачёта урока и открытия следующего урока наберите от <b>${ve}%</b> (от <b>90%</b> — золотой статус).
        </p>
        <button type="button" class="btn gold" id="start-final-check">Начать проверку (${a.length} заданий)</button>
      </div>
      <div id="final-runner-slot"></div>
    `,e.querySelector("#start-final-check")?.addEventListener("click",()=>{const i=e.querySelector("#final-runner-slot");i&&new Xt().mount(i,{exercises:a,harakatMode:this.harakat,finalCheckMode:!0,onComplete:async(r,n)=>{await zc(t.studentId,t.bundle.lesson.id,r,n.map(l=>({prompt:l.prompt,yours:l.yours,expected:l.expected}))),await t.onProgressUpdated();const o=r>=ve,c=document.createElement("div");c.className="card",c.style.marginBottom="14px",c.style.borderColor=o?"var(--ok)":"var(--danger)",c.innerHTML=`
            <span class="badge ${o?"ok":"danger-badge"}">
              ${o?`✓ Урок зачтён (${r}%) · Следующий шаг открыт`:`Пока не зачтено (${r}% из нужных ${ve}%)`}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${o?"Отличная работа! Теперь закрепите слова урока в Практике (для перехода между главами нужно ≥ 70% слов главы) или вернитесь к списку уроков модуля.":`Изучите разбор ошибок ниже и пройдите проверку повторно на ${ve}%+, чтобы открыть следующий урок.`}
            </p>
            <div class="row" style="gap:8px">
              ${t.bundle.words.length>0&&t.onPracticeLessonWords?'<button type="button" class="btn sm" id="final-practice-words">Закрепить слова урока →</button>':""}
              <button type="button" class="btn outline sm" id="final-back-module">← К урокам модуля</button>
            </div>
          `,i.prepend(c),c.querySelector("#final-practice-words")?.addEventListener("click",()=>{t.onPracticeLessonWords?.()}),c.querySelector("#final-back-module")?.addEventListener("click",()=>{G.stop(),t.onBack()})}})})}}const dr='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';async function qu(s){document.getElementById("ar-notif-backdrop")?.remove();const e=document.createElement("div");e.id="ar-notif-backdrop",e.className="settings-backdrop",e.innerHTML=`
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top">✕</button>
      </div>
      <div id="notif-body-slot">
        <p class="small muted">Загрузка уведомлений…</p>
      </div>
    </div>
  `,document.body.appendChild(e);const t=()=>{e.remove()};e.addEventListener("click",n=>{n.target===e&&t()}),e.querySelector("#notif-close-top")?.addEventListener("click",t);const a=e.querySelector("#notif-body-slot");if(!a)return;let i=[];const r=()=>{const n=i.filter(o=>!o.read_at).length;if(s.onUnreadChanged(n),!i.length){a.innerHTML=`
        <p class="small muted" style="margin:8px 0 16px">
          У вас пока нет уведомлений. Здесь будут появляться сообщения от преподавателя, новые домашние задания и результаты проверки ваших письменных работ.
        </p>
        <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
      `,a.querySelector("#notif-done-btn")?.addEventListener("click",t);return}a.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <span class="small muted">Непрочитанных: <b>${n}</b></span>
        ${n>0?'<button type="button" class="btn outline sm" id="notif-read-all">Отметить все прочитанными</button>':""}
      </div>
      <div class="list-stack" style="max-height:58vh;overflow-y:auto;margin-bottom:14px">
        ${i.map(o=>{const c=!o.read_at;return`
              <div
                class="notif-card ${c?"unread":""}"
                data-notif-id="${h(o.message_id)}"
                style="padding:12px 14px;border-radius:14px;border:1.5px solid ${c?"var(--brand)":"var(--border)"};background:${c?"var(--brand-soft)":"var(--bg)"}"
              >
                <div class="row" style="justify-content:space-between;margin-bottom:4px">
                  <div class="row" style="gap:6px">
                    ${c?'<span class="badge ok">Новое</span>':""}
                    ${o.audience_label?`<span class="badge">${h(o.audience_label)}</span>`:""}
                  </div>
                  <span class="small muted">${new Date(o.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}</span>
                </div>
                <div style="font-weight:800;margin-bottom:4px">${h(o.title)}</div>
                ${o.body?`<div class="small" style="white-space:pre-wrap;opacity:.92">${h(o.body)}</div>`:""}
                ${o.assignment_id?`<div style="margin-top:8px">
                         <button type="button" class="btn sm" data-goto-hw="${h(o.message_id)}">Открыть задание →</button>
                       </div>`:o.audience_label&&o.audience_label.includes("эфир")||o.body.includes("#live")?`<div style="margin-top:8px">
                         <button type="button" class="btn gold sm" data-goto-live="${h(o.message_id)}">📹 Войти в прямой эфир →</button>
                       </div>`:""}
              </div>
            `}).join("")}
      </div>
      <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
    `,a.querySelector("#notif-done-btn")?.addEventListener("click",t),a.querySelector("#notif-read-all")?.addEventListener("click",async()=>{await Ru();const o=new Date().toISOString();i=i.map(c=>({...c,read_at:c.read_at||o})),r()}),a.querySelectorAll("[data-notif-id]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.notifId||"",l=i.find(d=>d.message_id===c);l&&!l.read_at&&(l.read_at=new Date().toISOString(),await ta(c),r())})}),a.querySelectorAll("[data-goto-hw]").forEach(o=>{o.addEventListener("click",async c=>{c.stopPropagation();const l=o.dataset.gotoHw||"";await ta(l),s.onUnreadChanged(i.filter(d=>!d.read_at&&d.message_id!==l).length),t(),s.onOpenHomework()})}),a.querySelectorAll("[data-goto-live]").forEach(o=>{o.addEventListener("click",async c=>{c.stopPropagation();const l=o.dataset.gotoLive||"";await ta(l),s.onUnreadChanged(i.filter(d=>!d.read_at&&d.message_id!==l).length),t(),s.onOpenLive&&s.onOpenLive()})})};try{i=await Lu(s.studentId),r()}catch(n){a.innerHTML=`<p class="small muted">Не удалось загрузить уведомления: ${h(n.message)}</p>`}}function Nu(s,e){const t=Y.prefs.lang,a=b=>C(t,b),i=e.overview,r=e.progression,n=i?.lessons??[],o=i?.chapters??[],c=i?.modules??[],l=i?.levels??[];let d=e.selectedLevelId;if(d===null||!l.some(b=>b.id===d)){const b=e.profile?.current_level_id?l.find($=>$.id===e.profile?.current_level_id&&(!r||r.unlockedLevelIds.has($.id))):void 0,_=l.find($=>c.some(R=>R.level_id===$.id)&&(!r||r.unlockedLevelIds.has($.id))),w=l.find($=>c.some(R=>R.level_id===$.id));d=(b??_??w??l[0])?.id??null}const u=e.activeModuleId!==null?c.find(b=>b.id===e.activeModuleId):void 0,m=u?r?.modules.get(u.id):void 0;if(u&&(!m||m.unlocked)){const b=l.find(S=>S.id===u.level_id),_=o.filter(S=>S.module_id===u.id),w=_.flatMap(S=>n.filter(E=>E.chapter_id===S.id)),$=w.filter(S=>!!r?.lessons.get(S.id)?.passed).length,R=w.length>0?Math.round($/w.length*100):0,L=Array.isArray(u.objectives)?u.objectives:[];s.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${h(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">${h(a("study_all_modules"))}</button>
        <div class="row" style="gap:8px">
          ${b?`<span class="badge">${h(b.code)} · ${h(b.title)}</span>`:""}
          <span class="badge ok">${h(a("study_credited"))}: ${$}/${w.length} (${R}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${h(u.title)}</h1>
        ${u.title_ar?`<div class="ar" style="font-size:24px;color:var(--brand)">${h(u.title_ar)}</div>`:""}
        ${u.description?`<p class="small muted" style="margin:8px 0 0">${h(u.description)}</p>`:""}
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${R}%"></div>
        </div>
        ${L.length>0?`
          <details class="mod-objectives">
            <summary class="small">Цели обучения модуля (${L.length})</summary>
            <ul>
              ${L.map(S=>`<li class="small muted">${h(String(S))}</li>`).join("")}
            </ul>
          </details>
        `:""}
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${_.map(S=>{const E=r?.chapters.get(S.id),T=!E||E.unlocked,A=n.filter(F=>F.chapter_id===S.id),z=A.filter(F=>!!r?.lessons.get(F.id)?.passed).length;return`
              <section class="card chapter-group-card ${T?"":"is-locked"}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${h(S.title)}</div>
                      ${T?E?.completed?`<span class="badge ok">${va} <span>${h(a("study_chapter_done"))}</span></span>`:"":`<span class="badge lock-badge">${fe} <span>${h(a("home_in_order"))}</span></span>`}
                    </div>
                    ${S.theme?`<div class="small muted">${h(S.theme)}</div>`:""}
                  </div>
                  <span class="badge ${z===A.length&&A.length>0?"ok":""}">
                    ${z}/${A.length} ур.
                  </span>
                </div>

                ${!T&&E?.lockReason?`<div class="gate-lock-note">${fe} <span>${h(E.lockReason)}</span></div>`:""}

                <div class="list-stack" style="margin-top:10px">
                  ${A.map(F=>{const x=r?.lessons.get(F.id),j=!x||x.unlocked,B=F.lesson_type==="alphabet"?a("study_lesson_alphabet"):F.lesson_type==="reading"?a("study_lesson_reading"):a("study_lesson_dialog");return`
                        <button
                          type="button"
                          class="lesson-row-btn ${j?"":"is-locked"}"
                          data-study-lesson="${F.id}"
                          ${j?"":"disabled"}
                        >
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${h(B)}</span>
                              <span class="small muted">~${F.estimated_min} ${h(a("study_min"))}</span>
                              ${x&&x.bestScore>0?x.golden?`<span class="badge ok">${h(a("study_golden"))} · ${x.bestScore}%</span>`:x.passed?`<span class="badge ok">${h(a("study_passed"))} · ${x.bestScore}%</span>`:`<span class="badge warn">${x.bestScore}% (≥ ${ve}%)</span>`:j?"":`<span class="badge lock-badge">${fe} <span>${h(a("home_locked"))}</span></span>`}
                            </div>
                            <div class="lesson-row-title">${h(F.title)}</div>
                            ${F.title_ar?`<div class="ar small muted lesson-row-ar">${h(F.title_ar)}</div>`:""}
                            ${!j&&T&&x?.lockReason?`<div class="small muted" style="margin-top:3px">${h(x.lockReason)}</div>`:""}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">${j?"→":fe}</span>
                        </button>
                      `}).join("")}
                </div>

                ${T&&E?`
                  <div class="chapter-gate-box">
                    <div class="chapter-gate-title">Рубеж главы (для перехода к следующей главе):</div>
                    <div class="chapter-gate-steps">
                      <div class="gate-step-chip ${E.lessonsOk?"done":""}">
                        <span>${E.lessonsOk?"✓":"1."} Уроки (≥ ${ve}%): <b>${E.lessonsPassed}/${E.lessonsTotal}</b></span>
                      </div>
                      <div class="gate-step-chip ${E.wordsOk?"done":""}">
                        <span>${E.wordsOk?"✓":"2."} Слова в Практике (≥ 70%): <b>${E.wordsPracticed}/${E.wordsTotal}</b> (${E.wordsPct}%)</span>
                      </div>
                      ${E.chapterExamId?`<div class="gate-step-chip ${E.examPassed?"done":""}">
                               <span>${E.examPassed?"✓":"3."} Экзамен главы (≥ 80%): <b>${E.examPassed?"Сдан":E.examReady?"Открыт":"По очереди"}</b></span>
                             </div>`:""}
                    </div>
                    <div class="row" style="margin-top:10px;gap:8px">
                      ${E.wordsTotal>0&&e.onPracticeChapterWords?`<button
                               type="button"
                               class="btn ${!E.wordsOk&&E.lessonsOk?"":"outline"} sm"
                               data-practice-chapter="${S.id}"
                             >
                               ${E.wordsOk?"Повторить слова главы":`Закрепить слова главы (нужно ещё ${Math.max(1,E.wordsRequired-E.wordsPracticed)}) →`}
                             </button>`:""}
                      ${E.chapterExamId&&e.onOpenExam?E.examReady?`<button
                                 type="button"
                                 class="btn ${E.examPassed?"outline":"gold"} sm"
                                 data-open-exam="${h(E.chapterExamId)}"
                               >
                                 ${E.examPassed?"Пересдать экзамен главы":"Сдать экзамен главы →"}
                               </button>`:'<span class="small muted">Экзамен главы откроется после сдачи уроков и 70% слов</span>':""}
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
              <h3 style="margin:8px 0 4px">${h(m.moduleExamTitle||"Итоговый экзамен модуля")}</h3>
              <p class="small muted" style="margin:0">
                ${m.examPassed?"Экзамен модуля успешно сдан (80%+). Следующий модуль программы разблокирован!":m.examReady?"Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.":`Завершите все главы модуля (${m.chaptersCompleted} из ${m.chaptersTotal}), чтобы получить допуск к итоговому экзамену модуля.`}
              </p>
            </div>
            ${m.examReady?`<button type="button" class="btn ${m.examPassed?"outline":"gold"} sm" data-open-exam="${h(m.moduleExamId)}">
                     ${m.examPassed?"Пройти ещё раз":"Сдать экзамен модуля →"}
                   </button>`:""}
          </div>
        </section>
      `:""}
    `,s.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),s.querySelectorAll("[data-study-lesson]").forEach(S=>{S.addEventListener("click",()=>{const E=Number(S.dataset.studyLesson),T=r?.lessons.get(E);if(T&&!T.unlocked)return;const A=n.find(z=>z.id===E);A&&e.onOpenLesson(A)})}),s.querySelectorAll("[data-practice-chapter]").forEach(S=>{S.addEventListener("click",()=>{const E=Number(S.dataset.practiceChapter),T=_.find(F=>F.id===E),A=r?.chapters.get(E);if(!T||!A||!e.onPracticeChapterWords)return;const z=A.unpracticedWordIds.length>0?A.unpracticedWordIds:A.wordIds;e.onPracticeChapterWords(T.title,z,A.wordIds)})}),s.querySelectorAll("[data-open-exam]").forEach(S=>{S.addEventListener("click",()=>{const E=S.dataset.openExam;E&&e.onOpenExam&&e.onOpenExam(E)})});return}const p=l.find(b=>b.id===d)??l[0],f=p?r?.levels.get(p.id):void 0,g=p?c.filter(b=>b.level_id===p.id):[],y=g.flatMap(b=>o.filter(_=>_.module_id===b.id).flatMap(_=>n.filter(w=>w.chapter_id===_.id)));s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${h(e.flash)}</div>`:""}

    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">${h(a("study_title"))}</h1>
        <p class="small muted" style="margin:0">${h(a("study_sub"))}</p>
      </div>
    </div>

    ${l.length>1?`
      <div class="level-switcher-wrap" style="margin-top:12px">
        <div class="level-pills" role="tablist" aria-label="Уровни программы">
          ${l.map(b=>{const _=c.filter(S=>S.level_id===b.id).length,w=p?.id===b.id,$=r?.levels.get(b.id),R=!$||$.unlocked,L=b.status==="published"&&_>0;return`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${w}"
                  class="level-pill ${w?"active":""} ${L?"":"soon"}"
                  data-study-level="${b.id}"
                >
                  <span class="level-pill-code">${R?"":`${fe} `}${h(b.code)}</span>
                  <span class="level-pill-name">${h(b.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
                  ${L?`<span class="level-pill-cnt">${_} мод.</span>`:'<span class="level-pill-cnt">Скоро</span>'}
                </button>
              `}).join("")}
        </div>
      </div>
    `:""}

    ${p?`
      <div class="active-level-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ${p.status==="published"&&g.length>0?"ok":""}">
              ${p.cefr_hint?h(p.cefr_hint)+" · ":""}${p.status==="published"&&g.length>0?`${y.length} уроков в программе`:"В разработке"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${Jr(p.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${h(p.title)}</h2>
          ${p.description?`<p class="small muted" style="margin:4px 0 0">${h(p.description)}</p>`:""}
        </div>
      </div>

      ${f&&!f.unlocked&&f.lockReason?`<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${fe} <span>${h(f.lockReason)}</span></div></div>`:""}

      ${g.length>0?`
        <div class="modules-grid">
          ${g.map(b=>{const _=r?.modules.get(b.id),w=!_||_.unlocked,$=o.filter(T=>T.module_id===b.id),R=$.flatMap(T=>n.filter(A=>A.chapter_id===T.id)),L=R.filter(T=>!!r?.lessons.get(T.id)?.passed).length,S=R.filter(T=>!!r?.lessons.get(T.id)?.golden).length,E=R.length>0?Math.round(L/R.length*100):0;return`
                <button
                  type="button"
                  class="card module-card ${w?"":"is-locked"}"
                  data-study-module="${b.id}"
                  ${w?"":"disabled"}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${$.length} гл. · ${R.length} ур.</span>
                    ${w?_?.completed?`<span class="badge ok">${va} <span>${h(a("home_completed"))}</span></span>`:S>0?`<span class="badge ok">${h(a("study_golden"))}: ${S}</span>`:L>0?`<span class="badge ok">${E}%</span>`:`<span class="small muted">${h(a("study_module_word"))} ${b.number}</span>`:`<span class="badge lock-badge">${fe} <span>${h(a("home_in_order"))}</span></span>`}
                  </div>
                  <div class="module-card-title">${h(b.title)}</div>
                  ${b.title_ar?`<div class="ar module-card-ar">${h(b.title_ar)}</div>`:""}
                  ${b.description?`<p class="small muted module-card-desc">${h(b.description)}</p>`:""}

                  <div class="module-card-footer">
                    ${!w&&_?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${fe} <span>${h(_.lockReason)}</span></div>`:""}
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${E}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">${h(a("home_passed_of"))}: <b>${L}</b> / ${R.length}</span>
                      <span class="module-card-cta">${h(a(w?"study_open_lessons":"home_locked"))}</span>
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
                  ${f.examPassed?"✓ Выпускной экзамен уровня сдан":f.examReady?"Выпускной экзамен открыт":"Выпускной рубеж уровня"}
                </span>
                <h3 style="margin:8px 0 4px">${h(f.levelExamTitle||"Выпускной экзамен уровня")}</h3>
                <p class="small muted" style="margin:0">
                  ${f.examPassed?"Поздравляем! Вы успешно защитили весь уровень.":f.examReady?"Все модули уровня завершены! Сдайте выпускной экзамен уровня на 80%+.":`Завершите все модули уровня (${f.modulesCompleted} из ${f.modulesTotal}), чтобы открыть выпускной экзамен.`}
                </p>
              </div>
              ${f.examReady?`<button type="button" class="btn ${f.examPassed?"outline":"gold"} sm" data-open-level-exam="${h(f.levelExamId)}">
                       ${f.examPassed?"Пройти ещё раз":"Сдать выпускной экзамен →"}
                     </button>`:""}
            </div>
          </section>
        `:""}
      `:`
        <div class="card" style="margin-top:12px">
          <p class="muted" style="margin:0">
            Модули для <b>${h(p.title)}</b> готовятся к публикации по утверждённой методической программе.
          </p>
        </div>
      `}
    `:""}
  `,s.querySelectorAll("[data-study-level]").forEach(b=>{b.addEventListener("click",()=>{e.onSelectLevel(Number(b.dataset.studyLevel))})}),s.querySelectorAll("[data-study-module]").forEach(b=>{b.addEventListener("click",()=>{const _=Number(b.dataset.studyModule),w=r?.modules.get(_);w&&!w.unlocked||(e.onSelectModule(_),window.scrollTo(0,0))})}),s.querySelector("[data-open-level-exam]")?.addEventListener("click",b=>{const _=b.currentTarget.dataset.openLevelExam;_&&e.onOpenExam&&e.onOpenExam(_)})}const sa={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function Mu(s,e){s.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let t;try{t=await or()}catch(u){s.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${h(u.message)}</p></div>`;return}const a={male:{mode:t.male.mode,selected:new Set(t.male.students.filter(u=>u.on).map(u=>u.id)),query:"",inviteText:"",dirty:!1},female:{mode:t.female.mode,selected:new Set(t.female.students.filter(u=>u.on).map(u=>u.id)),query:"",inviteText:"",dirty:!1}};let i=null;const r=u=>{const m=a[u],p=t[u].students;return[m.mode==="all"?p.length:p.filter(g=>m.selected.has(g.id)).length,p.length]},n=u=>{const[m,p]=r(u);return p===0?"В этом отделении пока нет учеников":m>0?`Доступ к эфиру и ссылку получат: ${m} из ${p}`:"Никто из отделения не получит доступ к эфиру"},o=`${window.location.origin}${window.location.pathname}#live`,c=u=>{const m=a[u],p=t[u].students,f=m.mode==="selected",[g]=r(u),y=m.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${u}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${h(sa[u])}</h3>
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
              value="${h(m.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${u}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${u}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${u}">
            ${p.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':p.map(b=>{const _=y&&!b.name.toLowerCase().includes(y);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${h(b.name.toLowerCase())}"
                          ${_?"hidden":""}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${u}"
                            value="${h(b.id)}"
                            ${m.selected.has(b.id)?"checked":""}
                          />
                          <span style="font-weight:700;flex:1">${h(b.name)}</span>
                          <span class="badge">${h(b.group)}</span>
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
          ${h(n(u))}
        </div>

        <button
          type="button"
          class="btn sm"
          data-lv-save="${u}"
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
              data-lv-msg="${u}"
              value="${h(m.inviteText)}"
            />
          </div>
          <button
            type="button"
            class="btn gold sm"
            data-lv-send="${u}"
            style="width:100%"
            ${g>0&&!m.dirty?"":"disabled"}
          >
            ${m.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${g} уч.`}
          </button>
        </div>
      </section>
    `},l=u=>{const m=a[u],[p]=r(u),f=s.querySelector(`[data-lv-counter="${u}"]`);f&&(f.textContent=n(u),f.style.color=p>0?"var(--ok)":"var(--danger)");const g=s.querySelector(`[data-lv-save="${u}"]`);g&&(g.disabled=!m.dirty,g.textContent=m.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const y=s.querySelector(`[data-lv-send="${u}"]`);y&&(y.disabled=!(p>0&&!m.dirty),y.textContent=m.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${p} уч.`)},d=()=>{s.innerHTML=`
      ${i?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${h(i)}</b></div>`:""}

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
    `,s.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),s.querySelectorAll("[data-lv-mode]").forEach(u=>{u.addEventListener("click",()=>{const m=u.dataset.lvMode,p=u.dataset.val;a[m].mode!==p&&(a[m].mode=p,a[m].dirty=!0,d())})}),s.querySelectorAll("[data-lv-search]").forEach(u=>{u.addEventListener("input",()=>{const m=u.dataset.lvSearch;a[m].query=u.value;const p=u.value.trim().toLowerCase();s.querySelectorAll(`[data-lv-list="${m}"] .lv-student-row`).forEach(f=>{const g=f.dataset.stName||"";f.hidden=!!p&&!g.includes(p)})})}),s.querySelectorAll("[data-lv-msg]").forEach(u=>{u.addEventListener("input",()=>{const m=u.dataset.lvMsg;a[m].inviteText=u.value})}),s.querySelectorAll("[data-lv-check]").forEach(u=>{u.addEventListener("change",()=>{const m=u.dataset.lvCheck;u.checked?a[m].selected.add(u.value):a[m].selected.delete(u.value),a[m].dirty=!0,l(m)})}),s.querySelectorAll("[data-lv-bulk]").forEach(u=>{u.addEventListener("click",()=>{const m=u.dataset.sec,p=u.dataset.lvBulk==="all";s.querySelectorAll(`[data-lv-list="${m}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(f=>{f.checked=p,p?a[m].selected.add(f.value):a[m].selected.delete(f.value)}),a[m].dirty=!0,l(m)})}),s.querySelectorAll("[data-lv-save]").forEach(u=>{u.addEventListener("click",async()=>{const m=u.dataset.lvSave,p=a[m];u.disabled=!0,u.textContent="Сохранение…";try{await iu(m,p.mode,[...p.selected]),t=await or(),p.mode=t[m].mode,p.selected=new Set(t[m].students.filter(f=>f.on).map(f=>f.id)),p.dirty=!1,i=`✓ Настройки допуска к эфиру (${sa[m]}) сохранены.`,d()}catch(f){i=`Ошибка сохранения: ${f.message}`,d()}})}),s.querySelectorAll("[data-lv-send]").forEach(u=>{u.addEventListener("click",async()=>{const m=u.dataset.lvSend,p=a[m],[f]=r(m);if(!(p.dirty||f===0)&&window.confirm(`Отправить приглашение на прямой эфир (${f} уч. · ${sa[m]})?`)){u.disabled=!0,u.textContent="Отправка…";try{const g=p.inviteText.trim(),y=(g?`${g}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${o}`,b=await ru({title:"🔴 Прямой эфир урока в Видеоклассе",body:y,section:m});p.inviteText="",i=`✓ Приглашение на эфир отправлено допущенным ученикам (${b} уч.).`,d()}catch(g){i=`Ошибка рассылки: ${g.message}`,d()}}})})};d()}class Uu{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,t){const a=t.profile?.role==="admin";if(!(a||t.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let r=[],n=[],o=[],c={quiz:[],written:[]},l={},d=[];const u=async()=>{r=await du(t.userId,a);const f=r.filter(g=>!g.archived_at);if((!this.selectedGroupId||!r.some(g=>g.id===this.selectedGroupId))&&(this.selectedGroupId=f[0]?.id??r[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?n=await cr(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(n=await cr(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(o=await fu(this.selectedGroupId),this.selectedAssignmentId&&!o.some(g=>g.id===this.selectedAssignmentId)?this.selectedAssignmentId=o[0]?.id??null:!this.selectedAssignmentId&&o.length>0&&(this.selectedAssignmentId=o[0].id),this.selectedAssignmentId){c=await _u(this.selectedAssignmentId),l={};for(const g of c.written)g.files?.length&&(l[g.id]=await cn(g.files))}else c={quiz:[],written:[]},l={};this.subTab==="messages"&&(d=await ku(t.userId))},m=async()=>{try{await u(),p()}catch(f){this.flash=`Ошибка: ${f.message}`,p()}},p=()=>{const f=t.overview?.levels??[],g=(t.overview?.lessons??[]).filter(_=>_.status==="published"),y=r.find(_=>_.id===this.selectedGroupId)??null;e.innerHTML=`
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
              👥 Учебные группы (${r.filter(_=>!_.archived_at).length})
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
                 <b>${h(this.flash)}</b>
               </div>`:""}

        <div id="teacher-sub-slot"></div>
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>t.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>t.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>t.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(_=>{_.addEventListener("click",()=>{this.subTab=_.dataset.tTab||"groups",this.flash=null,m()})});const b=e.querySelector("#teacher-sub-slot");b&&(this.subTab==="groups"?this.renderGroupsTab(b,r,f,t.userId,m):this.subTab==="gradebook"?this.renderGradebookTab(b,r,y,n,m):this.subTab==="homework"?this.renderHomeworkTab(b,r,y,g,o,c,l,m):this.subTab==="live_audience"?Mu(b,{onEnterLiveClassroom:()=>{t.onOpenLiveClassroom&&t.onOpenLiveClassroom()}}):this.renderMessagesTab(b,r,n,d,m))};await m()}renderGroupsTab(e,t,a,i,r){e.innerHTML=`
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
                  ${a.map(n=>`<option value="${n.id}">${h(n.title)}</option>`).join("")}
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
          ${t.map(n=>{const o=a.find(l=>l.id===n.current_level_id),c=!!n.archived_at;return`
                <article class="card" style="${c?"opacity:.68":""}">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px">
                    <span class="badge ${c?"":"ok"}">${c?"В архиве":h(_a(n.section))}</span>
                    <span class="small muted">${new Date(n.created_at).toLocaleDateString("ru-RU")}</span>
                  </div>
                  <h3 style="margin:0 0 4px">${h(n.name)}</h3>
                  <div class="small muted" style="margin-bottom:12px">
                    Уровень: <b>${h(o?.title||"Любой уровень")}</b>
                  </div>

                  <div style="padding:10px 12px;border-radius:12px;background:var(--bg);border:1.5px dashed var(--brand);margin-bottom:12px">
                    <div class="small muted">Код приглашения для учеников:</div>
                    <div class="row" style="justify-content:space-between;margin-top:4px">
                      <code style="font-size:22px;font-weight:800;letter-spacing:2px;color:var(--brand)">${h(n.invite_code)}</code>
                      <div class="row" style="gap:6px">
                        <button type="button" class="btn outline sm" data-copy-code="${h(n.invite_code)}">Код</button>
                        <button type="button" class="btn outline sm" data-copy-link="${h(n.invite_code)}" title="Скопировать ссылку-приглашение">Ссылка</button>
                        <button type="button" class="btn outline sm" title="Сгенерировать новый код" data-regen-code="${n.id}">↻</button>
                      </div>
                    </div>
                  </div>

                  <div class="row" style="gap:8px">
                    <button type="button" class="btn sm" data-open-gradebook="${n.id}">📊 Журнал</button>
                    <button type="button" class="btn outline sm" data-open-hw="${n.id}">✍️ Задания</button>
                    <button type="button" class="btn outline sm" data-toggle-archive="${n.id}" data-archived="${c?"1":"0"}">
                      ${c?"Вернуть из архива":"В архив"}
                    </button>
                  </div>
                </article>
              `}).join("")}
        </div>
      `}
    `,e.querySelector("#form-create-group")?.addEventListener("submit",async n=>{n.preventDefault();const o=new FormData(n.target),c=String(o.get("name")||"").trim(),l=String(o.get("section")||""),d=l==="male"||l==="female"?l:null,u=String(o.get("level_id")||""),m=u?Number(u):null;if(c)try{const p=await uu({teacherId:i,name:c,section:d,currentLevelId:m});this.selectedGroupId=p.id,this.flash=`✓ Группа «${p.name}» создана! Код приглашения для учеников: ${p.invite_code}`,await r()}catch(p){this.flash=`Ошибка создания группы: ${p.message}`,await r()}}),e.querySelectorAll("[data-copy-code]").forEach(n=>{n.addEventListener("click",async()=>{const o=n.dataset.copyCode||"";try{await navigator.clipboard.writeText(o),n.textContent="✓ Код",window.setTimeout(()=>{n.textContent="Код"},1500)}catch{this.flash=`Код приглашения: ${o}`,await r()}})}),e.querySelectorAll("[data-copy-link]").forEach(n=>{n.addEventListener("click",async()=>{const o=n.dataset.copyLink||"",c=`${window.location.origin}${window.location.pathname}?invite=${encodeURIComponent(o)}`;try{await navigator.clipboard.writeText(c),n.textContent="✓ Ссылка",window.setTimeout(()=>{n.textContent="Ссылка"},1500)}catch{this.flash=`Ссылка-приглашение: ${c}`,await r()}})}),e.querySelectorAll("[data-regen-code]").forEach(n=>{n.addEventListener("click",async()=>{const o=n.dataset.regenCode||"";if(!o)return;const c=await pu(o);this.flash=`✓ Выпущен новый код приглашения группы: ${c}`,await r()})}),e.querySelectorAll("[data-open-gradebook]").forEach(n=>{n.addEventListener("click",()=>{this.selectedGroupId=n.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,r()})}),e.querySelectorAll("[data-open-hw]").forEach(n=>{n.addEventListener("click",()=>{this.selectedGroupId=n.dataset.openHw||null,this.subTab="homework",this.flash=null,r()})}),e.querySelectorAll("[data-toggle-archive]").forEach(n=>{n.addEventListener("click",async()=>{const o=n.dataset.toggleArchive||"",c=n.dataset.archived==="1";await hu(o,{archived_at:c?null:new Date().toISOString()}),this.flash=c?"Группа возвращена из архива.":"Группа перенесена в архив.",await r()})})}renderGradebookTab(e,t,a,i,r){if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const n=i.reduce((l,d)=>l+d.words_learned,0),o=i.length?Math.round(n/i.length):0,c=i.reduce((l,d)=>l+d.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${t.map(l=>`<option value="${l.id}" ${l.id===a?.id?"selected":""}>${h(l.name)} · код ${h(l.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${a?`<span class="badge ok">Код входа: ${h(a.invite_code)} · ${h(_a(a.section))}</span>`:""}
        </div>
      </section>

      <div class="grid" style="margin-top:0;margin-bottom:16px">
        <div class="card">
          <div class="small muted">Учеников в группе</div>
          <div style="font-size:28px;font-weight:800">${i.length}</div>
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

      ${i.length===0?`<div class="card">
               <h3 style="margin:0 0 6px">В этой группе пока нет учеников</h3>
               <p class="small muted" style="margin:0">
                 Передайте ученикам код приглашения <b>${h(a?.invite_code||"")}</b> — после ввода кода в Личном кабинете они появятся в этом журнале.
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
                    <b>${h(l.full_name||"Ученик")}</b>
                    <div class="small muted">В группе с ${new Date(l.joined_at).toLocaleDateString("ru-RU")}</div>
                  </td>
                  <td><span class="badge">${h(l.level_title||"Уровень 0")}</span></td>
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
                    ${l.last_active?`<div class="small muted">был(а): ${h(l.last_active)}</div>`:""}
                  </td>
                  <td>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" data-dm-student="${l.student_id}" data-dm-name="${h(l.full_name||"Ученик")}">✉️</button>
                      <button type="button" class="btn outline sm" title="Исключить из группы" data-kick-student="${l.student_id}" data-kick-name="${h(l.full_name||"Ученик")}">✕</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      `}
    `,e.querySelector("#gb-group-select")?.addEventListener("change",l=>{this.selectedGroupId=l.target.value||null,r()}),e.querySelectorAll("[data-dm-student]").forEach(l=>{l.addEventListener("click",()=>{this.dmTargetStudent={id:l.dataset.dmStudent||"",name:l.dataset.dmName||"Ученик"},this.subTab="messages",r()})}),e.querySelectorAll("[data-kick-student]").forEach(l=>{l.addEventListener("click",async()=>{if(!a)return;const d=l.dataset.kickStudent||"",u=l.dataset.kickName||"Ученик";window.confirm(`Исключить ученика «${u}» из группы «${a.name}»?`)&&(await mu(a.id,d),this.flash=`Ученик «${u}» удалён из группы.`,await r())})})}renderHomeworkTab(e,t,a,i,r,n,o,c){if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const l=r.find(d=>d.id===this.selectedAssignmentId)??null;e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Группа для домашних заданий:</label>
            <select id="hw-group-select" class="admin-select">
              ${t.map(d=>`<option value="${d.id}" ${d.id===a?.id?"selected":""}>${h(d.name)}</option>`).join("")}
            </select>
          </div>
          <span class="badge">Всего заданий группы: ${r.length}</span>
        </div>

        <details style="margin-top:12px">
          <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
            + Назначить новое домашнее задание группе «${h(a?.name||"")}»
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
                  ${Object.keys(at).map(d=>`<option value="${d}">${h(at[d])}</option>`).join("")}
                </select>
              </div>
            </div>

            <div class="grid" style="margin-top:0">
              <div class="field">
                <label class="small">Привязка к уроку (необязательно)</label>
                <select name="lesson_id" class="admin-select">
                  <option value="">По всему уровню группы</option>
                  ${i.map(d=>`<option value="${d.id}">${h(d.title)}</option>`).join("")}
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

      ${r.length===0?'<div class="card"><p class="small muted" style="margin:0">Для этой группы пока не назначено ни одного домашнего задания. Нажмите «+ Назначить новое домашнее задание» выше.</p></div>':`
        <div class="srs-top-cards">
          <!-- Левая колонка: список заданий -->
          <section class="card">
            <h3 style="margin:0 0 10px">Задания группы</h3>
            <div class="list-stack">
              ${r.map(d=>{const u=d.id===l?.id,m=i.find(p=>p.id===d.lesson_id);return`
                    <div class="admin-item-row" style="cursor:pointer;border-color:${u?"var(--brand)":"var(--border)"};background:${u?"var(--brand-soft)":"var(--bg)"}" data-pick-asg="${d.id}">
                      <div>
                        <div class="row" style="gap:6px;margin-bottom:4px">
                          <span class="badge">${h(at[d.type]||d.type)}</span>
                          ${d.due_date?`<span class="small muted">до ${h(d.due_date)}</span>`:""}
                        </div>
                        <b>${h(d.title)}</b>
                        ${m?`<div class="small muted">Урок: ${h(m.title)}</div>`:""}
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
                <span class="badge ok">${h(at[l.type])}</span>
                ${l.due_date?`<span class="small muted">Срок: <b>${h(l.due_date)}</b></span>`:""}
              </div>
              <h3 style="margin:0 0 6px">${h(l.title)}</h3>
              ${l.instructions?`<p class="small muted" style="margin:0 0 14px">${h(l.instructions)}</p>`:""}

              ${l.type==="written"?this.renderWrittenSubmissionsReview(n.written,o):this.renderQuizSubmissionsReview(n.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",d=>{this.selectedGroupId=d.target.value||null,this.selectedAssignmentId=null,c()}),e.querySelector("#form-create-hw")?.addEventListener("submit",async d=>{if(d.preventDefault(),!a)return;const u=new FormData(d.target),m=String(u.get("title")||"").trim(),p=String(u.get("type")||"written")||"written",f=String(u.get("lesson_id")||""),g=f?Number(f):null,y=Number(u.get("question_count")||8),b=String(u.get("due_date")||"").trim()||null,_=String(u.get("instructions")||"").trim(),w=String(u.get("ref_body")||"").trim(),$=u.get("notify")!==null;if(!m)return;const R=await gu({groupId:a.id,lessonId:g,title:m,type:p,questionCount:y,instructions:_,dueDate:b,refBody:w,notify:$});this.selectedAssignmentId=R.id,this.flash=`✓ Домашнее задание «${R.title}» опубликовано${$?" и отправлено ученикам в уведомления":""}!`,await c()}),e.querySelectorAll("[data-pick-asg]").forEach(d=>{d.addEventListener("click",u=>{u.target.closest("[data-del-asg]")||(this.selectedAssignmentId=d.dataset.pickAsg||null,c())})}),e.querySelectorAll("[data-del-asg]").forEach(d=>{d.addEventListener("click",async u=>{u.stopPropagation();const m=d.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await vu(m),this.selectedAssignmentId===m&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await c())})}),e.querySelectorAll("[data-review-ws]").forEach(d=>{d.addEventListener("click",async()=>{const u=d.dataset.reviewWs||"",m=d.dataset.status||"checked",f=e.querySelector(`#ws-comment-${u}`)?.value||"";await bu({submissionId:u,status:m,comment:f}),this.flash=m==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await c()})}),e.querySelectorAll("[data-save-qcomment]").forEach(d=>{d.addEventListener("click",async()=>{const u=d.dataset.saveQcomment||"",m=e.querySelector(`#qz-comment-${u}`);await yu(u,m?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await c()})})}renderWrittenSubmissionsReview(e,t){return e.length?`
      <div class="list-stack">
        ${e.map(a=>{const i=t[a.id]??[],r=a.status==="checked"?'<span class="badge ok">✓ Зачтено</span>':a.status==="redo"?'<span class="badge danger-badge">↻ На доработку</span>':'<span class="badge">⏳ Ждёт проверки</span>';return`
              <div style="padding:14px;border-radius:14px;border:1px solid var(--border);background:var(--bg)">
                <div class="row" style="justify-content:space-between;margin-bottom:6px">
                  <b>${h(a.profiles?.full_name||"Ученик")}</b>
                  <div class="row" style="gap:6px">
                    ${a.late?'<span class="badge danger-badge">Сдано после срока</span>':""}
                    ${r}
                  </div>
                </div>
                <div class="small muted" style="margin-bottom:8px">
                  Отправлено: ${new Date(a.updated_at).toLocaleString("ru-RU")}
                </div>
                ${a.note?`<div style="padding:10px 12px;border-radius:10px;background:var(--surface);border:1px solid var(--border);margin-bottom:10px;white-space:pre-wrap">${h(a.note)}</div>`:""}
                ${i.length?`<div class="small muted" style="margin-bottom:6px">Прикреплённые фото тетради / файлы (${i.length}):</div>
                       <div class="row" style="gap:10px;margin-bottom:10px">
                         ${i.map(n=>n.name.toLowerCase().endsWith(".pdf")?`<a href="${h(n.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${h(n.name)}</a>`:`<a href="${h(n.url)}" target="_blank" rel="noopener" title="Открыть фото в полном размере">
                                    <img src="${h(n.url)}" alt="${h(n.name)}" style="width:96px;height:96px;object-fit:cover;border-radius:10px;border:1.5px solid var(--border)" />
                                  </a>`).join("")}
                       </div>`:""}
                <div class="field" style="margin-bottom:8px">
                  <input
                    id="ws-comment-${a.id}"
                    value="${h(a.teacher_comment||"")}"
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
              <b>${h(t.profiles?.full_name||"Ученик")}</b>
              <span class="badge ${t.score>=75?"ok":"danger-badge"}">Результат: ${t.score}%</span>
            </div>
            <div class="small muted" style="margin-bottom:8px">
              Сдано: ${new Date(t.submitted_at).toLocaleString("ru-RU")}
            </div>
            <div class="row" style="gap:8px">
              <input
                id="qz-comment-${t.id}"
                value="${h(t.teacher_comment||"")}"
                placeholder="Комментарий преподавателя..."
                style="flex:1;padding:8px 11px;border-radius:10px;border:1px solid var(--border);background:var(--surface)"
              />
              <button type="button" class="btn outline sm" data-save-qcomment="${t.id}">Сохранить</button>
            </div>
          </div>
        `).join("")}
      </div>
    `:'<p class="small muted" style="margin:0">Пока никто из учеников не прошёл этот тест.</p>'}renderMessagesTab(e,t,a,i,r){const n=this.dmTargetStudent;e.innerHTML=`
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
                ${n?`<option value="student:${h(n.id)}" selected>Лично ученику: ${h(n.name)}</option>`:""}
                ${t.filter(o=>!o.archived_at).map(o=>`<option value="group:${o.id}">Группа: ${h(o.name)}</option>`).join("")}
                <option value="section:male">Все мужские группы (братья)</option>
                <option value="section:female">Все женские группы (сёстры)</option>
                <option value="all:">Все ученики моих групп</option>
                ${a.filter(o=>!n||o.student_id!==n.id).map(o=>`<option value="student:${o.student_id}">Лично: ${h(o.full_name||"Ученик")}</option>`).join("")}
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
          <h3 style="margin:0 0 10px">История отправленных уведомлений (${i.length})</h3>
          ${i.length===0?'<p class="small muted" style="margin:0">Вы ещё не отправляли объявлений ученикам.</p>':`
            <div class="list-stack" style="max-height:420px;overflow-y:auto">
              ${i.map(o=>`
                <div style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;margin-bottom:4px">
                    <span class="badge">${h(o.audience_label||o.audience)}</span>
                    <span class="small muted">${new Date(o.created_at).toLocaleString("ru-RU")}</span>
                  </div>
                  <b>${h(o.title)}</b>
                  ${o.body?`<div class="small muted" style="margin-top:4px;white-space:pre-wrap">${h(o.body)}</div>`:""}
                </div>
              `).join("")}
            </div>
          `}
        </section>
      </div>
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.target),l=String(c.get("audience_combo")||"all:"),[d,u]=l.split(":"),m=d||"all",p=u||null,f=String(c.get("title")||"").trim(),g=String(c.get("body")||"").trim();if(!f)return;const y=await wu({title:f,body:g,audience:m,audienceRef:p});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${f}» отправлено (получателей: ${y}).`,await r()})}}const Du=new Nd,Bu=new cu,zu=new Yd,ur=new Uu,bt=new ou,hr=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function dn(s){switch(s.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function un(s){if(window.location.hash.includes("type=recovery"))return;const e=s==="home"?"":`#${s}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const pr=dn(window.location.hash),v={loading:!0,tab:hr?"profile":pr.tab,practiceSubTab:pr.practiceSub??"words",overview:null,progression:null,focusExamId:null,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,authMode:"signin",passwordRecoveryMode:hr,flash:null};function Fu(s,e){return s==="admin"?C(e,"role_admin"):s==="teacher"?C(e,"role_teacher"):C(e,"role_student")}function V(s,e){G.stop(),v.tab==="live"&&s!=="live"&&bt.unmount(),e?.practiceSub&&(v.practiceSubTab=e.practiceSub),(e?.resetModule||s==="study"&&v.tab==="study")&&(v.activeModuleId=null),v.activeLesson=null,v.activeSkill=null,v.tab=s,un(s),J(),window.scrollTo(0,0)}async function _t(){if(v.userId){const{data:s}=await k.from("profiles").select("*").eq("id",v.userId).maybeSingle();s&&(v.profile=s)}v.progression=await Os(v.overview,v.userId,v.profile)}function As(){Y.openModal({userId:v.userId,userEmail:v.userEmail,profile:v.profile,onProfileNameUpdated:s=>{v.profile&&(v.profile.full_name=s),J()},onLanguageChanged:async s=>{if(v.profile&&(v.profile.lang=s),v.overview=await xa(s),v.progression=await Os(v.overview,v.userId,v.profile),v.activeLesson){const e=v.overview.lessons.find(t=>t.id===v.activeLesson.lesson.id)??v.activeLesson.lesson;v.activeLesson=await Sa(e,!0,s)}J()},onAccountDeleted:async()=>{v.userId=null,v.userEmail=null,v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0,v.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",V("home")}})}const Cs="arabic_room_pending_invite_v1";function Hu(){try{const s=new URLSearchParams(window.location.search),e=(s.get("invite")||"").trim().toUpperCase();if(e&&e.length>=4){localStorage.setItem(Cs,e),s.delete("invite");const t=s.toString();history.replaceState(null,"",`${window.location.pathname}${t?`?${t}`:""}${window.location.hash}`)}}catch{}}function hn(){try{return(localStorage.getItem(Cs)||"").trim().toUpperCase()}catch{return""}}function mr(){try{localStorage.removeItem(Cs)}catch{}}let Ve=0;async function it(){const s=++Ve;Hu(),rd({onOAuthCompleted:()=>{it()},onInviteCodeReceived:e=>{try{localStorage.setItem(Cs,e)}catch{}it()}}),Y.init(),v.loading=!0,J();try{const{data:e}=await k.auth.getSession(),t=e.session?.user??null;if(v.userId=t?.id??null,v.userEmail=t?.email??null,!t){v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0;const o=new URLSearchParams(window.location.search),c=o.get("error_description")||o.get("error");c&&(v.flash=`Ошибка входа через Google: ${c}`,history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`));return}const a=await k.from("profiles").select("*").eq("id",t.id).maybeSingle();if(s!==Ve)return;v.profile=a.data??null;try{const o=localStorage.getItem("arabic_room_preauth_lang");if(o&&st.some(c=>c.code===o)&&(Y.prefs.lang=o,v.profile))if(v.profile.lang!==o){v.profile.lang=o;const{error:c}=await k.from("profiles").update({lang:o}).eq("id",t.id);c||localStorage.removeItem("arabic_room_preauth_lang")}else localStorage.removeItem("arabic_room_preauth_lang")}catch{}if(s!==Ve)return;Y.syncFromProfile(v.profile);const i=Y.prefs.lang,[r,n]=await Promise.all([xa(i),k.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",t.id).is("read_at",null)]);if(s!==Ve||(v.overview=r,v.progression=await Os(r,v.userId,v.profile),s!==Ve))return;v.unreadNotifications=n.count??0,nd(t.id)}catch(e){if(s!==Ve)return;v.flash=`Ошибка загрузки данных: ${e.message}`}finally{s===Ve&&(v.loading=!1,J())}}async function ba(s,e){if(v.progression&&!v.progression.bypassLocks){const t=v.progression.lessons.get(s.id);if(t&&!t.unlocked){v.flash=t.lockReason||"Этот урок откроется после прохождения предыдущего этапа.",J();return}}if(Xd(s.id),v.activeLessonReturnTab=e??(v.tab==="home"?"home":"study"),v.overview){const t=v.overview.chapters.find(a=>a.id===s.chapter_id);if(t){v.activeModuleId=t.module_id;const a=v.overview.modules.find(i=>i.id===t.module_id);a&&(v.selectedLevelId=a.level_id)}}v.loading=!0,J();try{v.activeLesson=await Sa(s,!1,Y.prefs.lang)}catch(t){v.flash=`Не удалось открыть урок: ${t.message}`}finally{v.loading=!1,J(),window.scrollTo(0,0)}}async function Wu(s){v.loading=!0,J();try{const e=(v.overview?.lessons??[]).map(o=>o.id),t=v.progression&&!v.progression.bypassLocks?e.filter(o=>v.progression.unlockedLessonIds.has(o)):e;let a=k.from("exercises").select("*").eq("skill",s).eq("status","published").eq("is_exam_pool",!1);t.length>0&&(a=a.in("lesson_id",t));const{data:i,error:r}=await a.order("sort").limit(48);if(r)throw r;const n=[...i??[]];for(let o=n.length-1;o>0;o--){const c=Math.floor(Math.random()*(o+1));[n[o],n[c]]=[n[c],n[o]]}n.length===0?(v.flash="В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».",v.activeSkill=null,v.skillExercises=[]):(v.flash=null,v.activeSkill=s,v.skillExercises=n.slice(0,12))}catch(e){v.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{v.loading=!1,J()}}function J(){const s=document.getElementById("app");if(!s)return;const e=v.profile,t=Y.prefs.lang,a=e?.role==="teacher"||e?.role==="admin",i=e?.role==="admin",r=a||e?.study_mode==="group",n=!v.userId||v.passwordRecoveryMode,o=!!(!n&&v.profile&&v.profile.role==="student"&&(!v.profile.onboarding_completed_at||hn())),c=n||o,l=v.tab==="teacher"||v.tab==="admin"?"profile":v.tab;s.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span class="brand-title">Arabic Room</span>
        </div>

        ${c||!r?"":`<button
                 type="button"
                 class="topbar-live-pill ${v.tab==="live"?"active":""}"
                 data-goto-tab="live"
                 title="${h(a?C(t,"nav_live_teacher"):C(t,"nav_live_student"))}"
               >
                 ${Oa}
                 <span>${h(a?C(t,"nav_live_teacher"):C(t,"nav_live_student"))}</span>
               </button>`}

        ${v.userEmail&&!c?`<span class="topbar-user-meta small muted">${h(e?.full_name||v.userEmail)} · <b>${h(Fu(e?.role,t))}</b></span>`:""}

        ${v.userId&&!c&&r?`<button type="button" class="bell-btn" id="notif-bell-btn" title="${h(C(t,"notifications"))}" aria-label="${h(C(t,"notifications"))}">
                 ${dr}
                 ${v.unreadNotifications>0?`<span class="bell-badge">${v.unreadNotifications>9?"9+":v.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${h(C(t,"settings"))}" aria-label="${h(C(t,"settings"))}">
          ${Qr}
        </button>
      </div>

      ${v.activeLesson||c?"":`
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${v.tab==="home"?"active":""}" data-goto-tab="home">
            ${Zi}<span>${h(C(t,"nav_home"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="study"?"active":""}" data-goto-tab="study">
            ${er}<span>${h(C(t,"nav_study"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="practice"?"active":""}" data-goto-tab="practice">
            ${tr}<span>${h(C(t,"nav_practice"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="exams"?"active":""}" data-goto-tab="exams">
            ${sr}<span>${h(C(t,"nav_exams"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="profile"?"active":""}" data-goto-tab="profile">
            ${ar}<span>${h(C(t,"nav_profile"))}</span>
          </button>
          ${a?`<button type="button" class="nav-tab ${v.tab==="teacher"?"active":""}" data-goto-tab="teacher">
                   ${nn}<span>${h(C(t,"nav_teacher"))}</span>
                 </button>`:""}
          ${i?`<button type="button" class="nav-tab ${v.tab==="admin"?"active":""}" data-goto-tab="admin">
                   ${on}<span>${h(C(t,"nav_admin"))}</span>
                 </button>`:""}
        </nav>
      `}
    </header>

    <main class="container ${v.activeLesson?"container-lesson":""} ${c?"container-auth-gate":""}" id="main-slot"></main>

    ${v.activeLesson||c?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${l==="home"?"active":""}" data-goto-tab="home">
          ${Zi}
          <span>${h(C(t,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${l==="study"?"active":""}" data-goto-tab="study">
          ${er}
          <span>${h(C(t,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${l==="practice"?"active":""}" data-goto-tab="practice">
          ${tr}
          <span>${h(C(t,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${l==="exams"?"active":""}" data-goto-tab="exams">
          ${sr}
          <span>${h(C(t,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${l==="profile"?"active":""}" data-goto-tab="profile">
          ${ar}
          <span>${h(C(t,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,s.querySelector("#brand-home")?.addEventListener("click",()=>{V("home",{resetModule:!0})}),s.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{v.userId&&qu({studentId:v.userId,onUnreadChanged:p=>{v.unreadNotifications=p;const f=document.getElementById("notif-bell-btn");f&&(f.innerHTML=`${dr}${p>0?`<span class="bell-badge">${p>9?"9+":p}</span>`:""}`)},onOpenHomework:()=>{V("profile")},onOpenLive:()=>{V("live")}})}),s.querySelector("#settings-btn")?.addEventListener("click",As),s.querySelectorAll("[data-goto-tab]").forEach(p=>{p.addEventListener("click",()=>{const f=p.dataset.gotoTab||"home";V(f)})});const d=s.querySelector("#main-slot");if(!d)return;if(v.loading){d.innerHTML=`<div class="card"><p class="muted" style="margin:0">${h(C(t,"loading"))}</p></div>`;return}if(n){gs(d);return}if(o){Ku(d);return}if(v.activeLesson&&v.overview){const p=v.activeLesson;new ju().mount(d,{bundle:p,characters:v.overview.characters,studentId:v.userId,initialHarakat:v.profile?.harakat_mode||"full",practicedWordIds:v.progression?.practicedWordIds,onPracticeLessonWords:()=>{const f=p.words.map(g=>g.id);Yi({title:`Слова урока: ${p.lesson.title}`,targetWordIds:f,fallbackAllWordIds:[...v.progression?.unlockedWordIds??f],harakatMode:v.profile?.harakat_mode||"full",studentSignedIn:!!v.userId,onFinished:async()=>{await _t(),J()}})},onBack:()=>{v.activeLesson=null,v.tab=v.activeLessonReturnTab,un(v.tab),J()},onProgressUpdated:async()=>{await _t()}});return}const u=(p,f,g)=>{Yi({title:`Слова главы: ${p}`,targetWordIds:f,fallbackAllWordIds:g,harakatMode:v.profile?.harakat_mode||"full",studentSignedIn:!!v.userId,onFinished:async()=>{await _t(),J()}})},m=p=>{v.focusExamId=p,V("exams")};if(v.tab==="home")eu(d,{userId:v.userId,profile:v.profile,overview:v.overview,progression:v.progression,flash:v.flash,onOpenLesson:p=>ba(p,"home"),onOpenModuleInStudy:(p,f)=>{v.progression&&!v.progression.bypassLocks&&v.progression.modules.get(f)?.unlocked===!1||(v.selectedLevelId=p,v.activeModuleId=f,V("study"))},onOpenStudyAll:()=>V("study",{resetModule:!0}),onOpenDailyNorm:()=>V("practice",{practiceSub:"words"}),onOpenPlacement:()=>V("exams"),onOpenExams:()=>V("exams"),onOpenExamId:m,onPracticeChapterWords:u,onOpenLive:()=>V("live"),onOpenTeacher:()=>V("teacher"),onOpenAdmin:()=>V("admin")});else if(v.tab==="study")Nu(d,{overview:v.overview,profile:v.profile,progression:v.progression,selectedLevelId:v.selectedLevelId,activeModuleId:v.activeModuleId,flash:v.flash,onSelectLevel:p=>{v.selectedLevelId=p,v.activeModuleId=null,J()},onSelectModule:p=>{p!==null&&v.progression&&!v.progression.bypassLocks&&v.progression.modules.get(p)?.unlocked===!1||(v.activeModuleId=p,J())},onOpenLesson:p=>ba(p,"study"),onPracticeChapterWords:u,onOpenExam:m});else if(v.tab==="practice"){const p=!!(v.progression&&!v.progression.bypassLocks);lu(d,{subTab:v.practiceSubTab,activeSkill:v.activeSkill,skillExercises:v.skillExercises,studentId:v.userId,profile:v.profile,harakatMode:v.profile?.harakat_mode||"full",unlockedWordIds:p?v.progression.unlockedWordIds:null,unlockedLessonsCount:p?v.progression.unlockedLessonIds.size:void 0,totalLessonsCount:v.overview?.lessons.length,wordsSrsView:Bu,onChangeSubTab:f=>{v.practiceSubTab=f,v.activeSkill=null,J()},onStartSkill:f=>Wu(f),onClearActiveSkill:()=>{v.activeSkill=null,J()},onRequireSignIn:()=>V("profile"),onProfileUpdated:async()=>{await _t()}})}else if(v.tab==="exams")zu.mount(d,{studentId:v.userId,profile:v.profile,overview:v.overview,progression:v.progression,focusExamId:v.focusExamId,onClearFocusExam:()=>{v.focusExamId=null},harakatMode:v.profile?.harakat_mode||"full",onRequireSignIn:()=>V("profile"),onProfileUpdated:async()=>{await _t()}});else if(v.tab==="live"){if(!r){d.innerHTML=`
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
      `,d.querySelector("#solo-live-goto-profile")?.addEventListener("click",()=>V("profile")),d.querySelector("#solo-live-goto-home")?.addEventListener("click",()=>V("home"));return}bt.mount(d,{userId:v.userId,profile:v.profile,onRequireSignIn:()=>{bt.unmount(),V("profile")},onOpenJoinGroup:()=>{bt.unmount(),V("profile")},onOpenAudienceSettings:()=>{bt.unmount(),ur.selectSubTab("live_audience"),V("teacher")}})}else v.tab==="teacher"?v.userId?a?ur.mount(d,{userId:v.userId,profile:v.profile,overview:v.overview,onOpenLiveClassroom:()=>V("live"),onOpenCourses:()=>V("study",{resetModule:!0}),onOpenExams:()=>V("exams")}):pn(d,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):gs(d):v.tab==="admin"?Vu(d):gs(d)}function pn(s,e){s.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${h(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,s.querySelector("#denied-go-home")?.addEventListener("click",()=>V("home"))}function Ku(s){const e=Y.prefs.lang,t=hn();s.innerHTML=`
    ${v.flash?`<div class="card" style="margin:0 auto 16px;max-width:720px;border-color:var(--brand)">${h(v.flash)}</div>`:""}
    <div class="onboarding-wrap">
      <div class="auth-gate-hero">
        <div class="auth-gate-emblem">ض</div>
        <h1 class="auth-gate-title">${h(C(e,"ob_title"))}</h1>
        <p class="auth-gate-subtitle">${h(C(e,"ob_subtitle"))}</p>
      </div>

      ${t?`<div class="card" style="border-color:var(--brand);text-align:center;padding:12px 16px">
               <b>${h(C(e,"ob_invite_detected"))}</b>
             </div>`:""}

      <div class="onboarding-grid">
        <section class="card onboarding-card ${t?"":"onboarding-card-featured"}">
          <div class="onboarding-icon">🧭</div>
          <h3 style="margin:0 0 8px">${h(C(e,"ob_solo_title"))}</h3>
          <p class="small muted" style="margin:0 0 18px;flex:1">${h(C(e,"ob_solo_desc"))}</p>
          <button type="button" class="btn ${t?"outline":""}" id="ob-choose-solo" style="width:100%">
            ${h(C(e,"ob_solo_cta"))}
          </button>
        </section>

        <section class="card onboarding-card ${t?"onboarding-card-featured":""}">
          <div class="onboarding-icon">🎓</div>
          <h3 style="margin:0 0 8px">${h(C(e,"ob_group_title"))}</h3>
          <p class="small muted" style="margin:0 0 14px;flex:1">${h(C(e,"ob_group_desc"))}</p>
          <form id="ob-group-form" style="display:flex;flex-direction:column;gap:10px">
            <input
              name="invite_code"
              value="${h(t)}"
              maxlength="12"
              required
              autocomplete="off"
              style="text-transform:uppercase;letter-spacing:2px;font-weight:700;text-align:center"
              placeholder="${h(C(e,"ob_code_placeholder"))}"
            />
            <button type="submit" class="btn ${t?"":"outline"}" style="width:100%">
              ${h(C(e,"ob_code_submit"))}
            </button>
          </form>
        </section>
      </div>

      <p class="small muted" style="text-align:center;margin:0">${h(C(e,"ob_footer_note"))}</p>
    </div>
  `,s.querySelector("#ob-choose-solo")?.addEventListener("click",async a=>{const i=a.currentTarget;i.disabled=!0,mr();const r=new Date().toISOString();v.userId&&(await k.from("profiles").update({study_mode:"solo",onboarding_completed_at:r}).eq("id",v.userId),v.profile&&(v.profile.study_mode="solo",v.profile.onboarding_completed_at=r)),v.flash=null,V("home")}),s.querySelector("#ob-group-form")?.addEventListener("submit",async a=>{a.preventDefault();const i=a.currentTarget,r=i.querySelector('button[type="submit"]'),n=new FormData(i),o=String(n.get("invite_code")||"").trim().toUpperCase();if(!o)return;r&&(r.disabled=!0);const{error:c}=await k.rpc("join_group",{p_code:o});if(c){r&&(r.disabled=!1),v.flash=`Не удалось присоединиться к группе: ${c.message}`,J();return}mr();const l=new Date().toISOString();v.userId&&(await k.from("profiles").update({study_mode:"group",onboarding_completed_at:l}).eq("id",v.userId),v.profile&&(v.profile.study_mode="group",v.profile.onboarding_completed_at=l)),v.flash="✓ Вы успешно присоединились к учебной группе преподавателя!",V("home")})}function gs(s){if(v.passwordRecoveryMode){s.innerHTML=`
      ${v.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${h(v.flash)}</div>`:""}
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
    `,s.querySelector("#cancel-recovery")?.addEventListener("click",()=>{v.passwordRecoveryMode=!1,v.flash=null,window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),J()});return}if(!v.userEmail||!v.userId){const e=v.authMode==="signup",t=v.authMode==="forgot",a=Y.prefs.lang;s.innerHTML=`
      ${v.flash?`<div class="auth-flash">${h(v.flash)}</div>`:""}
      <div class="auth-gate-wrap">
        <div class="auth-gate-left">
          <div class="auth-gate-hero">
            <div class="auth-gate-emblem">ض</div>
            <h1 class="auth-gate-title">Arabic Room</h1>
            <p class="auth-gate-subtitle">${h(C(a,"auth_subtitle"))}</p>
            <div class="auth-gate-pills">
              <span class="auth-feature-pill">✦ ${h(C(a,"auth_pill_1"))}</span>
              <span class="auth-feature-pill">✦ ${h(C(a,"auth_pill_2"))}</span>
              <span class="auth-feature-pill">✦ ${h(C(a,"auth_pill_3"))}</span>
            </div>
          </div>

          <div class="auth-lang-box">
            <div class="auth-lang-label">${h(C(a,"auth_choose_lang"))}</div>
            <div class="auth-lang-bar" role="group" aria-label="${h(C(a,"auth_choose_lang"))}">
              ${st.map(i=>`<button type="button" class="auth-lang-pill ${a===i.code?"active":""}" data-auth-lang="${i.code}">${h(i.native)}</button>`).join("")}
            </div>
          </div>
        </div>

        <section class="card auth-gate-card">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0">
              ${h(t?C(a,"auth_title_forgot"):e?C(a,"auth_title_signup"):C(a,"auth_title_signin"))}
            </h3>
            ${t?`<button class="btn outline sm" type="button" id="back-to-signin">${h(C(a,"auth_back_signin"))}</button>`:`<button class="btn outline sm" type="button" id="toggle-auth">
                     ${h(e?C(a,"auth_toggle_signin"):C(a,"auth_toggle_signup"))}
                   </button>`}
          </div>
          <p class="small muted" style="margin:0 0 14px">
            ${h(t?C(a,"auth_desc_forgot"):C(a,"auth_desc_signin"))}
          </p>
          ${t?"":`<button class="btn-google" type="button" id="google-auth-btn">
                   <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                     <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                     <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                     <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                     <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                   </svg>
                   <span>${h(C(a,"auth_btn_google"))}</span>
                 </button>
                 ${Vr()==="ios"?`<button class="btn-apple" type="button" id="apple-auth-btn" style="margin-top:8px">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                          </svg>
                          <span>Sign in with Apple</span>
                        </button>`:""}
                 <div class="auth-divider"><span>${h(C(a,"auth_or_email"))}</span></div>`}
          <form id="auth-form">
            ${e?`<div class="field"><label class="small">${h(C(a,"auth_label_name"))}</label><input name="full_name" required minlength="2" placeholder="Ясир Ахмадов" /></div>`:""}
            <div class="field"><label class="small">${h(C(a,"auth_label_email"))}</label><input name="email" type="email" required placeholder="name@example.com" /></div>
            ${t?"":`<div class="field"><label class="small">${h(C(a,"auth_label_pass"))}</label><input name="password" type="password" required minlength="6" placeholder="••••••••" /></div>`}
            <button class="btn" type="submit" style="width:100%">
              ${h(t?C(a,"auth_btn_forgot"):e?C(a,"auth_btn_signup"):C(a,"auth_btn_signin"))}
            </button>
            ${!e&&!t?`<div class="row" style="justify-content:space-between;margin-top:12px">
                     <button type="button" class="btn outline sm" id="goto-forgot">${h(C(a,"auth_forgot_link"))}</button>
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${h(C(a,"auth_privacy"))}</a>
                   </div>`:`<div style="text-align:center;margin-top:12px">
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${h(C(a,"auth_privacy"))}</a>
                   </div>`}
          </form>
        </section>
      </div>
    `,s.querySelectorAll("[data-auth-lang]").forEach(i=>{i.addEventListener("click",()=>{const r=i.dataset.authLang;if(r){Y.prefs.lang=r;try{localStorage.setItem("arabic_room_prefs_v1",JSON.stringify(Y.prefs)),localStorage.setItem("arabic_room_preauth_lang",r)}catch{}document.documentElement.lang=r,J()}})}),s.querySelector("#google-auth-btn")?.addEventListener("click",async i=>{const r=i.currentTarget;r.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",Y.prefs.lang)}catch{}const{error:n}=await Ui("google");n&&(r.disabled=!1,v.flash=`Не удалось войти через Google: ${n}`,J())}),s.querySelector("#apple-auth-btn")?.addEventListener("click",async i=>{const r=i.currentTarget;r.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",Y.prefs.lang)}catch{}const{error:n}=await Ui("apple");n&&(r.disabled=!1,v.flash=`Не удалось войти через Apple: ${n}`,J())}),s.querySelector("#toggle-auth")?.addEventListener("click",()=>{v.authMode=v.authMode==="signin"?"signup":"signin",v.flash=null,J()}),s.querySelector("#goto-forgot")?.addEventListener("click",()=>{v.authMode="forgot",v.flash=null,J()}),s.querySelector("#back-to-signin")?.addEventListener("click",()=>{v.authMode="signin",v.flash=null,J()}),s.querySelector("#guest-open-settings")?.addEventListener("click",As),s.querySelector("#guest-open-live")?.addEventListener("click",()=>V("live"));return}s.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',Cu(s,{userId:v.userId,userEmail:v.userEmail,profile:v.profile,overview:v.overview,progression:v.progression,flash:v.flash,onSignOut:async()=>{await k.auth.signOut(),v.userId=null,v.userEmail=null,v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0,v.flash="Вы вышли из аккаунта.",J()},onOpenSettings:As,onOpenLive:()=>V("live"),onOpenTeacher:()=>V("teacher"),onOpenAdmin:()=>V("admin"),onOpenTab:e=>{v.flash=null,V(e)},onOpenLesson:e=>{v.flash=null,ba(e,"profile")},onProfileRefresh:async()=>{await _t()}})}function Vu(s){if(v.profile?.role==="admin"){Du.mount(s,{profile:v.profile,onCurriculumChanged:async()=>{v.overview=await xa(Y.prefs.lang),v.progression=await Os(v.overview,v.userId,v.profile)},onOpenExamsManager:()=>V("exams"),onOpenLiveConfig:()=>V("live"),onOpenPlatformSettings:As});return}if(!v.userId){gs(s);return}pn(s,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async s=>{const e=s.target;if(e.id==="auth-form"){s.preventDefault();const t=new FormData(e),a=String(t.get("email")||"").trim(),i=String(t.get("password")||""),r=String(t.get("full_name")||"").trim();if(v.authMode==="forgot"){const n=`${window.location.origin}${window.location.pathname}`,{error:o}=await k.auth.resetPasswordForEmail(a,{redirectTo:n});v.flash=o?`Не удалось отправить письмо: ${o.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",v.authMode="signin",J();return}if(v.authMode==="signup"){const{error:n}=await k.auth.signUp({email:a,password:i,options:{data:{full_name:r,lang:Y.prefs.lang}}});v.flash=n?`Ошибка регистрации: ${n.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:n}=await k.auth.signInWithPassword({email:a,password:i});v.flash=n?`Ошибка входа: ${n.message}`:null}await it()}else if(e.id==="new-password-form"){s.preventDefault();const t=new FormData(e),a=String(t.get("new_password")||""),i=String(t.get("confirm_password")||"");if(a.length<6){v.flash="Пароль должен содержать не менее 6 символов.",J();return}if(a!==i){v.flash="Введённые пароли не совпадают.",J();return}const{error:r}=await k.auth.updateUser({password:a});if(r){v.flash=`Ошибка обновления пароля: ${r.message}`,J();return}v.passwordRecoveryMode=!1,v.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await it()}else if(e.id==="join-group-form"){s.preventDefault();const t=new FormData(e),a=String(t.get("code")||"").trim();if(!a)return;const{error:i}=await k.rpc("join_group",{p_code:a});v.flash=i?`Ошибка: ${i.message}`:"Вы успешно присоединились к учебной группе!",await it()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const s=dn(window.location.hash);s.practiceSub&&(v.practiceSubTab=s.practiceSub),v.tab!==s.tab&&(v.tab==="live"&&s.tab!=="live"&&bt.unmount(),v.activeLesson=null,v.activeSkill=null,v.tab=s.tab,J())});k.auth.onAuthStateChange((s,e)=>{if(s==="PASSWORD_RECOVERY"){v.passwordRecoveryMode=!0,v.activeLesson=null,v.activeSkill=null,v.tab="profile",J();return}s==="SIGNED_IN"&&e?.user&&(window.location.search.includes("code=")&&history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`),v.userId!==e.user.id&&it())});it();export{Ea as W};
