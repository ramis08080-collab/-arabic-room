(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(i){if(i.ep)return;i.ep=!0;const n=t(i);fetch(i.href,n)}})();const ii=Symbol.for("@supabase/supabase-js.traceContextExtractor");function ni(){return globalThis[ii]}function Pt(s,e){var t={};for(var r in s)Object.prototype.hasOwnProperty.call(s,r)&&e.indexOf(r)<0&&(t[r]=s[r]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(s);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(s,r[i])&&(t[r[i]]=s[r[i]]);return t}function ai(s,e,t,r){function i(n){return n instanceof t?n:new t(function(a){a(n)})}return new(t||(t=Promise))(function(n,a){function o(d){try{l(r.next(d))}catch(u){a(u)}}function c(d){try{l(r.throw(d))}catch(u){a(u)}}function l(d){d.done?n(d.value):i(d.value).then(o,c)}l((r=r.apply(s,e||[])).next())})}const oi=s=>s?(...e)=>s(...e):(...e)=>fetch(...e);class cs extends Error{constructor(e,t="FunctionsError",r){super(e),this.name=t,this.context=r}toJSON(){return{name:this.name,message:this.message,context:this.context}}}class li extends cs{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class vs extends cs{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class ys extends cs{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var Gt;(function(s){s.Any="any",s.ApNortheast1="ap-northeast-1",s.ApNortheast2="ap-northeast-2",s.ApSouth1="ap-south-1",s.ApSoutheast1="ap-southeast-1",s.ApSoutheast2="ap-southeast-2",s.CaCentral1="ca-central-1",s.EuCentral1="eu-central-1",s.EuWest1="eu-west-1",s.EuWest2="eu-west-2",s.EuWest3="eu-west-3",s.SaEast1="sa-east-1",s.UsEast1="us-east-1",s.UsWest1="us-west-1",s.UsWest2="us-west-2"})(Gt||(Gt={}));class ci{constructor(e,{headers:t={},customFetch:r,region:i=Gt.Any}={}){this.url=e,this.headers=t,this.region=i,this.fetch=oi(r)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e){return ai(this,arguments,void 0,function*(t,r={}){var i,n;let a,o,c;try{const{headers:l,method:d,body:u,signal:m,timeout:h}=r;let p={},{region:f}=r;f||(f=this.region);const v=new URL(`${this.url}/${t}`);f&&f!=="any"&&(p["x-region"]=f,v.searchParams.set("forceFunctionRegion",f));let b;const y=!!l&&Object.keys(l).some(N=>N.toLowerCase()==="content-type");u&&!y?typeof Blob<"u"&&u instanceof Blob||u instanceof ArrayBuffer?(p["Content-Type"]=u.type||"application/octet-stream",b=u):typeof u=="string"?(p["Content-Type"]="text/plain",b=u):typeof FormData<"u"&&u instanceof FormData?b=u:(p["Content-Type"]="application/json",b=JSON.stringify(u)):u&&typeof u!="string"&&!(typeof Blob<"u"&&u instanceof Blob)&&!(u instanceof ArrayBuffer)&&!(typeof FormData<"u"&&u instanceof FormData)?b=JSON.stringify(u):b=u;let w=m;h&&(o=new AbortController,a=setTimeout(()=>o.abort(),h),m?(w=o.signal,c=()=>o.abort(),m.addEventListener("abort",c)):w=o.signal);const S=yield this.fetch(v.toString(),{method:d||"POST",headers:Object.assign(Object.assign(Object.assign({},p),this.headers),l),body:b,signal:w}).catch(N=>{throw new li(N)}),A=S.headers.get("x-relay-error");if(A&&A==="true")throw new vs(S);if(!S.ok)throw new ys(S);let T=((i=S.headers.get("Content-Type"))!==null&&i!==void 0?i:"text/plain").split(";")[0].trim().toLowerCase(),R;return T==="application/json"?R=yield S.json():T==="application/octet-stream"||T==="application/pdf"?R=yield S.blob():T==="text/event-stream"?R=S:T==="multipart/form-data"?R=yield S.formData():R=yield S.text(),{data:R,error:null,response:S}}catch(l){return{data:null,error:l,response:l instanceof ys||l instanceof vs?l.context:void 0}}finally{a&&clearTimeout(a),c&&((n=r.signal)===null||n===void 0||n.removeEventListener("abort",c))}})}}var xe=class extends Error{constructor(s){super(s.message),this.name="PostgrestError",this.details=s.details,this.hint=s.hint,this.code=s.code}toJSON(){return{name:this.name,message:this.message,details:this.details,hint:this.hint,code:this.code}}};const yr=3,bs=s=>Math.min(1e3*2**s,3e4),di=[520,503],br=["GET","HEAD","OPTIONS"];function Ye(s){"@babel/helpers - typeof";return Ye=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Ye(s)}function ui(s,e){if(Ye(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var r=t.call(s,e);if(Ye(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function hi(s){var e=ui(s,"string");return Ye(e)=="symbol"?e:e+""}function pi(s,e,t){return(e=hi(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function ws(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(s);e&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(s,i).enumerable})),t.push.apply(t,r)}return t}function he(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?ws(Object(t),!0).forEach(function(r){pi(s,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):ws(Object(t)).forEach(function(r){Object.defineProperty(s,r,Object.getOwnPropertyDescriptor(t,r))})}return s}function _s(s,e){return new Promise(t=>{if(e?.aborted){t();return}const r=setTimeout(()=>{e?.removeEventListener("abort",i),t()},s);function i(){clearTimeout(r),t()}e?.addEventListener("abort",i)})}function fi(s,e,t,r){return!(!r||t>=yr||!br.includes(s)||!di.includes(e))}async function wr(s,e,t,r){let i=0;for(;;){const c=he({},t.headers);i>0&&(c["X-Retry-Count"]=String(i));let l;try{l=await s(e,{method:t.method,headers:c,body:t.body,signal:t.signal})}catch(d){var n;if(d?.name==="AbortError"||d?.code==="ABORT_ERR"||d?.name==="TimeoutError"&&(!((n=t.signal)===null||n===void 0)&&n.aborted)||!br.includes(t.method))throw d;if(r&&i<yr){const u=bs(i);i++,await _s(u,t.signal);continue}throw d}if(fi(t.method,l.status,i,r)){var a,o;const d=(a=(o=l.headers)===null||o===void 0?void 0:o.get("Retry-After"))!==null&&a!==void 0?a:null,u=d!==null?Math.max(0,parseInt(d,10)||0)*1e3:bs(i);await l.text(),i++,await _s(u,t.signal);continue}return l}}var mi=class{constructor(s){var e,t,r,i,n;this.shouldThrowOnError=!1,this.retryEnabled=!0,this.method=s.method,this.url=s.url,this.headers=new Headers(s.headers),this.schema=s.schema,this.body=s.body,this.shouldThrowOnError=(e=s.shouldThrowOnError)!==null&&e!==void 0?e:!1,this.signal=s.signal,this.isMaybeSingle=(t=s.isMaybeSingle)!==null&&t!==void 0?t:!1,this.shouldStripNulls=(r=s.shouldStripNulls)!==null&&r!==void 0?r:!1,this.urlLengthLimit=(i=s.urlLengthLimit)!==null&&i!==void 0?i:8e3,this.retryEnabled=(n=s.retry)!==null&&n!==void 0?n:!0,s.fetch?this.fetch=s.fetch:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}stripNulls(){if(this.headers.get("Accept")==="text/csv")throw new Error("stripNulls() cannot be used with csv()");return this.shouldStripNulls=!0,this}setHeader(s,e){return this.headers=new Headers(this.headers),this.headers.set(s,e),this}retry(s){return this.retryEnabled=s,this}then(s,e){var t=this;if(this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers.set("Accept-Profile",this.schema):this.headers.set("Content-Profile",this.schema)),this.method!=="GET"&&this.method!=="HEAD"&&this.headers.set("Content-Type","application/json"),this.shouldStripNulls){const a=this.headers.get("Accept");a==="application/vnd.pgrst.object+json"?this.headers.set("Accept","application/vnd.pgrst.object+json;nulls=stripped"):(!a||a==="application/json")&&this.headers.set("Accept","application/vnd.pgrst.array+json;nulls=stripped")}const r=this.fetch;let n=(async()=>{const a={};t.headers.forEach((c,l)=>{a[l]=c});const o=await wr(r,t.url.toString(),{method:t.method,headers:a,body:JSON.stringify(t.body,(c,l)=>typeof l=="bigint"?l.toString():l),signal:t.signal},t.retryEnabled);return await t.processResponse(o)})();return this.shouldThrowOnError||(n=n.catch(a=>{var o;let c="",l="",d="";const u=a?.cause;if(u){var m,h,p,f;const y=(m=u?.message)!==null&&m!==void 0?m:"",w=(h=u?.code)!==null&&h!==void 0?h:"";c=`${(p=a?.name)!==null&&p!==void 0?p:"FetchError"}: ${a?.message}`,c+=`

Caused by: ${(f=u?.name)!==null&&f!==void 0?f:"Error"}: ${y}`,w&&(c+=` (${w})`),u?.stack&&(c+=`
${u.stack}`)}else{var v;c=(v=a?.stack)!==null&&v!==void 0?v:""}const b=this.url.toString().length;return a?.name==="AbortError"||a?.code==="ABORT_ERR"?(d="",l="Request was aborted (timeout or manual cancellation)",b>this.urlLengthLimit&&(l+=`. Note: Your request URL is ${b} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)):(u?.name==="HeadersOverflowError"||u?.code==="UND_ERR_HEADERS_OVERFLOW")&&(d="",l="HTTP headers exceeded server limits (typically 16KB)",b>this.urlLengthLimit&&(l+=`. Your request URL is ${b} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),{success:!1,error:{message:`${(o=a?.name)!==null&&o!==void 0?o:"FetchError"}: ${a?.message}`,details:c,hint:l,code:d},data:null,count:null,status:0,statusText:""}})),n.then(s,e)}async processResponse(s){var e=this;let t=null,r=null,i=null,n=s.status,a=s.statusText;if(s.ok){var o,c;if(e.method!=="HEAD"){var l;const h=await s.text();if(h!=="")if(e.headers.get("Accept")==="text/csv")r=h;else if(e.headers.get("Accept")&&(!((l=e.headers.get("Accept"))===null||l===void 0)&&l.includes("application/vnd.pgrst.plan+text")))r=h;else try{r=JSON.parse(h)}catch{if(t={message:h},r=null,e.shouldThrowOnError)throw new xe({message:h,details:"",hint:"",code:""})}}const u=(o=e.headers.get("Prefer"))===null||o===void 0?void 0:o.match(/count=(exact|planned|estimated)/),m=(c=s.headers.get("content-range"))===null||c===void 0?void 0:c.split("/");if(u&&m&&m.length>1&&(i=parseInt(m[1])),e.isMaybeSingle&&Array.isArray(r))if(r.length>1){if(t={code:"PGRST116",details:`Results contain ${r.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},r=null,i=null,n=406,a="Not Acceptable",e.shouldThrowOnError){var d;throw new xe(he(he({},t),{},{hint:(d=t.hint)!==null&&d!==void 0?d:""}))}}else r.length===1?r=r[0]:r=null}else{const u=await s.text();try{t=JSON.parse(u),Array.isArray(t)&&s.status===404&&(r=[],t=null,n=200,a="OK")}catch{s.status===404&&u===""?(n=204,a="No Content"):t={message:u}}if(t&&e.shouldThrowOnError)throw new xe(t)}return{success:t===null,error:t,data:r,count:i,status:n,statusText:a}}returns(){return this}overrideTypes(){return this}},gi=class extends mi{throwOnError(){return super.throwOnError()}select(s){let e=!1;const t=(s??"*").split("").map(r=>/\s/.test(r)&&!e?"":(r==='"'&&(e=!e),r)).join("");return this.url.searchParams.set("select",t),this.headers.append("Prefer","return=representation"),this}order(s,{ascending:e=!0,nullsFirst:t,foreignTable:r,referencedTable:i=r}={}){const n=i?`${i}.order`:"order",a=this.url.searchParams.get(n);return this.url.searchParams.set(n,`${a?`${a},`:""}${s}.${e?"asc":"desc"}${t===void 0?"":t?".nullsfirst":".nullslast"}`),this}limit(s,{foreignTable:e,referencedTable:t=e}={}){const r=typeof t>"u"?"limit":`${t}.limit`;return this.url.searchParams.set(r,`${s}`),this}range(s,e,{foreignTable:t,referencedTable:r=t}={}){const i=typeof r>"u"?"offset":`${r}.offset`,n=typeof r>"u"?"limit":`${r}.limit`;return this.url.searchParams.set(i,`${s}`),this.url.searchParams.set(n,`${e-s+1}`),this}abortSignal(s){return this.signal=s,this}single(){return this.headers.set("Accept","application/vnd.pgrst.object+json"),this}maybeSingle(){return this.isMaybeSingle=!0,this}csv(){return this.headers.set("Accept","text/csv"),this}geojson(){return this.headers.set("Accept","application/geo+json"),this}explain({analyze:s=!1,verbose:e=!1,settings:t=!1,buffers:r=!1,wal:i=!1,format:n="text"}={}){var a;const o=[s?"analyze":null,e?"verbose":null,t?"settings":null,r?"buffers":null,i?"wal":null].filter(Boolean).join("|"),c=(a=this.headers.get("Accept"))!==null&&a!==void 0?a:"application/json";return this.headers.set("Accept",`application/vnd.pgrst.plan+${n}; for="${c}"; options=${o};`),n==="json"?this:this}rollback(){return this.headers.append("Prefer","tx=rollback"),this}returns(){return this}maxAffected(s){return this.headers.append("Prefer","handling=strict"),this.headers.append("Prefer",`max-affected=${s}`),this}};const ks=new RegExp("[,()]");var Se=class extends gi{throwOnError(){return super.throwOnError()}eq(s,e){return this.url.searchParams.append(s,`eq.${e}`),this}neq(s,e){return this.url.searchParams.append(s,`neq.${e}`),this}gt(s,e){return this.url.searchParams.append(s,`gt.${e}`),this}gte(s,e){return this.url.searchParams.append(s,`gte.${e}`),this}lt(s,e){return this.url.searchParams.append(s,`lt.${e}`),this}lte(s,e){return this.url.searchParams.append(s,`lte.${e}`),this}like(s,e){return this.url.searchParams.append(s,`like.${e}`),this}likeAllOf(s,e){return this.url.searchParams.append(s,`like(all).{${e.join(",")}}`),this}likeAnyOf(s,e){return this.url.searchParams.append(s,`like(any).{${e.join(",")}}`),this}ilike(s,e){return this.url.searchParams.append(s,`ilike.${e}`),this}ilikeAllOf(s,e){return this.url.searchParams.append(s,`ilike(all).{${e.join(",")}}`),this}ilikeAnyOf(s,e){return this.url.searchParams.append(s,`ilike(any).{${e.join(",")}}`),this}regexMatch(s,e){return this.url.searchParams.append(s,`match.${e}`),this}regexIMatch(s,e){return this.url.searchParams.append(s,`imatch.${e}`),this}is(s,e){return this.url.searchParams.append(s,`is.${e}`),this}isDistinct(s,e){return this.url.searchParams.append(s,`isdistinct.${e}`),this}in(s,e){const t=Array.from(new Set(e)).map(r=>typeof r=="string"&&ks.test(r)?`"${r}"`:`${r}`).join(",");return this.url.searchParams.append(s,`in.(${t})`),this}notIn(s,e){const t=Array.from(new Set(e)).map(r=>typeof r=="string"&&ks.test(r)?`"${r}"`:`${r}`).join(",");return this.url.searchParams.append(s,`not.in.(${t})`),this}contains(s,e){return typeof e=="string"?this.url.searchParams.append(s,`cs.${e}`):Array.isArray(e)?this.url.searchParams.append(s,`cs.{${e.join(",")}}`):this.url.searchParams.append(s,`cs.${JSON.stringify(e)}`),this}containedBy(s,e){return typeof e=="string"?this.url.searchParams.append(s,`cd.${e}`):Array.isArray(e)?this.url.searchParams.append(s,`cd.{${e.join(",")}}`):this.url.searchParams.append(s,`cd.${JSON.stringify(e)}`),this}rangeGt(s,e){return this.url.searchParams.append(s,`sr.${e}`),this}rangeGte(s,e){return this.url.searchParams.append(s,`nxl.${e}`),this}rangeLt(s,e){return this.url.searchParams.append(s,`sl.${e}`),this}rangeLte(s,e){return this.url.searchParams.append(s,`nxr.${e}`),this}rangeAdjacent(s,e){return this.url.searchParams.append(s,`adj.${e}`),this}overlaps(s,e){return typeof e=="string"?this.url.searchParams.append(s,`ov.${e}`):this.url.searchParams.append(s,`ov.{${e.join(",")}}`),this}textSearch(s,e,{config:t,type:r}={}){let i="";r==="plain"?i="pl":r==="phrase"?i="ph":r==="websearch"&&(i="w");const n=t===void 0?"":`(${t})`;return this.url.searchParams.append(s,`${i}fts${n}.${e}`),this}match(s){return Object.entries(s).filter(([e,t])=>t!==void 0).forEach(([e,t])=>{this.url.searchParams.append(e,`eq.${t}`)}),this}not(s,e,t){return this.url.searchParams.append(s,`not.${e}.${t}`),this}or(s,{foreignTable:e,referencedTable:t=e}={}){const r=t?`${t}.or`:"or";return this.url.searchParams.append(r,`(${s})`),this}filter(s,e,t){return this.url.searchParams.append(s,`${e}.${t}`),this}},vi=class{constructor(s,{headers:e={},schema:t,fetch:r,urlLengthLimit:i=8e3,retry:n}){this.url=s,this.headers=new Headers(e),this.schema=t,this.fetch=r,this.urlLengthLimit=i,this.retry=n}cloneRequestState(){return{url:new URL(this.url.toString()),headers:new Headers(this.headers)}}select(s,e){const{head:t=!1,count:r}=e??{},i=t?"HEAD":"GET";let n=!1;const a=(s??"*").split("").map(l=>/\s/.test(l)&&!n?"":(l==='"'&&(n=!n),l)).join(""),{url:o,headers:c}=this.cloneRequestState();return o.searchParams.set("select",a),r&&c.append("Prefer",`count=${r}`),new Se({method:i,url:o,headers:c,schema:this.schema,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}insert(s,{count:e,defaultToNull:t=!0}={}){var r;const i="POST",{url:n,headers:a}=this.cloneRequestState();if(e&&a.append("Prefer",`count=${e}`),t||a.append("Prefer","missing=default"),Array.isArray(s)){const o=s.reduce((c,l)=>c.concat(Object.keys(l)),[]);if(o.length>0){const c=[...new Set(o)].map(l=>`"${l}"`);n.searchParams.set("columns",c.join(","))}}return new Se({method:i,url:n,headers:a,schema:this.schema,body:s,fetch:(r=this.fetch)!==null&&r!==void 0?r:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}upsert(s,{onConflict:e,ignoreDuplicates:t=!1,count:r,defaultToNull:i=!0}={}){var n;const a="POST",{url:o,headers:c}=this.cloneRequestState();if(c.append("Prefer",`resolution=${t?"ignore":"merge"}-duplicates`),e!==void 0&&o.searchParams.set("on_conflict",e),r&&c.append("Prefer",`count=${r}`),i||c.append("Prefer","missing=default"),Array.isArray(s)){const l=s.reduce((d,u)=>d.concat(Object.keys(u)),[]);if(l.length>0){const d=[...new Set(l)].map(u=>`"${u}"`);o.searchParams.set("columns",d.join(","))}}return new Se({method:a,url:o,headers:c,schema:this.schema,body:s,fetch:(n=this.fetch)!==null&&n!==void 0?n:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}update(s,{count:e}={}){var t;const r="PATCH",{url:i,headers:n}=this.cloneRequestState();return e&&n.append("Prefer",`count=${e}`),new Se({method:r,url:i,headers:n,schema:this.schema,body:s,fetch:(t=this.fetch)!==null&&t!==void 0?t:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}delete({count:s}={}){var e;const t="DELETE",{url:r,headers:i}=this.cloneRequestState();return s&&i.append("Prefer",`count=${s}`),new Se({method:t,url:r,headers:i,schema:this.schema,fetch:(e=this.fetch)!==null&&e!==void 0?e:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};function yi(s,e){try{const a=JSON.parse(s);if(a&&typeof a=="object"&&!Array.isArray(a)){var t,r,i,n;return new xe({message:String((t=a.message)!==null&&t!==void 0?t:s),details:(r=a.details)!==null&&r!==void 0?r:"",hint:(i=a.hint)!==null&&i!==void 0?i:"",code:(n=a.code)!==null&&n!==void 0?n:""})}}catch{}return new xe({message:s||e,details:"",hint:"",code:""})}function Ss(s,e,t){var r;const i=s;return{success:!1,error:new xe({message:`${(r=i?.name)!==null&&r!==void 0?r:"FetchError"}: ${i?.message}`,details:"",hint:"",code:""}),data:null,count:null,status:e,statusText:t}}function bi(s,e){return e===void 0||e<=0?s:(t,r)=>{const i=new AbortController,n=setTimeout(()=>i.abort(),e),a=r?.signal;if(a){if(a.aborted)return clearTimeout(n),s(t,r);const o=()=>{clearTimeout(n),i.abort()};return a.addEventListener("abort",o,{once:!0}),s(t,he(he({},r),{},{signal:i.signal})).finally(()=>{clearTimeout(n),a.removeEventListener("abort",o)})}return s(t,he(he({},r),{},{signal:i.signal})).finally(()=>clearTimeout(n))}}var wi=class _r{constructor(e,{headers:t={},schema:r,fetch:i,timeout:n,urlLengthLimit:a=8e3,retry:o,wrapFetch:c}={}){this.url=e,this.headers=new Headers(t),this.schemaName=r,this.urlLengthLimit=a,this.timeout=n,this.wrapFetch=c,this.baseFetch=i??globalThis.fetch,this.fetch=this.baseFetch?this.decorateFetch(this.baseFetch):void 0,this.retry=o}decorateFetch(e){return bi(this.wrapFetch?this.wrapFetch(e):e,this.timeout)}from(e,t){var r,i;if(!e||typeof e!="string"||e.trim()==="")throw new Error("Invalid relation name: relation must be a non-empty string.");return new vi(new URL(`${this.url}/${e}`),{headers:new Headers(this.headers),schema:this.schemaName,fetch:t?.fetch?this.decorateFetch(t.fetch):this.fetch,urlLengthLimit:(r=t?.urlLengthLimit)!==null&&r!==void 0?r:this.urlLengthLimit,retry:(i=t?.retry)!==null&&i!==void 0?i:this.retry})}schema(e){return new _r(this.url,{headers:this.headers,schema:e,fetch:this.baseFetch,timeout:this.timeout,wrapFetch:this.wrapFetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}async getOpenApiSpec(){var e=this,t;const r=new Headers(e.headers);r.set("Accept","application/openapi+json"),e.schemaName&&r.set("Accept-Profile",e.schemaName);const i={};r.forEach((l,d)=>{i[d]=l});const n=(t=e.fetch)!==null&&t!==void 0?t:globalThis.fetch;let a;try{var o;a=await wr(n,`${e.url}/`,{method:"GET",headers:i},(o=e.retry)!==null&&o!==void 0?o:!0)}catch(l){return Ss(l,0,"")}let c;try{c=await a.text()}catch(l){return Ss(l,a.status,a.statusText)}if(a.ok)try{return{success:!0,error:null,data:JSON.parse(c),count:null,status:a.status,statusText:a.statusText}}catch{}return{success:!1,error:yi(c,a.statusText),data:null,count:null,status:a.status,statusText:a.statusText}}rpc(e,t={},{head:r=!1,get:i=!1,count:n}={}){var a;let o;const c=new URL(`${this.url}/rpc/${e}`);let l;const d=h=>h!==null&&typeof h=="object"&&(!Array.isArray(h)||h.some(d)),u=r&&Object.values(t).some(d);u?(o="POST",l=t):r||i?(o=r?"HEAD":"GET",Object.entries(t).filter(([h,p])=>p!==void 0).map(([h,p])=>[h,Array.isArray(p)?`{${p.join(",")}}`:`${p}`]).forEach(([h,p])=>{c.searchParams.append(h,p)})):(o="POST",l=t);const m=new Headers(this.headers);return u?m.set("Prefer",n?`count=${n},return=minimal`:"return=minimal"):n&&m.set("Prefer",`count=${n}`),new Se({method:o,url:c,headers:m,schema:this.schemaName,body:l,fetch:(a=this.fetch)!==null&&a!==void 0?a:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};class _i{constructor(){}static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",wsConstructor:WebSocket};const t=globalThis;if(typeof globalThis<"u"&&typeof t.WebSocket<"u")return{type:"native",wsConstructor:t.WebSocket};const r=typeof global<"u"?global:void 0;if(r&&typeof r.WebSocket<"u")return{type:"native",wsConstructor:r.WebSocket};if(typeof globalThis<"u"&&typeof t.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&t.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};const i=globalThis.process;if(i){const n=i.versions;if(n&&n.node)return{type:"unsupported",error:"Node.js detected but native WebSocket not found.",workaround:"Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){const e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let t=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),new Error(t)}static isWebSocketSupported(){try{return this.detectEnvironment().type==="native"}catch{return!1}}}const ki="2.120.0",Si=`realtime-js/${ki}`,kr="1.0.0",Sr="2.0.0",$i=Sr,Ei=1e4,xi=15e3,Ti=1e4,Ai=100,ne={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},$r={close:"phx_close",error:"phx_error",join:"phx_join",leave:"phx_leave",access_token:"access_token"},Jt={connecting:"connecting",closing:"closing",closed:"closed"};class Qe{constructor(e){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT="broadcast",this.allowedMetadataKeys=Qe.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=e??Qe.DEFAULT_METADATA_KEYS}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event=="string")return t(this._binaryEncodeUserBroadcastPush(e));let r=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(r))}_binaryEncodeUserBroadcastPush(e){var t;return this._isArrayBuffer((t=e.payload)===null||t===void 0?void 0:t.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){var t,r;const i=(r=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&r!==void 0?r:new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,i)}_encodeJsonUserBroadcastPush(e){var t,r;const i=(r=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&r!==void 0?r:{},a=new TextEncoder().encode(JSON.stringify(i)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,a)}_encodeUserBroadcastPush(e,t,r){var i,n;const a=new TextEncoder,o=a.encode(e.topic),c=a.encode((i=e.ref)!==null&&i!==void 0?i:""),l=a.encode((n=e.join_ref)!==null&&n!==void 0?n:""),d=a.encode(e.payload.event),u=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},m=a.encode(Object.keys(u).length===0?"":JSON.stringify(u));if(l.length>255)throw new Error(`joinRef length ${l.length} exceeds maximum of 255`);if(c.length>255)throw new Error(`ref length ${c.length} exceeds maximum of 255`);if(o.length>255)throw new Error(`topic length ${o.length} exceeds maximum of 255`);if(d.length>255)throw new Error(`userEvent length ${d.length} exceeds maximum of 255`);if(m.length>255)throw new Error(`metadata length ${m.length} exceeds maximum of 255`);const h=this.USER_BROADCAST_PUSH_META_LENGTH+l.length+c.length+o.length+d.length+m.length,p=new ArrayBuffer(this.HEADER_LENGTH+h),f=new DataView(p),v=new Uint8Array(p);let b=0;f.setUint8(b++,this.KINDS.userBroadcastPush),f.setUint8(b++,l.length),f.setUint8(b++,c.length),f.setUint8(b++,o.length),f.setUint8(b++,d.length),f.setUint8(b++,m.length),f.setUint8(b++,t),v.set(l,b),b+=l.length,v.set(c,b),b+=c.length,v.set(o,b),b+=o.length,v.set(d,b),b+=d.length,v.set(m,b),b+=m.length;var y=new Uint8Array(p.byteLength+r.byteLength);return y.set(new Uint8Array(p),0),y.set(new Uint8Array(r),p.byteLength),y.buffer}decode(e,t){if(this._isArrayBuffer(e)){let r=this._binaryDecode(e);return t(r)}if(typeof e=="string"){const r=JSON.parse(e),[i,n,a,o,c]=r;return t({join_ref:i,ref:n,topic:a,event:o,payload:c})}return t({})}_binaryDecode(e){const t=new DataView(e),r=t.getUint8(0),i=new TextDecoder;switch(r){case this.KINDS.userBroadcast:return this._decodeUserBroadcast(e,t,i)}}_decodeUserBroadcast(e,t,r){const i=t.getUint8(1),n=t.getUint8(2),a=t.getUint8(3),o=t.getUint8(4);let c=this.HEADER_LENGTH+4;const l=r.decode(e.slice(c,c+i));c=c+i;const d=r.decode(e.slice(c,c+n));c=c+n;const u=r.decode(e.slice(c,c+a));c=c+a;const m=e.slice(c,e.byteLength),h=o===this.JSON_ENCODING?JSON.parse(r.decode(m)):m,p={type:this.BROADCAST_EVENT,event:d,payload:h};return a>0&&(p.meta=JSON.parse(u)),{join_ref:null,ref:null,topic:l,event:this.BROADCAST_EVENT,payload:p}}_isArrayBuffer(e){var t;return e instanceof ArrayBuffer||((t=e?.constructor)===null||t===void 0?void 0:t.name)==="ArrayBuffer"}_pick(e,t){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).filter(([r])=>t.includes(r)))}}Qe.DEFAULT_METADATA_KEYS=["persist"];var I;(function(s){s.abstime="abstime",s.bool="bool",s.date="date",s.daterange="daterange",s.float4="float4",s.float8="float8",s.int2="int2",s.int4="int4",s.int4range="int4range",s.int8="int8",s.int8range="int8range",s.json="json",s.jsonb="jsonb",s.money="money",s.numeric="numeric",s.oid="oid",s.reltime="reltime",s.text="text",s.time="time",s.timestamp="timestamp",s.timestamptz="timestamptz",s.timetz="timetz",s.tsrange="tsrange",s.tstzrange="tstzrange"})(I||(I={}));const $s=(s,e,t={})=>{var r;const i=(r=t.skipTypes)!==null&&r!==void 0?r:[];return e?Object.keys(e).reduce((n,a)=>(n[a]=Ri(a,s,e,i),n),{}):{}},Ri=(s,e,t,r)=>{const i=e.find(o=>o.name===s),n=i?.type,a=t[s];return n&&!r.includes(n)?Er(n,a):Yt(a)},Er=(s,e)=>{if(s.charAt(0)==="_"){const t=s.slice(1,s.length);return Ii(e,t)}switch(s){case I.bool:return Oi(e);case I.float4:case I.float8:case I.int2:case I.int4:case I.int8:case I.numeric:case I.oid:return Ci(e);case I.json:case I.jsonb:return Li(e);case I.timestamp:return Pi(e);case I.abstime:case I.date:case I.daterange:case I.int4range:case I.int8range:case I.money:case I.reltime:case I.text:case I.time:case I.timestamptz:case I.timetz:case I.tsrange:case I.tstzrange:return Yt(e);default:return Yt(e)}},Yt=s=>s,Oi=s=>{switch(s){case"t":return!0;case"f":return!1;default:return s}},Ci=s=>{if(typeof s=="string"){const e=parseFloat(s);if(!Number.isNaN(e))return e}return s},Li=s=>{if(typeof s=="string")try{return JSON.parse(s)}catch{return s}return s},Ii=(s,e)=>{if(typeof s!="string")return s;const t=s.length-1,r=s[t];if(s[0]==="{"&&r==="}"){let n;const a=s.slice(1,t);try{n=JSON.parse("["+a+"]")}catch{n=a?a.split(","):[]}return n.map(o=>Er(e,o))}return s},Pi=s=>typeof s=="string"?s.replace(" ","T"):s,xr=s=>{const e=new URL(s);return e.protocol=e.protocol.replace(/^ws/i,"http"),e.pathname=e.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),e.pathname===""||e.pathname==="/"?e.pathname="/api/broadcast":e.pathname=e.pathname+"/api/broadcast",e.href};var Te=s=>typeof s=="function"?s:function(){return s},ji=typeof self<"u"?self:null,$e=typeof window<"u"?window:null,Y=ji||$e||globalThis,Ni="2.0.0",qi=1e4,Ui=1e3,Di=100,Q={connecting:0,open:1,closing:2,closed:3},H={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},ee={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave"},Qt={longpoll:"longpoll",websocket:"websocket"},Mi={complete:4},Xt="base64url.bearer.phx.",lt=class{constructor(s,e,t,r){this.channel=s,this.event=e,this.payload=t||function(){return{}},this.receivedResp=null,this.timeout=r,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(s){this.timeout=s,this.reset(),this.send()}send(){this.hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(s,e){return this.hasReceived(s)&&e(this.receivedResp.response),this.recHooks.push({status:s,callback:e}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:s,response:e,_ref:t}){this.recHooks.filter(r=>r.status===s).forEach(r=>r.callback(e))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,s=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=s,this.matchReceive(s)}),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}hasReceived(s){return this.receivedResp&&this.receivedResp.status===s}trigger(s,e){this.channel.trigger(this.refEvent,{status:s,response:e})}},Tr=class{constructor(s,e){this.callback=s,this.timerCalc=e,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}},Bi=class{constructor(s,e,t){this.state=H.closed,this.topic=s,this.params=Te(e||{}),this.socket=t,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new lt(this,ee.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new Tr(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive("ok",()=>{this.state=H.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(r=>r.send()),this.pushBuffer=[]}),this.joinPush.receive("error",r=>{this.state=H.errored,this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,r),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log("channel",`close ${this.topic}`),this.state=H.closed,this.socket.remove(this)}),this.onError(r=>{this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,r),this.isJoining()&&this.joinPush.reset(),this.state=H.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive("timeout",()=>{this.socket.hasLogger()&&this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),new lt(this,ee.leave,Te({}),this.timeout).send(),this.state=H.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(ee.reply,(r,i)=>{this.trigger(this.replyEventName(i),r)})}join(s=this.timeout){if(this.joinedOnce)throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");return this.timeout=s,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(s=>s.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=H.closed,this.bindings=[]}onClose(s){this.on(ee.close,s)}onError(s){return this.on(ee.error,e=>s(e))}on(s,e){let t=this.bindingRef++;return this.bindings.push({event:s,ref:t,callback:e}),t}off(s,e){this.bindings=this.bindings.filter(t=>!(t.event===s&&(typeof e>"u"||e===t.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(s,e,t=this.timeout){if(e=e||{},!this.joinedOnce)throw new Error(`tried to push '${s}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let r=new lt(this,s,function(){return e},t);return this.canPush()?r.send():(r.startTimeout(),this.pushBuffer.push(r)),r}leave(s=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=H.leaving;let e=()=>{this.socket.hasLogger()&&this.socket.log("channel",`leave ${this.topic}`),this.trigger(ee.close,"leave")},t=new lt(this,ee.leave,Te({}),s);return t.receive("ok",()=>e()).receive("timeout",()=>e()),t.send(),this.canPush()||t.trigger("ok",{}),t}onMessage(s,e,t){return e}filterBindings(s,e,t){return!0}isMember(s,e,t,r){return this.topic!==s?!1:r&&r!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log("channel","dropping outdated message",{topic:s,event:e,payload:t,joinRef:r}),!1):!0}joinRef(){return this.joinPush.ref}rejoin(s=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=H.joining,this.joinPush.resend(s))}trigger(s,e,t,r){let i=this.onMessage(s,e,t,r);if(e&&!i)throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");let n=this.bindings.filter(a=>a.event===s&&this.filterBindings(a,e,t));for(let a=0;a<n.length;a++)n[a].callback(i,t,r||this.joinRef())}replyEventName(s){return`chan_reply_${s}`}isClosed(){return this.state===H.closed}isErrored(){return this.state===H.errored}isJoined(){return this.state===H.joined}isJoining(){return this.state===H.joining}isLeaving(){return this.state===H.leaving}},St=class{static request(s,e,t,r,i,n,a){if(Y.XDomainRequest){let o=new Y.XDomainRequest;return this.xdomainRequest(o,s,e,r,i,n,a)}else if(Y.XMLHttpRequest){let o=new Y.XMLHttpRequest;return this.xhrRequest(o,s,e,t,r,i,n,a)}else{if(Y.fetch&&Y.AbortController)return this.fetchRequest(s,e,t,r,i,n,a);throw new Error("No suitable XMLHttpRequest implementation found")}}static fetchRequest(s,e,t,r,i,n,a){let o={method:s,headers:t,body:r},c=null;return i&&(c=new AbortController,setTimeout(()=>c.abort(),i),o.signal=c.signal),Y.fetch(e,o).then(l=>l.text()).then(l=>this.parseJSON(l)).then(l=>a&&a(l)).catch(l=>{l.name==="AbortError"&&n?n():a&&a(null)}),c}static xdomainRequest(s,e,t,r,i,n,a){return s.timeout=i,s.open(e,t),s.onload=()=>{let o=this.parseJSON(s.responseText);a&&a(o)},n&&(s.ontimeout=n),s.onprogress=()=>{},s.send(r),s}static xhrRequest(s,e,t,r,i,n,a,o){s.open(e,t,!0),s.timeout=n;for(let[c,l]of Object.entries(r))s.setRequestHeader(c,l);return s.onerror=()=>o&&o(null),s.onreadystatechange=()=>{if(s.readyState===Mi.complete&&o){let c=this.parseJSON(s.responseText);o(c)}},a&&(s.ontimeout=a),s.send(i),s}static parseJSON(s){if(!s||s==="")return null;try{return JSON.parse(s)}catch{return console&&console.log("failed to parse JSON response",s),null}}static serialize(s,e){let t=[];for(var r in s){if(!Object.prototype.hasOwnProperty.call(s,r))continue;let i=e?`${e}[${r}]`:r,n=s[r];typeof n=="object"?t.push(this.serialize(n,i)):t.push(encodeURIComponent(i)+"="+encodeURIComponent(n))}return t.join("&")}static appendParams(s,e){if(Object.keys(e).length===0)return s;let t=s.match(/\?/)?"&":"?";return`${s}${t}${this.serialize(e)}`}},Fi=s=>{let e="",t=new Uint8Array(s),r=t.byteLength;for(let i=0;i<r;i++)e+=String.fromCharCode(t[i]);return btoa(e)},ve=class{constructor(s,e){e&&e.length===2&&e[1].startsWith(Xt)&&(this.authToken=atob(e[1].slice(Xt.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(s),this.readyState=Q.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(s){return s.replace("ws://","http://").replace("wss://","https://").replace(new RegExp("(.*)/"+Qt.websocket),"$1/"+Qt.longpoll)}endpointURL(){return St.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(s,e,t){this.close(s,e,t),this.readyState=Q.connecting}ontimeout(){this.onerror("timeout"),this.closeAndRetry(1005,"timeout",!1)}isActive(){return this.readyState===Q.open||this.readyState===Q.connecting}poll(){const s={Accept:"application/json"};this.authToken&&(s["X-Phoenix-AuthToken"]=this.authToken),this.ajax("GET",s,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:r,messages:i}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,"session_gone",!1);return}this.token=r}else t=0;switch(t){case 200:i.forEach(n=>{setTimeout(()=>this.onmessage({data:n}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=Q.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,"forbidden",!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,"internal server error",500);break;default:throw new Error(`unhandled poll status ${t}`)}})}send(s){typeof s!="string"&&(s=Fi(s)),this.currentBatch?this.currentBatch.push(s):this.awaitingBatchAck?this.batchBuffer.push(s):(this.currentBatch=[s],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(s,e=0){this.awaitingBatchAck=!0;const t=e+Di,r=s.slice(e,t);this.ajax("POST",{"Content-Type":"application/x-ndjson"},r.join(`
`),()=>this.onerror("timeout"),i=>{!i||i.status!==200?(this.awaitingBatchAck=!1,this.onerror(i&&i.status),this.closeAndRetry(1011,"internal server error",!1)):t<s.length?this.batchSend(s,t):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(s,e,t){for(let i of this.reqs)i.abort();this.readyState=Q.closed;let r=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:s,reason:e,wasClean:t});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<"u"?this.onclose(new CloseEvent("close",r)):this.onclose(r)}ajax(s,e,t,r,i){let n,a=()=>{this.reqs.delete(n),r()};n=St.request(s,this.endpointURL(),e,t,this.timeout,a,o=>{this.reqs.delete(n),this.isActive()&&i(o)}),this.reqs.add(n)}},Hi=class ze{constructor(e,t={}){let r=t.events||{state:"presence_state",diff:"presence_diff"};this.state=Object.create(null),this.pendingDiffs=[],this.channel=e,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(r.state,i=>{let{onJoin:n,onLeave:a,onSync:o}=this.caller;this.joinRef=this.channel.joinRef(),this.state=ze.syncState(this.state,i,n,a),this.pendingDiffs.forEach(c=>{this.state=ze.syncDiff(this.state,c,n,a)}),this.pendingDiffs=[],o()}),this.channel.on(r.diff,i=>{let{onJoin:n,onLeave:a,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(i):(this.state=ze.syncDiff(this.state,i,n,a),o())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(e){return ze.list(this.state,e)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,r,i){let n=this.toNullProtoObj(this.clone(e));t=this.toNullProtoObj(t);let a=Object.create(null),o=Object.create(null);return this.map(n,(c,l)=>{t[c]||(o[c]=l)}),this.map(t,(c,l)=>{let d=n[c];if(d){let u=l.metas.map(f=>f.phx_ref),m=d.metas.map(f=>f.phx_ref),h=l.metas.filter(f=>m.indexOf(f.phx_ref)<0),p=d.metas.filter(f=>u.indexOf(f.phx_ref)<0);h.length>0&&(a[c]=l,a[c].metas=h),p.length>0&&(o[c]=this.clone(d),o[c].metas=p)}else a[c]=l}),this.syncDiff(n,{joins:a,leaves:o},r,i)}static syncDiff(e,t,r,i){e=this.toNullProtoObj(e);let{joins:n,leaves:a}=this.clone(t);return r||(r=function(){}),i||(i=function(){}),this.map(n,(o,c)=>{let l=e[o];if(e[o]=this.clone(c),l){let d=e[o].metas.map(m=>m.phx_ref),u=l.metas.filter(m=>d.indexOf(m.phx_ref)<0);e[o].metas.unshift(...u)}r(o,l,c)}),this.map(a,(o,c)=>{let l=e[o];if(!l)return;let d=c.metas.map(u=>u.phx_ref);l.metas=l.metas.filter(u=>d.indexOf(u.phx_ref)<0),i(o,l,c),l.metas.length===0&&delete e[o]}),e}static list(e,t){return t||(t=function(r,i){return i}),this.map(e,(r,i)=>t(r,i))}static map(e,t){return Object.getOwnPropertyNames(e).map(r=>t(r,e[r]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let t=Object.create(null);return Object.getOwnPropertyNames(e).forEach(r=>{t[r]=e[r]}),t}static clone(e){return JSON.parse(JSON.stringify(e))}},ct={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(s,e){if(s.payload.constructor===ArrayBuffer)return e(this.binaryEncode(s));{let t=[s.join_ref,s.ref,s.topic,s.event,s.payload];return e(JSON.stringify(t))}},decode(s,e){if(s.constructor===ArrayBuffer)return e(this.binaryDecode(s));{let[t,r,i,n,a]=JSON.parse(s);return e({join_ref:t,ref:r,topic:i,event:n,payload:a})}},binaryEncode(s){let{join_ref:e,ref:t,event:r,topic:i,payload:n}=s,a=new TextEncoder,o=a.encode(e),c=a.encode(t),l=a.encode(i),d=a.encode(r);this.assertFieldSize(o.byteLength,"join_ref"),this.assertFieldSize(c.byteLength,"ref"),this.assertFieldSize(l.byteLength,"topic"),this.assertFieldSize(d.byteLength,"event");let u=this.META_LENGTH+o.byteLength+c.byteLength+l.byteLength+d.byteLength,m=new ArrayBuffer(this.HEADER_LENGTH+u),h=new Uint8Array(m),p=new DataView(m),f=0;p.setUint8(f++,this.KINDS.push),p.setUint8(f++,o.byteLength),p.setUint8(f++,c.byteLength),p.setUint8(f++,l.byteLength),p.setUint8(f++,d.byteLength),h.set(o,f),f+=o.byteLength,h.set(c,f),f+=c.byteLength,h.set(l,f),f+=l.byteLength,h.set(d,f),f+=d.byteLength;var v=new Uint8Array(m.byteLength+n.byteLength);return v.set(h,0),v.set(new Uint8Array(n),m.byteLength),v.buffer},assertFieldSize(s,e){if(s>255)throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${s} bytes`)},binaryDecode(s){let e=new DataView(s),t=e.getUint8(0),r=new TextDecoder;switch(t){case this.KINDS.push:return this.decodePush(s,e,r);case this.KINDS.reply:return this.decodeReply(s,e,r);case this.KINDS.broadcast:return this.decodeBroadcast(s,e,r)}},decodePush(s,e,t){let r=e.getUint8(1),i=e.getUint8(2),n=e.getUint8(3),a=this.HEADER_LENGTH+this.META_LENGTH-1,o=t.decode(s.slice(a,a+r));a=a+r;let c=t.decode(s.slice(a,a+i));a=a+i;let l=t.decode(s.slice(a,a+n));a=a+n;let d=s.slice(a,s.byteLength);return{join_ref:o,ref:null,topic:c,event:l,payload:d}},decodeReply(s,e,t){let r=e.getUint8(1),i=e.getUint8(2),n=e.getUint8(3),a=e.getUint8(4),o=this.HEADER_LENGTH+this.META_LENGTH,c=t.decode(s.slice(o,o+r));o=o+r;let l=t.decode(s.slice(o,o+i));o=o+i;let d=t.decode(s.slice(o,o+n));o=o+n;let u=t.decode(s.slice(o,o+a));o=o+a;let m=s.slice(o,s.byteLength),h={status:u,response:m};return{join_ref:c,ref:l,topic:d,event:ee.reply,payload:h}},decodeBroadcast(s,e,t){let r=e.getUint8(1),i=e.getUint8(2),n=this.HEADER_LENGTH+2,a=t.decode(s.slice(n,n+r));n=n+r;let o=t.decode(s.slice(n,n+i));n=n+i;let c=s.slice(n,s.byteLength);return{join_ref:null,ref:null,topic:a,event:o,payload:c}}},Wi=class{constructor(s,e={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=e.timeout||qi,this.transport=e.transport||Y.WebSocket||ve,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=e.longPollFallbackMs,this.fallbackTimer=null;let t=null;try{t=Y&&Y.sessionStorage}catch{}this.sessionStore=e.sessionStorage||t,this.establishedConnections=0,this.defaultEncoder=ct.encode.bind(ct),this.defaultDecoder=ct.decode.bind(ct),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=e.binaryType||"arraybuffer",this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport!==ve?(this.encode=e.encode||this.defaultEncoder,this.decode=e.decode||this.defaultDecoder):(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder);let r=null;$e&&$e.addEventListener&&($e.addEventListener("pagehide",i=>{this.conn&&(this.disconnect(),r=this.connectClock)}),$e.addEventListener("pageshow",i=>{r===this.connectClock&&(r=null,this.connect())}),$e.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=e.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=e.autoSendHeartbeat??!0,this.heartbeatCallback=e.heartbeatCallback??(()=>{}),this.rejoinAfterMs=i=>e.rejoinAfterMs?e.rejoinAfterMs(i):[1e3,2e3,5e3][i-1]||1e4,this.reconnectAfterMs=i=>e.reconnectAfterMs?e.reconnectAfterMs(i):[10,50,100,150,200,250,500,1e3,2e3][i-1]||5e3,this.logger=e.logger||null,!this.logger&&e.debug&&(this.logger=(i,n,a)=>{console.log(`${i}: ${n}`,a)}),this.longpollerTimeout=e.longpollerTimeout||2e4,this.params=Te(e.params||{}),this.endPoint=`${s}/${Qt.websocket}`,this.vsn=e.vsn||Ni,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new Tr(()=>{if(this.pageHidden){this.log("Not reconnecting as page is hidden!"),this.teardown();return}this.teardown(async()=>{e.beforeReconnect&&await e.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=e.authToken&&Te(e.authToken)}getLongPollTransport(){return ve}replaceTransport(s){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&(this.conn.close(),this.conn=null),this.transport=s}protocol(){return location.protocol.match(/^https/)?"wss":"ws"}endPointURL(){let s=St.appendParams(St.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return s.charAt(0)!=="/"?s:s.charAt(1)==="/"?`${this.protocol()}:${s}`:`${this.protocol()}://${location.host}${s}`}disconnect(s,e,t){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,s&&s()},e,t)}connect(s){s&&(console&&console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"),this.params=Te(s)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==ve?this.connectWithFallback(ve,this.longPollFallbackMs):this.transportConnect())}log(s,e,t){this.logger&&this.logger(s,e,t)}hasLogger(){return this.logger!==null}onOpen(s){let e=this.makeRef();return this.stateChangeCallbacks.open.push([e,s]),e}onClose(s){let e=this.makeRef();return this.stateChangeCallbacks.close.push([e,s]),e}onError(s){let e=this.makeRef();return this.stateChangeCallbacks.error.push([e,s]),e}onMessage(s){let e=this.makeRef();return this.stateChangeCallbacks.message.push([e,s]),e}onHeartbeat(s){this.heartbeatCallback=s}ping(s){if(!this.isConnected())return!1;let e=this.makeRef(),t=Date.now();this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:e});let r=this.onMessage(i=>{i.ref===e&&(this.off([r]),s(Date.now()-t))});return!0}transportName(s){switch(s){case ve:return"LongPoll";default:return s.name}}transportConnect(){this.connectClock++,this.closeWasClean=!1;let s;this.authToken&&(s=["phoenix",`${Xt}${btoa(this.authToken()).replace(/=/g,"")}`]),this.conn=new this.transport(this.endPointURL(),s),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(s){return this.sessionStore&&this.sessionStore.getItem(s)}storeSession(s,e){this.sessionStore&&this.sessionStore.setItem(s,e)}connectWithFallback(s,e=2500){clearTimeout(this.fallbackTimer);let t=!1,r=!0,i,n,a=this.transportName(s),o=c=>{this.log("transport",`falling back to ${a}...`,c),this.off([i,n]),r=!1,this.replaceTransport(s),this.transportConnect()};if(this.getSession(`phx:fallback:${a}`))return o("memorized");this.fallbackTimer=setTimeout(o,e),n=this.onError(c=>{this.log("transport","error",c),r&&!t&&(clearTimeout(this.fallbackTimer),o(c))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(t=!0,!r){let c=this.transportName(s);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${c}`,"true"),this.log("transport",`established ${c} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(o,e),this.ping(c=>{this.log("transport","connected to primary after",c),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log("transport",`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks("open")}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(s){this.log("error","error in heartbeat callback",s)}this.triggerChanError(new Error("heartbeat timeout")),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),Ui,"heartbeat timeout")}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(s,e,t){if(!this.conn)return s&&s();const r=this.conn;this.waitForBufferDone(r,()=>{e?r.close(e,t||""):r.close(),this.waitForSocketClosed(r,()=>{this.conn===r&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),s&&s()})})}waitForBufferDone(s,e,t=1){if(t===5||!s.bufferedAmount){e();return}setTimeout(()=>{this.waitForBufferDone(s,e,t+1)},150*t)}waitForSocketClosed(s,e,t=1){if(t===5||s.readyState===Q.closed){e();return}setTimeout(()=>{this.waitForSocketClosed(s,e,t+1)},150*t)}onConnClose(s){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log("transport","close",s),this.triggerChanError(s),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks("close",s)}onConnError(s){this.hasLogger()&&this.log("transport","error",s);let e=this.transport,t=this.establishedConnections;this.triggerStateCallbacks("error",s,e,t),(e===this.transport||t>0)&&this.triggerChanError(s)}triggerChanError(s){this.channels.forEach(e=>{e.isErrored()||e.isLeaving()||e.isClosed()||e.trigger(ee.error,s)})}connectionState(){switch(this.conn&&this.conn.readyState){case Q.connecting:return"connecting";case Q.open:return"open";case Q.closing:return"closing";default:return"closed"}}isConnected(){return this.connectionState()==="open"}remove(s){this.off(s.stateChangeRefs),this.channels=this.channels.filter(e=>e!==s)}off(s){for(let e in this.stateChangeCallbacks)this.stateChangeCallbacks[e]=this.stateChangeCallbacks[e].filter(([t])=>s.indexOf(t)===-1)}channel(s,e={}){let t=new Bi(s,e,this);return this.channels.push(t),t}push(s){if(this.hasLogger()){let{topic:e,event:t,payload:r,ref:i,join_ref:n}=s;this.log("push",`${e} ${t} (${n}, ${i})`,r)}this.isConnected()?this.encode(s,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(s,e=>this.conn.send(e)))}makeRef(){let s=this.ref+1;return s===this.ref?this.ref=0:this.ref=s,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(s){this.log("error","error in heartbeat callback",s)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(s){this.log("error","error in heartbeat callback",s)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(s=>s()),this.sendBuffer=[])}onConnMessage(s){this.decode(s.data,e=>{let{topic:t,event:r,payload:i,ref:n,join_ref:a}=e;if(n&&n===this.pendingHeartbeatRef){const o=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(i.status==="ok"?"ok":"error",o)}catch(c){this.log("error","error in heartbeat callback",c)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log("receive",`${i.status||""} ${t} ${r} ${n&&"("+n+")"||""}`.trim(),i);for(let o=0;o<this.channels.length;o++){const c=this.channels[o];c.isMember(t,r,i,a)&&c.trigger(r,i,n,a)}this.triggerStateCallbacks("message",e)})}triggerStateCallbacks(s,...e){try{this.stateChangeCallbacks[s].forEach(([t,r])=>{try{r(...e)}catch(i){this.log("error",`error in ${s} callback`,i)}})}catch(t){this.log("error",`error triggering ${s} callbacks`,t)}}leaveOpenTopic(s){let e=this.channels.find(t=>t.topic===s&&(t.isJoined()||t.isJoining()));e&&(this.hasLogger()&&this.log("transport",`leaving duplicate topic "${s}"`),e.leave())}};class Je{constructor(e,t){const r=Ki(t);this.presence=new Hi(e.getChannel(),r),this.presence.onJoin((i,n,a)=>{const o=Je.onJoinPayload(i,n,a);e.getChannel().trigger("presence",o)}),this.presence.onLeave((i,n,a)=>{const o=Je.onLeavePayload(i,n,a);e.getChannel().trigger("presence",o)}),this.presence.onSync(()=>{e.getChannel().trigger("presence",{event:"sync"})})}get state(){return Je.transformState(this.presence.state)}static transformState(e){return e=zi(e),Object.getOwnPropertyNames(e).reduce((t,r)=>{const i=e[r];return t[r]=yt(i),t},{})}static onJoinPayload(e,t,r){const i=Es(t),n=yt(r);return{event:"join",key:e,currentPresences:i,newPresences:n}}static onLeavePayload(e,t,r){const i=Es(t),n=yt(r);return{event:"leave",key:e,currentPresences:i,leftPresences:n}}}function yt(s){return s.metas.map(e=>{const t=Object.getOwnPropertyDescriptors(e),r=Object.defineProperties({},t);return r.presence_ref=r.phx_ref,delete r.phx_ref,delete r.phx_ref_prev,r})}function zi(s){return JSON.parse(JSON.stringify(s))}function Ki(s){return s?.events&&{events:s.events}}function Es(s){return s?.metas?yt(s):[]}var xs;(function(s){s.SYNC="sync",s.JOIN="join",s.LEAVE="leave"})(xs||(xs={}));class Vi{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new Je(this.channel.channelAdapter,t)}}function Gi(s){if(s instanceof Error)return s;if(typeof s=="string")return new Error(s);if(s&&typeof s=="object"){const e=s;if(typeof e.code=="number"){const t=typeof e.reason=="string"&&e.reason?` (${e.reason})`:"";return new Error(`socket closed: ${e.code}${t}`,{cause:s})}return new Error("channel error: transport failure",{cause:s})}return new Error("channel error: connection lost")}class Ji{constructor(e,t,r){const i=Yi(r);this.channel=e.getSocket().channel(t,i),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,r){let i;try{i=this.channel.push(e,t,r)}catch{throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>Ai){const n=this.channel.pushBuffer.shift();n.cancelTimeout(),this.socket.log("channel",`discarded push due to buffer overflow: ${n.event}`,n.payload())}return i}updateJoinPayload(e){const t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===ne.joined}isJoined(){return this.state===ne.joined}isJoining(){return this.state===ne.joining}isClosed(){return this.state===ne.closed}isLeaving(){return this.state===ne.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}}function Yi(s){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},s.config)}}const Qi=/[,()"\\]/,Xi=s=>Qi.test(s)||s!==s.trim(),Zi=s=>`"${s.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`,Ts=s=>{const e=s===null?"null":String(s);return Xi(e)?Zi(e):e},en=s=>s===null?"null":String(s),tn=(s,e)=>{if(s==="in"){const t=Array.isArray(e)?e:[e];if(t.length===0)throw new Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(t)).map(i=>Ts(i)).join(",")})`}return s==="is"?`is.${en(e)}`:`${s}.${Ts(e)}`};class sn{constructor(){this.filters=[]}add(e,t,r,i=!1){const n=i?"not.":"";return this.filters.push(`${e}=${n}${tn(t,r)}`),this}eq(e,t){return this.add(e,"eq",t)}neq(e,t){return this.add(e,"neq",t)}gt(e,t){return this.add(e,"gt",t)}gte(e,t){return this.add(e,"gte",t)}lt(e,t){return this.add(e,"lt",t)}lte(e,t){return this.add(e,"lte",t)}in(e,t){return this.add(e,"in",t)}like(e,t){return this.add(e,"like",t)}ilike(e,t){return this.add(e,"ilike",t)}match(e,t){return this.add(e,"match",t)}imatch(e,t){return this.add(e,"imatch",t)}is(e,t){return this.add(e,"is",t)}isDistinct(e,t){return this.add(e,"isdistinct",t)}not(e,t,r){return this.add(e,t,r,!0)}build(){return this.filters.join(",")}toString(){return this.build()}}var As;(function(s){s.ALL="*",s.INSERT="INSERT",s.UPDATE="UPDATE",s.DELETE="DELETE"})(As||(As={}));var ce;(function(s){s.BROADCAST="broadcast",s.PRESENCE="presence",s.POSTGRES_CHANGES="postgres_changes",s.SYSTEM="system"})(ce||(ce={}));var te;(function(s){s.SUBSCRIBED="SUBSCRIBED",s.TIMED_OUT="TIMED_OUT",s.CLOSED="CLOSED",s.CHANNEL_ERROR="CHANNEL_ERROR"})(te||(te={}));class se{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},r){var i,n;if(this.topic=e,this.params=t,this.socket=r,this.bindings={},this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config),this.channelAdapter=new Ji(this.socket.socketAdapter,e,this.params),this.presence=new Vi(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=xr(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&(!((n=(i=this.params.config)===null||i===void 0?void 0:i.broadcast)===null||n===void 0)&&n.replay))throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,t=this.timeout){var r,i,n,a;if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){const{config:{broadcast:o,presence:c,private:l,postgres_changes_options:d}}=this.params,u=(i=(r=this.bindings.postgres_changes)===null||r===void 0?void 0:r.map(v=>v.filter))!==null&&i!==void 0?i:[],m=!!this.bindings[ce.PRESENCE]&&this.bindings[ce.PRESENCE].length>0||((n=this.params.config.presence)===null||n===void 0?void 0:n.enabled)===!0,h={},p=Object.assign({broadcast:o,presence:Object.assign(Object.assign({},c),{enabled:m}),postgres_changes:u,private:l},d?{postgres_changes_options:d}:{});this.socket.accessTokenValue&&(h.access_token=this.socket.accessTokenValue),this._onError(v=>{e?.(te.CHANNEL_ERROR,Gi(v))}),this._onClose(()=>e?.(te.CLOSED)),this.updateJoinPayload(Object.assign({config:p},h)),this._updateFilterMessage();const f=d?.wait&&u.length>0?Math.max(t,((a=d.timeout)!==null&&a!==void 0?a:xi)+Ti):t;this.channelAdapter.subscribe(f).receive("ok",async({postgres_changes:v})=>{if(this.socket._isManualToken()||this.socket.setAuth(),v===void 0){e?.(te.SUBSCRIBED);return}this._updatePostgresBindings(v,e)}).receive("error",v=>{this.state=ne.errored;const b=Object.values(v).join(", ")||"error";e?.(te.CHANNEL_ERROR,new Error(b,{cause:v}))}).receive("timeout",()=>{e?.(te.TIMED_OUT)})}return this}_updatePostgresBindings(e,t){var r;const i=this.bindings.postgres_changes,n=(r=i?.length)!==null&&r!==void 0?r:0,a=[];for(let o=0;o<n;o++){const c=i[o],{filter:{event:l,schema:d,table:u,filter:m}}=c,h=e&&e[o];if(h&&h.event===l&&se.isFilterValueEqual(h.schema,d)&&se.isFilterValueEqual(h.table,u)&&se.isFilterValueEqual(h.filter,m))a.push(Object.assign(Object.assign({},c),{id:h.id}));else{this.unsubscribe(),this.state=ne.errored,t?.(te.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=a,this.state!=ne.errored&&t&&t(te.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,r){const i=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),n=e===ce.PRESENCE||e===ce.POSTGRES_CHANGES;if(i&&n)throw this.socket.log("channel",`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,t,r)}async httpSend(e,t,r={}){var i;if(t==null)return Promise.reject(new Error("Payload is required for httpSend()"));const n=t instanceof ArrayBuffer||ArrayBuffer.isView(t),a={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":n?"application/octet-stream":"application/json"};this.socket.accessTokenValue&&(a.Authorization=`Bearer ${this.socket.accessTokenValue}`);const o=new URL(this.broadcastEndpointURL);if(o.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&o.searchParams.set("private","true"),r.persist){if(!this.private)return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));const u=typeof r.persist=="object"?r.persist.ttl:void 0;u===void 0?o.searchParams.set("persist","true"):o.searchParams.set("persist[ttl]",String(u))}const c={method:"POST",headers:a,body:n?t:JSON.stringify(t)},l=await this._fetchWithTimeout(o.toString(),c,(i=r.timeout)!==null&&i!==void 0?i:this.timeout);if(l.status===202)return{success:!0};if(l.status===404)return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));let d=l.statusText;try{const u=await l.json();d=u.error||u.message||d}catch{}return Promise.reject(new Error(d))}async send(e,t={}){var r,i;if(e.type==="broadcast"&&e.persist&&(!this.private||this.socket.vsn===kr)){const n=this.private?"Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.":"Realtime send() cannot store a message on a public channel.";return this.socket.hasLogger()?this.socket.log("channel",n):console.error(n),"error"}if(!this.channelAdapter.canPush()&&e.type==="broadcast"){const n="Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";this.socket.hasLogger()?this.socket.log("channel",n):console.warn(n);const{event:a,payload:o}=e;if(e.persist){const d="Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";return this.socket.hasLogger()?this.socket.log("channel",d):console.error(d),"error"}const c={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"};this.socket.accessTokenValue&&(c.Authorization=`Bearer ${this.socket.accessTokenValue}`);const l={method:"POST",headers:c,body:JSON.stringify({messages:[{topic:this.subTopic,event:a,payload:o,private:this.private}]})};try{const d=await this._fetchWithTimeout(this.broadcastEndpointURL,l,(r=t.timeout)!==null&&r!==void 0?r:this.timeout);return await((i=d.body)===null||i===void 0?void 0:i.cancel()),d.ok?"ok":"error"}catch(d){return d instanceof Error&&d.name==="AbortError"?"timed out":"error"}}else return new Promise(n=>{var a,o,c;const l=this.channelAdapter.push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((c=(o=(a=this.params)===null||a===void 0?void 0:a.config)===null||o===void 0?void 0:o.broadcast)===null||c===void 0)&&c.ack)&&n("ok"),l.receive("ok",()=>n("ok")),l.receive("error",d=>n(e.persist&&typeof d?.error=="string"?d.error:"error")),l.receive("timeout",()=>n("timed out"))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive("ok",()=>t("ok")).receive("timeout",()=>t("timed out")).receive("error",()=>t("error"))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,r){const i=new AbortController,n=setTimeout(()=>i.abort(),r),a=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:i.signal}));return clearTimeout(n),a}_on(e,t,r){var i;const n=e.toLocaleLowerCase(),a=t?.filter;if((a instanceof sn||typeof a=="object"&&a!==null&&typeof a.build=="function")&&(t=Object.assign(Object.assign({},t),{filter:a.build()})),n===ce.POSTGRES_CHANGES&&((i=this.bindings[n])===null||i===void 0?void 0:i.find(d=>se.isSamePostgresFilter(d.filter,t))))return this.socket.log("error",`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,t),this;const o=this.channelAdapter.on(e,r),c={type:n,filter:t,callback:r,ref:o};return this.bindings[n]?this.bindings[n].push(c):this.bindings[n]=[c],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,r)=>{var i,n,a,o,c,l,d;const u=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(u,r))return!1;const m=(i=this.bindings[u])===null||i===void 0?void 0:i.find(h=>h.ref===e.ref);if(!m)return!0;if(["broadcast","presence","postgres_changes"].includes(u))if("id"in m){const h=m.id,p=(n=m.filter)===null||n===void 0?void 0:n.event;return h&&((a=t.ids)===null||a===void 0?void 0:a.includes(h))&&(p==="*"||p?.toLocaleLowerCase()===((o=t.data)===null||o===void 0?void 0:o.type.toLocaleLowerCase()))}else{const h=(l=(c=m?.filter)===null||c===void 0?void 0:c.event)===null||l===void 0?void 0:l.toLocaleLowerCase();return h==="*"||h===((d=t?.event)===null||d===void 0?void 0:d.toLocaleLowerCase())}else return m.type.toLocaleLowerCase()===u})}_notThisChannelEvent(e,t){const{close:r,error:i,leave:n,join:a}=$r;return t&&[r,i,n,a].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,r)=>{if(typeof t=="object"&&"ids"in t){const i=t.data,{schema:n,table:a,commit_timestamp:o,type:c,errors:l}=i;return Object.assign(Object.assign({},{schema:n,table:a,commit_timestamp:o,eventType:c,new:{},old:{},errors:l}),this._getPayloadRecords(i))}return t})}copyBindings(e){if(this.joinedOnce)throw new Error("cannot copy bindings into joined channel");for(const t in e.bindings)for(const r of e.bindings[t])this._on(r.type,r.filter,r.callback)}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}static isSamePostgresFilter(e,t){var r,i,n,a;const o=(i=(r=e?.select)===null||r===void 0?void 0:r.join())!==null&&i!==void 0?i:void 0,c=(a=(n=t?.select)===null||n===void 0?void 0:n.join())!==null&&a!==void 0?a:void 0;return e?.event===t?.event&&se.isFilterValueEqual(e?.schema,t?.schema)&&se.isFilterValueEqual(e?.table,t?.table)&&se.isFilterValueEqual(e?.filter,t?.filter)&&o===c}_getPayloadRecords(e){const t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=$s(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=$s(e.columns,e.old_record)),t}}class rn{constructor(e,t){this.socket=new Wi(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,r,i=1e4){return new Promise(n=>{setTimeout(()=>n("timeout"),i),this.socket.disconnect(()=>{e(),n("ok")},t,r)})}push(e){this.socket.push(e)}log(e,t,r){this.socket.log(e,t,r)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==Jt.connecting}isDisconnecting(){return this.socket.connectionState()==Jt.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}}const Rs={HEARTBEAT_INTERVAL:25e3},nn=[1e3,2e3,5e3,1e4],an=1e4;function on(){const s=new Map;return{get length(){return s.size},clear(){s.clear()},getItem(e){return s.has(e)?s.get(e):null},key(e){var t;return(t=Array.from(s.keys())[e])!==null&&t!==void 0?t:null},removeItem(e){s.delete(e)},setItem(e,t){s.set(e,String(t))}}}function ln(){try{if(typeof globalThis<"u"&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return on()}const cn=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;class dn{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){var r;if(this.channels=new Array,this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint="",this.headers={},this.params={},this.ref=0,this.serializer=new Qe,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=n=>n?(...a)=>n(...a):(...a)=>fetch(...a),!(!((r=t?.params)===null||r===void 0)&&r.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=t.params.apikey;const i=this._initializeOptions(t);this.socketAdapter=new rn(e,i),this.httpEndpoint=xr(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely("connect"),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){const t=e.message;throw new Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this._cancelPendingDisconnect(),this.isDisconnecting()?"ok":await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return t==="ok"&&e.teardown(),t}async removeAllChannels(){const e=this.channels.map(async r=>{const i=await r.unsubscribe();return r.teardown(),i}),t=await Promise.all(e);return await this.disconnect(),t}log(e,t,r){this.socketAdapter.log(e,t,r)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||Jt.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){const r=`realtime:${e}`,i=this.getChannels().find(n=>n.topic===r);if(i)return i;{const n=new se(`realtime:${e}`,t,this);return this._cancelPendingDisconnect(),this.channels.push(n),n}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){const t=++this._authGeneration,r=this._performAuth(e,t);t===this._authGeneration&&(this._authPromise=r);try{await r}finally{this._authPromise===r&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic),this.channels.length===0&&(this.log("transport","no channels remaining, scheduling disconnect"),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log("transport","disconnecting immediately - no channels"),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log("transport","deferred disconnect fired - no channels, disconnecting"),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log("transport",`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log("transport","pending disconnect cancelled - channel activity detected"),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,t){let r,i=!1;if(e)r=e,i=!0;else if(this.accessToken)try{r=await this.accessToken()}catch(n){this.log("error","Error fetching access token from callback",n),r=this.accessTokenValue}else r=this.accessTokenValue;t===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:i&&(this._manuallySetToken=!0),this.accessTokenValue!=r&&(this.accessTokenValue=r,this.channels.forEach(n=>{const a={access_token:r,version:Si};n.updateJoinPayload(a),n.joinedOnce&&n.channelAdapter.isJoined()&&n.channelAdapter.push($r.access_token,{access_token:r})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this._isManualToken()||this.setAuth().catch(t=>{this.log("error",`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(t=>{this.log("error","error waiting for auth on connect",t)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,r)=>{t!=="disconnected"&&(t=="sent"&&this._setAuthSafely(),e&&e(t,r))}}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");const e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&(this.log("worker","terminating worker"),this.workerRef.terminate(),this.workerRef=void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{const r=new Blob([cn],{type:"application/javascript"});t=URL.createObjectURL(r)}return t}_initializeOptions(e){var t,r,i,n,a,o,c,l,d,u,m,h;this.worker=(t=e?.worker)!==null&&t!==void 0?t:!1,this.accessToken=(r=e?.accessToken)!==null&&r!==void 0?r:null;const p={};p.timeout=(i=e?.timeout)!==null&&i!==void 0?i:Ei,p.heartbeatIntervalMs=(n=e?.heartbeatIntervalMs)!==null&&n!==void 0?n:Rs.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=(a=e?.disconnectOnEmptyChannelsAfterMs)!==null&&a!==void 0?a:2*((o=e?.heartbeatIntervalMs)!==null&&o!==void 0?o:Rs.HEARTBEAT_INTERVAL),p.transport=(c=e?.transport)!==null&&c!==void 0?c:_i.getWebSocketConstructor(),p.params=e?.params,p.logger=e?.logger,p.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),p.sessionStorage=(l=e?.sessionStorage)!==null&&l!==void 0?l:ln(),p.reconnectAfterMs=(d=e?.reconnectAfterMs)!==null&&d!==void 0?d:(y=>nn[y-1]||an);let f,v;const b=(u=e?.vsn)!==null&&u!==void 0?u:$i;switch(b){case kr:f=(y,w)=>w(JSON.stringify(y)),v=(y,w)=>w(JSON.parse(y));break;case Sr:f=this.serializer.encode.bind(this.serializer),v=this.serializer.decode.bind(this.serializer);break;default:throw new Error(`Unsupported serializer version: ${b}`)}if(p.vsn=b,p.encode=(m=e?.encode)!==null&&m!==void 0?m:f,p.decode=(h=e?.decode)!==null&&h!==void 0?h:v,p.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,p.params=Object.assign(Object.assign({},p.params),{log_level:this.logLevel})),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e?.workerUrl,p.autoSendHeartbeat=!this.worker}return p}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}}var Xe=class extends Error{constructor(s,e){super(s),this.name="IcebergError",this.status=e.status,this.icebergType=e.icebergType,this.icebergCode=e.icebergCode,this.details=e.details,this.isCommitStateUnknown=e.icebergType==="CommitStateUnknownException"||[500,502,504].includes(e.status)&&e.icebergType?.includes("CommitState")===!0}isNotFound(){return this.status===404}isConflict(){return this.status===409}isAuthenticationTimeout(){return this.status===419}};function un(s,e,t){const r=new URL(e,s);if(t)for(const[i,n]of Object.entries(t))n!==void 0&&r.searchParams.set(i,n);return r.toString()}async function hn(s){return!s||s.type==="none"?{}:s.type==="bearer"?{Authorization:`Bearer ${s.token}`}:s.type==="header"?{[s.name]:s.value}:s.type==="custom"?await s.getHeaders():{}}function pn(s){const e=s.fetchImpl??globalThis.fetch;return{async request({method:t,path:r,query:i,body:n,headers:a}){const o=un(s.baseUrl,r,i),c=await hn(s.auth),l=await e(o,{method:t,headers:{...n?{"Content-Type":"application/json"}:{},...c,...a},body:n?JSON.stringify(n):void 0}),d=await l.text(),u=(l.headers.get("content-type")||"").includes("application/json"),m=u&&d?JSON.parse(d):d;if(!l.ok){const h=u?m:void 0,p=h?.error;throw new Xe(p?.message??`Request failed with status ${l.status}`,{status:l.status,icebergType:p?.type,icebergCode:p?.code,details:h})}return{status:l.status,headers:l.headers,data:m}}}}function dt(s){return s.join("")}var fn=class{constructor(s,e=""){this.client=s,this.prefix=e}async listNamespaces(s){const e=s?{parent:dt(s.namespace)}:void 0;return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces`,query:e})).data.namespaces.map(r=>({namespace:r}))}async createNamespace(s,e){const t={namespace:s.namespace,properties:e?.properties};return(await this.client.request({method:"POST",path:`${this.prefix}/namespaces`,body:t})).data}async dropNamespace(s){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${dt(s.namespace)}`})}async loadNamespaceMetadata(s){return{properties:(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${dt(s.namespace)}`})).data.properties}}async namespaceExists(s){try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${dt(s.namespace)}`}),!0}catch(e){if(e instanceof Xe&&e.status===404)return!1;throw e}}async createNamespaceIfNotExists(s,e){try{return await this.createNamespace(s,e)}catch(t){if(t instanceof Xe&&t.status===409)return;throw t}}};function ye(s){return s.join("")}var mn=class{constructor(s,e="",t){this.client=s,this.prefix=e,this.accessDelegation=t}async listTables(s){return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${ye(s.namespace)}/tables`})).data.identifiers}async createTable(s,e){const t={};return this.accessDelegation&&(t["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${ye(s.namespace)}/tables`,body:e,headers:t})).data.metadata}async updateTable(s,e){const t=await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${ye(s.namespace)}/tables/${s.name}`,body:e});return{"metadata-location":t.data["metadata-location"],metadata:t.data.metadata}}async dropTable(s,e){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${ye(s.namespace)}/tables/${s.name}`,query:{purgeRequested:String(e?.purge??!1)}})}async loadTable(s){const e={};return this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${ye(s.namespace)}/tables/${s.name}`,headers:e})).data.metadata}async tableExists(s){const e={};this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation);try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${ye(s.namespace)}/tables/${s.name}`,headers:e}),!0}catch(t){if(t instanceof Xe&&t.status===404)return!1;throw t}}async createTableIfNotExists(s,e){try{return await this.createTable(s,e)}catch(t){if(t instanceof Xe&&t.status===409)return await this.loadTable({namespace:s.namespace,name:e.name});throw t}}},gn=class{constructor(s){let e="v1";s.catalogName&&(e+=`/${s.catalogName}`);const t=s.baseUrl.endsWith("/")?s.baseUrl:`${s.baseUrl}/`;this.client=pn({baseUrl:t,auth:s.auth,fetchImpl:s.fetch}),this.accessDelegation=s.accessDelegation?.join(","),this.namespaceOps=new fn(this.client,e),this.tableOps=new mn(this.client,e,this.accessDelegation)}async listNamespaces(s){return this.namespaceOps.listNamespaces(s)}async createNamespace(s,e){return this.namespaceOps.createNamespace(s,e)}async dropNamespace(s){await this.namespaceOps.dropNamespace(s)}async loadNamespaceMetadata(s){return this.namespaceOps.loadNamespaceMetadata(s)}async listTables(s){return this.tableOps.listTables(s)}async createTable(s,e){return this.tableOps.createTable(s,e)}async updateTable(s,e){return this.tableOps.updateTable(s,e)}async dropTable(s,e){await this.tableOps.dropTable(s,e)}async loadTable(s){return this.tableOps.loadTable(s)}async namespaceExists(s){return this.namespaceOps.namespaceExists(s)}async tableExists(s){return this.tableOps.tableExists(s)}async createNamespaceIfNotExists(s,e){return this.namespaceOps.createNamespaceIfNotExists(s,e)}async createTableIfNotExists(s,e){return this.tableOps.createTableIfNotExists(s,e)}};function Ze(s){"@babel/helpers - typeof";return Ze=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Ze(s)}function vn(s,e){if(Ze(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var r=t.call(s,e);if(Ze(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function yn(s){var e=vn(s,"string");return Ze(e)=="symbol"?e:e+""}function bn(s,e,t){return(e=yn(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function Os(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(s);e&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(s,i).enumerable})),t.push.apply(t,r)}return t}function x(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Os(Object(t),!0).forEach(function(r){bn(s,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):Os(Object(t)).forEach(function(r){Object.defineProperty(s,r,Object.getOwnPropertyDescriptor(t,r))})}return s}var nt=class extends Error{constructor(s,e="storage",t,r){super(s),this.__isStorageError=!0,this.namespace=e,this.name=e==="vectors"?"StorageVectorsError":"StorageError",this.status=t,this.statusCode=r}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}};function ds(s){return typeof s=="object"&&s!==null&&"__isStorageError"in s}var Zt=class extends nt{constructor(s,e,t,r="storage",i){super(s,r,e,t),this.name=r==="vectors"?"StorageVectorsApiError":"StorageApiError",this.status=e,this.statusCode=t,this.code=i}toJSON(){return x(x({},super.toJSON()),{},{code:this.code})}},wn=class extends nt{constructor(s,e,t="storage"){super(s,t),this.name=t==="vectors"?"StorageVectorsUnknownError":"StorageUnknownError",this.originalError=e}};function $t(s,e,t){const r=x({},s),i=e.toLowerCase();for(const n of Object.keys(r))n.toLowerCase()===i&&delete r[n];return r[i]=t,r}function _n(s){const e={};for(const[t,r]of Object.entries(s))e[t.toLowerCase()]=r;return e}const kn=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),Sn=s=>{if(typeof s!="object"||s===null)return!1;const e=Object.getPrototypeOf(s);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in s)&&!(Symbol.iterator in s)},es=s=>{if(Array.isArray(s))return s.map(t=>es(t));if(typeof s=="function"||s!==Object(s))return s;const e={};return Object.entries(s).forEach(([t,r])=>{const i=t.replace(/([-_][a-z])/gi,n=>n.toUpperCase().replace(/[-_]/g,""));e[i]=es(r)}),e},$n=s=>!s||typeof s!="string"||s.length===0||s.length>100||s.trim()!==s||s.includes("/")||s.includes("\\")?!1:/^[\w!.\*'() &$@=;:+,?-]+$/.test(s),Et=s=>s.split("/").map(encodeURIComponent).join("/"),Cs=s=>{if(typeof s=="object"&&s!==null){const e=s;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error;if(typeof e.error=="object"&&e.error!==null){const t=e.error;if(typeof t.message=="string")return t.message}}return JSON.stringify(s)},En=async(s,e,t,r)=>{if(s!==null&&typeof s=="object"&&"json"in s&&typeof s.json=="function"){const i=s;let n=parseInt(String(i.status),10);Number.isFinite(n)||(n=500),i.json().then(a=>{const o=a?.statusCode||a?.code||n+"";e(new Zt(Cs(a),n,o,r,a?.code))}).catch(()=>{const a=n+"";e(new Zt(i.statusText||`HTTP ${n} error`,n,a,r))})}else e(new wn(Cs(s),s,r))},xn=(s,e,t,r)=>{const i={method:s,headers:e?.headers||{}};if(s==="GET"||s==="HEAD"||!r)return x(x({},i),t);if(Sn(r)){var n;const a=e?.headers||{};let o;for(const[c,l]of Object.entries(a))c.toLowerCase()==="content-type"&&(o=l);i.headers=$t(a,"Content-Type",(n=o)!==null&&n!==void 0?n:"application/json"),i.body=JSON.stringify(r)}else i.body=r;return e?.duplex&&(i.duplex=e.duplex),x(x({},i),t)};async function Me(s,e,t,r,i,n,a){return new Promise((o,c)=>{s(t,xn(e,r,i,n)).then(l=>{if(!l.ok)throw l;if(r?.noResolveJson)return l;if(a==="vectors"){const d=l.headers.get("content-type");if(l.headers.get("content-length")==="0"||l.status===204)return{};if(!d||!d.includes("application/json"))return{}}return l.json()}).then(l=>o(l)).catch(l=>En(l,c,r,a))})}function Ar(s="storage"){return{get:async(e,t,r,i)=>Me(e,"GET",t,r,i,void 0,s),post:async(e,t,r,i,n)=>Me(e,"POST",t,i,n,r,s),put:async(e,t,r,i,n)=>Me(e,"PUT",t,i,n,r,s),head:async(e,t,r,i)=>Me(e,"HEAD",t,x(x({},r),{},{noResolveJson:!0}),i,void 0,s),remove:async(e,t,r,i,n)=>Me(e,"DELETE",t,i,n,r,s)}}const Tn=Ar("storage"),{get:Ae,post:G,put:xt,remove:Re}=Tn,z=Ar("vectors");var Ie=class{constructor(s,e={},t,r="storage"){this.shouldThrowOnError=!1,this.url=s,this.headers=_n(e),this.fetch=kn(t),this.namespace=r}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(s,e){return this.headers=$t(this.headers,s,e),this}async handleOperation(s){var e=this;try{return{data:await s(),error:null}}catch(t){if(e.shouldThrowOnError)throw t;if(ds(t))return{data:null,error:t};throw t}}};let Rr;Rr=Symbol.toStringTag;var An=class{constructor(s,e){this.downloadFn=s,this.shouldThrowOnError=e,this[Rr]="StreamDownloadBuilder",this.promise=null}then(s,e){return this.getPromise().then(s,e)}catch(s){return this.getPromise().catch(s)}finally(s){return this.getPromise().finally(s)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var s=this;try{return{data:(await s.downloadFn()).body,error:null}}catch(e){if(s.shouldThrowOnError)throw e;if(ds(e))return{data:null,error:e};throw e}}};let Or;Or=Symbol.toStringTag;var Rn=class{constructor(s,e){this.downloadFn=s,this.shouldThrowOnError=e,this[Or]="BlobDownloadBuilder",this.promise=null}asStream(){return new An(this.downloadFn,this.shouldThrowOnError)}then(s,e){return this.getPromise().then(s,e)}catch(s){return this.getPromise().catch(s)}finally(s){return this.getPromise().finally(s)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var s=this;try{return{data:await(await s.downloadFn()).blob(),error:null}}catch(e){if(s.shouldThrowOnError)throw e;if(ds(e))return{data:null,error:e};throw e}}};function Ls(s,e){const t=new URL(s),r=e.pathname.endsWith("/")?e.pathname:`${e.pathname}/`;if(t.origin!==e.origin||!t.pathname.startsWith(r))throw new nt("Object path escapes the intended bucket endpoint");return t.href}const Nt={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},On={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};function Is(s){const e=Object.fromEntries(Object.entries(s??{}).filter(([,t])=>t!==void 0));return x(x({},On),e)}var Cn=class extends Ie{constructor(s,e={},t,r){super(s,e,r,"storage"),this.bucketId=t}async uploadOrUpdate(s,e,t,r){var i=this;return i.handleOperation(async()=>{let n;const a=Is(r);let o=x(x({},i.headers),s==="POST"&&{"x-upsert":String(a.upsert)});const c=a.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?n=i.prepareUploadFormData(t,a):(n=t,o["cache-control"]=`max-age=${a.cacheControl}`,o["content-type"]=a.contentType,a.contentEncoding&&(o["content-encoding"]=a.contentEncoding),c&&(o["x-metadata"]=i.toBase64(i.encodeMetadata(c))),(typeof ReadableStream<"u"&&n instanceof ReadableStream||n&&typeof n=="object"&&"pipe"in n&&typeof n.pipe=="function")&&!a.duplex&&(a.duplex="half")),r?.headers)for(const[u,m]of Object.entries(r.headers))o=$t(o,u,m);const l=i._removeEmptyFolders(e),d=await(s=="PUT"?xt:G)(i.fetch,i._getRequestUrl("object",l),n,x({headers:o},a?.duplex?{duplex:a.duplex}:{}));return{path:l,id:d.Id,fullPath:d.Key}})}async upload(s,e,t){return this.uploadOrUpdate("POST",s,e,t)}async uploadToSignedUrl(s,e,t,r){var i=this;const n=i._removeEmptyFolders(s);return i.handleOperation(async()=>{const a=new URL(i._getRequestUrl("object/upload/sign",n));a.searchParams.set("token",e);let o;const c=Is(r);let l=x(x({},i.headers),{"x-upsert":String(c.upsert)});const d=c.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?o=i.prepareUploadFormData(t,c):(o=t,l["cache-control"]=`max-age=${c.cacheControl}`,l["content-type"]=c.contentType,c.contentEncoding&&(l["content-encoding"]=c.contentEncoding),d&&(l["x-metadata"]=i.toBase64(i.encodeMetadata(d))),(typeof ReadableStream<"u"&&o instanceof ReadableStream||o&&typeof o=="object"&&"pipe"in o&&typeof o.pipe=="function")&&!c.duplex&&(c.duplex="half")),r?.headers)for(const[u,m]of Object.entries(r.headers))l=$t(l,u,m);return{path:n,fullPath:(await xt(i.fetch,a.toString(),o,x({headers:l},c?.duplex?{duplex:c.duplex}:{}))).Key}})}async createSignedUploadUrl(s,e){var t=this;return t.handleOperation(async()=>{const r=x({},t.headers);e?.upsert&&(r["x-upsert"]="true");const i=await G(t.fetch,t._getRequestUrl("object/upload/sign",s),{},{headers:r}),n=new URL(t.url+i.url),a=n.searchParams.get("token");if(!a)throw new nt("No token returned by API");return{signedUrl:n.toString(),path:s,token:a}})}async update(s,e,t){return this.uploadOrUpdate("PUT",s,e,t)}async move(s,e,t){var r=this;return r.handleOperation(async()=>await G(r.fetch,`${r.url}/object/move`,{bucketId:r.bucketId,sourceKey:s,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId},{headers:r.headers}))}async copy(s,e,t){var r=this;return r.handleOperation(async()=>{const i=t;return{path:(await G(r.fetch,`${r.url}/object/copy`,{bucketId:r.bucketId,sourceKey:s,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId,copyMetadata:typeof i?.copyMetadata=="boolean"?i.copyMetadata:void 0,metadata:i?.copyMetadata===!1?i.metadata:void 0},{headers:r.headers})).Key}})}async createSignedUrl(s,e,t){var r=this;return r.handleOperation(async()=>{const i=typeof t?.transform=="object"&&t.transform!==null&&Object.keys(t.transform).length>0;let n=await G(r.fetch,r._getRequestUrl("object/sign",s),x(x({expiresIn:e},i?{transform:t.transform}:{}),t?.versionId!=null?{versionId:t.versionId}:{}),{headers:r.headers});const a=new URLSearchParams;t?.download&&a.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&a.set("cacheNonce",String(t.cacheNonce));const o=a.toString();return{signedUrl:encodeURI(`${r.url}${n.signedURL}${o?`&${o}`:""}`)}})}async createSignedUrls(s,e,t){var r=this;return r.handleOperation(async()=>{const i=await G(r.fetch,`${r.url}/object/sign/${r.bucketId}`,{expiresIn:e,paths:s},{headers:r.headers}),n=new URLSearchParams;t?.download&&n.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&n.set("cacheNonce",String(t.cacheNonce));const a=n.toString();return i.map(o=>x(x({},o),{},{signedUrl:o.signedURL?encodeURI(`${r.url}${o.signedURL}${a?`&${a}`:""}`):null}))})}download(s,e,t){const r=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image/authenticated":"object",i=new URLSearchParams;e?.transform&&this.applyTransformOptsToQuery(i,e.transform),e?.cacheNonce!=null&&i.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&i.set("versionId",String(e.versionId));const n=i.toString(),a=()=>Ae(this.fetch,this._getRequestUrl(r,s,{queryString:n}),{headers:this.headers,noResolveJson:!0},t);return new Rn(a,this.shouldThrowOnError)}async info(s,e){var t=this;const r=new URLSearchParams;e?.versionId!=null&&r.set("versionId",String(e.versionId));const i=r.toString();return t.handleOperation(async()=>es(await Ae(t.fetch,t._getRequestUrl("object/info",s,{queryString:i}),{headers:t.headers})))}async exists(s){const{error:e}=await this.info(s);if(!e)return{data:!0,error:null};if(e instanceof Zt&&(e.code==="NoSuchKey"||e.status===404&&e.code===void 0))return{data:!1,error:e};throw e}getPublicUrl(s,e){const t=this._getFinalPath(s),r=new URLSearchParams;e?.download&&r.set("download",e.download===!0?"":e.download),e?.transform&&this.applyTransformOptsToQuery(r,e.transform),e?.cacheNonce!=null&&r.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&r.set("versionId",String(e.versionId));const i=r.toString(),n=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image":"object";return{data:{publicUrl:encodeURI(`${this.url}/${n}/public/${t}`)+(i?`?${i}`:"")}}}async remove(s){var e=this;return e.handleOperation(async()=>await Re(e.fetch,`${e.url}/object/${e.bucketId}`,{prefixes:s},{headers:e.headers}))}async purgeCache(s,e,t){var r=this;return r.handleOperation(async()=>{const i=new URLSearchParams;e?.transformations&&i.set("transformations","true");const n=i.toString();return await Re(r.fetch,r._getRequestUrl("cdn",s,{encodePath:!0,queryString:n}),{},{headers:r.headers},t)})}async list(s,e,t){var r=this;return r.handleOperation(async()=>{const i=e?.sortBy?x(x({},Nt.sortBy),e.sortBy):Nt.sortBy,n=x(x(x({},Nt),e),{},{sortBy:i,prefix:s||""});return await G(r.fetch,`${r.url}/object/list/${r.bucketId}`,n,{headers:r.headers},t)})}async listV2(s,e){var t=this;return t.handleOperation(async()=>{const r=x({},s);return await G(t.fetch,`${t.url}/object/list-v2/${t.bucketId}`,r,{headers:t.headers},e)})}prepareUploadFormData(s,e){const t=new FormData,r=[];s instanceof FormData?s.forEach((i,n)=>{typeof i=="string"?t.append(n,i):r.push([n,i])}):r.push(["",s]),t.has("cacheControl")||t.append("cacheControl",e.cacheControl),e.metadata&&!t.has("metadata")&&t.append("metadata",this.encodeMetadata(e.metadata)),e.contentEncoding&&!t.has("contentEncoding")&&t.append("contentEncoding",e.contentEncoding);for(const[i,n]of r)t.append(i,n);return t}encodeMetadata(s){return JSON.stringify(s)}toBase64(s){return typeof Buffer<"u"?Buffer.from(s).toString("base64"):btoa(s)}_getRequestUrl(s,e,{encodePath:t=!1,queryString:r=""}={}){const i=this._getFinalPath(e),n=t?Et(String(this.bucketId)):this.bucketId,a=`${this.url}/${s}/${t?Et(i):i}${r?`?${r}`:""}`,o=new URL(`${this.url}/${s}/`),c=Ls(a,o),l=new URL(`${this.url}/${s}/${n}/`);if(l.pathname.startsWith(o.pathname)){const d=l.pathname.slice(o.pathname.length).split("/")[0];d&&(l.pathname=`${o.pathname}${d}/`)}return Ls(c,l)}_getFinalPath(s){return`${this.bucketId}/${s.replace(/^\/+/,"")}`}_removeEmptyFolders(s){return s.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}applyTransformOptsToQuery(s,e){return e.width&&s.set("width",e.width.toString()),e.height&&s.set("height",e.height.toString()),e.resize&&s.set("resize",e.resize),e.format&&s.set("format",e.format),e.quality&&s.set("quality",e.quality.toString()),s}};const Ln="2.120.0",at={"X-Client-Info":`storage-js/${Ln}`};var In=class extends Ie{constructor(s,e={},t,r){const i=new URL(s);r?.useNewHostname&&/supabase\.(co|in|red)$/.test(i.hostname)&&!i.hostname.includes("storage.supabase.")&&(i.hostname=i.hostname.replace("supabase.","storage.supabase."));const n=i.href.replace(/\/$/,""),a=x(x({},at),e);super(n,a,t,"storage")}async listBuckets(s){var e=this;return e.handleOperation(async()=>{const t=e.listBucketOptionsToQueryString(s);return await Ae(e.fetch,`${e.url}/bucket${t}`,{headers:e.headers})})}async getBucket(s){var e=this;return e.handleOperation(async()=>await Ae(e.fetch,`${e.url}/bucket/${s}`,{headers:e.headers}))}async createBucket(s,e={public:!1}){var t=this;return t.handleOperation(async()=>await G(t.fetch,`${t.url}/bucket`,{id:s,name:s,type:e.type,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async updateBucket(s,e){var t=this;return t.handleOperation(async()=>await xt(t.fetch,`${t.url}/bucket/${s}`,{id:s,name:s,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async emptyBucket(s){var e=this;return e.handleOperation(async()=>await G(e.fetch,`${e.url}/bucket/${s}/empty`,{},{headers:e.headers}))}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await Re(e.fetch,`${e.url}/bucket/${s}`,{},{headers:e.headers}))}async getBucketLifecycle(s){var e=this;return e.handleOperation(async()=>await Ae(e.fetch,e.bucketLifecycleUrl(s),{headers:e.headers}))}async updateBucketLifecycle(s,e){var t=this;return t.handleOperation(async()=>await xt(t.fetch,t.bucketLifecycleUrl(s),e,{headers:t.headers}))}async deleteBucketLifecycle(s){var e=this;return e.handleOperation(async()=>await Re(e.fetch,e.bucketLifecycleUrl(s),{},{headers:e.headers}))}async purgeBucketCache(s,e,t){var r=this;return r.handleOperation(async()=>{const i=new URLSearchParams;e?.transformations&&i.set("transformations","true");const n=i.toString();return await Re(r.fetch,`${r.url}/cdn/${Et(s)}${n?`?${n}`:""}`,{},{headers:r.headers},t)})}bucketLifecycleUrl(s){return`${this.url}/bucket/${Et(s)}/lifecycle`}listBucketOptionsToQueryString(s){const e={};return s&&("limit"in s&&(e.limit=String(s.limit)),"offset"in s&&(e.offset=String(s.offset)),s.search&&(e.search=s.search),s.sortColumn&&(e.sortColumn=s.sortColumn),s.sortOrder&&(e.sortOrder=s.sortOrder)),Object.keys(e).length>0?"?"+new URLSearchParams(e).toString():""}},Pn=class extends Ie{constructor(s,e={},t){const r=s.replace(/\/$/,""),i=x(x({},at),e);super(r,i,t,"storage")}async createBucket(s){var e=this;return e.handleOperation(async()=>await G(e.fetch,`${e.url}/bucket`,{name:s},{headers:e.headers}))}async listBuckets(s){var e=this;return e.handleOperation(async()=>{const t=new URLSearchParams;s?.limit!==void 0&&t.set("limit",s.limit.toString()),s?.offset!==void 0&&t.set("offset",s.offset.toString()),s?.sortColumn&&t.set("sortColumn",s.sortColumn),s?.sortOrder&&t.set("sortOrder",s.sortOrder),s?.search&&t.set("search",s.search);const r=t.toString(),i=r?`${e.url}/bucket?${r}`:`${e.url}/bucket`;return await Ae(e.fetch,i,{headers:e.headers})})}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await Re(e.fetch,`${e.url}/bucket/${s}`,{},{headers:e.headers}))}from(s){var e=this;if(!$n(s))throw new nt("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");const t=new gn({baseUrl:this.url,catalogName:s,auth:{type:"custom",getHeaders:async()=>e.headers},fetch:this.fetch}),r=this.shouldThrowOnError;return new Proxy(t,{get(i,n){const a=i[n];return typeof a!="function"?a:async(...o)=>{try{return{data:await a.apply(i,o),error:null}}catch(c){if(r)throw c;return{data:null,error:c}}}}})}},jn=class extends Ie{constructor(s,e={},t){const r=s.replace(/\/$/,""),i=x(x({},at),{},{"Content-Type":"application/json"},e);super(r,i,t,"vectors")}async createIndex(s){var e=this;return e.handleOperation(async()=>await z.post(e.fetch,`${e.url}/CreateIndex`,s,{headers:e.headers})||{})}async getIndex(s,e){var t=this;return t.handleOperation(async()=>await z.post(t.fetch,`${t.url}/GetIndex`,{vectorBucketName:s,indexName:e},{headers:t.headers}))}async listIndexes(s){var e=this;return e.handleOperation(async()=>await z.post(e.fetch,`${e.url}/ListIndexes`,s,{headers:e.headers}))}async deleteIndex(s,e){var t=this;return t.handleOperation(async()=>await z.post(t.fetch,`${t.url}/DeleteIndex`,{vectorBucketName:s,indexName:e},{headers:t.headers})||{})}},Nn=class extends Ie{constructor(s,e={},t){const r=s.replace(/\/$/,""),i=x(x({},at),{},{"Content-Type":"application/json"},e);super(r,i,t,"vectors")}async putVectors(s){var e=this;if(s.vectors.length<1||s.vectors.length>500)throw new Error("Vector batch size must be between 1 and 500 items");return e.handleOperation(async()=>await z.post(e.fetch,`${e.url}/PutVectors`,s,{headers:e.headers})||{})}async getVectors(s){var e=this;return e.handleOperation(async()=>await z.post(e.fetch,`${e.url}/GetVectors`,s,{headers:e.headers}))}async listVectors(s){var e=this;if(s.segmentCount!==void 0){if(s.segmentCount<1||s.segmentCount>16)throw new Error("segmentCount must be between 1 and 16");if(s.segmentIndex!==void 0&&(s.segmentIndex<0||s.segmentIndex>=s.segmentCount))throw new Error(`segmentIndex must be between 0 and ${s.segmentCount-1}`)}return e.handleOperation(async()=>await z.post(e.fetch,`${e.url}/ListVectors`,s,{headers:e.headers}))}async queryVectors(s){var e=this;return e.handleOperation(async()=>await z.post(e.fetch,`${e.url}/QueryVectors`,s,{headers:e.headers}))}async deleteVectors(s){var e=this;if(s.keys.length<1||s.keys.length>500)throw new Error("Keys batch size must be between 1 and 500 items");return e.handleOperation(async()=>await z.post(e.fetch,`${e.url}/DeleteVectors`,s,{headers:e.headers})||{})}},qn=class extends Ie{constructor(s,e={},t){const r=s.replace(/\/$/,""),i=x(x({},at),{},{"Content-Type":"application/json"},e);super(r,i,t,"vectors")}async createBucket(s){var e=this;return e.handleOperation(async()=>await z.post(e.fetch,`${e.url}/CreateVectorBucket`,{vectorBucketName:s},{headers:e.headers})||{})}async getBucket(s){var e=this;return e.handleOperation(async()=>await z.post(e.fetch,`${e.url}/GetVectorBucket`,{vectorBucketName:s},{headers:e.headers}))}async listBuckets(s={}){var e=this;return e.handleOperation(async()=>await z.post(e.fetch,`${e.url}/ListVectorBuckets`,s,{headers:e.headers}))}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await z.post(e.fetch,`${e.url}/DeleteVectorBucket`,{vectorBucketName:s},{headers:e.headers})||{})}},Un=class extends qn{constructor(s,e={}){super(s,e.headers||{},e.fetch)}from(s){return new Dn(this.url,this.headers,s,this.fetch)}async createBucket(s){var e=()=>super.createBucket,t=this;return e().call(t,s)}async getBucket(s){var e=()=>super.getBucket,t=this;return e().call(t,s)}async listBuckets(s={}){var e=()=>super.listBuckets,t=this;return e().call(t,s)}async deleteBucket(s){var e=()=>super.deleteBucket,t=this;return e().call(t,s)}},Dn=class extends jn{constructor(s,e,t,r){super(s,e,r),this.vectorBucketName=t}async createIndex(s){var e=()=>super.createIndex,t=this;return e().call(t,x(x({},s),{},{vectorBucketName:t.vectorBucketName}))}async listIndexes(s={}){var e=()=>super.listIndexes,t=this;return e().call(t,x(x({},s),{},{vectorBucketName:t.vectorBucketName}))}async getIndex(s){var e=()=>super.getIndex,t=this;return e().call(t,t.vectorBucketName,s)}async deleteIndex(s){var e=()=>super.deleteIndex,t=this;return e().call(t,t.vectorBucketName,s)}index(s){return new Mn(this.url,this.headers,this.vectorBucketName,s,this.fetch)}},Mn=class extends Nn{constructor(s,e,t,r,i){super(s,e,i),this.vectorBucketName=t,this.indexName=r}async putVectors(s){var e=()=>super.putVectors,t=this;return e().call(t,x(x({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async getVectors(s){var e=()=>super.getVectors,t=this;return e().call(t,x(x({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async listVectors(s={}){var e=()=>super.listVectors,t=this;return e().call(t,x(x({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async queryVectors(s){var e=()=>super.queryVectors,t=this;return e().call(t,x(x({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async deleteVectors(s){var e=()=>super.deleteVectors,t=this;return e().call(t,x(x({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}},Bn=class extends In{constructor(s,e={},t,r){super(s,e,t,r)}from(s){return new Cn(this.url,this.headers,s,this.fetch)}get vectors(){return new Un(this.url+"/vector",{headers:this.headers,fetch:this.fetch})}get analytics(){return new Pn(this.url+"/iceberg",this.headers,this.fetch)}};const Cr="2.120.0",re=30*1e3,Ke=3,qt=Ke*re,Fn=2*re,Hn="http://localhost:9999",Wn="supabase.auth.token",zn={"X-Client-Info":`gotrue-js/${Cr}`},ts="X-Supabase-Api-Version",Lr={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},Kn=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,pe="sb_flow_id",Vn=5,Gn=600*1e3;class et extends Error{constructor(e,t,r){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=r}toJSON(){return{name:this.name,message:this.message,status:this.status,code:this.code}}}function $(s){return typeof s=="object"&&s!==null&&"__isAuthError"in s}class Jn extends et{constructor(e,t,r){super(e,t,r),this.name="AuthApiError",this.status=t,this.code=r}}function Ps(s){return $(s)&&s.name==="AuthApiError"}class J extends et{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class X extends et{constructor(e,t,r,i){super(e,r,i),this.name=t,this.status=r}}class D extends X{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function ut(s){return $(s)&&s.name==="AuthSessionMissingError"}class be extends X{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class ht extends X{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class pt extends X{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}function Yn(s){return $(s)&&s.name==="AuthImplicitGrantRedirectError"}class js extends X{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}class Qn extends X{constructor(){super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.","AuthPKCECodeVerifierMissingError",400,"pkce_code_verifier_not_found")}}class bt extends X{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function Be(s){return $(s)&&s.name==="AuthRetryableFetchError"}class Ns extends X{constructor(e="Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)"){super(e,"AuthRefreshDiscardedError",409,void 0)}}function qs(s){return $(s)&&s.name==="AuthRefreshDiscardedError"}class Us extends X{constructor(e,t,r){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=r}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{reasons:this.reasons})}}class Tt extends X{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}}const At="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),Ds=` 	
\r=`.split(""),Xn=(()=>{const s=new Array(128);for(let e=0;e<s.length;e+=1)s[e]=-1;for(let e=0;e<Ds.length;e+=1)s[Ds[e].charCodeAt(0)]=-2;for(let e=0;e<At.length;e+=1)s[At[e].charCodeAt(0)]=e;return s})();function Ms(s,e,t){if(s!==null)for(e.queue=e.queue<<8|s,e.queuedBits+=8;e.queuedBits>=6;){const r=e.queue>>e.queuedBits-6&63;t(At[r]),e.queuedBits-=6}else if(e.queuedBits>0)for(e.queue=e.queue<<6-e.queuedBits,e.queuedBits=6;e.queuedBits>=6;){const r=e.queue>>e.queuedBits-6&63;t(At[r]),e.queuedBits-=6}}function Ir(s,e,t){const r=Xn[s];if(r>-1)for(e.queue=e.queue<<6|r,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(r===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(s)}"`)}}function Bs(s){const e=[],t=a=>{e.push(String.fromCodePoint(a))},r={utf8seq:0,codepoint:0},i={queue:0,queuedBits:0},n=a=>{ta(a,r,t)};for(let a=0;a<s.length;a+=1)Ir(s.charCodeAt(a),i,n);return e.join("")}function Zn(s,e){if(s<=127){e(s);return}else if(s<=2047){e(192|s>>6),e(128|s&63);return}else if(s<=65535){e(224|s>>12),e(128|s>>6&63),e(128|s&63);return}else if(s<=1114111){e(240|s>>18),e(128|s>>12&63),e(128|s>>6&63),e(128|s&63);return}throw new Error(`Unrecognized Unicode codepoint: ${s.toString(16)}`)}function ea(s,e){for(let t=0;t<s.length;t+=1){let r=s.charCodeAt(t);if(r>55295&&r<=56319){const i=(r-55296)*1024&65535;r=(s.charCodeAt(t+1)-56320&65535|i)+65536,t+=1}Zn(r,e)}}function ta(s,e,t){if(e.utf8seq===0){if(s<=127){t(s);return}for(let r=1;r<6;r+=1)if((s>>7-r&1)===0){e.utf8seq=r;break}if(e.utf8seq===2)e.codepoint=s&31;else if(e.utf8seq===3)e.codepoint=s&15;else if(e.utf8seq===4)e.codepoint=s&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(s<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|s&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function Oe(s){const e=[],t={queue:0,queuedBits:0},r=i=>{e.push(i)};for(let i=0;i<s.length;i+=1)Ir(s.charCodeAt(i),t,r);return new Uint8Array(e)}function sa(s){const e=[];return ea(s,t=>e.push(t)),new Uint8Array(e)}function fe(s){const e=[],t={queue:0,queuedBits:0},r=i=>{e.push(i)};return s.forEach(i=>Ms(i,t,r)),Ms(null,t,r),e.join("")}function Pr(s){return Math.round(Date.now()/1e3)+s}function ra(){return Symbol("auth-callback")}const B=()=>typeof window<"u"&&typeof document<"u",oe={tested:!1,writable:!1},jr=()=>{if(!B())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(oe.tested)return oe.writable;const s=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(s,s),globalThis.localStorage.removeItem(s),oe.tested=!0,oe.writable=!0}catch{oe.tested=!0,oe.writable=!1}return oe.writable};function Fs(s){const e={},t=new URL(s);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((i,n)=>{e[n]=i})}catch{}return t.searchParams.forEach((r,i)=>{e[i]=r}),e}const Nr=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),ia=s=>typeof s=="object"&&s!==null&&"status"in s&&"ok"in s&&"json"in s&&typeof s.json=="function",ie=async(s,e,t)=>{await s.setItem(e,JSON.stringify(t))},F=async(s,e)=>{const t=await s.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return null}},W=async(s,e)=>{await s.removeItem(e)};class jt{constructor(){this.promise=new jt.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}}jt.promiseConstructor=Promise;function ft(s){const e=s.split(".");if(e.length!==3)throw new Tt("Invalid JWT structure");for(let r=0;r<e.length;r++)if(!Kn.test(e[r]))throw new Tt("JWT not in base64url format");return{header:JSON.parse(Bs(e[0])),payload:JSON.parse(Bs(e[1])),signature:Oe(e[2]),raw:{header:e[0],payload:e[1]}}}async function na(s){return await new Promise(e=>{setTimeout(()=>e(null),s)})}function aa(s,e){return new Promise((r,i)=>{(async()=>{for(let n=0;n<1/0;n++)try{const a=await s(n);if(!e(n,null,a)){r(a);return}}catch(a){if(!e(n,a)){i(a);return}}})()})}function qr(s){return("0"+s.toString(16)).substr(-2)}function oa(){const e=new Uint32Array(56);if(typeof crypto>"u"){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",r=t.length;let i="";for(let n=0;n<56;n++)i+=t.charAt(Math.floor(Math.random()*r));return i}return crypto.getRandomValues(e),Array.from(e,qr).join("")}async function la(s){const t=new TextEncoder().encode(s),r=await crypto.subtle.digest("SHA-256",t),i=new Uint8Array(r);return Array.from(i).map(n=>String.fromCharCode(n)).join("")}async function ca(s){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),s;const t=await la(s);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}const da=/^[a-zA-Z0-9_-]{8,64}$/;function wt(s){return typeof s=="string"&&da.test(s)?s:null}function ua(){if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function"){const e=new Uint8Array(16);return crypto.getRandomValues(e),Array.from(e,qr).join("")}let s="";for(let e=0;e<32;e++)s+=Math.floor(Math.random()*16).toString(16);return s}const Ce=(s,e)=>`${s}-flow-${e}-code-verifier`,tt=s=>`${s}-flows-code-verifier`;async function us(s,e){const t=await F(s,tt(e));return Array.isArray(t)?t.filter(r=>wt(r)!==null):[]}async function ha(s,e,t,r,i){await ie(s,Ce(e,t),r);const n=(await us(s,e)).filter(a=>a!==t);for(n.push(t);n.length>Vn;){const a=n.shift();await W(s,Ce(e,a)),i?.(a)}await ie(s,tt(e),n),await ie(s,`${e}-code-verifier`,r)}async function pa(s,e,t){if(t){const i=await F(s,Ce(e,t));return{verifier:typeof i=="string"?i:null,flowId:t}}const r=await F(s,`${e}-code-verifier`);return{verifier:typeof r=="string"?r:null,flowId:null}}async function V(s,e,t){const r=`${e}-code-verifier`;if(!t){await W(s,r);return}const i=Ce(e,t),n=await F(s,i);await W(s,i);const a=await us(s,e),o=a.filter(c=>c!==t);o.length!==a.length&&(o.length>0?await ie(s,tt(e),o):await W(s,tt(e))),n!=null&&n===await F(s,r)&&await W(s,r)}async function fa(s,e){const t=await us(s,e);for(const r of t)await W(s,Ce(e,r));await W(s,tt(e)),await W(s,`${e}-code-verifier`)}function ma(s,e){const t=s.indexOf("#");let r=t===-1?s:s.slice(0,t);const i=t===-1?"":s.slice(t),n=r.indexOf("?");if(n!==-1){const o=r.slice(0,n),c=r.slice(n+1).split("&").filter(l=>l!==""&&l!==pe&&!l.startsWith(`${pe}=`));r=c.length>0?`${o}?${c.join("&")}`:o}const a=r.includes("?")?"&":"?";return`${r}${a}${pe}=${encodeURIComponent(e)}${i}`}async function ga(s,e,t=!1,r){const i=oa();let n=i;t&&(n+="/recovery");const a=ua();await ha(s,e,a,n,r);const o=await ca(i);return[o,i===o?"plain":"s256",a]}const va=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function ya(s){const e=s.headers.get(ts);if(!e||!e.match(va))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function ba(s){if(!s)throw new Error("Missing exp claim");const e=Math.floor(Date.now()/1e3);if(s<=e)throw new Error("JWT has expired")}function wa(s){switch(s){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}const _a=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function Z(s){if(!_a.test(s))throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")}function Fe(s){if(!s.recoveryCodes)throw new Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).")}function Ut(){const s={};return new Proxy(s,{get:(e,t)=>{if(t==="__isUserNotAvailableProxy")return!0;if(typeof t=="symbol"){const r=t.toString();if(r==="Symbol(Symbol.toPrimitive)"||r==="Symbol(Symbol.toStringTag)"||r==="Symbol(util.inspect.custom)")return}throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function ka(s,e){return new Proxy(s,{get:(t,r,i)=>{if(r==="__isInsecureUserWarningProxy")return!0;if(typeof r=="symbol"){const n=r.toString();if(n==="Symbol(Symbol.toPrimitive)"||n==="Symbol(Symbol.toStringTag)"||n==="Symbol(util.inspect.custom)"||n==="Symbol(nodejs.util.inspect.custom)")return Reflect.get(t,r,i)}return!e.value&&typeof r=="string"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),e.value=!0),Reflect.get(t,r,i)}})}function Hs(s){return JSON.parse(JSON.stringify(s))}const le=s=>{if(typeof s=="object"&&s!==null){const e=s;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error}return JSON.stringify(s)},Ws=[500,501,502,503,504,520,521,522,523,524,525,526,527,528,529,530];async function zs(s){var e;if(!ia(s))throw new bt(le(s),0);let t;try{t=await s.json()}catch(n){throw Ws.includes(s.status)?new bt(s.statusText||`HTTP ${s.status}`,s.status):new J(le(n),n)}if(Ws.includes(s.status))throw new bt(le(t),s.status);let r;const i=ya(s);if(i&&i.getTime()>=Lr["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?r=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(r=t.error_code),r){if(r==="weak_password")throw new Us(le(t),s.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(r==="session_not_found")throw new D}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((n,a)=>n&&typeof a=="string",!0))throw new Us(le(t),s.status,t.weak_password.reasons);throw new Jn(le(t),s.status||500,r)}const Sa=(s,e,t,r)=>{const i={method:s,headers:e?.headers||{}};return s==="GET"?i:(i.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),i.body=JSON.stringify(r),Object.assign(Object.assign({},i),t))};async function E(s,e,t,r){var i;const n=Object.assign({},r?.headers);n[ts]||(n[ts]=Lr["2024-01-01"].name),r?.jwt&&(n.Authorization=`Bearer ${r.jwt}`);const a=(i=r?.query)!==null&&i!==void 0?i:{};r?.redirectTo&&(a.redirect_to=r.redirectTo);const o=Object.keys(a).length?"?"+new URLSearchParams(a).toString():"",c=await $a(s,e,t+o,{headers:n,noResolveJson:r?.noResolveJson},{},r?.body);return r?.xform?r?.xform(c):{data:Object.assign({},c),error:null}}async function $a(s,e,t,r,i,n){const a=Sa(e,r,i,n);let o;try{o=await s(t,Object.assign({},a))}catch(c){throw new bt(le(c),0)}if(o.ok||await zs(o),r?.noResolveJson)return o;try{return await o.json()}catch(c){await zs(c)}}function K(s){var e;let t=null;Ta(s)&&(t=Object.assign({},s),s.expires_at||(t.expires_at=Pr(s.expires_in)));const r=(e=s.user)!==null&&e!==void 0?e:typeof s?.id=="string"?s:null;return{data:{session:t,user:r},error:null}}function Ks(s){const e=K(s);return!e.error&&s.weak_password&&typeof s.weak_password=="object"&&Array.isArray(s.weak_password.reasons)&&s.weak_password.reasons.length&&s.weak_password.message&&typeof s.weak_password.message=="string"&&s.weak_password.reasons.reduce((t,r)=>t&&typeof r=="string",!0)&&(e.data.weak_password=s.weak_password),e}function me(s){var e;return{data:{user:(e=s.user)!==null&&e!==void 0?e:s},error:null}}function Ea(s){return{data:s,error:null}}function xa(s){const{action_link:e,email_otp:t,hashed_token:r,redirect_to:i,verification_type:n}=s,a=Pt(s,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),o={action_link:e,email_otp:t,hashed_token:r,redirect_to:i,verification_type:n},c=Object.assign({},a);return{data:{properties:o,user:c},error:null}}function Vs(s){return s}function Ta(s){return!!s.access_token&&!!s.refresh_token&&!!s.expires_in}const Dt=["global","local","others"];class Aa{constructor({url:e="",headers:t={},fetch:r,experimental:i}){this.url=e,this.headers=t,this.fetch=Nr(r),this.experimental=i??{},this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)},this.oauth={listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),updateClient:this._updateOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)},this.customProviders={listProviders:this._listCustomProviders.bind(this),createProvider:this._createCustomProvider.bind(this),getProvider:this._getCustomProvider.bind(this),updateProvider:this._updateCustomProvider.bind(this),deleteProvider:this._deleteCustomProvider.bind(this)},this.passkey={listPasskeys:this._adminListPasskeys.bind(this),deletePasskey:this._adminDeletePasskey.bind(this)}}async signOut(e,t=Dt[0]){if(Dt.indexOf(t)<0)throw new Error(`@supabase/auth-js: Parameter scope must be one of ${Dt.join(", ")}`);try{return await E(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(r){if($(r))return{data:null,error:r};throw r}}async inviteUserByEmail(e,t={}){try{return await E(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:me})}catch(r){if($(r))return{data:{user:null},error:r};throw r}}async generateLink(e){try{const{options:t}=e,r=Pt(e,["options"]),i=Object.assign(Object.assign({},r),t);return"newEmail"in r&&(i.new_email=r?.newEmail,delete i.newEmail),await E(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:i,headers:this.headers,xform:xa,redirectTo:t?.redirectTo})}catch(t){if($(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await E(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:me})}catch(t){if($(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,r,i,n,a,o,c;try{const l={nextPage:null,lastPage:0,total:0},d=await E(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(r=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&r!==void 0?r:"",per_page:(n=(i=e?.perPage)===null||i===void 0?void 0:i.toString())!==null&&n!==void 0?n:""},xform:Vs});if(d.error)throw d.error;const u=await d.json(),m=(a=d.headers.get("x-total-count"))!==null&&a!==void 0?a:0,h=(c=(o=d.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return h.length>0&&(h.forEach(p=>{const f=parseInt(p.split(";")[0].split("=")[1].substring(0,1)),v=JSON.parse(p.split(";")[1].split("=")[1]);l[`${v}Page`]=f}),l.total=parseInt(m)),{data:Object.assign(Object.assign({},u),l),error:null}}catch(l){if($(l))return{data:{users:[]},error:l};throw l}}async getUserById(e){Z(e);try{return await E(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:me})}catch(t){if($(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){Z(e);try{return await E(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:me})}catch(r){if($(r))return{data:{user:null},error:r};throw r}}async deleteUser(e,t=!1){Z(e);try{const{data:r,error:i}=await this.getUserById(e);return i?{data:{user:null},error:i}:(await E(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},noResolveJson:!0}),{data:r,error:null})}catch(r){if($(r))return{data:{user:null},error:r};throw r}}async _listFactors(e){Z(e.userId);try{const{data:t,error:r}=await E(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:i=>({data:{factors:i},error:null})});return{data:t,error:r}}catch(t){if($(t))return{data:null,error:t};throw t}}async _deleteFactor(e){Z(e.userId),Z(e.id);try{return{data:await E(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if($(t))return{data:null,error:t};throw t}}async _listOAuthClients(e){var t,r,i,n,a,o,c;try{const l={nextPage:null,lastPage:0,total:0},d=await E(this.fetch,"GET",`${this.url}/admin/oauth/clients`,{headers:this.headers,noResolveJson:!0,query:{page:(r=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&r!==void 0?r:"",per_page:(n=(i=e?.perPage)===null||i===void 0?void 0:i.toString())!==null&&n!==void 0?n:""},xform:Vs});if(d.error)throw d.error;const u=await d.json(),m=(a=d.headers.get("x-total-count"))!==null&&a!==void 0?a:0,h=(c=(o=d.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return h.length>0&&(h.forEach(p=>{const f=parseInt(p.split(";")[0].split("=")[1].substring(0,1)),v=JSON.parse(p.split(";")[1].split("=")[1]);l[`${v}Page`]=f}),l.total=parseInt(m)),{data:Object.assign(Object.assign({},u),l),error:null}}catch(l){if($(l))return{data:{clients:[]},error:l};throw l}}async _createOAuthClient(e){try{return await E(this.fetch,"POST",`${this.url}/admin/oauth/clients`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if($(t))return{data:null,error:t};throw t}}async _getOAuthClient(e){try{return await E(this.fetch,"GET",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if($(t))return{data:null,error:t};throw t}}async _updateOAuthClient(e,t){try{return await E(this.fetch,"PUT",`${this.url}/admin/oauth/clients/${e}`,{body:t,headers:this.headers,xform:r=>({data:r,error:null})})}catch(r){if($(r))return{data:null,error:r};throw r}}async _deleteOAuthClient(e){try{return await E(this.fetch,"DELETE",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if($(t))return{data:null,error:t};throw t}}async _regenerateOAuthClientSecret(e){try{return await E(this.fetch,"POST",`${this.url}/admin/oauth/clients/${e}/regenerate_secret`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if($(t))return{data:null,error:t};throw t}}async _listCustomProviders(e){try{const t={};return e?.type&&(t.type=e.type),await E(this.fetch,"GET",`${this.url}/admin/custom-providers`,{headers:this.headers,query:t,xform:r=>{var i;return{data:{providers:(i=r?.providers)!==null&&i!==void 0?i:[]},error:null}}})}catch(t){if($(t))return{data:{providers:[]},error:t};throw t}}async _createCustomProvider(e){try{return await E(this.fetch,"POST",`${this.url}/admin/custom-providers`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if($(t))return{data:null,error:t};throw t}}async _getCustomProvider(e){try{return await E(this.fetch,"GET",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if($(t))return{data:null,error:t};throw t}}async _updateCustomProvider(e,t){try{return await E(this.fetch,"PUT",`${this.url}/admin/custom-providers/${e}`,{body:t,headers:this.headers,xform:r=>({data:r,error:null})})}catch(r){if($(r))return{data:null,error:r};throw r}}async _deleteCustomProvider(e){try{return await E(this.fetch,"DELETE",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if($(t))return{data:null,error:t};throw t}}async _adminListPasskeys(e){Z(e.userId);try{return await E(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/passkeys`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if($(t))return{data:null,error:t};throw t}}async _adminDeletePasskey(e){Z(e.userId),Z(e.passkeyId);try{return await E(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if($(t))return{data:null,error:t};throw t}}}function Gs(s={}){return{getItem:e=>s[e]||null,setItem:(e,t)=>{s[e]=t},removeItem:e=>{delete s[e]}}}globalThis&&jr()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug");class Ra extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}function Oa(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}function Ur(s){if(!/^0x[a-fA-F0-9]{40}$/.test(s))throw new Error(`@supabase/auth-js: Address "${s}" is invalid.`);return s.toLowerCase()}function Ca(s){return parseInt(s,16)}function La(s){const e=new TextEncoder().encode(s);return"0x"+Array.from(e,r=>r.toString(16).padStart(2,"0")).join("")}function Ia(s){var e;const{chainId:t,domain:r,expirationTime:i,issuedAt:n=new Date,nonce:a,notBefore:o,requestId:c,resources:l,scheme:d,uri:u,version:m}=s;{if(!Number.isInteger(t))throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`);if(!r)throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');if(a&&a.length<8)throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${a}`);if(!u)throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');if(m!=="1")throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${m}`);if(!((e=s.statement)===null||e===void 0)&&e.includes(`
`))throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${s.statement}`)}const h=Ur(s.address),p=d?`${d}://${r}`:r,f=s.statement?`${s.statement}
`:"",v=`${p} wants you to sign in with your Ethereum account:
${h}

${f}`;let b=`URI: ${u}
Version: ${m}
Chain ID: ${t}${a?`
Nonce: ${a}`:""}
Issued At: ${n.toISOString()}`;if(i&&(b+=`
Expiration Time: ${i.toISOString()}`),o&&(b+=`
Not Before: ${o.toISOString()}`),c&&(b+=`
Request ID: ${c}`),l){let y=`
Resources:`;for(const w of l){if(!w||typeof w!="string")throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${w}`);y+=`
- ${w}`}b+=y}return`${v}
${b}`}class U extends Error{constructor({message:e,code:t,cause:r,name:i}){var n;super(e,{cause:r}),this.__isWebAuthnError=!0,this.name=(n=i??(r instanceof Error?r.name:void 0))!==null&&n!==void 0?n:"Unknown Error",this.code=t}toJSON(){return{name:this.name,message:this.message,code:this.code}}}class Rt extends U{constructor(e,t){super({code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:t,message:e}),this.name="WebAuthnUnknownError",this.originalError=t}}function Pa({error:s,options:e}){var t,r,i;const{publicKey:n}=e;if(!n)throw Error("options was missing required publicKey property");if(s.name==="AbortError"){if(e.signal instanceof AbortSignal)return new U({message:"Registration ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:s})}else if(s.name==="ConstraintError"){if(((t=n.authenticatorSelection)===null||t===void 0?void 0:t.requireResidentKey)===!0)return new U({message:"Discoverable credentials were required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",cause:s});if(e.mediation==="conditional"&&((r=n.authenticatorSelection)===null||r===void 0?void 0:r.userVerification)==="required")return new U({message:"User verification was required during automatic registration but it could not be performed",code:"ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",cause:s});if(((i=n.authenticatorSelection)===null||i===void 0?void 0:i.userVerification)==="required")return new U({message:"User verification was required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",cause:s})}else{if(s.name==="InvalidStateError")return new U({message:"The authenticator was previously registered",code:"ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",cause:s});if(s.name==="NotAllowedError")return new U({message:s.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s});if(s.name==="NotSupportedError")return n.pubKeyCredParams.filter(o=>o.type==="public-key").length===0?new U({message:'No entry in pubKeyCredParams was of type "public-key"',code:"ERROR_MALFORMED_PUBKEYCREDPARAMS",cause:s}):new U({message:"No available authenticator supported any of the specified pubKeyCredParams algorithms",code:"ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",cause:s});if(s.name==="SecurityError"){const a=window.location.hostname;if(Dr(a)){if(n.rp.id!==a)return new U({message:`The RP ID "${n.rp.id}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:s})}else return new U({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:s})}else if(s.name==="TypeError"){if(n.user.id.byteLength<1||n.user.id.byteLength>64)return new U({message:"User ID was not between 1 and 64 characters",code:"ERROR_INVALID_USER_ID_LENGTH",cause:s})}else if(s.name==="UnknownError")return new U({message:"The authenticator was unable to process the specified options, or could not create a new credential",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:s})}return new U({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s})}function ja({error:s,options:e}){const{publicKey:t}=e;if(!t)throw Error("options was missing required publicKey property");if(s.name==="AbortError"){if(e.signal instanceof AbortSignal)return new U({message:"Authentication ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:s})}else{if(s.name==="NotAllowedError")return new U({message:s.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s});if(s.name==="SecurityError"){const r=window.location.hostname;if(Dr(r)){if(t.rpId!==r)return new U({message:`The RP ID "${t.rpId}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:s})}else return new U({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:s})}else if(s.name==="UnknownError")return new U({message:"The authenticator was unable to process the specified options, or could not create a new assertion signature",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:s})}return new U({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s})}class Na{createNewAbortSignal(){if(this.controller){const t=new Error("Cancelling existing WebAuthn API call for new one");t.name="AbortError",this.controller.abort(t)}const e=new AbortController;return this.controller=e,e.signal}cancelCeremony(){if(this.controller){const e=new Error("Manually cancelling existing WebAuthn API call");e.name="AbortError",this.controller.abort(e),this.controller=void 0}}}const ss=new Na;function Js(s){if(!s)throw new Error("Credential creation options are required");if(typeof PublicKeyCredential<"u"&&"parseCreationOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON=="function")return PublicKeyCredential.parseCreationOptionsFromJSON(s);const{challenge:e,user:t,excludeCredentials:r}=s,i=Pt(s,["challenge","user","excludeCredentials"]),n=Oe(e).buffer,a=Object.assign(Object.assign({},t),{id:Oe(t.id).buffer}),o=Object.assign(Object.assign({},i),{challenge:n,user:a});if(r&&r.length>0){o.excludeCredentials=new Array(r.length);for(let c=0;c<r.length;c++){const l=r[c];o.excludeCredentials[c]=Object.assign(Object.assign({},l),{id:Oe(l.id).buffer,type:l.type||"public-key",transports:l.transports})}}return o}function Ys(s){if(!s)throw new Error("Credential request options are required");if(typeof PublicKeyCredential<"u"&&"parseRequestOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON=="function")return PublicKeyCredential.parseRequestOptionsFromJSON(s);const{challenge:e,allowCredentials:t}=s,r=Pt(s,["challenge","allowCredentials"]),i=Oe(e).buffer,n=Object.assign(Object.assign({},r),{challenge:i});if(t&&t.length>0){n.allowCredentials=new Array(t.length);for(let a=0;a<t.length;a++){const o=t[a];n.allowCredentials[a]=Object.assign(Object.assign({},o),{id:Oe(o.id).buffer,type:o.type||"public-key",transports:o.transports})}}return n}function Qs(s){var e;if("toJSON"in s&&typeof s.toJSON=="function")return s.toJSON();const t=s;return{id:s.id,rawId:s.id,response:{attestationObject:fe(new Uint8Array(s.response.attestationObject)),clientDataJSON:fe(new Uint8Array(s.response.clientDataJSON))},type:"public-key",clientExtensionResults:s.getClientExtensionResults(),authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function Xs(s){var e;if("toJSON"in s&&typeof s.toJSON=="function")return s.toJSON();const t=s,r=s.getClientExtensionResults(),i=s.response;return{id:s.id,rawId:s.id,response:{authenticatorData:fe(new Uint8Array(i.authenticatorData)),clientDataJSON:fe(new Uint8Array(i.clientDataJSON)),signature:fe(new Uint8Array(i.signature)),userHandle:i.userHandle?fe(new Uint8Array(i.userHandle)):void 0},type:"public-key",clientExtensionResults:r,authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function Dr(s){return s==="localhost"||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(s)}function Ot(){var s,e;return!!(B()&&"PublicKeyCredential"in window&&window.PublicKeyCredential&&"credentials"in navigator&&typeof((s=navigator?.credentials)===null||s===void 0?void 0:s.create)=="function"&&typeof((e=navigator?.credentials)===null||e===void 0?void 0:e.get)=="function")}async function Mr(s){try{const e=await navigator.credentials.create(s);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new Rt("Browser returned unexpected credential type",e)}:{data:null,error:new Rt("Empty credential response",e)}}catch(e){return{data:null,error:Pa({error:e,options:s})}}}async function Br(s){try{const e=await navigator.credentials.get(s);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new Rt("Browser returned unexpected credential type",e)}:{data:null,error:new Rt("Empty credential response",e)}}catch(e){return{data:null,error:ja({error:e,options:s})}}}const qa={hints:["security-key"],authenticatorSelection:{authenticatorAttachment:"cross-platform",requireResidentKey:!1,userVerification:"preferred",residentKey:"discouraged"},attestation:"direct"},Ua={userVerification:"preferred",hints:["security-key"],attestation:"direct"};function Ct(...s){const e=i=>i!==null&&typeof i=="object"&&!Array.isArray(i),t=i=>i instanceof ArrayBuffer||ArrayBuffer.isView(i),r={};for(const i of s)if(i)for(const n in i){const a=i[n];if(a!==void 0)if(Array.isArray(a))r[n]=a;else if(t(a))r[n]=a;else if(e(a)){const o=r[n];e(o)?r[n]=Ct(o,a):r[n]=Ct(a)}else r[n]=a}return r}function Da(s,e){return Ct(qa,s,e||{})}function Ma(s,e){return Ct(Ua,s,e||{})}class Ba{constructor(e){this.client=e,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}async _enroll(e){return this.client.mfa.enroll(Object.assign(Object.assign({},e),{factorType:"webauthn"}))}async _challenge({factorId:e,webauthn:t,friendlyName:r,signal:i},n){var a;try{const{data:o,error:c}=await this.client.mfa.challenge({factorId:e,webauthn:t});if(!o)return{data:null,error:c};const l=i??ss.createNewAbortSignal();if(o.webauthn.type==="create"){const{user:d}=o.webauthn.credential_options.publicKey;if(!d.name){const u=r;if(u)d.name=`${d.id}:${u}`;else{const h=(await this.client.getUser()).data.user,p=((a=h?.user_metadata)===null||a===void 0?void 0:a.name)||h?.email||h?.id||"User";d.name=`${d.id}:${p}`}}d.displayName||(d.displayName=d.name)}switch(o.webauthn.type){case"create":{const d=Da(o.webauthn.credential_options.publicKey,n?.create),{data:u,error:m}=await Mr({publicKey:d,signal:l});return u?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:u}},error:null}:{data:null,error:m}}case"request":{const d=Ma(o.webauthn.credential_options.publicKey,n?.request),{data:u,error:m}=await Br(Object.assign(Object.assign({},o.webauthn.credential_options),{publicKey:d,signal:l}));return u?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:u}},error:null}:{data:null,error:m}}}}catch(o){return $(o)?{data:null,error:o}:{data:null,error:new J("Unexpected error in challenge",o)}}}async _verify({challengeId:e,factorId:t,webauthn:r}){return this.client.mfa.verify({factorId:t,challengeId:e,webauthn:r})}async _authenticate({factorId:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:r=typeof window<"u"?[window.location.origin]:void 0,signal:i}={}},n){if(!t)return{data:null,error:new et("rpId is required for WebAuthn authentication")};try{if(!Ot())return{data:null,error:new J("Browser does not support WebAuthn",null)};const{data:a,error:o}=await this.challenge({factorId:e,webauthn:{rpId:t,rpOrigins:r},signal:i},{request:n});if(!a)return{data:null,error:o};const{webauthn:c}=a;return this._verify({factorId:e,challengeId:a.challengeId,webauthn:{type:c.type,rpId:t,rpOrigins:r,credential_response:c.credential_response}})}catch(a){return $(a)?{data:null,error:a}:{data:null,error:new J("Unexpected error in authenticate",a)}}}async _register({friendlyName:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:r=typeof window<"u"?[window.location.origin]:void 0,signal:i}={}},n){if(!t)return{data:null,error:new et("rpId is required for WebAuthn registration")};try{if(!Ot())return{data:null,error:new J("Browser does not support WebAuthn",null)};const{data:a,error:o}=await this._enroll({friendlyName:e});if(!a)return await this.client.mfa.listFactors().then(d=>{var u;return(u=d.data)===null||u===void 0?void 0:u.all.find(m=>m.factor_type==="webauthn"&&m.friendly_name===e&&m.status==="unverified")}).then(d=>d?this.client.mfa.unenroll({factorId:d?.id}):void 0),{data:null,error:o};const{data:c,error:l}=await this._challenge({factorId:a.id,friendlyName:a.friendly_name,webauthn:{rpId:t,rpOrigins:r},signal:i},{create:n});return c?this._verify({factorId:a.id,challengeId:c.challengeId,webauthn:{rpId:t,rpOrigins:r,type:c.webauthn.type,credential_response:c.webauthn.credential_response}}):{data:null,error:l}}catch(a){return $(a)?{data:null,error:a}:{data:null,error:new J("Unexpected error in register",a)}}}}Oa();const Fa={url:Hn,storageKey:Wn,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:zn,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1,throwOnError:!1,lockAcquireTimeout:5e3,skipAutoInitialize:!1,experimental:{}},we={};let Zs=!1;class st{get jwks(){var e,t;return(t=(e=we[this.storageKey])===null||e===void 0?void 0:e.jwks)!==null&&t!==void 0?t:{keys:[]}}set jwks(e){we[this.storageKey]=Object.assign(Object.assign({},we[this.storageKey]),{jwks:e})}get jwks_cached_at(){var e,t;return(t=(e=we[this.storageKey])===null||e===void 0?void 0:e.cachedAt)!==null&&t!==void 0?t:Number.MIN_SAFE_INTEGER}set jwks_cached_at(e){we[this.storageKey]=Object.assign(Object.assign({},we[this.storageKey]),{cachedAt:e})}constructor(e){var t,r,i;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.autoRefreshTickTimeout=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.lastRefreshFailure=null,this._sessionRemovalEpoch=0,this.initializePromise=null,this._pendingInitNotifications=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lock=null,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log;const n=Object.assign(Object.assign({},Fa),e);if(this.storageKey=n.storageKey,this.instanceID=(t=st.nextInstanceID[this.storageKey])!==null&&t!==void 0?t:0,st.nextInstanceID[this.storageKey]=this.instanceID+1,this.logDebugMessages=!!n.debug,typeof n.debug=="function"&&(this.logger=n.debug),this.instanceID>0&&B()){const a=`${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;console.warn(a),this.logDebugMessages&&console.trace(a)}if(this.persistSession=n.persistSession,this.autoRefreshToken=n.autoRefreshToken,this.experimental=(r=n.experimental)!==null&&r!==void 0?r:{},this.admin=new Aa({url:n.url,headers:n.headers,fetch:n.fetch,experimental:this.experimental}),this.url=n.url,this.headers=n.headers,this.fetch=Nr(n.fetch),this.detectSessionInUrl=n.detectSessionInUrl,this.flowType=n.flowType,this.hasCustomAuthorizationHeader=n.hasCustomAuthorizationHeader,this.throwOnError=n.throwOnError,this.lockAcquireTimeout=n.lockAcquireTimeout,n.lock!=null&&(this.lock=n.lock,Zs||(Zs=!0,console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))),this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new Ba(this),recoveryCodes:{getStatus:this._getRecoveryCodesStatus.bind(this),generate:this._generateRecoveryCodes.bind(this),verify:this._verifyRecoveryCode.bind(this),regenerate:this._regenerateRecoveryCodes.bind(this),unenroll:this._unenrollRecoveryCodes.bind(this)}},this.oauth={getAuthorizationDetails:this._getAuthorizationDetails.bind(this),approveAuthorization:this._approveAuthorization.bind(this),denyAuthorization:this._denyAuthorization.bind(this),listGrants:this._listOAuthGrants.bind(this),revokeGrant:this._revokeOAuthGrant.bind(this)},this.passkey={startRegistration:this._startPasskeyRegistration.bind(this),verifyRegistration:this._verifyPasskeyRegistration.bind(this),startAuthentication:this._startPasskeyAuthentication.bind(this),verifyAuthentication:this._verifyPasskeyAuthentication.bind(this),list:this._listPasskeys.bind(this),update:this._updatePasskey.bind(this),delete:this._deletePasskey.bind(this)},this.persistSession?(n.storage?this.storage=n.storage:jr()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=Gs(this.memoryStorage)),n.userStorage&&(this.userStorage=n.userStorage)):(this.memoryStorage={},this.storage=Gs(this.memoryStorage)),B()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(a){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",a)}(i=this.broadcastChannel)===null||i===void 0||i.addEventListener("message",async a=>{this._debug("received broadcast notification from other tab or client",a),(a.data.event==="TOKEN_REFRESHED"||a.data.event==="SIGNED_IN")&&(this.lastRefreshFailure=null);try{await this._notifyAllSubscribers(a.data.event,a.data.session,!1)}catch(o){this._debug("#broadcastChannel","error",o)}})}n.skipAutoInitialize||this.initialize().catch(a=>{this._debug("#initialize()","error",a)})}isThrowOnErrorEnabled(){return this.throwOnError}_returnResult(e){if(this.throwOnError&&e&&e.error)throw e.error;return e}_logPrefix(){return`GoTrueClient@${this.storageKey}:${this.instanceID} (${Cr}) ${new Date().toISOString()}`}_debug(...e){return this.logDebugMessages&&this.logger(this._logPrefix(),...e),this}async initialize(){var e;if(this.initializePromise)return await this.initializePromise;this._pendingInitNotifications=[],this.initializePromise=(async()=>this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._initialize()):await this._initialize())();const t=await this.initializePromise,r=(e=this._pendingInitNotifications)!==null&&e!==void 0?e:[];this._pendingInitNotifications=null;for(const i of r)await this._notifyAllSubscribers(i.event,i.session,i.broadcast);return t}async _initialize(){var e;try{let t={},r="none";if(B()&&(t=Fs(window.location.href),this._isImplicitGrantCallback(t)?r="implicit":await this._isPKCECallback(t)&&(r="pkce")),B()&&this.detectSessionInUrl&&r!=="none"){const{data:i,error:n}=await this._getSessionFromURL(t,r);if(n){if(this._debug("#_initialize()","error detecting session from URL",n),Yn(n)){const c=(e=n.details)===null||e===void 0?void 0:e.code;if(c==="identity_already_exists"||c==="identity_not_found"||c==="single_identity_not_deletable")return{error:n}}return{error:n}}const{session:a,redirectType:o}=i;return this._debug("#_initialize()","detected session in URL",a,"redirect type",o),await this._saveSession(a),setTimeout(async()=>{o==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",a):await this._notifyAllSubscribers("SIGNED_IN",a)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return $(t)?this._returnResult({error:t}):this._returnResult({error:new J("Unexpected error during initialization",t)})}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,r,i;try{const n=await E(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(r=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&r!==void 0?r:{},gotrue_meta_security:{captcha_token:(i=e?.options)===null||i===void 0?void 0:i.captchaToken}},xform:K}),{data:a,error:o}=n;if(o||!a)return this._returnResult({data:{user:null,session:null},error:o});const c=a.session,l=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",c)),this._returnResult({data:{user:l,session:c},error:null})}catch(n){if($(n))return this._returnResult({data:{user:null,session:null},error:n});throw n}}async signUp(e){var t,r,i;let n=null;try{let a;if("email"in e){const{email:u,password:m,options:h}=e;let p=null,f=null;this.flowType==="pkce"&&([p,f,n]=await this._getCodeChallengeAndMethod()),a=await E(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(h?.emailRedirectTo,n),body:{email:u,password:m,data:(t=h?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:h?.captchaToken},code_challenge:p,code_challenge_method:f},xform:K})}else if("phone"in e){const{phone:u,password:m,options:h}=e;a=await E(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:u,password:m,data:(r=h?.data)!==null&&r!==void 0?r:{},channel:(i=h?.channel)!==null&&i!==void 0?i:"sms",gotrue_meta_security:{captcha_token:h?.captchaToken}},xform:K})}else throw new ht("You must provide either an email or phone number and a password");const{data:o,error:c}=a;if(c||!o)return await V(this.storage,this.storageKey,n),this._returnResult({data:{user:null,session:null},error:c});const l=o.session,d=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",l)),this._returnResult({data:{user:d,session:l},error:null})}catch(a){if(await V(this.storage,this.storageKey,n),$(a))return this._returnResult({data:{user:null,session:null},error:a});throw a}}async signInWithPassword(e){try{let t;if("email"in e){const{email:n,password:a,options:o}=e;t=await E(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:n,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:Ks})}else if("phone"in e){const{phone:n,password:a,options:o}=e;t=await E(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:n,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:Ks})}else throw new ht("You must provide either an email or phone number and a password");const{data:r,error:i}=t;if(i)return this._returnResult({data:{user:null,session:null},error:i});if(!r||!r.session||!r.user){const n=new be;return this._returnResult({data:{user:null,session:null},error:n})}return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",r.session)),this._returnResult({data:Object.assign({user:r.user,session:r.session},r.weak_password?{weakPassword:r.weak_password}:null),error:i})}catch(t){if($(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOAuth(e){var t,r,i,n;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(r=e.options)===null||r===void 0?void 0:r.scopes,queryParams:(i=e.options)===null||i===void 0?void 0:i.queryParams,skipBrowserRedirect:(n=e.options)===null||n===void 0?void 0:n.skipBrowserRedirect})}async exchangeCodeForSession(e,t){return await this.initializePromise,this.lock!=null?this._acquireLock(this.lockAcquireTimeout,async()=>this._exchangeCodeForSession(e,t)):this._exchangeCodeForSession(e,t)}async signInWithWeb3(e){const{chain:t}=e;switch(t){case"ethereum":return await this.signInWithEthereum(e);case"solana":return await this.signInWithSolana(e);default:throw new Error(`@supabase/auth-js: Unsupported chain "${t}"`)}}async signInWithEthereum(e){var t,r,i,n,a,o,c,l,d,u,m;let h,p;if("message"in e)h=e.message,p=e.signature;else{const{chain:f,wallet:v,statement:b,options:y}=e;let w;if(B())if(typeof v=="object")w=v;else{const L=window;if("ethereum"in L&&typeof L.ethereum=="object"&&"request"in L.ethereum&&typeof L.ethereum.request=="function")w=L.ethereum;else throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.")}else{if(typeof v!="object"||!y?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");w=v}const S=new URL((t=y?.url)!==null&&t!==void 0?t:window.location.href),A=await w.request({method:"eth_requestAccounts"}).then(L=>L).catch(()=>{throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")});if(!A||A.length===0)throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");const T=Ur(A[0]);let R=(r=y?.signInWithEthereum)===null||r===void 0?void 0:r.chainId;if(!R){const L=await w.request({method:"eth_chainId"});R=Ca(L)}const N={domain:S.host,address:T,statement:b,uri:S.href,version:"1",chainId:R,nonce:(i=y?.signInWithEthereum)===null||i===void 0?void 0:i.nonce,issuedAt:(a=(n=y?.signInWithEthereum)===null||n===void 0?void 0:n.issuedAt)!==null&&a!==void 0?a:new Date,expirationTime:(o=y?.signInWithEthereum)===null||o===void 0?void 0:o.expirationTime,notBefore:(c=y?.signInWithEthereum)===null||c===void 0?void 0:c.notBefore,requestId:(l=y?.signInWithEthereum)===null||l===void 0?void 0:l.requestId,resources:(d=y?.signInWithEthereum)===null||d===void 0?void 0:d.resources};h=Ia(N),p=await w.request({method:"personal_sign",params:[La(h),T]})}try{const{data:f,error:v}=await E(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"ethereum",message:h,signature:p},!((u=e.options)===null||u===void 0)&&u.captchaToken?{gotrue_meta_security:{captcha_token:(m=e.options)===null||m===void 0?void 0:m.captchaToken}}:null),xform:K});if(v)throw v;if(!f||!f.session||!f.user){const b=new be;return this._returnResult({data:{user:null,session:null},error:b})}return f.session&&(await this._saveSession(f.session),await this._notifyAllSubscribers("SIGNED_IN",f.session)),this._returnResult({data:Object.assign({},f),error:v})}catch(f){if($(f))return this._returnResult({data:{user:null,session:null},error:f});throw f}}async signInWithSolana(e){var t,r,i,n,a,o,c,l,d,u,m,h;let p,f;if("message"in e)p=e.message,f=e.signature;else{const{chain:v,wallet:b,statement:y,options:w}=e;let S;if(B())if(typeof b=="object")S=b;else{const T=window;if("solana"in T&&typeof T.solana=="object"&&("signIn"in T.solana&&typeof T.solana.signIn=="function"||"signMessage"in T.solana&&typeof T.solana.signMessage=="function"))S=T.solana;else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")}else{if(typeof b!="object"||!w?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");S=b}const A=new URL((t=w?.url)!==null&&t!==void 0?t:window.location.href);if("signIn"in S&&S.signIn){const T=await S.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},w?.signInWithSolana),{version:"1",domain:A.host,uri:A.href}),y?{statement:y}:null));let R;if(Array.isArray(T)&&T[0]&&typeof T[0]=="object")R=T[0];else if(T&&typeof T=="object"&&"signedMessage"in T&&"signature"in T)R=T;else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");if("signedMessage"in R&&"signature"in R&&(typeof R.signedMessage=="string"||R.signedMessage instanceof Uint8Array)&&R.signature instanceof Uint8Array)p=typeof R.signedMessage=="string"?R.signedMessage:new TextDecoder().decode(R.signedMessage),f=R.signature;else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")}else{if(!("signMessage"in S)||typeof S.signMessage!="function"||!("publicKey"in S)||typeof S!="object"||!S.publicKey||!("toBase58"in S.publicKey)||typeof S.publicKey.toBase58!="function")throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");p=[`${A.host} wants you to sign in with your Solana account:`,S.publicKey.toBase58(),...y?["",y,""]:[""],"Version: 1",`URI: ${A.href}`,`Issued At: ${(i=(r=w?.signInWithSolana)===null||r===void 0?void 0:r.issuedAt)!==null&&i!==void 0?i:new Date().toISOString()}`,...!((n=w?.signInWithSolana)===null||n===void 0)&&n.notBefore?[`Not Before: ${w.signInWithSolana.notBefore}`]:[],...!((a=w?.signInWithSolana)===null||a===void 0)&&a.expirationTime?[`Expiration Time: ${w.signInWithSolana.expirationTime}`]:[],...!((o=w?.signInWithSolana)===null||o===void 0)&&o.chainId?[`Chain ID: ${w.signInWithSolana.chainId}`]:[],...!((c=w?.signInWithSolana)===null||c===void 0)&&c.nonce?[`Nonce: ${w.signInWithSolana.nonce}`]:[],...!((l=w?.signInWithSolana)===null||l===void 0)&&l.requestId?[`Request ID: ${w.signInWithSolana.requestId}`]:[],...!((u=(d=w?.signInWithSolana)===null||d===void 0?void 0:d.resources)===null||u===void 0)&&u.length?["Resources:",...w.signInWithSolana.resources.map(R=>`- ${R}`)]:[]].join(`
`);const T=await S.signMessage(new TextEncoder().encode(p),"utf8");if(!T||!(T instanceof Uint8Array))throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");f=T}}try{const{data:v,error:b}=await E(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"solana",message:p,signature:fe(f)},!((m=e.options)===null||m===void 0)&&m.captchaToken?{gotrue_meta_security:{captcha_token:(h=e.options)===null||h===void 0?void 0:h.captchaToken}}:null),xform:K});if(b)throw b;if(!v||!v.session||!v.user){const y=new be;return this._returnResult({data:{user:null,session:null},error:y})}return v.session&&(await this._saveSession(v.session),await this._notifyAllSubscribers("SIGNED_IN",v.session)),this._returnResult({data:Object.assign({},v),error:b})}catch(v){if($(v))return this._returnResult({data:{user:null,session:null},error:v});throw v}}async _exchangeCodeForSession(e,t){const r=t?.flowId!=null,i=r?wt(t?.flowId):B()?wt(Fs(window.location.href)[pe]):null;r&&!i&&this._debug("#_exchangeCodeForSession()","provided flowId is not a valid flow id",t?.flowId);const{verifier:n,flowId:a}=r&&!i?{verifier:null,flowId:null}:await pa(this.storage,this.storageKey,i),[o,c]=(n??"").split("/");try{if(!o&&this.flowType==="pkce")throw new Qn;const{data:l,error:d}=await E(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:o},xform:K});if(await V(this.storage,this.storageKey,a),d)throw d;if(!l||!l.session||!l.user){const u=new be;return this._returnResult({data:{user:null,session:null,redirectType:null},error:u})}return l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers(c==="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",l.session)),this._returnResult({data:Object.assign(Object.assign({},l),{redirectType:c??null}),error:d})}catch(l){if(await V(this.storage,this.storageKey,a),$(l))return this._returnResult({data:{user:null,session:null,redirectType:null},error:l});throw l}}async signInWithIdToken(e){try{const{options:t,provider:r,token:i,access_token:n,nonce:a}=e,o=await E(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:r,id_token:i,access_token:n,nonce:a,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:K}),{data:c,error:l}=o;if(l)return this._returnResult({data:{user:null,session:null},error:l});if(!c||!c.session||!c.user){const d=new be;return this._returnResult({data:{user:null,session:null},error:d})}return c.session&&(await this._saveSession(c.session),await this._notifyAllSubscribers("SIGNED_IN",c.session)),this._returnResult({data:c,error:l})}catch(t){if($(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOtp(e){var t,r,i,n,a;let o=null;try{if("email"in e){const{email:c,options:l}=e;let d=null,u=null;this.flowType==="pkce"&&([d,u,o]=await this._getCodeChallengeAndMethod());const{error:m}=await E(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:c,data:(t=l?.data)!==null&&t!==void 0?t:{},create_user:(r=l?.shouldCreateUser)!==null&&r!==void 0?r:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},code_challenge:d,code_challenge_method:u},redirectTo:this._maybeAppendFlowIdToRedirect(l?.emailRedirectTo,o)});return this._returnResult({data:{user:null,session:null},error:m})}if("phone"in e){const{phone:c,options:l}=e,{data:d,error:u}=await E(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:c,data:(i=l?.data)!==null&&i!==void 0?i:{},create_user:(n=l?.shouldCreateUser)!==null&&n!==void 0?n:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},channel:(a=l?.channel)!==null&&a!==void 0?a:"sms"}});return this._returnResult({data:{user:null,session:null,messageId:d?.message_id},error:u})}throw new ht("You must provide either an email or phone number.")}catch(c){if(await V(this.storage,this.storageKey,o),$(c))return this._returnResult({data:{user:null,session:null},error:c});throw c}}async verifyOtp(e){var t,r;try{let i,n;"options"in e&&(i=(t=e.options)===null||t===void 0?void 0:t.redirectTo,n=(r=e.options)===null||r===void 0?void 0:r.captchaToken);const{data:a,error:o}=await E(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:n}}),redirectTo:i,xform:K});if(o)throw o;if(!a)throw new Error("An error occurred on token verification.");const c=a.session,l=a.user;return c?.access_token&&(await this._saveSession(c),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",c)),this._returnResult({data:{user:l,session:c},error:null})}catch(i){if($(i))return this._returnResult({data:{user:null,session:null},error:i});throw i}}async signInWithSSO(e){var t,r,i,n;let a=null;try{let o=null,c=null;this.flowType==="pkce"&&([o,c,a]=await this._getCodeChallengeAndMethod());const l=await E(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:this._maybeAppendFlowIdToRedirect((t=e.options)===null||t===void 0?void 0:t.redirectTo,a)}),!((r=e?.options)===null||r===void 0)&&r.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:o,code_challenge_method:c}),headers:this.headers,xform:Ea});return!((i=l.data)===null||i===void 0)&&i.url&&B()&&!(!((n=e.options)===null||n===void 0)&&n.skipBrowserRedirect)&&window.location.assign(l.data.url),this._returnResult(l)}catch(o){if(await V(this.storage,this.storageKey,a),$(o))return this._returnResult({data:null,error:o});throw o}}async reauthenticate(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._reauthenticate()):await this._reauthenticate()}async _reauthenticate(){try{return await this._useSession(async e=>{const{data:{session:t},error:r}=e;if(r)throw r;if(!t)throw new D;const{error:i}=await E(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return this._returnResult({data:{user:null,session:null},error:i})})}catch(e){if($(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async resend(e){let t=null;try{const r=`${this.url}/resend`;if("email"in e){const{email:i,type:n,options:a}=e;let o=null,c=null;this.flowType==="pkce"&&([o,c,t]=await this._getCodeChallengeAndMethod());const{error:l}=await E(this.fetch,"POST",r,{headers:this.headers,body:{email:i,type:n,gotrue_meta_security:{captcha_token:a?.captchaToken},code_challenge:o,code_challenge_method:c},redirectTo:this._maybeAppendFlowIdToRedirect(a?.emailRedirectTo,t)});return l&&await V(this.storage,this.storageKey,t),this._returnResult({data:{user:null,session:null},error:l})}else if("phone"in e){const{phone:i,type:n,options:a}=e,{data:o,error:c}=await E(this.fetch,"POST",r,{headers:this.headers,body:{phone:i,type:n,gotrue_meta_security:{captcha_token:a?.captchaToken}}});return this._returnResult({data:{user:null,session:null,messageId:o?.message_id},error:c})}throw new ht("You must provide either an email or phone number and a type")}catch(r){if(await V(this.storage,this.storageKey,t),$(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}}async getSession(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>this._useSession(async e=>e)):await this._useSession(async e=>e)}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const r=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),i=(async()=>(await r,await t()))();return this.pendingInLock.push((async()=>{try{await i}catch{}})()),i}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const r=t();for(this.pendingInLock.push((async()=>{try{await r}catch{}})()),await r;this.pendingInLock.length;){const i=[...this.pendingInLock];await Promise.all(i),this.pendingInLock.splice(0,i.length)}return await r}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lock!=null&&!this.lockAcquired&&this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null;const t=await F(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const r=e.expires_at?e.expires_at*1e3-Date.now()<qt:!1;if(this._debug("#__loadSession()",`session has${r?"":" not"} expired`,"expires_at",e.expires_at),!r)return{data:{session:await this._hydrateSessionUser(e)},error:null};const{data:i,error:n}=await this._callRefreshToken(e.refresh_token);if(n){const a=await F(this.storage,this.storageKey);return a&&this._isValidSession(a)&&a.expires_at&&a.expires_at*1e3>Date.now()?this._returnResult({data:{session:await this._hydrateSessionUser(a)},error:null}):this._returnResult({data:{session:null},error:n})}return this._returnResult({data:{session:i},error:null})}finally{this._debug("#__loadSession()","end")}}async _hydrateSessionUser(e){if(this.userStorage){const t=await F(this.userStorage,this.storageKey+"-user");e.user=t?.user?t.user:Ut()}if(this.storage.isServer&&e.user&&!e.user.__isUserNotAvailableProxy){const t={value:this.suppressGetSessionWarning};e.user=ka(e.user,t),t.value&&(this.suppressGetSessionWarning=!0)}return e}async getUser(e){if(e)return await this._getUser(e);await this.initializePromise;let t;return this.lock!=null?t=await this._acquireLock(this.lockAcquireTimeout,async()=>await this._getUser()):t=await this._getUser(),t.data.user&&(this.suppressGetSessionWarning=!0),t}async _getUser(e){try{return e?await E(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:me}):await this._useSession(async t=>{var r,i,n;const{data:a,error:o}=t;if(o)throw o;return!(!((r=a.session)===null||r===void 0)&&r.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new D}:await E(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(n=(i=a.session)===null||i===void 0?void 0:i.access_token)!==null&&n!==void 0?n:void 0,xform:me})})}catch(t){if($(t))return ut(t)&&await this._removeSession(),this._returnResult({data:{user:null},error:t});throw t}}async updateUser(e,t={}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._updateUser(e,t)):await this._updateUser(e,t)}async _updateUser(e,t={}){let r=null;try{return await this._useSession(async i=>{const{data:n,error:a}=i;if(a)throw a;if(!n.session)throw new D;const o=n.session;let c=null,l=null;this.flowType==="pkce"&&e.email!=null&&([c,l,r]=await this._getCodeChallengeAndMethod());const{data:d,error:u}=await E(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t?.emailRedirectTo,r),body:Object.assign(Object.assign({},e),{code_challenge:c,code_challenge_method:l}),jwt:o.access_token,xform:me});if(u)throw u;return o.user=d.user,await this._saveSession(o),await this._notifyAllSubscribers("USER_UPDATED",o),this._returnResult({data:{user:o.user},error:null})})}catch(i){if(await V(this.storage,this.storageKey,r),$(i))return this._returnResult({data:{user:null},error:i});throw i}}async setSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._setSession(e)):await this._setSession(e)}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new D;const t=Date.now()/1e3;let r=t,i=!0,n=null;const{payload:a}=ft(e.access_token);if(a.exp&&(r=a.exp,i=r<=t),i){const{data:o,error:c}=await this._callRefreshToken(e.refresh_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});if(!o)return{data:{user:null,session:null},error:null};n=o}else{const{data:o,error:c}=await this._getUser(e.access_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});n={access_token:e.access_token,refresh_token:e.refresh_token,user:o.user,token_type:"bearer",expires_in:r-t,expires_at:r},await this._saveSession(n),await this._notifyAllSubscribers("SIGNED_IN",n)}return this._returnResult({data:{user:n.user,session:n},error:null})}catch(t){if($(t))return this._returnResult({data:{session:null,user:null},error:t});throw t}}async refreshSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._refreshSession(e)):await this._refreshSession(e)}async _refreshSession(e){try{return await this._useSession(async t=>{var r;if(!e){const{data:a,error:o}=t;if(o)throw o;e=(r=a.session)!==null&&r!==void 0?r:void 0}if(!e?.refresh_token)throw new D;const{data:i,error:n}=await this._callRefreshToken(e.refresh_token);return n?this._returnResult({data:{user:null,session:null},error:n}):i?this._returnResult({data:{user:i.user,session:i},error:null}):this._returnResult({data:{user:null,session:null},error:null})})}catch(t){if($(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async _getSessionFromURL(e,t){var r;try{if(!B())throw new pt("No browser detected.");if(e.error||e.error_description||e.error_code)throw new pt(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new js("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new pt("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new js("No code detected.");const{data:w,error:S}=await this._exchangeCodeForSession(e.code,{flowId:e[pe]});if(S)throw S;const A=new URL(window.location.href);return A.searchParams.delete("code"),A.searchParams.delete(pe),window.history.replaceState(window.history.state,"",A.toString()),{data:{session:w.session,redirectType:(r=w.redirectType)!==null&&r!==void 0?r:null},error:null}}const{provider_token:i,provider_refresh_token:n,access_token:a,refresh_token:o,expires_in:c,expires_at:l,token_type:d}=e;if(!a||!c||!o||!d)throw new pt("No session defined in URL");const u=Math.round(Date.now()/1e3),m=parseInt(c);let h=u+m;l&&(h=parseInt(l));const p=h-u;p*1e3<=re&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${p}s, should have been closer to ${m}s`);const f=h-m;u-f>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",f,h,u):u-f<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",f,h,u);const{data:v,error:b}=await this._getUser(a);if(b)throw b;const y={provider_token:i,provider_refresh_token:n,access_token:a,expires_in:m,expires_at:h,refresh_token:o,token_type:d,user:v.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),this._returnResult({data:{session:y,redirectType:e.type},error:null})}catch(i){if($(i))return this._returnResult({data:{session:null,redirectType:null},error:i});throw i}}_isImplicitGrantCallback(e){return typeof this.detectSessionInUrl=="function"?this.detectSessionInUrl(new URL(window.location.href),e):!!(e.access_token||e.error||e.error_description||e.error_code)}async _isPKCECallback(e){if(!e.code)return!1;const t=wt(e[pe]);return t&&await F(this.storage,Ce(this.storageKey,t))?!0:!!await F(this.storage,`${this.storageKey}-code-verifier`)}async signOut(e={scope:"global"}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._signOut(e)):await this._signOut(e)}async _signOut({scope:e="global"}={}){return await this._useSession(async t=>{var r;const i=async()=>{await this._removeSession()},{data:n,error:a}=t;if(a&&!ut(a))return e==="local"&&Be(a)&&await i(),this._returnResult({error:a});const o=(r=n.session)===null||r===void 0?void 0:r.access_token;let c=null;const l=d=>{if(c)throw c.thrown;return d};if(e==="local")try{await i()}catch(d){c={thrown:d}}if(o){const{error:d}=await this.admin.signOut(o,e);if(d&&!(Ps(d)&&(d.status===404||d.status===401||d.status===403)||ut(d)))return l(this._returnResult({error:d}))}return e==="global"&&await i(),l(this._returnResult({error:null}))})}onAuthStateChange(e){const t=ra(),r={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,r),(async()=>(await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>{this._emitInitialSession(t)}):await this._emitInitialSession(t)))(),{data:{subscription:r}}}async _emitInitialSession(e){return await this._useSession(async t=>{var r,i;try{const{data:{session:n},error:a}=t;if(a)throw a;await((r=this.stateChangeEmitters.get(e))===null||r===void 0?void 0:r.callback("INITIAL_SESSION",n)),this._debug("INITIAL_SESSION","callback id",e,"session",n)}catch(n){if(await((i=this.stateChangeEmitters.get(e))===null||i===void 0?void 0:i.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",n),qs(n))return;ut(n)||Be(n)||Ps(n)&&(n.code==="refresh_token_not_found"||n.code==="refresh_token_already_used"||n.code==="session_expired")?console.warn(n):console.error(n)}})}async resetPasswordForEmail(e,t={}){let r=null,i=null,n=null;this.flowType==="pkce"&&([r,i,n]=await this._getCodeChallengeAndMethod(!0));try{return await E(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:r,code_challenge_method:i,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t.redirectTo,n)})}catch(a){if(await V(this.storage,this.storageKey,n),$(a))return this._returnResult({data:null,error:a});throw a}}async getUserIdentities(){var e;try{const{data:t,error:r}=await this.getUser();if(r)throw r;return this._returnResult({data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async linkIdentity(e){return"token"in e?this.linkIdentityIdToken(e):this.linkIdentityOAuth(e)}async linkIdentityOAuth(e){var t;let r=null;try{const{data:i,error:n}=await this._useSession(async a=>{var o,c,l,d,u;const{data:m,error:h}=a;if(h)throw h;const{url:p,flowId:f}=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(o=e.options)===null||o===void 0?void 0:o.redirectTo,scopes:(c=e.options)===null||c===void 0?void 0:c.scopes,queryParams:(l=e.options)===null||l===void 0?void 0:l.queryParams,skipBrowserRedirect:!0});return r=f,await E(this.fetch,"GET",p,{headers:this.headers,jwt:(u=(d=m.session)===null||d===void 0?void 0:d.access_token)!==null&&u!==void 0?u:void 0})});if(n)throw n;return B()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(i?.url),this._returnResult({data:{provider:e.provider,url:i?.url,flowId:r},error:null})}catch(i){if($(i))return this._returnResult({data:{provider:e.provider,url:null,flowId:r},error:i});throw i}}async linkIdentityIdToken(e){return await this._useSession(async t=>{var r;try{const{error:i,data:{session:n}}=t;if(i)throw i;const{options:a,provider:o,token:c,access_token:l,nonce:d}=e,u=await E(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,jwt:(r=n?.access_token)!==null&&r!==void 0?r:void 0,body:{provider:o,id_token:c,access_token:l,nonce:d,link_identity:!0,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:K}),{data:m,error:h}=u;return h?this._returnResult({data:{user:null,session:null},error:h}):!m||!m.session||!m.user?this._returnResult({data:{user:null,session:null},error:new be}):(m.session&&(await this._saveSession(m.session),await this._notifyAllSubscribers("USER_UPDATED",m.session)),this._returnResult({data:m,error:h}))}catch(i){if(await V(this.storage,this.storageKey,null),$(i))return this._returnResult({data:{user:null,session:null},error:i});throw i}})}async unlinkIdentity(e){try{return await this._useSession(async t=>{var r,i;const{data:n,error:a}=t;if(a)throw a;return await E(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(i=(r=n.session)===null||r===void 0?void 0:r.access_token)!==null&&i!==void 0?i:void 0})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _refreshAccessToken(e){const t="#_refreshAccessToken()";this._debug(t,"begin");try{const r=Date.now();return await aa(async i=>(i>0&&await na(200*Math.pow(2,i-1)),this._debug(t,"refreshing attempt",i),await E(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:K})),(i,n)=>{const a=200*Math.pow(2,i);return n&&Be(n)&&Date.now()+a-r<re})}catch(r){if(this._debug(t,"error",r),$(r))return this._returnResult({data:{session:null,user:null},error:r});throw r}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const{url:r,flowId:i}=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",r),B()&&!t.skipBrowserRedirect&&window.location.assign(r),{data:{provider:e,url:r,flowId:i},error:null}}async _recoverAndRefresh(){var e,t;const r="#_recoverAndRefresh()";this._debug(r,"begin");try{const i=await F(this.storage,this.storageKey);if(i&&this.userStorage){let a=await F(this.userStorage,this.storageKey+"-user");!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!a&&(a={user:i.user},await ie(this.userStorage,this.storageKey+"-user",a)),i.user=(e=a?.user)!==null&&e!==void 0?e:Ut()}else if(i&&!i.user&&!i.user){const a=await F(this.storage,this.storageKey+"-user");a&&a?.user?(i.user=a.user,await W(this.storage,this.storageKey+"-user"),await ie(this.storage,this.storageKey,i)):i.user=Ut()}if(this._debug(r,"session from storage",i),!this._isValidSession(i)){this._debug(r,"session is not valid"),i!==null&&await this._removeSession();return}const n=((t=i.expires_at)!==null&&t!==void 0?t:1/0)*1e3-Date.now()<qt;if(this._debug(r,`session has${n?"":" not"} expired with margin of ${qt}s`),n){if(this.autoRefreshToken&&i.refresh_token){const{error:a}=await this._callRefreshToken(i.refresh_token);a&&(qs(a)?this._debug(r,"refresh discarded by commit guard",a):this._debug(r,"refresh failed",a))}}else if(i.user&&i.user.__isUserNotAvailableProxy===!0)try{const{data:a,error:o}=await this._getUser(i.access_token);!o&&a?.user?(i.user=a.user,await this._saveSession(i),await this._notifyAllSubscribers("SIGNED_IN",i)):this._debug(r,"could not get user data, skipping SIGNED_IN notification")}catch(a){console.error("Error getting user data:",a),this._debug(r,"error getting user data, skipping SIGNED_IN notification",a)}else await this._notifyAllSubscribers("SIGNED_IN",i)}catch(i){this._debug(r,"error",i),Be(i)?console.warn(i):console.error(i);return}finally{this._debug(r,"end")}}async _callRefreshToken(e){var t,r;if(!e)throw new D;if(this.refreshingDeferred)return this.refreshingDeferred.promise;if(this.lastRefreshFailure&&this.lastRefreshFailure.refreshToken===e&&Date.now()<this.lastRefreshFailure.expiresAt)return this._debug("#_callRefreshToken()","returning cached failure (cooldown active)"),this.lastRefreshFailure.result;const i="#_callRefreshToken()";this._debug(i,"begin");try{this.refreshingDeferred=new jt,this.refreshingDeferred.promise.then(void 0,()=>{});const n=await F(this.storage,this.storageKey),{data:a,error:o}=await this._refreshAccessToken(e);if(o)throw o;if(!a.session)throw new D;const c=await F(this.storage,this.storageKey);if(n!==null&&(c===null||c.refresh_token!==n.refresh_token)){this._debug(i,"commit guard: storage changed since refresh started, discarding rotated tokens",{startedWith:"present",nowHolds:c?"replaced":"cleared"});const m={data:null,error:new Ns};return this.refreshingDeferred.resolve(m),m}const d=this._sessionRemovalEpoch;if(await this._saveSession(a.session),this._sessionRemovalEpoch!==d){this._debug(i,"commit guard (post-save): _removeSession ran during _saveSession, undoing write"),await W(this.storage,this.storageKey),this.userStorage&&await W(this.userStorage,this.storageKey+"-user");const m={data:null,error:new Ns};return this.refreshingDeferred.resolve(m),m}await this._notifyAllSubscribers("TOKEN_REFRESHED",a.session);const u={data:a.session,error:null};return this.lastRefreshFailure=null,this.refreshingDeferred.resolve(u),u}catch(n){if(this._debug(i,"error",n),$(n)){const a={data:null,error:n};if(!Be(n)){const o=await F(this.storage,this.storageKey);!!(o?.expires_at&&o.expires_at*1e3>Date.now())?this._debug(i,"proactive refresh failed, access token still valid — preserving session"):await this._removeSession()}return this.lastRefreshFailure={refreshToken:e,result:a,expiresAt:Date.now()+Fn},(t=this.refreshingDeferred)===null||t===void 0||t.resolve(a),a}throw(r=this.refreshingDeferred)===null||r===void 0||r.reject(n),n}finally{this.refreshingDeferred=null,this._debug(i,"end")}}async _notifyAllSubscribers(e,t,r=!0){if(this._pendingInitNotifications!==null&&r){this._pendingInitNotifications.push({event:e,session:t,broadcast:r});return}const i=`#_notifyAllSubscribers(${e})`;this._debug(i,"begin",t,`broadcast = ${r}`);try{this.broadcastChannel&&r&&this.broadcastChannel.postMessage({event:e,session:t});const n=[],a=Array.from(this.stateChangeEmitters.values()).map(async o=>{try{await o.callback(e,t)}catch(c){n.push(c)}});if(await Promise.all(a),n.length>0){for(let o=0;o<n.length;o+=1)console.error(n[o]);throw n[0]}}finally{this._debug(i,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0;const t=Object.assign({},e),r=t.user&&t.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!r&&t.user&&await ie(this.userStorage,this.storageKey+"-user",{user:t.user});const i=Object.assign({},t);delete i.user;const n=Hs(i);await ie(this.storage,this.storageKey,n)}else{const i=Hs(t);await ie(this.storage,this.storageKey,i)}}async _removeSession(){this._sessionRemovalEpoch+=1,this._debug("#_removeSession()"),this.lastRefreshFailure=null,this.suppressGetSessionWarning=!1,await W(this.storage,this.storageKey),await fa(this.storage,this.storageKey),await W(this.storage,this.storageKey+"-user"),this.userStorage&&await W(this.userStorage,this.storageKey+"-user"),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&B()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval(()=>this._autoRefreshTokenTick(),re);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e);const t=setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0);this.autoRefreshTickTimeout=t,t&&typeof t=="object"&&typeof t.unref=="function"?t.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(t)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e);const t=this.autoRefreshTickTimeout;this.autoRefreshTickTimeout=null,t&&clearTimeout(t)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async dispose(){var e;this._removeVisibilityChangedCallback(),await this._stopAutoRefresh(),(e=this.broadcastChannel)===null||e===void 0||e.close(),this.broadcastChannel=null,this.stateChangeEmitters.clear()}async _autoRefreshTokenTick(){if(this._debug("#_autoRefreshTokenTick()","begin"),this.lock!=null){try{await this._acquireLock(0,async()=>{try{const e=Date.now();try{return await this._useSession(async t=>{const{data:{session:r}}=t;if(!r||!r.refresh_token||!r.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const i=Math.floor((r.expires_at*1e3-e)/re);this._debug("#_autoRefreshTokenTick()",`access token expires in ${i} ticks, a tick lasts ${re}ms, refresh threshold is ${Ke} ticks`),i<=Ke&&await this._callRefreshToken(r.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e instanceof Ra)this._debug("auto refresh token tick lock not available");else throw e}return}if(this.refreshingDeferred!==null){this._debug("#_autoRefreshTokenTick()","refresh already in flight, skipping");return}try{const e=Date.now();try{await this._useSession(async t=>{const{data:{session:r}}=t;if(!r||!r.refresh_token||!r.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const i=Math.floor((r.expires_at*1e3-e)/re);this._debug("#_autoRefreshTokenTick()",`access token expires in ${i} ticks, a tick lasts ${re}ms, refresh threshold is ${Ke} ticks`),i<=Ke&&await this._callRefreshToken(r.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!B()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>{try{await this._onVisibilityChanged(!1)}catch(e){this._debug("#visibilityChangedCallback","error",e)}},window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;if(this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"){if(this.autoRefreshToken&&this._startAutoRefresh(),!e)if(await this.initializePromise,this.lock!=null)await this._acquireLock(this.lockAcquireTimeout,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()});else{if(document.visibilityState!=="visible"){this._debug(t,"visibilityState is no longer visible, skipping recovery");return}await this._recoverAndRefresh()}}else document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,r){let i=r?.redirectTo,n=null,a=null,o=null;this.flowType==="pkce"&&([n,a,o]=await this._getCodeChallengeAndMethod(),i=this._maybeAppendFlowIdToRedirect(i,o));const c=[`provider=${encodeURIComponent(t)}`];if(i&&c.push(`redirect_to=${encodeURIComponent(i)}`),r?.scopes&&c.push(`scopes=${encodeURIComponent(r.scopes)}`),n!=null&&a!=null){const l=new URLSearchParams({code_challenge:`${encodeURIComponent(n)}`,code_challenge_method:`${encodeURIComponent(a)}`});c.push(l.toString())}if(r?.queryParams){const l=new URLSearchParams(r.queryParams);c.push(l.toString())}return r?.skipBrowserRedirect&&c.push(`skip_http_redirect=${r.skipBrowserRedirect}`),{url:`${e}?${c.join("&")}`,flowId:o}}_maybeAppendFlowIdToRedirect(e,t){return!e||!t||!this.experimental.appendPkceFlowIdToRedirects?e??void 0:ma(e,t)}async _getCodeChallengeAndMethod(e=!1){return ga(this.storage,this.storageKey,e,t=>this._debug("#_getCodeChallengeAndMethod()","evicted oldest pending PKCE verifier slot",t))}async _unenroll(e){try{return await this._useSession(async t=>{var r;const{data:i,error:n}=t;return n?this._returnResult({data:null,error:n}):await E(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(r=i?.session)===null||r===void 0?void 0:r.access_token})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _enroll(e){try{return await this._useSession(async t=>{var r,i;const{data:n,error:a}=t;if(a)return this._returnResult({data:null,error:a});const o=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:e.factorType==="totp"?{issuer:e.issuer}:{}),{data:c,error:l}=await E(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:(r=n?.session)===null||r===void 0?void 0:r.access_token});return l?this._returnResult({data:null,error:l}):(e.factorType==="totp"&&c.type==="totp"&&(!((i=c?.totp)===null||i===void 0)&&i.qr_code)&&(c.totp.qr_code=`data:image/svg+xml;utf-8,${c.totp.qr_code}`),this._returnResult({data:c,error:null}))})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _verify(e){const t=async()=>{try{return await this._useSession(async r=>{var i;const{data:n,error:a}=r;if(a)return this._returnResult({data:null,error:a});const o=Object.assign({challenge_id:e.challengeId},"webauthn"in e?{webauthn:Object.assign(Object.assign({},e.webauthn),{credential_response:e.webauthn.type==="create"?Qs(e.webauthn.credential_response):Xs(e.webauthn.credential_response)})}:{code:e.code}),{data:c,error:l}=await E(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:o,headers:this.headers,jwt:(i=n?.session)===null||i===void 0?void 0:i.access_token});return l?this._returnResult({data:null,error:l}):(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+c.expires_in},c)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",c),this._returnResult({data:c,error:l}))})}catch(r){if($(r))return this._returnResult({data:null,error:r});throw r}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challenge(e){const t=async()=>{try{return await this._useSession(async r=>{var i;const{data:n,error:a}=r;if(a)return this._returnResult({data:null,error:a});const o=await E(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:e,headers:this.headers,jwt:(i=n?.session)===null||i===void 0?void 0:i.access_token});if(o.error)return o;const{data:c}=o;if(c.type!=="webauthn")return{data:c,error:null};switch(c.webauthn.type){case"create":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:Js(c.webauthn.credential_options.publicKey)})})}),error:null};case"request":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:Ys(c.webauthn.credential_options.publicKey)})})}),error:null}}})}catch(r){if($(r))return this._returnResult({data:null,error:r});throw r}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challengeAndVerify(e){const{data:t,error:r}=await this._challenge({factorId:e.factorId});return r?this._returnResult({data:null,error:r}):await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){var e;const{data:{user:t},error:r}=await this.getUser();if(r)return{data:null,error:r};const i={all:[],phone:[],totp:[],webauthn:[],recovery_code:[]};for(const n of(e=t?.factors)!==null&&e!==void 0?e:[])i.all.push(n),n.status==="verified"&&n.factor_type in i&&Array.isArray(i[n.factor_type])&&i[n.factor_type].push(n);return{data:i,error:null}}async _getAuthenticatorAssuranceLevel(e){var t,r,i,n;if(e)try{const{payload:h}=ft(e);let p=null;h.aal&&(p=h.aal);let f=p;const{data:{user:v},error:b}=await this.getUser(e);if(b)return this._returnResult({data:null,error:b});((r=(t=v?.factors)===null||t===void 0?void 0:t.filter(S=>S.status==="verified"))!==null&&r!==void 0?r:[]).length>0&&(f="aal2");const w=h.amr||[];return{data:{currentLevel:p,nextLevel:f,currentAuthenticationMethods:w},error:null}}catch(h){if($(h))return this._returnResult({data:null,error:h});throw h}const{data:{session:a},error:o}=await this.getSession();if(o)return this._returnResult({data:null,error:o});if(!a)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const{payload:c}=ft(a.access_token);let l=null;c.aal&&(l=c.aal);let d=l;((n=(i=a.user.factors)===null||i===void 0?void 0:i.filter(h=>h.status==="verified"))!==null&&n!==void 0?n:[]).length>0&&(d="aal2");const m=c.amr||[];return{data:{currentLevel:l,nextLevel:d,currentAuthenticationMethods:m},error:null}}async _getRecoveryCodesStatus(){Fe(this.experimental);try{return await this._useSession(async e=>{var t;const{data:r,error:i}=e;if(i)return this._returnResult({data:null,error:i});const{data:n,error:a}=await E(this.fetch,"GET",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=r?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:n,error:null})})}catch(e){if($(e))return this._returnResult({data:null,error:e});throw e}}async _generateRecoveryCodes(e){Fe(this.experimental);try{return await this._useSession(async t=>{var r;const{data:i,error:n}=t;if(n)return this._returnResult({data:null,error:n});const{data:a,error:o}=await E(this.fetch,"POST",`${this.url}/factors/recovery-codes`,{body:e?.friendlyName?{friendly_name:e.friendlyName}:void 0,headers:this.headers,jwt:(r=i?.session)===null||r===void 0?void 0:r.access_token});return o?this._returnResult({data:null,error:o}):this._returnResult({data:a,error:null})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _verifyRecoveryCode(e){Fe(this.experimental);const t=async()=>{try{return await this._useSession(async r=>{var i;const{data:n,error:a}=r;if(a)return this._returnResult({data:null,error:a});const{data:o,error:c}=await E(this.fetch,"POST",`${this.url}/factors/recovery-codes/verify`,{body:{code:e.code},headers:this.headers,jwt:(i=n?.session)===null||i===void 0?void 0:i.access_token});if(c)return this._returnResult({data:null,error:c});const l=Object.assign({expires_at:Pr(o.expires_in)},o);return await this._saveSession(l),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",l),this._returnResult({data:o,error:null})})}catch(r){if($(r))return this._returnResult({data:null,error:r});throw r}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _regenerateRecoveryCodes(){Fe(this.experimental);try{return await this._useSession(async e=>{var t;const{data:r,error:i}=e;if(i)return this._returnResult({data:null,error:i});const{data:n,error:a}=await E(this.fetch,"POST",`${this.url}/factors/recovery-codes/regenerate`,{headers:this.headers,jwt:(t=r?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:n,error:null})})}catch(e){if($(e))return this._returnResult({data:null,error:e});throw e}}async _unenrollRecoveryCodes(){Fe(this.experimental);try{return await this._useSession(async e=>{var t;const{data:r,error:i}=e;if(i)return this._returnResult({data:null,error:i});const{data:n,error:a}=await E(this.fetch,"DELETE",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=r?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:n,error:null})})}catch(e){if($(e))return this._returnResult({data:null,error:e});throw e}}async _getAuthorizationDetails(e){try{return await this._useSession(async t=>{const{data:{session:r},error:i}=t;return i?this._returnResult({data:null,error:i}):r?await E(this.fetch,"GET",`${this.url}/oauth/authorizations/${e}`,{headers:this.headers,jwt:r.access_token,xform:n=>({data:n,error:null})}):this._returnResult({data:null,error:new D})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _approveAuthorization(e,t){try{return await this._useSession(async r=>{const{data:{session:i},error:n}=r;if(n)return this._returnResult({data:null,error:n});if(!i)return this._returnResult({data:null,error:new D});const a=await E(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:i.access_token,body:{action:"approve"},xform:o=>({data:o,error:null})});return a.data&&a.data.redirect_url&&B()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(r){if($(r))return this._returnResult({data:null,error:r});throw r}}async _denyAuthorization(e,t){try{return await this._useSession(async r=>{const{data:{session:i},error:n}=r;if(n)return this._returnResult({data:null,error:n});if(!i)return this._returnResult({data:null,error:new D});const a=await E(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:i.access_token,body:{action:"deny"},xform:o=>({data:o,error:null})});return a.data&&a.data.redirect_url&&B()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(r){if($(r))return this._returnResult({data:null,error:r});throw r}}async _listOAuthGrants(){try{return await this._useSession(async e=>{const{data:{session:t},error:r}=e;return r?this._returnResult({data:null,error:r}):t?await E(this.fetch,"GET",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:t.access_token,xform:i=>({data:i,error:null})}):this._returnResult({data:null,error:new D})})}catch(e){if($(e))return this._returnResult({data:null,error:e});throw e}}async _revokeOAuthGrant(e){try{return await this._useSession(async t=>{const{data:{session:r},error:i}=t;return i?this._returnResult({data:null,error:i}):r?(await E(this.fetch,"DELETE",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:r.access_token,query:{client_id:e.clientId},noResolveJson:!0}),{data:{},error:null}):this._returnResult({data:null,error:new D})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async fetchJwk(e,t={keys:[]}){let r=t.keys.find(o=>o.kid===e);if(r)return r;const i=Date.now();if(r=this.jwks.keys.find(o=>o.kid===e),r&&this.jwks_cached_at+Gn>i)return r;const{data:n,error:a}=await E(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(a)throw a;return!n.keys||n.keys.length===0||(this.jwks=n,this.jwks_cached_at=i,r=n.keys.find(o=>o.kid===e),!r)?null:r}async getClaims(e,t={}){try{let r=e;if(!r){const{data:h,error:p}=await this.getSession();if(p||!h.session)return this._returnResult({data:null,error:p});r=h.session.access_token}const{header:i,payload:n,signature:a,raw:{header:o,payload:c}}=ft(r);if(!t?.allowExpired)try{ba(n.exp)}catch(h){throw new Tt(h instanceof Error?h.message:"JWT validation failed")}const l=!i.alg||i.alg.startsWith("HS")||!i.kid||!("crypto"in globalThis&&"subtle"in globalThis.crypto)?null:await this.fetchJwk(i.kid,t?.keys?{keys:t.keys}:t?.jwks);if(!l){const{error:h}=await this.getUser(r);if(h)throw h;return{data:{claims:n,header:i,signature:a},error:null}}const d=wa(i.alg),u=await crypto.subtle.importKey("jwk",l,d,!0,["verify"]);if(!await crypto.subtle.verify(d,u,a,sa(`${o}.${c}`)))throw new Tt("Invalid JWT signature");return{data:{claims:n,header:i,signature:a},error:null}}catch(r){if($(r))return this._returnResult({data:null,error:r});throw r}}async signInWithPasskey(e){var t,r,i,n;try{if(!Ot())return this._returnResult({data:null,error:new J("Browser does not support WebAuthn",null)});const{data:a,error:o}=await this._startPasskeyAuthentication({options:{captchaToken:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}});if(o||!a)return this._returnResult({data:null,error:o});const c=Ys(a.options),l=(i=(r=e?.options)===null||r===void 0?void 0:r.signal)!==null&&i!==void 0?i:ss.createNewAbortSignal(),{data:d,error:u}=await Br({publicKey:c,signal:l,mediation:(n=e?.options)===null||n===void 0?void 0:n.mediation});if(u||!d)return this._returnResult({data:null,error:u??new J("WebAuthn ceremony failed",null)});const m=Xs(d);return this._verifyPasskeyAuthentication({challengeId:a.challenge_id,credential:m})}catch(a){if($(a))return this._returnResult({data:null,error:a});throw a}}async registerPasskey(e){var t,r;try{if(!Ot())return this._returnResult({data:null,error:new J("Browser does not support WebAuthn",null)});const{data:i,error:n}=await this._startPasskeyRegistration();if(n||!i)return this._returnResult({data:null,error:n});const a=Js(i.options),o=(r=(t=e?.options)===null||t===void 0?void 0:t.signal)!==null&&r!==void 0?r:ss.createNewAbortSignal(),{data:c,error:l}=await Mr({publicKey:a,signal:o});if(l||!c)return this._returnResult({data:null,error:l??new J("WebAuthn ceremony failed",null)});const d=Qs(c);return this._verifyPasskeyRegistration({challengeId:i.challenge_id,credential:d})}catch(i){if($(i))return this._returnResult({data:null,error:i});throw i}}async _startPasskeyRegistration(){try{return await this._useSession(async e=>{const{data:{session:t},error:r}=e;if(r)return this._returnResult({data:null,error:r});if(!t)return this._returnResult({data:null,error:new D});const{data:i,error:n}=await E(this.fetch,"POST",`${this.url}/passkeys/registration/options`,{headers:this.headers,jwt:t.access_token,body:{}});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})})}catch(e){if($(e))return this._returnResult({data:null,error:e});throw e}}async _verifyPasskeyRegistration(e){try{return await this._useSession(async t=>{const{data:{session:r},error:i}=t;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new D});const{data:n,error:a}=await E(this.fetch,"POST",`${this.url}/passkeys/registration/verify`,{headers:this.headers,jwt:r.access_token,body:{challenge_id:e.challengeId,credential:e.credential}});return a?this._returnResult({data:null,error:a}):this._returnResult({data:n,error:null})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _startPasskeyAuthentication(e){var t;try{const{data:r,error:i}=await E(this.fetch,"POST",`${this.url}/passkeys/authentication/options`,{headers:this.headers,body:{gotrue_meta_security:{captcha_token:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}}});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})}catch(r){if($(r))return this._returnResult({data:null,error:r});throw r}}async _verifyPasskeyAuthentication(e){try{const{data:t,error:r}=await E(this.fetch,"POST",`${this.url}/passkeys/authentication/verify`,{headers:this.headers,body:{challenge_id:e.challengeId,credential:e.credential},xform:K});return r?this._returnResult({data:null,error:r}):(t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers("SIGNED_IN",t.session)),this._returnResult({data:t,error:null}))}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _listPasskeys(){try{return await this._useSession(async e=>{const{data:{session:t},error:r}=e;if(r)return this._returnResult({data:null,error:r});if(!t)return this._returnResult({data:null,error:new D});const{data:i,error:n}=await E(this.fetch,"GET",`${this.url}/passkeys`,{headers:this.headers,jwt:t.access_token,xform:a=>({data:a,error:null})});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})})}catch(e){if($(e))return this._returnResult({data:null,error:e});throw e}}async _updatePasskey(e){try{return await this._useSession(async t=>{const{data:{session:r},error:i}=t;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new D});const{data:n,error:a}=await E(this.fetch,"PATCH",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:r.access_token,body:{friendly_name:e.friendlyName}});return a?this._returnResult({data:null,error:a}):this._returnResult({data:n,error:null})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}async _deletePasskey(e){try{return await this._useSession(async t=>{const{data:{session:r},error:i}=t;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new D});const{error:n}=await E(this.fetch,"DELETE",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:r.access_token,noResolveJson:!0});return n?this._returnResult({data:null,error:n}):this._returnResult({data:null,error:null})})}catch(t){if($(t))return this._returnResult({data:null,error:t});throw t}}}st.nextInstanceID={};const Ha=st,Wa="2.120.0";function rt(s){"@babel/helpers - typeof";return rt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},rt(s)}function za(s,e){if(rt(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var r=t.call(s,e);if(rt(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function Ka(s){var e=za(s,"string");return rt(e)=="symbol"?e:e+""}function Va(s,e,t){return(e=Ka(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function er(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(s);e&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(s,i).enumerable})),t.push.apply(t,r)}return t}function P(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?er(Object(t),!0).forEach(function(r){Va(s,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):er(Object(t)).forEach(function(r){Object.defineProperty(s,r,Object.getOwnPropertyDescriptor(t,r))})}return s}function Ee(s){return typeof s=="string"&&s.length>0?s:void 0}function Ga(s){return typeof s.EdgeRuntime=="object"&&s.EdgeRuntime!==null?{platform:"edge-runtime",platformVersion:Ee(s.SUPABASE_VERSION)}:typeof s.Netlify<"u"?{platform:"netlify-edge"}:{}}function Ja(s){var e;const t=s==null||(e=s.match(/\bElectron\/([\w.-]+)/))===null||e===void 0?void 0:e[1];return t?{framework:"electron",frameworkVersion:t}:{}}function Ya(s=globalThis){var e,t,r,i,n;const a=Ee((e=s.navigator)===null||e===void 0?void 0:e.userAgent);if(a==="Cloudflare-Workers")return{platform:"cloudflare-workers"};if(typeof s.Deno<"u"){var o;return P(P({},Ga(s)),{},{runtime:"deno",runtimeVersion:Ee((o=s.Deno.version)===null||o===void 0?void 0:o.deno)})}if(typeof s.Bun<"u")return{runtime:"bun",runtimeVersion:Ee(s.Bun.version)};if(typeof s.EdgeRuntime=="string")return{platform:"vercel-edge-runtime"};if(((t=s.navigator)===null||t===void 0?void 0:t.product)==="ReactNative")return{framework:"react-native"};if(typeof s.document<"u"||typeof s.WorkerGlobalScope<"u")return P({platform:"browser"},Ja(a));const c=(r=s.process)===null||r===void 0?void 0:r.versions,l=Ee(c?.electron);return P({runtime:"node",runtimeVersion:(i=Ee((n=s.process)===null||n===void 0?void 0:n.version))===null||i===void 0?void 0:i.replace(/^v/,"")},l?{framework:"electron",frameworkVersion:l}:{})}function Qa(s){return[["platform",s.platform],["platform-version",s.platformVersion],["runtime",s.runtime],["runtime-version",s.runtimeVersion],["framework",s.framework],["framework-version",s.frameworkVersion]].filter(([,e])=>e).map(([e,t])=>`${e}=${t}`)}const hs="X-Client-Info",Xa={[hs]:[`supabase-js/${Wa}`,...Qa(Ya())].join("; ")},Za={headers:Xa},eo={schema:"public"},to={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},so={},ro={enabled:!1,respectSamplingDecision:!0};function io(s){if(!s||typeof s!="string")return null;const e=s.split("-");if(e.length!==4)return null;const[t,r,i,n]=e;if(t.length!==2||r.length!==32||i.length!==16||n.length!==2)return null;const a=/^[0-9a-f]+$/i;return!a.test(t)||!a.test(r)||!a.test(i)||!a.test(n)||r==="00000000000000000000000000000000"||i==="0000000000000000"?null:{version:t,traceId:r,parentId:i,traceFlags:n,isSampled:(parseInt(n,16)&1)===1}}function no(s,e){if(!s||!e||e.length===0)return!1;let t;if(s instanceof URL)t=s;else try{t=new URL(s)}catch{return!1}for(const r of e)try{if(typeof r=="string"){if(ao(t.hostname,r))return!0}else if(r instanceof RegExp){if(r.test(t.hostname))return!0}else if(typeof r=="function"&&r(t))return!0}catch{continue}return!1}function ao(s,e){if(e===s)return!0;if(e.startsWith("*.")){const t=e.slice(2);if(s.endsWith(t)&&(s===t||s.endsWith("."+t)))return!0}return!1}function oo(s){const e=[];try{const t=new URL(s);e.push(t.hostname)}catch{}return e.push("*.supabase.co","*.supabase.in"),e.push("localhost","127.0.0.1","[::1]"),e}const Fr=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),lo=()=>Headers,Hr=s=>s.startsWith("sb_publishable_")||s.startsWith("sb_secret_"),co="sb_temp_",tr=new Set,uo=s=>{var e,t;if(!s.startsWith("sb_")||Hr(s)||s.startsWith(co))return;const r=(e=(t=s.match(/^sb_[a-zA-Z0-9]+_/))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:"unknown";tr.has(r)||(tr.add(r),console.warn("@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type."))},Mt=(s,e,t,r,i,n)=>{const a=Fr(r),o=lo(),c=i?.enabled===!0,l=i?.respectSamplingDecision!==!1,d=c?oo(e):null,u=!(n?.omitApiKeyAsBearer&&Hr(s));return async(m,h)=>{const p=await t();let f=new o(h?.headers);if(f.has("apikey")||f.set("apikey",s),!f.has("Authorization")){const v=p??(u?s:null);v&&f.set("Authorization",`Bearer ${v}`)}if(d){const v=ho(m,d,l);v&&(v.traceparent&&!f.has("traceparent")&&f.set("traceparent",v.traceparent),v.tracestate&&!f.has("tracestate")&&f.set("tracestate",v.tracestate),v.baggage&&!f.has("baggage")&&f.set("baggage",v.baggage))}return a(m,P(P({},h),{},{headers:f}))}};let sr=!1,rr=!1;function ho(s,e,t){const r=ni();if(!r)return sr||(sr=!0,console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")),null;if(!no(typeof s=="string"||s instanceof URL?s:s.url,e))return null;const i=r();if(!i||!i.traceparent){var n;if(!(i==null||(n=i.carrierKeys)===null||n===void 0)&&n.length&&!rr){rr=!0;const a=i.carrierKeys.includes("sentry-trace")?" Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it.":" Configure your tracing SDK to emit W3C trace context on outgoing requests.";console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${i.carrierKeys.join(", ")}] and no W3C traceparent header, so trace headers will not be attached.`+a)}return null}if(t){const a=io(i.traceparent);if(a&&!a.isSampled)return{traceparent:i.traceparent}}return i}function ir(s){return typeof s=="boolean"?{enabled:s}:s}function po(s){return s.endsWith("/")?s:s+"/"}let nr=!1;function fo(s){nr||typeof s!="object"||s===null||!("schema"in s)||s.schema===void 0||(nr=!0,console.warn(`@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`))}const Bt=s=>s.toLowerCase()===hs.toLowerCase(),mo=new Set(["platform","platform-version","platform-architecture","runtime","runtime-version","framework","framework-version","features"]);function go(s){return s.replace(/[^\x20-\x7e]|[;%]/gu,e=>Array.from(new TextEncoder().encode(e),t=>"%"+t.toString(16).toUpperCase().padStart(2,"0")).join(""))}function vo(s){const e=new Set;for(const t of s.split(";").slice(1)){const r=t.split("=")[0].trim().toLowerCase();r&&e.add(r)}return e}function yo(s,e,t){var r,i;const n=Object.entries(t);if(n.length===0)return s;const a=Object.keys(e??{}).reverse().find(Bt),o=Object.keys(s).reverse().find(Bt);let c=String((r=(i=a!==void 0?e?.[a]:void 0)!==null&&i!==void 0?i:o!==void 0?s[o]:void 0)!==null&&r!==void 0?r:"");const l=vo(c);for(const[u,m]of n){if(!/^[A-Za-z0-9_-]+$/.test(u))throw new Error(`Invalid global.clientInfo key "${u}": expected only letters, numbers, underscores or hyphens.`);if(mo.has(u.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${u}": this parameter is reserved by the SDK.`);if(l.has(u.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${u}": the X-Client-Info header already has this parameter.`);if(typeof m!="string"||m.trim()==="")throw new Error(`Invalid global.clientInfo value for "${u}": must be a non-empty string.`);l.add(u.toLowerCase()),c+=`; ${u}=${go(m.trim())}`}const d={};for(const[u,m]of Object.entries(s))Bt(u)||(d[u]=m);return d[hs]=c,d}function bo(s,e){var t,r,i,n,a,o,c;const{db:l,auth:d,realtime:u,global:m}=s,{db:h,auth:p,realtime:f,global:v}=e,b=ir(s.tracePropagation),y=ir(e.tracePropagation),w={db:P(P({},h),l),auth:P(P({},p),d),realtime:P(P({},f),u),storage:{},global:P(P(P({},v),m),{},{headers:yo(P(P({},(t=v?.headers)!==null&&t!==void 0?t:{}),(r=m?.headers)!==null&&r!==void 0?r:{}),m?.headers,(i=m?.clientInfo)!==null&&i!==void 0?i:{})}),tracePropagation:{enabled:(n=(a=b?.enabled)!==null&&a!==void 0?a:y?.enabled)!==null&&n!==void 0?n:!1,respectSamplingDecision:(o=(c=b?.respectSamplingDecision)!==null&&c!==void 0?c:y?.respectSamplingDecision)!==null&&o!==void 0?o:!0},accessToken:async()=>""};return s.accessToken?w.accessToken=s.accessToken:delete w.accessToken,w}function wo(s){const e=s?.trim();if(!e)throw new Error("supabaseUrl is required.");if(!e.match(/^https?:\/\//i))throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");try{return new URL(po(e))}catch{throw Error("Invalid supabaseUrl: Provided URL is malformed.")}}var _o=class extends Ha{constructor(s){super(s)}},ko=class{constructor(s,e,t){var r,i;this.supabaseUrl=s,this.supabaseKey=e;const n=wo(s);if(!e)throw new Error("supabaseKey is required.");uo(e),fo(t),this.realtimeUrl=new URL("realtime/v1",n),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace("http","ws"),this.authUrl=new URL("auth/v1",n),this.storageUrl=new URL("storage/v1",n),this.functionsUrl=new URL("functions/v1",n);const a=`sb-${n.hostname.split(".")[0]}-auth-token`,o={db:eo,realtime:so,auth:P(P({},to),{},{storageKey:a}),global:Za,tracePropagation:ro},c=bo(t??{},o);if(this.settings=c,this.storageKey=(r=c.auth.storageKey)!==null&&r!==void 0?r:"",this.headers=(i=c.global.headers)!==null&&i!==void 0?i:{},c.accessToken)this.accessToken=c.accessToken,this.auth=new Proxy({},{get:(d,u)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(u)} is not possible`)}});else{var l;this.auth=this._initSupabaseAuthClient((l=c.auth)!==null&&l!==void 0?l:{},this.headers,c.global.fetch)}this.fetch=Mt(e,s,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation),this.functionsFetch=Mt(e,s,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation,{omitApiKeyAsBearer:!0}),this.realtime=this._initRealtimeClient(P({headers:this.headers,accessToken:this._getAccessToken.bind(this),fetch:this.fetch},c.realtime)),this.accessToken&&Promise.resolve(this.accessToken()).then(d=>this.realtime.setAuth(d)).catch(d=>console.warn("Failed to set initial Realtime auth token:",d)),this.rest=new wi(new URL("rest/v1",n).href,{headers:this.headers,schema:c.db.schema,fetch:Fr(c.global.fetch),wrapFetch:d=>Mt(e,s,this._getSessionToken.bind(this),d,c.tracePropagation),timeout:c.db.timeout,urlLengthLimit:c.db.urlLengthLimit,retry:c.db.retry}),this.storage=new Bn(this.storageUrl.href,this.headers,this.fetch,t?.storage),c.accessToken||this._listenForAuthEvents()}get functions(){return new ci(this.functionsUrl.href,{headers:this.headers,customFetch:this.functionsFetch})}from(s,e){return this.rest.from(s,e)}schema(s){return this.rest.schema(s)}getOpenApiSpec(){return this.rest.getOpenApiSpec()}rpc(s,e={},t={head:!1,get:!1,count:void 0}){return this.rest.rpc(s,e,t)}channel(s,e={config:{}}){return this.realtime.channel(s,e)}getChannels(){return this.realtime.getChannels()}removeChannel(s){return this.realtime.removeChannel(s)}removeAllChannels(){return this.realtime.removeAllChannels()}async _getSessionToken(){var s=this,e,t;if(s.accessToken)return await s.accessToken();const{data:r}=await s.auth.getSession();return(e=(t=r.session)===null||t===void 0?void 0:t.access_token)!==null&&e!==void 0?e:null}async _getAccessToken(){var s=this,e;return(e=await s._getSessionToken())!==null&&e!==void 0?e:s.supabaseKey}_initSupabaseAuthClient({autoRefreshToken:s,persistSession:e,detectSessionInUrl:t,storage:r,userStorage:i,storageKey:n,flowType:a,lock:o,debug:c,throwOnError:l,experimental:d,lockAcquireTimeout:u,skipAutoInitialize:m},h,p){const f={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new _o({url:this.authUrl.href,headers:P(P({},f),h),storageKey:n,autoRefreshToken:s,persistSession:e,detectSessionInUrl:t,storage:r,userStorage:i,flowType:a,lock:o,debug:c,throwOnError:l,experimental:d,fetch:p,lockAcquireTimeout:u,skipAutoInitialize:m,hasCustomAuthorizationHeader:Object.keys(this.headers).some(v=>v.toLowerCase()==="authorization")})}_initRealtimeClient(s){return new dn(this.realtimeUrl.href,P(P({},s),{},{params:P(P({},{apikey:this.supabaseKey}),s?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((s,e)=>{this._handleTokenChanged(s,"CLIENT",e?.access_token)})}_handleTokenChanged(s,e,t){(s==="TOKEN_REFRESHED"||s==="SIGNED_IN"||s==="INITIAL_SESSION")&&this.changedAccessToken!==t?(this.changedAccessToken=t,this.realtime.setAuth(t)):s==="SIGNED_OUT"&&(this.realtime.setAuth(),e=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}};const So=(s,e,t)=>new ko(s,e,t);function $o(){if(typeof window<"u"||globalThis.Deno!==void 0)return!1;const s=globalThis.process;if(!s)return!1;const e=s.version;if(e==null)return!1;const t=e.match(/^v(\d+)\./);return t?parseInt(t[1],10)<=20:!1}$o()&&console.warn("⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715");const Eo="https://wrfqqbksykeqsmexlreu.supabase.co",xo="sb_publishable_Qdvvyhek-iHoazDX_Li70w_KSagT6gN",_=So(Eo,xo,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0}}),To="arabic_room_cache_v1",Le="lessons";function Wr(){return new Promise((s,e)=>{const t=indexedDB.open(To,1);t.onupgradeneeded=()=>{const r=t.result;r.objectStoreNames.contains(Le)||r.createObjectStore(Le,{keyPath:"key"})},t.onsuccess=()=>s(t.result),t.onerror=()=>e(t.error)})}async function Ao(s,e){try{const t=await Wr();return await new Promise(r=>{const n=t.transaction(Le,"readonly").objectStore(Le).get(`lesson:${s}`);n.onsuccess=()=>{const a=n.result;r(a&&a.version===e?a.bundle:null)},n.onerror=()=>r(null)})}catch{return null}}async function Ro(s){try{const e=await Wr();await new Promise(t=>{const r=e.transaction(Le,"readwrite"),i={key:`lesson:${s.lesson.id}`,version:s.lesson.content_version,savedAt:Date.now(),bundle:s};r.objectStore(Le).put(i),r.oncomplete=()=>t(),r.onerror=()=>t()})}catch{}}const zr="arabic_room_lesson_progress_v1";function ps(){try{const s=localStorage.getItem(zr);return s?JSON.parse(s):{}}catch{return{}}}async function Kr(){const[s,e,t,r,i]=await Promise.all([_.from("levels").select("*").order("sort").order("number"),_.from("modules").select("*").order("sort").order("number"),_.from("chapters").select("*").order("sort").order("number"),_.from("lessons").select("*").order("sort").order("number"),_.from("characters").select("*").order("id")]);if(s.error)throw s.error;return{levels:s.data??[],modules:e.data??[],chapters:t.data??[],lessons:r.data??[],characters:i.data??[]}}async function Vr(s,e=!1){if(!e){const f=await Ao(s.id,s.content_version);if(f)return f}const[t,r,i,n,a,o]=await Promise.all([_.from("lesson_sections").select("*").eq("lesson_id",s.id).order("sort"),_.from("dialog_lines").select("*").eq("lesson_id",s.id).order("sort"),_.from("lesson_words").select("is_new, context_note, sort, words(*)").eq("lesson_id",s.id).order("sort"),_.from("grammar_blocks").select("*").eq("lesson_id",s.id).order("sort"),_.from("exercises").select("*").eq("lesson_id",s.id).order("sort"),_.from("content_source_links").select("source_id, islamic_sources(*)").eq("lesson_id",s.id)]),c=i.data??[],l=c.map(f=>f.words?.id).filter(f=>typeof f=="number");let d=new Map;if(l.length>0){const f=await _.from("word_examples").select("*").in("word_id",l).order("sort");for(const v of f.data??[]){const b=d.get(v.word_id)??[];b.push(v),d.set(v.word_id,b)}}const u=c.filter(f=>f.words!==null).map(f=>({...f.words,is_new:f.is_new,context_note:f.context_note,examples:d.get(f.words.id)??[]})),m=o.data??[],h=new Map;for(const f of m)f.islamic_sources&&h.set(f.islamic_sources.id,f.islamic_sources);const p={lesson:s,sections:t.data??[],lines:r.data??[],words:u,grammar:n.data??[],exercises:a.data??[],sources:[...h.values()]};return await Ro(p),p}async function Oo(s,e,t,r){const i=ps(),n=i[e],a={best_score:Math.max(n?.best_score??0,t),golden:!!(n?.golden||t>=90),attempts:(n?.attempts??0)+1,updated_at:new Date().toISOString()};i[e]=a;try{localStorage.setItem(zr,JSON.stringify(i))}catch{}return s&&await _.from("lesson_progress").upsert({student_id:s,lesson_id:e,progress_pct:a.golden?100:Math.max(60,a.best_score),best_score:a.best_score,golden:a.golden,attempts:a.attempts,last_mistakes:r,completed_at:t>=70?new Date().toISOString():null,updated_at:new Date().toISOString()}),a}const Co=/[\u064B-\u065F\u0670\u0640]/g,Lo=/([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;function Gr(s){return(s||"").replace(Co,"")}function j(s,e="full"){return s?e==="plain"?Gr(s):e==="endings"?s.replace(Lo,""):s:""}function _e(s){return Gr(s).replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g," ").replace(/\s+/g," ").trim()}function Io(s){return String(s).replace(/\d/g,e=>"٠١٢٣٤٥٦٧٨٩"[Number(e)]||e)}class Po{current=null;stopTimer=null;sequenceToken=0;studioRate=1;fallbackTtsRate=.9;stop(){this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.current&&(this.current.pause(),this.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel()}async speakArabic(e,t="m",r,i=!0){this.stop();const n=this.sequenceToken;return this.playSingleInternal(e,t,r,n,i)}playSingleInternal(e,t,r,i,n=!0){return i!==this.sequenceToken?Promise.resolve():r?new Promise(a=>{const o=new Audio(r);o.playbackRate=this.studioRate,this.current=o,o.onended=()=>a(),o.onerror=()=>{n?this.speakWithBrowserTts(e,t).then(a):a()},o.play().catch(()=>{n?this.speakWithBrowserTts(e,t).then(a):a()})}):n?this.speakWithBrowserTts(e,t):Promise.resolve()}speakWithBrowserTts(e,t){return!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(r=>{window.speechSynthesis.cancel();const i=e.replace(/___/g," ").trim(),n=new SpeechSynthesisUtterance(i);n.lang="ar-SA",n.rate=this.fallbackTtsRate,n.pitch=t==="f"?1.08:.98;const o=window.speechSynthesis.getVoices().filter(c=>c.lang.toLowerCase().startsWith("ar"));o.length>0&&(n.voice=o[0]),n.onend=()=>r(),n.onerror=()=>r(),window.speechSynthesis.speak(n)})}async playDialogSequence(e,t){this.stop();const r=this.sequenceToken;for(const i of e){if(r!==this.sequenceToken||(t(i.id),await this.playSingleInternal(i.ar_vocalized,i.voice,i.audio_url,r,!0),r!==this.sequenceToken))break;await new Promise(n=>window.setTimeout(n,300))}r===this.sequenceToken&&t(null)}}const C=new Po;function g(s){return String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]||e)}function jo(s){return g(s).replace(/\\n/g,`
`).split(/\n{2,}/).map(e=>`<p>${e.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br/>")}</p>`).join("")}function fs(s){return s?{noun:"сущ.",verb:"глагол",adj:"прил.",pronoun:"мест.",preposition:"предлог",particle:"частица",numeral:"числ.",phrase:"выражение",letter:"буква"}[s]||s:""}const No='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',qo='<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',q='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',Uo=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],Do=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function Ft(s){const e=[...s];for(let t=e.length-1;t>0;t--){const r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}function He(s){return/[\u0600-\u06FF]/.test(s)}const Mo={ar2ru:"Словарь: арабский → русский",ru2ar:"Словарь: русский → арабский",listen_pick:"Аудирование",build_sentence:"Сборка предложения",fill_blank:"Восстановление пропуска",compose_sentence:"Составление фразы по ситуации",matching:"Установление соответствий",grammar_choice:"Грамматика",dialog_comprehension:"Понимание диалога",reading_comprehension:"Понимание текста",translate_sentence:"Перевод предложения",writing_prompt:"Письменная практика",letter_forms:"Формы букв",harakat_drill:"Огласовки (харакаты)",syllable_reading:"Чтение по слогам",dictation:"Аудиодиктант",pronunciation_repeat:"Произношение и речь"};class Lt{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;tilesPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,t){const r=t.exercises;if(!r.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(r[0],t.finalCheckMode);const i=()=>{if(this.index>=r.length){this.renderSummary(e,r.length,t,()=>{this.mount(e,t)});return}const n=r[this.index],a=Math.round(this.index/r.length*100),o=t.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${o?"⭐ Проверка без подсказок":g(Mo[n.type]||n.type)}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} из ${r.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${a}%"></i></div>

          <h3 class="ex-prompt">${g(n.prompt_ru)}</h3>

          ${this.renderPromptStimulus(n,t)}
          ${this.renderInteractiveArea(n,t)}
          ${this.renderFeedbackAndActions(n,t,r.length)}
        </div>
      `,this.bindEvents(e,n,t,i)};i()}prepareQuestion(e,t){this.answered=null,this.lastExpected="",this.selectedOption=null,this.tilesPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const r=e.payload;if(e.type==="build_sentence"||e.type==="compose_sentence"){const i=r.target_tokens||[],n=r.distractors||[];this.tilesPool=Ft([...i,...n])}else if(e.type==="dictation"){const i=r.tiles||[];this.tilesPool=t?[]:Ft(i)}else if(e.type==="matching"){const i=r.pairs||[];this.matchRightPool=Ft(i.map(n=>n.right))}if(e.type==="listen_pick"||e.type==="dictation"){const i=String(r.tts_text||e.prompt_ar||"");(i||e.audio_url)&&window.setTimeout(()=>{C.speakArabic(i,"m",e.audio_url)},220)}}renderPromptStimulus(e,t){const r=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const i=String(r.tts_text||e.prompt_ar||"");return`
        <div class="listen-box">
          <button type="button" class="btn gold" data-play-stimulus="${g(i)}">
            ${q} <span>Прослушать запись</span>
          </button>
        </div>
      `}if(e.type==="reading_comprehension"&&e.prompt_ar){const i=!t.finalCheckMode&&r.passage_ru?String(r.passage_ru):"";return`
        <div class="reading-passage">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="small muted" style="font-weight:700">Текст для чтения</span>
            ${e.audio_url?`<button type="button" class="btn outline sm" data-play-stimulus="${g(e.prompt_ar)}">${q} <span>Прослушать текст</span></button>`:""}
          </div>
          <div class="ar" style="font-size:24px">${g(j(e.prompt_ar,t.harakatMode))}</div>
          ${i?`<div class="small muted" style="margin-top:8px">${g(i)}</div>`:""}
        </div>
      `}if(e.prompt_ar){const i=!!e.audio_url||!e.prompt_ar.includes("___")&&!e.prompt_ar.includes("...");return`
        <div class="stimulus-ar">
          <span class="ar">${g(j(e.prompt_ar,t.harakatMode))}</span>
          ${i?`<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${g(e.prompt_ar)}">
                   ${q}
                 </button>`:""}
        </div>
      `}return""}renderInteractiveArea(e,t){const r=e.payload,i=this.answered!==null;if(Array.isArray(r.options)){const n=r.options,a=Number(r.correct??0);return`
        <div class="options-grid">
          ${n.map((o,c)=>{let l="opt-btn";this.selectedOption===c&&(l+=" selected"),i&&!t.finalCheckMode&&(c===a?l+=" correct":c===this.selectedOption&&(l+=" wrong"));const d=He(o)?`<span class="ar" style="font-size:22px">${g(j(o,t.harakatMode))}</span>`:g(o);return`<button type="button" class="${l}" data-opt="${c}" ${i?"disabled":""}>${d}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((n,a)=>`<button type="button" class="word-tile active" data-unpick="${a}" ${i?"disabled":""}>${g(j(this.tilesPool[n],t.harakatMode))}</button>`).join(""):'<span class="small muted" dir="ltr">Нажимайте на слова ниже в правильном порядке…</span>'}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((n,a)=>{const o=this.builtIndices.includes(a);return`<button type="button" class="word-tile ${o?"used":""}" data-pick-tile="${a}" ${o||i?"disabled":""}>${g(j(n,t.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const n=r.pairs||[],a=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${n.map((o,c)=>{const l=this.matchedPairs.has(c);return`
                  <button type="button" class="match-item ${this.matchLeftPick===c?"active":""} ${l?"matched":""}" data-match-left="${c}" ${i?"disabled":""}>
                    ${He(o.left)?`<span class="ar" style="font-size:21px">${g(o.left)}</span>`:g(o.left)}
                    ${l?`<span class="match-tag">#${c+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((o,c)=>{let l=null;for(const[d,u]of this.matchedPairs.entries())u===c&&(l=d+1);return`
                  <button type="button" class="match-item ${a.has(c)?"matched":""}" data-match-right="${c}" ${i?"disabled":""}>
                    ${l?`<span class="match-tag">#${l}</span>`:""}
                    ${He(o)?`<span class="ar" style="font-size:21px">${g(o)}</span>`:g(o)}
                  </button>
                `}).join("")}
          </div>
        </div>
      `}if(e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"){const n=!t.finalCheckMode&&Array.isArray(r.hint_words)?r.hint_words:[];return`
        <div class="writing-area">
          <textarea
            id="ar-input"
            class="ar ar-textarea"
            dir="rtl"
            rows="2"
            placeholder="اُكْتُبْ هُنا..."
            ${i?"disabled":""}
          >${g(this.textAnswer)}</textarea>

          ${e.type==="dictation"&&this.tilesPool.length?`<div class="small muted" style="margin-top:10px">Слоги для сборки слова:</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${this.tilesPool.map(a=>`<button type="button" class="word-tile" data-insert-syllable="${g(a)}" ${i?"disabled":""}><span class="ar">${g(a)}</span></button>`).join("")}
                 </div>`:""}

          ${n.length?`<div class="small muted" style="margin-top:10px">Опорные слова (нажмите для вставки):</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${n.map(a=>`<button type="button" class="word-tile" data-insert-word="${g(a.trim())}" ${i?"disabled":""}><span class="ar">${g(a.trim())}</span></button>`).join("")}
                 </div>`:""}

          <details id="ar-kbd-details" style="margin-top:10px" ${this.keyboardOpen?"open":""}>
            <summary class="small muted" style="cursor:pointer;user-select:none">Экранная арабская клавиатура</summary>
            <div class="ar-kbd" dir="rtl">
              ${Uo.map(a=>`<button type="button" class="kbd-key ar" data-kbd="${a}" ${i?"disabled":""}>${a}</button>`).join("")}
              ${Do.map(a=>`<button type="button" class="kbd-key ar" title="${g(a.title)}" data-kbd="${a.char}" ${i?"disabled":""}>${a.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${i?"disabled":""}>Пробел</button>
              <button type="button" class="kbd-key" title="Удалить символ" data-kbd="BACK" ${i?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" title="Очистить поле" data-kbd="CLEAR" ${i?"disabled":""}>Очистить</button>
            </div>
          </details>
        </div>
      `}if(e.type==="pronunciation_repeat"){const n=String(r.target_ru||"");return`
        <div class="speak-box">
          ${n?`<p class="muted small" style="margin:0 0 12px">Транскрипция: <b>${g(n)}</b></p>`:""}
          <div class="row" style="justify-content:center">
            <button type="button" class="btn outline" id="rec-toggle">🎙 Записать свой голос</button>
          </div>
          ${this.recordedAudioUrl?`<div style="margin-top:12px"><audio controls src="${g(this.recordedAudioUrl)}" style="width:100%;max-width:340px"></audio></div>`:'<p class="small muted" style="margin:10px 0 0">Послушайте образец, повторите вслух 2–3 раза и нажмите «Проверить».</p>'}
        </div>
      `}return""}renderFeedbackAndActions(e,t,r){const i=this.canSubmitCurrent(e);return this.answered===null?`
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-submit" style="width:100%" ${i?"":"disabled"}>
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
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">Правильный ответ: <b class="${He(this.lastExpected)?"ar":""}">${g(this.lastExpected)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${g(e.explanation)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${this.index+1<r?"Дальше →":"Показать итог"}
        </button>
      </div>
    `}canSubmitCurrent(e){const t=e.payload;if(Array.isArray(t.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const r=t.pairs||[];return this.matchedPairs.size===r.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const t=e.payload;let r=!1,i="",n="";if(Array.isArray(t.options)){const a=t.options,o=Number(t.correct??0);i=this.selectedOption!==null?a[this.selectedOption]:"—",n=a[o]??"",r=this.selectedOption===o}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const a=(t.target_tokens||[]).join(" ");i=this.builtIndices.map(o=>this.tilesPool[o]).join(" "),n=a,r=_e(i)===_e(a)}else if(e.type==="matching"){const a=t.pairs||[];r=a.every((o,c)=>{const l=this.matchedPairs.get(c);return l!==void 0&&this.matchRightPool[l]===o.right}),i=r?"Все пары верны":"Допущена ошибка в сопоставлении пар",n=a.map(o=>`${o.left} → ${o.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const a=t.accepted||[];i=this.textAnswer.trim(),n=a[0]||"";const o=_e(i);r=a.some(c=>_e(c)===o)}else if(e.type==="writing_prompt"){const a=Number(t.min_words||2),o=t.required_any||[];i=this.textAnswer.trim(),n=String(t.sample_answer||"");const c=_e(i),l=c.split(" ").filter(Boolean).length,d=o.length===0||o.some(u=>c.includes(_e(u)));r=l>=a&&d}else e.type==="pronunciation_repeat"&&(r=!0);this.answered=r,this.lastExpected=n,r?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:i,expected:n,explanation:e.explanation})}bindEvents(e,t,r,i){e.querySelectorAll("[data-play-stimulus]").forEach(l=>{l.addEventListener("click",()=>{C.speakArabic(l.dataset.playStimulus||"","m",t.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(l=>{l.addEventListener("click",()=>{this.selectedOption=Number(l.dataset.opt),i()})}),e.querySelectorAll("[data-pick-tile]").forEach(l=>{l.addEventListener("click",()=>{this.builtIndices.push(Number(l.dataset.pickTile)),i()})}),e.querySelectorAll("[data-unpick]").forEach(l=>{l.addEventListener("click",()=>{this.builtIndices.splice(Number(l.dataset.unpick),1),i()})}),e.querySelectorAll("[data-match-left]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.matchLeft);this.matchedPairs.has(d)?this.matchedPairs.delete(d):this.matchLeftPick=d,i()})}),e.querySelectorAll("[data-match-right]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.matchRight);if(this.matchLeftPick!==null){for(const[u,m]of this.matchedPairs.entries())m===d&&this.matchedPairs.delete(u);this.matchedPairs.set(this.matchLeftPick,d),this.matchLeftPick=null,i()}})});const n=e.querySelector("#ar-input"),a=e.querySelector("#ar-kbd-details");a&&a.addEventListener("toggle",()=>{this.keyboardOpen=a.open});const o=(l,d)=>{if(this.textAnswer=l,n){n.value=l;const m=d??l.length;n.focus();try{n.setSelectionRange(m,m)}catch{}}const u=e.querySelector("#ex-submit");u&&(u.disabled=!this.canSubmitCurrent(t))};n&&n.addEventListener("input",()=>{this.textAnswer=n.value;const l=e.querySelector("#ex-submit");l&&(l.disabled=!this.canSubmitCurrent(t))}),e.querySelectorAll("[data-insert-word]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=(l.dataset.insertWord||"").trim();if(!d)return;const u=n?n.value:this.textAnswer,m=n?n.selectionStart??u.length:u.length,h=n?n.selectionEnd??u.length:u.length,p=u.slice(0,m),f=u.slice(h),v=p.length>0&&!/\s$/.test(p),b=f.length===0||!/^\s/.test(f),y=`${v?" ":""}${d}${b?" ":""}`,w=p+y+f;o(w,p.length+y.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=l.dataset.insertSyllable||"";if(!d)return;const u=n?n.value:this.textAnswer,m=n?n.selectionStart??u.length:u.length,h=n?n.selectionEnd??u.length:u.length,p=u.slice(0,m),f=u.slice(h),v=p+d+f;o(v,p.length+d.length)})}),e.querySelectorAll("[data-kbd]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=l.dataset.kbd||"",u=n?n.value:this.textAnswer,m=n?n.selectionStart??u.length:u.length,h=n?n.selectionEnd??u.length:u.length;if(d==="CLEAR"){o("",0);return}if(d==="BACK"){if(m!==h){const b=u.slice(0,m)+u.slice(h);o(b,m)}else if(m>0){const b=Array.from(u.slice(0,m));b.pop();const y=b.join("");o(y+u.slice(h),y.length)}return}const p=u.slice(0,m),f=u.slice(h),v=p+d+f;o(v,p.length+d.length)})});const c=e.querySelector("#rec-toggle");c&&c.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{const l=await navigator.mediaDevices.getUserMedia({audio:!0}),d=new MediaRecorder(l),u=[];d.ondataavailable=m=>u.push(m.data),d.onstop=()=>{l.getTracks().forEach(h=>h.stop());const m=new Blob(u,{type:d.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(m),i()},this.mediaRecorder=d,d.start(),c.textContent="■ Остановить запись"}catch{c.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(t),r.finalCheckMode&&(this.index++,this.index<r.exercises.length&&this.prepareQuestion(r.exercises[this.index],!0)),i()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<r.exercises.length&&this.prepareQuestion(r.exercises[this.index],r.finalCheckMode),i()})}renderSummary(e,t,r,i){const n=t>0?Math.round(this.correctCount/t*100):100,a=n>=90;r.onComplete&&r.onComplete(n,this.mistakes),e.innerHTML=`
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${a?"ok":"warn"}">
          ${r.finalCheckMode?a?"⭐ Золотой результат урока!":"Проверка завершена":"Практика завершена"}
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${n}%</div>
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
              <div style="font-weight:700;margin-bottom:6px">${g(o.prompt)}</div>
              <div class="small muted">Ваш ответ: <span style="color:var(--danger)">${g(o.yours)}</span></div>
              <div class="small">Правильно: <b class="${He(o.expected)?"ar":""}">${g(o.expected)}</b></div>
              ${o.explanation?`<div class="small muted" style="margin-top:6px">${g(o.explanation)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",i)}}const rs=[{id:"ar-SA-HamedNeural",label:"Хамед (Фусха · Сауд. Аравия — эталонный мадд и ج)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function ae(s){const{data:e}=await _.from("lessons").select("content_version").eq("id",s).maybeSingle();e&&await _.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",s)}async function ar(s){const e=String(s.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),t=`human/${s.targetKind}/${e}.${s.ext}`,r=await _.storage.from("audio").upload(t,s.fileOrBlob,{contentType:s.contentType,upsert:!0});if(r.error)throw r.error;const i=`${_.storage.from("audio").getPublicUrl(t).data.publicUrl}?v=${Date.now()}`;if(s.targetKind==="w"){const{error:n}=await _.from("words").update({audio_url:i}).eq("id",Number(s.targetId));if(n)throw n}else if(s.targetKind==="we"){const{error:n}=await _.from("word_examples").update({audio_url:i}).eq("id",Number(s.targetId));if(n)throw n}else if(s.targetKind==="l"){const{error:n}=await _.from("dialog_lines").update({audio_url:i}).eq("id",Number(s.targetId));if(n)throw n}else if(s.targetKind==="ex"){const{error:n}=await _.from("exercises").update({audio_url:i}).eq("id",Number(s.targetId));if(n)throw n}else if(s.targetKind==="source"){const{error:n}=await _.from("islamic_sources").update({audio_url:i}).eq("id",String(s.targetId));if(n)throw n}else if(s.targetKind==="alpha"&&s.lessonId&&s.alphaKey){const{data:n,error:a}=await _.from("lesson_sections").select("id, config").eq("lesson_id",s.lessonId).eq("kind","alphabet").maybeSingle();if(a)throw a;if(n){const o=n.config||{},c={...o.audio_map||{},[s.alphaKey]:i},{error:l}=await _.from("lesson_sections").update({config:{...o,audio_map:c}}).eq("id",n.id);if(l)throw l}}return s.lessonId&&await ae(s.lessonId),i}async function is(s){const{data:e,error:t}=await _.functions.invoke("tts",{body:s});if(t)throw new Error(t.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function or(){const[s,e,t,r,i]=await Promise.all([_.from("levels").select("*").order("sort").order("number"),_.from("modules").select("*").order("sort").order("number"),_.from("chapters").select("*").order("sort").order("number"),_.from("lessons").select("*").order("sort").order("number"),_.from("characters").select("*").order("id")]);if(s.error)throw s.error;return{levels:s.data??[],modules:e.data??[],chapters:t.data??[],lessons:r.data??[],characters:i.data??[]}}async function Bo(){const[s,e]=await Promise.all([_.from("islamic_sources").select("*").order("created_at",{ascending:!1}),_.from("content_source_links").select("*").order("id",{ascending:!1})]);if(s.error)throw s.error;return{sources:s.data??[],links:e.data??[]}}async function Fo(){const[s,e]=await Promise.all([_.from("languages").select("*").order("sort"),_.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(s.error)throw s.error;return{languages:s.data??[],translations:e.data??[]}}async function Ho(){const[s,e,t,r,i,n,a,o]=await Promise.all([_.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),_.from("levels").select("id",{count:"exact",head:!0}),_.from("modules").select("id",{count:"exact",head:!0}),_.from("chapters").select("id",{count:"exact",head:!0}),_.from("lessons").select("id",{count:"exact",head:!0}),_.from("words").select("id",{count:"exact",head:!0}),_.from("exercises").select("id",{count:"exact",head:!0}),_.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:s.data??[],counts:{levels:e.count??0,modules:t.count??0,chapters:r.count??0,lessons:i.count??0,words:n.count??0,exercises:a.count??0,verifiedSources:o.count??0}}}async function Wo(s,e){const{error:t}=await _.from("profiles").update({role:e}).eq("id",s);if(t)throw t}const zo=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat"]),Ko=new Set(["listening","speaking","reading","writing","grammar_vocab"]),Vo=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function Go(s){const e=s.replace(/\r\n/g,`
`).split(`
`).map(a=>a.trim()).filter(a=>a.length>0);if(e.length<2)return[];const t=e[0],r=t.split(";").length>t.split(",").length?";":",",i=a=>{const o=[];let c="",l=!1;for(let d=0;d<a.length;d++){const u=a[d];u==='"'?l&&a[d+1]==='"'?(c+='"',d++):l=!l:u===r&&!l?(o.push(c.trim()),c=""):c+=u}return o.push(c.trim()),o},n=i(t).map(a=>a.replace(/^\uFEFF/,"").trim());return e.slice(1).map(a=>{const o=i(a),c={};return n.forEach((l,d)=>{l&&(c[l]=o[d]??"")}),c})}function Jo(s,e,t){let r=[];if(e==="json"){const a=JSON.parse(t);if(!Array.isArray(a))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");r=a}else if(r=Go(t),!r.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const i=r.map((a,o)=>{const c=[],l=o+1;if(s==="words"){const f=String(a.ar_vocalized??a.ar??"").trim(),v=String(a.ru??"").trim(),b=String(a.part_of_speech??"").trim()||null,y=String(a.gender??"").trim()||null;return f?/[\u0600-\u06FF]/.test(f)||c.push("Поле ar_vocalized не содержит арабских букв"):c.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),v||c.push("Отсутствует русский перевод (ru)"),b&&!Vo.has(b)&&c.push(`Недопустимая часть речи: ${b}`),y&&y!=="m"&&y!=="f"&&c.push("Пол (gender) должен быть m, f или пустым"),{rowNum:l,valid:c.length===0,errors:c,summaryAr:f||"—",summaryRu:v||"—",normalized:{ar_vocalized:f,ru:v,transcription:String(a.transcription??"").trim()||null,part_of_speech:b,gender:y,plural_ar:String(a.plural_ar??"").trim()||null,root:String(a.root??"").trim()||null,grammar_notes:String(a.grammar_notes??"").trim()||null,tts_hint:String(a.tts_hint??"").trim()||null,status:a.status==="published"||a.status==="reviewed"?a.status:"published"}}}if(s==="dialog_lines"){const f=String(a.ar_vocalized??a.ar??"").trim(),v=String(a.ru??"").trim(),b=String(a.speaker_slot??"a").trim(),y=String(a.voice??"m").trim();return f||c.push("Отсутствует арабская реплика (ar_vocalized)"),v||c.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(b)||c.push("speaker_slot должен быть a, b, c или narrator"),y!=="m"&&y!=="f"&&c.push("voice должен быть m или f"),{rowNum:l,valid:c.length===0,errors:c,summaryAr:f||"—",summaryRu:v||"—",normalized:{speaker_slot:b,speaker_name_ar:String(a.speaker_name_ar??"").trim()||null,voice:y,ar_vocalized:f,ru:v,tts_hint:String(a.tts_hint??"").trim()||null,sort:Number(a.sort??l)}}}const d=String(a.type??"").trim(),u=String(a.skill??"grammar_vocab").trim(),m=String(a.prompt_ru??"").trim(),h=String(a.prompt_ar??"").trim()||null;let p={};if(zo.has(d)||c.push(`Неизвестный тип упражнения: "${d}"`),Ko.has(u)||c.push(`Неизвестный навык (skill): "${u}"`),m||c.push("Отсутствует формулировка задания (prompt_ru)"),typeof a.payload=="object"&&a.payload!==null)p=a.payload;else if(typeof a.payload=="string"&&a.payload.trim())try{p=JSON.parse(a.payload)}catch{c.push("Поле payload содержит некорректный JSON")}else typeof a.options=="string"&&a.options.trim()&&(p={options:a.options.split("|").map(f=>f.trim()),correct:Number(a.correct??0)});return{rowNum:l,valid:c.length===0,errors:c,summaryAr:h||d,summaryRu:m||"—",normalized:{type:d,skill:u,prompt_ru:m,prompt_ar:h,payload:p,explanation:String(a.explanation??"").trim()||null,difficulty:Number(a.difficulty??1),status:"published",sort:Number(a.sort??l)}}}),n=i.filter(a=>a.valid).length;return{kind:s,total:i.length,validCount:n,errorCount:i.length-n,rows:i}}async function Yo(s,e,t){if(t.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const r=t.rows.map(a=>a.normalized);if(!r.length)return 0;if(t.kind==="words"){const{data:a,error:o}=await _.from("words").insert(r).select("id");if(o)throw o;const c=(a??[]).map((l,d)=>({lesson_id:s,word_id:l.id,is_new:!0,sort:d+1}));if(c.length){const{error:l}=await _.from("lesson_words").insert(c);if(l)throw l}return await ae(s),c.length}if(t.kind==="dialog_lines"){const a=r.map(c=>({...c,lesson_id:s,section_id:e})),{error:o}=await _.from("dialog_lines").insert(a);if(o)throw o;return await ae(s),a.length}const i=r.map(a=>({...a,lesson_id:s,section_id:e})),{error:n}=await _.from("exercises").insert(i);if(n)throw n;return await ae(s),i.length}class Jr{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=t=>{t.data&&t.data.size>0&&this.chunks.push(t.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,t)=>{const r=this.mediaRecorder;if(!r){t(new Error("Запись не была запущена"));return}r.onstop=async()=>{const i=r.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const n=new Blob(this.chunks,{type:i}),a=await Qo(n,24e3),o=URL.createObjectURL(a.blob);e({blob:a.blob,url:o,durationSec:a.durationSec})}catch(n){t(n)}},r.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function Qo(s,e){const t=await s.arrayBuffer(),r=window.AudioContext||window.webkitAudioContext,i=new r;try{const n=await i.decodeAudioData(t.slice(0)),a=n.getChannelData(0),o=n.numberOfChannels>1?n.getChannelData(1):null,c=new Float32Array(n.length);for(let S=0;S<n.length;S++)c[S]=o?(a[S]+o[S])*.5:a[S];const l=n.sampleRate/e,d=Math.max(1,Math.round(c.length/l)),u=new Float32Array(d);for(let S=0;S<d;S++){const A=Math.min(c.length-1,Math.floor(S*l));u[S]=c[A]}const m=.012,h=Math.round(e*.08);let p=0,f=u.length-1;for(;p<f&&Math.abs(u[p])<m;)p++;for(;f>p&&Math.abs(u[f])<m;)f--;p=Math.max(0,p-h),f=Math.min(u.length-1,f+h);const v=f>p+400?u.subarray(p,f+1):u;let b=0;for(let S=0;S<v.length;S++){const A=Math.abs(v[S]);A>b&&(b=A)}const y=b>.02?Math.min(3.2,.89/b):1,w=Xo(v,e,y);return{blob:new Blob([w],{type:"audio/wav"}),durationSec:Number((v.length/e).toFixed(2))}}finally{await i.close().catch(()=>{})}}function Xo(s,e,t){const r=s.length*2,i=new ArrayBuffer(44+r),n=new DataView(i),a=(c,l)=>{for(let d=0;d<l.length;d++)n.setUint8(c+d,l.charCodeAt(d))};a(0,"RIFF"),n.setUint32(4,36+r,!0),a(8,"WAVE"),a(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,e,!0),n.setUint32(28,e*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),a(36,"data"),n.setUint32(40,r,!0);let o=44;for(let c=0;c<s.length;c++){const l=Math.max(-1,Math.min(1,s[c]*t));n.setInt16(o,l<0?l*32768:l*32767,!0),o+=2}return i}function Ve(s){return s?s.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':s.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class Zo{recorder=new Jr;clip=null;timerHandle=null;elapsedSec=0;open(e,t){this.close();const r=document.createElement("div");r.className="studio-backdrop",r.id="arabic-room-audio-studio";let i=e.defaultGender==="f"?"ar-QA-AmalNeural":"ar-SA-HamedNeural",n="-12%",a=e.currentTtsHint??"",o="",c=!1;const l=()=>{r.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${g(e.label)}</b>
              ${Ve(e.currentAudioUrl)}
            </div>
            <button type="button" class="btn outline sm" id="studio-close">✕ Закрыть</button>
          </div>

          <div class="studio-ar-preview">
            <div class="ar" style="font-size:28px">${g(e.arText)}</div>
            ${e.currentAudioUrl?`<button type="button" class="btn outline sm" id="studio-play-current">
                     ${q} <span>Прослушать текущую запись</span>
                   </button>`:""}
          </div>

          ${o?`<div class="studio-status">${g(o)}</div>`:""}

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
                  <audio controls src="${g(this.clip.url)}" style="width:100%;height:38px"></audio>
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
                    value="${g(a)}"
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
                      ${rs.map(p=>`<option value="${g(p.id)}" ${p.id===i?"selected":""}>${g(p.label)}</option>`).join("")}
                    </select>
                    <button type="button" class="btn outline sm" id="studio-audition-voice" title="Послушать образец голоса диктора">
                      ${q} Образец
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
      `,r.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),r.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&C.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const d=r.querySelector("#studio-tts-hint");d?.addEventListener("input",()=>{a=d.value}),r.querySelector("#ins-ana")?.addEventListener("click",()=>{a=(a?a+" ":"")+"{ph:ˈʔa.na|أَنَا}",l()}),r.querySelector("#ins-break")?.addEventListener("click",()=>{a=a+"{br:240}",l()}),r.querySelector("#ins-clear")?.addEventListener("click",()=>{a="",l()});const u=r.querySelector("#studio-voice-sel");u?.addEventListener("change",()=>{i=u.value}),r.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const p=rs.find(f=>f.id===i);p&&C.speakArabic("",p.gender,p.sampleUrl,!1)});const m=r.querySelector("#studio-rate-sel");m?.addEventListener("change",()=>{n=m.value}),r.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{o="Обработка и нормализация WAV…",l(),this.clip=await this.recorder.stop(),o="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(p){o=`Ошибка обработки записи: ${p.message}`}l();return}try{C.stop(),await this.recorder.start(),this.elapsedSec=0,o="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,l()},1e3),l()}catch(p){o=`Не удалось получить доступ к микрофону: ${p.message}`,l()}}),r.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){c=!0,o="Загрузка живой записи WAV в Supabase Storage…",l();try{const p=await ar({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=p,o="✓ Живая запись диктора сохранена и подключена к уроку!",c=!1,l(),t(p)}catch(p){c=!1,o=`Ошибка сохранения: ${p.message}`,l()}}});const h=r.querySelector("#studio-file-input");h?.addEventListener("change",async()=>{const p=h.files?.[0];if(p){c=!0,o=`Загрузка файла «${p.name}» в Supabase Storage…`,l();try{const f=(p.name.split(".").pop()||"mp3").toLowerCase(),v=await ar({fileOrBlob:p,ext:f,contentType:p.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=v,o="✓ Аудиофайл успешно загружен и привязан к уроку!",c=!1,l(),t(v)}catch(f){c=!1,o=`Ошибка загрузки файла: ${f.message}`,l()}}}),r.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{c=!0,o="Генерация озвучки через облачный Azure Neural TTS…",l();try{const p=`${e.kind}:${e.id}`,f=await is({item:p,tts_hint:a,voice_override:i,rate:n});if(f.errors.length)throw new Error(f.errors.join("; "));const v=f.urls[p];v&&(e.currentAudioUrl=v,e.currentTtsHint=a||null,C.speakArabic(e.arText,e.defaultGender||"m",v,!1),t(v)),c=!1,o="✓ Новая озвучка сгенерирована и воспроизводится!",l()}catch(p){c=!1,o=`Ошибка синтеза TTS: ${p.message}`,l()}})};document.body.appendChild(r),l()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const ke=new Zo;class el{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,t){const r=t.profile?.role;if(r!=="admin"&&r!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const i=r==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const n=await or();if(!this.selectedLessonId&&n.lessons.length>0){const o=n.lessons.find(c=>c.lesson_type==="standard")||n.lessons[0];this.selectedLessonId=o.id}const a=async()=>{const o=await or(),c=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",i],["sources","🕌 Исламские источники",i],["translations","🌍 Переводы",i],["import","📥 Массовый импорт (Dry-Run)",i],["stats","📊 Статистика и роли",i]];e.innerHTML=`
          <div class="row" style="justify-content:space-between;margin-bottom:10px">
            <div>
              <span class="badge ok">Система управления содержанием Arabic Room · ${i?"Администратор":"Преподаватель"}</span>
              <h1 style="margin:6px 0 0;font-size:clamp(22px,3vw,28px)">Управление программой и Аудиостудия</h1>
            </div>
          </div>

          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)">
                   <b>${g(this.flash)}</b>
                 </div>`:""}

          <nav class="lesson-tabs" style="margin-top:8px;margin-bottom:16px">
            ${c.filter(([,,d])=>d).map(([d,u])=>`<button type="button" class="ltab ${this.tab===d?"active":""}" data-admin-tab="${d}">${u}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelectorAll("[data-admin-tab]").forEach(d=>{d.addEventListener("click",()=>{C.stop(),this.tab=d.dataset.adminTab||"lesson_studio",this.flash=null,a()})});const l=e.querySelector("#admin-tab-slot");l&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(l,o,i,t,a):this.tab==="tree"?this.renderTreeTab(l,o,t,a):this.tab==="sources"?await this.renderSourcesTab(l,o.lessons,t.profile?.id||null,a):this.tab==="translations"?await this.renderTranslationsTab(l,a):this.tab==="import"?this.renderImportTab(l,o.lessons,t,a):this.tab==="stats"&&await this.renderStatsTab(l,t.profile?.id||"",a))};await a()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${g(n.message)}</p></div>`}}async renderLessonStudioTab(e,t,r,i,n){if(!t.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const a=t.lessons.find(h=>h.id===this.selectedLessonId)||t.lessons[0];this.selectedLessonId=a.id,this.bundle=await Vr(a,!0);const o=this.bundle,l=o.sections.find(h=>h.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${t.lessons.map(h=>`<option value="${h.id}" ${h.id===a.id?"selected":""}>[${h.status.toUpperCase()}] #${h.id} · ${g(h.title)}</option>`).join("")}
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
            ${rs.map(h=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${g(h.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${g(h.sampleUrl)}">${q} Слушать</button>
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
            ${Object.entries(l).map(([h,p])=>`
              <div class="row" style="gap:6px;padding:6px 10px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <button type="button" class="icon-btn" data-quick-play="${g(p)}" title="Слушать">${q}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${g(h)}</span>
                ${p.includes("/human/")?'<span class="badge ok">🎙</span>':""}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${g(h)}" data-alpha-url="${g(p)}">🎙</button>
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
                  ${Ve(h.audio_url)}
                  ${h.tts_hint?`<span class="badge" title="${g(h.tts_hint)}">🔧 Настроена фонетика TTS</span>`:""}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${g(h.ar_vocalized)}</div>
                <div class="small muted">${g(h.ru)}</div>
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-line="${h.id}" title="Слушать текущую запись">${q}</button>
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
                    ${o.sections.filter(h=>h.kind==="dialog"||h.kind==="text").map(h=>`<option value="${h.id}">${g(h.title)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Персонаж</label>
                  <select name="character_id" class="admin-select">
                    <option value="">—</option>
                    ${t.characters.map(h=>`<option value="${h.id}" data-gender="${h.gender}">${g(h.name_ru)} (${g(h.name_ar)})</option>`).join("")}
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
                  ${h.part_of_speech?`<span class="badge">${g(fs(h.part_of_speech))}</span>`:""}
                  ${h.root?`<span class="badge ar">${g(h.root)}</span>`:""}
                  ${Ve(h.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${g(h.ar_vocalized)}</span>
                  <span>— <b>${g(h.ru)}</b></span>
                  ${h.transcription?`<span class="small muted">[${g(h.transcription)}]</span>`:""}
                </div>
                ${h.examples.length?`<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${h.examples.map(p=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${g(p.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${p.id}" data-we-ar="${g(p.ar_vocalized)}" data-we-url="${g(p.audio_url||"")}">🎙 пример</button>
                                </span>`).join("")}
                       </div>`:""}
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-word="${h.id}" title="Слушать слово">${q}</button>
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
                  <span class="badge">${g(h.type)} · ${g(h.skill)}</span>
                  ${h.audio_url?Ve(h.audio_url):""}
                </div>
                <div style="font-weight:700">${g(h.prompt_ru)}</div>
                ${h.prompt_ar?`<div class="ar" style="font-size:21px">${g(h.prompt_ar)}</div>`:""}
              </div>
              <div class="row">
                ${h.audio_url?`<button type="button" class="icon-btn" data-quick-play="${g(h.audio_url)}">${q}</button>`:""}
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
    `;const d=e.querySelector("#adm-lesson-picker");d?.addEventListener("change",()=>{this.selectedLessonId=Number(d.value),n()});const u=e.querySelector("#adm-lesson-status");u?.addEventListener("change",async()=>{const h=u.value,{error:p}=await _.from("lessons").update({status:h}).eq("id",a.id);p?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${p.message}`:(this.flash=`Статус урока обновлён на «${h}».`,await i.onCurriculumChanged()),n()});const m=async h=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await n();try{const p=await is({lesson_id:a.id,force:h});this.flash=p.errors.length?`Озвучено: ${p.done}, ошибки: ${p.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${p.done}!`,await i.onCurriculumChanged()}catch(p){this.flash=`Ошибка пакетной озвучки: ${p.message}`}await n()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>m(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>m(!0)),e.querySelectorAll("[data-audition-url]").forEach(h=>{h.addEventListener("click",()=>{C.speakArabic("","m",h.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(h=>{h.addEventListener("click",()=>{C.speakArabic("","m",h.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(h=>{h.addEventListener("click",()=>{const p=h.dataset.openAlphaStudio||"",f=h.dataset.alphaUrl||null;ke.open({kind:"alpha",id:`l${a.id}_${p}`,label:`Буква / слог «${p}»`,arText:p,currentAudioUrl:f,lessonId:a.id,alphaKey:p},async()=>{await i.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-play-line]").forEach(h=>{h.addEventListener("click",()=>{const p=o.lines.find(f=>f.id===Number(h.dataset.playLine));p&&C.speakArabic(p.ar_vocalized,p.voice,p.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(h=>{h.addEventListener("click",()=>{const p=o.lines.find(f=>f.id===Number(h.dataset.studioLine));p&&ke.open({kind:"l",id:p.id,label:`Реплика #${p.sort}`,arText:p.ar_vocalized,currentAudioUrl:p.audio_url,currentTtsHint:p.tts_hint,defaultGender:p.voice,lessonId:a.id},async()=>{await i.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-del-line]").forEach(h=>{h.addEventListener("click",async()=>{const p=Number(h.dataset.delLine);await _.from("dialog_lines").delete().eq("id",p),await ae(a.id),this.flash="Реплика удалена.",n()})}),e.querySelectorAll("[data-play-word]").forEach(h=>{h.addEventListener("click",()=>{const p=o.words.find(f=>f.id===Number(h.dataset.playWord));p&&C.speakArabic(p.ar_vocalized,"m",p.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(h=>{h.addEventListener("click",()=>{const p=o.words.find(f=>f.id===Number(h.dataset.studioWord));p&&ke.open({kind:"w",id:p.id,label:`Слово «${p.ru}»`,arText:p.ar_vocalized,currentAudioUrl:p.audio_url,currentTtsHint:p.tts_hint,defaultGender:"m",lessonId:a.id},async()=>{await i.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-we]").forEach(h=>{h.addEventListener("click",()=>{const p=Number(h.dataset.studioWe),f=h.dataset.weAr||"",v=h.dataset.weUrl||null;ke.open({kind:"we",id:p,label:"Пример к слову",arText:f,currentAudioUrl:v,defaultGender:"m",lessonId:a.id},async()=>{await i.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-ex]").forEach(h=>{h.addEventListener("click",()=>{const p=o.exercises.find(v=>v.id===Number(h.dataset.studioEx));if(!p)return;const f=String(p.payload?.tts_text||p.prompt_ar||"");ke.open({kind:"ex",id:p.id,label:`Упражнение #${p.sort}`,arText:f||p.prompt_ru,currentAudioUrl:p.audio_url,currentTtsHint:typeof p.payload?.tts_text=="string"?p.payload.tts_text:null,defaultGender:"m",lessonId:a.id},async()=>{await i.onCurriculumChanged(),n()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async h=>{h.preventDefault();const p=new FormData(h.currentTarget),f=(o.lines[o.lines.length-1]?.sort??0)+1,{error:v}=await _.from("dialog_lines").insert({lesson_id:a.id,section_id:p.get("section_id")?Number(p.get("section_id")):null,character_id:p.get("character_id")?Number(p.get("character_id")):null,speaker_slot:String(p.get("speaker_slot")||"a"),voice:String(p.get("voice")||"m"),ar_vocalized:String(p.get("ar_vocalized")||"").trim(),ru:String(p.get("ru")||"").trim(),tts_hint:String(p.get("tts_hint")||"").trim()||null,sort:f});this.flash=v?`Ошибка: ${v.message}`:"✓ Реплика добавлена в урок!",v||await ae(a.id),n()}),e.querySelector("#form-add-word")?.addEventListener("submit",async h=>{h.preventDefault();const p=new FormData(h.currentTarget),{data:f,error:v}=await _.from("words").insert({ar_vocalized:String(p.get("ar_vocalized")||"").trim(),ru:String(p.get("ru")||"").trim(),transcription:String(p.get("transcription")||"").trim()||null,root:String(p.get("root")||"").trim()||null,plural_ar:String(p.get("plural_ar")||"").trim()||null,part_of_speech:String(p.get("part_of_speech")||"noun"),gender:String(p.get("gender")||"")||null,grammar_notes:String(p.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(v||!f){this.flash=`Ошибка сохранения слова: ${v?.message||""}`,n();return}await _.from("lesson_words").insert({lesson_id:a.id,word_id:f.id,is_new:!0,sort:o.words.length+1}),await ae(a.id),this.flash="✓ Слово добавлено в словарь урока!",n()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async h=>{h.preventDefault();const p=new FormData(h.currentTarget),f=String(p.get("options_pipe")||"").split("|").map(S=>S.trim()).filter(Boolean),v=String(p.get("type")||"ar2ru"),b=String(p.get("prompt_ar")||"").trim()||null,y={options:f,correct:0};v==="listen_pick"&&b&&(y.tts_text=b);const{error:w}=await _.from("exercises").insert({lesson_id:a.id,type:v,skill:String(p.get("skill")||"grammar_vocab"),prompt_ru:String(p.get("prompt_ru")||"").trim(),prompt_ar:v==="listen_pick"?null:b,payload:y,explanation:String(p.get("explanation")||"").trim()||null,status:"published",sort:o.exercises.length+1});this.flash=w?`Ошибка: ${w.message}`:"✓ Упражнение создано!",w||await ae(a.id),n()})}renderTreeTab(e,t,r,i){e.innerHTML=`
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <!-- Создание Модуля -->
        <form id="form-create-module" class="card">
          <h3 style="margin-top:0">+ Новый модуль</h3>
          <div class="field">
            <label class="small">Уровень</label>
            <select name="level_id" class="admin-select" required>
              ${t.levels.map(n=>`<option value="${n.id}">${g(n.title)}</option>`).join("")}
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
              ${t.modules.map(n=>`<option value="${n.id}">${g(n.title)}</option>`).join("")}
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
              ${t.chapters.map(n=>`<option value="${n.id}">${g(n.title)}</option>`).join("")}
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
          ${t.levels.map(n=>{const a=t.modules.filter(o=>o.level_id===n.id);return`
                <div style="padding:12px 14px;border-radius:14px;background:var(--bg);border:1px solid var(--border)">
                  <div class="row" style="justify-content:space-between">
                    <b>${g(n.title)} (${g(n.code)})</b>
                    <select class="admin-select" data-lv-status="${n.id}" style="width:auto">
                      <option value="draft" ${n.status==="draft"?"selected":""}>draft</option>
                      <option value="published" ${n.status==="published"?"selected":""}>published</option>
                    </select>
                  </div>
                  ${a.map(o=>{const c=t.chapters.filter(l=>l.module_id===o.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${g(o.title)} <span class="badge">${o.status}</span></div>
                          ${c.map(l=>{const d=t.lessons.filter(u=>u.chapter_id===l.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${g(l.title)}:</span>
                                  ${d.map(u=>`<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${u.id}">
                                           ${g(u.title)} [${u.status}]
                                         </button>`).join("")}
                                </div>
                              `}).join("")}
                        </div>
                      `}).join("")}
                </div>
              `}).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-lv-status]").forEach(n=>{n.addEventListener("change",async()=>{await _.from("levels").update({status:n.value}).eq("id",Number(n.dataset.lvStatus)),this.flash="Статус уровня обновлён.",await r.onCurriculumChanged(),i()})}),e.querySelectorAll("[data-jump-lesson]").forEach(n=>{n.addEventListener("click",()=>{this.selectedLessonId=Number(n.dataset.jumpLesson),this.tab="lesson_studio",i()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async n=>{n.preventDefault();const a=new FormData(n.currentTarget),o=Number(a.get("number")||1),{error:c}=await _.from("modules").insert({level_id:Number(a.get("level_id")),number:o,title:String(a.get("title")||"").trim(),title_ar:String(a.get("title_ar")||"").trim()||null,status:String(a.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Модуль создан!",await r.onCurriculumChanged(),i()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async n=>{n.preventDefault();const a=new FormData(n.currentTarget),o=Number(a.get("number")||1),{error:c}=await _.from("chapters").insert({module_id:Number(a.get("module_id")),number:o,title:String(a.get("title")||"").trim(),theme:String(a.get("theme")||"").trim()||null,status:String(a.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Глава создана!",await r.onCurriculumChanged(),i()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async n=>{n.preventDefault();const a=new FormData(n.currentTarget),o=Number(a.get("number")||1),c=String(a.get("lesson_type")||"standard"),{data:l,error:d}=await _.from("lessons").insert({chapter_id:Number(a.get("chapter_id")),number:o,title:String(a.get("title")||"").trim(),title_ar:String(a.get("title_ar")||"").trim()||null,lesson_type:c,status:"draft",sort:o}).select("id").single();if(d||!l){this.flash=`Ошибка: ${d?.message||""}`,i();return}await _.from("lesson_sections").insert([{lesson_id:l.id,kind:c==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:l.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:l.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:l.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:l.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=l.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await r.onCurriculumChanged(),i()})}async renderSourcesTab(e,t,r,i){const{sources:n,links:a}=await Bo();e.innerHTML=`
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
                ${t.map(o=>`<option value="${o.id}">#${o.id} · ${g(o.title)}</option>`).join("")}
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
        ${n.map(o=>{const c=a.filter(d=>d.source_id===o.id).map(d=>t.find(u=>u.id===d.lesson_id)?.title||`Урок #${d.lesson_id}`),l=o.source_type==="quran"&&o.surah_number&&o.ayah_from?`${String(o.surah_number).padStart(3,"0")}${String(o.ayah_from).padStart(3,"0")}`:null;return`
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${o.verification_status==="verified"?"ok":"warn"}">
                      ${o.verification_status==="verified"?"✓ Проверено редактором":o.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${g(o.source_type)}</span>
                    ${Ve(o.audio_url)}
                  </div>
                  <div class="row">
                    ${o.audio_url?`<button type="button" class="icon-btn" data-play-src="${g(o.audio_url)}">${q}</button>`:""}
                    ${l?`<button type="button" class="btn outline sm" data-mirror-husary="${g(o.id)}" data-ayah-code="${l}">
                             🕌 Загрузить чтение аль-Хусари (${l})
                           </button>`:""}
                    <button type="button" class="btn gold sm" data-studio-src="${g(o.id)}">🎙 Загрузить запись</button>
                  </div>
                </div>

                <h3 style="margin:8px 0 4px">${g(o.title)}</h3>
                <div class="ar" style="font-size:24px;margin:6px 0">${g(o.ar_text)}</div>
                <div class="small">«${g(o.ru_translation)}»</div>
                <div class="small muted" style="margin-top:6px">
                  ${o.source_type==="quran"?`Сура ${o.surah_number} «${g(o.surah_name_ru||"")}», аят ${o.ayah_from}`:`Сборник: ${g(o.collection_name||"—")} № ${g(o.hadith_number||"—")} (${g(o.authenticity_grade||"—")})`}
                  ${c.length?` · Привязан к: <b>${g(c.join(", "))}</b>`:""}
                </div>

                <!-- 6 обязательных пунктов проверки редактора (п. 9.6 ТЗ) -->
                <details style="margin-top:12px">
                  <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                    📋 Лист редакционной проверки (6 пунктов ТЗ п. 9.6) и утверждение публикации
                  </summary>
                  <form class="admin-form-box" data-verify-form="${g(o.id)}">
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
                      <input name="reviewer_notes" required value="${g(o.reviewer_notes||"")}" placeholder="Сверено по первоисточнику, одобрено к публикации." />
                    </div>
                    <div class="row">
                      <button type="submit" class="btn sm">✓ Подтвердить проверку (Verified)</button>
                      <button type="button" class="btn outline sm" data-set-draft="${g(o.id)}">Вернуть в Draft</button>
                    </div>
                  </form>
                </details>
              </article>
            `}).join("")}
      </div>
    `,e.querySelectorAll("[data-play-src]").forEach(o=>{o.addEventListener("click",()=>{C.speakArabic("","m",o.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.mirrorHusary||"",l=o.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${l}) в наш Supabase Storage…`,await i();try{const d=await is({quran_sources:[{source_id:c,ayah_code:l}]});this.flash=d.errors.length?`Ошибка загрузки: ${d.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${l}) сохранена в Supabase Storage!`}catch(d){this.flash=`Ошибка: ${d.message}`}await i()})}),e.querySelectorAll("[data-studio-src]").forEach(o=>{o.addEventListener("click",()=>{const c=n.find(l=>l.id===o.dataset.studioSrc);c&&ke.open({kind:"source",id:c.id,label:c.title,arText:c.ar_text,currentAudioUrl:c.audio_url,disableAiTts:c.source_type==="quran"},()=>i())})}),e.querySelectorAll("[data-verify-form]").forEach(o=>{o.addEventListener("submit",async c=>{c.preventDefault();const l=o.dataset.verifyForm||"",d=new FormData(o),{error:u}=await _.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:r,reviewed_at:new Date().toISOString(),reviewer_notes:String(d.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",l);this.flash=u?`Ошибка верификации: ${u.message}`:"✓ Источник верифицирован и разрешён к публикации!",i()})}),e.querySelectorAll("[data-set-draft]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.setDraft||"",{error:l}=await _.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",c);this.flash=l?`Ошибка: ${l.message}`:"Источник переведён в статус Draft.",i()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.currentTarget),d={source_type:String(c.get("source_type")||"quran"),title:String(c.get("title")||"").trim(),ar_text:String(c.get("ar_text")||"").trim(),ru_translation:String(c.get("ru_translation")||"").trim(),surah_number:c.get("surah_number")?Number(c.get("surah_number")):null,surah_name_ru:String(c.get("surah_name_ru")||"").trim()||null,ayah_from:c.get("ayah_from")?Number(c.get("ayah_from")):null,ayah_to:c.get("ayah_from")?Number(c.get("ayah_from")):null,collection_name:String(c.get("collection_name")||"").trim()||null,hadith_number:String(c.get("hadith_number")||"").trim()||null,authenticity_grade:String(c.get("authenticity_grade")||"")||null,bibliography_ref:String(c.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:u,error:m}=await _.from("islamic_sources").insert(d).select("id").single();if(m||!u){this.flash=`Ошибка сохранения источника: ${m?.message||""}`,i();return}const h=Number(c.get("lesson_id")||0);h>0&&await _.from("content_source_links").insert({source_id:u.id,lesson_id:h,target_type:"lesson",target_id:h}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",i()})}async renderTranslationsTab(e,t){const{languages:r,translations:i}=await Fo();e.innerHTML=`
      <div class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 8px">🌍 Поддерживаемые языки платформы (п. 10 ТЗ)</h3>
        <div class="row">
          ${r.map(n=>`
            <label class="seg-btn ${n.is_active?"active":""}" style="cursor:pointer">
              <input type="checkbox" data-toggle-lang="${g(n.code)}" ${n.is_active?"checked":""} style="margin-right:6px" />
              ${g(n.name)} (${g(n.code)})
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
              ${r.map(n=>`<option value="${g(n.code)}">${g(n.name)} (${g(n.code)})</option>`).join("")}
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
            ${i.map(n=>`
              <div class="admin-item-row">
                <div>
                  <span class="badge">${g(n.lang)}</span>
                  <span class="badge">${g(n.entity_type)} #${g(n.entity_id)} · ${g(n.field)}</span>
                  <div style="font-weight:700;margin-top:4px">${g(n.text)}</div>
                </div>
                <select
                  class="admin-select"
                  data-tr-entity="${g(n.entity_type)}"
                  data-tr-id="${g(n.entity_id)}"
                  data-tr-field="${g(n.field)}"
                  data-tr-lang="${g(n.lang)}"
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
    `,e.querySelectorAll("[data-toggle-lang]").forEach(n=>{n.addEventListener("change",async()=>{await _.from("languages").update({is_active:n.checked}).eq("code",n.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",t()})}),e.querySelectorAll("[data-tr-entity]").forEach(n=>{n.addEventListener("change",async()=>{await _.from("translations").update({status:n.value,updated_at:new Date().toISOString()}).eq("entity_type",n.dataset.trEntity||"").eq("entity_id",n.dataset.trId||"").eq("field",n.dataset.trField||"").eq("lang",n.dataset.trLang||""),this.flash="Статус перевода обновлён.",t()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async n=>{n.preventDefault();const a=new FormData(n.currentTarget),{error:o}=await _.from("translations").upsert({lang:String(a.get("lang")),entity_type:String(a.get("entity_type")),entity_id:String(a.get("entity_id")).trim(),field:String(a.get("field")).trim(),text:String(a.get("text")).trim(),status:String(a.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=o?`Ошибка: ${o.message}`:"✓ Перевод сохранён!",t()})}renderImportTab(e,t,r,i){const n=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),a=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
              ${t.map(m=>`<option value="${m.id}" ${m.id===this.selectedLessonId?"selected":""}>#${m.id} · ${g(m.title)}</option>`).join("")}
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

        <textarea id="imp-textarea" class="admin-textarea" rows="8" placeholder="Вставьте сюда JSON или CSV...">${g(this.importRawText)}</textarea>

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
                    <td class="ar" style="font-size:20px">${g(m.summaryAr)}</td>
                    <td>${g(m.summaryRu)}</td>
                    <td class="small" style="color:var(--danger)">${g(m.errors.join("; "))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `:""}
    `;const o=e.querySelector("#imp-lesson"),c=e.querySelector("#imp-kind"),l=e.querySelector("#imp-format"),d=e.querySelector("#imp-textarea");o?.addEventListener("change",()=>{this.selectedLessonId=Number(o.value)}),c?.addEventListener("change",()=>{this.importKind=c.value,this.dryRunReport=null,i()}),l?.addEventListener("change",()=>{this.importFormat=l.value,this.dryRunReport=null,i()}),d?.addEventListener("input",()=>{this.importRawText=d.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?a:n,this.dryRunReport=null,i()});const u=e.querySelector("#imp-file");u?.addEventListener("change",async()=>{const m=u.files?.[0];m&&(this.importFormat=m.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await m.text(),this.dryRunReport=null,i())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=Jo(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(m){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${m.message}`}i()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const m=await Yo(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${m}!`,this.dryRunReport=null,await r.onCurriculumChanged()}catch(m){this.flash=`Ошибка записи в БД: ${m.message}`}i()}})}async renderStatsTab(e,t,r){const{profiles:i,counts:n}=await Ho();e.innerHTML=`
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <div class="card">
          <div class="small muted">Структура программы</div>
          <div style="font-size:28px;font-weight:800">${n.levels} уровней · ${n.lessons} уроков</div>
          <div class="small muted">Модулей: ${n.modules} · Глав: ${n.chapters}</div>
        </div>
        <div class="card">
          <div class="small muted">Учебная база</div>
          <div style="font-size:28px;font-weight:800">${n.words} слов · ${n.exercises} заданий</div>
          <div class="small muted">Верифицированных исламских источников: <b>${n.verifiedSources}</b></div>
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
          ${i.map(a=>`
            <div class="admin-item-row">
              <div>
                <b>${g(a.full_name||"Без имени")}</b>
                <div class="small muted">ID: ${g(a.id.slice(0,8))}… · XP: ${a.xp} · Серия: ${a.streak} дн.</div>
              </div>
              <select class="admin-select" data-role-user="${g(a.id)}" style="width:auto" ${a.id===t?'disabled title="Нельзя снять роль администратора с самого себя"':""}>
                <option value="student" ${a.role==="student"?"selected":""}>Ученик (student)</option>
                <option value="teacher" ${a.role==="teacher"?"selected":""}>Преподаватель (teacher)</option>
                <option value="admin" ${a.role==="admin"?"selected":""}>Администратор (admin)</option>
              </select>
            </div>
          `).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-role-user]").forEach(a=>{a.addEventListener("change",async()=>{try{await Wo(a.dataset.roleUser||"",a.value),this.flash="Роль пользователя успешно обновлена."}catch(o){this.flash=`Ошибка изменения роли: ${o.message}`}r()})})}}function lr(s){return s==="placement"?"Вступительный тест":s==="chapter"?"Экзамен после главы":s==="module"?"Экзамен после модуля":s==="level"?"Итоговый экзамен уровня":"Авторский экзамен"}async function cr(s){const[e,t,r]=await Promise.all([_.from("exams").select("*").order("created_at",{ascending:!0}),_.from("levels").select("*").order("number"),s?_.from("exam_attempts").select("*").eq("student_id",s).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(e.error)throw e.error;return{exams:e.data??[],attempts:r.data??[],levels:t.data??[]}}async function tl(s){const{data:e,error:t}=await _.rpc("get_exam_questions",{p_exam_id:s});if(t)throw t;return e??[]}async function dr(s){const{data:e,error:t}=await _.rpc("submit_exam_attempt",{p_exam_id:s.examId,p_score_pct:s.scorePct,p_answers:s.mistakes,p_breakdown:s.breakdown,p_recommended_level_num:s.recommendedLevelNumber??null});if(t)throw t;return e}async function sl(s){const{error:e}=await _.rpc("apply_placement_level",{p_level_number:s});if(e)throw e}async function rl(s){const{error:e}=await _.from("exams").insert({scope:s.scope,title:s.title,level_id:s.level_id,module_id:s.module_id,chapter_id:s.chapter_id,config:{question_count:s.question_count},time_limit_min:s.time_limit_min,pass_pct:s.pass_pct,status:s.status,created_by:s.created_by,show_results:!0});if(e)throw e}function il(s,e){const t={t0:{label:"Уровень 0 · Письменность и чтение огласовок",correct:0,total:0},t1:{label:"Уровень 1 · Приветствие, именное предложение и род",correct:0,total:0},t2:{label:"Уровень 2 · Глагол настоящего времени, предлоги и идафа",correct:0,total:0},t35:{label:"Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста",correct:0,total:0}};let r=0,i=0,n=0,a=0,o=0,c=0,l=0,d=0;for(const h of s){const p=Number(h.payload?.placement_tier??0),f=!e.has(h.prompt_ru);p===0?(i++,f&&r++,t.t0.total++,f&&t.t0.correct++):p===1?(a++,f&&n++,t.t1.total++,f&&t.t1.correct++):p===2?(c++,f&&o++,t.t2.total++,f&&t.t2.correct++):(d++,f&&l++,t.t35.total++,f&&t.t35.correct++)}let u=0,m="Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.";return i>0&&r>=Math.ceil(i*.75)&&(u=1,m="Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I).",a>0&&n>=Math.ceil(a*.75)&&(u=2,m="Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).",c>0&&o>=Math.ceil(c*.66)&&(u=3,m="Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).",d>0&&l>=3&&(u=l===d?5:4,m=u===5?"Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).":"Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II).")))),{recommendedLevelNumber:u,tierScores:[t.t0,t.t1,t.t2,t.t35],summaryText:m}}class nl{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,t){this.stopTimer(),e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка экзаменов и вступительного теста…</p></div>';try{let{exams:r,attempts:i,levels:n}=await cr(t.studentId);const a=async()=>{await t.onProfileUpdated();const d=await cr(t.studentId);r=d.exams,i=d.attempts,n=d.levels,l()},o=async d=>{e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подготовка экзаменационного билета…</p></div>';try{const u=await tl(d.id);if(!u.length){this.flash="В этом экзамене пока нет опубликованных вопросов.",l();return}this.activeExam=d,this.activeQuestions=u,this.remainingSec=d.time_limit_min*60,c()}catch(u){this.flash=`Не удалось запустить экзамен: ${u.message}`,l()}},c=()=>{const d=this.activeExam;if(!d)return;this.stopTimer();const u=f=>{const v=Math.floor(Math.max(0,f)/60),b=Math.max(0,f)%60;return`${String(v).padStart(2,"0")}:${String(b).padStart(2,"0")}`};e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">← Выйти из экзамена</button>
            <div class="row" style="gap:10px">
              <span class="badge">${g(lr(d.scope))}</span>
              ${d.scope!=="placement"?`<span class="badge warn">Проходной балл: ${d.pass_pct}%</span>`:'<span class="badge ok">Диагностика Уровней 0–5</span>'}
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${u(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${g(d.title)}</h2>
            <p class="small muted" style="margin:0">
              Во время экзамена подсказки и правильные ответы скрыты. Полный результат и подробный разбор ошибок откроются сразу после ответа на все вопросы (${this.activeQuestions.length}).
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),C.stop(),this.activeExam=null,l()});let m=!1;const h=async(f,v)=>{if(m)return;m=!0,this.stopTimer();const b=e.querySelector("#exam-runner-slot");if(!b)return;if(d.scope==="placement"){const A=new Set(v.map(L=>L.prompt)),T=il(this.activeQuestions,A),R=n.find(L=>L.number===T.recommendedLevelNumber);if(t.studentId)try{await dr({examId:d.id,scorePct:f,mistakes:v.map(L=>({prompt:L.prompt,yours:L.yours,expected:L.expected})),breakdown:{tiers:T.tierScores},recommendedLevelNumber:T.recommendedLevelNumber}),await t.onProfileUpdated()}catch{}const N=document.createElement("div");N.className="card",N.style.marginBottom="16px",N.style.borderColor="var(--brand)",N.innerHTML=`
              <span class="badge ok">🎯 Результат вступительной диагностики</span>
              <h2 style="margin:8px 0 6px">
                Рекомендуемый старт: ${g(R?R.title:`Уровень ${T.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${g(T.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${T.tierScores.map(L=>{const Pe=L.total>0?Math.round(L.correct/L.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${g(L.label)}</span>
                          <b>${L.correct} из ${L.total} (${Pe}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${Pe}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${t.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ✓ Установить «${g(R?R.title:`Уровень ${T.recommendedLevelNumber}`)}» как мой текущий уровень
                       </button>`:`<button type="button" class="btn gold" id="exam-signin-apply">
                         Войти, чтобы сохранить рекомендованный уровень
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">К списку экзаменов</button>
              </div>
            `,b.prepend(N),N.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{await sl(T.recommendedLevelNumber),this.activeExam=null,this.flash=`✓ Ваш текущий уровень обучения установлен: ${R?R.title:`Уровень ${T.recommendedLevelNumber}`}!`,await a()}),N.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,t.onRequireSignIn()}),N.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,a()});return}const y=f>=d.pass_pct;let w=null;if(t.studentId)try{w=await dr({examId:d.id,scorePct:f,mistakes:v.map(A=>({prompt:A.prompt,yours:A.yours,expected:A.expected})),breakdown:{total:this.activeQuestions.length,mistakes:v.length}}),await t.onProfileUpdated()}catch{}const S=document.createElement("div");S.className="card",S.style.marginBottom="16px",S.style.borderColor=y?"var(--ok)":"var(--danger)",S.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${y?"ok":"danger-badge"}">
                ${y?`✓ Экзамен успешно сдан! (порог ${d.pass_pct}%)`:`✕ Экзамен пока не сдан (нужно от ${d.pass_pct}%)`}
              </span>
              ${w?`<span class="small muted">Попытка № ${w.attempt_no} сохранена</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${y?"Поздравляем! При первой успешной сдаче экзамена начисляется +40 очков опыта.":"Изучите разбор ошибок ниже, повторите материал урока и попробуйте пересдать экзамен."}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">← Вернуться к экзаменам</button>
          `,b.prepend(S),S.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,a()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const f=e.querySelector("#exam-timer-badge");f&&(f.textContent=`⏱ ${u(this.remainingSec)}`,this.remainingSec<=60&&(f.classList.remove("ok"),f.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),h(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}]))},1e3);const p=e.querySelector("#exam-runner-slot");p&&new Lt().mount(p,{exercises:this.activeQuestions,harakatMode:t.harakatMode,finalCheckMode:!0,onComplete:h})},l=()=>{const d=r.find(f=>f.scope==="placement"&&f.status==="published"),u=r.filter(f=>f.scope!=="placement"),m=this.scopeFilter==="all"?u:u.filter(f=>f.scope===this.scopeFilter),h=t.profile?.role==="admin"||t.profile?.role==="teacher",p=n.find(f=>f.id===t.profile?.current_level_id);e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${g(this.flash)}</b></div>`:""}

          <!-- Карточка Вступительного тестирования (п. 13 ТЗ) -->
          ${d?`
            <section class="hero" style="margin-bottom:22px">
              <div>
                <span class="badge" style="background:rgba(255,255,255,.18);color:#fff">
                  Вступительное тестирование · Уровни 0–5
                </span>
                <h1 style="margin:8px 0 8px;font-size:clamp(22px,3vw,32px)">
                  Не начинайте с нуля, если уже умеете читать или знаете базу
                </h1>
                <p style="margin:0 0 14px">
                  Пройдите диагностический тест из 15 вопросов (от алфавита и огласовок до глаголов, идафы, частиц إِنَّ / كَانَ и чтения текста). Система определит ваш уровень и настроит программу под вас.
                </p>
                <div class="row">
                  <button type="button" class="btn gold" id="btn-start-placement">
                    🧭 ${t.profile?.placement_completed_at?"Пройти диагностику повторно":"Определить мой уровень"}
                  </button>
                  ${p?`<span class="badge" style="background:rgba(255,255,255,.18);color:#fff">
                           Ваш текущий уровень: ${g(p.title)}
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
                Все экзамены (${u.length})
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

          ${h?`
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
                      ${n.map(f=>`<option value="${f.id}">${g(f.title)}</option>`).join("")}
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к главе (необязательно)</label>
                    <select name="chapter_id" class="admin-select">
                      <option value="">Все главы выбранного уровня</option>
                      ${(t.overview?.chapters??[]).map(f=>`<option value="${f.id}">${g(f.title)}</option>`).join("")}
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
            ${m.map(f=>{const v=i.filter(S=>S.exam_id===f.id),b=v.reduce((S,A)=>Math.max(S,A.score_pct??0),0),y=v.some(S=>S.passed),w=f.config?.question_count??10;return`
                  <article class="card" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${g(lr(f.scope))}</span>
                        ${y?`<span class="badge ok">✓ Сдан · ${b}%</span>`:v.length>0?`<span class="badge warn">Лучший: ${b}%</span>`:""}
                      </div>
                      <h3 style="margin:10px 0 6px">${g(f.title)}</h3>
                      <p class="small muted" style="margin:0 0 14px">
                        Случайная выборка до <b>${w}</b> заданий · Лимит <b>${f.time_limit_min} мин.</b> · Проходной балл <b>${f.pass_pct}%</b> (+40 очков).
                      </p>
                    </div>
                    <button type="button" class="btn ${y?"outline":""} sm" data-start-exam="${g(f.id)}">
                      ${v.length>0?"Пройти ещё раз →":"Начать экзамен →"}
                    </button>
                  </article>
                `}).join("")}
          </div>

          <!-- История попыток экзаменов ученика -->
          <section class="card" style="margin-top:22px">
            <h3 style="margin:0 0 10px">📜 История ваших экзаменационных попыток (${i.length})</h3>
            ${t.studentId?i.length===0?'<p class="small muted" style="margin:0">Вы ещё не сдавали экзамены. Начните со Вступительного тестирования или экзамена первой главы.</p>':`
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
                    ${i.map(f=>{const v=r.find(w=>w.id===f.exam_id),b=f.recommended_level_id?n.find(w=>w.id===f.recommended_level_id):void 0,y=f.finished_at?new Date(f.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${g(v?.title||"Экзамен")}</b></td>
                            <td>#${f.attempt_no}</td>
                            <td><b>${f.score_pct??0}%</b></td>
                            <td>
                              ${v?.scope==="placement"?`<span class="badge ok">Рекомендован: ${g(b?.code||"L0")}</span>`:f.passed?'<span class="badge ok">✓ Сдан</span>':'<span class="badge danger-badge">Не сдан</span>'}
                            </td>
                            <td class="small muted">${g(y)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:'<p class="small muted" style="margin:0">Войдите в аккаунт, чтобы сохранять историю попыток и получать очки за экзамены.</p>'}
          </section>
        `,e.querySelector("#btn-start-placement")?.addEventListener("click",()=>{d&&o(d)}),e.querySelectorAll("[data-ex-filter]").forEach(f=>{f.addEventListener("click",()=>{this.scopeFilter=f.dataset.exFilter||"all",l()})}),e.querySelectorAll("[data-start-exam]").forEach(f=>{f.addEventListener("click",()=>{const v=r.find(b=>b.id===f.dataset.startExam);v&&o(v)})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async f=>{f.preventDefault();const v=new FormData(f.currentTarget);try{const b=v.get("chapter_id")?Number(v.get("chapter_id")):null;let y=null;b&&t.overview&&(y=t.overview.chapters.find(w=>w.id===b)?.module_id??null),await rl({scope:String(v.get("scope")||"group_custom"),title:String(v.get("title")||"").trim(),level_id:v.get("level_id")?Number(v.get("level_id")):null,module_id:y,chapter_id:b,question_count:Number(v.get("question_count")||10),time_limit_min:Number(v.get("time_limit_min")||15),pass_pct:Number(v.get("pass_pct")||80),status:"published",created_by:t.studentId}),this.flash="✓ Новый экзамен создан и опубликован!",await a()}catch(b){this.flash=`Ошибка создания экзамена: ${b.message}`,l()}})};l()}catch(r){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки экзаменов: ${g(r.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const al='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',Ht=[{id:"indigo",label:"Индиго",c1:"#3530b8",c2:"#ebb63f"},{id:"emerald",label:"Изумруд",c1:"#0f7a5e",c2:"#e8b84a"},{id:"sand",label:"Песок",c1:"#a8461f",c2:"#f2c14e"},{id:"sea",label:"Синева",c1:"#1868b7",c2:"#ffbf2e"},{id:"garnet",label:"Гранат",c1:"#962b50",c2:"#f0b84a"},{id:"night",label:"Ночь и золото",c1:"#1f2433",c2:"#e3b94a"}],Wt=[{id:"auto",label:"Как в системе"},{id:"light",label:"Светлая"},{id:"dark",label:"Тёмная"}],mt=[{id:"manrope",title:"Обычный",sub:"Manrope · по умолчанию",cssFont:"'Manrope', system-ui, sans-serif"},{id:"literata",title:"Книжный",sub:"Literata",cssFont:"'Literata', Georgia, serif"},{id:"ptserif",title:"Академический",sub:"PT Serif",cssFont:"'PT Serif', Georgia, serif"},{id:"golos",title:"Спокойный",sub:"Golos Text",cssFont:"'Golos Text', system-ui, sans-serif"}],gt=[{id:"amiri",label:"Amiri",cssFont:"'Amiri', 'Noto Naskh Arabic', serif"},{id:"scheherazade",label:"Scheherazade",cssFont:"'Scheherazade New', 'Amiri', serif"},{id:"notonaskh",label:"Noto Naskh",cssFont:"'Noto Naskh Arabic', 'Amiri', serif"}],ur=[{id:"normal",label:"Обычный"},{id:"large",label:"Крупнее"},{id:"xlarge",label:"Большой"}],hr="arabic_room_prefs_v1";class ol{prefs=this.loadLocal();mediaWatcherBound=!1;loadLocal(){const t={color:"emerald",mode:localStorage.getItem("ar_theme")==="dark"?"dark":"auto",uiFont:"manrope",arFont:"notonaskh",textScale:"normal",notificationsOn:!1};try{const r=localStorage.getItem(hr);if(!r)return t;const i=JSON.parse(r);return{color:Ht.some(n=>n.id===i.color)?i.color:t.color,mode:Wt.some(n=>n.id===i.mode)?i.mode:t.mode,uiFont:mt.some(n=>n.id===i.uiFont)?i.uiFont:t.uiFont,arFont:gt.some(n=>n.id===i.arFont)?i.arFont:t.arFont,textScale:ur.some(n=>n.id===i.textScale)?i.textScale:t.textScale,notificationsOn:!!i.notificationsOn}}catch{return t}}saveLocal(){try{localStorage.setItem(hr,JSON.stringify(this.prefs))}catch{}}init(){this.applyToDocument(),!this.mediaWatcherBound&&typeof window.matchMedia=="function"&&(this.mediaWatcherBound=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>this.applyToDocument()))}syncFromProfile(e){if(!e)return;let t=!1;e.theme&&Ht.some(r=>r.id===e.theme)&&e.theme!==this.prefs.color&&(this.prefs.color=e.theme,t=!0),e.theme_mode&&Wt.some(r=>r.id===e.theme_mode)&&e.theme_mode!==this.prefs.mode&&(this.prefs.mode=e.theme_mode,t=!0),t&&(this.saveLocal(),this.applyToDocument())}applyToDocument(){const e=document.documentElement,t=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches,r=this.prefs.mode==="dark"||this.prefs.mode==="auto"&&t;e.setAttribute("data-palette",this.prefs.color),r?e.setAttribute("data-theme","dark"):e.removeAttribute("data-theme");const i=mt.find(o=>o.id===this.prefs.uiFont)?.cssFont||mt[0].cssFont,n=gt.find(o=>o.id===this.prefs.arFont)?.cssFont||gt[2].cssFont,a=this.prefs.textScale==="xlarge"?"1.24":this.prefs.textScale==="large"?"1.12":"1";e.style.setProperty("--font-lesson",i),e.style.setProperty("--font-ar",n),e.style.setProperty("--lesson-scale",a),requestAnimationFrame(()=>{if(!document.body)return;const o=getComputedStyle(document.body).backgroundColor,c=document.querySelector('meta[name="theme-color"]');c&&o&&(c.content=o)})}async persistThemeToProfile(e){e&&await _.from("profiles").update({theme:this.prefs.color,theme_mode:this.prefs.mode}).eq("id",e)}async openModal(e){this.closeModal();let t=e.profile?.study_mode==="group"?"Учебная группа":"Самостоятельно";if(e.userId){const{data:l}=await _.from("group_members").select("groups(name)").eq("student_id",e.userId).limit(1),d=l?.[0]?.groups?.name;d?t=d:e.profile?.role==="admin"?t="Администратор":e.profile?.role==="teacher"&&(t="Преподаватель")}const r=document.createElement("div");r.className="settings-backdrop",r.id="arabic-room-settings-overlay";let i=e.profile?.full_name||"",n="";const a=()=>"Notification"in window?Notification.permission==="denied"?"Заблокированы в настройках браузера":Notification.permission==="granted"&&this.prefs.notificationsOn?"Включены на этом устройстве":"Выключены на этом устройстве":"Не поддерживаются в этом браузере",o=()=>{const l="Notification"in window&&Notification.permission==="granted"&&this.prefs.notificationsOn;r.innerHTML=`
        <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Настройки">
          <h2 class="settings-title">Настройки</h2>

          <div class="settings-section-label">Цвет</div>
          <div class="settings-color-grid">
            ${Ht.map(u=>`
              <button
                type="button"
                class="settings-color-card ${this.prefs.color===u.id?"active":""}"
                data-set-color="${u.id}"
                aria-pressed="${this.prefs.color===u.id}"
              >
                <i class="settings-swatch" style="background:linear-gradient(135deg, ${u.c1} 0 52%, ${u.c2} 52% 100%)"></i>
                <span>${g(u.label)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">Режим</div>
          <div class="settings-pills">
            ${Wt.map(u=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.mode===u.id?"active":""}"
                data-set-mode="${u.id}"
              >${g(u.label)}</button>
            `).join("")}
          </div>

          <div class="settings-section-label">Шрифт текста уроков</div>
          <div class="settings-font-grid">
            ${mt.map(u=>`
              <button
                type="button"
                class="settings-font-card ${this.prefs.uiFont===u.id?"active":""}"
                style="font-family:${u.cssFont}"
                data-set-uifont="${u.id}"
              >
                <b>${g(u.title)}</b>
                <span class="small muted">${g(u.sub)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">Арабский шрифт</div>
          <div class="settings-pills">
            ${gt.map(u=>`
              <button
                type="button"
                class="settings-pill ar-font-pill ${this.prefs.arFont===u.id?"active":""}"
                data-set-arfont="${u.id}"
              >
                <span class="ar" style="font-family:${u.cssFont};font-size:21px;line-height:1.2">الْحُسْنَى</span>
                <span>${g(u.label)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">Размер текста в уроках</div>
          <div class="settings-pills">
            ${ur.map(u=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.textScale===u.id?"active":""}"
                data-set-scale="${u.id}"
              >${g(u.label)}</button>
            `).join("")}
          </div>

          ${e.userId&&e.userEmail?`
            <div class="settings-section-label">Имя</div>
            <div class="settings-name-row">
              <input
                type="text"
                id="settings-name-input"
                class="settings-input"
                value="${g(i)}"
                maxlength="80"
                placeholder="Ваше имя"
              />
              <button type="button" class="settings-outline-gold" id="settings-save-name">Сохранить</button>
            </div>
            <div class="small muted" style="margin:6px 0 14px">
              Группа: <b style="color:var(--ink)">${g(t)}</b> · ${g(e.userEmail)}
            </div>
          `:""}

          <div class="settings-section-label">Уведомления</div>
          <div class="settings-notif-row">
            <div style="font-weight:700">${g(a())}</div>
            <button type="button" class="settings-outline-gold" id="settings-toggle-notif">
              ${l?"Выключить":"Включить"}
            </button>
          </div>
          <p class="small muted" style="margin:6px 0 18px">
            Сообщения учителя, новые задания и напоминание за день до срока.
          </p>

          ${n?`<div class="settings-flash">${g(n)}</div>`:""}

          <button type="button" class="btn gold settings-done-btn" id="settings-done">Готово</button>
        </div>
      `,r.querySelectorAll("[data-set-color]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.color=u.dataset.setColor,this.saveLocal(),this.applyToDocument(),this.persistThemeToProfile(e.userId),o()})}),r.querySelectorAll("[data-set-mode]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.mode=u.dataset.setMode,this.saveLocal(),this.applyToDocument(),this.persistThemeToProfile(e.userId),o()})}),r.querySelectorAll("[data-set-uifont]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.uiFont=u.dataset.setUifont,this.saveLocal(),this.applyToDocument(),o()})}),r.querySelectorAll("[data-set-arfont]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.arFont=u.dataset.setArfont,this.saveLocal(),this.applyToDocument(),o()})}),r.querySelectorAll("[data-set-scale]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.textScale=u.dataset.setScale,this.saveLocal(),this.applyToDocument(),o()})});const d=r.querySelector("#settings-name-input");d?.addEventListener("input",()=>{i=d.value}),r.querySelector("#settings-save-name")?.addEventListener("click",async()=>{if(!e.userId)return;const u=i.trim();if(u.length<2){n="Введите имя длиной не менее 2 символов.",o();return}const{error:m}=await _.from("profiles").update({full_name:u}).eq("id",e.userId);m?n=`Ошибка сохранения имени: ${m.message}`:(n="✓ Имя сохранено!",e.onProfileNameUpdated(u)),o()}),r.querySelector("#settings-toggle-notif")?.addEventListener("click",async()=>{if(!("Notification"in window)){n="Уведомления не поддерживаются вашим браузером.",o();return}if(this.prefs.notificationsOn&&Notification.permission==="granted"){this.prefs.notificationsOn=!1,this.saveLocal(),n="Уведомления на этом устройстве отключены.",o();return}await Notification.requestPermission()==="granted"?(this.prefs.notificationsOn=!0,this.saveLocal(),n="✓ Уведомления включены на этом устройстве!"):(this.prefs.notificationsOn=!1,this.saveLocal(),n="Разрешите уведомления для сайта в настройках браузера."),o()}),r.querySelector("#settings-done")?.addEventListener("click",()=>this.closeModal())};r.addEventListener("click",l=>{l.target===r&&this.closeModal()});const c=l=>{l.key==="Escape"&&(window.removeEventListener("keydown",c),this.closeModal())};window.addEventListener("keydown",c),document.body.appendChild(r),o()}closeModal(){document.getElementById("arabic-room-settings-overlay")?.remove()}}const ns=new ol,zt=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],pr={3:8,5:12,7:15,10:20},_t=20,It={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function de(s,e){const t=Math.abs(s)%10,r=Math.abs(s)%100;return t===1&&r!==11?e[0]:t>=2&&t<=4&&(r<10||r>=20)?e[1]:e[2]}function ll(s){if(s<=0)return"0 дней";const e=Math.round(s/30);return s<60?`${s} ${de(s,["день","дня","дней"])}`:e<24?`${e} мес.`:`${(e/12).toFixed(1).replace(".",",")} года`}function Yr(s="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:s})}catch{return new Date().toISOString().slice(0,10)}}const Qr="arabic_room_fav_words_v1";function ms(){try{const s=localStorage.getItem(Qr);return s?new Set(JSON.parse(s)):new Set}catch{return new Set}}function Xr(s){try{localStorage.setItem(Qr,JSON.stringify([...s]))}catch{}}async function Zr(s,e,t){const r=!t,i=ms();return r?i.add(e):i.delete(e),Xr(i),s&&(r?await _.from("favorite_words").upsert({student_id:s,word_id:e}):await _.from("favorite_words").delete().eq("student_id",s).eq("word_id",e)),r}async function fr(s,e="Europe/Moscow"){const t=Yr(e),[r,i,n]=await Promise.all([_.from("words").select("*").eq("status","published").order("id"),_.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),_.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number")]);if(r.error)throw r.error;const a=new Map((r.data??[]).map(y=>[y.id,y])),o=[],c=new Set,l=new Map;(n.data??[]).forEach((y,w)=>l.set(y.id,w));const d=[...i.data??[]].sort((y,w)=>(l.get(y.lesson_id)??9999)-(l.get(w.lesson_id)??9999)||y.sort-w.sort);for(const y of d){const w=a.get(y.word_id);w&&!c.has(w.id)&&(c.add(w.id),o.push(w))}for(const y of a.values())c.has(y.id)||(c.add(y.id),o.push(y));if(!s)return{words:o,progressMap:new Map,favorites:ms(),todayStr:t,todayLog:null,todayTraining:null,history:[]};const[u,m,h,p,f]=await Promise.all([_.from("word_progress").select("*").eq("student_id",s),_.from("favorite_words").select("word_id").eq("student_id",s),_.from("daily_log").select("*").eq("student_id",s).eq("day",t).maybeSingle(),_.from("training_log").select("*").eq("student_id",s).eq("day",t).maybeSingle(),_.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",s).order("reviewed_at",{ascending:!1}).limit(40)]),v=new Map((u.data??[]).map(y=>[y.word_id,y])),b=new Set((m.data??[]).map(y=>y.word_id));return Xr(b),{words:o,progressMap:v,favorites:b,todayStr:t,todayLog:h.data??null,todayTraining:p.data??null,history:f.data??[]}}function mr(s){return!!(s&&(s.stage>0||s.known))}function as(s){return!!(s&&(s.stage>=3||s.known))}function cl(s){return!!(s&&s.stage>=3)}function os(s){return!!(s&&s.stage>0&&(s.mistakes>=2||s.lapses>=1))}function Ge(s,e,t,r=999){return s.filter(i=>{const n=e.get(i.id);return!!(n&&n.stage>0&&n.next_review&&n.next_review<=t)}).sort((i,n)=>{const a=e.get(i.id),o=e.get(n.id),c=(a.next_review||"").localeCompare(o.next_review||"");return c!==0?c:(o.mistakes||0)-(a.mistakes||0)}).slice(0,r)}function kt(s,e,t,r=[]){const i=new Set(r),n=new Set;for(const o of s)mr(e.get(o.id))&&n.add(`${o.ar_plain}|${o.ru}`);const a=[];for(const o of s){if(a.length>=t)break;if(i.has(o.id)||mr(e.get(o.id)))continue;const c=`${o.ar_plain}|${o.ru}`;n.has(c)||(n.add(c),a.push(o))}return a}function Kt(s,e){return kt(s,e,99999).length}function gr(s,e){return e>_t?Math.max(3,Math.ceil(s/2)):s}function ls(s,e){const t=[];return s.length>0&&t.push("intro","speak","practice"),e.length>0&&t.push("review"),s.length>0&&t.push("final"),t}function vr(s){const{words:e,progressMap:t,todayStr:r,todayLog:i}=s,n=new Set(i?.review_ids??[]),a=[],o=new Set,c=d=>{a.length>=10||o.has(d.id)||(o.add(d.id),a.push(d))},l=!!i?.completed_at;for(const d of e){const u=t.get(d.id);if(!u||u.stage<=0||u.first_seen!==r)continue;const m=u.learned_at?Date.now()-Date.parse(u.learned_at):0;(l||m>=4*3600*1e3)&&c(d)}for(const d of Ge(e,t,r,30))n.has(d.id)||c(d);for(const d of e)os(t.get(d.id))&&c(d);for(const d of e)s.favorites.has(d.id)&&(t.get(d.id)?.stage??0)>0&&c(d);return a}async function dl(s){const{error:e}=await _.rpc("set_daily_goal",{g:s});if(e)throw e}async function ul(s,e){const{data:t,error:r}=await _.rpc("start_day",{p_new:s,p_review:e});if(r)throw r;return t}async function hl(s){const{data:e,error:t}=await _.rpc("day_step",{p_step:s});if(t)throw t;return e}async function pl(s){const{error:e}=await _.rpc("mark_word_known",{p_word_id:s});if(e)throw e}async function Vt(s){if(!s.length)return;const{error:e}=await _.rpc("record_words",{items:s});if(e)throw e}async function fl(s){const{data:e,error:t}=await _.rpc("complete_day",{p_accuracy:s});if(t)throw t;return e}async function ml(s,e){const{data:t,error:r}=await _.rpc("complete_training",{p_words:s,p_accuracy:e});if(r)throw r;return t}function ue(s){const e=[...s];for(let t=e.length-1;t>0;t--){const r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}function gl(s,e,t){const r=t==="ar"?s.ar_vocalized:s.ru,i=ue(e.filter(o=>o.id!==s.id).map(o=>t==="ar"?o.ar_vocalized:o.ru).filter(o=>o&&o!==r)),n=[];for(const o of i)if(n.includes(o)||n.push(o),n.length>=3)break;const a=ue([r,...n]);return{options:a,correctIdx:a.indexOf(r)}}function We(s,e,t){const r=s==="listen"&&!e.audio_url?"ar2ru":s,{options:i,correctIdx:n}=gl(e,t,r==="ru2ar"?"ar":"ru");return{kind:r,word:e,options:i,correctIdx:n}}class vl{recorder=new Jr;clip=null;openDailyNorm(e){this.close();const t=this.createBackdrop(),r=new Map(e.allWords.map(h=>[h.id,h]));let i={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},n=i.accuracy??null;const a=h=>h.map(p=>r.get(p)).filter(p=>!!p),o=()=>{const h=ls(i.new_ids,i.review_ids),p=h.find(b=>!i.steps[b]);if(!p){m();return}const f=h.indexOf(p)+1,v=h.length;if(p==="intro")d("intro",f,v);else if(p==="speak")d("speak",f,v);else if(p==="practice"){const b=a(i.new_ids),y=ue(b).map((S,A)=>We(A%2===0?"listen":"ar2ru",S,e.allWords)),w=ue(b).map(S=>We("ru2ar",S,e.allWords));y.length>1&&w[0]?.word.id===y[y.length-1]?.word.id&&w.push(w.shift()),u("practice",[...y,...w],f,v,!1)}else if(p==="review"){const b=a(i.review_ids),y=["ar2ru","ru2ar","listen"],w=ue(b).map((S,A)=>We(y[A%3],S,e.allWords));u("review",w,f,v,!0)}else{const b=a(i.new_ids),y=ue(b).map(w=>We("ru2ar",w,e.allWords));u("final",y,f,v,!1)}},c=async h=>{e.extraMode?i.steps[h]=!0:i=await hl(h)},l=(h,p,f)=>`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${Math.round((h-1)/Math.max(1,p)*100)}%"></i></div>
          <span class="small muted" style="font-weight:700">${h}/${p} · ${g(f)}</span>
        </div>
      `,d=(h,p,f)=>{let v=0;const b=()=>{const y=a(i.new_ids);if(v>=y.length){c(h).then(o);return}const w=y[v];this.clearClip(),t.innerHTML=`
          <div class="card srs-modal">
            ${l(p,f,It[h])}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${h==="intro"?"Новое слово":"Произношение: слово"} ${v+1} из ${y.length}
            </div>

            <div class="ar srs-big-word">${g(j(w.ar_vocalized,e.harakatMode))}</div>
            ${w.transcription?`<div class="small muted" style="text-align:center">[${g(w.transcription)}]</div>`:""}
            <div class="srs-word-ru">${g(w.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="Прослушать">
                ${q}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${w.root?`<span class="small muted">Корень: <b class="ar" style="font-size:18px">${g(w.root)}</b></span>`:""}
              ${w.plural_ar?`<span class="small muted">Мн. ч.: <b class="ar" style="font-size:18px">${g(j(w.plural_ar,e.harakatMode))}</b></span>`:""}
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
                ${v+1<y.length?h==="intro"?"Дальше →":"Получилось, дальше →":h==="intro"?"К произношению →":"К практике →"}
              </button>
              ${h==="intro"&&!e.extraMode&&y.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       Уже знаю это слово (не повторять)
                     </button>`:""}
            </div>
          </div>
        `,t.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),t.querySelector("#srs-say-word")?.addEventListener("click",()=>{C.speakArabic(w.ar_vocalized,"m",w.audio_url)}),h==="intro"&&C.speakArabic(w.ar_vocalized,"m",w.audio_url);const S=t.querySelector("#srs-rec-btn");S?.addEventListener("click",async()=>{if(this.recorder.isRecording){S.disabled=!0,S.textContent="Обработка…";try{this.clip=await this.recorder.stop();const A=t.querySelector("#srs-rec-slot");A&&this.clip&&(A.innerHTML=`<audio controls autoplay src="${g(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}S.disabled=!1,S.textContent="🎙 Записать ещё раз";return}try{C.stop(),await this.recorder.start(),S.textContent="■ Остановить запись"}catch{S.textContent="Нет доступа к микрофону"}}),t.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{await pl(w.id),i.new_ids=i.new_ids.filter(A=>A!==w.id),b()}),t.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),v++,b()})};b()},u=(h,p,f,v,b)=>{this.mountQuizLoop({backdrop:t,questions:p,harakatMode:e.harakatMode,headerHtml:y=>l(f,v,`${It[h]} (${y+1}/${p.length})`),askSelfRating:b,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(y,w)=>{t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Сохраняем результаты…</p></div>';const S=y.size,A=[...y.values()].filter(Boolean).length;if(h==="review"){const T=[...y.entries()].map(([R,N])=>({id:R,ok:N,r:N?w.get(R)??2:0}));await Vt(T)}else if(h==="final"){n=S>0?Math.round(A/S*100):100;const T=[...y.entries()].map(([R,N])=>({id:R,ok:N,new:!0}));await Vt(T)}await c(h),o()}})},m=async()=>{t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Завершаем дневную норму…</p></div>';let h=e.currentStreak;!e.extraMode&&!i.completed_at&&(i=await fl(n??100),h=Math.max(1,e.currentStreak||1));const p=a(i.new_ids);t.innerHTML=`
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${e.extraMode?"Дополнительные слова выучены!":"Сегодняшняя норма выполнена!"}
          </h2>
          <p class="muted" style="margin:0">
            ${e.extraMode?`Новых слов: ${p.length}`:`Новых слов: ${p.length} · повторено: ${i.review_ids.length}${i.accuracy!=null?` · точность ${i.accuracy}%`:""}`}
          </p>
          ${e.extraMode?"":`<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${h} ${de(h,["день","дня","дней"])} подряд</span>
                   <span class="badge ok">+50 очков</span>
                 </div>`}

          ${p.length?`
            <h3 style="text-align:left;margin:20px 0 8px">Слова сессии</h3>
            <div class="list-stack" style="text-align:left">
              ${p.map(f=>`
                <div class="admin-item-row" style="padding:10px 14px">
                  <div class="row">
                    <button type="button" class="icon-btn" data-done-say="${f.id}">${q}</button>
                    <b>${g(f.ru)}</b>
                  </div>
                  <span class="ar" style="font-size:25px;color:var(--brand)">${g(j(f.ar_vocalized,e.harakatMode))}</span>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="list-stack" style="margin-top:18px">
            ${e.onStartExtra?'<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">Ещё 3 слова</button>':""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">Готово</button>
          </div>
        </div>
      `,t.querySelectorAll("[data-done-say]").forEach(f=>{f.addEventListener("click",()=>{const v=r.get(Number(f.dataset.doneSay));v&&C.speakArabic(v.ar_vocalized,"m",v.audio_url)})}),t.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),t.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};o()}openWorkout(e){this.close();const t=this.createBackdrop(),r=["ar2ru","ru2ar","listen"],i=e.allWords.length>=4?e.allWords:e.targetWords,n=ue(e.targetWords).map((a,o)=>We(r[o%3],a,i));this.mountQuizLoop({backdrop:t,questions:n,harakatMode:e.harakatMode,headerHtml:a=>`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${Math.round(a/Math.max(1,n.length)*100)}%"></i></div>
            <span class="small muted" style="font-weight:700">${a+1}/${n.length} · ${g(e.title)}</span>
          </div>
        `,askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(a,o)=>{const c=a.size,l=[...a.values()].filter(Boolean).length,d=c>0?Math.round(l/c*100):100;if(e.studentSignedIn){t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Сохраняем прогресс…</p></div>';const u=[...a.entries()].map(([m,h])=>({id:m,ok:h,r:h?o.get(m)??2:0}));await Vt(u),e.isOfficialDailyTraining&&await ml(c,d)}t.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${g(e.title)} завершена!</h2>
            <p class="muted" style="margin:0">Верно: <b>${l}</b> из <b>${c}</b> · точность <b>${d}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 очков опыта</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">Готово</button>
          </div>
        `,t.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let t=0,r=null;const i=new Map,n=new Map,a=()=>{if(t>=e.questions.length){e.onComplete(i,n);return}const o=e.questions[t],c=r!==null,l=c&&r===o.correctIdx;e.backdrop.innerHTML=`
        <div class="card srs-modal">
          ${e.headerHtml(t)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${o.kind==="listen"?"Прослушайте слово и выберите перевод":o.kind==="ar2ru"?"Выберите верный перевод слова":"Как сказать по-арабски?"}
          </div>

          ${o.kind==="listen"?`<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${q}</button>
                 </div>`:o.kind==="ar2ru"?`<div class="ar srs-big-word">${g(j(o.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${q} Слушать</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${g(o.word.ru)}</div>`}

          <div class="options-grid">
            ${o.options.map((d,u)=>{let m="opt-btn";c&&(u===o.correctIdx?m+=" correct":u===r&&(m+=" wrong"));const h=/[\u0600-\u06FF]/.test(d);return`
                  <button type="button" class="${m}" data-srs-opt="${u}" ${c?"disabled":""}>
                    ${h?`<span class="ar" style="font-size:24px">${g(j(d,e.harakatMode))}</span>`:g(d)}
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
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{C.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url)}),!c&&o.kind==="listen"&&C.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(d=>{d.addEventListener("click",()=>{r=Number(d.dataset.srsOpt);const u=r===o.correctIdx;i.has(o.word.id)?u||i.set(o.word.id,!1):i.set(o.word.id,u),C.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url),a()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(d=>{d.addEventListener("click",()=>{n.set(o.word.id,Number(d.dataset.srsRate)),r=null,t++,a()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{r=null,t++,a()})};a()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),C.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const vt=new vl;class yl{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,t){e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка словаря и системы повторения…</p></div>';try{let r=await fr(t.studentId,t.profile?.tz||"Europe/Moscow");const i=async()=>{await t.onProfileUpdated(),r=await fr(t.studentId,t.profile?.tz||"Europe/Moscow"),n()},n=()=>{const a=r.words.filter(d=>os(r.progressMap.get(d.id))),o=r.words.filter(d=>r.favorites.has(d.id)),c=r.words.filter(d=>{const u=r.progressMap.get(d.id);return!!(u&&u.stage>0&&u.stage<3&&!u.known)}),l=r.words.filter(d=>as(r.progressMap.get(d.id)));e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)"><b>${g(this.flash)}</b></div>`:""}

          <!-- Верхний блок: Ежедневная норма + Тренировка дня (точно по эталону движка) -->
          <div class="srs-top-cards">
            ${this.renderDailyNormCard(r,t)}
            ${this.renderTrainingOfDayCard(r,t)}
          </div>

          <!-- Переключатель разделов Части 7 ТЗ: Личный словарь / Статистика и история -->
          <nav class="lesson-tabs" style="margin:22px 0 14px">
            <button type="button" class="ltab ${this.subTab==="dictionary"?"active":""}" data-srs-sub="dictionary">
              📖 Личный словарь (${r.words.length})
            </button>
            <button type="button" class="ltab ${this.subTab==="stats"?"active":""}" data-srs-sub="stats">
              📊 Статистика запоминания и история (${r.history.length})
            </button>
          </nav>

          ${this.subTab==="dictionary"?this.renderPersonalDictionary(r,t,{favWords:o,difficultWords:a,learningWords:c,learnedWords:l}):this.renderRetentionStatsAndHistory(r,t,{favCount:o.length,difficultCount:a.length,learningCount:c.length,learnedCount:l.length})}
        `,this.bindEvents(e,r,t,n,i,{favWords:o,difficultWords:a,learningWords:c,learnedWords:l})};n()}catch(r){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${g(r.message)}</p></div>`}}renderDailyNormCard(e,t){const r=t.profile?.daily_goal||null,i=Math.max(1,Kt(e.words,e.progressMap));if(!r||this.choosingGoal)return`
        <section class="card srs-norm-card">
          <span class="badge warn">Ежедневная норма</span>
          <h2 style="margin:10px 0 6px;font-size:22px">Сколько новых слов в день?</h2>
          <p class="muted small" style="margin:0 0 14px">
            Выберите уровень, который вам по силам. Его можно сменить в любое время.
          </p>

          <div class="srs-goals-grid">
            ${zt.map(y=>`
              <button
                type="button"
                class="srs-goal-card ${r===y.goal?"active":""}"
                data-pick-goal="${y.goal}"
              >
                <b style="font-size:18px">${g(y.title)}</b>
                <span style="font-weight:600">${y.goal} ${de(y.goal,["слово","слова","слов"])} в день</span>
                <span class="small muted">
                  около ${y.minutes} мин в день · доступный словарь за ${ll(Math.ceil(i/y.goal))}
                </span>
              </button>
            `).join("")}
          </div>

          ${r?'<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">Отмена</button></div>':""}
        </section>
      `;const n=zt.find(y=>y.goal===r)||zt[0],a=e.words.filter(y=>as(e.progressMap.get(y.id))).length,o=e.words.filter(y=>cl(e.progressMap.get(y.id))).length,c=Ge(e.words,e.progressMap,e.todayStr,999).length,l=e.todayLog,d=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${g(n.title)} · ${r} ${de(r,["слово","слова","слов"])} в день</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">Изменить уровень</button>
      </div>
    `,u=`
      <p class="muted small" style="margin:12px 0 0">
        Всего выучено: <b style="color:var(--ink)">${a}</b> из ${e.words.length} · на повторение сегодня: <b style="color:var(--ink)">${c}</b><br />
        закреплено повторением: <b style="color:var(--ink)">${o}</b>
      </p>
      <div style="margin-top:8px">
        ${c>0?`<span class="badge ${c>_t?"danger-badge":"warn"}">Ждут повторения: <b>${c}</b></span>`:'<span class="badge ok">Повторений нет, всё вовремя ✓</span>'}
      </div>
      ${c>_t?`<p class="muted small" style="margin:8px 0 0">
               Много слов ждут повторения, поэтому новых слов сегодня меньше. Так слова быстрее дойдут до «выучено».
             </p>`:""}
    `;if(l?.completed_at){const y=Kt(e.words,e.progressMap)>0&&c<=_t;return`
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
      `}let m=0,h=0,p=[];if(l?(m=l.new_ids.length,h=l.review_ids.length,p=ls(l.new_ids,l.review_ids).map(y=>[It[y],!!l.steps[y]])):(m=kt(e.words,e.progressMap,gr(r,c)).length,h=Ge(e.words,e.progressMap,e.todayStr,pr[r]).length,p=ls(Array.from({length:m},(y,w)=>w),Array.from({length:h},(y,w)=>w)).map(y=>[It[y],!1])),m===0&&h===0)return`
        <section class="card srs-norm-card">
          ${d}
          <h3 style="margin:14px 0 4px">Все доступные слова программы освоены!</h3>
          <p class="muted small" style="margin:0">Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра.</p>
          ${u}
        </section>
      `;const f=p.filter(([,y])=>y).length,v=Math.max(1,p.length),b=2*Math.PI*34;return`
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
                stroke-dasharray="${b*f/v} ${b}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${f}/${v}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              Сегодня: ${m} ${de(m,["новое слово","новых слова","новых слов"])}${h>0?` и ${h} на повторение`:""}
            </h3>
            <p class="muted small" style="margin:0">Пройдите все шаги, чтобы закрыть дневную норму и получить +50 очков.</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${p.map(([y,w])=>`
            <span class="srs-step-chip ${w?"done":""}">
              <i>${w?"✓":"•"}</i> ${g(y)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${f>0?"Продолжить норму →":"Начать ежедневную норму"}
        </button>

        ${u}
      </section>
    `}renderTrainingOfDayCard(e,t){const r=vr(e),i=!!e.todayTraining,n=r.length;return`
      <section class="card srs-train-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge warn">Тренировка дня</span>
          ${i?'<span class="badge ok">✓ Выполнена сегодня</span>':""}
        </div>

        ${t.studentId?n===0&&!i?`<p class="muted small" style="margin:12px 0 0">
                 Пока тренировать нечего. Сначала выполните сегодняшнюю Ежедневную норму — выученные слова и те, что давались трудно, появятся здесь для закрепления.
               </p>`:`<p class="muted small" style="margin:12px 0 16px">
                 ${n>0?`${n} ${de(n,["слово","слова","слов"])}: свежие слова и те, что давались трудно. ${i?"Можно пройти ещё раз (очки за сегодня уже получены).":"За тренировку +10 очков."}`:"На сегодня все свежие и сложные слова повторены!"}
               </p>
               ${n>0?`<button type="button" class="btn ${i?"outline":""}" id="srs-start-training">
                        ${i?"Пройти ещё раз":"Начать тренировку"}
                      </button>`:""}`:`<p class="muted small" style="margin:12px 0 14px">
                 Войдите в аккаунт и выберите уровень ежедневной нормы, чтобы система автоматически подбирала свежие и сложные слова для закрепления (+10 очков).
               </p>
               <button type="button" class="btn outline sm" id="srs-goto-signin">Войти в аккаунт</button>`}
      </section>
    `}renderPersonalDictionary(e,t,r){const i=this.filter==="favorites"?r.favWords:this.filter==="difficult"?r.difficultWords:this.filter==="learning"?r.learningWords:this.filter==="learned"?r.learnedWords:e.words,n=this.searchQuery.trim().toLowerCase(),a=n?i.filter(o=>o.ru.toLowerCase().includes(n)||o.ar_vocalized.includes(n)||o.ar_plain.includes(n)||o.root&&o.root.includes(n)||o.transcription&&o.transcription.toLowerCase().includes(n)):i;return`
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
            value="${g(this.searchQuery)}"
          />
        </div>
      </div>

      ${a.length===0?'<div class="card"><p class="muted" style="margin:0">В этой категории пока нет слов.</p></div>':`
        <div class="vocab-grid">
          ${a.map(o=>{const c=e.progressMap.get(o.id),l=e.favorites.has(o.id);return this.renderWordCard(o,c,l,t.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,t,r,i){let n='<span class="badge">Новое</span>';t?.known||t&&t.stage>=3?n=`<span class="badge ok">✓ Выучено${t.interval_days?` · ${t.interval_days} дн.`:""}</span>`:t&&t.stage>0&&(n=`<span class="badge warn">Этап ${t.stage}/5${t.next_review?` · повт. ${t.next_review.slice(5)}`:""}</span>`);const a=os(t)?`<span class="badge danger-badge" title="Ошибок: ${t?.mistakes??0}">🔥 Сложное</span>`:"";return`
      <article class="card vocab-card">
        <div class="row" style="justify-content:space-between">
          <div class="row" style="gap:6px">
            ${n}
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
              ${q}
            </button>
          </div>
        </div>

        <div class="ar vocab-ar">${g(j(e.ar_vocalized,i))}</div>
        ${e.transcription?`<div class="small muted">[${g(e.transcription)}]</div>`:""}
        <div class="vocab-ru">${g(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${g(fs(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>Корень: <b class="ar">${g(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>Мн. ч.: <b class="ar">${g(j(e.plural_ar,i))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,t,r){const i=Math.max(1,e.words.length),n=Math.max(0,e.words.length-r.learningCount-r.learnedCount),a=e.history.filter(l=>l.is_correct).length,o=e.history.length>0?Math.round(a/e.history.length*100):100,c=new Map(e.words.map(l=>[l.id,l]));return`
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
            <div class="progress-track"><i style="width:${Math.round(r.learnedCount/i*100)}%;background:var(--ok)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>🌱 Первичное закрепление (интервал 1–6 дней)</span>
              <b>${r.learningCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(r.learningCount/i*100)}%;background:var(--gold)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>📖 Новые слова в очереди программы</span>
              <b>${n}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(n/i*100)}%"></i></div>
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
                        <td class="ar" style="font-size:21px">${g(d?j(d.ar_vocalized,t.harakatMode):"—")}</td>
                        <td>${g(d?.ru||"—")}</td>
                        <td>${l.is_correct?`<span class="badge ok">✓ Верно${l.rating===3?" · Легко":l.rating===1?" · Трудно":""}</span>`:'<span class="badge danger-badge">✕ Ошибка</span>'}</td>
                        <td class="small muted">${l.stage_before??0} → <b>${l.stage_after??0}</b></td>
                        <td class="small muted">${g(u)}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `}bindEvents(e,t,r,i,n,a){e.querySelectorAll("[data-srs-sub]").forEach(l=>{l.addEventListener("click",()=>{this.subTab=l.dataset.srsSub||"dictionary",i()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",r.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,i()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,i()}),e.querySelectorAll("[data-pick-goal]").forEach(l=>{l.addEventListener("click",async()=>{if(!r.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",r.onRequireSignIn();return}const d=Number(l.dataset.pickGoal);try{await dl(d),this.choosingGoal=!1,this.flash=t.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${d} ${de(d,["новое слово","новых слова","новых слов"])} в день!`,await n()}catch(u){this.flash=`Ошибка сохранения уровня: ${u.message}`,await n()}})});const o=()=>{const l=kt(t.words,t.progressMap,3,t.todayLog?.new_ids??[]);if(!l.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,r);return}vt.openDailyNorm({log:{student_id:r.studentId||"",day:t.todayStr,goal:3,new_ids:l.map(d=>d.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:t.words,harakatMode:r.harakatMode,currentStreak:r.profile?.streak??0,onFinished:n})};e.querySelector("#srs-start-extra")?.addEventListener("click",o),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!r.studentId||!r.profile?.daily_goal){r.onRequireSignIn();return}try{let l=t.todayLog;if(!l){const d=r.profile.daily_goal,u=Ge(t.words,t.progressMap,t.todayStr,999).length,m=kt(t.words,t.progressMap,gr(d,u)),h=Ge(t.words,t.progressMap,t.todayStr,pr[d]);l=await ul(m.map(p=>p.id),h.map(p=>p.id))}vt.openDailyNorm({log:l,extraMode:!1,allWords:t.words,harakatMode:r.harakatMode,currentStreak:r.profile.streak,onFinished:n,onStartExtra:Kt(t.words,t.progressMap)>l.new_ids.length?o:void 0})}catch(l){this.flash=`Не удалось запустить норму: ${l.message}`,await n()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const l=vr(t);l.length&&vt.openWorkout({title:"Тренировка дня",targetWords:l,allWords:t.words,harakatMode:r.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!t.todayTraining,studentSignedIn:!!r.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-filter]").forEach(l=>{l.addEventListener("click",()=>{this.filter=l.dataset.dictFilter||"all",i()})});const c=e.querySelector("#srs-dict-search");c?.addEventListener("input",()=>{this.searchQuery=c.value;const l=c.selectionStart??this.searchQuery.length;i();const d=e.querySelector("#srs-dict-search");d&&(d.focus(),d.setSelectionRange(l,l))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const d=(this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:t.words).slice(0,12);d.length<2||vt.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:d,allWords:t.words,harakatMode:r.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!r.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-say]").forEach(l=>{l.addEventListener("click",()=>{const d=t.words.find(u=>u.id===Number(l.dataset.dictSay));d&&C.speakArabic(d.ar_vocalized,"m",d.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(l=>{l.addEventListener("click",async()=>{const d=Number(l.dataset.toggleFav),u=t.favorites.has(d),m=await Zr(r.studentId,d,u);m?t.favorites.add(d):t.favorites.delete(d),l.textContent=m?"★":"☆",l.classList.toggle("fav-active",m)})})}}const bl={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function wl(s,e){const t=e.profile,r=e.overview,i=Yr(t?.tz||"Europe/Moscow"),[n,a,o,c,l]=await Promise.all([_.from("lesson_progress").select("*").eq("student_id",e.userId),_.from("word_progress").select("*").eq("student_id",e.userId),_.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),_.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),_.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",i).maybeSingle()]),d=ps(),u=n.data??[],m=new Set,h=new Set;for(const[O,ge]of Object.entries(d)){const gs=Number(O);ge.best_score>=70&&m.add(gs),ge.golden&&h.add(gs)}for(const O of u)(O.best_score>=70||O.completed_at)&&m.add(O.lesson_id),O.golden&&h.add(O.lesson_id);const p=(r?.lessons??[]).filter(O=>O.status==="published"),f=Math.max(1,p.length),v=Math.min(100,Math.round(m.size/f*100)),b=a.data??[],y=b.filter(O=>as(O)).length,w=b.filter(O=>O.stage>0&&O.stage<3&&!O.known).length,S=o.data??[],A=S.filter(O=>O.passed&&O.exams?.scope!=="placement").length,T=c.data??[],R=T.filter(O=>O.day===i).reduce((O,ge)=>O+ge.amount,0),N=!!l.data?.completed_at,L=r?.levels.find(O=>O.id===t?.current_level_id)||r?.levels.find(O=>O.number===0)||null,Pe=r?.modules.find(O=>O.id===t?.current_module_id)||r?.modules.find(O=>O.level_id===L?.id)||null,ot=p.find(O=>!m.has(O.id))||p[0]||null;let je="Персональная рекомендация",Ne="Продолжайте движение по программе",qe="Выберите следующий урок или выполните тренировку слов.",Ue="К программе →",De=()=>e.onOpenTab("program");t?.placement_completed_at?!t?.daily_goal||!N?(je="Ежедневная привычка",Ne=t?.daily_goal?"Закройте сегодняшнюю Ежедневную норму слов":"Выберите комфортный темп изучения слов",qe="Интервальное повторение закрепляет лексику в долговременной памяти и приносит +50 очков опыта в день.",Ue="🗂 Открыть Ежедневную норму →",De=()=>e.onOpenTab("words")):ot&&!m.has(ot.id)?(je="Следующий урок по программе",Ne=ot.title,qe="Пройдите диалог, словарь, грамматику и закройте итоговую проверку на 90%+, чтобы урок стал золотым.",Ue="📖 Открыть урок →",De=()=>e.onOpenLesson(ot)):(je="Контроль знаний",Ne="Проверьте себя на экзамене главы или модуля",qe="Все доступные уроки пройдены — закрепите успех контрольным экзаменом с таймером (+40 очков).",Ue="🎓 Перейти к экзаменам →",De=()=>e.onOpenTab("exams")):(je="Шаг 1 · Определение уровня",Ne="Пройдите Вступительное тестирование",qe="Узнайте свой точный стартовый уровень (от письменности Уровня 0 до среднего Уровня 5), чтобы не тратить время на уже знакомые темы.",Ue="🧭 Определить мой уровень →",De=()=>e.onOpenTab("exams"));const ri=t?.role==="admin"?"Администратор":t?.role==="teacher"?"Преподаватель":"Ученик";s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${g(e.flash)}</div>`:""}

    <!-- Шапка профиля -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between">
        <div>
          <div class="row" style="gap:8px">
            <span class="badge ok">Режим: ${t?.study_mode==="group"?"В группе с преподавателем":"Самостоятельное обучение"}</span>
            <span class="badge">${ri}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${g(t?.full_name||e.userEmail)}</h1>
          <p class="small muted" style="margin:0">
            Текущий уровень: <b style="color:var(--ink)">${g(L?.title||"Уровень 0")}</b>
            ${Pe?` · Изучаемый модуль: <b style="color:var(--ink)">${g(Pe.title)}</b>`:""}
          </p>
        </div>
        <div class="row">
          <button type="button" class="btn outline sm" id="cab-open-placement">🧭 Сменить / проверить уровень</button>
          <button type="button" class="btn outline sm" id="btn-signout">Выйти</button>
        </div>
      </div>

      <!-- Прогресс прохождения доступной программы -->
      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>Процент прохождения доступных уроков</span>
          <b>${m.size} из ${p.length} уроков (${v}%)</b>
        </div>
        <div class="progress-track"><i style="width:${v}%;background:var(--ok)"></i></div>
      </div>
    </section>

    <!-- Персональная рекомендация -->
    <section class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)">
      <div class="row" style="justify-content:space-between">
        <div>
          <span class="badge ok">${g(je)}</span>
          <h3 style="margin:8px 0 4px">${g(Ne)}</h3>
          <p class="small muted" style="margin:0">${g(qe)}</p>
        </div>
        <button type="button" class="btn gold" id="cab-rec-btn">${g(Ue)}</button>
      </div>
    </section>

    <!-- Ключевые показатели ученика (п. 13 ТЗ) -->
    <div class="grid" style="margin-top:0;margin-bottom:16px">
      <div class="card">
        <div class="small muted">Пройдено уроков</div>
        <div style="font-size:30px;font-weight:800">${m.size}</div>
        <div class="small muted">Золотых уроков (90%+): <b>${h.size}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Словарный запас</div>
        <div style="font-size:30px;font-weight:800;color:var(--ok)">${y}</div>
        <div class="small muted">Выучено · На закреплении: <b>${w}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Экзамены и зачёты</div>
        <div style="font-size:30px;font-weight:800">${A}</div>
        <div class="small muted">Успешно сдано · Попыток: <b>${S.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Ежедневная активность</div>
        <div style="font-size:30px;font-weight:800;color:var(--brand)">🔥 ${t?.streak??0} дн.</div>
        <div class="small muted">Всего очков: <b>${t?.xp??0}</b> · За сегодня: <b>+${R}</b></div>
      </div>
    </div>

    <!-- Группа преподавателя и история занятий -->
    <div class="srs-top-cards">
      <section class="card">
        <h3 style="margin:0 0 10px">📅 История занятий и активности</h3>
        ${T.length===0&&S.length===0?'<p class="small muted" style="margin:0">Завершите первый урок, ежедневную норму или вступительный тест — здесь появится хронология ваших занятий.</p>':`
          <div class="list-stack">
            ${T.map(O=>{const ge=new Date(O.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"});return`
                  <div class="admin-item-row" style="padding:10px 12px">
                    <div>
                      <b>${g(bl[O.source]||O.source)}</b>
                      <div class="small muted">${g(ge)}</div>
                    </div>
                    <span class="badge ok">+${O.amount} XP</span>
                  </div>
                `}).join("")}
          </div>
        `}
      </section>

      <div class="list-stack">
        <section class="card">
          <h3 style="margin:0 0 6px">👨‍🏫 Учебная группа преподавателя</h3>
          <p class="small muted" style="margin:0 0 10px">
            Если вы учитесь с наставником, введите 6-значный код приглашения вашей группы:
          </p>
          <form id="join-group-form" class="row">
            <input
              name="code"
              placeholder="КОД ГРУППЫ"
              maxlength="12"
              class="admin-select"
              style="width:160px;text-transform:uppercase;font-weight:700"
            />
            <button class="btn sm" type="submit">Вступить</button>
          </form>
        </section>

        ${t&&t.role!=="admin"?`
          <section class="card">
            <h3 style="margin:0 0 6px">Управление платформой</h3>
            <p class="small muted" style="margin:0 0 10px">Для первого владельца проекта (пока администратор не назначен):</p>
            <button type="button" class="btn gold sm" id="btn-claim-admin">Стать Администратором</button>
          </section>
        `:""}
      </div>
    </div>
  `,s.querySelector("#btn-signout")?.addEventListener("click",e.onSignOut),s.querySelector("#btn-claim-admin")?.addEventListener("click",e.onClaimAdmin),s.querySelector("#cab-open-placement")?.addEventListener("click",()=>e.onOpenTab("exams")),s.querySelector("#cab-rec-btn")?.addEventListener("click",De)}class _l{selectedIndex=0;selectedForm="isolated";mount(e,t){const r=t.letters??[],i=t.harakat??[],n=t.audio_map??{};if(!r.length){e.innerHTML='<p class="muted">Материалы алфавита ещё не добавлены.</p>';return}const a=()=>{const o=r[this.selectedIndex]||r[0],c=[["isolated","Отдельно"],["initial","В начале"],["medial","В середине"],["final","В конце"]],l=o.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${r.map((u,m)=>`
            <button type="button" class="alpha-tab ${m===this.selectedIndex?"active":""}" data-letter-idx="${m}">
              <span class="ar alpha-tab-char">${g(u.char)}</span>
              <span>${g(u.name_ru)}</span>
            </button>
          `).join("")}
        </div>

        <div class="card alpha-spotlight">
          <div class="alpha-main">
            <div class="alpha-glyph-box">
              <div class="ar alpha-big-glyph">${g(o.char)}</div>
              <button type="button" class="btn outline sm" data-speak="${g(o.name_ar)}">
                ${q} <span>${g(o.name_ru)} (${g(o.name_ar)})</span>
              </button>
            </div>
            <div class="alpha-details">
              <div class="row">
                <span class="badge ${o.connects_left?"ok":"warn"}">
                  ${o.connects_left?"✓ Соединяется с обеих сторон":"⊘ Не соединяется слева"}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">Звучание: ${g(o.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${g(o.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">4 позиции в слове (нажмите для прописи):</div>
              <div class="forms-grid">
                ${c.map(([u,m])=>`
                  <button type="button" class="form-box ${this.selectedForm===u?"active":""}" data-form-key="${u}">
                    <span class="ar form-glyph">${g(o.forms[u])}</span>
                    <span class="small muted">${m}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">Чтение слогов с краткими гласными (нажмите, чтобы услышать):</div>
              <div class="row">
                ${o.syllables.map(u=>`
                  <button type="button" class="syllable-btn" data-speak="${g(u)}">
                    <span class="ar">${g(u)}</span>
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
              <p class="small muted" style="margin:2px 0 0">Обведите форму «${g(l)}» пальцем, стилусом или мышью по контуру на строке.</p>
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
                  <b>${g(u.name)}</b>
                  <button type="button" class="syllable-btn sm" data-speak="${g(u.sample)}">
                    <span class="ar">${g(u.sample)}</span>
                  </button>
                </div>
                <p class="small muted" style="margin:8px 0 0">${g(u.desc)}</p>
              </div>
            `).join("")}
          </div>
        `:""}
      `,e.querySelectorAll("[data-letter-idx]").forEach(u=>{u.addEventListener("click",()=>{this.selectedIndex=Number(u.dataset.letterIdx||0),this.selectedForm="isolated",a()})}),e.querySelectorAll("[data-form-key]").forEach(u=>{u.addEventListener("click",()=>{this.selectedForm=u.dataset.formKey||"isolated",a()})}),e.querySelectorAll("[data-speak]").forEach(u=>{u.addEventListener("click",()=>{const m=u.dataset.speak||"";C.speakArabic(m,"m",n[m]||null)})});const d=e.querySelector("#trace-canvas");d&&(this.initTracingCanvas(d,l),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(d,l)}))};a()}initTracingCanvas(e,t){const r=e.getContext("2d");if(!r)return;const i=e.width,n=e.height;r.clearRect(0,0,i,n),r.save(),r.strokeStyle="rgba(15, 110, 86, 0.25)",r.setLineDash([8,6]),r.lineWidth=2,r.beginPath(),r.moveTo(32,n*.68),r.lineTo(i-32,n*.68),r.stroke(),r.setLineDash([]),r.fillStyle="rgba(15, 110, 86, 0.55)",r.font="600 13px Manrope, sans-serif",r.textAlign="right",r.fillText("← направление письма справа налево",i-36,26),r.fillStyle="rgba(15, 110, 86, 0.16)",r.font='700 126px "Noto Naskh Arabic", "Amiri", serif',r.textAlign="center",r.textBaseline="alphabetic",r.direction="rtl",r.fillText(t,i/2,n*.68),r.restore();let a=!1;const o=l=>{const d=e.getBoundingClientRect();return{x:(l.clientX-d.left)*e.width/d.width,y:(l.clientY-d.top)*e.height/d.height}};e.onpointerdown=l=>{a=!0,e.setPointerCapture(l.pointerId);const d=o(l);r.strokeStyle="#0f6e56",r.lineWidth=7,r.lineCap="round",r.lineJoin="round",r.beginPath(),r.moveTo(d.x,d.y)},e.onpointermove=l=>{if(!a)return;const d=o(l);r.lineTo(d.x,d.y),r.stroke()};const c=()=>{a=!1};e.onpointerup=c,e.onpointercancel=c}}class kl{tab="main";harakat="full";showTranslation=!0;rootFilter=null;playingSectionId=null;activeLineId=null;mount(e,t){this.harakat=t.initialHarakat,this.tab="main",this.rootFilter=null;const{bundle:r}=t,i=r.lesson.lesson_type==="alphabet",n=new Map(t.characters.map(o=>[o.id,o])),a=()=>{C.stop(),this.playingSectionId=null,this.activeLineId=null;const o=[["main",i?"✍️ Буквы и пропись":"📖 Диалог"],["vocabulary",`🔤 Словарь (${r.words.length})`],["grammar","📐 Грамматика"],["exercises",`🧩 Упражнения (${r.exercises.length})`],["final_check","⭐ Итоговая проверка"]];e.innerHTML=`
        <div class="lesson-topbar">
          <button type="button" class="btn outline sm" id="lesson-back">← К программе</button>
          <div class="row">
            <div class="seg-group" role="group" aria-label="Режим огласовок">
              ${[["full","Огласовки: все"],["endings","Окончания"],["plain","Без огласовок"]].map(([l,d])=>`<button type="button" class="seg-btn ${this.harakat===l?"active":""}" data-harakat="${l}">${d}</button>`).join("")}
            </div>
            <button type="button" class="seg-btn ${this.showTranslation?"active":""}" id="toggle-tr">
              ${this.showTranslation?"Перевод: ВКЛ":"Перевод: СКРЫТ"}
            </button>
          </div>
        </div>

        <section class="card lesson-banner">
          <div class="row" style="justify-content:space-between">
            <span class="badge ok">${i?"Уровень 0 · Письменность":"Уровень 1 · Основной курс"} · ~${r.lesson.estimated_min} мин</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,30px)">${g(r.lesson.title)}</h1>
          ${r.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${g(j(r.lesson.title_ar,this.harakat))}</div>`:""}
          ${r.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${g(r.lesson.summary)}</p>`:""}
        </section>

        ${r.sources.length?this.renderIslamicSources(r.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${o.map(([l,d])=>`<button type="button" class="ltab ${this.tab===l?"active":""}" data-ltab="${l}">${d}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{C.stop(),t.onBack()}),e.querySelectorAll("[data-harakat]").forEach(l=>{l.addEventListener("click",()=>{this.harakat=l.dataset.harakat||"full",a()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,a()}),e.querySelectorAll("[data-ltab]").forEach(l=>{l.addEventListener("click",()=>{this.tab=l.dataset.ltab||"main",a()})}),e.querySelectorAll("[data-speak-source]").forEach(l=>{l.addEventListener("click",()=>{const d=l.dataset.speakSource||"",u=l.dataset.sourceAudio||null,m=l.dataset.sourceType==="quran";C.speakArabic(d,"m",u,!m)})});const c=e.querySelector("#lesson-tab-body");if(c)if(this.tab==="main")if(i){const l=r.sections.find(d=>d.kind==="alphabet");new _l().mount(c,l?.config||{})}else this.renderDialogs(c,r,n);else this.tab==="vocabulary"?this.renderVocabulary(c,r,t.studentId):this.tab==="grammar"?this.renderGrammar(c,r):this.tab==="exercises"?new Lt().mount(c,{exercises:r.exercises,harakatMode:this.harakat,finalCheckMode:!1}):this.tab==="final_check"&&this.renderFinalCheck(c,t)};a()}renderIslamicSources(e){return e.map(t=>{let r=t.title;if(t.source_type==="quran"&&t.surah_name_ru&&t.ayah_from){const i=t.ayah_to&&t.ayah_to!==t.ayah_from?`${t.ayah_from}–${t.ayah_to}`:`${t.ayah_from}`;r=`Священный Коран · Сура ${t.surah_number} «${t.surah_name_ru}», аят ${i}`}else t.source_type==="hadith"&&t.collection_name&&(r=`Хадис · ${t.collection_name}${t.hadith_number?`, № ${t.hadith_number}`:""} (${t.authenticity_grade==="sahih"?"достоверный — сахих":t.authenticity_grade||""})`);return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">✓ Источник проверен · Акыда ахлю-с-Сунна</span>
                ${t.source_type==="quran"?'<span class="badge">🎙 Чтец: шейх аль-Хусари</span>':""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${g(t.ar_text)}"
                data-source-audio="${g(t.audio_url||"")}"
                data-source-type="${g(t.source_type)}"
              >
                ${q} <span>Слушать</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${g(j(t.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${g(t.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${g(r)}</div>
          </aside>
        `}).join("")}renderDialogs(e,t,r){const i=t.sections.filter(o=>o.kind==="dialog"||o.kind==="text"),n=i.length>0?i.map(o=>({id:o.id,title:o.title,titleAr:o.title_ar,lines:t.lines.filter(c=>c.section_id===o.id)})):[{id:0,title:"Диалог урока",titleAr:null,lines:t.lines}],a=()=>{e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          Нажмите на любую реплику, чтобы услышать её отдельно, или включите последовательное прослушивание всей сцены с подсветкой.
        </p>
        ${n.map(o=>`
          <div class="card" style="margin-bottom:16px">
            <div class="row" style="justify-content:space-between;margin-bottom:14px">
              <div>
                <h3 style="margin:0">${g(o.title)}</h3>
                ${o.titleAr?`<div class="ar small muted">${g(j(o.titleAr,this.harakat))}</div>`:""}
              </div>
              <button type="button" class="btn sm ${this.playingSectionId===o.id?"gold":""}" data-play-scene="${o.id}">
                ${this.playingSectionId===o.id?`${qo} <span>Остановить</span>`:`${No} <span>Прослушать весь диалог</span>`}
              </button>
            </div>

            <div class="dialog-list">
              ${o.lines.map(c=>{const l=c.character_id?r.get(c.character_id):void 0,d=l?.name_ru||"",u=c.speaker_name_ar||l?.name_ar||"",m=this.activeLineId===c.id;return`
                    <div class="dlg-line slot-${c.speaker_slot} ${m?"speaking":""}" data-line-id="${c.id}">
                      <div class="dlg-avatar slot-${c.speaker_slot}">
                        <span class="ar">${g((u||"أ").slice(0,1))}</span>
                      </div>
                      <div class="dlg-bubble">
                        <div class="dlg-meta">
                          <span class="small muted">${g(d)}</span>
                          ${u?`<span class="ar small muted">${g(j(u,this.harakat))}</span>`:""}
                        </div>
                        <div class="ar dlg-ar">${g(j(c.ar_vocalized,this.harakat))}</div>
                        ${this.showTranslation?`<div class="dlg-ru">${g(c.ru)}</div>`:""}
                      </div>
                    </div>
                  `}).join("")}
            </div>
          </div>
        `).join("")}
      `,e.querySelectorAll("[data-line-id]").forEach(o=>{o.addEventListener("click",()=>{const c=Number(o.dataset.lineId),l=t.lines.find(d=>d.id===c);l&&(this.playingSectionId=null,this.activeLineId=l.id,a(),C.speakArabic(l.ar_vocalized,l.voice,l.audio_url).then(()=>{this.activeLineId===l.id&&(this.activeLineId=null,a())}))})}),e.querySelectorAll("[data-play-scene]").forEach(o=>{o.addEventListener("click",()=>{const c=Number(o.dataset.playScene);if(this.playingSectionId===c){C.stop(),this.playingSectionId=null,this.activeLineId=null,a();return}const l=n.find(d=>d.id===c);l&&(this.playingSectionId=c,C.playDialogSequence(l.lines,d=>{this.activeLineId=d,d===null&&(this.playingSectionId=null),a()}))})})};a()}renderVocabulary(e,t,r){const i=[...new Set(t.words.map(o=>o.root).filter(o=>!!o))],n=this.rootFilter?t.words.filter(o=>o.root===this.rootFilter):t.words,a=ms();e.innerHTML=`
      ${i.length?`
        <div class="card" style="margin-bottom:14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">🌿 Навигатор арабских корней урока (нажмите, чтобы увидеть однокоренные слова):</div>
          <div class="row">
            <button type="button" class="seg-btn ${this.rootFilter===null?"active":""}" data-root="">Все слова (${t.words.length})</button>
            ${i.map(o=>`<button type="button" class="seg-btn ${this.rootFilter===o?"active":""}" data-root="${g(o)}"><span class="ar">${g(o)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${n.map(o=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${o.part_of_speech?`<span class="badge">${g(fs(o.part_of_speech))}</span>`:""}
                ${o.gender?`<span class="badge">${o.gender==="m"?"м.р.":"ж.р."}</span>`:""}
              </div>
              <div class="row" style="gap:6px">
                <button
                  type="button"
                  class="icon-btn ${a.has(o.id)?"fav-active":""}"
                  title="${a.has(o.id)?"Убрать из избранного":"В избранное"}"
                  data-fav-word="${o.id}"
                >${a.has(o.id)?"★":"☆"}</button>
                <button type="button" class="icon-btn" title="Прослушать слово" data-speak-word="${o.id}">
                  ${q}
                </button>
              </div>
            </div>

            <div class="ar vocab-ar">${g(j(o.ar_vocalized,this.harakat))}</div>
            ${o.transcription?`<div class="small muted">[${g(o.transcription)}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${g(o.ru)}</div>`:""}

            <div class="vocab-meta">
              ${o.plural_ar?`<div><span class="muted">Мн. ч.:</span> <span class="ar" style="font-size:18px">${g(j(o.plural_ar,this.harakat))}</span></div>`:""}
              ${o.root?`<div><span class="muted">Корень:</span> <button type="button" class="link-chip ar" data-root="${g(o.root)}">${g(o.root)}</button></div>`:""}
            </div>

            ${o.grammar_notes?`<p class="small muted" style="margin:8px 0 0">${g(o.grammar_notes)}</p>`:""}

            ${o.examples.length?`
              <div class="vocab-examples">
                ${o.examples.map(c=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${g(c.ar_vocalized)}" data-speak-we-url="${g(c.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${g(j(c.ar_vocalized,this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${q}</span>
                    </div>
                    ${this.showTranslation?`<div class="small muted">${g(c.ru)}</div>`:""}
                  </div>
                `).join("")}
              </div>
            `:""}
          </article>
        `).join("")}
      </div>
    `,e.querySelectorAll("[data-root]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.root||"";this.rootFilter=c||null,this.renderVocabulary(e,t,r)})}),e.querySelectorAll("[data-fav-word]").forEach(o=>{o.addEventListener("click",async()=>{const c=Number(o.dataset.favWord),l=await Zr(r,c,a.has(c));l?a.add(c):a.delete(c),o.textContent=l?"★":"☆",o.classList.toggle("fav-active",l)})}),e.querySelectorAll("[data-speak-word]").forEach(o=>{o.addEventListener("click",()=>{const c=Number(o.dataset.speakWord),l=t.words.find(d=>d.id===c);l&&C.speakArabic(l.ar_vocalized,"m",l.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.speakWe||"",l=o.dataset.speakWeUrl||null;C.speakArabic(c,"m",l)})})}renderGrammar(e,t){if(!t.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=t.grammar.map(r=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${g(r.title)}</h2>
        ${r.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${g(r.title_ar)}</div>`:""}
        <div class="gram-prose">${jo(r.explanation_md)}</div>

        ${(r.tables_json||[]).map(i=>`
          <div class="table-wrap" style="margin-top:16px">
            ${i.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${g(i.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${i.headers.map(n=>`<th>${g(n)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${i.rows.map(n=>`<tr>${n.map(a=>/[\u0600-\u06FF]/.test(a)?`<td class="ar" style="font-size:20px">${g(j(a,this.harakat))}</td>`:`<td>${g(a)}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(r.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">Сравнение конструкций</h3>
          <div class="list-stack">
            ${r.comparisons_json.map(i=>`
              <div class="compare-box">
                <div class="compare-pair">
                  <div class="ar" style="font-size:20px">${g(i.left)}</div>
                  <div style="font-weight:800;color:var(--brand)">↔</div>
                  <div class="ar" style="font-size:20px">${g(i.right)}</div>
                </div>
                <div class="small muted" style="margin-top:6px">${g(i.note)}</div>
              </div>
            `).join("")}
          </div>
        `:""}

        ${(r.examples_json||[]).length?`
          <h3 style="margin:18px 0 8px">Примеры с озвучкой</h3>
          <div class="list-stack">
            ${r.examples_json.map(i=>`
              <div class="gram-example" data-speak-gram="${g(i.ar)}" data-speak-gram-url="${g(i.audio_url||"")}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${g(j(i.ar,this.harakat))}</div>
                  <span class="muted">${q}</span>
                </div>
                <div class="muted small">${g(i.ru)}</div>
              </div>
            `).join("")}
          </div>
        `:""}
      </section>
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(r=>{r.addEventListener("click",()=>{C.speakArabic(r.dataset.speakGram||"","m",r.dataset.speakGramUrl||null)})})}renderFinalCheck(e,t){const r=t.bundle.exercises.filter(i=>i.type!=="pronunciation_repeat");e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">⭐ Итоговая проверка урока без подсказок</h3>
        <p class="small muted" style="margin:0 0 12px">
          Вопросы идут подряд без подсказок и без раскрытия ответов до завершения. Результат сохраняется, а в конце вы увидите полный разбор всех ошибок. При результате от <b>90%</b> урок получает золотой статус.
        </p>
        <button type="button" class="btn gold" id="start-final-check">Начать проверку (${r.length} заданий)</button>
      </div>
      <div id="final-runner-slot"></div>
    `,e.querySelector("#start-final-check")?.addEventListener("click",()=>{const i=e.querySelector("#final-runner-slot");i&&new Lt().mount(i,{exercises:r,harakatMode:this.harakat,finalCheckMode:!0,onComplete:async(n,a)=>{await Oo(t.studentId,t.bundle.lesson.id,n,a.map(o=>({prompt:o.prompt,yours:o.yours,expected:o.expected}))),t.onProgressUpdated()}})})}}const Sl=new el,$l=new yl,El=new nl,k={loading:!0,tab:"program",overview:null,activeLesson:null,activeSkill:null,skillExercises:[],userId:null,userEmail:null,profile:null,authMode:"signin",flash:null};function ei(s){return s==="admin"?"Администратор":s==="teacher"?"Преподаватель":"Ученик"}async function it(){ns.init(),k.loading=!0,M();try{const{data:s}=await _.auth.getSession(),e=s.session?.user??null;k.userId=e?.id??null,k.userEmail=e?.email??null;const[t,r]=await Promise.all([Kr(),e?_.from("profiles").select("*").eq("id",e.id).maybeSingle():Promise.resolve({data:null})]);k.overview=t,k.profile=r.data??null,ns.syncFromProfile(k.profile)}catch(s){k.flash=`Ошибка загрузки данных: ${s.message}`}finally{k.loading=!1,M()}}async function ti(s){k.loading=!0,M();try{k.activeLesson=await Vr(s)}catch(e){k.flash=`Не удалось открыть урок: ${e.message}`}finally{k.loading=!1,M(),window.scrollTo(0,0)}}async function xl(s){k.loading=!0,M();try{const{data:e,error:t}=await _.from("exercises").select("*").eq("skill",s).eq("status","published").order("sort").limit(12);if(t)throw t;k.activeSkill=s,k.skillExercises=e??[]}catch(e){k.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{k.loading=!1,M()}}function M(){const s=document.getElementById("app");if(!s)return;const e=k.profile;s.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span>Arabic Room</span>
        </div>
        ${k.userEmail?`<span class="small muted">${g(e?.full_name||k.userEmail)} · <b>${ei(e?.role)}</b></span>`:'<button type="button" class="btn outline sm" data-goto-tab="cabinet">Войти</button>'}
        <button type="button" class="gear-btn" id="settings-btn" title="Настройки" aria-label="Настройки">
          ${al}
        </button>
      </div>
      ${k.activeLesson?"":`
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${k.tab==="program"?"active":""}" data-goto-tab="program">📚 Программа и уроки</button>
          <button type="button" class="nav-tab ${k.tab==="words"?"active":""}" data-goto-tab="words">🗂 Слова и норма дня</button>
          <button type="button" class="nav-tab ${k.tab==="skills"?"active":""}" data-goto-tab="skills">🎯 5 Навыков</button>
          <button type="button" class="nav-tab ${k.tab==="exams"?"active":""}" data-goto-tab="exams">🎓 Экзамены и уровень</button>
          <button type="button" class="nav-tab ${k.tab==="cabinet"?"active":""}" data-goto-tab="cabinet">👤 Личный кабинет</button>
          <button type="button" class="nav-tab ${k.tab==="admin"?"active":""}" data-goto-tab="admin">🎙 Админ и Аудиостудия</button>
        </nav>
      `}
    </header>

    <main class="container" id="main-slot"></main>
  `,s.querySelector("#brand-home")?.addEventListener("click",()=>{C.stop(),k.activeLesson=null,k.activeSkill=null,k.tab="program",M()}),s.querySelector("#settings-btn")?.addEventListener("click",()=>{ns.openModal({userId:k.userId,userEmail:k.userEmail,profile:k.profile,onProfileNameUpdated:r=>{k.profile&&(k.profile.full_name=r),M()}})}),s.querySelectorAll("[data-goto-tab]").forEach(r=>{r.addEventListener("click",()=>{C.stop(),k.activeLesson=null,k.activeSkill=null,k.tab=r.dataset.gotoTab||"program",M()})});const t=s.querySelector("#main-slot");if(t){if(k.loading){t.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка…</p></div>';return}if(k.activeLesson&&k.overview){new kl().mount(t,{bundle:k.activeLesson,characters:k.overview.characters,studentId:k.userId,initialHarakat:k.profile?.harakat_mode||"full",onBack:()=>{k.activeLesson=null,M()},onProgressUpdated:()=>{}});return}k.tab==="program"?Tl(t):k.tab==="words"?$l.mount(t,{studentId:k.userId,profile:k.profile,harakatMode:k.profile?.harakat_mode||"full",onRequireSignIn:()=>{k.tab="cabinet",M()},onProfileUpdated:async()=>{if(k.userId){const{data:r}=await _.from("profiles").select("*").eq("id",k.userId).maybeSingle();r&&(k.profile=r)}}}):k.tab==="skills"?Al(t):k.tab==="exams"?El.mount(t,{studentId:k.userId,profile:k.profile,overview:k.overview,harakatMode:k.profile?.harakat_mode||"full",onRequireSignIn:()=>{k.tab="cabinet",M()},onProfileUpdated:async()=>{if(k.userId){const{data:r}=await _.from("profiles").select("*").eq("id",k.userId).maybeSingle();r&&(k.profile=r)}}}):k.tab==="admin"?Rl(t):si(t)}}function Tl(s){const e=k.overview,t=e?.lessons??[],r=e?.chapters??[],i=e?.modules??[],n=e?.levels??[],a=ps(),o=t.find(l=>l.lesson_type==="alphabet"),c=t.find(l=>l.lesson_type==="standard");s.innerHTML=`
    ${k.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${g(k.flash)}</div>`:""}

    <section class="hero">
      <div>
        <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">Arabic Room · Интерактивная платформа</span>
        <h1>Изучайте арабский язык системно — от первой буквы до первоисточников</h1>
        <p>Собственная 9-уровневая программа, живые диалоги, прописи, наглядная грамматика, 12 видов упражнений и выверенное исламское содержание.</p>
        <div class="row" style="margin-top:18px">
          ${o?`<button type="button" class="btn gold" data-open-lesson="${o.id}">✍️ Открыть Уровень 0 (Письменность)</button>`:""}
          ${c?`<button type="button" class="btn" style="background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4)" data-open-lesson="${c.id}">📖 Открыть Уровень 1 (Урок 1)</button>`:""}
          <button type="button" class="btn" style="background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4)" id="hero-open-norm">🗂 Ежедневная норма слов</button>
          <button type="button" class="btn" style="background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4)" id="hero-open-placement">🧭 Определить уровень</button>
        </div>
      </div>
      <div class="hero-ar ar">${j("بِسْمِ اللَّهِ نَبْدَأُ طَريقَ العَرَبِيَّةِ")}</div>
    </section>

    <h2 style="margin:28px 0 6px">Доступные уровни и уроки</h2>
    <p class="small muted" style="margin:0 0 16px">Выберите урок, чтобы пройти диалог, прописи, словарь, грамматику, упражнения и итоговую проверку без подсказок.</p>

    <div class="list-stack">
      ${n.map(l=>{const d=i.filter(u=>u.level_id===l.id);return`
            <section class="card">
              <div class="row" style="justify-content:space-between">
                <span class="badge ${l.status==="published"?"ok":""}">
                  ${l.cefr_hint?g(l.cefr_hint)+" · ":""}${l.status==="published"?"Открыт":"Черновик"}
                </span>
                <span class="ar" style="font-size:22px;color:var(--brand)">${Io(l.number)}</span>
              </div>
              <h3 style="margin:8px 0 2px;font-size:20px">${g(l.title)}</h3>
              ${l.title_ar?`<div class="ar muted" style="font-size:20px">${g(l.title_ar)}</div>`:""}
              <p class="small muted" style="margin:6px 0 14px">${g(l.description||"")}</p>

              ${d.map(u=>{const m=r.filter(h=>h.module_id===u.id);return`
                    <div style="padding-top:12px;border-top:1px solid var(--border);margin-top:12px">
                      <div style="font-weight:800">${g(u.title)}</div>
                      ${m.map(h=>{const p=t.filter(f=>f.chapter_id===h.id);return`
                            <div class="small muted" style="margin:6px 0 10px">${g(h.title)}</div>
                            <div class="list-stack">
                              ${p.map(f=>{const v=a[f.id];return`
                                    <div class="row" style="justify-content:space-between;padding:12px 14px;border-radius:14px;background:var(--bg);border:1px solid var(--border)">
                                      <div>
                                        <div style="font-weight:700">${g(f.title)}</div>
                                        ${f.title_ar?`<div class="ar small muted" style="font-size:18px">${g(f.title_ar)}</div>`:""}
                                        ${v?`<div class="small" style="margin-top:4px">
                                                 ${v.golden?'<span class="badge ok">⭐ Золотой урок</span>':`<span class="badge">Лучший результат: ${v.best_score}%</span>`}
                                               </div>`:""}
                                      </div>
                                      <button type="button" class="btn sm" data-open-lesson="${f.id}">Открыть урок →</button>
                                    </div>
                                  `}).join("")}
                            </div>
                          `}).join("")}
                    </div>
                  `}).join("")}
            </section>
          `}).join("")}
    </div>
  `,s.querySelectorAll("[data-open-lesson]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.openLesson),u=t.find(m=>m.id===d);u&&ti(u)})}),s.querySelector("#hero-open-norm")?.addEventListener("click",()=>{k.tab="words",M()}),s.querySelector("#hero-open-placement")?.addEventListener("click",()=>{k.tab="exams",M()})}function Al(s){const e=[{key:"listening",icon:"🎧",title:"Аудирование",desc:"Восприятие живой арабской речи, диалогов и аудиодиктантов на слух."},{key:"speaking",icon:"🎙",title:"Говорение",desc:"Произношение звуков (махрадж), повторение за диктором и построение фраз по ситуации."},{key:"reading",icon:"📖",title:"Чтение",desc:"От букв, соединений и огласовок — к осмысленному чтению текстов."},{key:"writing",icon:"✍️",title:"Письмо",desc:"Сопоставление букв, перевод предложений и самостоятельная письменная практика."},{key:"grammar_vocab",icon:"📐",title:"Грамматика и словарь",desc:"Закрепление лексики, корней, согласования рода и грамматических моделей."}];if(k.activeSkill){const t=e.find(i=>i.key===k.activeSkill);s.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="skill-back">← Все 5 направлений</button>
        <span class="badge ok">${t?.icon||""} ${g(t?.title||"")}</span>
      </div>
      <div id="skill-runner"></div>
    `,s.querySelector("#skill-back")?.addEventListener("click",()=>{k.activeSkill=null,M()});const r=s.querySelector("#skill-runner");r&&new Lt().mount(r,{exercises:k.skillExercises,harakatMode:k.profile?.harakat_mode||"full",finalCheckMode:!1});return}s.innerHTML=`
    <h1 style="margin:0 0 6px">Пять направлений обучения</h1>
    <p class="muted small" style="margin:0 0 18px">Выберите отдельное направление для целевой тренировки конкретного языкового навыка.</p>
    <div class="grid">
      ${e.map(t=>`
        <article class="card">
          <div style="font-size:30px">${t.icon}</div>
          <h3>${g(t.title)}</h3>
          <p class="small muted" style="margin:6px 0 14px">${g(t.desc)}</p>
          <button type="button" class="btn outline sm" data-start-skill="${t.key}">Тренировать →</button>
        </article>
      `).join("")}
    </div>
  `,s.querySelectorAll("[data-start-skill]").forEach(t=>{t.addEventListener("click",()=>{xl(t.dataset.startSkill)})})}function si(s){if(!k.userEmail||!k.userId){const e=k.authMode==="signup";s.innerHTML=`
      ${k.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${g(k.flash)}</div>`:""}
      <section class="card" style="max-width:520px;margin:0 auto">
        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <h3 style="margin:0">${e?"Регистрация в Arabic Room":"Вход в личный кабинет"}</h3>
          <button class="btn outline sm" type="button" id="toggle-auth">
            ${e?"Уже есть аккаунт":"Создать аккаунт"}
          </button>
        </div>
        <p class="small muted" style="margin:0 0 14px">
          Войдите, чтобы сохранять прогресс в облаке Supabase, проходить экзамены, синхронизировать устройства, вступить в группу преподавателя или управлять платформой.
        </p>
        <form id="auth-form">
          ${e?'<div class="field"><label class="small">Имя и фамилия</label><input name="full_name" required minlength="2" placeholder="Например: Ясир Ахмадов" /></div>':""}
          <div class="field"><label class="small">Электронная почта</label><input name="email" type="email" required placeholder="name@example.com" /></div>
          <div class="field"><label class="small">Пароль</label><input name="password" type="password" required minlength="6" placeholder="Не менее 6 символов" /></div>
          <button class="btn" type="submit" style="width:100%">${e?"Зарегистрироваться":"Войти"}</button>
        </form>
      </section>
    `,s.querySelector("#toggle-auth")?.addEventListener("click",()=>{k.authMode=k.authMode==="signin"?"signup":"signin",k.flash=null,M()});return}s.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка личного кабинета…</p></div>',wl(s,{userId:k.userId,userEmail:k.userEmail,profile:k.profile,overview:k.overview,flash:k.flash,onSignOut:async()=>{await _.auth.signOut(),k.userId=null,k.userEmail=null,k.profile=null,k.flash="Вы вышли из аккаунта.",M()},onClaimAdmin:async()=>{const{error:e}=await _.rpc("claim_initial_admin");k.flash=e?`Не удалось назначить администратора: ${e.message}`:"Роль Администратора успешно назначена вашему аккаунту!",await it()},onOpenTab:e=>{k.tab=e,k.flash=null,M()},onOpenLesson:e=>{k.flash=null,ti(e)}})}function Rl(s){const e=k.profile?.role;if(e==="admin"||e==="teacher"){Sl.mount(s,{profile:k.profile,onCurriculumChanged:async()=>{k.overview=await Kr()}});return}if(!k.userEmail){s.innerHTML=`
      <div class="card" style="max-width:560px;margin:0 auto 16px;border-color:var(--brand)">
        <h3 style="margin:0 0 6px">🎙 Вход в Админ-панель и Аудиостудию</h3>
        <p class="small muted" style="margin:0">
          Зарегистрируйтесь или войдите ниже (займёт 10 секунд), затем нажмите кнопку <b>«Стать Администратором»</b>, чтобы записывать живой голос с микрофона, управлять уроками, проверять исламские источники и импортировать материалы.
        </p>
      </div>
      <div id="admin-auth-slot"></div>
    `;const t=s.querySelector("#admin-auth-slot");t&&si(t);return}s.innerHTML=`
    <div class="card" style="max-width:560px;margin:0 auto">
      <h3 style="margin:0 0 8px">Активация прав Администратора</h3>
      <p class="small muted" style="margin:0 0 14px">
        Вы вошли как <b>${g(k.profile?.full_name||k.userEmail)}</b> (текущая роль: <b>${ei(e)}</b>).
        Если вы владелец проекта и первый администратор ещё не назначен, нажмите кнопку ниже:
      </p>
      <button type="button" class="btn gold" id="adm-claim-now">Стать Администратором и открыть Аудиостудию</button>
    </div>
  `,s.querySelector("#adm-claim-now")?.addEventListener("click",async()=>{const{error:t}=await _.rpc("claim_initial_admin");k.flash=t?`Не удалось назначить администратора: ${t.message}`:"✓ Права Администратора активированы!",await it()})}document.addEventListener("submit",async s=>{const e=s.target;if(e.id==="auth-form"){s.preventDefault();const t=new FormData(e),r=String(t.get("email")||"").trim(),i=String(t.get("password")||""),n=String(t.get("full_name")||"").trim();if(k.authMode==="signup"){const{error:a}=await _.auth.signUp({email:r,password:i,options:{data:{full_name:n}}});k.flash=a?`Ошибка регистрации: ${a.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:a}=await _.auth.signInWithPassword({email:r,password:i});k.flash=a?`Ошибка входа: ${a.message}`:null}await it()}else if(e.id==="join-group-form"){s.preventDefault();const t=new FormData(e),r=String(t.get("code")||"").trim();if(!r)return;const{error:i}=await _.rpc("join_group",{p_code:r});k.flash=i?`Ошибка: ${i.message}`:"Вы успешно присоединились к учебной группе!",await it()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});it();
