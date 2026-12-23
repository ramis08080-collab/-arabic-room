(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const n of i.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&a(n)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();const Ao=Symbol.for("@supabase/supabase-js.traceContextExtractor");function Lo(){return globalThis[Ao]}function Ca(s,e){var t={};for(var a in s)Object.prototype.hasOwnProperty.call(s,a)&&e.indexOf(a)<0&&(t[a]=s[a]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,a=Object.getOwnPropertySymbols(s);r<a.length;r++)e.indexOf(a[r])<0&&Object.prototype.propertyIsEnumerable.call(s,a[r])&&(t[a[r]]=s[a[r]]);return t}function Ro(s,e,t,a){function r(i){return i instanceof t?i:new t(function(n){n(i)})}return new(t||(t=Promise))(function(i,n){function o(h){try{u(a.next(h))}catch(d){n(d)}}function c(h){try{u(a.throw(h))}catch(d){n(d)}}function u(h){h.done?i(h.value):r(h.value).then(o,c)}u((a=a.apply(s,e||[])).next())})}const qo=s=>s?(...e)=>s(...e):(...e)=>fetch(...e);class yr extends Error{constructor(e,t="FunctionsError",a){super(e),this.name=t,this.context=a}toJSON(){return{name:this.name,message:this.message,context:this.context}}}class Co extends yr{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class Pr extends yr{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class jr extends yr{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var er;(function(s){s.Any="any",s.ApNortheast1="ap-northeast-1",s.ApNortheast2="ap-northeast-2",s.ApSouth1="ap-south-1",s.ApSoutheast1="ap-southeast-1",s.ApSoutheast2="ap-southeast-2",s.CaCentral1="ca-central-1",s.EuCentral1="eu-central-1",s.EuWest1="eu-west-1",s.EuWest2="eu-west-2",s.EuWest3="eu-west-3",s.SaEast1="sa-east-1",s.UsEast1="us-east-1",s.UsWest1="us-west-1",s.UsWest2="us-west-2"})(er||(er={}));class Io{constructor(e,{headers:t={},customFetch:a,region:r=er.Any}={}){this.url=e,this.headers=t,this.region=r,this.fetch=qo(a)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e){return Ro(this,arguments,void 0,function*(t,a={}){var r,i;let n,o,c;try{const{headers:u,method:h,body:d,signal:_,timeout:p}=a;let m={},{region:f}=a;f||(f=this.region);const y=new URL(`${this.url}/${t}`);f&&f!=="any"&&(m["x-region"]=f,y.searchParams.set("forceFunctionRegion",f));let v;const k=!!u&&Object.keys(u).some(P=>P.toLowerCase()==="content-type");d&&!k?typeof Blob<"u"&&d instanceof Blob||d instanceof ArrayBuffer?(m["Content-Type"]=d.type||"application/octet-stream",v=d):typeof d=="string"?(m["Content-Type"]="text/plain",v=d):typeof FormData<"u"&&d instanceof FormData?v=d:(m["Content-Type"]="application/json",v=JSON.stringify(d)):d&&typeof d!="string"&&!(typeof Blob<"u"&&d instanceof Blob)&&!(d instanceof ArrayBuffer)&&!(typeof FormData<"u"&&d instanceof FormData)?v=JSON.stringify(d):v=d;let b=_;p&&(o=new AbortController,n=setTimeout(()=>o.abort(),p),_?(b=o.signal,c=()=>o.abort(),_.addEventListener("abort",c)):b=o.signal);const x=yield this.fetch(y.toString(),{method:h||"POST",headers:Object.assign(Object.assign(Object.assign({},m),this.headers),u),body:v,signal:b}).catch(P=>{throw new Co(P)}),E=x.headers.get("x-relay-error");if(E&&E==="true")throw new Pr(x);if(!x.ok)throw new jr(x);let A=((r=x.headers.get("Content-Type"))!==null&&r!==void 0?r:"text/plain").split(";")[0].trim().toLowerCase(),L;return A==="application/json"?L=yield x.json():A==="application/octet-stream"||A==="application/pdf"?L=yield x.blob():A==="text/event-stream"?L=x:A==="multipart/form-data"?L=yield x.formData():L=yield x.text(),{data:L,error:null,response:x}}catch(u){return{data:null,error:u,response:u instanceof jr||u instanceof Pr?u.context:void 0}}finally{n&&clearTimeout(n),c&&((i=a.signal)===null||i===void 0||i.removeEventListener("abort",c))}})}}var ns=class extends Error{constructor(s){super(s.message),this.name="PostgrestError",this.details=s.details,this.hint=s.hint,this.code=s.code}toJSON(){return{name:this.name,message:this.message,details:this.details,hint:this.hint,code:this.code}}};const yn=3,Mr=s=>Math.min(1e3*2**s,3e4),Oo=[520,503],wn=["GET","HEAD","OPTIONS"];function Os(s){"@babel/helpers - typeof";return Os=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Os(s)}function Po(s,e){if(Os(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var a=t.call(s,e);if(Os(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function jo(s){var e=Po(s,"string");return Os(e)=="symbol"?e:e+""}function Mo(s,e,t){return(e=jo(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function Nr(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(s);e&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(s,r).enumerable})),t.push.apply(t,a)}return t}function Mt(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Nr(Object(t),!0).forEach(function(a){Mo(s,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):Nr(Object(t)).forEach(function(a){Object.defineProperty(s,a,Object.getOwnPropertyDescriptor(t,a))})}return s}function zr(s,e){return new Promise(t=>{if(e?.aborted){t();return}const a=setTimeout(()=>{e?.removeEventListener("abort",r),t()},s);function r(){clearTimeout(a),t()}e?.addEventListener("abort",r)})}function No(s,e,t,a){return!(!a||t>=yn||!wn.includes(s)||!Oo.includes(e))}async function kn(s,e,t,a){let r=0;for(;;){const c=Mt({},t.headers);r>0&&(c["X-Retry-Count"]=String(r));let u;try{u=await s(e,{method:t.method,headers:c,body:t.body,signal:t.signal})}catch(h){var i;if(h?.name==="AbortError"||h?.code==="ABORT_ERR"||h?.name==="TimeoutError"&&(!((i=t.signal)===null||i===void 0)&&i.aborted)||!wn.includes(t.method))throw h;if(a&&r<yn){const d=Mr(r);r++,await zr(d,t.signal);continue}throw h}if(No(t.method,u.status,r,a)){var n,o;const h=(n=(o=u.headers)===null||o===void 0?void 0:o.get("Retry-After"))!==null&&n!==void 0?n:null,d=h!==null?Math.max(0,parseInt(h,10)||0)*1e3:Mr(r);await u.text(),r++,await zr(d,t.signal);continue}return u}}var zo=class{constructor(s){var e,t,a,r,i;this.shouldThrowOnError=!1,this.retryEnabled=!0,this.method=s.method,this.url=s.url,this.headers=new Headers(s.headers),this.schema=s.schema,this.body=s.body,this.shouldThrowOnError=(e=s.shouldThrowOnError)!==null&&e!==void 0?e:!1,this.signal=s.signal,this.isMaybeSingle=(t=s.isMaybeSingle)!==null&&t!==void 0?t:!1,this.shouldStripNulls=(a=s.shouldStripNulls)!==null&&a!==void 0?a:!1,this.urlLengthLimit=(r=s.urlLengthLimit)!==null&&r!==void 0?r:8e3,this.retryEnabled=(i=s.retry)!==null&&i!==void 0?i:!0,s.fetch?this.fetch=s.fetch:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}stripNulls(){if(this.headers.get("Accept")==="text/csv")throw new Error("stripNulls() cannot be used with csv()");return this.shouldStripNulls=!0,this}setHeader(s,e){return this.headers=new Headers(this.headers),this.headers.set(s,e),this}retry(s){return this.retryEnabled=s,this}then(s,e){var t=this;if(this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers.set("Accept-Profile",this.schema):this.headers.set("Content-Profile",this.schema)),this.method!=="GET"&&this.method!=="HEAD"&&this.headers.set("Content-Type","application/json"),this.shouldStripNulls){const n=this.headers.get("Accept");n==="application/vnd.pgrst.object+json"?this.headers.set("Accept","application/vnd.pgrst.object+json;nulls=stripped"):(!n||n==="application/json")&&this.headers.set("Accept","application/vnd.pgrst.array+json;nulls=stripped")}const a=this.fetch;let i=(async()=>{const n={};t.headers.forEach((c,u)=>{n[u]=c});const o=await kn(a,t.url.toString(),{method:t.method,headers:n,body:JSON.stringify(t.body,(c,u)=>typeof u=="bigint"?u.toString():u),signal:t.signal},t.retryEnabled);return await t.processResponse(o)})();return this.shouldThrowOnError||(i=i.catch(n=>{var o;let c="",u="",h="";const d=n?.cause;if(d){var _,p,m,f;const k=(_=d?.message)!==null&&_!==void 0?_:"",b=(p=d?.code)!==null&&p!==void 0?p:"";c=`${(m=n?.name)!==null&&m!==void 0?m:"FetchError"}: ${n?.message}`,c+=`

Caused by: ${(f=d?.name)!==null&&f!==void 0?f:"Error"}: ${k}`,b&&(c+=` (${b})`),d?.stack&&(c+=`
${d.stack}`)}else{var y;c=(y=n?.stack)!==null&&y!==void 0?y:""}const v=this.url.toString().length;return n?.name==="AbortError"||n?.code==="ABORT_ERR"?(h="",u="Request was aborted (timeout or manual cancellation)",v>this.urlLengthLimit&&(u+=`. Note: Your request URL is ${v} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)):(d?.name==="HeadersOverflowError"||d?.code==="UND_ERR_HEADERS_OVERFLOW")&&(h="",u="HTTP headers exceeded server limits (typically 16KB)",v>this.urlLengthLimit&&(u+=`. Your request URL is ${v} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),{success:!1,error:{message:`${(o=n?.name)!==null&&o!==void 0?o:"FetchError"}: ${n?.message}`,details:c,hint:u,code:h},data:null,count:null,status:0,statusText:""}})),i.then(s,e)}async processResponse(s){var e=this;let t=null,a=null,r=null,i=s.status,n=s.statusText;if(s.ok){var o,c;if(e.method!=="HEAD"){var u;const p=await s.text();if(p!=="")if(e.headers.get("Accept")==="text/csv")a=p;else if(e.headers.get("Accept")&&(!((u=e.headers.get("Accept"))===null||u===void 0)&&u.includes("application/vnd.pgrst.plan+text")))a=p;else try{a=JSON.parse(p)}catch{if(t={message:p},a=null,e.shouldThrowOnError)throw new ns({message:p,details:"",hint:"",code:""})}}const d=(o=e.headers.get("Prefer"))===null||o===void 0?void 0:o.match(/count=(exact|planned|estimated)/),_=(c=s.headers.get("content-range"))===null||c===void 0?void 0:c.split("/");if(d&&_&&_.length>1&&(r=parseInt(_[1])),e.isMaybeSingle&&Array.isArray(a))if(a.length>1){if(t={code:"PGRST116",details:`Results contain ${a.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},a=null,r=null,i=406,n="Not Acceptable",e.shouldThrowOnError){var h;throw new ns(Mt(Mt({},t),{},{hint:(h=t.hint)!==null&&h!==void 0?h:""}))}}else a.length===1?a=a[0]:a=null}else{const d=await s.text();try{t=JSON.parse(d),Array.isArray(t)&&s.status===404&&(a=[],t=null,i=200,n="OK")}catch{s.status===404&&d===""?(i=204,n="No Content"):t={message:d}}if(t&&e.shouldThrowOnError)throw new ns(t)}return{success:t===null,error:t,data:a,count:r,status:i,statusText:n}}returns(){return this}overrideTypes(){return this}},Do=class extends zo{throwOnError(){return super.throwOnError()}select(s){let e=!1;const t=(s??"*").split("").map(a=>/\s/.test(a)&&!e?"":(a==='"'&&(e=!e),a)).join("");return this.url.searchParams.set("select",t),this.headers.append("Prefer","return=representation"),this}order(s,{ascending:e=!0,nullsFirst:t,foreignTable:a,referencedTable:r=a}={}){const i=r?`${r}.order`:"order",n=this.url.searchParams.get(i);return this.url.searchParams.set(i,`${n?`${n},`:""}${s}.${e?"asc":"desc"}${t===void 0?"":t?".nullsfirst":".nullslast"}`),this}limit(s,{foreignTable:e,referencedTable:t=e}={}){const a=typeof t>"u"?"limit":`${t}.limit`;return this.url.searchParams.set(a,`${s}`),this}range(s,e,{foreignTable:t,referencedTable:a=t}={}){const r=typeof a>"u"?"offset":`${a}.offset`,i=typeof a>"u"?"limit":`${a}.limit`;return this.url.searchParams.set(r,`${s}`),this.url.searchParams.set(i,`${e-s+1}`),this}abortSignal(s){return this.signal=s,this}single(){return this.headers.set("Accept","application/vnd.pgrst.object+json"),this}maybeSingle(){return this.isMaybeSingle=!0,this}csv(){return this.headers.set("Accept","text/csv"),this}geojson(){return this.headers.set("Accept","application/geo+json"),this}explain({analyze:s=!1,verbose:e=!1,settings:t=!1,buffers:a=!1,wal:r=!1,format:i="text"}={}){var n;const o=[s?"analyze":null,e?"verbose":null,t?"settings":null,a?"buffers":null,r?"wal":null].filter(Boolean).join("|"),c=(n=this.headers.get("Accept"))!==null&&n!==void 0?n:"application/json";return this.headers.set("Accept",`application/vnd.pgrst.plan+${i}; for="${c}"; options=${o};`),i==="json"?this:this}rollback(){return this.headers.append("Prefer","tx=rollback"),this}returns(){return this}maxAffected(s){return this.headers.append("Prefer","handling=strict"),this.headers.append("Prefer",`max-affected=${s}`),this}};const Dr=new RegExp("[,()]");var ts=class extends Do{throwOnError(){return super.throwOnError()}eq(s,e){return this.url.searchParams.append(s,`eq.${e}`),this}neq(s,e){return this.url.searchParams.append(s,`neq.${e}`),this}gt(s,e){return this.url.searchParams.append(s,`gt.${e}`),this}gte(s,e){return this.url.searchParams.append(s,`gte.${e}`),this}lt(s,e){return this.url.searchParams.append(s,`lt.${e}`),this}lte(s,e){return this.url.searchParams.append(s,`lte.${e}`),this}like(s,e){return this.url.searchParams.append(s,`like.${e}`),this}likeAllOf(s,e){return this.url.searchParams.append(s,`like(all).{${e.join(",")}}`),this}likeAnyOf(s,e){return this.url.searchParams.append(s,`like(any).{${e.join(",")}}`),this}ilike(s,e){return this.url.searchParams.append(s,`ilike.${e}`),this}ilikeAllOf(s,e){return this.url.searchParams.append(s,`ilike(all).{${e.join(",")}}`),this}ilikeAnyOf(s,e){return this.url.searchParams.append(s,`ilike(any).{${e.join(",")}}`),this}regexMatch(s,e){return this.url.searchParams.append(s,`match.${e}`),this}regexIMatch(s,e){return this.url.searchParams.append(s,`imatch.${e}`),this}is(s,e){return this.url.searchParams.append(s,`is.${e}`),this}isDistinct(s,e){return this.url.searchParams.append(s,`isdistinct.${e}`),this}in(s,e){const t=Array.from(new Set(e)).map(a=>typeof a=="string"&&Dr.test(a)?`"${a}"`:`${a}`).join(",");return this.url.searchParams.append(s,`in.(${t})`),this}notIn(s,e){const t=Array.from(new Set(e)).map(a=>typeof a=="string"&&Dr.test(a)?`"${a}"`:`${a}`).join(",");return this.url.searchParams.append(s,`not.in.(${t})`),this}contains(s,e){return typeof e=="string"?this.url.searchParams.append(s,`cs.${e}`):Array.isArray(e)?this.url.searchParams.append(s,`cs.{${e.join(",")}}`):this.url.searchParams.append(s,`cs.${JSON.stringify(e)}`),this}containedBy(s,e){return typeof e=="string"?this.url.searchParams.append(s,`cd.${e}`):Array.isArray(e)?this.url.searchParams.append(s,`cd.{${e.join(",")}}`):this.url.searchParams.append(s,`cd.${JSON.stringify(e)}`),this}rangeGt(s,e){return this.url.searchParams.append(s,`sr.${e}`),this}rangeGte(s,e){return this.url.searchParams.append(s,`nxl.${e}`),this}rangeLt(s,e){return this.url.searchParams.append(s,`sl.${e}`),this}rangeLte(s,e){return this.url.searchParams.append(s,`nxr.${e}`),this}rangeAdjacent(s,e){return this.url.searchParams.append(s,`adj.${e}`),this}overlaps(s,e){return typeof e=="string"?this.url.searchParams.append(s,`ov.${e}`):this.url.searchParams.append(s,`ov.{${e.join(",")}}`),this}textSearch(s,e,{config:t,type:a}={}){let r="";a==="plain"?r="pl":a==="phrase"?r="ph":a==="websearch"&&(r="w");const i=t===void 0?"":`(${t})`;return this.url.searchParams.append(s,`${r}fts${i}.${e}`),this}match(s){return Object.entries(s).filter(([e,t])=>t!==void 0).forEach(([e,t])=>{this.url.searchParams.append(e,`eq.${t}`)}),this}not(s,e,t){return this.url.searchParams.append(s,`not.${e}.${t}`),this}or(s,{foreignTable:e,referencedTable:t=e}={}){const a=t?`${t}.or`:"or";return this.url.searchParams.append(a,`(${s})`),this}filter(s,e,t){return this.url.searchParams.append(s,`${e}.${t}`),this}},Uo=class{constructor(s,{headers:e={},schema:t,fetch:a,urlLengthLimit:r=8e3,retry:i}){this.url=s,this.headers=new Headers(e),this.schema=t,this.fetch=a,this.urlLengthLimit=r,this.retry=i}cloneRequestState(){return{url:new URL(this.url.toString()),headers:new Headers(this.headers)}}select(s,e){const{head:t=!1,count:a}=e??{},r=t?"HEAD":"GET";let i=!1;const n=(s??"*").split("").map(u=>/\s/.test(u)&&!i?"":(u==='"'&&(i=!i),u)).join(""),{url:o,headers:c}=this.cloneRequestState();return o.searchParams.set("select",n),a&&c.append("Prefer",`count=${a}`),new ts({method:r,url:o,headers:c,schema:this.schema,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}insert(s,{count:e,defaultToNull:t=!0}={}){var a;const r="POST",{url:i,headers:n}=this.cloneRequestState();if(e&&n.append("Prefer",`count=${e}`),t||n.append("Prefer","missing=default"),Array.isArray(s)){const o=s.reduce((c,u)=>c.concat(Object.keys(u)),[]);if(o.length>0){const c=[...new Set(o)].map(u=>`"${u}"`);i.searchParams.set("columns",c.join(","))}}return new ts({method:r,url:i,headers:n,schema:this.schema,body:s,fetch:(a=this.fetch)!==null&&a!==void 0?a:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}upsert(s,{onConflict:e,ignoreDuplicates:t=!1,count:a,defaultToNull:r=!0}={}){var i;const n="POST",{url:o,headers:c}=this.cloneRequestState();if(c.append("Prefer",`resolution=${t?"ignore":"merge"}-duplicates`),e!==void 0&&o.searchParams.set("on_conflict",e),a&&c.append("Prefer",`count=${a}`),r||c.append("Prefer","missing=default"),Array.isArray(s)){const u=s.reduce((h,d)=>h.concat(Object.keys(d)),[]);if(u.length>0){const h=[...new Set(u)].map(d=>`"${d}"`);o.searchParams.set("columns",h.join(","))}}return new ts({method:n,url:o,headers:c,schema:this.schema,body:s,fetch:(i=this.fetch)!==null&&i!==void 0?i:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}update(s,{count:e}={}){var t;const a="PATCH",{url:r,headers:i}=this.cloneRequestState();return e&&i.append("Prefer",`count=${e}`),new ts({method:a,url:r,headers:i,schema:this.schema,body:s,fetch:(t=this.fetch)!==null&&t!==void 0?t:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}delete({count:s}={}){var e;const t="DELETE",{url:a,headers:r}=this.cloneRequestState();return s&&r.append("Prefer",`count=${s}`),new ts({method:t,url:a,headers:r,schema:this.schema,fetch:(e=this.fetch)!==null&&e!==void 0?e:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};function Bo(s,e){try{const n=JSON.parse(s);if(n&&typeof n=="object"&&!Array.isArray(n)){var t,a,r,i;return new ns({message:String((t=n.message)!==null&&t!==void 0?t:s),details:(a=n.details)!==null&&a!==void 0?a:"",hint:(r=n.hint)!==null&&r!==void 0?r:"",code:(i=n.code)!==null&&i!==void 0?i:""})}}catch{}return new ns({message:s||e,details:"",hint:"",code:""})}function Ur(s,e,t){var a;const r=s;return{success:!1,error:new ns({message:`${(a=r?.name)!==null&&a!==void 0?a:"FetchError"}: ${r?.message}`,details:"",hint:"",code:""}),data:null,count:null,status:e,statusText:t}}function Fo(s,e){return e===void 0||e<=0?s:(t,a)=>{const r=new AbortController,i=setTimeout(()=>r.abort(),e),n=a?.signal;if(n){if(n.aborted)return clearTimeout(i),s(t,a);const o=()=>{clearTimeout(i),r.abort()};return n.addEventListener("abort",o,{once:!0}),s(t,Mt(Mt({},a),{},{signal:r.signal})).finally(()=>{clearTimeout(i),n.removeEventListener("abort",o)})}return s(t,Mt(Mt({},a),{},{signal:r.signal})).finally(()=>clearTimeout(i))}}var Ho=class xn{constructor(e,{headers:t={},schema:a,fetch:r,timeout:i,urlLengthLimit:n=8e3,retry:o,wrapFetch:c}={}){this.url=e,this.headers=new Headers(t),this.schemaName=a,this.urlLengthLimit=n,this.timeout=i,this.wrapFetch=c,this.baseFetch=r??globalThis.fetch,this.fetch=this.baseFetch?this.decorateFetch(this.baseFetch):void 0,this.retry=o}decorateFetch(e){return Fo(this.wrapFetch?this.wrapFetch(e):e,this.timeout)}from(e,t){var a,r;if(!e||typeof e!="string"||e.trim()==="")throw new Error("Invalid relation name: relation must be a non-empty string.");return new Uo(new URL(`${this.url}/${e}`),{headers:new Headers(this.headers),schema:this.schemaName,fetch:t?.fetch?this.decorateFetch(t.fetch):this.fetch,urlLengthLimit:(a=t?.urlLengthLimit)!==null&&a!==void 0?a:this.urlLengthLimit,retry:(r=t?.retry)!==null&&r!==void 0?r:this.retry})}schema(e){return new xn(this.url,{headers:this.headers,schema:e,fetch:this.baseFetch,timeout:this.timeout,wrapFetch:this.wrapFetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}async getOpenApiSpec(){var e=this,t;const a=new Headers(e.headers);a.set("Accept","application/openapi+json"),e.schemaName&&a.set("Accept-Profile",e.schemaName);const r={};a.forEach((u,h)=>{r[h]=u});const i=(t=e.fetch)!==null&&t!==void 0?t:globalThis.fetch;let n;try{var o;n=await kn(i,`${e.url}/`,{method:"GET",headers:r},(o=e.retry)!==null&&o!==void 0?o:!0)}catch(u){return Ur(u,0,"")}let c;try{c=await n.text()}catch(u){return Ur(u,n.status,n.statusText)}if(n.ok)try{return{success:!0,error:null,data:JSON.parse(c),count:null,status:n.status,statusText:n.statusText}}catch{}return{success:!1,error:Bo(c,n.statusText),data:null,count:null,status:n.status,statusText:n.statusText}}rpc(e,t={},{head:a=!1,get:r=!1,count:i}={}){var n;let o;const c=new URL(`${this.url}/rpc/${e}`);let u;const h=p=>p!==null&&typeof p=="object"&&(!Array.isArray(p)||p.some(h)),d=a&&Object.values(t).some(h);d?(o="POST",u=t):a||r?(o=a?"HEAD":"GET",Object.entries(t).filter(([p,m])=>m!==void 0).map(([p,m])=>[p,Array.isArray(m)?`{${m.join(",")}}`:`${m}`]).forEach(([p,m])=>{c.searchParams.append(p,m)})):(o="POST",u=t);const _=new Headers(this.headers);return d?_.set("Prefer",i?`count=${i},return=minimal`:"return=minimal"):i&&_.set("Prefer",`count=${i}`),new ts({method:o,url:c,headers:_,schema:this.schemaName,body:u,fetch:(n=this.fetch)!==null&&n!==void 0?n:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};class Wo{constructor(){}static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",wsConstructor:WebSocket};const t=globalThis;if(typeof globalThis<"u"&&typeof t.WebSocket<"u")return{type:"native",wsConstructor:t.WebSocket};const a=typeof global<"u"?global:void 0;if(a&&typeof a.WebSocket<"u")return{type:"native",wsConstructor:a.WebSocket};if(typeof globalThis<"u"&&typeof t.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&t.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};const r=globalThis.process;if(r){const i=r.versions;if(i&&i.node)return{type:"unsupported",error:"Node.js detected but native WebSocket not found.",workaround:"Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){const e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let t=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),new Error(t)}static isWebSocketSupported(){try{return this.detectEnvironment().type==="native"}catch{return!1}}}const Go="2.120.0",Ko=`realtime-js/${Go}`,$n="1.0.0",Sn="2.0.0",Vo=Sn,Jo=1e4,Yo=15e3,Qo=1e4,Xo=100,Tt={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},En={close:"phx_close",error:"phx_error",join:"phx_join",leave:"phx_leave",access_token:"access_token"},tr={connecting:"connecting",closing:"closing",closed:"closed"};class Ps{constructor(e){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT="broadcast",this.allowedMetadataKeys=Ps.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=e??Ps.DEFAULT_METADATA_KEYS}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event=="string")return t(this._binaryEncodeUserBroadcastPush(e));let a=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(a))}_binaryEncodeUserBroadcastPush(e){var t;return this._isArrayBuffer((t=e.payload)===null||t===void 0?void 0:t.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){var t,a;const r=(a=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&a!==void 0?a:new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,r)}_encodeJsonUserBroadcastPush(e){var t,a;const r=(a=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&a!==void 0?a:{},n=new TextEncoder().encode(JSON.stringify(r)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,n)}_encodeUserBroadcastPush(e,t,a){var r,i;const n=new TextEncoder,o=n.encode(e.topic),c=n.encode((r=e.ref)!==null&&r!==void 0?r:""),u=n.encode((i=e.join_ref)!==null&&i!==void 0?i:""),h=n.encode(e.payload.event),d=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},_=n.encode(Object.keys(d).length===0?"":JSON.stringify(d));if(u.length>255)throw new Error(`joinRef length ${u.length} exceeds maximum of 255`);if(c.length>255)throw new Error(`ref length ${c.length} exceeds maximum of 255`);if(o.length>255)throw new Error(`topic length ${o.length} exceeds maximum of 255`);if(h.length>255)throw new Error(`userEvent length ${h.length} exceeds maximum of 255`);if(_.length>255)throw new Error(`metadata length ${_.length} exceeds maximum of 255`);const p=this.USER_BROADCAST_PUSH_META_LENGTH+u.length+c.length+o.length+h.length+_.length,m=new ArrayBuffer(this.HEADER_LENGTH+p),f=new DataView(m),y=new Uint8Array(m);let v=0;f.setUint8(v++,this.KINDS.userBroadcastPush),f.setUint8(v++,u.length),f.setUint8(v++,c.length),f.setUint8(v++,o.length),f.setUint8(v++,h.length),f.setUint8(v++,_.length),f.setUint8(v++,t),y.set(u,v),v+=u.length,y.set(c,v),v+=c.length,y.set(o,v),v+=o.length,y.set(h,v),v+=h.length,y.set(_,v),v+=_.length;var k=new Uint8Array(m.byteLength+a.byteLength);return k.set(new Uint8Array(m),0),k.set(new Uint8Array(a),m.byteLength),k.buffer}decode(e,t){if(this._isArrayBuffer(e)){let a=this._binaryDecode(e);return t(a)}if(typeof e=="string"){const a=JSON.parse(e),[r,i,n,o,c]=a;return t({join_ref:r,ref:i,topic:n,event:o,payload:c})}return t({})}_binaryDecode(e){const t=new DataView(e),a=t.getUint8(0),r=new TextDecoder;switch(a){case this.KINDS.userBroadcast:return this._decodeUserBroadcast(e,t,r)}}_decodeUserBroadcast(e,t,a){const r=t.getUint8(1),i=t.getUint8(2),n=t.getUint8(3),o=t.getUint8(4);let c=this.HEADER_LENGTH+4;const u=a.decode(e.slice(c,c+r));c=c+r;const h=a.decode(e.slice(c,c+i));c=c+i;const d=a.decode(e.slice(c,c+n));c=c+n;const _=e.slice(c,e.byteLength),p=o===this.JSON_ENCODING?JSON.parse(a.decode(_)):_,m={type:this.BROADCAST_EVENT,event:h,payload:p};return n>0&&(m.meta=JSON.parse(d)),{join_ref:null,ref:null,topic:u,event:this.BROADCAST_EVENT,payload:m}}_isArrayBuffer(e){var t;return e instanceof ArrayBuffer||((t=e?.constructor)===null||t===void 0?void 0:t.name)==="ArrayBuffer"}_pick(e,t){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).filter(([a])=>t.includes(a)))}}Ps.DEFAULT_METADATA_KEYS=["persist"];var xe;(function(s){s.abstime="abstime",s.bool="bool",s.date="date",s.daterange="daterange",s.float4="float4",s.float8="float8",s.int2="int2",s.int4="int4",s.int4range="int4range",s.int8="int8",s.int8range="int8range",s.json="json",s.jsonb="jsonb",s.money="money",s.numeric="numeric",s.oid="oid",s.reltime="reltime",s.text="text",s.time="time",s.timestamp="timestamp",s.timestamptz="timestamptz",s.timetz="timetz",s.tsrange="tsrange",s.tstzrange="tstzrange"})(xe||(xe={}));const Br=(s,e,t={})=>{var a;const r=(a=t.skipTypes)!==null&&a!==void 0?a:[];return e?Object.keys(e).reduce((i,n)=>(i[n]=Zo(n,s,e,r),i),{}):{}},Zo=(s,e,t,a)=>{const r=e.find(o=>o.name===s),i=r?.type,n=t[s];return i&&!a.includes(i)?Tn(i,n):sr(n)},Tn=(s,e)=>{if(s.charAt(0)==="_"){const t=s.slice(1,s.length);return al(e,t)}switch(s){case xe.bool:return el(e);case xe.float4:case xe.float8:case xe.int2:case xe.int4:case xe.int8:case xe.numeric:case xe.oid:return tl(e);case xe.json:case xe.jsonb:return sl(e);case xe.timestamp:return rl(e);case xe.abstime:case xe.date:case xe.daterange:case xe.int4range:case xe.int8range:case xe.money:case xe.reltime:case xe.text:case xe.time:case xe.timestamptz:case xe.timetz:case xe.tsrange:case xe.tstzrange:return sr(e);default:return sr(e)}},sr=s=>s,el=s=>{switch(s){case"t":return!0;case"f":return!1;default:return s}},tl=s=>{if(typeof s=="string"){const e=parseFloat(s);if(!Number.isNaN(e))return e}return s},sl=s=>{if(typeof s=="string")try{return JSON.parse(s)}catch{return s}return s},al=(s,e)=>{if(typeof s!="string")return s;const t=s.length-1,a=s[t];if(s[0]==="{"&&a==="}"){let i;const n=s.slice(1,t);try{i=JSON.parse("["+n+"]")}catch{i=n?n.split(","):[]}return i.map(o=>Tn(e,o))}return s},rl=s=>typeof s=="string"?s.replace(" ","T"):s,An=s=>{const e=new URL(s);return e.protocol=e.protocol.replace(/^ws/i,"http"),e.pathname=e.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),e.pathname===""||e.pathname==="/"?e.pathname="/api/broadcast":e.pathname=e.pathname+"/api/broadcast",e.href};var os=s=>typeof s=="function"?s:function(){return s},il=typeof self<"u"?self:null,ss=typeof window<"u"?window:null,ht=il||ss||globalThis,nl="2.0.0",ol=1e4,ll=1e3,cl=100,pt={connecting:0,open:1,closing:2,closed:3},Ge={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},yt={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave"},ar={longpoll:"longpoll",websocket:"websocket"},dl={complete:4},rr="base64url.bearer.phx.",Zs=class{constructor(s,e,t,a){this.channel=s,this.event=e,this.payload=t||function(){return{}},this.receivedResp=null,this.timeout=a,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(s){this.timeout=s,this.reset(),this.send()}send(){this.hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(s,e){return this.hasReceived(s)&&e(this.receivedResp.response),this.recHooks.push({status:s,callback:e}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:s,response:e,_ref:t}){this.recHooks.filter(a=>a.status===s).forEach(a=>a.callback(e))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,s=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=s,this.matchReceive(s)}),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}hasReceived(s){return this.receivedResp&&this.receivedResp.status===s}trigger(s,e){this.channel.trigger(this.refEvent,{status:s,response:e})}},Ln=class{constructor(s,e){this.callback=s,this.timerCalc=e,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}},ul=class{constructor(s,e,t){this.state=Ge.closed,this.topic=s,this.params=os(e||{}),this.socket=t,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new Zs(this,yt.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new Ln(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive("ok",()=>{this.state=Ge.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(a=>a.send()),this.pushBuffer=[]}),this.joinPush.receive("error",a=>{this.state=Ge.errored,this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,a),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log("channel",`close ${this.topic}`),this.state=Ge.closed,this.socket.remove(this)}),this.onError(a=>{this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,a),this.isJoining()&&this.joinPush.reset(),this.state=Ge.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive("timeout",()=>{this.socket.hasLogger()&&this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),new Zs(this,yt.leave,os({}),this.timeout).send(),this.state=Ge.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(yt.reply,(a,r)=>{this.trigger(this.replyEventName(r),a)})}join(s=this.timeout){if(this.joinedOnce)throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");return this.timeout=s,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(s=>s.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=Ge.closed,this.bindings=[]}onClose(s){this.on(yt.close,s)}onError(s){return this.on(yt.error,e=>s(e))}on(s,e){let t=this.bindingRef++;return this.bindings.push({event:s,ref:t,callback:e}),t}off(s,e){this.bindings=this.bindings.filter(t=>!(t.event===s&&(typeof e>"u"||e===t.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(s,e,t=this.timeout){if(e=e||{},!this.joinedOnce)throw new Error(`tried to push '${s}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let a=new Zs(this,s,function(){return e},t);return this.canPush()?a.send():(a.startTimeout(),this.pushBuffer.push(a)),a}leave(s=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=Ge.leaving;let e=()=>{this.socket.hasLogger()&&this.socket.log("channel",`leave ${this.topic}`),this.trigger(yt.close,"leave")},t=new Zs(this,yt.leave,os({}),s);return t.receive("ok",()=>e()).receive("timeout",()=>e()),t.send(),this.canPush()||t.trigger("ok",{}),t}onMessage(s,e,t){return e}filterBindings(s,e,t){return!0}isMember(s,e,t,a){return this.topic!==s?!1:a&&a!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log("channel","dropping outdated message",{topic:s,event:e,payload:t,joinRef:a}),!1):!0}joinRef(){return this.joinPush.ref}rejoin(s=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=Ge.joining,this.joinPush.resend(s))}trigger(s,e,t,a){let r=this.onMessage(s,e,t,a);if(e&&!r)throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");let i=this.bindings.filter(n=>n.event===s&&this.filterBindings(n,e,t));for(let n=0;n<i.length;n++)i[n].callback(r,t,a||this.joinRef())}replyEventName(s){return`chan_reply_${s}`}isClosed(){return this.state===Ge.closed}isErrored(){return this.state===Ge.errored}isJoined(){return this.state===Ge.joined}isJoining(){return this.state===Ge.joining}isLeaving(){return this.state===Ge.leaving}},ya=class{static request(s,e,t,a,r,i,n){if(ht.XDomainRequest){let o=new ht.XDomainRequest;return this.xdomainRequest(o,s,e,a,r,i,n)}else if(ht.XMLHttpRequest){let o=new ht.XMLHttpRequest;return this.xhrRequest(o,s,e,t,a,r,i,n)}else{if(ht.fetch&&ht.AbortController)return this.fetchRequest(s,e,t,a,r,i,n);throw new Error("No suitable XMLHttpRequest implementation found")}}static fetchRequest(s,e,t,a,r,i,n){let o={method:s,headers:t,body:a},c=null;return r&&(c=new AbortController,setTimeout(()=>c.abort(),r),o.signal=c.signal),ht.fetch(e,o).then(u=>u.text()).then(u=>this.parseJSON(u)).then(u=>n&&n(u)).catch(u=>{u.name==="AbortError"&&i?i():n&&n(null)}),c}static xdomainRequest(s,e,t,a,r,i,n){return s.timeout=r,s.open(e,t),s.onload=()=>{let o=this.parseJSON(s.responseText);n&&n(o)},i&&(s.ontimeout=i),s.onprogress=()=>{},s.send(a),s}static xhrRequest(s,e,t,a,r,i,n,o){s.open(e,t,!0),s.timeout=i;for(let[c,u]of Object.entries(a))s.setRequestHeader(c,u);return s.onerror=()=>o&&o(null),s.onreadystatechange=()=>{if(s.readyState===dl.complete&&o){let c=this.parseJSON(s.responseText);o(c)}},n&&(s.ontimeout=n),s.send(r),s}static parseJSON(s){if(!s||s==="")return null;try{return JSON.parse(s)}catch{return console&&console.log("failed to parse JSON response",s),null}}static serialize(s,e){let t=[];for(var a in s){if(!Object.prototype.hasOwnProperty.call(s,a))continue;let r=e?`${e}[${a}]`:a,i=s[a];typeof i=="object"?t.push(this.serialize(i,r)):t.push(encodeURIComponent(r)+"="+encodeURIComponent(i))}return t.join("&")}static appendParams(s,e){if(Object.keys(e).length===0)return s;let t=s.match(/\?/)?"&":"?";return`${s}${t}${this.serialize(e)}`}},hl=s=>{let e="",t=new Uint8Array(s),a=t.byteLength;for(let r=0;r<a;r++)e+=String.fromCharCode(t[r]);return btoa(e)},Vt=class{constructor(s,e){e&&e.length===2&&e[1].startsWith(rr)&&(this.authToken=atob(e[1].slice(rr.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(s),this.readyState=pt.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(s){return s.replace("ws://","http://").replace("wss://","https://").replace(new RegExp("(.*)/"+ar.websocket),"$1/"+ar.longpoll)}endpointURL(){return ya.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(s,e,t){this.close(s,e,t),this.readyState=pt.connecting}ontimeout(){this.onerror("timeout"),this.closeAndRetry(1005,"timeout",!1)}isActive(){return this.readyState===pt.open||this.readyState===pt.connecting}poll(){const s={Accept:"application/json"};this.authToken&&(s["X-Phoenix-AuthToken"]=this.authToken),this.ajax("GET",s,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:a,messages:r}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,"session_gone",!1);return}this.token=a}else t=0;switch(t){case 200:r.forEach(i=>{setTimeout(()=>this.onmessage({data:i}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=pt.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,"forbidden",!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,"internal server error",500);break;default:throw new Error(`unhandled poll status ${t}`)}})}send(s){typeof s!="string"&&(s=hl(s)),this.currentBatch?this.currentBatch.push(s):this.awaitingBatchAck?this.batchBuffer.push(s):(this.currentBatch=[s],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(s,e=0){this.awaitingBatchAck=!0;const t=e+cl,a=s.slice(e,t);this.ajax("POST",{"Content-Type":"application/x-ndjson"},a.join(`
`),()=>this.onerror("timeout"),r=>{!r||r.status!==200?(this.awaitingBatchAck=!1,this.onerror(r&&r.status),this.closeAndRetry(1011,"internal server error",!1)):t<s.length?this.batchSend(s,t):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(s,e,t){for(let r of this.reqs)r.abort();this.readyState=pt.closed;let a=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:s,reason:e,wasClean:t});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<"u"?this.onclose(new CloseEvent("close",a)):this.onclose(a)}ajax(s,e,t,a,r){let i,n=()=>{this.reqs.delete(i),a()};i=ya.request(s,this.endpointURL(),e,t,this.timeout,n,o=>{this.reqs.delete(i),this.isActive()&&r(o)}),this.reqs.add(i)}},pl=class Es{constructor(e,t={}){let a=t.events||{state:"presence_state",diff:"presence_diff"};this.state=Object.create(null),this.pendingDiffs=[],this.channel=e,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(a.state,r=>{let{onJoin:i,onLeave:n,onSync:o}=this.caller;this.joinRef=this.channel.joinRef(),this.state=Es.syncState(this.state,r,i,n),this.pendingDiffs.forEach(c=>{this.state=Es.syncDiff(this.state,c,i,n)}),this.pendingDiffs=[],o()}),this.channel.on(a.diff,r=>{let{onJoin:i,onLeave:n,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(r):(this.state=Es.syncDiff(this.state,r,i,n),o())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(e){return Es.list(this.state,e)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,a,r){let i=this.toNullProtoObj(this.clone(e));t=this.toNullProtoObj(t);let n=Object.create(null),o=Object.create(null);return this.map(i,(c,u)=>{t[c]||(o[c]=u)}),this.map(t,(c,u)=>{let h=i[c];if(h){let d=u.metas.map(f=>f.phx_ref),_=h.metas.map(f=>f.phx_ref),p=u.metas.filter(f=>_.indexOf(f.phx_ref)<0),m=h.metas.filter(f=>d.indexOf(f.phx_ref)<0);p.length>0&&(n[c]=u,n[c].metas=p),m.length>0&&(o[c]=this.clone(h),o[c].metas=m)}else n[c]=u}),this.syncDiff(i,{joins:n,leaves:o},a,r)}static syncDiff(e,t,a,r){e=this.toNullProtoObj(e);let{joins:i,leaves:n}=this.clone(t);return a||(a=function(){}),r||(r=function(){}),this.map(i,(o,c)=>{let u=e[o];if(e[o]=this.clone(c),u){let h=e[o].metas.map(_=>_.phx_ref),d=u.metas.filter(_=>h.indexOf(_.phx_ref)<0);e[o].metas.unshift(...d)}a(o,u,c)}),this.map(n,(o,c)=>{let u=e[o];if(!u)return;let h=c.metas.map(d=>d.phx_ref);u.metas=u.metas.filter(d=>h.indexOf(d.phx_ref)<0),r(o,u,c),u.metas.length===0&&delete e[o]}),e}static list(e,t){return t||(t=function(a,r){return r}),this.map(e,(a,r)=>t(a,r))}static map(e,t){return Object.getOwnPropertyNames(e).map(a=>t(a,e[a]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let t=Object.create(null);return Object.getOwnPropertyNames(e).forEach(a=>{t[a]=e[a]}),t}static clone(e){return JSON.parse(JSON.stringify(e))}},ea={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(s,e){if(s.payload.constructor===ArrayBuffer)return e(this.binaryEncode(s));{let t=[s.join_ref,s.ref,s.topic,s.event,s.payload];return e(JSON.stringify(t))}},decode(s,e){if(s.constructor===ArrayBuffer)return e(this.binaryDecode(s));{let[t,a,r,i,n]=JSON.parse(s);return e({join_ref:t,ref:a,topic:r,event:i,payload:n})}},binaryEncode(s){let{join_ref:e,ref:t,event:a,topic:r,payload:i}=s,n=new TextEncoder,o=n.encode(e),c=n.encode(t),u=n.encode(r),h=n.encode(a);this.assertFieldSize(o.byteLength,"join_ref"),this.assertFieldSize(c.byteLength,"ref"),this.assertFieldSize(u.byteLength,"topic"),this.assertFieldSize(h.byteLength,"event");let d=this.META_LENGTH+o.byteLength+c.byteLength+u.byteLength+h.byteLength,_=new ArrayBuffer(this.HEADER_LENGTH+d),p=new Uint8Array(_),m=new DataView(_),f=0;m.setUint8(f++,this.KINDS.push),m.setUint8(f++,o.byteLength),m.setUint8(f++,c.byteLength),m.setUint8(f++,u.byteLength),m.setUint8(f++,h.byteLength),p.set(o,f),f+=o.byteLength,p.set(c,f),f+=c.byteLength,p.set(u,f),f+=u.byteLength,p.set(h,f),f+=h.byteLength;var y=new Uint8Array(_.byteLength+i.byteLength);return y.set(p,0),y.set(new Uint8Array(i),_.byteLength),y.buffer},assertFieldSize(s,e){if(s>255)throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${s} bytes`)},binaryDecode(s){let e=new DataView(s),t=e.getUint8(0),a=new TextDecoder;switch(t){case this.KINDS.push:return this.decodePush(s,e,a);case this.KINDS.reply:return this.decodeReply(s,e,a);case this.KINDS.broadcast:return this.decodeBroadcast(s,e,a)}},decodePush(s,e,t){let a=e.getUint8(1),r=e.getUint8(2),i=e.getUint8(3),n=this.HEADER_LENGTH+this.META_LENGTH-1,o=t.decode(s.slice(n,n+a));n=n+a;let c=t.decode(s.slice(n,n+r));n=n+r;let u=t.decode(s.slice(n,n+i));n=n+i;let h=s.slice(n,s.byteLength);return{join_ref:o,ref:null,topic:c,event:u,payload:h}},decodeReply(s,e,t){let a=e.getUint8(1),r=e.getUint8(2),i=e.getUint8(3),n=e.getUint8(4),o=this.HEADER_LENGTH+this.META_LENGTH,c=t.decode(s.slice(o,o+a));o=o+a;let u=t.decode(s.slice(o,o+r));o=o+r;let h=t.decode(s.slice(o,o+i));o=o+i;let d=t.decode(s.slice(o,o+n));o=o+n;let _=s.slice(o,s.byteLength),p={status:d,response:_};return{join_ref:c,ref:u,topic:h,event:yt.reply,payload:p}},decodeBroadcast(s,e,t){let a=e.getUint8(1),r=e.getUint8(2),i=this.HEADER_LENGTH+2,n=t.decode(s.slice(i,i+a));i=i+a;let o=t.decode(s.slice(i,i+r));i=i+r;let c=s.slice(i,s.byteLength);return{join_ref:null,ref:null,topic:n,event:o,payload:c}}},_l=class{constructor(s,e={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=e.timeout||ol,this.transport=e.transport||ht.WebSocket||Vt,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=e.longPollFallbackMs,this.fallbackTimer=null;let t=null;try{t=ht&&ht.sessionStorage}catch{}this.sessionStore=e.sessionStorage||t,this.establishedConnections=0,this.defaultEncoder=ea.encode.bind(ea),this.defaultDecoder=ea.decode.bind(ea),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=e.binaryType||"arraybuffer",this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport!==Vt?(this.encode=e.encode||this.defaultEncoder,this.decode=e.decode||this.defaultDecoder):(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder);let a=null;ss&&ss.addEventListener&&(ss.addEventListener("pagehide",r=>{this.conn&&(this.disconnect(),a=this.connectClock)}),ss.addEventListener("pageshow",r=>{a===this.connectClock&&(a=null,this.connect())}),ss.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=e.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=e.autoSendHeartbeat??!0,this.heartbeatCallback=e.heartbeatCallback??(()=>{}),this.rejoinAfterMs=r=>e.rejoinAfterMs?e.rejoinAfterMs(r):[1e3,2e3,5e3][r-1]||1e4,this.reconnectAfterMs=r=>e.reconnectAfterMs?e.reconnectAfterMs(r):[10,50,100,150,200,250,500,1e3,2e3][r-1]||5e3,this.logger=e.logger||null,!this.logger&&e.debug&&(this.logger=(r,i,n)=>{console.log(`${r}: ${i}`,n)}),this.longpollerTimeout=e.longpollerTimeout||2e4,this.params=os(e.params||{}),this.endPoint=`${s}/${ar.websocket}`,this.vsn=e.vsn||nl,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new Ln(()=>{if(this.pageHidden){this.log("Not reconnecting as page is hidden!"),this.teardown();return}this.teardown(async()=>{e.beforeReconnect&&await e.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=e.authToken&&os(e.authToken)}getLongPollTransport(){return Vt}replaceTransport(s){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&(this.conn.close(),this.conn=null),this.transport=s}protocol(){return location.protocol.match(/^https/)?"wss":"ws"}endPointURL(){let s=ya.appendParams(ya.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return s.charAt(0)!=="/"?s:s.charAt(1)==="/"?`${this.protocol()}:${s}`:`${this.protocol()}://${location.host}${s}`}disconnect(s,e,t){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,s&&s()},e,t)}connect(s){s&&(console&&console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"),this.params=os(s)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==Vt?this.connectWithFallback(Vt,this.longPollFallbackMs):this.transportConnect())}log(s,e,t){this.logger&&this.logger(s,e,t)}hasLogger(){return this.logger!==null}onOpen(s){let e=this.makeRef();return this.stateChangeCallbacks.open.push([e,s]),e}onClose(s){let e=this.makeRef();return this.stateChangeCallbacks.close.push([e,s]),e}onError(s){let e=this.makeRef();return this.stateChangeCallbacks.error.push([e,s]),e}onMessage(s){let e=this.makeRef();return this.stateChangeCallbacks.message.push([e,s]),e}onHeartbeat(s){this.heartbeatCallback=s}ping(s){if(!this.isConnected())return!1;let e=this.makeRef(),t=Date.now();this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:e});let a=this.onMessage(r=>{r.ref===e&&(this.off([a]),s(Date.now()-t))});return!0}transportName(s){switch(s){case Vt:return"LongPoll";default:return s.name}}transportConnect(){this.connectClock++,this.closeWasClean=!1;let s;this.authToken&&(s=["phoenix",`${rr}${btoa(this.authToken()).replace(/=/g,"")}`]),this.conn=new this.transport(this.endPointURL(),s),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(s){return this.sessionStore&&this.sessionStore.getItem(s)}storeSession(s,e){this.sessionStore&&this.sessionStore.setItem(s,e)}connectWithFallback(s,e=2500){clearTimeout(this.fallbackTimer);let t=!1,a=!0,r,i,n=this.transportName(s),o=c=>{this.log("transport",`falling back to ${n}...`,c),this.off([r,i]),a=!1,this.replaceTransport(s),this.transportConnect()};if(this.getSession(`phx:fallback:${n}`))return o("memorized");this.fallbackTimer=setTimeout(o,e),i=this.onError(c=>{this.log("transport","error",c),a&&!t&&(clearTimeout(this.fallbackTimer),o(c))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(t=!0,!a){let c=this.transportName(s);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${c}`,"true"),this.log("transport",`established ${c} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(o,e),this.ping(c=>{this.log("transport","connected to primary after",c),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log("transport",`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks("open")}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(s){this.log("error","error in heartbeat callback",s)}this.triggerChanError(new Error("heartbeat timeout")),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),ll,"heartbeat timeout")}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(s,e,t){if(!this.conn)return s&&s();const a=this.conn;this.waitForBufferDone(a,()=>{e?a.close(e,t||""):a.close(),this.waitForSocketClosed(a,()=>{this.conn===a&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),s&&s()})})}waitForBufferDone(s,e,t=1){if(t===5||!s.bufferedAmount){e();return}setTimeout(()=>{this.waitForBufferDone(s,e,t+1)},150*t)}waitForSocketClosed(s,e,t=1){if(t===5||s.readyState===pt.closed){e();return}setTimeout(()=>{this.waitForSocketClosed(s,e,t+1)},150*t)}onConnClose(s){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log("transport","close",s),this.triggerChanError(s),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks("close",s)}onConnError(s){this.hasLogger()&&this.log("transport","error",s);let e=this.transport,t=this.establishedConnections;this.triggerStateCallbacks("error",s,e,t),(e===this.transport||t>0)&&this.triggerChanError(s)}triggerChanError(s){this.channels.forEach(e=>{e.isErrored()||e.isLeaving()||e.isClosed()||e.trigger(yt.error,s)})}connectionState(){switch(this.conn&&this.conn.readyState){case pt.connecting:return"connecting";case pt.open:return"open";case pt.closing:return"closing";default:return"closed"}}isConnected(){return this.connectionState()==="open"}remove(s){this.off(s.stateChangeRefs),this.channels=this.channels.filter(e=>e!==s)}off(s){for(let e in this.stateChangeCallbacks)this.stateChangeCallbacks[e]=this.stateChangeCallbacks[e].filter(([t])=>s.indexOf(t)===-1)}channel(s,e={}){let t=new ul(s,e,this);return this.channels.push(t),t}push(s){if(this.hasLogger()){let{topic:e,event:t,payload:a,ref:r,join_ref:i}=s;this.log("push",`${e} ${t} (${i}, ${r})`,a)}this.isConnected()?this.encode(s,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(s,e=>this.conn.send(e)))}makeRef(){let s=this.ref+1;return s===this.ref?this.ref=0:this.ref=s,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(s){this.log("error","error in heartbeat callback",s)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(s){this.log("error","error in heartbeat callback",s)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(s=>s()),this.sendBuffer=[])}onConnMessage(s){this.decode(s.data,e=>{let{topic:t,event:a,payload:r,ref:i,join_ref:n}=e;if(i&&i===this.pendingHeartbeatRef){const o=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(r.status==="ok"?"ok":"error",o)}catch(c){this.log("error","error in heartbeat callback",c)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log("receive",`${r.status||""} ${t} ${a} ${i&&"("+i+")"||""}`.trim(),r);for(let o=0;o<this.channels.length;o++){const c=this.channels[o];c.isMember(t,a,r,n)&&c.trigger(a,r,i,n)}this.triggerStateCallbacks("message",e)})}triggerStateCallbacks(s,...e){try{this.stateChangeCallbacks[s].forEach(([t,a])=>{try{a(...e)}catch(r){this.log("error",`error in ${s} callback`,r)}})}catch(t){this.log("error",`error triggering ${s} callbacks`,t)}}leaveOpenTopic(s){let e=this.channels.find(t=>t.topic===s&&(t.isJoined()||t.isJoining()));e&&(this.hasLogger()&&this.log("transport",`leaving duplicate topic "${s}"`),e.leave())}};class qs{constructor(e,t){const a=fl(t);this.presence=new pl(e.getChannel(),a),this.presence.onJoin((r,i,n)=>{const o=qs.onJoinPayload(r,i,n);e.getChannel().trigger("presence",o)}),this.presence.onLeave((r,i,n)=>{const o=qs.onLeavePayload(r,i,n);e.getChannel().trigger("presence",o)}),this.presence.onSync(()=>{e.getChannel().trigger("presence",{event:"sync"})})}get state(){return qs.transformState(this.presence.state)}static transformState(e){return e=ml(e),Object.getOwnPropertyNames(e).reduce((t,a)=>{const r=e[a];return t[a]=ua(r),t},{})}static onJoinPayload(e,t,a){const r=Fr(t),i=ua(a);return{event:"join",key:e,currentPresences:r,newPresences:i}}static onLeavePayload(e,t,a){const r=Fr(t),i=ua(a);return{event:"leave",key:e,currentPresences:r,leftPresences:i}}}function ua(s){return s.metas.map(e=>{const t=Object.getOwnPropertyDescriptors(e),a=Object.defineProperties({},t);return a.presence_ref=a.phx_ref,delete a.phx_ref,delete a.phx_ref_prev,a})}function ml(s){return JSON.parse(JSON.stringify(s))}function fl(s){return s?.events&&{events:s.events}}function Fr(s){return s?.metas?ua(s):[]}var Hr;(function(s){s.SYNC="sync",s.JOIN="join",s.LEAVE="leave"})(Hr||(Hr={}));class gl{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new qs(this.channel.channelAdapter,t)}}function vl(s){if(s instanceof Error)return s;if(typeof s=="string")return new Error(s);if(s&&typeof s=="object"){const e=s;if(typeof e.code=="number"){const t=typeof e.reason=="string"&&e.reason?` (${e.reason})`:"";return new Error(`socket closed: ${e.code}${t}`,{cause:s})}return new Error("channel error: transport failure",{cause:s})}return new Error("channel error: connection lost")}class bl{constructor(e,t,a){const r=yl(a);this.channel=e.getSocket().channel(t,r),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,a){let r;try{r=this.channel.push(e,t,a)}catch{throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>Xo){const i=this.channel.pushBuffer.shift();i.cancelTimeout(),this.socket.log("channel",`discarded push due to buffer overflow: ${i.event}`,i.payload())}return r}updateJoinPayload(e){const t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===Tt.joined}isJoined(){return this.state===Tt.joined}isJoining(){return this.state===Tt.joining}isClosed(){return this.state===Tt.closed}isLeaving(){return this.state===Tt.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}}function yl(s){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},s.config)}}const wl=/[,()"\\]/,kl=s=>wl.test(s)||s!==s.trim(),xl=s=>`"${s.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`,Wr=s=>{const e=s===null?"null":String(s);return kl(e)?xl(e):e},$l=s=>s===null?"null":String(s),Sl=(s,e)=>{if(s==="in"){const t=Array.isArray(e)?e:[e];if(t.length===0)throw new Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(t)).map(r=>Wr(r)).join(",")})`}return s==="is"?`is.${$l(e)}`:`${s}.${Wr(e)}`};class El{constructor(){this.filters=[]}add(e,t,a,r=!1){const i=r?"not.":"";return this.filters.push(`${e}=${i}${Sl(t,a)}`),this}eq(e,t){return this.add(e,"eq",t)}neq(e,t){return this.add(e,"neq",t)}gt(e,t){return this.add(e,"gt",t)}gte(e,t){return this.add(e,"gte",t)}lt(e,t){return this.add(e,"lt",t)}lte(e,t){return this.add(e,"lte",t)}in(e,t){return this.add(e,"in",t)}like(e,t){return this.add(e,"like",t)}ilike(e,t){return this.add(e,"ilike",t)}match(e,t){return this.add(e,"match",t)}imatch(e,t){return this.add(e,"imatch",t)}is(e,t){return this.add(e,"is",t)}isDistinct(e,t){return this.add(e,"isdistinct",t)}not(e,t,a){return this.add(e,t,a,!0)}build(){return this.filters.join(",")}toString(){return this.build()}}var Gr;(function(s){s.ALL="*",s.INSERT="INSERT",s.UPDATE="UPDATE",s.DELETE="DELETE"})(Gr||(Gr={}));var Pt;(function(s){s.BROADCAST="broadcast",s.PRESENCE="presence",s.POSTGRES_CHANGES="postgres_changes",s.SYSTEM="system"})(Pt||(Pt={}));var wt;(function(s){s.SUBSCRIBED="SUBSCRIBED",s.TIMED_OUT="TIMED_OUT",s.CLOSED="CLOSED",s.CHANNEL_ERROR="CHANNEL_ERROR"})(wt||(wt={}));class kt{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},a){var r,i;if(this.topic=e,this.params=t,this.socket=a,this.bindings={},this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config),this.channelAdapter=new bl(this.socket.socketAdapter,e,this.params),this.presence=new gl(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=An(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&(!((i=(r=this.params.config)===null||r===void 0?void 0:r.broadcast)===null||i===void 0)&&i.replay))throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,t=this.timeout){var a,r,i,n;if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){const{config:{broadcast:o,presence:c,private:u,postgres_changes_options:h}}=this.params,d=(r=(a=this.bindings.postgres_changes)===null||a===void 0?void 0:a.map(y=>y.filter))!==null&&r!==void 0?r:[],_=!!this.bindings[Pt.PRESENCE]&&this.bindings[Pt.PRESENCE].length>0||((i=this.params.config.presence)===null||i===void 0?void 0:i.enabled)===!0,p={},m=Object.assign({broadcast:o,presence:Object.assign(Object.assign({},c),{enabled:_}),postgres_changes:d,private:u},h?{postgres_changes_options:h}:{});this.socket.accessTokenValue&&(p.access_token=this.socket.accessTokenValue),this._onError(y=>{e?.(wt.CHANNEL_ERROR,vl(y))}),this._onClose(()=>e?.(wt.CLOSED)),this.updateJoinPayload(Object.assign({config:m},p)),this._updateFilterMessage();const f=h?.wait&&d.length>0?Math.max(t,((n=h.timeout)!==null&&n!==void 0?n:Yo)+Qo):t;this.channelAdapter.subscribe(f).receive("ok",async({postgres_changes:y})=>{if(this.socket._isManualToken()||this.socket.setAuth(),y===void 0){e?.(wt.SUBSCRIBED);return}this._updatePostgresBindings(y,e)}).receive("error",y=>{this.state=Tt.errored;const v=Object.values(y).join(", ")||"error";e?.(wt.CHANNEL_ERROR,new Error(v,{cause:y}))}).receive("timeout",()=>{e?.(wt.TIMED_OUT)})}return this}_updatePostgresBindings(e,t){var a;const r=this.bindings.postgres_changes,i=(a=r?.length)!==null&&a!==void 0?a:0,n=[];for(let o=0;o<i;o++){const c=r[o],{filter:{event:u,schema:h,table:d,filter:_}}=c,p=e&&e[o];if(p&&p.event===u&&kt.isFilterValueEqual(p.schema,h)&&kt.isFilterValueEqual(p.table,d)&&kt.isFilterValueEqual(p.filter,_))n.push(Object.assign(Object.assign({},c),{id:p.id}));else{this.unsubscribe(),this.state=Tt.errored,t?.(wt.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=n,this.state!=Tt.errored&&t&&t(wt.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,a){const r=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),i=e===Pt.PRESENCE||e===Pt.POSTGRES_CHANGES;if(r&&i)throw this.socket.log("channel",`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,t,a)}async httpSend(e,t,a={}){var r;if(t==null)return Promise.reject(new Error("Payload is required for httpSend()"));const i=t instanceof ArrayBuffer||ArrayBuffer.isView(t),n={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":i?"application/octet-stream":"application/json"};this.socket.accessTokenValue&&(n.Authorization=`Bearer ${this.socket.accessTokenValue}`);const o=new URL(this.broadcastEndpointURL);if(o.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&o.searchParams.set("private","true"),a.persist){if(!this.private)return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));const d=typeof a.persist=="object"?a.persist.ttl:void 0;d===void 0?o.searchParams.set("persist","true"):o.searchParams.set("persist[ttl]",String(d))}const c={method:"POST",headers:n,body:i?t:JSON.stringify(t)},u=await this._fetchWithTimeout(o.toString(),c,(r=a.timeout)!==null&&r!==void 0?r:this.timeout);if(u.status===202)return{success:!0};if(u.status===404)return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));let h=u.statusText;try{const d=await u.json();h=d.error||d.message||h}catch{}return Promise.reject(new Error(h))}async send(e,t={}){var a,r;if(e.type==="broadcast"&&e.persist&&(!this.private||this.socket.vsn===$n)){const i=this.private?"Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.":"Realtime send() cannot store a message on a public channel.";return this.socket.hasLogger()?this.socket.log("channel",i):console.error(i),"error"}if(!this.channelAdapter.canPush()&&e.type==="broadcast"){const i="Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";this.socket.hasLogger()?this.socket.log("channel",i):console.warn(i);const{event:n,payload:o}=e;if(e.persist){const h="Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";return this.socket.hasLogger()?this.socket.log("channel",h):console.error(h),"error"}const c={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"};this.socket.accessTokenValue&&(c.Authorization=`Bearer ${this.socket.accessTokenValue}`);const u={method:"POST",headers:c,body:JSON.stringify({messages:[{topic:this.subTopic,event:n,payload:o,private:this.private}]})};try{const h=await this._fetchWithTimeout(this.broadcastEndpointURL,u,(a=t.timeout)!==null&&a!==void 0?a:this.timeout);return await((r=h.body)===null||r===void 0?void 0:r.cancel()),h.ok?"ok":"error"}catch(h){return h instanceof Error&&h.name==="AbortError"?"timed out":"error"}}else return new Promise(i=>{var n,o,c;const u=this.channelAdapter.push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((c=(o=(n=this.params)===null||n===void 0?void 0:n.config)===null||o===void 0?void 0:o.broadcast)===null||c===void 0)&&c.ack)&&i("ok"),u.receive("ok",()=>i("ok")),u.receive("error",h=>i(e.persist&&typeof h?.error=="string"?h.error:"error")),u.receive("timeout",()=>i("timed out"))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive("ok",()=>t("ok")).receive("timeout",()=>t("timed out")).receive("error",()=>t("error"))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,a){const r=new AbortController,i=setTimeout(()=>r.abort(),a),n=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:r.signal}));return clearTimeout(i),n}_on(e,t,a){var r;const i=e.toLocaleLowerCase(),n=t?.filter;if((n instanceof El||typeof n=="object"&&n!==null&&typeof n.build=="function")&&(t=Object.assign(Object.assign({},t),{filter:n.build()})),i===Pt.POSTGRES_CHANGES&&((r=this.bindings[i])===null||r===void 0?void 0:r.find(h=>kt.isSamePostgresFilter(h.filter,t))))return this.socket.log("error",`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,t),this;const o=this.channelAdapter.on(e,a),c={type:i,filter:t,callback:a,ref:o};return this.bindings[i]?this.bindings[i].push(c):this.bindings[i]=[c],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,a)=>{var r,i,n,o,c,u,h;const d=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(d,a))return!1;const _=(r=this.bindings[d])===null||r===void 0?void 0:r.find(p=>p.ref===e.ref);if(!_)return!0;if(["broadcast","presence","postgres_changes"].includes(d))if("id"in _){const p=_.id,m=(i=_.filter)===null||i===void 0?void 0:i.event;return p&&((n=t.ids)===null||n===void 0?void 0:n.includes(p))&&(m==="*"||m?.toLocaleLowerCase()===((o=t.data)===null||o===void 0?void 0:o.type.toLocaleLowerCase()))}else{const p=(u=(c=_?.filter)===null||c===void 0?void 0:c.event)===null||u===void 0?void 0:u.toLocaleLowerCase();return p==="*"||p===((h=t?.event)===null||h===void 0?void 0:h.toLocaleLowerCase())}else return _.type.toLocaleLowerCase()===d})}_notThisChannelEvent(e,t){const{close:a,error:r,leave:i,join:n}=En;return t&&[a,r,i,n].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,a)=>{if(typeof t=="object"&&"ids"in t){const r=t.data,{schema:i,table:n,commit_timestamp:o,type:c,errors:u}=r;return Object.assign(Object.assign({},{schema:i,table:n,commit_timestamp:o,eventType:c,new:{},old:{},errors:u}),this._getPayloadRecords(r))}return t})}copyBindings(e){if(this.joinedOnce)throw new Error("cannot copy bindings into joined channel");for(const t in e.bindings)for(const a of e.bindings[t])this._on(a.type,a.filter,a.callback)}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}static isSamePostgresFilter(e,t){var a,r,i,n;const o=(r=(a=e?.select)===null||a===void 0?void 0:a.join())!==null&&r!==void 0?r:void 0,c=(n=(i=t?.select)===null||i===void 0?void 0:i.join())!==null&&n!==void 0?n:void 0;return e?.event===t?.event&&kt.isFilterValueEqual(e?.schema,t?.schema)&&kt.isFilterValueEqual(e?.table,t?.table)&&kt.isFilterValueEqual(e?.filter,t?.filter)&&o===c}_getPayloadRecords(e){const t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=Br(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=Br(e.columns,e.old_record)),t}}class Tl{constructor(e,t){this.socket=new _l(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,a,r=1e4){return new Promise(i=>{setTimeout(()=>i("timeout"),r),this.socket.disconnect(()=>{e(),i("ok")},t,a)})}push(e){this.socket.push(e)}log(e,t,a){this.socket.log(e,t,a)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==tr.connecting}isDisconnecting(){return this.socket.connectionState()==tr.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}}const Kr={HEARTBEAT_INTERVAL:25e3},Al=[1e3,2e3,5e3,1e4],Ll=1e4;function Rl(){const s=new Map;return{get length(){return s.size},clear(){s.clear()},getItem(e){return s.has(e)?s.get(e):null},key(e){var t;return(t=Array.from(s.keys())[e])!==null&&t!==void 0?t:null},removeItem(e){s.delete(e)},setItem(e,t){s.set(e,String(t))}}}function ql(){try{if(typeof globalThis<"u"&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return Rl()}const Cl=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;class Il{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){var a;if(this.channels=new Array,this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint="",this.headers={},this.params={},this.ref=0,this.serializer=new Ps,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=i=>i?(...n)=>i(...n):(...n)=>fetch(...n),!(!((a=t?.params)===null||a===void 0)&&a.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=t.params.apikey;const r=this._initializeOptions(t);this.socketAdapter=new Tl(e,r),this.httpEndpoint=An(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely("connect"),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){const t=e.message;throw new Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this._cancelPendingDisconnect(),this.isDisconnecting()?"ok":await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return t==="ok"&&e.teardown(),t}async removeAllChannels(){const e=this.channels.map(async a=>{const r=await a.unsubscribe();return a.teardown(),r}),t=await Promise.all(e);return await this.disconnect(),t}log(e,t,a){this.socketAdapter.log(e,t,a)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||tr.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){const a=`realtime:${e}`,r=this.getChannels().find(i=>i.topic===a);if(r)return r;{const i=new kt(`realtime:${e}`,t,this);return this._cancelPendingDisconnect(),this.channels.push(i),i}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){const t=++this._authGeneration,a=this._performAuth(e,t);t===this._authGeneration&&(this._authPromise=a);try{await a}finally{this._authPromise===a&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic),this.channels.length===0&&(this.log("transport","no channels remaining, scheduling disconnect"),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log("transport","disconnecting immediately - no channels"),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log("transport","deferred disconnect fired - no channels, disconnecting"),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log("transport",`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log("transport","pending disconnect cancelled - channel activity detected"),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,t){let a,r=!1;if(e)a=e,r=!0;else if(this.accessToken)try{a=await this.accessToken()}catch(i){this.log("error","Error fetching access token from callback",i),a=this.accessTokenValue}else a=this.accessTokenValue;t===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:r&&(this._manuallySetToken=!0),this.accessTokenValue!=a&&(this.accessTokenValue=a,this.channels.forEach(i=>{const n={access_token:a,version:Ko};i.updateJoinPayload(n),i.joinedOnce&&i.channelAdapter.isJoined()&&i.channelAdapter.push(En.access_token,{access_token:a})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this._isManualToken()||this.setAuth().catch(t=>{this.log("error",`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(t=>{this.log("error","error waiting for auth on connect",t)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,a)=>{t!=="disconnected"&&(t=="sent"&&this._setAuthSafely(),e&&e(t,a))}}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");const e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&(this.log("worker","terminating worker"),this.workerRef.terminate(),this.workerRef=void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{const a=new Blob([Cl],{type:"application/javascript"});t=URL.createObjectURL(a)}return t}_initializeOptions(e){var t,a,r,i,n,o,c,u,h,d,_,p;this.worker=(t=e?.worker)!==null&&t!==void 0?t:!1,this.accessToken=(a=e?.accessToken)!==null&&a!==void 0?a:null;const m={};m.timeout=(r=e?.timeout)!==null&&r!==void 0?r:Jo,m.heartbeatIntervalMs=(i=e?.heartbeatIntervalMs)!==null&&i!==void 0?i:Kr.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=(n=e?.disconnectOnEmptyChannelsAfterMs)!==null&&n!==void 0?n:2*((o=e?.heartbeatIntervalMs)!==null&&o!==void 0?o:Kr.HEARTBEAT_INTERVAL),m.transport=(c=e?.transport)!==null&&c!==void 0?c:Wo.getWebSocketConstructor(),m.params=e?.params,m.logger=e?.logger,m.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),m.sessionStorage=(u=e?.sessionStorage)!==null&&u!==void 0?u:ql(),m.reconnectAfterMs=(h=e?.reconnectAfterMs)!==null&&h!==void 0?h:(k=>Al[k-1]||Ll);let f,y;const v=(d=e?.vsn)!==null&&d!==void 0?d:Vo;switch(v){case $n:f=(k,b)=>b(JSON.stringify(k)),y=(k,b)=>b(JSON.parse(k));break;case Sn:f=this.serializer.encode.bind(this.serializer),y=this.serializer.decode.bind(this.serializer);break;default:throw new Error(`Unsupported serializer version: ${v}`)}if(m.vsn=v,m.encode=(_=e?.encode)!==null&&_!==void 0?_:f,m.decode=(p=e?.decode)!==null&&p!==void 0?p:y,m.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,m.params=Object.assign(Object.assign({},m.params),{log_level:this.logLevel})),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e?.workerUrl,m.autoSendHeartbeat=!this.worker}return m}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}}var js=class extends Error{constructor(s,e){super(s),this.name="IcebergError",this.status=e.status,this.icebergType=e.icebergType,this.icebergCode=e.icebergCode,this.details=e.details,this.isCommitStateUnknown=e.icebergType==="CommitStateUnknownException"||[500,502,504].includes(e.status)&&e.icebergType?.includes("CommitState")===!0}isNotFound(){return this.status===404}isConflict(){return this.status===409}isAuthenticationTimeout(){return this.status===419}};function Ol(s,e,t){const a=new URL(e,s);if(t)for(const[r,i]of Object.entries(t))i!==void 0&&a.searchParams.set(r,i);return a.toString()}async function Pl(s){return!s||s.type==="none"?{}:s.type==="bearer"?{Authorization:`Bearer ${s.token}`}:s.type==="header"?{[s.name]:s.value}:s.type==="custom"?await s.getHeaders():{}}function jl(s){const e=s.fetchImpl??globalThis.fetch;return{async request({method:t,path:a,query:r,body:i,headers:n}){const o=Ol(s.baseUrl,a,r),c=await Pl(s.auth),u=await e(o,{method:t,headers:{...i?{"Content-Type":"application/json"}:{},...c,...n},body:i?JSON.stringify(i):void 0}),h=await u.text(),d=(u.headers.get("content-type")||"").includes("application/json"),_=d&&h?JSON.parse(h):h;if(!u.ok){const p=d?_:void 0,m=p?.error;throw new js(m?.message??`Request failed with status ${u.status}`,{status:u.status,icebergType:m?.type,icebergCode:m?.code,details:p})}return{status:u.status,headers:u.headers,data:_}}}}function ta(s){return s.join("")}var Ml=class{constructor(s,e=""){this.client=s,this.prefix=e}async listNamespaces(s){const e=s?{parent:ta(s.namespace)}:void 0;return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces`,query:e})).data.namespaces.map(a=>({namespace:a}))}async createNamespace(s,e){const t={namespace:s.namespace,properties:e?.properties};return(await this.client.request({method:"POST",path:`${this.prefix}/namespaces`,body:t})).data}async dropNamespace(s){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${ta(s.namespace)}`})}async loadNamespaceMetadata(s){return{properties:(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${ta(s.namespace)}`})).data.properties}}async namespaceExists(s){try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${ta(s.namespace)}`}),!0}catch(e){if(e instanceof js&&e.status===404)return!1;throw e}}async createNamespaceIfNotExists(s,e){try{return await this.createNamespace(s,e)}catch(t){if(t instanceof js&&t.status===409)return;throw t}}};function Jt(s){return s.join("")}var Nl=class{constructor(s,e="",t){this.client=s,this.prefix=e,this.accessDelegation=t}async listTables(s){return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${Jt(s.namespace)}/tables`})).data.identifiers}async createTable(s,e){const t={};return this.accessDelegation&&(t["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${Jt(s.namespace)}/tables`,body:e,headers:t})).data.metadata}async updateTable(s,e){const t=await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${Jt(s.namespace)}/tables/${s.name}`,body:e});return{"metadata-location":t.data["metadata-location"],metadata:t.data.metadata}}async dropTable(s,e){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${Jt(s.namespace)}/tables/${s.name}`,query:{purgeRequested:String(e?.purge??!1)}})}async loadTable(s){const e={};return this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${Jt(s.namespace)}/tables/${s.name}`,headers:e})).data.metadata}async tableExists(s){const e={};this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation);try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${Jt(s.namespace)}/tables/${s.name}`,headers:e}),!0}catch(t){if(t instanceof js&&t.status===404)return!1;throw t}}async createTableIfNotExists(s,e){try{return await this.createTable(s,e)}catch(t){if(t instanceof js&&t.status===409)return await this.loadTable({namespace:s.namespace,name:e.name});throw t}}},zl=class{constructor(s){let e="v1";s.catalogName&&(e+=`/${s.catalogName}`);const t=s.baseUrl.endsWith("/")?s.baseUrl:`${s.baseUrl}/`;this.client=jl({baseUrl:t,auth:s.auth,fetchImpl:s.fetch}),this.accessDelegation=s.accessDelegation?.join(","),this.namespaceOps=new Ml(this.client,e),this.tableOps=new Nl(this.client,e,this.accessDelegation)}async listNamespaces(s){return this.namespaceOps.listNamespaces(s)}async createNamespace(s,e){return this.namespaceOps.createNamespace(s,e)}async dropNamespace(s){await this.namespaceOps.dropNamespace(s)}async loadNamespaceMetadata(s){return this.namespaceOps.loadNamespaceMetadata(s)}async listTables(s){return this.tableOps.listTables(s)}async createTable(s,e){return this.tableOps.createTable(s,e)}async updateTable(s,e){return this.tableOps.updateTable(s,e)}async dropTable(s,e){await this.tableOps.dropTable(s,e)}async loadTable(s){return this.tableOps.loadTable(s)}async namespaceExists(s){return this.namespaceOps.namespaceExists(s)}async tableExists(s){return this.tableOps.tableExists(s)}async createNamespaceIfNotExists(s,e){return this.namespaceOps.createNamespaceIfNotExists(s,e)}async createTableIfNotExists(s,e){return this.tableOps.createTableIfNotExists(s,e)}};function Ms(s){"@babel/helpers - typeof";return Ms=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Ms(s)}function Dl(s,e){if(Ms(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var a=t.call(s,e);if(Ms(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function Ul(s){var e=Dl(s,"string");return Ms(e)=="symbol"?e:e+""}function Bl(s,e,t){return(e=Ul(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function Vr(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(s);e&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(s,r).enumerable})),t.push.apply(t,a)}return t}function ie(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Vr(Object(t),!0).forEach(function(a){Bl(s,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):Vr(Object(t)).forEach(function(a){Object.defineProperty(s,a,Object.getOwnPropertyDescriptor(t,a))})}return s}var Ws=class extends Error{constructor(s,e="storage",t,a){super(s),this.__isStorageError=!0,this.namespace=e,this.name=e==="vectors"?"StorageVectorsError":"StorageError",this.status=t,this.statusCode=a}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}};function wr(s){return typeof s=="object"&&s!==null&&"__isStorageError"in s}var ir=class extends Ws{constructor(s,e,t,a="storage",r){super(s,a,e,t),this.name=a==="vectors"?"StorageVectorsApiError":"StorageApiError",this.status=e,this.statusCode=t,this.code=r}toJSON(){return ie(ie({},super.toJSON()),{},{code:this.code})}},Fl=class extends Ws{constructor(s,e,t="storage"){super(s,t),this.name=t==="vectors"?"StorageVectorsUnknownError":"StorageUnknownError",this.originalError=e}};function wa(s,e,t){const a=ie({},s),r=e.toLowerCase();for(const i of Object.keys(a))i.toLowerCase()===r&&delete a[i];return a[r]=t,a}function Hl(s){const e={};for(const[t,a]of Object.entries(s))e[t.toLowerCase()]=a;return e}const Wl=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),Gl=s=>{if(typeof s!="object"||s===null)return!1;const e=Object.getPrototypeOf(s);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in s)&&!(Symbol.iterator in s)},nr=s=>{if(Array.isArray(s))return s.map(t=>nr(t));if(typeof s=="function"||s!==Object(s))return s;const e={};return Object.entries(s).forEach(([t,a])=>{const r=t.replace(/([-_][a-z])/gi,i=>i.toUpperCase().replace(/[-_]/g,""));e[r]=nr(a)}),e},Kl=s=>!s||typeof s!="string"||s.length===0||s.length>100||s.trim()!==s||s.includes("/")||s.includes("\\")?!1:/^[\w!.\*'() &$@=;:+,?-]+$/.test(s),ka=s=>s.split("/").map(encodeURIComponent).join("/"),Jr=s=>{if(typeof s=="object"&&s!==null){const e=s;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error;if(typeof e.error=="object"&&e.error!==null){const t=e.error;if(typeof t.message=="string")return t.message}}return JSON.stringify(s)},Vl=async(s,e,t,a)=>{if(s!==null&&typeof s=="object"&&"json"in s&&typeof s.json=="function"){const r=s;let i=parseInt(String(r.status),10);Number.isFinite(i)||(i=500),r.json().then(n=>{const o=n?.statusCode||n?.code||i+"";e(new ir(Jr(n),i,o,a,n?.code))}).catch(()=>{const n=i+"";e(new ir(r.statusText||`HTTP ${i} error`,i,n,a))})}else e(new Fl(Jr(s),s,a))},Jl=(s,e,t,a)=>{const r={method:s,headers:e?.headers||{}};if(s==="GET"||s==="HEAD"||!a)return ie(ie({},r),t);if(Gl(a)){var i;const n=e?.headers||{};let o;for(const[c,u]of Object.entries(n))c.toLowerCase()==="content-type"&&(o=u);r.headers=wa(n,"Content-Type",(i=o)!==null&&i!==void 0?i:"application/json"),r.body=JSON.stringify(a)}else r.body=a;return e?.duplex&&(r.duplex=e.duplex),ie(ie({},r),t)};async function ys(s,e,t,a,r,i,n){return new Promise((o,c)=>{s(t,Jl(e,a,r,i)).then(u=>{if(!u.ok)throw u;if(a?.noResolveJson)return u;if(n==="vectors"){const h=u.headers.get("content-type");if(u.headers.get("content-length")==="0"||u.status===204)return{};if(!h||!h.includes("application/json"))return{}}return u.json()}).then(u=>o(u)).catch(u=>Vl(u,c,a,n))})}function Rn(s="storage"){return{get:async(e,t,a,r)=>ys(e,"GET",t,a,r,void 0,s),post:async(e,t,a,r,i)=>ys(e,"POST",t,r,i,a,s),put:async(e,t,a,r,i)=>ys(e,"PUT",t,r,i,a,s),head:async(e,t,a,r)=>ys(e,"HEAD",t,ie(ie({},a),{},{noResolveJson:!0}),r,void 0,s),remove:async(e,t,a,r,i)=>ys(e,"DELETE",t,r,i,a,s)}}const Yl=Rn("storage"),{get:ls,post:nt,put:xa,remove:cs}=Yl,Xe=Rn("vectors");var ms=class{constructor(s,e={},t,a="storage"){this.shouldThrowOnError=!1,this.url=s,this.headers=Hl(e),this.fetch=Wl(t),this.namespace=a}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(s,e){return this.headers=wa(this.headers,s,e),this}async handleOperation(s){var e=this;try{return{data:await s(),error:null}}catch(t){if(e.shouldThrowOnError)throw t;if(wr(t))return{data:null,error:t};throw t}}};let qn;qn=Symbol.toStringTag;var Ql=class{constructor(s,e){this.downloadFn=s,this.shouldThrowOnError=e,this[qn]="StreamDownloadBuilder",this.promise=null}then(s,e){return this.getPromise().then(s,e)}catch(s){return this.getPromise().catch(s)}finally(s){return this.getPromise().finally(s)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var s=this;try{return{data:(await s.downloadFn()).body,error:null}}catch(e){if(s.shouldThrowOnError)throw e;if(wr(e))return{data:null,error:e};throw e}}};let Cn;Cn=Symbol.toStringTag;var Xl=class{constructor(s,e){this.downloadFn=s,this.shouldThrowOnError=e,this[Cn]="BlobDownloadBuilder",this.promise=null}asStream(){return new Ql(this.downloadFn,this.shouldThrowOnError)}then(s,e){return this.getPromise().then(s,e)}catch(s){return this.getPromise().catch(s)}finally(s){return this.getPromise().finally(s)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var s=this;try{return{data:await(await s.downloadFn()).blob(),error:null}}catch(e){if(s.shouldThrowOnError)throw e;if(wr(e))return{data:null,error:e};throw e}}};function Yr(s,e){const t=new URL(s),a=e.pathname.endsWith("/")?e.pathname:`${e.pathname}/`;if(t.origin!==e.origin||!t.pathname.startsWith(a))throw new Ws("Object path escapes the intended bucket endpoint");return t.href}const za={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},Zl={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};function Qr(s){const e=Object.fromEntries(Object.entries(s??{}).filter(([,t])=>t!==void 0));return ie(ie({},Zl),e)}var ec=class extends ms{constructor(s,e={},t,a){super(s,e,a,"storage"),this.bucketId=t}async uploadOrUpdate(s,e,t,a){var r=this;return r.handleOperation(async()=>{let i;const n=Qr(a);let o=ie(ie({},r.headers),s==="POST"&&{"x-upsert":String(n.upsert)});const c=n.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?i=r.prepareUploadFormData(t,n):(i=t,o["cache-control"]=`max-age=${n.cacheControl}`,o["content-type"]=n.contentType,n.contentEncoding&&(o["content-encoding"]=n.contentEncoding),c&&(o["x-metadata"]=r.toBase64(r.encodeMetadata(c))),(typeof ReadableStream<"u"&&i instanceof ReadableStream||i&&typeof i=="object"&&"pipe"in i&&typeof i.pipe=="function")&&!n.duplex&&(n.duplex="half")),a?.headers)for(const[d,_]of Object.entries(a.headers))o=wa(o,d,_);const u=r._removeEmptyFolders(e),h=await(s=="PUT"?xa:nt)(r.fetch,r._getRequestUrl("object",u),i,ie({headers:o},n?.duplex?{duplex:n.duplex}:{}));return{path:u,id:h.Id,fullPath:h.Key}})}async upload(s,e,t){return this.uploadOrUpdate("POST",s,e,t)}async uploadToSignedUrl(s,e,t,a){var r=this;const i=r._removeEmptyFolders(s);return r.handleOperation(async()=>{const n=new URL(r._getRequestUrl("object/upload/sign",i));n.searchParams.set("token",e);let o;const c=Qr(a);let u=ie(ie({},r.headers),{"x-upsert":String(c.upsert)});const h=c.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?o=r.prepareUploadFormData(t,c):(o=t,u["cache-control"]=`max-age=${c.cacheControl}`,u["content-type"]=c.contentType,c.contentEncoding&&(u["content-encoding"]=c.contentEncoding),h&&(u["x-metadata"]=r.toBase64(r.encodeMetadata(h))),(typeof ReadableStream<"u"&&o instanceof ReadableStream||o&&typeof o=="object"&&"pipe"in o&&typeof o.pipe=="function")&&!c.duplex&&(c.duplex="half")),a?.headers)for(const[d,_]of Object.entries(a.headers))u=wa(u,d,_);return{path:i,fullPath:(await xa(r.fetch,n.toString(),o,ie({headers:u},c?.duplex?{duplex:c.duplex}:{}))).Key}})}async createSignedUploadUrl(s,e){var t=this;return t.handleOperation(async()=>{const a=ie({},t.headers);e?.upsert&&(a["x-upsert"]="true");const r=await nt(t.fetch,t._getRequestUrl("object/upload/sign",s),{},{headers:a}),i=new URL(t.url+r.url),n=i.searchParams.get("token");if(!n)throw new Ws("No token returned by API");return{signedUrl:i.toString(),path:s,token:n}})}async update(s,e,t){return this.uploadOrUpdate("PUT",s,e,t)}async move(s,e,t){var a=this;return a.handleOperation(async()=>await nt(a.fetch,`${a.url}/object/move`,{bucketId:a.bucketId,sourceKey:s,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId},{headers:a.headers}))}async copy(s,e,t){var a=this;return a.handleOperation(async()=>{const r=t;return{path:(await nt(a.fetch,`${a.url}/object/copy`,{bucketId:a.bucketId,sourceKey:s,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId,copyMetadata:typeof r?.copyMetadata=="boolean"?r.copyMetadata:void 0,metadata:r?.copyMetadata===!1?r.metadata:void 0},{headers:a.headers})).Key}})}async createSignedUrl(s,e,t){var a=this;return a.handleOperation(async()=>{const r=typeof t?.transform=="object"&&t.transform!==null&&Object.keys(t.transform).length>0;let i=await nt(a.fetch,a._getRequestUrl("object/sign",s),ie(ie({expiresIn:e},r?{transform:t.transform}:{}),t?.versionId!=null?{versionId:t.versionId}:{}),{headers:a.headers});const n=new URLSearchParams;t?.download&&n.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&n.set("cacheNonce",String(t.cacheNonce));const o=n.toString();return{signedUrl:encodeURI(`${a.url}${i.signedURL}${o?`&${o}`:""}`)}})}async createSignedUrls(s,e,t){var a=this;return a.handleOperation(async()=>{const r=await nt(a.fetch,`${a.url}/object/sign/${a.bucketId}`,{expiresIn:e,paths:s},{headers:a.headers}),i=new URLSearchParams;t?.download&&i.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&i.set("cacheNonce",String(t.cacheNonce));const n=i.toString();return r.map(o=>ie(ie({},o),{},{signedUrl:o.signedURL?encodeURI(`${a.url}${o.signedURL}${n?`&${n}`:""}`):null}))})}download(s,e,t){const a=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image/authenticated":"object",r=new URLSearchParams;e?.transform&&this.applyTransformOptsToQuery(r,e.transform),e?.cacheNonce!=null&&r.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&r.set("versionId",String(e.versionId));const i=r.toString(),n=()=>ls(this.fetch,this._getRequestUrl(a,s,{queryString:i}),{headers:this.headers,noResolveJson:!0},t);return new Xl(n,this.shouldThrowOnError)}async info(s,e){var t=this;const a=new URLSearchParams;e?.versionId!=null&&a.set("versionId",String(e.versionId));const r=a.toString();return t.handleOperation(async()=>nr(await ls(t.fetch,t._getRequestUrl("object/info",s,{queryString:r}),{headers:t.headers})))}async exists(s){const{error:e}=await this.info(s);if(!e)return{data:!0,error:null};if(e instanceof ir&&(e.code==="NoSuchKey"||e.status===404&&e.code===void 0))return{data:!1,error:e};throw e}getPublicUrl(s,e){const t=this._getFinalPath(s),a=new URLSearchParams;e?.download&&a.set("download",e.download===!0?"":e.download),e?.transform&&this.applyTransformOptsToQuery(a,e.transform),e?.cacheNonce!=null&&a.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&a.set("versionId",String(e.versionId));const r=a.toString(),i=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image":"object";return{data:{publicUrl:encodeURI(`${this.url}/${i}/public/${t}`)+(r?`?${r}`:"")}}}async remove(s){var e=this;return e.handleOperation(async()=>await cs(e.fetch,`${e.url}/object/${e.bucketId}`,{prefixes:s},{headers:e.headers}))}async purgeCache(s,e,t){var a=this;return a.handleOperation(async()=>{const r=new URLSearchParams;e?.transformations&&r.set("transformations","true");const i=r.toString();return await cs(a.fetch,a._getRequestUrl("cdn",s,{encodePath:!0,queryString:i}),{},{headers:a.headers},t)})}async list(s,e,t){var a=this;return a.handleOperation(async()=>{const r=e?.sortBy?ie(ie({},za.sortBy),e.sortBy):za.sortBy,i=ie(ie(ie({},za),e),{},{sortBy:r,prefix:s||""});return await nt(a.fetch,`${a.url}/object/list/${a.bucketId}`,i,{headers:a.headers},t)})}async listV2(s,e){var t=this;return t.handleOperation(async()=>{const a=ie({},s);return await nt(t.fetch,`${t.url}/object/list-v2/${t.bucketId}`,a,{headers:t.headers},e)})}prepareUploadFormData(s,e){const t=new FormData,a=[];s instanceof FormData?s.forEach((r,i)=>{typeof r=="string"?t.append(i,r):a.push([i,r])}):a.push(["",s]),t.has("cacheControl")||t.append("cacheControl",e.cacheControl),e.metadata&&!t.has("metadata")&&t.append("metadata",this.encodeMetadata(e.metadata)),e.contentEncoding&&!t.has("contentEncoding")&&t.append("contentEncoding",e.contentEncoding);for(const[r,i]of a)t.append(r,i);return t}encodeMetadata(s){return JSON.stringify(s)}toBase64(s){return typeof Buffer<"u"?Buffer.from(s).toString("base64"):btoa(s)}_getRequestUrl(s,e,{encodePath:t=!1,queryString:a=""}={}){const r=this._getFinalPath(e),i=t?ka(String(this.bucketId)):this.bucketId,n=`${this.url}/${s}/${t?ka(r):r}${a?`?${a}`:""}`,o=new URL(`${this.url}/${s}/`),c=Yr(n,o),u=new URL(`${this.url}/${s}/${i}/`);if(u.pathname.startsWith(o.pathname)){const h=u.pathname.slice(o.pathname.length).split("/")[0];h&&(u.pathname=`${o.pathname}${h}/`)}return Yr(c,u)}_getFinalPath(s){return`${this.bucketId}/${s.replace(/^\/+/,"")}`}_removeEmptyFolders(s){return s.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}applyTransformOptsToQuery(s,e){return e.width&&s.set("width",e.width.toString()),e.height&&s.set("height",e.height.toString()),e.resize&&s.set("resize",e.resize),e.format&&s.set("format",e.format),e.quality&&s.set("quality",e.quality.toString()),s}};const tc="2.120.0",Gs={"X-Client-Info":`storage-js/${tc}`};var sc=class extends ms{constructor(s,e={},t,a){const r=new URL(s);a?.useNewHostname&&/supabase\.(co|in|red)$/.test(r.hostname)&&!r.hostname.includes("storage.supabase.")&&(r.hostname=r.hostname.replace("supabase.","storage.supabase."));const i=r.href.replace(/\/$/,""),n=ie(ie({},Gs),e);super(i,n,t,"storage")}async listBuckets(s){var e=this;return e.handleOperation(async()=>{const t=e.listBucketOptionsToQueryString(s);return await ls(e.fetch,`${e.url}/bucket${t}`,{headers:e.headers})})}async getBucket(s){var e=this;return e.handleOperation(async()=>await ls(e.fetch,`${e.url}/bucket/${s}`,{headers:e.headers}))}async createBucket(s,e={public:!1}){var t=this;return t.handleOperation(async()=>await nt(t.fetch,`${t.url}/bucket`,{id:s,name:s,type:e.type,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async updateBucket(s,e){var t=this;return t.handleOperation(async()=>await xa(t.fetch,`${t.url}/bucket/${s}`,{id:s,name:s,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async emptyBucket(s){var e=this;return e.handleOperation(async()=>await nt(e.fetch,`${e.url}/bucket/${s}/empty`,{},{headers:e.headers}))}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await cs(e.fetch,`${e.url}/bucket/${s}`,{},{headers:e.headers}))}async getBucketLifecycle(s){var e=this;return e.handleOperation(async()=>await ls(e.fetch,e.bucketLifecycleUrl(s),{headers:e.headers}))}async updateBucketLifecycle(s,e){var t=this;return t.handleOperation(async()=>await xa(t.fetch,t.bucketLifecycleUrl(s),e,{headers:t.headers}))}async deleteBucketLifecycle(s){var e=this;return e.handleOperation(async()=>await cs(e.fetch,e.bucketLifecycleUrl(s),{},{headers:e.headers}))}async purgeBucketCache(s,e,t){var a=this;return a.handleOperation(async()=>{const r=new URLSearchParams;e?.transformations&&r.set("transformations","true");const i=r.toString();return await cs(a.fetch,`${a.url}/cdn/${ka(s)}${i?`?${i}`:""}`,{},{headers:a.headers},t)})}bucketLifecycleUrl(s){return`${this.url}/bucket/${ka(s)}/lifecycle`}listBucketOptionsToQueryString(s){const e={};return s&&("limit"in s&&(e.limit=String(s.limit)),"offset"in s&&(e.offset=String(s.offset)),s.search&&(e.search=s.search),s.sortColumn&&(e.sortColumn=s.sortColumn),s.sortOrder&&(e.sortOrder=s.sortOrder)),Object.keys(e).length>0?"?"+new URLSearchParams(e).toString():""}},ac=class extends ms{constructor(s,e={},t){const a=s.replace(/\/$/,""),r=ie(ie({},Gs),e);super(a,r,t,"storage")}async createBucket(s){var e=this;return e.handleOperation(async()=>await nt(e.fetch,`${e.url}/bucket`,{name:s},{headers:e.headers}))}async listBuckets(s){var e=this;return e.handleOperation(async()=>{const t=new URLSearchParams;s?.limit!==void 0&&t.set("limit",s.limit.toString()),s?.offset!==void 0&&t.set("offset",s.offset.toString()),s?.sortColumn&&t.set("sortColumn",s.sortColumn),s?.sortOrder&&t.set("sortOrder",s.sortOrder),s?.search&&t.set("search",s.search);const a=t.toString(),r=a?`${e.url}/bucket?${a}`:`${e.url}/bucket`;return await ls(e.fetch,r,{headers:e.headers})})}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await cs(e.fetch,`${e.url}/bucket/${s}`,{},{headers:e.headers}))}from(s){var e=this;if(!Kl(s))throw new Ws("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");const t=new zl({baseUrl:this.url,catalogName:s,auth:{type:"custom",getHeaders:async()=>e.headers},fetch:this.fetch}),a=this.shouldThrowOnError;return new Proxy(t,{get(r,i){const n=r[i];return typeof n!="function"?n:async(...o)=>{try{return{data:await n.apply(r,o),error:null}}catch(c){if(a)throw c;return{data:null,error:c}}}}})}},rc=class extends ms{constructor(s,e={},t){const a=s.replace(/\/$/,""),r=ie(ie({},Gs),{},{"Content-Type":"application/json"},e);super(a,r,t,"vectors")}async createIndex(s){var e=this;return e.handleOperation(async()=>await Xe.post(e.fetch,`${e.url}/CreateIndex`,s,{headers:e.headers})||{})}async getIndex(s,e){var t=this;return t.handleOperation(async()=>await Xe.post(t.fetch,`${t.url}/GetIndex`,{vectorBucketName:s,indexName:e},{headers:t.headers}))}async listIndexes(s){var e=this;return e.handleOperation(async()=>await Xe.post(e.fetch,`${e.url}/ListIndexes`,s,{headers:e.headers}))}async deleteIndex(s,e){var t=this;return t.handleOperation(async()=>await Xe.post(t.fetch,`${t.url}/DeleteIndex`,{vectorBucketName:s,indexName:e},{headers:t.headers})||{})}},ic=class extends ms{constructor(s,e={},t){const a=s.replace(/\/$/,""),r=ie(ie({},Gs),{},{"Content-Type":"application/json"},e);super(a,r,t,"vectors")}async putVectors(s){var e=this;if(s.vectors.length<1||s.vectors.length>500)throw new Error("Vector batch size must be between 1 and 500 items");return e.handleOperation(async()=>await Xe.post(e.fetch,`${e.url}/PutVectors`,s,{headers:e.headers})||{})}async getVectors(s){var e=this;return e.handleOperation(async()=>await Xe.post(e.fetch,`${e.url}/GetVectors`,s,{headers:e.headers}))}async listVectors(s){var e=this;if(s.segmentCount!==void 0){if(s.segmentCount<1||s.segmentCount>16)throw new Error("segmentCount must be between 1 and 16");if(s.segmentIndex!==void 0&&(s.segmentIndex<0||s.segmentIndex>=s.segmentCount))throw new Error(`segmentIndex must be between 0 and ${s.segmentCount-1}`)}return e.handleOperation(async()=>await Xe.post(e.fetch,`${e.url}/ListVectors`,s,{headers:e.headers}))}async queryVectors(s){var e=this;return e.handleOperation(async()=>await Xe.post(e.fetch,`${e.url}/QueryVectors`,s,{headers:e.headers}))}async deleteVectors(s){var e=this;if(s.keys.length<1||s.keys.length>500)throw new Error("Keys batch size must be between 1 and 500 items");return e.handleOperation(async()=>await Xe.post(e.fetch,`${e.url}/DeleteVectors`,s,{headers:e.headers})||{})}},nc=class extends ms{constructor(s,e={},t){const a=s.replace(/\/$/,""),r=ie(ie({},Gs),{},{"Content-Type":"application/json"},e);super(a,r,t,"vectors")}async createBucket(s){var e=this;return e.handleOperation(async()=>await Xe.post(e.fetch,`${e.url}/CreateVectorBucket`,{vectorBucketName:s},{headers:e.headers})||{})}async getBucket(s){var e=this;return e.handleOperation(async()=>await Xe.post(e.fetch,`${e.url}/GetVectorBucket`,{vectorBucketName:s},{headers:e.headers}))}async listBuckets(s={}){var e=this;return e.handleOperation(async()=>await Xe.post(e.fetch,`${e.url}/ListVectorBuckets`,s,{headers:e.headers}))}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await Xe.post(e.fetch,`${e.url}/DeleteVectorBucket`,{vectorBucketName:s},{headers:e.headers})||{})}},oc=class extends nc{constructor(s,e={}){super(s,e.headers||{},e.fetch)}from(s){return new lc(this.url,this.headers,s,this.fetch)}async createBucket(s){var e=()=>super.createBucket,t=this;return e().call(t,s)}async getBucket(s){var e=()=>super.getBucket,t=this;return e().call(t,s)}async listBuckets(s={}){var e=()=>super.listBuckets,t=this;return e().call(t,s)}async deleteBucket(s){var e=()=>super.deleteBucket,t=this;return e().call(t,s)}},lc=class extends rc{constructor(s,e,t,a){super(s,e,a),this.vectorBucketName=t}async createIndex(s){var e=()=>super.createIndex,t=this;return e().call(t,ie(ie({},s),{},{vectorBucketName:t.vectorBucketName}))}async listIndexes(s={}){var e=()=>super.listIndexes,t=this;return e().call(t,ie(ie({},s),{},{vectorBucketName:t.vectorBucketName}))}async getIndex(s){var e=()=>super.getIndex,t=this;return e().call(t,t.vectorBucketName,s)}async deleteIndex(s){var e=()=>super.deleteIndex,t=this;return e().call(t,t.vectorBucketName,s)}index(s){return new cc(this.url,this.headers,this.vectorBucketName,s,this.fetch)}},cc=class extends ic{constructor(s,e,t,a,r){super(s,e,r),this.vectorBucketName=t,this.indexName=a}async putVectors(s){var e=()=>super.putVectors,t=this;return e().call(t,ie(ie({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async getVectors(s){var e=()=>super.getVectors,t=this;return e().call(t,ie(ie({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async listVectors(s={}){var e=()=>super.listVectors,t=this;return e().call(t,ie(ie({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async queryVectors(s){var e=()=>super.queryVectors,t=this;return e().call(t,ie(ie({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async deleteVectors(s){var e=()=>super.deleteVectors,t=this;return e().call(t,ie(ie({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}},dc=class extends sc{constructor(s,e={},t,a){super(s,e,t,a)}from(s){return new ec(this.url,this.headers,s,this.fetch)}get vectors(){return new oc(this.url+"/vector",{headers:this.headers,fetch:this.fetch})}get analytics(){return new ac(this.url+"/iceberg",this.headers,this.fetch)}};const In="2.120.0",xt=30*1e3,Ts=3,Da=Ts*xt,uc=2*xt,hc="http://localhost:9999",pc="supabase.auth.token",_c={"X-Client-Info":`gotrue-js/${In}`},or="X-Supabase-Api-Version",On={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},mc=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,Nt="sb_flow_id",fc=5,gc=600*1e3;class Ns extends Error{constructor(e,t,a){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=a}toJSON(){return{name:this.name,message:this.message,status:this.status,code:this.code}}}function K(s){return typeof s=="object"&&s!==null&&"__isAuthError"in s}class vc extends Ns{constructor(e,t,a){super(e,t,a),this.name="AuthApiError",this.status=t,this.code=a}}function Xr(s){return K(s)&&s.name==="AuthApiError"}class ot extends Ns{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class mt extends Ns{constructor(e,t,a,r){super(e,a,r),this.name=t,this.status=a}}class je extends mt{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function sa(s){return K(s)&&s.name==="AuthSessionMissingError"}class Yt extends mt{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class aa extends mt{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class ra extends mt{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}function bc(s){return K(s)&&s.name==="AuthImplicitGrantRedirectError"}class Zr extends mt{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}class yc extends mt{constructor(){super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.","AuthPKCECodeVerifierMissingError",400,"pkce_code_verifier_not_found")}}class ha extends mt{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function ws(s){return K(s)&&s.name==="AuthRetryableFetchError"}class ei extends mt{constructor(e="Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)"){super(e,"AuthRefreshDiscardedError",409,void 0)}}function ti(s){return K(s)&&s.name==="AuthRefreshDiscardedError"}class si extends mt{constructor(e,t,a){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=a}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{reasons:this.reasons})}}class $a extends mt{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}}const Sa="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),ai=` 	
\r=`.split(""),wc=(()=>{const s=new Array(128);for(let e=0;e<s.length;e+=1)s[e]=-1;for(let e=0;e<ai.length;e+=1)s[ai[e].charCodeAt(0)]=-2;for(let e=0;e<Sa.length;e+=1)s[Sa[e].charCodeAt(0)]=e;return s})();function ri(s,e,t){if(s!==null)for(e.queue=e.queue<<8|s,e.queuedBits+=8;e.queuedBits>=6;){const a=e.queue>>e.queuedBits-6&63;t(Sa[a]),e.queuedBits-=6}else if(e.queuedBits>0)for(e.queue=e.queue<<6-e.queuedBits,e.queuedBits=6;e.queuedBits>=6;){const a=e.queue>>e.queuedBits-6&63;t(Sa[a]),e.queuedBits-=6}}function Pn(s,e,t){const a=wc[s];if(a>-1)for(e.queue=e.queue<<6|a,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(a===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(s)}"`)}}function ii(s){const e=[],t=n=>{e.push(String.fromCodePoint(n))},a={utf8seq:0,codepoint:0},r={queue:0,queuedBits:0},i=n=>{$c(n,a,t)};for(let n=0;n<s.length;n+=1)Pn(s.charCodeAt(n),r,i);return e.join("")}function kc(s,e){if(s<=127){e(s);return}else if(s<=2047){e(192|s>>6),e(128|s&63);return}else if(s<=65535){e(224|s>>12),e(128|s>>6&63),e(128|s&63);return}else if(s<=1114111){e(240|s>>18),e(128|s>>12&63),e(128|s>>6&63),e(128|s&63);return}throw new Error(`Unrecognized Unicode codepoint: ${s.toString(16)}`)}function xc(s,e){for(let t=0;t<s.length;t+=1){let a=s.charCodeAt(t);if(a>55295&&a<=56319){const r=(a-55296)*1024&65535;a=(s.charCodeAt(t+1)-56320&65535|r)+65536,t+=1}kc(a,e)}}function $c(s,e,t){if(e.utf8seq===0){if(s<=127){t(s);return}for(let a=1;a<6;a+=1)if((s>>7-a&1)===0){e.utf8seq=a;break}if(e.utf8seq===2)e.codepoint=s&31;else if(e.utf8seq===3)e.codepoint=s&15;else if(e.utf8seq===4)e.codepoint=s&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(s<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|s&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function ds(s){const e=[],t={queue:0,queuedBits:0},a=r=>{e.push(r)};for(let r=0;r<s.length;r+=1)Pn(s.charCodeAt(r),t,a);return new Uint8Array(e)}function Sc(s){const e=[];return xc(s,t=>e.push(t)),new Uint8Array(e)}function zt(s){const e=[],t={queue:0,queuedBits:0},a=r=>{e.push(r)};return s.forEach(r=>ri(r,t,a)),ri(null,t,a),e.join("")}function jn(s){return Math.round(Date.now()/1e3)+s}function Ec(){return Symbol("auth-callback")}const ze=()=>typeof window<"u"&&typeof document<"u",Ct={tested:!1,writable:!1},Mn=()=>{if(!ze())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(Ct.tested)return Ct.writable;const s=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(s,s),globalThis.localStorage.removeItem(s),Ct.tested=!0,Ct.writable=!0}catch{Ct.tested=!0,Ct.writable=!1}return Ct.writable};function ni(s){const e={},t=new URL(s);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((r,i)=>{e[i]=r})}catch{}return t.searchParams.forEach((a,r)=>{e[r]=a}),e}const Nn=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),Tc=s=>typeof s=="object"&&s!==null&&"status"in s&&"ok"in s&&"json"in s&&typeof s.json=="function",$t=async(s,e,t)=>{await s.setItem(e,JSON.stringify(t))},Ue=async(s,e)=>{const t=await s.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return null}},Ve=async(s,e)=>{await s.removeItem(e)};class Ia{constructor(){this.promise=new Ia.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}}Ia.promiseConstructor=Promise;function ia(s){const e=s.split(".");if(e.length!==3)throw new $a("Invalid JWT structure");for(let a=0;a<e.length;a++)if(!mc.test(e[a]))throw new $a("JWT not in base64url format");return{header:JSON.parse(ii(e[0])),payload:JSON.parse(ii(e[1])),signature:ds(e[2]),raw:{header:e[0],payload:e[1]}}}async function Ac(s){return await new Promise(e=>{setTimeout(()=>e(null),s)})}function Lc(s,e){return new Promise((a,r)=>{(async()=>{for(let i=0;i<1/0;i++)try{const n=await s(i);if(!e(i,null,n)){a(n);return}}catch(n){if(!e(i,n)){r(n);return}}})()})}function zn(s){return("0"+s.toString(16)).substr(-2)}function Rc(){const e=new Uint32Array(56);if(typeof crypto>"u"){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",a=t.length;let r="";for(let i=0;i<56;i++)r+=t.charAt(Math.floor(Math.random()*a));return r}return crypto.getRandomValues(e),Array.from(e,zn).join("")}async function qc(s){const t=new TextEncoder().encode(s),a=await crypto.subtle.digest("SHA-256",t),r=new Uint8Array(a);return Array.from(r).map(i=>String.fromCharCode(i)).join("")}async function Cc(s){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),s;const t=await qc(s);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}const Ic=/^[a-zA-Z0-9_-]{8,64}$/;function pa(s){return typeof s=="string"&&Ic.test(s)?s:null}function Oc(){if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function"){const e=new Uint8Array(16);return crypto.getRandomValues(e),Array.from(e,zn).join("")}let s="";for(let e=0;e<32;e++)s+=Math.floor(Math.random()*16).toString(16);return s}const hs=(s,e)=>`${s}-flow-${e}-code-verifier`,zs=s=>`${s}-flows-code-verifier`;async function kr(s,e){const t=await Ue(s,zs(e));return Array.isArray(t)?t.filter(a=>pa(a)!==null):[]}async function Pc(s,e,t,a,r){await $t(s,hs(e,t),a);const i=(await kr(s,e)).filter(n=>n!==t);for(i.push(t);i.length>fc;){const n=i.shift();await Ve(s,hs(e,n)),r?.(n)}await $t(s,zs(e),i),await $t(s,`${e}-code-verifier`,a)}async function jc(s,e,t){if(t){const r=await Ue(s,hs(e,t));return{verifier:typeof r=="string"?r:null,flowId:t}}const a=await Ue(s,`${e}-code-verifier`);return{verifier:typeof a=="string"?a:null,flowId:null}}async function it(s,e,t){const a=`${e}-code-verifier`;if(!t){await Ve(s,a);return}const r=hs(e,t),i=await Ue(s,r);await Ve(s,r);const n=await kr(s,e),o=n.filter(c=>c!==t);o.length!==n.length&&(o.length>0?await $t(s,zs(e),o):await Ve(s,zs(e))),i!=null&&i===await Ue(s,a)&&await Ve(s,a)}async function Mc(s,e){const t=await kr(s,e);for(const a of t)await Ve(s,hs(e,a));await Ve(s,zs(e)),await Ve(s,`${e}-code-verifier`)}function Nc(s,e){const t=s.indexOf("#");let a=t===-1?s:s.slice(0,t);const r=t===-1?"":s.slice(t),i=a.indexOf("?");if(i!==-1){const o=a.slice(0,i),c=a.slice(i+1).split("&").filter(u=>u!==""&&u!==Nt&&!u.startsWith(`${Nt}=`));a=c.length>0?`${o}?${c.join("&")}`:o}const n=a.includes("?")?"&":"?";return`${a}${n}${Nt}=${encodeURIComponent(e)}${r}`}async function zc(s,e,t=!1,a){const r=Rc();let i=r;t&&(i+="/recovery");const n=Oc();await Pc(s,e,n,i,a);const o=await Cc(r);return[o,r===o?"plain":"s256",n]}const Dc=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function Uc(s){const e=s.headers.get(or);if(!e||!e.match(Dc))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function Bc(s){if(!s)throw new Error("Missing exp claim");const e=Math.floor(Date.now()/1e3);if(s<=e)throw new Error("JWT has expired")}function Fc(s){switch(s){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}const Hc=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function bt(s){if(!Hc.test(s))throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")}function ks(s){if(!s.recoveryCodes)throw new Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).")}function Ua(){const s={};return new Proxy(s,{get:(e,t)=>{if(t==="__isUserNotAvailableProxy")return!0;if(typeof t=="symbol"){const a=t.toString();if(a==="Symbol(Symbol.toPrimitive)"||a==="Symbol(Symbol.toStringTag)"||a==="Symbol(util.inspect.custom)")return}throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function Wc(s,e){return new Proxy(s,{get:(t,a,r)=>{if(a==="__isInsecureUserWarningProxy")return!0;if(typeof a=="symbol"){const i=a.toString();if(i==="Symbol(Symbol.toPrimitive)"||i==="Symbol(Symbol.toStringTag)"||i==="Symbol(util.inspect.custom)"||i==="Symbol(nodejs.util.inspect.custom)")return Reflect.get(t,a,r)}return!e.value&&typeof a=="string"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),e.value=!0),Reflect.get(t,a,r)}})}function oi(s){return JSON.parse(JSON.stringify(s))}const Ot=s=>{if(typeof s=="object"&&s!==null){const e=s;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error}return JSON.stringify(s)},li=[500,501,502,503,504,520,521,522,523,524,525,526,527,528,529,530];async function ci(s){var e;if(!Tc(s))throw new ha(Ot(s),0);let t;try{t=await s.json()}catch(i){throw li.includes(s.status)?new ha(s.statusText||`HTTP ${s.status}`,s.status):new ot(Ot(i),i)}if(li.includes(s.status))throw new ha(Ot(t),s.status);let a;const r=Uc(s);if(r&&r.getTime()>=On["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?a=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(a=t.error_code),a){if(a==="weak_password")throw new si(Ot(t),s.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(a==="session_not_found")throw new je}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((i,n)=>i&&typeof n=="string",!0))throw new si(Ot(t),s.status,t.weak_password.reasons);throw new vc(Ot(t),s.status||500,a)}const Gc=(s,e,t,a)=>{const r={method:s,headers:e?.headers||{}};return s==="GET"?r:(r.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),r.body=JSON.stringify(a),Object.assign(Object.assign({},r),t))};async function Z(s,e,t,a){var r;const i=Object.assign({},a?.headers);i[or]||(i[or]=On["2024-01-01"].name),a?.jwt&&(i.Authorization=`Bearer ${a.jwt}`);const n=(r=a?.query)!==null&&r!==void 0?r:{};a?.redirectTo&&(n.redirect_to=a.redirectTo);const o=Object.keys(n).length?"?"+new URLSearchParams(n).toString():"",c=await Kc(s,e,t+o,{headers:i,noResolveJson:a?.noResolveJson},{},a?.body);return a?.xform?a?.xform(c):{data:Object.assign({},c),error:null}}async function Kc(s,e,t,a,r,i){const n=Gc(e,a,r,i);let o;try{o=await s(t,Object.assign({},n))}catch(c){throw new ha(Ot(c),0)}if(o.ok||await ci(o),a?.noResolveJson)return o;try{return await o.json()}catch(c){await ci(c)}}function tt(s){var e;let t=null;Yc(s)&&(t=Object.assign({},s),s.expires_at||(t.expires_at=jn(s.expires_in)));const a=(e=s.user)!==null&&e!==void 0?e:typeof s?.id=="string"?s:null;return{data:{session:t,user:a},error:null}}function di(s){const e=tt(s);return!e.error&&s.weak_password&&typeof s.weak_password=="object"&&Array.isArray(s.weak_password.reasons)&&s.weak_password.reasons.length&&s.weak_password.message&&typeof s.weak_password.message=="string"&&s.weak_password.reasons.reduce((t,a)=>t&&typeof a=="string",!0)&&(e.data.weak_password=s.weak_password),e}function Dt(s){var e;return{data:{user:(e=s.user)!==null&&e!==void 0?e:s},error:null}}function Vc(s){return{data:s,error:null}}function Jc(s){const{action_link:e,email_otp:t,hashed_token:a,redirect_to:r,verification_type:i}=s,n=Ca(s,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),o={action_link:e,email_otp:t,hashed_token:a,redirect_to:r,verification_type:i},c=Object.assign({},n);return{data:{properties:o,user:c},error:null}}function ui(s){return s}function Yc(s){return!!s.access_token&&!!s.refresh_token&&!!s.expires_in}const Ba=["global","local","others"];class Qc{constructor({url:e="",headers:t={},fetch:a,experimental:r}){this.url=e,this.headers=t,this.fetch=Nn(a),this.experimental=r??{},this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)},this.oauth={listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),updateClient:this._updateOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)},this.customProviders={listProviders:this._listCustomProviders.bind(this),createProvider:this._createCustomProvider.bind(this),getProvider:this._getCustomProvider.bind(this),updateProvider:this._updateCustomProvider.bind(this),deleteProvider:this._deleteCustomProvider.bind(this)},this.passkey={listPasskeys:this._adminListPasskeys.bind(this),deletePasskey:this._adminDeletePasskey.bind(this)}}async signOut(e,t=Ba[0]){if(Ba.indexOf(t)<0)throw new Error(`@supabase/auth-js: Parameter scope must be one of ${Ba.join(", ")}`);try{return await Z(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(a){if(K(a))return{data:null,error:a};throw a}}async inviteUserByEmail(e,t={}){try{return await Z(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:Dt})}catch(a){if(K(a))return{data:{user:null},error:a};throw a}}async generateLink(e){try{const{options:t}=e,a=Ca(e,["options"]),r=Object.assign(Object.assign({},a),t);return"newEmail"in a&&(r.new_email=a?.newEmail,delete r.newEmail),await Z(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:r,headers:this.headers,xform:Jc,redirectTo:t?.redirectTo})}catch(t){if(K(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await Z(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:Dt})}catch(t){if(K(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,a,r,i,n,o,c;try{const u={nextPage:null,lastPage:0,total:0},h=await Z(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(a=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&a!==void 0?a:"",per_page:(i=(r=e?.perPage)===null||r===void 0?void 0:r.toString())!==null&&i!==void 0?i:""},xform:ui});if(h.error)throw h.error;const d=await h.json(),_=(n=h.headers.get("x-total-count"))!==null&&n!==void 0?n:0,p=(c=(o=h.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return p.length>0&&(p.forEach(m=>{const f=parseInt(m.split(";")[0].split("=")[1].substring(0,1)),y=JSON.parse(m.split(";")[1].split("=")[1]);u[`${y}Page`]=f}),u.total=parseInt(_)),{data:Object.assign(Object.assign({},d),u),error:null}}catch(u){if(K(u))return{data:{users:[]},error:u};throw u}}async getUserById(e){bt(e);try{return await Z(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:Dt})}catch(t){if(K(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){bt(e);try{return await Z(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:Dt})}catch(a){if(K(a))return{data:{user:null},error:a};throw a}}async deleteUser(e,t=!1){bt(e);try{const{data:a,error:r}=await this.getUserById(e);return r?{data:{user:null},error:r}:(await Z(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},noResolveJson:!0}),{data:a,error:null})}catch(a){if(K(a))return{data:{user:null},error:a};throw a}}async _listFactors(e){bt(e.userId);try{const{data:t,error:a}=await Z(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:r=>({data:{factors:r},error:null})});return{data:t,error:a}}catch(t){if(K(t))return{data:null,error:t};throw t}}async _deleteFactor(e){bt(e.userId),bt(e.id);try{return{data:await Z(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(K(t))return{data:null,error:t};throw t}}async _listOAuthClients(e){var t,a,r,i,n,o,c;try{const u={nextPage:null,lastPage:0,total:0},h=await Z(this.fetch,"GET",`${this.url}/admin/oauth/clients`,{headers:this.headers,noResolveJson:!0,query:{page:(a=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&a!==void 0?a:"",per_page:(i=(r=e?.perPage)===null||r===void 0?void 0:r.toString())!==null&&i!==void 0?i:""},xform:ui});if(h.error)throw h.error;const d=await h.json(),_=(n=h.headers.get("x-total-count"))!==null&&n!==void 0?n:0,p=(c=(o=h.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return p.length>0&&(p.forEach(m=>{const f=parseInt(m.split(";")[0].split("=")[1].substring(0,1)),y=JSON.parse(m.split(";")[1].split("=")[1]);u[`${y}Page`]=f}),u.total=parseInt(_)),{data:Object.assign(Object.assign({},d),u),error:null}}catch(u){if(K(u))return{data:{clients:[]},error:u};throw u}}async _createOAuthClient(e){try{return await Z(this.fetch,"POST",`${this.url}/admin/oauth/clients`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(K(t))return{data:null,error:t};throw t}}async _getOAuthClient(e){try{return await Z(this.fetch,"GET",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(K(t))return{data:null,error:t};throw t}}async _updateOAuthClient(e,t){try{return await Z(this.fetch,"PUT",`${this.url}/admin/oauth/clients/${e}`,{body:t,headers:this.headers,xform:a=>({data:a,error:null})})}catch(a){if(K(a))return{data:null,error:a};throw a}}async _deleteOAuthClient(e){try{return await Z(this.fetch,"DELETE",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(K(t))return{data:null,error:t};throw t}}async _regenerateOAuthClientSecret(e){try{return await Z(this.fetch,"POST",`${this.url}/admin/oauth/clients/${e}/regenerate_secret`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(K(t))return{data:null,error:t};throw t}}async _listCustomProviders(e){try{const t={};return e?.type&&(t.type=e.type),await Z(this.fetch,"GET",`${this.url}/admin/custom-providers`,{headers:this.headers,query:t,xform:a=>{var r;return{data:{providers:(r=a?.providers)!==null&&r!==void 0?r:[]},error:null}}})}catch(t){if(K(t))return{data:{providers:[]},error:t};throw t}}async _createCustomProvider(e){try{return await Z(this.fetch,"POST",`${this.url}/admin/custom-providers`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(K(t))return{data:null,error:t};throw t}}async _getCustomProvider(e){try{return await Z(this.fetch,"GET",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(K(t))return{data:null,error:t};throw t}}async _updateCustomProvider(e,t){try{return await Z(this.fetch,"PUT",`${this.url}/admin/custom-providers/${e}`,{body:t,headers:this.headers,xform:a=>({data:a,error:null})})}catch(a){if(K(a))return{data:null,error:a};throw a}}async _deleteCustomProvider(e){try{return await Z(this.fetch,"DELETE",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(K(t))return{data:null,error:t};throw t}}async _adminListPasskeys(e){bt(e.userId);try{return await Z(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/passkeys`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(K(t))return{data:null,error:t};throw t}}async _adminDeletePasskey(e){bt(e.userId),bt(e.passkeyId);try{return await Z(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(K(t))return{data:null,error:t};throw t}}}function hi(s={}){return{getItem:e=>s[e]||null,setItem:(e,t)=>{s[e]=t},removeItem:e=>{delete s[e]}}}globalThis&&Mn()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug");class Xc extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}function Zc(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}function Dn(s){if(!/^0x[a-fA-F0-9]{40}$/.test(s))throw new Error(`@supabase/auth-js: Address "${s}" is invalid.`);return s.toLowerCase()}function ed(s){return parseInt(s,16)}function td(s){const e=new TextEncoder().encode(s);return"0x"+Array.from(e,a=>a.toString(16).padStart(2,"0")).join("")}function sd(s){var e;const{chainId:t,domain:a,expirationTime:r,issuedAt:i=new Date,nonce:n,notBefore:o,requestId:c,resources:u,scheme:h,uri:d,version:_}=s;{if(!Number.isInteger(t))throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`);if(!a)throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');if(n&&n.length<8)throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${n}`);if(!d)throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');if(_!=="1")throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${_}`);if(!((e=s.statement)===null||e===void 0)&&e.includes(`
`))throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${s.statement}`)}const p=Dn(s.address),m=h?`${h}://${a}`:a,f=s.statement?`${s.statement}
`:"",y=`${m} wants you to sign in with your Ethereum account:
${p}

${f}`;let v=`URI: ${d}
Version: ${_}
Chain ID: ${t}${n?`
Nonce: ${n}`:""}
Issued At: ${i.toISOString()}`;if(r&&(v+=`
Expiration Time: ${r.toISOString()}`),o&&(v+=`
Not Before: ${o.toISOString()}`),c&&(v+=`
Request ID: ${c}`),u){let k=`
Resources:`;for(const b of u){if(!b||typeof b!="string")throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${b}`);k+=`
- ${b}`}v+=k}return`${y}
${v}`}class qe extends Error{constructor({message:e,code:t,cause:a,name:r}){var i;super(e,{cause:a}),this.__isWebAuthnError=!0,this.name=(i=r??(a instanceof Error?a.name:void 0))!==null&&i!==void 0?i:"Unknown Error",this.code=t}toJSON(){return{name:this.name,message:this.message,code:this.code}}}class Ea extends qe{constructor(e,t){super({code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:t,message:e}),this.name="WebAuthnUnknownError",this.originalError=t}}function ad({error:s,options:e}){var t,a,r;const{publicKey:i}=e;if(!i)throw Error("options was missing required publicKey property");if(s.name==="AbortError"){if(e.signal instanceof AbortSignal)return new qe({message:"Registration ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:s})}else if(s.name==="ConstraintError"){if(((t=i.authenticatorSelection)===null||t===void 0?void 0:t.requireResidentKey)===!0)return new qe({message:"Discoverable credentials were required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",cause:s});if(e.mediation==="conditional"&&((a=i.authenticatorSelection)===null||a===void 0?void 0:a.userVerification)==="required")return new qe({message:"User verification was required during automatic registration but it could not be performed",code:"ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",cause:s});if(((r=i.authenticatorSelection)===null||r===void 0?void 0:r.userVerification)==="required")return new qe({message:"User verification was required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",cause:s})}else{if(s.name==="InvalidStateError")return new qe({message:"The authenticator was previously registered",code:"ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",cause:s});if(s.name==="NotAllowedError")return new qe({message:s.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s});if(s.name==="NotSupportedError")return i.pubKeyCredParams.filter(o=>o.type==="public-key").length===0?new qe({message:'No entry in pubKeyCredParams was of type "public-key"',code:"ERROR_MALFORMED_PUBKEYCREDPARAMS",cause:s}):new qe({message:"No available authenticator supported any of the specified pubKeyCredParams algorithms",code:"ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",cause:s});if(s.name==="SecurityError"){const n=window.location.hostname;if(Un(n)){if(i.rp.id!==n)return new qe({message:`The RP ID "${i.rp.id}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:s})}else return new qe({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:s})}else if(s.name==="TypeError"){if(i.user.id.byteLength<1||i.user.id.byteLength>64)return new qe({message:"User ID was not between 1 and 64 characters",code:"ERROR_INVALID_USER_ID_LENGTH",cause:s})}else if(s.name==="UnknownError")return new qe({message:"The authenticator was unable to process the specified options, or could not create a new credential",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:s})}return new qe({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s})}function rd({error:s,options:e}){const{publicKey:t}=e;if(!t)throw Error("options was missing required publicKey property");if(s.name==="AbortError"){if(e.signal instanceof AbortSignal)return new qe({message:"Authentication ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:s})}else{if(s.name==="NotAllowedError")return new qe({message:s.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s});if(s.name==="SecurityError"){const a=window.location.hostname;if(Un(a)){if(t.rpId!==a)return new qe({message:`The RP ID "${t.rpId}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:s})}else return new qe({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:s})}else if(s.name==="UnknownError")return new qe({message:"The authenticator was unable to process the specified options, or could not create a new assertion signature",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:s})}return new qe({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s})}class id{createNewAbortSignal(){if(this.controller){const t=new Error("Cancelling existing WebAuthn API call for new one");t.name="AbortError",this.controller.abort(t)}const e=new AbortController;return this.controller=e,e.signal}cancelCeremony(){if(this.controller){const e=new Error("Manually cancelling existing WebAuthn API call");e.name="AbortError",this.controller.abort(e),this.controller=void 0}}}const lr=new id;function pi(s){if(!s)throw new Error("Credential creation options are required");if(typeof PublicKeyCredential<"u"&&"parseCreationOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON=="function")return PublicKeyCredential.parseCreationOptionsFromJSON(s);const{challenge:e,user:t,excludeCredentials:a}=s,r=Ca(s,["challenge","user","excludeCredentials"]),i=ds(e).buffer,n=Object.assign(Object.assign({},t),{id:ds(t.id).buffer}),o=Object.assign(Object.assign({},r),{challenge:i,user:n});if(a&&a.length>0){o.excludeCredentials=new Array(a.length);for(let c=0;c<a.length;c++){const u=a[c];o.excludeCredentials[c]=Object.assign(Object.assign({},u),{id:ds(u.id).buffer,type:u.type||"public-key",transports:u.transports})}}return o}function _i(s){if(!s)throw new Error("Credential request options are required");if(typeof PublicKeyCredential<"u"&&"parseRequestOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON=="function")return PublicKeyCredential.parseRequestOptionsFromJSON(s);const{challenge:e,allowCredentials:t}=s,a=Ca(s,["challenge","allowCredentials"]),r=ds(e).buffer,i=Object.assign(Object.assign({},a),{challenge:r});if(t&&t.length>0){i.allowCredentials=new Array(t.length);for(let n=0;n<t.length;n++){const o=t[n];i.allowCredentials[n]=Object.assign(Object.assign({},o),{id:ds(o.id).buffer,type:o.type||"public-key",transports:o.transports})}}return i}function mi(s){var e;if("toJSON"in s&&typeof s.toJSON=="function")return s.toJSON();const t=s;return{id:s.id,rawId:s.id,response:{attestationObject:zt(new Uint8Array(s.response.attestationObject)),clientDataJSON:zt(new Uint8Array(s.response.clientDataJSON))},type:"public-key",clientExtensionResults:s.getClientExtensionResults(),authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function fi(s){var e;if("toJSON"in s&&typeof s.toJSON=="function")return s.toJSON();const t=s,a=s.getClientExtensionResults(),r=s.response;return{id:s.id,rawId:s.id,response:{authenticatorData:zt(new Uint8Array(r.authenticatorData)),clientDataJSON:zt(new Uint8Array(r.clientDataJSON)),signature:zt(new Uint8Array(r.signature)),userHandle:r.userHandle?zt(new Uint8Array(r.userHandle)):void 0},type:"public-key",clientExtensionResults:a,authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function Un(s){return s==="localhost"||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(s)}function Ta(){var s,e;return!!(ze()&&"PublicKeyCredential"in window&&window.PublicKeyCredential&&"credentials"in navigator&&typeof((s=navigator?.credentials)===null||s===void 0?void 0:s.create)=="function"&&typeof((e=navigator?.credentials)===null||e===void 0?void 0:e.get)=="function")}async function Bn(s){try{const e=await navigator.credentials.create(s);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new Ea("Browser returned unexpected credential type",e)}:{data:null,error:new Ea("Empty credential response",e)}}catch(e){return{data:null,error:ad({error:e,options:s})}}}async function Fn(s){try{const e=await navigator.credentials.get(s);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new Ea("Browser returned unexpected credential type",e)}:{data:null,error:new Ea("Empty credential response",e)}}catch(e){return{data:null,error:rd({error:e,options:s})}}}const nd={hints:["security-key"],authenticatorSelection:{authenticatorAttachment:"cross-platform",requireResidentKey:!1,userVerification:"preferred",residentKey:"discouraged"},attestation:"direct"},od={userVerification:"preferred",hints:["security-key"],attestation:"direct"};function Aa(...s){const e=r=>r!==null&&typeof r=="object"&&!Array.isArray(r),t=r=>r instanceof ArrayBuffer||ArrayBuffer.isView(r),a={};for(const r of s)if(r)for(const i in r){const n=r[i];if(n!==void 0)if(Array.isArray(n))a[i]=n;else if(t(n))a[i]=n;else if(e(n)){const o=a[i];e(o)?a[i]=Aa(o,n):a[i]=Aa(n)}else a[i]=n}return a}function ld(s,e){return Aa(nd,s,e||{})}function cd(s,e){return Aa(od,s,e||{})}class dd{constructor(e){this.client=e,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}async _enroll(e){return this.client.mfa.enroll(Object.assign(Object.assign({},e),{factorType:"webauthn"}))}async _challenge({factorId:e,webauthn:t,friendlyName:a,signal:r},i){var n;try{const{data:o,error:c}=await this.client.mfa.challenge({factorId:e,webauthn:t});if(!o)return{data:null,error:c};const u=r??lr.createNewAbortSignal();if(o.webauthn.type==="create"){const{user:h}=o.webauthn.credential_options.publicKey;if(!h.name){const d=a;if(d)h.name=`${h.id}:${d}`;else{const p=(await this.client.getUser()).data.user,m=((n=p?.user_metadata)===null||n===void 0?void 0:n.name)||p?.email||p?.id||"User";h.name=`${h.id}:${m}`}}h.displayName||(h.displayName=h.name)}switch(o.webauthn.type){case"create":{const h=ld(o.webauthn.credential_options.publicKey,i?.create),{data:d,error:_}=await Bn({publicKey:h,signal:u});return d?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:d}},error:null}:{data:null,error:_}}case"request":{const h=cd(o.webauthn.credential_options.publicKey,i?.request),{data:d,error:_}=await Fn(Object.assign(Object.assign({},o.webauthn.credential_options),{publicKey:h,signal:u}));return d?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:d}},error:null}:{data:null,error:_}}}}catch(o){return K(o)?{data:null,error:o}:{data:null,error:new ot("Unexpected error in challenge",o)}}}async _verify({challengeId:e,factorId:t,webauthn:a}){return this.client.mfa.verify({factorId:t,challengeId:e,webauthn:a})}async _authenticate({factorId:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:a=typeof window<"u"?[window.location.origin]:void 0,signal:r}={}},i){if(!t)return{data:null,error:new Ns("rpId is required for WebAuthn authentication")};try{if(!Ta())return{data:null,error:new ot("Browser does not support WebAuthn",null)};const{data:n,error:o}=await this.challenge({factorId:e,webauthn:{rpId:t,rpOrigins:a},signal:r},{request:i});if(!n)return{data:null,error:o};const{webauthn:c}=n;return this._verify({factorId:e,challengeId:n.challengeId,webauthn:{type:c.type,rpId:t,rpOrigins:a,credential_response:c.credential_response}})}catch(n){return K(n)?{data:null,error:n}:{data:null,error:new ot("Unexpected error in authenticate",n)}}}async _register({friendlyName:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:a=typeof window<"u"?[window.location.origin]:void 0,signal:r}={}},i){if(!t)return{data:null,error:new Ns("rpId is required for WebAuthn registration")};try{if(!Ta())return{data:null,error:new ot("Browser does not support WebAuthn",null)};const{data:n,error:o}=await this._enroll({friendlyName:e});if(!n)return await this.client.mfa.listFactors().then(h=>{var d;return(d=h.data)===null||d===void 0?void 0:d.all.find(_=>_.factor_type==="webauthn"&&_.friendly_name===e&&_.status==="unverified")}).then(h=>h?this.client.mfa.unenroll({factorId:h?.id}):void 0),{data:null,error:o};const{data:c,error:u}=await this._challenge({factorId:n.id,friendlyName:n.friendly_name,webauthn:{rpId:t,rpOrigins:a},signal:r},{create:i});return c?this._verify({factorId:n.id,challengeId:c.challengeId,webauthn:{rpId:t,rpOrigins:a,type:c.webauthn.type,credential_response:c.webauthn.credential_response}}):{data:null,error:u}}catch(n){return K(n)?{data:null,error:n}:{data:null,error:new ot("Unexpected error in register",n)}}}}Zc();const ud={url:hc,storageKey:pc,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:_c,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1,throwOnError:!1,lockAcquireTimeout:5e3,skipAutoInitialize:!1,experimental:{}},Qt={};let gi=!1;class Ds{get jwks(){var e,t;return(t=(e=Qt[this.storageKey])===null||e===void 0?void 0:e.jwks)!==null&&t!==void 0?t:{keys:[]}}set jwks(e){Qt[this.storageKey]=Object.assign(Object.assign({},Qt[this.storageKey]),{jwks:e})}get jwks_cached_at(){var e,t;return(t=(e=Qt[this.storageKey])===null||e===void 0?void 0:e.cachedAt)!==null&&t!==void 0?t:Number.MIN_SAFE_INTEGER}set jwks_cached_at(e){Qt[this.storageKey]=Object.assign(Object.assign({},Qt[this.storageKey]),{cachedAt:e})}constructor(e){var t,a,r;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.autoRefreshTickTimeout=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.lastRefreshFailure=null,this._sessionRemovalEpoch=0,this.initializePromise=null,this._pendingInitNotifications=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lock=null,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log;const i=Object.assign(Object.assign({},ud),e);if(this.storageKey=i.storageKey,this.instanceID=(t=Ds.nextInstanceID[this.storageKey])!==null&&t!==void 0?t:0,Ds.nextInstanceID[this.storageKey]=this.instanceID+1,this.logDebugMessages=!!i.debug,typeof i.debug=="function"&&(this.logger=i.debug),this.instanceID>0&&ze()){const n=`${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;console.warn(n),this.logDebugMessages&&console.trace(n)}if(this.persistSession=i.persistSession,this.autoRefreshToken=i.autoRefreshToken,this.experimental=(a=i.experimental)!==null&&a!==void 0?a:{},this.admin=new Qc({url:i.url,headers:i.headers,fetch:i.fetch,experimental:this.experimental}),this.url=i.url,this.headers=i.headers,this.fetch=Nn(i.fetch),this.detectSessionInUrl=i.detectSessionInUrl,this.flowType=i.flowType,this.hasCustomAuthorizationHeader=i.hasCustomAuthorizationHeader,this.throwOnError=i.throwOnError,this.lockAcquireTimeout=i.lockAcquireTimeout,i.lock!=null&&(this.lock=i.lock,gi||(gi=!0,console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))),this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new dd(this),recoveryCodes:{getStatus:this._getRecoveryCodesStatus.bind(this),generate:this._generateRecoveryCodes.bind(this),verify:this._verifyRecoveryCode.bind(this),regenerate:this._regenerateRecoveryCodes.bind(this),unenroll:this._unenrollRecoveryCodes.bind(this)}},this.oauth={getAuthorizationDetails:this._getAuthorizationDetails.bind(this),approveAuthorization:this._approveAuthorization.bind(this),denyAuthorization:this._denyAuthorization.bind(this),listGrants:this._listOAuthGrants.bind(this),revokeGrant:this._revokeOAuthGrant.bind(this)},this.passkey={startRegistration:this._startPasskeyRegistration.bind(this),verifyRegistration:this._verifyPasskeyRegistration.bind(this),startAuthentication:this._startPasskeyAuthentication.bind(this),verifyAuthentication:this._verifyPasskeyAuthentication.bind(this),list:this._listPasskeys.bind(this),update:this._updatePasskey.bind(this),delete:this._deletePasskey.bind(this)},this.persistSession?(i.storage?this.storage=i.storage:Mn()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=hi(this.memoryStorage)),i.userStorage&&(this.userStorage=i.userStorage)):(this.memoryStorage={},this.storage=hi(this.memoryStorage)),ze()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(n){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",n)}(r=this.broadcastChannel)===null||r===void 0||r.addEventListener("message",async n=>{this._debug("received broadcast notification from other tab or client",n),(n.data.event==="TOKEN_REFRESHED"||n.data.event==="SIGNED_IN")&&(this.lastRefreshFailure=null);try{await this._notifyAllSubscribers(n.data.event,n.data.session,!1)}catch(o){this._debug("#broadcastChannel","error",o)}})}i.skipAutoInitialize||this.initialize().catch(n=>{this._debug("#initialize()","error",n)})}isThrowOnErrorEnabled(){return this.throwOnError}_returnResult(e){if(this.throwOnError&&e&&e.error)throw e.error;return e}_logPrefix(){return`GoTrueClient@${this.storageKey}:${this.instanceID} (${In}) ${new Date().toISOString()}`}_debug(...e){return this.logDebugMessages&&this.logger(this._logPrefix(),...e),this}async initialize(){var e;if(this.initializePromise)return await this.initializePromise;this._pendingInitNotifications=[],this.initializePromise=(async()=>this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._initialize()):await this._initialize())();const t=await this.initializePromise,a=(e=this._pendingInitNotifications)!==null&&e!==void 0?e:[];this._pendingInitNotifications=null;for(const r of a)await this._notifyAllSubscribers(r.event,r.session,r.broadcast);return t}async _initialize(){var e;try{let t={},a="none";if(ze()&&(t=ni(window.location.href),this._isImplicitGrantCallback(t)?a="implicit":await this._isPKCECallback(t)&&(a="pkce")),ze()&&this.detectSessionInUrl&&a!=="none"){const{data:r,error:i}=await this._getSessionFromURL(t,a);if(i){if(this._debug("#_initialize()","error detecting session from URL",i),bc(i)){const c=(e=i.details)===null||e===void 0?void 0:e.code;if(c==="identity_already_exists"||c==="identity_not_found"||c==="single_identity_not_deletable")return{error:i}}return{error:i}}const{session:n,redirectType:o}=r;return this._debug("#_initialize()","detected session in URL",n,"redirect type",o),await this._saveSession(n),setTimeout(async()=>{o==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",n):await this._notifyAllSubscribers("SIGNED_IN",n)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return K(t)?this._returnResult({error:t}):this._returnResult({error:new ot("Unexpected error during initialization",t)})}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,a,r;try{const i=await Z(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(a=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&a!==void 0?a:{},gotrue_meta_security:{captcha_token:(r=e?.options)===null||r===void 0?void 0:r.captchaToken}},xform:tt}),{data:n,error:o}=i;if(o||!n)return this._returnResult({data:{user:null,session:null},error:o});const c=n.session,u=n.user;return n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers("SIGNED_IN",c)),this._returnResult({data:{user:u,session:c},error:null})}catch(i){if(K(i))return this._returnResult({data:{user:null,session:null},error:i});throw i}}async signUp(e){var t,a,r;let i=null;try{let n;if("email"in e){const{email:d,password:_,options:p}=e;let m=null,f=null;this.flowType==="pkce"&&([m,f,i]=await this._getCodeChallengeAndMethod()),n=await Z(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(p?.emailRedirectTo,i),body:{email:d,password:_,data:(t=p?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:p?.captchaToken},code_challenge:m,code_challenge_method:f},xform:tt})}else if("phone"in e){const{phone:d,password:_,options:p}=e;n=await Z(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:d,password:_,data:(a=p?.data)!==null&&a!==void 0?a:{},channel:(r=p?.channel)!==null&&r!==void 0?r:"sms",gotrue_meta_security:{captcha_token:p?.captchaToken}},xform:tt})}else throw new aa("You must provide either an email or phone number and a password");const{data:o,error:c}=n;if(c||!o)return await it(this.storage,this.storageKey,i),this._returnResult({data:{user:null,session:null},error:c});const u=o.session,h=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",u)),this._returnResult({data:{user:h,session:u},error:null})}catch(n){if(await it(this.storage,this.storageKey,i),K(n))return this._returnResult({data:{user:null,session:null},error:n});throw n}}async signInWithPassword(e){try{let t;if("email"in e){const{email:i,password:n,options:o}=e;t=await Z(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:i,password:n,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:di})}else if("phone"in e){const{phone:i,password:n,options:o}=e;t=await Z(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:i,password:n,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:di})}else throw new aa("You must provide either an email or phone number and a password");const{data:a,error:r}=t;if(r)return this._returnResult({data:{user:null,session:null},error:r});if(!a||!a.session||!a.user){const i=new Yt;return this._returnResult({data:{user:null,session:null},error:i})}return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",a.session)),this._returnResult({data:Object.assign({user:a.user,session:a.session},a.weak_password?{weakPassword:a.weak_password}:null),error:r})}catch(t){if(K(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOAuth(e){var t,a,r,i;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(a=e.options)===null||a===void 0?void 0:a.scopes,queryParams:(r=e.options)===null||r===void 0?void 0:r.queryParams,skipBrowserRedirect:(i=e.options)===null||i===void 0?void 0:i.skipBrowserRedirect})}async exchangeCodeForSession(e,t){return await this.initializePromise,this.lock!=null?this._acquireLock(this.lockAcquireTimeout,async()=>this._exchangeCodeForSession(e,t)):this._exchangeCodeForSession(e,t)}async signInWithWeb3(e){const{chain:t}=e;switch(t){case"ethereum":return await this.signInWithEthereum(e);case"solana":return await this.signInWithSolana(e);default:throw new Error(`@supabase/auth-js: Unsupported chain "${t}"`)}}async signInWithEthereum(e){var t,a,r,i,n,o,c,u,h,d,_;let p,m;if("message"in e)p=e.message,m=e.signature;else{const{chain:f,wallet:y,statement:v,options:k}=e;let b;if(ze())if(typeof y=="object")b=y;else{const q=window;if("ethereum"in q&&typeof q.ethereum=="object"&&"request"in q.ethereum&&typeof q.ethereum.request=="function")b=q.ethereum;else throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.")}else{if(typeof y!="object"||!k?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");b=y}const x=new URL((t=k?.url)!==null&&t!==void 0?t:window.location.href),E=await b.request({method:"eth_requestAccounts"}).then(q=>q).catch(()=>{throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")});if(!E||E.length===0)throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");const A=Dn(E[0]);let L=(a=k?.signInWithEthereum)===null||a===void 0?void 0:a.chainId;if(!L){const q=await b.request({method:"eth_chainId"});L=ed(q)}const P={domain:x.host,address:A,statement:v,uri:x.href,version:"1",chainId:L,nonce:(r=k?.signInWithEthereum)===null||r===void 0?void 0:r.nonce,issuedAt:(n=(i=k?.signInWithEthereum)===null||i===void 0?void 0:i.issuedAt)!==null&&n!==void 0?n:new Date,expirationTime:(o=k?.signInWithEthereum)===null||o===void 0?void 0:o.expirationTime,notBefore:(c=k?.signInWithEthereum)===null||c===void 0?void 0:c.notBefore,requestId:(u=k?.signInWithEthereum)===null||u===void 0?void 0:u.requestId,resources:(h=k?.signInWithEthereum)===null||h===void 0?void 0:h.resources};p=sd(P),m=await b.request({method:"personal_sign",params:[td(p),A]})}try{const{data:f,error:y}=await Z(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"ethereum",message:p,signature:m},!((d=e.options)===null||d===void 0)&&d.captchaToken?{gotrue_meta_security:{captcha_token:(_=e.options)===null||_===void 0?void 0:_.captchaToken}}:null),xform:tt});if(y)throw y;if(!f||!f.session||!f.user){const v=new Yt;return this._returnResult({data:{user:null,session:null},error:v})}return f.session&&(await this._saveSession(f.session),await this._notifyAllSubscribers("SIGNED_IN",f.session)),this._returnResult({data:Object.assign({},f),error:y})}catch(f){if(K(f))return this._returnResult({data:{user:null,session:null},error:f});throw f}}async signInWithSolana(e){var t,a,r,i,n,o,c,u,h,d,_,p;let m,f;if("message"in e)m=e.message,f=e.signature;else{const{chain:y,wallet:v,statement:k,options:b}=e;let x;if(ze())if(typeof v=="object")x=v;else{const A=window;if("solana"in A&&typeof A.solana=="object"&&("signIn"in A.solana&&typeof A.solana.signIn=="function"||"signMessage"in A.solana&&typeof A.solana.signMessage=="function"))x=A.solana;else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")}else{if(typeof v!="object"||!b?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");x=v}const E=new URL((t=b?.url)!==null&&t!==void 0?t:window.location.href);if("signIn"in x&&x.signIn){const A=await x.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},b?.signInWithSolana),{version:"1",domain:E.host,uri:E.href}),k?{statement:k}:null));let L;if(Array.isArray(A)&&A[0]&&typeof A[0]=="object")L=A[0];else if(A&&typeof A=="object"&&"signedMessage"in A&&"signature"in A)L=A;else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");if("signedMessage"in L&&"signature"in L&&(typeof L.signedMessage=="string"||L.signedMessage instanceof Uint8Array)&&L.signature instanceof Uint8Array)m=typeof L.signedMessage=="string"?L.signedMessage:new TextDecoder().decode(L.signedMessage),f=L.signature;else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")}else{if(!("signMessage"in x)||typeof x.signMessage!="function"||!("publicKey"in x)||typeof x!="object"||!x.publicKey||!("toBase58"in x.publicKey)||typeof x.publicKey.toBase58!="function")throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");m=[`${E.host} wants you to sign in with your Solana account:`,x.publicKey.toBase58(),...k?["",k,""]:[""],"Version: 1",`URI: ${E.href}`,`Issued At: ${(r=(a=b?.signInWithSolana)===null||a===void 0?void 0:a.issuedAt)!==null&&r!==void 0?r:new Date().toISOString()}`,...!((i=b?.signInWithSolana)===null||i===void 0)&&i.notBefore?[`Not Before: ${b.signInWithSolana.notBefore}`]:[],...!((n=b?.signInWithSolana)===null||n===void 0)&&n.expirationTime?[`Expiration Time: ${b.signInWithSolana.expirationTime}`]:[],...!((o=b?.signInWithSolana)===null||o===void 0)&&o.chainId?[`Chain ID: ${b.signInWithSolana.chainId}`]:[],...!((c=b?.signInWithSolana)===null||c===void 0)&&c.nonce?[`Nonce: ${b.signInWithSolana.nonce}`]:[],...!((u=b?.signInWithSolana)===null||u===void 0)&&u.requestId?[`Request ID: ${b.signInWithSolana.requestId}`]:[],...!((d=(h=b?.signInWithSolana)===null||h===void 0?void 0:h.resources)===null||d===void 0)&&d.length?["Resources:",...b.signInWithSolana.resources.map(L=>`- ${L}`)]:[]].join(`
`);const A=await x.signMessage(new TextEncoder().encode(m),"utf8");if(!A||!(A instanceof Uint8Array))throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");f=A}}try{const{data:y,error:v}=await Z(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"solana",message:m,signature:zt(f)},!((_=e.options)===null||_===void 0)&&_.captchaToken?{gotrue_meta_security:{captcha_token:(p=e.options)===null||p===void 0?void 0:p.captchaToken}}:null),xform:tt});if(v)throw v;if(!y||!y.session||!y.user){const k=new Yt;return this._returnResult({data:{user:null,session:null},error:k})}return y.session&&(await this._saveSession(y.session),await this._notifyAllSubscribers("SIGNED_IN",y.session)),this._returnResult({data:Object.assign({},y),error:v})}catch(y){if(K(y))return this._returnResult({data:{user:null,session:null},error:y});throw y}}async _exchangeCodeForSession(e,t){const a=t?.flowId!=null,r=a?pa(t?.flowId):ze()?pa(ni(window.location.href)[Nt]):null;a&&!r&&this._debug("#_exchangeCodeForSession()","provided flowId is not a valid flow id",t?.flowId);const{verifier:i,flowId:n}=a&&!r?{verifier:null,flowId:null}:await jc(this.storage,this.storageKey,r),[o,c]=(i??"").split("/");try{if(!o&&this.flowType==="pkce")throw new yc;const{data:u,error:h}=await Z(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:o},xform:tt});if(await it(this.storage,this.storageKey,n),h)throw h;if(!u||!u.session||!u.user){const d=new Yt;return this._returnResult({data:{user:null,session:null,redirectType:null},error:d})}return u.session&&(await this._saveSession(u.session),await this._notifyAllSubscribers(c==="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",u.session)),this._returnResult({data:Object.assign(Object.assign({},u),{redirectType:c??null}),error:h})}catch(u){if(await it(this.storage,this.storageKey,n),K(u))return this._returnResult({data:{user:null,session:null,redirectType:null},error:u});throw u}}async signInWithIdToken(e){try{const{options:t,provider:a,token:r,access_token:i,nonce:n}=e,o=await Z(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:a,id_token:r,access_token:i,nonce:n,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:tt}),{data:c,error:u}=o;if(u)return this._returnResult({data:{user:null,session:null},error:u});if(!c||!c.session||!c.user){const h=new Yt;return this._returnResult({data:{user:null,session:null},error:h})}return c.session&&(await this._saveSession(c.session),await this._notifyAllSubscribers("SIGNED_IN",c.session)),this._returnResult({data:c,error:u})}catch(t){if(K(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOtp(e){var t,a,r,i,n;let o=null;try{if("email"in e){const{email:c,options:u}=e;let h=null,d=null;this.flowType==="pkce"&&([h,d,o]=await this._getCodeChallengeAndMethod());const{error:_}=await Z(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:c,data:(t=u?.data)!==null&&t!==void 0?t:{},create_user:(a=u?.shouldCreateUser)!==null&&a!==void 0?a:!0,gotrue_meta_security:{captcha_token:u?.captchaToken},code_challenge:h,code_challenge_method:d},redirectTo:this._maybeAppendFlowIdToRedirect(u?.emailRedirectTo,o)});return this._returnResult({data:{user:null,session:null},error:_})}if("phone"in e){const{phone:c,options:u}=e,{data:h,error:d}=await Z(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:c,data:(r=u?.data)!==null&&r!==void 0?r:{},create_user:(i=u?.shouldCreateUser)!==null&&i!==void 0?i:!0,gotrue_meta_security:{captcha_token:u?.captchaToken},channel:(n=u?.channel)!==null&&n!==void 0?n:"sms"}});return this._returnResult({data:{user:null,session:null,messageId:h?.message_id},error:d})}throw new aa("You must provide either an email or phone number.")}catch(c){if(await it(this.storage,this.storageKey,o),K(c))return this._returnResult({data:{user:null,session:null},error:c});throw c}}async verifyOtp(e){var t,a;try{let r,i;"options"in e&&(r=(t=e.options)===null||t===void 0?void 0:t.redirectTo,i=(a=e.options)===null||a===void 0?void 0:a.captchaToken);const{data:n,error:o}=await Z(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:i}}),redirectTo:r,xform:tt});if(o)throw o;if(!n)throw new Error("An error occurred on token verification.");const c=n.session,u=n.user;return c?.access_token&&(await this._saveSession(c),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",c)),this._returnResult({data:{user:u,session:c},error:null})}catch(r){if(K(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}}async signInWithSSO(e){var t,a,r,i;let n=null;try{let o=null,c=null;this.flowType==="pkce"&&([o,c,n]=await this._getCodeChallengeAndMethod());const u=await Z(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:this._maybeAppendFlowIdToRedirect((t=e.options)===null||t===void 0?void 0:t.redirectTo,n)}),!((a=e?.options)===null||a===void 0)&&a.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:o,code_challenge_method:c}),headers:this.headers,xform:Vc});return!((r=u.data)===null||r===void 0)&&r.url&&ze()&&!(!((i=e.options)===null||i===void 0)&&i.skipBrowserRedirect)&&window.location.assign(u.data.url),this._returnResult(u)}catch(o){if(await it(this.storage,this.storageKey,n),K(o))return this._returnResult({data:null,error:o});throw o}}async reauthenticate(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._reauthenticate()):await this._reauthenticate()}async _reauthenticate(){try{return await this._useSession(async e=>{const{data:{session:t},error:a}=e;if(a)throw a;if(!t)throw new je;const{error:r}=await Z(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return this._returnResult({data:{user:null,session:null},error:r})})}catch(e){if(K(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async resend(e){let t=null;try{const a=`${this.url}/resend`;if("email"in e){const{email:r,type:i,options:n}=e;let o=null,c=null;this.flowType==="pkce"&&([o,c,t]=await this._getCodeChallengeAndMethod());const{error:u}=await Z(this.fetch,"POST",a,{headers:this.headers,body:{email:r,type:i,gotrue_meta_security:{captcha_token:n?.captchaToken},code_challenge:o,code_challenge_method:c},redirectTo:this._maybeAppendFlowIdToRedirect(n?.emailRedirectTo,t)});return u&&await it(this.storage,this.storageKey,t),this._returnResult({data:{user:null,session:null},error:u})}else if("phone"in e){const{phone:r,type:i,options:n}=e,{data:o,error:c}=await Z(this.fetch,"POST",a,{headers:this.headers,body:{phone:r,type:i,gotrue_meta_security:{captcha_token:n?.captchaToken}}});return this._returnResult({data:{user:null,session:null,messageId:o?.message_id},error:c})}throw new aa("You must provide either an email or phone number and a type")}catch(a){if(await it(this.storage,this.storageKey,t),K(a))return this._returnResult({data:{user:null,session:null},error:a});throw a}}async getSession(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>this._useSession(async e=>e)):await this._useSession(async e=>e)}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const a=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),r=(async()=>(await a,await t()))();return this.pendingInLock.push((async()=>{try{await r}catch{}})()),r}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const a=t();for(this.pendingInLock.push((async()=>{try{await a}catch{}})()),await a;this.pendingInLock.length;){const r=[...this.pendingInLock];await Promise.all(r),this.pendingInLock.splice(0,r.length)}return await a}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lock!=null&&!this.lockAcquired&&this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null;const t=await Ue(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const a=e.expires_at?e.expires_at*1e3-Date.now()<Da:!1;if(this._debug("#__loadSession()",`session has${a?"":" not"} expired`,"expires_at",e.expires_at),!a)return{data:{session:await this._hydrateSessionUser(e)},error:null};const{data:r,error:i}=await this._callRefreshToken(e.refresh_token);if(i){const n=await Ue(this.storage,this.storageKey);return n&&this._isValidSession(n)&&n.expires_at&&n.expires_at*1e3>Date.now()?this._returnResult({data:{session:await this._hydrateSessionUser(n)},error:null}):this._returnResult({data:{session:null},error:i})}return this._returnResult({data:{session:r},error:null})}finally{this._debug("#__loadSession()","end")}}async _hydrateSessionUser(e){if(this.userStorage){const t=await Ue(this.userStorage,this.storageKey+"-user");e.user=t?.user?t.user:Ua()}if(this.storage.isServer&&e.user&&!e.user.__isUserNotAvailableProxy){const t={value:this.suppressGetSessionWarning};e.user=Wc(e.user,t),t.value&&(this.suppressGetSessionWarning=!0)}return e}async getUser(e){if(e)return await this._getUser(e);await this.initializePromise;let t;return this.lock!=null?t=await this._acquireLock(this.lockAcquireTimeout,async()=>await this._getUser()):t=await this._getUser(),t.data.user&&(this.suppressGetSessionWarning=!0),t}async _getUser(e){try{return e?await Z(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:Dt}):await this._useSession(async t=>{var a,r,i;const{data:n,error:o}=t;if(o)throw o;return!(!((a=n.session)===null||a===void 0)&&a.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new je}:await Z(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(i=(r=n.session)===null||r===void 0?void 0:r.access_token)!==null&&i!==void 0?i:void 0,xform:Dt})})}catch(t){if(K(t))return sa(t)&&await this._removeSession(),this._returnResult({data:{user:null},error:t});throw t}}async updateUser(e,t={}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._updateUser(e,t)):await this._updateUser(e,t)}async _updateUser(e,t={}){let a=null;try{return await this._useSession(async r=>{const{data:i,error:n}=r;if(n)throw n;if(!i.session)throw new je;const o=i.session;let c=null,u=null;this.flowType==="pkce"&&e.email!=null&&([c,u,a]=await this._getCodeChallengeAndMethod());const{data:h,error:d}=await Z(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t?.emailRedirectTo,a),body:Object.assign(Object.assign({},e),{code_challenge:c,code_challenge_method:u}),jwt:o.access_token,xform:Dt});if(d)throw d;return o.user=h.user,await this._saveSession(o),await this._notifyAllSubscribers("USER_UPDATED",o),this._returnResult({data:{user:o.user},error:null})})}catch(r){if(await it(this.storage,this.storageKey,a),K(r))return this._returnResult({data:{user:null},error:r});throw r}}async setSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._setSession(e)):await this._setSession(e)}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new je;const t=Date.now()/1e3;let a=t,r=!0,i=null;const{payload:n}=ia(e.access_token);if(n.exp&&(a=n.exp,r=a<=t),r){const{data:o,error:c}=await this._callRefreshToken(e.refresh_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});if(!o)return{data:{user:null,session:null},error:null};i=o}else{const{data:o,error:c}=await this._getUser(e.access_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});i={access_token:e.access_token,refresh_token:e.refresh_token,user:o.user,token_type:"bearer",expires_in:a-t,expires_at:a},await this._saveSession(i),await this._notifyAllSubscribers("SIGNED_IN",i)}return this._returnResult({data:{user:i.user,session:i},error:null})}catch(t){if(K(t))return this._returnResult({data:{session:null,user:null},error:t});throw t}}async refreshSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._refreshSession(e)):await this._refreshSession(e)}async _refreshSession(e){try{return await this._useSession(async t=>{var a;if(!e){const{data:n,error:o}=t;if(o)throw o;e=(a=n.session)!==null&&a!==void 0?a:void 0}if(!e?.refresh_token)throw new je;const{data:r,error:i}=await this._callRefreshToken(e.refresh_token);return i?this._returnResult({data:{user:null,session:null},error:i}):r?this._returnResult({data:{user:r.user,session:r},error:null}):this._returnResult({data:{user:null,session:null},error:null})})}catch(t){if(K(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async _getSessionFromURL(e,t){var a;try{if(!ze())throw new ra("No browser detected.");if(e.error||e.error_description||e.error_code)throw new ra(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new Zr("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new ra("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new Zr("No code detected.");const{data:b,error:x}=await this._exchangeCodeForSession(e.code,{flowId:e[Nt]});if(x)throw x;const E=new URL(window.location.href);return E.searchParams.delete("code"),E.searchParams.delete(Nt),window.history.replaceState(window.history.state,"",E.toString()),{data:{session:b.session,redirectType:(a=b.redirectType)!==null&&a!==void 0?a:null},error:null}}const{provider_token:r,provider_refresh_token:i,access_token:n,refresh_token:o,expires_in:c,expires_at:u,token_type:h}=e;if(!n||!c||!o||!h)throw new ra("No session defined in URL");const d=Math.round(Date.now()/1e3),_=parseInt(c);let p=d+_;u&&(p=parseInt(u));const m=p-d;m*1e3<=xt&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${m}s, should have been closer to ${_}s`);const f=p-_;d-f>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",f,p,d):d-f<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",f,p,d);const{data:y,error:v}=await this._getUser(n);if(v)throw v;const k={provider_token:r,provider_refresh_token:i,access_token:n,expires_in:_,expires_at:p,refresh_token:o,token_type:h,user:y.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),this._returnResult({data:{session:k,redirectType:e.type},error:null})}catch(r){if(K(r))return this._returnResult({data:{session:null,redirectType:null},error:r});throw r}}_isImplicitGrantCallback(e){return typeof this.detectSessionInUrl=="function"?this.detectSessionInUrl(new URL(window.location.href),e):!!(e.access_token||e.error||e.error_description||e.error_code)}async _isPKCECallback(e){if(!e.code)return!1;const t=pa(e[Nt]);return t&&await Ue(this.storage,hs(this.storageKey,t))?!0:!!await Ue(this.storage,`${this.storageKey}-code-verifier`)}async signOut(e={scope:"global"}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._signOut(e)):await this._signOut(e)}async _signOut({scope:e="global"}={}){return await this._useSession(async t=>{var a;const r=async()=>{await this._removeSession()},{data:i,error:n}=t;if(n&&!sa(n))return e==="local"&&ws(n)&&await r(),this._returnResult({error:n});const o=(a=i.session)===null||a===void 0?void 0:a.access_token;let c=null;const u=h=>{if(c)throw c.thrown;return h};if(e==="local")try{await r()}catch(h){c={thrown:h}}if(o){const{error:h}=await this.admin.signOut(o,e);if(h&&!(Xr(h)&&(h.status===404||h.status===401||h.status===403)||sa(h)))return u(this._returnResult({error:h}))}return e==="global"&&await r(),u(this._returnResult({error:null}))})}onAuthStateChange(e){const t=Ec(),a={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,a),(async()=>(await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>{this._emitInitialSession(t)}):await this._emitInitialSession(t)))(),{data:{subscription:a}}}async _emitInitialSession(e){return await this._useSession(async t=>{var a,r;try{const{data:{session:i},error:n}=t;if(n)throw n;await((a=this.stateChangeEmitters.get(e))===null||a===void 0?void 0:a.callback("INITIAL_SESSION",i)),this._debug("INITIAL_SESSION","callback id",e,"session",i)}catch(i){if(await((r=this.stateChangeEmitters.get(e))===null||r===void 0?void 0:r.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",i),ti(i))return;sa(i)||ws(i)||Xr(i)&&(i.code==="refresh_token_not_found"||i.code==="refresh_token_already_used"||i.code==="session_expired")?console.warn(i):console.error(i)}})}async resetPasswordForEmail(e,t={}){let a=null,r=null,i=null;this.flowType==="pkce"&&([a,r,i]=await this._getCodeChallengeAndMethod(!0));try{return await Z(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:a,code_challenge_method:r,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t.redirectTo,i)})}catch(n){if(await it(this.storage,this.storageKey,i),K(n))return this._returnResult({data:null,error:n});throw n}}async getUserIdentities(){var e;try{const{data:t,error:a}=await this.getUser();if(a)throw a;return this._returnResult({data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null})}catch(t){if(K(t))return this._returnResult({data:null,error:t});throw t}}async linkIdentity(e){return"token"in e?this.linkIdentityIdToken(e):this.linkIdentityOAuth(e)}async linkIdentityOAuth(e){var t;let a=null;try{const{data:r,error:i}=await this._useSession(async n=>{var o,c,u,h,d;const{data:_,error:p}=n;if(p)throw p;const{url:m,flowId:f}=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(o=e.options)===null||o===void 0?void 0:o.redirectTo,scopes:(c=e.options)===null||c===void 0?void 0:c.scopes,queryParams:(u=e.options)===null||u===void 0?void 0:u.queryParams,skipBrowserRedirect:!0});return a=f,await Z(this.fetch,"GET",m,{headers:this.headers,jwt:(d=(h=_.session)===null||h===void 0?void 0:h.access_token)!==null&&d!==void 0?d:void 0})});if(i)throw i;return ze()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(r?.url),this._returnResult({data:{provider:e.provider,url:r?.url,flowId:a},error:null})}catch(r){if(K(r))return this._returnResult({data:{provider:e.provider,url:null,flowId:a},error:r});throw r}}async linkIdentityIdToken(e){return await this._useSession(async t=>{var a;try{const{error:r,data:{session:i}}=t;if(r)throw r;const{options:n,provider:o,token:c,access_token:u,nonce:h}=e,d=await Z(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,jwt:(a=i?.access_token)!==null&&a!==void 0?a:void 0,body:{provider:o,id_token:c,access_token:u,nonce:h,link_identity:!0,gotrue_meta_security:{captcha_token:n?.captchaToken}},xform:tt}),{data:_,error:p}=d;return p?this._returnResult({data:{user:null,session:null},error:p}):!_||!_.session||!_.user?this._returnResult({data:{user:null,session:null},error:new Yt}):(_.session&&(await this._saveSession(_.session),await this._notifyAllSubscribers("USER_UPDATED",_.session)),this._returnResult({data:_,error:p}))}catch(r){if(await it(this.storage,this.storageKey,null),K(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}})}async unlinkIdentity(e){try{return await this._useSession(async t=>{var a,r;const{data:i,error:n}=t;if(n)throw n;return await Z(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(r=(a=i.session)===null||a===void 0?void 0:a.access_token)!==null&&r!==void 0?r:void 0})})}catch(t){if(K(t))return this._returnResult({data:null,error:t});throw t}}async _refreshAccessToken(e){const t="#_refreshAccessToken()";this._debug(t,"begin");try{const a=Date.now();return await Lc(async r=>(r>0&&await Ac(200*Math.pow(2,r-1)),this._debug(t,"refreshing attempt",r),await Z(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:tt})),(r,i)=>{const n=200*Math.pow(2,r);return i&&ws(i)&&Date.now()+n-a<xt})}catch(a){if(this._debug(t,"error",a),K(a))return this._returnResult({data:{session:null,user:null},error:a});throw a}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const{url:a,flowId:r}=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",a),ze()&&!t.skipBrowserRedirect&&window.location.assign(a),{data:{provider:e,url:a,flowId:r},error:null}}async _recoverAndRefresh(){var e,t;const a="#_recoverAndRefresh()";this._debug(a,"begin");try{const r=await Ue(this.storage,this.storageKey);if(r&&this.userStorage){let n=await Ue(this.userStorage,this.storageKey+"-user");!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!n&&(n={user:r.user},await $t(this.userStorage,this.storageKey+"-user",n)),r.user=(e=n?.user)!==null&&e!==void 0?e:Ua()}else if(r&&!r.user&&!r.user){const n=await Ue(this.storage,this.storageKey+"-user");n&&n?.user?(r.user=n.user,await Ve(this.storage,this.storageKey+"-user"),await $t(this.storage,this.storageKey,r)):r.user=Ua()}if(this._debug(a,"session from storage",r),!this._isValidSession(r)){this._debug(a,"session is not valid"),r!==null&&await this._removeSession();return}const i=((t=r.expires_at)!==null&&t!==void 0?t:1/0)*1e3-Date.now()<Da;if(this._debug(a,`session has${i?"":" not"} expired with margin of ${Da}s`),i){if(this.autoRefreshToken&&r.refresh_token){const{error:n}=await this._callRefreshToken(r.refresh_token);n&&(ti(n)?this._debug(a,"refresh discarded by commit guard",n):this._debug(a,"refresh failed",n))}}else if(r.user&&r.user.__isUserNotAvailableProxy===!0)try{const{data:n,error:o}=await this._getUser(r.access_token);!o&&n?.user?(r.user=n.user,await this._saveSession(r),await this._notifyAllSubscribers("SIGNED_IN",r)):this._debug(a,"could not get user data, skipping SIGNED_IN notification")}catch(n){console.error("Error getting user data:",n),this._debug(a,"error getting user data, skipping SIGNED_IN notification",n)}else await this._notifyAllSubscribers("SIGNED_IN",r)}catch(r){this._debug(a,"error",r),ws(r)?console.warn(r):console.error(r);return}finally{this._debug(a,"end")}}async _callRefreshToken(e){var t,a;if(!e)throw new je;if(this.refreshingDeferred)return this.refreshingDeferred.promise;if(this.lastRefreshFailure&&this.lastRefreshFailure.refreshToken===e&&Date.now()<this.lastRefreshFailure.expiresAt)return this._debug("#_callRefreshToken()","returning cached failure (cooldown active)"),this.lastRefreshFailure.result;const r="#_callRefreshToken()";this._debug(r,"begin");try{this.refreshingDeferred=new Ia,this.refreshingDeferred.promise.then(void 0,()=>{});const i=await Ue(this.storage,this.storageKey),{data:n,error:o}=await this._refreshAccessToken(e);if(o)throw o;if(!n.session)throw new je;const c=await Ue(this.storage,this.storageKey);if(i!==null&&(c===null||c.refresh_token!==i.refresh_token)){this._debug(r,"commit guard: storage changed since refresh started, discarding rotated tokens",{startedWith:"present",nowHolds:c?"replaced":"cleared"});const _={data:null,error:new ei};return this.refreshingDeferred.resolve(_),_}const h=this._sessionRemovalEpoch;if(await this._saveSession(n.session),this._sessionRemovalEpoch!==h){this._debug(r,"commit guard (post-save): _removeSession ran during _saveSession, undoing write"),await Ve(this.storage,this.storageKey),this.userStorage&&await Ve(this.userStorage,this.storageKey+"-user");const _={data:null,error:new ei};return this.refreshingDeferred.resolve(_),_}await this._notifyAllSubscribers("TOKEN_REFRESHED",n.session);const d={data:n.session,error:null};return this.lastRefreshFailure=null,this.refreshingDeferred.resolve(d),d}catch(i){if(this._debug(r,"error",i),K(i)){const n={data:null,error:i};if(!ws(i)){const o=await Ue(this.storage,this.storageKey);!!(o?.expires_at&&o.expires_at*1e3>Date.now())?this._debug(r,"proactive refresh failed, access token still valid — preserving session"):await this._removeSession()}return this.lastRefreshFailure={refreshToken:e,result:n,expiresAt:Date.now()+uc},(t=this.refreshingDeferred)===null||t===void 0||t.resolve(n),n}throw(a=this.refreshingDeferred)===null||a===void 0||a.reject(i),i}finally{this.refreshingDeferred=null,this._debug(r,"end")}}async _notifyAllSubscribers(e,t,a=!0){if(this._pendingInitNotifications!==null&&a){this._pendingInitNotifications.push({event:e,session:t,broadcast:a});return}const r=`#_notifyAllSubscribers(${e})`;this._debug(r,"begin",t,`broadcast = ${a}`);try{this.broadcastChannel&&a&&this.broadcastChannel.postMessage({event:e,session:t});const i=[],n=Array.from(this.stateChangeEmitters.values()).map(async o=>{try{await o.callback(e,t)}catch(c){i.push(c)}});if(await Promise.all(n),i.length>0){for(let o=0;o<i.length;o+=1)console.error(i[o]);throw i[0]}}finally{this._debug(r,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0;const t=Object.assign({},e),a=t.user&&t.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!a&&t.user&&await $t(this.userStorage,this.storageKey+"-user",{user:t.user});const r=Object.assign({},t);delete r.user;const i=oi(r);await $t(this.storage,this.storageKey,i)}else{const r=oi(t);await $t(this.storage,this.storageKey,r)}}async _removeSession(){this._sessionRemovalEpoch+=1,this._debug("#_removeSession()"),this.lastRefreshFailure=null,this.suppressGetSessionWarning=!1,await Ve(this.storage,this.storageKey),await Mc(this.storage,this.storageKey),await Ve(this.storage,this.storageKey+"-user"),this.userStorage&&await Ve(this.userStorage,this.storageKey+"-user"),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&ze()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval(()=>this._autoRefreshTokenTick(),xt);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e);const t=setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0);this.autoRefreshTickTimeout=t,t&&typeof t=="object"&&typeof t.unref=="function"?t.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(t)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e);const t=this.autoRefreshTickTimeout;this.autoRefreshTickTimeout=null,t&&clearTimeout(t)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async dispose(){var e;this._removeVisibilityChangedCallback(),await this._stopAutoRefresh(),(e=this.broadcastChannel)===null||e===void 0||e.close(),this.broadcastChannel=null,this.stateChangeEmitters.clear()}async _autoRefreshTokenTick(){if(this._debug("#_autoRefreshTokenTick()","begin"),this.lock!=null){try{await this._acquireLock(0,async()=>{try{const e=Date.now();try{return await this._useSession(async t=>{const{data:{session:a}}=t;if(!a||!a.refresh_token||!a.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const r=Math.floor((a.expires_at*1e3-e)/xt);this._debug("#_autoRefreshTokenTick()",`access token expires in ${r} ticks, a tick lasts ${xt}ms, refresh threshold is ${Ts} ticks`),r<=Ts&&await this._callRefreshToken(a.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e instanceof Xc)this._debug("auto refresh token tick lock not available");else throw e}return}if(this.refreshingDeferred!==null){this._debug("#_autoRefreshTokenTick()","refresh already in flight, skipping");return}try{const e=Date.now();try{await this._useSession(async t=>{const{data:{session:a}}=t;if(!a||!a.refresh_token||!a.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const r=Math.floor((a.expires_at*1e3-e)/xt);this._debug("#_autoRefreshTokenTick()",`access token expires in ${r} ticks, a tick lasts ${xt}ms, refresh threshold is ${Ts} ticks`),r<=Ts&&await this._callRefreshToken(a.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!ze()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>{try{await this._onVisibilityChanged(!1)}catch(e){this._debug("#visibilityChangedCallback","error",e)}},window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;if(this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"){if(this.autoRefreshToken&&this._startAutoRefresh(),!e)if(await this.initializePromise,this.lock!=null)await this._acquireLock(this.lockAcquireTimeout,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()});else{if(document.visibilityState!=="visible"){this._debug(t,"visibilityState is no longer visible, skipping recovery");return}await this._recoverAndRefresh()}}else document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,a){let r=a?.redirectTo,i=null,n=null,o=null;this.flowType==="pkce"&&([i,n,o]=await this._getCodeChallengeAndMethod(),r=this._maybeAppendFlowIdToRedirect(r,o));const c=[`provider=${encodeURIComponent(t)}`];if(r&&c.push(`redirect_to=${encodeURIComponent(r)}`),a?.scopes&&c.push(`scopes=${encodeURIComponent(a.scopes)}`),i!=null&&n!=null){const u=new URLSearchParams({code_challenge:`${encodeURIComponent(i)}`,code_challenge_method:`${encodeURIComponent(n)}`});c.push(u.toString())}if(a?.queryParams){const u=new URLSearchParams(a.queryParams);c.push(u.toString())}return a?.skipBrowserRedirect&&c.push(`skip_http_redirect=${a.skipBrowserRedirect}`),{url:`${e}?${c.join("&")}`,flowId:o}}_maybeAppendFlowIdToRedirect(e,t){return!e||!t||!this.experimental.appendPkceFlowIdToRedirects?e??void 0:Nc(e,t)}async _getCodeChallengeAndMethod(e=!1){return zc(this.storage,this.storageKey,e,t=>this._debug("#_getCodeChallengeAndMethod()","evicted oldest pending PKCE verifier slot",t))}async _unenroll(e){try{return await this._useSession(async t=>{var a;const{data:r,error:i}=t;return i?this._returnResult({data:null,error:i}):await Z(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(a=r?.session)===null||a===void 0?void 0:a.access_token})})}catch(t){if(K(t))return this._returnResult({data:null,error:t});throw t}}async _enroll(e){try{return await this._useSession(async t=>{var a,r;const{data:i,error:n}=t;if(n)return this._returnResult({data:null,error:n});const o=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:e.factorType==="totp"?{issuer:e.issuer}:{}),{data:c,error:u}=await Z(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:(a=i?.session)===null||a===void 0?void 0:a.access_token});return u?this._returnResult({data:null,error:u}):(e.factorType==="totp"&&c.type==="totp"&&(!((r=c?.totp)===null||r===void 0)&&r.qr_code)&&(c.totp.qr_code=`data:image/svg+xml;utf-8,${c.totp.qr_code}`),this._returnResult({data:c,error:null}))})}catch(t){if(K(t))return this._returnResult({data:null,error:t});throw t}}async _verify(e){const t=async()=>{try{return await this._useSession(async a=>{var r;const{data:i,error:n}=a;if(n)return this._returnResult({data:null,error:n});const o=Object.assign({challenge_id:e.challengeId},"webauthn"in e?{webauthn:Object.assign(Object.assign({},e.webauthn),{credential_response:e.webauthn.type==="create"?mi(e.webauthn.credential_response):fi(e.webauthn.credential_response)})}:{code:e.code}),{data:c,error:u}=await Z(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:o,headers:this.headers,jwt:(r=i?.session)===null||r===void 0?void 0:r.access_token});return u?this._returnResult({data:null,error:u}):(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+c.expires_in},c)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",c),this._returnResult({data:c,error:u}))})}catch(a){if(K(a))return this._returnResult({data:null,error:a});throw a}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challenge(e){const t=async()=>{try{return await this._useSession(async a=>{var r;const{data:i,error:n}=a;if(n)return this._returnResult({data:null,error:n});const o=await Z(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:e,headers:this.headers,jwt:(r=i?.session)===null||r===void 0?void 0:r.access_token});if(o.error)return o;const{data:c}=o;if(c.type!=="webauthn")return{data:c,error:null};switch(c.webauthn.type){case"create":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:pi(c.webauthn.credential_options.publicKey)})})}),error:null};case"request":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:_i(c.webauthn.credential_options.publicKey)})})}),error:null}}})}catch(a){if(K(a))return this._returnResult({data:null,error:a});throw a}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challengeAndVerify(e){const{data:t,error:a}=await this._challenge({factorId:e.factorId});return a?this._returnResult({data:null,error:a}):await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){var e;const{data:{user:t},error:a}=await this.getUser();if(a)return{data:null,error:a};const r={all:[],phone:[],totp:[],webauthn:[],recovery_code:[]};for(const i of(e=t?.factors)!==null&&e!==void 0?e:[])r.all.push(i),i.status==="verified"&&i.factor_type in r&&Array.isArray(r[i.factor_type])&&r[i.factor_type].push(i);return{data:r,error:null}}async _getAuthenticatorAssuranceLevel(e){var t,a,r,i;if(e)try{const{payload:p}=ia(e);let m=null;p.aal&&(m=p.aal);let f=m;const{data:{user:y},error:v}=await this.getUser(e);if(v)return this._returnResult({data:null,error:v});((a=(t=y?.factors)===null||t===void 0?void 0:t.filter(x=>x.status==="verified"))!==null&&a!==void 0?a:[]).length>0&&(f="aal2");const b=p.amr||[];return{data:{currentLevel:m,nextLevel:f,currentAuthenticationMethods:b},error:null}}catch(p){if(K(p))return this._returnResult({data:null,error:p});throw p}const{data:{session:n},error:o}=await this.getSession();if(o)return this._returnResult({data:null,error:o});if(!n)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const{payload:c}=ia(n.access_token);let u=null;c.aal&&(u=c.aal);let h=u;((i=(r=n.user.factors)===null||r===void 0?void 0:r.filter(p=>p.status==="verified"))!==null&&i!==void 0?i:[]).length>0&&(h="aal2");const _=c.amr||[];return{data:{currentLevel:u,nextLevel:h,currentAuthenticationMethods:_},error:null}}async _getRecoveryCodesStatus(){ks(this.experimental);try{return await this._useSession(async e=>{var t;const{data:a,error:r}=e;if(r)return this._returnResult({data:null,error:r});const{data:i,error:n}=await Z(this.fetch,"GET",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=a?.session)===null||t===void 0?void 0:t.access_token});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})})}catch(e){if(K(e))return this._returnResult({data:null,error:e});throw e}}async _generateRecoveryCodes(e){ks(this.experimental);try{return await this._useSession(async t=>{var a;const{data:r,error:i}=t;if(i)return this._returnResult({data:null,error:i});const{data:n,error:o}=await Z(this.fetch,"POST",`${this.url}/factors/recovery-codes`,{body:e?.friendlyName?{friendly_name:e.friendlyName}:void 0,headers:this.headers,jwt:(a=r?.session)===null||a===void 0?void 0:a.access_token});return o?this._returnResult({data:null,error:o}):this._returnResult({data:n,error:null})})}catch(t){if(K(t))return this._returnResult({data:null,error:t});throw t}}async _verifyRecoveryCode(e){ks(this.experimental);const t=async()=>{try{return await this._useSession(async a=>{var r;const{data:i,error:n}=a;if(n)return this._returnResult({data:null,error:n});const{data:o,error:c}=await Z(this.fetch,"POST",`${this.url}/factors/recovery-codes/verify`,{body:{code:e.code},headers:this.headers,jwt:(r=i?.session)===null||r===void 0?void 0:r.access_token});if(c)return this._returnResult({data:null,error:c});const u=Object.assign({expires_at:jn(o.expires_in)},o);return await this._saveSession(u),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",u),this._returnResult({data:o,error:null})})}catch(a){if(K(a))return this._returnResult({data:null,error:a});throw a}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _regenerateRecoveryCodes(){ks(this.experimental);try{return await this._useSession(async e=>{var t;const{data:a,error:r}=e;if(r)return this._returnResult({data:null,error:r});const{data:i,error:n}=await Z(this.fetch,"POST",`${this.url}/factors/recovery-codes/regenerate`,{headers:this.headers,jwt:(t=a?.session)===null||t===void 0?void 0:t.access_token});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})})}catch(e){if(K(e))return this._returnResult({data:null,error:e});throw e}}async _unenrollRecoveryCodes(){ks(this.experimental);try{return await this._useSession(async e=>{var t;const{data:a,error:r}=e;if(r)return this._returnResult({data:null,error:r});const{data:i,error:n}=await Z(this.fetch,"DELETE",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=a?.session)===null||t===void 0?void 0:t.access_token});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})})}catch(e){if(K(e))return this._returnResult({data:null,error:e});throw e}}async _getAuthorizationDetails(e){try{return await this._useSession(async t=>{const{data:{session:a},error:r}=t;return r?this._returnResult({data:null,error:r}):a?await Z(this.fetch,"GET",`${this.url}/oauth/authorizations/${e}`,{headers:this.headers,jwt:a.access_token,xform:i=>({data:i,error:null})}):this._returnResult({data:null,error:new je})})}catch(t){if(K(t))return this._returnResult({data:null,error:t});throw t}}async _approveAuthorization(e,t){try{return await this._useSession(async a=>{const{data:{session:r},error:i}=a;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new je});const n=await Z(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:r.access_token,body:{action:"approve"},xform:o=>({data:o,error:null})});return n.data&&n.data.redirect_url&&ze()&&!t?.skipBrowserRedirect&&window.location.assign(n.data.redirect_url),n})}catch(a){if(K(a))return this._returnResult({data:null,error:a});throw a}}async _denyAuthorization(e,t){try{return await this._useSession(async a=>{const{data:{session:r},error:i}=a;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new je});const n=await Z(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:r.access_token,body:{action:"deny"},xform:o=>({data:o,error:null})});return n.data&&n.data.redirect_url&&ze()&&!t?.skipBrowserRedirect&&window.location.assign(n.data.redirect_url),n})}catch(a){if(K(a))return this._returnResult({data:null,error:a});throw a}}async _listOAuthGrants(){try{return await this._useSession(async e=>{const{data:{session:t},error:a}=e;return a?this._returnResult({data:null,error:a}):t?await Z(this.fetch,"GET",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:t.access_token,xform:r=>({data:r,error:null})}):this._returnResult({data:null,error:new je})})}catch(e){if(K(e))return this._returnResult({data:null,error:e});throw e}}async _revokeOAuthGrant(e){try{return await this._useSession(async t=>{const{data:{session:a},error:r}=t;return r?this._returnResult({data:null,error:r}):a?(await Z(this.fetch,"DELETE",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:a.access_token,query:{client_id:e.clientId},noResolveJson:!0}),{data:{},error:null}):this._returnResult({data:null,error:new je})})}catch(t){if(K(t))return this._returnResult({data:null,error:t});throw t}}async fetchJwk(e,t={keys:[]}){let a=t.keys.find(o=>o.kid===e);if(a)return a;const r=Date.now();if(a=this.jwks.keys.find(o=>o.kid===e),a&&this.jwks_cached_at+gc>r)return a;const{data:i,error:n}=await Z(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(n)throw n;return!i.keys||i.keys.length===0||(this.jwks=i,this.jwks_cached_at=r,a=i.keys.find(o=>o.kid===e),!a)?null:a}async getClaims(e,t={}){try{let a=e;if(!a){const{data:p,error:m}=await this.getSession();if(m||!p.session)return this._returnResult({data:null,error:m});a=p.session.access_token}const{header:r,payload:i,signature:n,raw:{header:o,payload:c}}=ia(a);if(!t?.allowExpired)try{Bc(i.exp)}catch(p){throw new $a(p instanceof Error?p.message:"JWT validation failed")}const u=!r.alg||r.alg.startsWith("HS")||!r.kid||!("crypto"in globalThis&&"subtle"in globalThis.crypto)?null:await this.fetchJwk(r.kid,t?.keys?{keys:t.keys}:t?.jwks);if(!u){const{error:p}=await this.getUser(a);if(p)throw p;return{data:{claims:i,header:r,signature:n},error:null}}const h=Fc(r.alg),d=await crypto.subtle.importKey("jwk",u,h,!0,["verify"]);if(!await crypto.subtle.verify(h,d,n,Sc(`${o}.${c}`)))throw new $a("Invalid JWT signature");return{data:{claims:i,header:r,signature:n},error:null}}catch(a){if(K(a))return this._returnResult({data:null,error:a});throw a}}async signInWithPasskey(e){var t,a,r,i;try{if(!Ta())return this._returnResult({data:null,error:new ot("Browser does not support WebAuthn",null)});const{data:n,error:o}=await this._startPasskeyAuthentication({options:{captchaToken:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}});if(o||!n)return this._returnResult({data:null,error:o});const c=_i(n.options),u=(r=(a=e?.options)===null||a===void 0?void 0:a.signal)!==null&&r!==void 0?r:lr.createNewAbortSignal(),{data:h,error:d}=await Fn({publicKey:c,signal:u,mediation:(i=e?.options)===null||i===void 0?void 0:i.mediation});if(d||!h)return this._returnResult({data:null,error:d??new ot("WebAuthn ceremony failed",null)});const _=fi(h);return this._verifyPasskeyAuthentication({challengeId:n.challenge_id,credential:_})}catch(n){if(K(n))return this._returnResult({data:null,error:n});throw n}}async registerPasskey(e){var t,a;try{if(!Ta())return this._returnResult({data:null,error:new ot("Browser does not support WebAuthn",null)});const{data:r,error:i}=await this._startPasskeyRegistration();if(i||!r)return this._returnResult({data:null,error:i});const n=pi(r.options),o=(a=(t=e?.options)===null||t===void 0?void 0:t.signal)!==null&&a!==void 0?a:lr.createNewAbortSignal(),{data:c,error:u}=await Bn({publicKey:n,signal:o});if(u||!c)return this._returnResult({data:null,error:u??new ot("WebAuthn ceremony failed",null)});const h=mi(c);return this._verifyPasskeyRegistration({challengeId:r.challenge_id,credential:h})}catch(r){if(K(r))return this._returnResult({data:null,error:r});throw r}}async _startPasskeyRegistration(){try{return await this._useSession(async e=>{const{data:{session:t},error:a}=e;if(a)return this._returnResult({data:null,error:a});if(!t)return this._returnResult({data:null,error:new je});const{data:r,error:i}=await Z(this.fetch,"POST",`${this.url}/passkeys/registration/options`,{headers:this.headers,jwt:t.access_token,body:{}});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})})}catch(e){if(K(e))return this._returnResult({data:null,error:e});throw e}}async _verifyPasskeyRegistration(e){try{return await this._useSession(async t=>{const{data:{session:a},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!a)return this._returnResult({data:null,error:new je});const{data:i,error:n}=await Z(this.fetch,"POST",`${this.url}/passkeys/registration/verify`,{headers:this.headers,jwt:a.access_token,body:{challenge_id:e.challengeId,credential:e.credential}});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})})}catch(t){if(K(t))return this._returnResult({data:null,error:t});throw t}}async _startPasskeyAuthentication(e){var t;try{const{data:a,error:r}=await Z(this.fetch,"POST",`${this.url}/passkeys/authentication/options`,{headers:this.headers,body:{gotrue_meta_security:{captcha_token:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}}});return r?this._returnResult({data:null,error:r}):this._returnResult({data:a,error:null})}catch(a){if(K(a))return this._returnResult({data:null,error:a});throw a}}async _verifyPasskeyAuthentication(e){try{const{data:t,error:a}=await Z(this.fetch,"POST",`${this.url}/passkeys/authentication/verify`,{headers:this.headers,body:{challenge_id:e.challengeId,credential:e.credential},xform:tt});return a?this._returnResult({data:null,error:a}):(t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers("SIGNED_IN",t.session)),this._returnResult({data:t,error:null}))}catch(t){if(K(t))return this._returnResult({data:null,error:t});throw t}}async _listPasskeys(){try{return await this._useSession(async e=>{const{data:{session:t},error:a}=e;if(a)return this._returnResult({data:null,error:a});if(!t)return this._returnResult({data:null,error:new je});const{data:r,error:i}=await Z(this.fetch,"GET",`${this.url}/passkeys`,{headers:this.headers,jwt:t.access_token,xform:n=>({data:n,error:null})});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})})}catch(e){if(K(e))return this._returnResult({data:null,error:e});throw e}}async _updatePasskey(e){try{return await this._useSession(async t=>{const{data:{session:a},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!a)return this._returnResult({data:null,error:new je});const{data:i,error:n}=await Z(this.fetch,"PATCH",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:a.access_token,body:{friendly_name:e.friendlyName}});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})})}catch(t){if(K(t))return this._returnResult({data:null,error:t});throw t}}async _deletePasskey(e){try{return await this._useSession(async t=>{const{data:{session:a},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!a)return this._returnResult({data:null,error:new je});const{error:i}=await Z(this.fetch,"DELETE",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:a.access_token,noResolveJson:!0});return i?this._returnResult({data:null,error:i}):this._returnResult({data:null,error:null})})}catch(t){if(K(t))return this._returnResult({data:null,error:t});throw t}}}Ds.nextInstanceID={};const hd=Ds,pd="2.120.0";function Us(s){"@babel/helpers - typeof";return Us=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Us(s)}function _d(s,e){if(Us(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var a=t.call(s,e);if(Us(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function md(s){var e=_d(s,"string");return Us(e)=="symbol"?e:e+""}function fd(s,e,t){return(e=md(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function vi(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(s);e&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(s,r).enumerable})),t.push.apply(t,a)}return t}function $e(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?vi(Object(t),!0).forEach(function(a){fd(s,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):vi(Object(t)).forEach(function(a){Object.defineProperty(s,a,Object.getOwnPropertyDescriptor(t,a))})}return s}function as(s){return typeof s=="string"&&s.length>0?s:void 0}function gd(s){return typeof s.EdgeRuntime=="object"&&s.EdgeRuntime!==null?{platform:"edge-runtime",platformVersion:as(s.SUPABASE_VERSION)}:typeof s.Netlify<"u"?{platform:"netlify-edge"}:{}}function vd(s){var e;const t=s==null||(e=s.match(/\bElectron\/([\w.-]+)/))===null||e===void 0?void 0:e[1];return t?{framework:"electron",frameworkVersion:t}:{}}function bd(s=globalThis){var e,t,a,r,i;const n=as((e=s.navigator)===null||e===void 0?void 0:e.userAgent);if(n==="Cloudflare-Workers")return{platform:"cloudflare-workers"};if(typeof s.Deno<"u"){var o;return $e($e({},gd(s)),{},{runtime:"deno",runtimeVersion:as((o=s.Deno.version)===null||o===void 0?void 0:o.deno)})}if(typeof s.Bun<"u")return{runtime:"bun",runtimeVersion:as(s.Bun.version)};if(typeof s.EdgeRuntime=="string")return{platform:"vercel-edge-runtime"};if(((t=s.navigator)===null||t===void 0?void 0:t.product)==="ReactNative")return{framework:"react-native"};if(typeof s.document<"u"||typeof s.WorkerGlobalScope<"u")return $e({platform:"browser"},vd(n));const c=(a=s.process)===null||a===void 0?void 0:a.versions,u=as(c?.electron);return $e({runtime:"node",runtimeVersion:(r=as((i=s.process)===null||i===void 0?void 0:i.version))===null||r===void 0?void 0:r.replace(/^v/,"")},u?{framework:"electron",frameworkVersion:u}:{})}function yd(s){return[["platform",s.platform],["platform-version",s.platformVersion],["runtime",s.runtime],["runtime-version",s.runtimeVersion],["framework",s.framework],["framework-version",s.frameworkVersion]].filter(([,e])=>e).map(([e,t])=>`${e}=${t}`)}const xr="X-Client-Info",wd={[xr]:[`supabase-js/${pd}`,...yd(bd())].join("; ")},kd={headers:wd},xd={schema:"public"},$d={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},Sd={},Ed={enabled:!1,respectSamplingDecision:!0};function Td(s){if(!s||typeof s!="string")return null;const e=s.split("-");if(e.length!==4)return null;const[t,a,r,i]=e;if(t.length!==2||a.length!==32||r.length!==16||i.length!==2)return null;const n=/^[0-9a-f]+$/i;return!n.test(t)||!n.test(a)||!n.test(r)||!n.test(i)||a==="00000000000000000000000000000000"||r==="0000000000000000"?null:{version:t,traceId:a,parentId:r,traceFlags:i,isSampled:(parseInt(i,16)&1)===1}}function Ad(s,e){if(!s||!e||e.length===0)return!1;let t;if(s instanceof URL)t=s;else try{t=new URL(s)}catch{return!1}for(const a of e)try{if(typeof a=="string"){if(Ld(t.hostname,a))return!0}else if(a instanceof RegExp){if(a.test(t.hostname))return!0}else if(typeof a=="function"&&a(t))return!0}catch{continue}return!1}function Ld(s,e){if(e===s)return!0;if(e.startsWith("*.")){const t=e.slice(2);if(s.endsWith(t)&&(s===t||s.endsWith("."+t)))return!0}return!1}function Rd(s){const e=[];try{const t=new URL(s);e.push(t.hostname)}catch{}return e.push("*.supabase.co","*.supabase.in"),e.push("localhost","127.0.0.1","[::1]"),e}const Hn=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),qd=()=>Headers,Wn=s=>s.startsWith("sb_publishable_")||s.startsWith("sb_secret_"),Cd="sb_temp_",bi=new Set,Id=s=>{var e,t;if(!s.startsWith("sb_")||Wn(s)||s.startsWith(Cd))return;const a=(e=(t=s.match(/^sb_[a-zA-Z0-9]+_/))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:"unknown";bi.has(a)||(bi.add(a),console.warn("@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type."))},Fa=(s,e,t,a,r,i)=>{const n=Hn(a),o=qd(),c=r?.enabled===!0,u=r?.respectSamplingDecision!==!1,h=c?Rd(e):null,d=!(i?.omitApiKeyAsBearer&&Wn(s));return async(_,p)=>{const m=await t();let f=new o(p?.headers);if(f.has("apikey")||f.set("apikey",s),!f.has("Authorization")){const y=m??(d?s:null);y&&f.set("Authorization",`Bearer ${y}`)}if(h){const y=Od(_,h,u);y&&(y.traceparent&&!f.has("traceparent")&&f.set("traceparent",y.traceparent),y.tracestate&&!f.has("tracestate")&&f.set("tracestate",y.tracestate),y.baggage&&!f.has("baggage")&&f.set("baggage",y.baggage))}return n(_,$e($e({},p),{},{headers:f}))}};let yi=!1,wi=!1;function Od(s,e,t){const a=Lo();if(!a)return yi||(yi=!0,console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")),null;if(!Ad(typeof s=="string"||s instanceof URL?s:s.url,e))return null;const r=a();if(!r||!r.traceparent){var i;if(!(r==null||(i=r.carrierKeys)===null||i===void 0)&&i.length&&!wi){wi=!0;const n=r.carrierKeys.includes("sentry-trace")?" Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it.":" Configure your tracing SDK to emit W3C trace context on outgoing requests.";console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${r.carrierKeys.join(", ")}] and no W3C traceparent header, so trace headers will not be attached.`+n)}return null}if(t){const n=Td(r.traceparent);if(n&&!n.isSampled)return{traceparent:r.traceparent}}return r}function ki(s){return typeof s=="boolean"?{enabled:s}:s}function Pd(s){return s.endsWith("/")?s:s+"/"}let xi=!1;function jd(s){xi||typeof s!="object"||s===null||!("schema"in s)||s.schema===void 0||(xi=!0,console.warn(`@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`))}const Ha=s=>s.toLowerCase()===xr.toLowerCase(),Md=new Set(["platform","platform-version","platform-architecture","runtime","runtime-version","framework","framework-version","features"]);function Nd(s){return s.replace(/[^\x20-\x7e]|[;%]/gu,e=>Array.from(new TextEncoder().encode(e),t=>"%"+t.toString(16).toUpperCase().padStart(2,"0")).join(""))}function zd(s){const e=new Set;for(const t of s.split(";").slice(1)){const a=t.split("=")[0].trim().toLowerCase();a&&e.add(a)}return e}function Dd(s,e,t){var a,r;const i=Object.entries(t);if(i.length===0)return s;const n=Object.keys(e??{}).reverse().find(Ha),o=Object.keys(s).reverse().find(Ha);let c=String((a=(r=n!==void 0?e?.[n]:void 0)!==null&&r!==void 0?r:o!==void 0?s[o]:void 0)!==null&&a!==void 0?a:"");const u=zd(c);for(const[d,_]of i){if(!/^[A-Za-z0-9_-]+$/.test(d))throw new Error(`Invalid global.clientInfo key "${d}": expected only letters, numbers, underscores or hyphens.`);if(Md.has(d.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${d}": this parameter is reserved by the SDK.`);if(u.has(d.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${d}": the X-Client-Info header already has this parameter.`);if(typeof _!="string"||_.trim()==="")throw new Error(`Invalid global.clientInfo value for "${d}": must be a non-empty string.`);u.add(d.toLowerCase()),c+=`; ${d}=${Nd(_.trim())}`}const h={};for(const[d,_]of Object.entries(s))Ha(d)||(h[d]=_);return h[xr]=c,h}function Ud(s,e){var t,a,r,i,n,o,c;const{db:u,auth:h,realtime:d,global:_}=s,{db:p,auth:m,realtime:f,global:y}=e,v=ki(s.tracePropagation),k=ki(e.tracePropagation),b={db:$e($e({},p),u),auth:$e($e({},m),h),realtime:$e($e({},f),d),storage:{},global:$e($e($e({},y),_),{},{headers:Dd($e($e({},(t=y?.headers)!==null&&t!==void 0?t:{}),(a=_?.headers)!==null&&a!==void 0?a:{}),_?.headers,(r=_?.clientInfo)!==null&&r!==void 0?r:{})}),tracePropagation:{enabled:(i=(n=v?.enabled)!==null&&n!==void 0?n:k?.enabled)!==null&&i!==void 0?i:!1,respectSamplingDecision:(o=(c=v?.respectSamplingDecision)!==null&&c!==void 0?c:k?.respectSamplingDecision)!==null&&o!==void 0?o:!0},accessToken:async()=>""};return s.accessToken?b.accessToken=s.accessToken:delete b.accessToken,b}function Bd(s){const e=s?.trim();if(!e)throw new Error("supabaseUrl is required.");if(!e.match(/^https?:\/\//i))throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");try{return new URL(Pd(e))}catch{throw Error("Invalid supabaseUrl: Provided URL is malformed.")}}var Fd=class extends hd{constructor(s){super(s)}},Hd=class{constructor(s,e,t){var a,r;this.supabaseUrl=s,this.supabaseKey=e;const i=Bd(s);if(!e)throw new Error("supabaseKey is required.");Id(e),jd(t),this.realtimeUrl=new URL("realtime/v1",i),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace("http","ws"),this.authUrl=new URL("auth/v1",i),this.storageUrl=new URL("storage/v1",i),this.functionsUrl=new URL("functions/v1",i);const n=`sb-${i.hostname.split(".")[0]}-auth-token`,o={db:xd,realtime:Sd,auth:$e($e({},$d),{},{storageKey:n}),global:kd,tracePropagation:Ed},c=Ud(t??{},o);if(this.settings=c,this.storageKey=(a=c.auth.storageKey)!==null&&a!==void 0?a:"",this.headers=(r=c.global.headers)!==null&&r!==void 0?r:{},c.accessToken)this.accessToken=c.accessToken,this.auth=new Proxy({},{get:(h,d)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(d)} is not possible`)}});else{var u;this.auth=this._initSupabaseAuthClient((u=c.auth)!==null&&u!==void 0?u:{},this.headers,c.global.fetch)}this.fetch=Fa(e,s,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation),this.functionsFetch=Fa(e,s,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation,{omitApiKeyAsBearer:!0}),this.realtime=this._initRealtimeClient($e({headers:this.headers,accessToken:this._getAccessToken.bind(this),fetch:this.fetch},c.realtime)),this.accessToken&&Promise.resolve(this.accessToken()).then(h=>this.realtime.setAuth(h)).catch(h=>console.warn("Failed to set initial Realtime auth token:",h)),this.rest=new Ho(new URL("rest/v1",i).href,{headers:this.headers,schema:c.db.schema,fetch:Hn(c.global.fetch),wrapFetch:h=>Fa(e,s,this._getSessionToken.bind(this),h,c.tracePropagation),timeout:c.db.timeout,urlLengthLimit:c.db.urlLengthLimit,retry:c.db.retry}),this.storage=new dc(this.storageUrl.href,this.headers,this.fetch,t?.storage),c.accessToken||this._listenForAuthEvents()}get functions(){return new Io(this.functionsUrl.href,{headers:this.headers,customFetch:this.functionsFetch})}from(s,e){return this.rest.from(s,e)}schema(s){return this.rest.schema(s)}getOpenApiSpec(){return this.rest.getOpenApiSpec()}rpc(s,e={},t={head:!1,get:!1,count:void 0}){return this.rest.rpc(s,e,t)}channel(s,e={config:{}}){return this.realtime.channel(s,e)}getChannels(){return this.realtime.getChannels()}removeChannel(s){return this.realtime.removeChannel(s)}removeAllChannels(){return this.realtime.removeAllChannels()}async _getSessionToken(){var s=this,e,t;if(s.accessToken)return await s.accessToken();const{data:a}=await s.auth.getSession();return(e=(t=a.session)===null||t===void 0?void 0:t.access_token)!==null&&e!==void 0?e:null}async _getAccessToken(){var s=this,e;return(e=await s._getSessionToken())!==null&&e!==void 0?e:s.supabaseKey}_initSupabaseAuthClient({autoRefreshToken:s,persistSession:e,detectSessionInUrl:t,storage:a,userStorage:r,storageKey:i,flowType:n,lock:o,debug:c,throwOnError:u,experimental:h,lockAcquireTimeout:d,skipAutoInitialize:_},p,m){const f={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new Fd({url:this.authUrl.href,headers:$e($e({},f),p),storageKey:i,autoRefreshToken:s,persistSession:e,detectSessionInUrl:t,storage:a,userStorage:r,flowType:n,lock:o,debug:c,throwOnError:u,experimental:h,fetch:m,lockAcquireTimeout:d,skipAutoInitialize:_,hasCustomAuthorizationHeader:Object.keys(this.headers).some(y=>y.toLowerCase()==="authorization")})}_initRealtimeClient(s){return new Il(this.realtimeUrl.href,$e($e({},s),{},{params:$e($e({},{apikey:this.supabaseKey}),s?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((s,e)=>{this._handleTokenChanged(s,"CLIENT",e?.access_token)})}_handleTokenChanged(s,e,t){(s==="TOKEN_REFRESHED"||s==="SIGNED_IN"||s==="INITIAL_SESSION")&&this.changedAccessToken!==t?(this.changedAccessToken=t,this.realtime.setAuth(t)):s==="SIGNED_OUT"&&(this.realtime.setAuth(),e=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}};const Wd=(s,e,t)=>new Hd(s,e,t);function Gd(){if(typeof window<"u"||globalThis.Deno!==void 0)return!1;const s=globalThis.process;if(!s)return!1;const e=s.version;if(e==null)return!1;const t=e.match(/^v(\d+)\./);return t?parseInt(t[1],10)<=20:!1}Gd()&&console.warn("⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715");const Kd="https://wrfqqbksykeqsmexlreu.supabase.co",Vd="sb_publishable_Qdvvyhek-iHoazDX_Li70w_KSagT6gN",w=Wd(Kd,Vd,{auth:{flowType:"pkce",persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0}}),Jd="arabic_room_cache_v1",ps="lessons";function Gn(){return new Promise((s,e)=>{const t=indexedDB.open(Jd,1);t.onupgradeneeded=()=>{const a=t.result;a.objectStoreNames.contains(ps)||a.createObjectStore(ps,{keyPath:"key"})},t.onsuccess=()=>s(t.result),t.onerror=()=>e(t.error)})}async function Yd(s,e,t="ru"){try{const a=await Gn();return await new Promise(r=>{const n=a.transaction(ps,"readonly").objectStore(ps).get(`lesson:v6:${s}:${t}`);n.onsuccess=()=>{const o=n.result;r(o&&o.version===e?o.bundle:null)},n.onerror=()=>r(null)})}catch{return null}}async function Qd(s,e="ru"){try{const t=await Gn();await new Promise(a=>{const r=t.transaction(ps,"readwrite"),i={key:`lesson:v6:${s.lesson.id}:${e}`,version:s.lesson.content_version,savedAt:Date.now(),bundle:s};r.objectStore(ps).put(i),r.oncomplete=()=>a(),r.onerror=()=>a()})}catch{}}const Kn="arabic_room_lesson_progress_v1";function Oa(){try{const s=localStorage.getItem(Kn);return s?JSON.parse(s):{}}catch{return{}}}function Vn(s){const e=new Map;for(const t of s)t.text&&e.set(`${t.entity_type}:${t.entity_id}:${t.field}`,t.text);return(t,a,r="text")=>e.get(`${t}:${String(a)}:${r}`)??null}async function $r(s="ru"){const[e,t,a,r,i,n,o]=await Promise.all([w.from("levels").select("*").order("sort").order("number"),w.from("modules").select("*").order("sort").order("number"),w.from("chapters").select("*").order("sort").order("number"),w.from("lessons").select("*").order("sort").order("number"),w.from("characters").select("*").order("id"),w.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),s!=="ru"?w.from("translations").select("entity_type, entity_id, field, text").eq("lang",s).eq("status","published").in("entity_type",["level","module","chapter","lesson"]):Promise.resolve({data:null})]);if(e.error)throw e.error;let c=(e.data??[]).filter(v=>v.status==="published");const u=new Set(c.map(v=>v.id));let h=(t.data??[]).filter(v=>v.status==="published"&&u.has(v.level_id));const d=new Set(h.map(v=>v.id));let _=(a.data??[]).filter(v=>v.status==="published"&&d.has(v.module_id));const p=new Set(_.map(v=>v.id));let m=(r.data??[]).filter(v=>v.status==="published"&&p.has(v.chapter_id));if(s!=="ru"&&o.data?.length){const v=Vn(o.data);c=c.map(k=>({...k,title:v("level",k.id,"title")??v("level",k.id,"text")??k.title,description:v("level",k.id,"description")??k.description})),h=h.map(k=>({...k,title:v("module",k.id,"title")??v("module",k.id,"text")??k.title,description:v("module",k.id,"description")??k.description})),_=_.map(k=>({...k,title:v("chapter",k.id,"title")??v("chapter",k.id,"text")??k.title,theme:v("chapter",k.id,"theme")??k.theme})),m=m.map(k=>({...k,title:v("lesson",k.id,"title")??v("lesson",k.id,"text")??k.title,summary:v("lesson",k.id,"summary")??k.summary}))}const f=new Set(m.map(v=>v.id)),y=(n.data??[]).filter(v=>f.has(v.lesson_id));return{levels:c,modules:h,chapters:_,lessons:m,characters:i.data??[],lessonWordLinks:y}}async function Sr(s,e=!1,t="ru"){if(!e){const A=await Yd(s.id,s.content_version,t);if(A)return A}const[a,r,i,n,o,c]=await Promise.all([w.from("lesson_sections").select("*").eq("lesson_id",s.id).order("sort"),w.from("dialog_lines").select("*").eq("lesson_id",s.id).order("sort"),w.from("lesson_words").select("is_new, context_note, sort, words(*)").eq("lesson_id",s.id).order("sort"),w.from("grammar_blocks").select("*").eq("lesson_id",s.id).order("sort"),w.from("exercises").select("*").eq("lesson_id",s.id).order("sort"),w.from("content_source_links").select("source_id, islamic_sources(*)").eq("lesson_id",s.id)]),u=i.data??[],h=u.map(A=>A.words?.id).filter(A=>typeof A=="number");let d=new Map;if(h.length>0){const A=await w.from("word_examples").select("*").in("word_id",h).order("sort");for(const L of A.data??[]){const P=d.get(L.word_id)??[];P.push(L),d.set(L.word_id,P)}}const _=u.filter(A=>A.words!==null).map(A=>({...A.words,is_new:A.is_new,context_note:A.context_note,examples:d.get(A.words.id)??[]})),p=c.data??[],m=new Map;for(const A of p)A.islamic_sources&&m.set(A.islamic_sources.id,A.islamic_sources);let f=a.data??[],y=r.data??[],v=n.data??[],k=o.data??[],b=[...m.values()],x=_;if(t!=="ru"){const A=new Set;f.forEach(q=>A.add(String(q.id))),y.forEach(q=>A.add(String(q.id))),x.forEach(q=>{A.add(String(q.id)),q.examples.forEach(O=>A.add(String(O.id)))}),v.forEach(q=>A.add(String(q.id))),k.forEach(q=>A.add(String(q.id))),b.forEach(q=>A.add(String(q.id)));const L=[...A],{data:P}=L.length>0?await w.from("translations").select("entity_type, entity_id, field, text").eq("lang",t).eq("status","published").in("entity_id",L).in("entity_type",["section","dialog_line","word","word_example","grammar_block","exercise","islamic_source"]):{data:null};if(P?.length){const q=Vn(P);f=f.map(O=>{let re=O.config;const j=q("section",O.id,"config_json");if(j&&O.config&&typeof O.config=="object")try{const $=JSON.parse(j),U=O.config,S=Array.isArray(U.letters)?U.letters:null,N=Array.isArray($.letters)?$.letters:null,X=Array.isArray(U.harakat)?U.harakat:null,H=Array.isArray($.harakat)?$.harakat:null;re={...U,...S&&N?{letters:S.map((C,ae)=>({...C,...N[ae]?{name_ru:N[ae].name_ru??C.name_ru,sound:N[ae].sound??C.sound,tip:N[ae].tip??C.tip}:{}}))}:{},...X&&H?{harakat:X.map((C,ae)=>({...C,...H[ae]?{name:H[ae].name??C.name,desc:H[ae].desc??C.desc}:{}}))}:{}}}catch{}return{...O,title:q("section",O.id,"title")??q("section",O.id,"text")??O.title,config:re}}),y=y.map(O=>({...O,ru:q("dialog_line",O.id,"text")??q("dialog_line",O.id,"ru")??O.ru})),x=x.map(O=>({...O,ru:q("word",O.id,"text")??q("word",O.id,"ru")??O.ru,grammar_notes:q("word",O.id,"grammar_notes")??O.grammar_notes,examples:O.examples.map(re=>({...re,ru:q("word_example",re.id,"text")??q("word_example",re.id,"ru")??re.ru}))})),v=v.map(O=>{const re=(U,S)=>{if(!U)return S;try{return JSON.parse(U)}catch{return S}},j=re(q("grammar_block",O.id,"examples_json"),O.examples_json),$=Array.isArray(j)?j.map((U,S)=>({...U,audio_url:O.examples_json?.[S]?.audio_url||U.audio_url})):O.examples_json;return{...O,title:q("grammar_block",O.id,"title")??O.title,explanation_md:q("grammar_block",O.id,"text")??q("grammar_block",O.id,"explanation_md")??O.explanation_md,tables_json:re(q("grammar_block",O.id,"tables_json"),O.tables_json),comparisons_json:re(q("grammar_block",O.id,"comparisons_json"),O.comparisons_json),examples_json:$}}),k=k.map(O=>({...O,prompt_ru:q("exercise",O.id,"prompt_ru")??q("exercise",O.id,"text")??O.prompt_ru,explanation:q("exercise",O.id,"explanation")??O.explanation,payload:Er(O.payload,q("exercise",O.id,"payload_json"))})),b=b.map(O=>({...O,title:q("islamic_source",O.id,"title")??O.title,ru_translation:q("islamic_source",O.id,"text")??q("islamic_source",O.id,"ru_translation")??O.ru_translation,surah_name_ru:q("islamic_source",O.id,"surah_name_ru")??O.surah_name_ru,collection_name:q("islamic_source",O.id,"collection_name")??O.collection_name,bibliography_ref:q("islamic_source",O.id,"bibliography_ref")??O.bibliography_ref}))}}const E={lesson:s,sections:f,lines:y,words:x,grammar:v,exercises:k,sources:b};return await Qd(E,t),E}function Er(s,e){if(!s||!e)return s??{};try{const t=JSON.parse(e);if(!t||typeof t!="object")return s;const a={...s};return Array.isArray(t.options)&&Array.isArray(s.options)&&t.options.length===s.options.length&&(a.options=t.options),Array.isArray(t.pairs)&&Array.isArray(s.pairs)&&t.pairs.length===s.pairs.length&&(a.pairs=t.pairs),typeof t.passage_ru=="string"&&(a.passage_ru=t.passage_ru),typeof t.target_ru=="string"&&(a.target_ru=t.target_ru),a}catch{return s}}async function Xd(s,e,t,a){const r=Oa(),i=r[e],n={best_score:Math.max(i?.best_score??0,t),golden:!!(i?.golden||t>=90),attempts:(i?.attempts??0)+1,updated_at:new Date().toISOString()};r[e]=n;try{localStorage.setItem(Kn,JSON.stringify(r))}catch{}return s&&await w.from("lesson_progress").upsert({student_id:s,lesson_id:e,progress_pct:n.golden?100:Math.max(60,n.best_score),best_score:n.best_score,golden:n.golden,attempts:n.attempts,last_mistakes:a,completed_at:n.best_score>=75?new Date().toISOString():null,updated_at:new Date().toISOString()}),n}class Zd{current=null;stopTimer=null;sequenceToken=0;studioRate=1;fallbackTtsRate=.9;stop(){this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.current&&(this.current.pause(),this.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel()}async speakArabic(e,t="m",a,r=!0){this.stop();const i=this.sequenceToken;return this.playSingleInternal(e,t,a,i,r)}playSingleInternal(e,t,a,r,i=!0){return r!==this.sequenceToken?Promise.resolve():a?new Promise(n=>{const o=new Audio(a);o.playbackRate=this.studioRate,this.current=o,o.onended=()=>n(),o.onerror=()=>{i?this.speakWithBrowserTts(e,t).then(n):n()},o.play().catch(()=>{i?this.speakWithBrowserTts(e,t).then(n):n()})}):i?this.speakWithBrowserTts(e,t):Promise.resolve()}speakWithBrowserTts(e,t){return!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(a=>{window.speechSynthesis.cancel();const r=e.replace(/___/g," ").trim(),i=new SpeechSynthesisUtterance(r);i.lang="ar-SA",i.rate=this.fallbackTtsRate,i.pitch=t==="f"?1.08:.98;const o=window.speechSynthesis.getVoices().filter(c=>c.lang.toLowerCase().startsWith("ar"));o.length>0&&(i.voice=o[0]),i.onend=()=>a(),i.onerror=()=>a(),window.speechSynthesis.speak(i)})}async playDialogSequence(e,t){this.stop();const a=this.sequenceToken;for(const r of e){if(a!==this.sequenceToken||(t(r.id),await this.playSingleInternal(r.ar_vocalized,r.voice,r.audio_url,a,!0),a!==this.sequenceToken))break;await new Promise(i=>window.setTimeout(i,300))}a===this.sequenceToken&&t(null)}}const ge=new Zd,Ut=[{code:"ru",label:"Русский",native:"Русский"},{code:"uz",label:"Узбекский (лат.)",native:"Oʻzbek"},{code:"uz-Cyrl",label:"Узбекский (кир.)",native:"Ўзбек"},{code:"tt",label:"Татарский",native:"Татарча"},{code:"tg",label:"Таджикский",native:"Тоҷикӣ"}],$i={ru:{nav_home:"Главная",nav_study:"Обучение",nav_study_mobile:"Учёба",nav_practice:"Практика",nav_exams:"Экзамены",nav_exams_mobile:"Экзамен",nav_profile:"Профиль",nav_program:"Программа и уроки",nav_words:"Слова и норма дня",nav_skills:"5 Навыков",nav_live_teacher:"Видеокласс",nav_live_student:"Эфир",nav_cabinet:"Личный кабинет",nav_teacher:"Преподаватель",nav_admin:"Администрирование",sign_in:"Войти",settings:"Настройки",loading:"Загрузка…",role_student:"Ученик",role_teacher:"Преподаватель",role_admin:"Администратор",notifications:"Уведомления",auth_subtitle:"Системный путь к пониманию арабского языка — от первых диалогов до первоисточников",auth_pill_1:"Уровни и живые диалоги",auth_pill_2:"Студийная озвучка и Коран",auth_pill_3:"Словарь, 5 навыков и экзамены",auth_choose_lang:"Язык обучения",auth_title_signin:"Вход в личный кабинет",auth_title_signup:"Регистрация",auth_title_forgot:"Восстановление пароля",auth_desc_signin:"Войдите, чтобы открыть учебную программу, личный словарь, практику и экзамены.",auth_desc_forgot:"Укажите электронную почту вашего аккаунта — мы отправим ссылку для установки нового пароля.",auth_btn_google:"Продолжить через Google",auth_or_email:"или по почте",auth_label_name:"Имя и фамилия",auth_label_email:"Электронная почта",auth_label_pass:"Пароль",auth_btn_signin:"Войти",auth_btn_signup:"Зарегистрироваться",auth_btn_forgot:"Отправить ссылку для сброса пароля",auth_toggle_signup:"Создать аккаунт",auth_toggle_signin:"Уже есть аккаунт",auth_back_signin:"← Ко входу",auth_forgot_link:"Забыли пароль?",auth_privacy:"Политика конфиденциальности",ob_title:"Как вы планируете обучаться?",ob_subtitle:"Выберите удобный формат — так мы сразу настроим ваш личный кабинет.",ob_solo_title:"Учиться самостоятельно",ob_solo_desc:"Свободный ритм, личная ежедневная норма слов, поэтапное открытие уроков, 5 навыков и экзамены.",ob_solo_cta:"Начать самостоятельно",ob_group_title:"У меня есть код от преподавателя",ob_group_desc:"Присоединитесь к учебной группе: домашние задания, проверка от устаза, уведомления и живой «Эфир».",ob_code_placeholder:"Код группы (например: A1B2C3)",ob_code_submit:"Присоединиться к группе",ob_footer_note:"Формат всегда можно изменить позже в разделе «Профиль».",ob_invite_detected:"Обнаружен код приглашения от преподавателя — просто нажмите кнопку ниже!",set_color:"Цвет",set_mode:"Режим",set_mode_auto:"Как в системе",set_mode_light:"Светлая",set_mode_dark:"Тёмная",set_lesson_font:"Шрифт текста уроков",set_ar_font:"Арабский шрифт",set_text_scale:"Размер текста в уроках",set_scale_normal:"Обычный",set_scale_large:"Крупнее",set_scale_xlarge:"Большой",set_lang_label:"Язык интерфейса и переводов",set_name:"Имя",set_name_placeholder:"Ваше имя",set_save:"Сохранить",set_group:"Группа",set_solo:"Самостоятельно",set_study_group:"Учебная группа",set_notif_on:"Включить",set_notif_off:"Выключить",set_notif_hint:"Сообщения учителя, новые задания и напоминание за день до срока.",set_done:"Готово",set_delete_account:"Удалить аккаунт",set_lang_changed:"Язык изменён",set_name_saved:"Имя сохранено!",set_c_indigo:"Индиго",set_c_emerald:"Изумруд",set_c_sand:"Песок",set_c_sea:"Синева",set_c_garnet:"Гранат",set_c_night:"Ночь и золото",set_f_normal:"Обычный",set_f_book:"Книжный",set_f_acad:"Академический",set_f_calm:"Спокойный",set_f_default:"по умолчанию",set_notif_status_on:"Включены на этом устройстве",set_notif_status_off:"Выключены на этом устройстве",set_notif_status_denied:"Заблокированы в настройках браузера",set_notif_status_unsup:"Не поддерживаются в этом браузере",page_title:"Arabic Room — образовательная платформа арабского языка",home_badge:"Arabic Room · Образовательная программа",home_cur_level:"Текущий уровень",home_hero_title:"Ас-саляму алейкум",home_hero_sub:"Каждый урок — уверенный шаг к пониманию арабского языка.",home_progress_level:"Прогресс текущего уровня",home_lessons_of:"из",home_continue:"Продолжить обучение",home_goto_study:"Перейти к обучению",home_daily_norm:"Норма дня",home_daily_norm_done:"Норма дня выполнена",home_placement:"Определить уровень",home_cur_lesson:"Текущий урок",home_words_of_day:"Слова дня и повторение",home_great_streak:"Отличная регулярность!",home_open_words_practice:"Открыть практику слов →",home_next_step:"Следующий шаг",home_continue_lesson:"Продолжить урок →",home_achievements:"Последние достижения",home_lessons_passed:"Пройдено уроков",home_words_and_exams:"Слова и экзамены",home_streak_and_xp:"Серия и опыт",home_live_badge:"Прямой эфир",home_live_title:"Эфир и живые занятия",home_live_btn:"Перейти в Эфир →",home_all_levels:"Все уровни →",home_open_module:"Открыть модуль →",home_locked:"Закрыт",home_in_order:"По очереди",home_completed:"Завершён",home_passed_of:"Пройдено",home_upcoming_title:"Следующие доступные уроки",home_upcoming_sub:"Продолжите с ближайшего урока вашей текущей программы",home_rec_daily_badge:"Ежедневный ритм",home_rec_daily_title:"Норма дня: {n} новых слов и повторение",home_rec_daily_setup:"Настройте ежедневную норму слов",home_rec_daily_desc:"Регулярное интервальное повторение удерживает арабскую лексику и корни в активной памяти.",home_rec_daily_cta:"Выполнить норму →",home_rec_start_badge:"Старт обучения",home_rec_start_title:"Определите свой точный уровень за 5 минут",home_rec_start_desc:"Вступительная диагностика проверит чтение и базовую грамматику, чтобы начать с подходящего уровня.",home_rec_start_cta:"Пройти тест уровня →",home_unit_words_day:"сл./день",home_unit_words:"слов",home_unit_exams:"экз.",home_unit_days:"дн.",home_unit_ch:"гл.",home_unit_les:"ур.",study_title:"Обучение и учебная программа",study_sub:"Поэтапное обучение: каждый следующий урок, глава и модуль открываются по мере освоения материала и слов.",study_all_modules:"← Все модули",study_credited:"Зачтено",study_objectives:"Цели обучения модуля",study_open_lessons:"Открыть уроки →",study_chapter_done:"Глава завершена",study_lesson_dialog:"Диалог",study_lesson_reading:"Текст",study_lesson_alphabet:"Пропись",study_min:"мин",study_golden:"Золотой",study_passed:"Зачтён",study_chapter_gate:"Рубеж главы (для перехода к следующей главе):",study_practice_ch_words:"Закрепить слова главы →",study_repeat_ch_words:"Повторить слова главы",study_take_ch_exam:"Сдать экзамен главы →",study_retake_ch_exam:"Пересдать экзамен главы",study_module_exam_btn:"Сдать экзамен модуля →",study_lessons_in_prog:"уроков в программе",study_module_word:"Модуль",les_back:"← К урокам модуля",les_harakat_full:"Огласовки: все",les_harakat_endings:"Окончания",les_harakat_plain:"Без огласовок",les_tr_on:"Перевод: ВКЛ",les_tr_off:"Перевод: СКРЫТ",les_tab_dialog:"📖 Диалог",les_tab_reading:"📜 Текст для чтения",les_tab_dialog_text:"📖 Диалог и текст",les_tab_alphabet:"✍️ Буквы и пропись",les_tab_vocab:"🔤 Словарь",les_tab_grammar:"📐 Грамматика",les_tab_exercises:"🧩 Упражнения",les_tab_final:"⭐ Итоговая проверка",les_main_course:"Основной курс",les_source_verified:"✓ Источник проверен · Акыда ахлю-с-Сунна",les_reciter_husary:"🎙 Чтец: шейх аль-Хусари",les_listen:"Слушать",les_stop:"Остановить",les_play_all_dialog:"Прослушать весь диалог",les_play_all_text:"Прослушать весь текст",les_tr_paragraph:"Абзацем",les_tr_sentences:"По предложениям",les_tr_divider:"✦ Перевод текста ✦",les_dialog_hint:"Нажмите на любую реплику или предложение, чтобы услышать их отдельно, или включите последовательное прослушивание с подсветкой.",les_reading_hint:"Читайте связный арабский абзац справа налево как страницу книги: нажмите на любое предложение для его озвучки или включите чтение всего текста.",prac_title:"Практика и повторение",prac_sub:"Ежедневная норма слов, интервальное повторение и тренировки 5 навыков строго по открытым вами урокам.",prac_sub_words:"Норма дня и повторение слов",prac_sub_skills:"5 навыков и упражнения",prac_back_all:"← Все направления практики",prac_start_ex:"Начать упражнения →",skill_listening:"Аудирование",skill_listening_desc:"Восприятие живой арабской речи, диалогов, связных текстов и аудиодиктантов на слух.",skill_speaking:"Говорение",skill_speaking_desc:"Произношение звуков (махрадж), повторение за диктором и построение фраз по ситуации.",skill_reading:"Чтение",skill_reading_desc:"От букв, соединений и огласовок — к осмысленному пониманию диалогов и книжных текстов.",skill_writing:"Письмо",skill_writing_desc:"Сборка предложений, перевод на арабский язык и самостоятельная письменная практика.",skill_grammar:"Грамматика и словарь",skill_grammar_desc:"Закрепление лексики, арабских корней, падежей, идафы и грамматических моделей.",srs_dict_tab:"📖 Личный словарь",srs_stats_tab:"📊 Статистика запоминания и история",srs_how_many_words:"Сколько новых слов в день?",srs_pick_tier_sub:"Выберите уровень, который вам по силам. Его можно сменить в любое время.",srs_cancel:"Отмена",srs_loading:"Загрузка словаря и системы повторения…",srs_change_goal:"Изменить уровень",srs_tier_3:"Начальный",srs_tier_5:"Базовый",srs_tier_7:"Продвинутый",srs_tier_10:"Интенсивный",srs_today_plan:"Сегодня: {n} новых слов",srs_today_plan_rev:"Сегодня: {n} новых и {r} на повторение",srs_pass_steps_hint:"Пройдите все шаги, чтобы закрыть дневную норму и получить +50 очков.",srs_step_intro:"Знакомство",srs_step_speak:"Произношение",srs_step_practice:"Практика",srs_step_review:"Повторение",srs_step_final:"Итоговая проверка",srs_start_norm:"Начать ежедневную норму",srs_continue_norm:"Продолжить норму →",srs_total_learned:"Всего выучено",srs_due_today:"на повторение сегодня",srs_confirmed:"закреплено повторением",srs_waiting_review:"Ждут повторения",srs_no_reviews:"Повторений нет, всё вовремя ✓",srs_norm_done_badge:"Норма на сегодня выполнена",srs_extra_3:"Ещё 3 слова",srs_train_badge:"Тренировка дня",srs_train_done:"✓ Выполнена сегодня",srs_train_desc:"{n} слов: свежие слова и те, что давались трудно. За тренировку +10 очков.",srs_train_btn:"Начать тренировку",srs_train_again:"Пройти ещё раз",srs_filter_all:"Все слова",srs_filter_fav:"⭐ Избранные",srs_filter_hard:"🔥 Сложные",srs_filter_learning:"🌱 На изучении",srs_filter_learned:"✓ Выучено",srs_drill_list:"🎯 Тренировать список",srs_search_ph:"Поиск по переводу, арабскому слову, транскрипции или корню…",srs_empty_cat:"В этой категории пока нет слов.",srs_badge_new:"Новое",srs_badge_learned:"✓ Выучено",srs_badge_stage:"Этап",srs_badge_rev:"повт.",srs_badge_hard:"🔥 Сложное",srs_root:"Корень",srs_plural:"Мн. ч.",quiz_listen_pick:"Прослушайте слово и выберите перевод",quiz_pick_tr:"Выберите верный перевод слова",quiz_how_ar:"Как сказать по-арабски?",quiz_rate_prompt:"Насколько легко вспомнили слово? От этого зависит интервал следующего повторения:",quiz_rate_hard:"Трудно",quiz_rate_ok:"Нормально",quiz_rate_easy:"Легко",quiz_next:"Дальше →",quiz_saving:"Сохраняем результаты…",quiz_done:"завершена!",quiz_correct_of:"Верно",quiz_accuracy:"точность",quiz_new_word:"Новое слово",quiz_pron_word:"Произношение: слово",quiz_speak_hint:"Послушайте образец и повторите вслух 2 раза. Запишите свой голос для самопроверки — запись остаётся только на вашем устройстве.",quiz_rec_self:"🎙 Записать себя",quiz_rec_again:"🎙 Записать ещё раз",quiz_rec_stop:"■ Остановить запись",quiz_know_already:"Уже знаю это слово (не повторять)",quiz_to_speak:"К произношению →",quiz_to_practice:"К практике →",quiz_session_words:"Слова сессии",quiz_norm_done_title:"Сегодняшняя норма выполнена!",quiz_extra_done_title:"Дополнительные слова выучены!",stat_mastered:"Твёрдо выучено",stat_of_avail:"из {n} доступных слов",stat_interval:"На интервальном закреплении",stat_hard_fav:"Сложных: {h} · Избранных: {f}",stat_accuracy:"Точность последних ответов",stat_streak_xp:"Серия дней: {s} · Очки: {x}",stat_memory_dist:"Распределение словарного запаса по памяти",stat_mem_long:"✓ Выучено и закреплено (интервал 7–180 дней)",stat_mem_short:"🌱 Первичное закрепление (интервал 1–6 дней)",stat_mem_new:"📖 Новые слова в очереди программы",stat_history_title:"История повторений",stat_history_empty:"История появится сразу после выполнения первой Ежедневной нормы или Тренировки дня.",stat_col_word:"Слово",stat_col_tr:"Перевод",stat_col_res:"Результат",stat_col_stage:"Этап памяти",stat_col_date:"Дата и время",stat_res_ok:"✓ Верно",stat_res_err:"✕ Ошибка",ex_check:"Проверить",ex_accept:"Принять ответ",ex_next_q:"Следующий вопрос →",ex_finish:"Завершить проверку",ex_ok:"✓ Верно!",ex_wrong:"✕ Обратите внимание:",ex_right_answer:"Правильный ответ",ex_tap_order:"Нажимайте на слова ниже в правильном порядке…",ex_reading_text:"Текст для чтения",ex_play_text:"Прослушать текст",ex_play_audio:"Прослушать запись",ex_kbd:"Экранная арабская клавиатура",ex_space:"Пробел",ex_clear:"Очистить",ex_show_result:"Показать итог",ex_type_ar2ru:"Словарь: арабский → перевод",ex_type_ru2ar:"Словарь: перевод → арабский",ex_type_listen:"Аудирование",ex_type_build:"Сборка предложения",ex_type_fill:"Восстановление пропуска",ex_type_compose:"Составление фразы по ситуации",ex_type_match:"Установление соответствий",ex_type_grammar:"Грамматика",ex_type_dlg_comp:"Понимание диалога",ex_type_read_comp:"Понимание текста",ex_type_translate:"Перевод предложения",ex_type_writing:"Письменная практика",ex_type_pron:"Произношение и речь",ex_final_badge:"⭐ Проверка без подсказок",ex_scope_placement:"Вступительный тест",ex_scope_chapter:"Экзамен после главы",ex_scope_module:"Экзамен после модуля",ex_scope_level:"Итоговый экзамен уровня",ex_scope_custom:"Авторский экзамен",prof_mode_group:"В группе с преподавателем",prof_mode_solo:"Самостоятельное обучение",prof_btn_settings:"Настройки профиля",prof_total_prog:"Общий прогресс по программе",prof_golden_lessons:"Золотых уроков (90%+)",prof_vocab_title:"Словарный запас",prof_vocab_sub:"Выучено · На закреплении",prof_exams_title:"Экзамены и тесты",prof_exams_sub:"Успешно сдано · Попыток",prof_activity_title:"Активность и опыт",prof_activity_sub:"Всего: {x} XP · Сегодня: +{t}",prof_opened_of:"Открыто",prof_history_title:"История занятий",prof_history_empty:"Завершите урок, ежедневную норму или экзамен — здесь появится хронология ваших занятий.",prof_params_title:"Параметры обучения и оформления",prof_params_desc:"Вы можете изменить тему, размер и начертание арабского шрифта, язык интерфейса или заново пройти диагностику уровня.",prof_open_settings:"Открыть настройки",prof_check_level:"Проверить уровень",les_vocab_practice_title:"Закрепление слов урока в Практике",les_vocab_practice_btn:"Тренировать слова урока →",les_roots_nav:"🌿 Навигатор арабских корней урока:",les_in_practice:"✓ В практике",les_gram_compare:"Сравнение конструкций",les_gram_examples:"Примеры с озвучкой",les_final_title:"⭐ Итоговая проверка урока без подсказок",les_final_start:"Начать проверку",gate_open_after:"Откроется после завершения «{name}» (≥ 80%).",gate_pass_lesson:"Сдайте итоговую проверку урока «{name}» на {pct}%+",gate_ch_lessons:"Уроки",gate_ch_words:"Слова в Практике",gate_ch_exam:"Экзамен главы",gate_exam_open:"Открыт",gate_exam_passed:"Сдан",gate_need_more:"нужно ещё {n}",gate_ch_exam_hint:"Экзамен главы откроется после сдачи уроков и 70% слов",gate_reach_ch:"Сначала дойдите до этой главы в разделе «Обучение».",gate_reach_mod:"Сначала откройте этот модуль в разделе «Обучение».",gate_complete_mods:"Завершите все модули уровня ({done}/{tot}), чтобы открыть выпускной экзамен.",gate_level_exam_badge:"Выпускной рубеж уровня",gate_level_exam_done:"✓ Выпускной экзамен уровня сдан",gate_level_exam_open:"Выпускной экзамен открыт",ex_card_meta:"До {q} заданий · {m} мин. · Проходной балл {p}% (+40 XP).",ex_card_locked_btn:"Откроется по мере учёбы",ex_card_start_btn:"Начать экзамен →",ex_card_retake_btn:"Пройти ещё раз →",ex_passed_badge:"✓ Сдан",ex_best_badge:"Лучший",ex_history_title:"📜 История ваших экзаменационных попыток",ex_history_empty:"Вы ещё не сдавали экзамены. Начните со вступительного теста или экзамена первой главы.",ex_col_exam:"Экзамен",ex_col_try:"Попытка",ex_col_res:"Результат",ex_col_status:"Статус",ex_col_date:"Дата",hw_group_title:"👨‍🏫 Учебная группа преподавателя",hw_group_solo_desc:"Вы пока учитесь самостоятельно. Если у вас есть наставник, введите 6-значный код приглашения группы:",hw_group_code_ph:"КОД ГРУППЫ",hw_group_join:"Вступить в группу",ach_1_t:"Первый шаг",ach_1_s:"Завершён первый урок программы",ach_2_t:"Золотой стандарт",ach_2_s:"Урок сдан на 90%+ без подсказок",ach_3_t:"Постоянство",ach_3_s:"Серия занятий от 3 дней подряд",ach_4_t:"Крепкий словарь",ach_4_s:"Закреплено 25+ арабских слов",ach_5_t:"Испытание пройдено",ach_5_s:"Успешно сдан контрольный экзамен",ach_6_t:"Модуль освоен",ach_6_s:"Пройдено 12+ уроков курса",src_norm:"Ежедневная норма слов",src_training:"Тренировка дня",src_lesson:"Проверка урока",src_skill:"Тренировка навыка",src_exam:"Успешная сдача экзамена",src_hw:"Домашнее задание",srs_approx_min:"~{m} мин/день",auth_signed_out:"Вы вышли из аккаунта.",ex_loading:"Загрузка экзаменов и вступительного теста…",ex_abort:"← Выйти из экзамена",ex_pass_pct:"Проходной балл",ex_placement_badge:"Вступительное тестирование",ex_placement_title:"Не начинайте с самого начала, если уже знаете базу",ex_placement_desc:"Пройдите диагностический тест (от базовых приветствий и именного предложения до глаголов, идафы, частиц إِنَّ / كَانَ и чтения текста). Система определит ваш уровень и настроит программу под вас.",ex_placement_btn:"Определить мой уровень",ex_placement_retake:"Пройти диагностику повторно",ex_filter_all:"Все экзамены",ex_filter_chapter:"После главы",ex_filter_module:"После модуля",ex_filter_level:"После уровня",ex_filter_custom:"Экзамены преподавателя",ex_start_now:"Начать экзамен сейчас →",ex_active_hint:"Во время экзамена подсказки и правильные ответы скрыты. Полный результат и подробный разбор ошибок откроются сразу после ответа на все вопросы ({n}).",ex_preparing:"Подготовка экзаменационного билета…",ex_no_questions:"В этом экзамене пока нет опубликованных вопросов.",ex_start_err:"Не удалось запустить экзамен",ex_load_err:"Ошибка загрузки экзаменов",ex_diag_result:"🎯 Результат вступительной диагностики",ex_diag_rec_start:"Рекомендуемый старт",ex_diag_of:"из",ex_diag_apply:"✓ Установить «{lv}» как мой текущий уровень",ex_diag_guest_apply:"✓ Применить «{lv}» сейчас",ex_diag_signin:"Войти и сохранить в аккаунт",ex_back_hub:"К списку экзаменов",ex_diag_applied:"✓ Ваш текущий уровень обучения установлен",ex_diag_guest_applied:"✓ На этом устройстве применён уровень",ex_passed_banner:"✓ Экзамен успешно сдан! (порог {pct}%)",ex_failed_banner:"✕ Экзамен пока не сдан (нужно от {pct}%)",ex_attempt_saved:"Попытка № {n} сохранена",ex_passed_desc:"Поздравляем! При первой успешной сдаче экзамена начисляется +40 очков опыта.",ex_failed_desc:"Изучите разбор ошибок ниже, повторите материал урока и попробуйте пересдать экзамен.",ex_return_list:"← Вернуться к экзаменам",ex_ready_badge:"Рубежный контроль готов к сдаче",ex_ready_desc:"Лимит {min} мин. · Проходной балл {pct}% — после сдачи откроется следующий этап программы.",ex_rec_badge:"Рекомендован",ex_status_passed:"✓ Сдан",ex_status_failed:"Не сдан",ex_default_name:"Экзамен",les_gender_m:"м.р.",les_gender_f:"ж.р.",les_quran_cite:"Священный Коран · Сура {num} «{name}», аят {ayah}",les_hadith_cite:"Хадис · {col}{num} ({grade})",les_hadith_sahih:"достоверный — сахих",les_passed_badge:"✓ Урок зачтён ({pct}%) · Следующий шаг открыт",les_failed_badge:"Пока не зачтено ({pct}% из нужных {need}%)",les_passed_desc:"Отличная работа! Теперь закрепите слова урока в Практике (для перехода между главами нужно ≥ 70% слов главы) или вернитесь к списку уроков модуля.",les_failed_desc:"Изучите разбор ошибок ниже и пройдите проверку повторно на {need}%+, чтобы открыть следующий урок.",les_practice_words_btn:"Закрепить слова урока →",les_back_module_btn:"← К урокам модуля",ex_golden_badge:"⭐ Золотой результат урока!",ex_check_done_badge:"Проверка завершена",ex_practice_done_badge:"Практика завершена",ex_correct_of:"Правильных ответов: {ok} из {tot}.",ex_golden_hint:"Наберите 90% и выше без подсказок, чтобы закрыть урок на золото.",ex_mistakes_title:"Разбор допущенных ошибок ({n})",ex_your_answer:"Ваш ответ",ex_correct_answer:"Правильно",home_staff_admin:"Рабочие инструменты администратора и преподавателя",home_staff_teacher:"Рабочие инструменты преподавателя",home_staff_desc_admin:"Быстрый доступ к управлению группами, проверке заданий, редактору курсов и Аудиостудии.",home_staff_desc_teacher:"Быстрый доступ к управлению группами и проверке заданий.",home_btn_teacher:"Кабинет преподавателя",home_btn_admin:"Администрирование",prof_sign_out:"Выйти",prof_settings:"Настройки",prof_achievements:"Достижения",prof_rec:"Рекомендация",prof_staff_badge:"Управление и преподавание",prof_staff_title_admin:"Панель администратора и преподавателя",prof_staff_desc_admin:"Управление курсами, уроками, исламскими источниками, переводами, Аудиостудией, учениками и эфирами.",prof_staff_desc_teacher:"Управление учебными группами, проверка домашних заданий, назначение экзаменов и проведение эфиров.",alpha_empty:"Материалы алфавита ещё не добавлены.",alpha_form_isolated:"Отдельно",alpha_form_initial:"В начале",alpha_form_medial:"В середине",alpha_form_final:"В конце",alpha_connects_both:"✓ Соединяется с обеих сторон",alpha_no_connect_left:"⊘ Не соединяется слева",alpha_sound_prefix:"Звучание",alpha_positions_title:"4 позиции в слове (нажмите для прописи):",alpha_syllables_title:"Чтение слогов с краткими гласными (нажмите, чтобы услышать):",alpha_tracing_title:"✍️ Интерактивная пропись (пишем справа налево ←)",alpha_tracing_hint:"Обведите форму «{g}» пальцем, стилусом или мышью по контуру на строке.",alpha_clear_sheet:"Очистить лист",alpha_rtl_arrow:"← направление письма справа налево",alpha_harakat_title:"Три краткие гласные (харакаты)"},uz:{nav_home:"Asosiy",nav_study:"Taʼlim",nav_study_mobile:"Taʼlim",nav_practice:"Mashq",nav_exams:"Imtihonlar",nav_exams_mobile:"Imtihon",nav_profile:"Profil",nav_program:"Dastur va darslar",nav_words:"Soʻzlar va kunlik meʼyor",nav_skills:"5 Koʻnikma",nav_live_teacher:"Videosinf",nav_live_student:"Efir",nav_cabinet:"Shaxsiy kabinet",nav_teacher:"Ustoz",nav_admin:"Boshqaruv",sign_in:"Kirish",settings:"Sozlamalar",loading:"Yuklanmoqda…",role_student:"Oʻquvchi",role_teacher:"Ustoz",role_admin:"Administrator",notifications:"Bildirishnomalar",auth_subtitle:"Arab tilini tizimli oʻrganish yoʻli — ilk suhbatlardan asl manbalargacha",auth_pill_1:"Darajalar va jonli dialoglar",auth_pill_2:"Studiyaviy ovoz va Qurʼon",auth_pill_3:"Lugʻat, 5 koʻnikma va imtihonlar",auth_choose_lang:"Taʼlim tili",auth_title_signin:"Shaxsiy kabinetga kirish",auth_title_signup:"Roʻyxatdan oʻtish",auth_title_forgot:"Parolni tiklash",auth_desc_signin:"Oʻquv dasturi, shaxsiy lugʻat, mashqlar va imtihonlarni ochish uchun tizimga kiring.",auth_desc_forgot:"Akkauntingiz elektron pochtasini kiriting — yangi parol oʻrnatish havolasini yuboramiz.",auth_btn_google:"Google orqali davom etish",auth_or_email:"yoki pochta orqali",auth_label_name:"Ism va familiya",auth_label_email:"Elektron pochta",auth_label_pass:"Parol",auth_btn_signin:"Kirish",auth_btn_signup:"Roʻyxatdan oʻtish",auth_btn_forgot:"Parolni tiklash havolasini yuborish",auth_toggle_signup:"Akkaunt yaratish",auth_toggle_signin:"Akkauntim bor",auth_back_signin:"← Kirishga qaytish",auth_forgot_link:"Parolni unutdingizmi?",auth_privacy:"Maxfiylik siyosati",ob_title:"Qanday tarzda taʼlim olmoqchisiz?",ob_subtitle:"Qulay formatni tanlang — shaxsiy kabinetingizni shunga moslab beramiz.",ob_solo_title:"Mustaqil oʻrganish",ob_solo_desc:"Erkin jadval, kunlik soʻz meʼyori, darslarni bosqichma-bosqich ochish, 5 koʻnikma va imtihonlar.",ob_solo_cta:"Mustaqil boshlash",ob_group_title:"Ustozdan guruh kodim bor",ob_group_desc:"Oʻquv guruhiga qoʻshiling: uy vazifalari, ustoz tekshiruvi, bildirishnomalar va jonli «Efir».",ob_code_placeholder:"Guruh kodi (masalan: A1B2C3)",ob_code_submit:"Guruhga qoʻshilish",ob_footer_note:"Formatni istalgan vaqtda «Profil» boʻlimida oʻzgartirishingiz mumkin.",ob_invite_detected:"Ustozning taklif kodi topildi — quyidagi tugmani bosing!",set_color:"Rang",set_mode:"Mavzu rejimi",set_mode_auto:"Tizim kabi",set_mode_light:"Yorugʻ",set_mode_dark:"Qorongʻi",set_lesson_font:"Dars matni shrifti",set_ar_font:"Arabcha shrift",set_text_scale:"Dars matni oʻlchami",set_scale_normal:"Odatiy",set_scale_large:"Kattaroq",set_scale_xlarge:"Katta",set_lang_label:"Interfeys va tarjima tili",set_name:"Ism",set_name_placeholder:"Ismingiz",set_save:"Saqlash",set_group:"Guruh",set_solo:"Mustaqil",set_study_group:"Oʻquv guruhi",set_notif_on:"Yoqish",set_notif_off:"Oʻchirish",set_notif_hint:"Ustoz xabarlari, yangi vazifalar va muddat eslatmalari.",set_done:"Tayyor",set_delete_account:"Akkauntni oʻchirish",set_lang_changed:"Til oʻzgartirildi",set_name_saved:"Ism saqlandi!",set_c_indigo:"Indigo",set_c_emerald:"Zumrad",set_c_sand:"Qum",set_c_sea:"Dengiz",set_c_garnet:"Anor",set_c_night:"Tun va oltin",set_f_normal:"Odatiy",set_f_book:"Kitobiy",set_f_acad:"Akademik",set_f_calm:"Sokin",set_f_default:"standart",set_notif_status_on:"Ushbu qurilmada yoqilgan",set_notif_status_off:"Ushbu qurilmada oʻchirilgan",set_notif_status_denied:"Brauzer sozlamalarida bloklangan",set_notif_status_unsup:"Ushbu brauzerda qoʻllab-quvvatlanmaydi",page_title:"Arabic Room — arab tili taʼlim platformasi",home_badge:"Arabic Room · Taʼlim dasturi",home_cur_level:"Joriy daraja",home_hero_title:"Assalomu alaykum",home_hero_sub:"Har bir dars — arab tilini tushunish sari ishonchli qadam.",home_progress_level:"Joriy daraja natijasi",home_lessons_of:"dan",home_continue:"Taʼlimni davom ettirish",home_goto_study:"Taʼlimga oʻtish",home_daily_norm:"Kunlik meʼyor",home_daily_norm_done:"Kunlik meʼyor bajarildi",home_placement:"Darajani aniqlash",home_cur_lesson:"Joriy dars",home_words_of_day:"Kun soʻzlari va takrorlash",home_great_streak:"Ajoyib muntazamlik!",home_open_words_practice:"Soʻzlar mashqini ochish →",home_next_step:"Keyingi qadam",home_continue_lesson:"Darsni davom ettirish →",home_achievements:"Soʻnggi yutuqlar",home_lessons_passed:"Oʻtilgan darslar",home_words_and_exams:"Soʻzlar va imtihonlar",home_streak_and_xp:"Seriya va tajriba",home_live_badge:"Jonli efir",home_live_title:"Efir va jonli darslar",home_live_btn:"Efirga oʻtish →",home_all_levels:"Barcha darajalar →",home_open_module:"Modulni ochish →",home_locked:"Yopiq",home_in_order:"Navbat bilan",home_completed:"Yakunlangan",home_passed_of:"Oʻtildi",home_upcoming_title:"Keyingi ochiq darslar",home_upcoming_sub:"Joriy dasturingizning eng yaqin darsidan davom eting",home_rec_daily_badge:"Kunlik ritm",home_rec_daily_title:"Kunlik meʼyor: {n} ta yangi soʻz va takrorlash",home_rec_daily_setup:"Kunlik soʻz meʼyorini sozlang",home_rec_daily_desc:"Muntazam intervalli takrorlash arab soʻzlari va oʻzaklarini faol xotirada mustahkamlaydi.",home_rec_daily_cta:"Meʼyorni bajarish →",home_rec_start_badge:"Taʼlim starti",home_rec_start_title:"Aniq darajangizni 5 daqiqada aniqlang",home_rec_start_desc:"Kirish diagnostikasi oʻqish va asosiy grammatikani tekshirib, sizga mos darajani tanlab beradi.",home_rec_start_cta:"Daraja testidan oʻtish →",home_unit_words_day:"soʻz/kun",home_unit_words:"soʻz",home_unit_exams:"imt.",home_unit_days:"kun",home_unit_ch:"bob",home_unit_les:"dars",study_title:"Taʼlim va oʻquv dasturi",study_sub:"Bosqichma-bosqich taʼlim: har bir keyingi dars, bob va modul material oʻzlashtirilgan sari ochiladi.",study_all_modules:"← Barcha modullar",study_credited:"Topshirildi",study_objectives:"Modulning oʻquv maqsadlari",study_open_lessons:"Darslarni ochish →",study_chapter_done:"Bob yakunlandi",study_lesson_dialog:"Dialog",study_lesson_reading:"Matn",study_lesson_alphabet:"Yozuv",study_min:"daq",study_golden:"Oltin",study_passed:"Topshirildi",study_chapter_gate:"Bob bosqichi (keyingi bobga oʻtish uchun):",study_practice_ch_words:"Bob soʻzlarini mustahkamlash →",study_repeat_ch_words:"Bob soʻzlarini takrorlash",study_take_ch_exam:"Bob imtihonini topshirish →",study_retake_ch_exam:"Bob imtihonini qayta topshirish",study_module_exam_btn:"Modul imtihonini topshirish →",study_lessons_in_prog:"ta dars dasturda",study_module_word:"Modul",les_back:"← Modul darslariga",les_harakat_full:"Harakatlar: barchasi",les_harakat_endings:"Oxirgilari",les_harakat_plain:"Harakatsiz",les_tr_on:"Tarjima: YOQ",les_tr_off:"Tarjima: YASHIRIN",les_tab_dialog:"📖 Dialog",les_tab_reading:"📜 Oʻqish matni",les_tab_dialog_text:"📖 Dialog va matn",les_tab_alphabet:"✍️ Harflar va yozuv",les_tab_vocab:"🔤 Lugʻat",les_tab_grammar:"📐 Grammatika",les_tab_exercises:"🧩 Mashqlar",les_tab_final:"⭐ Yakuniy tekshiruv",les_main_course:"Asosiy kurs",les_source_verified:"✓ Manba tekshirilgan · Ahli Sunna aqidasi",les_reciter_husary:"🎙 Qori: shayx al-Husariy",les_listen:"Tinglash",les_stop:"Toʻxtatish",les_play_all_dialog:"Butun dialogni tinglash",les_play_all_text:"Butun matnni tinglash",les_tr_paragraph:"Abzats bilan",les_tr_sentences:"Gapma-gap",les_tr_divider:"✦ Matn tarjimasi ✦",les_dialog_hint:"Alohida tinglash uchun istalgan jumlani bosing yoki ketma-ket tinglashni yoqing.",les_reading_hint:"Arabcha matnni oʻngdan chapga kitob sahifasi kabi oʻqing: istalgan gapni bosib tinglang.",prac_title:"Mashq va takrorlash",prac_sub:"Kunlik soʻz meʼyori, intervalli takrorlash va ochiq darslar boʻyicha 5 koʻnikma mashqlari.",prac_sub_words:"Kunlik meʼyor va soʻzlar",prac_sub_skills:"5 koʻnikma va mashqlar",prac_back_all:"← Barcha mashq yoʻnalishlari",prac_start_ex:"Mashqlarni boshlash →",skill_listening:"Tinglab tushunish",skill_listening_desc:"Jonli arab nutqi, dialoglar, matnlar va audiodiktantlarni eshitib tushunish.",skill_speaking:"Gapirish",skill_speaking_desc:"Tovushlar talaffuzi (maxraj), suxandon ortidan qaytarish va iboralar tuzish.",skill_reading:"Oʻqish",skill_reading_desc:"Harflar va harakatlardan tortib dialog va kitobiy matnlarni tushunishgacha.",skill_writing:"Yozish",skill_writing_desc:"Gap tuzish, arab tiliga tarjima qilish va mustaqil yozma mashq.",skill_grammar:"Grammatika va lugʻat",skill_grammar_desc:"Soʻz boyligi, arab oʻzaklari, kelishiklar, izofa va grammatik qolip mashqlari.",srs_dict_tab:"📖 Shaxsiy lugʻat",srs_stats_tab:"📊 Yodlash statistikasi va tarix",srs_how_many_words:"Kuniga nechta yangi soʻz?",srs_pick_tier_sub:"Oʻzingizga qulay surʼatni tanlang. Uni istalgan vaqtda oʻzgartirish mumkin.",srs_cancel:"Bekor qilish",srs_loading:"Lugʻat va takrorlash tizimi yuklanmoqda…",srs_change_goal:"Darajani oʻzgartirish",srs_tier_3:"Boshlangʻich",srs_tier_5:"Asosiy",srs_tier_7:"Yuqori",srs_tier_10:"Intensiv",srs_today_plan:"Bugun: {n} ta yangi soʻz",srs_today_plan_rev:"Bugun: {n} ta yangi va {r} ta takrorlashga",srs_pass_steps_hint:"Kunlik meʼyorni yopish va +50 ball olish uchun barcha bosqichlardan oʻting.",srs_step_intro:"Tanishuv",srs_step_speak:"Talaffuz",srs_step_practice:"Mashq",srs_step_review:"Takrorlash",srs_step_final:"Yakuniy tekshiruv",srs_start_norm:"Kunlik meʼyorni boshlash",srs_continue_norm:"Meʼyorni davom ettirish →",srs_total_learned:"Jami yodlangan",srs_due_today:"bugun takrorlashga",srs_confirmed:"takrorlash bilan mustahkamlangan",srs_waiting_review:"Takrorlashni kutmoqda",srs_no_reviews:"Takrorlash yoʻq, hammasi oʻz vaqtida ✓",srs_norm_done_badge:"Bugungi meʼyor bajarildi",srs_extra_3:"Yana 3 ta soʻz",srs_train_badge:"Kun mashqi",srs_train_done:"✓ Bugun bajarildi",srs_train_desc:"{n} ta soʻz: yangi va qiyinroq soʻzlar. Mashq uchun +10 ball.",srs_train_btn:"Mashqni boshlash",srs_train_again:"Qayta oʻtish",srs_filter_all:"Barcha soʻzlar",srs_filter_fav:"⭐ Tanlanganlar",srs_filter_hard:"🔥 Qiyinlar",srs_filter_learning:"🌱 Oʻrganilmoqda",srs_filter_learned:"✓ Yodlangan",srs_drill_list:"🎯 Roʻyxatni mashq qilish",srs_search_ph:"Tarjima, arabcha soʻz, transkripsiya yoki oʻzak boʻyicha qidirish…",srs_empty_cat:"Bu toifada hozircha soʻzlar yoʻq.",srs_badge_new:"Yangi",srs_badge_learned:"✓ Yodlangan",srs_badge_stage:"Bosqich",srs_badge_rev:"takr.",srs_badge_hard:"🔥 Qiyin",srs_root:"Oʻzak",srs_plural:"Koʻplik",quiz_listen_pick:"Soʻzni tinglang va tarjimasini tanlang",quiz_pick_tr:"Soʻzning toʻgʻri tarjimasini tanlang",quiz_how_ar:"Arabcha qanday aytiladi?",quiz_rate_prompt:"Soʻzni qanchalik oson esladingiz? Keyingi takrorlash oraligʻi shunga bogʻliq:",quiz_rate_hard:"Qiyin",quiz_rate_ok:"Oʻrtacha",quiz_rate_easy:"Oson",quiz_next:"Keyingi →",quiz_saving:"Natijalar saqlanmoqda…",quiz_done:"yakunlandi!",quiz_correct_of:"Toʻgʻri",quiz_accuracy:"aniqlik",quiz_new_word:"Yangi soʻz",quiz_pron_word:"Talaffuz: soʻz",quiz_speak_hint:"Namunani tinglang va ovoz chiqarib 2 marta takrorlang. Oʻzingizni tekshirish uchun ovozingizni yozib oling.",quiz_rec_self:"🎙 Ovozni yozish",quiz_rec_again:"🎙 Qayta yozish",quiz_rec_stop:"■ Yozishni toʻxtatish",quiz_know_already:"Bu soʻzni bilaman (takrorlamaslik)",quiz_to_speak:"Talaffuzga →",quiz_to_practice:"Mashqqa →",quiz_session_words:"Sessiya soʻzlari",quiz_norm_done_title:"Bugungi meʼyor bajarildi!",quiz_extra_done_title:"Qoʻshimcha soʻzlar oʻrganildi!",stat_mastered:"Mustahkam yodlangan",stat_of_avail:"{n} ta ochiq soʻzdan",stat_interval:"Intervalli mustahkamlashda",stat_hard_fav:"Qiyin: {h} · Tanlangan: {f}",stat_accuracy:"Soʻnggi javoblar aniqligi",stat_streak_xp:"Kunlar seriyasi: {s} · Ball: {x}",stat_memory_dist:"Soʻz boyligining xotiradagi taqsimoti",stat_mem_long:"✓ Yodlangan va mustahkamlangan (7–180 kun)",stat_mem_short:"🌱 Dastlabki mustahkamlash (1–6 kun)",stat_mem_new:"📖 Dastur navbatidagi yangi soʻzlar",stat_history_title:"Takrorlash tarixi",stat_history_empty:"Tarix birinchi Kunlik meʼyor yoki Kun mashqidan soʻng paydo boʻladi.",stat_col_word:"Soʻz",stat_col_tr:"Tarjima",stat_col_res:"Natija",stat_col_stage:"Xotira bosqichi",stat_col_date:"Sana va vaqt",stat_res_ok:"✓ Toʻgʻri",stat_res_err:"✕ Xato",ex_check:"Tekshirish",ex_accept:"Javobni qabul qilish",ex_next_q:"Keyingi savol →",ex_finish:"Tekshiruvni yakunlash",ex_ok:"✓ Toʻgʻri!",ex_wrong:"✕ Eʼtibor bering:",ex_right_answer:"Toʻgʻri javob",ex_tap_order:"Quyidagi soʻzlarni toʻgʻri tartibda bosing…",ex_reading_text:"Oʻqish matni",ex_play_text:"Matnni tinglash",ex_play_audio:"Audio yozuvni tinglash",ex_kbd:"Ekran arab klaviaturasi",ex_space:"Boʻsh joy",ex_clear:"Tozalash",ex_show_result:"Natijani koʻrsatish",ex_type_ar2ru:"Lugʻat: arabcha → tarjima",ex_type_ru2ar:"Lugʻat: tarjima → arabcha",ex_type_listen:"Tinglab tushunish",ex_type_build:"Gap tuzish",ex_type_fill:"Boʻsh joyni toʻldirish",ex_type_compose:"Vaziyatga mos ibora tuzish",ex_type_match:"Juftliklarni moslash",ex_type_grammar:"Grammatika",ex_type_dlg_comp:"Dialogni tushunish",ex_type_read_comp:"Matnni tushunish",ex_type_translate:"Gap tarjimasi",ex_type_writing:"Yozma mashq",ex_type_pron:"Talaffuz va nutq",ex_final_badge:"⭐ Yordamsiz tekshiruv",ex_scope_placement:"Kirish testi",ex_scope_chapter:"Bob imtihoni",ex_scope_module:"Modul imtihoni",ex_scope_level:"Daraja yakuniy imtihoni",ex_scope_custom:"Ustoz imtihoni",prof_mode_group:"Ustoz bilan guruhda",prof_mode_solo:"Mustaqil taʼlim",prof_btn_settings:"Profil sozlamalari",prof_total_prog:"Dastur boʻyicha umumiy natija",prof_golden_lessons:"Oltin darslar (90%+)",prof_vocab_title:"Soʻz boyligi",prof_vocab_sub:"Yodlangan · Mustahkamlashda",prof_exams_title:"Imtihonlar va testlar",prof_exams_sub:"Topshirilgan · Urinishlar",prof_activity_title:"Faollik va tajriba",prof_activity_sub:"Jami: {x} XP · Bugun: +{t}",prof_opened_of:"Ochilgan",prof_history_title:"Mashgʻulotlar tarixi",prof_history_empty:"Dars, kunlik meʼyor yoki imtihonni yakunlang — mashgʻulotlaringiz tarixi shu yerda chiqadi.",prof_params_title:"Taʼlim va bezak sozlamalari",prof_params_desc:"Rang mavzusi, arab shrifti oʻlchami, interfeys tilini oʻzgartiring yoki daraja testini qayta topshiring.",prof_open_settings:"Sozlamalarni ochish",prof_check_level:"Darajani tekshirish",les_vocab_practice_title:"Dars soʻzlarini Mashqda mustahkamlash",les_vocab_practice_btn:"Dars soʻzlarini mashq qilish →",les_roots_nav:"🌿 Darsning arab oʻzaklari:",les_in_practice:"✓ Mashqda",les_gram_compare:"Tuzilmalarni solishtirish",les_gram_examples:"Ovozli misollar",les_final_title:"⭐ Darsning yordamsiz yakuniy tekshiruvi",les_final_start:"Tekshiruvni boshlash",gate_open_after:"«{name}» yakunlangandan keyin ochiladi (≥ 80%).",gate_pass_lesson:"«{name}» darsining yakuniy tekshiruvini {pct}%+ ga topshiring",gate_ch_lessons:"Darslar",gate_ch_words:"Mashqdagi soʻzlar",gate_ch_exam:"Bob imtihoni",gate_exam_open:"Ochiq",gate_exam_passed:"Topshirildi",gate_need_more:"yana {n} ta kerak",gate_ch_exam_hint:"Bob imtihoni darslar va 70% soʻzlardan keyin ochiladi",gate_reach_ch:"Avval «Taʼlim» boʻlimida ushbu bobga yetib boring.",gate_reach_mod:"Avval «Taʼlim» boʻlimida ushbu modulni oching.",gate_complete_mods:"Yakuniy imtihonni ochish uchun barcha modullarni yakunlang ({done}/{tot}).",gate_level_exam_badge:"Daraja yakuniy bosqichi",gate_level_exam_done:"✓ Daraja yakuniy imtihoni topshirildi",gate_level_exam_open:"Yakuniy imtihon ochiq",ex_card_meta:"{q} tagacha savol · {m} daq. · Oʻtish bali {p}% (+40 XP).",ex_card_locked_btn:"Oʻqish davomida ochiladi",ex_card_start_btn:"Imtihonni boshlash →",ex_card_retake_btn:"Qayta topshirish →",ex_passed_badge:"✓ Topshirildi",ex_best_badge:"Eng yaxshi",ex_history_title:"📜 Imtihon urinishlaringiz tarixi",ex_history_empty:"Siz hali imtihon topshirmagansiz. Kirish testi yoki birinchi bob imtihonidan boshlang.",ex_col_exam:"Imtihon",ex_col_try:"Urinish",ex_col_res:"Natija",ex_col_status:"Holat",ex_col_date:"Sana",hw_group_title:"👨‍🏫 Ustoz oʻquv guruhi",hw_group_solo_desc:"Hozircha mustaqil oʻrganmoqdasiz. Agar ustozingiz boʻlsa, 6 xonali guruh kodini kiriting:",hw_group_code_ph:"GURUH KODI",hw_group_join:"Guruhga qoʻshilish",ach_1_t:"Birinchi qadam",ach_1_s:"Dasturning birinchi darsi yakunlandi",ach_2_t:"Oltin standart",ach_2_s:"Dars yordamsiz 90%+ ga topshirildi",ach_3_t:"Bardavomlik",ach_3_s:"Ketma-ket 3+ kunlik mashgʻulot",ach_4_t:"Boy lugʻat",ach_4_s:"25+ arabcha soʻz mustahkamlandi",ach_5_t:"Sinovdan oʻtildi",ach_5_s:"Nazorat imtihoni muvaffaqiyatli topshirildi",ach_6_t:"Modul oʻzlashtirildi",ach_6_s:"Kursning 12+ darsi yakunlandi",src_norm:"Kunlik soʻz meʼyori",src_training:"Kun mashqi",src_lesson:"Dars tekshiruvi",src_skill:"Koʻnikma mashqi",src_exam:"Imtihon topshirildi",src_hw:"Uy vazifasi",srs_approx_min:"~{m} daq/kun",auth_signed_out:"Siz akkauntdan chiqdingiz.",ex_loading:"Imtihonlar va kirish testi yuklanmoqda…",ex_abort:"← Imtihondan chiqish",ex_pass_pct:"Oʻtish bali",ex_placement_badge:"Kirish diagnostikasi",ex_placement_title:"Asosni bilsangiz, boshidan boshlamang",ex_placement_desc:"Diagnostik testdan oʻting (salomlashish va ism gapidan feʼllar, izofa, إِنَّ / كَانَ yuklamalari va matn oʻqishgacha). Tizim darajangizni aniqlab, dasturni sizga moslab beradi.",ex_placement_btn:"Darajamni aniqlash",ex_placement_retake:"Diagnostikani qayta topshirish",ex_filter_all:"Barcha imtihonlar",ex_filter_chapter:"Bobdan keyin",ex_filter_module:"Moduldan keyin",ex_filter_level:"Darajadan keyin",ex_filter_custom:"Ustoz imtihonlari",ex_start_now:"Imtihonni boshlash →",ex_active_hint:"Imtihon davomida yordam va toʻgʻri javoblar yashirin boʻladi. Toʻliq natija va xatolar tahlili barcha savollarga ({n}) javob bergach ochiladi.",ex_preparing:"Imtihon bileti tayyorlanmoqda…",ex_no_questions:"Bu imtihonda hozircha eʼlon qilingan savollar yoʻq.",ex_start_err:"Imtihonni boshlab boʻlmadi",ex_load_err:"Imtihonlarni yuklashda xatolik",ex_diag_result:"🎯 Kirish diagnostikasi natijasi",ex_diag_rec_start:"Tavsiya etilgan boshlanish",ex_diag_of:"dan",ex_diag_apply:"✓ «{lv}» ni joriy darajam sifatida belgilash",ex_diag_guest_apply:"✓ «{lv}» ni hozir qoʻllash",ex_diag_signin:"Kirish va akkauntda saqlash",ex_back_hub:"Imtihonlar roʻyxatiga",ex_diag_applied:"✓ Joriy oʻquv darajangiz belgilandi",ex_diag_guest_applied:"✓ Ushbu qurilmada daraja qoʻllandi",ex_passed_banner:"✓ Imtihon muvaffaqiyatli topshirildi! (chegara {pct}%)",ex_failed_banner:"✕ Imtihon hali topshirilmadi (kamida {pct}% kerak)",ex_attempt_saved:"{n}-urinish saqlandi",ex_passed_desc:"Tabriklaymiz! Imtihonni ilk bor muvaffaqiyatli topshirganda +40 XP beriladi.",ex_failed_desc:"Quyidagi xatolar tahlilini koʻrib chiqing, dars materialini takrorlang va qayta topshiring.",ex_return_list:"← Imtihonlarga qaytish",ex_ready_badge:"Bosqich nazorati topshirishga tayyor",ex_ready_desc:"Vaqt limiti {min} daq. · Oʻtish bali {pct}% — topshirgach dasturning keyingi bosqichi ochiladi.",ex_rec_badge:"Tavsiya",ex_status_passed:"✓ Topshirildi",ex_status_failed:"Topshirilmadi",ex_default_name:"Imtihon",les_gender_m:"m.j.",les_gender_f:"a.j.",les_quran_cite:"Qurʼoni Karim · {num}-sura «{name}», {ayah}-oyat",les_hadith_cite:"Hadis · {col}{num} ({grade})",les_hadith_sahih:"sahih (ishonchli)",les_passed_badge:"✓ Dars oʻtildi ({pct}%) · Keyingi bosqich ochildi",les_failed_badge:"Hali oʻtilmadi ({pct}%, kamida {need}% kerak)",les_passed_desc:"Ajoyib natija! Endi dars soʻzlarini Mashq boʻlimida mustahkamlang (keyingi bobga oʻtish uchun bob soʻzlarining ≥ 70% kerak) yoki modul darslariga qayting.",les_failed_desc:"Quyidagi xatolar tahlilini koʻrib chiqing va keyingi darsni ochish uchun tekshiruvni {need}%+ natija bilan qayta topshiring.",les_practice_words_btn:"Dars soʻzlarini mustahkamlash →",les_back_module_btn:"← Modul darslariga",ex_golden_badge:"⭐ Darsning oltin natijasi!",ex_check_done_badge:"Tekshiruv yakunlandi",ex_practice_done_badge:"Mashq yakunlandi",ex_correct_of:"Toʻgʻri javoblar: {tot} tadan {ok} ta.",ex_golden_hint:"Darsni oltin natija bilan yopish uchun yordamsiz 90% va undan yuqori ball toʻplang.",ex_mistakes_title:"Yoʻl qoʻyilgan xatolar tahlili ({n})",ex_your_answer:"Sizning javobingiz",ex_correct_answer:"Toʻgʻri javob",home_staff_admin:"Administrator va ustoz ish qurollari",home_staff_teacher:"Ustoz ish qurollari",home_staff_desc_admin:"Guruhlarni boshqarish, vazifalarni tekshirish, kurs muharriri va Audiostudiyaga tezkor kirish.",home_staff_desc_teacher:"Guruhlarni boshqarish va vazifalarni tekshirishga tezkor kirish.",home_btn_teacher:"Ustoz kabineti",home_btn_admin:"Boshqaruv paneli",prof_sign_out:"Chiqish",prof_settings:"Sozlamalar",prof_achievements:"Yutuqlar",prof_rec:"Tavsiya",prof_staff_badge:"Boshqaruv va oʻqitish",prof_staff_title_admin:"Administrator va ustoz paneli",prof_staff_desc_admin:"Kurslar, darslar, islomiy manbalar, tarjimalar, Audiostudiya, oʻquvchilar va efirlarni boshqarish.",prof_staff_desc_teacher:"Oʻquv guruhlarini boshqarish, uy vazifalarini tekshirish, imtihonlar tayinlash va efirlar oʻtkazish.",alpha_empty:"Alifbo materiallari hali qoʻshilmagan.",alpha_form_isolated:"Alohida",alpha_form_initial:"Boshida",alpha_form_medial:"Oʻrtasida",alpha_form_final:"Oxirida",alpha_connects_both:"✓ Har ikki tomondan ulanadi",alpha_no_connect_left:"⊘ Chap tomondan ulanmaydi",alpha_sound_prefix:"Talaffuzi",alpha_positions_title:"Soʻzdagi 4 koʻrinishi (yozish uchun bosing):",alpha_syllables_title:"Qisqa unlilar bilan boʻgʻinlarni oʻqish (eshitish uchun bosing):",alpha_tracing_title:"✍️ Interaktiv husnixat (oʻngdan chapga yozamiz ←)",alpha_tracing_hint:"«{g}» shaklini barmoq, stilus yoki sichqoncha bilan chiziq boʻylab chizing.",alpha_clear_sheet:"Varoqni tozalash",alpha_rtl_arrow:"← yozish yoʻnalishi oʻngdan chapga",alpha_harakat_title:"Uch qisqa unli (harakatlar)"},"uz-Cyrl":{nav_home:"Асосий",nav_study:"Таълим",nav_study_mobile:"Таълим",nav_practice:"Машқ",nav_exams:"Имтиҳонлар",nav_exams_mobile:"Имтиҳон",nav_profile:"Профил",nav_program:"Дастур ва дарслар",nav_words:"Сўзлар ва кунлик меъёр",nav_skills:"5 Кўникма",nav_live_teacher:"Видеосинф",nav_live_student:"Эфир",nav_cabinet:"Шахсий кабинет",nav_teacher:"Устоз",nav_admin:"Бошқарув",sign_in:"Кириш",settings:"Созламалар",loading:"Юкланмоқда…",role_student:"Ўқувчи",role_teacher:"Устоз",role_admin:"Администратор",notifications:"Билдиришномалар",auth_subtitle:"Араб тилини тизимли ўрганиш йўли — илк суҳбатлардан асл манбаларгача",auth_pill_1:"Даражалар ва жонли диалоглар",auth_pill_2:"Студиявий овоз ва Қуръон",auth_pill_3:"Луғат, 5 кўникма ва имтиҳонлар",auth_choose_lang:"Таълим тили",auth_title_signin:"Шахсий кабинетга кириш",auth_title_signup:"Рўйхатдан ўтиш",auth_title_forgot:"Паролни тиклаш",auth_desc_signin:"Ўқув дастури, шахсий луғат, машқлар ва имтиҳонларни очиш учун тизимга киринг.",auth_desc_forgot:"Аккаунтингиз электрон почтасини киритинг — янги парол ўрнатиш ҳаволасини юборамиз.",auth_btn_google:"Google орқали давом этиш",auth_or_email:"ёки почта орқали",auth_label_name:"Исм ва фамилия",auth_label_email:"Электрон почта",auth_label_pass:"Парол",auth_btn_signin:"Кириш",auth_btn_signup:"Рўйхатдан ўтиш",auth_btn_forgot:"Паролни тиклаш ҳаволасини юбориш",auth_toggle_signup:"Аккаунт яратиш",auth_toggle_signin:"Аккаунтим бор",auth_back_signin:"← Киришга қайтиш",auth_forgot_link:"Паролни унутдингизми?",auth_privacy:"Махфийлик сиёсати",ob_title:"Қандай тарзда таълим олмоқчисиз?",ob_subtitle:"Қулай форматни танланг — шахсий кабинетингизни шунга мослаб берамиз.",ob_solo_title:"Мустақил ўрганиш",ob_solo_desc:"Эркин жадвал, кунлик сўз меъёри, дарсларни босқичма-босқич очиш, 5 кўникма ва имтиҳонлар.",ob_solo_cta:"Мустақил бошлаш",ob_group_title:"Устоздан гуруҳ кодим бор",ob_group_desc:"Ўқув гуруҳига қўшилинг: уй вазифалари, устоз текшируви, билдиришномалар ва жонли «Эфир».",ob_code_placeholder:"Гуруҳ коди (масалан: A1B2C3)",ob_code_submit:"Гуруҳга қўшилиш",ob_footer_note:"Форматни исталган вақтда «Профил» бўлимида ўзгартиришингиз мумкин.",ob_invite_detected:"Устознинг таклиф коди топилди — қуйидаги тугмани босинг!",set_color:"Ранг",set_mode:"Мавзу режими",set_mode_auto:"Тизим каби",set_mode_light:"Ёруғ",set_mode_dark:"Қоронғи",set_lesson_font:"Дарс матни шрифти",set_ar_font:"Арабча шрифт",set_text_scale:"Дарс матни ўлчами",set_scale_normal:"Одатий",set_scale_large:"Каттароқ",set_scale_xlarge:"Катта",set_lang_label:"Интерфейс ва таржима тили",set_name:"Исм",set_name_placeholder:"Исмингиз",set_save:"Сақлаш",set_group:"Гуруҳ",set_solo:"Мустақил",set_study_group:"Ўқув гуруҳи",set_notif_on:"Ёқиш",set_notif_off:"Ўчириш",set_notif_hint:"Устоз хабарлари, янги вазифалар ва муддат эслатмалари.",set_done:"Тайёр",set_delete_account:"Аккаунтни ўчириш",set_lang_changed:"Тил ўзгартирилди",set_name_saved:"Исм сақланди!",set_c_indigo:"Индиго",set_c_emerald:"Зумрад",set_c_sand:"Қум",set_c_sea:"Денгиз",set_c_garnet:"Анор",set_c_night:"Тун ва олтин",set_f_normal:"Одатий",set_f_book:"Китобий",set_f_acad:"Академик",set_f_calm:"Сокин",set_f_default:"стандарт",set_notif_status_on:"Ушбу қурилмада ёқилган",set_notif_status_off:"Ушбу қурилмада ўчирилган",set_notif_status_denied:"Браузер созламаларида блокланган",set_notif_status_unsup:"Ушбу браузерда қўллаб-қувватланмайди",page_title:"Arabic Room — араб тили таълим платформаси",home_badge:"Arabic Room · Таълим дастури",home_cur_level:"Жорий даража",home_hero_title:"Ассалому алайкум",home_hero_sub:"Ҳар бир дарс — араб тилини тушуниш сари ишончли қадам.",home_progress_level:"Жорий даража натижаси",home_lessons_of:"дан",home_continue:"Таълимни давом эттириш",home_goto_study:"Таълимга ўтиш",home_daily_norm:"Кунлик меъёр",home_daily_norm_done:"Кунлик меъёр бажарилди",home_placement:"Даражани аниқлаш",home_cur_lesson:"Жорий дарс",home_words_of_day:"Кун сўзлари ва такрорлаш",home_great_streak:"Ажойиб мунтазамлик!",home_open_words_practice:"Сўзлар машқини очиш →",home_next_step:"Кейинги қадам",home_continue_lesson:"Дарсни давом эттириш →",home_achievements:"Сўнгги ютуқлар",home_lessons_passed:"Ўтилган дарслар",home_words_and_exams:"Сўзлар ва имтиҳонлар",home_streak_and_xp:"Серия ва тажриба",home_live_badge:"Жонли эфир",home_live_title:"Эфир ва жонли дарслар",home_live_btn:"Эфирга ўтиш →",home_all_levels:"Барча даражалар →",home_open_module:"Модулни очиш →",home_locked:"Ёпиқ",home_in_order:"Навбат билан",home_completed:"Якунланган",home_passed_of:"Ўтилди",home_upcoming_title:"Кейинги очиқ дарслар",home_upcoming_sub:"Жорий дастурингизнинг энг яқин дарсидан давом этинг",home_rec_daily_badge:"Кунлик ритм",home_rec_daily_title:"Кунлик меъёр: {n} та янги сўз ва такрорлаш",home_rec_daily_setup:"Кунлик сўз меъёрини созланг",home_rec_daily_desc:"Мунтазам интервалли такрорлаш араб сўзлари ва ўзакларини фаол хотирада мустаҳкамлайди.",home_rec_daily_cta:"Меъёрни бажариш →",home_rec_start_badge:"Таълим старти",home_rec_start_title:"Аниқ даражангизни 5 дақиқада аниқланг",home_rec_start_desc:"Кириш диагностикаси ўқиш ва асосий грамматикани текшириб, сизга мос даражани танлаб беради.",home_rec_start_cta:"Даража тестидан ўтиш →",home_unit_words_day:"сўз/кун",home_unit_words:"сўз",home_unit_exams:"имт.",home_unit_days:"кун",home_unit_ch:"боб",home_unit_les:"дарс",study_title:"Таълим ва ўқув дастури",study_sub:"Босқичма-босқич таълим: ҳар бир кейинги дарс, боб ва модул материал ўзлаштирилган сари очилади.",study_all_modules:"← Барча модуллар",study_credited:"Топширилди",study_objectives:"Модулнинг ўқув мақсадлари",study_open_lessons:"Дарсларни очиш →",study_chapter_done:"Боб якунланди",study_lesson_dialog:"Диалог",study_lesson_reading:"Матн",study_lesson_alphabet:"Ёзув",study_min:"дақ",study_golden:"Олтин",study_passed:"Топширилди",study_chapter_gate:"Боб босқичи (кейинги бобга ўтиш учун):",study_practice_ch_words:"Боб сўзларини мустаҳкамлаш →",study_repeat_ch_words:"Боб сўзларини такрорлаш",study_take_ch_exam:"Боб имтиҳонини топшириш →",study_retake_ch_exam:"Боб имтиҳонини қайта топшириш",study_module_exam_btn:"Модул имтиҳонини топшириш →",study_lessons_in_prog:"та дарс дастурда",study_module_word:"Модул",les_back:"← Модул дарсларига",les_harakat_full:"Ҳаракатлар: барчаси",les_harakat_endings:"Охиргилари",les_harakat_plain:"Ҳаракатсиз",les_tr_on:"Таржима: ЁҚ",les_tr_off:"Таржима: ЯШИРИН",les_tab_dialog:"📖 Диалог",les_tab_reading:"📜 Ўқиш матни",les_tab_dialog_text:"📖 Диалог ва матн",les_tab_alphabet:"✍️ Ҳарфлар ва ёзув",les_tab_vocab:"🔤 Луғат",les_tab_grammar:"📐 Грамматика",les_tab_exercises:"🧩 Машқлар",les_tab_final:"⭐ Якуний текширув",les_main_course:"Асосий курс",les_source_verified:"✓ Манба текширилган · Аҳли Сунна ақидаси",les_reciter_husary:"🎙 Қори: шайх ал-Ҳусарий",les_listen:"Тинглаш",les_stop:"Тўхтатиш",les_play_all_dialog:"Бутун диалогни тинглаш",les_play_all_text:"Бутун матнни тинглаш",les_tr_paragraph:"Абзац билан",les_tr_sentences:"Гапма-гап",les_tr_divider:"✦ Матн таржимаси ✦",les_dialog_hint:"Алоҳида тинглаш учун исталган жумлани босинг ёки кетма-кет тинглашни ёқинг.",les_reading_hint:"Арабча матнни ўнгдан чапга китоб саҳифаси каби ўқинг: исталган гапни босиб тингланг.",prac_title:"Машқ ва такрорлаш",prac_sub:"Кунлик сўз меъёри, интервалли такрорлаш ва очиқ дарслар бўйича 5 кўникма машқлари.",prac_sub_words:"Кунлик меъёр ва сўзлар",prac_sub_skills:"5 кўникма ва машқлар",prac_back_all:"← Барча машқ йўналишлари",prac_start_ex:"Машқларни бошлаш →",skill_listening:"Тинглаб тушуниш",skill_listening_desc:"Жонли араб нутқи, диалоглар, матнлар ва аудиодиктантларни эшитиб тушуниш.",skill_speaking:"Гапириш",skill_speaking_desc:"Товушлар талаффузи (махраж), сухандон ортидан қайтариш ва иборалар тузиш.",skill_reading:"Ўқиш",skill_reading_desc:"Ҳарфлар ва ҳаракатлардан тортиб диалог ва китобий матнларни тушунишгача.",skill_writing:"Ёзиш",skill_writing_desc:"Гап тузиш, араб тилига таржима қилиш ва мустақил ёзма машқ.",skill_grammar:"Грамматика ва луғат",skill_grammar_desc:"Сўз бойлиги, араб ўзаклари, келишиклар, изофа ва грамматик қолип машқлари.",srs_dict_tab:"📖 Шахсий луғат",srs_stats_tab:"📊 Ёдлаш статистикаси ва тарих",srs_how_many_words:"Кунига нечта янги сўз?",srs_pick_tier_sub:"Ўзингизга қулай суръатни танланг. Уни исталган вақтда ўзгартириш мумкин.",srs_cancel:"Бекор қилиш",srs_loading:"Луғат ва такрорлаш тизими юкланмоқда…",srs_change_goal:"Даражани ўзгартириш",srs_tier_3:"Бошланғич",srs_tier_5:"Асосий",srs_tier_7:"Юқори",srs_tier_10:"Интенсив",srs_today_plan:"Бугун: {n} та янги сўз",srs_today_plan_rev:"Бугун: {n} та янги ва {r} та такрорлашга",srs_pass_steps_hint:"Кунлик меъёрни ёпиш ва +50 балл олиш учун барча босқичлардан ўтинг.",srs_step_intro:"Танишув",srs_step_speak:"Талаффуз",srs_step_practice:"Машқ",srs_step_review:"Такрорлаш",srs_step_final:"Якуний текширув",srs_start_norm:"Кунлик меъёрни бошлаш",srs_continue_norm:"Меъёрни давом эттириш →",srs_total_learned:"Жами ёдланган",srs_due_today:"бугун такрорлашга",srs_confirmed:"такрорлаш билан мустаҳкамланган",srs_waiting_review:"Такрорлашни кутмоқда",srs_no_reviews:"Такрорлаш йўқ, ҳаммаси ўз вақтида ✓",srs_norm_done_badge:"Бугунги меъёр бажарилди",srs_extra_3:"Яна 3 та сўз",srs_train_badge:"Кун машқи",srs_train_done:"✓ Бугун бажарилди",srs_train_desc:"{n} та сўз: янги ва қийинроқ сўзлар. Машқ учун +10 балл.",srs_train_btn:"Машқни бошлаш",srs_train_again:"Қайта ўтиш",srs_filter_all:"Барча сўзлар",srs_filter_fav:"⭐ Танланганлар",srs_filter_hard:"🔥 Қийинлар",srs_filter_learning:"🌱 Ўрганилмоқда",srs_filter_learned:"✓ Ёдланган",srs_drill_list:"🎯 Рўйхатни машқ қилиш",srs_search_ph:"Таржима, арабча сўз, транскрипция ёки ўзак бўйича қидириш…",srs_empty_cat:"Бу тоифада ҳозирча сўзлар йўқ.",srs_badge_new:"Янги",srs_badge_learned:"✓ Ёдланган",srs_badge_stage:"Босқич",srs_badge_rev:"такр.",srs_badge_hard:"🔥 Қийин",srs_root:"Ўзак",srs_plural:"Кўплик",quiz_listen_pick:"Сўзни тингланг ва таржимасини танланг",quiz_pick_tr:"Сўзнинг тўғри таржимасини танланг",quiz_how_ar:"Арабча қандай айтилади?",quiz_rate_prompt:"Сўзни қанчалик осон эсладингиз? Кейинги такрорлаш оралиғи шунга боғлиқ:",quiz_rate_hard:"Қийин",quiz_rate_ok:"Ўртача",quiz_rate_easy:"Осон",quiz_next:"Кейинги →",quiz_saving:"Натижалар сақланмоқда…",quiz_done:"якунланди!",quiz_correct_of:"Тўғри",quiz_accuracy:"аниқлик",quiz_new_word:"Янги сўз",quiz_pron_word:"Талаффуз: сўз",quiz_speak_hint:"Намунани тингланг ва овоз чиқариб 2 марта такрорланг. Ўзингизни текшириш учун овозингизни ёзиб олинг.",quiz_rec_self:"🎙 Овозни ёзиш",quiz_rec_again:"🎙 Қайта ёзиш",quiz_rec_stop:"■ Ёзишни тўхтатиш",quiz_know_already:"Бу сўзни биламан (такрорламаслик)",quiz_to_speak:"Талаффузга →",quiz_to_practice:"Машққа →",quiz_session_words:"Сессия сўзлари",quiz_norm_done_title:"Бугунги меъёр бажарилди!",quiz_extra_done_title:"Қўшимча сўзлар ўрганилди!",stat_mastered:"Мустаҳкам ёдланган",stat_of_avail:"{n} та очиқ сўздан",stat_interval:"Интервалли мустаҳкамлашда",stat_hard_fav:"Қийин: {h} · Танланган: {f}",stat_accuracy:"Сўнгги жавоблар аниқлиги",stat_streak_xp:"Кунлар серияси: {s} · Балл: {x}",stat_memory_dist:"Сўз бойлигининг хотирадаги тақсимоти",stat_mem_long:"✓ Ёдланган ва мустаҳкамланган (7–180 кун)",stat_mem_short:"🌱 Дастлабки мустаҳкамлаш (1–6 кун)",stat_mem_new:"📖 Дастур навбатидаги янги сўзлар",stat_history_title:"Такрорлаш тарихи",stat_history_empty:"Тарих биринчи Кунлик меъёр ёки Кун машқидан сўнг пайдо бўлади.",stat_col_word:"Сўз",stat_col_tr:"Таржима",stat_col_res:"Натижа",stat_col_stage:"Хотира босқичи",stat_col_date:"Сана ва вақт",stat_res_ok:"✓ Тўғри",stat_res_err:"✕ Хато",ex_check:"Текшириш",ex_accept:"Жавобни қабул қилиш",ex_next_q:"Кейинги савол →",ex_finish:"Текширувни якунлаш",ex_ok:"✓ Тўғри!",ex_wrong:"✕ Эътибор беринг:",ex_right_answer:"Тўғри жавоб",ex_tap_order:"Қуйидаги сўзларни тўғри тартибда босинг…",ex_reading_text:"Ўқиш матни",ex_play_text:"Матнни тинглаш",ex_play_audio:"Аудио ёзувни тинглаш",ex_kbd:"Экран араб клавиатураси",ex_space:"Бўш жой",ex_clear:"Тозалаш",ex_show_result:"Натижани кўрсатиш",ex_type_ar2ru:"Луғат: арабча → таржима",ex_type_ru2ar:"Луғат: таржима → арабча",ex_type_listen:"Тинглаб тушуниш",ex_type_build:"Гап тузиш",ex_type_fill:"Бўш жойни тўлдириш",ex_type_compose:"Вазиятга мос ибора тузиш",ex_type_match:"Жуфтликларни мослаш",ex_type_grammar:"Грамматика",ex_type_dlg_comp:"Диалогни тушуниш",ex_type_read_comp:"Матнни тушуниш",ex_type_translate:"Гап таржимаси",ex_type_writing:"Ёзма машқ",ex_type_pron:"Талаффуз ва нутқ",ex_final_badge:"⭐ Ёрдамсиз текширув",ex_scope_placement:"Кириш тести",ex_scope_chapter:"Боб имтиҳони",ex_scope_module:"Модул имтиҳони",ex_scope_level:"Даража якуний имтиҳони",ex_scope_custom:"Устоз имтиҳони",prof_mode_group:"Устоз билан гуруҳда",prof_mode_solo:"Мустақил таълим",prof_btn_settings:"Профил созламалари",prof_total_prog:"Дастур бўйича умумий натижа",prof_golden_lessons:"Олтин дарслар (90%+)",prof_vocab_title:"Сўз бойлиги",prof_vocab_sub:"Ёдланган · Мустаҳкамлашда",prof_exams_title:"Имтиҳонлар ва тестлар",prof_exams_sub:"Топширилган · Уринишлар",prof_activity_title:"Фаоллик ва тажриба",prof_activity_sub:"Жами: {x} XP · Бугун: +{t}",prof_opened_of:"Очилган",prof_history_title:"Машғулотлар тарихи",prof_history_empty:"Дарс, кунлик меъёр ёки имтиҳонни якунланг — машғулотларингиз тарихи шу ерда чиқади.",prof_params_title:"Таълим ва безак созламалари",prof_params_desc:"Ранг мавзуси, араб шрифти ўлчами, интерфейс тилини ўзгартиринг ёки даража тестини қайта топширинг.",prof_open_settings:"Созламаларни очиш",prof_check_level:"Даражани текшириш",les_vocab_practice_title:"Дарс сўзларини Машқда мустаҳкамлаш",les_vocab_practice_btn:"Дарс сўзларини машқ қилиш →",les_roots_nav:"🌿 Дарснинг араб ўзаклари:",les_in_practice:"✓ Машқда",les_gram_compare:"Тузилмаларни солиштириш",les_gram_examples:"Овозли мисоллар",les_final_title:"⭐ Дарснинг ёрдамсиз якуний текшируви",les_final_start:"Текширувни бошлаш",gate_open_after:"«{name}» якунлангандан кейин очилади (≥ 80%).",gate_pass_lesson:"«{name}» дарсининг якуний текширувини {pct}%+ га топширинг",gate_ch_lessons:"Дарслар",gate_ch_words:"Машқдаги сўзлар",gate_ch_exam:"Боб имтиҳони",gate_exam_open:"Очиқ",gate_exam_passed:"Топширилди",gate_need_more:"яна {n} та керак",gate_ch_exam_hint:"Боб имтиҳони дарслар ва 70% сўзлардан кейин очилади",gate_reach_ch:"Аввал «Таълим» бўлимида ушбу бобга етиб боринг.",gate_reach_mod:"Аввал «Таълим» бўлимида ушбу модулни очинг.",gate_complete_mods:"Якуний имтиҳонни очиш учун барча модулларни якунланг ({done}/{tot}).",gate_level_exam_badge:"Даража якуний босқичи",gate_level_exam_done:"✓ Даража якуний имтиҳони топширилди",gate_level_exam_open:"Якуний имтиҳон очиқ",ex_card_meta:"{q} тагача савол · {m} дақ. · Ўтиш бали {p}% (+40 XP).",ex_card_locked_btn:"Ўқиш давомида очилади",ex_card_start_btn:"Имтиҳонни бошлаш →",ex_card_retake_btn:"Қайта топшириш →",ex_passed_badge:"✓ Топширилди",ex_best_badge:"Энг яхши",ex_history_title:"📜 Имтиҳон уринишларингиз тарихи",ex_history_empty:"Сиз ҳали имтиҳон топширмагансиз. Кириш тести ёки биринчи боб имтиҳонидан бошланг.",ex_col_exam:"Имтиҳон",ex_col_try:"Уриниш",ex_col_res:"Натижа",ex_col_status:"Ҳолат",ex_col_date:"Сана",hw_group_title:"👨‍🏫 Устоз ўқув гуруҳи",hw_group_solo_desc:"Ҳозирча мустақил ўрганмоқдасиз. Агар устозингиз бўлса, 6 хонали гуруҳ кодини киритинг:",hw_group_code_ph:"ГУРУҲ КОДИ",hw_group_join:"Гуруҳга қўшилиш",ach_1_t:"Биринчи қадам",ach_1_s:"Дастурнинг биринчи дарси якунланди",ach_2_t:"Олтин стандарт",ach_2_s:"Дарс ёрдамсиз 90%+ га топширилди",ach_3_t:"Бардавомлик",ach_3_s:"Кетма-кет 3+ кунлик машғулот",ach_4_t:"Бой луғат",ach_4_s:"25+ арабча сўз мустаҳкамланди",ach_5_t:"Синовдан ўтилди",ach_5_s:"Назорат имтиҳони муваффақиятли топширилди",ach_6_t:"Модул ўзлаштирилди",ach_6_s:"Курснинг 12+ дарси якунланди",src_norm:"Кунлик сўз меъёри",src_training:"Кун машқи",src_lesson:"Дарс текшируви",src_skill:"Кўникма машқи",src_exam:"Имтиҳон топширилди",src_hw:"Уй вазифаси",srs_approx_min:"~{m} дақ/кун",auth_signed_out:"Сиз аккаунтдан чиқдингиз.",ex_loading:"Имтиҳонлар ва кириш тести юкланмоқда…",ex_abort:"← Имтиҳондан чиқиш",ex_pass_pct:"Ўтиш бали",ex_placement_badge:"Кириш диагностикаси",ex_placement_title:"Асосни билсангиз, бошидан бошламанг",ex_placement_desc:"Диагностик тестдан ўтинг (саломлашиш ва исм гапидан феъллар, изофа, إِنَّ / كَانَ юкламалари ва матн ўқишгача). Тизим даражангизни аниқлаб, дастурни сизга мослаб беради.",ex_placement_btn:"Даражамни аниқлаш",ex_placement_retake:"Диагностикани қайта топшириш",ex_filter_all:"Барча имтиҳонлар",ex_filter_chapter:"Бобдан кейин",ex_filter_module:"Модулдан кейин",ex_filter_level:"Даражадан кейин",ex_filter_custom:"Устоз имтиҳонлари",ex_start_now:"Имтиҳонни бошлаш →",ex_active_hint:"Имтиҳон давомида ёрдам ва тўғри жавоблар яширин бўлади. Тўлиқ натижа ва хатолар таҳлили барча саволларга ({n}) жавоб бергач очилади.",ex_preparing:"Имтиҳон билети тайёрланмоқда…",ex_no_questions:"Бу имтиҳонда ҳозирча эълон қилинган саволлар йўқ.",ex_start_err:"Имтиҳонни бошлаб бўлмади",ex_load_err:"Имтиҳонларни юклашда хатолик",ex_diag_result:"🎯 Кириш диагностикаси натижаси",ex_diag_rec_start:"Тавсия этилган бошланиш",ex_diag_of:"дан",ex_diag_apply:"✓ «{lv}» ни жорий даражам сифатида белгилаш",ex_diag_guest_apply:"✓ «{lv}» ни ҳозир қўллаш",ex_diag_signin:"Кириш ва аккаунтда сақлаш",ex_back_hub:"Имтиҳонлар рўйхатига",ex_diag_applied:"✓ Жорий ўқув даражангиз белгиланди",ex_diag_guest_applied:"✓ Ушбу қурилмада даража қўлланди",ex_passed_banner:"✓ Имтиҳон муваффақиятли топширилди! (чегара {pct}%)",ex_failed_banner:"✕ Имтиҳон ҳали топширилмади (камида {pct}% керак)",ex_attempt_saved:"{n}-уриниш сақланди",ex_passed_desc:"Табриклаймиз! Имтиҳонни илк бор муваффақиятли топширганда +40 XP берилади.",ex_failed_desc:"Қуйидаги хатолар таҳлилини кўриб чиқинг, дарс материалини такрорланг ва қайта топширинг.",ex_return_list:"← Имтиҳонларга қайтиш",ex_ready_badge:"Босқич назорати топширишга тайёр",ex_ready_desc:"Вақт лимити {min} дақ. · Ўтиш бали {pct}% — топширгач дастурнинг кейинги босқичи очилади.",ex_rec_badge:"Тавсия",ex_status_passed:"✓ Топширилди",ex_status_failed:"Топширилмади",ex_default_name:"Имтиҳон",les_gender_m:"м.ж.",les_gender_f:"а.ж.",les_quran_cite:"Қуръони Карим · {num}-сура «{name}», {ayah}-оят",les_hadith_cite:"Ҳадис · {col}{num} ({grade})",les_hadith_sahih:"саҳиҳ (ишончли)",les_passed_badge:"✓ Дарс ўтилди ({pct}%) · Кейинги босқич очилди",les_failed_badge:"Ҳали ўтилмади ({pct}%, камида {need}% керак)",les_passed_desc:"Ажойиб натижа! Энди дарс сўзларини Машқ бўлимида мустаҳкамланг (кейинги бобга ўтиш учун боб сўзларининг ≥ 70% керак) ёки модул дарсларига қайтинг.",les_failed_desc:"Қуйидаги хатолар таҳлилини кўриб чиқинг ва кейинги дарсни очиш учун текширувни {need}%+ натижа билан қайта топширинг.",les_practice_words_btn:"Дарс сўзларини мустаҳкамлаш →",les_back_module_btn:"← Модул дарсларига",ex_golden_badge:"⭐ Дарснинг олтин натижаси!",ex_check_done_badge:"Текширув якунланди",ex_practice_done_badge:"Машқ якунланди",ex_correct_of:"Тўғри жавоблар: {tot} тадан {ok} та.",ex_golden_hint:"Дарсни олтин натижа билан ёпиш учун ёрдамсиз 90% ва ундан юқори балл тўпланг.",ex_mistakes_title:"Йўл қўйилган хатолар таҳлили ({n})",ex_your_answer:"Сизнинг жавобингиз",ex_correct_answer:"Тўғри жавоб",home_staff_admin:"Администратор ва устоз иш қуроллари",home_staff_teacher:"Устоз иш қуроллари",home_staff_desc_admin:"Гуруҳларни бошқариш, вазифаларни текшириш, курс муҳаррири ва Аудиостудияга тезкор кириш.",home_staff_desc_teacher:"Гуруҳларни бошқариш ва вазифаларни текширишга тезкор кириш.",home_btn_teacher:"Устоз кабинети",home_btn_admin:"Бошқарув панели",prof_sign_out:"Чиқиш",prof_settings:"Созламалар",prof_achievements:"Ютуқлар",prof_rec:"Тавсия",prof_staff_badge:"Бошқарув ва ўқитиш",prof_staff_title_admin:"Администратор ва устоз панели",prof_staff_desc_admin:"Курслар, дарслар, исломий манбалар, таржималар, Аудиостудия, ўқувчилар ва эфирларни бошқариш.",prof_staff_desc_teacher:"Ўқув гуруҳларини бошқариш, уй вазифаларини текшириш, имтиҳонлар тайинлаш ва эфирлар ўтказиш.",alpha_empty:"Алифбо материаллари ҳали қўшилмаган.",alpha_form_isolated:"Алоҳида",alpha_form_initial:"Бошида",alpha_form_medial:"Ўртасида",alpha_form_final:"Охирида",alpha_connects_both:"✓ Ҳар икки томондан уланади",alpha_no_connect_left:"⊘ Чап томондан уланмайди",alpha_sound_prefix:"Талаффузи",alpha_positions_title:"Сўздаги 4 кўриниши (ёзиш учун босинг):",alpha_syllables_title:"Қисқа унлилар билан бўғинларни ўқиш (эшитиш учун босинг):",alpha_tracing_title:"✍️ Интерактив ҳуснихат (ўнгдан чапга ёзамиз ←)",alpha_tracing_hint:"«{g}» шаклини бармоқ, стилус ёки сичқонча билан чизиқ бўйлаб чизинг.",alpha_clear_sheet:"Вароқни тозалаш",alpha_rtl_arrow:"← ёзиш йўналиши ўнгдан чапга",alpha_harakat_title:"Уч қисқа унли (ҳаракатлар)"},tt:{nav_home:"Баш бит",nav_study:"Уку",nav_study_mobile:"Уку",nav_practice:"Күнекмә",nav_exams:"Имтиханнар",nav_exams_mobile:"Имтихан",nav_profile:"Профиль",nav_program:"Программа һәм дәресләр",nav_words:"Сүзләр һәм көнлек норма",nav_skills:"5 Күнекмә",nav_live_teacher:"Видеосыйныф",nav_live_student:"Эфир",nav_cabinet:"Шәхси кабинет",nav_teacher:"Укытучы",nav_admin:"Идарә",sign_in:"Керү",settings:"Көйләүләр",loading:"Йөкләнә…",role_student:"Укучы",role_teacher:"Укытучы",role_admin:"Администратор",notifications:"Хәбәрләр",auth_subtitle:"Гарәп телен эзлекле өйрәнү юлы — беренче диалоглардан алып беренчел чыганакларга кадәр",auth_pill_1:"Дәрәҗәләр һәм җанлы диалоглар",auth_pill_2:"Студия тавышы һәм Коръән",auth_pill_3:"Сүзлек, 5 күнекмә һәм имтиханнар",auth_choose_lang:"Уку теле",auth_title_signin:"Шәхси кабинетка керү",auth_title_signup:"Теркәлү",auth_title_forgot:"Серсүзне торгызу",auth_desc_signin:"Уку программасын, шәхси сүзлекне, күнекмәләрне һәм имтиханнарны ачу өчен керегез.",auth_desc_forgot:"Электрон почтагызны языгыз — яңа серсүз кую өчен сылтама җибәрербез.",auth_btn_google:"Google аша дәвам итү",auth_or_email:"яки почта аша",auth_label_name:"Исем һәм фамилия",auth_label_email:"Электрон почта",auth_label_pass:"Серсүз",auth_btn_signin:"Керү",auth_btn_signup:"Теркәлү",auth_btn_forgot:"Серсүзне яңарту сылтамасын җибәрү",auth_toggle_signup:"Аккаунт ачу",auth_toggle_signin:"Аккаунтым бар",auth_back_signin:"← Керүгә кайту",auth_forgot_link:"Серсүзне оныттыгызмы?",auth_privacy:"Хосусыйлык сәясәте",ob_title:"Ничек укырга җыенасыз?",ob_subtitle:"Уңайлы форматны сайлагыз — шәхси кабинетыгызны шундук көйләрбез.",ob_solo_title:"Мөстәкыйль уку",ob_solo_desc:"Ирекле график, көнлек сүз нормасы, дәресләрне эзлекле ачу, 5 күнекмә һәм имтиханнар.",ob_solo_cta:"Мөстәкыйль башлау",ob_group_title:"Укытучыдан төркем кодым бар",ob_group_desc:"Уку төркеменә кушылыгыз: өй эшләре, остаз тикшерүе, хәбәрләр һәм җанлы «Эфир».",ob_code_placeholder:"Төркем коды (мәсәлән: A1B2C3)",ob_code_submit:"Төркемгә кушылу",ob_footer_note:"Форматны теләсә кайсы вакытта «Профиль» бүлегендә үзгәртеп була.",ob_invite_detected:"Укытучыдан чакыру коды табылды — түбәндәге төймәгә басыгыз!",set_color:"Төс",set_mode:"Тема режимы",set_mode_auto:"Системадагыча",set_mode_light:"Якты",set_mode_dark:"Караңгы",set_lesson_font:"Дәрес тексты шрифты",set_ar_font:"Гарәп шрифты",set_text_scale:"Дәрестә текст зурлыгы",set_scale_normal:"Гадәти",set_scale_large:"Эрерәк",set_scale_xlarge:"Зур",set_lang_label:"Интерфейс һәм тәрҗемә теле",set_name:"Исем",set_name_placeholder:"Исемегез",set_save:"Саклау",set_group:"Төркем",set_solo:"Мөстәкыйль",set_study_group:"Уку төркеме",set_notif_on:"Кабызу",set_notif_off:"Сүндерү",set_notif_hint:"Укытучы хәбәрләре, яңа биремнәр һәм вакыт искәртүләре.",set_done:"Әзер",set_delete_account:"Аккаунтны бетерү",set_lang_changed:"Тел үзгәртелде",set_name_saved:"Исем сакланды!",set_c_indigo:"Индиго",set_c_emerald:"Зөбәрҗәт",set_c_sand:"Ком",set_c_sea:"Диңгез",set_c_garnet:"Анар",set_c_night:"Төн һәм алтын",set_f_normal:"Гадәти",set_f_book:"Китапча",set_f_acad:"Академик",set_f_calm:"Тыныч",set_f_default:"төп",set_notif_status_on:"Бу җайланмада кабызылган",set_notif_status_off:"Бу җайланмада сүндерелгән",set_notif_status_denied:"Браузер көйләүләрендә тыелган",set_notif_status_unsup:"Бу браузерда хупланмый",page_title:"Arabic Room — гарәп теле белем бирү платформасы",home_badge:"Arabic Room · Уку программасы",home_cur_level:"Хәзерге дәрәҗә",home_hero_title:"Әссәламү галәйкүм",home_hero_sub:"Һәр дәрес — гарәп телен аңлауга ышанычлы адым.",home_progress_level:"Хәзерге дәрәҗә нәтиҗәсе",home_lessons_of:"дәрестән",home_continue:"Укуны дәвам итү",home_goto_study:"Укуга күчү",home_daily_norm:"Көнлек норма",home_daily_norm_done:"Көнлек норма үтәлде",home_placement:"Дәрәҗәне билгеләү",home_cur_lesson:"Хәзерге дәрес",home_words_of_day:"Көн сүзләре һәм кабатлау",home_great_streak:"Шәп даимилек!",home_open_words_practice:"Сүзләр күнекмәсен ачу →",home_next_step:"Киләсе адым",home_continue_lesson:"Дәресне дәвам итү →",home_achievements:"Соңгы казанышлар",home_lessons_passed:"Үтелгән дәресләр",home_words_and_exams:"Сүзләр һәм имтиханнар",home_streak_and_xp:"Серия һәм тәҗрибә",home_live_badge:"Туры эфир",home_live_title:"Эфир һәм җанлы дәресләр",home_live_btn:"Эфирга күчү →",home_all_levels:"Барлык дәрәҗәләр →",home_open_module:"Модульне ачу →",home_locked:"Ябык",home_in_order:"Чират белән",home_completed:"Тәмамланган",home_passed_of:"Үтелде",home_upcoming_title:"Киләсе ачык дәресләр",home_upcoming_sub:"Хәзерге программагызның иң якын дәресеннән дәвам итегез",home_rec_daily_badge:"Көнлек ритм",home_rec_daily_title:"Көнлек норма: {n} яңа сүз һәм кабатлау",home_rec_daily_setup:"Көнлек сүз нормасын көйләгез",home_rec_daily_desc:"Даими интерваллы кабатлау гарәп сүзләрен һәм тамырларын хәтердә нык саклый.",home_rec_daily_cta:"Норманы үтәү →",home_rec_start_badge:"Уку башы",home_rec_start_title:"Дәрәҗәгезне 5 минутта төгәл билгеләгез",home_rec_start_desc:"Кереш диагностикасы уку һәм төп грамматиканы тикшереп, сезгә туры килгән дәрәҗәне сайларга ярдәм итә.",home_rec_start_cta:"Дәрәҗә тестын узу →",home_unit_words_day:"сүз/көн",home_unit_words:"сүз",home_unit_exams:"имт.",home_unit_days:"көн",home_unit_ch:"бүл.",home_unit_les:"дәр.",study_title:"Уку һәм уку программасы",study_sub:"Эзлекле уку: һәр киләсе дәрес, бүлек һәм модуль материал үзләштерелгән саен ачыла.",study_all_modules:"← Барлык модульләр",study_credited:"Үтәлде",study_objectives:"Модульнең уку максатлары",study_open_lessons:"Дәресләрне ачу →",study_chapter_done:"Бүлек тәмамланды",study_lesson_dialog:"Диалог",study_lesson_reading:"Текст",study_lesson_alphabet:"Язу",study_min:"мин",study_golden:"Алтын",study_passed:"Үтәлде",study_chapter_gate:"Бүлек чиге (киләсе бүлеккә күчү өчен):",study_practice_ch_words:"Бүлек сүзләрен ныгыту →",study_repeat_ch_words:"Бүлек сүзләрен кабатлау",study_take_ch_exam:"Бүлек имтиханын тапшыру →",study_retake_ch_exam:"Бүлек имтиханын яңадан тапшыру",study_module_exam_btn:"Модуль имтиханын тапшыру →",study_lessons_in_prog:"дәрес программада",study_module_word:"Модуль",les_back:"← Модуль дәресләренә",les_harakat_full:"Хәрәкәләр: барысы",les_harakat_endings:"Ахыргылары",les_harakat_plain:"Хәрәкәсез",les_tr_on:"Тәрҗемә: КАБЫЗ",les_tr_off:"Тәрҗемә: ЯШЕРЕН",les_tab_dialog:"📖 Диалог",les_tab_reading:"📜 Уку тексты",les_tab_dialog_text:"📖 Диалог һәм текст",les_tab_alphabet:"✍️ Хәрефләр һәм язу",les_tab_vocab:"🔤 Сүзлек",les_tab_grammar:"📐 Грамматика",les_tab_exercises:"🧩 Күнегүләр",les_tab_final:"⭐ Йомгаклау тикшерүе",les_main_course:"Төп курс",les_source_verified:"✓ Чыганак тикшерелгән · Әһле Сөннәт гакыйдәсе",les_reciter_husary:"🎙 Коръән укучы: шәех әл-Хөсари",les_listen:"Тыңлау",les_stop:"Туктату",les_play_all_dialog:"Бөтен диалогны тыңлау",les_play_all_text:"Бөтен текстны тыңлау",les_tr_paragraph:"Абзац белән",les_tr_sentences:"Җөмләләп",les_tr_divider:"✦ Текст тәрҗемәсе ✦",les_dialog_hint:"Аерым тыңлау өчен теләсә кайсы җөмләгә басыгыз яки эзлекле тыңлауны кабызыгыз.",les_reading_hint:"Гарәп текстын уңнан сулга китап бите кебек укыгыз: тыңлау өчен теләсә кайсы җөмләгә басыгыз.",prac_title:"Күнекмә һәм кабатлау",prac_sub:"Көнлек сүз нормасы, интерваллы кабатлау һәм ачык дәресләр буенча 5 күнекмә.",prac_sub_words:"Көнлек норма һәм сүзләр",prac_sub_skills:"5 күнекмә һәм биремнәр",prac_back_all:"← Барлык күнекмә юнәлешләре",prac_start_ex:"Күнегүләрне башлау →",skill_listening:"Тыңлап аңлау",skill_listening_desc:"Җанлы гарәп сөйләмен, диалогларны, текстларны һәм аудиодиктантларны тыңлап аңлау.",skill_speaking:"Сөйләү",skill_speaking_desc:"Авазлар әйтелеше (мәхрәҗ), диктор артыннан кабатлау һәм җөмлә төзү.",skill_reading:"Уку",skill_reading_desc:"Хәрефләрдән һәм хәрәкәләрдән алып диалог һәм китап текстларын аңлап укуга кадәр.",skill_writing:"Язу",skill_writing_desc:"Җөмлә җыю, гарәп теленә тәрҗемә итү һәм мөстәкыйль язма күнегү.",skill_grammar:"Грамматика һәм сүзлек",skill_grammar_desc:"Сүз байлыгы, гарәп тамырлары, килешләр, изафә һәм грамматик калыплар.",srs_dict_tab:"📖 Шәхси сүзлек",srs_stats_tab:"📊 Истә калдыру статистикасы",srs_how_many_words:"Көнгә ничә яңа сүз?",srs_pick_tier_sub:"Үзегезгә уңайлы темпны сайлагыз. Аны теләсә кайсы вакытта үзгәртеп була.",srs_cancel:"Кире кагу",srs_loading:"Сүзлек һәм кабатлау системасы йөкләнә…",srs_change_goal:"Дәрәҗәне үзгәртү",srs_tier_3:"Башлангыч",srs_tier_5:"Төп",srs_tier_7:"Югары",srs_tier_10:"Интенсив",srs_today_plan:"Бүген: {n} яңа сүз",srs_today_plan_rev:"Бүген: {n} яңа һәм {r} кабатлауга",srs_pass_steps_hint:"Көнлек норманы ябу һәм +50 балл алу өчен барлык адымнарны үтегез.",srs_step_intro:"Танышу",srs_step_speak:"Әйтелеш",srs_step_practice:"Күнекмә",srs_step_review:"Кабатлау",srs_step_final:"Йомгаклау тикшерүе",srs_start_norm:"Көнлек норманы башлау",srs_continue_norm:"Норманы дәвам итү →",srs_total_learned:"Барлыгы өйрәнелгән",srs_due_today:"бүген кабатлауга",srs_confirmed:"кабатлау белән ныгытылган",srs_waiting_review:"Кабатлауны көтә",srs_no_reviews:"Кабатлау юк, барысы да вакытында ✓",srs_norm_done_badge:"Бүгенге норма үтәлде",srs_extra_3:"Тагын 3 сүз",srs_train_badge:"Көн күнекмәсе",srs_train_done:"✓ Бүген үтәлде",srs_train_desc:"{n} сүз: яңа һәм авыррак бирелгән сүзләр. Күнекмә өчен +10 балл.",srs_train_btn:"Күнекмәне башлау",srs_train_again:"Тагын узу",srs_filter_all:"Барлык сүзләр",srs_filter_fav:"⭐ Сайланганнар",srs_filter_hard:"🔥 Авырлар",srs_filter_learning:"🌱 Өйрәнелә",srs_filter_learned:"✓ Өйрәнелгән",srs_drill_list:"🎯 Исемлекне кабатлау",srs_search_ph:"Тәрҗемә, гарәп сүзе, транскрипция яки тамыр буенча эзләү…",srs_empty_cat:"Бу бүлектә әлегә сүзләр юк.",srs_badge_new:"Яңа",srs_badge_learned:"✓ Өйрәнелгән",srs_badge_stage:"Этап",srs_badge_rev:"каб.",srs_badge_hard:"🔥 Авыр",srs_root:"Тамыр",srs_plural:"Күплек",quiz_listen_pick:"Сүзне тыңлагыз һәм тәрҗемәсен сайлагыз",quiz_pick_tr:"Сүзнең дөрес тәрҗемәсен сайлагыз",quiz_how_ar:"Гарәпчә ничек әйтелә?",quiz_rate_prompt:"Сүзне никадәр җиңел искә төшердегез? Киләсе кабатлау вакыты шуннан тора:",quiz_rate_hard:"Авыр",quiz_rate_ok:"Уртача",quiz_rate_easy:"Җиңел",quiz_next:"Алга →",quiz_saving:"Нәтиҗәләр саклана…",quiz_done:"тәмамланды!",quiz_correct_of:"Дөрес",quiz_accuracy:"төгәллек",quiz_new_word:"Яңа сүз",quiz_pron_word:"Әйтелеш: сүз",quiz_speak_hint:"Үрнәкне тыңлагыз һәм кычкырып 2 тапкыр кабатлагыз. Үзегезне тикшерү өчен тавышыгызны яздырыгыз.",quiz_rec_self:"🎙 Тавышны яздыру",quiz_rec_again:"🎙 Тагын яздыру",quiz_rec_stop:"■ Яздыруны туктату",quiz_know_already:"Бу сүзне беләм (кабатламаска)",quiz_to_speak:"Әйтелешкә →",quiz_to_practice:"Күнекмәгә →",quiz_session_words:"Сессия сүзләре",quiz_norm_done_title:"Бүгенге норма үтәлде!",quiz_extra_done_title:"Өстәмә сүзләр өйрәнелде!",stat_mastered:"Нык өйрәнелгән",stat_of_avail:"{n} ачык сүздән",stat_interval:"Интерваллы ныгытуда",stat_hard_fav:"Авыр: {h} · Сайланган: {f}",stat_accuracy:"Соңгы җаваплар төгәллеге",stat_streak_xp:"Көннәр сериясе: {s} · Балл: {x}",stat_memory_dist:"Сүз байлыгының хәтердә бүленеше",stat_mem_long:"✓ Өйрәнелгән һәм ныгытылган (7–180 көн)",stat_mem_short:"🌱 Башлангыч ныгыту (1–6 көн)",stat_mem_new:"📖 Программа чиратындагы яңа сүзләр",stat_history_title:"Кабатлау тарихы",stat_history_empty:"Тарих беренче Көнлек норма яки Көн күнекмәсеннән соң күренәчәк.",stat_col_word:"Сүз",stat_col_tr:"Тәрҗемә",stat_col_res:"Нәтиҗә",stat_col_stage:"Хәтер этабы",stat_col_date:"Вакыт һәм дата",stat_res_ok:"✓ Дөрес",stat_res_err:"✕ Хата",ex_check:"Тикшерү",ex_accept:"Җавапны кабул итү",ex_next_q:"Киләсе сорау →",ex_finish:"Тикшерүне тәмамлау",ex_ok:"✓ Дөрес!",ex_wrong:"✕ Игътибар итегез:",ex_right_answer:"Дөрес җавап",ex_tap_order:"Түбәндәге сүзләргә дөрес тәртиптә басыгыз…",ex_reading_text:"Уку тексты",ex_play_text:"Текстны тыңлау",ex_play_audio:"Язманы тыңлау",ex_kbd:"Экран гарәп клавиатурасы",ex_space:"Буш ара",ex_clear:"Чистарту",ex_show_result:"Нәтиҗәне күрсәтү",ex_type_ar2ru:"Сүзлек: гарәпчә → тәрҗемә",ex_type_ru2ar:"Сүзлек: тәрҗемә → гарәпчә",ex_type_listen:"Тыңлап аңлау",ex_type_build:"Җөмлә җыю",ex_type_fill:"Буш урынны тутыру",ex_type_compose:"Вазгыять буенча җөмлә төзү",ex_type_match:"Парларны туры китерү",ex_type_grammar:"Грамматика",ex_type_dlg_comp:"Диалогны аңлау",ex_type_read_comp:"Текстны аңлау",ex_type_translate:"Җөмләне тәрҗемә итү",ex_type_writing:"Язма күнегү",ex_type_pron:"Әйтелеш һәм сөйләм",ex_final_badge:"⭐ Ярдәмсез тикшерү",ex_scope_placement:"Кереш тесты",ex_scope_chapter:"Бүлек имтиханы",ex_scope_module:"Модуль имтиханы",ex_scope_level:"Дәрәҗә йомгаклау имтиханы",ex_scope_custom:"Укытучы имтиханы",prof_mode_group:"Укытучы белән төркемдә",prof_mode_solo:"Мөстәкыйль уку",prof_btn_settings:"Профиль көйләүләре",prof_total_prog:"Программа буенча гомуми нәтиҗә",prof_golden_lessons:"Алтын дәресләр (90%+)",prof_vocab_title:"Сүз байлыгы",prof_vocab_sub:"Өйрәнелгән · Ныгытуда",prof_exams_title:"Имтиханнар һәм тестлар",prof_exams_sub:"Уңышлы тапшырылган · Омтылышлар",prof_activity_title:"Активлык һәм тәҗрибә",prof_activity_sub:"Барлыгы: {x} XP · Бүген: +{t}",prof_opened_of:"Ачылган",prof_history_title:"Дәресләр тарихы",prof_history_empty:"Дәрес, көнлек норма яки имтиханны тәмамлагыз — шөгыльләр тарихы монда күренәчәк.",prof_params_title:"Уку һәм бизәлеш көйләүләре",prof_params_desc:"Төс темасын, гарәп шрифты зурлыгын, интерфейс телен үзгәртегез яки дәрәҗә тестын яңадан узыгыз.",prof_open_settings:"Көйләүләрне ачу",prof_check_level:"Дәрәҗәне тикшерү",les_vocab_practice_title:"Дәрес сүзләрен Күнекмәдә ныгыту",les_vocab_practice_btn:"Дәрес сүзләрен кабатлау →",les_roots_nav:"🌿 Дәреснең гарәп тамырлары:",les_in_practice:"✓ Күнекмәдә",les_gram_compare:"Төзелмәләрне чагыштыру",les_gram_examples:"Тавышлы мисаллар",les_final_title:"⭐ Дәреснең ярдәмсез йомгаклау тикшерүе",les_final_start:"Тикшерүне башлау",gate_open_after:"«{name}» тәмамланганнан соң ачыла (≥ 80%).",gate_pass_lesson:"«{name}» дәресенең йомгаклау тикшерүен {pct}%+ ка тапшырыгыз",gate_ch_lessons:"Дәресләр",gate_ch_words:"Күнекмәдәге сүзләр",gate_ch_exam:"Бүлек имтиханы",gate_exam_open:"Ачык",gate_exam_passed:"Тапшырылды",gate_need_more:"тагын {n} кирәк",gate_ch_exam_hint:"Бүлек имтиханы дәресләр һәм 70% сүздән соң ачыла",gate_reach_ch:"Башта «Уку» бүлегендә бу бүлеккә җитегез.",gate_reach_mod:"Башта «Уку» бүлегендә бу модульны ачыгыз.",gate_complete_mods:"Йомгаклау имтиханын ачу өчен барлык модульләрне тәмамлагыз ({done}/{tot}).",gate_level_exam_badge:"Дәрәҗәнең йомгаклау чиге",gate_level_exam_done:"✓ Дәрәҗә имтиханы тапшырылды",gate_level_exam_open:"Йомгаклау имтиханы ачык",ex_card_meta:"{q} биремгә кадәр · {m} мин. · Үтү балы {p}% (+40 XP).",ex_card_locked_btn:"Уку барышында ачылачак",ex_card_start_btn:"Имтиханны башлау →",ex_card_retake_btn:"Яңадан тапшыру →",ex_passed_badge:"✓ Тапшырылды",ex_best_badge:"Иң яхшы",ex_history_title:"📜 Имтихан омтылышлары тарихы",ex_history_empty:"Сез әле имтихан тапшырмадыгыз. Кереш тестыннан яки беренче бүлек имтиханыннан башлагыз.",ex_col_exam:"Имтихан",ex_col_try:"Омтылыш",ex_col_res:"Нәтиҗә",ex_col_status:"Статус",ex_col_date:"Дата",hw_group_title:"👨‍🏫 Укытучы төркеме",hw_group_solo_desc:"Хәзергә мөстәкыйль укыйсыз. Әгәр остазыгыз булса, 6 урынлы төркем кодын кертегез:",hw_group_code_ph:"ТӨРКЕМ КОДЫ",hw_group_join:"Төркемгә кушылу",ach_1_t:"Беренче адым",ach_1_s:"Программаның беренче дәресе тәмамланды",ach_2_t:"Алтын стандарт",ach_2_s:"Дәрес ярдәмсез 90%+ ка тапшырылды",ach_3_t:"Даимилек",ach_3_s:"Рәттән 3+ көн дәрес уку",ach_4_t:"Нык сүзлек",ach_4_s:"25+ гарәп сүзе ныгытылды",ach_5_t:"Сынау үтелде",ach_5_s:"Контроль имтихан уңышлы тапшырылды",ach_6_t:"Модуль үзләштерелде",ach_6_s:"Курсның 12+ дәресе үтелде",src_norm:"Көнлек сүз нормасы",src_training:"Көн күнекмәсе",src_lesson:"Дәрес тикшерүе",src_skill:"Күнекмә биреме",src_exam:"Имтихан тапшырылды",src_hw:"Өй эше",srs_approx_min:"~{m} мин/көн",auth_signed_out:"Сез аккаунттан чыктыгыз.",ex_loading:"Имтиханнар һәм кереш тесты йөкләнә…",ex_abort:"← Имтиханнан чыгу",ex_pass_pct:"Үтү балы",ex_placement_badge:"Кереш диагностикасы",ex_placement_title:"Нигезне белсәгез, иң баштан башламагыз",ex_placement_desc:"Диагностика тестын узыгыз (сәламләшү һәм исем җөмләсеннән алып фигыльләр, изафә, إِنَّ / كَانَ кисәкчәләре һәм текст укуга кадәр). Система дәрәҗәгезне билгеләп, программаны сезгә көйләп бирер.",ex_placement_btn:"Дәрәҗәмне билгеләү",ex_placement_retake:"Диагностиканы яңадан узу",ex_filter_all:"Барлык имтиханнар",ex_filter_chapter:"Бүлектән соң",ex_filter_module:"Модульдән соң",ex_filter_level:"Дәрәҗәдән соң",ex_filter_custom:"Укытучы имтиханнары",ex_start_now:"Имтиханны башлау →",ex_active_hint:"Имтихан вакытында ярдәм һәм дөрес җаваплар яшерен була. Тулы нәтиҗә һәм хаталарны тикшерү барлык сорауларга ({n}) җавап биргәч ачылачак.",ex_preparing:"Имтихан билеты әзерләнә…",ex_no_questions:"Бу имтиханда әлегә бастырылган сораулар юк.",ex_start_err:"Имтиханны башлап булмады",ex_load_err:"Имтиханнарны йөкләүдә хата",ex_diag_result:"🎯 Кереш диагностикасы нәтиҗәсе",ex_diag_rec_start:"Тәкъдим ителгән башлангыч",ex_diag_of:"дән",ex_diag_apply:"✓ «{lv}» дәрәҗәсен минем агымдагы дәрәҗәм итеп кую",ex_diag_guest_apply:"✓ «{lv}» дәрәҗәсен хәзер куллану",ex_diag_signin:"Керү һәм аккаунтта саклау",ex_back_hub:"Имтиханнар исемлегенә",ex_diag_applied:"✓ Сезнең агымдагы уку дәрәҗәгез билгеләнде",ex_diag_guest_applied:"✓ Бу җайланмада дәрәҗә кулланылды",ex_passed_banner:"✓ Имтихан уңышлы тапшырылды! (чик {pct}%)",ex_failed_banner:"✕ Имтихан әлегә тапшырылмады (кимендә {pct}% кирәк)",ex_attempt_saved:"{n} нче омтылыш сакланды",ex_passed_desc:"Котлыйбыз! Имтиханны беренче тапкыр уңышлы тапшырганда +40 тәҗрибә балы өстәлә.",ex_failed_desc:"Түбәндәге хаталарны карап чыгыгыз, дәрес материалын кабатлагыз һәм имтиханны яңадан тапшырып карагыз.",ex_return_list:"← Имтиханнарга кайту",ex_ready_badge:"Арадаш тикшерү тапшыруга әзер",ex_ready_desc:"Вакыт чиге {min} мин. · Үтү балы {pct}% — тапшыргач программаның киләсе этабы ачыла.",ex_rec_badge:"Тәкъдим",ex_status_passed:"✓ Тапшырылды",ex_status_failed:"Тапшырылмады",ex_default_name:"Имтихан",les_gender_m:"ир.з.",les_gender_f:"хат.з.",les_quran_cite:"Изге Коръән · {num} нче сүрә «{name}», {ayah} нче аять",les_hadith_cite:"Хәдис · {col}{num} ({grade})",les_hadith_sahih:"сахих (ышанычлы)",les_passed_badge:"✓ Дәрес кабул ителде ({pct}%) · Киләсе адым ачылды",les_failed_badge:"Әлегә үтелмәде ({pct}%, кимендә {need}% кирәк)",les_passed_desc:"Бик яхшы нәтиҗә! Хәзер дәрес сүзләрен Күнекмә бүлегендә ныгытыгыз (киләсе бүлеккә күчү өчен бүлек сүзләренең ≥ 70% кирәк) яки модуль дәресләренә кайтыгыз.",les_failed_desc:"Түбәндәге хаталарны карап чыгыгыз һәм киләсе дәресне ачу өчен тикшерүне {need}%+ нәтиҗә белән яңадан узыгыз.",les_practice_words_btn:"Дәрес сүзләрен ныгыту →",les_back_module_btn:"← Модуль дәресләренә",ex_golden_badge:"⭐ Дәреснең алтын нәтиҗәсе!",ex_check_done_badge:"Тикшерү тәмамланды",ex_practice_done_badge:"Күнекмә тәмамланды",ex_correct_of:"Дөрес җаваплар: {tot} дән {ok}.",ex_golden_hint:"Дәресне алтын нәтиҗәгә ябу өчен ярдәмсез 90% һәм аннан югарырак балл җыегыз.",ex_mistakes_title:"Җибәрелгән хаталарны тикшерү ({n})",ex_your_answer:"Сезнең җавабыгыз",ex_correct_answer:"Дөрес җавап",home_staff_admin:"Администратор һәм укытучы кораллары",home_staff_teacher:"Укытучы кораллары",home_staff_desc_admin:"Төркемнәр белән идарә итү, биремнәрне тикшерү, курс редакторы һәм Аудиостудиягә тиз керү.",home_staff_desc_teacher:"Төркемнәр белән идарә итү һәм биремнәрне тикшерүгә тиз керү.",home_btn_teacher:"Укытучы кабинеты",home_btn_admin:"Идарә итү",prof_sign_out:"Чыгу",prof_settings:"Көйләүләр",prof_achievements:"Казанышлар",prof_rec:"Киңәш",prof_staff_badge:"Идарә итү һәм укыту",prof_staff_title_admin:"Администратор һәм укытучы панеле",prof_staff_desc_admin:"Курслар, дәресләр, ислам чыганаклары, тәрҗемәләр, Аудиостудия, укучылар һәм эфирлар белән идарә итү.",prof_staff_desc_teacher:"Уку төркемнәре белән идарә итү, өй эшләрен тикшерү, имтиханнар билгеләү һәм эфирлар үткәрү.",alpha_empty:"Әлифба материаллары әле өстәлмәгән.",alpha_form_isolated:"Аерым",alpha_form_initial:"Башта",alpha_form_medial:"Уртада",alpha_form_final:"Ахырда",alpha_connects_both:"✓ Ике яктан да тоташа",alpha_no_connect_left:"⊘ Сул яктан тоташмый",alpha_sound_prefix:"Яңгырашы",alpha_positions_title:"Сүздәге 4 рәвеше (язу өчен басыгыз):",alpha_syllables_title:"Кыска сузыклар белән иҗекләрне уку (ишетү өчен басыгыз):",alpha_tracing_title:"✍️ Интерактив язу (уңнан сулга язабыз ←)",alpha_tracing_hint:"«{g}» рәвешен бармак, стилус яки тычкан белән юл буйлап йөртеп языгыз.",alpha_clear_sheet:"Битне чистарту",alpha_rtl_arrow:"← язу юнәлеше уңнан сулга",alpha_harakat_title:"Өч кыска сузык (хәрәкәләр)"},tg:{nav_home:"Асосӣ",nav_study:"Омӯзиш",nav_study_mobile:"Омӯзиш",nav_practice:"Машқ",nav_exams:"Имтиҳонҳо",nav_exams_mobile:"Имтиҳон",nav_profile:"Профил",nav_program:"Барнома ва дарсҳо",nav_words:"Калимаҳо ва меъёри рӯз",nav_skills:"5 Малака",nav_live_teacher:"Видеосинф",nav_live_student:"Эфир",nav_cabinet:"Утоқи шахсӣ",nav_teacher:"Омӯзгор",nav_admin:"Идоракунӣ",sign_in:"Воридшавӣ",settings:"Танзимот",loading:"Боргирӣ…",role_student:"Донишҷӯ",role_teacher:"Омӯзгор",role_admin:"Маъмур",notifications:"Огоҳиномаҳо",auth_subtitle:"Роҳи низомманди омӯзиши забони арабӣ — аз нахустин муколамаҳо то сарчашмаҳои аслӣ",auth_pill_1:"Сатҳҳо ва муколамаҳои зинда",auth_pill_2:"Садогузории студиявӣ ва Қуръон",auth_pill_3:"Луғат, 5 малака ва имтиҳонҳо",auth_choose_lang:"Забони омӯзиш",auth_title_signin:"Воридшавӣ ба утоқи шахсӣ",auth_title_signup:"Сабти ном",auth_title_forgot:"Барқароркунии рамз",auth_desc_signin:"Барои кушодани барномаи таълимӣ, луғати шахсӣ, машқҳо ва имтиҳонҳо ворид шавед.",auth_desc_forgot:"Почтаи электронии худро ворид кунед — мо пайванди ивази рамзро мефиристем.",auth_btn_google:"Идома додан бо Google",auth_or_email:"ё тавассути почта",auth_label_name:"Ном ва насаб",auth_label_email:"Почтаи электронӣ",auth_label_pass:"Рамзи убур",auth_btn_signin:"Ворид шудан",auth_btn_signup:"Сабти ном кардан",auth_btn_forgot:"Фиристодани пайванди барқароркунӣ",auth_toggle_signup:"Сохтани аккаунт",auth_toggle_signin:"Аллакай аккаунт дорам",auth_back_signin:"← Бозгашт ба воридшавӣ",auth_forgot_link:"Рамзро фаромӯш кардед?",auth_privacy:"Сиёсати махфият",ob_title:"Чӣ гуна омӯхтан мехоҳед?",ob_subtitle:"Формати мувофиқро интихоб кунед — мо утоқи шахсии шуморо мувофиқан танзим мекунем.",ob_solo_title:"Омӯзиши мустақилона",ob_solo_desc:"Ҷадвали озод, меъёри рӯзонаи калимаҳо, кушодани марҳилавии дарсҳо, 5 малака ва имтиҳонҳо.",ob_solo_cta:"Мустақилона оғоз кардан",ob_group_title:"Аз устоз рамзи гурӯҳ дорам",ob_group_desc:"Ба гурӯҳи таълимӣ пайваст шавед: вазифаҳои хонагӣ, санҷиши устоз, огоҳиномаҳо ва «Эфир»-и зинда.",ob_code_placeholder:"Рамзи гурӯҳ (масалан: A1B2C3)",ob_code_submit:"Пайваст шудан ба гурӯҳ",ob_footer_note:"Форматро ҳар вақт дар бахши «Профил» иваз кардан мумкин аст.",ob_invite_detected:"Рамзи даъвати устоз ёфт шуд — тугмаи зерро пахш кунед!",set_color:"Ранг",set_mode:"Реҷаи мавзӯъ",set_mode_auto:"Мисли система",set_mode_light:"Равшан",set_mode_dark:"Торик",set_lesson_font:"Ҳуруфи матни дарсҳо",set_ar_font:"Ҳуруфи арабӣ",set_text_scale:"Андозаи матни дарсҳо",set_scale_normal:"Муқаррарӣ",set_scale_large:"Калонтар",set_scale_xlarge:"Калон",set_lang_label:"Забони интерфейс ва тарҷумаҳо",set_name:"Ном",set_name_placeholder:"Номи шумо",set_save:"Захира кардан",set_group:"Гурӯҳ",set_solo:"Мустақилона",set_study_group:"Гурӯҳи таълимӣ",set_notif_on:"Фаъол кардан",set_notif_off:"Хомӯш кардан",set_notif_hint:"Паёмҳои омӯзгор, вазифаҳои нав ва ёдоварии муҳлат.",set_done:"Тайёр",set_delete_account:"Нест кардани аккаунт",set_lang_changed:"Забон иваз карда шуд",set_name_saved:"Ном захира шуд!",set_c_indigo:"Индиго",set_c_emerald:"Зумуррад",set_c_sand:"Рег",set_c_sea:"Баҳр",set_c_garnet:"Анор",set_c_night:"Шаб ва тилло",set_f_normal:"Муқаррарӣ",set_f_book:"Китобӣ",set_f_acad:"Академӣ",set_f_calm:"Ором",set_f_default:"пешфарз",set_notif_status_on:"Дар ин дастгоҳ фаъол аст",set_notif_status_off:"Дар ин дастгоҳ хомӯш аст",set_notif_status_denied:"Дар танзимоти браузер манъ шудааст",set_notif_status_unsup:"Дар ин браузер дастгирӣ намешавад",page_title:"Arabic Room — платформаи таълимии забони арабӣ",home_badge:"Arabic Room · Барномаи таълимӣ",home_cur_level:"Сатҳи ҷорӣ",home_hero_title:"Ассалому алайкум",home_hero_sub:"Ҳар як дарс — қадами устувор ба сӯи фаҳмиши забони арабӣ.",home_progress_level:"Пешрафти сатҳи ҷорӣ",home_lessons_of:"аз",home_continue:"Идома додани омӯзиш",home_goto_study:"Гузаштан ба омӯзиш",home_daily_norm:"Меъёри рӯз",home_daily_norm_done:"Меъёри рӯз иҷро шуд",home_placement:"Муайян кардани сатҳ",home_cur_lesson:"Дарси ҷорӣ",home_words_of_day:"Калимаҳои рӯз ва такрор",home_great_streak:"Мунтазамии олӣ!",home_open_words_practice:"Кушодани машқи калимаҳо →",home_next_step:"Қадами навбатӣ",home_continue_lesson:"Идомаи дарс →",home_achievements:"Дастовардҳои охирин",home_lessons_passed:"Дарсҳои гузашта",home_words_and_exams:"Калимаҳо ва имтиҳонҳо",home_streak_and_xp:"Силсила ва таҷриба",home_live_badge:"Эфири мустақим",home_live_title:"Эфир ва дарсҳои зинда",home_live_btn:"Гузаштан ба Эфир →",home_all_levels:"Ҳамаи сатҳҳо →",home_open_module:"Кушодани модул →",home_locked:"Пӯшида",home_in_order:"Бо навбат",home_completed:"Анҷом ёфт",home_passed_of:"Гузашта",home_upcoming_title:"Дарсҳои дастраси навбатӣ",home_upcoming_sub:"Аз наздиктарин дарси барномаи ҷории худ идома диҳед",home_rec_daily_badge:"Ритми рӯзона",home_rec_daily_title:"Меъёри рӯз: {n} калимаи нав ва такрор",home_rec_daily_setup:"Меъёри рӯзонаи калимаҳоро танзим кунед",home_rec_daily_desc:"Такрори мунтазами фосилавӣ луғат ва решаҳои арабиро дар хотираи фаъол нигоҳ медорад.",home_rec_daily_cta:"Иҷрои меъёр →",home_rec_start_badge:"Оғози омӯзиш",home_rec_start_title:"Сатҳи дақиқи худро дар 5 дақиқа муайян кунед",home_rec_start_desc:"Санҷиши воридшавӣ хониш ва грамматикаи асосиро месанҷад, то аз сатҳи мувофиқ оғоз намоед.",home_rec_start_cta:"Гузаштани санҷиш →",home_unit_words_day:"калима/рӯз",home_unit_words:"кал.",home_unit_exams:"имт.",home_unit_days:"рӯз",home_unit_ch:"боб",home_unit_les:"дарс",study_title:"Омӯзиш ва барномаи таълимӣ",study_sub:"Омӯзиши марҳилавӣ: ҳар дарс, боб ва модули навбатӣ пас аз азхудкунии мавод кушода мешавад.",study_all_modules:"← Ҳамаи модулҳо",study_credited:"Қабул шуд",study_objectives:"Ҳадафҳои таълимии модул",study_open_lessons:"Кушодани дарсҳо →",study_chapter_done:"Боб анҷом ёфт",study_lesson_dialog:"Муколама",study_lesson_reading:"Матн",study_lesson_alphabet:"Хат",study_min:"дақ",study_golden:"Тиллоӣ",study_passed:"Қабул шуд",study_chapter_gate:"Марҳилаи боб (барои гузаштан ба боби навбатӣ):",study_practice_ch_words:"Мустаҳкам кардани калимаҳои боб →",study_repeat_ch_words:"Такрори калимаҳои боб",study_take_ch_exam:"Супоридани имтиҳони боб →",study_retake_ch_exam:"Бозсупории имтиҳони боб",study_module_exam_btn:"Супоридани имтиҳони модул →",study_lessons_in_prog:"дарс дар барнома",study_module_word:"Модул",les_back:"← Ба дарсҳои модул",les_harakat_full:"Ҳаракатҳо: ҳама",les_harakat_endings:"Анҷомаҳо",les_harakat_plain:"Бе ҳаракат",les_tr_on:"Тарҷума: ФАЪОЛ",les_tr_off:"Тарҷума: ПИНҲОН",les_tab_dialog:"📖 Муколама",les_tab_reading:"📜 Матни хониш",les_tab_dialog_text:"📖 Муколама ва матн",les_tab_alphabet:"✍️ Ҳарфҳо ва хат",les_tab_vocab:"🔤 Луғат",les_tab_grammar:"📐 Грамматика",les_tab_exercises:"🧩 Машқҳо",les_tab_final:"⭐ Санҷиши ниҳоӣ",les_main_course:"Курси асосӣ",les_source_verified:"✓ Сарчашма санҷида шуд · Ақидаи Аҳли Суннат",les_reciter_husary:"🎙 Қорӣ: шайх ал-Ҳусарӣ",les_listen:"Шунидан",les_stop:"Истодан",les_play_all_dialog:"Шунидани тамоми муколама",les_play_all_text:"Шунидани тамоми матн",les_tr_paragraph:"Ба шакли банд",les_tr_sentences:"Ҷумла ба ҷумла",les_tr_divider:"✦ Тарҷумаи матн ✦",les_dialog_hint:"Барои шунидани алоҳида ба ҳар ҷумла пахш кунед ё шунидани пайдарпайро фаъол намоед.",les_reading_hint:"Матни арабиро аз рост ба чап мисли саҳифаи китоб хонед: барои шунидан ба ҳар ҷумла пахш кунед.",prac_title:"Машқ ва такрор",prac_sub:"Меъёри рӯзонаи калимаҳо, такрори фосилавӣ ва машқи 5 малака аз рӯи дарсҳои кушодаи шумо.",prac_sub_words:"Меъёри рӯз ва калимаҳо",prac_sub_skills:"5 малака ва машқҳо",prac_back_all:"← Ҳамаи самтҳои машқ",prac_start_ex:"Оғози машқҳо →",skill_listening:"Шунидан",skill_listening_desc:"Дарки нутқи зиндаи арабӣ, муколамаҳо, матнҳо ва диктантҳои садоӣ.",skill_speaking:"Гуфтор",skill_speaking_desc:"Талаффузи овозҳо (махраҷ), такрор пас аз гӯянда ва сохтани ибораҳо.",skill_reading:"Хониш",skill_reading_desc:"Аз ҳарфҳо ва ҳаракатҳо то фаҳмиши пурраи муколамаҳо ва матнҳои китобӣ.",skill_writing:"Навиштор",skill_writing_desc:"Сохтани ҷумлаҳо, тарҷума ба забони арабӣ ва машқи мустақилонаи хаттӣ.",skill_grammar:"Грамматика ва луғат",skill_grammar_desc:"Мустаҳкам кардани луғат, решаҳои арабӣ, падежҳо, изофа ва қолабҳои грамматикӣ.",srs_dict_tab:"📖 Луғати шахсӣ",srs_stats_tab:"📊 Омори ёдгирӣ ва таърих",srs_how_many_words:"Рӯзе чанд калимаи нав?",srs_pick_tier_sub:"Суръати бароҳатро интихоб кунед. Онро ҳар вақт иваз кардан мумкин аст.",srs_cancel:"Бекор кардан",srs_loading:"Боргирии луғат ва низоми такрор…",srs_change_goal:"Ивази сатҳ",srs_tier_3:"Ибтидоӣ",srs_tier_5:"Асосӣ",srs_tier_7:"Пешрафта",srs_tier_10:"Бошиддат",srs_today_plan:"Имрӯз: {n} калимаи нав",srs_today_plan_rev:"Имрӯз: {n} нав ва {r} барои такрор",srs_pass_steps_hint:"Барои иҷрои меъёри рӯз ва гирифтани +50 хол ҳамаи марҳилаҳоро гузаред.",srs_step_intro:"Шиносоӣ",srs_step_speak:"Талаффуз",srs_step_practice:"Машқ",srs_step_review:"Такрор",srs_step_final:"Санҷиши ниҳоӣ",srs_start_norm:"Оғози меъёри рӯз",srs_continue_norm:"Идомаи меъёр →",srs_total_learned:"Ҳамагӣ ёд гирифта",srs_due_today:"барои такрор имрӯз",srs_confirmed:"бо такрор мустаҳкам шуд",srs_waiting_review:"Интизори такрор",srs_no_reviews:"Такрор нест, ҳамааш сари вақт ✓",srs_norm_done_badge:"Меъёри имрӯз иҷро шуд",srs_extra_3:"Боз 3 калима",srs_train_badge:"Машқи рӯз",srs_train_done:"✓ Имрӯз иҷро шуд",srs_train_desc:"{n} калима: калимаҳои нав ва душвор. Барои машқ +10 хол.",srs_train_btn:"Оғози машқ",srs_train_again:"Боз гузаштан",srs_filter_all:"Ҳамаи калимаҳо",srs_filter_fav:"⭐ Интихобшуда",srs_filter_hard:"🔥 Душвор",srs_filter_learning:"🌱 Дар омӯзиш",srs_filter_learned:"✓ Ёд гирифта",srs_drill_list:"🎯 Машқи рӯйхат",srs_search_ph:"Ҷустуҷӯ аз рӯи тарҷума, калимаи арабӣ, талаффуз ё реша…",srs_empty_cat:"Дар ин бахш ҳоло калима нест.",srs_badge_new:"Нав",srs_badge_learned:"✓ Ёд гирифта",srs_badge_stage:"Марҳила",srs_badge_rev:"такр.",srs_badge_hard:"🔥 Душвор",srs_root:"Реша",srs_plural:"Ҷамъ",quiz_listen_pick:"Калимаро гӯш кунед ва тарҷумаашро интихоб намоед",quiz_pick_tr:"Тарҷумаи дурусти калимаро интихоб кунед",quiz_how_ar:"Ба арабӣ чӣ гуна гуфта мешавад?",quiz_rate_prompt:"Калимаро чӣ қадар осон ба ёд овардед? Фосилаи такрори навбатӣ аз ин вобаста аст:",quiz_rate_hard:"Душвор",quiz_rate_ok:"Миёна",quiz_rate_easy:"Осон",quiz_next:"Баъдӣ →",quiz_saving:"Натиҷаҳо захира мешаванд…",quiz_done:"анҷом ёфт!",quiz_correct_of:"Дуруст",quiz_accuracy:"дақиқӣ",quiz_new_word:"Калимаи нав",quiz_pron_word:"Талаффуз: калима",quiz_speak_hint:"Намунаро гӯш кунед ва бо овози баланд 2 бор такрор кунед. Барои худсанҷӣ овозатонро сабт намоед.",quiz_rec_self:"🎙 Сабти овоз",quiz_rec_again:"🎙 Боз сабт кардан",quiz_rec_stop:"■ Қатъи сабт",quiz_know_already:"Ин калимаро медонам (такрор нашавад)",quiz_to_speak:"Ба талаффуз →",quiz_to_practice:"Ба машқ →",quiz_session_words:"Калимаҳои ҷаласа",quiz_norm_done_title:"Меъёри имрӯз иҷро шуд!",quiz_extra_done_title:"Калимаҳои иловагӣ омӯхта шуданд!",stat_mastered:"Устувор ёд гирифта",stat_of_avail:"аз {n} калимаи дастрас",stat_interval:"Дар такрори фосилавӣ",stat_hard_fav:"Душвор: {h} · Интихобшуда: {f}",stat_accuracy:"Дақиқии посухҳои охирин",stat_streak_xp:"Силсилаи рӯзҳо: {s} · Хол: {x}",stat_memory_dist:"Тақсимоти захираи луғавӣ дар хотира",stat_mem_long:"✓ Ёд гирифта ва мустаҳкам шуд (7–180 рӯз)",stat_mem_short:"🌱 Мустаҳкамкунии аввалия (1–6 рӯз)",stat_mem_new:"📖 Калимаҳои нав дар навбати барнома",stat_history_title:"Таърихи такрорҳо",stat_history_empty:"Таърих пас аз иҷрои аввалин Меъёри рӯз ё Машқи рӯз пайдо мешавад.",stat_col_word:"Калима",stat_col_tr:"Тарҷума",stat_col_res:"Натиҷа",stat_col_stage:"Марҳилаи хотира",stat_col_date:"Сана ва вақт",stat_res_ok:"✓ Дуруст",stat_res_err:"✕ Хато",ex_check:"Санҷидан",ex_accept:"Қабули посух",ex_next_q:"Саволи навбатӣ →",ex_finish:"Анҷоми санҷиш",ex_ok:"✓ Дуруст!",ex_wrong:"✕ Таваҷҷуҳ кунед:",ex_right_answer:"Посухи дуруст",ex_tap_order:"Ба калимаҳои зер бо тартиби дуруст пахш кунед…",ex_reading_text:"Матни хониш",ex_play_text:"Шунидани матн",ex_play_audio:"Шунидани сабт",ex_kbd:"Клавиатураи арабии экран",ex_space:"Фосила",ex_clear:"Пок кардан",ex_show_result:"Намоиши натиҷа",ex_type_ar2ru:"Луғат: арабӣ → тарҷума",ex_type_ru2ar:"Луғат: тарҷума → арабӣ",ex_type_listen:"Шунидан",ex_type_build:"Сохтани ҷумла",ex_type_fill:"Пур кардани ҷои холӣ",ex_type_compose:"Сохтани ибора мувофиқи вазъият",ex_type_match:"Мувофиқатдиҳӣ",ex_type_grammar:"Грамматика",ex_type_dlg_comp:"Фаҳмиши муколама",ex_type_read_comp:"Фаҳмиши матн",ex_type_translate:"Тарҷумаи ҷумла",ex_type_writing:"Машқи хаттӣ",ex_type_pron:"Талаффуз ва гуфтор",ex_final_badge:"⭐ Санҷиши бе кӯмак",ex_scope_placement:"Санҷиши воридшавӣ",ex_scope_chapter:"Имтиҳони боб",ex_scope_module:"Имтиҳони модул",ex_scope_level:"Имтиҳони ниҳоии сатҳ",ex_scope_custom:"Имтиҳони омӯзгор",prof_mode_group:"Дар гурӯҳ бо омӯзгор",prof_mode_solo:"Омӯзиши мустақилона",prof_btn_settings:"Танзимоти профил",prof_total_prog:"Пешрафти умумӣ дар барнома",prof_golden_lessons:"Дарсҳои тиллоӣ (90%+)",prof_vocab_title:"Захираи луғавӣ",prof_vocab_sub:"Ёд гирифта · Дар такрор",prof_exams_title:"Имтиҳонҳо ва тестҳо",prof_exams_sub:"Бомуваффақият · Кӯшишҳо",prof_activity_title:"Фаъолият ва таҷриба",prof_activity_sub:"Ҳамагӣ: {x} XP · Имрӯз: +{t}",prof_opened_of:"Кушода",prof_history_title:"Таърихи машғулиятҳо",prof_history_empty:"Дарс, меъёри рӯз ё имтиҳонро анҷом диҳед — таърихи машғулиятҳо инҷо пайдо мешавад.",prof_params_title:"Танзимоти омӯзиш ва намуд",prof_params_desc:"Ранги мавзӯъ, андозаи ҳуруфи арабӣ, забони интерфейс ва санҷиши сатҳро тағйир диҳед.",prof_open_settings:"Кушодани танзимот",prof_check_level:"Санҷидани сатҳ",les_vocab_practice_title:"Мустаҳкамкунии калимаҳои дарс дар Машқ",les_vocab_practice_btn:"Машқи калимаҳои дарс →",les_roots_nav:"🌿 Решаҳои арабии дарс:",les_in_practice:"✓ Дар машқ",les_gram_compare:"Муқоисаи сохторҳо",les_gram_examples:"Мисолҳои садодор",les_final_title:"⭐ Санҷиши ниҳоии дарс бе кӯмак",les_final_start:"Оғози санҷиш",gate_open_after:"Пас аз анҷоми «{name}» кушода мешавад (≥ 80%).",gate_pass_lesson:"Санҷиши ниҳоии дарси «{name}»-ро ба {pct}%+ супоред",gate_ch_lessons:"Дарсҳо",gate_ch_words:"Калимаҳо дар Машқ",gate_ch_exam:"Имтиҳони боб",gate_exam_open:"Кушода",gate_exam_passed:"Супорида шуд",gate_need_more:"боз {n} лозим",gate_ch_exam_hint:"Имтиҳони боб пас аз дарсҳо ва 70% калима кушода мешавад",gate_reach_ch:"Аввал дар бахши «Омӯзиш» ба ин боб расед.",gate_reach_mod:"Аввал дар бахши «Омӯзиш» ин модулро кушоед.",gate_complete_mods:"Барои кушодани имтиҳони ниҳоӣ ҳамаи модулҳоро анҷом диҳед ({done}/{tot}).",gate_level_exam_badge:"Марҳилаи ниҳоии сатҳ",gate_level_exam_done:"✓ Имтиҳони ниҳоии сатҳ супорида шуд",gate_level_exam_open:"Имтиҳони ниҳоӣ кушода аст",ex_card_meta:"То {q} савол · {m} дақ. · Холи гузариш {p}% (+40 XP).",ex_card_locked_btn:"Дар рафти омӯзиш кушода мешавад",ex_card_start_btn:"Оғози имтиҳон →",ex_card_retake_btn:"Боз супоридан →",ex_passed_badge:"✓ Супорида шуд",ex_best_badge:"Беҳтарин",ex_history_title:"📜 Таърихи кӯшишҳои имтиҳонӣ",ex_history_empty:"Шумо ҳанӯз имтиҳон насупоридаед. Аз санҷиши воридшавӣ ё имтиҳони боби аввал оғоз кунед.",ex_col_exam:"Имтиҳон",ex_col_try:"Кӯшиш",ex_col_res:"Натиҷа",ex_col_status:"Ҳолат",ex_col_date:"Сана",hw_group_title:"👨‍🏫 Гурӯҳи таълимии устоз",hw_group_solo_desc:"Ҳоло мустақилона меомӯзед. Агар устоз дошта бошед, рамзи 6-рақамаи гурӯҳро ворид кунед:",hw_group_code_ph:"РАМЗИ ГУРӮҲ",hw_group_join:"Пайваст шудан ба гурӯҳ",ach_1_t:"Қадами аввал",ach_1_s:"Дарси аввали барнома анҷом ёфт",ach_2_t:"Стандарти тиллоӣ",ach_2_s:"Дарс бе кӯмак ба 90%+ супорида шуд",ach_3_t:"Мунтазамӣ",ach_3_s:"Силсилаи омӯзиш аз 3 рӯз пайдарпай",ach_4_t:"Луғати устувор",ach_4_s:"25+ калимаи арабӣ мустаҳкам шуд",ach_5_t:"Санҷиш гузашт",ach_5_s:"Имтиҳони назоратӣ бомуваффақият супорида шуд",ach_6_t:"Модул аз худ шуд",ach_6_s:"12+ дарси курс гузашта шуд",src_norm:"Меъёри рӯзонаи калимаҳо",src_training:"Машқи рӯз",src_lesson:"Санҷиши дарс",src_skill:"Машқи малака",src_exam:"Имтиҳон супорида шуд",src_hw:"Вазифаи хонагӣ",srs_approx_min:"~{m} дақ/рӯз",auth_signed_out:"Шумо аз аккаунт баромадед.",ex_loading:"Боргирии имтиҳонҳо ва санҷиши воридшавӣ…",ex_abort:"← Хуруҷ аз имтиҳон",ex_pass_pct:"Холи гузариш",ex_placement_badge:"Санҷиши воридшавӣ",ex_placement_title:"Агар асосро донед, аз сифр оғоз накунед",ex_placement_desc:"Аз санҷиши ташхисӣ гузаред (аз салом ва ҷумлаи исмӣ то феълҳо, изофа, ҳиссачаҳои إِنَّ / كَانَ ва хониши матн). Низом сатҳи шуморо муайян карда, барномаро барои шумо танзим мекунад.",ex_placement_btn:"Муайян кардани сатҳам",ex_placement_retake:"Такроран гузаштани санҷиш",ex_filter_all:"Ҳамаи имтиҳонҳо",ex_filter_chapter:"Пас аз боб",ex_filter_module:"Пас аз модул",ex_filter_level:"Пас аз сатҳ",ex_filter_custom:"Имтиҳонҳои омӯзгор",ex_start_now:"Оғози имтиҳон →",ex_active_hint:"Ҳангоми имтиҳон ишораҳо ва ҷавобҳои дуруст пинҳон мемонанд. Натиҷаи пурра ва таҳлили хатоҳо пас аз ҷавоб ба ҳамаи саволҳо ({n}) кушода мешавад.",ex_preparing:"Омодасозии билети имтиҳон…",ex_no_questions:"Дар ин имтиҳон ҳоло саволҳои нашршуда нестанд.",ex_start_err:"Оғози имтиҳон имконнопазир шуд",ex_load_err:"Хатогии боргирии имтиҳонҳо",ex_diag_result:"🎯 Натиҷаи санҷиши воридшавӣ",ex_diag_rec_start:"Оғози тавсияшуда",ex_diag_of:"аз",ex_diag_apply:"✓ «{lv}»-ро ҳамчун сатҳи ҷории ман гузоштан",ex_diag_guest_apply:"✓ «{lv}»-ро ҳозир татбиқ кардан",ex_diag_signin:"Ворид шудан ва дар аккаунт нигоҳ доштан",ex_back_hub:"Ба рӯйхати имтиҳонҳо",ex_diag_applied:"✓ Сатҳи ҷории таҳсили шумо муқаррар шуд",ex_diag_guest_applied:"✓ Дар ин дастгоҳ сатҳ татбиқ шуд",ex_passed_banner:"✓ Имтиҳон бомуваффақият супорида шуд! (меъёр {pct}%)",ex_failed_banner:"✕ Имтиҳон ҳоло супорида нашуд (ҳадди ақал {pct}% лозим)",ex_attempt_saved:"Кӯшиши № {n} сабт шуд",ex_passed_desc:"Табрик! Ҳангоми бори аввал супоридани имтиҳон +40 холи таҷриба дода мешавад.",ex_failed_desc:"Таҳлили хатоҳои зерро бинед, маводи дарсро такрор кунед ва дубора имтиҳон супоред.",ex_return_list:"← Бозгашт ба имтиҳонҳо",ex_ready_badge:"Санҷиши марҳилавӣ барои супоридан омода аст",ex_ready_desc:"Маҳдудияти вақт {min} дақ. · Холи гузариш {pct}% — пас аз супоридан марҳилаи навбатии барнома кушода мешавад.",ex_rec_badge:"Тавсия",ex_status_passed:"✓ Супорида шуд",ex_status_failed:"Супорида нашуд",ex_default_name:"Имтиҳон",les_gender_m:"ҷ.м.",les_gender_f:"ҷ.з.",les_quran_cite:"Қуръони Карим · Сураи {num} «{name}», ояти {ayah}",les_hadith_cite:"Ҳадис · {col}{num} ({grade})",les_hadith_sahih:"саҳеҳ (мӯътамад)",les_passed_badge:"✓ Дарс қабул шуд ({pct}%) · Қадами навбатӣ кушода шуд",les_failed_badge:"Ҳоло қабул нашуд ({pct}%, ҳадди ақал {need}% лозим)",les_passed_desc:"Кори олӣ! Акнун калимаҳои дарсро дар бахши Машқ мустаҳкам кунед (барои гузаштан ба боби нав ≥ 70% калимаҳои боб лозим аст) ё ба рӯйхати дарсҳои модул баргардед.",les_failed_desc:"Таҳлили хатоҳои зерро бинед ва барои кушодани дарси навбатӣ санҷишро бо натиҷаи {need}%+ дубора супоред.",les_practice_words_btn:"Мустаҳкам кардани калимаҳо →",les_back_module_btn:"← Ба дарсҳои модул",ex_golden_badge:"⭐ Натиҷаи тиллоии дарс!",ex_check_done_badge:"Санҷиш анҷом ёфт",ex_practice_done_badge:"Машқ анҷом ёфт",ex_correct_of:"Ҷавобҳои дуруст: {ok} аз {tot}.",ex_golden_hint:"Барои бо натиҷаи тиллоӣ бастани дарс бе ишора 90% ва бештар ба даст оред.",ex_mistakes_title:"Таҳлили хатоҳои роҳдодашуда ({n})",ex_your_answer:"Ҷавоби шумо",ex_correct_answer:"Дуруст",home_staff_admin:"Абзорҳои мудир ва омӯзгор",home_staff_teacher:"Абзорҳои омӯзгор",home_staff_desc_admin:"Дастрасии зуд ба идораи гурӯҳҳо, санҷиши вазифаҳо, муҳаррири курс ва Аудиостудия.",home_staff_desc_teacher:"Дастрасии зуд ба идораи гурӯҳҳо ва санҷиши вазифаҳо.",home_btn_teacher:"Кабинети омӯзгор",home_btn_admin:"Мудирият",prof_sign_out:"Баромадан",prof_settings:"Танзимот",prof_achievements:"Дастовардҳо",prof_rec:"Тавсия",prof_staff_badge:"Идоракунӣ ва таълим",prof_staff_title_admin:"Панели мудир ва омӯзгор",prof_staff_desc_admin:"Идораи курсҳо, дарсҳо, сарчашмаҳои исломӣ, тарҷумаҳо, Аудиостудия, шогирдон ва эфирҳо.",prof_staff_desc_teacher:"Идораи гурӯҳҳои таълимӣ, санҷиши вазифаҳои хонагӣ, таъини имтиҳонҳо ва баргузории эфирҳо.",alpha_empty:"Маводи алифбо ҳанӯз илова нашудааст.",alpha_form_isolated:"Алоҳида",alpha_form_initial:"Дар аввал",alpha_form_medial:"Дар миёна",alpha_form_final:"Дар охир",alpha_connects_both:"✓ Аз ҳар ду тараф пайваст мешавад",alpha_no_connect_left:"⊘ Аз тарафи чап пайваст намешавад",alpha_sound_prefix:"Талаффуз",alpha_positions_title:"4 шакли ҳарф дар калима (барои машқи хат пахш кунед):",alpha_syllables_title:"Хондани ҳиҷоҳо бо садонокҳои кӯтоҳ (барои шунидан пахш кунед):",alpha_tracing_title:"✍️ Машқи хатти интерактивӣ (аз рост ба чап менависем ←)",alpha_tracing_hint:"Шакли «{g}»-ро бо ангушт, қалам ё муш дар болои хат кашед.",alpha_clear_sheet:"Тоза кардани саҳифа",alpha_rtl_arrow:"← самти навиштан аз рост ба чап",alpha_harakat_title:"Се садоноки кӯтоҳ (ҳаракатҳо)"}};function I(s,e){const t=Ut.some(a=>a.code===s)?s:"ru";return $i[t][e]||$i.ru[e]}/*! Capacitor: https://capacitorjs.com/ - MIT License */var _s;(function(s){s.Unimplemented="UNIMPLEMENTED",s.Unavailable="UNAVAILABLE"})(_s||(_s={}));class Wa extends Error{constructor(e,t,a){super(e),this.message=e,this.code=t,this.data=a}}const eu=s=>{var e,t;return s?.androidBridge?"android":!((t=(e=s?.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},tu=s=>{const e=s.CapacitorCustomPlatform||null,t=s.Capacitor||{},a=t.Plugins=t.Plugins||{},r=()=>e!==null?e.name:eu(s),i=()=>r()!=="web",n=d=>{const _=u.get(d);return!!(_?.platforms.has(r())||o(d))},o=d=>{var _;return(_=t.PluginHeaders)===null||_===void 0?void 0:_.find(p=>p.name===d)},c=d=>s.console.error(d),u=new Map,h=(d,_={})=>{const p=u.get(d);if(p)return console.warn(`Capacitor plugin "${d}" already registered. Cannot register plugins twice.`),p.proxy;const m=r(),f=o(d);let y;const v=async()=>(!y&&m in _?y=typeof _[m]=="function"?y=await _[m]():y=_[m]:e!==null&&!y&&"web"in _&&(y=typeof _.web=="function"?y=await _.web():y=_.web),y),k=(P,q)=>{var O,re;if(f){const j=f?.methods.find($=>q===$.name);if(j)return j.rtype==="promise"?$=>t.nativePromise(d,q.toString(),$):($,U)=>t.nativeCallback(d,q.toString(),$,U);if(P)return(O=P[q])===null||O===void 0?void 0:O.bind(P)}else{if(P)return(re=P[q])===null||re===void 0?void 0:re.bind(P);throw new Wa(`"${d}" plugin is not implemented on ${m}`,_s.Unimplemented)}},b=P=>{let q;const O=(...re)=>{const j=v().then($=>{const U=k($,P);if(U){const S=U(...re);return q=S?.remove,S}else throw new Wa(`"${d}.${P}()" is not implemented on ${m}`,_s.Unimplemented)});return P==="addListener"&&(j.remove=async()=>q()),j};return O.toString=()=>`${P.toString()}() { [capacitor code] }`,Object.defineProperty(O,"name",{value:P,writable:!1,configurable:!1}),O},x=b("addListener"),E=b("removeListener"),A=(P,q)=>{const O=x({eventName:P},q).then($=>$),re=async()=>{const $=await O;await E({eventName:P,callbackId:$})},j=new Promise($=>O.then(()=>$({remove:re})));return j.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await re()},j},L=new Proxy({},{get(P,q){switch(q){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return f?A:x;case"removeListener":return E;default:return b(q)}}});return a[d]=L,u.set(d,{name:d,proxy:L,platforms:new Set([...Object.keys(_),...f?[m]:[]])}),L};return t.convertFileSrc||(t.convertFileSrc=d=>d),t.getPlatform=r,t.handleError=c,t.isNativePlatform=i,t.isPluginAvailable=n,t.registerPlugin=h,t.Exception=Wa,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},su=s=>s.Capacitor=tu(s),Bs=su(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Ft=Bs.registerPlugin;class Tr{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let a=!1;this.listeners[e]||(this.listeners[e]=[],a=!0),this.listeners[e].push(t);const i=this.windowListeners[e];i&&!i.registered&&this.addWindowListener(i),a&&this.sendRetainedArgumentsForEvent(e);const n=async()=>this.removeListener(e,t);return Promise.resolve({remove:n})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,a){const r=this.listeners[e];if(!r){if(a){let i=this.retainedEventArguments[e];i||(i=[]),i.push(t),this.retainedEventArguments[e]=i}return}r.forEach(i=>i(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:a=>{this.notifyListeners(t,a)}}}unimplemented(e="not implemented"){return new Bs.Exception(e,_s.Unimplemented)}unavailable(e="not available"){return new Bs.Exception(e,_s.Unavailable)}async removeListener(e,t){const a=this.listeners[e];if(!a)return;const r=a.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(a=>{this.notifyListeners(e,a)}))}}const Si=s=>encodeURIComponent(s).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Ei=s=>s.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class au extends Tr{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(a=>{if(a.length<=0)return;let[r,i]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");r=Ei(r).trim(),i=Ei(i).trim(),t[r]=i}),t}async setCookie(e){try{const t=Si(e.key),a=Si(e.value),r=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",i=(e.path||"/").replace("path=",""),n=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${a||""}${r}; path=${i}; ${n};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}Ft("CapacitorCookies",{web:()=>new au});const ru=async s=>new Promise((e,t)=>{const a=new FileReader;a.onload=()=>{const r=a.result;e(r.indexOf(",")>=0?r.split(",")[1]:r)},a.onerror=r=>t(r),a.readAsDataURL(s)}),iu=(s={})=>{const e=Object.keys(s);return Object.keys(s).map(r=>r.toLocaleLowerCase()).reduce((r,i,n)=>(r[i]=s[e[n]],r),{})},nu=(s,e=!0)=>s?Object.entries(s).reduce((a,r)=>{const[i,n]=r;let o,c;return Array.isArray(n)?(c="",n.forEach(u=>{o=e?encodeURIComponent(u):u,c+=`${i}=${o}&`}),c.slice(0,-1)):(o=e?encodeURIComponent(n):n,c=`${i}=${o}`),`${a}&${c}`},"").substr(1):null,ou=(s,e={})=>{const t=Object.assign({method:s.method||"GET",headers:s.headers},e),r=iu(s.headers)["content-type"]||"";if(typeof s.data=="string")t.body=s.data;else if(r.includes("application/x-www-form-urlencoded")){const i=new URLSearchParams;for(const[n,o]of Object.entries(s.data||{}))i.set(n,o);t.body=i.toString()}else if(r.includes("multipart/form-data")||s.data instanceof FormData){const i=new FormData;if(s.data instanceof FormData)s.data.forEach((o,c)=>{i.append(c,o)});else for(const o of Object.keys(s.data))i.append(o,s.data[o]);t.body=i;const n=new Headers(t.headers);n.delete("content-type"),t.headers=n}else(r.includes("application/json")||typeof s.data=="object")&&(t.body=JSON.stringify(s.data));return t};class lu extends Tr{async request(e){const t=ou(e,e.webFetchExtra),a=nu(e.params,e.shouldEncodeUrlParams),r=a?`${e.url}?${a}`:e.url,i=await fetch(r,t),n=i.headers.get("content-type")||"";let{responseType:o="text"}=i.ok?e:{};n.includes("application/json")&&(o="json");let c,u;switch(o){case"arraybuffer":case"blob":u=await i.blob(),c=await ru(u);break;case"json":c=await i.json();break;case"document":case"text":default:c=await i.text()}const h={};return i.headers.forEach((d,_)=>{h[_]=d}),{data:c,headers:h,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}Ft("CapacitorHttp",{web:()=>new lu});var Ti;(function(s){s.Dark="DARK",s.Light="LIGHT",s.Default="DEFAULT"})(Ti||(Ti={}));var Ai;(function(s){s.StatusBar="StatusBar",s.NavigationBar="NavigationBar"})(Ai||(Ai={}));class cu extends Tr{async setStyle(){this.unavailable("not available for web")}async getStyle(){throw this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Ft("SystemBars",{web:()=>new cu});const du="modulepreload",uu=function(s,e){return new URL(s,e).href},Li={},Jn=function(e,t,a){let r=Promise.resolve();if(t&&t.length>0){let n=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(_=>({status:"fulfilled",value:_}),_=>({status:"rejected",reason:_}))))};const o=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=n(t.map(h=>{if(h=uu(h,a),h in Li)return;Li[h]=!0;const d=h.endsWith(".css"),_=d?'[rel="stylesheet"]':"";if(!!a)for(let f=o.length-1;f>=0;f--){const y=o[f];if(y.href===h&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${_}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":du,d||(m.as="script"),m.crossOrigin="",m.href=h,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((f,y)=>{m.addEventListener("load",f),m.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${h}`)))})}))}function i(n){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=n,window.dispatchEvent(o),!o.defaultPrevented)throw n}return r.then(n=>{for(const o of n||[])o.status==="rejected"&&i(o.reason);return e().catch(i)})},hu=Ft("App",{web:()=>Jn(()=>import("./web-CSJPF0lw.js"),[],import.meta.url).then(s=>new s.AppWeb)}),Yn=Ft("Browser",{web:()=>Jn(()=>import("./web-Dx84xwFy.js"),[],import.meta.url).then(s=>new s.BrowserWeb)}),Rt=Ft("PushNotifications",{});var cr;(function(s){s.Dark="DARK",s.Light="LIGHT",s.Default="DEFAULT"})(cr||(cr={}));var Ri;(function(s){s.None="NONE",s.Slide="SLIDE",s.Fade="FADE"})(Ri||(Ri={}));const pu=Ft("StatusBar"),_u="ru.darulmaarif.arabicroom",Qn=`${_u}://auth-callback`;function _t(){return Bs.isNativePlatform()}function Xn(){const s=Bs.getPlatform();return s==="ios"||s==="android"?s:"web"}let qi=!1,Ci=null;async function Ii(s){const e=s==="google"?{prompt:"select_account"}:void 0;if(!_t()){const r=`${window.location.origin}${window.location.pathname}`,{error:i}=await w.auth.signInWithOAuth({provider:s,options:{redirectTo:r,queryParams:e}});return{error:i?i.message:null}}const{data:t,error:a}=await w.auth.signInWithOAuth({provider:s,options:{redirectTo:Qn,skipBrowserRedirect:!0,queryParams:e}});return a||!t?.url?{error:a?.message||"Не удалось получить ссылку авторизации"}:(await Yn.open({url:t.url,presentationStyle:"popover"}),{error:null})}function mu(s){!_t()||qi||(qi=!0,pu.setStyle({style:cr.Dark}).catch(()=>{}),Rt.addListener("pushNotificationActionPerformed",e=>{Rt.removeAllDeliveredNotifications().catch(()=>{});const t=e?.notification?.data??{},a=typeof t.target=="string"?t.target.trim().toLowerCase():"",i=new Set(["live","exams","homework","study","practice","profile","notifications","chat"]).has(a)?a:"notifications",n=Number(t.lesson_id??t.lessonId??0),o=typeof t.exam_id=="string"?t.exam_id:typeof t.examId=="string"?t.examId:"",c=typeof t.room_id=="string"?t.room_id:typeof t.roomId=="string"?t.roomId:"";s.onPushTapped?.({target:i,lessonId:Number.isFinite(n)&&n>0?n:void 0,examId:o||void 0,roomId:c||void 0})}).catch(()=>{}),hu.addListener("appUrlOpen",async({url:e})=>{if(e){if(e.startsWith(Qn)){await Yn.close().catch(()=>{});try{const t=new URL(e),a=t.searchParams.get("code");if(a){await w.auth.exchangeCodeForSession(a),s.onOAuthCompleted();return}const r=new URLSearchParams(t.hash.replace(/^#/,"")),i=r.get("access_token"),n=r.get("refresh_token");i&&n&&(await w.auth.setSession({access_token:i,refresh_token:n}),s.onOAuthCompleted())}catch(t){console.warn("Deep link OAuth error:",t)}return}try{const t=new URL(e),a=(t.searchParams.get("invite")||t.searchParams.get("code")||"").trim().toUpperCase();a&&a.length>=4&&s.onInviteCodeReceived&&s.onInviteCodeReceived(a)}catch{}}}).catch(()=>{}))}let Oi=!1,dr=null,ur=null;async function fu(){Oi||!_t()||(Oi=!0,await Rt.addListener("registration",async s=>{const e=Xn();if(e==="web"||!s?.value||!dr)return;ur=s.value;const{error:t}=await w.from("device_tokens").upsert({user_id:dr,platform:e,token:s.value,updated_at:new Date().toISOString()},{onConflict:"token"});t&&console.warn("device_tokens upsert error:",t.message)}),await Rt.addListener("registrationError",s=>{console.warn("Push registration skipped/error:",s)}))}async function Zn(){if(!_t())return"denied";try{const s=await Rt.checkPermissions();return s.receive==="granted"?"granted":s.receive==="denied"?"denied":"prompt"}catch{return"denied"}}async function eo(s,e=!1){if(!_t()||!s)return"denied";if(dr=s,!e&&Ci===s)return Zn();Ci=s;try{let t=await Rt.checkPermissions();return(t.receive==="prompt"||t.receive==="prompt-with-rationale")&&(t=await Rt.requestPermissions()),t.receive!=="granted"?t.receive==="denied"?"denied":"prompt":(await fu(),await Rt.register(),"granted")}catch(t){return console.warn("PushNotifications init skipped:",t),"denied"}}async function gu(s){if(!(!_t()||!s))try{ur&&await w.from("device_tokens").delete().eq("user_id",s).eq("token",ur)}catch{}}function l(s){return String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]||e)}function vu(s){return l(s).replace(/\\n/g,`
`).split(/\n{2,}/).map(e=>`<p>${e.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br/>")}</p>`).join("")}function Ar(s){const e=document.documentElement.lang||"ru",t={ru:{noun:"сущ.",verb:"глагол",adj:"прил.",pronoun:"мест.",preposition:"предлог",particle:"частица",numeral:"числ.",phrase:"выражение",letter:"буква"},uz:{noun:"ot",verb:"feʼl",adj:"sifat",pronoun:"olmosh",preposition:"koʻmakchi",particle:"yuklama",numeral:"son",phrase:"ibora",letter:"harf"},"uz-Cyrl":{noun:"от",verb:"феъл",adj:"сифат",pronoun:"олмош",preposition:"кўмакчи",particle:"юклама",numeral:"сон",phrase:"ибора",letter:"ҳарф"},tt:{noun:"исем",verb:"фигыль",adj:"сыйфат",pronoun:"алмашлык",preposition:"бәйлек",particle:"кисәкчә",numeral:"сан",phrase:"гыйбарә",letter:"хәреф"},tg:{noun:"исм",verb:"феъл",adj:"сифат",pronoun:"ҷонишин",preposition:"пешоянд",particle:"ҳиссача",numeral:"шумора",phrase:"ибора",letter:"ҳарф"}},a=t[e]||t.ru;return s?a[s]||s:""}const Pi='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',ji='<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',Te='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',bu='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',Ga=[{id:"indigo",label:"Индиго",c1:"#3530b8",c2:"#ebb63f"},{id:"emerald",label:"Изумруд",c1:"#0f7a5e",c2:"#e8b84a"},{id:"sand",label:"Песок",c1:"#a8461f",c2:"#f2c14e"},{id:"sea",label:"Синева",c1:"#1868b7",c2:"#ffbf2e"},{id:"garnet",label:"Гранат",c1:"#962b50",c2:"#f0b84a"},{id:"night",label:"Ночь и золото",c1:"#1f2433",c2:"#e3b94a"}],Ka=[{id:"auto",label:"Как в системе"},{id:"light",label:"Светлая"},{id:"dark",label:"Тёмная"}],na=[{id:"manrope",title:"Обычный",sub:"Manrope · по умолчанию",cssFont:"'Manrope', system-ui, sans-serif"},{id:"literata",title:"Книжный",sub:"Literata",cssFont:"'Literata', Georgia, serif"},{id:"ptserif",title:"Академический",sub:"PT Serif",cssFont:"'PT Serif', Georgia, serif"},{id:"golos",title:"Спокойный",sub:"Golos Text",cssFont:"'Golos Text', system-ui, sans-serif"}],oa=[{id:"amiri",label:"Amiri",cssFont:"'Amiri', 'Noto Naskh Arabic', serif"},{id:"scheherazade",label:"Scheherazade",cssFont:"'Scheherazade New', 'Amiri', serif"},{id:"notonaskh",label:"Noto Naskh",cssFont:"'Noto Naskh Arabic', 'Amiri', serif"}],Mi=[{id:"normal",label:"Обычный"},{id:"large",label:"Крупнее"},{id:"xlarge",label:"Большой"}],Ni="arabic_room_prefs_v1";class yu{prefs=this.loadLocal();mediaWatcherBound=!1;loadLocal(){const t={lang:"ru",color:"emerald",mode:localStorage.getItem("ar_theme")==="light"?"light":"dark",uiFont:"manrope",arFont:"notonaskh",textScale:"normal",notificationsOn:!1};try{const a=localStorage.getItem(Ni);if(!a)return t;const r=JSON.parse(a);return{lang:Ut.some(i=>i.code===r.lang)?r.lang:t.lang,color:Ga.some(i=>i.id===r.color)?r.color:t.color,mode:Ka.some(i=>i.id===r.mode)?r.mode:t.mode,uiFont:na.some(i=>i.id===r.uiFont)?r.uiFont:t.uiFont,arFont:oa.some(i=>i.id===r.arFont)?r.arFont:t.arFont,textScale:Mi.some(i=>i.id===r.textScale)?r.textScale:t.textScale,notificationsOn:!!r.notificationsOn}}catch{return t}}saveLocal(){try{localStorage.setItem(Ni,JSON.stringify(this.prefs))}catch{}}init(){this.applyToDocument(),!this.mediaWatcherBound&&typeof window.matchMedia=="function"&&(this.mediaWatcherBound=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>this.applyToDocument()))}syncFromProfile(e){if(!e)return;let t=!1;e.lang&&Ut.some(a=>a.code===e.lang)&&e.lang!==this.prefs.lang&&(this.prefs.lang=e.lang,t=!0),e.theme&&Ga.some(a=>a.id===e.theme)&&e.theme!==this.prefs.color&&(this.prefs.color=e.theme,t=!0),e.theme_mode&&Ka.some(a=>a.id===e.theme_mode)&&e.theme_mode!==this.prefs.mode&&(this.prefs.mode=e.theme_mode,t=!0),t&&(this.saveLocal(),this.applyToDocument())}applyToDocument(){const e=document.documentElement,t=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches,a=this.prefs.mode==="dark"||this.prefs.mode==="auto"&&t;e.lang=this.prefs.lang,document.title=I(this.prefs.lang,"page_title"),e.setAttribute("data-palette",this.prefs.color),a?e.setAttribute("data-theme","dark"):e.removeAttribute("data-theme");const r=document.querySelector('meta[name="theme-color"]');r&&(r.content=a?"#0c1413":"#0f6e56");const i=na.find(c=>c.id===this.prefs.uiFont)?.cssFont||na[0].cssFont,n=oa.find(c=>c.id===this.prefs.arFont)?.cssFont||oa[2].cssFont,o=this.prefs.textScale==="xlarge"?"1.24":this.prefs.textScale==="large"?"1.12":"1";e.style.setProperty("--font-lesson",i),e.style.setProperty("--font-ar",n),e.style.setProperty("--lesson-scale",o),requestAnimationFrame(()=>{if(!document.body)return;const c=getComputedStyle(document.body).backgroundColor,u=document.querySelector('meta[name="theme-color"]');u&&c&&(u.content=c)})}async persistThemeToProfile(e){e&&await w.from("profiles").update({lang:this.prefs.lang,theme:this.prefs.color,theme_mode:this.prefs.mode}).eq("id",e)}async openModal(e){this.closeModal();let t=e.profile?.study_mode==="group"?"Учебная группа":"Самостоятельно";if(e.userId){const{data:h}=await w.from("group_members").select("groups(name)").eq("student_id",e.userId).limit(1),d=h?.[0]?.groups?.name;d?t=d:e.profile?.role==="admin"?t="Администратор":e.profile?.role==="teacher"&&(t="Преподаватель")}const a=document.createElement("div");a.className="settings-backdrop",a.id="arabic-room-settings-overlay";let r=e.profile?.full_name||"",i="",n="prompt";const o=()=>{const h=this.prefs.lang;return _t()?n==="denied"?I(h,"set_notif_status_denied"):n==="granted"&&this.prefs.notificationsOn?I(h,"set_notif_status_on"):I(h,"set_notif_status_off"):"Notification"in window?Notification.permission==="denied"?I(h,"set_notif_status_denied"):Notification.permission==="granted"&&this.prefs.notificationsOn?I(h,"set_notif_status_on"):I(h,"set_notif_status_off"):I(h,"set_notif_status_unsup")},c=()=>{const h=this.prefs.lang,d=b=>I(h,b),_=_t()?n==="granted"&&this.prefs.notificationsOn:"Notification"in window&&Notification.permission==="granted"&&this.prefs.notificationsOn,p=b=>d(b==="indigo"?"set_c_indigo":b==="emerald"?"set_c_emerald":b==="sand"?"set_c_sand":b==="sea"?"set_c_sea":b==="garnet"?"set_c_garnet":"set_c_night"),m=b=>d(b==="manrope"?"set_f_normal":b==="literata"?"set_f_book":b==="ptserif"?"set_f_acad":"set_f_calm"),f=b=>b.id==="manrope"?`Manrope · ${d("set_f_default")}`:b.sub,y=b=>d(b==="auto"?"set_mode_auto":b==="light"?"set_mode_light":"set_mode_dark"),v=b=>d(b==="normal"?"set_scale_normal":b==="large"?"set_scale_large":"set_scale_xlarge");a.innerHTML=`
        <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="${l(d("settings"))}">
          <h2 class="settings-title">${l(d("settings"))}</h2>

          <div class="settings-section-label">${l(d("set_color"))}</div>
          <div class="settings-color-grid">
            ${Ga.map(b=>`
              <button
                type="button"
                class="settings-color-card ${this.prefs.color===b.id?"active":""}"
                data-set-color="${b.id}"
                aria-pressed="${this.prefs.color===b.id}"
              >
                <i class="settings-swatch" style="background:linear-gradient(135deg, ${b.c1} 0 52%, ${b.c2} 52% 100%)"></i>
                <span>${l(p(b.id))}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">${l(d("set_mode"))}</div>
          <div class="settings-pills">
            ${Ka.map(b=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.mode===b.id?"active":""}"
                data-set-mode="${b.id}"
              >${l(y(b.id))}</button>
            `).join("")}
          </div>

          <div class="settings-section-label">${l(d("set_lesson_font"))}</div>
          <div class="settings-font-grid">
            ${na.map(b=>`
              <button
                type="button"
                class="settings-font-card ${this.prefs.uiFont===b.id?"active":""}"
                style="font-family:${b.cssFont}"
                data-set-uifont="${b.id}"
              >
                <b>${l(m(b.id))}</b>
                <span class="small muted">${l(f(b))}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">${l(d("set_ar_font"))}</div>
          <div class="settings-pills">
            ${oa.map(b=>`
              <button
                type="button"
                class="settings-pill ar-font-pill ${this.prefs.arFont===b.id?"active":""}"
                data-set-arfont="${b.id}"
              >
                <span class="ar" style="font-family:${b.cssFont};font-size:21px;line-height:1.2">الْحُسْنَى</span>
                <span>${l(b.label)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">${l(d("set_text_scale"))}</div>
          <div class="settings-pills">
            ${Mi.map(b=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.textScale===b.id?"active":""}"
                data-set-scale="${b.id}"
              >${l(v(b.id))}</button>
            `).join("")}
          </div>

          <div class="settings-section-label">${l(d("set_lang_label"))}</div>
          <div class="settings-pills">
            ${Ut.map(b=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.lang===b.code?"active":""}"
                data-set-lang="${b.code}"
                title="${l(b.label)}"
              >${l(b.native)}</button>
            `).join("")}
          </div>

          ${e.userId&&e.userEmail?`
            <div class="settings-section-label">${l(d("set_name"))}</div>
            <div class="settings-name-row">
              <input
                type="text"
                id="settings-name-input"
                class="settings-input"
                value="${l(r)}"
                maxlength="80"
                placeholder="${l(d("set_name_placeholder"))}"
              />
              <button type="button" class="settings-outline-gold" id="settings-save-name">${l(d("set_save"))}</button>
            </div>
            <div class="small muted" style="margin:6px 0 14px">
              ${l(d("set_group"))}: <b style="color:var(--ink)">${l(t)}</b> · ${l(e.userEmail)}
            </div>
          `:""}

          <div class="settings-section-label">${l(d("notifications"))}</div>
          <div class="settings-notif-row">
            <div style="font-weight:700">${l(o())}</div>
            <button type="button" class="settings-outline-gold" id="settings-toggle-notif">
              ${l(d(_?"set_notif_off":"set_notif_on"))}
            </button>
          </div>
          <p class="small muted" style="margin:6px 0 18px">
            ${l(d("set_notif_hint"))}
          </p>

          ${i?`<div class="settings-flash">${l(i)}</div>`:""}

          <button type="button" class="btn gold settings-done-btn" id="settings-done">${l(d("set_done"))}</button>
          ${e.userId&&e.onSignOut?`<button type="button" class="btn outline sm" id="settings-signout" style="width:100%;margin-top:10px;border-color:var(--border);color:var(--ink-soft)">${l(d("prof_sign_out"))}</button>`:""}
          <div style="display:flex;justify-content:center;gap:16px;flex-wrap:wrap;margin-top:12px">
            <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">
              ${l(d("auth_privacy"))}
            </a>
            ${e.userId&&e.profile?.role!=="admin"?`<button type="button" id="settings-delete-account" class="small" style="border:0;background:none;padding:0;color:var(--danger);text-decoration:underline;cursor:pointer">
                     ${l(d("set_delete_account"))}
                   </button>`:""}
          </div>
        </div>
      `,a.querySelectorAll("[data-set-color]").forEach(b=>{b.addEventListener("click",()=>{this.prefs.color=b.dataset.setColor,this.saveLocal(),this.applyToDocument(),this.persistThemeToProfile(e.userId),c()})}),a.querySelectorAll("[data-set-mode]").forEach(b=>{b.addEventListener("click",()=>{this.prefs.mode=b.dataset.setMode,this.saveLocal(),this.applyToDocument(),this.persistThemeToProfile(e.userId),c()})}),a.querySelectorAll("[data-set-uifont]").forEach(b=>{b.addEventListener("click",()=>{this.prefs.uiFont=b.dataset.setUifont,this.saveLocal(),this.applyToDocument(),c()})}),a.querySelectorAll("[data-set-arfont]").forEach(b=>{b.addEventListener("click",()=>{this.prefs.arFont=b.dataset.setArfont,this.saveLocal(),this.applyToDocument(),c()})}),a.querySelectorAll("[data-set-scale]").forEach(b=>{b.addEventListener("click",()=>{this.prefs.textScale=b.dataset.setScale,this.saveLocal(),this.applyToDocument(),c()})}),a.querySelectorAll("[data-set-lang]").forEach(b=>{b.addEventListener("click",async()=>{const x=b.dataset.setLang;!x||x===this.prefs.lang||(this.prefs.lang=x,this.saveLocal(),this.applyToDocument(),await this.persistThemeToProfile(e.userId),i=`✓ ${I(x,"set_lang_changed")} (${Ut.find(E=>E.code===x)?.native||x}).`,c(),e.onLanguageChanged&&await e.onLanguageChanged(x))})});const k=a.querySelector("#settings-name-input");k?.addEventListener("input",()=>{r=k.value}),a.querySelector("#settings-save-name")?.addEventListener("click",async()=>{if(!e.userId)return;const b=r.trim();if(b.length<2){i="Введите имя длиной не менее 2 символов.",c();return}const{error:x}=await w.from("profiles").update({full_name:b}).eq("id",e.userId);x?i=`Ошибка сохранения имени: ${x.message}`:(i=`✓ ${I(this.prefs.lang,"set_name_saved")}`,e.onProfileNameUpdated(b)),c()}),a.querySelector("#settings-toggle-notif")?.addEventListener("click",async()=>{if(_t()){if(this.prefs.notificationsOn&&n==="granted"){this.prefs.notificationsOn=!1,this.saveLocal(),e.userId&&await gu(e.userId),i=I(this.prefs.lang,"set_notif_status_off"),c();return}if(!e.userId){c();return}n=await eo(e.userId,!0),n==="granted"?(this.prefs.notificationsOn=!0,this.saveLocal(),i=`✓ ${I(this.prefs.lang,"set_notif_status_on")}`):(this.prefs.notificationsOn=!1,this.saveLocal(),i=I(this.prefs.lang,"set_notif_status_denied")),c();return}if(!("Notification"in window)){i=I(this.prefs.lang,"set_notif_status_unsup"),c();return}if(this.prefs.notificationsOn&&Notification.permission==="granted"){this.prefs.notificationsOn=!1,this.saveLocal(),i=I(this.prefs.lang,"set_notif_status_off"),c();return}await Notification.requestPermission()==="granted"?(this.prefs.notificationsOn=!0,this.saveLocal(),i=`✓ ${I(this.prefs.lang,"set_notif_status_on")}`):(this.prefs.notificationsOn=!1,this.saveLocal(),i=I(this.prefs.lang,"set_notif_status_denied")),c()}),a.querySelector("#settings-delete-account")?.addEventListener("click",async()=>{if(!e.userId||!window.confirm("Безвозвратно удалить ваш аккаунт Arabic Room, весь прогресс обучения, результаты экзаменов и файлы домашних заданий?"))return;const{error:x}=await w.rpc("delete_own_account");if(x){i=`Не удалось удалить аккаунт: ${x.message}`,c();return}await w.auth.signOut().catch(()=>{}),this.closeModal(),e.onAccountDeleted&&await e.onAccountDeleted()}),a.querySelector("#settings-signout")?.addEventListener("click",async()=>{if(!e.onSignOut)return;const b={ru:"Вы уверены, что хотите выйти из аккаунта?",tt:"Аккаунттан чыгарга телисезме?",uz:"Hisobingizdan chiqishga ishonchingiz komilmi?","uz-Cyrl":"Ҳисобингиздан чиқишга ишончингиз комилми?",tg:"Оё мутмаинед, ки аз ҳисоб баромадан мехоҳед?"},x=b[this.prefs.lang]||b.ru;window.confirm(x)&&(this.closeModal(),await e.onSignOut())}),a.querySelector("#settings-done")?.addEventListener("click",()=>this.closeModal())};a.addEventListener("click",h=>{h.target===a&&this.closeModal()});const u=h=>{h.key==="Escape"&&(window.removeEventListener("keydown",u),this.closeModal())};window.addEventListener("keydown",u),document.body.appendChild(a),c(),_t()&&Zn().then(h=>{n=h,h==="granted"&&(this.prefs.notificationsOn=!0,this.saveLocal()),c()})}closeModal(){document.getElementById("arabic-room-settings-overlay")?.remove()}}const Y=new yu,wu=/[\u064B-\u065F\u0670\u0640]/g,ku=/([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;function to(s){return(s||"").replace(wu,"")}function we(s,e="full"){return s?e==="plain"?to(s):e==="endings"?s.replace(ku,""):s:""}function Xt(s){return to(s).replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g," ").replace(/\s+/g," ").trim()}function so(s){return String(s).replace(/\d/g,e=>"٠١٢٣٤٥٦٧٨٩"[Number(e)]||e)}class ao{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=t=>{t.data&&t.data.size>0&&this.chunks.push(t.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,t)=>{const a=this.mediaRecorder;if(!a){t(new Error("Запись не была запущена"));return}a.onstop=async()=>{const r=a.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const i=new Blob(this.chunks,{type:r}),n=await xu(i,24e3),o=URL.createObjectURL(n.blob);e({blob:n.blob,url:o,durationSec:n.durationSec})}catch(i){t(i)}},a.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function xu(s,e){const t=await s.arrayBuffer(),a=window.AudioContext||window.webkitAudioContext,r=new a;try{const i=await r.decodeAudioData(t.slice(0)),n=i.getChannelData(0),o=i.numberOfChannels>1?i.getChannelData(1):null,c=new Float32Array(i.length);for(let x=0;x<i.length;x++)c[x]=o?(n[x]+o[x])*.5:n[x];const u=i.sampleRate/e,h=Math.max(1,Math.round(c.length/u)),d=new Float32Array(h);for(let x=0;x<h;x++){const E=Math.min(c.length-1,Math.floor(x*u));d[x]=c[E]}const _=.012,p=Math.round(e*.08);let m=0,f=d.length-1;for(;m<f&&Math.abs(d[m])<_;)m++;for(;f>m&&Math.abs(d[f])<_;)f--;m=Math.max(0,m-p),f=Math.min(d.length-1,f+p);const y=f>m+400?d.subarray(m,f+1):d;let v=0;for(let x=0;x<y.length;x++){const E=Math.abs(y[x]);E>v&&(v=E)}const k=v>.02?Math.min(3.2,.89/v):1,b=$u(y,e,k);return{blob:new Blob([b],{type:"audio/wav"}),durationSec:Number((y.length/e).toFixed(2))}}finally{await r.close().catch(()=>{})}}function $u(s,e,t){const a=s.length*2,r=new ArrayBuffer(44+a),i=new DataView(r),n=(c,u)=>{for(let h=0;h<u.length;h++)i.setUint8(c+h,u.charCodeAt(h))};n(0,"RIFF"),i.setUint32(4,36+a,!0),n(8,"WAVE"),n(12,"fmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,1,!0),i.setUint32(24,e,!0),i.setUint32(28,e*2,!0),i.setUint16(32,2,!0),i.setUint16(34,16,!0),n(36,"data"),i.setUint32(40,a,!0);let o=44;for(let c=0;c<s.length;c++){const u=Math.max(-1,Math.min(1,s[c]*t));i.setInt16(o,u<0?u*32768:u*32767,!0),o+=2}return r}const Su=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],zi={3:8,5:12,7:15,10:20},_a=20,Eu={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function Tu(s,e){const t=Math.abs(s)%10,a=Math.abs(s)%100;return t===1&&a!==11?e[0]:t>=2&&t<=4&&(a<10||a>=20)?e[1]:e[2]}function Lr(s="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:s})}catch{return new Date().toISOString().slice(0,10)}}const ro="arabic_room_fav_words_v1";function Rr(){try{const s=localStorage.getItem(ro);return s?new Set(JSON.parse(s)):new Set}catch{return new Set}}function io(s){try{localStorage.setItem(ro,JSON.stringify([...s]))}catch{}}async function no(s,e,t){const a=!t,r=Rr();return a?r.add(e):r.delete(e),io(r),s&&(a?await w.from("favorite_words").upsert({student_id:s,word_id:e}):await w.from("favorite_words").delete().eq("student_id",s).eq("word_id",e)),a}async function Di(s,e="Europe/Moscow",t=null){const a=Lr(e),r=Y.prefs.lang,[i,n,o,c,u,h,d]=await Promise.all([w.from("words").select("*").eq("status","published").order("id"),w.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),w.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number"),w.from("chapters").select("id, module_id").eq("status","published"),w.from("modules").select("id, level_id").eq("status","published"),w.from("levels").select("id").eq("status","published"),r!=="ru"?w.from("translations").select("entity_id, field, text").eq("entity_type","word").eq("lang",r).eq("status","published").limit(2e3):Promise.resolve({data:null})]);if(i.error)throw i.error;const _=new Map;for(const H of d.data??[])H.text&&(H.field==="text"||H.field==="ru")&&_.set(H.entity_id,H.text);const p=new Map((i.data??[]).map(H=>[H.id,_.has(String(H.id))?{...H,ru:_.get(String(H.id))}:H])),m=new Set((h.data??[]).map(H=>H.id)),f=new Set((u.data??[]).filter(H=>m.has(H.level_id)).map(H=>H.id)),y=new Set((c.data??[]).filter(H=>f.has(H.module_id)).map(H=>H.id)),v=(o.data??[]).filter(H=>y.has(H.chapter_id)),k=new Set(v.map(H=>H.id)),b=[],x=new Set,E=new Map;v.forEach((H,C)=>E.set(H.id,C));const L=(n.data??[]).filter(H=>k.has(H.lesson_id)).sort((H,C)=>(E.get(H.lesson_id)??9999)-(E.get(C.lesson_id)??9999)||H.sort-C.sort);for(const H of L){const C=p.get(H.word_id);C&&!x.has(C.id)&&(x.add(C.id),b.push(C))}const P=b.length,q=qr();if(!s){const H=new Map;for(const ae of q)H.set(ae,{student_id:"guest",word_id:ae,stage:1,known:!1,mistakes:0,lapses:0,interval_days:1,first_seen:a,next_review:null,last_rating:2,learned_at:a,updated_at:a});return{words:t?b.filter(ae=>t.has(ae.id)||q.has(ae.id)):b,totalProgramWords:P,progressMap:H,favorites:Rr(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}const[O,re,j,$,U]=await Promise.all([w.from("word_progress").select("*").eq("student_id",s),w.from("favorite_words").select("word_id").eq("student_id",s),w.from("daily_log").select("*").eq("student_id",s).eq("day",a).maybeSingle(),w.from("training_log").select("*").eq("student_id",s).eq("day",a).maybeSingle(),w.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",s).order("reviewed_at",{ascending:!1}).limit(40)]),S=new Map((O.data??[]).map(H=>[H.word_id,H])),N=new Set((re.data??[]).map(H=>H.word_id));return io(N),{words:t?b.filter(H=>{if(t.has(H.id))return!0;const C=S.get(H.id);return!!(C&&(C.stage>0||C.known))}):b,totalProgramWords:P,progressMap:S,favorites:N,todayStr:a,todayLog:j.data??null,todayTraining:$.data??null,history:U.data??[]}}function Ui(s){return!!(s&&(s.stage>0||s.known))}function La(s){return!!(s&&(s.stage>=3||s.known))}function Au(s){return!!(s&&s.stage>=3)}function hr(s){return!!(s&&s.stage>0&&(s.mistakes>=2||s.lapses>=1))}function As(s,e,t,a=999){return s.filter(r=>{const i=e.get(r.id);return!!(i&&i.stage>0&&i.next_review&&i.next_review<=t)}).sort((r,i)=>{const n=e.get(r.id),o=e.get(i.id),c=(n.next_review||"").localeCompare(o.next_review||"");return c!==0?c:(o.mistakes||0)-(n.mistakes||0)}).slice(0,a)}function ma(s,e,t,a=[]){const r=new Set(a),i=new Set;for(const o of s)Ui(e.get(o.id))&&i.add(`${o.ar_plain}|${o.ru}`);const n=[];for(const o of s){if(n.length>=t)break;if(r.has(o.id)||Ui(e.get(o.id)))continue;const c=`${o.ar_plain}|${o.ru}`;i.has(c)||(i.add(c),n.push(o))}return n}function Va(s,e){return ma(s,e,99999).length}function Bi(s,e){return e>_a?Math.max(3,Math.ceil(s/2)):s}function pr(s,e){const t=[];return s.length>0&&t.push("intro","speak","practice"),e.length>0&&t.push("review"),s.length>0&&t.push("final"),t}function Fi(s){const{words:e,progressMap:t,todayStr:a,todayLog:r}=s,i=new Set(r?.review_ids??[]),n=[],o=new Set,c=h=>{n.length>=10||o.has(h.id)||(o.add(h.id),n.push(h))},u=!!r?.completed_at;for(const h of e){const d=t.get(h.id);if(!d||d.stage<=0||d.first_seen!==a)continue;const _=d.learned_at?Date.now()-Date.parse(d.learned_at):0;(u||_>=4*3600*1e3)&&c(h)}for(const h of As(e,t,a,30))i.has(h.id)||c(h);for(const h of e)hr(t.get(h.id))&&c(h);for(const h of e)s.favorites.has(h.id)&&(t.get(h.id)?.stage??0)>0&&c(h);return n}async function Lu(s){const{error:e}=await w.rpc("set_daily_goal",{g:s});if(e)throw e}async function Ru(s,e){const{data:t,error:a}=await w.rpc("start_day",{p_new:s,p_review:e});if(a)throw a;return t}async function qu(s){const{data:e,error:t}=await w.rpc("day_step",{p_step:s});if(t)throw t;return e}async function Cu(s){const{error:e}=await w.rpc("mark_word_known",{p_word_id:s});if(e)throw e}async function Ja(s){if(!s.length)return;const{error:e}=await w.rpc("record_words",{items:s});if(e)throw e}async function Iu(s){const{data:e,error:t}=await w.rpc("complete_day",{p_accuracy:s});if(t)throw t;return e}async function Ou(s,e){const{data:t,error:a}=await w.rpc("complete_training",{p_words:s,p_accuracy:e});if(a)throw a;return t}function jt(s){const e=[...s];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function Pu(s,e,t){const a=t==="ar"?s.ar_vocalized:s.ru,r=jt(e.filter(o=>o.id!==s.id).map(o=>t==="ar"?o.ar_vocalized:o.ru).filter(o=>o&&o!==a)),i=[];for(const o of r)if(i.includes(o)||i.push(o),i.length>=3)break;const n=jt([a,...i]);return{options:n,correctIdx:n.indexOf(a)}}function xs(s,e,t){const a=s==="listen"&&!e.audio_url?"ar2ru":s,{options:r,correctIdx:i}=Pu(e,t,a==="ru2ar"?"ar":"ru");return{kind:a,word:e,options:r,correctIdx:i}}class ju{recorder=new ao;clip=null;openDailyNorm(e){this.close();const t=this.createBackdrop(),a=new Map(e.allWords.map(f=>[f.id,f]));let r={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},i=r.accuracy??null;const n=f=>f.map(y=>a.get(y)).filter(y=>!!y),o=()=>{const f=pr(r.new_ids,r.review_ids),y=f.find(b=>!r.steps[b]);if(!y){m();return}const v=f.indexOf(y)+1,k=f.length;if(y==="intro")_("intro",v,k);else if(y==="speak")_("speak",v,k);else if(y==="practice"){const b=n(r.new_ids),x=jt(b).map((A,L)=>xs(L%2===0?"listen":"ar2ru",A,e.allWords)),E=jt(b).map(A=>xs("ru2ar",A,e.allWords));x.length>1&&E[0]?.word.id===x[x.length-1]?.word.id&&E.push(E.shift()),p("practice",[...x,...E],v,k,!1)}else if(y==="review"){const b=n(r.review_ids),x=["ar2ru","ru2ar","listen"],E=jt(b).map((A,L)=>xs(x[L%3],A,e.allWords));p("review",E,v,k,!0)}else{const b=n(r.new_ids),x=jt(b).map(E=>xs("ru2ar",E,e.allWords));p("final",x,v,k,!1)}},c=async f=>{e.extraMode?r.steps[f]=!0:r=await qu(f)},u=(f,y,v)=>`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${Math.round((f-1)/Math.max(1,y)*100)}%"></i></div>
          <span class="small muted" style="font-weight:700">${f}/${y} · ${l(v)}</span>
        </div>
      `,h=f=>I(Y.prefs.lang,f),d=f=>h(f==="intro"?"srs_step_intro":f==="speak"?"srs_step_speak":f==="practice"?"srs_step_practice":f==="review"?"srs_step_review":"srs_step_final"),_=(f,y,v)=>{let k=0;const b=()=>{const x=n(r.new_ids);if(k>=x.length){c(f).then(o);return}const E=x[k];this.clearClip(),t.innerHTML=`
          <div class="card srs-modal">
            ${u(y,v,d(f))}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${l(h(f==="intro"?"quiz_new_word":"quiz_pron_word"))} ${k+1} / ${x.length}
            </div>

            <div class="ar srs-big-word">${l(we(E.ar_vocalized,e.harakatMode))}</div>
            ${E.transcription?`<div class="small muted" style="text-align:center">[${l(E.transcription)}]</div>`:""}
            <div class="srs-word-ru">${l(E.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="${l(h("les_listen"))}">
                ${Te}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${E.root?`<span class="small muted">${l(h("srs_root"))}: <b class="ar" style="font-size:18px">${l(E.root)}</b></span>`:""}
              ${E.plural_ar?`<span class="small muted">${l(h("srs_plural"))}: <b class="ar" style="font-size:18px">${l(we(E.plural_ar,e.harakatMode))}</b></span>`:""}
            </div>

            ${f==="speak"?`
              <div class="speak-box" style="margin-bottom:14px">
                <p class="small muted" style="margin:0 0 10px">
                  ${l(h("quiz_speak_hint"))}
                </p>
                <button type="button" class="btn outline sm" id="srs-rec-btn">${l(h("quiz_rec_self"))}</button>
                <div id="srs-rec-slot" style="margin-top:10px"></div>
              </div>
            `:""}

            <div class="list-stack" style="margin-top:14px">
              <button type="button" class="btn" id="srs-card-next" style="width:100%">
                ${l(k+1<x.length?h("quiz_next"):h(f==="intro"?"quiz_to_speak":"quiz_to_practice"))}
              </button>
              ${f==="intro"&&!e.extraMode&&x.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       ${l(h("quiz_know_already"))}
                     </button>`:""}
            </div>
          </div>
        `,t.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),t.querySelector("#srs-say-word")?.addEventListener("click",()=>{ge.speakArabic(E.ar_vocalized,"m",E.audio_url)}),f==="intro"&&ge.speakArabic(E.ar_vocalized,"m",E.audio_url);const A=t.querySelector("#srs-rec-btn");A?.addEventListener("click",async()=>{if(this.recorder.isRecording){A.disabled=!0,A.textContent="Обработка…";try{this.clip=await this.recorder.stop();const L=t.querySelector("#srs-rec-slot");L&&this.clip&&(L.innerHTML=`<audio controls autoplay src="${l(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}A.disabled=!1,A.textContent="🎙 Записать ещё раз";return}try{ge.stop(),await this.recorder.start(),A.textContent="■ Остановить запись"}catch{A.textContent="Нет доступа к микрофону"}}),t.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{Ya([E.id]),await Cu(E.id),r.new_ids=r.new_ids.filter(L=>L!==E.id),b()}),t.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),k++,b()})};b()},p=(f,y,v,k,b)=>{this.mountQuizLoop({backdrop:t,questions:y,harakatMode:e.harakatMode,headerHtml:x=>u(v,k,`${d(f)} (${x+1}/${y.length})`),askSelfRating:b,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(x,E)=>{t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${l(h("quiz_saving"))}</p></div>`;const A=x.size,L=[...x.values()].filter(Boolean).length;if(f==="review"){const P=[...x.entries()].map(([q,O])=>({id:q,ok:O,r:O?E.get(q)??2:0}));await Ja(P)}else if(f==="final"){i=A>0?Math.round(L/A*100):100;const P=[...x.entries()].map(([q,O])=>({id:q,ok:O,new:!0}));await Ja(P)}await c(f),o()}})},m=async()=>{t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Завершаем дневную норму…</p></div>',Ya([...r.new_ids,...r.review_ids]);let f=e.currentStreak;!e.extraMode&&!r.completed_at&&(r=await Iu(i??100),f=Math.max(1,e.currentStreak||1));const y=n(r.new_ids);t.innerHTML=`
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${l(e.extraMode?h("quiz_extra_done_title"):h("quiz_norm_done_title"))}
          </h2>
          <p class="muted" style="margin:0">
            ${e.extraMode?`${y.length}`:`${y.length} / ${r.review_ids.length}${r.accuracy!=null?` · ${r.accuracy}%`:""}`}
          </p>
          ${e.extraMode?"":`<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${f} ${l(h("home_unit_days"))}</span>
                   <span class="badge ok">+50 XP</span>
                 </div>`}

          ${y.length?`
            <h3 style="text-align:left;margin:20px 0 8px">${l(h("quiz_session_words"))}</h3>
            <div class="list-stack" style="text-align:left">
              ${y.map(v=>`
                <div class="admin-item-row" style="padding:10px 14px">
                  <div class="row">
                    <button type="button" class="icon-btn" data-done-say="${v.id}">${Te}</button>
                    <b>${l(v.ru)}</b>
                  </div>
                  <span class="ar" style="font-size:25px;color:var(--brand)">${l(we(v.ar_vocalized,e.harakatMode))}</span>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="list-stack" style="margin-top:18px">
            ${e.onStartExtra?`<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">${l(h("srs_extra_3"))}</button>`:""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">${l(h("set_done"))}</button>
          </div>
        </div>
      `,t.querySelectorAll("[data-done-say]").forEach(v=>{v.addEventListener("click",()=>{const k=a.get(Number(v.dataset.doneSay));k&&ge.speakArabic(k.ar_vocalized,"m",k.audio_url)})}),t.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),t.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};o()}openWorkout(e){this.close();const t=this.createBackdrop(),a=["ar2ru","ru2ar","listen"],r=e.allWords.length>=4?e.allWords:e.targetWords,i=jt(e.targetWords).map((n,o)=>xs(a[o%3],n,r));this.mountQuizLoop({backdrop:t,questions:i,harakatMode:e.harakatMode,headerHtml:n=>`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${Math.round(n/Math.max(1,i.length)*100)}%"></i></div>
            <span class="small muted" style="font-weight:700">${n+1}/${i.length} · ${l(e.title)}</span>
          </div>
        `,askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(n,o)=>{const c=n.size,u=[...n.values()].filter(Boolean).length,h=c>0?Math.round(u/c*100):100,d=[...n.entries()].filter(([,p])=>p).map(([p])=>p);Ya(d.length>0?d:[...n.keys()]);const _=p=>I(Y.prefs.lang,p);if(e.studentSignedIn){t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${l(_("quiz_saving"))}</p></div>`;const p=[...n.entries()].map(([m,f])=>({id:m,ok:f,r:f?o.get(m)??2:0}));await Ja(p),e.isOfficialDailyTraining&&await Ou(c,h)}t.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${l(e.title)} — ${l(_("quiz_done"))}</h2>
            <p class="muted" style="margin:0">${l(_("quiz_correct_of"))}: <b>${u}</b> / <b>${c}</b> · ${l(_("quiz_accuracy"))} <b>${h}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 XP</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">${l(_("set_done"))}</button>
          </div>
        `,t.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let t=0,a=null;const r=new Map,i=new Map,n=()=>{if(t>=e.questions.length){e.onComplete(r,i);return}const o=d=>I(Y.prefs.lang,d),c=e.questions[t],u=a!==null,h=u&&a===c.correctIdx;e.backdrop.innerHTML=`
        <div class="card srs-modal">
          ${e.headerHtml(t)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${l(c.kind==="listen"?o("quiz_listen_pick"):c.kind==="ar2ru"?o("quiz_pick_tr"):o("quiz_how_ar"))}
          </div>

          ${c.kind==="listen"?`<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${Te}</button>
                 </div>`:c.kind==="ar2ru"?`<div class="ar srs-big-word">${l(we(c.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${Te} ${l(o("les_listen"))}</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${l(c.word.ru)}</div>`}

          <div class="options-grid">
            ${c.options.map((d,_)=>{let p="opt-btn";u&&(_===c.correctIdx?p+=" correct":_===a&&(p+=" wrong"));const m=/[\u0600-\u06FF]/.test(d);return`
                  <button type="button" class="${p}" data-srs-opt="${_}" ${u?"disabled":""}>
                    ${m?`<span class="ar" style="font-size:24px">${l(we(d,e.harakatMode))}</span>`:l(d)}
                  </button>
                `}).join("")}
          </div>

          ${u?e.askSelfRating&&h?`
                <div style="margin-top:16px;text-align:center">
                  <p class="small muted" style="margin:0 0 8px">
                    ${l(o("quiz_rate_prompt"))}
                  </p>
                  <div class="srs-rate-row">
                    <button type="button" class="btn outline sm" data-srs-rate="1">${l(o("quiz_rate_hard"))}</button>
                    <button type="button" class="btn sm" data-srs-rate="2">${l(o("quiz_rate_ok"))}</button>
                    <button type="button" class="btn gold sm" data-srs-rate="3">${l(o("quiz_rate_easy"))}</button>
                  </div>
                </div>
              `:`
                <div class="ex-footer">
                  <button type="button" class="btn" id="srs-q-next" style="width:100%">${l(o("quiz_next"))}</button>
                </div>
              `:""}
        </div>
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{ge.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url)}),!u&&c.kind==="listen"&&ge.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(d=>{d.addEventListener("click",()=>{a=Number(d.dataset.srsOpt);const _=a===c.correctIdx;r.has(c.word.id)?_||r.set(c.word.id,!1):r.set(c.word.id,_),ge.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url),n()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(d=>{d.addEventListener("click",()=>{i.set(c.word.id,Number(d.dataset.srsRate)),a=null,t++,n()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{a=null,t++,n()})};n()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),ge.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const Ls=new ju,Je=75,Mu=.7,oo="arabic_room_local_practiced_words_v1",lo="arabic_room_local_passed_exams_v1",co="ar_placement_level_num";function qr(){try{const s=localStorage.getItem(oo);return s?new Set(JSON.parse(s).filter(e=>typeof e=="number")):new Set}catch{return new Set}}function Ya(s){try{const e=qr();for(const t of s)typeof t=="number"&&t>0&&e.add(t);localStorage.setItem(oo,JSON.stringify([...e]))}catch{}}function uo(){try{const s=localStorage.getItem(lo);return s?new Set(JSON.parse(s).filter(Boolean)):new Set}catch{return new Set}}function Nu(s){if(s)try{const e=uo();e.add(s),localStorage.setItem(lo,JSON.stringify([...e]))}catch{}}function zu(){try{const s=localStorage.getItem(co);if(s===null||s==="")return null;const e=Number(s);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function Hi(s){try{localStorage.setItem(co,String(s))}catch{}}async function Pa(s,e,t){const a=t?.role==="admin"||t?.role==="teacher",r=Oa(),i=new Map;for(const[S,N]of Object.entries(r)){const X=Number(S);Number.isFinite(X)&&i.set(X,{bestScore:N.best_score??0,golden:!!N.golden})}const n=qr(),o=uo(),[c,u,h,d]=await Promise.all([w.from("exams").select("id, scope, title, level_id, module_id, chapter_id, status").eq("status","published"),e?w.from("lesson_progress").select("lesson_id, best_score, golden").eq("student_id",e):Promise.resolve({data:[]}),e?w.from("word_progress").select("word_id, stage, known").eq("student_id",e):Promise.resolve({data:[]}),e?w.from("exam_attempts").select("exam_id, passed").eq("student_id",e).eq("passed",!0):Promise.resolve({data:[]})]);for(const S of u.data??[]){const N=i.get(S.lesson_id);i.set(S.lesson_id,{bestScore:Math.max(N?.bestScore??0,S.best_score??0),golden:!!(N?.golden||S.golden)})}for(const S of h.data??[])(S.stage>0||S.known)&&n.add(S.word_id);for(const S of d.data??[])S.passed&&o.add(S.exam_id);const _=new Map,p=new Map,m=new Map,f=new Map,y=new Set,v=new Set,k=new Set,b=new Set,x=new Set(n);if(!s)return{bypassLocks:a,levels:_,modules:p,chapters:m,lessons:f,unlockedLevelIds:y,unlockedModuleIds:v,unlockedChapterIds:k,unlockedLessonIds:b,unlockedWordIds:x,practicedWordIds:n,passedExamIds:o,isExamUnlocked:()=>({unlocked:!0,reason:null})};const E=Y.prefs.lang,A=S=>I(E,S);let L=c.data??[];if(E!=="ru"&&L.length>0){const{data:S}=await w.from("translations").select("entity_id, text").eq("entity_type","exam").eq("field","title").eq("lang",E).eq("status","published").in("entity_id",L.map(N=>N.id));if(S?.length){const N=new Map;for(const X of S)X.text&&N.set(X.entity_id,X.text);L=L.map(X=>({...X,title:N.get(X.id)??X.title}))}}const P=new Map,q=new Map,O=new Map;for(const S of L)S.scope==="chapter"&&S.chapter_id!==null&&!P.has(S.chapter_id)?P.set(S.chapter_id,S):S.scope==="module"&&S.module_id!==null&&!q.has(S.module_id)?q.set(S.module_id,S):S.scope==="level"&&S.level_id!==null&&!O.has(S.level_id)&&O.set(S.level_id,S);const re=new Map;for(const S of s.lessonWordLinks){const N=re.get(S.lesson_id)??[];N.push(S.word_id),re.set(S.lesson_id,N)}let j=null;if(t?.current_level_id){const S=s.levels.find(N=>N.id===t.current_level_id);S&&(j=S.number)}if(j===null){const S=zu();S!==null&&(j=S)}const $=[...s.levels];for(let S=0;S<$.length;S++){const N=$[S],X=j!==null&&N.number<j;let H=a||S===0||j!==null&&N.number<=j,C=null;if(!H&&S>0){const ce=$[S-1];_.get(ce.id)?.completed?H=!0:C=A("gate_open_after").replace("{name}",ce.title)}const ae=s.modules.filter(ce=>ce.level_id===N.id);let pe=0;for(let ce=0;ce<ae.length;ce++){const ve=ae[ce];let D=a||X,Oe=null;if(!D)if(!H)D=!1,Oe=C;else if(ce===0)D=!0;else{const oe=ae[ce-1],ye=p.get(oe.id);ye?.completed?D=!0:ye&&!ye.chaptersOk?Oe=A("gate_open_after").replace("{name}",`${oe.title} (${ye.chaptersCompleted}/${ye.chaptersTotal})`):Oe=A("gate_open_after").replace("{name}",oe.title)}const Ae=s.chapters.filter(oe=>oe.module_id===ve.id);let Pe=0;for(let oe=0;oe<Ae.length;oe++){const ye=Ae[oe];let De=a||X,Se=null;if(!De)if(!D)De=!1,Se=Oe;else if(oe===0)De=!0;else{const We=Ae[oe-1],Re=m.get(We.id);if(Re?.completed)De=!0;else if(Re){const gt=[];Re.lessonsOk||gt.push(`${A("gate_ch_lessons")} ≥ ${Je}% (${Re.lessonsPassed}/${Re.lessonsTotal})`),Re.wordsOk||gt.push(`${A("gate_ch_words")} 70% (${Re.wordsPracticed}/${Re.wordsRequired})`),!Re.examPassed&&Re.chapterExamId&&gt.push(`${A("gate_ch_exam")} ≥ 80%`),Se=`${We.title}: ${gt.join(" · ")}.`}}const ke=s.lessons.filter(We=>We.chapter_id===ye.id);let ft=0;const fs=new Set;for(let We=0;We<ke.length;We++){const Re=ke[We],gt=re.get(Re.id)??[];for(const ne of gt)fs.add(ne);const Js=i.get(Re.id),G=Js?.bestScore??0,Ys=!!Js?.golden,Qs=X||G>=Je;Qs&&ft++;let T=a||X,z=null;if(!T)if(!De)T=!1,z=Se;else if(We===0)T=!0;else{const ne=ke[We-1];f.get(ne.id)?.passed?T=!0:z=A("gate_pass_lesson").replace("{name}",ne.title).replace("{pct}",String(Je))}if(T){b.add(Re.id);for(const ne of gt)x.add(ne)}f.set(Re.id,{lessonId:Re.id,chapterId:ye.id,unlocked:T,lockReason:T?null:z,passed:Qs,golden:Ys,bestScore:G})}const Ht=[...fs],Ks=Ht.filter(We=>!n.has(We)),Ee=Ht.length,lt=X?Ee:Ee-Ks.length,ct=Math.ceil(Ee*Mu),gs=Ee>0?Math.round(lt/Ee*100):100,Wt=X||Ee===0||lt>=ct,vs=ke.length,dt=X||vs===0||ft>=vs,St=P.get(ye.id)??null,Ma=dt&&Wt,Gt=X||!St||o.has(St.id),Vs=dt&&Wt&&Gt;De&&k.add(ye.id),Vs&&Pe++,m.set(ye.id,{chapterId:ye.id,moduleId:ve.id,unlocked:De,lockReason:De?null:Se,lessonsPassed:ft,lessonsTotal:vs,lessonsOk:dt,wordIds:Ht,unpracticedWordIds:Ks,wordsPracticed:lt,wordsRequired:ct,wordsTotal:Ee,wordsPct:gs,wordsOk:Wt,chapterExamId:St?.id??null,chapterExamTitle:St?.title??null,examReady:Ma,examPassed:Gt,completed:Vs})}const Ye=Ae.length,Le=X||Ye>0&&Pe>=Ye,de=q.get(ve.id)??null,F=Le,se=X||!de||o.has(de.id),he=Le&&se;D&&v.add(ve.id),he&&pe++,p.set(ve.id,{moduleId:ve.id,levelId:N.id,unlocked:D,lockReason:D?null:Oe,chaptersCompleted:Pe,chaptersTotal:Ye,chaptersOk:Le,moduleExamId:de?.id??null,moduleExamTitle:de?.title??null,examReady:F,examPassed:se,completed:he})}const _e=ae.length,M=X||_e>0&&pe>=_e,ee=O.get(N.id)??null,te=M,J=X||!ee||o.has(ee.id),ue=M&&J;H&&y.add(N.id),_.set(N.id,{levelId:N.id,levelNumber:N.number,unlocked:H,lockReason:H?null:C,modulesCompleted:pe,modulesTotal:_e,modulesOk:M,levelExamId:ee?.id??null,levelExamTitle:ee?.title??null,examReady:te,examPassed:J,completed:ue})}return{bypassLocks:a,levels:_,modules:p,chapters:m,lessons:f,unlockedLevelIds:y,unlockedModuleIds:v,unlockedChapterIds:k,unlockedLessonIds:b,unlockedWordIds:x,practicedWordIds:n,passedExamIds:o,isExamUnlocked:S=>{if(a||S.scope==="placement"||S.scope==="group_custom")return{unlocked:!0,reason:null};if(o.has(S.id))return{unlocked:!0,reason:null};if(S.scope==="chapter"&&S.chapter_id!==null){const N=m.get(S.chapter_id);if(!N)return{unlocked:!0,reason:null};if(!N.unlocked)return{unlocked:!1,reason:A("gate_reach_ch")};if(!N.lessonsOk||!N.wordsOk){const X=[];return N.lessonsOk||X.push(`${A("gate_ch_lessons")} ≥ ${Je}% (${N.lessonsPassed}/${N.lessonsTotal})`),N.wordsOk||X.push(`${A("gate_ch_words")} 70% (${N.wordsPracticed}/${N.wordsRequired})`),{unlocked:!1,reason:X.join(" · ")}}return{unlocked:!0,reason:null}}if(S.scope==="module"&&S.module_id!==null){const N=p.get(S.module_id);return N?N.unlocked?N.chaptersOk?{unlocked:!0,reason:null}:{unlocked:!1,reason:`${A("gate_ch_lessons")} (${N.chaptersCompleted}/${N.chaptersTotal})`}:{unlocked:!1,reason:A("gate_reach_mod")}:{unlocked:!0,reason:null}}if(S.scope==="level"&&S.level_id!==null){const N=_.get(S.level_id);return N?!N.unlocked||!N.modulesOk?{unlocked:!1,reason:A("gate_complete_mods").replace("{done}",String(N.modulesCompleted)).replace("{tot}",String(N.modulesTotal))}:{unlocked:!0,reason:null}:{unlocked:!0,reason:null}}return{unlocked:!0,reason:null}}}}async function Wi(s){const e=[...new Set([...s.targetWordIds,...s.fallbackAllWordIds??[]])];if(e.length===0)return;const{data:t}=await w.from("words").select("*").in("id",e).eq("status","published"),a=t??[];if(a.length===0)return;const r=new Map(a.map(n=>[n.id,n])),i=s.targetWordIds.map(n=>r.get(n)).filter(n=>!!n).slice(0,14);i.length!==0&&Ls.openWorkout({title:s.title,targetWords:i,allWords:a.length>=4?a:i,harakatMode:s.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:s.studentSignedIn,onFinished:s.onFinished})}const us={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",grammar:"📘 Грамматика (выбор и пропуски)",translate:"🌍 Перевод предложений (русский → арабский)",ar2ru:"📖 Словарь (арабский → русский и пары)",reading:"📄 Чтение и понимание текста",listen_pick:"🎧 Аудирование (Уровни 0–2)",build_sentence:"🧱 Сборка предложений (Уровни 0–2)",ru2ar:"🌍 Перевод (русский → арабский)",cards:"🧩 Интерактивный тест по уроку (микс)"},Du=["written","mix","grammar","translate","ar2ru","reading","listen_pick","build_sentence"];function fa(s){return s==="male"?"Мужская группа":s==="female"?"Женская группа":"Общая группа"}async function ho(s,e){let t=w.from("groups").select("*").order("created_at",{ascending:!1});e||(t=t.eq("teacher_id",s));const{data:a,error:r}=await t;if(r)throw r;return a??[]}async function Uu(s){const{data:e,error:t}=await w.from("groups").insert({teacher_id:s.teacherId,name:s.name.trim(),section:s.section,current_level_id:s.currentLevelId}).select("*").single();if(t)throw t;return e}async function Bu(s,e){const{error:t}=await w.from("groups").update(e).eq("id",s);if(t)throw t}async function Fu(s){const{data:e,error:t}=await w.rpc("regenerate_group_invite_code",{p_group_id:s});if(t)throw t;return String(e||"")}async function Hu(s,e){const{error:t}=await w.from("group_members").delete().eq("group_id",s).eq("student_id",e);if(t)throw t}async function po(s,e){const{error:t}=await w.rpc("teacher_set_student_level",{p_student_id:s,p_level_id:e});if(t)throw t}async function Wu(s,e){const{data:t,error:a}=await w.rpc("teacher_set_group_students_level",{p_group_id:s,p_level_id:e});if(a)throw a;return Number(t??0)}async function Gu(s,e){const{data:t,error:a}=await w.rpc("teacher_rename_student",{p_student_id:s,p_full_name:e});if(a)throw a;return String(t??e)}async function Ku(s,e,t){const{error:a}=await w.rpc("teacher_transfer_student_group",{p_student_id:s,p_from_group_id:e,p_to_group_id:t});if(a)throw a}async function _r(s){const{data:e,error:t}=await w.rpc("get_group_gradebook",{p_group_id:s});if(t)throw t;return Array.isArray(e)?e:[]}async function Vu(s){const{data:e,error:t}=await w.from("assignments").select("*").eq("group_id",s).order("created_at",{ascending:!1});if(t)throw t;return e??[]}async function Ju(s){const{data:e,error:t}=await w.rpc("create_group_assignment",{p_group_id:s.groupId,p_lesson_id:s.lessonId,p_title:s.title,p_type:s.type,p_question_count:s.questionCount,p_instructions:s.instructions||null,p_due_date:s.dueDate||null,p_ref_body:s.refBody||null,p_notify:s.notify,p_lesson_ids:s.lessonIds&&s.lessonIds.length>0?s.lessonIds:null});if(t)throw t;return e}async function Yu(s){const{error:e}=await w.from("assignments").delete().eq("id",s);if(e)throw e}async function Qu(s){const[e,t]=await Promise.all([w.from("submissions").select("*, profiles(full_name)").eq("assignment_id",s).order("submitted_at",{ascending:!1}),w.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",s).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(t.error)throw t.error;return{quiz:e.data??[],written:t.data??[]}}async function Xu(s){const{data:e,error:t}=await w.rpc("review_written_homework",{p_submission_id:s.submissionId,p_status:s.status,p_comment:s.comment});if(t)throw t;return e}async function Zu(s,e){const{error:t}=await w.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",s);if(t)throw t}async function _o(s){if(!s.length)return[];const e=[];for(const t of s){const{data:a}=await w.storage.from("homework").createSignedUrl(t,3600);if(a?.signedUrl){const r=t.split("/");e.push({path:t,url:a.signedUrl,name:r[r.length-1]||"Файл"})}}return e}async function mr(s){const{data:e,error:t}=await w.rpc("send_teacher_message",{p_title:s.title,p_body:s.body,p_audience:s.audience,p_audience_ref:s.audienceRef,p_assignment_id:null});if(t)throw t;return(async()=>{try{let a=[];if(s.audience==="student"&&s.audienceRef)a=[s.audienceRef];else if(s.audience==="group"&&s.audienceRef){const{data:r}=await w.from("group_members").select("student_id").eq("group_id",s.audienceRef);a=(r??[]).map(i=>i.student_id)}a.length>0&&await w.functions.invoke("send-push",{body:{student_ids:a,title:s.title,body:s.body,data:{target:"notifications",audience:s.audience}}})}catch{}})(),Number(e??0)}async function eh(s){const{data:e,error:t}=await w.from("messages").select("*").eq("sender_id",s).order("created_at",{ascending:!1}).limit(25);if(t)throw t;return e??[]}async function th(s){const{data:e,error:t}=await w.from("group_members").select("group_id, groups(*)").eq("student_id",s);if(t)throw t;const a=[];for(const p of e??[])p.groups&&!p.groups.archived_at&&a.push(p.groups);if(!a.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const r=a.map(p=>p.id),[i,n,o,c]=await Promise.all([w.from("assignments").select("*").in("group_id",r).order("created_at",{ascending:!1}),w.from("submissions").select("*").eq("student_id",s),w.from("written_subs").select("*").eq("student_id",s),w.from("assignment_refs").select("assignment_id, body")]),u=i.data??[],h={};for(const p of n.data??[])h[p.assignment_id]=p;const d={};for(const p of o.data??[])d[p.assignment_id]=p;const _={};for(const p of c.data??[])p.body&&(_[p.assignment_id]=p.body);return{groups:a,assignments:u,quizSubs:h,writtenSubs:d,refs:_}}async function sh(s){const{error:e}=await w.rpc("leave_group",{p_group_id:s});if(e)throw e}async function ah(s){const{data:e,error:t}=await w.rpc("get_homework_questions",{p_assignment_id:s});if(t)throw t;return e??[]}async function rh(s,e,t){const{data:a,error:r}=await w.rpc("submit_homework_quiz",{p_assignment_id:s,p_score:Math.round(e),p_answers:t??[]});if(r)throw r;return a}async function ih(s,e,t){const a=Array.from(t).slice(0,10),r=[];for(let i=0;i<a.length;i++){const n=a[i],o=n.name.replace(/[^a-zA-Z0-9._-]/g,"_"),c=`${s}/${e}/${Date.now()}_${i+1}_${o}`,{error:u}=await w.storage.from("homework").upload(c,n,{upsert:!0,contentType:n.type||"image/jpeg"});if(u)throw u;r.push(c)}return r}async function nh(s){const{data:e,error:t}=await w.rpc("submit_written_homework",{p_assignment_id:s.assignmentId,p_note:s.note,p_files:s.files});if(t)throw t;return e}async function oh(s){const{data:e,error:t}=await w.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",s).order("message_id",{ascending:!1}).limit(30);if(t)throw t;const a=[];for(const r of e??[])r.messages&&a.push({message_id:r.message_id,read_at:r.read_at,title:r.messages.title,body:r.messages.body,audience_label:r.messages.audience_label,assignment_id:r.messages.assignment_id,created_at:r.messages.created_at});return a.sort((r,i)=>r.created_at<i.created_at?1:-1),a}async function Qa(s){await w.rpc("mark_message_read",{p_message_id:s})}async function lh(){await w.rpc("mark_all_messages_read")}const fr=[{id:"el:TL2AdQgi37ZHBi9kafrE",label:"Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)",gender:"m",sampleUrl:"./demo-el/mohammed_v4_r1.mp3"},{id:"el:BrKeRgI6Ivb2zWjD6qte",label:"Celil · ElevenLabs v4 (Ясир · классическая Фусха)",gender:"m",sampleUrl:"./demo-el/celil_v4_r1.mp3"},{id:"el:AaPQgKx5hTECmrEMhiZn",label:"Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)",gender:"m",sampleUrl:"./demo-el/mahmoud_v4_r1.mp3"},{id:"el:brtiSvnurnJNVsq4iW0N",label:"Farah · ElevenLabs v4 (Женский · Устаза Сальма)",gender:"f",sampleUrl:"./demo-el-f/farah_r7.mp3"},{id:"el:XqBsupHsDWDlQoYIcsuE",label:"Zagu · ElevenLabs v4 (Женский · Марьям)",gender:"f",sampleUrl:"./demo-el-f/zagu_r7.mp3"},{id:"el:AHbaqQt1RVWdzjGu18Q4",label:"Leen · ElevenLabs v4 (Женский · Амина)",gender:"f",sampleUrl:"./demo-el-f/leen_r7.mp3"},{id:"ar-SA-HamedNeural",label:"Хамед (Azure · Сауд. Аравия)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function At(s){const{data:e}=await w.from("lessons").select("content_version").eq("id",s).maybeSingle();e&&await w.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",s)}async function Gi(s){const e=String(s.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),t=`human/${s.targetKind}/${e}.${s.ext}`,a=await w.storage.from("audio").upload(t,s.fileOrBlob,{contentType:s.contentType,upsert:!0});if(a.error)throw a.error;const r=`${w.storage.from("audio").getPublicUrl(t).data.publicUrl}?v=${Date.now()}`;if(s.targetKind==="w"){const{error:i}=await w.from("words").update({audio_url:r}).eq("id",Number(s.targetId));if(i)throw i}else if(s.targetKind==="we"){const{error:i}=await w.from("word_examples").update({audio_url:r}).eq("id",Number(s.targetId));if(i)throw i}else if(s.targetKind==="l"){const{error:i}=await w.from("dialog_lines").update({audio_url:r}).eq("id",Number(s.targetId));if(i)throw i}else if(s.targetKind==="ex"){const{error:i}=await w.from("exercises").update({audio_url:r}).eq("id",Number(s.targetId));if(i)throw i}else if(s.targetKind==="source"){const{error:i}=await w.from("islamic_sources").update({audio_url:r}).eq("id",String(s.targetId));if(i)throw i}else if(s.targetKind==="alpha"&&s.lessonId&&s.alphaKey){const{data:i,error:n}=await w.from("lesson_sections").select("id, config").eq("lesson_id",s.lessonId).eq("kind","alphabet").maybeSingle();if(n)throw n;if(i){const o=i.config||{},c={...o.audio_map||{},[s.alphaKey]:r},{error:u}=await w.from("lesson_sections").update({config:{...o,audio_map:c}}).eq("id",i.id);if(u)throw u}}return s.lessonId&&await At(s.lessonId),r}async function gr(s){const{data:e,error:t}=await w.functions.invoke("tts",{body:s});if(t)throw new Error(t.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function Ki(){const[s,e,t,a,r]=await Promise.all([w.from("levels").select("*").order("sort").order("number"),w.from("modules").select("*").order("sort").order("number"),w.from("chapters").select("*").order("sort").order("number"),w.from("lessons").select("*").order("sort").order("number"),w.from("characters").select("*").order("id")]);if(s.error)throw s.error;return{levels:s.data??[],modules:e.data??[],chapters:t.data??[],lessons:a.data??[],characters:r.data??[]}}async function ch(){const[s,e]=await Promise.all([w.from("islamic_sources").select("*").order("created_at",{ascending:!1}),w.from("content_source_links").select("*").order("id",{ascending:!1})]);if(s.error)throw s.error;return{sources:s.data??[],links:e.data??[]}}async function dh(){const[s,e]=await Promise.all([w.from("languages").select("*").order("sort"),w.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(s.error)throw s.error;return{languages:s.data??[],translations:e.data??[]}}async function uh(){const[s,e,t,a,r,i,n,o]=await Promise.all([w.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),w.from("levels").select("id",{count:"exact",head:!0}),w.from("modules").select("id",{count:"exact",head:!0}),w.from("chapters").select("id",{count:"exact",head:!0}),w.from("lessons").select("id",{count:"exact",head:!0}),w.from("words").select("id",{count:"exact",head:!0}),w.from("exercises").select("id",{count:"exact",head:!0}),w.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:s.data??[],counts:{levels:e.count??0,modules:t.count??0,chapters:a.count??0,lessons:r.count??0,words:i.count??0,exercises:n.count??0,verifiedSources:o.count??0}}}async function hh(s,e){const{error:t}=await w.from("profiles").update({role:e}).eq("id",s);if(t)throw t}const ph=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat"]),_h=new Set(["listening","speaking","reading","writing","grammar_vocab"]),mh=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function fh(s){const e=s.replace(/\r\n/g,`
`).split(`
`).map(n=>n.trim()).filter(n=>n.length>0);if(e.length<2)return[];const t=e[0],a=t.split(";").length>t.split(",").length?";":",",r=n=>{const o=[];let c="",u=!1;for(let h=0;h<n.length;h++){const d=n[h];d==='"'?u&&n[h+1]==='"'?(c+='"',h++):u=!u:d===a&&!u?(o.push(c.trim()),c=""):c+=d}return o.push(c.trim()),o},i=r(t).map(n=>n.replace(/^\uFEFF/,"").trim());return e.slice(1).map(n=>{const o=r(n),c={};return i.forEach((u,h)=>{u&&(c[u]=o[h]??"")}),c})}function gh(s,e,t){let a=[];if(e==="json"){const n=JSON.parse(t);if(!Array.isArray(n))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");a=n}else if(a=fh(t),!a.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const r=a.map((n,o)=>{const c=[],u=o+1;if(s==="words"){const f=String(n.ar_vocalized??n.ar??"").trim(),y=String(n.ru??"").trim(),v=String(n.part_of_speech??"").trim()||null,k=String(n.gender??"").trim()||null;return f?/[\u0600-\u06FF]/.test(f)||c.push("Поле ar_vocalized не содержит арабских букв"):c.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),y||c.push("Отсутствует русский перевод (ru)"),v&&!mh.has(v)&&c.push(`Недопустимая часть речи: ${v}`),k&&k!=="m"&&k!=="f"&&c.push("Пол (gender) должен быть m, f или пустым"),{rowNum:u,valid:c.length===0,errors:c,summaryAr:f||"—",summaryRu:y||"—",normalized:{ar_vocalized:f,ru:y,transcription:String(n.transcription??"").trim()||null,part_of_speech:v,gender:k,plural_ar:String(n.plural_ar??"").trim()||null,root:String(n.root??"").trim()||null,grammar_notes:String(n.grammar_notes??"").trim()||null,tts_hint:String(n.tts_hint??"").trim()||null,status:n.status==="published"||n.status==="reviewed"?n.status:"published"}}}if(s==="dialog_lines"){const f=String(n.ar_vocalized??n.ar??"").trim(),y=String(n.ru??"").trim(),v=String(n.speaker_slot??"a").trim(),k=String(n.voice??"m").trim();return f||c.push("Отсутствует арабская реплика (ar_vocalized)"),y||c.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(v)||c.push("speaker_slot должен быть a, b, c или narrator"),k!=="m"&&k!=="f"&&c.push("voice должен быть m или f"),{rowNum:u,valid:c.length===0,errors:c,summaryAr:f||"—",summaryRu:y||"—",normalized:{speaker_slot:v,speaker_name_ar:String(n.speaker_name_ar??"").trim()||null,voice:k,ar_vocalized:f,ru:y,tts_hint:String(n.tts_hint??"").trim()||null,sort:Number(n.sort??u)}}}const h=String(n.type??"").trim(),d=String(n.skill??"grammar_vocab").trim(),_=String(n.prompt_ru??"").trim(),p=String(n.prompt_ar??"").trim()||null;let m={};if(ph.has(h)||c.push(`Неизвестный тип упражнения: "${h}"`),_h.has(d)||c.push(`Неизвестный навык (skill): "${d}"`),_||c.push("Отсутствует формулировка задания (prompt_ru)"),typeof n.payload=="object"&&n.payload!==null)m=n.payload;else if(typeof n.payload=="string"&&n.payload.trim())try{m=JSON.parse(n.payload)}catch{c.push("Поле payload содержит некорректный JSON")}else typeof n.options=="string"&&n.options.trim()&&(m={options:n.options.split("|").map(f=>f.trim()),correct:Number(n.correct??0)});return{rowNum:u,valid:c.length===0,errors:c,summaryAr:p||h,summaryRu:_||"—",normalized:{type:h,skill:d,prompt_ru:_,prompt_ar:p,payload:m,explanation:String(n.explanation??"").trim()||null,difficulty:Number(n.difficulty??1),status:"published",sort:Number(n.sort??u)}}}),i=r.filter(n=>n.valid).length;return{kind:s,total:r.length,validCount:i,errorCount:r.length-i,rows:r}}async function vh(s,e,t){if(t.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const a=t.rows.map(n=>n.normalized);if(!a.length)return 0;if(t.kind==="words"){const{data:n,error:o}=await w.from("words").insert(a).select("id");if(o)throw o;const c=(n??[]).map((u,h)=>({lesson_id:s,word_id:u.id,is_new:!0,sort:h+1}));if(c.length){const{error:u}=await w.from("lesson_words").insert(c);if(u)throw u}return await At(s),c.length}if(t.kind==="dialog_lines"){const n=a.map(c=>({...c,lesson_id:s,section_id:e})),{error:o}=await w.from("dialog_lines").insert(n);if(o)throw o;return await At(s),n.length}const r=a.map(n=>({...n,lesson_id:s,section_id:e})),{error:i}=await w.from("exercises").insert(r);if(i)throw i;return await At(s),r.length}function Rs(s){return s?s.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':s.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':s.includes("/el/")?'<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class bh{recorder=new ao;clip=null;timerHandle=null;elapsedSec=0;open(e,t){this.close();const a=document.createElement("div");a.className="studio-backdrop",a.id="arabic-room-audio-studio";let r=e.defaultGender==="f"?"el:brtiSvnurnJNVsq4iW0N":"el:TL2AdQgi37ZHBi9kafrE",i="-12%",n=e.currentTtsHint??"",o="",c=!1;const u=()=>{a.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${l(e.label)}</b>
              ${Rs(e.currentAudioUrl)}
            </div>
            <button type="button" class="btn outline sm" id="studio-close">✕ Закрыть</button>
          </div>

          <div class="studio-ar-preview">
            <div class="ar" style="font-size:28px">${l(e.arText)}</div>
            ${e.currentAudioUrl?`<button type="button" class="btn outline sm" id="studio-play-current">
                     ${Te} <span>Прослушать текущую запись</span>
                   </button>`:""}
          </div>

          ${o?`<div class="studio-status">${l(o)}</div>`:""}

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
                  <audio controls src="${l(this.clip.url)}" style="width:100%;height:38px"></audio>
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
                    value="${l(n)}"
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
                      ${fr.map(m=>`<option value="${l(m.id)}" ${m.id===r?"selected":""}>${l(m.label)}</option>`).join("")}
                    </select>
                    <button type="button" class="btn outline sm" id="studio-audition-voice" title="Послушать образец голоса диктора">
                      ${Te} Образец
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
      `,a.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),a.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&ge.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const h=a.querySelector("#studio-tts-hint");h?.addEventListener("input",()=>{n=h.value}),a.querySelector("#ins-ana")?.addEventListener("click",()=>{n=(n?n+" ":"")+"{ph:ˈʔa.na|أَنَا}",u()}),a.querySelector("#ins-break")?.addEventListener("click",()=>{n=n+"{br:240}",u()}),a.querySelector("#ins-clear")?.addEventListener("click",()=>{n="",u()});const d=a.querySelector("#studio-voice-sel");d?.addEventListener("change",()=>{r=d.value}),a.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const m=fr.find(f=>f.id===r);m&&ge.speakArabic("",m.gender,m.sampleUrl,!1)});const _=a.querySelector("#studio-rate-sel");_?.addEventListener("change",()=>{i=_.value}),a.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{o="Обработка и нормализация WAV…",u(),this.clip=await this.recorder.stop(),o="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(m){o=`Ошибка обработки записи: ${m.message}`}u();return}try{ge.stop(),await this.recorder.start(),this.elapsedSec=0,o="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,u()},1e3),u()}catch(m){o=`Не удалось получить доступ к микрофону: ${m.message}`,u()}}),a.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){c=!0,o="Загрузка живой записи WAV в Supabase Storage…",u();try{const m=await Gi({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=m,o="✓ Живая запись диктора сохранена и подключена к уроку!",c=!1,u(),t(m)}catch(m){c=!1,o=`Ошибка сохранения: ${m.message}`,u()}}});const p=a.querySelector("#studio-file-input");p?.addEventListener("change",async()=>{const m=p.files?.[0];if(m){c=!0,o=`Загрузка файла «${m.name}» в Supabase Storage…`,u();try{const f=(m.name.split(".").pop()||"mp3").toLowerCase(),y=await Gi({fileOrBlob:m,ext:f,contentType:m.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=y,o="✓ Аудиофайл успешно загружен и привязан к уроку!",c=!1,u(),t(y)}catch(f){c=!1,o=`Ошибка загрузки файла: ${f.message}`,u()}}}),a.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{c=!0,o="Генерация озвучки через облачный Azure Neural TTS…",u();try{const m=`${e.kind}:${e.id}`,f=await gr({item:m,tts_hint:n,voice_override:r,rate:i});if(f.errors.length)throw new Error(f.errors.join("; "));const y=f.urls[m];y&&(e.currentAudioUrl=y,e.currentTtsHint=n||null,ge.speakArabic(e.arText,e.defaultGender||"m",y,!1),t(y)),c=!1,o="✓ Новая озвучка сгенерирована и воспроизводится!",u()}catch(m){c=!1,o=`Ошибка синтеза TTS: ${m.message}`,u()}})};document.body.appendChild(a),u()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const Zt=new bh;class yh{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,t){const a=t.profile?.role;if(a!=="admin"&&a!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const r=a==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const i=await Ki();if(!this.selectedLessonId&&i.lessons.length>0){const o=i.lessons.find(c=>c.lesson_type==="standard")||i.lessons[0];this.selectedLessonId=o.id}const n=async()=>{const o=await Ki(),c=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",r],["sources","🕌 Исламские источники",r],["translations","🌍 Переводы",r],["import","📥 Массовый импорт (Dry-Run)",r],["stats","📊 Статистика и роли",r]];e.innerHTML=`
          <div class="row" style="justify-content:space-between;margin-bottom:10px;gap:12px">
            <div>
              <span class="badge ok">Администрирование · ${r?"Администратор":"Преподаватель"}</span>
              <h1 style="margin:6px 0 0;font-size:clamp(22px,3vw,28px)">Управление курсами, уроками и Аудиостудия</h1>
            </div>
            <div class="row" style="gap:8px">
              ${t.onOpenExamsManager?'<button type="button" class="btn outline sm" id="adm-goto-exams">Управление экзаменами</button>':""}
              ${t.onOpenLiveConfig?'<button type="button" class="btn outline sm" id="adm-goto-live">Эфиры</button>':""}
              ${t.onOpenPlatformSettings?'<button type="button" class="btn outline sm" id="adm-goto-settings">Настройки платформы</button>':""}
            </div>
          </div>

          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)">
                   <b>${l(this.flash)}</b>
                 </div>`:""}

          <nav class="lesson-tabs" style="margin-top:8px;margin-bottom:16px">
            ${c.filter(([,,h])=>h).map(([h,d])=>`<button type="button" class="ltab ${this.tab===h?"active":""}" data-admin-tab="${h}">${d}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>t.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>t.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>t.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(h=>{h.addEventListener("click",()=>{ge.stop(),this.tab=h.dataset.adminTab||"lesson_studio",this.flash=null,n()})});const u=e.querySelector("#admin-tab-slot");u&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(u,o,r,t,n):this.tab==="tree"?this.renderTreeTab(u,o,t,n):this.tab==="sources"?await this.renderSourcesTab(u,o.lessons,t.profile?.id||null,n):this.tab==="translations"?await this.renderTranslationsTab(u,n):this.tab==="import"?this.renderImportTab(u,o.lessons,t,n):this.tab==="stats"&&await this.renderStatsTab(u,t.profile?.id||"",o.levels,n))};await n()}catch(i){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${l(i.message)}</p></div>`}}async renderLessonStudioTab(e,t,a,r,i){if(!t.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const n=t.lessons.find(p=>p.id===this.selectedLessonId)||t.lessons[0];this.selectedLessonId=n.id,this.bundle=await Sr(n,!0);const o=this.bundle,u=o.sections.find(p=>p.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${t.lessons.map(p=>`<option value="${p.id}" ${p.id===n.id?"selected":""}>[${p.status.toUpperCase()}] #${p.id} · ${l(p.title)}</option>`).join("")}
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
            ${fr.map(p=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${l(p.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${l(p.sampleUrl)}">${Te} Слушать</button>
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
            ${Object.entries(u).map(([p,m])=>`
              <div class="row" style="gap:6px;padding:6px 10px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <button type="button" class="icon-btn" data-quick-play="${l(m)}" title="Слушать">${Te}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${l(p)}</span>
                ${m.includes("/human/")?'<span class="badge ok">🎙</span>':""}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${l(p)}" data-alpha-url="${l(m)}">🎙</button>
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
                  ${Rs(p.audio_url)}
                  ${p.tts_hint?`<span class="badge" title="${l(p.tts_hint)}">🔧 Настроена фонетика TTS</span>`:""}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${l(p.ar_vocalized)}</div>
                <div class="small muted">${l(p.ru)}</div>
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-line="${p.id}" title="Слушать текущую запись">${Te}</button>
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
                    ${o.sections.filter(p=>p.kind==="dialog"||p.kind==="text").map(p=>`<option value="${p.id}">${l(p.title)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Персонаж</label>
                  <select name="character_id" class="admin-select">
                    <option value="">—</option>
                    ${t.characters.map(p=>`<option value="${p.id}" data-gender="${p.gender}">${l(p.name_ru)} (${l(p.name_ar)})</option>`).join("")}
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
                  ${p.part_of_speech?`<span class="badge">${l(Ar(p.part_of_speech))}</span>`:""}
                  ${p.root?`<span class="badge ar">${l(p.root)}</span>`:""}
                  ${Rs(p.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${l(p.ar_vocalized)}</span>
                  <span>— <b>${l(p.ru)}</b></span>
                  ${p.transcription?`<span class="small muted">[${l(p.transcription)}]</span>`:""}
                </div>
                ${p.examples.length?`<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${p.examples.map(m=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${l(m.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${m.id}" data-we-ar="${l(m.ar_vocalized)}" data-we-url="${l(m.audio_url||"")}">🎙 пример</button>
                                </span>`).join("")}
                       </div>`:""}
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-word="${p.id}" title="Слушать слово">${Te}</button>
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
                  <span class="badge">${l(p.type)} · ${l(p.skill)}</span>
                  ${p.audio_url?Rs(p.audio_url):""}
                </div>
                <div style="font-weight:700">${l(p.prompt_ru)}</div>
                ${p.prompt_ar?`<div class="ar" style="font-size:21px">${l(p.prompt_ar)}</div>`:""}
              </div>
              <div class="row">
                ${p.audio_url?`<button type="button" class="icon-btn" data-quick-play="${l(p.audio_url)}">${Te}</button>`:""}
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
    `;const h=e.querySelector("#adm-lesson-picker");h?.addEventListener("change",()=>{this.selectedLessonId=Number(h.value),i()});const d=e.querySelector("#adm-lesson-status");d?.addEventListener("change",async()=>{const p=d.value,{error:m}=await w.from("lessons").update({status:p}).eq("id",n.id);m?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${m.message}`:(this.flash=`Статус урока обновлён на «${p}».`,await r.onCurriculumChanged()),i()});const _=async p=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await i();try{const m=await gr({lesson_id:n.id,force:p});this.flash=m.errors.length?`Озвучено: ${m.done}, ошибки: ${m.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${m.done}!`,await r.onCurriculumChanged()}catch(m){this.flash=`Ошибка пакетной озвучки: ${m.message}`}await i()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>_(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>_(!0)),e.querySelectorAll("[data-audition-url]").forEach(p=>{p.addEventListener("click",()=>{ge.speakArabic("","m",p.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(p=>{p.addEventListener("click",()=>{ge.speakArabic("","m",p.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(p=>{p.addEventListener("click",()=>{const m=p.dataset.openAlphaStudio||"",f=p.dataset.alphaUrl||null;Zt.open({kind:"alpha",id:`l${n.id}_${m}`,label:`Буква / слог «${m}»`,arText:m,currentAudioUrl:f,lessonId:n.id,alphaKey:m},async()=>{await r.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-play-line]").forEach(p=>{p.addEventListener("click",()=>{const m=o.lines.find(f=>f.id===Number(p.dataset.playLine));m&&ge.speakArabic(m.ar_vocalized,m.voice,m.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(p=>{p.addEventListener("click",()=>{const m=o.lines.find(f=>f.id===Number(p.dataset.studioLine));m&&Zt.open({kind:"l",id:m.id,label:`Реплика #${m.sort}`,arText:m.ar_vocalized,currentAudioUrl:m.audio_url,currentTtsHint:m.tts_hint,defaultGender:m.voice,lessonId:n.id},async()=>{await r.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-del-line]").forEach(p=>{p.addEventListener("click",async()=>{const m=Number(p.dataset.delLine);await w.from("dialog_lines").delete().eq("id",m),await At(n.id),this.flash="Реплика удалена.",i()})}),e.querySelectorAll("[data-play-word]").forEach(p=>{p.addEventListener("click",()=>{const m=o.words.find(f=>f.id===Number(p.dataset.playWord));m&&ge.speakArabic(m.ar_vocalized,"m",m.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(p=>{p.addEventListener("click",()=>{const m=o.words.find(f=>f.id===Number(p.dataset.studioWord));m&&Zt.open({kind:"w",id:m.id,label:`Слово «${m.ru}»`,arText:m.ar_vocalized,currentAudioUrl:m.audio_url,currentTtsHint:m.tts_hint,defaultGender:"m",lessonId:n.id},async()=>{await r.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-studio-we]").forEach(p=>{p.addEventListener("click",()=>{const m=Number(p.dataset.studioWe),f=p.dataset.weAr||"",y=p.dataset.weUrl||null;Zt.open({kind:"we",id:m,label:"Пример к слову",arText:f,currentAudioUrl:y,defaultGender:"m",lessonId:n.id},async()=>{await r.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-studio-ex]").forEach(p=>{p.addEventListener("click",()=>{const m=o.exercises.find(y=>y.id===Number(p.dataset.studioEx));if(!m)return;const f=String(m.payload?.tts_text||m.prompt_ar||"");Zt.open({kind:"ex",id:m.id,label:`Упражнение #${m.sort}`,arText:f||m.prompt_ru,currentAudioUrl:m.audio_url,currentTtsHint:typeof m.payload?.tts_text=="string"?m.payload.tts_text:null,defaultGender:"m",lessonId:n.id},async()=>{await r.onCurriculumChanged(),i()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async p=>{p.preventDefault();const m=new FormData(p.currentTarget),f=(o.lines[o.lines.length-1]?.sort??0)+1,{error:y}=await w.from("dialog_lines").insert({lesson_id:n.id,section_id:m.get("section_id")?Number(m.get("section_id")):null,character_id:m.get("character_id")?Number(m.get("character_id")):null,speaker_slot:String(m.get("speaker_slot")||"a"),voice:String(m.get("voice")||"m"),ar_vocalized:String(m.get("ar_vocalized")||"").trim(),ru:String(m.get("ru")||"").trim(),tts_hint:String(m.get("tts_hint")||"").trim()||null,sort:f});this.flash=y?`Ошибка: ${y.message}`:"✓ Реплика добавлена в урок!",y||await At(n.id),i()}),e.querySelector("#form-add-word")?.addEventListener("submit",async p=>{p.preventDefault();const m=new FormData(p.currentTarget),{data:f,error:y}=await w.from("words").insert({ar_vocalized:String(m.get("ar_vocalized")||"").trim(),ru:String(m.get("ru")||"").trim(),transcription:String(m.get("transcription")||"").trim()||null,root:String(m.get("root")||"").trim()||null,plural_ar:String(m.get("plural_ar")||"").trim()||null,part_of_speech:String(m.get("part_of_speech")||"noun"),gender:String(m.get("gender")||"")||null,grammar_notes:String(m.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(y||!f){this.flash=`Ошибка сохранения слова: ${y?.message||""}`,i();return}await w.from("lesson_words").insert({lesson_id:n.id,word_id:f.id,is_new:!0,sort:o.words.length+1}),await At(n.id),this.flash="✓ Слово добавлено в словарь урока!",i()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async p=>{p.preventDefault();const m=new FormData(p.currentTarget),f=String(m.get("options_pipe")||"").split("|").map(x=>x.trim()).filter(Boolean),y=String(m.get("type")||"ar2ru"),v=String(m.get("prompt_ar")||"").trim()||null,k={options:f,correct:0};y==="listen_pick"&&v&&(k.tts_text=v);const{error:b}=await w.from("exercises").insert({lesson_id:n.id,type:y,skill:String(m.get("skill")||"grammar_vocab"),prompt_ru:String(m.get("prompt_ru")||"").trim(),prompt_ar:y==="listen_pick"?null:v,payload:k,explanation:String(m.get("explanation")||"").trim()||null,status:"published",sort:o.exercises.length+1});this.flash=b?`Ошибка: ${b.message}`:"✓ Упражнение создано!",b||await At(n.id),i()})}renderTreeTab(e,t,a,r){e.innerHTML=`
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <!-- Создание Модуля -->
        <form id="form-create-module" class="card">
          <h3 style="margin-top:0">+ Новый модуль</h3>
          <div class="field">
            <label class="small">Уровень</label>
            <select name="level_id" class="admin-select" required>
              ${t.levels.map(i=>`<option value="${i.id}">${l(i.title)}</option>`).join("")}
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
              ${t.modules.map(i=>`<option value="${i.id}">${l(i.title)}</option>`).join("")}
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
              ${t.chapters.map(i=>`<option value="${i.id}">${l(i.title)}</option>`).join("")}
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
          ${t.levels.map(i=>{const n=t.modules.filter(o=>o.level_id===i.id);return`
                <div style="padding:12px 14px;border-radius:14px;background:var(--bg);border:1px solid var(--border)">
                  <div class="row" style="justify-content:space-between;gap:10px">
                    <div class="row" style="gap:8px">
                      <b>${l(i.title)} (${l(i.code)})</b>
                      <span class="badge ${i.status==="published"?"ok":"warn"}">
                        ${i.status==="published"?"Виден ученикам":"Скрыт от учеников"}
                      </span>
                    </div>
                    <select class="admin-select" data-lv-status="${i.id}" data-lv-title="${l(i.title)}" style="width:auto">
                      <option value="draft" ${i.status==="draft"?"selected":""}>Скрыт от учеников (draft)</option>
                      <option value="published" ${i.status==="published"?"selected":""}>Виден ученикам (published)</option>
                    </select>
                  </div>
                  ${n.map(o=>{const c=t.chapters.filter(u=>u.module_id===o.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${l(o.title)} <span class="badge">${o.status}</span></div>
                          ${c.map(u=>{const h=t.lessons.filter(d=>d.chapter_id===u.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${l(u.title)}:</span>
                                  ${h.map(d=>`<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${d.id}">
                                           ${l(d.title)} [${d.status}]
                                         </button>`).join("")}
                                </div>
                              `}).join("")}
                        </div>
                      `}).join("")}
                </div>
              `}).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-lv-status]").forEach(i=>{i.addEventListener("change",async()=>{const n=i.value,o=i.dataset.lvTitle||"Уровень";await w.from("levels").update({status:n}).eq("id",Number(i.dataset.lvStatus)),navigator.serviceWorker?.controller?.postMessage("clear-api"),this.flash=n==="published"?`✓ «${o}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`:`✓ «${o}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`,await a.onCurriculumChanged(),r()})}),e.querySelectorAll("[data-jump-lesson]").forEach(i=>{i.addEventListener("click",()=>{this.selectedLessonId=Number(i.dataset.jumpLesson),this.tab="lesson_studio",r()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async i=>{i.preventDefault();const n=new FormData(i.currentTarget),o=Number(n.get("number")||1),{error:c}=await w.from("modules").insert({level_id:Number(n.get("level_id")),number:o,title:String(n.get("title")||"").trim(),title_ar:String(n.get("title_ar")||"").trim()||null,status:String(n.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Модуль создан!",await a.onCurriculumChanged(),r()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async i=>{i.preventDefault();const n=new FormData(i.currentTarget),o=Number(n.get("number")||1),{error:c}=await w.from("chapters").insert({module_id:Number(n.get("module_id")),number:o,title:String(n.get("title")||"").trim(),theme:String(n.get("theme")||"").trim()||null,status:String(n.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Глава создана!",await a.onCurriculumChanged(),r()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async i=>{i.preventDefault();const n=new FormData(i.currentTarget),o=Number(n.get("number")||1),c=String(n.get("lesson_type")||"standard"),{data:u,error:h}=await w.from("lessons").insert({chapter_id:Number(n.get("chapter_id")),number:o,title:String(n.get("title")||"").trim(),title_ar:String(n.get("title_ar")||"").trim()||null,lesson_type:c,status:"draft",sort:o}).select("id").single();if(h||!u){this.flash=`Ошибка: ${h?.message||""}`,r();return}await w.from("lesson_sections").insert([{lesson_id:u.id,kind:c==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:u.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:u.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:u.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:u.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=u.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await a.onCurriculumChanged(),r()})}async renderSourcesTab(e,t,a,r){const{sources:i,links:n}=await ch();e.innerHTML=`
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
                ${t.map(o=>`<option value="${o.id}">#${o.id} · ${l(o.title)}</option>`).join("")}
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
        ${i.map(o=>{const c=n.filter(h=>h.source_id===o.id).map(h=>t.find(d=>d.id===h.lesson_id)?.title||`Урок #${h.lesson_id}`),u=o.source_type==="quran"&&o.surah_number&&o.ayah_from?`${String(o.surah_number).padStart(3,"0")}${String(o.ayah_from).padStart(3,"0")}`:null;return`
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${o.verification_status==="verified"?"ok":"warn"}">
                      ${o.verification_status==="verified"?"✓ Проверено редактором":o.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${l(o.source_type)}</span>
                    ${Rs(o.audio_url)}
                  </div>
                  <div class="row">
                    ${o.audio_url?`<button type="button" class="icon-btn" data-play-src="${l(o.audio_url)}">${Te}</button>`:""}
                    ${u?`<button type="button" class="btn outline sm" data-mirror-husary="${l(o.id)}" data-ayah-code="${u}">
                             🕌 Загрузить чтение аль-Хусари (${u})
                           </button>`:""}
                    <button type="button" class="btn gold sm" data-studio-src="${l(o.id)}">🎙 Загрузить запись</button>
                  </div>
                </div>

                <h3 style="margin:8px 0 4px">${l(o.title)}</h3>
                <div class="ar" style="font-size:24px;margin:6px 0">${l(o.ar_text)}</div>
                <div class="small">«${l(o.ru_translation)}»</div>
                <div class="small muted" style="margin-top:6px">
                  ${o.source_type==="quran"?`Сура ${o.surah_number} «${l(o.surah_name_ru||"")}», аят ${o.ayah_from}`:`Сборник: ${l(o.collection_name||"—")} № ${l(o.hadith_number||"—")} (${l(o.authenticity_grade||"—")})`}
                  ${c.length?` · Привязан к: <b>${l(c.join(", "))}</b>`:""}
                </div>

                <!-- 6 обязательных пунктов проверки редактора (п. 9.6 ТЗ) -->
                <details style="margin-top:12px">
                  <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                    📋 Лист редакционной проверки (6 пунктов ТЗ п. 9.6) и утверждение публикации
                  </summary>
                  <form class="admin-form-box" data-verify-form="${l(o.id)}">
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
                      <input name="reviewer_notes" required value="${l(o.reviewer_notes||"")}" placeholder="Сверено по первоисточнику, одобрено к публикации." />
                    </div>
                    <div class="row">
                      <button type="submit" class="btn sm">✓ Подтвердить проверку (Verified)</button>
                      <button type="button" class="btn outline sm" data-set-draft="${l(o.id)}">Вернуть в Draft</button>
                    </div>
                  </form>
                </details>
              </article>
            `}).join("")}
      </div>
    `,e.querySelectorAll("[data-play-src]").forEach(o=>{o.addEventListener("click",()=>{ge.speakArabic("","m",o.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.mirrorHusary||"",u=o.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${u}) в наш Supabase Storage…`,await r();try{const h=await gr({quran_sources:[{source_id:c,ayah_code:u}]});this.flash=h.errors.length?`Ошибка загрузки: ${h.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${u}) сохранена в Supabase Storage!`}catch(h){this.flash=`Ошибка: ${h.message}`}await r()})}),e.querySelectorAll("[data-studio-src]").forEach(o=>{o.addEventListener("click",()=>{const c=i.find(u=>u.id===o.dataset.studioSrc);c&&Zt.open({kind:"source",id:c.id,label:c.title,arText:c.ar_text,currentAudioUrl:c.audio_url,disableAiTts:c.source_type==="quran"},()=>r())})}),e.querySelectorAll("[data-verify-form]").forEach(o=>{o.addEventListener("submit",async c=>{c.preventDefault();const u=o.dataset.verifyForm||"",h=new FormData(o),{error:d}=await w.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:a,reviewed_at:new Date().toISOString(),reviewer_notes:String(h.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",u);this.flash=d?`Ошибка верификации: ${d.message}`:"✓ Источник верифицирован и разрешён к публикации!",r()})}),e.querySelectorAll("[data-set-draft]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.setDraft||"",{error:u}=await w.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",c);this.flash=u?`Ошибка: ${u.message}`:"Источник переведён в статус Draft.",r()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.currentTarget),h={source_type:String(c.get("source_type")||"quran"),title:String(c.get("title")||"").trim(),ar_text:String(c.get("ar_text")||"").trim(),ru_translation:String(c.get("ru_translation")||"").trim(),surah_number:c.get("surah_number")?Number(c.get("surah_number")):null,surah_name_ru:String(c.get("surah_name_ru")||"").trim()||null,ayah_from:c.get("ayah_from")?Number(c.get("ayah_from")):null,ayah_to:c.get("ayah_from")?Number(c.get("ayah_from")):null,collection_name:String(c.get("collection_name")||"").trim()||null,hadith_number:String(c.get("hadith_number")||"").trim()||null,authenticity_grade:String(c.get("authenticity_grade")||"")||null,bibliography_ref:String(c.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:d,error:_}=await w.from("islamic_sources").insert(h).select("id").single();if(_||!d){this.flash=`Ошибка сохранения источника: ${_?.message||""}`,r();return}const p=Number(c.get("lesson_id")||0);p>0&&await w.from("content_source_links").insert({source_id:d.id,lesson_id:p,target_type:"lesson",target_id:p}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",r()})}async renderTranslationsTab(e,t){const{languages:a,translations:r}=await dh();e.innerHTML=`
      <div class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 8px">🌍 Поддерживаемые языки платформы (п. 10 ТЗ)</h3>
        <div class="row">
          ${a.map(i=>`
            <label class="seg-btn ${i.is_active?"active":""}" style="cursor:pointer">
              <input type="checkbox" data-toggle-lang="${l(i.code)}" ${i.is_active?"checked":""} style="margin-right:6px" />
              ${l(i.name)} (${l(i.code)})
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
              ${a.map(i=>`<option value="${l(i.code)}">${l(i.name)} (${l(i.code)})</option>`).join("")}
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
        <h3 style="margin:0 0 10px">Реестр переводов (${r.length})</h3>
        ${r.length===0?'<p class="small muted">Дополнительные переводы на узбекский, татарский и таджикский языки пока не добавлены.</p>':`
          <div class="list-stack">
            ${r.map(i=>`
              <div class="admin-item-row">
                <div>
                  <span class="badge">${l(i.lang)}</span>
                  <span class="badge">${l(i.entity_type)} #${l(i.entity_id)} · ${l(i.field)}</span>
                  <div style="font-weight:700;margin-top:4px">${l(i.text)}</div>
                </div>
                <select
                  class="admin-select"
                  data-tr-entity="${l(i.entity_type)}"
                  data-tr-id="${l(i.entity_id)}"
                  data-tr-field="${l(i.field)}"
                  data-tr-lang="${l(i.lang)}"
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
    `,e.querySelectorAll("[data-toggle-lang]").forEach(i=>{i.addEventListener("change",async()=>{await w.from("languages").update({is_active:i.checked}).eq("code",i.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",t()})}),e.querySelectorAll("[data-tr-entity]").forEach(i=>{i.addEventListener("change",async()=>{await w.from("translations").update({status:i.value,updated_at:new Date().toISOString()}).eq("entity_type",i.dataset.trEntity||"").eq("entity_id",i.dataset.trId||"").eq("field",i.dataset.trField||"").eq("lang",i.dataset.trLang||""),this.flash="Статус перевода обновлён.",t()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async i=>{i.preventDefault();const n=new FormData(i.currentTarget),{error:o}=await w.from("translations").upsert({lang:String(n.get("lang")),entity_type:String(n.get("entity_type")),entity_id:String(n.get("entity_id")).trim(),field:String(n.get("field")).trim(),text:String(n.get("text")).trim(),status:String(n.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=o?`Ошибка: ${o.message}`:"✓ Перевод сохранён!",t()})}renderImportTab(e,t,a,r){const i=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),n=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
              ${t.map(_=>`<option value="${_.id}" ${_.id===this.selectedLessonId?"selected":""}>#${_.id} · ${l(_.title)}</option>`).join("")}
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

        <textarea id="imp-textarea" class="admin-textarea" rows="8" placeholder="Вставьте сюда JSON или CSV...">${l(this.importRawText)}</textarea>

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
                ${this.dryRunReport.rows.map(_=>`
                  <tr>
                    <td>${_.rowNum}</td>
                    <td>${_.valid?'<span class="badge ok">✓ OK</span>':'<span class="badge" style="color:var(--danger)">✕ Ошибка</span>'}</td>
                    <td class="ar" style="font-size:20px">${l(_.summaryAr)}</td>
                    <td>${l(_.summaryRu)}</td>
                    <td class="small" style="color:var(--danger)">${l(_.errors.join("; "))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `:""}
    `;const o=e.querySelector("#imp-lesson"),c=e.querySelector("#imp-kind"),u=e.querySelector("#imp-format"),h=e.querySelector("#imp-textarea");o?.addEventListener("change",()=>{this.selectedLessonId=Number(o.value)}),c?.addEventListener("change",()=>{this.importKind=c.value,this.dryRunReport=null,r()}),u?.addEventListener("change",()=>{this.importFormat=u.value,this.dryRunReport=null,r()}),h?.addEventListener("input",()=>{this.importRawText=h.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?n:i,this.dryRunReport=null,r()});const d=e.querySelector("#imp-file");d?.addEventListener("change",async()=>{const _=d.files?.[0];_&&(this.importFormat=_.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await _.text(),this.dryRunReport=null,r())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=gh(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(_){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${_.message}`}r()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const _=await vh(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${_}!`,this.dryRunReport=null,await a.onCurriculumChanged()}catch(_){this.flash=`Ошибка записи в БД: ${_.message}`}r()}})}async renderStatsTab(e,t,a,r){const{profiles:i,counts:n}=await uh(),o=a.filter(c=>c.status==="published").sort((c,u)=>c.number-u.number);e.innerHTML=`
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
          ${i.map(c=>`
            <div class="admin-item-row">
              <div>
                <b>${l(c.full_name||"Без имени")}</b>
                <div class="small muted">ID: ${l(c.id.slice(0,8))}… · XP: ${c.xp} · Серия: ${c.streak} дн.</div>
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap">
                <select class="admin-select" data-level-user="${l(c.id)}" data-level-uname="${l(c.full_name||"Ученик")}" style="width:auto">
                  ${o.map(u=>`<option value="${u.id}" ${u.id===c.current_level_id?"selected":""}>${l(u.title)}</option>`).join("")}
                </select>
                <select class="admin-select" data-role-user="${l(c.id)}" style="width:auto" ${c.id===t?'disabled title="Нельзя снять роль администратора с самого себя"':""}>
                  <option value="student" ${c.role==="student"?"selected":""}>Ученик (student)</option>
                  <option value="teacher" ${c.role==="teacher"?"selected":""}>Преподаватель (teacher)</option>
                  <option value="admin" ${c.role==="admin"?"selected":""}>Администратор (admin)</option>
                </select>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-level-user]").forEach(c=>{c.addEventListener("change",async()=>{const u=c.dataset.levelUser||"",h=c.dataset.levelUname||"Ученик",d=Number(c.value||0),_=o.find(p=>p.id===d)?.title||"выбранный уровень";if(!(!u||!d)){if(!window.confirm(`Перевести пользователя «${h}» на «${_}»?`)){r();return}try{await po(u,d),this.flash=`✓ Пользователь «${h}» переведён на «${_}».`}catch(p){this.flash=`Ошибка изменения уровня: ${p.message}`}r()}})}),e.querySelectorAll("[data-role-user]").forEach(c=>{c.addEventListener("change",async()=>{try{await hh(c.dataset.roleUser||"",c.value),this.flash="Роль пользователя успешно обновлена."}catch(u){this.flash=`Ошибка изменения роли: ${u.message}`}r()})})}}async function wh(){const{data:s,error:e}=await w.rpc("get_my_chat_rooms");if(e)throw new Error(e.message);return s??[]}async function kh(){const{data:s,error:e}=await w.rpc("get_chat_contacts");if(e)throw new Error(e.message);return s??[]}async function xh(s){const{data:e,error:t}=await w.rpc("get_chat_room_members",{p_room_id:s});if(t)throw new Error(t.message);return e??[]}async function $h(){const{data:s,error:e}=await w.rpc("can_create_female_peer_group");return e?!1:!!s}async function Vi(s){const{data:e,error:t}=await w.rpc("get_female_peer_candidates",{p_room_id:s||null});if(t)throw new Error(t.message);return e??[]}async function Sh(s,e){const{data:t,error:a}=await w.rpc("create_female_peer_group",{p_title:s,p_member_ids:e});if(a)throw new Error(a.message);return String(t)}async function Eh(s,e){const{data:t,error:a}=await w.rpc("add_peer_group_members",{p_room_id:s,p_member_ids:e});if(a)throw new Error(a.message);return Number(t??0)}async function Th(s,e){const{error:t}=await w.rpc("remove_peer_group_member",{p_room_id:s,p_target_user_id:e});if(t)throw new Error(t.message)}async function Ah(s){const{error:e}=await w.rpc("leave_peer_group",{p_room_id:s});if(e)throw new Error(e.message)}async function Lh(s){const{data:e,error:t}=await w.rpc("open_direct_chat",{p_target_user_id:s});if(t)throw new Error(t.message);return String(e)}async function Rh(s,e=100){const{data:t,error:a}=await w.rpc("get_chat_messages",{p_room_id:s,p_limit:e});if(a)throw new Error(a.message);return t??[]}async function Ji(s,e,t,a,r,i){const{data:n,error:o}=await w.rpc("send_chat_message",{p_room_id:s,p_body:e,p_reply_to_id:t||null,p_attachment_url:a||null,p_voice_url:r||null,p_voice_duration_sec:i??null});if(o)throw new Error(o.message);const c=r?"🎤 Голосовое сообщение":e.trim()?a?`📷 ${e.trim().slice(0,110)}`:e.trim().slice(0,120):"📷 Фото";return w.functions.invoke("send-push",{body:{chat_room_id:s,body:c}}),String(n)}async function qh(s,e,t,a,r){if(t.size>4*1024*1024)throw new Error("Голосовое сообщение слишком большое (максимум 4 МБ).");const i=(a||"audio/mp4").split(";")[0].trim(),n=`${s}/${e}/${Date.now()}_${Math.random().toString(36).slice(2,8)}.${r||"m4a"}`,{error:o}=await w.storage.from("chat-voice").upload(n,t,{contentType:i,upsert:!1});if(o)throw new Error(o.message);const{data:c}=w.storage.from("chat-voice").getPublicUrl(n);return c.publicUrl}async function Ch(s){if(!s.type.startsWith("image/"))throw new Error("Можно прикреплять только изображения (фото тетради, книги и т.д.).");return s.size<=350*1024&&(s.type==="image/jpeg"||s.type==="image/webp")?s:new Promise(e=>{const t=URL.createObjectURL(s),a=new Image;a.onload=()=>{URL.revokeObjectURL(t);const r=1400;let i=a.naturalWidth||a.width,n=a.naturalHeight||a.height;(i>r||n>r)&&(i>=n?(n=Math.round(n*r/i),i=r):(i=Math.round(i*r/n),n=r));const o=document.createElement("canvas");o.width=i,o.height=n;const c=o.getContext("2d");if(!c){e(s);return}c.drawImage(a,0,0,i,n),o.toBlob(u=>{e(u||s)},"image/jpeg",.82)},a.onerror=()=>{URL.revokeObjectURL(t),e(s)},a.src=t})}async function Ih(s,e,t){const a=await Ch(t);if(a.size>5*1024*1024)throw new Error("Фотография слишком большая (максимум 5 МБ).");const r=`${s}/${e}/${Date.now()}_${Math.random().toString(36).slice(2,8)}.jpg`,{error:i}=await w.storage.from("chat-images").upload(r,a,{contentType:a.type||"image/jpeg",upsert:!1});if(i)throw new Error(i.message);const{data:n}=w.storage.from("chat-images").getPublicUrl(r);return n.publicUrl}async function Oh(s){await w.rpc("mark_chat_room_read",{p_room_id:s})}async function Ph(s,e){const{data:t,error:a}=await w.rpc("toggle_chat_reaction",{p_message_id:s,p_emoji:e});if(a)throw new Error(a.message);return t??{}}async function jh(s,e){const{error:t}=await w.rpc("edit_chat_message",{p_message_id:s,p_body:e});if(t)throw new Error(t.message)}async function Mh(s){const{error:e}=await w.rpc("delete_chat_message",{p_message_id:s});if(e)throw new Error(e.message)}async function Nh(s){const{error:e}=await w.rpc("hide_chat_message_for_me",{p_message_id:s});if(e)throw new Error(e.message)}async function Yi(s,e){const{error:t}=await w.rpc("set_chat_room_pinned",{p_room_id:s,p_message_id:e});if(t)throw new Error(t.message)}async function zh(s,e){const{error:t}=await w.rpc("set_chat_room_teacher_only",{p_room_id:s,p_teacher_only:e});if(t)throw new Error(t.message)}async function mo(){const{data:s,error:e}=await w.rpc("get_total_unread_chat_count");return e?0:Number(s??0)}let Qi=!1;function Dh(){Qi||(Qi=!0,w.functions.invoke("cleanup-chat-media",{body:{}}))}function fo(s){let e=null;const t=()=>{e&&window.clearTimeout(e),e=window.setTimeout(()=>{e=null,s()},140)},a=w.channel(`chat-live-${Math.random().toString(36).slice(2,9)}`).on("postgres_changes",{event:"*",schema:"public",table:"chat_messages"},t).on("postgres_changes",{event:"UPDATE",schema:"public",table:"chat_rooms"},t).subscribe();return()=>{e&&window.clearTimeout(e),w.removeChannel(a)}}function Uh(s,e,t,a){const r=new Map;let i=0;const n=()=>{const u=Date.now();for(const[h,d]of r.entries())d.expiresAt<=u&&r.delete(h);a([...r.values()].map(h=>h.name))},o=window.setInterval(n,1200),c=w.channel(`chat-typing-${s}`,{config:{broadcast:{self:!1}}}).on("broadcast",{event:"typing"},u=>{const h=u?.payload;!h?.uid||h.uid===e||(r.set(h.uid,{name:h.name||"Участник",expiresAt:Date.now()+3400}),n())}).subscribe();return{notifyTyping:()=>{const u=Date.now();u-i<1800||(i=u,c.send({type:"broadcast",event:"typing",payload:{uid:e,name:t||"Участник"}}))},destroy:()=>{window.clearInterval(o),w.removeChannel(c)}}}const Xi={ru:{chatTitle:"Чат",close:"Закрыть чат",back:"Назад",groupChats:"Чаты групп",directChats:"Личные сообщения",newDirectBtn:"+ Написать лично",contactsTitle:"Написать лично",contactsEmpty:"В вашей группе пока нет других участников.",teacherBadge:"Преподаватель",adminBadge:"Админ",members:"участн.",emptyRooms:"У вас пока нет активных чатов. Вступите в группу преподавателя.",emptyMessages:"Сообщений пока нет.",placeholder:"Написать сообщение…",teacherOnlyBanner:"🔒 В этом чате сейчас может писать только преподаватель",teacherOnlyOn:"🔒 Только учитель",teacherOnlyOff:"🔓 Пишут все",pinnedLabel:"Закреплено",unpin:"Открепить",reply:"Ответить",edit:"Изменить",deleteMsg:"Удалить",pin:"Закрепить",edited:"изм.",replyingTo:"Ответ для",editingMsg:"Редактирование сообщения",cancel:"Отмена",confirmDelete:"Удалить это сообщение?",selectChatHint:"Выберите чат слева, чтобы начать общение",loading:"Загрузка…",tabAll:"Все",tabGroups:"Группы",tabDirect:"Личные",tabUnread:"Новые",searchPlaceholder:"Поиск по чатам и именам…",membersTitle:"Участники группы",writeDm:"Написать",youBadge:"Вы",typingSuffix:"печатает…",noSearchResults:"Ничего не найдено",deleteModalTitle:"Удалить сообщение?",deleteForMe:"Удалить только у меня",deleteForAll:"Удалить у всех",copyText:"Копировать",createPeerGroupBtn:"+ Группа",createPeerGroupTitle:"Создать женскую группу (без учителя)",peerGroupNamePlaceholder:"Название группы (например: Повторение уроков)",selectSistersLabel:"Выберите участниц из вашей группы:",createGroupSubmit:"Создать группу",addMembersBtn:"+ Добавить участниц",addSelectedSubmit:"Добавить выбранных",leaveGroupBtn:"Выйти из группы",confirmLeaveGroup:"Вы точно хотите выйти из этой группы?",confirmRemoveMember:"Исключить участницу из этой группы?",peerGroupsSection:"Свои женские группы",noCandidates:"Нет доступных участниц для добавления."},tt:{chatTitle:"Чат",close:"Чатны ябу",back:"Артка",groupChats:"Төркем чатлары",directChats:"Шәхси хәбәрләр",newDirectBtn:"+ Шәхси язу",contactsTitle:"Шәхси хәбәр язу",contactsEmpty:"Төркемегездә әлегә башка катнашучылар юк.",teacherBadge:"Укытучы",adminBadge:"Админ",members:"катнаш.",emptyRooms:"Әлегә актив чатлар юк. Укытучы төркеменә кушылыгыз.",emptyMessages:"Хәбәрләр әлегә юк.",placeholder:"Хәбәр язу…",teacherOnlyBanner:"🔒 Бу чатта хәзер бары тик укытучы гына яза ала",teacherOnlyOn:"🔒 Бары укытучы",teacherOnlyOff:"🔓 Барысы да яза",pinnedLabel:"Беркетелгән",unpin:"Алу",reply:"Җавап бирү",edit:"Үзгәртү",deleteMsg:"Бетерү",pin:"Беркетү",edited:"үзг.",replyingTo:"Җавап:",editingMsg:"Хәбәрне үзгәртү",cancel:"Кире кагу",confirmDelete:"Бу хәбәрне бетерергәме?",selectChatHint:"Сөйләшү өчен сул яктан чат сайлагыз",loading:"Йөкләнә…",tabAll:"Барысы",tabGroups:"Төркемнәр",tabDirect:"Шәхси",tabUnread:"Яңа",searchPlaceholder:"Чатлар һәм исемнәр буенча эзләү…",membersTitle:"Төркем катнашучылары",writeDm:"Язу",youBadge:"Сез",typingSuffix:"яза…",noSearchResults:"Берни дә табылмады",deleteModalTitle:"Хәбәрне бетерергәме?",deleteForMe:"Үземдә генә бетерү",deleteForAll:"Барысында да бетерү",copyText:"Күчерү",createPeerGroupBtn:"+ Төркем",createPeerGroupTitle:"Хатын-кызлар төркеме төзү (укытучысыз)",peerGroupNamePlaceholder:"Төркем исеме",selectSistersLabel:"Төркемегездән катнашучыларны сайлагыз:",createGroupSubmit:"Төркем төзү",addMembersBtn:"+ Катнашучылар өстәү",addSelectedSubmit:"Сайланганнарны өстәү",leaveGroupBtn:"Төркемнән чыгу",confirmLeaveGroup:"Бу төркемнән чыгарга телисезме?",confirmRemoveMember:"Катнашучыны бу төркемнән чыгарыргамы?",peerGroupsSection:"Үз хатын-кыз төркемнәре",noCandidates:"Өстәү өчен башка катнашучылар юк."},uz:{chatTitle:"Chat",close:"Chatni yopish",back:"Orqaga",groupChats:"Guruh chatlari",directChats:"Shaxsiy xabarlar",newDirectBtn:"+ Shaxsiy yozish",contactsTitle:"Shaxsiy xabar yozish",contactsEmpty:"Guruhingizda hozircha boshqa ishtirokchilar yoʻq.",teacherBadge:"Ustoz",adminBadge:"Admin",members:"aʼzo",emptyRooms:"Hozircha faol chatlar yoʻq. Ustoz guruhiga qoʻshiling.",emptyMessages:"Hozircha xabarlar yoʻq.",placeholder:"Xabar yozish…",teacherOnlyBanner:"🔒 Bu chatda hozir faqat ustoz yozishi mumkin",teacherOnlyOn:"🔒 Faqat ustoz",teacherOnlyOff:"🔓 Hamma yozadi",pinnedLabel:"Qadalgan",unpin:"Olib tashlash",reply:"Javob berish",edit:"Tahrirlash",deleteMsg:"Oʻchirish",pin:"Qadash",edited:"tahr.",replyingTo:"Javob:",editingMsg:"Xabarni tahrirlash",cancel:"Bekor qilish",confirmDelete:"Ushbu xabarni oʻchirasizmi?",selectChatHint:"Suhbatni boshlash uchun chapdan chatni tanlang",loading:"Yuklanmoqda…",tabAll:"Barchasi",tabGroups:"Guruhlar",tabDirect:"Shaxsiy",tabUnread:"Yangi",searchPlaceholder:"Chat va ismlar boʻyicha qidirish…",membersTitle:"Guruh aʼzolari",writeDm:"Yozish",youBadge:"Siz",typingSuffix:"yozmoqda…",noSearchResults:"Hech narsa topilmadi",deleteModalTitle:"Xabarni oʻchirasizmi?",deleteForMe:"Faqat menda oʻchirish",deleteForAll:"Hammada oʻchirish",copyText:"Nusxalash",createPeerGroupBtn:"+ Guruh",createPeerGroupTitle:"Ayollar guruhini yaratish (ustozsiz)",peerGroupNamePlaceholder:"Guruh nomi",selectSistersLabel:"Guruhingizdan ishtirokchilarni tanlang:",createGroupSubmit:"Guruh yaratish",addMembersBtn:"+ Aʼzo qoʻshish",addSelectedSubmit:"Tanlanganlarni qoʻshish",leaveGroupBtn:"Guruhdan chiqish",confirmLeaveGroup:"Ushbu guruhdan chiqmoqchimisiz?",confirmRemoveMember:"Ishtirokchini guruhdan chiqarasizmi?",peerGroupsSection:"Shaxsiy ayollar guruhlari",noCandidates:"Qoʻshish uchun boshqa ishtirokchilar yoʻq."},"uz-Cyrl":{chatTitle:"Чат",close:"Чатни ёпиш",back:"Орқага",groupChats:"Гуруҳ чатлари",directChats:"Шахсий хабарлар",newDirectBtn:"+ Шахсий ёзиш",contactsTitle:"Шахсий хабар ёзиш",contactsEmpty:"Гуруҳингизда ҳозирча бошқа иштирокчилар йўқ.",teacherBadge:"Устоз",adminBadge:"Админ",members:"аъзо",emptyRooms:"Ҳозирча фаол чатлар йўқ. Устоз гуруҳига қўшилинг.",emptyMessages:"Ҳозирча хабарлар йўқ.",placeholder:"Хабар ёзиш…",teacherOnlyBanner:"🔒 Бу чатда ҳозир фақат устоз ёзиши мумкин",teacherOnlyOn:"🔒 Фақат устоз",teacherOnlyOff:"🔓 Ҳамма ёзади",pinnedLabel:"Қадалган",unpin:"Олиб ташлаш",reply:"Жавоб бериш",edit:"Таҳрирлаш",deleteMsg:"Ўчириш",pin:"Қадаш",edited:"таҳр.",replyingTo:"Жавоб:",editingMsg:"Хабарни таҳрирлаш",cancel:"Бекор қилиш",confirmDelete:"Ушбу хабарни ўчирасизми?",selectChatHint:"Суҳбатни бошлаш учун чапдан чатни танланг",loading:"Юкланмоқда…",tabAll:"Барчаси",tabGroups:"Гуруҳлар",tabDirect:"Шахсий",tabUnread:"Янги",searchPlaceholder:"Чат ва исмлар бўйича қидириш…",membersTitle:"Гуруҳ аъзолари",writeDm:"Ёзиш",youBadge:"Сиз",typingSuffix:"ёзмоқда…",noSearchResults:"Ҳеч нарса топилмади",deleteModalTitle:"Хабарни ўчирасизми?",deleteForMe:"Фақат менда ўчириш",deleteForAll:"Ҳаммада ўчириш",copyText:"Нусхалаш",createPeerGroupBtn:"+ Гуруҳ",createPeerGroupTitle:"Аёллар гуруҳини яратиш (устозсиз)",peerGroupNamePlaceholder:"Гуруҳ номи",selectSistersLabel:"Гуруҳингиздан иштирокчиларни танланг:",createGroupSubmit:"Гуруҳ яратиш",addMembersBtn:"+ Аъзо қўшиш",addSelectedSubmit:"Танланганларни қўшиш",leaveGroupBtn:"Гуруҳдан чиқиш",confirmLeaveGroup:"Ушбу гуруҳдан чиқмоқчимисиз?",confirmRemoveMember:"Иштирокчини гуруҳдан чиқарасизми?",peerGroupsSection:"Шахсий аёллар гуруҳлари",noCandidates:"Қўшиш учун бошқа иштирокчилар йўқ."},tg:{chatTitle:"Чат",close:"Пӯшидани чат",back:"Бозгашт",groupChats:"Чатҳои гурӯҳ",directChats:"Паёмҳои шахсӣ",newDirectBtn:"+ Навиштани шахсӣ",contactsTitle:"Навиштани паёми шахсӣ",contactsEmpty:"Дар гурӯҳи шумо ҳанӯз иштирокчиёни дигар нестанд.",teacherBadge:"Устод",adminBadge:"Админ",members:"аъзо",emptyRooms:"Ҳоло чатҳои фаъол нестанд. Ба гурӯҳи устод ҳамроҳ шавед.",emptyMessages:"Ҳоло паёме нест.",placeholder:"Навиштани паём…",teacherOnlyBanner:"🔒 Дар ин чат ҳоло танҳо устод навишта метавонад",teacherOnlyOn:"🔒 Танҳо устод",teacherOnlyOff:"🔓 Ҳама менависанд",pinnedLabel:"Часпонида",unpin:"Бардоштан",reply:"Посух додан",edit:"Таҳрир",deleteMsg:"Нест кардан",pin:"Часпондан",edited:"таҳр.",replyingTo:"Посух ба",editingMsg:"Таҳрири паём",cancel:"Бекор кардан",confirmDelete:"Ин паёмро нест мекунед?",selectChatHint:"Барои сӯҳбат аз чап чатро интихоб кунед",loading:"Боркунӣ…",tabAll:"Ҳама",tabGroups:"Гурӯҳҳо",tabDirect:"Шахсӣ",tabUnread:"Нав",searchPlaceholder:"Ҷустуҷӯи чат ва номҳо…",membersTitle:"Аъзоёни гурӯҳ",writeDm:"Навиштан",youBadge:"Шумо",typingSuffix:"менависад…",noSearchResults:"Чизе ёфт нашуд",deleteModalTitle:"Паёмро нест мекунед?",deleteForMe:"Танҳо барои худам нест кардан",deleteForAll:"Барои ҳама нест кардан",copyText:"Нусхабардорӣ",createPeerGroupBtn:"+ Гурӯҳ",createPeerGroupTitle:"Сохтани гурӯҳи занона (бе устод)",peerGroupNamePlaceholder:"Номи гурӯҳ",selectSistersLabel:"Иштирокчиёнро аз гурӯҳи худ интихоб кунед:",createGroupSubmit:"Сохтани гурӯҳ",addMembersBtn:"+ Илова кардани аъзо",addSelectedSubmit:"Илова кардани интихобшудагон",leaveGroupBtn:"Баромадан аз гурӯҳ",confirmLeaveGroup:"Оё мехоҳед аз ин гурӯҳ бароед?",confirmRemoveMember:"Ин иштирокчиро аз гурӯҳ хориҷ мекунед?",peerGroupsSection:"Гурӯҳҳои занонаи худӣ",noCandidates:"Дигар иштирокчиён барои илова нестанд."}};function es(s){return Xi[s]||Xi.ru}const Bh=[{ar:"السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",ru:"Мир вам, милость Аллаха и Его благословение"},{ar:"وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",ru:"И вам мир, милость Аллаха и Его благословение"},{ar:"الْحَمْدُ لِلَّهِ",ru:"Хвала Аллаху"},{ar:"جَزَاكَ اللَّهُ خَيْرًا",ru:"Да воздаст тебе Аллах благом"},{ar:"جَزَاكُمُ اللَّهُ خَيْرًا",ru:"Да воздаст вам Аллах благом"},{ar:"وَإِيَّاكَ",ru:"И тебе также"},{ar:"وَإِيَّاكُمْ",ru:"И вам также"},{ar:"وَإِيَّاكَ، جَزَاكَ اللَّهُ خَيْرًا",ru:"И тебе, да воздаст тебе Аллах благом"},{ar:"وَإِيَّاكُمْ، جَزَاكُمُ اللَّهُ خَيْرًا",ru:"И вам, да воздаст вам Аллах благом"},{ar:"بَارَكَ اللَّهُ فِيكَ",ru:"Да благословит тебя Аллах"},{ar:"بَارَكَ اللَّهُ فِيكُمْ",ru:"Да благословит вас Аллах"},{ar:"شُكْرًا",ru:"Спасибо"},{ar:"عَفْوًا",ru:"Пожалуйста / Не за что"},{ar:"مِنْ فَضْلِكَ",ru:"Пожалуйста (просьба)"},{ar:"نَعَمْ",ru:"Да"},{ar:"حَسَنًا",ru:"Хорошо"},{ar:"أَحْسَنْتَ",ru:"Молодец (ты)"},{ar:"أَحْسَنْتُمْ",ru:"Молодцы (вы)"},{ar:"لَا بَأْسَ",ru:"Ничего страшного"},{ar:"آمِينَ",ru:"Амин"},{ar:"إِنْ شَاءَ اللَّهُ",ru:"Если пожелает Аллах"},{ar:"مَا شَاءَ اللَّهُ",ru:"Как пожелал Аллах"},{ar:"أَعْتَذِرُ",ru:"Извините / Прошу прощения"},{ar:"فِي أَمَانِ اللَّهِ",ru:"Под защитой Аллаха (до встречи)"}],Fh=[{ar:"السَّلَامُ عَلَيْكُنَّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",ru:"Мир вам (сёстры), милость Аллаха и Его благословение"},{ar:"وَعَلَيْكُنَّ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",ru:"И вам мир (сёстры), милость Аллаха и Его благословение"},{ar:"السَّلَامُ عَلَيْكِ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",ru:"Мир тебе (сестра), милость Аллаха и Его благословение"},{ar:"وَعَلَيْكِ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ",ru:"И тебе мир (сестра), милость Аллаха и Его благословение"},{ar:"الْحَمْدُ لِلَّهِ",ru:"Хвала Аллаху"},{ar:"جَزَاكِ اللَّهُ خَيْرًا",ru:"Да воздаст тебе Аллах благом"},{ar:"جَزَاكُنَّ اللَّهُ خَيْرًا",ru:"Да воздаст вам Аллах благом"},{ar:"وَإِيَّاكِ",ru:"И тебе также"},{ar:"وَإِيَّاكُنَّ",ru:"И вам также"},{ar:"وَإِيَّاكِ، جَزَاكِ اللَّهُ خَيْرًا",ru:"И тебе, да воздаст тебе Аллах благом"},{ar:"وَإِيَّاكُنَّ، جَزَاكُنَّ اللَّهُ خَيْرًا",ru:"И вам, да воздаст вам Аллах благом"},{ar:"بَارَكَ اللَّهُ فِيكِ",ru:"Да благословит тебя Аллах"},{ar:"بَارَكَ اللَّهُ فِيكُنَّ",ru:"Да благословит вас Аллах"},{ar:"شُكْرًا",ru:"Спасибо"},{ar:"عَفْوًا",ru:"Пожалуйста / Не за что"},{ar:"مِنْ فَضْلِكِ",ru:"Пожалуйста (просьба)"},{ar:"نَعَمْ",ru:"Да"},{ar:"حَسَنًا",ru:"Хорошо"},{ar:"أَحْسَنْتِ",ru:"Молодец (ты)"},{ar:"أَحْسَنْتُنَّ",ru:"Молодцы (вы)"},{ar:"لَا بَأْسَ",ru:"Ничего страшного"},{ar:"آمِينَ",ru:"Амин"},{ar:"إِنْ شَاءَ اللَّهُ",ru:"Если пожелает Аллах"},{ar:"مَا شَاءَ اللَّهُ",ru:"Как пожелал Аллах"},{ar:"أَعْتَذِرُ",ru:"Извините / Прошу прощения"},{ar:"فِي أَمَانِ اللَّهِ",ru:"Под защитой Аллаха (до встречи)"}];function Hh(s,e){const t=r=>{const i=(r||"").toLowerCase();return/\(ж\)|жен|сестр|female|women|للنساء/.test(i)?"f":/\(м\)|муж|брат|male|men|للرجال/.test(i)?"m":null},a=t(s);if(a)return a;if(e)for(const r of e){const i=t(r);if(i)return i}return"m"}const la=240;function Wh(){if(typeof MediaRecorder>"u")return{mimeType:"audio/mp4",ext:"m4a"};const s=[{mimeType:"audio/mp4;codecs=mp4a.40.2",ext:"m4a"},{mimeType:"audio/mp4",ext:"m4a"},{mimeType:"audio/webm;codecs=opus",ext:"webm"},{mimeType:"audio/webm",ext:"webm"},{mimeType:"audio/ogg;codecs=opus",ext:"ogg"}];for(const e of s)if(typeof MediaRecorder.isTypeSupported=="function"&&MediaRecorder.isTypeSupported(e.mimeType))return e;return{mimeType:"",ext:"m4a"}}async function Gh(s){if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder>"u")throw new Error("Запись голоса не поддерживается в этом браузере.");const e=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),t=Wh(),a={audioBitsPerSecond:32e3};t.mimeType&&(a.mimeType=t.mimeType);let r;try{r=new MediaRecorder(e,a)}catch{r=new MediaRecorder(e)}const i=[],n=Date.now();let o=!1,c=!1,u=null;const h=()=>{e.getTracks().forEach(_=>{try{_.stop()}catch{}})};r.ondataavailable=_=>{_.data&&_.data.size>0&&i.push(_.data)},r.onstop=()=>{if(window.clearInterval(d),h(),o)return;const _=(r.mimeType||t.mimeType||"audio/mp4").split(";")[0].trim(),p=_.includes("webm")?"webm":_.includes("ogg")?"ogg":"m4a",m=new Blob(i,{type:_}),f=Math.max(1,Math.min(la,Math.round((Date.now()-n)/1e3))),y={blob:m,mimeType:_,ext:p,durationSec:f};u?(u(y),u=null):c||(c=!0,s.onAutoLimitReached(y))};const d=window.setInterval(()=>{const _=Math.floor((Date.now()-n)/1e3);s.onTick(Math.min(_,la)),_>=la&&r.state==="recording"&&r.stop()},250);return r.start(250),s.onTick(0),{stop:()=>new Promise(_=>{if(c=!0,u=_,r.state==="recording")r.stop();else{window.clearInterval(d),h();const p=(r.mimeType||t.mimeType||"audio/mp4").split(";")[0].trim(),m=p.includes("webm")?"webm":p.includes("ogg")?"ogg":"m4a",f=new Blob(i,{type:p}),y=Math.max(1,Math.min(la,Math.round((Date.now()-n)/1e3)));_({blob:f,mimeType:p,ext:m,durationSec:y})}}),cancel:()=>{o=!0,c=!0,window.clearInterval(d);try{r.state==="recording"&&r.stop()}catch{}h()}}}function $s(s){const e=Math.max(0,Math.floor(s??0)),t=Math.floor(e/60),a=e%60;return`${t}:${a<10?"0":""}${a}`}const Cr=`
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
</svg>
`,Kh=`
<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
</svg>
`,Vh=`
<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M12 22a10 10 0 1 1 10-10c0 2.5-1.2 4.5-3.2 6.2-1.7 1.5-3.8 3.8-6.8 3.8z"/>
  <path d="M21.5 13.5c-3.5 0-6 2.5-6 6"/>
</svg>
`,Zi=`
<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M3.4 20.4L20.85 12.92C21.66 12.57 21.66 11.43 20.85 11.08L3.4 3.6C2.74 3.31 2.01 3.8 2.01 4.51L2 9.12C2 9.62 2.37 10.05 2.87 10.11L15 12L2.87 13.88C2.37 13.95 2 14.38 2 14.88L2.01 19.49C2.01 20.2 2.74 20.69 3.4 20.4Z" fill="currentColor"/>
</svg>
`,Jh=`
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
  <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
  <line x1="12" y1="19" x2="12" y2="23"/>
  <line x1="8" y1="23" x2="16" y2="23"/>
</svg>
`,Yh=["👍","❤️","🤲","✅","👏","✨"],Qh=["👋","😊","🙂","😁","😄","😅","🤗","🤔","👍","👏","🙌","🤝","🤲","❤️","💚","⭐","✨","🔥","✅","📌","📖","📚","✍️","📝","🕌","🌙","☀️","🌟","💡","🎯","🎓","🏆","💐","🌹","🙏","👌"],en=[{bg:"rgba(15, 110, 86, 0.16)",fg:"#0f6e56"},{bg:"rgba(47, 42, 158, 0.15)",fg:"#3b35b5"},{bg:"rgba(24, 95, 165, 0.15)",fg:"#185fa5"},{bg:"rgba(142, 42, 75, 0.15)",fg:"#a13458"},{bg:"rgba(153, 60, 29, 0.15)",fg:"#b04824"},{bg:"rgba(13, 128, 128, 0.16)",fg:"#0d8080"}];function ca(s){let e=0;for(let t=0;t<s.length;t++)e=e*31+s.charCodeAt(t)>>>0;return en[e%en.length]}function Xh(s){try{return new Date(s).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}catch{return""}}function tn(s){try{return new Date(s).toLocaleDateString(void 0,{day:"numeric",month:"long"})}catch{return""}}function Zh(s){if(!s)return"";try{const e=new Date(s),t=new Date;return e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate()?e.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):e.toLocaleDateString([],{day:"2-digit",month:"2-digit"})}catch{return""}}function sn(s){try{const a=new Date(s).getTime()+720*60*60*1e3-Date.now();if(a<=0)return"<1 дн.";const r=Math.ceil(a/(1440*60*1e3));return`${Math.min(30,r)} дн.`}catch{return"30 дн."}}function ep(s){const e=(s.match(/[\u0600-\u06FF]/g)||[]).length;return e>0&&e>=s.trim().length*.35}function da(s){const e=(s||"?").trim(),t=e.split(/\s+/).filter(Boolean);return t.length>=2?(t[0][0]+t[1][0]).toUpperCase():e.slice(0,2).toUpperCase()}let ga=null;function Lt(){ga&&(ga(),ga=null)}function go(s){Lt();const e=document.createElement("div");e.className="chat-fullscreen",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),document.body.appendChild(e);const t=document.getElementById("app"),a=window.scrollY||window.pageYOffset||0,r=t?t.style.display:"",i=document.documentElement.style.overflow,n=document.body.style.overflow,o=document.body.style.position,c=document.body.style.inset,u=document.body.style.width,h=document.body.style.height;t&&(t.style.display="none"),document.documentElement.style.overflow="hidden",document.body.style.overflow="hidden",document.body.style.position="fixed",document.body.style.inset="0",document.body.style.width="100%",document.body.style.height="100%",window.scrollTo(0,0);const d=()=>{const T=window.visualViewport;T&&(e.style.height=`${Math.round(T.height)}px`,e.style.top=`${Math.max(0,Math.round(T.offsetTop))}px`,e.style.bottom="auto",(window.scrollY!==0||window.scrollX!==0)&&window.scrollTo(0,0))};d(),window.visualViewport?.addEventListener("resize",d),window.visualViewport?.addEventListener("scroll",d);let _=[],p=[],m=[],f=[],y=!1,v=!1,k=!1,b=[],x=!1,E=new Set,A="",L=!1,P=null,q="all",O="",re=!1,j=!1,$=!0,U=!1,S=!1,N=!1,X=null,H=null,C=null,ae=!1,pe="phrases",_e=null,M=null,ee=null,te=null,J=null,ue=null,ce=!1,ve=0,D=null,Oe=null,Ae=0,Pe=0,Ye=1,Le="",de=null,F=[],se=null,he=!1,oe=!1;const ye=()=>window.innerWidth>=768,De=()=>{const T=_.reduce((z,ne)=>z+(ne.unread_count||0),0);s.onUnreadChanged(T)},Se=()=>_.find(T=>T.room_id===P)??null,ke=()=>{se&&(se.destroy(),se=null),F=[]},ft=T=>{ke(),se=Uh(T,s.userId,s.userName||"Участник",z=>{if(oe||P!==T)return;F=z;const ne=e.querySelector("#chat-conv-sub"),be=Se();if(ne&&be){const Ce=es(Y.prefs.lang);F.length>0?ne.innerHTML=`<span class="chat-typing-live">${l(F.slice(0,2).join(", "))} ${l(Ce.typingSuffix)}</span>`:ne.textContent=be.kind==="group"?`${be.member_count} ${Ce.members} · ${be.subtitle}`:be.subtitle}})},fs=()=>{const T=e.querySelector("#chat-feed"),z=e.querySelector("#chat-scroll-down-btn");if(!T||!z)return;he=T.scrollHeight-T.scrollTop-T.clientHeight>150,z.classList.toggle("visible",he)},Ht=(T=!1,z=!1)=>{const ne=e.querySelector("#chat-feed");if(!ne)return;const be=ne.scrollHeight-ne.scrollTop-ne.clientHeight;(T||be<150)&&(ne.scrollTo({top:ne.scrollHeight,behavior:z?"smooth":"auto"}),he=!1,e.querySelector("#chat-scroll-down-btn")?.classList.remove("visible"))},Ks=T=>{const z=e.querySelector(`[data-msg-wrap="${T}"]`);z&&(z.scrollIntoView({behavior:"smooth",block:"center"}),z.classList.remove("chat-jump-flash"),z.offsetWidth,z.classList.add("chat-jump-flash"),window.setTimeout(()=>z.classList.remove("chat-jump-flash"),1600))},Ee=async(T=!1)=>{T||($=!0,G());try{const[z,ne]=await Promise.all([wh(),T?Promise.resolve(y):$h()]);if(oe)return;_=z,y=ne,$=!1,!P&&s.initialRoomId&&_.some(be=>be.room_id===s.initialRoomId)?(P=s.initialRoomId,ft(P),lt(P,!1,!0)):!P&&ye()&&_.length>0&&(P=_[0].room_id,ft(P),lt(P,!1,!0)),De(),G()}catch(z){if(oe)return;$=!1,de=z.message,G()}},lt=async(T,z=!1,ne=!1)=>{z||(U=!0,G());try{const be=e.querySelector("#chat-feed"),Ce=!be||be.scrollHeight-be.scrollTop-be.clientHeight<150,Ze=await Rh(T,120);if(oe||P!==T)return;f=Ze,U=!1;const st=_.find(at=>at.room_id===T);st&&st.unread_count>0&&(st.unread_count=0,De()),Oh(T),G(),(ne||Ce)&&requestAnimationFrame(()=>Ht(!0,!1))}catch(be){if(oe)return;U=!1,de=be.message,G()}},ct=()=>{if(D){try{D.pause(),D.src=""}catch{}D=null}Oe=null,Ae=0,Pe=0},gs=()=>{ue&&(ue.cancel(),ue=null),ce=!1,ve=0},Wt=async T=>{const z=Se();if(ue=null,ce=!1,ve=0,!z||!T.blob||T.blob.size<200){G();return}N=!0,de=null,G();try{const ne=await qh(s.userId,z.room_id,T.blob,T.mimeType,T.ext);await Ji(z.room_id,"",H?.id??null,null,ne,T.durationSec),H=null,N=!1,await Promise.all([lt(z.room_id,!0,!0),Ee(!0)])}catch(ne){N=!1,de=ne.message,G()}},vs=T=>{if(!T.voice_url)return;if(Oe===T.id&&D){D.paused?D.play():(D.pause(),Oe=null),G();return}ct();const z=new Audio(T.voice_url);z.playbackRate=Ye,D=z,Oe=T.id,Ae=0,Pe=0,G(),z.addEventListener("timeupdate",()=>{if(D!==z||oe)return;const ne=Number.isFinite(z.duration)&&z.duration>0?z.duration:T.voice_duration_sec||1;Pe=Math.floor(z.currentTime),Ae=Math.min(100,z.currentTime/ne*100);const be=e.querySelector(`[data-voice-fill="${T.id}"]`),Ce=e.querySelector(`[data-voice-time="${T.id}"]`);be&&(be.style.width=`${Ae}%`),Ce&&(Ce.textContent=$s(Pe))}),z.addEventListener("ended",()=>{D!==z||oe||(ct(),G())}),z.addEventListener("error",()=>{D!==z||oe||(ct(),de="Не удалось воспроизвести голосовое сообщение.",G())}),z.play().catch(()=>{ct(),G()})},dt=()=>{ee&&(URL.revokeObjectURL(ee),ee=null),M=null},St=async T=>{gs(),ct(),P=T,re=!1,j=!1,X=null,H=null,C=null,ae=!1,_e=null,dt(),de=null,ft(T),await lt(T,!1,!0)},Ma=async()=>{re=!0,O="",G();try{p=await kh(),oe||G()}catch(T){de=T.message,oe||G()}},Gt=async()=>{const T=Se();if(!(!T||T.kind!=="group"&&T.kind!=="peer_group")){j=!0,S=!0,G();try{m=await xh(T.room_id),S=!1,oe||G()}catch(z){S=!1,de=z.message,oe||G()}}},Vs=async()=>{v=!0,k=!1,A="",E=new Set,x=!0,de=null,G();try{b=await Vi(null),x=!1,oe||G()}catch(T){x=!1,de=T.message,oe||G()}},We=async()=>{const T=Se();if(!(!T||T.kind!=="peer_group")){k=!0,v=!1,E=new Set,x=!0,de=null,G();try{b=await Vi(T.room_id),x=!1,oe||G()}catch(z){x=!1,de=z.message,oe||G()}}},Re=async T=>{const z=Se();if(!z||N)return;const ne=(T??Le).trim(),be=T?null:M;if(!(!ne&&!be)){N=!0,de=null,G();try{if(C&&!T)await jh(C.id,ne),C=null;else{let Ce=null;be&&(Ce=await Ih(s.userId,z.room_id,be)),await Ji(z.room_id,ne,T?null:H?.id??null,Ce),H=null,T||dt()}T||(Le=""),ae=!1,N=!1,await Promise.all([lt(z.room_id,!0,!0),Ee(!0)])}catch(Ce){N=!1,de=Ce.message,G()}}},gt=()=>{const T=es(Y.prefs.lang),z=O.trim().toLowerCase(),ne=_.filter(Q=>Q.unread_count>0).length,be=_.filter(Q=>Q.kind==="group"||Q.kind==="peer_group").length,Ce=_.filter(Q=>Q.kind==="direct").length,Ze=_.filter(Q=>!(q==="group"&&Q.kind!=="group"&&Q.kind!=="peer_group"||q==="direct"&&Q.kind!=="direct"||q==="unread"&&Q.unread_count<=0||z&&!`${Q.title} ${Q.subtitle} ${Q.last_message_preview||""}`.toLowerCase().includes(z))),st=p.filter(Q=>z?`${Q.full_name} ${Q.group_name}`.toLowerCase().includes(z):!0),at=Q=>{const ut=Q.room_id===P,rt=Q.peer_role==="teacher"||Q.peer_role==="admin",Me=Q.kind==="group"||Q.kind==="peer_group",R=Q.kind==="peer_group"?"🌸":Q.kind==="group"?"👥":da(Q.title),B=ca(Q.peer_id||Q.room_id),V=Me||rt?"":`background:${B.bg};color:${B.fg};border-color:transparent`;return`
        <button type="button" class="chat-room-item ${ut?"active":""}" data-open-room="${Q.room_id}">
          <div class="chat-avatar ${Me?"is-group":rt?"is-teacher":""}" style="${V}">
            ${l(R)}
          </div>
          <div class="chat-room-meta">
            <div class="chat-room-top">
              <span class="chat-room-title">
                ${l(Q.title)}
                ${Q.kind==="direct"&&rt?`<span class="chat-role-pill">${l(Q.peer_role==="admin"?T.adminBadge:T.teacherBadge)}</span>`:""}
              </span>
              <span class="chat-room-time">${l(Zh(Q.last_message_at))}</span>
            </div>
            <div class="chat-room-bottom">
              <span class="chat-room-preview">${l(Q.last_message_preview||Q.subtitle)}</span>
              ${Q.unread_count>0?`<span class="chat-unread-pill">${Q.unread_count>99?"99+":Q.unread_count}</span>`:""}
            </div>
          </div>
        </button>
      `},W=Ze.filter(Q=>Q.kind==="group"),Ie=Ze.filter(Q=>Q.kind==="peer_group"),Be=Ze.filter(Q=>Q.kind==="direct");return`
      <aside class="chat-sidebar ${P?"mobile-hidden":""}">
        <div class="chat-topbar">
          <div class="row" style="gap:8px;min-width:0">
            <span class="chat-topbar-icon">${Cr}</span>
            <h2 class="chat-topbar-title">${l(re?T.contactsTitle:T.chatTitle)}</h2>
          </div>
          <div class="row" style="gap:6px">
            ${re?`<button type="button" class="chat-icon-btn" id="chat-contacts-back" title="${l(T.back)}">←</button>`:`${y?`<button type="button" class="btn outline sm" id="chat-create-peer-btn">${l(T.createPeerGroupBtn)}</button>`:""}
                   <button type="button" class="btn sm" id="chat-new-dm-btn">${l(T.newDirectBtn)}</button>`}
            <button type="button" class="chat-close-btn chat-close-mobile-only" id="chat-close-sidebar" title="${l(T.close)}" aria-label="${l(T.close)}">✕</button>
          </div>
        </div>

        <div class="chat-search-wrap">
          <input
            type="search"
            id="chat-search-input"
            class="chat-search-input"
            value="${l(O)}"
            placeholder="🔍 ${l(T.searchPlaceholder)}"
            autocomplete="off"
          />
        </div>

        ${re?"":`<div class="chat-folder-tabs" role="tablist">
                 <button type="button" class="chat-folder-tab ${q==="all"?"active":""}" data-chat-filter="all">
                   ${l(T.tabAll)} <span class="chat-tab-cnt">${_.length}</span>
                 </button>
                 <button type="button" class="chat-folder-tab ${q==="group"?"active":""}" data-chat-filter="group">
                   ${l(T.tabGroups)} <span class="chat-tab-cnt">${be}</span>
                 </button>
                 <button type="button" class="chat-folder-tab ${q==="direct"?"active":""}" data-chat-filter="direct">
                   ${l(T.tabDirect)} <span class="chat-tab-cnt">${Ce}</span>
                 </button>
                 <button type="button" class="chat-folder-tab ${q==="unread"?"active":""}" data-chat-filter="unread">
                   ${l(T.tabUnread)}${ne>0?` <span class="chat-tab-cnt is-hot">${ne}</span>`:""}
                 </button>
               </div>`}

        ${de&&!P?`<div class="chat-error-bar">${l(de)}</div>`:""}

        <div class="chat-sidebar-scroll">
          ${re?st.length===0?`<p class="small muted" style="padding:20px;text-align:center">${l(z?T.noSearchResults:T.contactsEmpty)}</p>`:st.map(Q=>{const ut=ca(Q.user_id);return`
                        <button type="button" class="chat-room-item" data-start-dm="${Q.user_id}">
                          <div class="chat-avatar ${Q.is_teacher?"is-teacher":""}" style="${Q.is_teacher?"":`background:${ut.bg};color:${ut.fg};border-color:transparent`}">${l(da(Q.full_name))}</div>
                          <div class="chat-room-meta">
                            <div class="chat-room-top">
                              <span class="chat-room-title">
                                ${l(Q.full_name)}
                                ${Q.is_teacher?`<span class="chat-role-pill">${l(T.teacherBadge)}</span>`:""}
                              </span>
                            </div>
                            <div class="chat-room-bottom">
                              <span class="chat-room-preview">${l(Q.group_name)}</span>
                            </div>
                          </div>
                        </button>
                      `}).join(""):$?`<p class="small muted" style="padding:24px;text-align:center">${l(T.loading)}</p>`:_.length===0?`<p class="small muted" style="padding:24px;text-align:center">${l(T.emptyRooms)}</p>`:Ze.length===0?`<p class="small muted" style="padding:24px;text-align:center">${l(T.noSearchResults)}</p>`:`
                ${W.length>0?`<div class="chat-section-label">${l(T.groupChats)}</div>
                       ${W.map(at).join("")}`:""}
                ${Ie.length>0?`<div class="chat-section-label">🌸 ${l(T.peerGroupsSection)}</div>
                       ${Ie.map(at).join("")}`:""}
                ${Be.length>0?`<div class="chat-section-label">${l(T.directChats)}</div>
                       ${Be.map(at).join("")}`:""}
              `}
        </div>
      </aside>
    `},Js=()=>{const T=es(Y.prefs.lang),z=Se();if(!z)return`
        <main class="chat-main mobile-hidden">
          <div class="chat-topbar">
            <span></span>
            <button type="button" class="chat-close-btn" id="chat-close-main" title="${l(T.close)}" aria-label="${l(T.close)}">✕</button>
          </div>
          <div class="chat-feed chat-wallpaper">
            <div class="chat-empty-state">
              <div class="chat-empty-card">
                <div style="font-size:40px;margin-bottom:8px">💬</div>
                <p class="muted" style="margin:0">${l(T.selectChatHint)}</p>
              </div>
            </div>
          </div>
        </main>
      `;const ne=z.kind==="group"||z.kind==="peer_group",be=z.kind!=="group"||!z.teacher_only||z.can_moderate,Ce=z.peer_role==="teacher"||z.peer_role==="admin";let Ze="";const st=f.map((W,Ie)=>{const Be=tn(W.created_at),Q=!!(Be&&Be!==Ze),ut=Q?`<div class="chat-day-sep"><span>${l(Be)}</span></div>`:"";Ze=Be;const rt=Ie>0?f[Ie-1]:null,Me=Ie<f.length-1?f[Ie+1]:null,R=!Q&&rt&&rt.sender_id===W.sender_id&&new Date(W.created_at).getTime()-new Date(rt.created_at).getTime()<300*1e3,B=Me&&Me.sender_id===W.sender_id&&tn(Me.created_at)===Be&&new Date(Me.created_at).getTime()-new Date(W.created_at).getTime()<300*1e3,V=W.sender_id===s.userId,me=W.sender_role==="teacher"||W.sender_role==="admin",Fe=X===W.id,Et=ep(W.body)?"rtl":"auto",Qe=ca(W.sender_id),vt=Object.entries(W.reactions||{}).filter(([,Ne])=>Array.isArray(Ne)&&Ne.length>0),Kt=!V&&ne,bs=Kt&&!B;return`
          ${ut}
          <div class="chat-msg-row ${V?"mine":"theirs"} ${R?"grouped-prev":""} ${B?"grouped-next":""}" data-msg-wrap="${W.id}" data-swipe-msg="${W.id}">
            <div class="chat-swipe-reply-badge" aria-hidden="true">↩</div>
            <div class="chat-msg-line ${V?"mine":"theirs"}">
              ${Kt?bs?`<div class="chat-msg-avatar ${me?"is-teacher":""}" style="${me?"":`background:${Qe.bg};color:${Qe.fg}`}" title="${l(W.sender_name)}">${l(da(W.sender_name))}</div>`:'<div class="chat-msg-avatar-spacer"></div>':""}
              <div class="chat-msg-col ${V?"mine":"theirs"}">
                <div class="chat-bubble ${V?"mine":"theirs"} ${me&&!V?"is-teacher":""} ${Fe?"selected":""}" data-select-msg="${W.id}">
                  ${!V&&ne&&!R?`<div class="chat-sender-line">
                           <span class="chat-sender-name" style="${me?"":`color:${Qe.fg}`}">${l(W.sender_name)}</span>
                           ${me?`<span class="chat-role-pill">${l(W.sender_role==="admin"?T.adminBadge:T.teacherBadge)}</span>`:""}
                         </div>`:""}
                  ${W.reply_body&&W.reply_to_id?`<div class="chat-reply-quote" data-jump-msg="${W.reply_to_id}">
                           <div class="chat-reply-author">${l(W.reply_sender_name||"")}</div>
                           <div class="chat-reply-text">${l(W.reply_body.slice(0,120))}</div>
                         </div>`:""}
                  ${W.attachment_url?`<div class="chat-photo-wrap">
                           <img src="${l(W.attachment_url)}" alt="Фото" class="chat-msg-photo" data-open-photo="${l(W.attachment_url)}" loading="lazy" />
                           <span class="chat-media-ttl" title="Автоудаление через 30 дней">⏳ ${l(sn(W.created_at))}</span>
                         </div>`:""}
                  ${W.voice_url?(()=>{const Ne=Oe===W.id&&!!(D&&!D.paused),qt=Oe===W.id?Ae:0,et=Oe===W.id&&Pe>0?$s(Pe):$s(W.voice_duration_sec);return`
                            <div class="chat-voice-player" data-voice-wrap="${W.id}">
                              <button type="button" class="chat-voice-play ${Ne?"playing":""}" data-voice-toggle="${W.id}" aria-label="${Ne?"Пауза":"Воспроизвести"}">
                                ${Ne?"⏸":"▶"}
                              </button>
                              <div class="chat-voice-track-col">
                                <div class="chat-voice-track" data-voice-seek="${W.id}">
                                  <div class="chat-voice-fill" data-voice-fill="${W.id}" style="width:${qt}%"></div>
                                </div>
                                <div class="chat-voice-meta">
                                  <span data-voice-time="${W.id}">${l(et)}</span>
                                  <div class="row" style="gap:5px">
                                    <span class="chat-voice-ttl" title="Автоудаление через 30 дней">⏳ ${l(sn(W.created_at))}</span>
                                    <button type="button" class="chat-voice-speed" data-voice-speed="${W.id}">${Ye}×</button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          `})():""}
                  ${W.media_expired&&!W.voice_url&&!W.attachment_url?'<div class="chat-media-expired">⏳ Медиафайл удалён (срок хранения 30 дн.)</div>':""}
                  ${W.body?`<div class="chat-msg-body ${Et==="rtl"?"ar-text":""}" dir="${Et}">${l(W.body)}</div>`:""}
                  <div class="chat-msg-footer">
                    ${W.edited_at?`<span class="chat-msg-edited">${l(T.edited)}</span>`:""}
                    <span class="chat-msg-time">${l(Xh(W.created_at))}</span>
                    ${V?'<span class="chat-msg-check" aria-hidden="true">✓</span>':""}
                  </div>
                </div>

                ${vt.length>0?`<div class="chat-reactions-bar ${V?"mine":""}">
                         ${vt.map(([Ne,qt])=>`<button type="button" class="chat-react-chip ${qt.includes(s.userId)?"active":""}" data-react-msg="${W.id}" data-react-emoji="${l(Ne)}">
                                       ${l(Ne)} <span>${qt.length}</span>
                                     </button>`).join("")}
                       </div>`:""}

                ${Fe?`<div class="chat-msg-actions ${V?"mine":""}">
                         <div class="chat-quick-emojis">
                           ${Yh.map(Ne=>`<button type="button" class="chat-quick-em" data-react-msg="${W.id}" data-react-emoji="${Ne}">${Ne}</button>`).join("")}
                         </div>
                         <div class="chat-action-btns">
                           <button type="button" class="chat-act-btn" data-reply-msg="${W.id}">↩ ${l(T.reply)}</button>
                           ${W.body?`<button type="button" class="chat-act-btn" data-copy-msg="${W.id}">📋 ${l(T.copyText)}</button>`:""}
                           ${V&&W.body?`<button type="button" class="chat-act-btn" data-edit-msg="${W.id}">✏️ ${l(T.edit)}</button>`:""}
                           ${z.can_moderate?`<button type="button" class="chat-act-btn" data-pin-msg="${W.id}">📌 ${l(T.pin)}</button>`:""}
                           <button type="button" class="chat-act-btn danger" data-del-msg="${W.id}">🗑 ${l(T.deleteMsg)}</button>
                         </div>
                       </div>`:""}
              </div>
            </div>
          </div>
        `}).join(""),at=F.length>0?`<span class="chat-typing-live">${l(F.slice(0,2).join(", "))} ${l(T.typingSuffix)}</span>`:ne?`${z.member_count} ${l(T.members)} · ${l(z.subtitle)}`:l(z.subtitle);return`
      <main class="chat-main">
        <div class="chat-topbar">
          <div class="row" style="gap:8px;min-width:0;flex:1">
            <button type="button" class="chat-icon-btn chat-back-mobile" id="chat-back-list" title="${l(T.back)}">←</button>
            <div class="chat-header-info ${ne?"clickable":""}" id="chat-header-info" style="min-width:0;flex:1">
              <div class="chat-conv-title">
                ${l(z.title)}
                ${z.kind==="direct"&&Ce?`<span class="chat-role-pill">${l(z.peer_role==="admin"?T.adminBadge:T.teacherBadge)}</span>`:""}
              </div>
              <div class="chat-conv-sub" id="chat-conv-sub">${at}</div>
            </div>
          </div>
          <div class="row" style="gap:6px;flex-shrink:0">
            ${ne?`<button type="button" class="chat-icon-btn ${j?"active":""}" id="chat-members-btn" title="${l(T.membersTitle)}">👥</button>`:""}
            ${z.kind==="group"&&z.can_moderate?`<button type="button" class="chat-mod-btn ${z.teacher_only?"locked":""}" id="chat-toggle-lock">
                     ${l(z.teacher_only?T.teacherOnlyOn:T.teacherOnlyOff)}
                   </button>`:""}
            <button type="button" class="chat-close-btn" id="chat-close-main" title="${l(T.close)}" aria-label="${l(T.close)}">✕</button>
          </div>
        </div>

        ${z.pinned_body?`<div class="chat-pinned-bar" ${z.pinned_message_id?`data-jump-msg="${z.pinned_message_id}"`:""}>
                 <div style="min-width:0;flex:1">
                   <span class="chat-pinned-label">📌 ${l(T.pinnedLabel)}:</span>
                   <span class="chat-pinned-text">${l(z.pinned_body.slice(0,140))}</span>
                 </div>
                 ${z.can_moderate?`<button type="button" class="chat-unpin-btn" id="chat-unpin-btn" title="${l(T.unpin)}">✕</button>`:""}
               </div>`:""}

        ${de?`<div class="chat-error-bar">${l(de)}</div>`:""}

        <div class="chat-feed-stage">
          <div class="chat-feed chat-wallpaper" id="chat-feed">
            ${U?`<p class="small muted" style="text-align:center;margin:24px 0">${l(T.loading)}</p>`:f.length===0?`<div class="chat-empty-state">
                     <div class="chat-empty-card">
                       <p class="muted" style="margin:0">${l(T.emptyMessages)}</p>
                     </div>
                   </div>`:st}
          </div>

          <button type="button" class="chat-scroll-down ${he?"visible":""}" id="chat-scroll-down-btn" title="Вниз" aria-label="Вниз">↓</button>

          ${j&&ne?`<div class="chat-members-drawer" id="chat-members-drawer">
                   <div class="chat-members-head">
                     <strong>👥 ${l(T.membersTitle)} (${m.length})</strong>
                     <button type="button" class="chat-unpin-btn" id="chat-members-close">✕</button>
                   </div>
                   ${z.kind==="peer_group"&&z.can_moderate?`<div style="padding:10px 12px 2px">
                            <button type="button" class="btn sm" id="chat-add-peer-members-btn" style="width:100%">
                              ${l(T.addMembersBtn)}
                            </button>
                          </div>`:""}
                   <div class="chat-members-list">
                     ${S?`<p class="small muted" style="padding:16px;text-align:center">${l(T.loading)}</p>`:m.map(W=>{const Ie=ca(W.user_id);return`
                                 <div class="chat-member-row">
                                   <div class="row" style="gap:10px;min-width:0">
                                     <div class="chat-avatar ${W.is_teacher||W.is_room_admin?"is-teacher":""}" style="width:36px;height:36px;font-size:13px;${W.is_teacher||W.is_room_admin?"":`background:${Ie.bg};color:${Ie.fg};border-color:transparent`}">${l(da(W.full_name))}</div>
                                     <div style="min-width:0">
                                       <div class="chat-room-title">
                                         ${l(W.full_name)}
                                         ${W.is_teacher?`<span class="chat-role-pill">${l(T.teacherBadge)}</span>`:W.is_room_admin&&z.kind==="peer_group"?`<span class="chat-role-pill">${l(T.adminBadge)}</span>`:""}
                                         ${W.is_me?`<span class="small muted">(${l(T.youBadge)})</span>`:""}
                                       </div>
                                     </div>
                                   </div>
                                   <div class="row" style="gap:4px;flex-shrink:0">
                                     ${W.is_me?"":`<button type="button" class="btn outline sm" data-start-dm="${W.user_id}">💬</button>`}
                                     ${z.kind==="peer_group"&&z.can_moderate&&!W.is_me?`<button type="button" class="chat-act-btn danger" data-remove-peer="${W.user_id}" title="Исключить">✕</button>`:""}
                                   </div>
                                 </div>
                               `}).join("")}
                   </div>
                   ${z.kind==="peer_group"?`<div style="padding:10px 12px;border-top:1px solid var(--border)">
                            <button type="button" class="chat-modal-btn danger" id="chat-leave-peer-btn">
                              🚪 ${l(T.leaveGroupBtn)}
                            </button>
                          </div>`:""}
                 </div>`:""}
        </div>

        ${be?(()=>{const W=z.kind==="peer_group"?"f":Hh(z.title,_.filter(Q=>Q.kind==="group").map(Q=>Q.title)),Ie=z.kind==="group"&&z.can_moderate&&_e?_e:W,Be=Ie==="f"?Fh:Bh;return`
                  ${H||C?`<div class="chat-context-bar">
                           <div style="min-width:0;flex:1">
                             <div class="chat-context-title">
                               ${C?`✏️ ${l(T.editingMsg)}`:`↩ ${l(T.replyingTo)} ${l(H.sender_name)}`}
                             </div>
                             <div class="chat-context-preview">${l((C?C.body:H.body||"📷 Фото").slice(0,100))}</div>
                           </div>
                           <button type="button" class="chat-unpin-btn" id="chat-cancel-ctx" title="${l(T.cancel)}">✕</button>
                         </div>`:""}
                  ${ee?`<div class="chat-photo-preview-bar">
                           <img src="${ee}" alt="Фото" class="chat-photo-thumb" />
                           <div style="flex:1;min-width:0">
                             <div class="chat-context-title">📷 Фото готово к отправке</div>
                             <div class="chat-context-preview">${l(M?.name||"Изображение")}</div>
                           </div>
                           <button type="button" class="chat-unpin-btn" id="chat-cancel-photo" title="${l(T.cancel)}">✕</button>
                         </div>`:""}
                  ${ae?`<div class="chat-tray" id="chat-tray">
                           <div class="chat-tray-head">
                             <div class="row" style="gap:6px">
                               <button type="button" class="chat-folder-tab ${pe==="phrases"?"active":""}" data-tray-tab="phrases">
                                 Фразы
                               </button>
                               <button type="button" class="chat-folder-tab ${pe==="emoji"?"active":""}" data-tray-tab="emoji">
                                 😊 Эмодзи
                               </button>
                             </div>
                             ${pe==="phrases"&&z.kind==="group"&&z.can_moderate?`<div class="row" style="gap:4px">
                                      <button type="button" class="chat-gender-pill ${Ie==="m"?"active":""}" data-phrase-gender="m">Муж.</button>
                                      <button type="button" class="chat-gender-pill ${Ie==="f"?"active":""}" data-phrase-gender="f">Жен.</button>
                                    </div>`:""}
                           </div>
                           ${pe==="phrases"?`<div class="chat-phrases-grid">
                                    ${Be.map(Q=>`
                                          <button type="button" class="chat-phrase-card" data-send-phrase="${l(Q.ar)}">
                                            <div class="chat-phrase-ar" dir="rtl">${l(Q.ar)}</div>
                                            <div class="chat-phrase-ru">${l(Q.ru)}</div>
                                          </button>
                                        `).join("")}
                                  </div>`:`<div class="chat-emoji-drawer" id="chat-emoji-drawer">
                                    ${Qh.map(Q=>`<button type="button" class="chat-emoji-btn" data-insert-emoji="${Q}">${Q}</button>`).join("")}
                                  </div>`}
                         </div>`:""}
                  ${ce?`<div class="chat-composer chat-rec-bar">
                           <button type="button" class="tg-circle-btn" id="chat-rec-cancel" title="Отмена" aria-label="Отмена">✕</button>
                           <div class="chat-rec-status">
                             <span class="chat-rec-dot"></span>
                             <span class="chat-rec-timer" id="chat-rec-timer">${l($s(ve))} / 4:00</span>
                           </div>
                           <button type="button" class="chat-send-btn" id="chat-rec-send" aria-label="Отправить голосовое">
                             ${Zi}
                           </button>
                         </div>`:(()=>{const Q=Le.trim().length>0||!!M;return`
                            <form class="chat-composer tg-composer" id="chat-composer-form">
                              <input type="file" id="chat-photo-input" accept="image/*" hidden />
                              <button type="button" class="tg-circle-btn ${M?"active":""}" id="chat-attach-btn" title="Прикрепить фото" aria-label="Прикрепить фото">
                                ${Kh}
                              </button>
                              <div class="tg-input-pill">
                                <textarea
                                  id="chat-input"
                                  class="tg-textarea"
                                  rows="1"
                                  maxlength="2000"
                                  placeholder="${l(T.placeholder)}"
                                >${l(Le)}</textarea>
                                <button type="button" class="tg-sticker-btn ${ae?"active":""}" id="chat-tray-toggle" title="Готовые фразы и эмодзи" aria-label="Готовые фразы">
                                  ${Vh}
                                </button>
                              </div>
                              ${Q?`<button type="submit" class="chat-send-btn" id="chat-send-btn" ${N?"disabled":""} aria-label="Отправить">
                                       ${Zi}
                                     </button>`:`<button type="button" class="tg-circle-btn chat-mic-btn" id="chat-mic-btn" ${N?"disabled":""} title="Голосовое сообщение (до 4 мин)" aria-label="Голосовое сообщение">
                                       ${Jh}
                                     </button>`}
                            </form>
                          `})()}
                `})():`<div class="chat-locked-bar">${l(T.teacherOnlyBanner)}</div>`}
        ${te?`<div class="chat-lightbox" id="chat-lightbox">
                 <button type="button" class="chat-close-btn chat-lightbox-close" id="chat-lightbox-close">✕</button>
                 <img src="${l(te)}" alt="Фото" class="chat-lightbox-img" />
               </div>`:""}
        ${J?(()=>{const W=J.sender_id===s.userId||z.can_moderate,Ie=(J.body||"📷 Фото").slice(0,90);return`
                  <div class="chat-modal-backdrop" id="chat-delete-backdrop">
                    <div class="chat-modal-card" id="chat-delete-card">
                      <h3 class="chat-modal-title">${l(T.deleteModalTitle)}</h3>
                      <p class="chat-modal-snippet">${l(Ie)}</p>
                      <div class="chat-modal-actions">
                        ${W?`<button type="button" class="chat-modal-btn danger" id="chat-del-all-btn">🗑 ${l(T.deleteForAll)}</button>`:""}
                        <button type="button" class="chat-modal-btn" id="chat-del-me-btn">🙈 ${l(T.deleteForMe)}</button>
                        <button type="button" class="chat-modal-btn muted" id="chat-del-cancel-btn">${l(T.cancel)}</button>
                      </div>
                    </div>
                  </div>
                `})():""}
      </main>
    `},G=()=>{if(oe)return;const T=e.querySelector("#chat-input"),z=e.querySelector("#chat-search-input"),ne=document.activeElement===T,be=document.activeElement===z,Ce=T?.selectionStart??Le.length,Ze=z?.selectionStart??O.length,st=e.querySelector("#chat-feed")?.scrollTop??null;e.innerHTML=`
      <div class="chat-shell">
        ${gt()}
        ${Js()}
      </div>
      ${v||k?(()=>{const R=es(Y.prefs.lang),B=v;return`
                <div class="chat-modal-backdrop" id="chat-peer-modal-backdrop">
                  <div class="chat-modal-card chat-peer-modal-card">
                    <div class="row" style="justify-content:space-between;margin-bottom:10px">
                      <h3 class="chat-modal-title" style="margin:0">
                        🌸 ${l(B?R.createPeerGroupTitle:R.addMembersBtn)}
                      </h3>
                      <button type="button" class="chat-unpin-btn" id="chat-peer-modal-close">✕</button>
                    </div>
                    ${B?`<input
                             type="text"
                             id="chat-peer-title-input"
                             class="chat-search-input"
                             maxlength="80"
                             value="${l(A)}"
                             placeholder="${l(R.peerGroupNamePlaceholder)}"
                             style="margin-bottom:10px"
                           />`:""}
                    <p class="small muted" style="margin:0 0 8px">${l(R.selectSistersLabel)}</p>
                    <div class="chat-peer-candidates-list">
                      ${x?`<p class="small muted" style="text-align:center;padding:12px">${l(R.loading)}</p>`:b.length===0?`<p class="small muted" style="text-align:center;padding:12px">${l(R.noCandidates)}</p>`:b.map(V=>{const me=E.has(V.user_id);return`
                                  <label class="chat-candidate-row">
                                    <input type="checkbox" data-peer-cand="${V.user_id}" ${me?"checked":""} />
                                    <span style="flex:1;font-weight:600">${l(V.full_name)}</span>
                                    <span class="small muted">${l(V.group_name)}</span>
                                  </label>
                                `}).join("")}
                    </div>
                    <div class="row" style="gap:8px;margin-top:12px">
                      <button type="button" class="btn" id="chat-peer-modal-submit" style="flex:1" ${L?"disabled":""}>
                        ${l(B?R.createGroupSubmit:R.addSelectedSubmit)}
                      </button>
                      <button type="button" class="btn outline" id="chat-peer-modal-cancel">
                        ${l(R.cancel)}
                      </button>
                    </div>
                  </div>
                </div>
              `})():""}
    `;const at=e.querySelector("#chat-feed");at&&(st!==null&&(at.scrollTop=st),at.addEventListener("scroll",fs,{passive:!0}),fs()),e.querySelector("#chat-close-sidebar")?.addEventListener("click",Lt),e.querySelector("#chat-close-main")?.addEventListener("click",Lt);const W=e.querySelector("#chat-search-input");if(W&&(W.addEventListener("input",()=>{O=W.value,G()}),be)){W.focus();try{W.setSelectionRange(Ze,Ze)}catch{}}e.querySelectorAll("[data-chat-filter]").forEach(R=>{R.addEventListener("click",()=>{q=R.dataset.chatFilter||"all",G()})}),e.querySelector("#chat-create-peer-btn")?.addEventListener("click",()=>void Vs()),e.querySelector("#chat-new-dm-btn")?.addEventListener("click",()=>void Ma()),e.querySelector("#chat-contacts-back")?.addEventListener("click",()=>{re=!1,O="",G()}),e.querySelectorAll("[data-open-room]").forEach(R=>{R.addEventListener("click",()=>{const B=R.dataset.openRoom;B&&St(B)})}),e.querySelectorAll("[data-start-dm]").forEach(R=>{R.addEventListener("click",async()=>{const B=R.dataset.startDm;if(B)try{const V=await Lh(B);re=!1,j=!1,O="",await Ee(!0),await St(V)}catch(V){de=V.message,G()}})}),e.querySelector("#chat-back-list")?.addEventListener("click",()=>{ke(),P=null,j=!1,X=null,H=null,C=null,ae=!1,dt(),G()});const Ie=()=>{j?(j=!1,G()):Gt()};e.querySelector("#chat-members-btn")?.addEventListener("click",Ie),e.querySelector("#chat-header-info.clickable")?.addEventListener("click",Ie),e.querySelector("#chat-members-close")?.addEventListener("click",()=>{j=!1,G()}),e.querySelector("#chat-add-peer-members-btn")?.addEventListener("click",()=>{We()}),e.querySelectorAll("[data-remove-peer]").forEach(R=>{R.addEventListener("click",async()=>{const B=Se(),V=R.dataset.removePeer;if(!B||!V)return;const me=es(Y.prefs.lang);if(window.confirm(me.confirmRemoveMember))try{await Th(B.room_id,V),await Promise.all([Gt(),Ee(!0)])}catch(Fe){de=Fe.message,G()}})}),e.querySelector("#chat-leave-peer-btn")?.addEventListener("click",async()=>{const R=Se();if(!R||R.kind!=="peer_group")return;const B=es(Y.prefs.lang);if(window.confirm(B.confirmLeaveGroup))try{await Ah(R.room_id),ke(),P=null,j=!1,await Ee(!0)}catch(V){de=V.message,G()}});const Be=()=>{v=!1,k=!1,L=!1,G()};e.querySelector("#chat-peer-modal-close")?.addEventListener("click",Be),e.querySelector("#chat-peer-modal-cancel")?.addEventListener("click",Be),e.querySelector("#chat-peer-modal-backdrop")?.addEventListener("click",R=>{R.target===e.querySelector("#chat-peer-modal-backdrop")&&Be()});const Q=e.querySelector("#chat-peer-title-input");Q?.addEventListener("input",()=>{A=Q.value}),e.querySelectorAll("[data-peer-cand]").forEach(R=>{R.addEventListener("change",()=>{const B=R.dataset.peerCand;B&&(R.checked?E.add(B):E.delete(B))})}),e.querySelector("#chat-peer-modal-submit")?.addEventListener("click",async()=>{if(!L){if(v){const R=A.trim();if(R.length<2){de="Введите название группы (минимум 2 символа).",G();return}L=!0,G();try{const B=await Sh(R,[...E]);v=!1,L=!1,await Ee(!0),await St(B)}catch(B){L=!1,de=B.message,G()}}else if(k){const R=Se();if(!R)return;if(E.size===0){Be();return}L=!0,G();try{await Eh(R.room_id,[...E]),k=!1,L=!1,await Promise.all([Gt(),Ee(!0)])}catch(B){L=!1,de=B.message,G()}}}}),e.querySelector("#chat-toggle-lock")?.addEventListener("click",async()=>{const R=Se();if(R)try{await zh(R.room_id,!R.teacher_only),await Ee(!0)}catch(B){de=B.message,G()}}),e.querySelector("#chat-unpin-btn")?.addEventListener("click",async R=>{R.stopPropagation();const B=Se();if(B)try{await Yi(B.room_id,null),await Ee(!0)}catch(V){de=V.message,G()}}),e.querySelectorAll("[data-jump-msg]").forEach(R=>{R.addEventListener("click",B=>{B.stopPropagation();const V=R.dataset.jumpMsg;V&&Ks(V)})}),e.querySelector("#chat-scroll-down-btn")?.addEventListener("click",()=>{Ht(!0,!0)});const ut=R=>{const B=f.find(V=>V.id===R);B&&(C=null,H=B,X=null,G(),e.querySelector("#chat-input")?.focus())};e.querySelectorAll("[data-swipe-msg]").forEach(R=>{const B=R.dataset.swipeMsg;if(!B)return;const V=R.querySelector(".chat-msg-line"),me=R.querySelector(".chat-swipe-reply-badge");if(!V)return;let Fe=0,Et=0,Qe=0,vt=!1,Kt=!1,bs=!1;const Ne=52;R.addEventListener("touchstart",et=>{et.touches.length===1&&(Fe=et.touches[0].clientX,Et=et.touches[0].clientY,Qe=0,vt=!1,Kt=!1,bs=!1,V.style.transition="none")},{passive:!0}),R.addEventListener("touchmove",et=>{if(Kt||et.touches.length!==1)return;const Eo=et.touches[0].clientX,To=et.touches[0].clientY,Xs=Eo-Fe,Na=To-Et;if(!vt){if(Math.abs(Na)>12&&Math.abs(Na)>Math.abs(Xs)){Kt=!0;return}Xs<-10&&Math.abs(Xs)>Math.abs(Na)&&(vt=!0)}if(vt){if(Qe=Math.max(-72,Math.min(0,Xs)),V.style.transform=`translateX(${Qe}px)`,me){const Or=Math.min(1,Math.abs(Qe)/Ne);me.style.opacity=String(Or),me.style.transform=`translateY(-50%) scale(${.65+Or*.35})`,me.classList.toggle("ready",Math.abs(Qe)>=Ne)}if(!bs&&Math.abs(Qe)>=Ne){bs=!0;try{navigator.vibrate?.(12)}catch{}}}},{passive:!0});const qt=()=>{if(!vt)return;const et=Math.abs(Qe)>=Ne;V.style.transition="transform 0.18s ease-out",V.style.transform="translateX(0)",me&&(me.style.opacity="0",me.classList.remove("ready")),vt=!1,et&&window.setTimeout(()=>ut(B),110)};R.addEventListener("touchend",qt,{passive:!0}),R.addEventListener("touchcancel",qt,{passive:!0})}),e.querySelectorAll("[data-select-msg]").forEach(R=>{R.addEventListener("click",()=>{const B=R.dataset.selectMsg||null;X=X===B?null:B,G()}),R.addEventListener("dblclick",B=>{B.stopPropagation();const V=R.dataset.selectMsg;V&&ut(V)})}),e.querySelectorAll("[data-react-msg]").forEach(R=>{R.addEventListener("click",async B=>{B.stopPropagation();const V=R.dataset.reactMsg,me=R.dataset.reactEmoji;if(!(!V||!me)){X=null;try{const Fe=await Ph(V,me),Et=f.find(Qe=>Qe.id===V);Et&&(Et.reactions=Fe),G()}catch(Fe){de=Fe.message,G()}}})}),e.querySelectorAll("[data-reply-msg]").forEach(R=>{R.addEventListener("click",B=>{B.stopPropagation();const V=f.find(me=>me.id===R.dataset.replyMsg);V&&(C=null,H=V,X=null,G(),e.querySelector("#chat-input")?.focus())})}),e.querySelectorAll("[data-edit-msg]").forEach(R=>{R.addEventListener("click",B=>{B.stopPropagation();const V=f.find(me=>me.id===R.dataset.editMsg);V&&(H=null,C=V,Le=V.body,X=null,G(),e.querySelector("#chat-input")?.focus())})}),e.querySelectorAll("[data-pin-msg]").forEach(R=>{R.addEventListener("click",async B=>{B.stopPropagation();const V=Se(),me=R.dataset.pinMsg;if(!(!V||!me)){X=null;try{await Yi(V.room_id,me),await Ee(!0)}catch(Fe){de=Fe.message,G()}}})}),e.querySelectorAll("[data-copy-msg]").forEach(R=>{R.addEventListener("click",async B=>{B.stopPropagation();const V=f.find(me=>me.id===R.dataset.copyMsg);if(V?.body){try{await navigator.clipboard.writeText(V.body)}catch{}X=null,G()}})}),e.querySelectorAll("[data-del-msg]").forEach(R=>{R.addEventListener("click",B=>{B.stopPropagation();const V=f.find(me=>me.id===R.dataset.delMsg);V&&(X=null,J=V,G())})}),e.querySelector("#chat-delete-backdrop")?.addEventListener("click",R=>{R.target===e.querySelector("#chat-delete-backdrop")&&(J=null,G())}),e.querySelector("#chat-del-cancel-btn")?.addEventListener("click",()=>{J=null,G()}),e.querySelector("#chat-del-me-btn")?.addEventListener("click",async()=>{const R=J;if(R){J=null;try{await Nh(R.id),f=f.filter(B=>B.id!==R.id),G()}catch(B){de=B.message,G()}}}),e.querySelector("#chat-del-all-btn")?.addEventListener("click",async()=>{const R=J;if(R){J=null;try{await Mh(R.id),f=f.filter(B=>B.id!==R.id),G(),Ee(!0)}catch(B){de=B.message,G()}}}),e.querySelector("#chat-cancel-ctx")?.addEventListener("click",()=>{C&&(Le=""),H=null,C=null,G()}),e.querySelector("#chat-cancel-photo")?.addEventListener("click",()=>{dt(),G()});const rt=e.querySelector("#chat-photo-input");e.querySelector("#chat-attach-btn")?.addEventListener("click",()=>{rt?.click()}),rt?.addEventListener("change",()=>{const R=rt.files?.[0];if(R){if(!R.type.startsWith("image/")){de="Можно прикреплять только изображения (фото тетради, книги).",G();return}dt(),M=R,ee=URL.createObjectURL(R),de=null,G()}}),e.querySelectorAll("[data-open-photo]").forEach(R=>{R.addEventListener("click",B=>{B.stopPropagation(),te=R.dataset.openPhoto||null,G()})}),e.querySelector("#chat-lightbox")?.addEventListener("click",()=>{te=null,G()}),e.querySelector("#chat-lightbox-close")?.addEventListener("click",R=>{R.stopPropagation(),te=null,G()}),e.querySelector("#chat-tray-toggle")?.addEventListener("click",()=>{ae=!ae,G()}),e.querySelectorAll("[data-tray-tab]").forEach(R=>{R.addEventListener("click",()=>{pe=R.dataset.trayTab||"phrases",G()})}),e.querySelectorAll("[data-phrase-gender]").forEach(R=>{R.addEventListener("click",()=>{_e=R.dataset.phraseGender||"m",G()})}),e.querySelectorAll("[data-send-phrase]").forEach(R=>{R.addEventListener("click",()=>{const B=R.dataset.sendPhrase;B&&Re(B)})}),e.querySelectorAll("[data-insert-emoji]").forEach(R=>{R.addEventListener("click",()=>{const B=R.dataset.insertEmoji||"";Le+=B;const V=e.querySelector("#chat-input");V?(V.value=Le,V.focus()):G()})});const Me=e.querySelector("#chat-input");if(Me){const R=()=>{Me.style.height="auto",Me.style.height=`${Math.min(Me.scrollHeight,112)}px`};if(R(),Le.trim().length>0,Me.addEventListener("input",()=>{const B=Le.trim().length>0||!!M;Le=Me.value,R(),Le.trim().length>0&&se?.notifyTyping();const V=Le.trim().length>0||!!M;B!==V&&G()}),Me.addEventListener("keydown",B=>{B.key==="Enter"&&!B.shiftKey&&ye()&&(B.preventDefault(),Re())}),ne){Me.focus();try{Me.setSelectionRange(Ce,Ce)}catch{}}}e.querySelector("#chat-composer-form")?.addEventListener("submit",R=>{R.preventDefault(),Re()}),e.querySelector("#chat-mic-btn")?.addEventListener("click",async()=>{if(!(ce||N)){ct(),de=null;try{ue=await Gh({onTick:R=>{ve=R;const B=e.querySelector("#chat-rec-timer");B&&(B.textContent=`${$s(R)} / 4:00`)},onAutoLimitReached:R=>{Wt(R)}}),ce=!0,ae=!1,G()}catch(R){de=R.message||"Не удалось получить доступ к микрофону.",G()}}}),e.querySelector("#chat-rec-cancel")?.addEventListener("click",()=>{gs(),G()}),e.querySelector("#chat-rec-send")?.addEventListener("click",async()=>{if(!ue)return;const R=await ue.stop();await Wt(R)}),e.querySelectorAll("[data-voice-toggle]").forEach(R=>{R.addEventListener("click",B=>{B.stopPropagation();const V=f.find(me=>me.id===R.dataset.voiceToggle);V&&vs(V)})}),e.querySelectorAll("[data-voice-speed]").forEach(R=>{R.addEventListener("click",B=>{B.stopPropagation(),Ye=Ye===1?1.5:Ye===1.5?2:1,D&&(D.playbackRate=Ye),G()})}),e.querySelectorAll("[data-voice-seek]").forEach(R=>{R.addEventListener("click",B=>{B.stopPropagation();const V=R.dataset.voiceSeek;if(!V||Oe!==V||!D)return;const me=R.getBoundingClientRect(),Fe=Math.max(0,Math.min(1,(B.clientX-me.left)/me.width));Number.isFinite(D.duration)&&D.duration>0&&(D.currentTime=Fe*D.duration)})})},Ys=T=>{T.key==="Escape"&&(j?(j=!1,G()):Lt())};window.addEventListener("keydown",Ys);const Qs=fo(()=>{oe||(Ee(!0),P&&lt(P,!0,!1))});ga=()=>{oe=!0,gs(),ct(),dt(),ke(),Qs(),window.removeEventListener("keydown",Ys),window.visualViewport?.removeEventListener("resize",d),window.visualViewport?.removeEventListener("scroll",d),e.remove(),document.documentElement.style.overflow=i,document.body.style.overflow=n,document.body.style.position=o,document.body.style.inset=c,document.body.style.width=u,document.body.style.height=h,t&&(t.style.display=r),window.scrollTo(0,a)},G(),Ee(!1),Dh()}const tp=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],sp=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function Xa(s){const e=[...s];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function Ss(s){return/[\u0600-\u06FF]/.test(s)}function ap(s){const e=Y.prefs.lang,t={ar2ru:"ex_type_ar2ru",ru2ar:"ex_type_ru2ar",listen_pick:"ex_type_listen",build_sentence:"ex_type_build",fill_blank:"ex_type_fill",compose_sentence:"ex_type_compose",matching:"ex_type_match",grammar_choice:"ex_type_grammar",dialog_comprehension:"ex_type_dlg_comp",reading_comprehension:"ex_type_read_comp",translate_sentence:"ex_type_translate",writing_prompt:"ex_type_writing",pronunciation_repeat:"ex_type_pron"};return t[s]?I(e,t[s]):s}class Fs{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;tilesPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,t){const a=t.exercises;if(!a.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(a[0],t.finalCheckMode);const r=()=>{if(this.index>=a.length){this.renderSummary(e,a.length,t,()=>{this.mount(e,t)});return}const i=a[this.index],n=Math.round(this.index/a.length*100),o=t.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${l(o?I(Y.prefs.lang,"ex_final_badge"):ap(i.type))}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} / ${a.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${n}%"></i></div>

          <h3 class="ex-prompt">${l(i.prompt_ru)}</h3>

          ${this.renderPromptStimulus(i,t)}
          ${this.renderInteractiveArea(i,t)}
          ${this.renderFeedbackAndActions(i,t,a.length)}
        </div>
      `,this.bindEvents(e,i,t,r),this.answered!==null&&window.requestAnimationFrame(()=>{e.querySelector("#ex-next")?.scrollIntoView({behavior:"smooth",block:"nearest"})})};r()}prepareQuestion(e,t){this.answered=null,this.lastExpected="",this.selectedOption=null,this.tilesPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const a=e.payload;if(e.type==="build_sentence"||e.type==="compose_sentence"){const r=a.target_tokens||[],i=a.distractors||[];this.tilesPool=Xa([...r,...i])}else if(e.type==="dictation"){const r=a.tiles||[];this.tilesPool=t?[]:Xa(r)}else if(e.type==="matching"){const r=a.pairs||[];this.matchRightPool=Xa(r.map(i=>i.right))}if(e.type==="listen_pick"||e.type==="dictation"){const r=String(a.tts_text||e.prompt_ar||"");(r||e.audio_url)&&window.setTimeout(()=>{ge.speakArabic(r,"m",e.audio_url)},220)}}renderPromptStimulus(e,t){const a=i=>I(Y.prefs.lang,i),r=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const i=String(r.tts_text||e.prompt_ar||"");return`
        <div class="listen-box">
          <button type="button" class="btn gold" data-play-stimulus="${l(i)}">
            ${Te} <span>${l(a("ex_play_audio"))}</span>
          </button>
        </div>
      `}if(e.type==="reading_comprehension"&&e.prompt_ar){const i=!t.finalCheckMode&&r.passage_ru?String(r.passage_ru):"";return`
        <div class="reading-passage">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="small muted" style="font-weight:700">${l(a("ex_reading_text"))}</span>
            ${e.audio_url?`<button type="button" class="btn outline sm" data-play-stimulus="${l(e.prompt_ar)}">${Te} <span>${l(a("ex_play_text"))}</span></button>`:""}
          </div>
          <div class="ar" style="font-size:24px">${l(we(e.prompt_ar,t.harakatMode))}</div>
          ${i?`<div class="small muted" style="margin-top:8px">${l(i)}</div>`:""}
        </div>
      `}if(e.prompt_ar){const i=!!e.audio_url||!e.prompt_ar.includes("___")&&!e.prompt_ar.includes("...");return`
        <div class="stimulus-ar">
          <span class="ar">${l(we(e.prompt_ar,t.harakatMode))}</span>
          ${i?`<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${l(e.prompt_ar)}">
                   ${Te}
                 </button>`:""}
        </div>
      `}return""}renderInteractiveArea(e,t){const a=e.payload,r=this.answered!==null;if(Array.isArray(a.options)){const i=a.options,n=Number(a.correct??0);return`
        <div class="options-grid">
          ${i.map((o,c)=>{let u="opt-btn";this.selectedOption===c&&(u+=" selected"),r&&!t.finalCheckMode&&(c===n?u+=" correct":c===this.selectedOption&&(u+=" wrong"));const h=Ss(o)?`<span class="ar" style="font-size:22px">${l(we(o,t.harakatMode))}</span>`:l(o);return`<button type="button" class="${u}" data-opt="${c}" ${r?"disabled":""}>${h}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((i,n)=>`<button type="button" class="word-tile active" data-unpick="${n}" ${r?"disabled":""}>${l(we(this.tilesPool[i],t.harakatMode))}</button>`).join(""):`<span class="small muted" dir="ltr">${l(I(Y.prefs.lang,"ex_tap_order"))}</span>`}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((i,n)=>{const o=this.builtIndices.includes(n);return`<button type="button" class="word-tile ${o?"used":""}" data-pick-tile="${n}" ${o||r?"disabled":""}>${l(we(i,t.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const i=a.pairs||[],n=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${i.map((o,c)=>{const u=this.matchedPairs.has(c);return`
                  <button type="button" class="match-item ${this.matchLeftPick===c?"active":""} ${u?"matched":""}" data-match-left="${c}" ${r?"disabled":""}>
                    ${Ss(o.left)?`<span class="ar" style="font-size:21px">${l(o.left)}</span>`:l(o.left)}
                    ${u?`<span class="match-tag">#${c+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((o,c)=>{let u=null;for(const[h,d]of this.matchedPairs.entries())d===c&&(u=h+1);return`
                  <button type="button" class="match-item ${n.has(c)?"matched":""}" data-match-right="${c}" ${r?"disabled":""}>
                    ${u?`<span class="match-tag">#${u}</span>`:""}
                    ${Ss(o)?`<span class="ar" style="font-size:21px">${l(o)}</span>`:l(o)}
                  </button>
                `}).join("")}
          </div>
        </div>
      `}if(e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"){const i=!t.finalCheckMode&&Array.isArray(a.hint_words)?a.hint_words:[];return`
        <div class="writing-area">
          <textarea
            id="ar-input"
            class="ar ar-textarea"
            dir="rtl"
            rows="2"
            placeholder="اُكْتُبْ هُنا..."
            ${r?"disabled":""}
          >${l(this.textAnswer)}</textarea>

          ${e.type==="dictation"&&this.tilesPool.length?`<div class="small muted" style="margin-top:10px">Слоги для сборки слова:</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${this.tilesPool.map(n=>`<button type="button" class="word-tile" data-insert-syllable="${l(n)}" ${r?"disabled":""}><span class="ar">${l(n)}</span></button>`).join("")}
                 </div>`:""}

          ${i.length?`<div class="small muted" style="margin-top:10px">Опорные слова (нажмите для вставки):</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${i.map(n=>`<button type="button" class="word-tile" data-insert-word="${l(n.trim())}" ${r?"disabled":""}><span class="ar">${l(n.trim())}</span></button>`).join("")}
                 </div>`:""}

          <details id="ar-kbd-details" style="margin-top:10px" ${this.keyboardOpen?"open":""}>
            <summary class="small muted" style="cursor:pointer;user-select:none">${l(I(Y.prefs.lang,"ex_kbd"))}</summary>
            <div class="ar-kbd" dir="rtl">
              ${tp.map(n=>`<button type="button" class="kbd-key ar" data-kbd="${n}" ${r?"disabled":""}>${n}</button>`).join("")}
              ${sp.map(n=>`<button type="button" class="kbd-key ar" title="${l(n.title)}" data-kbd="${n.char}" ${r?"disabled":""}>${n.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${r?"disabled":""}>${l(I(Y.prefs.lang,"ex_space"))}</button>
              <button type="button" class="kbd-key" data-kbd="BACK" ${r?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" data-kbd="CLEAR" ${r?"disabled":""}>${l(I(Y.prefs.lang,"ex_clear"))}</button>
            </div>
          </details>
        </div>
      `}if(e.type==="pronunciation_repeat"){const i=String(a.target_ru||"");return`
        <div class="speak-box">
          ${i?`<p class="muted small" style="margin:0 0 12px">Транскрипция: <b>${l(i)}</b></p>`:""}
          <div class="row" style="justify-content:center">
            <button type="button" class="btn outline" id="rec-toggle">🎙 Записать свой голос</button>
          </div>
          ${this.recordedAudioUrl?`<div style="margin-top:12px"><audio controls src="${l(this.recordedAudioUrl)}" style="width:100%;max-width:340px"></audio></div>`:'<p class="small muted" style="margin:10px 0 0">Послушайте образец, повторите вслух 2–3 раза и нажмите «Проверить».</p>'}
        </div>
      `}return""}renderFeedbackAndActions(e,t,a){const r=n=>I(Y.prefs.lang,n),i=this.canSubmitCurrent(e);return this.answered===null?`
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-submit" style="width:100%" ${i?"":"disabled"}>
            ${l(t.finalCheckMode?r("ex_accept"):r("ex_check"))}
          </button>
        </div>
      `:t.finalCheckMode?`
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-next" style="width:100%">
            ${l(this.index+1<a?r("ex_next_q"):r("ex_finish"))}
          </button>
        </div>
      `:`
      <div class="feedback-box ${this.answered?"ok":"bad"}">
        <b>${l(this.answered?r("ex_ok"):r("ex_wrong"))}</b>
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">${l(r("ex_right_answer"))}: <b class="${Ss(this.lastExpected)?"ar":""}">${l(this.lastExpected)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${l(e.explanation)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${l(this.index+1<a?r("quiz_next"):r("ex_show_result"))}
        </button>
      </div>
    `}canSubmitCurrent(e){const t=e.payload;if(Array.isArray(t.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const a=t.pairs||[];return this.matchedPairs.size===a.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const t=e.payload;let a=!1,r="",i="";if(Array.isArray(t.options)){const n=t.options,o=Number(t.correct??0);r=this.selectedOption!==null?n[this.selectedOption]:"—",i=n[o]??"",a=this.selectedOption===o}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const n=(t.target_tokens||[]).join(" ");r=this.builtIndices.map(o=>this.tilesPool[o]).join(" "),i=n,a=Xt(r)===Xt(n)}else if(e.type==="matching"){const n=t.pairs||[];a=n.every((o,c)=>{const u=this.matchedPairs.get(c);return u!==void 0&&this.matchRightPool[u]===o.right}),r=a?"Все пары верны":"Допущена ошибка в сопоставлении пар",i=n.map(o=>`${o.left} → ${o.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const n=t.accepted||[];r=this.textAnswer.trim(),i=n[0]||"";const o=Xt(r);a=n.some(c=>Xt(c)===o)}else if(e.type==="writing_prompt"){const n=Number(t.min_words||2),o=t.required_any||[];r=this.textAnswer.trim(),i=String(t.sample_answer||"");const c=Xt(r),u=c.split(" ").filter(Boolean).length,h=o.length===0||o.some(d=>c.includes(Xt(d)));a=u>=n&&h}else e.type==="pronunciation_repeat"&&(a=!0);this.answered=a,this.lastExpected=i,a?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:r,expected:i,explanation:e.explanation})}bindEvents(e,t,a,r){e.querySelectorAll("[data-play-stimulus]").forEach(u=>{u.addEventListener("click",()=>{ge.speakArabic(u.dataset.playStimulus||"","m",t.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(u=>{u.addEventListener("click",()=>{this.selectedOption=Number(u.dataset.opt),r()})}),e.querySelectorAll("[data-pick-tile]").forEach(u=>{u.addEventListener("click",()=>{this.builtIndices.push(Number(u.dataset.pickTile)),r()})}),e.querySelectorAll("[data-unpick]").forEach(u=>{u.addEventListener("click",()=>{this.builtIndices.splice(Number(u.dataset.unpick),1),r()})}),e.querySelectorAll("[data-match-left]").forEach(u=>{u.addEventListener("click",()=>{const h=Number(u.dataset.matchLeft);this.matchedPairs.has(h)?this.matchedPairs.delete(h):this.matchLeftPick=h,r()})}),e.querySelectorAll("[data-match-right]").forEach(u=>{u.addEventListener("click",()=>{const h=Number(u.dataset.matchRight);if(this.matchLeftPick!==null){for(const[d,_]of this.matchedPairs.entries())_===h&&this.matchedPairs.delete(d);this.matchedPairs.set(this.matchLeftPick,h),this.matchLeftPick=null,r()}})});const i=e.querySelector("#ar-input"),n=e.querySelector("#ar-kbd-details");n&&n.addEventListener("toggle",()=>{this.keyboardOpen=n.open});const o=(u,h)=>{if(this.textAnswer=u,i){i.value=u;const _=h??u.length;i.focus();try{i.setSelectionRange(_,_)}catch{}}const d=e.querySelector("#ex-submit");d&&(d.disabled=!this.canSubmitCurrent(t))};i&&i.addEventListener("input",()=>{this.textAnswer=i.value;const u=e.querySelector("#ex-submit");u&&(u.disabled=!this.canSubmitCurrent(t))}),e.querySelectorAll("[data-insert-word]").forEach(u=>{u.addEventListener("mousedown",h=>h.preventDefault()),u.addEventListener("click",()=>{const h=(u.dataset.insertWord||"").trim();if(!h)return;const d=i?i.value:this.textAnswer,_=i?i.selectionStart??d.length:d.length,p=i?i.selectionEnd??d.length:d.length,m=d.slice(0,_),f=d.slice(p),y=m.length>0&&!/\s$/.test(m),v=f.length===0||!/^\s/.test(f),k=`${y?" ":""}${h}${v?" ":""}`,b=m+k+f;o(b,m.length+k.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(u=>{u.addEventListener("mousedown",h=>h.preventDefault()),u.addEventListener("click",()=>{const h=u.dataset.insertSyllable||"";if(!h)return;const d=i?i.value:this.textAnswer,_=i?i.selectionStart??d.length:d.length,p=i?i.selectionEnd??d.length:d.length,m=d.slice(0,_),f=d.slice(p),y=m+h+f;o(y,m.length+h.length)})}),e.querySelectorAll("[data-kbd]").forEach(u=>{u.addEventListener("mousedown",h=>h.preventDefault()),u.addEventListener("click",()=>{const h=u.dataset.kbd||"",d=i?i.value:this.textAnswer,_=i?i.selectionStart??d.length:d.length,p=i?i.selectionEnd??d.length:d.length;if(h==="CLEAR"){o("",0);return}if(h==="BACK"){if(_!==p){const v=d.slice(0,_)+d.slice(p);o(v,_)}else if(_>0){const v=Array.from(d.slice(0,_));v.pop();const k=v.join("");o(k+d.slice(p),k.length)}return}const m=d.slice(0,_),f=d.slice(p),y=m+h+f;o(y,m.length+h.length)})});const c=e.querySelector("#rec-toggle");c&&c.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{const u=await navigator.mediaDevices.getUserMedia({audio:!0}),h=new MediaRecorder(u),d=[];h.ondataavailable=_=>d.push(_.data),h.onstop=()=>{u.getTracks().forEach(p=>p.stop());const _=new Blob(d,{type:h.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(_),r()},this.mediaRecorder=h,h.start(),c.textContent="■ Остановить запись"}catch{c.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(t),a.finalCheckMode&&(this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],!0)),r()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],a.finalCheckMode),r(),window.requestAnimationFrame(()=>{e.scrollIntoView({behavior:"smooth",block:"nearest"})})})}renderSummary(e,t,a,r){const i=t>0?Math.round(this.correctCount/t*100):100,n=i>=90;a.onComplete&&a.onComplete(i,this.mistakes);const o=Y.prefs.lang,c=u=>I(o,u);e.innerHTML=`
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${n?"ok":"warn"}">
          ${l(a.finalCheckMode?c(n?"ex_golden_badge":"ex_check_done_badge"):c("ex_practice_done_badge"))}
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${i}%</div>
        <p class="muted" style="margin:0 0 16px">
          ${l(c("ex_correct_of").replace("{ok}",String(this.correctCount)).replace("{tot}",String(t)))}
          ${a.finalCheckMode&&!n?` ${l(c("ex_golden_hint"))}`:""}
        </p>
        <div class="row" style="justify-content:center">
          <button type="button" class="btn" id="ex-restart">${l(c("srs_train_again"))}</button>
        </div>
      </div>

      ${this.mistakes.length?`
        <h3 style="margin:22px 0 10px">${l(c("ex_mistakes_title").replace("{n}",String(this.mistakes.length)))}</h3>
        <div class="list-stack">
          ${this.mistakes.map(u=>`
            <div class="card">
              <div style="font-weight:700;margin-bottom:6px">${l(u.prompt)}</div>
              <div class="small muted">${l(c("ex_your_answer"))}: <span style="color:var(--danger)">${l(u.yours)}</span></div>
              <div class="small">${l(c("ex_correct_answer"))}: <b class="${Ss(u.expected)?"ar":""}">${l(u.expected)}</b></div>
              ${u.explanation?`<div class="small muted" style="margin-top:6px">${l(u.explanation)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",r)}}const an='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',rn='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',nn='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',on='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',ln='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',rp='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',vo='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',bo='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',ip='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',np='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',op='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',lp='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',cp='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',Ke='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',vr='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function cn(s){const e=Y.prefs.lang;return s==="placement"?I(e,"ex_scope_placement"):s==="chapter"?I(e,"ex_scope_chapter"):s==="module"?I(e,"ex_scope_module"):s==="level"?I(e,"ex_scope_level"):I(e,"ex_scope_custom")}async function dn(s){const[e,t,a,r,i]=await Promise.all([w.from("exams").select("*").order("created_at",{ascending:!0}),w.from("levels").select("*").order("number"),w.from("modules").select("id, level_id, status"),w.from("chapters").select("id, module_id, status"),s?w.from("exam_attempts").select("*").eq("student_id",s).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(e.error)throw e.error;const n=(t.data??[]).filter(m=>m.status==="published"),o=new Set(n.map(m=>m.id)),c=new Set((a.data??[]).filter(m=>m.status==="published"&&o.has(m.level_id)).map(m=>m.id)),u=new Set((r.data??[]).filter(m=>m.status==="published"&&c.has(m.module_id)).map(m=>m.id)),h=(e.data??[]).filter(m=>m.status==="published"&&(m.level_id===null||o.has(m.level_id))&&(m.module_id===null||c.has(m.module_id))&&(m.chapter_id===null||u.has(m.chapter_id))),d=Y.prefs.lang;let _=h,p=n;if(d!=="ru"&&(h.length>0||n.length>0)){const m=[...h.map(y=>y.id),...n.map(y=>String(y.id))],{data:f}=await w.from("translations").select("entity_type, entity_id, field, text").eq("lang",d).eq("status","published").in("entity_type",["exam","level"]).in("entity_id",m);if(f?.length){const y=new Map;for(const v of f)v.text&&y.set(`${v.entity_type}:${v.entity_id}:${v.field}`,v.text);_=h.map(v=>({...v,title:y.get(`exam:${v.id}:title`)??v.title})),p=n.map(v=>({...v,title:y.get(`level:${v.id}:title`)??v.title}))}}return{exams:_,attempts:i.data??[],levels:p}}async function dp(s){const{data:e,error:t}=await w.rpc("get_exam_questions",{p_exam_id:s});if(t)throw t;const a=e??[],r=Y.prefs.lang;if(r==="ru"||!a.length)return a;const{data:i}=await w.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",r).eq("status","published").in("entity_id",a.map(o=>String(o.id)));if(!i?.length)return a;const n=new Map;for(const o of i)o.text&&n.set(`${o.entity_id}:${o.field}`,o.text);return a.map(o=>({...o,prompt_ru:n.get(`${o.id}:prompt_ru`)??n.get(`${o.id}:text`)??o.prompt_ru,explanation:n.get(`${o.id}:explanation`)??o.explanation,payload:Er(o.payload,n.get(`${o.id}:payload_json`))}))}async function un(s){const{data:e,error:t}=await w.rpc("submit_exam_attempt",{p_exam_id:s.examId,p_score_pct:s.scorePct,p_answers:s.mistakes,p_breakdown:s.breakdown,p_recommended_level_num:s.recommendedLevelNumber??null});if(t)throw t;return e}async function up(s){const{error:e}=await w.rpc("apply_placement_level",{p_level_number:s});if(e)throw e}async function hp(s){const{data:e,error:t}=await w.from("exams").insert({scope:s.scope,title:s.title,level_id:s.level_id,module_id:s.module_id,chapter_id:s.chapter_id,group_id:s.group_id??null,student_ids:s.student_ids&&s.student_ids.length>0?s.student_ids:null,config:{question_count:s.question_count},time_limit_min:s.time_limit_min,pass_pct:s.pass_pct,status:s.status,created_by:s.created_by,show_results:!0}).select("id").single();if(t)throw t;return e?.id??null}async function pp(s){const{error:e}=await w.from("exams").delete().eq("id",s);if(e)throw e}async function _p(s,e,t){const{data:a,error:r}=await w.rpc("count_exam_pool_questions",{p_level_id:s,p_module_id:e,p_chapter_id:t});if(r)throw r;return Number(a??0)}function mp(s,e,t=!0){const a={t0:{label:"Уровень 0 · Письменность и чтение огласовок",correct:0,total:0},t1:{label:"Уровень 1 · Приветствие, именное предложение и род",correct:0,total:0},t2:{label:"Уровень 2 · Глагол настоящего времени, предлоги и идафа",correct:0,total:0},t35:{label:"Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста",correct:0,total:0}};let r=0,i=0,n=0,o=0,c=0,u=0,h=0,d=0;for(const y of s){const v=Number(y.payload?.placement_tier??0),k=!e.has(y.prompt_ru);v===0?(i++,k&&r++,a.t0.total++,k&&a.t0.correct++):v===1?(o++,k&&n++,a.t1.total++,k&&a.t1.correct++):v===2?(u++,k&&c++,a.t2.total++,k&&a.t2.correct++):(d++,k&&h++,a.t35.total++,k&&a.t35.correct++)}let _=t?0:1,p=t?"Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.":"Рекомендуем начать с Уровня 1 (Начальный I), чтобы последовательно освоить приветствия, именное предложение, базовые диалоги и словарь.";(!t||i===0||r>=Math.ceil(i*.75))&&(t&&i>0&&(_=1,p="Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I)."),o>0&&n>=Math.ceil(o*.75)&&(_=2,p="Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).",u>0&&c>=Math.ceil(u*.66)&&(_=3,p="Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).",d>0&&h>=3&&(_=h===d?5:4,p=_===5?"Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).":"Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II)."))));const f=t&&i>0?[a.t0,a.t1,a.t2,a.t35]:[a.t1,a.t2,a.t35];return{recommendedLevelNumber:_,tierScores:f,summaryText:p}}class fp{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,t){this.stopTimer();const a=r=>I(Y.prefs.lang,r);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${l(a("ex_loading"))}</p></div>`;try{let{exams:r,attempts:i,levels:n}=await dn(t.studentId);const o=t.profile?.role==="admin"||t.profile?.role==="teacher";let c=[];if(o&&t.studentId)try{c=(await ho(t.studentId,t.profile?.role==="admin")).filter(m=>!m.archived_at)}catch{c=[]}const u=async()=>{await t.onProfileUpdated();const p=await dn(t.studentId);r=p.exams,i=p.attempts,n=p.levels,_()},h=async p=>{const m=t.progression?.isExamUnlocked(p)??{unlocked:!0,reason:null};if(!m.unlocked){this.flash=m.reason||a("ex_card_locked_btn"),_();return}t.onClearFocusExam?.(),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${l(a("ex_preparing"))}</p></div>`;try{const f=await dp(p.id);if(!f.length){this.flash=a("ex_no_questions"),_();return}this.activeExam=p,this.activeQuestions=f,this.remainingSec=p.time_limit_min*60,d()}catch(f){this.flash=`${a("ex_start_err")}: ${f.message}`,_()}},d=()=>{const p=this.activeExam;if(!p)return;this.stopTimer();const m=x=>{const E=Math.floor(Math.max(0,x)/60),A=Math.max(0,x)%60;return`${String(E).padStart(2,"0")}:${String(A).padStart(2,"0")}`},f=n.some(x=>x.number===0),y=f?p.title:p.title.replace(/Уровни\s*0[–-]5/gi,"Уровни 1–5");e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">${l(a("ex_abort"))}</button>
            <div class="row" style="gap:10px">
              <span class="badge">${l(cn(p.scope))}</span>
              ${p.scope!=="placement"?`<span class="badge warn">${l(a("ex_pass_pct"))}: ${p.pass_pct}%</span>`:`<span class="badge ok">${l(a("ex_placement_badge"))} (${f?"0":"1"}–5)</span>`}
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${m(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${l(y)}</h2>
            <p class="small muted" style="margin:0">
              ${l(a("ex_active_hint").replace("{n}",String(this.activeQuestions.length)))}
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),ge.stop(),this.activeExam=null,_()});let v=!1;const k=async(x,E)=>{if(v)return;v=!0,this.stopTimer();const A=e.querySelector("#exam-runner-slot");if(!A)return;if(p.scope==="placement"){try{localStorage.setItem("ar_placement_done","1")}catch{}const O=new Set(E.map(S=>S.prompt)),re=n.some(S=>S.number===0),j=mp(this.activeQuestions,O,re),$=n.find(S=>S.number===j.recommendedLevelNumber);if(t.studentId)try{await un({examId:p.id,scorePct:x,mistakes:E.map(S=>({prompt:S.prompt,yours:S.yours,expected:S.expected})),breakdown:{tiers:j.tierScores},recommendedLevelNumber:j.recommendedLevelNumber}),await t.onProfileUpdated()}catch{}const U=document.createElement("div");U.className="card",U.style.marginBottom="16px",U.style.borderColor="var(--brand)",U.innerHTML=`
              <span class="badge ok">${l(a("ex_diag_result"))}</span>
              <h2 style="margin:8px 0 6px">
                ${l(a("ex_diag_rec_start"))}: ${l($?$.title:`L${j.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${l(j.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${j.tierScores.map(S=>{const N=S.total>0?Math.round(S.correct/S.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${l(S.label)}</span>
                          <b>${S.correct} ${l(a("ex_diag_of"))} ${S.total} (${N}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${N}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${t.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ${l(a("ex_diag_apply").replace("{lv}",$?$.title:`L${j.recommendedLevelNumber}`))}
                       </button>`:`<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ${l(a("ex_diag_guest_apply").replace("{lv}",$?$.title:`L${j.recommendedLevelNumber}`))}
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         ${l(a("ex_diag_signin"))}
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">${l(a("ex_back_hub"))}</button>
              </div>
            `,A.prepend(U),U.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{Hi(j.recommendedLevelNumber),await up(j.recommendedLevelNumber),this.activeExam=null;const S=$?$.title:`L${j.recommendedLevelNumber}`;if(await t.onProfileUpdated(),t.onPlacementApplied){t.onPlacementApplied($?.id??null,S);return}this.flash=`${a("ex_diag_applied")}: ${S}!`,await u()}),U.querySelector("#exam-guest-apply-level")?.addEventListener("click",async()=>{Hi(j.recommendedLevelNumber),this.activeExam=null;const S=$?$.title:`L${j.recommendedLevelNumber}`;if(t.onPlacementApplied){t.onPlacementApplied($?.id??null,S);return}this.flash=`${a("ex_diag_guest_applied")}: ${S}!`,await u()}),U.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,t.onRequireSignIn()}),U.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,u()});return}const L=x>=p.pass_pct;L&&Nu(p.id);let P=null;if(t.studentId)try{P=await un({examId:p.id,scorePct:x,mistakes:E.map(O=>({prompt:O.prompt,yours:O.yours,expected:O.expected})),breakdown:{total:this.activeQuestions.length,mistakes:E.length}})}catch{}L&&await t.onProfileUpdated();const q=document.createElement("div");q.className="card",q.style.marginBottom="16px",q.style.borderColor=L?"var(--ok)":"var(--danger)",q.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${L?"ok":"danger-badge"}">
                ${l(a(L?"ex_passed_banner":"ex_failed_banner").replace("{pct}",String(p.pass_pct)))}
              </span>
              ${P?`<span class="small muted">${l(a("ex_attempt_saved").replace("{n}",String(P.attempt_no)))}</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${l(a(L?"ex_passed_desc":"ex_failed_desc"))}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">${l(a("ex_return_list"))}</button>
          `,A.prepend(q),q.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,u()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const x=e.querySelector("#exam-timer-badge");x&&(x.textContent=`⏱ ${m(this.remainingSec)}`,this.remainingSec<=60&&(x.classList.remove("ok"),x.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),k(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}]))},1e3);const b=e.querySelector("#exam-runner-slot");b&&new Fs().mount(b,{exercises:this.activeQuestions,harakatMode:t.harakatMode,finalCheckMode:!0,onComplete:k})},_=()=>{const p=n.some(M=>M.number===0),m=n[0]?.number??(p?0:1),f=r.filter(M=>M.scope!=="placement"),y=this.scopeFilter==="all"?f:f.filter(M=>M.scope===this.scopeFilter),v=t.profile?.role==="admin"||t.profile?.role==="teacher",k=[...n].sort((M,ee)=>M.number-ee.number),b=new Map(k.map(M=>[M.id,M.number])),x=[...t.overview?.modules??[]].filter(M=>M.status==="published").sort((M,ee)=>{const te=b.get(M.level_id)??99,J=b.get(ee.level_id)??99;return te!==J?te-J:(M.sort??M.number)-(ee.sort??ee.number)}),E=new Map(x.map(M=>[M.id,M])),A=[...t.overview?.chapters??[]].filter(M=>M.status==="published").sort((M,ee)=>{const te=E.get(M.module_id),J=E.get(ee.module_id),ue=te?b.get(te.level_id)??99:99,ce=J?b.get(J.level_id)??99:99;if(ue!==ce)return ue-ce;const ve=te?te.sort??te.number:99,D=J?J.sort??J.number:99;return ve!==D?ve-D:(M.sort??M.number)-(ee.sort??ee.number)}),L=M=>['<option value="">Все модули</option>',...(M?x.filter(te=>te.level_id===M):x).map(te=>{const J=b.get(te.level_id),ue=!M&&J!==void 0?`L${J} · `:"";return`<option value="${te.id}">${l(ue+te.title)}</option>`})].join(""),P=(M,ee)=>['<option value="">Все главы выбранного уровня/модуля</option>',...A.filter(J=>{const ue=E.get(J.module_id);return!(ee&&J.module_id!==ee||M&&ue?.level_id!==M)}).map(J=>{const ue=E.get(J.module_id),ce=ue?b.get(ue.level_id):void 0,ve=!M&&ce!==void 0?`L${ce} · `:"";return`<option value="${J.id}">${l(ve+J.title)}</option>`})].join(""),q=t.focusExamId?f.find(M=>M.id===t.focusExamId):void 0,O=q?t.progression?.isExamUnlocked(q)??{unlocked:!0,reason:null}:null;e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${l(this.flash)}</b></div>`:""}

          ${q&&O?.unlocked?`
            <div class="card" style="margin-bottom:16px;border-color:var(--gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
              <div>
                <span class="badge ok">${l(a("ex_ready_badge"))}</span>
                <h3 style="margin:6px 0 2px">${l(q.title)}</h3>
                <div class="small muted">${l(a("ex_ready_desc").replace("{min}",String(q.time_limit_min)).replace("{pct}",String(q.pass_pct)))}</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${l(q.id)}">${l(a("ex_start_now"))}</button>
            </div>
          `:""}

          <!-- Фильтры экзаменов + конструктор для преподавателя/админа (Часть 8 ТЗ) -->
          <div class="row" style="justify-content:space-between;margin-bottom:14px">
            <div class="row" style="gap:6px">
              <button type="button" class="seg-btn ${this.scopeFilter==="all"?"active":""}" data-ex-filter="all">
                ${l(a("ex_filter_all"))} (${f.length})
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="chapter"?"active":""}" data-ex-filter="chapter">
                ${l(a("ex_filter_chapter"))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="module"?"active":""}" data-ex-filter="module">
                ${l(a("ex_filter_module"))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="level"?"active":""}" data-ex-filter="level">
                ${l(a("ex_filter_level"))}
              </button>
              <button type="button" class="seg-btn ${this.scopeFilter==="group_custom"?"active":""}" data-ex-filter="group_custom">
                ${l(a("ex_filter_custom"))}
              </button>
            </div>
          </div>

          ${v?`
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
                      ${k.map(M=>`<option value="${M.id}">${l(M.title)}</option>`).join("")}
                    </select>
                  </div>
                </div>
                <div class="grid" style="margin-top:0">
                  <div class="field">
                    <label class="small">Привязка к модулю (необязательно)</label>
                    <select name="module_id" id="ex-create-module" class="admin-select">
                      ${L(null)}
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к главе (необязательно)</label>
                    <select name="chapter_id" id="ex-create-chapter" class="admin-select">
                      ${P(null,null)}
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
                      ${c.map(M=>`<option value="${M.id}">${l(M.name)}</option>`).join("")}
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
            ${y.map(M=>{const ee=i.filter(ve=>ve.exam_id===M.id),te=ee.reduce((ve,D)=>Math.max(ve,D.score_pct??0),0),J=ee.some(ve=>ve.passed)||!!t.progression?.passedExamIds.has(M.id),ue=M.config?.question_count??10,ce=t.progression?.isExamUnlocked(M)??{unlocked:!0,reason:null};return`
                  <article class="card ${ce.unlocked?"":"is-locked"}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${l(cn(M.scope))}</span>
                        <div class="row" style="gap:6px">
                          ${ce.unlocked?J?`<span class="badge ok">${l(a("ex_passed_badge"))}${te>0?` · ${te}%`:""}</span>`:ee.length>0?`<span class="badge warn">${l(a("ex_best_badge"))}: ${te}%</span>`:"":`<span class="badge lock-badge">${Ke} <span>${l(a("home_in_order"))}</span></span>`}
                          ${v&&M.scope==="group_custom"?`<button type="button" class="btn outline sm" style="padding:2px 8px" title="Удалить авторский экзамен" data-del-exam="${l(M.id)}" data-del-exam-title="${l(M.title)}">🗑</button>`:""}
                        </div>
                      </div>
                      <h3 style="margin:10px 0 6px">${l(M.title)}</h3>
                      ${v&&M.group_id?`<div class="small muted" style="margin:0 0 6px">👥 ${l(c.find(ve=>ve.id===M.group_id)?.name||"Учебная группа")}${M.student_ids&&M.student_ids.length>0?` · лично для ${M.student_ids.length} уч.`:" · вся группа"}</div>`:""}
                      <p class="small muted" style="margin:0 0 12px">
                        ${l(a("ex_card_meta").replace("{q}",String(ue)).replace("{m}",String(M.time_limit_min)).replace("{p}",String(M.pass_pct)))}
                      </p>
                      ${!ce.unlocked&&ce.reason?`<div class="gate-lock-note" style="margin:0 0 12px">${Ke} <span>${l(ce.reason)}</span></div>`:""}
                    </div>
                    <button
                      type="button"
                      class="btn ${ce.unlocked?J?"outline":"":"outline"} sm"
                      data-start-exam="${l(M.id)}"
                      ${ce.unlocked?"":"disabled"}
                    >
                      ${l(ce.unlocked?ee.length>0||J?a("ex_card_retake_btn"):a("ex_card_start_btn"):a("ex_card_locked_btn"))}
                    </button>
                  </article>
                `}).join("")}
          </div>

          <!-- История попыток экзаменов ученика -->
          <section class="card" style="margin-top:22px">
            <h3 style="margin:0 0 10px">${l(a("ex_history_title"))} (${i.length})</h3>
            ${t.studentId?i.length===0?`<p class="small muted" style="margin:0">${l(a("ex_history_empty"))}</p>`:`
              <div class="table-wrap">
                <table class="gram-table">
                  <thead>
                    <tr>
                      <th>${l(a("ex_col_exam"))}</th>
                      <th>${l(a("ex_col_try"))}</th>
                      <th>${l(a("ex_col_res"))}</th>
                      <th>${l(a("ex_col_status"))}</th>
                      <th>${l(a("ex_col_date"))}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${i.map(M=>{const ee=r.find(ue=>ue.id===M.exam_id),te=M.recommended_level_id?n.find(ue=>ue.id===M.recommended_level_id):void 0,J=M.finished_at?new Date(M.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${l(ee?.title||a("ex_default_name"))}</b></td>
                            <td>#${M.attempt_no}</td>
                            <td><b>${M.score_pct??0}%</b></td>
                            <td>
                              ${ee?.scope==="placement"?`<span class="badge ok">${l(a("ex_rec_badge"))}: ${l(te?.code||`L${m}`)}</span>`:M.passed?`<span class="badge ok">${l(a("ex_status_passed"))}</span>`:`<span class="badge danger-badge">${l(a("ex_status_failed"))}</span>`}
                            </td>
                            <td class="small muted">${l(J)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:`<p class="small muted" style="margin:0">${l(a("auth_desc_signin"))}</p>`}
          </section>
        `,e.querySelectorAll("[data-ex-filter]").forEach(M=>{M.addEventListener("click",()=>{this.scopeFilter=M.dataset.exFilter||"all",_()})}),e.querySelectorAll("[data-start-exam]").forEach(M=>{M.addEventListener("click",()=>{const ee=r.find(te=>te.id===M.dataset.startExam);ee&&h(ee)})});const re=e.querySelector("#ex-create-level"),j=e.querySelector("#ex-create-module"),$=e.querySelector("#ex-create-chapter"),U=e.querySelector("#ex-create-qcount"),S=e.querySelector("#ex-pool-hint"),N=async()=>{if(!S||!U)return;const M=Number(re?.value||0)||null,ee=Number(j?.value||0)||null,te=Number($?.value||0)||null;S.textContent="Подсчёт доступных вопросов…";try{const J=await _p(M,ee,te),ue=Math.max(3,Math.min(100,J));U.max=String(ue),J>0&&Number(U.value)>ue&&(U.value=String(ue)),J===0?S.innerHTML='<span style="color:var(--danger)">В выбранной области пока нет опубликованных вопросов.</span>':J>=100?S.innerHTML=`Доступно вопросов: <b style="color:var(--ok)">${J}</b> (можно задать до 100)`:S.innerHTML=`Доступно вопросов: <b style="color:var(--brand)">${J}</b> (максимум здесь: ${J})`}catch{S.textContent="Можно задать от 3 до 100 вопросов."}};v&&N(),re?.addEventListener("change",()=>{const M=Number(re.value)||null;j&&(j.innerHTML=L(M)),$&&($.innerHTML=P(M,null)),N()}),j?.addEventListener("change",()=>{const M=Number(re?.value||0)||null,ee=Number(j.value)||null;$&&($.innerHTML=P(M,ee)),N()}),$?.addEventListener("change",()=>{N()});const X=e.querySelector("#ex-create-group"),H=e.querySelector("#ex-create-students-wrap"),C=e.querySelector("#ex-create-students-list"),ae=e.querySelector("#ex-students-summary"),pe=new Set,_e=()=>{ae&&(pe.size===0?(ae.textContent="Вся группа (или отметьте конкретных 1, 2, 3… учеников)",ae.style.color="var(--ink)"):(ae.textContent=`✓ Назначено лично выбранным ученикам: ${pe.size} чел.`,ae.style.color="var(--brand)"))};X?.addEventListener("change",async()=>{const M=X.value;if(pe.clear(),_e(),!M){H&&(H.style.display="none"),C&&(C.innerHTML="");return}H&&(H.style.display=""),C&&(C.innerHTML='<span class="small muted">Загрузка списка учеников…</span>');try{const ee=await _r(M);if(!C)return;if(!ee.length){C.innerHTML='<span class="small muted">В этой группе пока нет учеников.</span>';return}C.innerHTML=ee.map(te=>`
                  <label class="row small" style="gap:8px;cursor:pointer">
                    <input type="checkbox" class="ex-student-cb" value="${l(te.student_id)}" style="width:16px;height:16px;accent-color:var(--brand)" />
                    <span><b>${l(te.full_name||"Ученик")}</b> <span class="muted">(${l(te.level_title||"L0")})</span></span>
                  </label>
                `).join(""),C.querySelectorAll(".ex-student-cb").forEach(te=>{te.addEventListener("change",()=>{te.checked?pe.add(te.value):pe.delete(te.value),_e()})})}catch(ee){C&&(C.innerHTML=`<span class="small" style="color:var(--danger)">Не удалось загрузить учеников: ${l(ee.message)}</span>`)}}),e.querySelector("#ex-students-clear")?.addEventListener("click",()=>{pe.clear(),C?.querySelectorAll(".ex-student-cb").forEach(M=>{M.checked=!1}),_e()}),e.querySelector("#ex-students-all")?.addEventListener("click",()=>{C?.querySelectorAll(".ex-student-cb").forEach(M=>{M.checked=!0,pe.add(M.value)}),_e()}),e.querySelectorAll("[data-del-exam]").forEach(M=>{M.addEventListener("click",async()=>{const ee=M.dataset.delExam||"",te=M.dataset.delExamTitle||"экзамен";if(ee&&window.confirm(`Удалить авторский экзамен «${te}»?`))try{await pp(ee),this.flash=`Экзамен «${te}» удалён.`,await u()}catch(J){this.flash=`Ошибка удаления экзамена: ${J.message}`,_()}})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async M=>{M.preventDefault();const ee=new FormData(M.currentTarget);try{const te=ee.get("chapter_id")?Number(ee.get("chapter_id")):null;let J=ee.get("module_id")?Number(ee.get("module_id")):null,ue=ee.get("level_id")?Number(ee.get("level_id")):null;if(te&&t.overview){const Ae=t.overview.chapters.find(Pe=>Pe.id===te);Ae&&(J=Ae.module_id)}if(J&&!ue&&t.overview){const Ae=t.overview.modules.find(Pe=>Pe.id===J);Ae&&(ue=Ae.level_id)}const ce=String(ee.get("title")||"").trim(),ve=String(ee.get("group_id")||"").trim()||null,D=ve&&pe.size>0?[...pe]:null,Oe=ee.get("notify_students")!==null;if(await hp({scope:String(ee.get("scope")||"group_custom"),title:ce,level_id:ue,module_id:J,chapter_id:te,group_id:ve,student_ids:D,question_count:Number(ee.get("question_count")||10),time_limit_min:Number(ee.get("time_limit_min")||15),pass_pct:Number(ee.get("pass_pct")||80),status:"published",created_by:t.studentId}),ve&&Oe)try{if(D&&D.length>0)for(const Ae of D)await mr({title:`Назначен экзамен: ${ce}`,body:`Преподаватель назначил вам экзамен «${ce}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"student",audienceRef:Ae});else await mr({title:`Новый экзамен: ${ce}`,body:`Преподаватель открыл экзамен «${ce}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"group",audienceRef:ve})}catch{}this.flash=D&&D.length>0?`✓ Экзамен назначен лично выбранным ученикам (${D.length} чел.)!`:ve?"✓ Экзамен опубликован для выбранной группы!":"✓ Новый экзамен создан и опубликован!",await u()}catch(te){this.flash=`Ошибка создания экзамена: ${te.message}`,_()}})};if(t.autoStartPlacement){t.onClearAutoStartPlacement?.();const p=r.find(m=>m.scope==="placement"&&m.status==="published");if(p){await h(p);return}}_()}catch(r){e.innerHTML=`<div class="card"><p style="color:var(--danger)">${l(a("ex_load_err"))}: ${l(r.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const hn={ru:{title:"Рейтинг группы",week:"Неделя",today:"Сегодня",all:"Всё время",words:"выучено слов",you:"Вы",showAll:"Показать всю группу",showTop:"Свернуть до Топ-5",weekNote:"Очки с понедельника. Каждую неделю рейтинг начинается заново.",todayNote:"Очки, набранные учениками группы за сегодняшний день.",allNote:"Общий рейтинг группы за всё время обучения.",empty:"В группе пока нет участников.",loading:"Загрузка рейтинга…"},tt:{title:"Төркем рейтингы",week:"Атна",today:"Бүген",all:"Бөтен вакыт",words:"өйрәнелгән сүз",you:"Сез",showAll:"Бөтен төркемне күрсәтү",showTop:"Топ-5 кә калдыру",weekNote:"Очколар дүшәмбедән санала. Һәр атна саен рейтинг яңадан башлана.",todayNote:"Төркем укучылары бүген җыйган очколар.",allNote:"Бөтен уку дәверендәге гомуми төркем рейтингы.",empty:"Төркемдә әлегә катнашучылар юк.",loading:"Рейтинг йөкләнә…"},uz:{title:"Guruh reytingi",week:"Hafta",today:"Bugun",all:"Barcha vaqt",words:"oʻrganilgan soʻz",you:"Siz",showAll:"Butun guruhni koʻrsatish",showTop:"Top-5 ga yigʻish",weekNote:"Ballar dushanbadan hisoblanadi. Har hafta reyting qaytadan boshlanadi.",todayNote:"Guruh oʻquvchilari bugun toʻplagan ballar.",allNote:"Barcha oʻqish davridagi umumiy guruh reytingi.",empty:"Guruhda hozircha ishtirokchilar yoʻq.",loading:"Reyting yuklanmoqda…"},"uz-Cyrl":{title:"Гуруҳ рейтинги",week:"Ҳафта",today:"Бугун",all:"Барча вақт",words:"ўрганилган сўз",you:"Сиз",showAll:"Бутун гуруҳни кўрсатиш",showTop:"Топ-5 га йиғиш",weekNote:"Баллар душанбадан ҳисобланади. Ҳар ҳафта рейтинг қайтадан бошланади.",todayNote:"Гуруҳ ўқувчилари бугун тўплаган баллар.",allNote:"Барча ўқиш давридаги умумий гуруҳ рейтинги.",empty:"Гуруҳда ҳозирча иштирокчилар йўқ.",loading:"Рейтинг юкланмоқда…"},tg:{title:"Рейтинги гурӯҳ",week:"Ҳафта",today:"Имрӯз",all:"Ҳама вақт",words:"калимаи омӯхташуда",you:"Шумо",showAll:"Нишон додани тамоми гурӯҳ",showTop:"Ҷамъ кардан то Топ-5",weekNote:"Имтиёзҳо аз рӯзи душанбе ҳисоб мешаванд. Ҳар ҳафта рейтинг аз нав оғоз мешавад.",todayNote:"Имтиёзҳое, ки шогирдони гурӯҳ имрӯз ба даст овардаанд.",allNote:"Рейтинги умумии гурӯҳ барои тамоми давраи омӯзиш.",empty:"Дар гурӯҳ ҳанӯз иштирокчиён нестанд.",loading:"Боркунии рейтинг…"}};function gp(s){return s===1?"🥇":s===2?"🥈":s===3?"🥉":String(s)}async function vp(s,e){if(!e){s.innerHTML="";return}const{data:t,error:a}=await w.from("group_members").select("group_id, groups(id, name, archived_at)").eq("student_id",e);if(a||!t?.length){s.innerHTML="";return}const r=[];for(const p of t)p.groups&&!p.groups.archived_at&&r.push({id:p.groups.id,name:p.groups.name});if(!r.length){s.innerHTML="";return}let i=r[0].id,n="week",o=!1,c=[],u=!0;const h=async()=>{u=!0,_();const{data:p,error:m}=await w.rpc("get_group_leaderboard",{p_group_id:i,p_period:n});u=!1,c=!m&&Array.isArray(p)?p:[],_()},d=(p,m,f)=>{const y=f?"border-color:var(--gold);background:rgba(228,173,59,.14)":"border-color:var(--border);background:var(--bg)",v=p.is_me?`${p.full_name} (${m.you})`:p.full_name;return`
      <div class="row" style="justify-content:space-between;padding:10px 14px;border-radius:14px;border:1px solid;${y}">
        <div class="row" style="gap:12px;min-width:0">
          <div style="min-width:26px;text-align:center;font-weight:800;font-size:${p.rank<=3?"18px":"15px"}">
            ${gp(p.rank)}
          </div>
          <div style="min-width:0">
            <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${l(v)}</div>
            <div class="small muted">${l(m.words)}: ${p.words_learned}</div>
          </div>
        </div>
        <div style="font-weight:800;font-size:17px;color:${f?"var(--gold)":"var(--brand)"};flex-shrink:0">
          ${p.xp}
        </div>
      </div>
    `},_=()=>{const p=hn[Y.prefs.lang]||hn.ru,m=r.find(b=>b.id===i)??r[0],f=o?c:c.slice(0,5),y=c.find(b=>b.is_me),v=!o&&y&&!f.some(b=>b.is_me),k=n==="week"?p.weekNote:n==="today"?p.todayNote:p.allNote;s.innerHTML=`
      <section class="card" style="margin-top:16px;margin-bottom:16px">
        <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <h3 style="margin:0;font-size:19px">🏆 ${l(p.title)} «${l(m.name)}»</h3>
          ${r.length>1?`<select id="lb-group-select" class="admin-select" style="width:auto;padding:4px 10px;font-size:13px">
                   ${r.map(b=>`<option value="${b.id}" ${b.id===i?"selected":""}>${l(b.name)}</option>`).join("")}
                 </select>`:""}
        </div>

        <div class="row" style="gap:6px;margin-bottom:12px;flex-wrap:wrap">
          <button type="button" class="seg-btn ${n==="week"?"active":""}" data-lb-period="week">${l(p.week)}</button>
          <button type="button" class="seg-btn ${n==="today"?"active":""}" data-lb-period="today">${l(p.today)}</button>
          <button type="button" class="seg-btn ${n==="all"?"active":""}" data-lb-period="all">${l(p.all)}</button>
        </div>

        ${u?`<p class="small muted" style="margin:0">${l(p.loading)}</p>`:c.length===0?`<p class="small muted" style="margin:0">${l(p.empty)}</p>`:`
          <div class="list-stack" style="gap:8px">
            ${f.map(b=>d(b,p,b.is_me)).join("")}
            ${v&&y?`<div style="margin-top:4px">${d(y,p,!0)}</div>`:""}
          </div>
          ${c.length>5?`<button type="button" class="btn outline sm" id="lb-toggle-all" style="margin-top:10px;width:100%">
                   ${l(o?p.showTop:`${p.showAll} (${c.length})`)}
                 </button>`:""}
          <p class="small muted" style="margin:10px 0 0">${l(k)}</p>
        `}
      </section>
    `,s.querySelector("#lb-group-select")?.addEventListener("change",b=>{i=b.target.value||r[0].id,o=!1,h()}),s.querySelectorAll("[data-lb-period]").forEach(b=>{b.addEventListener("click",()=>{const x=b.dataset.lbPeriod||"week";x!==n&&(n=x,h())})}),s.querySelector("#lb-toggle-all")?.addEventListener("click",()=>{o=!o,_()})};await h()}const yo="ar_last_lesson_id",bp="ar_placement_done";function yp(s){try{localStorage.setItem(yo,String(s))}catch{}}function wp(){try{const s=localStorage.getItem(yo),e=s?Number(s):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function kp(s,e){const t=e.overview,a=t?.levels??[],r=t?.modules??[],i=t?.chapters??[],n=(t?.lessons??[]).filter(F=>F.status==="published"),o=new Set(n.map(F=>F.id)),c=e.profile,u=Oa(),h=new Set,d=new Set;for(const[F,se]of Object.entries(u)){const he=Number(F);o.has(he)&&(se.best_score>=Je&&h.add(he),se.golden&&d.add(he))}let _=0,p=0,m=!1;if(e.userId){const F=Lr(c?.tz||"Europe/Moscow");try{const[se,he,oe,ye]=await Promise.all([w.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),w.from("word_progress").select("stage, known").eq("student_id",e.userId),w.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),w.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",F).maybeSingle()]);for(const ke of se.data??[])o.has(ke.lesson_id)&&((ke.best_score>=Je||ke.completed_at)&&h.add(ke.lesson_id),ke.golden&&d.add(ke.lesson_id));_=(he.data??[]).filter(ke=>La(ke)).length,p=(oe.data??[]).filter(ke=>ke.passed&&ke.exams?.scope!=="placement").length,m=!!ye.data?.completed_at}catch{}}const f=e.progression??null,y=F=>!f||f.unlockedLessonIds.has(F),v=c?.current_level_id?a.find(F=>F.id===c.current_level_id):void 0,k=wp(),b=k&&y(k)?n.find(F=>F.id===k):void 0,x=(()=>{if(!b)return;const F=i.find(he=>he.id===b.chapter_id),se=F?r.find(he=>he.id===F.module_id):void 0;return se?a.find(he=>he.id===se.level_id):void 0})(),E=a.find(F=>r.some(se=>se.level_id===F.id)&&(!f||f.unlockedLevelIds.has(F.id))),A=a.find(F=>r.some(se=>se.level_id===F.id)),L=(v&&(!f||f.unlockedLevelIds.has(v.id))?v:void 0)??x??E??A??a[0]??null,P=L?r.filter(F=>F.level_id===L.id):[],q=P.flatMap(F=>i.filter(se=>se.module_id===F.id).flatMap(se=>n.filter(he=>he.chapter_id===se.id))),O=q.filter(F=>h.has(F.id)).length,re=Math.max(1,q.length),j=q.length>0?Math.min(100,Math.round(O/re*100)):0,$=q.filter(F=>y(F.id)),U=n.filter(F=>y(F.id));let S;if(b&&!h.has(b.id))S=b;else if(b&&h.has(b.id)){const F=$.findIndex(se=>se.id===b.id);F>=0&&(S=$.slice(F+1).find(se=>!h.has(se.id))||$.find(se=>!h.has(se.id)))}S||(S=$.find(F=>!h.has(F.id))||U.find(F=>!h.has(F.id))||b||$[$.length-1]||U[0]||n[0]);const N=(()=>{const F=q.length>0?q:n,se=F.filter(ye=>y(ye.id)&&!h.has(ye.id)),he=F.find(ye=>!y(ye.id)),oe=[...se.slice(0,3)];return he&&oe.length<3&&oe.push(he),oe.length>0?oe:$.slice(0,3)})(),X=(()=>{try{return localStorage.getItem(bp)==="1"}catch{return!1}})(),H=!c?.placement_completed_at&&!X&&c?.study_mode!=="group"&&h.size===0;let C="Следующий шаг",ae=S?S.title:"Выберите модуль для старта",pe="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",_e="Продолжить урок →",M=()=>{S?e.onOpenLesson(S):e.onOpenStudyAll()};const ee=P.flatMap(F=>i.filter(se=>se.module_id===F.id)),te=f?ee.find(F=>{const se=f.chapters.get(F.id);return!!(se&&se.unlocked&&!se.completed)}):void 0,J=te?f?.chapters.get(te.id):void 0,ue=f?P.find(F=>{const se=f.modules.get(F.id);return!!(se&&se.unlocked&&se.chaptersOk&&!se.completed)}):void 0,ce=ue?f?.modules.get(ue.id):void 0,ve=Y.prefs.lang,D=F=>I(ve,F);H&&h.size===0?(C=D("home_rec_start_badge"),ae=D("home_rec_start_title"),pe=D("home_rec_start_desc"),_e=D("home_rec_start_cta"),M=e.onOpenPlacement):ce?.moduleExamId&&e.onOpenExamId?(C="Рубеж модуля",ae=ce.moduleExamTitle||"Сдайте итоговый экзамен модуля",pe="Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.",_e="Сдать экзамен модуля →",M=()=>e.onOpenExamId?.(ce.moduleExamId)):te&&J&&J.lessonsOk&&!J.wordsOk?(C="Рубеж главы · Слова",ae=`Закрепите 70% слов: ${te.title}`,pe=`Все уроки главы сданы! В Практике освоено ${J.wordsPracticed} из ${J.wordsTotal} слов (нужно минимум ${J.wordsRequired}).`,_e="Закрепить слова главы →",M=()=>{if(e.onPracticeChapterWords){const F=J.unpracticedWordIds.length>0?J.unpracticedWordIds:J.wordIds;e.onPracticeChapterWords(te.title,F,J.wordIds)}else e.onOpenDailyNorm()}):J&&J.examReady&&!J.examPassed&&J.chapterExamId?(C="Рубеж главы · Экзамен",ae=J.chapterExamTitle||"Сдайте экзамен главы",pe="Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.",_e="Сдать экзамен главы →",M=()=>{e.onOpenExamId?e.onOpenExamId(J.chapterExamId):e.onOpenExams()}):e.userId&&!m?(C=D("home_rec_daily_badge"),ae=c?.daily_goal?D("home_rec_daily_title").replace("{n}",String(c.daily_goal)):D("home_rec_daily_setup"),pe=D("home_rec_daily_desc"),_e=D("home_rec_daily_cta"),M=e.onOpenDailyNorm):q.length>0&&O>=q.length&&(C="Аттестация уровня",ae="Все уроки текущего уровня пройдены",pe="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",_e="Открыть экзамены →",M=e.onOpenExams);const Oe=[{label:D("home_lessons_passed"),value:`${h.size} ${d.size>0?`(${D("study_golden")}: ${d.size})`:""}`.trim(),accent:h.size>0},{label:D("home_words_and_exams"),value:`${_} ${D("home_unit_words")} · ${p} ${D("home_unit_exams")}`,accent:_>0||p>0},{label:D("home_streak_and_xp"),value:`${c?.streak??0} ${D("home_unit_days")} · ${c?.xp??0} XP`,accent:(c?.streak??0)>0||(c?.xp??0)>0}],Ae=c?.role==="teacher"||c?.role==="admin",Pe=c?.role==="admin";C==="Следующий шаг"&&(C=D("home_next_step")),_e==="Продолжить урок →"&&(_e=D("home_continue_lesson"));const Ye=(e.profile?.full_name||"").trim().split(/\s+/)[0]||"",Le=`${D("home_hero_title")}${Ye?`, ${Ye}`:""}!`;s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${l(e.flash)}</div>`:""}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">${l(D("home_badge"))}</span>
          ${L?`<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   ${l(D("home_cur_level"))}: ${l(L.code)} · ${l(L.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}
                 </span>`:""}
        </div>
        <h1>${l(Le)}</h1>
        <p class="hero-sub">
          ${l(D("home_hero_sub"))}
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>${l(D("home_progress_level"))} (${l(L?.code||"L1")})</span>
            <b>${O} / ${q.length} · ${j}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${j}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${S?`<button type="button" class="btn gold" id="home-btn-continue" title="${l(S.title)}">
                   ${l(D("home_continue"))}
                 </button>`:`<button type="button" class="btn gold" id="home-btn-study">${l(D("home_goto_study"))}</button>`}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">${l(D("home_daily_norm"))}</button>
          ${H?`<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">${l(D("home_placement"))}</button>`:""}
        </div>
        ${S?`<div class="small" style="margin-top:10px;opacity:0.88">
                 ${l(D("home_cur_lesson"))}: <b>${l(S.title)}</b>
               </div>`:""}
      </div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${m?"ok":""}">${l(D(m?"home_daily_norm_done":"home_daily_norm"))}</span>
          <span class="small muted">${c?.daily_goal?`${c.daily_goal} ${l(D("home_unit_words_day"))}`:""}</span>
        </div>
        <h3 style="margin:10px 0 4px">${l(D(m?"home_great_streak":"home_words_of_day"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${l(D("prac_sub"))}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">${l(D("home_open_words_practice"))}</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${l(C)}</span>
        <h3 style="margin:10px 0 4px">${l(ae)}</h3>
        <p class="small muted" style="margin:0 0 12px">${l(pe)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${l(_e)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">${l(D("home_achievements"))}</span>
        <div class="home-ach-list">
          ${Oe.map(F=>`
            <div class="home-ach-row">
              <span class="small muted">${l(F.label)}</span>
              <b class="small ${F.accent?"text-brand":""}">${l(F.value)}</b>
            </div>
          `).join("")}
        </div>
      </article>
    </div>

    <!-- Рейтинг учебной группы (виден только участникам группы) -->
    <div id="home-group-leaderboard-slot"></div>

    ${Ae?`
      <section class="card home-staff-bar">
        <div class="row" style="justify-content:space-between;width:100%">
          <div>
            <b>${l(D(Pe?"home_staff_admin":"home_staff_teacher"))}</b>
            <div class="small muted">${l(D(Pe?"home_staff_desc_admin":"home_staff_desc_teacher"))}</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">${l(D("home_btn_teacher"))}</button>
            ${Pe?`<button type="button" class="btn sm" id="home-open-admin">${l(D("home_btn_admin"))}</button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Текущий уровень обучения и список модулей (п. 6 ТЗ) -->
    ${L?`
      <div class="home-section-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ok">${l(L.code)}${L.cefr_hint?` · ${l(L.cefr_hint)}`:""}</span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${so(L.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${l(L.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">${l(D("home_all_levels"))}</button>
      </div>

      <div class="modules-grid">
        ${P.map(F=>{const se=f?.modules.get(F.id),he=!se||se.unlocked,oe=i.filter(ke=>ke.module_id===F.id),ye=oe.flatMap(ke=>n.filter(ft=>ft.chapter_id===ke.id)),De=ye.filter(ke=>h.has(ke.id)).length,Se=ye.length>0?Math.round(De/ye.length*100):0;return`
              <button
                type="button"
                class="card module-card ${he?"":"is-locked"}"
                data-home-module="${F.id}"
                ${he?"":"disabled"}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${oe.length} ${l(D("home_unit_ch"))} · ${ye.length} ${l(D("home_unit_les"))}</span>
                  ${he?se?.completed?`<span class="badge ok">${vr} <span>${l(D("home_completed"))}</span></span>`:`<span class="badge ${De>0?"ok":""}">${Se}%</span>`:`<span class="badge lock-badge">${Ke} <span>${l(D("home_in_order"))}</span></span>`}
                </div>
                <div class="module-card-title">${l(F.title)}</div>
                ${F.title_ar?`<div class="ar module-card-ar">${l(F.title_ar)}</div>`:""}
                ${F.description?`<p class="small muted module-card-desc">${l(F.description)}</p>`:""}
                <div class="module-card-footer">
                  ${!he&&se?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${Ke} <span>${l(se.lockReason)}</span></div>`:""}
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${Se}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">${l(D("home_passed_of"))}: <b>${De}</b> / ${ye.length}</span>
                    <span class="module-card-cta">${l(D(he?"home_open_module":"home_locked"))}</span>
                  </div>
                </div>
              </button>
            `}).join("")}
      </div>
    `:""}

    <!-- Следующие доступные уроки (п. 6 ТЗ) -->
    ${N.length>0?`
      <div class="home-section-head" style="margin-top:24px">
        <div>
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">${l(D("home_upcoming_title"))}</h2>
          <p class="small muted" style="margin:2px 0 0">${l(D("home_upcoming_sub"))}</p>
        </div>
      </div>
      <div class="list-stack">
        ${N.map(F=>{const se=f?.lessons.get(F.id),he=!se||se.unlocked,oe=F.lesson_type==="alphabet"?"Письменность":F.lesson_type==="reading"?"Текст для чтения":"Диалог и практика";return`
              <button
                type="button"
                class="lesson-row-btn ${he?"":"is-locked"}"
                data-home-lesson="${F.id}"
                ${he?"":"disabled"}
              >
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${oe}</span>
                    <span class="small muted">~${F.estimated_min} мин</span>
                    ${h.has(F.id)?'<span class="badge ok">Пройден</span>':he?"":`<span class="badge lock-badge">${Ke} <span>Следующий по очереди</span></span>`}
                  </div>
                  <div class="lesson-row-title">${l(F.title)}</div>
                  ${F.title_ar?`<div class="ar small muted lesson-row-ar">${l(F.title_ar)}</div>`:""}
                  ${!he&&se?.lockReason?`<div class="small muted" style="margin-top:3px">${l(se.lockReason)}</div>`:""}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">${he?"→":Ke}</span>
              </button>
            `}).join("")}
      </div>
    `:""}
  `,s.querySelector("#home-btn-continue")?.addEventListener("click",()=>{S&&e.onOpenLesson(S)}),s.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),s.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),s.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),s.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),s.querySelector("#widget-rec-action")?.addEventListener("click",M),s.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),s.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),s.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.());const de=s.querySelector("#home-group-leaderboard-slot");de&&e.userId&&vp(de,e.userId),s.querySelectorAll("[data-home-module]").forEach(F=>{F.addEventListener("click",()=>{const se=Number(F.dataset.homeModule);f&&f.modules.get(se)?.unlocked===!1||L&&se&&e.onOpenModuleInStudy(L.id,se)})}),s.querySelectorAll("[data-home-lesson]").forEach(F=>{F.addEventListener("click",()=>{const se=Number(F.dataset.homeLesson);if(f&&f.lessons.get(se)?.unlocked===!1)return;const he=n.find(oe=>oe.id===se);he&&e.onOpenLesson(he)})})}const Cs="https://live.darulmaarif.ru";async function xp(){const{data:s}=await w.from("app_settings").select("value").eq("key","live_server_url").maybeSingle(),e=s?.value?.trim();return e?e.replace(/\/+$/,""):Cs}async function $p(s){const{data:e,error:t}=await w.rpc("set_live_server_url",{p_url:s});if(t)throw t;return String(e||Cs)}async function Sp(){const{data:s,error:e}=await w.rpc("live_whoami");if(e)throw e;return s??null}async function br(){const{data:s,error:e}=await w.rpc("live_audience_get");if(e)throw e;const t=s??{};return{male:t.male??{mode:"all",students:[]},female:t.female??{mode:"all",students:[]}}}async function Ep(s,e,t){const{error:a}=await w.rpc("live_audience_set",{p_section:s,p_mode:e,p_ids:e==="selected"?t:[]});if(a)throw a}async function Tp(s){const{data:e,error:t}=await w.rpc("live_notify",{p_title:s.title,p_body:s.body,p_section:s.section});if(t)throw t;const r=(Array.isArray(e)?e:[]).reduce((i,n)=>i+Number(n.count??0),0);return(async()=>{try{const i=await br(),n=u=>u.students.filter(h=>u.mode==="all"||h.on).map(h=>h.id),o=new Set;(s.section==="male"||s.section===null)&&n(i.male).forEach(u=>o.add(u)),(s.section==="female"||s.section===null)&&n(i.female).forEach(u=>o.add(u));const c=[...o];c.length>0&&await w.functions.invoke("send-push",{body:{student_ids:c,title:s.title,body:s.body,data:{target:"live"}}})}catch{}})(),r}function Ap(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class Lp{liveFrame=null;liveOrigin=Cs;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,t=!1){if(!(e===this.keepAwakeActive&&!t)){this.keepAwakeActive=e;try{const a=window.Capacitor?.Plugins?.KeepAwake;a&&(e?await a.keepAwake():await a.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const a=this.wakeLock;this.wakeLock=null,await a.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await w.auth.getSession(),t=e.session?.access_token;t&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:t},this.liveOrigin)}catch{}}async mount(e,t){if(this.unmount(),!t.userId||!t.profile){e.innerHTML=`
        <section class="card" style="max-width:580px;margin:0 auto;text-align:center">
          <div style="font-size:38px;margin-bottom:6px">📹</div>
          <h2 style="margin:0 0 8px">Онлайн-уроки и Видеокласс</h2>
          <p class="small muted" style="margin:0 0 16px">
            Войдите в свой аккаунт Arabic Room, чтобы подключаться к живым онлайн-урокам с преподавателем.
          </p>
          <button type="button" class="btn" id="live-signin-btn">Войти в аккаунт</button>
        </section>
      `,e.querySelector("#live-signin-btn")?.addEventListener("click",t.onRequireSignIn);return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const a=t.profile.role==="admin",r=a||t.profile.role==="teacher";let i=Cs,n=null;try{[i,n]=await Promise.all([xp(),Sp()])}catch(p){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Не удалось загрузить данные Видеокласса</h3>
          <p class="small muted" style="margin:0">${l(p.message)}</p>
        </div>
      `;return}if(!r){const p=n?.classes??[];if(p.length===0){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">👨‍🏫</div>
            <h2 style="margin:0 0 8px">Прямой эфир доступен участникам учебных групп</h2>
            <p class="small muted" style="margin:0 0 16px">
              Чтобы заходить на живые онлайн-трансляции уроков, введите 6-значный код приглашения вашей мужской или женской группы в Личном кабинете.
            </p>
            <button type="button" class="btn gold" id="live-join-grp-btn">Ввести код группы в Личном кабинете →</button>
          </section>
        `,e.querySelector("#live-join-grp-btn")?.addEventListener("click",t.onOpenJoinGroup);return}if(!p.some(f=>f.live)){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">🔒</div>
            <h2 style="margin:0 0 8px">Эфир сейчас закрыт или идёт для отдельной подгруппы</h2>
            <p class="small muted" style="margin:0">
              Преподаватель включил выборочный доступ к текущему эфиру. Когда начнётся урок для вашей группы, вам придёт уведомление в колокольчик 🔔.
            </p>
          </section>
        `;return}}try{this.liveOrigin=new URL(i).origin}catch{this.liveOrigin=Cs}const o=Ap()?"camera; microphone; autoplay; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
      ${this.flash?`<div class="card" style="margin-bottom:12px;border-color:var(--brand);background:var(--brand-soft)"><b>${l(this.flash)}</b></div>`:""}

      <div class="live-toolbar card" id="live-toolbar-card">
        <div class="row" style="justify-content:space-between;width:100%">
          <div class="row" style="gap:8px">
            <span class="badge ok">🔴 ${r?"Видеокласс преподавателя":"Прямой эфир урока"}</span>
            <span class="small muted">Экран защищён от гашения во время эфира</span>
          </div>
          <div class="row" style="gap:8px">
            ${r?`<button type="button" class="btn outline sm" id="live-open-audience">
                     👥 Допуск учеников и рассылка ссылки
                   </button>`:""}
            <button type="button" class="btn outline sm" id="live-reload-frame" title="Переподключить окно эфира">
              ↻ Обновить
            </button>
            <a href="${l(i)}/" target="_blank" rel="noopener" class="btn outline sm">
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
              🌐 Настройка адреса видеосервера (текущий: ${l(i)})
            </summary>
            <form id="form-live-url" class="row" style="margin-top:8px">
              <input
                name="url"
                value="${l(i)}"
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
    `;const c=e.querySelector("#live-iframe-host");if(c){const p=document.createElement("iframe");p.title=r?"Видеокласс":"Прямой эфир",p.allow=o,p.src=`${i}/`,c.appendChild(p),this.liveFrame=p,p.addEventListener("load",()=>{this.sendVkAuthToken()})}this.boundOnMessage=p=>{if(p.origin!==this.liveOrigin||!this.liveFrame||p.source!==this.liveFrame.contentWindow||!p.data)return;const m=p.data.type;m==="vk-ready"?this.sendVkAuthToken():m==="vk-need-auth"&&w.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken())},window.addEventListener("message",this.boundOnMessage);const{data:u}=w.auth.onAuthStateChange(p=>{(p==="TOKEN_REFRESHED"||p==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>u.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",t.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${i}/`)});const h=e.querySelector("#live-stage-wrap"),d=e.querySelector("#live-exit-fs"),_=p=>{this.fullscreenMode=p,h?.classList.toggle("fullscreen",p),document.body.classList.toggle("live-fullscreen-on",p),d&&(d.hidden=!p)};e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{_(!this.fullscreenMode)}),d?.addEventListener("click",()=>_(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async p=>{p.preventDefault();const m=new FormData(p.target),f=String(m.get("url")||"").trim();if(f)try{const y=await $p(f);this.flash=`✓ Адрес видеосервера обновлён: ${y}`,await this.mount(e,t)}catch(y){this.flash=`Ошибка сохранения адреса: ${y.message}`,await this.mount(e,t)}})}}const pn=[{key:"listening",icon:ip,titleKey:"skill_listening",descKey:"skill_listening_desc"},{key:"speaking",icon:np,titleKey:"skill_speaking",descKey:"skill_speaking_desc"},{key:"reading",icon:op,titleKey:"skill_reading",descKey:"skill_reading_desc"},{key:"writing",icon:lp,titleKey:"skill_writing",descKey:"skill_writing_desc"},{key:"grammar_vocab",icon:cp,titleKey:"skill_grammar",descKey:"skill_grammar_desc"}];function Rp(s,e){const t=Y.prefs.lang,a=i=>I(t,i);if(e.subTab==="skills"&&e.activeSkill){const i=pn.find(o=>o.key===e.activeSkill);s.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${l(a("prac_back_all"))}</button>
        <span class="badge ok">${l(i?a(i.titleKey):"")}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `,s.querySelector("#practice-skill-back")?.addEventListener("click",e.onClearActiveSkill);const n=s.querySelector("#practice-skill-runner");n&&new Fs().mount(n,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}s.innerHTML=`
    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">${l(a("prac_title"))}</h1>
        <p class="small muted" style="margin:0">
          ${l(a("prac_sub"))}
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
        ${l(a("prac_sub_words"))}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected="${e.subTab==="skills"}"
        class="practice-subbtn ${e.subTab==="skills"?"active":""}"
        data-practice-sub="skills"
      >
        ${l(a("prac_sub_skills"))}
      </button>
    </div>

    <div id="practice-sub-slot"></div>
  `,s.querySelectorAll("[data-practice-sub]").forEach(i=>{i.addEventListener("click",()=>{const n=i.dataset.practiceSub||"words";e.onChangeSubTab(n)})});const r=s.querySelector("#practice-sub-slot");if(r){if(e.subTab==="words"){e.wordsSrsView.mount(r,{studentId:e.studentId,profile:e.profile,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null,onRequireSignIn:e.onRequireSignIn,onProfileUpdated:e.onProfileUpdated});return}r.innerHTML=`
    <div class="grid" style="margin-top:0">
      ${pn.map(i=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${i.icon}</div>
          <h3>${l(a(i.titleKey))}</h3>
          <p class="small muted" style="margin:6px 0 14px">${l(a(i.descKey))}</p>
          <button type="button" class="btn outline sm" data-start-skill="${i.key}">${l(a("prac_start_ex"))}</button>
        </article>
      `).join("")}
    </div>
  `,r.querySelectorAll("[data-start-skill]").forEach(i=>{i.addEventListener("click",()=>{e.onStartSkill(i.dataset.startSkill)})})}}class qp{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,t){const a=Y.prefs.lang,r=i=>I(a,i);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${l(r("srs_loading"))}</p></div>`;try{let i=await Di(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null);const n=async()=>{await t.onProfileUpdated(),i=await Di(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null),o()},o=()=>{const c=i.words.filter(_=>hr(i.progressMap.get(_.id))),u=i.words.filter(_=>i.favorites.has(_.id)),h=i.words.filter(_=>{const p=i.progressMap.get(_.id);return!!(p&&p.stage>0&&p.stage<3&&!p.known)}),d=i.words.filter(_=>La(i.progressMap.get(_.id)));e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)"><b>${l(this.flash)}</b></div>`:""}

          <!-- Верхний блок: Ежедневная норма + Тренировка дня (точно по эталону движка) -->
          <div class="srs-top-cards">
            ${this.renderDailyNormCard(i,t)}
            ${this.renderTrainingOfDayCard(i,t)}
          </div>

          <!-- Переключатель разделов Части 7 ТЗ: Личный словарь / Статистика и история -->
          <nav class="lesson-tabs" style="margin:22px 0 14px">
            <button type="button" class="ltab ${this.subTab==="dictionary"?"active":""}" data-srs-sub="dictionary">
              ${l(r("srs_dict_tab"))} (${i.words.length}${i.totalProgramWords>i.words.length?` / ${i.totalProgramWords}`:""})
            </button>
            <button type="button" class="ltab ${this.subTab==="stats"?"active":""}" data-srs-sub="stats">
              ${l(r("srs_stats_tab"))} (${i.history.length})
            </button>
          </nav>

          ${this.subTab==="dictionary"?this.renderPersonalDictionary(i,t,{favWords:u,difficultWords:c,learningWords:h,learnedWords:d}):this.renderRetentionStatsAndHistory(i,t,{favCount:u.length,difficultCount:c.length,learningCount:h.length,learnedCount:d.length})}
        `,this.bindEvents(e,i,t,o,n,{favWords:u,difficultWords:c,learningWords:h,learnedWords:d})};o()}catch(i){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${l(i.message)}</p></div>`}}renderDailyNormCard(e,t){const a=t.profile?.daily_goal||null,r=Math.max(1,Va(e.words,e.progressMap));if(!a||this.choosingGoal){const E=Y.prefs.lang,A=L=>I(E,L);return`
        <section class="card srs-norm-card">
          <span class="badge warn">${l(A("home_daily_norm"))}</span>
          <h2 style="margin:10px 0 6px;font-size:22px">${l(A("srs_how_many_words"))}</h2>
          <p class="muted small" style="margin:0 0 14px">
            ${l(A("srs_pick_tier_sub"))}
          </p>

          <div class="srs-goals-grid">
            ${Su.map(L=>{const P=L.goal===3?A("srs_tier_3"):L.goal===5?A("srs_tier_5"):L.goal===7?A("srs_tier_7"):A("srs_tier_10");return`
              <button
                type="button"
                class="srs-goal-card ${a===L.goal?"active":""}"
                data-pick-goal="${L.goal}"
              >
                <b style="font-size:18px">${l(P)}</b>
                <span style="font-weight:600">${L.goal} ${l(A("home_unit_words_day"))}</span>
                <span class="small muted">
                  ${l(A("srs_approx_min").replace("{m}",String(L.minutes)))} · ${Math.ceil(r/L.goal)} ${l(A("home_unit_days"))}
                </span>
              </button>
            `}).join("")}
          </div>

          ${a?`<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">${l(A("srs_cancel"))}</button></div>`:""}
        </section>
      `}const i=Y.prefs.lang,n=E=>I(i,E),o=E=>n(E===3?"srs_tier_3":E===5?"srs_tier_5":E===7?"srs_tier_7":"srs_tier_10"),c=E=>E==="intro"?n("srs_step_intro"):E==="speak"?n("srs_step_speak"):E==="practice"?n("srs_step_practice"):E==="review"?n("srs_step_review"):E==="final"?n("srs_step_final"):Eu[E]||E,u=e.words.filter(E=>La(e.progressMap.get(E.id))).length,h=e.words.filter(E=>Au(e.progressMap.get(E.id))).length,d=As(e.words,e.progressMap,e.todayStr,999).length,_=e.todayLog,p=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${l(o(a))} · ${a} ${l(n("home_unit_words_day"))}</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">${l(n("srs_change_goal"))}</button>
      </div>
    `,m=`
      <p class="muted small" style="margin:12px 0 0">
        ${l(n("srs_total_learned"))}: <b style="color:var(--ink)">${u}</b> / ${e.words.length} · ${l(n("srs_due_today"))}: <b style="color:var(--ink)">${d}</b><br />
        ${l(n("srs_confirmed"))}: <b style="color:var(--ink)">${h}</b>
      </p>
      <div style="margin-top:8px">
        ${d>0?`<span class="badge ${d>_a?"danger-badge":"warn"}">${l(n("srs_waiting_review"))}: <b>${d}</b></span>`:`<span class="badge ok">${l(n("srs_no_reviews"))}</span>`}
      </div>
      ${d>_a?`<p class="muted small" style="margin:8px 0 0">
               ${l(n("srs_waiting_review"))}: ${d}
             </p>`:""}
    `;if(_?.completed_at){const E=Va(e.words,e.progressMap)>0&&d<=_a;return`
        <section class="card srs-norm-card">
          ${p}
          <div style="margin-top:12px">
            <span class="badge ok">${l(n("srs_norm_done_badge"))}</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            ${_.new_ids.length} / ${_.review_ids.length}${_.accuracy!=null?` · ${_.accuracy}%`:""}
          </h3>
          ${m}
          ${E?`<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">${l(n("srs_extra_3"))}</button>
                 </div>`:""}
        </section>
      `}let f=0,y=0,v=[];if(_?(f=_.new_ids.length,y=_.review_ids.length,v=pr(_.new_ids,_.review_ids).map(E=>[c(E),!!_.steps[E]])):(f=ma(e.words,e.progressMap,Bi(a,d)).length,y=As(e.words,e.progressMap,e.todayStr,zi[a]).length,v=pr(Array.from({length:f},(E,A)=>A),Array.from({length:y},(E,A)=>A)).map(E=>[c(E),!1])),f===0&&y===0){const E=e.totalProgramWords>e.words.length;return`
        <section class="card srs-norm-card">
          ${p}
          <h3 style="margin:14px 0 4px">${E?"Все слова открытых уроков уже взяты в изучение!":"Все доступные слова программы освоены!"}</h3>
          <p class="muted small" style="margin:0">${E?"Сдайте следующий урок в разделе «Обучение», чтобы открыть новую порцию слов, или возвращайтесь завтра на интервальное повторение.":"Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра."}</p>
          ${m}
        </section>
      `}const k=v.filter(([,E])=>E).length,b=Math.max(1,v.length),x=2*Math.PI*34;return`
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
                stroke-dasharray="${x*k/b} ${x}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${k}/${b}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              ${l(y>0?n("srs_today_plan_rev").replace("{n}",String(f)).replace("{r}",String(y)):n("srs_today_plan").replace("{n}",String(f)))}
            </h3>
            <p class="muted small" style="margin:0">${l(n("srs_pass_steps_hint"))}</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${v.map(([E,A])=>`
            <span class="srs-step-chip ${A?"done":""}">
              <i>${A?"✓":"•"}</i> ${l(E)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${l(k>0?n("srs_continue_norm"):n("srs_start_norm"))}
        </button>

        ${m}
      </section>
    `}renderTrainingOfDayCard(e,t){const a=o=>I(Y.prefs.lang,o),r=Fi(e),i=!!e.todayTraining,n=r.length;return`
      <section class="card srs-train-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge warn">${l(a("srs_train_badge"))}</span>
          ${i?`<span class="badge ok">${l(a("srs_train_done"))}</span>`:""}
        </div>

        ${t.studentId?n===0&&!i?`<p class="muted small" style="margin:12px 0 0">
                 ${l(a("srs_empty_cat"))}
               </p>`:`<p class="muted small" style="margin:12px 0 16px">
                 ${n>0?l(a("srs_train_desc").replace("{n}",String(n))):l(a("srs_no_reviews"))}
               </p>
               ${n>0?`<button type="button" class="btn ${i?"outline":""}" id="srs-start-training">
                        ${l(a(i?"srs_train_again":"srs_train_btn"))}
                      </button>`:""}`:`<p class="muted small" style="margin:12px 0 14px">
                 ${l(a("auth_desc_signin"))}
               </p>
               <button type="button" class="btn outline sm" id="srs-goto-signin">${l(a("sign_in"))}</button>`}
      </section>
    `}renderPersonalDictionary(e,t,a){const r=this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:e.words,i=this.searchQuery.trim().toLowerCase(),n=i?r.filter(c=>c.ru.toLowerCase().includes(i)||c.ar_vocalized.includes(i)||c.ar_plain.includes(i)||c.root&&c.root.includes(i)||c.transcription&&c.transcription.toLowerCase().includes(i)):r,o=c=>I(Y.prefs.lang,c);return`
      <div class="card" style="margin-bottom:14px">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div class="row" style="gap:6px">
            <button type="button" class="seg-btn ${this.filter==="all"?"active":""}" data-dict-filter="all">
              ${l(o("srs_filter_all"))} (${e.words.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="favorites"?"active":""}" data-dict-filter="favorites">
              ${l(o("srs_filter_fav"))} (${a.favWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="difficult"?"active":""}" data-dict-filter="difficult">
              ${l(o("srs_filter_hard"))} (${a.difficultWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learning"?"active":""}" data-dict-filter="learning">
              ${l(o("srs_filter_learning"))} (${a.learningWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learned"?"active":""}" data-dict-filter="learned">
              ${l(o("srs_filter_learned"))} (${a.learnedWords.length})
            </button>
          </div>

          ${n.length>=2?`<button type="button" class="btn gold sm" id="srs-custom-drill">
                   ${l(o("srs_drill_list"))} (${Math.min(12,n.length)})
                 </button>`:""}
        </div>

        <div style="margin-top:12px">
          <input
            type="search"
            id="srs-dict-search"
            class="admin-select"
            placeholder="${l(o("srs_search_ph"))}"
            value="${l(this.searchQuery)}"
          />
        </div>
      </div>

      ${n.length===0?`<div class="card"><p class="muted" style="margin:0">${l(o("srs_empty_cat"))}</p></div>`:`
        <div class="vocab-grid">
          ${n.map(c=>{const u=e.progressMap.get(c.id),h=e.favorites.has(c.id);return this.renderWordCard(c,u,h,t.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,t,a,r){const i=c=>I(Y.prefs.lang,c);let n=`<span class="badge">${l(i("srs_badge_new"))}</span>`;t?.known||t&&t.stage>=3?n=`<span class="badge ok">${l(i("srs_badge_learned"))}${t.interval_days?` · ${t.interval_days} ${l(i("home_unit_days"))}`:""}</span>`:t&&t.stage>0&&(n=`<span class="badge warn">${l(i("srs_badge_stage"))} ${t.stage}/5${t.next_review?` · ${l(i("srs_badge_rev"))} ${t.next_review.slice(5)}`:""}</span>`);const o=hr(t)?`<span class="badge danger-badge">${l(i("srs_badge_hard"))}</span>`:"";return`
      <article class="card vocab-card">
        <div class="row" style="justify-content:space-between">
          <div class="row" style="gap:6px">
            ${n}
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
              ${Te}
            </button>
          </div>
        </div>

        <div class="ar vocab-ar">${l(we(e.ar_vocalized,r))}</div>
        ${e.transcription?`<div class="small muted">[${l(e.transcription)}]</div>`:""}
        <div class="vocab-ru">${l(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${l(Ar(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>${l(i("srs_root"))}: <b class="ar">${l(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>${l(i("srs_plural"))}: <b class="ar">${l(we(e.plural_ar,r))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,t,a){const r=h=>I(Y.prefs.lang,h),i=Math.max(1,e.words.length),n=Math.max(0,e.words.length-a.learningCount-a.learnedCount),o=e.history.filter(h=>h.is_correct).length,c=e.history.length>0?Math.round(o/e.history.length*100):100,u=new Map(e.words.map(h=>[h.id,h]));return`
      <div class="grid" style="margin-top:0;margin-bottom:16px">
        <div class="card">
          <div class="small muted">${l(r("stat_mastered"))}</div>
          <div style="font-size:30px;font-weight:800;color:var(--ok)">${a.learnedCount}</div>
          <div class="small muted">${l(r("stat_of_avail").replace("{n}",String(e.words.length)))}</div>
        </div>
        <div class="card">
          <div class="small muted">${l(r("stat_interval"))}</div>
          <div style="font-size:30px;font-weight:800">${a.learningCount}</div>
          <div class="small muted">${l(r("stat_hard_fav").replace("{h}",String(a.difficultCount)).replace("{f}",String(a.favCount)))}</div>
        </div>
        <div class="card">
          <div class="small muted">${l(r("stat_accuracy"))}</div>
          <div style="font-size:30px;font-weight:800;color:var(--brand)">${c}%</div>
          <div class="small muted">${l(r("stat_streak_xp").replace("{s}",String(t.profile?.streak??0)).replace("{x}",String(t.profile?.xp??0)))}</div>
        </div>
      </div>

      <section class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 10px">${l(r("stat_memory_dist"))}</h3>
        <div class="list-stack" style="gap:10px">
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>${l(r("stat_mem_long"))}</span>
              <b>${a.learnedCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(a.learnedCount/i*100)}%;background:var(--ok)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>${l(r("stat_mem_short"))}</span>
              <b>${a.learningCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(a.learningCount/i*100)}%;background:var(--gold)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>${l(r("stat_mem_new"))}</span>
              <b>${n}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(n/i*100)}%"></i></div>
          </div>
        </div>
      </section>

      <section class="card">
        <h3 style="margin:0 0 10px">${l(r("stat_history_title"))} (${e.history.length})</h3>
        ${e.history.length===0?`<p class="small muted" style="margin:0">${l(r("stat_history_empty"))}</p>`:`
          <div class="table-wrap">
            <table class="gram-table">
              <thead>
                <tr>
                  <th>${l(r("stat_col_word"))}</th>
                  <th>${l(r("stat_col_tr"))}</th>
                  <th>${l(r("stat_col_res"))}</th>
                  <th>${l(r("stat_col_stage"))}</th>
                  <th>${l(r("stat_col_date"))}</th>
                </tr>
              </thead>
              <tbody>
                ${e.history.map(h=>{const d=h.word_id?u.get(h.word_id):void 0,_=new Date(h.reviewed_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                      <tr>
                        <td class="ar" style="font-size:21px">${l(d?we(d.ar_vocalized,t.harakatMode):"—")}</td>
                        <td>${l(d?.ru||"—")}</td>
                        <td>${h.is_correct?`<span class="badge ok">${l(r("stat_res_ok"))}${h.rating===3?` · ${l(r("quiz_rate_easy"))}`:h.rating===1?` · ${l(r("quiz_rate_hard"))}`:""}</span>`:`<span class="badge danger-badge">${l(r("stat_res_err"))}</span>`}</td>
                        <td class="small muted">${h.stage_before??0} → <b>${h.stage_after??0}</b></td>
                        <td class="small muted">${l(_)}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `}bindEvents(e,t,a,r,i,n){e.querySelectorAll("[data-srs-sub]").forEach(u=>{u.addEventListener("click",()=>{this.subTab=u.dataset.srsSub||"dictionary",r()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",a.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,r()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,r()}),e.querySelectorAll("[data-pick-goal]").forEach(u=>{u.addEventListener("click",async()=>{if(!a.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",a.onRequireSignIn();return}const h=Number(u.dataset.pickGoal);try{await Lu(h),this.choosingGoal=!1,this.flash=t.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${h} ${Tu(h,["новое слово","новых слова","новых слов"])} в день!`,await i()}catch(d){this.flash=`Ошибка сохранения уровня: ${d.message}`,await i()}})});const o=()=>{const u=ma(t.words,t.progressMap,3,t.todayLog?.new_ids??[]);if(!u.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,a);return}Ls.openDailyNorm({log:{student_id:a.studentId||"",day:t.todayStr,goal:3,new_ids:u.map(h=>h.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:t.words,harakatMode:a.harakatMode,currentStreak:a.profile?.streak??0,onFinished:i})};e.querySelector("#srs-start-extra")?.addEventListener("click",o),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!a.studentId||!a.profile?.daily_goal){a.onRequireSignIn();return}try{let u=t.todayLog;if(!u){const h=a.profile.daily_goal,d=As(t.words,t.progressMap,t.todayStr,999).length,_=ma(t.words,t.progressMap,Bi(h,d)),p=As(t.words,t.progressMap,t.todayStr,zi[h]);u=await Ru(_.map(m=>m.id),p.map(m=>m.id))}Ls.openDailyNorm({log:u,extraMode:!1,allWords:t.words,harakatMode:a.harakatMode,currentStreak:a.profile.streak,onFinished:i,onStartExtra:Va(t.words,t.progressMap)>u.new_ids.length?o:void 0})}catch(u){this.flash=`Не удалось запустить норму: ${u.message}`,await i()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const u=Fi(t);u.length&&Ls.openWorkout({title:I(Y.prefs.lang,"srs_train_badge"),targetWords:u,allWords:t.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!t.todayTraining,studentSignedIn:!!a.studentId,onFinished:i})}),e.querySelectorAll("[data-dict-filter]").forEach(u=>{u.addEventListener("click",()=>{this.filter=u.dataset.dictFilter||"all",r()})});const c=e.querySelector("#srs-dict-search");c?.addEventListener("input",()=>{this.searchQuery=c.value;const u=c.selectionStart??this.searchQuery.length;r();const h=e.querySelector("#srs-dict-search");h&&(h.focus(),h.setSelectionRange(u,u))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const h=(this.filter==="favorites"?n.favWords:this.filter==="difficult"?n.difficultWords:this.filter==="learning"?n.learningWords:this.filter==="learned"?n.learnedWords:t.words).slice(0,12);h.length<2||Ls.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:h,allWords:t.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!a.studentId,onFinished:i})}),e.querySelectorAll("[data-dict-say]").forEach(u=>{u.addEventListener("click",()=>{const h=t.words.find(d=>d.id===Number(u.dataset.dictSay));h&&ge.speakArabic(h.ar_vocalized,"m",h.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(u=>{u.addEventListener("click",async()=>{const h=Number(u.dataset.toggleFav),d=t.favorites.has(h),_=await no(a.studentId,h,d);_?t.favorites.add(h):t.favorites.delete(h),u.textContent=_?"★":"☆",u.classList.toggle("fav-active",_)})})}}async function Cp(s,e){let t={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},a=null,r=[],i={},n=null,o={};const c=async()=>{t=await th(e.studentId),i={};for(const[h,d]of Object.entries(t.writtenSubs))d.files?.length&&(i[h]=await _o(d.files))},u=()=>{if(a){const h=a;s.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${l(us[h.type])}</span>
              <h3 style="margin:6px 0 0">${l(h.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,s.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{a=null,u()});const d=s.querySelector("#hw-runner-slot");d&&new Fs().mount(d,{exercises:r,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(_,p)=>{await rh(h.id,_,p),a=null,n=`✓ Домашнее задание «${h.title}» сдано (${_}%)! Начислено +25 XP за первое выполнение.`,await c(),u(),await e.onChanged()}});return}s.innerHTML=`
      ${n?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${l(n)}</b></div>`:""}

      <div class="srs-top-cards" style="margin-bottom:16px">
        <!-- Мои группы + Вход по коду приглашения -->
        <section class="card">
          <h3 style="margin:0 0 8px">${l(I(Y.prefs.lang,"hw_group_title"))}</h3>
          ${t.groups.length===0?`<p class="small muted" style="margin:0 0 12px">
                   ${l(I(Y.prefs.lang,"hw_group_solo_desc"))}
                 </p>`:`
                <div class="list-stack" style="margin-bottom:12px">
                  ${t.groups.map(h=>`
                    <div class="admin-item-row" style="padding:10px 12px">
                      <div>
                        <b>${l(h.name)}</b>
                        <div class="small muted">${l(fa(h.section))}</div>
                      </div>
                      <button type="button" class="btn outline sm" data-leave-group="${h.id}" data-group-name="${l(h.name)}">Выйти</button>
                    </div>
                  `).join("")}
                </div>
                <p class="small muted" style="margin:0 0 8px">Присоединиться к ещё одной группе:</p>
              `}
          <form id="join-group-form" class="row">
            <input
              name="code"
              placeholder="${l(I(Y.prefs.lang,"hw_group_code_ph"))}"
              maxlength="12"
              class="admin-select"
              style="width:170px;text-transform:uppercase;font-weight:700"
            />
            <button class="btn sm" type="submit">${l(I(Y.prefs.lang,"hw_group_join"))}</button>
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
            ${t.assignments.map(h=>{const d=t.groups.find(p=>p.id===h.group_id)?.name||"Группа";if(h.type==="written"){const p=t.writtenSubs[h.id],m=i[h.id]??[],f=t.refs[h.id],y=p?p.status==="checked"?'<span class="badge ok">✓ Зачтено преподавателем</span>':p.status==="redo"?'<span class="badge danger-badge">↻ Отправлено на доработку</span>':'<span class="badge">⏳ Отправлено на проверку</span>':'<span class="badge">Не сдано</span>';return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${l(d)}</span>
                          <span class="badge">${l(us[h.type])}</span>
                          ${h.due_date?`<span class="small muted">Срок: <b>${l(h.due_date)}</b></span>`:""}
                        </div>
                        ${y}
                      </div>

                      <h4 style="margin:4px 0 6px;font-size:17px">${l(h.title)}</h4>
                      ${h.instructions?`<p class="small muted" style="margin:0 0 10px">${l(h.instructions)}</p>`:""}

                      ${p?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>Комментарий преподавателя:</b> ${l(p.teacher_comment)}
                             </div>`:""}

                      ${p&&f?`<div style="padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed var(--gold);margin-bottom:10px;font-size:14px">
                               <b>🔑 Эталон для самопроверки:</b>
                               <div style="margin-top:4px;white-space:pre-wrap">${l(f)}</div>
                             </div>`:""}

                      ${m.length?`<div class="small muted" style="margin-bottom:6px">Ваши загруженные фото тетради (${m.length}):</div>
                             <div class="row" style="gap:8px;margin-bottom:10px">
                               ${m.map(v=>v.name.toLowerCase().endsWith(".pdf")?`<a href="${l(v.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${l(v.name)}</a>`:`<a href="${l(v.url)}" target="_blank" rel="noopener">
                                          <img src="${l(v.url)}" alt="${l(v.name)}" style="width:76px;height:76px;object-fit:cover;border-radius:10px;border:1px solid var(--border)" />
                                        </a>`).join("")}
                             </div>`:""}

                      ${o[h.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>${l(o[h.id])}</b>
                             </div>`:""}

                      <details ${!p||p.status==="redo"?"open":""}>
                        <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                          ${p?"Обновить ответ или прикрепить новые фото тетради":"✍️ Сдать письменную работу / фото тетради (+25 XP)"}
                        </summary>
                        <form class="form-submit-written" data-asg-id="${h.id}" style="margin-top:10px">
                          <div class="field">
                            <label class="small">Письменный ответ или комментарий к работе</label>
                            <textarea
                              name="note"
                              rows="2"
                              class="admin-textarea"
                              placeholder="Можете написать арабский текст или комментарий к фото тетради..."
                            >${l(p?.note||"")}</textarea>
                          </div>
                          <div class="field">
                            <label class="small">Фото тетради или PDF (до 10 файлов, до 10 МБ)</label>
                            <input type="file" name="files" accept="image/jpeg,image/png,image/webp,application/pdf" multiple />
                          </div>
                          <button type="submit" class="btn sm">Отправить работу преподавателю</button>
                        </form>
                      </details>
                    </div>
                  `}const _=t.quizSubs[h.id];return`
                  <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                    <div class="row" style="justify-content:space-between;margin-bottom:6px">
                      <div class="row" style="gap:6px">
                        <span class="badge">${l(d)}</span>
                        <span class="badge">${l(us[h.type])}</span>
                        ${h.due_date?`<span class="small muted">Срок: <b>${l(h.due_date)}</b></span>`:""}
                      </div>
                      ${_?`<span class="badge ok">✓ Сдано: ${_.score}%</span>`:`<span class="badge">Вопросов: ${h.question_count}</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${l(h.title)}</h4>
                    ${h.instructions?`<p class="small muted" style="margin:0 0 10px">${l(h.instructions)}</p>`:""}
                    ${_?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>Комментарий преподавателя:</b> ${l(_.teacher_comment)}
                           </div>`:""}
                    ${o[h.id]?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>${l(o[h.id])}</b>
                           </div>`:""}
                    <button type="button" class="btn sm" data-start-hw-quiz="${h.id}">
                      ${_?"Пройти повторно для улучшения балла":"▶ Начать выполнение (+25 XP)"}
                    </button>
                  </div>
                `}).join("")}
          </div>
        </section>
      `:""}
    `,s.querySelectorAll("[data-leave-group]").forEach(h=>{h.addEventListener("click",async()=>{const d=h.dataset.leaveGroup||"",_=h.dataset.groupName||"группы";window.confirm(`Покинуть учебную группу «${_}»?`)&&(await sh(d),n=`Вы покинули группу «${_}».`,await c(),u(),await e.onChanged())})}),s.querySelectorAll("[data-start-hw-quiz]").forEach(h=>{h.addEventListener("click",async()=>{const d=h.dataset.startHwQuiz||"",_=t.assignments.find(p=>p.id===d);if(_){h.setAttribute("disabled","true"),h.textContent="Загрузка заданий…";try{delete o[d];const p=await ah(d);if(!p.length){o[d]="В выбранном уроке пока нет опубликованных тестовых упражнений.",u();return}a=_,r=p,u()}catch(p){o[d]=`Ошибка загрузки задания: ${p.message}`,u()}}})}),s.querySelectorAll(".form-submit-written").forEach(h=>{h.addEventListener("submit",async d=>{d.preventDefault();const _=h.dataset.asgId||"",p=h.querySelector('textarea[name="note"]'),m=h.querySelector('input[type="file"]'),f=h.querySelector('button[type="submit"]'),y=(p?.value||"").trim(),v=m?.files,k=t.writtenSubs[_]?.files??[];if(!y&&(!v||v.length===0)&&k.length===0){o[_]="Напишите ответ или прикрепите хотя бы одно фото тетради.",u();return}f&&(f.disabled=!0,f.textContent="Загрузка файлов в защищённое хранилище…");try{let b=[...k];if(v&&v.length>0){const x=await ih(e.studentId,_,v);b=[...k,...x].slice(-10)}await nh({assignmentId:_,note:y,files:b}),o[_]="✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!",await c(),u(),await e.onChanged()}catch(b){o[_]=`Не удалось отправить работу: ${b.message}`,u()}})})};await c(),u()}const Ip={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function Op(s,e){const t=e.profile,a=e.overview,r=Lr(t?.tz||"Europe/Moscow"),[i,n,o,c,u]=await Promise.all([w.from("lesson_progress").select("*").eq("student_id",e.userId),w.from("word_progress").select("*").eq("student_id",e.userId),w.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),w.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),w.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",r).maybeSingle()]),h=Oa(),d=i.data??[],_=(a?.lessons??[]).filter(C=>C.status==="published"),p=new Set(_.map(C=>C.id)),m=new Set,f=new Set;for(const[C,ae]of Object.entries(h)){const pe=Number(C);p.has(pe)&&(ae.best_score>=Je&&m.add(pe),ae.golden&&f.add(pe))}for(const C of d)p.has(C.lesson_id)&&((C.best_score>=Je||C.completed_at)&&m.add(C.lesson_id),C.golden&&f.add(C.lesson_id));const y=Math.max(1,_.length),v=Math.min(100,Math.round(m.size/y*100)),k=n.data??[],b=k.filter(C=>La(C)).length,x=k.filter(C=>C.stage>0&&C.stage<3&&!C.known).length,E=o.data??[],A=E.filter(C=>C.passed&&C.exams?.scope!=="placement").length,L=c.data??[],P=L.filter(C=>C.day===r).reduce((C,ae)=>C+ae.amount,0),q=a?.levels.find(C=>C.id===t?.current_level_id)||a?.levels.find(C=>C.number===1)||a?.levels.find(C=>C.number===0)||null,O=a?.modules.find(C=>C.id===t?.current_module_id)||a?.modules.find(C=>C.level_id===q?.id)||null,re=Y.prefs.lang,j=C=>I(re,C),$=C=>C==="norm"?j("src_norm"):C==="training"?j("src_training"):C==="lesson_check"?j("src_lesson"):C==="skill"?j("src_skill"):C==="exam"?j("src_exam"):C==="hw"?j("src_hw"):Ip[C]||C,U=[{title:j("ach_1_t"),sub:j("ach_1_s"),unlocked:m.size>=1},{title:j("ach_2_t"),sub:j("ach_2_s"),unlocked:f.size>=1},{title:j("ach_3_t"),sub:j("ach_3_s"),unlocked:(t?.streak??0)>=3},{title:j("ach_4_t"),sub:j("ach_4_s"),unlocked:b>=25},{title:j("ach_5_t"),sub:j("ach_5_s"),unlocked:A>=1},{title:j("ach_6_t"),sub:j("ach_6_s"),unlocked:m.size>=12}],S=t?.role==="teacher"||t?.role==="admin",N=t?.role==="admin",X=N?j("role_admin"):t?.role==="teacher"?j("role_teacher"):j("role_student");s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${l(e.flash)}</div>`:""}

    <!-- Шапка профиля -->
    <section class="card" style="margin-bottom:16px">
      <div>
        <div class="row" style="gap:8px">
          <span class="badge ok">${l(t?.study_mode==="group"?j("prof_mode_group"):j("prof_mode_solo"))}</span>
          <span class="badge">${l(X)}</span>
        </div>
        <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${l(t?.full_name||e.userEmail)}</h1>
        <p class="small muted" style="margin:0">${l(e.userEmail)}</p>
        <p class="small muted" style="margin:4px 0 0">
          ${l(j("home_cur_level"))}: <b style="color:var(--ink)">${l(q?.title||"L1")}</b>
          ${O?` · ${l(j("study_module_word"))}: <b style="color:var(--ink)">${l(O.title)}</b>`:""}
        </p>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>${l(j("prof_total_prog"))}</span>
          <b>${m.size} / ${_.length} (${v}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${v}%"></div></div>
      </div>
    </section>

    ${S?`
      <!-- Ролевая панель управления (отображается ТОЛЬКО преподавателю и администратору — п. 5 ТЗ) -->
      <section class="card" style="margin-bottom:16px;border-color:var(--brand)">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div>
            <span class="badge ok">${l(j("prof_staff_badge"))}</span>
            <h3 style="margin:8px 0 4px">${l(j(N?"prof_staff_title_admin":"home_btn_teacher"))}</h3>
            <p class="small muted" style="margin:0">
              ${l(j(N?"prof_staff_desc_admin":"prof_staff_desc_teacher"))}
            </p>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="prof-open-teacher">
              ${vo} <span>${l(j("home_btn_teacher"))}</span>
            </button>
            ${N?`<button type="button" class="btn sm" id="prof-open-admin">
                     ${bo} <span>${l(j("home_btn_admin"))}</span>
                   </button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Статистика обучения -->
    <div class="grid" style="margin-top:0;margin-bottom:16px">
      <div class="card">
        <div class="small muted">${l(j("home_lessons_passed"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${m.size}</div>
        <div class="small muted">${l(j("prof_golden_lessons"))}: <b>${f.size}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${l(j("prof_vocab_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--ok);margin:4px 0">${b}</div>
        <div class="small muted">${l(j("prof_vocab_sub"))}: <b>${x}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${l(j("prof_exams_title"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${A}</div>
        <div class="small muted">${l(j("prof_exams_sub"))}: <b>${E.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${l(j("prof_activity_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--brand);margin:4px 0">${t?.streak??0} ${l(j("home_unit_days"))}</div>
        <div class="small muted">${l(j("prof_activity_sub").replace("{x}",String(t?.xp??0)).replace("{t}",String(P)))}</div>
      </div>
    </div>

    <!-- Достижения ученика -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0">${l(j("prof_achievements"))}</h3>
        <span class="badge ok">${l(j("prof_opened_of"))}: ${U.filter(C=>C.unlocked).length} / ${U.length}</span>
      </div>
      <div class="ach-grid">
        ${U.map(C=>`
          <div class="ach-chip ${C.unlocked?"unlocked":""}">
            <div class="ach-dot">${C.unlocked?"✓":"•"}</div>
            <div>
              <div class="ach-title">${l(C.title)}</div>
              <div class="small muted">${l(C.sub)}</div>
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
          <span style="font-size:18px;font-weight:800">${l(j("prof_history_title"))}</span>
          <span class="badge">${L.length} ▾</span>
        </summary>
        <div style="margin-top:12px">
          ${L.length===0&&E.length===0?`<p class="small muted" style="margin:0">${l(j("prof_history_empty"))}</p>`:`
            <div class="list-stack" id="cab-history-list">
              ${L.map((C,ae)=>{const pe=new Date(C.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                    <div class="admin-item-row" ${ae>=5?'data-hist-extra="1" style="display:none;padding:10px 12px"':'style="padding:10px 12px"'}>
                      <div>
                        <b>${l($(C.source))}</b>
                        <div class="small muted">${l(pe)}</div>
                      </div>
                      <span class="badge ok">+${C.amount} XP</span>
                    </div>
                  `}).join("")}
            </div>
            ${L.length>5?`<button type="button" class="btn outline sm" id="cab-history-more" style="margin-top:10px;width:100%">Показать все (${L.length})</button>`:""}
          `}
        </div>
      </details>
    </section>
  `,s.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),s.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),s.querySelector("#cab-history-more")?.addEventListener("click",C=>{s.querySelectorAll('[data-hist-extra="1"]').forEach(ae=>{ae.style.display=""}),C.currentTarget.remove()});const H=s.querySelector("#student-groups-hw-slot");H&&await Cp(H,{studentId:e.userId,harakatMode:t?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}function He(s,e){let t=I(document.documentElement.lang,s);if(e)for(const[a,r]of Object.entries(e))t=t.replace(`{${a}}`,r);return t}class Pp{selectedIndex=0;selectedForm="isolated";mount(e,t){const a=t.letters??[],r=t.harakat??[],i=t.audio_map??{};if(!a.length){e.innerHTML=`<p class="muted">${l(He("alpha_empty"))}</p>`;return}const n=()=>{const o=a[this.selectedIndex]||a[0],c=[["isolated",He("alpha_form_isolated")],["initial",He("alpha_form_initial")],["medial",He("alpha_form_medial")],["final",He("alpha_form_final")]],u=o.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${a.map((d,_)=>`
            <button type="button" class="alpha-tab ${_===this.selectedIndex?"active":""}" data-letter-idx="${_}">
              <span class="ar alpha-tab-char">${l(d.char)}</span>
              <span>${l(d.name_ru)}</span>
            </button>
          `).join("")}
        </div>

        <div class="card alpha-spotlight">
          <div class="alpha-main">
            <div class="alpha-glyph-box">
              <div class="ar alpha-big-glyph">${l(o.char)}</div>
              <button type="button" class="btn outline sm" data-speak="${l(o.name_ar)}">
                ${Te} <span>${l(o.name_ru)} (${l(o.name_ar)})</span>
              </button>
            </div>
            <div class="alpha-details">
              <div class="row">
                <span class="badge ${o.connects_left?"ok":"warn"}">
                  ${l(o.connects_left?He("alpha_connects_both"):He("alpha_no_connect_left"))}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">${l(He("alpha_sound_prefix"))}: ${l(o.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${l(o.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">${l(He("alpha_positions_title"))}</div>
              <div class="forms-grid">
                ${c.map(([d,_])=>`
                  <button type="button" class="form-box ${this.selectedForm===d?"active":""}" data-form-key="${d}">
                    <span class="ar form-glyph">${l(o.forms[d])}</span>
                    <span class="small muted">${l(_)}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">${l(He("alpha_syllables_title"))}</div>
              <div class="row">
                ${o.syllables.map(d=>`
                  <button type="button" class="syllable-btn" data-speak="${l(d)}">
                    <span class="ar">${l(d)}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          </div>
        </div>

        <div class="card" style="margin-top:14px">
          <div class="row" style="justify-content:space-between;margin-bottom:10px">
            <div>
              <h3 style="margin:0">${l(He("alpha_tracing_title"))}</h3>
              <p class="small muted" style="margin:2px 0 0">${l(He("alpha_tracing_hint",{g:u}))}</p>
            </div>
            <div class="row">
              <button type="button" class="btn outline sm" id="canvas-clear">${l(He("alpha_clear_sheet"))}</button>
            </div>
          </div>
          <div class="canvas-wrap">
            <canvas id="trace-canvas" width="640" height="220"></canvas>
          </div>
        </div>

        ${r.length?`
          <h3 style="margin:22px 0 10px">${l(He("alpha_harakat_title"))}</h3>
          <div class="grid" style="margin-top:0">
            ${r.map(d=>`
              <div class="card">
                <div class="row" style="justify-content:space-between">
                  <b>${l(d.name)}</b>
                  <button type="button" class="syllable-btn sm" data-speak="${l(d.sample)}">
                    <span class="ar">${l(d.sample)}</span>
                  </button>
                </div>
                <p class="small muted" style="margin:8px 0 0">${l(d.desc)}</p>
              </div>
            `).join("")}
          </div>
        `:""}
      `,e.querySelectorAll("[data-letter-idx]").forEach(d=>{d.addEventListener("click",()=>{this.selectedIndex=Number(d.dataset.letterIdx||0),this.selectedForm="isolated",n()})}),e.querySelectorAll("[data-form-key]").forEach(d=>{d.addEventListener("click",()=>{this.selectedForm=d.dataset.formKey||"isolated",n()})}),e.querySelectorAll("[data-speak]").forEach(d=>{d.addEventListener("click",()=>{const _=d.dataset.speak||"";ge.speakArabic(_,"m",i[_]||null)})});const h=e.querySelector("#trace-canvas");h&&(this.initTracingCanvas(h,u),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(h,u)}))};n()}initTracingCanvas(e,t){const a=e.getContext("2d");if(!a)return;const r=e.width,i=e.height;a.clearRect(0,0,r,i),a.save(),a.strokeStyle="rgba(15, 110, 86, 0.25)",a.setLineDash([8,6]),a.lineWidth=2,a.beginPath(),a.moveTo(32,i*.68),a.lineTo(r-32,i*.68),a.stroke(),a.setLineDash([]),a.fillStyle="rgba(15, 110, 86, 0.55)",a.font="600 13px Manrope, sans-serif",a.textAlign="right",a.fillText(He("alpha_rtl_arrow"),r-36,26),a.fillStyle="rgba(15, 110, 86, 0.16)",a.font='700 126px "Noto Naskh Arabic", "Amiri", serif',a.textAlign="center",a.textBaseline="alphabetic",a.direction="rtl",a.fillText(t,r/2,i*.68),a.restore();let n=!1;const o=u=>{const h=e.getBoundingClientRect();return{x:(u.clientX-h.left)*e.width/h.width,y:(u.clientY-h.top)*e.height/h.height}};e.onpointerdown=u=>{n=!0,e.setPointerCapture(u.pointerId);const h=o(u);a.strokeStyle="#0f6e56",a.lineWidth=7,a.lineCap="round",a.lineJoin="round",a.beginPath(),a.moveTo(h.x,h.y)},e.onpointermove=u=>{if(!n)return;const h=o(u);a.lineTo(h.x,h.y),a.stroke()};const c=()=>{n=!1};e.onpointerup=c,e.onpointercancel=c}}class jp{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;playingSectionId=null;activeLineId=null;mount(e,t){this.harakat=t.initialHarakat,this.tab="main",this.rootFilter=null;const{bundle:a}=t,r=a.lesson.lesson_type==="alphabet",i=a.sections.some(_=>_.kind==="dialog"),n=a.sections.some(_=>_.kind==="text")||a.lesson.lesson_type==="reading",o=Y.prefs.lang,c=_=>I(o,_),u=c(r?"les_tab_alphabet":n&&!i?"les_tab_reading":n&&i?"les_tab_dialog_text":"les_tab_dialog"),h=new Map(t.characters.map(_=>[_.id,_])),d=()=>{ge.stop(),this.playingSectionId=null,this.activeLineId=null;const _=[["main",u],["vocabulary",`${c("les_tab_vocab")} (${a.words.length})`],["grammar",c("les_tab_grammar")],["exercises",`${c("les_tab_exercises")} (${a.exercises.length})`],["final_check",c("les_tab_final")]];e.innerHTML=`
        <div class="lesson-topbar">
          <button type="button" class="btn outline sm" id="lesson-back">${l(c("les_back"))}</button>
          <div class="row">
            <div class="seg-group" role="group">
              ${[["full",c("les_harakat_full")],["endings",c("les_harakat_endings")],["plain",c("les_harakat_plain")]].map(([m,f])=>`<button type="button" class="seg-btn ${this.harakat===m?"active":""}" data-harakat="${m}">${l(f)}</button>`).join("")}
            </div>
            <button type="button" class="seg-btn ${this.showTranslation?"active":""}" id="toggle-tr">
              ${l(this.showTranslation?c("les_tr_on"):c("les_tr_off"))}
            </button>
          </div>
        </div>

        <section class="card lesson-banner">
          <div class="row" style="justify-content:space-between">
            <span class="badge ok">${l(c(r?"les_tab_alphabet":n&&!i?"les_tab_reading":"les_main_course"))} · ~${a.lesson.estimated_min} ${l(c("study_min"))}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,30px)">${l(a.lesson.title)}</h1>
          ${a.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${l(we(a.lesson.title_ar,this.harakat))}</div>`:""}
          ${a.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${l(a.lesson.summary)}</p>`:""}
        </section>

        ${a.sources.length?this.renderIslamicSources(a.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${_.map(([m,f])=>`<button type="button" class="ltab ${this.tab===m?"active":""}" data-ltab="${m}">${f}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{ge.stop(),t.onBack()}),e.querySelectorAll("[data-harakat]").forEach(m=>{m.addEventListener("click",()=>{this.harakat=m.dataset.harakat||"full",d()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,d()}),e.querySelectorAll("[data-ltab]").forEach(m=>{m.addEventListener("click",()=>{this.tab=m.dataset.ltab||"main",d()})}),e.querySelectorAll("[data-speak-source]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.speakSource||"",y=m.dataset.sourceAudio||null,v=m.dataset.sourceType==="quran";ge.speakArabic(f,"m",y,!v)})});const p=e.querySelector("#lesson-tab-body");if(p)if(this.tab==="main")if(r){const m=a.sections.find(f=>f.kind==="alphabet");new Pp().mount(p,m?.config||{})}else this.renderDialogs(p,a,h);else this.tab==="vocabulary"?this.renderVocabulary(p,a,t.studentId,t):this.tab==="grammar"?this.renderGrammar(p,a):this.tab==="exercises"?new Fs().mount(p,{exercises:a.exercises,harakatMode:this.harakat,finalCheckMode:!1}):this.tab==="final_check"&&this.renderFinalCheck(p,t)};d()}renderIslamicSources(e){return e.map(t=>{let a=t.title;const r=Y.prefs.lang;if(t.source_type==="quran"&&t.surah_name_ru&&t.ayah_from){const i=t.ayah_to&&t.ayah_to!==t.ayah_from?`${t.ayah_from}–${t.ayah_to}`:`${t.ayah_from}`;a=I(r,"les_quran_cite").replace("{num}",String(t.surah_number??"")).replace("{name}",t.surah_name_ru).replace("{ayah}",i)}else if(t.source_type==="hadith"&&t.collection_name){const i=t.authenticity_grade==="sahih"?I(r,"les_hadith_sahih"):t.authenticity_grade||"";a=I(r,"les_hadith_cite").replace("{col}",t.collection_name).replace("{num}",t.hadith_number?`, № ${t.hadith_number}`:"").replace("{grade}",i)}return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">${l(I(Y.prefs.lang,"les_source_verified"))}</span>
                ${t.source_type==="quran"?`<span class="badge">${l(I(Y.prefs.lang,"les_reciter_husary"))}</span>`:""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${l(t.ar_text)}"
                data-source-audio="${l(t.audio_url||"")}"
                data-source-type="${l(t.source_type)}"
              >
                ${Te} <span>${l(I(Y.prefs.lang,"les_listen"))}</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${l(we(t.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${l(t.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${l(a)}</div>
          </aside>
        `}).join("")}renderDialogs(e,t,a){const r=t.sections.filter(u=>u.kind==="dialog"||u.kind==="text"),i=t.lesson.lesson_type==="reading",n=r.length>0?r.map(u=>({id:u.id,kind:u.kind==="text"||i?"text":"dialog",title:u.title,titleAr:u.title_ar,lines:t.lines.filter(h=>h.section_id===u.id)})):[{id:0,kind:i?"text":"dialog",title:i?"Текст для чтения":"Диалог урока",titleAr:null,lines:t.lines}],o=n.every(u=>u.kind==="text"),c=()=>{const u=Y.prefs.lang,h=d=>I(u,d);e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${l(h(o?"les_reading_hint":"les_dialog_hint"))}
        </p>
        ${n.map(d=>d.kind==="text"?`
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${l(d.title)}</h3>
                      ${d.titleAr?`<div class="ar small muted">${l(we(d.titleAr,this.harakat))}</div>`:""}
                    </div>
                    <div class="row" style="gap:8px">
                      ${this.showTranslation?`
                        <div class="seg-group" role="group">
                          <button type="button" class="seg-btn ${this.readingTrMode==="paragraph"?"active":""}" data-tr-mode="paragraph">${l(h("les_tr_paragraph"))}</button>
                          <button type="button" class="seg-btn ${this.readingTrMode==="sentences"?"active":""}" data-tr-mode="sentences">${l(h("les_tr_sentences"))}</button>
                        </div>
                      `:""}
                      <button type="button" class="btn sm ${this.playingSectionId===d.id?"gold":""}" data-play-scene="${d.id}">
                        ${this.playingSectionId===d.id?`${ji} <span>${l(h("les_stop"))}</span>`:`${Pi} <span>${l(h("les_play_all_text"))}</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${d.lines.map((_,p)=>`
                            <div class="reading-sentence-row ${this.activeLineId===_.id?"speaking":""}" data-line-id="${_.id}">
                              <div class="reading-sentence-num">${p+1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${l(we(_.ar_vocalized,this.harakat))}</div>
                                <div class="reading-ru-line">${l(_.ru)}</div>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `:`
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${d.lines.map(_=>`<span class="reading-sentence ${this.activeLineId===_.id?"speaking":""}" data-line-id="${_.id}" title="Нажмите, чтобы прослушать это предложение">${l(we(_.ar_vocalized,this.harakat))}</span>`).join(" ")}
                      </div>
                      ${this.showTranslation?`
                        <div class="reading-divider" aria-hidden="true"><span>${l(h("les_tr_divider"))}</span></div>
                        <div class="reading-tr-prose">
                          ${d.lines.map(_=>`<span class="reading-tr-sentence ${this.activeLineId===_.id?"speaking":""}" data-line-id="${_.id}">${l(_.ru)}</span>`).join(" ")}
                        </div>
                      `:""}
                    </div>
                  `}
                </article>
              `:`
              <div class="card" style="margin-bottom:16px">
                <div class="row" style="justify-content:space-between;margin-bottom:14px">
                  <div>
                    <h3 style="margin:0">${l(d.title)}</h3>
                    ${d.titleAr?`<div class="ar small muted">${l(we(d.titleAr,this.harakat))}</div>`:""}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId===d.id?"gold":""}" data-play-scene="${d.id}">
                    ${this.playingSectionId===d.id?`${ji} <span>${l(h("les_stop"))}</span>`:`${Pi} <span>${l(h("les_play_all_dialog"))}</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${d.lines.map(_=>{const p=_.character_id?a.get(_.character_id):void 0,m=p?.name_ru||"",f=_.speaker_name_ar||p?.name_ar||"",y=this.activeLineId===_.id;return`
                        <div class="dlg-line slot-${_.speaker_slot} ${y?"speaking":""}" data-line-id="${_.id}">
                          <div class="dlg-avatar slot-${_.speaker_slot}">
                            <span class="ar">${l((f||"أ").slice(0,1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${l(m)}</span>
                              ${f?`<span class="ar small muted">${l(we(f,this.harakat))}</span>`:""}
                            </div>
                            <div class="ar dlg-ar">${l(we(_.ar_vocalized,this.harakat))}</div>
                            ${this.showTranslation?`<div class="dlg-ru">${l(_.ru)}</div>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `).join("")}
      `,e.querySelectorAll("[data-tr-mode]").forEach(d=>{d.addEventListener("click",()=>{this.readingTrMode=d.dataset.trMode||"paragraph",c()})}),e.querySelectorAll("[data-line-id]").forEach(d=>{d.addEventListener("click",()=>{const _=Number(d.dataset.lineId),p=t.lines.find(m=>m.id===_);p&&(this.playingSectionId=null,this.activeLineId=p.id,c(),ge.speakArabic(p.ar_vocalized,p.voice,p.audio_url).then(()=>{this.activeLineId===p.id&&(this.activeLineId=null,c())}))})}),e.querySelectorAll("[data-play-scene]").forEach(d=>{d.addEventListener("click",()=>{const _=Number(d.dataset.playScene);if(this.playingSectionId===_){ge.stop(),this.playingSectionId=null,this.activeLineId=null,c();return}const p=n.find(m=>m.id===_);p&&(this.playingSectionId=_,ge.playDialogSequence(p.lines,m=>{this.activeLineId=m,m===null&&(this.playingSectionId=null),c()}))})})};c()}renderVocabulary(e,t,a,r){const i=[...new Set(t.words.map(d=>d.root).filter(d=>!!d))],n=this.rootFilter?t.words.filter(d=>d.root===this.rootFilter):t.words,o=Rr(),c=r?.practicedWordIds??new Set,u=t.words.filter(d=>c.has(d.id)).length,h=d=>I(Y.prefs.lang,d);e.innerHTML=`
      ${t.words.length>0&&r?.onPracticeLessonWords?`
        <div class="card" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
          <div>
            <b>${l(h("les_vocab_practice_title"))}</b>
            <div class="small muted"><b>${u}</b> / <b>${t.words.length}</b> (≥ 70%)</div>
          </div>
          <button type="button" class="btn sm" id="lesson-practice-words">${l(h("les_vocab_practice_btn"))}</button>
        </div>
      `:""}
      ${i.length?`
        <div class="card" style="margin-bottom:14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">${l(h("les_roots_nav"))}</div>
          <div class="row">
            <button type="button" class="seg-btn ${this.rootFilter===null?"active":""}" data-root="">${l(h("srs_filter_all"))} (${t.words.length})</button>
            ${i.map(d=>`<button type="button" class="seg-btn ${this.rootFilter===d?"active":""}" data-root="${l(d)}"><span class="ar">${l(d)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${n.map(d=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${d.part_of_speech?`<span class="badge">${l(Ar(d.part_of_speech))}</span>`:""}
                ${d.gender?`<span class="badge">${l(I(Y.prefs.lang,d.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
                ${c.has(d.id)?`<span class="badge ok">${l(h("les_in_practice"))}</span>`:""}
              </div>
              <div class="row" style="gap:6px">
                <button
                  type="button"
                  class="icon-btn ${o.has(d.id)?"fav-active":""}"
                  title="${o.has(d.id)?"Убрать из избранного":"В избранное"}"
                  data-fav-word="${d.id}"
                >${o.has(d.id)?"★":"☆"}</button>
                <button type="button" class="icon-btn" title="Прослушать слово" data-speak-word="${d.id}">
                  ${Te}
                </button>
              </div>
            </div>

            <div class="ar vocab-ar">${l(we(d.ar_vocalized,this.harakat))}</div>
            ${d.transcription?`<div class="small muted">[${l(d.transcription)}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${l(d.ru)}</div>`:""}

            <div class="vocab-meta">
              ${d.plural_ar?`<div><span class="muted">${l(h("srs_plural"))}:</span> <span class="ar" style="font-size:18px">${l(we(d.plural_ar,this.harakat))}</span></div>`:""}
              ${d.root?`<div><span class="muted">${l(h("srs_root"))}:</span> <button type="button" class="link-chip ar" data-root="${l(d.root)}">${l(d.root)}</button></div>`:""}
            </div>

            ${d.grammar_notes?`<p class="small muted" style="margin:8px 0 0" dir="ltr">${this.renderMixedArabic(d.grammar_notes)}</p>`:""}

            ${d.examples.length?`
              <div class="vocab-examples">
                ${d.examples.map(_=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${l(_.ar_vocalized)}" data-speak-we-url="${l(_.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${l(we(_.ar_vocalized,this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${Te}</span>
                    </div>
                    ${this.showTranslation?`<div class="small muted">${l(_.ru)}</div>`:""}
                  </div>
                `).join("")}
              </div>
            `:""}
          </article>
        `).join("")}
      </div>
    `,e.querySelector("#lesson-practice-words")?.addEventListener("click",()=>{r?.onPracticeLessonWords?.()}),e.querySelectorAll("[data-root]").forEach(d=>{d.addEventListener("click",()=>{const _=d.dataset.root||"";this.rootFilter=_||null,this.renderVocabulary(e,t,a,r)})}),e.querySelectorAll("[data-fav-word]").forEach(d=>{d.addEventListener("click",async()=>{const _=Number(d.dataset.favWord),p=await no(a,_,o.has(_));p?o.add(_):o.delete(_),d.textContent=p?"★":"☆",d.classList.toggle("fav-active",p)})}),e.querySelectorAll("[data-speak-word]").forEach(d=>{d.addEventListener("click",()=>{const _=Number(d.dataset.speakWord),p=t.words.find(m=>m.id===_);p&&ge.speakArabic(p.ar_vocalized,"m",p.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(d=>{d.addEventListener("click",()=>{const _=d.dataset.speakWe||"",p=d.dataset.speakWeUrl||null;ge.speakArabic(_,"m",p)})})}renderGrammar(e,t){if(!t.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=t.grammar.map(a=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${l(a.title)}</h2>
        ${a.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${l(a.title_ar)}</div>`:""}
        <div class="gram-prose">${vu(a.explanation_md)}</div>

        ${(a.tables_json||[]).map(r=>`
          <div class="table-wrap" style="margin-top:16px">
            ${r.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${l(r.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${r.headers.map(i=>`<th>${l(i)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${r.rows.map(i=>`<tr>${i.map(n=>{const o=/[\u0600-\u06FF]/.test(n),c=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(n);return o&&!c?`<td class="ar" dir="rtl" style="font-size:20px">${l(we(n,this.harakat))}</td>`:o?`<td dir="ltr">${this.renderMixedArabic(n)}</td>`:`<td>${l(n)}</td>`}).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(a.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">${l(I(Y.prefs.lang,"les_gram_compare"))}</h3>
          <div class="list-stack">
            ${a.comparisons_json.map(r=>`
              <div class="compare-box">
                <div class="compare-pair">
                  ${this.renderCompareSide(r.left)}
                  <div style="font-weight:800;color:var(--brand)">↔</div>
                  ${this.renderCompareSide(r.right)}
                </div>
                <div class="small muted" style="margin-top:6px" dir="ltr">${this.renderMixedArabic(r.note)}</div>
              </div>
            `).join("")}
          </div>
        `:""}

        ${(a.examples_json||[]).length?`
          <h3 style="margin:18px 0 8px">${l(I(Y.prefs.lang,"les_gram_examples"))}</h3>
          <div class="list-stack">
            ${a.examples_json.map(r=>`
              <div class="gram-example" data-speak-gram="${l(r.ar)}" data-speak-gram-url="${l(r.audio_url||"")}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${l(we(r.ar,this.harakat))}</div>
                  <span class="muted">${Te}</span>
                </div>
                <div class="muted small">${l(r.ru)}</div>
              </div>
            `).join("")}
          </div>
        `:""}
      </section>
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(a=>{a.addEventListener("click",()=>{ge.speakArabic(a.dataset.speakGram||"","m",a.dataset.speakGramUrl||null)})})}renderFinalCheck(e,t){const a=i=>I(Y.prefs.lang,i),r=t.bundle.exercises.filter(i=>i.type!=="pronunciation_repeat");e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">${l(a("les_final_title"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ≥ <b>${Je}%</b> (≥ <b>90%</b> — ${l(a("study_golden"))})
        </p>
        <button type="button" class="btn gold" id="start-final-check">${l(a("les_final_start"))} (${r.length})</button>
      </div>
      <div id="final-runner-slot"></div>
    `,e.querySelector("#start-final-check")?.addEventListener("click",()=>{const i=e.querySelector("#final-runner-slot");i&&new Fs().mount(i,{exercises:r,harakatMode:this.harakat,finalCheckMode:!0,onComplete:async(n,o)=>{await Xd(t.studentId,t.bundle.lesson.id,n,o.map(d=>({prompt:d.prompt,yours:d.yours,expected:d.expected}))),await t.onProgressUpdated();const c=n>=Je,u=Y.prefs.lang,h=document.createElement("div");h.className="card",h.style.marginBottom="14px",h.style.borderColor=c?"var(--ok)":"var(--danger)",h.innerHTML=`
            <span class="badge ${c?"ok":"danger-badge"}">
              ${l((c?I(u,"les_passed_badge"):I(u,"les_failed_badge")).replace("{pct}",String(n)).replace("{need}",String(Je)))}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${l((c?I(u,"les_passed_desc"):I(u,"les_failed_desc")).replace("{need}",String(Je)))}
            </p>
            <div class="row" style="gap:8px">
              ${t.bundle.words.length>0&&t.onPracticeLessonWords?`<button type="button" class="btn sm" id="final-practice-words">${l(I(u,"les_practice_words_btn"))}</button>`:""}
              <button type="button" class="btn outline sm" id="final-back-module">${l(I(u,"les_back_module_btn"))}</button>
            </div>
          `,i.prepend(h),h.querySelector("#final-practice-words")?.addEventListener("click",()=>{t.onPracticeLessonWords?.()}),h.querySelector("#final-back-module")?.addEventListener("click",()=>{ge.stop(),t.onBack()})}})})}renderMixedArabic(e){const t=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;let a="",r=0;for(const i of e.matchAll(t)){const n=i.index??0;n>r&&(a+=l(e.slice(r,n))),a+=`<span class="ar-inline" dir="rtl">${l(we(i[0],this.harakat))}</span>`,r=n+i[0].length}return r<e.length&&(a+=l(e.slice(r))),a}renderCompareSide(e){const t=/[\u0600-\u06FF]/.test(e),a=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(e);return t&&!a?`<div class="ar" dir="rtl" style="font-size:20px">${l(we(e,this.harakat))}</div>`:t?`<div dir="ltr" style="font-size:15px;line-height:1.5">${this.renderMixedArabic(e)}</div>`:`<div style="font-size:15px">${l(e)}</div>`}}const _n='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';async function wo(s){document.getElementById("ar-notif-backdrop")?.remove();const e=document.createElement("div");e.id="ar-notif-backdrop",e.className="settings-backdrop",e.innerHTML=`
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top">✕</button>
      </div>
      <div id="notif-body-slot">
        <p class="small muted">Загрузка уведомлений…</p>
      </div>
    </div>
  `,document.body.appendChild(e);const t=()=>{e.remove()};e.addEventListener("click",n=>{n.target===e&&t()}),e.querySelector("#notif-close-top")?.addEventListener("click",t);const a=e.querySelector("#notif-body-slot");if(!a)return;let r=[];const i=()=>{const n=r.filter(o=>!o.read_at).length;if(s.onUnreadChanged(n),!r.length){a.innerHTML=`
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
        ${r.map(o=>{const c=!o.read_at;return`
              <div
                class="notif-card ${c?"unread":""}"
                data-notif-id="${l(o.message_id)}"
                style="padding:12px 14px;border-radius:14px;border:1.5px solid ${c?"var(--brand)":"var(--border)"};background:${c?"var(--brand-soft)":"var(--bg)"}"
              >
                <div class="row" style="justify-content:space-between;margin-bottom:4px">
                  <div class="row" style="gap:6px">
                    ${c?'<span class="badge ok">Новое</span>':""}
                    ${o.audience_label?`<span class="badge">${l(o.audience_label)}</span>`:""}
                  </div>
                  <span class="small muted">${new Date(o.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}</span>
                </div>
                <div style="font-weight:800;margin-bottom:4px">${l(o.title)}</div>
                ${o.body?`<div class="small" style="white-space:pre-wrap;opacity:.92">${l(o.body)}</div>`:""}
                ${o.assignment_id?`<div style="margin-top:8px">
                         <button type="button" class="btn sm" data-goto-hw="${l(o.message_id)}">Открыть задание →</button>
                       </div>`:o.audience_label&&o.audience_label.includes("эфир")||o.body.includes("#live")?`<div style="margin-top:8px">
                         <button type="button" class="btn gold sm" data-goto-live="${l(o.message_id)}">📹 Войти в прямой эфир →</button>
                       </div>`:""}
              </div>
            `}).join("")}
      </div>
      <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
    `,a.querySelector("#notif-done-btn")?.addEventListener("click",t),a.querySelector("#notif-read-all")?.addEventListener("click",async()=>{await lh();const o=new Date().toISOString();r=r.map(c=>({...c,read_at:c.read_at||o})),i()}),a.querySelectorAll("[data-notif-id]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.notifId||"",u=r.find(h=>h.message_id===c);u&&!u.read_at&&(u.read_at=new Date().toISOString(),await Qa(c),i())})}),a.querySelectorAll("[data-goto-hw]").forEach(o=>{o.addEventListener("click",async c=>{c.stopPropagation();const u=o.dataset.gotoHw||"";await Qa(u),s.onUnreadChanged(r.filter(h=>!h.read_at&&h.message_id!==u).length),t(),s.onOpenHomework()})}),a.querySelectorAll("[data-goto-live]").forEach(o=>{o.addEventListener("click",async c=>{c.stopPropagation();const u=o.dataset.gotoLive||"";await Qa(u),s.onUnreadChanged(r.filter(h=>!h.read_at&&h.message_id!==u).length),t(),s.onOpenLive&&s.onOpenLive()})})};try{r=await oh(s.studentId),i()}catch(n){a.innerHTML=`<p class="small muted">Не удалось загрузить уведомления: ${l(n.message)}</p>`}}function Mp(s,e){const t=Y.prefs.lang,a=v=>I(t,v),r=e.overview,i=e.progression,n=r?.lessons??[],o=r?.chapters??[],c=r?.modules??[],u=r?.levels??[];let h=e.selectedLevelId;if(h===null||!u.some(v=>v.id===h)){const v=e.profile?.current_level_id?u.find(x=>x.id===e.profile?.current_level_id&&(!i||i.unlockedLevelIds.has(x.id))):void 0,k=u.find(x=>c.some(E=>E.level_id===x.id)&&(!i||i.unlockedLevelIds.has(x.id))),b=u.find(x=>c.some(E=>E.level_id===x.id));h=(v??k??b??u[0])?.id??null}const d=e.activeModuleId!==null?c.find(v=>v.id===e.activeModuleId):void 0,_=d?i?.modules.get(d.id):void 0;if(d&&(!_||_.unlocked)){const v=u.find(L=>L.id===d.level_id),k=o.filter(L=>L.module_id===d.id),b=k.flatMap(L=>n.filter(P=>P.chapter_id===L.id)),x=b.filter(L=>!!i?.lessons.get(L.id)?.passed).length,E=b.length>0?Math.round(x/b.length*100):0,A=Array.isArray(d.objectives)?d.objectives:[];s.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${l(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">${l(a("study_all_modules"))}</button>
        <div class="row" style="gap:8px">
          ${v?`<span class="badge">${l(v.code)} · ${l(v.title)}</span>`:""}
          <span class="badge ok">${l(a("study_credited"))}: ${x}/${b.length} (${E}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${l(d.title)}</h1>
        ${d.title_ar?`<div class="ar" style="font-size:24px;color:var(--brand)">${l(d.title_ar)}</div>`:""}
        ${d.description?`<p class="small muted" style="margin:8px 0 0">${l(d.description)}</p>`:""}
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${E}%"></div>
        </div>
        ${A.length>0&&t==="ru"?`
          <details class="mod-objectives">
            <summary class="small">${l(a("study_objectives"))} (${A.length})</summary>
            <ul>
              ${A.map(L=>`<li class="small muted">${l(String(L))}</li>`).join("")}
            </ul>
          </details>
        `:""}
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${k.map(L=>{const P=i?.chapters.get(L.id),q=!P||P.unlocked,O=n.filter(j=>j.chapter_id===L.id),re=O.filter(j=>!!i?.lessons.get(j.id)?.passed).length;return`
              <section class="card chapter-group-card ${q?"":"is-locked"}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${l(L.title)}</div>
                      ${q?P?.completed?`<span class="badge ok">${vr} <span>${l(a("study_chapter_done"))}</span></span>`:"":`<span class="badge lock-badge">${Ke} <span>${l(a("home_in_order"))}</span></span>`}
                    </div>
                    ${L.theme?`<div class="small muted">${l(L.theme)}</div>`:""}
                  </div>
                  <span class="badge ${re===O.length&&O.length>0?"ok":""}">
                    ${re}/${O.length} ${l(a("home_unit_les"))}
                  </span>
                </div>

                ${!q&&P?.lockReason?`<div class="gate-lock-note">${Ke} <span>${l(P.lockReason)}</span></div>`:""}

                <div class="list-stack" style="margin-top:10px">
                  ${O.map(j=>{const $=i?.lessons.get(j.id),U=!$||$.unlocked,S=j.lesson_type==="alphabet"?a("study_lesson_alphabet"):j.lesson_type==="reading"?a("study_lesson_reading"):a("study_lesson_dialog");return`
                        <button
                          type="button"
                          class="lesson-row-btn ${U?"":"is-locked"}"
                          data-study-lesson="${j.id}"
                          ${U?"":"disabled"}
                        >
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${l(S)}</span>
                              <span class="small muted">~${j.estimated_min} ${l(a("study_min"))}</span>
                              ${$&&$.bestScore>0?$.golden?`<span class="badge ok">${l(a("study_golden"))} · ${$.bestScore}%</span>`:$.passed?`<span class="badge ok">${l(a("study_passed"))} · ${$.bestScore}%</span>`:`<span class="badge warn">${$.bestScore}% (≥ ${Je}%)</span>`:U?"":`<span class="badge lock-badge">${Ke} <span>${l(a("home_locked"))}</span></span>`}
                            </div>
                            <div class="lesson-row-title">${l(j.title)}</div>
                            ${j.title_ar?`<div class="ar small muted lesson-row-ar">${l(j.title_ar)}</div>`:""}
                            ${!U&&q&&$?.lockReason?`<div class="small muted" style="margin-top:3px">${l($.lockReason)}</div>`:""}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">${U?"→":Ke}</span>
                        </button>
                      `}).join("")}
                </div>

                ${q&&P?`
                  <div class="chapter-gate-box">
                    <div class="chapter-gate-title">${l(a("study_chapter_gate"))}</div>
                    <div class="chapter-gate-steps">
                      <div class="gate-step-chip ${P.lessonsOk?"done":""}">
                        <span>${P.lessonsOk?"✓":"1."} ${l(a("gate_ch_lessons"))} (≥ ${Je}%): <b>${P.lessonsPassed}/${P.lessonsTotal}</b></span>
                      </div>
                      <div class="gate-step-chip ${P.wordsOk?"done":""}">
                        <span>${P.wordsOk?"✓":"2."} ${l(a("gate_ch_words"))} (≥ 70%): <b>${P.wordsPracticed}/${P.wordsTotal}</b> (${P.wordsPct}%)</span>
                      </div>
                      ${P.chapterExamId?`<div class="gate-step-chip ${P.examPassed?"done":""}">
                               <span>${P.examPassed?"✓":"3."} ${l(a("gate_ch_exam"))} (≥ 80%): <b>${l(P.examPassed?a("gate_exam_passed"):P.examReady?a("gate_exam_open"):a("home_in_order"))}</b></span>
                             </div>`:""}
                    </div>
                    <div class="row" style="margin-top:10px;gap:8px">
                      ${P.wordsTotal>0&&e.onPracticeChapterWords?`<button
                               type="button"
                               class="btn ${!P.wordsOk&&P.lessonsOk?"":"outline"} sm"
                               data-practice-chapter="${L.id}"
                             >
                               ${l(P.wordsOk?a("study_repeat_ch_words"):`${a("study_practice_ch_words")} (${a("gate_need_more").replace("{n}",String(Math.max(1,P.wordsRequired-P.wordsPracticed)))})`)}
                             </button>`:""}
                      ${P.chapterExamId&&e.onOpenExam?P.examReady?`<button
                                 type="button"
                                 class="btn ${P.examPassed?"outline":"gold"} sm"
                                 data-open-exam="${l(P.chapterExamId)}"
                               >
                                 ${l(P.examPassed?a("study_retake_ch_exam"):a("study_take_ch_exam"))}
                               </button>`:`<span class="small muted">${l(a("gate_ch_exam_hint"))}</span>`:""}
                    </div>
                  </div>
                `:""}
              </section>
            `}).join("")}
      </div>

      ${_?.moduleExamId&&e.onOpenExam?`
        <section class="card module-exam-gate-card" style="margin-top:16px">
          <div class="row" style="justify-content:space-between;gap:12px">
            <div>
              <span class="badge ${_.examPassed?"ok":_.examReady?"warn":"lock-badge"}">
                ${_.examPassed?"✓ Итоговый рубеж модуля пройден":_.examReady?"Рубеж модуля открыт":"Итоговый рубеж модуля"}
              </span>
              <h3 style="margin:8px 0 4px">${l(_.moduleExamTitle||"Итоговый экзамен модуля")}</h3>
              <p class="small muted" style="margin:0">
                ${_.examPassed?"Экзамен модуля успешно сдан (80%+). Следующий модуль программы разблокирован!":_.examReady?"Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.":`Завершите все главы модуля (${_.chaptersCompleted} из ${_.chaptersTotal}), чтобы получить допуск к итоговому экзамену модуля.`}
              </p>
            </div>
            ${_.examReady?`<button type="button" class="btn ${_.examPassed?"outline":"gold"} sm" data-open-exam="${l(_.moduleExamId)}">
                     ${_.examPassed?"Пройти ещё раз":"Сдать экзамен модуля →"}
                   </button>`:""}
          </div>
        </section>
      `:""}
    `,s.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),s.querySelectorAll("[data-study-lesson]").forEach(L=>{L.addEventListener("click",()=>{const P=Number(L.dataset.studyLesson),q=i?.lessons.get(P);if(q&&!q.unlocked)return;const O=n.find(re=>re.id===P);O&&e.onOpenLesson(O)})}),s.querySelectorAll("[data-practice-chapter]").forEach(L=>{L.addEventListener("click",()=>{const P=Number(L.dataset.practiceChapter),q=k.find(j=>j.id===P),O=i?.chapters.get(P);if(!q||!O||!e.onPracticeChapterWords)return;const re=O.unpracticedWordIds.length>0?O.unpracticedWordIds:O.wordIds;e.onPracticeChapterWords(q.title,re,O.wordIds)})}),s.querySelectorAll("[data-open-exam]").forEach(L=>{L.addEventListener("click",()=>{const P=L.dataset.openExam;P&&e.onOpenExam&&e.onOpenExam(P)})});return}const p=u.find(v=>v.id===h)??u[0],m=p?i?.levels.get(p.id):void 0,f=p?c.filter(v=>v.level_id===p.id):[],y=f.flatMap(v=>o.filter(k=>k.module_id===v.id).flatMap(k=>n.filter(b=>b.chapter_id===k.id)));s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${l(e.flash)}</div>`:""}

    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">${l(a("study_title"))}</h1>
        <p class="small muted" style="margin:0">${l(a("study_sub"))}</p>
      </div>
    </div>

    ${u.length>1?`
      <div class="level-switcher-wrap" style="margin-top:12px">
        <div class="level-pills" role="tablist" aria-label="Уровни программы">
          ${u.map(v=>{const k=c.filter(L=>L.level_id===v.id).length,b=p?.id===v.id,x=i?.levels.get(v.id),E=!x||x.unlocked,A=v.status==="published"&&k>0;return`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${b}"
                  class="level-pill ${b?"active":""} ${A?"":"soon"}"
                  data-study-level="${v.id}"
                >
                  <span class="level-pill-code">${E?"":`${Ke} `}${l(v.code)}</span>
                  <span class="level-pill-name">${l(v.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
                  ${A?`<span class="level-pill-cnt">${k} мод.</span>`:'<span class="level-pill-cnt">Скоро</span>'}
                </button>
              `}).join("")}
        </div>
      </div>
    `:""}

    ${p?`
      <div class="active-level-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ${p.status==="published"&&f.length>0?"ok":""}">
              ${p.cefr_hint?l(p.cefr_hint)+" · ":""}${p.status==="published"&&f.length>0?`${y.length} ${l(a("study_lessons_in_prog"))}`:"…"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${so(p.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${l(p.title)}</h2>
          ${p.description?`<p class="small muted" style="margin:4px 0 0">${l(p.description)}</p>`:""}
        </div>
      </div>

      ${m&&!m.unlocked&&m.lockReason?`<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${Ke} <span>${l(m.lockReason)}</span></div></div>`:""}

      ${f.length>0?`
        <div class="modules-grid">
          ${f.map(v=>{const k=i?.modules.get(v.id),b=!k||k.unlocked,x=o.filter(q=>q.module_id===v.id),E=x.flatMap(q=>n.filter(O=>O.chapter_id===q.id)),A=E.filter(q=>!!i?.lessons.get(q.id)?.passed).length,L=E.filter(q=>!!i?.lessons.get(q.id)?.golden).length,P=E.length>0?Math.round(A/E.length*100):0;return`
                <button
                  type="button"
                  class="card module-card ${b?"":"is-locked"}"
                  data-study-module="${v.id}"
                  ${b?"":"disabled"}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${x.length} ${l(a("home_unit_ch"))} · ${E.length} ${l(a("home_unit_les"))}</span>
                    ${b?k?.completed?`<span class="badge ok">${vr} <span>${l(a("home_completed"))}</span></span>`:L>0?`<span class="badge ok">${l(a("study_golden"))}: ${L}</span>`:A>0?`<span class="badge ok">${P}%</span>`:`<span class="small muted">${l(a("study_module_word"))} ${v.number}</span>`:`<span class="badge lock-badge">${Ke} <span>${l(a("home_in_order"))}</span></span>`}
                  </div>
                  <div class="module-card-title">${l(v.title)}</div>
                  ${v.title_ar?`<div class="ar module-card-ar">${l(v.title_ar)}</div>`:""}
                  ${v.description?`<p class="small muted module-card-desc">${l(v.description)}</p>`:""}

                  <div class="module-card-footer">
                    ${!b&&k?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${Ke} <span>${l(k.lockReason)}</span></div>`:""}
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${P}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">${l(a("home_passed_of"))}: <b>${A}</b> / ${E.length}</span>
                      <span class="module-card-cta">${l(a(b?"study_open_lessons":"home_locked"))}</span>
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
                  ${l(m.examPassed?a("gate_level_exam_done"):m.examReady?a("gate_level_exam_open"):a("gate_level_exam_badge"))}
                </span>
                <h3 style="margin:8px 0 4px">${l(m.levelExamTitle||a("ex_scope_level"))}</h3>
                <p class="small muted" style="margin:0">
                  ${l(m.examPassed?a("gate_level_exam_done"):m.examReady?a("gate_level_exam_open"):a("gate_complete_mods").replace("{done}",String(m.modulesCompleted)).replace("{tot}",String(m.modulesTotal)))}
                </p>
              </div>
              ${m.examReady?`<button type="button" class="btn ${m.examPassed?"outline":"gold"} sm" data-open-level-exam="${l(m.levelExamId)}">
                       ${m.examPassed?"Пройти ещё раз":"Сдать выпускной экзамен →"}
                     </button>`:""}
            </div>
          </section>
        `:""}
      `:`
        <div class="card" style="margin-top:12px">
          <p class="muted" style="margin:0">
            Модули для <b>${l(p.title)}</b> готовятся к публикации по утверждённой методической программе.
          </p>
        </div>
      `}
    `:""}
  `,s.querySelectorAll("[data-study-level]").forEach(v=>{v.addEventListener("click",()=>{e.onSelectLevel(Number(v.dataset.studyLevel))})}),s.querySelectorAll("[data-study-module]").forEach(v=>{v.addEventListener("click",()=>{const k=Number(v.dataset.studyModule),b=i?.modules.get(k);b&&!b.unlocked||(e.onSelectModule(k),window.scrollTo(0,0))})}),s.querySelector("[data-open-level-exam]")?.addEventListener("click",v=>{const k=v.currentTarget.dataset.openLevelExam;k&&e.onOpenExam&&e.onOpenExam(k)})}const Za={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function Np(s,e){s.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let t;try{t=await br()}catch(d){s.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${l(d.message)}</p></div>`;return}const a={male:{mode:t.male.mode,selected:new Set(t.male.students.filter(d=>d.on).map(d=>d.id)),query:"",inviteText:"",dirty:!1},female:{mode:t.female.mode,selected:new Set(t.female.students.filter(d=>d.on).map(d=>d.id)),query:"",inviteText:"",dirty:!1}};let r=null;const i=d=>{const _=a[d],p=t[d].students;return[_.mode==="all"?p.length:p.filter(f=>_.selected.has(f.id)).length,p.length]},n=d=>{const[_,p]=i(d);return p===0?"В этом отделении пока нет учеников":_>0?`Доступ к эфиру и ссылку получат: ${_} из ${p}`:"Никто из отделения не получит доступ к эфиру"},o=`${window.location.origin}${window.location.pathname}#live`,c=d=>{const _=a[d],p=t[d].students,m=_.mode==="selected",[f]=i(d),y=_.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${d}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${l(Za[d])}</h3>
          <span class="badge ${f>0?"ok":""}">${f} уч.</span>
        </div>

        <div class="row" style="gap:8px;margin-bottom:12px">
          <button
            type="button"
            class="seg-btn ${m?"":"active"}"
            data-lv-mode="${d}"
            data-val="all"
          >
            Всем ученикам класса
          </button>
          <button
            type="button"
            class="seg-btn ${m?"active":""}"
            data-lv-mode="${d}"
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
              data-lv-search="${d}"
              value="${l(_.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${d}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${d}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${d}">
            ${p.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':p.map(v=>{const k=y&&!v.name.toLowerCase().includes(y);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${l(v.name.toLowerCase())}"
                          ${k?"hidden":""}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${d}"
                            value="${l(v.id)}"
                            ${_.selected.has(v.id)?"checked":""}
                          />
                          <span style="font-weight:700;flex:1">${l(v.name)}</span>
                          <span class="badge">${l(v.group)}</span>
                        </label>
                      `}).join("")}
          </div>
        `:`<p class="small muted" style="margin:0 0 10px">
                 Доступ к прямому эфиру открыт всем ученикам групп этого отделения, включая новых участников.
               </p>`}

        <div
          class="small"
          data-lv-counter="${d}"
          style="font-weight:700;margin:10px 0;color:${f>0?"var(--ok)":"var(--danger)"}"
        >
          ${l(n(d))}
        </div>

        <button
          type="button"
          class="btn sm"
          data-lv-save="${d}"
          style="width:100%;margin-bottom:14px"
          ${_.dirty?"":"disabled"}
        >
          ${_.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены"}
        </button>

        <div style="padding-top:12px;border-top:1px solid var(--border)">
          <div class="small" style="font-weight:800;margin-bottom:6px">Отправить ссылку на эфир сейчас</div>
          <div class="field" style="margin-bottom:8px">
            <input
              type="text"
              maxlength="300"
              placeholder="Комментарий, например: эфир начнётся в 19:00 (необязательно)"
              data-lv-msg="${d}"
              value="${l(_.inviteText)}"
            />
          </div>
          <button
            type="button"
            class="btn gold sm"
            data-lv-send="${d}"
            style="width:100%"
            ${f>0&&!_.dirty?"":"disabled"}
          >
            ${_.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${f} уч.`}
          </button>
        </div>
      </section>
    `},u=d=>{const _=a[d],[p]=i(d),m=s.querySelector(`[data-lv-counter="${d}"]`);m&&(m.textContent=n(d),m.style.color=p>0?"var(--ok)":"var(--danger)");const f=s.querySelector(`[data-lv-save="${d}"]`);f&&(f.disabled=!_.dirty,f.textContent=_.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const y=s.querySelector(`[data-lv-send="${d}"]`);y&&(y.disabled=!(p>0&&!_.dirty),y.textContent=_.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${p} уч.`)},h=()=>{s.innerHTML=`
      ${r?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${l(r)}</b></div>`:""}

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
    `,s.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),s.querySelectorAll("[data-lv-mode]").forEach(d=>{d.addEventListener("click",()=>{const _=d.dataset.lvMode,p=d.dataset.val;a[_].mode!==p&&(a[_].mode=p,a[_].dirty=!0,h())})}),s.querySelectorAll("[data-lv-search]").forEach(d=>{d.addEventListener("input",()=>{const _=d.dataset.lvSearch;a[_].query=d.value;const p=d.value.trim().toLowerCase();s.querySelectorAll(`[data-lv-list="${_}"] .lv-student-row`).forEach(m=>{const f=m.dataset.stName||"";m.hidden=!!p&&!f.includes(p)})})}),s.querySelectorAll("[data-lv-msg]").forEach(d=>{d.addEventListener("input",()=>{const _=d.dataset.lvMsg;a[_].inviteText=d.value})}),s.querySelectorAll("[data-lv-check]").forEach(d=>{d.addEventListener("change",()=>{const _=d.dataset.lvCheck;d.checked?a[_].selected.add(d.value):a[_].selected.delete(d.value),a[_].dirty=!0,u(_)})}),s.querySelectorAll("[data-lv-bulk]").forEach(d=>{d.addEventListener("click",()=>{const _=d.dataset.sec,p=d.dataset.lvBulk==="all";s.querySelectorAll(`[data-lv-list="${_}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(m=>{m.checked=p,p?a[_].selected.add(m.value):a[_].selected.delete(m.value)}),a[_].dirty=!0,u(_)})}),s.querySelectorAll("[data-lv-save]").forEach(d=>{d.addEventListener("click",async()=>{const _=d.dataset.lvSave,p=a[_];d.disabled=!0,d.textContent="Сохранение…";try{await Ep(_,p.mode,[...p.selected]),t=await br(),p.mode=t[_].mode,p.selected=new Set(t[_].students.filter(m=>m.on).map(m=>m.id)),p.dirty=!1,r=`✓ Настройки допуска к эфиру (${Za[_]}) сохранены.`,h()}catch(m){r=`Ошибка сохранения: ${m.message}`,h()}})}),s.querySelectorAll("[data-lv-send]").forEach(d=>{d.addEventListener("click",async()=>{const _=d.dataset.lvSend,p=a[_],[m]=i(_);if(!(p.dirty||m===0)&&window.confirm(`Отправить приглашение на прямой эфир (${m} уч. · ${Za[_]})?`)){d.disabled=!0,d.textContent="Отправка…";try{const f=p.inviteText.trim(),y=(f?`${f}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${o}`,v=await Tp({title:"🔴 Прямой эфир урока в Видеоклассе",body:y,section:_});p.inviteText="",r=`✓ Приглашение на эфир отправлено допущенным ученикам (${v} уч.).`,h()}catch(f){r=`Ошибка рассылки: ${f.message}`,h()}}})})};h()}class zp{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,t){const a=t.profile?.role==="admin";if(!(a||t.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let i=[],n=[],o=[],c={quiz:[],written:[]},u={},h=[];const d=async()=>{i=await ho(t.userId,a);const m=i.filter(f=>!f.archived_at);if((!this.selectedGroupId||!i.some(f=>f.id===this.selectedGroupId))&&(this.selectedGroupId=m[0]?.id??i[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?n=await _r(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(n=await _r(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(o=await Vu(this.selectedGroupId),this.selectedAssignmentId&&!o.some(f=>f.id===this.selectedAssignmentId)?this.selectedAssignmentId=o[0]?.id??null:!this.selectedAssignmentId&&o.length>0&&(this.selectedAssignmentId=o[0].id),this.selectedAssignmentId){c=await Qu(this.selectedAssignmentId),u={};for(const f of c.written)f.files?.length&&(u[f.id]=await _o(f.files))}else c={quiz:[],written:[]},u={};this.subTab==="messages"&&(h=await eh(t.userId))},_=async()=>{try{await d(),p()}catch(m){this.flash=`Ошибка: ${m.message}`,p()}},p=()=>{const m=t.overview?.levels??[],f=i.find(v=>v.id===this.selectedGroupId)??null;e.innerHTML=`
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
              👥 Учебные группы (${i.filter(v=>!v.archived_at).length})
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
                 <b>${l(this.flash)}</b>
               </div>`:""}

        <div id="teacher-sub-slot"></div>
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>t.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>t.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>t.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(v=>{v.addEventListener("click",()=>{this.subTab=v.dataset.tTab||"groups",this.flash=null,_()})});const y=e.querySelector("#teacher-sub-slot");y&&(this.subTab==="groups"?this.renderGroupsTab(y,i,m,t.userId,_):this.subTab==="gradebook"?this.renderGradebookTab(y,i,f,m,n,_):this.subTab==="homework"?this.renderHomeworkTab(y,i,f,t.overview,o,c,u,_):this.subTab==="live_audience"?Np(y,{onEnterLiveClassroom:()=>{t.onOpenLiveClassroom&&t.onOpenLiveClassroom()}}):this.renderMessagesTab(y,i,n,h,_))};await _()}renderGroupsTab(e,t,a,r,i){e.innerHTML=`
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
                  ${a.map(n=>`<option value="${n.id}">${l(n.title)}</option>`).join("")}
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
          ${t.map(n=>{const o=a.find(u=>u.id===n.current_level_id),c=!!n.archived_at;return`
                <article class="card" style="${c?"opacity:.68":""}">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px">
                    <span class="badge ${c?"":"ok"}">${c?"В архиве":l(fa(n.section))}</span>
                    <span class="small muted">${new Date(n.created_at).toLocaleDateString("ru-RU")}</span>
                  </div>
                  <h3 style="margin:0 0 4px">${l(n.name)}</h3>
                  <div class="small muted" style="margin-bottom:12px">
                    Уровень: <b>${l(o?.title||"Любой уровень")}</b>
                  </div>

                  <div style="padding:10px 12px;border-radius:12px;background:var(--bg);border:1.5px dashed var(--brand);margin-bottom:12px">
                    <div class="small muted">Код приглашения для учеников:</div>
                    <div class="row" style="justify-content:space-between;margin-top:4px">
                      <code style="font-size:22px;font-weight:800;letter-spacing:2px;color:var(--brand)">${l(n.invite_code)}</code>
                      <div class="row" style="gap:6px">
                        <button type="button" class="btn outline sm" data-copy-code="${l(n.invite_code)}">Код</button>
                        <button type="button" class="btn outline sm" data-copy-link="${l(n.invite_code)}" title="Скопировать ссылку-приглашение">Ссылка</button>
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
    `,e.querySelector("#form-create-group")?.addEventListener("submit",async n=>{n.preventDefault();const o=new FormData(n.target),c=String(o.get("name")||"").trim(),u=String(o.get("section")||""),h=u==="male"||u==="female"?u:null,d=String(o.get("level_id")||""),_=d?Number(d):null;if(c)try{const p=await Uu({teacherId:r,name:c,section:h,currentLevelId:_});this.selectedGroupId=p.id,this.flash=`✓ Группа «${p.name}» создана! Код приглашения для учеников: ${p.invite_code}`,await i()}catch(p){this.flash=`Ошибка создания группы: ${p.message}`,await i()}}),e.querySelectorAll("[data-copy-code]").forEach(n=>{n.addEventListener("click",async()=>{const o=n.dataset.copyCode||"";try{await navigator.clipboard.writeText(o),n.textContent="✓ Код",window.setTimeout(()=>{n.textContent="Код"},1500)}catch{this.flash=`Код приглашения: ${o}`,await i()}})}),e.querySelectorAll("[data-copy-link]").forEach(n=>{n.addEventListener("click",async()=>{const o=n.dataset.copyLink||"",c=`${window.location.origin}${window.location.pathname}?invite=${encodeURIComponent(o)}`;try{await navigator.clipboard.writeText(c),n.textContent="✓ Ссылка",window.setTimeout(()=>{n.textContent="Ссылка"},1500)}catch{this.flash=`Ссылка-приглашение: ${c}`,await i()}})}),e.querySelectorAll("[data-regen-code]").forEach(n=>{n.addEventListener("click",async()=>{const o=n.dataset.regenCode||"";if(!o)return;const c=await Fu(o);this.flash=`✓ Выпущен новый код приглашения группы: ${c}`,await i()})}),e.querySelectorAll("[data-open-gradebook]").forEach(n=>{n.addEventListener("click",()=>{this.selectedGroupId=n.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,i()})}),e.querySelectorAll("[data-open-hw]").forEach(n=>{n.addEventListener("click",()=>{this.selectedGroupId=n.dataset.openHw||null,this.subTab="homework",this.flash=null,i()})}),e.querySelectorAll("[data-toggle-archive]").forEach(n=>{n.addEventListener("click",async()=>{const o=n.dataset.toggleArchive||"",c=n.dataset.archived==="1";await Bu(o,{archived_at:c?null:new Date().toISOString()}),this.flash=c?"Группа возвращена из архива.":"Группа перенесена в архив.",await i()})})}renderGradebookTab(e,t,a,r,i,n){const o=r.filter(d=>d.status==="published").sort((d,_)=>d.number-_.number);if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const c=i.reduce((d,_)=>d+_.words_learned,0),u=i.length?Math.round(c/i.length):0,h=i.reduce((d,_)=>d+_.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${t.map(d=>`<option value="${d.id}" ${d.id===a?.id?"selected":""}>${l(d.name)} · код ${l(d.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${a?`<span class="badge ok">Код входа: ${l(a.invite_code)} · ${l(fa(a.section))}</span>`:""}
        </div>
        ${a&&i.length>0&&o.length>0?`
          <div class="row" style="gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid var(--border);flex-wrap:wrap">
            <span class="small muted" style="font-weight:700">Перевести всю группу на уровень:</span>
            <select id="gb-bulk-level" class="admin-select" style="width:auto">
              ${o.map(d=>`<option value="${d.id}" ${d.id===a.current_level_id?"selected":""}>${l(d.title)}</option>`).join("")}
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
          <div style="font-size:28px;font-weight:800;color:var(--ok)">${u}</div>
        </div>
        <div class="card">
          <div class="small muted">Письменных работ ждёт проверки</div>
          <div style="font-size:28px;font-weight:800;color:${h>0?"var(--brand)":"var(--ink)"}">${h}</div>
        </div>
      </div>

      ${i.length===0?`<div class="card">
               <h3 style="margin:0 0 6px">В этой группе пока нет учеников</h3>
               <p class="small muted" style="margin:0">
                 Передайте ученикам код приглашения <b>${l(a?.invite_code||"")}</b> — после ввода кода в Личном кабинете они появятся в этом журнале.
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
              ${i.map(d=>`
                <tr>
                  <td>
                    <b>${l(d.full_name||"Ученик")}</b>
                    <div class="small muted">В группе с ${new Date(d.joined_at).toLocaleDateString("ru-RU")}</div>
                  </td>
                  <td>
                    <select class="admin-select" style="width:auto;min-width:155px;padding:4px 8px;font-size:13px" data-st-level="${d.student_id}" data-st-name="${l(d.full_name||"Ученик")}">
                      ${o.map(_=>`<option value="${_.id}" ${_.id===d.current_level_id?"selected":""}>${l(_.title)}</option>`).join("")}
                    </select>
                  </td>
                  <td>
                    <b>${d.lessons_completed}</b> (${d.golden_lessons} ⭐)
                    ${d.avg_lesson_score>0?`<div class="small muted">ср. балл ${d.avg_lesson_score}%</div>`:""}
                  </td>
                  <td>
                    <b style="color:var(--ok)">${d.words_learned}</b> / ${d.words_learning}
                  </td>
                  <td>
                    <b>${d.exams_passed}</b>
                    ${d.best_exam_score!==null?`<div class="small muted">лучший: ${d.best_exam_score}%</div>`:""}
                  </td>
                  <td>
                    <b>${d.hw_submitted}</b>
                    ${d.written_pending>0?`<span class="badge danger-badge" style="margin-left:4px">ждёт: ${d.written_pending}</span>`:""}
                  </td>
                  <td>
                    <b>${d.xp} XP</b> · 🔥 ${d.streak} дн.
                    ${d.last_active?`<div class="small muted">был(а): ${l(d.last_active)}</div>`:""}
                  </td>
                  <td>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" title="Изменить имя ученика" data-rename-student="${d.student_id}" data-rename-name="${l(d.full_name||"Ученик")}">✏️</button>
                      ${t.filter(_=>!_.archived_at&&_.id!==a?.id).length>0?`<button type="button" class="btn outline sm" title="Перевести в другую группу" data-transfer-student="${d.student_id}" data-transfer-name="${l(d.full_name||"Ученик")}">⇄</button>`:""}
                      <button type="button" class="btn outline sm" title="Написать сообщение" data-dm-student="${d.student_id}" data-dm-name="${l(d.full_name||"Ученик")}">✉️</button>
                      <button type="button" class="btn outline sm" title="Исключить из группы" data-kick-student="${d.student_id}" data-kick-name="${l(d.full_name||"Ученик")}">✕</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      `}
    `,e.querySelector("#gb-group-select")?.addEventListener("change",d=>{this.selectedGroupId=d.target.value||null,n()}),e.querySelector("#gb-apply-group-level")?.addEventListener("click",async()=>{if(!a)return;const d=e.querySelector("#gb-bulk-level"),_=Number(d?.value||0),p=o.find(m=>m.id===_)?.title||"выбранный уровень";if(_&&window.confirm(`Перевести всех учеников группы «${a.name}» (${i.length} чел.) на «${p}»?`)){try{const m=await Wu(a.id,_);this.flash=`✓ Группа «${a.name}» (${m} уч.) переведена на «${p}»!`}catch(m){this.flash=`Ошибка перевода группы: ${m.message}`}await n()}}),e.querySelectorAll("[data-st-level]").forEach(d=>{d.addEventListener("change",async()=>{const _=d.dataset.stLevel||"",p=d.dataset.stName||"Ученик",m=Number(d.value||0),f=o.find(y=>y.id===m)?.title||"выбранный уровень";if(!(!_||!m)){if(!window.confirm(`Перевести ученика «${p}» на «${f}»?`)){await n();return}try{await po(_,m),this.flash=`✓ Ученик «${p}» переведён на «${f}»!`}catch(y){this.flash=`Ошибка смены уровня: ${y.message}`}await n()}})}),e.querySelectorAll("[data-rename-student]").forEach(d=>{d.addEventListener("click",async()=>{const _=d.dataset.renameStudent||"",p=d.dataset.renameName||"";if(!_)return;const m=window.prompt("Введите правильное имя ученика:",p);if(m===null)return;const f=m.trim();if(!(!f||f===p)){try{const y=await Gu(_,f);this.flash=`✓ Имя ученика изменено на «${y}».`}catch(y){this.flash=`Ошибка изменения имени: ${y.message}`}await n()}})}),e.querySelectorAll("[data-transfer-student]").forEach(d=>{d.addEventListener("click",()=>{if(!a)return;const _=d.dataset.transferStudent||"",p=d.dataset.transferName||"Ученик",m=t.filter(v=>!v.archived_at&&v.id!==a.id);if(!_||!m.length)return;document.getElementById("transfer-student-overlay")?.remove();const f=document.createElement("div");f.id="transfer-student-overlay",f.className="settings-backdrop",f.innerHTML=`
          <div class="settings-modal" style="max-width:440px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0">⇄ Перевести ученика</h3>
              <button type="button" class="btn outline sm" id="tr-close">✕</button>
            </div>
            <p class="small muted" style="margin:0 0 12px">
              Ученик: <b style="color:var(--ink)">${l(p)}</b><br/>
              Текущая группа: <b style="color:var(--ink)">${l(a.name)}</b>
            </p>
            <div class="field">
              <label class="small">Выберите новую группу</label>
              <select id="tr-target-group" class="admin-select">
                ${m.map(v=>`<option value="${v.id}">${l(v.name)} (${l(fa(v.section))})</option>`).join("")}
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
        `;const y=()=>f.remove();f.addEventListener("click",v=>{v.target===f&&y()}),f.querySelector("#tr-close")?.addEventListener("click",y),f.querySelector("#tr-cancel")?.addEventListener("click",y),f.querySelector("#tr-confirm")?.addEventListener("click",async v=>{const k=v.currentTarget,b=f.querySelector("#tr-target-group")?.value||"",x=m.find(E=>E.id===b)?.name||"новую группу";if(b){k.disabled=!0,k.textContent="Перевод…";try{await Ku(_,a.id,b),this.flash=`✓ Ученик «${p}» переведён в группу «${x}»!`,y(),await n()}catch(E){this.flash=`Ошибка перевода: ${E.message}`,y(),await n()}}}),document.body.appendChild(f)})}),e.querySelectorAll("[data-dm-student]").forEach(d=>{d.addEventListener("click",()=>{this.dmTargetStudent={id:d.dataset.dmStudent||"",name:d.dataset.dmName||"Ученик"},this.subTab="messages",n()})}),e.querySelectorAll("[data-kick-student]").forEach(d=>{d.addEventListener("click",()=>{if(!a)return;const _=d.dataset.kickStudent||"",p=d.dataset.kickName||"Ученик";if(!_)return;document.getElementById("kick-student-overlay")?.remove();const m=document.createElement("div");m.id="kick-student-overlay",m.className="settings-backdrop",m.innerHTML=`
          <div class="settings-modal" style="max-width:420px">
            <div class="row" style="justify-content:space-between;margin-bottom:10px">
              <h3 style="margin:0;color:var(--danger)">Исключить из группы?</h3>
              <button type="button" class="btn outline sm" id="kick-close">✕</button>
            </div>
            <p class="small" style="margin:0 0 10px;line-height:1.5">
              Вы точно хотите исключить ученика <b>«${l(p)}»</b> из группы <b>«${l(a.name)}»</b>?
            </p>
            <p class="small muted" style="margin:0 0 16px">
              Его пройденные уроки и слова останутся в профиле, но он больше не будет видеть задания и рейтинг этой группы.
            </p>
            <div class="row" style="justify-content:flex-end;gap:8px">
              <button type="button" class="btn outline sm" id="kick-cancel">Отмена</button>
              <button type="button" class="btn sm" id="kick-confirm" style="background:var(--danger);border-color:var(--danger);color:#fff">Да, исключить</button>
            </div>
          </div>
        `;const f=()=>m.remove();m.addEventListener("click",y=>{y.target===m&&f()}),m.querySelector("#kick-close")?.addEventListener("click",f),m.querySelector("#kick-cancel")?.addEventListener("click",f),m.querySelector("#kick-confirm")?.addEventListener("click",async y=>{const v=y.currentTarget;v.disabled=!0,v.textContent="Исключение…";try{await Hu(a.id,_),this.flash=`Ученик «${p}» исключён из группы «${a.name}».`}catch(k){this.flash=`Ошибка исключения: ${k.message}`}f(),await n()}),document.body.appendChild(m)})})}renderHomeworkTab(e,t,a,r,i,n,o,c){if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const u=(r?.levels??[]).filter($=>$.status==="published").sort(($,U)=>$.number-U.number),h=(r?.modules??[]).filter($=>$.status==="published"),d=(r?.chapters??[]).filter($=>$.status==="published"),_=(r?.lessons??[]).filter($=>$.status==="published"),p=new Map(_.map($=>[$.id,$])),m=(a?.current_level_id&&u.some($=>$.id===a.current_level_id)?a.current_level_id:u[0]?.id)??null,f=($,U)=>{if(!$)return'<p class="small muted" style="margin:6px 0">Нет доступных опубликованных уроков.</p>';const S=h.filter(N=>N.level_id===$).sort((N,X)=>(N.sort??N.number)-(X.sort??X.number));return S.length?S.map(N=>{const H=d.filter(C=>C.module_id===N.id).sort((C,ae)=>(C.sort??C.number)-(ae.sort??ae.number)).map(C=>{const ae=_.filter(_e=>_e.chapter_id===C.id).sort((_e,M)=>(_e.sort??_e.number)-(M.sort??M.number));if(!ae.length)return"";const pe=ae.map(_e=>_e.id).join(",");return`
                <div style="margin:8px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;gap:8px;margin-bottom:6px">
                    <span class="small" style="font-weight:700;color:var(--brand)">${l(C.title)}</span>
                    <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" data-hw-toggle-ch="${pe}">
                      Вся глава
                    </button>
                  </div>
                  <div style="display:grid;gap:5px">
                    ${ae.map(_e=>`
                          <label class="row small" style="gap:8px;cursor:pointer;align-items:flex-start;line-height:1.35">
                            <input type="checkbox" class="hw-lesson-cb" value="${_e.id}" ${U.has(_e.id)?"checked":""} style="margin-top:2px;width:16px;height:16px;accent-color:var(--brand);flex-shrink:0" />
                            <span>${l(_e.title)}</span>
                          </label>
                        `).join("")}
                  </div>
                </div>
              `}).join("");return H?`
            <div style="margin-bottom:10px">
              <div class="small muted" style="font-weight:800;text-transform:uppercase;letter-spacing:.03em;margin-bottom:4px">
                ${l(N.title)}
              </div>
              ${H}
            </div>
          `:""}).join(""):'<p class="small muted" style="margin:6px 0">В этом уровне пока нет опубликованных модулей.</p>'},y=$=>{const U=$.lesson_ids?.length?$.lesson_ids:$.lesson_id?[$.lesson_id]:[];if(!U.length)return"";if(U.length===1){const X=p.get(U[0]);return X?`<div class="small muted">Урок: ${l(X.title)}</div>`:""}const S=U.map(X=>p.get(X)).filter(Boolean).map(X=>`Ур. ${X.number}`),N=S.length?S.join(", "):`${U.length} ур.`;return`<div class="small muted">Уроки (${U.length}): ${l(N)}</div>`},v=i.find($=>$.id===this.selectedAssignmentId)??null,k=t.filter($=>!$.archived_at);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Группа для домашних заданий:</label>
            <select id="hw-group-select" class="admin-select">
              ${t.map($=>`<option value="${$.id}" ${$.id===a?.id?"selected":""}>${l($.name)}</option>`).join("")}
            </select>
          </div>
          <span class="badge">Всего заданий группы: ${i.length}</span>
        </div>

        <details style="margin-top:12px">
          <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
            + Назначить новое домашнее задание группе «${l(a?.name||"")}»
          </summary>
          <form id="form-create-hw" class="admin-form-box">
            ${k.length>1?`
              <div class="field" style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--surface);margin-bottom:12px">
                <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                  <label class="small" style="margin:0;font-weight:700">Отправить группам *</label>
                  <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" id="hw-target-groups-all">
                    Выбрать все группы (${k.length})
                  </button>
                </div>
                <div class="row" style="gap:12px;flex-wrap:wrap">
                  ${k.map($=>`
                        <label class="row small" style="gap:6px;cursor:pointer">
                          <input type="checkbox" class="hw-target-group-cb" value="${l($.id)}" ${$.id===a?.id?"checked":""} style="width:16px;height:16px;accent-color:var(--brand)" />
                          <span><b>${l($.name)}</b></span>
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
                  ${Du.map($=>`<option value="${$}">${l(us[$])}</option>`).join("")}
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
                      ${u.map($=>`<option value="${$.id}" ${$.id===m?"selected":""}>${l($.title)}</option>`).join("")}
                    </select>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" id="hw-lessons-clear">По всему уровню</button>
                      <button type="button" class="btn outline sm" id="hw-lessons-all">Выбрать все</button>
                    </div>
                  </div>
                  <div id="hw-lessons-list" style="max-height:300px;overflow-y:auto;padding-right:4px">
                    ${f(m,new Set)}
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
              ${i.map($=>{const U=$.id===v?.id;return`
                    <div class="admin-item-row" style="cursor:pointer;border-color:${U?"var(--brand)":"var(--border)"};background:${U?"var(--brand-soft)":"var(--bg)"}" data-pick-asg="${$.id}">
                      <div>
                        <div class="row" style="gap:6px;margin-bottom:4px">
                          <span class="badge">${l(us[$.type]||$.type)}</span>
                          ${$.due_date?`<span class="small muted">до ${l($.due_date)}</span>`:""}
                        </div>
                        <b>${l($.title)}</b>
                        ${y($)}
                      </div>
                      <button type="button" class="btn outline sm" title="Удалить задание" data-del-asg="${$.id}">🗑</button>
                    </div>
                  `}).join("")}
            </div>
          </section>

          <!-- Правая колонка: работы учеников по выбранному заданию -->
          <section class="card">
            ${v?`
              <div class="row" style="justify-content:space-between;margin-bottom:8px">
                <span class="badge ok">${l(us[v.type])}</span>
                ${v.due_date?`<span class="small muted">Срок: <b>${l(v.due_date)}</b></span>`:""}
              </div>
              <h3 style="margin:0 0 6px">${l(v.title)}</h3>
              ${v.instructions?`<p class="small muted" style="margin:0 0 14px">${l(v.instructions)}</p>`:""}

              ${v.type==="written"?this.renderWrittenSubmissionsReview(n.written,o):this.renderQuizSubmissionsReview(n.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",$=>{this.selectedGroupId=$.target.value||null,this.selectedAssignmentId=null,c()});const b=new Set,x=e.querySelector("#hw-lessons-summary"),E=e.querySelector("#hw-lessons-list"),A=e.querySelector("#hw-level-filter"),L=()=>{if(!x)return;if(b.size===0){x.textContent="По всему уровню группы (нажмите, чтобы выбрать конкретные уроки)",x.style.color="var(--text)";return}const $=[...b].map(N=>p.get(N)).filter(Boolean).sort((N,X)=>(N.sort??N.number)-(X.sort??X.number)),U=$.slice(0,6).map(N=>`Ур. ${N.number}`).join(", "),S=$.length>6?` и ещё ${$.length-6}`:"";x.textContent=`✓ Выбрано уроков: ${b.size} (${U}${S})`,x.style.color="var(--brand)"},P=()=>{E&&(E.querySelectorAll(".hw-lesson-cb").forEach($=>{$.addEventListener("change",()=>{const U=Number($.value);$.checked?b.add(U):b.delete(U),L()})}),E.querySelectorAll("[data-hw-toggle-ch]").forEach($=>{$.addEventListener("click",()=>{const U=($.dataset.hwToggleCh||"").split(",").map(Number).filter(N=>Number.isFinite(N)&&N>0),S=U.every(N=>b.has(N));for(const N of U)S?b.delete(N):b.add(N);E.querySelectorAll(".hw-lesson-cb").forEach(N=>{N.checked=b.has(Number(N.value))}),L()})}))};P(),A?.addEventListener("change",()=>{const $=Number(A.value)||null;E&&(E.innerHTML=f($,b),P())}),e.querySelector("#hw-lessons-clear")?.addEventListener("click",()=>{b.clear(),E?.querySelectorAll(".hw-lesson-cb").forEach($=>{$.checked=!1}),L()}),e.querySelector("#hw-lessons-all")?.addEventListener("click",()=>{E?.querySelectorAll(".hw-lesson-cb").forEach($=>{$.checked=!0,b.add(Number($.value))}),L()});const q=e.querySelector("#hw-type-select"),O=e.querySelector("#hw-qcount-field"),re=e.querySelector("#hw-ref-field"),j=()=>{const $=(q?.value||"written")==="written";O&&(O.style.display=$?"none":""),re&&(re.style.display=$?"":"none")};j(),q?.addEventListener("change",j),e.querySelector("#hw-target-groups-all")?.addEventListener("click",()=>{const $=Array.from(e.querySelectorAll(".hw-target-group-cb")),U=$.every(S=>S.checked);$.forEach(S=>{S.checked=!U||S.value===a?.id})}),e.querySelector("#form-create-hw")?.addEventListener("submit",async $=>{if($.preventDefault(),!a)return;const U=new FormData($.target),S=String(U.get("title")||"").trim(),N=String(U.get("type")||"written")||"written",X=[...b],H=X.length>0?X[0]:null,C=Number(U.get("question_count")||8),ae=String(U.get("due_date")||"").trim()||null,pe=String(U.get("instructions")||"").trim(),_e=String(U.get("ref_body")||"").trim(),M=U.get("notify")!==null;if(!S)return;const ee=Array.from(e.querySelectorAll(".hw-target-group-cb:checked")).map(ue=>ue.value),te=ee.length>0?ee:[a.id];let J=null;for(const ue of te){const ce=await Ju({groupId:ue,lessonId:H,lessonIds:X,title:S,type:N,questionCount:C,instructions:pe,dueDate:ae,refBody:_e,notify:M});ue===a.id&&(J=ce)}J&&(this.selectedAssignmentId=J.id),this.flash=te.length>1?`✓ Домашнее задание «${S}» опубликовано сразу для ${te.length} групп${M?" и отправлено ученикам в уведомления":""}!`:`✓ Домашнее задание «${S}» опубликовано${M?" и отправлено ученикам в уведомления":""}!`,await c()}),e.querySelectorAll("[data-pick-asg]").forEach($=>{$.addEventListener("click",U=>{U.target.closest("[data-del-asg]")||(this.selectedAssignmentId=$.dataset.pickAsg||null,c())})}),e.querySelectorAll("[data-del-asg]").forEach($=>{$.addEventListener("click",async U=>{U.stopPropagation();const S=$.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await Yu(S),this.selectedAssignmentId===S&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await c())})}),e.querySelectorAll("[data-review-ws]").forEach($=>{$.addEventListener("click",async()=>{const U=$.dataset.reviewWs||"",S=$.dataset.status||"checked",X=e.querySelector(`#ws-comment-${U}`)?.value||"";await Xu({submissionId:U,status:S,comment:X}),this.flash=S==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await c()})}),e.querySelectorAll("[data-save-qcomment]").forEach($=>{$.addEventListener("click",async()=>{const U=$.dataset.saveQcomment||"",S=e.querySelector(`#qz-comment-${U}`);await Zu(U,S?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await c()})})}renderWrittenSubmissionsReview(e,t){return e.length?`
      <div class="list-stack">
        ${e.map(a=>{const r=t[a.id]??[],i=a.status==="checked"?'<span class="badge ok">✓ Зачтено</span>':a.status==="redo"?'<span class="badge danger-badge">↻ На доработку</span>':'<span class="badge">⏳ Ждёт проверки</span>';return`
              <div style="padding:14px;border-radius:14px;border:1px solid var(--border);background:var(--bg)">
                <div class="row" style="justify-content:space-between;margin-bottom:6px">
                  <b>${l(a.profiles?.full_name||"Ученик")}</b>
                  <div class="row" style="gap:6px">
                    ${a.late?'<span class="badge danger-badge">Сдано после срока</span>':""}
                    ${i}
                  </div>
                </div>
                <div class="small muted" style="margin-bottom:8px">
                  Отправлено: ${new Date(a.updated_at).toLocaleString("ru-RU")}
                </div>
                ${a.note?`<div style="padding:10px 12px;border-radius:10px;background:var(--surface);border:1px solid var(--border);margin-bottom:10px;white-space:pre-wrap">${l(a.note)}</div>`:""}
                ${r.length?`<div class="small muted" style="margin-bottom:6px">Прикреплённые фото тетради / файлы (${r.length}):</div>
                       <div class="row" style="gap:10px;margin-bottom:10px">
                         ${r.map(n=>n.name.toLowerCase().endsWith(".pdf")?`<a href="${l(n.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${l(n.name)}</a>`:`<a href="${l(n.url)}" target="_blank" rel="noopener" title="Открыть фото в полном размере">
                                    <img src="${l(n.url)}" alt="${l(n.name)}" style="width:96px;height:96px;object-fit:cover;border-radius:10px;border:1.5px solid var(--border)" />
                                  </a>`).join("")}
                       </div>`:""}
                <div class="field" style="margin-bottom:8px">
                  <input
                    id="ws-comment-${a.id}"
                    value="${l(a.teacher_comment||"")}"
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
              <b>${l(t.profiles?.full_name||"Ученик")}</b>
              <span class="badge ${t.score>=75?"ok":"danger-badge"}">Результат: ${t.score}%</span>
            </div>
            <div class="small muted" style="margin-bottom:8px">
              Сдано: ${new Date(t.submitted_at).toLocaleString("ru-RU")}
            </div>
            <div class="row" style="gap:8px">
              <input
                id="qz-comment-${t.id}"
                value="${l(t.teacher_comment||"")}"
                placeholder="Комментарий преподавателя..."
                style="flex:1;padding:8px 11px;border-radius:10px;border:1px solid var(--border);background:var(--surface)"
              />
              <button type="button" class="btn outline sm" data-save-qcomment="${t.id}">Сохранить</button>
            </div>
          </div>
        `).join("")}
      </div>
    `:'<p class="small muted" style="margin:0">Пока никто из учеников не прошёл этот тест.</p>'}renderMessagesTab(e,t,a,r,i){const n=this.dmTargetStudent;e.innerHTML=`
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
                ${n?`<option value="student:${l(n.id)}" selected>Лично ученику: ${l(n.name)}</option>`:""}
                ${t.filter(o=>!o.archived_at).map(o=>`<option value="group:${o.id}">Группа: ${l(o.name)}</option>`).join("")}
                <option value="section:male">Все мужские группы (братья)</option>
                <option value="section:female">Все женские группы (сёстры)</option>
                <option value="all:">Все ученики моих групп</option>
                ${a.filter(o=>!n||o.student_id!==n.id).map(o=>`<option value="student:${o.student_id}">Лично: ${l(o.full_name||"Ученик")}</option>`).join("")}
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
          <h3 style="margin:0 0 10px">История отправленных уведомлений (${r.length})</h3>
          ${r.length===0?'<p class="small muted" style="margin:0">Вы ещё не отправляли объявлений ученикам.</p>':`
            <div class="list-stack" style="max-height:420px;overflow-y:auto">
              ${r.map(o=>`
                <div style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;margin-bottom:4px">
                    <span class="badge">${l(o.audience_label||o.audience)}</span>
                    <span class="small muted">${new Date(o.created_at).toLocaleString("ru-RU")}</span>
                  </div>
                  <b>${l(o.title)}</b>
                  ${o.body?`<div class="small muted" style="margin-top:4px;white-space:pre-wrap">${l(o.body)}</div>`:""}
                </div>
              `).join("")}
            </div>
          `}
        </section>
      </div>
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.target),u=String(c.get("audience_combo")||"all:"),[h,d]=u.split(":"),_=h||"all",p=d||null,m=String(c.get("title")||"").trim(),f=String(c.get("body")||"").trim();if(!m)return;const y=await mr({title:m,body:f,audience:_,audienceRef:p});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${m}» отправлено (получателей: ${y}).`,await i()})}}const Dp=new yh,Up=new qp,Bp=new fp,mn=new zp,is=new Lp;let va=null;function Ir(s){const e=document.getElementById("chat-open-btn");e&&(e.innerHTML=`${Cr}${s>0?`<span class="bell-badge">${s>9?"9+":s}</span>`:""}`)}function Hs(){va&&(va(),va=null)}function Fp(){Hs(),g.userId&&(va=fo(async()=>{if(!g.userId)return;const s=await mo();g.unreadChat=s,Ir(s)}))}const fn=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function ko(s){switch(s.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function xo(s){if(window.location.hash.includes("type=recovery"))return;const e=s==="home"?"":`#${s}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const gn=ko(window.location.hash),g={loading:!0,tab:fn?"profile":gn.tab,practiceSubTab:gn.practiceSub??"words",overview:null,progression:null,focusExamId:null,autoStartPlacement:!1,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,unreadChat:0,authMode:"signin",passwordRecoveryMode:fn,flash:null};function Hp(s,e){return s==="admin"?I(e,"role_admin"):s==="teacher"?I(e,"role_teacher"):I(e,"role_student")}function le(s,e){ge.stop(),g.tab==="live"&&s!=="live"&&is.unmount(),e?.practiceSub&&(g.practiceSubTab=e.practiceSub),(e?.resetModule||s==="study"&&g.tab==="study")&&(g.activeModuleId=null),g.activeLesson=null,g.activeSkill=null,g.tab=s,xo(s),fe(),window.scrollTo(0,0)}async function rs(){if(g.userId){const{data:s}=await w.from("profiles").select("*").eq("id",g.userId).maybeSingle();s&&(g.profile=s)}g.progression=await Pa(g.overview,g.userId,g.profile)}function Ra(){Y.openModal({userId:g.userId,userEmail:g.userEmail,profile:g.profile,onProfileNameUpdated:s=>{g.profile&&(g.profile.full_name=s),fe()},onLanguageChanged:async s=>{if(g.profile&&(g.profile.lang=s),g.overview=await $r(s),g.progression=await Pa(g.overview,g.userId,g.profile),g.activeLesson){const e=g.overview.lessons.find(t=>t.id===g.activeLesson.lesson.id)??g.activeLesson.lesson;g.activeLesson=await Sr(e,!0,s)}fe()},onSignOut:async()=>{await w.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,Lt(),Hs(),g.flash=I(Y.prefs.lang,"auth_signed_out"),fe()},onAccountDeleted:async()=>{g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,Lt(),Hs(),g.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",le("home")}})}const ja="arabic_room_pending_invite_v1";function Wp(){try{const s=new URLSearchParams(window.location.search),e=(s.get("invite")||"").trim().toUpperCase();if(e&&e.length>=4){localStorage.setItem(ja,e),s.delete("invite");const t=s.toString();history.replaceState(null,"",`${window.location.pathname}${t?`?${t}`:""}${window.location.hash}`)}}catch{}}function $o(){try{return(localStorage.getItem(ja)||"").trim().toUpperCase()}catch{return""}}function vn(){try{localStorage.removeItem(ja)}catch{}}let It=0,Is=null;function bn(s){if(!g.userId||!g.overview){Is=s;return}if(Is=null,s.lessonId){const e=g.overview.lessons.find(t=>t.id===s.lessonId);e?qa(e,"study"):le("study");return}if(s.examId){g.focusExamId=s.examId,le("exams");return}switch(s.target){case"chat":g.userId&&go({userId:g.userId,userName:g.profile?.full_name||void 0,initialRoomId:s.roomId,onUnreadChanged:e=>{g.unreadChat=e,Ir(e)}});return;case"live":le("live");return;case"exams":le("exams");return;case"study":le("study");return;case"practice":le("practice");return;case"homework":case"profile":le("profile");return;case"notifications":default:g.userId&&wo({studentId:g.userId,onUnreadChanged:e=>{g.unreadNotifications=e,fe()},onOpenHomework:()=>le("profile"),onOpenLive:()=>le("live")});return}}async function Bt(){const s=++It;Wp(),mu({onOAuthCompleted:()=>{g.flash=null,Bt()},onInviteCodeReceived:e=>{try{localStorage.setItem(ja,e)}catch{}Bt()},onPushTapped:e=>{bn(e)}}),Y.init(),g.loading=!0,fe();try{const{data:e}=await w.auth.getSession(),t=e.session?.user??null;if(g.userId=t?.id??null,g.userEmail=t?.email??null,t&&g.flash===I(Y.prefs.lang,"auth_signed_out")&&(g.flash=null),!t){g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,Lt(),Hs();const c=new URLSearchParams(window.location.search),u=c.get("error_description")||c.get("error");u&&(g.flash=`Ошибка входа через Google: ${u}`,history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`));return}const a=await w.from("profiles").select("*").eq("id",t.id).maybeSingle();if(s!==It)return;g.profile=a.data??null;try{const c=localStorage.getItem("arabic_room_preauth_lang");if(c&&Ut.some(u=>u.code===c)&&(Y.prefs.lang=c,g.profile))if(g.profile.lang!==c){g.profile.lang=c;const{error:u}=await w.from("profiles").update({lang:c}).eq("id",t.id);u||localStorage.removeItem("arabic_room_preauth_lang")}else localStorage.removeItem("arabic_room_preauth_lang")}catch{}if(s!==It)return;Y.syncFromProfile(g.profile);const r=Y.prefs.lang,[i,n,o]=await Promise.all([$r(r),w.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",t.id).is("read_at",null),mo()]);if(s!==It||(g.overview=i,g.progression=await Pa(i,g.userId,g.profile),s!==It))return;g.unreadNotifications=n.count??0,g.unreadChat=o,Fp(),eo(t.id)}catch(e){if(s!==It)return;g.flash=`Ошибка загрузки данных: ${e.message}`}finally{if(s===It&&(g.loading=!1,fe(),Is&&g.userId&&g.overview)){const e=Is;Is=null,bn(e)}}}async function qa(s,e){if(g.progression&&!g.progression.bypassLocks){const t=g.progression.lessons.get(s.id);if(t&&!t.unlocked){g.flash=t.lockReason||"Этот урок откроется после прохождения предыдущего этапа.",fe();return}}if(yp(s.id),g.activeLessonReturnTab=e??(g.tab==="home"?"home":"study"),g.overview){const t=g.overview.chapters.find(a=>a.id===s.chapter_id);if(t){g.activeModuleId=t.module_id;const a=g.overview.modules.find(r=>r.id===t.module_id);a&&(g.selectedLevelId=a.level_id)}}g.loading=!0,fe();try{g.activeLesson=await Sr(s,!1,Y.prefs.lang)}catch(t){g.flash=`Не удалось открыть урок: ${t.message}`}finally{g.loading=!1,fe(),window.scrollTo(0,0)}}async function Gp(s){g.loading=!0,fe();try{const e=(g.overview?.lessons??[]).map(h=>h.id),t=g.progression&&!g.progression.bypassLocks?e.filter(h=>g.progression.unlockedLessonIds.has(h)):e;let a=w.from("exercises").select("*").eq("skill",s).eq("status","published").eq("is_exam_pool",!1);t.length>0&&(a=a.in("lesson_id",t));const{data:r,error:i}=await a.order("sort").limit(48);if(i)throw i;const n=[...r??[]];for(let h=n.length-1;h>0;h--){const d=Math.floor(Math.random()*(h+1));[n[h],n[d]]=[n[d],n[h]]}const o=n.slice(0,12),c=Y.prefs.lang;let u=o;if(c!=="ru"&&o.length>0){const{data:h}=await w.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",c).eq("status","published").in("entity_id",o.map(d=>String(d.id)));if(h?.length){const d=new Map;for(const _ of h)_.text&&d.set(`${_.entity_id}:${_.field}`,_.text);u=o.map(_=>({..._,prompt_ru:d.get(`${_.id}:prompt_ru`)??d.get(`${_.id}:text`)??_.prompt_ru,explanation:d.get(`${_.id}:explanation`)??_.explanation,payload:Er(_.payload,d.get(`${_.id}:payload_json`))}))}}u.length===0?(g.flash="В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».",g.activeSkill=null,g.skillExercises=[]):(g.flash=null,g.activeSkill=s,g.skillExercises=u)}catch(e){g.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{g.loading=!1,fe()}}function fe(){const s=document.getElementById("app");if(!s)return;const e=g.profile,t=Y.prefs.lang,a=e?.role==="teacher"||e?.role==="admin",r=e?.role==="admin",i=a||e?.study_mode==="group",n=!g.userId||g.passwordRecoveryMode,o=!!(g.profile?.onboarding_completed_at||g.profile?.study_mode==="group"||(g.profile?.xp??0)>0),c=!!(!n&&g.profile&&g.profile.role==="student"&&(!o||$o())),u=n||c,h=g.tab==="teacher"||g.tab==="admin"?"profile":g.tab;s.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span class="brand-title">Arabic Room</span>
        </div>

        ${u||!i?"":`<button
                 type="button"
                 class="topbar-live-pill ${g.tab==="live"?"active":""}"
                 data-goto-tab="live"
                 title="${l(a?I(t,"nav_live_teacher"):I(t,"nav_live_student"))}"
               >
                 ${rp}
                 <span>${l(a?I(t,"nav_live_teacher"):I(t,"nav_live_student"))}</span>
               </button>`}

        ${g.userEmail&&!u?`<span class="topbar-user-meta small muted">${l(e?.full_name||g.userEmail)} · <b>${l(Hp(e?.role,t))}</b></span>`:""}

        ${g.userId&&!u&&i?`<button type="button" class="bell-btn" id="chat-open-btn" title="Чат" aria-label="Чат">
                 ${Cr}
                 ${g.unreadChat>0?`<span class="bell-badge">${g.unreadChat>9?"9+":g.unreadChat}</span>`:""}
               </button>
               <button type="button" class="bell-btn" id="notif-bell-btn" title="${l(I(t,"notifications"))}" aria-label="${l(I(t,"notifications"))}">
                 ${_n}
                 ${g.unreadNotifications>0?`<span class="bell-badge">${g.unreadNotifications>9?"9+":g.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${l(I(t,"settings"))}" aria-label="${l(I(t,"settings"))}">
          ${bu}
        </button>
      </div>

      ${g.activeLesson||u?"":`
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${g.tab==="home"?"active":""}" data-goto-tab="home">
            ${an}<span>${l(I(t,"nav_home"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="study"?"active":""}" data-goto-tab="study">
            ${rn}<span>${l(I(t,"nav_study"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="practice"?"active":""}" data-goto-tab="practice">
            ${nn}<span>${l(I(t,"nav_practice"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="exams"?"active":""}" data-goto-tab="exams">
            ${on}<span>${l(I(t,"nav_exams"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="profile"?"active":""}" data-goto-tab="profile">
            ${ln}<span>${l(I(t,"nav_profile"))}</span>
          </button>
          ${a?`<button type="button" class="nav-tab ${g.tab==="teacher"?"active":""}" data-goto-tab="teacher">
                   ${vo}<span>${l(I(t,"nav_teacher"))}</span>
                 </button>`:""}
          ${r?`<button type="button" class="nav-tab ${g.tab==="admin"?"active":""}" data-goto-tab="admin">
                   ${bo}<span>${l(I(t,"nav_admin"))}</span>
                 </button>`:""}
        </nav>
      `}
    </header>

    <main class="container ${g.activeLesson?"container-lesson":""} ${u?"container-auth-gate":""}" id="main-slot"></main>

    ${g.activeLesson||u?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${h==="home"?"active":""}" data-goto-tab="home">
          ${an}
          <span>${l(I(t,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${h==="study"?"active":""}" data-goto-tab="study">
          ${rn}
          <span>${l(I(t,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${h==="practice"?"active":""}" data-goto-tab="practice">
          ${nn}
          <span>${l(I(t,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${h==="exams"?"active":""}" data-goto-tab="exams">
          ${on}
          <span>${l(I(t,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${h==="profile"?"active":""}" data-goto-tab="profile">
          ${ln}
          <span>${l(I(t,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,s.querySelector("#brand-home")?.addEventListener("click",()=>{le("home",{resetModule:!0})}),s.querySelector("#chat-open-btn")?.addEventListener("click",()=>{g.userId&&go({userId:g.userId,userName:g.profile?.full_name||void 0,onUnreadChanged:m=>{g.unreadChat=m,Ir(m)}})}),s.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{g.userId&&wo({studentId:g.userId,onUnreadChanged:m=>{g.unreadNotifications=m;const f=document.getElementById("notif-bell-btn");f&&(f.innerHTML=`${_n}${m>0?`<span class="bell-badge">${m>9?"9+":m}</span>`:""}`)},onOpenHomework:()=>{le("profile")},onOpenLive:()=>{le("live")}})}),s.querySelector("#settings-btn")?.addEventListener("click",Ra),s.querySelectorAll("[data-goto-tab]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.gotoTab||"home";le(f)})});const d=s.querySelector("#main-slot");if(!d)return;if(g.loading){d.innerHTML=`<div class="card"><p class="muted" style="margin:0">${l(I(t,"loading"))}</p></div>`;return}if(n){ba(d);return}if(c){Kp(d);return}if(g.activeLesson&&g.overview){const m=g.activeLesson;new jp().mount(d,{bundle:m,characters:g.overview.characters,studentId:g.userId,initialHarakat:g.profile?.harakat_mode||"full",practicedWordIds:g.progression?.practicedWordIds,onPracticeLessonWords:()=>{const f=m.words.map(y=>y.id);Wi({title:`Слова урока: ${m.lesson.title}`,targetWordIds:f,fallbackAllWordIds:[...g.progression?.unlockedWordIds??f],harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await rs(),fe()}})},onBack:()=>{g.activeLesson=null,g.tab=g.activeLessonReturnTab,xo(g.tab),fe()},onProgressUpdated:async()=>{await rs()}});return}const _=(m,f,y)=>{Wi({title:`Слова главы: ${m}`,targetWordIds:f,fallbackAllWordIds:y,harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await rs(),fe()}})},p=m=>{g.focusExamId=m,le("exams")};if(g.tab==="home")kp(d,{userId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onOpenLesson:m=>qa(m,"home"),onOpenModuleInStudy:(m,f)=>{g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(f)?.unlocked===!1||(g.selectedLevelId=m,g.activeModuleId=f,le("study"))},onOpenStudyAll:()=>le("study",{resetModule:!0}),onOpenDailyNorm:()=>le("practice",{practiceSub:"words"}),onOpenPlacement:()=>{g.autoStartPlacement=!0,le("exams")},onOpenExams:()=>le("exams"),onOpenExamId:p,onPracticeChapterWords:_,onOpenLive:()=>le("live"),onOpenTeacher:()=>le("teacher"),onOpenAdmin:()=>le("admin")});else if(g.tab==="study")Mp(d,{overview:g.overview,profile:g.profile,progression:g.progression,selectedLevelId:g.selectedLevelId,activeModuleId:g.activeModuleId,flash:g.flash,onSelectLevel:m=>{g.selectedLevelId=m,g.activeModuleId=null,fe()},onSelectModule:m=>{m!==null&&g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(m)?.unlocked===!1||(g.activeModuleId=m,fe())},onOpenLesson:m=>qa(m,"study"),onPracticeChapterWords:_,onOpenExam:p});else if(g.tab==="practice"){const m=!!(g.progression&&!g.progression.bypassLocks);Rp(d,{subTab:g.practiceSubTab,activeSkill:g.activeSkill,skillExercises:g.skillExercises,studentId:g.userId,profile:g.profile,harakatMode:g.profile?.harakat_mode||"full",unlockedWordIds:m?g.progression.unlockedWordIds:null,unlockedLessonsCount:m?g.progression.unlockedLessonIds.size:void 0,totalLessonsCount:g.overview?.lessons.length,wordsSrsView:Up,onChangeSubTab:f=>{g.practiceSubTab=f,g.activeSkill=null,fe()},onStartSkill:f=>Gp(f),onClearActiveSkill:()=>{g.activeSkill=null,fe()},onRequireSignIn:()=>le("profile"),onProfileUpdated:async()=>{await rs()}})}else if(g.tab==="exams")Bp.mount(d,{studentId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,focusExamId:g.focusExamId,onClearFocusExam:()=>{g.focusExamId=null},autoStartPlacement:g.autoStartPlacement,onClearAutoStartPlacement:()=>{g.autoStartPlacement=!1},harakatMode:g.profile?.harakat_mode||"full",onRequireSignIn:()=>le("profile"),onProfileUpdated:async()=>{await rs()},onPlacementApplied:(m,f)=>{m&&(g.selectedLevelId=m,g.activeModuleId=null),g.flash=`${I(Y.prefs.lang,"ex_diag_applied")}: ${f}!`,le("study")}});else if(g.tab==="live"){if(!i){d.innerHTML=`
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
      `,d.querySelector("#solo-live-goto-profile")?.addEventListener("click",()=>le("profile")),d.querySelector("#solo-live-goto-home")?.addEventListener("click",()=>le("home"));return}is.mount(d,{userId:g.userId,profile:g.profile,onRequireSignIn:()=>{is.unmount(),le("profile")},onOpenJoinGroup:()=>{is.unmount(),le("profile")},onOpenAudienceSettings:()=>{is.unmount(),mn.selectSubTab("live_audience"),le("teacher")}})}else g.tab==="teacher"?g.userId?a?mn.mount(d,{userId:g.userId,profile:g.profile,overview:g.overview,onOpenLiveClassroom:()=>le("live"),onOpenCourses:()=>le("study",{resetModule:!0}),onOpenExams:()=>le("exams")}):So(d,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):ba(d):g.tab==="admin"?Vp(d):ba(d)}function So(s,e){s.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${l(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,s.querySelector("#denied-go-home")?.addEventListener("click",()=>le("home"))}function Kp(s){const e=Y.prefs.lang,t=$o();s.innerHTML=`
    ${g.flash?`<div class="card" style="margin:0 auto 16px;max-width:720px;border-color:var(--brand)">${l(g.flash)}</div>`:""}
    <div class="onboarding-wrap">
      <div class="auth-gate-hero">
        <div class="auth-gate-emblem">ض</div>
        <h1 class="auth-gate-title">${l(I(e,"ob_title"))}</h1>
        <p class="auth-gate-subtitle">${l(I(e,"ob_subtitle"))}</p>
      </div>

      ${t?`<div class="card" style="border-color:var(--brand);text-align:center;padding:12px 16px">
               <b>${l(I(e,"ob_invite_detected"))}</b>
             </div>`:""}

      <div class="onboarding-grid">
        <section class="card onboarding-card ${t?"":"onboarding-card-featured"}">
          <div class="onboarding-icon">🧭</div>
          <h3 style="margin:0 0 8px">${l(I(e,"ob_solo_title"))}</h3>
          <p class="small muted" style="margin:0 0 18px;flex:1">${l(I(e,"ob_solo_desc"))}</p>
          <button type="button" class="btn ${t?"outline":""}" id="ob-choose-solo" style="width:100%">
            ${l(I(e,"ob_solo_cta"))}
          </button>
        </section>

        <section class="card onboarding-card ${t?"onboarding-card-featured":""}">
          <div class="onboarding-icon">🎓</div>
          <h3 style="margin:0 0 8px">${l(I(e,"ob_group_title"))}</h3>
          <p class="small muted" style="margin:0 0 14px;flex:1">${l(I(e,"ob_group_desc"))}</p>
          <form id="ob-group-form" style="display:flex;flex-direction:column;gap:10px">
            <input
              name="invite_code"
              value="${l(t)}"
              maxlength="12"
              required
              autocomplete="off"
              style="text-transform:uppercase;letter-spacing:2px;font-weight:700;text-align:center"
              placeholder="${l(I(e,"ob_code_placeholder"))}"
            />
            <button type="submit" class="btn ${t?"":"outline"}" style="width:100%">
              ${l(I(e,"ob_code_submit"))}
            </button>
          </form>
        </section>
      </div>

      <p class="small muted" style="text-align:center;margin:0">${l(I(e,"ob_footer_note"))}</p>
    </div>
  `,s.querySelector("#ob-choose-solo")?.addEventListener("click",async a=>{const r=a.currentTarget;r.disabled=!0,vn();const i=new Date().toISOString();if(g.userId){const{error:n}=await w.rpc("complete_onboarding",{p_mode:"solo"});if(n){r.disabled=!1,g.flash=`Не удалось сохранить выбор: ${n.message}`,fe();return}g.profile&&(g.profile.study_mode="solo",g.profile.onboarding_completed_at=i)}g.flash=null,le("home")}),s.querySelector("#ob-group-form")?.addEventListener("submit",async a=>{a.preventDefault();const r=a.currentTarget,i=r.querySelector('button[type="submit"]'),n=new FormData(r),o=String(n.get("invite_code")||"").trim().toUpperCase();if(!o)return;i&&(i.disabled=!0);const{error:c}=await w.rpc("join_group",{p_code:o});if(c){i&&(i.disabled=!1),g.flash=`Не удалось присоединиться к группе: ${c.message}`,fe();return}vn();const u=new Date().toISOString();g.userId&&(await w.rpc("complete_onboarding",{p_mode:"group"}),g.profile&&(g.profile.study_mode="group",g.profile.onboarding_completed_at=u)),g.flash="✓ Вы успешно присоединились к учебной группе преподавателя!",le("home")})}function ba(s){if(g.passwordRecoveryMode){s.innerHTML=`
      ${g.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${l(g.flash)}</div>`:""}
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
    `,s.querySelector("#cancel-recovery")?.addEventListener("click",()=>{g.passwordRecoveryMode=!1,g.flash=null,window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),fe()});return}if(!g.userEmail||!g.userId){const e=g.authMode==="signup",t=g.authMode==="forgot",a=Y.prefs.lang;s.innerHTML=`
      ${g.flash?`<div class="auth-flash">${l(g.flash)}</div>`:""}
      <div class="auth-gate-wrap">
        <div class="auth-gate-left">
          <div class="auth-gate-hero">
            <div class="auth-gate-emblem">ض</div>
            <h1 class="auth-gate-title">Arabic Room</h1>
            <p class="auth-gate-subtitle">${l(I(a,"auth_subtitle"))}</p>
          </div>

          <div class="auth-lang-box">
            <div class="auth-lang-label">${l(I(a,"auth_choose_lang"))}</div>
            <div class="auth-lang-bar" role="group" aria-label="${l(I(a,"auth_choose_lang"))}">
              ${Ut.map(r=>`<button type="button" class="auth-lang-pill ${a===r.code?"active":""}" data-auth-lang="${r.code}">${l(r.native)}</button>`).join("")}
            </div>
          </div>
        </div>

        <section class="card auth-gate-card">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0">
              ${l(t?I(a,"auth_title_forgot"):e?I(a,"auth_title_signup"):I(a,"auth_title_signin"))}
            </h3>
            ${t?`<button class="btn outline sm" type="button" id="back-to-signin">${l(I(a,"auth_back_signin"))}</button>`:`<button class="btn outline sm" type="button" id="toggle-auth">
                     ${l(e?I(a,"auth_toggle_signin"):I(a,"auth_toggle_signup"))}
                   </button>`}
          </div>
          <p class="small muted" style="margin:0 0 14px">
            ${l(t?I(a,"auth_desc_forgot"):I(a,"auth_desc_signin"))}
          </p>
          ${t?"":`<button class="btn-google" type="button" id="google-auth-btn">
                   <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                     <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                     <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                     <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                     <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                   </svg>
                   <span>${l(I(a,"auth_btn_google"))}</span>
                 </button>
                 ${Xn()==="ios"?`<button class="btn-apple" type="button" id="apple-auth-btn" style="margin-top:8px">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                          </svg>
                          <span>Sign in with Apple</span>
                        </button>`:""}
                 <div class="auth-divider"><span>${l(I(a,"auth_or_email"))}</span></div>`}
          <form id="auth-form">
            ${e?`<div class="field"><label class="small">${l(I(a,"auth_label_name"))}</label><input name="full_name" required minlength="2" placeholder="Ясир Ахмадов" /></div>`:""}
            <div class="field"><label class="small">${l(I(a,"auth_label_email"))}</label><input name="email" type="email" required placeholder="name@example.com" /></div>
            ${t?"":`<div class="field"><label class="small">${l(I(a,"auth_label_pass"))}</label><input name="password" type="password" required minlength="6" placeholder="••••••••" /></div>`}
            <button class="btn" type="submit" style="width:100%">
              ${l(t?I(a,"auth_btn_forgot"):e?I(a,"auth_btn_signup"):I(a,"auth_btn_signin"))}
            </button>
            ${!e&&!t?`<div class="row" style="justify-content:space-between;margin-top:12px">
                     <button type="button" class="btn outline sm" id="goto-forgot">${l(I(a,"auth_forgot_link"))}</button>
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${l(I(a,"auth_privacy"))}</a>
                   </div>`:`<div style="text-align:center;margin-top:12px">
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${l(I(a,"auth_privacy"))}</a>
                   </div>`}
          </form>
        </section>
      </div>
    `,s.querySelectorAll("[data-auth-lang]").forEach(r=>{r.addEventListener("click",()=>{const i=r.dataset.authLang;if(i){Y.prefs.lang=i;try{localStorage.setItem("arabic_room_prefs_v1",JSON.stringify(Y.prefs)),localStorage.setItem("arabic_room_preauth_lang",i)}catch{}document.documentElement.lang=i,fe()}})}),s.querySelector("#google-auth-btn")?.addEventListener("click",async r=>{const i=r.currentTarget;i.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",Y.prefs.lang)}catch{}const{error:n}=await Ii("google");n&&(i.disabled=!1,g.flash=`Не удалось войти через Google: ${n}`,fe())}),s.querySelector("#apple-auth-btn")?.addEventListener("click",async r=>{const i=r.currentTarget;i.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",Y.prefs.lang)}catch{}const{error:n}=await Ii("apple");n&&(i.disabled=!1,g.flash=`Не удалось войти через Apple: ${n}`,fe())}),s.querySelector("#toggle-auth")?.addEventListener("click",()=>{g.authMode=g.authMode==="signin"?"signup":"signin",g.flash=null,fe()}),s.querySelector("#goto-forgot")?.addEventListener("click",()=>{g.authMode="forgot",g.flash=null,fe()}),s.querySelector("#back-to-signin")?.addEventListener("click",()=>{g.authMode="signin",g.flash=null,fe()}),s.querySelector("#guest-open-settings")?.addEventListener("click",Ra),s.querySelector("#guest-open-live")?.addEventListener("click",()=>le("live"));return}s.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',Op(s,{userId:g.userId,userEmail:g.userEmail,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onSignOut:async()=>{await w.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,Lt(),Hs(),g.flash=I(Y.prefs.lang,"auth_signed_out"),fe()},onOpenSettings:Ra,onOpenLive:()=>le("live"),onOpenTeacher:()=>le("teacher"),onOpenAdmin:()=>le("admin"),onOpenTab:e=>{g.flash=null,le(e)},onOpenLesson:e=>{g.flash=null,qa(e,"profile")},onProfileRefresh:async()=>{await rs()}})}function Vp(s){if(g.profile?.role==="admin"){Dp.mount(s,{profile:g.profile,onCurriculumChanged:async()=>{g.overview=await $r(Y.prefs.lang),g.progression=await Pa(g.overview,g.userId,g.profile)},onOpenExamsManager:()=>le("exams"),onOpenLiveConfig:()=>le("live"),onOpenPlatformSettings:Ra});return}if(!g.userId){ba(s);return}So(s,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async s=>{const e=s.target;if(e.id==="auth-form"){s.preventDefault();const t=new FormData(e),a=String(t.get("email")||"").trim(),r=String(t.get("password")||""),i=String(t.get("full_name")||"").trim();if(g.authMode==="forgot"){const n=`${window.location.origin}${window.location.pathname}`,{error:o}=await w.auth.resetPasswordForEmail(a,{redirectTo:n});g.flash=o?`Не удалось отправить письмо: ${o.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",g.authMode="signin",fe();return}if(g.authMode==="signup"){const{error:n}=await w.auth.signUp({email:a,password:r,options:{data:{full_name:i,lang:Y.prefs.lang}}});g.flash=n?`Ошибка регистрации: ${n.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:n}=await w.auth.signInWithPassword({email:a,password:r});g.flash=n?`Ошибка входа: ${n.message}`:null}await Bt()}else if(e.id==="new-password-form"){s.preventDefault();const t=new FormData(e),a=String(t.get("new_password")||""),r=String(t.get("confirm_password")||"");if(a.length<6){g.flash="Пароль должен содержать не менее 6 символов.",fe();return}if(a!==r){g.flash="Введённые пароли не совпадают.",fe();return}const{error:i}=await w.auth.updateUser({password:a});if(i){g.flash=`Ошибка обновления пароля: ${i.message}`,fe();return}g.passwordRecoveryMode=!1,g.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await Bt()}else if(e.id==="join-group-form"){s.preventDefault();const t=new FormData(e),a=String(t.get("code")||"").trim();if(!a)return;const{error:r}=await w.rpc("join_group",{p_code:a});g.flash=r?`Ошибка: ${r.message}`:"Вы успешно присоединились к учебной группе!",await Bt()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const s=ko(window.location.hash);s.practiceSub&&(g.practiceSubTab=s.practiceSub),g.tab!==s.tab&&(g.tab==="live"&&s.tab!=="live"&&is.unmount(),g.activeLesson=null,g.activeSkill=null,g.tab=s.tab,fe())});w.auth.onAuthStateChange((s,e)=>{if(s==="PASSWORD_RECOVERY"){g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",fe();return}s==="SIGNED_IN"&&e?.user&&(g.flash=null,window.location.search.includes("code=")&&history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`),g.userId!==e.user.id&&Bt())});Bt();export{Tr as W};
