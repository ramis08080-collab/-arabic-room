(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const n of i.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&a(n)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();const Un=Symbol.for("@supabase/supabase-js.traceContextExtractor");function Dn(){return globalThis[Un]}function zs(s,e){var t={};for(var a in s)Object.prototype.hasOwnProperty.call(s,a)&&e.indexOf(a)<0&&(t[a]=s[a]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,a=Object.getOwnPropertySymbols(s);r<a.length;r++)e.indexOf(a[r])<0&&Object.prototype.propertyIsEnumerable.call(s,a[r])&&(t[a[r]]=s[a[r]]);return t}function Bn(s,e,t,a){function r(i){return i instanceof t?i:new t(function(n){n(i)})}return new(t||(t=Promise))(function(i,n){function o(h){try{u(a.next(h))}catch(d){n(d)}}function c(h){try{u(a.throw(h))}catch(d){n(d)}}function u(h){h.done?i(h.value):r(h.value).then(o,c)}u((a=a.apply(s,e||[])).next())})}const Fn=s=>s?(...e)=>s(...e):(...e)=>fetch(...e);class Ia extends Error{constructor(e,t="FunctionsError",a){super(e),this.name=t,this.context=a}toJSON(){return{name:this.name,message:this.message,context:this.context}}}class Hn extends Ia{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class Za extends Ia{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class er extends Ia{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var ha;(function(s){s.Any="any",s.ApNortheast1="ap-northeast-1",s.ApNortheast2="ap-northeast-2",s.ApSouth1="ap-south-1",s.ApSoutheast1="ap-southeast-1",s.ApSoutheast2="ap-southeast-2",s.CaCentral1="ca-central-1",s.EuCentral1="eu-central-1",s.EuWest1="eu-west-1",s.EuWest2="eu-west-2",s.EuWest3="eu-west-3",s.SaEast1="sa-east-1",s.UsEast1="us-east-1",s.UsWest1="us-west-1",s.UsWest2="us-west-2"})(ha||(ha={}));class Wn{constructor(e,{headers:t={},customFetch:a,region:r=ha.Any}={}){this.url=e,this.headers=t,this.region=r,this.fetch=Fn(a)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e){return Bn(this,arguments,void 0,function*(t,a={}){var r,i;let n,o,c;try{const{headers:u,method:h,body:d,signal:_,timeout:p}=a;let m={},{region:f}=a;f||(f=this.region);const b=new URL(`${this.url}/${t}`);f&&f!=="any"&&(m["x-region"]=f,b.searchParams.set("forceFunctionRegion",f));let v;const w=!!u&&Object.keys(u).some(j=>j.toLowerCase()==="content-type");d&&!w?typeof Blob<"u"&&d instanceof Blob||d instanceof ArrayBuffer?(m["Content-Type"]=d.type||"application/octet-stream",v=d):typeof d=="string"?(m["Content-Type"]="text/plain",v=d):typeof FormData<"u"&&d instanceof FormData?v=d:(m["Content-Type"]="application/json",v=JSON.stringify(d)):d&&typeof d!="string"&&!(typeof Blob<"u"&&d instanceof Blob)&&!(d instanceof ArrayBuffer)&&!(typeof FormData<"u"&&d instanceof FormData)?v=JSON.stringify(d):v=d;let y=_;p&&(o=new AbortController,n=setTimeout(()=>o.abort(),p),_?(y=o.signal,c=()=>o.abort(),_.addEventListener("abort",c)):y=o.signal);const S=yield this.fetch(b.toString(),{method:h||"POST",headers:Object.assign(Object.assign(Object.assign({},m),this.headers),u),body:v,signal:y}).catch(j=>{throw new Hn(j)}),T=S.headers.get("x-relay-error");if(T&&T==="true")throw new Za(S);if(!S.ok)throw new er(S);let A=((r=S.headers.get("Content-Type"))!==null&&r!==void 0?r:"text/plain").split(";")[0].trim().toLowerCase(),R;return A==="application/json"?R=yield S.json():A==="application/octet-stream"||A==="application/pdf"?R=yield S.blob():A==="text/event-stream"?R=S:A==="multipart/form-data"?R=yield S.formData():R=yield S.text(),{data:R,error:null,response:S}}catch(u){return{data:null,error:u,response:u instanceof er||u instanceof Za?u.context:void 0}}finally{n&&clearTimeout(n),c&&((i=a.signal)===null||i===void 0||i.removeEventListener("abort",c))}})}}var $t=class extends Error{constructor(s){super(s.message),this.name="PostgrestError",this.details=s.details,this.hint=s.hint,this.code=s.code}toJSON(){return{name:this.name,message:this.message,details:this.details,hint:this.hint,code:this.code}}};const qi=3,tr=s=>Math.min(1e3*2**s,3e4),Kn=[520,503],Ii=["GET","HEAD","OPTIONS"];function Jt(s){"@babel/helpers - typeof";return Jt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Jt(s)}function Vn(s,e){if(Jt(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var a=t.call(s,e);if(Jt(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function Gn(s){var e=Vn(s,"string");return Jt(e)=="symbol"?e:e+""}function Jn(s,e,t){return(e=Gn(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function sr(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(s);e&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(s,r).enumerable})),t.push.apply(t,a)}return t}function rt(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?sr(Object(t),!0).forEach(function(a){Jn(s,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):sr(Object(t)).forEach(function(a){Object.defineProperty(s,a,Object.getOwnPropertyDescriptor(t,a))})}return s}function ar(s,e){return new Promise(t=>{if(e?.aborted){t();return}const a=setTimeout(()=>{e?.removeEventListener("abort",r),t()},s);function r(){clearTimeout(a),t()}e?.addEventListener("abort",r)})}function Yn(s,e,t,a){return!(!a||t>=qi||!Ii.includes(s)||!Kn.includes(e))}async function Ci(s,e,t,a){let r=0;for(;;){const c=rt({},t.headers);r>0&&(c["X-Retry-Count"]=String(r));let u;try{u=await s(e,{method:t.method,headers:c,body:t.body,signal:t.signal})}catch(h){var i;if(h?.name==="AbortError"||h?.code==="ABORT_ERR"||h?.name==="TimeoutError"&&(!((i=t.signal)===null||i===void 0)&&i.aborted)||!Ii.includes(t.method))throw h;if(a&&r<qi){const d=tr(r);r++,await ar(d,t.signal);continue}throw h}if(Yn(t.method,u.status,r,a)){var n,o;const h=(n=(o=u.headers)===null||o===void 0?void 0:o.get("Retry-After"))!==null&&n!==void 0?n:null,d=h!==null?Math.max(0,parseInt(h,10)||0)*1e3:tr(r);await u.text(),r++,await ar(d,t.signal);continue}return u}}var Qn=class{constructor(s){var e,t,a,r,i;this.shouldThrowOnError=!1,this.retryEnabled=!0,this.method=s.method,this.url=s.url,this.headers=new Headers(s.headers),this.schema=s.schema,this.body=s.body,this.shouldThrowOnError=(e=s.shouldThrowOnError)!==null&&e!==void 0?e:!1,this.signal=s.signal,this.isMaybeSingle=(t=s.isMaybeSingle)!==null&&t!==void 0?t:!1,this.shouldStripNulls=(a=s.shouldStripNulls)!==null&&a!==void 0?a:!1,this.urlLengthLimit=(r=s.urlLengthLimit)!==null&&r!==void 0?r:8e3,this.retryEnabled=(i=s.retry)!==null&&i!==void 0?i:!0,s.fetch?this.fetch=s.fetch:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}stripNulls(){if(this.headers.get("Accept")==="text/csv")throw new Error("stripNulls() cannot be used with csv()");return this.shouldStripNulls=!0,this}setHeader(s,e){return this.headers=new Headers(this.headers),this.headers.set(s,e),this}retry(s){return this.retryEnabled=s,this}then(s,e){var t=this;if(this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers.set("Accept-Profile",this.schema):this.headers.set("Content-Profile",this.schema)),this.method!=="GET"&&this.method!=="HEAD"&&this.headers.set("Content-Type","application/json"),this.shouldStripNulls){const n=this.headers.get("Accept");n==="application/vnd.pgrst.object+json"?this.headers.set("Accept","application/vnd.pgrst.object+json;nulls=stripped"):(!n||n==="application/json")&&this.headers.set("Accept","application/vnd.pgrst.array+json;nulls=stripped")}const a=this.fetch;let i=(async()=>{const n={};t.headers.forEach((c,u)=>{n[u]=c});const o=await Ci(a,t.url.toString(),{method:t.method,headers:n,body:JSON.stringify(t.body,(c,u)=>typeof u=="bigint"?u.toString():u),signal:t.signal},t.retryEnabled);return await t.processResponse(o)})();return this.shouldThrowOnError||(i=i.catch(n=>{var o;let c="",u="",h="";const d=n?.cause;if(d){var _,p,m,f;const w=(_=d?.message)!==null&&_!==void 0?_:"",y=(p=d?.code)!==null&&p!==void 0?p:"";c=`${(m=n?.name)!==null&&m!==void 0?m:"FetchError"}: ${n?.message}`,c+=`

Caused by: ${(f=d?.name)!==null&&f!==void 0?f:"Error"}: ${w}`,y&&(c+=` (${y})`),d?.stack&&(c+=`
${d.stack}`)}else{var b;c=(b=n?.stack)!==null&&b!==void 0?b:""}const v=this.url.toString().length;return n?.name==="AbortError"||n?.code==="ABORT_ERR"?(h="",u="Request was aborted (timeout or manual cancellation)",v>this.urlLengthLimit&&(u+=`. Note: Your request URL is ${v} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)):(d?.name==="HeadersOverflowError"||d?.code==="UND_ERR_HEADERS_OVERFLOW")&&(h="",u="HTTP headers exceeded server limits (typically 16KB)",v>this.urlLengthLimit&&(u+=`. Your request URL is ${v} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),{success:!1,error:{message:`${(o=n?.name)!==null&&o!==void 0?o:"FetchError"}: ${n?.message}`,details:c,hint:u,code:h},data:null,count:null,status:0,statusText:""}})),i.then(s,e)}async processResponse(s){var e=this;let t=null,a=null,r=null,i=s.status,n=s.statusText;if(s.ok){var o,c;if(e.method!=="HEAD"){var u;const p=await s.text();if(p!=="")if(e.headers.get("Accept")==="text/csv")a=p;else if(e.headers.get("Accept")&&(!((u=e.headers.get("Accept"))===null||u===void 0)&&u.includes("application/vnd.pgrst.plan+text")))a=p;else try{a=JSON.parse(p)}catch{if(t={message:p},a=null,e.shouldThrowOnError)throw new $t({message:p,details:"",hint:"",code:""})}}const d=(o=e.headers.get("Prefer"))===null||o===void 0?void 0:o.match(/count=(exact|planned|estimated)/),_=(c=s.headers.get("content-range"))===null||c===void 0?void 0:c.split("/");if(d&&_&&_.length>1&&(r=parseInt(_[1])),e.isMaybeSingle&&Array.isArray(a))if(a.length>1){if(t={code:"PGRST116",details:`Results contain ${a.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},a=null,r=null,i=406,n="Not Acceptable",e.shouldThrowOnError){var h;throw new $t(rt(rt({},t),{},{hint:(h=t.hint)!==null&&h!==void 0?h:""}))}}else a.length===1?a=a[0]:a=null}else{const d=await s.text();try{t=JSON.parse(d),Array.isArray(t)&&s.status===404&&(a=[],t=null,i=200,n="OK")}catch{s.status===404&&d===""?(i=204,n="No Content"):t={message:d}}if(t&&e.shouldThrowOnError)throw new $t(t)}return{success:t===null,error:t,data:a,count:r,status:i,statusText:n}}returns(){return this}overrideTypes(){return this}},Xn=class extends Qn{throwOnError(){return super.throwOnError()}select(s){let e=!1;const t=(s??"*").split("").map(a=>/\s/.test(a)&&!e?"":(a==='"'&&(e=!e),a)).join("");return this.url.searchParams.set("select",t),this.headers.append("Prefer","return=representation"),this}order(s,{ascending:e=!0,nullsFirst:t,foreignTable:a,referencedTable:r=a}={}){const i=r?`${r}.order`:"order",n=this.url.searchParams.get(i);return this.url.searchParams.set(i,`${n?`${n},`:""}${s}.${e?"asc":"desc"}${t===void 0?"":t?".nullsfirst":".nullslast"}`),this}limit(s,{foreignTable:e,referencedTable:t=e}={}){const a=typeof t>"u"?"limit":`${t}.limit`;return this.url.searchParams.set(a,`${s}`),this}range(s,e,{foreignTable:t,referencedTable:a=t}={}){const r=typeof a>"u"?"offset":`${a}.offset`,i=typeof a>"u"?"limit":`${a}.limit`;return this.url.searchParams.set(r,`${s}`),this.url.searchParams.set(i,`${e-s+1}`),this}abortSignal(s){return this.signal=s,this}single(){return this.headers.set("Accept","application/vnd.pgrst.object+json"),this}maybeSingle(){return this.isMaybeSingle=!0,this}csv(){return this.headers.set("Accept","text/csv"),this}geojson(){return this.headers.set("Accept","application/geo+json"),this}explain({analyze:s=!1,verbose:e=!1,settings:t=!1,buffers:a=!1,wal:r=!1,format:i="text"}={}){var n;const o=[s?"analyze":null,e?"verbose":null,t?"settings":null,a?"buffers":null,r?"wal":null].filter(Boolean).join("|"),c=(n=this.headers.get("Accept"))!==null&&n!==void 0?n:"application/json";return this.headers.set("Accept",`application/vnd.pgrst.plan+${i}; for="${c}"; options=${o};`),i==="json"?this:this}rollback(){return this.headers.append("Prefer","tx=rollback"),this}returns(){return this}maxAffected(s){return this.headers.append("Prefer","handling=strict"),this.headers.append("Prefer",`max-affected=${s}`),this}};const rr=new RegExp("[,()]");var bt=class extends Xn{throwOnError(){return super.throwOnError()}eq(s,e){return this.url.searchParams.append(s,`eq.${e}`),this}neq(s,e){return this.url.searchParams.append(s,`neq.${e}`),this}gt(s,e){return this.url.searchParams.append(s,`gt.${e}`),this}gte(s,e){return this.url.searchParams.append(s,`gte.${e}`),this}lt(s,e){return this.url.searchParams.append(s,`lt.${e}`),this}lte(s,e){return this.url.searchParams.append(s,`lte.${e}`),this}like(s,e){return this.url.searchParams.append(s,`like.${e}`),this}likeAllOf(s,e){return this.url.searchParams.append(s,`like(all).{${e.join(",")}}`),this}likeAnyOf(s,e){return this.url.searchParams.append(s,`like(any).{${e.join(",")}}`),this}ilike(s,e){return this.url.searchParams.append(s,`ilike.${e}`),this}ilikeAllOf(s,e){return this.url.searchParams.append(s,`ilike(all).{${e.join(",")}}`),this}ilikeAnyOf(s,e){return this.url.searchParams.append(s,`ilike(any).{${e.join(",")}}`),this}regexMatch(s,e){return this.url.searchParams.append(s,`match.${e}`),this}regexIMatch(s,e){return this.url.searchParams.append(s,`imatch.${e}`),this}is(s,e){return this.url.searchParams.append(s,`is.${e}`),this}isDistinct(s,e){return this.url.searchParams.append(s,`isdistinct.${e}`),this}in(s,e){const t=Array.from(new Set(e)).map(a=>typeof a=="string"&&rr.test(a)?`"${a}"`:`${a}`).join(",");return this.url.searchParams.append(s,`in.(${t})`),this}notIn(s,e){const t=Array.from(new Set(e)).map(a=>typeof a=="string"&&rr.test(a)?`"${a}"`:`${a}`).join(",");return this.url.searchParams.append(s,`not.in.(${t})`),this}contains(s,e){return typeof e=="string"?this.url.searchParams.append(s,`cs.${e}`):Array.isArray(e)?this.url.searchParams.append(s,`cs.{${e.join(",")}}`):this.url.searchParams.append(s,`cs.${JSON.stringify(e)}`),this}containedBy(s,e){return typeof e=="string"?this.url.searchParams.append(s,`cd.${e}`):Array.isArray(e)?this.url.searchParams.append(s,`cd.{${e.join(",")}}`):this.url.searchParams.append(s,`cd.${JSON.stringify(e)}`),this}rangeGt(s,e){return this.url.searchParams.append(s,`sr.${e}`),this}rangeGte(s,e){return this.url.searchParams.append(s,`nxl.${e}`),this}rangeLt(s,e){return this.url.searchParams.append(s,`sl.${e}`),this}rangeLte(s,e){return this.url.searchParams.append(s,`nxr.${e}`),this}rangeAdjacent(s,e){return this.url.searchParams.append(s,`adj.${e}`),this}overlaps(s,e){return typeof e=="string"?this.url.searchParams.append(s,`ov.${e}`):this.url.searchParams.append(s,`ov.{${e.join(",")}}`),this}textSearch(s,e,{config:t,type:a}={}){let r="";a==="plain"?r="pl":a==="phrase"?r="ph":a==="websearch"&&(r="w");const i=t===void 0?"":`(${t})`;return this.url.searchParams.append(s,`${r}fts${i}.${e}`),this}match(s){return Object.entries(s).filter(([e,t])=>t!==void 0).forEach(([e,t])=>{this.url.searchParams.append(e,`eq.${t}`)}),this}not(s,e,t){return this.url.searchParams.append(s,`not.${e}.${t}`),this}or(s,{foreignTable:e,referencedTable:t=e}={}){const a=t?`${t}.or`:"or";return this.url.searchParams.append(a,`(${s})`),this}filter(s,e,t){return this.url.searchParams.append(s,`${e}.${t}`),this}},Zn=class{constructor(s,{headers:e={},schema:t,fetch:a,urlLengthLimit:r=8e3,retry:i}){this.url=s,this.headers=new Headers(e),this.schema=t,this.fetch=a,this.urlLengthLimit=r,this.retry=i}cloneRequestState(){return{url:new URL(this.url.toString()),headers:new Headers(this.headers)}}select(s,e){const{head:t=!1,count:a}=e??{},r=t?"HEAD":"GET";let i=!1;const n=(s??"*").split("").map(u=>/\s/.test(u)&&!i?"":(u==='"'&&(i=!i),u)).join(""),{url:o,headers:c}=this.cloneRequestState();return o.searchParams.set("select",n),a&&c.append("Prefer",`count=${a}`),new bt({method:r,url:o,headers:c,schema:this.schema,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}insert(s,{count:e,defaultToNull:t=!0}={}){var a;const r="POST",{url:i,headers:n}=this.cloneRequestState();if(e&&n.append("Prefer",`count=${e}`),t||n.append("Prefer","missing=default"),Array.isArray(s)){const o=s.reduce((c,u)=>c.concat(Object.keys(u)),[]);if(o.length>0){const c=[...new Set(o)].map(u=>`"${u}"`);i.searchParams.set("columns",c.join(","))}}return new bt({method:r,url:i,headers:n,schema:this.schema,body:s,fetch:(a=this.fetch)!==null&&a!==void 0?a:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}upsert(s,{onConflict:e,ignoreDuplicates:t=!1,count:a,defaultToNull:r=!0}={}){var i;const n="POST",{url:o,headers:c}=this.cloneRequestState();if(c.append("Prefer",`resolution=${t?"ignore":"merge"}-duplicates`),e!==void 0&&o.searchParams.set("on_conflict",e),a&&c.append("Prefer",`count=${a}`),r||c.append("Prefer","missing=default"),Array.isArray(s)){const u=s.reduce((h,d)=>h.concat(Object.keys(d)),[]);if(u.length>0){const h=[...new Set(u)].map(d=>`"${d}"`);o.searchParams.set("columns",h.join(","))}}return new bt({method:n,url:o,headers:c,schema:this.schema,body:s,fetch:(i=this.fetch)!==null&&i!==void 0?i:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}update(s,{count:e}={}){var t;const a="PATCH",{url:r,headers:i}=this.cloneRequestState();return e&&i.append("Prefer",`count=${e}`),new bt({method:a,url:r,headers:i,schema:this.schema,body:s,fetch:(t=this.fetch)!==null&&t!==void 0?t:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}delete({count:s}={}){var e;const t="DELETE",{url:a,headers:r}=this.cloneRequestState();return s&&r.append("Prefer",`count=${s}`),new bt({method:t,url:a,headers:r,schema:this.schema,fetch:(e=this.fetch)!==null&&e!==void 0?e:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};function eo(s,e){try{const n=JSON.parse(s);if(n&&typeof n=="object"&&!Array.isArray(n)){var t,a,r,i;return new $t({message:String((t=n.message)!==null&&t!==void 0?t:s),details:(a=n.details)!==null&&a!==void 0?a:"",hint:(r=n.hint)!==null&&r!==void 0?r:"",code:(i=n.code)!==null&&i!==void 0?i:""})}}catch{}return new $t({message:s||e,details:"",hint:"",code:""})}function ir(s,e,t){var a;const r=s;return{success:!1,error:new $t({message:`${(a=r?.name)!==null&&a!==void 0?a:"FetchError"}: ${r?.message}`,details:"",hint:"",code:""}),data:null,count:null,status:e,statusText:t}}function to(s,e){return e===void 0||e<=0?s:(t,a)=>{const r=new AbortController,i=setTimeout(()=>r.abort(),e),n=a?.signal;if(n){if(n.aborted)return clearTimeout(i),s(t,a);const o=()=>{clearTimeout(i),r.abort()};return n.addEventListener("abort",o,{once:!0}),s(t,rt(rt({},a),{},{signal:r.signal})).finally(()=>{clearTimeout(i),n.removeEventListener("abort",o)})}return s(t,rt(rt({},a),{},{signal:r.signal})).finally(()=>clearTimeout(i))}}var so=class Oi{constructor(e,{headers:t={},schema:a,fetch:r,timeout:i,urlLengthLimit:n=8e3,retry:o,wrapFetch:c}={}){this.url=e,this.headers=new Headers(t),this.schemaName=a,this.urlLengthLimit=n,this.timeout=i,this.wrapFetch=c,this.baseFetch=r??globalThis.fetch,this.fetch=this.baseFetch?this.decorateFetch(this.baseFetch):void 0,this.retry=o}decorateFetch(e){return to(this.wrapFetch?this.wrapFetch(e):e,this.timeout)}from(e,t){var a,r;if(!e||typeof e!="string"||e.trim()==="")throw new Error("Invalid relation name: relation must be a non-empty string.");return new Zn(new URL(`${this.url}/${e}`),{headers:new Headers(this.headers),schema:this.schemaName,fetch:t?.fetch?this.decorateFetch(t.fetch):this.fetch,urlLengthLimit:(a=t?.urlLengthLimit)!==null&&a!==void 0?a:this.urlLengthLimit,retry:(r=t?.retry)!==null&&r!==void 0?r:this.retry})}schema(e){return new Oi(this.url,{headers:this.headers,schema:e,fetch:this.baseFetch,timeout:this.timeout,wrapFetch:this.wrapFetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}async getOpenApiSpec(){var e=this,t;const a=new Headers(e.headers);a.set("Accept","application/openapi+json"),e.schemaName&&a.set("Accept-Profile",e.schemaName);const r={};a.forEach((u,h)=>{r[h]=u});const i=(t=e.fetch)!==null&&t!==void 0?t:globalThis.fetch;let n;try{var o;n=await Ci(i,`${e.url}/`,{method:"GET",headers:r},(o=e.retry)!==null&&o!==void 0?o:!0)}catch(u){return ir(u,0,"")}let c;try{c=await n.text()}catch(u){return ir(u,n.status,n.statusText)}if(n.ok)try{return{success:!0,error:null,data:JSON.parse(c),count:null,status:n.status,statusText:n.statusText}}catch{}return{success:!1,error:eo(c,n.statusText),data:null,count:null,status:n.status,statusText:n.statusText}}rpc(e,t={},{head:a=!1,get:r=!1,count:i}={}){var n;let o;const c=new URL(`${this.url}/rpc/${e}`);let u;const h=p=>p!==null&&typeof p=="object"&&(!Array.isArray(p)||p.some(h)),d=a&&Object.values(t).some(h);d?(o="POST",u=t):a||r?(o=a?"HEAD":"GET",Object.entries(t).filter(([p,m])=>m!==void 0).map(([p,m])=>[p,Array.isArray(m)?`{${m.join(",")}}`:`${m}`]).forEach(([p,m])=>{c.searchParams.append(p,m)})):(o="POST",u=t);const _=new Headers(this.headers);return d?_.set("Prefer",i?`count=${i},return=minimal`:"return=minimal"):i&&_.set("Prefer",`count=${i}`),new bt({method:o,url:c,headers:_,schema:this.schemaName,body:u,fetch:(n=this.fetch)!==null&&n!==void 0?n:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};class ao{constructor(){}static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",wsConstructor:WebSocket};const t=globalThis;if(typeof globalThis<"u"&&typeof t.WebSocket<"u")return{type:"native",wsConstructor:t.WebSocket};const a=typeof global<"u"?global:void 0;if(a&&typeof a.WebSocket<"u")return{type:"native",wsConstructor:a.WebSocket};if(typeof globalThis<"u"&&typeof t.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&t.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};const r=globalThis.process;if(r){const i=r.versions;if(i&&i.node)return{type:"unsupported",error:"Node.js detected but native WebSocket not found.",workaround:"Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){const e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let t=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),new Error(t)}static isWebSocketSupported(){try{return this.detectEnvironment().type==="native"}catch{return!1}}}const ro="2.120.0",io=`realtime-js/${ro}`,Pi="1.0.0",ji="2.0.0",no=ji,oo=1e4,lo=15e3,co=1e4,uo=100,We={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},Ni={close:"phx_close",error:"phx_error",join:"phx_join",leave:"phx_leave",access_token:"access_token"},pa={connecting:"connecting",closing:"closing",closed:"closed"};class Yt{constructor(e){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT="broadcast",this.allowedMetadataKeys=Yt.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=e??Yt.DEFAULT_METADATA_KEYS}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event=="string")return t(this._binaryEncodeUserBroadcastPush(e));let a=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(a))}_binaryEncodeUserBroadcastPush(e){var t;return this._isArrayBuffer((t=e.payload)===null||t===void 0?void 0:t.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){var t,a;const r=(a=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&a!==void 0?a:new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,r)}_encodeJsonUserBroadcastPush(e){var t,a;const r=(a=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&a!==void 0?a:{},n=new TextEncoder().encode(JSON.stringify(r)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,n)}_encodeUserBroadcastPush(e,t,a){var r,i;const n=new TextEncoder,o=n.encode(e.topic),c=n.encode((r=e.ref)!==null&&r!==void 0?r:""),u=n.encode((i=e.join_ref)!==null&&i!==void 0?i:""),h=n.encode(e.payload.event),d=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},_=n.encode(Object.keys(d).length===0?"":JSON.stringify(d));if(u.length>255)throw new Error(`joinRef length ${u.length} exceeds maximum of 255`);if(c.length>255)throw new Error(`ref length ${c.length} exceeds maximum of 255`);if(o.length>255)throw new Error(`topic length ${o.length} exceeds maximum of 255`);if(h.length>255)throw new Error(`userEvent length ${h.length} exceeds maximum of 255`);if(_.length>255)throw new Error(`metadata length ${_.length} exceeds maximum of 255`);const p=this.USER_BROADCAST_PUSH_META_LENGTH+u.length+c.length+o.length+h.length+_.length,m=new ArrayBuffer(this.HEADER_LENGTH+p),f=new DataView(m),b=new Uint8Array(m);let v=0;f.setUint8(v++,this.KINDS.userBroadcastPush),f.setUint8(v++,u.length),f.setUint8(v++,c.length),f.setUint8(v++,o.length),f.setUint8(v++,h.length),f.setUint8(v++,_.length),f.setUint8(v++,t),b.set(u,v),v+=u.length,b.set(c,v),v+=c.length,b.set(o,v),v+=o.length,b.set(h,v),v+=h.length,b.set(_,v),v+=_.length;var w=new Uint8Array(m.byteLength+a.byteLength);return w.set(new Uint8Array(m),0),w.set(new Uint8Array(a),m.byteLength),w.buffer}decode(e,t){if(this._isArrayBuffer(e)){let a=this._binaryDecode(e);return t(a)}if(typeof e=="string"){const a=JSON.parse(e),[r,i,n,o,c]=a;return t({join_ref:r,ref:i,topic:n,event:o,payload:c})}return t({})}_binaryDecode(e){const t=new DataView(e),a=t.getUint8(0),r=new TextDecoder;switch(a){case this.KINDS.userBroadcast:return this._decodeUserBroadcast(e,t,r)}}_decodeUserBroadcast(e,t,a){const r=t.getUint8(1),i=t.getUint8(2),n=t.getUint8(3),o=t.getUint8(4);let c=this.HEADER_LENGTH+4;const u=a.decode(e.slice(c,c+r));c=c+r;const h=a.decode(e.slice(c,c+i));c=c+i;const d=a.decode(e.slice(c,c+n));c=c+n;const _=e.slice(c,e.byteLength),p=o===this.JSON_ENCODING?JSON.parse(a.decode(_)):_,m={type:this.BROADCAST_EVENT,event:h,payload:p};return n>0&&(m.meta=JSON.parse(d)),{join_ref:null,ref:null,topic:u,event:this.BROADCAST_EVENT,payload:m}}_isArrayBuffer(e){var t;return e instanceof ArrayBuffer||((t=e?.constructor)===null||t===void 0?void 0:t.name)==="ArrayBuffer"}_pick(e,t){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).filter(([a])=>t.includes(a)))}}Yt.DEFAULT_METADATA_KEYS=["persist"];var le;(function(s){s.abstime="abstime",s.bool="bool",s.date="date",s.daterange="daterange",s.float4="float4",s.float8="float8",s.int2="int2",s.int4="int4",s.int4range="int4range",s.int8="int8",s.int8range="int8range",s.json="json",s.jsonb="jsonb",s.money="money",s.numeric="numeric",s.oid="oid",s.reltime="reltime",s.text="text",s.time="time",s.timestamp="timestamp",s.timestamptz="timestamptz",s.timetz="timetz",s.tsrange="tsrange",s.tstzrange="tstzrange"})(le||(le={}));const nr=(s,e,t={})=>{var a;const r=(a=t.skipTypes)!==null&&a!==void 0?a:[];return e?Object.keys(e).reduce((i,n)=>(i[n]=ho(n,s,e,r),i),{}):{}},ho=(s,e,t,a)=>{const r=e.find(o=>o.name===s),i=r?.type,n=t[s];return i&&!a.includes(i)?Mi(i,n):_a(n)},Mi=(s,e)=>{if(s.charAt(0)==="_"){const t=s.slice(1,s.length);return fo(e,t)}switch(s){case le.bool:return po(e);case le.float4:case le.float8:case le.int2:case le.int4:case le.int8:case le.numeric:case le.oid:return _o(e);case le.json:case le.jsonb:return mo(e);case le.timestamp:return go(e);case le.abstime:case le.date:case le.daterange:case le.int4range:case le.int8range:case le.money:case le.reltime:case le.text:case le.time:case le.timestamptz:case le.timetz:case le.tsrange:case le.tstzrange:return _a(e);default:return _a(e)}},_a=s=>s,po=s=>{switch(s){case"t":return!0;case"f":return!1;default:return s}},_o=s=>{if(typeof s=="string"){const e=parseFloat(s);if(!Number.isNaN(e))return e}return s},mo=s=>{if(typeof s=="string")try{return JSON.parse(s)}catch{return s}return s},fo=(s,e)=>{if(typeof s!="string")return s;const t=s.length-1,a=s[t];if(s[0]==="{"&&a==="}"){let i;const n=s.slice(1,t);try{i=JSON.parse("["+n+"]")}catch{i=n?n.split(","):[]}return i.map(o=>Mi(e,o))}return s},go=s=>typeof s=="string"?s.replace(" ","T"):s,zi=s=>{const e=new URL(s);return e.protocol=e.protocol.replace(/^ws/i,"http"),e.pathname=e.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),e.pathname===""||e.pathname==="/"?e.pathname="/api/broadcast":e.pathname=e.pathname+"/api/broadcast",e.href};var St=s=>typeof s=="function"?s:function(){return s},vo=typeof self<"u"?self:null,yt=typeof window<"u"?window:null,Oe=vo||yt||globalThis,bo="2.0.0",yo=1e4,wo=1e3,ko=100,Pe={connecting:0,open:1,closing:2,closed:3},we={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},ze={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave"},ma={longpoll:"longpoll",websocket:"websocket"},xo={complete:4},fa="base64url.bearer.phx.",cs=class{constructor(s,e,t,a){this.channel=s,this.event=e,this.payload=t||function(){return{}},this.receivedResp=null,this.timeout=a,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(s){this.timeout=s,this.reset(),this.send()}send(){this.hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(s,e){return this.hasReceived(s)&&e(this.receivedResp.response),this.recHooks.push({status:s,callback:e}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:s,response:e,_ref:t}){this.recHooks.filter(a=>a.status===s).forEach(a=>a.callback(e))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,s=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=s,this.matchReceive(s)}),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}hasReceived(s){return this.receivedResp&&this.receivedResp.status===s}trigger(s,e){this.channel.trigger(this.refEvent,{status:s,response:e})}},Ui=class{constructor(s,e){this.callback=s,this.timerCalc=e,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}},$o=class{constructor(s,e,t){this.state=we.closed,this.topic=s,this.params=St(e||{}),this.socket=t,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new cs(this,ze.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new Ui(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive("ok",()=>{this.state=we.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(a=>a.send()),this.pushBuffer=[]}),this.joinPush.receive("error",a=>{this.state=we.errored,this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,a),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log("channel",`close ${this.topic}`),this.state=we.closed,this.socket.remove(this)}),this.onError(a=>{this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,a),this.isJoining()&&this.joinPush.reset(),this.state=we.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive("timeout",()=>{this.socket.hasLogger()&&this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),new cs(this,ze.leave,St({}),this.timeout).send(),this.state=we.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(ze.reply,(a,r)=>{this.trigger(this.replyEventName(r),a)})}join(s=this.timeout){if(this.joinedOnce)throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");return this.timeout=s,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(s=>s.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=we.closed,this.bindings=[]}onClose(s){this.on(ze.close,s)}onError(s){return this.on(ze.error,e=>s(e))}on(s,e){let t=this.bindingRef++;return this.bindings.push({event:s,ref:t,callback:e}),t}off(s,e){this.bindings=this.bindings.filter(t=>!(t.event===s&&(typeof e>"u"||e===t.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(s,e,t=this.timeout){if(e=e||{},!this.joinedOnce)throw new Error(`tried to push '${s}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let a=new cs(this,s,function(){return e},t);return this.canPush()?a.send():(a.startTimeout(),this.pushBuffer.push(a)),a}leave(s=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=we.leaving;let e=()=>{this.socket.hasLogger()&&this.socket.log("channel",`leave ${this.topic}`),this.trigger(ze.close,"leave")},t=new cs(this,ze.leave,St({}),s);return t.receive("ok",()=>e()).receive("timeout",()=>e()),t.send(),this.canPush()||t.trigger("ok",{}),t}onMessage(s,e,t){return e}filterBindings(s,e,t){return!0}isMember(s,e,t,a){return this.topic!==s?!1:a&&a!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log("channel","dropping outdated message",{topic:s,event:e,payload:t,joinRef:a}),!1):!0}joinRef(){return this.joinPush.ref}rejoin(s=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=we.joining,this.joinPush.resend(s))}trigger(s,e,t,a){let r=this.onMessage(s,e,t,a);if(e&&!r)throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");let i=this.bindings.filter(n=>n.event===s&&this.filterBindings(n,e,t));for(let n=0;n<i.length;n++)i[n].callback(r,t,a||this.joinRef())}replyEventName(s){return`chan_reply_${s}`}isClosed(){return this.state===we.closed}isErrored(){return this.state===we.errored}isJoined(){return this.state===we.joined}isJoining(){return this.state===we.joining}isLeaving(){return this.state===we.leaving}},Ts=class{static request(s,e,t,a,r,i,n){if(Oe.XDomainRequest){let o=new Oe.XDomainRequest;return this.xdomainRequest(o,s,e,a,r,i,n)}else if(Oe.XMLHttpRequest){let o=new Oe.XMLHttpRequest;return this.xhrRequest(o,s,e,t,a,r,i,n)}else{if(Oe.fetch&&Oe.AbortController)return this.fetchRequest(s,e,t,a,r,i,n);throw new Error("No suitable XMLHttpRequest implementation found")}}static fetchRequest(s,e,t,a,r,i,n){let o={method:s,headers:t,body:a},c=null;return r&&(c=new AbortController,setTimeout(()=>c.abort(),r),o.signal=c.signal),Oe.fetch(e,o).then(u=>u.text()).then(u=>this.parseJSON(u)).then(u=>n&&n(u)).catch(u=>{u.name==="AbortError"&&i?i():n&&n(null)}),c}static xdomainRequest(s,e,t,a,r,i,n){return s.timeout=r,s.open(e,t),s.onload=()=>{let o=this.parseJSON(s.responseText);n&&n(o)},i&&(s.ontimeout=i),s.onprogress=()=>{},s.send(a),s}static xhrRequest(s,e,t,a,r,i,n,o){s.open(e,t,!0),s.timeout=i;for(let[c,u]of Object.entries(a))s.setRequestHeader(c,u);return s.onerror=()=>o&&o(null),s.onreadystatechange=()=>{if(s.readyState===xo.complete&&o){let c=this.parseJSON(s.responseText);o(c)}},n&&(s.ontimeout=n),s.send(r),s}static parseJSON(s){if(!s||s==="")return null;try{return JSON.parse(s)}catch{return console&&console.log("failed to parse JSON response",s),null}}static serialize(s,e){let t=[];for(var a in s){if(!Object.prototype.hasOwnProperty.call(s,a))continue;let r=e?`${e}[${a}]`:a,i=s[a];typeof i=="object"?t.push(this.serialize(i,r)):t.push(encodeURIComponent(r)+"="+encodeURIComponent(i))}return t.join("&")}static appendParams(s,e){if(Object.keys(e).length===0)return s;let t=s.match(/\?/)?"&":"?";return`${s}${t}${this.serialize(e)}`}},So=s=>{let e="",t=new Uint8Array(s),a=t.byteLength;for(let r=0;r<a;r++)e+=String.fromCharCode(t[r]);return btoa(e)},pt=class{constructor(s,e){e&&e.length===2&&e[1].startsWith(fa)&&(this.authToken=atob(e[1].slice(fa.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(s),this.readyState=Pe.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(s){return s.replace("ws://","http://").replace("wss://","https://").replace(new RegExp("(.*)/"+ma.websocket),"$1/"+ma.longpoll)}endpointURL(){return Ts.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(s,e,t){this.close(s,e,t),this.readyState=Pe.connecting}ontimeout(){this.onerror("timeout"),this.closeAndRetry(1005,"timeout",!1)}isActive(){return this.readyState===Pe.open||this.readyState===Pe.connecting}poll(){const s={Accept:"application/json"};this.authToken&&(s["X-Phoenix-AuthToken"]=this.authToken),this.ajax("GET",s,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:a,messages:r}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,"session_gone",!1);return}this.token=a}else t=0;switch(t){case 200:r.forEach(i=>{setTimeout(()=>this.onmessage({data:i}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=Pe.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,"forbidden",!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,"internal server error",500);break;default:throw new Error(`unhandled poll status ${t}`)}})}send(s){typeof s!="string"&&(s=So(s)),this.currentBatch?this.currentBatch.push(s):this.awaitingBatchAck?this.batchBuffer.push(s):(this.currentBatch=[s],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(s,e=0){this.awaitingBatchAck=!0;const t=e+ko,a=s.slice(e,t);this.ajax("POST",{"Content-Type":"application/x-ndjson"},a.join(`
`),()=>this.onerror("timeout"),r=>{!r||r.status!==200?(this.awaitingBatchAck=!1,this.onerror(r&&r.status),this.closeAndRetry(1011,"internal server error",!1)):t<s.length?this.batchSend(s,t):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(s,e,t){for(let r of this.reqs)r.abort();this.readyState=Pe.closed;let a=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:s,reason:e,wasClean:t});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<"u"?this.onclose(new CloseEvent("close",a)):this.onclose(a)}ajax(s,e,t,a,r){let i,n=()=>{this.reqs.delete(i),a()};i=Ts.request(s,this.endpointURL(),e,t,this.timeout,n,o=>{this.reqs.delete(i),this.isActive()&&r(o)}),this.reqs.add(i)}},Eo=class Dt{constructor(e,t={}){let a=t.events||{state:"presence_state",diff:"presence_diff"};this.state=Object.create(null),this.pendingDiffs=[],this.channel=e,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(a.state,r=>{let{onJoin:i,onLeave:n,onSync:o}=this.caller;this.joinRef=this.channel.joinRef(),this.state=Dt.syncState(this.state,r,i,n),this.pendingDiffs.forEach(c=>{this.state=Dt.syncDiff(this.state,c,i,n)}),this.pendingDiffs=[],o()}),this.channel.on(a.diff,r=>{let{onJoin:i,onLeave:n,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(r):(this.state=Dt.syncDiff(this.state,r,i,n),o())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(e){return Dt.list(this.state,e)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,a,r){let i=this.toNullProtoObj(this.clone(e));t=this.toNullProtoObj(t);let n=Object.create(null),o=Object.create(null);return this.map(i,(c,u)=>{t[c]||(o[c]=u)}),this.map(t,(c,u)=>{let h=i[c];if(h){let d=u.metas.map(f=>f.phx_ref),_=h.metas.map(f=>f.phx_ref),p=u.metas.filter(f=>_.indexOf(f.phx_ref)<0),m=h.metas.filter(f=>d.indexOf(f.phx_ref)<0);p.length>0&&(n[c]=u,n[c].metas=p),m.length>0&&(o[c]=this.clone(h),o[c].metas=m)}else n[c]=u}),this.syncDiff(i,{joins:n,leaves:o},a,r)}static syncDiff(e,t,a,r){e=this.toNullProtoObj(e);let{joins:i,leaves:n}=this.clone(t);return a||(a=function(){}),r||(r=function(){}),this.map(i,(o,c)=>{let u=e[o];if(e[o]=this.clone(c),u){let h=e[o].metas.map(_=>_.phx_ref),d=u.metas.filter(_=>h.indexOf(_.phx_ref)<0);e[o].metas.unshift(...d)}a(o,u,c)}),this.map(n,(o,c)=>{let u=e[o];if(!u)return;let h=c.metas.map(d=>d.phx_ref);u.metas=u.metas.filter(d=>h.indexOf(d.phx_ref)<0),r(o,u,c),u.metas.length===0&&delete e[o]}),e}static list(e,t){return t||(t=function(a,r){return r}),this.map(e,(a,r)=>t(a,r))}static map(e,t){return Object.getOwnPropertyNames(e).map(a=>t(a,e[a]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let t=Object.create(null);return Object.getOwnPropertyNames(e).forEach(a=>{t[a]=e[a]}),t}static clone(e){return JSON.parse(JSON.stringify(e))}},ds={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(s,e){if(s.payload.constructor===ArrayBuffer)return e(this.binaryEncode(s));{let t=[s.join_ref,s.ref,s.topic,s.event,s.payload];return e(JSON.stringify(t))}},decode(s,e){if(s.constructor===ArrayBuffer)return e(this.binaryDecode(s));{let[t,a,r,i,n]=JSON.parse(s);return e({join_ref:t,ref:a,topic:r,event:i,payload:n})}},binaryEncode(s){let{join_ref:e,ref:t,event:a,topic:r,payload:i}=s,n=new TextEncoder,o=n.encode(e),c=n.encode(t),u=n.encode(r),h=n.encode(a);this.assertFieldSize(o.byteLength,"join_ref"),this.assertFieldSize(c.byteLength,"ref"),this.assertFieldSize(u.byteLength,"topic"),this.assertFieldSize(h.byteLength,"event");let d=this.META_LENGTH+o.byteLength+c.byteLength+u.byteLength+h.byteLength,_=new ArrayBuffer(this.HEADER_LENGTH+d),p=new Uint8Array(_),m=new DataView(_),f=0;m.setUint8(f++,this.KINDS.push),m.setUint8(f++,o.byteLength),m.setUint8(f++,c.byteLength),m.setUint8(f++,u.byteLength),m.setUint8(f++,h.byteLength),p.set(o,f),f+=o.byteLength,p.set(c,f),f+=c.byteLength,p.set(u,f),f+=u.byteLength,p.set(h,f),f+=h.byteLength;var b=new Uint8Array(_.byteLength+i.byteLength);return b.set(p,0),b.set(new Uint8Array(i),_.byteLength),b.buffer},assertFieldSize(s,e){if(s>255)throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${s} bytes`)},binaryDecode(s){let e=new DataView(s),t=e.getUint8(0),a=new TextDecoder;switch(t){case this.KINDS.push:return this.decodePush(s,e,a);case this.KINDS.reply:return this.decodeReply(s,e,a);case this.KINDS.broadcast:return this.decodeBroadcast(s,e,a)}},decodePush(s,e,t){let a=e.getUint8(1),r=e.getUint8(2),i=e.getUint8(3),n=this.HEADER_LENGTH+this.META_LENGTH-1,o=t.decode(s.slice(n,n+a));n=n+a;let c=t.decode(s.slice(n,n+r));n=n+r;let u=t.decode(s.slice(n,n+i));n=n+i;let h=s.slice(n,s.byteLength);return{join_ref:o,ref:null,topic:c,event:u,payload:h}},decodeReply(s,e,t){let a=e.getUint8(1),r=e.getUint8(2),i=e.getUint8(3),n=e.getUint8(4),o=this.HEADER_LENGTH+this.META_LENGTH,c=t.decode(s.slice(o,o+a));o=o+a;let u=t.decode(s.slice(o,o+r));o=o+r;let h=t.decode(s.slice(o,o+i));o=o+i;let d=t.decode(s.slice(o,o+n));o=o+n;let _=s.slice(o,s.byteLength),p={status:d,response:_};return{join_ref:c,ref:u,topic:h,event:ze.reply,payload:p}},decodeBroadcast(s,e,t){let a=e.getUint8(1),r=e.getUint8(2),i=this.HEADER_LENGTH+2,n=t.decode(s.slice(i,i+a));i=i+a;let o=t.decode(s.slice(i,i+r));i=i+r;let c=s.slice(i,s.byteLength);return{join_ref:null,ref:null,topic:n,event:o,payload:c}}},To=class{constructor(s,e={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=e.timeout||yo,this.transport=e.transport||Oe.WebSocket||pt,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=e.longPollFallbackMs,this.fallbackTimer=null;let t=null;try{t=Oe&&Oe.sessionStorage}catch{}this.sessionStore=e.sessionStorage||t,this.establishedConnections=0,this.defaultEncoder=ds.encode.bind(ds),this.defaultDecoder=ds.decode.bind(ds),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=e.binaryType||"arraybuffer",this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport!==pt?(this.encode=e.encode||this.defaultEncoder,this.decode=e.decode||this.defaultDecoder):(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder);let a=null;yt&&yt.addEventListener&&(yt.addEventListener("pagehide",r=>{this.conn&&(this.disconnect(),a=this.connectClock)}),yt.addEventListener("pageshow",r=>{a===this.connectClock&&(a=null,this.connect())}),yt.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=e.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=e.autoSendHeartbeat??!0,this.heartbeatCallback=e.heartbeatCallback??(()=>{}),this.rejoinAfterMs=r=>e.rejoinAfterMs?e.rejoinAfterMs(r):[1e3,2e3,5e3][r-1]||1e4,this.reconnectAfterMs=r=>e.reconnectAfterMs?e.reconnectAfterMs(r):[10,50,100,150,200,250,500,1e3,2e3][r-1]||5e3,this.logger=e.logger||null,!this.logger&&e.debug&&(this.logger=(r,i,n)=>{console.log(`${r}: ${i}`,n)}),this.longpollerTimeout=e.longpollerTimeout||2e4,this.params=St(e.params||{}),this.endPoint=`${s}/${ma.websocket}`,this.vsn=e.vsn||bo,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new Ui(()=>{if(this.pageHidden){this.log("Not reconnecting as page is hidden!"),this.teardown();return}this.teardown(async()=>{e.beforeReconnect&&await e.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=e.authToken&&St(e.authToken)}getLongPollTransport(){return pt}replaceTransport(s){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&(this.conn.close(),this.conn=null),this.transport=s}protocol(){return location.protocol.match(/^https/)?"wss":"ws"}endPointURL(){let s=Ts.appendParams(Ts.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return s.charAt(0)!=="/"?s:s.charAt(1)==="/"?`${this.protocol()}:${s}`:`${this.protocol()}://${location.host}${s}`}disconnect(s,e,t){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,s&&s()},e,t)}connect(s){s&&(console&&console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"),this.params=St(s)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==pt?this.connectWithFallback(pt,this.longPollFallbackMs):this.transportConnect())}log(s,e,t){this.logger&&this.logger(s,e,t)}hasLogger(){return this.logger!==null}onOpen(s){let e=this.makeRef();return this.stateChangeCallbacks.open.push([e,s]),e}onClose(s){let e=this.makeRef();return this.stateChangeCallbacks.close.push([e,s]),e}onError(s){let e=this.makeRef();return this.stateChangeCallbacks.error.push([e,s]),e}onMessage(s){let e=this.makeRef();return this.stateChangeCallbacks.message.push([e,s]),e}onHeartbeat(s){this.heartbeatCallback=s}ping(s){if(!this.isConnected())return!1;let e=this.makeRef(),t=Date.now();this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:e});let a=this.onMessage(r=>{r.ref===e&&(this.off([a]),s(Date.now()-t))});return!0}transportName(s){switch(s){case pt:return"LongPoll";default:return s.name}}transportConnect(){this.connectClock++,this.closeWasClean=!1;let s;this.authToken&&(s=["phoenix",`${fa}${btoa(this.authToken()).replace(/=/g,"")}`]),this.conn=new this.transport(this.endPointURL(),s),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(s){return this.sessionStore&&this.sessionStore.getItem(s)}storeSession(s,e){this.sessionStore&&this.sessionStore.setItem(s,e)}connectWithFallback(s,e=2500){clearTimeout(this.fallbackTimer);let t=!1,a=!0,r,i,n=this.transportName(s),o=c=>{this.log("transport",`falling back to ${n}...`,c),this.off([r,i]),a=!1,this.replaceTransport(s),this.transportConnect()};if(this.getSession(`phx:fallback:${n}`))return o("memorized");this.fallbackTimer=setTimeout(o,e),i=this.onError(c=>{this.log("transport","error",c),a&&!t&&(clearTimeout(this.fallbackTimer),o(c))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(t=!0,!a){let c=this.transportName(s);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${c}`,"true"),this.log("transport",`established ${c} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(o,e),this.ping(c=>{this.log("transport","connected to primary after",c),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log("transport",`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks("open")}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(s){this.log("error","error in heartbeat callback",s)}this.triggerChanError(new Error("heartbeat timeout")),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),wo,"heartbeat timeout")}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(s,e,t){if(!this.conn)return s&&s();const a=this.conn;this.waitForBufferDone(a,()=>{e?a.close(e,t||""):a.close(),this.waitForSocketClosed(a,()=>{this.conn===a&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),s&&s()})})}waitForBufferDone(s,e,t=1){if(t===5||!s.bufferedAmount){e();return}setTimeout(()=>{this.waitForBufferDone(s,e,t+1)},150*t)}waitForSocketClosed(s,e,t=1){if(t===5||s.readyState===Pe.closed){e();return}setTimeout(()=>{this.waitForSocketClosed(s,e,t+1)},150*t)}onConnClose(s){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log("transport","close",s),this.triggerChanError(s),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks("close",s)}onConnError(s){this.hasLogger()&&this.log("transport","error",s);let e=this.transport,t=this.establishedConnections;this.triggerStateCallbacks("error",s,e,t),(e===this.transport||t>0)&&this.triggerChanError(s)}triggerChanError(s){this.channels.forEach(e=>{e.isErrored()||e.isLeaving()||e.isClosed()||e.trigger(ze.error,s)})}connectionState(){switch(this.conn&&this.conn.readyState){case Pe.connecting:return"connecting";case Pe.open:return"open";case Pe.closing:return"closing";default:return"closed"}}isConnected(){return this.connectionState()==="open"}remove(s){this.off(s.stateChangeRefs),this.channels=this.channels.filter(e=>e!==s)}off(s){for(let e in this.stateChangeCallbacks)this.stateChangeCallbacks[e]=this.stateChangeCallbacks[e].filter(([t])=>s.indexOf(t)===-1)}channel(s,e={}){let t=new $o(s,e,this);return this.channels.push(t),t}push(s){if(this.hasLogger()){let{topic:e,event:t,payload:a,ref:r,join_ref:i}=s;this.log("push",`${e} ${t} (${i}, ${r})`,a)}this.isConnected()?this.encode(s,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(s,e=>this.conn.send(e)))}makeRef(){let s=this.ref+1;return s===this.ref?this.ref=0:this.ref=s,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(s){this.log("error","error in heartbeat callback",s)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(s){this.log("error","error in heartbeat callback",s)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(s=>s()),this.sendBuffer=[])}onConnMessage(s){this.decode(s.data,e=>{let{topic:t,event:a,payload:r,ref:i,join_ref:n}=e;if(i&&i===this.pendingHeartbeatRef){const o=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(r.status==="ok"?"ok":"error",o)}catch(c){this.log("error","error in heartbeat callback",c)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log("receive",`${r.status||""} ${t} ${a} ${i&&"("+i+")"||""}`.trim(),r);for(let o=0;o<this.channels.length;o++){const c=this.channels[o];c.isMember(t,a,r,n)&&c.trigger(a,r,i,n)}this.triggerStateCallbacks("message",e)})}triggerStateCallbacks(s,...e){try{this.stateChangeCallbacks[s].forEach(([t,a])=>{try{a(...e)}catch(r){this.log("error",`error in ${s} callback`,r)}})}catch(t){this.log("error",`error triggering ${s} callbacks`,t)}}leaveOpenTopic(s){let e=this.channels.find(t=>t.topic===s&&(t.isJoined()||t.isJoining()));e&&(this.hasLogger()&&this.log("transport",`leaving duplicate topic "${s}"`),e.leave())}};class Kt{constructor(e,t){const a=Lo(t);this.presence=new Eo(e.getChannel(),a),this.presence.onJoin((r,i,n)=>{const o=Kt.onJoinPayload(r,i,n);e.getChannel().trigger("presence",o)}),this.presence.onLeave((r,i,n)=>{const o=Kt.onLeavePayload(r,i,n);e.getChannel().trigger("presence",o)}),this.presence.onSync(()=>{e.getChannel().trigger("presence",{event:"sync"})})}get state(){return Kt.transformState(this.presence.state)}static transformState(e){return e=Ao(e),Object.getOwnPropertyNames(e).reduce((t,a)=>{const r=e[a];return t[a]=vs(r),t},{})}static onJoinPayload(e,t,a){const r=or(t),i=vs(a);return{event:"join",key:e,currentPresences:r,newPresences:i}}static onLeavePayload(e,t,a){const r=or(t),i=vs(a);return{event:"leave",key:e,currentPresences:r,leftPresences:i}}}function vs(s){return s.metas.map(e=>{const t=Object.getOwnPropertyDescriptors(e),a=Object.defineProperties({},t);return a.presence_ref=a.phx_ref,delete a.phx_ref,delete a.phx_ref_prev,a})}function Ao(s){return JSON.parse(JSON.stringify(s))}function Lo(s){return s?.events&&{events:s.events}}function or(s){return s?.metas?vs(s):[]}var lr;(function(s){s.SYNC="sync",s.JOIN="join",s.LEAVE="leave"})(lr||(lr={}));class Ro{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new Kt(this.channel.channelAdapter,t)}}function qo(s){if(s instanceof Error)return s;if(typeof s=="string")return new Error(s);if(s&&typeof s=="object"){const e=s;if(typeof e.code=="number"){const t=typeof e.reason=="string"&&e.reason?` (${e.reason})`:"";return new Error(`socket closed: ${e.code}${t}`,{cause:s})}return new Error("channel error: transport failure",{cause:s})}return new Error("channel error: connection lost")}class Io{constructor(e,t,a){const r=Co(a);this.channel=e.getSocket().channel(t,r),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,a){let r;try{r=this.channel.push(e,t,a)}catch{throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>uo){const i=this.channel.pushBuffer.shift();i.cancelTimeout(),this.socket.log("channel",`discarded push due to buffer overflow: ${i.event}`,i.payload())}return r}updateJoinPayload(e){const t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===We.joined}isJoined(){return this.state===We.joined}isJoining(){return this.state===We.joining}isClosed(){return this.state===We.closed}isLeaving(){return this.state===We.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}}function Co(s){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},s.config)}}const Oo=/[,()"\\]/,Po=s=>Oo.test(s)||s!==s.trim(),jo=s=>`"${s.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`,cr=s=>{const e=s===null?"null":String(s);return Po(e)?jo(e):e},No=s=>s===null?"null":String(s),Mo=(s,e)=>{if(s==="in"){const t=Array.isArray(e)?e:[e];if(t.length===0)throw new Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(t)).map(r=>cr(r)).join(",")})`}return s==="is"?`is.${No(e)}`:`${s}.${cr(e)}`};class zo{constructor(){this.filters=[]}add(e,t,a,r=!1){const i=r?"not.":"";return this.filters.push(`${e}=${i}${Mo(t,a)}`),this}eq(e,t){return this.add(e,"eq",t)}neq(e,t){return this.add(e,"neq",t)}gt(e,t){return this.add(e,"gt",t)}gte(e,t){return this.add(e,"gte",t)}lt(e,t){return this.add(e,"lt",t)}lte(e,t){return this.add(e,"lte",t)}in(e,t){return this.add(e,"in",t)}like(e,t){return this.add(e,"like",t)}ilike(e,t){return this.add(e,"ilike",t)}match(e,t){return this.add(e,"match",t)}imatch(e,t){return this.add(e,"imatch",t)}is(e,t){return this.add(e,"is",t)}isDistinct(e,t){return this.add(e,"isdistinct",t)}not(e,t,a){return this.add(e,t,a,!0)}build(){return this.filters.join(",")}toString(){return this.build()}}var dr;(function(s){s.ALL="*",s.INSERT="INSERT",s.UPDATE="UPDATE",s.DELETE="DELETE"})(dr||(dr={}));var st;(function(s){s.BROADCAST="broadcast",s.PRESENCE="presence",s.POSTGRES_CHANGES="postgres_changes",s.SYSTEM="system"})(st||(st={}));var Ue;(function(s){s.SUBSCRIBED="SUBSCRIBED",s.TIMED_OUT="TIMED_OUT",s.CLOSED="CLOSED",s.CHANNEL_ERROR="CHANNEL_ERROR"})(Ue||(Ue={}));class De{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},a){var r,i;if(this.topic=e,this.params=t,this.socket=a,this.bindings={},this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config),this.channelAdapter=new Io(this.socket.socketAdapter,e,this.params),this.presence=new Ro(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=zi(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&(!((i=(r=this.params.config)===null||r===void 0?void 0:r.broadcast)===null||i===void 0)&&i.replay))throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,t=this.timeout){var a,r,i,n;if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){const{config:{broadcast:o,presence:c,private:u,postgres_changes_options:h}}=this.params,d=(r=(a=this.bindings.postgres_changes)===null||a===void 0?void 0:a.map(b=>b.filter))!==null&&r!==void 0?r:[],_=!!this.bindings[st.PRESENCE]&&this.bindings[st.PRESENCE].length>0||((i=this.params.config.presence)===null||i===void 0?void 0:i.enabled)===!0,p={},m=Object.assign({broadcast:o,presence:Object.assign(Object.assign({},c),{enabled:_}),postgres_changes:d,private:u},h?{postgres_changes_options:h}:{});this.socket.accessTokenValue&&(p.access_token=this.socket.accessTokenValue),this._onError(b=>{e?.(Ue.CHANNEL_ERROR,qo(b))}),this._onClose(()=>e?.(Ue.CLOSED)),this.updateJoinPayload(Object.assign({config:m},p)),this._updateFilterMessage();const f=h?.wait&&d.length>0?Math.max(t,((n=h.timeout)!==null&&n!==void 0?n:lo)+co):t;this.channelAdapter.subscribe(f).receive("ok",async({postgres_changes:b})=>{if(this.socket._isManualToken()||this.socket.setAuth(),b===void 0){e?.(Ue.SUBSCRIBED);return}this._updatePostgresBindings(b,e)}).receive("error",b=>{this.state=We.errored;const v=Object.values(b).join(", ")||"error";e?.(Ue.CHANNEL_ERROR,new Error(v,{cause:b}))}).receive("timeout",()=>{e?.(Ue.TIMED_OUT)})}return this}_updatePostgresBindings(e,t){var a;const r=this.bindings.postgres_changes,i=(a=r?.length)!==null&&a!==void 0?a:0,n=[];for(let o=0;o<i;o++){const c=r[o],{filter:{event:u,schema:h,table:d,filter:_}}=c,p=e&&e[o];if(p&&p.event===u&&De.isFilterValueEqual(p.schema,h)&&De.isFilterValueEqual(p.table,d)&&De.isFilterValueEqual(p.filter,_))n.push(Object.assign(Object.assign({},c),{id:p.id}));else{this.unsubscribe(),this.state=We.errored,t?.(Ue.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=n,this.state!=We.errored&&t&&t(Ue.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,a){const r=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),i=e===st.PRESENCE||e===st.POSTGRES_CHANGES;if(r&&i)throw this.socket.log("channel",`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,t,a)}async httpSend(e,t,a={}){var r;if(t==null)return Promise.reject(new Error("Payload is required for httpSend()"));const i=t instanceof ArrayBuffer||ArrayBuffer.isView(t),n={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":i?"application/octet-stream":"application/json"};this.socket.accessTokenValue&&(n.Authorization=`Bearer ${this.socket.accessTokenValue}`);const o=new URL(this.broadcastEndpointURL);if(o.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&o.searchParams.set("private","true"),a.persist){if(!this.private)return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));const d=typeof a.persist=="object"?a.persist.ttl:void 0;d===void 0?o.searchParams.set("persist","true"):o.searchParams.set("persist[ttl]",String(d))}const c={method:"POST",headers:n,body:i?t:JSON.stringify(t)},u=await this._fetchWithTimeout(o.toString(),c,(r=a.timeout)!==null&&r!==void 0?r:this.timeout);if(u.status===202)return{success:!0};if(u.status===404)return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));let h=u.statusText;try{const d=await u.json();h=d.error||d.message||h}catch{}return Promise.reject(new Error(h))}async send(e,t={}){var a,r;if(e.type==="broadcast"&&e.persist&&(!this.private||this.socket.vsn===Pi)){const i=this.private?"Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.":"Realtime send() cannot store a message on a public channel.";return this.socket.hasLogger()?this.socket.log("channel",i):console.error(i),"error"}if(!this.channelAdapter.canPush()&&e.type==="broadcast"){const i="Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";this.socket.hasLogger()?this.socket.log("channel",i):console.warn(i);const{event:n,payload:o}=e;if(e.persist){const h="Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";return this.socket.hasLogger()?this.socket.log("channel",h):console.error(h),"error"}const c={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"};this.socket.accessTokenValue&&(c.Authorization=`Bearer ${this.socket.accessTokenValue}`);const u={method:"POST",headers:c,body:JSON.stringify({messages:[{topic:this.subTopic,event:n,payload:o,private:this.private}]})};try{const h=await this._fetchWithTimeout(this.broadcastEndpointURL,u,(a=t.timeout)!==null&&a!==void 0?a:this.timeout);return await((r=h.body)===null||r===void 0?void 0:r.cancel()),h.ok?"ok":"error"}catch(h){return h instanceof Error&&h.name==="AbortError"?"timed out":"error"}}else return new Promise(i=>{var n,o,c;const u=this.channelAdapter.push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((c=(o=(n=this.params)===null||n===void 0?void 0:n.config)===null||o===void 0?void 0:o.broadcast)===null||c===void 0)&&c.ack)&&i("ok"),u.receive("ok",()=>i("ok")),u.receive("error",h=>i(e.persist&&typeof h?.error=="string"?h.error:"error")),u.receive("timeout",()=>i("timed out"))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive("ok",()=>t("ok")).receive("timeout",()=>t("timed out")).receive("error",()=>t("error"))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,a){const r=new AbortController,i=setTimeout(()=>r.abort(),a),n=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:r.signal}));return clearTimeout(i),n}_on(e,t,a){var r;const i=e.toLocaleLowerCase(),n=t?.filter;if((n instanceof zo||typeof n=="object"&&n!==null&&typeof n.build=="function")&&(t=Object.assign(Object.assign({},t),{filter:n.build()})),i===st.POSTGRES_CHANGES&&((r=this.bindings[i])===null||r===void 0?void 0:r.find(h=>De.isSamePostgresFilter(h.filter,t))))return this.socket.log("error",`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,t),this;const o=this.channelAdapter.on(e,a),c={type:i,filter:t,callback:a,ref:o};return this.bindings[i]?this.bindings[i].push(c):this.bindings[i]=[c],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,a)=>{var r,i,n,o,c,u,h;const d=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(d,a))return!1;const _=(r=this.bindings[d])===null||r===void 0?void 0:r.find(p=>p.ref===e.ref);if(!_)return!0;if(["broadcast","presence","postgres_changes"].includes(d))if("id"in _){const p=_.id,m=(i=_.filter)===null||i===void 0?void 0:i.event;return p&&((n=t.ids)===null||n===void 0?void 0:n.includes(p))&&(m==="*"||m?.toLocaleLowerCase()===((o=t.data)===null||o===void 0?void 0:o.type.toLocaleLowerCase()))}else{const p=(u=(c=_?.filter)===null||c===void 0?void 0:c.event)===null||u===void 0?void 0:u.toLocaleLowerCase();return p==="*"||p===((h=t?.event)===null||h===void 0?void 0:h.toLocaleLowerCase())}else return _.type.toLocaleLowerCase()===d})}_notThisChannelEvent(e,t){const{close:a,error:r,leave:i,join:n}=Ni;return t&&[a,r,i,n].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,a)=>{if(typeof t=="object"&&"ids"in t){const r=t.data,{schema:i,table:n,commit_timestamp:o,type:c,errors:u}=r;return Object.assign(Object.assign({},{schema:i,table:n,commit_timestamp:o,eventType:c,new:{},old:{},errors:u}),this._getPayloadRecords(r))}return t})}copyBindings(e){if(this.joinedOnce)throw new Error("cannot copy bindings into joined channel");for(const t in e.bindings)for(const a of e.bindings[t])this._on(a.type,a.filter,a.callback)}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}static isSamePostgresFilter(e,t){var a,r,i,n;const o=(r=(a=e?.select)===null||a===void 0?void 0:a.join())!==null&&r!==void 0?r:void 0,c=(n=(i=t?.select)===null||i===void 0?void 0:i.join())!==null&&n!==void 0?n:void 0;return e?.event===t?.event&&De.isFilterValueEqual(e?.schema,t?.schema)&&De.isFilterValueEqual(e?.table,t?.table)&&De.isFilterValueEqual(e?.filter,t?.filter)&&o===c}_getPayloadRecords(e){const t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=nr(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=nr(e.columns,e.old_record)),t}}class Uo{constructor(e,t){this.socket=new To(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,a,r=1e4){return new Promise(i=>{setTimeout(()=>i("timeout"),r),this.socket.disconnect(()=>{e(),i("ok")},t,a)})}push(e){this.socket.push(e)}log(e,t,a){this.socket.log(e,t,a)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==pa.connecting}isDisconnecting(){return this.socket.connectionState()==pa.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}}const ur={HEARTBEAT_INTERVAL:25e3},Do=[1e3,2e3,5e3,1e4],Bo=1e4;function Fo(){const s=new Map;return{get length(){return s.size},clear(){s.clear()},getItem(e){return s.has(e)?s.get(e):null},key(e){var t;return(t=Array.from(s.keys())[e])!==null&&t!==void 0?t:null},removeItem(e){s.delete(e)},setItem(e,t){s.set(e,String(t))}}}function Ho(){try{if(typeof globalThis<"u"&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return Fo()}const Wo=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;class Ko{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){var a;if(this.channels=new Array,this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint="",this.headers={},this.params={},this.ref=0,this.serializer=new Yt,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=i=>i?(...n)=>i(...n):(...n)=>fetch(...n),!(!((a=t?.params)===null||a===void 0)&&a.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=t.params.apikey;const r=this._initializeOptions(t);this.socketAdapter=new Uo(e,r),this.httpEndpoint=zi(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely("connect"),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){const t=e.message;throw new Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this._cancelPendingDisconnect(),this.isDisconnecting()?"ok":await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return t==="ok"&&e.teardown(),t}async removeAllChannels(){const e=this.channels.map(async a=>{const r=await a.unsubscribe();return a.teardown(),r}),t=await Promise.all(e);return await this.disconnect(),t}log(e,t,a){this.socketAdapter.log(e,t,a)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||pa.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){const a=`realtime:${e}`,r=this.getChannels().find(i=>i.topic===a);if(r)return r;{const i=new De(`realtime:${e}`,t,this);return this._cancelPendingDisconnect(),this.channels.push(i),i}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){const t=++this._authGeneration,a=this._performAuth(e,t);t===this._authGeneration&&(this._authPromise=a);try{await a}finally{this._authPromise===a&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic),this.channels.length===0&&(this.log("transport","no channels remaining, scheduling disconnect"),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log("transport","disconnecting immediately - no channels"),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log("transport","deferred disconnect fired - no channels, disconnecting"),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log("transport",`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log("transport","pending disconnect cancelled - channel activity detected"),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,t){let a,r=!1;if(e)a=e,r=!0;else if(this.accessToken)try{a=await this.accessToken()}catch(i){this.log("error","Error fetching access token from callback",i),a=this.accessTokenValue}else a=this.accessTokenValue;t===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:r&&(this._manuallySetToken=!0),this.accessTokenValue!=a&&(this.accessTokenValue=a,this.channels.forEach(i=>{const n={access_token:a,version:io};i.updateJoinPayload(n),i.joinedOnce&&i.channelAdapter.isJoined()&&i.channelAdapter.push(Ni.access_token,{access_token:a})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this._isManualToken()||this.setAuth().catch(t=>{this.log("error",`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(t=>{this.log("error","error waiting for auth on connect",t)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,a)=>{t!=="disconnected"&&(t=="sent"&&this._setAuthSafely(),e&&e(t,a))}}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");const e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&(this.log("worker","terminating worker"),this.workerRef.terminate(),this.workerRef=void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{const a=new Blob([Wo],{type:"application/javascript"});t=URL.createObjectURL(a)}return t}_initializeOptions(e){var t,a,r,i,n,o,c,u,h,d,_,p;this.worker=(t=e?.worker)!==null&&t!==void 0?t:!1,this.accessToken=(a=e?.accessToken)!==null&&a!==void 0?a:null;const m={};m.timeout=(r=e?.timeout)!==null&&r!==void 0?r:oo,m.heartbeatIntervalMs=(i=e?.heartbeatIntervalMs)!==null&&i!==void 0?i:ur.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=(n=e?.disconnectOnEmptyChannelsAfterMs)!==null&&n!==void 0?n:2*((o=e?.heartbeatIntervalMs)!==null&&o!==void 0?o:ur.HEARTBEAT_INTERVAL),m.transport=(c=e?.transport)!==null&&c!==void 0?c:ao.getWebSocketConstructor(),m.params=e?.params,m.logger=e?.logger,m.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),m.sessionStorage=(u=e?.sessionStorage)!==null&&u!==void 0?u:Ho(),m.reconnectAfterMs=(h=e?.reconnectAfterMs)!==null&&h!==void 0?h:(w=>Do[w-1]||Bo);let f,b;const v=(d=e?.vsn)!==null&&d!==void 0?d:no;switch(v){case Pi:f=(w,y)=>y(JSON.stringify(w)),b=(w,y)=>y(JSON.parse(w));break;case ji:f=this.serializer.encode.bind(this.serializer),b=this.serializer.decode.bind(this.serializer);break;default:throw new Error(`Unsupported serializer version: ${v}`)}if(m.vsn=v,m.encode=(_=e?.encode)!==null&&_!==void 0?_:f,m.decode=(p=e?.decode)!==null&&p!==void 0?p:b,m.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,m.params=Object.assign(Object.assign({},m.params),{log_level:this.logLevel})),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e?.workerUrl,m.autoSendHeartbeat=!this.worker}return m}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}}var Qt=class extends Error{constructor(s,e){super(s),this.name="IcebergError",this.status=e.status,this.icebergType=e.icebergType,this.icebergCode=e.icebergCode,this.details=e.details,this.isCommitStateUnknown=e.icebergType==="CommitStateUnknownException"||[500,502,504].includes(e.status)&&e.icebergType?.includes("CommitState")===!0}isNotFound(){return this.status===404}isConflict(){return this.status===409}isAuthenticationTimeout(){return this.status===419}};function Vo(s,e,t){const a=new URL(e,s);if(t)for(const[r,i]of Object.entries(t))i!==void 0&&a.searchParams.set(r,i);return a.toString()}async function Go(s){return!s||s.type==="none"?{}:s.type==="bearer"?{Authorization:`Bearer ${s.token}`}:s.type==="header"?{[s.name]:s.value}:s.type==="custom"?await s.getHeaders():{}}function Jo(s){const e=s.fetchImpl??globalThis.fetch;return{async request({method:t,path:a,query:r,body:i,headers:n}){const o=Vo(s.baseUrl,a,r),c=await Go(s.auth),u=await e(o,{method:t,headers:{...i?{"Content-Type":"application/json"}:{},...c,...n},body:i?JSON.stringify(i):void 0}),h=await u.text(),d=(u.headers.get("content-type")||"").includes("application/json"),_=d&&h?JSON.parse(h):h;if(!u.ok){const p=d?_:void 0,m=p?.error;throw new Qt(m?.message??`Request failed with status ${u.status}`,{status:u.status,icebergType:m?.type,icebergCode:m?.code,details:p})}return{status:u.status,headers:u.headers,data:_}}}}function us(s){return s.join("")}var Yo=class{constructor(s,e=""){this.client=s,this.prefix=e}async listNamespaces(s){const e=s?{parent:us(s.namespace)}:void 0;return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces`,query:e})).data.namespaces.map(a=>({namespace:a}))}async createNamespace(s,e){const t={namespace:s.namespace,properties:e?.properties};return(await this.client.request({method:"POST",path:`${this.prefix}/namespaces`,body:t})).data}async dropNamespace(s){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${us(s.namespace)}`})}async loadNamespaceMetadata(s){return{properties:(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${us(s.namespace)}`})).data.properties}}async namespaceExists(s){try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${us(s.namespace)}`}),!0}catch(e){if(e instanceof Qt&&e.status===404)return!1;throw e}}async createNamespaceIfNotExists(s,e){try{return await this.createNamespace(s,e)}catch(t){if(t instanceof Qt&&t.status===409)return;throw t}}};function _t(s){return s.join("")}var Qo=class{constructor(s,e="",t){this.client=s,this.prefix=e,this.accessDelegation=t}async listTables(s){return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${_t(s.namespace)}/tables`})).data.identifiers}async createTable(s,e){const t={};return this.accessDelegation&&(t["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${_t(s.namespace)}/tables`,body:e,headers:t})).data.metadata}async updateTable(s,e){const t=await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${_t(s.namespace)}/tables/${s.name}`,body:e});return{"metadata-location":t.data["metadata-location"],metadata:t.data.metadata}}async dropTable(s,e){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${_t(s.namespace)}/tables/${s.name}`,query:{purgeRequested:String(e?.purge??!1)}})}async loadTable(s){const e={};return this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${_t(s.namespace)}/tables/${s.name}`,headers:e})).data.metadata}async tableExists(s){const e={};this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation);try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${_t(s.namespace)}/tables/${s.name}`,headers:e}),!0}catch(t){if(t instanceof Qt&&t.status===404)return!1;throw t}}async createTableIfNotExists(s,e){try{return await this.createTable(s,e)}catch(t){if(t instanceof Qt&&t.status===409)return await this.loadTable({namespace:s.namespace,name:e.name});throw t}}},Xo=class{constructor(s){let e="v1";s.catalogName&&(e+=`/${s.catalogName}`);const t=s.baseUrl.endsWith("/")?s.baseUrl:`${s.baseUrl}/`;this.client=Jo({baseUrl:t,auth:s.auth,fetchImpl:s.fetch}),this.accessDelegation=s.accessDelegation?.join(","),this.namespaceOps=new Yo(this.client,e),this.tableOps=new Qo(this.client,e,this.accessDelegation)}async listNamespaces(s){return this.namespaceOps.listNamespaces(s)}async createNamespace(s,e){return this.namespaceOps.createNamespace(s,e)}async dropNamespace(s){await this.namespaceOps.dropNamespace(s)}async loadNamespaceMetadata(s){return this.namespaceOps.loadNamespaceMetadata(s)}async listTables(s){return this.tableOps.listTables(s)}async createTable(s,e){return this.tableOps.createTable(s,e)}async updateTable(s,e){return this.tableOps.updateTable(s,e)}async dropTable(s,e){await this.tableOps.dropTable(s,e)}async loadTable(s){return this.tableOps.loadTable(s)}async namespaceExists(s){return this.namespaceOps.namespaceExists(s)}async tableExists(s){return this.tableOps.tableExists(s)}async createNamespaceIfNotExists(s,e){return this.namespaceOps.createNamespaceIfNotExists(s,e)}async createTableIfNotExists(s,e){return this.tableOps.createTableIfNotExists(s,e)}};function Xt(s){"@babel/helpers - typeof";return Xt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Xt(s)}function Zo(s,e){if(Xt(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var a=t.call(s,e);if(Xt(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function el(s){var e=Zo(s,"string");return Xt(e)=="symbol"?e:e+""}function tl(s,e,t){return(e=el(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function hr(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(s);e&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(s,r).enumerable})),t.push.apply(t,a)}return t}function X(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?hr(Object(t),!0).forEach(function(a){tl(s,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):hr(Object(t)).forEach(function(a){Object.defineProperty(s,a,Object.getOwnPropertyDescriptor(t,a))})}return s}var ns=class extends Error{constructor(s,e="storage",t,a){super(s),this.__isStorageError=!0,this.namespace=e,this.name=e==="vectors"?"StorageVectorsError":"StorageError",this.status=t,this.statusCode=a}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}};function Ca(s){return typeof s=="object"&&s!==null&&"__isStorageError"in s}var ga=class extends ns{constructor(s,e,t,a="storage",r){super(s,a,e,t),this.name=a==="vectors"?"StorageVectorsApiError":"StorageApiError",this.status=e,this.statusCode=t,this.code=r}toJSON(){return X(X({},super.toJSON()),{},{code:this.code})}},sl=class extends ns{constructor(s,e,t="storage"){super(s,t),this.name=t==="vectors"?"StorageVectorsUnknownError":"StorageUnknownError",this.originalError=e}};function As(s,e,t){const a=X({},s),r=e.toLowerCase();for(const i of Object.keys(a))i.toLowerCase()===r&&delete a[i];return a[r]=t,a}function al(s){const e={};for(const[t,a]of Object.entries(s))e[t.toLowerCase()]=a;return e}const rl=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),il=s=>{if(typeof s!="object"||s===null)return!1;const e=Object.getPrototypeOf(s);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in s)&&!(Symbol.iterator in s)},va=s=>{if(Array.isArray(s))return s.map(t=>va(t));if(typeof s=="function"||s!==Object(s))return s;const e={};return Object.entries(s).forEach(([t,a])=>{const r=t.replace(/([-_][a-z])/gi,i=>i.toUpperCase().replace(/[-_]/g,""));e[r]=va(a)}),e},nl=s=>!s||typeof s!="string"||s.length===0||s.length>100||s.trim()!==s||s.includes("/")||s.includes("\\")?!1:/^[\w!.\*'() &$@=;:+,?-]+$/.test(s),Ls=s=>s.split("/").map(encodeURIComponent).join("/"),pr=s=>{if(typeof s=="object"&&s!==null){const e=s;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error;if(typeof e.error=="object"&&e.error!==null){const t=e.error;if(typeof t.message=="string")return t.message}}return JSON.stringify(s)},ol=async(s,e,t,a)=>{if(s!==null&&typeof s=="object"&&"json"in s&&typeof s.json=="function"){const r=s;let i=parseInt(String(r.status),10);Number.isFinite(i)||(i=500),r.json().then(n=>{const o=n?.statusCode||n?.code||i+"";e(new ga(pr(n),i,o,a,n?.code))}).catch(()=>{const n=i+"";e(new ga(r.statusText||`HTTP ${i} error`,i,n,a))})}else e(new sl(pr(s),s,a))},ll=(s,e,t,a)=>{const r={method:s,headers:e?.headers||{}};if(s==="GET"||s==="HEAD"||!a)return X(X({},r),t);if(il(a)){var i;const n=e?.headers||{};let o;for(const[c,u]of Object.entries(n))c.toLowerCase()==="content-type"&&(o=u);r.headers=As(n,"Content-Type",(i=o)!==null&&i!==void 0?i:"application/json"),r.body=JSON.stringify(a)}else r.body=a;return e?.duplex&&(r.duplex=e.duplex),X(X({},r),t)};async function jt(s,e,t,a,r,i,n){return new Promise((o,c)=>{s(t,ll(e,a,r,i)).then(u=>{if(!u.ok)throw u;if(a?.noResolveJson)return u;if(n==="vectors"){const h=u.headers.get("content-type");if(u.headers.get("content-length")==="0"||u.status===204)return{};if(!h||!h.includes("application/json"))return{}}return u.json()}).then(u=>o(u)).catch(u=>ol(u,c,a,n))})}function Di(s="storage"){return{get:async(e,t,a,r)=>jt(e,"GET",t,a,r,void 0,s),post:async(e,t,a,r,i)=>jt(e,"POST",t,r,i,a,s),put:async(e,t,a,r,i)=>jt(e,"PUT",t,r,i,a,s),head:async(e,t,a,r)=>jt(e,"HEAD",t,X(X({},a),{},{noResolveJson:!0}),r,void 0,s),remove:async(e,t,a,r,i)=>jt(e,"DELETE",t,r,i,a,s)}}const cl=Di("storage"),{get:Et,post:Ie,put:Rs,remove:Tt}=cl,Ee=Di("vectors");var Ct=class{constructor(s,e={},t,a="storage"){this.shouldThrowOnError=!1,this.url=s,this.headers=al(e),this.fetch=rl(t),this.namespace=a}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(s,e){return this.headers=As(this.headers,s,e),this}async handleOperation(s){var e=this;try{return{data:await s(),error:null}}catch(t){if(e.shouldThrowOnError)throw t;if(Ca(t))return{data:null,error:t};throw t}}};let Bi;Bi=Symbol.toStringTag;var dl=class{constructor(s,e){this.downloadFn=s,this.shouldThrowOnError=e,this[Bi]="StreamDownloadBuilder",this.promise=null}then(s,e){return this.getPromise().then(s,e)}catch(s){return this.getPromise().catch(s)}finally(s){return this.getPromise().finally(s)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var s=this;try{return{data:(await s.downloadFn()).body,error:null}}catch(e){if(s.shouldThrowOnError)throw e;if(Ca(e))return{data:null,error:e};throw e}}};let Fi;Fi=Symbol.toStringTag;var ul=class{constructor(s,e){this.downloadFn=s,this.shouldThrowOnError=e,this[Fi]="BlobDownloadBuilder",this.promise=null}asStream(){return new dl(this.downloadFn,this.shouldThrowOnError)}then(s,e){return this.getPromise().then(s,e)}catch(s){return this.getPromise().catch(s)}finally(s){return this.getPromise().finally(s)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var s=this;try{return{data:await(await s.downloadFn()).blob(),error:null}}catch(e){if(s.shouldThrowOnError)throw e;if(Ca(e))return{data:null,error:e};throw e}}};function _r(s,e){const t=new URL(s),a=e.pathname.endsWith("/")?e.pathname:`${e.pathname}/`;if(t.origin!==e.origin||!t.pathname.startsWith(a))throw new ns("Object path escapes the intended bucket endpoint");return t.href}const Ys={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},hl={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};function mr(s){const e=Object.fromEntries(Object.entries(s??{}).filter(([,t])=>t!==void 0));return X(X({},hl),e)}var pl=class extends Ct{constructor(s,e={},t,a){super(s,e,a,"storage"),this.bucketId=t}async uploadOrUpdate(s,e,t,a){var r=this;return r.handleOperation(async()=>{let i;const n=mr(a);let o=X(X({},r.headers),s==="POST"&&{"x-upsert":String(n.upsert)});const c=n.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?i=r.prepareUploadFormData(t,n):(i=t,o["cache-control"]=`max-age=${n.cacheControl}`,o["content-type"]=n.contentType,n.contentEncoding&&(o["content-encoding"]=n.contentEncoding),c&&(o["x-metadata"]=r.toBase64(r.encodeMetadata(c))),(typeof ReadableStream<"u"&&i instanceof ReadableStream||i&&typeof i=="object"&&"pipe"in i&&typeof i.pipe=="function")&&!n.duplex&&(n.duplex="half")),a?.headers)for(const[d,_]of Object.entries(a.headers))o=As(o,d,_);const u=r._removeEmptyFolders(e),h=await(s=="PUT"?Rs:Ie)(r.fetch,r._getRequestUrl("object",u),i,X({headers:o},n?.duplex?{duplex:n.duplex}:{}));return{path:u,id:h.Id,fullPath:h.Key}})}async upload(s,e,t){return this.uploadOrUpdate("POST",s,e,t)}async uploadToSignedUrl(s,e,t,a){var r=this;const i=r._removeEmptyFolders(s);return r.handleOperation(async()=>{const n=new URL(r._getRequestUrl("object/upload/sign",i));n.searchParams.set("token",e);let o;const c=mr(a);let u=X(X({},r.headers),{"x-upsert":String(c.upsert)});const h=c.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?o=r.prepareUploadFormData(t,c):(o=t,u["cache-control"]=`max-age=${c.cacheControl}`,u["content-type"]=c.contentType,c.contentEncoding&&(u["content-encoding"]=c.contentEncoding),h&&(u["x-metadata"]=r.toBase64(r.encodeMetadata(h))),(typeof ReadableStream<"u"&&o instanceof ReadableStream||o&&typeof o=="object"&&"pipe"in o&&typeof o.pipe=="function")&&!c.duplex&&(c.duplex="half")),a?.headers)for(const[d,_]of Object.entries(a.headers))u=As(u,d,_);return{path:i,fullPath:(await Rs(r.fetch,n.toString(),o,X({headers:u},c?.duplex?{duplex:c.duplex}:{}))).Key}})}async createSignedUploadUrl(s,e){var t=this;return t.handleOperation(async()=>{const a=X({},t.headers);e?.upsert&&(a["x-upsert"]="true");const r=await Ie(t.fetch,t._getRequestUrl("object/upload/sign",s),{},{headers:a}),i=new URL(t.url+r.url),n=i.searchParams.get("token");if(!n)throw new ns("No token returned by API");return{signedUrl:i.toString(),path:s,token:n}})}async update(s,e,t){return this.uploadOrUpdate("PUT",s,e,t)}async move(s,e,t){var a=this;return a.handleOperation(async()=>await Ie(a.fetch,`${a.url}/object/move`,{bucketId:a.bucketId,sourceKey:s,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId},{headers:a.headers}))}async copy(s,e,t){var a=this;return a.handleOperation(async()=>{const r=t;return{path:(await Ie(a.fetch,`${a.url}/object/copy`,{bucketId:a.bucketId,sourceKey:s,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId,copyMetadata:typeof r?.copyMetadata=="boolean"?r.copyMetadata:void 0,metadata:r?.copyMetadata===!1?r.metadata:void 0},{headers:a.headers})).Key}})}async createSignedUrl(s,e,t){var a=this;return a.handleOperation(async()=>{const r=typeof t?.transform=="object"&&t.transform!==null&&Object.keys(t.transform).length>0;let i=await Ie(a.fetch,a._getRequestUrl("object/sign",s),X(X({expiresIn:e},r?{transform:t.transform}:{}),t?.versionId!=null?{versionId:t.versionId}:{}),{headers:a.headers});const n=new URLSearchParams;t?.download&&n.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&n.set("cacheNonce",String(t.cacheNonce));const o=n.toString();return{signedUrl:encodeURI(`${a.url}${i.signedURL}${o?`&${o}`:""}`)}})}async createSignedUrls(s,e,t){var a=this;return a.handleOperation(async()=>{const r=await Ie(a.fetch,`${a.url}/object/sign/${a.bucketId}`,{expiresIn:e,paths:s},{headers:a.headers}),i=new URLSearchParams;t?.download&&i.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&i.set("cacheNonce",String(t.cacheNonce));const n=i.toString();return r.map(o=>X(X({},o),{},{signedUrl:o.signedURL?encodeURI(`${a.url}${o.signedURL}${n?`&${n}`:""}`):null}))})}download(s,e,t){const a=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image/authenticated":"object",r=new URLSearchParams;e?.transform&&this.applyTransformOptsToQuery(r,e.transform),e?.cacheNonce!=null&&r.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&r.set("versionId",String(e.versionId));const i=r.toString(),n=()=>Et(this.fetch,this._getRequestUrl(a,s,{queryString:i}),{headers:this.headers,noResolveJson:!0},t);return new ul(n,this.shouldThrowOnError)}async info(s,e){var t=this;const a=new URLSearchParams;e?.versionId!=null&&a.set("versionId",String(e.versionId));const r=a.toString();return t.handleOperation(async()=>va(await Et(t.fetch,t._getRequestUrl("object/info",s,{queryString:r}),{headers:t.headers})))}async exists(s){const{error:e}=await this.info(s);if(!e)return{data:!0,error:null};if(e instanceof ga&&(e.code==="NoSuchKey"||e.status===404&&e.code===void 0))return{data:!1,error:e};throw e}getPublicUrl(s,e){const t=this._getFinalPath(s),a=new URLSearchParams;e?.download&&a.set("download",e.download===!0?"":e.download),e?.transform&&this.applyTransformOptsToQuery(a,e.transform),e?.cacheNonce!=null&&a.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&a.set("versionId",String(e.versionId));const r=a.toString(),i=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image":"object";return{data:{publicUrl:encodeURI(`${this.url}/${i}/public/${t}`)+(r?`?${r}`:"")}}}async remove(s){var e=this;return e.handleOperation(async()=>await Tt(e.fetch,`${e.url}/object/${e.bucketId}`,{prefixes:s},{headers:e.headers}))}async purgeCache(s,e,t){var a=this;return a.handleOperation(async()=>{const r=new URLSearchParams;e?.transformations&&r.set("transformations","true");const i=r.toString();return await Tt(a.fetch,a._getRequestUrl("cdn",s,{encodePath:!0,queryString:i}),{},{headers:a.headers},t)})}async list(s,e,t){var a=this;return a.handleOperation(async()=>{const r=e?.sortBy?X(X({},Ys.sortBy),e.sortBy):Ys.sortBy,i=X(X(X({},Ys),e),{},{sortBy:r,prefix:s||""});return await Ie(a.fetch,`${a.url}/object/list/${a.bucketId}`,i,{headers:a.headers},t)})}async listV2(s,e){var t=this;return t.handleOperation(async()=>{const a=X({},s);return await Ie(t.fetch,`${t.url}/object/list-v2/${t.bucketId}`,a,{headers:t.headers},e)})}prepareUploadFormData(s,e){const t=new FormData,a=[];s instanceof FormData?s.forEach((r,i)=>{typeof r=="string"?t.append(i,r):a.push([i,r])}):a.push(["",s]),t.has("cacheControl")||t.append("cacheControl",e.cacheControl),e.metadata&&!t.has("metadata")&&t.append("metadata",this.encodeMetadata(e.metadata)),e.contentEncoding&&!t.has("contentEncoding")&&t.append("contentEncoding",e.contentEncoding);for(const[r,i]of a)t.append(r,i);return t}encodeMetadata(s){return JSON.stringify(s)}toBase64(s){return typeof Buffer<"u"?Buffer.from(s).toString("base64"):btoa(s)}_getRequestUrl(s,e,{encodePath:t=!1,queryString:a=""}={}){const r=this._getFinalPath(e),i=t?Ls(String(this.bucketId)):this.bucketId,n=`${this.url}/${s}/${t?Ls(r):r}${a?`?${a}`:""}`,o=new URL(`${this.url}/${s}/`),c=_r(n,o),u=new URL(`${this.url}/${s}/${i}/`);if(u.pathname.startsWith(o.pathname)){const h=u.pathname.slice(o.pathname.length).split("/")[0];h&&(u.pathname=`${o.pathname}${h}/`)}return _r(c,u)}_getFinalPath(s){return`${this.bucketId}/${s.replace(/^\/+/,"")}`}_removeEmptyFolders(s){return s.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}applyTransformOptsToQuery(s,e){return e.width&&s.set("width",e.width.toString()),e.height&&s.set("height",e.height.toString()),e.resize&&s.set("resize",e.resize),e.format&&s.set("format",e.format),e.quality&&s.set("quality",e.quality.toString()),s}};const _l="2.120.0",os={"X-Client-Info":`storage-js/${_l}`};var ml=class extends Ct{constructor(s,e={},t,a){const r=new URL(s);a?.useNewHostname&&/supabase\.(co|in|red)$/.test(r.hostname)&&!r.hostname.includes("storage.supabase.")&&(r.hostname=r.hostname.replace("supabase.","storage.supabase."));const i=r.href.replace(/\/$/,""),n=X(X({},os),e);super(i,n,t,"storage")}async listBuckets(s){var e=this;return e.handleOperation(async()=>{const t=e.listBucketOptionsToQueryString(s);return await Et(e.fetch,`${e.url}/bucket${t}`,{headers:e.headers})})}async getBucket(s){var e=this;return e.handleOperation(async()=>await Et(e.fetch,`${e.url}/bucket/${s}`,{headers:e.headers}))}async createBucket(s,e={public:!1}){var t=this;return t.handleOperation(async()=>await Ie(t.fetch,`${t.url}/bucket`,{id:s,name:s,type:e.type,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async updateBucket(s,e){var t=this;return t.handleOperation(async()=>await Rs(t.fetch,`${t.url}/bucket/${s}`,{id:s,name:s,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async emptyBucket(s){var e=this;return e.handleOperation(async()=>await Ie(e.fetch,`${e.url}/bucket/${s}/empty`,{},{headers:e.headers}))}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await Tt(e.fetch,`${e.url}/bucket/${s}`,{},{headers:e.headers}))}async getBucketLifecycle(s){var e=this;return e.handleOperation(async()=>await Et(e.fetch,e.bucketLifecycleUrl(s),{headers:e.headers}))}async updateBucketLifecycle(s,e){var t=this;return t.handleOperation(async()=>await Rs(t.fetch,t.bucketLifecycleUrl(s),e,{headers:t.headers}))}async deleteBucketLifecycle(s){var e=this;return e.handleOperation(async()=>await Tt(e.fetch,e.bucketLifecycleUrl(s),{},{headers:e.headers}))}async purgeBucketCache(s,e,t){var a=this;return a.handleOperation(async()=>{const r=new URLSearchParams;e?.transformations&&r.set("transformations","true");const i=r.toString();return await Tt(a.fetch,`${a.url}/cdn/${Ls(s)}${i?`?${i}`:""}`,{},{headers:a.headers},t)})}bucketLifecycleUrl(s){return`${this.url}/bucket/${Ls(s)}/lifecycle`}listBucketOptionsToQueryString(s){const e={};return s&&("limit"in s&&(e.limit=String(s.limit)),"offset"in s&&(e.offset=String(s.offset)),s.search&&(e.search=s.search),s.sortColumn&&(e.sortColumn=s.sortColumn),s.sortOrder&&(e.sortOrder=s.sortOrder)),Object.keys(e).length>0?"?"+new URLSearchParams(e).toString():""}},fl=class extends Ct{constructor(s,e={},t){const a=s.replace(/\/$/,""),r=X(X({},os),e);super(a,r,t,"storage")}async createBucket(s){var e=this;return e.handleOperation(async()=>await Ie(e.fetch,`${e.url}/bucket`,{name:s},{headers:e.headers}))}async listBuckets(s){var e=this;return e.handleOperation(async()=>{const t=new URLSearchParams;s?.limit!==void 0&&t.set("limit",s.limit.toString()),s?.offset!==void 0&&t.set("offset",s.offset.toString()),s?.sortColumn&&t.set("sortColumn",s.sortColumn),s?.sortOrder&&t.set("sortOrder",s.sortOrder),s?.search&&t.set("search",s.search);const a=t.toString(),r=a?`${e.url}/bucket?${a}`:`${e.url}/bucket`;return await Et(e.fetch,r,{headers:e.headers})})}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await Tt(e.fetch,`${e.url}/bucket/${s}`,{},{headers:e.headers}))}from(s){var e=this;if(!nl(s))throw new ns("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");const t=new Xo({baseUrl:this.url,catalogName:s,auth:{type:"custom",getHeaders:async()=>e.headers},fetch:this.fetch}),a=this.shouldThrowOnError;return new Proxy(t,{get(r,i){const n=r[i];return typeof n!="function"?n:async(...o)=>{try{return{data:await n.apply(r,o),error:null}}catch(c){if(a)throw c;return{data:null,error:c}}}}})}},gl=class extends Ct{constructor(s,e={},t){const a=s.replace(/\/$/,""),r=X(X({},os),{},{"Content-Type":"application/json"},e);super(a,r,t,"vectors")}async createIndex(s){var e=this;return e.handleOperation(async()=>await Ee.post(e.fetch,`${e.url}/CreateIndex`,s,{headers:e.headers})||{})}async getIndex(s,e){var t=this;return t.handleOperation(async()=>await Ee.post(t.fetch,`${t.url}/GetIndex`,{vectorBucketName:s,indexName:e},{headers:t.headers}))}async listIndexes(s){var e=this;return e.handleOperation(async()=>await Ee.post(e.fetch,`${e.url}/ListIndexes`,s,{headers:e.headers}))}async deleteIndex(s,e){var t=this;return t.handleOperation(async()=>await Ee.post(t.fetch,`${t.url}/DeleteIndex`,{vectorBucketName:s,indexName:e},{headers:t.headers})||{})}},vl=class extends Ct{constructor(s,e={},t){const a=s.replace(/\/$/,""),r=X(X({},os),{},{"Content-Type":"application/json"},e);super(a,r,t,"vectors")}async putVectors(s){var e=this;if(s.vectors.length<1||s.vectors.length>500)throw new Error("Vector batch size must be between 1 and 500 items");return e.handleOperation(async()=>await Ee.post(e.fetch,`${e.url}/PutVectors`,s,{headers:e.headers})||{})}async getVectors(s){var e=this;return e.handleOperation(async()=>await Ee.post(e.fetch,`${e.url}/GetVectors`,s,{headers:e.headers}))}async listVectors(s){var e=this;if(s.segmentCount!==void 0){if(s.segmentCount<1||s.segmentCount>16)throw new Error("segmentCount must be between 1 and 16");if(s.segmentIndex!==void 0&&(s.segmentIndex<0||s.segmentIndex>=s.segmentCount))throw new Error(`segmentIndex must be between 0 and ${s.segmentCount-1}`)}return e.handleOperation(async()=>await Ee.post(e.fetch,`${e.url}/ListVectors`,s,{headers:e.headers}))}async queryVectors(s){var e=this;return e.handleOperation(async()=>await Ee.post(e.fetch,`${e.url}/QueryVectors`,s,{headers:e.headers}))}async deleteVectors(s){var e=this;if(s.keys.length<1||s.keys.length>500)throw new Error("Keys batch size must be between 1 and 500 items");return e.handleOperation(async()=>await Ee.post(e.fetch,`${e.url}/DeleteVectors`,s,{headers:e.headers})||{})}},bl=class extends Ct{constructor(s,e={},t){const a=s.replace(/\/$/,""),r=X(X({},os),{},{"Content-Type":"application/json"},e);super(a,r,t,"vectors")}async createBucket(s){var e=this;return e.handleOperation(async()=>await Ee.post(e.fetch,`${e.url}/CreateVectorBucket`,{vectorBucketName:s},{headers:e.headers})||{})}async getBucket(s){var e=this;return e.handleOperation(async()=>await Ee.post(e.fetch,`${e.url}/GetVectorBucket`,{vectorBucketName:s},{headers:e.headers}))}async listBuckets(s={}){var e=this;return e.handleOperation(async()=>await Ee.post(e.fetch,`${e.url}/ListVectorBuckets`,s,{headers:e.headers}))}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await Ee.post(e.fetch,`${e.url}/DeleteVectorBucket`,{vectorBucketName:s},{headers:e.headers})||{})}},yl=class extends bl{constructor(s,e={}){super(s,e.headers||{},e.fetch)}from(s){return new wl(this.url,this.headers,s,this.fetch)}async createBucket(s){var e=()=>super.createBucket,t=this;return e().call(t,s)}async getBucket(s){var e=()=>super.getBucket,t=this;return e().call(t,s)}async listBuckets(s={}){var e=()=>super.listBuckets,t=this;return e().call(t,s)}async deleteBucket(s){var e=()=>super.deleteBucket,t=this;return e().call(t,s)}},wl=class extends gl{constructor(s,e,t,a){super(s,e,a),this.vectorBucketName=t}async createIndex(s){var e=()=>super.createIndex,t=this;return e().call(t,X(X({},s),{},{vectorBucketName:t.vectorBucketName}))}async listIndexes(s={}){var e=()=>super.listIndexes,t=this;return e().call(t,X(X({},s),{},{vectorBucketName:t.vectorBucketName}))}async getIndex(s){var e=()=>super.getIndex,t=this;return e().call(t,t.vectorBucketName,s)}async deleteIndex(s){var e=()=>super.deleteIndex,t=this;return e().call(t,t.vectorBucketName,s)}index(s){return new kl(this.url,this.headers,this.vectorBucketName,s,this.fetch)}},kl=class extends vl{constructor(s,e,t,a,r){super(s,e,r),this.vectorBucketName=t,this.indexName=a}async putVectors(s){var e=()=>super.putVectors,t=this;return e().call(t,X(X({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async getVectors(s){var e=()=>super.getVectors,t=this;return e().call(t,X(X({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async listVectors(s={}){var e=()=>super.listVectors,t=this;return e().call(t,X(X({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async queryVectors(s){var e=()=>super.queryVectors,t=this;return e().call(t,X(X({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async deleteVectors(s){var e=()=>super.deleteVectors,t=this;return e().call(t,X(X({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}},xl=class extends ml{constructor(s,e={},t,a){super(s,e,t,a)}from(s){return new pl(this.url,this.headers,s,this.fetch)}get vectors(){return new yl(this.url+"/vector",{headers:this.headers,fetch:this.fetch})}get analytics(){return new fl(this.url+"/iceberg",this.headers,this.fetch)}};const Hi="2.120.0",Be=30*1e3,Bt=3,Qs=Bt*Be,$l=2*Be,Sl="http://localhost:9999",El="supabase.auth.token",Tl={"X-Client-Info":`gotrue-js/${Hi}`},ba="X-Supabase-Api-Version",Wi={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},Al=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,it="sb_flow_id",Ll=5,Rl=600*1e3;class Zt extends Error{constructor(e,t,a){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=a}toJSON(){return{name:this.name,message:this.message,status:this.status,code:this.code}}}function H(s){return typeof s=="object"&&s!==null&&"__isAuthError"in s}class ql extends Zt{constructor(e,t,a){super(e,t,a),this.name="AuthApiError",this.status=t,this.code=a}}function fr(s){return H(s)&&s.name==="AuthApiError"}class Ce extends Zt{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class Ne extends Zt{constructor(e,t,a,r){super(e,a,r),this.name=t,this.status=a}}class me extends Ne{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function hs(s){return H(s)&&s.name==="AuthSessionMissingError"}class mt extends Ne{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class ps extends Ne{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class _s extends Ne{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}function Il(s){return H(s)&&s.name==="AuthImplicitGrantRedirectError"}class gr extends Ne{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}class Cl extends Ne{constructor(){super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.","AuthPKCECodeVerifierMissingError",400,"pkce_code_verifier_not_found")}}class bs extends Ne{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function Nt(s){return H(s)&&s.name==="AuthRetryableFetchError"}class vr extends Ne{constructor(e="Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)"){super(e,"AuthRefreshDiscardedError",409,void 0)}}function br(s){return H(s)&&s.name==="AuthRefreshDiscardedError"}class yr extends Ne{constructor(e,t,a){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=a}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{reasons:this.reasons})}}class qs extends Ne{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}}const Is="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),wr=` 	
\r=`.split(""),Ol=(()=>{const s=new Array(128);for(let e=0;e<s.length;e+=1)s[e]=-1;for(let e=0;e<wr.length;e+=1)s[wr[e].charCodeAt(0)]=-2;for(let e=0;e<Is.length;e+=1)s[Is[e].charCodeAt(0)]=e;return s})();function kr(s,e,t){if(s!==null)for(e.queue=e.queue<<8|s,e.queuedBits+=8;e.queuedBits>=6;){const a=e.queue>>e.queuedBits-6&63;t(Is[a]),e.queuedBits-=6}else if(e.queuedBits>0)for(e.queue=e.queue<<6-e.queuedBits,e.queuedBits=6;e.queuedBits>=6;){const a=e.queue>>e.queuedBits-6&63;t(Is[a]),e.queuedBits-=6}}function Ki(s,e,t){const a=Ol[s];if(a>-1)for(e.queue=e.queue<<6|a,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(a===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(s)}"`)}}function xr(s){const e=[],t=n=>{e.push(String.fromCodePoint(n))},a={utf8seq:0,codepoint:0},r={queue:0,queuedBits:0},i=n=>{Nl(n,a,t)};for(let n=0;n<s.length;n+=1)Ki(s.charCodeAt(n),r,i);return e.join("")}function Pl(s,e){if(s<=127){e(s);return}else if(s<=2047){e(192|s>>6),e(128|s&63);return}else if(s<=65535){e(224|s>>12),e(128|s>>6&63),e(128|s&63);return}else if(s<=1114111){e(240|s>>18),e(128|s>>12&63),e(128|s>>6&63),e(128|s&63);return}throw new Error(`Unrecognized Unicode codepoint: ${s.toString(16)}`)}function jl(s,e){for(let t=0;t<s.length;t+=1){let a=s.charCodeAt(t);if(a>55295&&a<=56319){const r=(a-55296)*1024&65535;a=(s.charCodeAt(t+1)-56320&65535|r)+65536,t+=1}Pl(a,e)}}function Nl(s,e,t){if(e.utf8seq===0){if(s<=127){t(s);return}for(let a=1;a<6;a+=1)if((s>>7-a&1)===0){e.utf8seq=a;break}if(e.utf8seq===2)e.codepoint=s&31;else if(e.utf8seq===3)e.codepoint=s&15;else if(e.utf8seq===4)e.codepoint=s&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(s<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|s&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function At(s){const e=[],t={queue:0,queuedBits:0},a=r=>{e.push(r)};for(let r=0;r<s.length;r+=1)Ki(s.charCodeAt(r),t,a);return new Uint8Array(e)}function Ml(s){const e=[];return jl(s,t=>e.push(t)),new Uint8Array(e)}function nt(s){const e=[],t={queue:0,queuedBits:0},a=r=>{e.push(r)};return s.forEach(r=>kr(r,t,a)),kr(null,t,a),e.join("")}function Vi(s){return Math.round(Date.now()/1e3)+s}function zl(){return Symbol("auth-callback")}const fe=()=>typeof window<"u"&&typeof document<"u",Ze={tested:!1,writable:!1},Gi=()=>{if(!fe())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(Ze.tested)return Ze.writable;const s=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(s,s),globalThis.localStorage.removeItem(s),Ze.tested=!0,Ze.writable=!0}catch{Ze.tested=!0,Ze.writable=!1}return Ze.writable};function $r(s){const e={},t=new URL(s);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((r,i)=>{e[i]=r})}catch{}return t.searchParams.forEach((a,r)=>{e[r]=a}),e}const Ji=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),Ul=s=>typeof s=="object"&&s!==null&&"status"in s&&"ok"in s&&"json"in s&&typeof s.json=="function",Fe=async(s,e,t)=>{await s.setItem(e,JSON.stringify(t))},ve=async(s,e)=>{const t=await s.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return null}},xe=async(s,e)=>{await s.removeItem(e)};class Us{constructor(){this.promise=new Us.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}}Us.promiseConstructor=Promise;function ms(s){const e=s.split(".");if(e.length!==3)throw new qs("Invalid JWT structure");for(let a=0;a<e.length;a++)if(!Al.test(e[a]))throw new qs("JWT not in base64url format");return{header:JSON.parse(xr(e[0])),payload:JSON.parse(xr(e[1])),signature:At(e[2]),raw:{header:e[0],payload:e[1]}}}async function Dl(s){return await new Promise(e=>{setTimeout(()=>e(null),s)})}function Bl(s,e){return new Promise((a,r)=>{(async()=>{for(let i=0;i<1/0;i++)try{const n=await s(i);if(!e(i,null,n)){a(n);return}}catch(n){if(!e(i,n)){r(n);return}}})()})}function Yi(s){return("0"+s.toString(16)).substr(-2)}function Fl(){const e=new Uint32Array(56);if(typeof crypto>"u"){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",a=t.length;let r="";for(let i=0;i<56;i++)r+=t.charAt(Math.floor(Math.random()*a));return r}return crypto.getRandomValues(e),Array.from(e,Yi).join("")}async function Hl(s){const t=new TextEncoder().encode(s),a=await crypto.subtle.digest("SHA-256",t),r=new Uint8Array(a);return Array.from(r).map(i=>String.fromCharCode(i)).join("")}async function Wl(s){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),s;const t=await Hl(s);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}const Kl=/^[a-zA-Z0-9_-]{8,64}$/;function ys(s){return typeof s=="string"&&Kl.test(s)?s:null}function Vl(){if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function"){const e=new Uint8Array(16);return crypto.getRandomValues(e),Array.from(e,Yi).join("")}let s="";for(let e=0;e<32;e++)s+=Math.floor(Math.random()*16).toString(16);return s}const Rt=(s,e)=>`${s}-flow-${e}-code-verifier`,es=s=>`${s}-flows-code-verifier`;async function Oa(s,e){const t=await ve(s,es(e));return Array.isArray(t)?t.filter(a=>ys(a)!==null):[]}async function Gl(s,e,t,a,r){await Fe(s,Rt(e,t),a);const i=(await Oa(s,e)).filter(n=>n!==t);for(i.push(t);i.length>Ll;){const n=i.shift();await xe(s,Rt(e,n)),r?.(n)}await Fe(s,es(e),i),await Fe(s,`${e}-code-verifier`,a)}async function Jl(s,e,t){if(t){const r=await ve(s,Rt(e,t));return{verifier:typeof r=="string"?r:null,flowId:t}}const a=await ve(s,`${e}-code-verifier`);return{verifier:typeof a=="string"?a:null,flowId:null}}async function qe(s,e,t){const a=`${e}-code-verifier`;if(!t){await xe(s,a);return}const r=Rt(e,t),i=await ve(s,r);await xe(s,r);const n=await Oa(s,e),o=n.filter(c=>c!==t);o.length!==n.length&&(o.length>0?await Fe(s,es(e),o):await xe(s,es(e))),i!=null&&i===await ve(s,a)&&await xe(s,a)}async function Yl(s,e){const t=await Oa(s,e);for(const a of t)await xe(s,Rt(e,a));await xe(s,es(e)),await xe(s,`${e}-code-verifier`)}function Ql(s,e){const t=s.indexOf("#");let a=t===-1?s:s.slice(0,t);const r=t===-1?"":s.slice(t),i=a.indexOf("?");if(i!==-1){const o=a.slice(0,i),c=a.slice(i+1).split("&").filter(u=>u!==""&&u!==it&&!u.startsWith(`${it}=`));a=c.length>0?`${o}?${c.join("&")}`:o}const n=a.includes("?")?"&":"?";return`${a}${n}${it}=${encodeURIComponent(e)}${r}`}async function Xl(s,e,t=!1,a){const r=Fl();let i=r;t&&(i+="/recovery");const n=Vl();await Gl(s,e,n,i,a);const o=await Wl(r);return[o,r===o?"plain":"s256",n]}const Zl=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function ec(s){const e=s.headers.get(ba);if(!e||!e.match(Zl))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function tc(s){if(!s)throw new Error("Missing exp claim");const e=Math.floor(Date.now()/1e3);if(s<=e)throw new Error("JWT has expired")}function sc(s){switch(s){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}const ac=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function Me(s){if(!ac.test(s))throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")}function Mt(s){if(!s.recoveryCodes)throw new Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).")}function Xs(){const s={};return new Proxy(s,{get:(e,t)=>{if(t==="__isUserNotAvailableProxy")return!0;if(typeof t=="symbol"){const a=t.toString();if(a==="Symbol(Symbol.toPrimitive)"||a==="Symbol(Symbol.toStringTag)"||a==="Symbol(util.inspect.custom)")return}throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function rc(s,e){return new Proxy(s,{get:(t,a,r)=>{if(a==="__isInsecureUserWarningProxy")return!0;if(typeof a=="symbol"){const i=a.toString();if(i==="Symbol(Symbol.toPrimitive)"||i==="Symbol(Symbol.toStringTag)"||i==="Symbol(util.inspect.custom)"||i==="Symbol(nodejs.util.inspect.custom)")return Reflect.get(t,a,r)}return!e.value&&typeof a=="string"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),e.value=!0),Reflect.get(t,a,r)}})}function Sr(s){return JSON.parse(JSON.stringify(s))}const tt=s=>{if(typeof s=="object"&&s!==null){const e=s;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error}return JSON.stringify(s)},Er=[500,501,502,503,504,520,521,522,523,524,525,526,527,528,529,530];async function Tr(s){var e;if(!Ul(s))throw new bs(tt(s),0);let t;try{t=await s.json()}catch(i){throw Er.includes(s.status)?new bs(s.statusText||`HTTP ${s.status}`,s.status):new Ce(tt(i),i)}if(Er.includes(s.status))throw new bs(tt(t),s.status);let a;const r=ec(s);if(r&&r.getTime()>=Wi["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?a=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(a=t.error_code),a){if(a==="weak_password")throw new yr(tt(t),s.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(a==="session_not_found")throw new me}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((i,n)=>i&&typeof n=="string",!0))throw new yr(tt(t),s.status,t.weak_password.reasons);throw new ql(tt(t),s.status||500,a)}const ic=(s,e,t,a)=>{const r={method:s,headers:e?.headers||{}};return s==="GET"?r:(r.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),r.body=JSON.stringify(a),Object.assign(Object.assign({},r),t))};async function Y(s,e,t,a){var r;const i=Object.assign({},a?.headers);i[ba]||(i[ba]=Wi["2024-01-01"].name),a?.jwt&&(i.Authorization=`Bearer ${a.jwt}`);const n=(r=a?.query)!==null&&r!==void 0?r:{};a?.redirectTo&&(n.redirect_to=a.redirectTo);const o=Object.keys(n).length?"?"+new URLSearchParams(n).toString():"",c=await nc(s,e,t+o,{headers:i,noResolveJson:a?.noResolveJson},{},a?.body);return a?.xform?a?.xform(c):{data:Object.assign({},c),error:null}}async function nc(s,e,t,a,r,i){const n=ic(e,a,r,i);let o;try{o=await s(t,Object.assign({},n))}catch(c){throw new bs(tt(c),0)}if(o.ok||await Tr(o),a?.noResolveJson)return o;try{return await o.json()}catch(c){await Tr(c)}}function Le(s){var e;let t=null;cc(s)&&(t=Object.assign({},s),s.expires_at||(t.expires_at=Vi(s.expires_in)));const a=(e=s.user)!==null&&e!==void 0?e:typeof s?.id=="string"?s:null;return{data:{session:t,user:a},error:null}}function Ar(s){const e=Le(s);return!e.error&&s.weak_password&&typeof s.weak_password=="object"&&Array.isArray(s.weak_password.reasons)&&s.weak_password.reasons.length&&s.weak_password.message&&typeof s.weak_password.message=="string"&&s.weak_password.reasons.reduce((t,a)=>t&&typeof a=="string",!0)&&(e.data.weak_password=s.weak_password),e}function ot(s){var e;return{data:{user:(e=s.user)!==null&&e!==void 0?e:s},error:null}}function oc(s){return{data:s,error:null}}function lc(s){const{action_link:e,email_otp:t,hashed_token:a,redirect_to:r,verification_type:i}=s,n=zs(s,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),o={action_link:e,email_otp:t,hashed_token:a,redirect_to:r,verification_type:i},c=Object.assign({},n);return{data:{properties:o,user:c},error:null}}function Lr(s){return s}function cc(s){return!!s.access_token&&!!s.refresh_token&&!!s.expires_in}const Zs=["global","local","others"];class dc{constructor({url:e="",headers:t={},fetch:a,experimental:r}){this.url=e,this.headers=t,this.fetch=Ji(a),this.experimental=r??{},this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)},this.oauth={listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),updateClient:this._updateOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)},this.customProviders={listProviders:this._listCustomProviders.bind(this),createProvider:this._createCustomProvider.bind(this),getProvider:this._getCustomProvider.bind(this),updateProvider:this._updateCustomProvider.bind(this),deleteProvider:this._deleteCustomProvider.bind(this)},this.passkey={listPasskeys:this._adminListPasskeys.bind(this),deletePasskey:this._adminDeletePasskey.bind(this)}}async signOut(e,t=Zs[0]){if(Zs.indexOf(t)<0)throw new Error(`@supabase/auth-js: Parameter scope must be one of ${Zs.join(", ")}`);try{return await Y(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(a){if(H(a))return{data:null,error:a};throw a}}async inviteUserByEmail(e,t={}){try{return await Y(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:ot})}catch(a){if(H(a))return{data:{user:null},error:a};throw a}}async generateLink(e){try{const{options:t}=e,a=zs(e,["options"]),r=Object.assign(Object.assign({},a),t);return"newEmail"in a&&(r.new_email=a?.newEmail,delete r.newEmail),await Y(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:r,headers:this.headers,xform:lc,redirectTo:t?.redirectTo})}catch(t){if(H(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await Y(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:ot})}catch(t){if(H(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,a,r,i,n,o,c;try{const u={nextPage:null,lastPage:0,total:0},h=await Y(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(a=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&a!==void 0?a:"",per_page:(i=(r=e?.perPage)===null||r===void 0?void 0:r.toString())!==null&&i!==void 0?i:""},xform:Lr});if(h.error)throw h.error;const d=await h.json(),_=(n=h.headers.get("x-total-count"))!==null&&n!==void 0?n:0,p=(c=(o=h.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return p.length>0&&(p.forEach(m=>{const f=parseInt(m.split(";")[0].split("=")[1].substring(0,1)),b=JSON.parse(m.split(";")[1].split("=")[1]);u[`${b}Page`]=f}),u.total=parseInt(_)),{data:Object.assign(Object.assign({},d),u),error:null}}catch(u){if(H(u))return{data:{users:[]},error:u};throw u}}async getUserById(e){Me(e);try{return await Y(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:ot})}catch(t){if(H(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){Me(e);try{return await Y(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:ot})}catch(a){if(H(a))return{data:{user:null},error:a};throw a}}async deleteUser(e,t=!1){Me(e);try{const{data:a,error:r}=await this.getUserById(e);return r?{data:{user:null},error:r}:(await Y(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},noResolveJson:!0}),{data:a,error:null})}catch(a){if(H(a))return{data:{user:null},error:a};throw a}}async _listFactors(e){Me(e.userId);try{const{data:t,error:a}=await Y(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:r=>({data:{factors:r},error:null})});return{data:t,error:a}}catch(t){if(H(t))return{data:null,error:t};throw t}}async _deleteFactor(e){Me(e.userId),Me(e.id);try{return{data:await Y(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(H(t))return{data:null,error:t};throw t}}async _listOAuthClients(e){var t,a,r,i,n,o,c;try{const u={nextPage:null,lastPage:0,total:0},h=await Y(this.fetch,"GET",`${this.url}/admin/oauth/clients`,{headers:this.headers,noResolveJson:!0,query:{page:(a=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&a!==void 0?a:"",per_page:(i=(r=e?.perPage)===null||r===void 0?void 0:r.toString())!==null&&i!==void 0?i:""},xform:Lr});if(h.error)throw h.error;const d=await h.json(),_=(n=h.headers.get("x-total-count"))!==null&&n!==void 0?n:0,p=(c=(o=h.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return p.length>0&&(p.forEach(m=>{const f=parseInt(m.split(";")[0].split("=")[1].substring(0,1)),b=JSON.parse(m.split(";")[1].split("=")[1]);u[`${b}Page`]=f}),u.total=parseInt(_)),{data:Object.assign(Object.assign({},d),u),error:null}}catch(u){if(H(u))return{data:{clients:[]},error:u};throw u}}async _createOAuthClient(e){try{return await Y(this.fetch,"POST",`${this.url}/admin/oauth/clients`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(H(t))return{data:null,error:t};throw t}}async _getOAuthClient(e){try{return await Y(this.fetch,"GET",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(H(t))return{data:null,error:t};throw t}}async _updateOAuthClient(e,t){try{return await Y(this.fetch,"PUT",`${this.url}/admin/oauth/clients/${e}`,{body:t,headers:this.headers,xform:a=>({data:a,error:null})})}catch(a){if(H(a))return{data:null,error:a};throw a}}async _deleteOAuthClient(e){try{return await Y(this.fetch,"DELETE",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(H(t))return{data:null,error:t};throw t}}async _regenerateOAuthClientSecret(e){try{return await Y(this.fetch,"POST",`${this.url}/admin/oauth/clients/${e}/regenerate_secret`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(H(t))return{data:null,error:t};throw t}}async _listCustomProviders(e){try{const t={};return e?.type&&(t.type=e.type),await Y(this.fetch,"GET",`${this.url}/admin/custom-providers`,{headers:this.headers,query:t,xform:a=>{var r;return{data:{providers:(r=a?.providers)!==null&&r!==void 0?r:[]},error:null}}})}catch(t){if(H(t))return{data:{providers:[]},error:t};throw t}}async _createCustomProvider(e){try{return await Y(this.fetch,"POST",`${this.url}/admin/custom-providers`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(H(t))return{data:null,error:t};throw t}}async _getCustomProvider(e){try{return await Y(this.fetch,"GET",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(H(t))return{data:null,error:t};throw t}}async _updateCustomProvider(e,t){try{return await Y(this.fetch,"PUT",`${this.url}/admin/custom-providers/${e}`,{body:t,headers:this.headers,xform:a=>({data:a,error:null})})}catch(a){if(H(a))return{data:null,error:a};throw a}}async _deleteCustomProvider(e){try{return await Y(this.fetch,"DELETE",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(H(t))return{data:null,error:t};throw t}}async _adminListPasskeys(e){Me(e.userId);try{return await Y(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/passkeys`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(H(t))return{data:null,error:t};throw t}}async _adminDeletePasskey(e){Me(e.userId),Me(e.passkeyId);try{return await Y(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(H(t))return{data:null,error:t};throw t}}}function Rr(s={}){return{getItem:e=>s[e]||null,setItem:(e,t)=>{s[e]=t},removeItem:e=>{delete s[e]}}}globalThis&&Gi()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug");class uc extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}function hc(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}function Qi(s){if(!/^0x[a-fA-F0-9]{40}$/.test(s))throw new Error(`@supabase/auth-js: Address "${s}" is invalid.`);return s.toLowerCase()}function pc(s){return parseInt(s,16)}function _c(s){const e=new TextEncoder().encode(s);return"0x"+Array.from(e,a=>a.toString(16).padStart(2,"0")).join("")}function mc(s){var e;const{chainId:t,domain:a,expirationTime:r,issuedAt:i=new Date,nonce:n,notBefore:o,requestId:c,resources:u,scheme:h,uri:d,version:_}=s;{if(!Number.isInteger(t))throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`);if(!a)throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');if(n&&n.length<8)throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${n}`);if(!d)throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');if(_!=="1")throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${_}`);if(!((e=s.statement)===null||e===void 0)&&e.includes(`
`))throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${s.statement}`)}const p=Qi(s.address),m=h?`${h}://${a}`:a,f=s.statement?`${s.statement}
`:"",b=`${m} wants you to sign in with your Ethereum account:
${p}

${f}`;let v=`URI: ${d}
Version: ${_}
Chain ID: ${t}${n?`
Nonce: ${n}`:""}
Issued At: ${i.toISOString()}`;if(r&&(v+=`
Expiration Time: ${r.toISOString()}`),o&&(v+=`
Not Before: ${o.toISOString()}`),c&&(v+=`
Request ID: ${c}`),u){let w=`
Resources:`;for(const y of u){if(!y||typeof y!="string")throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${y}`);w+=`
- ${y}`}v+=w}return`${b}
${v}`}class _e extends Error{constructor({message:e,code:t,cause:a,name:r}){var i;super(e,{cause:a}),this.__isWebAuthnError=!0,this.name=(i=r??(a instanceof Error?a.name:void 0))!==null&&i!==void 0?i:"Unknown Error",this.code=t}toJSON(){return{name:this.name,message:this.message,code:this.code}}}class Cs extends _e{constructor(e,t){super({code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:t,message:e}),this.name="WebAuthnUnknownError",this.originalError=t}}function fc({error:s,options:e}){var t,a,r;const{publicKey:i}=e;if(!i)throw Error("options was missing required publicKey property");if(s.name==="AbortError"){if(e.signal instanceof AbortSignal)return new _e({message:"Registration ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:s})}else if(s.name==="ConstraintError"){if(((t=i.authenticatorSelection)===null||t===void 0?void 0:t.requireResidentKey)===!0)return new _e({message:"Discoverable credentials were required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",cause:s});if(e.mediation==="conditional"&&((a=i.authenticatorSelection)===null||a===void 0?void 0:a.userVerification)==="required")return new _e({message:"User verification was required during automatic registration but it could not be performed",code:"ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",cause:s});if(((r=i.authenticatorSelection)===null||r===void 0?void 0:r.userVerification)==="required")return new _e({message:"User verification was required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",cause:s})}else{if(s.name==="InvalidStateError")return new _e({message:"The authenticator was previously registered",code:"ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",cause:s});if(s.name==="NotAllowedError")return new _e({message:s.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s});if(s.name==="NotSupportedError")return i.pubKeyCredParams.filter(o=>o.type==="public-key").length===0?new _e({message:'No entry in pubKeyCredParams was of type "public-key"',code:"ERROR_MALFORMED_PUBKEYCREDPARAMS",cause:s}):new _e({message:"No available authenticator supported any of the specified pubKeyCredParams algorithms",code:"ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",cause:s});if(s.name==="SecurityError"){const n=window.location.hostname;if(Xi(n)){if(i.rp.id!==n)return new _e({message:`The RP ID "${i.rp.id}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:s})}else return new _e({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:s})}else if(s.name==="TypeError"){if(i.user.id.byteLength<1||i.user.id.byteLength>64)return new _e({message:"User ID was not between 1 and 64 characters",code:"ERROR_INVALID_USER_ID_LENGTH",cause:s})}else if(s.name==="UnknownError")return new _e({message:"The authenticator was unable to process the specified options, or could not create a new credential",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:s})}return new _e({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s})}function gc({error:s,options:e}){const{publicKey:t}=e;if(!t)throw Error("options was missing required publicKey property");if(s.name==="AbortError"){if(e.signal instanceof AbortSignal)return new _e({message:"Authentication ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:s})}else{if(s.name==="NotAllowedError")return new _e({message:s.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s});if(s.name==="SecurityError"){const a=window.location.hostname;if(Xi(a)){if(t.rpId!==a)return new _e({message:`The RP ID "${t.rpId}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:s})}else return new _e({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:s})}else if(s.name==="UnknownError")return new _e({message:"The authenticator was unable to process the specified options, or could not create a new assertion signature",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:s})}return new _e({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s})}class vc{createNewAbortSignal(){if(this.controller){const t=new Error("Cancelling existing WebAuthn API call for new one");t.name="AbortError",this.controller.abort(t)}const e=new AbortController;return this.controller=e,e.signal}cancelCeremony(){if(this.controller){const e=new Error("Manually cancelling existing WebAuthn API call");e.name="AbortError",this.controller.abort(e),this.controller=void 0}}}const ya=new vc;function qr(s){if(!s)throw new Error("Credential creation options are required");if(typeof PublicKeyCredential<"u"&&"parseCreationOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON=="function")return PublicKeyCredential.parseCreationOptionsFromJSON(s);const{challenge:e,user:t,excludeCredentials:a}=s,r=zs(s,["challenge","user","excludeCredentials"]),i=At(e).buffer,n=Object.assign(Object.assign({},t),{id:At(t.id).buffer}),o=Object.assign(Object.assign({},r),{challenge:i,user:n});if(a&&a.length>0){o.excludeCredentials=new Array(a.length);for(let c=0;c<a.length;c++){const u=a[c];o.excludeCredentials[c]=Object.assign(Object.assign({},u),{id:At(u.id).buffer,type:u.type||"public-key",transports:u.transports})}}return o}function Ir(s){if(!s)throw new Error("Credential request options are required");if(typeof PublicKeyCredential<"u"&&"parseRequestOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON=="function")return PublicKeyCredential.parseRequestOptionsFromJSON(s);const{challenge:e,allowCredentials:t}=s,a=zs(s,["challenge","allowCredentials"]),r=At(e).buffer,i=Object.assign(Object.assign({},a),{challenge:r});if(t&&t.length>0){i.allowCredentials=new Array(t.length);for(let n=0;n<t.length;n++){const o=t[n];i.allowCredentials[n]=Object.assign(Object.assign({},o),{id:At(o.id).buffer,type:o.type||"public-key",transports:o.transports})}}return i}function Cr(s){var e;if("toJSON"in s&&typeof s.toJSON=="function")return s.toJSON();const t=s;return{id:s.id,rawId:s.id,response:{attestationObject:nt(new Uint8Array(s.response.attestationObject)),clientDataJSON:nt(new Uint8Array(s.response.clientDataJSON))},type:"public-key",clientExtensionResults:s.getClientExtensionResults(),authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function Or(s){var e;if("toJSON"in s&&typeof s.toJSON=="function")return s.toJSON();const t=s,a=s.getClientExtensionResults(),r=s.response;return{id:s.id,rawId:s.id,response:{authenticatorData:nt(new Uint8Array(r.authenticatorData)),clientDataJSON:nt(new Uint8Array(r.clientDataJSON)),signature:nt(new Uint8Array(r.signature)),userHandle:r.userHandle?nt(new Uint8Array(r.userHandle)):void 0},type:"public-key",clientExtensionResults:a,authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function Xi(s){return s==="localhost"||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(s)}function Os(){var s,e;return!!(fe()&&"PublicKeyCredential"in window&&window.PublicKeyCredential&&"credentials"in navigator&&typeof((s=navigator?.credentials)===null||s===void 0?void 0:s.create)=="function"&&typeof((e=navigator?.credentials)===null||e===void 0?void 0:e.get)=="function")}async function Zi(s){try{const e=await navigator.credentials.create(s);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new Cs("Browser returned unexpected credential type",e)}:{data:null,error:new Cs("Empty credential response",e)}}catch(e){return{data:null,error:fc({error:e,options:s})}}}async function en(s){try{const e=await navigator.credentials.get(s);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new Cs("Browser returned unexpected credential type",e)}:{data:null,error:new Cs("Empty credential response",e)}}catch(e){return{data:null,error:gc({error:e,options:s})}}}const bc={hints:["security-key"],authenticatorSelection:{authenticatorAttachment:"cross-platform",requireResidentKey:!1,userVerification:"preferred",residentKey:"discouraged"},attestation:"direct"},yc={userVerification:"preferred",hints:["security-key"],attestation:"direct"};function Ps(...s){const e=r=>r!==null&&typeof r=="object"&&!Array.isArray(r),t=r=>r instanceof ArrayBuffer||ArrayBuffer.isView(r),a={};for(const r of s)if(r)for(const i in r){const n=r[i];if(n!==void 0)if(Array.isArray(n))a[i]=n;else if(t(n))a[i]=n;else if(e(n)){const o=a[i];e(o)?a[i]=Ps(o,n):a[i]=Ps(n)}else a[i]=n}return a}function wc(s,e){return Ps(bc,s,e||{})}function kc(s,e){return Ps(yc,s,e||{})}class xc{constructor(e){this.client=e,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}async _enroll(e){return this.client.mfa.enroll(Object.assign(Object.assign({},e),{factorType:"webauthn"}))}async _challenge({factorId:e,webauthn:t,friendlyName:a,signal:r},i){var n;try{const{data:o,error:c}=await this.client.mfa.challenge({factorId:e,webauthn:t});if(!o)return{data:null,error:c};const u=r??ya.createNewAbortSignal();if(o.webauthn.type==="create"){const{user:h}=o.webauthn.credential_options.publicKey;if(!h.name){const d=a;if(d)h.name=`${h.id}:${d}`;else{const p=(await this.client.getUser()).data.user,m=((n=p?.user_metadata)===null||n===void 0?void 0:n.name)||p?.email||p?.id||"User";h.name=`${h.id}:${m}`}}h.displayName||(h.displayName=h.name)}switch(o.webauthn.type){case"create":{const h=wc(o.webauthn.credential_options.publicKey,i?.create),{data:d,error:_}=await Zi({publicKey:h,signal:u});return d?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:d}},error:null}:{data:null,error:_}}case"request":{const h=kc(o.webauthn.credential_options.publicKey,i?.request),{data:d,error:_}=await en(Object.assign(Object.assign({},o.webauthn.credential_options),{publicKey:h,signal:u}));return d?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:d}},error:null}:{data:null,error:_}}}}catch(o){return H(o)?{data:null,error:o}:{data:null,error:new Ce("Unexpected error in challenge",o)}}}async _verify({challengeId:e,factorId:t,webauthn:a}){return this.client.mfa.verify({factorId:t,challengeId:e,webauthn:a})}async _authenticate({factorId:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:a=typeof window<"u"?[window.location.origin]:void 0,signal:r}={}},i){if(!t)return{data:null,error:new Zt("rpId is required for WebAuthn authentication")};try{if(!Os())return{data:null,error:new Ce("Browser does not support WebAuthn",null)};const{data:n,error:o}=await this.challenge({factorId:e,webauthn:{rpId:t,rpOrigins:a},signal:r},{request:i});if(!n)return{data:null,error:o};const{webauthn:c}=n;return this._verify({factorId:e,challengeId:n.challengeId,webauthn:{type:c.type,rpId:t,rpOrigins:a,credential_response:c.credential_response}})}catch(n){return H(n)?{data:null,error:n}:{data:null,error:new Ce("Unexpected error in authenticate",n)}}}async _register({friendlyName:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:a=typeof window<"u"?[window.location.origin]:void 0,signal:r}={}},i){if(!t)return{data:null,error:new Zt("rpId is required for WebAuthn registration")};try{if(!Os())return{data:null,error:new Ce("Browser does not support WebAuthn",null)};const{data:n,error:o}=await this._enroll({friendlyName:e});if(!n)return await this.client.mfa.listFactors().then(h=>{var d;return(d=h.data)===null||d===void 0?void 0:d.all.find(_=>_.factor_type==="webauthn"&&_.friendly_name===e&&_.status==="unverified")}).then(h=>h?this.client.mfa.unenroll({factorId:h?.id}):void 0),{data:null,error:o};const{data:c,error:u}=await this._challenge({factorId:n.id,friendlyName:n.friendly_name,webauthn:{rpId:t,rpOrigins:a},signal:r},{create:i});return c?this._verify({factorId:n.id,challengeId:c.challengeId,webauthn:{rpId:t,rpOrigins:a,type:c.webauthn.type,credential_response:c.webauthn.credential_response}}):{data:null,error:u}}catch(n){return H(n)?{data:null,error:n}:{data:null,error:new Ce("Unexpected error in register",n)}}}}hc();const $c={url:Sl,storageKey:El,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:Tl,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1,throwOnError:!1,lockAcquireTimeout:5e3,skipAutoInitialize:!1,experimental:{}},ft={};let Pr=!1;class ts{get jwks(){var e,t;return(t=(e=ft[this.storageKey])===null||e===void 0?void 0:e.jwks)!==null&&t!==void 0?t:{keys:[]}}set jwks(e){ft[this.storageKey]=Object.assign(Object.assign({},ft[this.storageKey]),{jwks:e})}get jwks_cached_at(){var e,t;return(t=(e=ft[this.storageKey])===null||e===void 0?void 0:e.cachedAt)!==null&&t!==void 0?t:Number.MIN_SAFE_INTEGER}set jwks_cached_at(e){ft[this.storageKey]=Object.assign(Object.assign({},ft[this.storageKey]),{cachedAt:e})}constructor(e){var t,a,r;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.autoRefreshTickTimeout=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.lastRefreshFailure=null,this._sessionRemovalEpoch=0,this.initializePromise=null,this._pendingInitNotifications=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lock=null,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log;const i=Object.assign(Object.assign({},$c),e);if(this.storageKey=i.storageKey,this.instanceID=(t=ts.nextInstanceID[this.storageKey])!==null&&t!==void 0?t:0,ts.nextInstanceID[this.storageKey]=this.instanceID+1,this.logDebugMessages=!!i.debug,typeof i.debug=="function"&&(this.logger=i.debug),this.instanceID>0&&fe()){const n=`${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;console.warn(n),this.logDebugMessages&&console.trace(n)}if(this.persistSession=i.persistSession,this.autoRefreshToken=i.autoRefreshToken,this.experimental=(a=i.experimental)!==null&&a!==void 0?a:{},this.admin=new dc({url:i.url,headers:i.headers,fetch:i.fetch,experimental:this.experimental}),this.url=i.url,this.headers=i.headers,this.fetch=Ji(i.fetch),this.detectSessionInUrl=i.detectSessionInUrl,this.flowType=i.flowType,this.hasCustomAuthorizationHeader=i.hasCustomAuthorizationHeader,this.throwOnError=i.throwOnError,this.lockAcquireTimeout=i.lockAcquireTimeout,i.lock!=null&&(this.lock=i.lock,Pr||(Pr=!0,console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))),this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new xc(this),recoveryCodes:{getStatus:this._getRecoveryCodesStatus.bind(this),generate:this._generateRecoveryCodes.bind(this),verify:this._verifyRecoveryCode.bind(this),regenerate:this._regenerateRecoveryCodes.bind(this),unenroll:this._unenrollRecoveryCodes.bind(this)}},this.oauth={getAuthorizationDetails:this._getAuthorizationDetails.bind(this),approveAuthorization:this._approveAuthorization.bind(this),denyAuthorization:this._denyAuthorization.bind(this),listGrants:this._listOAuthGrants.bind(this),revokeGrant:this._revokeOAuthGrant.bind(this)},this.passkey={startRegistration:this._startPasskeyRegistration.bind(this),verifyRegistration:this._verifyPasskeyRegistration.bind(this),startAuthentication:this._startPasskeyAuthentication.bind(this),verifyAuthentication:this._verifyPasskeyAuthentication.bind(this),list:this._listPasskeys.bind(this),update:this._updatePasskey.bind(this),delete:this._deletePasskey.bind(this)},this.persistSession?(i.storage?this.storage=i.storage:Gi()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=Rr(this.memoryStorage)),i.userStorage&&(this.userStorage=i.userStorage)):(this.memoryStorage={},this.storage=Rr(this.memoryStorage)),fe()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(n){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",n)}(r=this.broadcastChannel)===null||r===void 0||r.addEventListener("message",async n=>{this._debug("received broadcast notification from other tab or client",n),(n.data.event==="TOKEN_REFRESHED"||n.data.event==="SIGNED_IN")&&(this.lastRefreshFailure=null);try{await this._notifyAllSubscribers(n.data.event,n.data.session,!1)}catch(o){this._debug("#broadcastChannel","error",o)}})}i.skipAutoInitialize||this.initialize().catch(n=>{this._debug("#initialize()","error",n)})}isThrowOnErrorEnabled(){return this.throwOnError}_returnResult(e){if(this.throwOnError&&e&&e.error)throw e.error;return e}_logPrefix(){return`GoTrueClient@${this.storageKey}:${this.instanceID} (${Hi}) ${new Date().toISOString()}`}_debug(...e){return this.logDebugMessages&&this.logger(this._logPrefix(),...e),this}async initialize(){var e;if(this.initializePromise)return await this.initializePromise;this._pendingInitNotifications=[],this.initializePromise=(async()=>this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._initialize()):await this._initialize())();const t=await this.initializePromise,a=(e=this._pendingInitNotifications)!==null&&e!==void 0?e:[];this._pendingInitNotifications=null;for(const r of a)await this._notifyAllSubscribers(r.event,r.session,r.broadcast);return t}async _initialize(){var e;try{let t={},a="none";if(fe()&&(t=$r(window.location.href),this._isImplicitGrantCallback(t)?a="implicit":await this._isPKCECallback(t)&&(a="pkce")),fe()&&this.detectSessionInUrl&&a!=="none"){const{data:r,error:i}=await this._getSessionFromURL(t,a);if(i){if(this._debug("#_initialize()","error detecting session from URL",i),Il(i)){const c=(e=i.details)===null||e===void 0?void 0:e.code;if(c==="identity_already_exists"||c==="identity_not_found"||c==="single_identity_not_deletable")return{error:i}}return{error:i}}const{session:n,redirectType:o}=r;return this._debug("#_initialize()","detected session in URL",n,"redirect type",o),await this._saveSession(n),setTimeout(async()=>{o==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",n):await this._notifyAllSubscribers("SIGNED_IN",n)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return H(t)?this._returnResult({error:t}):this._returnResult({error:new Ce("Unexpected error during initialization",t)})}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,a,r;try{const i=await Y(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(a=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&a!==void 0?a:{},gotrue_meta_security:{captcha_token:(r=e?.options)===null||r===void 0?void 0:r.captchaToken}},xform:Le}),{data:n,error:o}=i;if(o||!n)return this._returnResult({data:{user:null,session:null},error:o});const c=n.session,u=n.user;return n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers("SIGNED_IN",c)),this._returnResult({data:{user:u,session:c},error:null})}catch(i){if(H(i))return this._returnResult({data:{user:null,session:null},error:i});throw i}}async signUp(e){var t,a,r;let i=null;try{let n;if("email"in e){const{email:d,password:_,options:p}=e;let m=null,f=null;this.flowType==="pkce"&&([m,f,i]=await this._getCodeChallengeAndMethod()),n=await Y(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(p?.emailRedirectTo,i),body:{email:d,password:_,data:(t=p?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:p?.captchaToken},code_challenge:m,code_challenge_method:f},xform:Le})}else if("phone"in e){const{phone:d,password:_,options:p}=e;n=await Y(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:d,password:_,data:(a=p?.data)!==null&&a!==void 0?a:{},channel:(r=p?.channel)!==null&&r!==void 0?r:"sms",gotrue_meta_security:{captcha_token:p?.captchaToken}},xform:Le})}else throw new ps("You must provide either an email or phone number and a password");const{data:o,error:c}=n;if(c||!o)return await qe(this.storage,this.storageKey,i),this._returnResult({data:{user:null,session:null},error:c});const u=o.session,h=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",u)),this._returnResult({data:{user:h,session:u},error:null})}catch(n){if(await qe(this.storage,this.storageKey,i),H(n))return this._returnResult({data:{user:null,session:null},error:n});throw n}}async signInWithPassword(e){try{let t;if("email"in e){const{email:i,password:n,options:o}=e;t=await Y(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:i,password:n,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:Ar})}else if("phone"in e){const{phone:i,password:n,options:o}=e;t=await Y(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:i,password:n,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:Ar})}else throw new ps("You must provide either an email or phone number and a password");const{data:a,error:r}=t;if(r)return this._returnResult({data:{user:null,session:null},error:r});if(!a||!a.session||!a.user){const i=new mt;return this._returnResult({data:{user:null,session:null},error:i})}return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",a.session)),this._returnResult({data:Object.assign({user:a.user,session:a.session},a.weak_password?{weakPassword:a.weak_password}:null),error:r})}catch(t){if(H(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOAuth(e){var t,a,r,i;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(a=e.options)===null||a===void 0?void 0:a.scopes,queryParams:(r=e.options)===null||r===void 0?void 0:r.queryParams,skipBrowserRedirect:(i=e.options)===null||i===void 0?void 0:i.skipBrowserRedirect})}async exchangeCodeForSession(e,t){return await this.initializePromise,this.lock!=null?this._acquireLock(this.lockAcquireTimeout,async()=>this._exchangeCodeForSession(e,t)):this._exchangeCodeForSession(e,t)}async signInWithWeb3(e){const{chain:t}=e;switch(t){case"ethereum":return await this.signInWithEthereum(e);case"solana":return await this.signInWithSolana(e);default:throw new Error(`@supabase/auth-js: Unsupported chain "${t}"`)}}async signInWithEthereum(e){var t,a,r,i,n,o,c,u,h,d,_;let p,m;if("message"in e)p=e.message,m=e.signature;else{const{chain:f,wallet:b,statement:v,options:w}=e;let y;if(fe())if(typeof b=="object")y=b;else{const C=window;if("ethereum"in C&&typeof C.ethereum=="object"&&"request"in C.ethereum&&typeof C.ethereum.request=="function")y=C.ethereum;else throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.")}else{if(typeof b!="object"||!w?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");y=b}const S=new URL((t=w?.url)!==null&&t!==void 0?t:window.location.href),T=await y.request({method:"eth_requestAccounts"}).then(C=>C).catch(()=>{throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")});if(!T||T.length===0)throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");const A=Qi(T[0]);let R=(a=w?.signInWithEthereum)===null||a===void 0?void 0:a.chainId;if(!R){const C=await y.request({method:"eth_chainId"});R=pc(C)}const j={domain:S.host,address:A,statement:v,uri:S.href,version:"1",chainId:R,nonce:(r=w?.signInWithEthereum)===null||r===void 0?void 0:r.nonce,issuedAt:(n=(i=w?.signInWithEthereum)===null||i===void 0?void 0:i.issuedAt)!==null&&n!==void 0?n:new Date,expirationTime:(o=w?.signInWithEthereum)===null||o===void 0?void 0:o.expirationTime,notBefore:(c=w?.signInWithEthereum)===null||c===void 0?void 0:c.notBefore,requestId:(u=w?.signInWithEthereum)===null||u===void 0?void 0:u.requestId,resources:(h=w?.signInWithEthereum)===null||h===void 0?void 0:h.resources};p=mc(j),m=await y.request({method:"personal_sign",params:[_c(p),A]})}try{const{data:f,error:b}=await Y(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"ethereum",message:p,signature:m},!((d=e.options)===null||d===void 0)&&d.captchaToken?{gotrue_meta_security:{captcha_token:(_=e.options)===null||_===void 0?void 0:_.captchaToken}}:null),xform:Le});if(b)throw b;if(!f||!f.session||!f.user){const v=new mt;return this._returnResult({data:{user:null,session:null},error:v})}return f.session&&(await this._saveSession(f.session),await this._notifyAllSubscribers("SIGNED_IN",f.session)),this._returnResult({data:Object.assign({},f),error:b})}catch(f){if(H(f))return this._returnResult({data:{user:null,session:null},error:f});throw f}}async signInWithSolana(e){var t,a,r,i,n,o,c,u,h,d,_,p;let m,f;if("message"in e)m=e.message,f=e.signature;else{const{chain:b,wallet:v,statement:w,options:y}=e;let S;if(fe())if(typeof v=="object")S=v;else{const A=window;if("solana"in A&&typeof A.solana=="object"&&("signIn"in A.solana&&typeof A.solana.signIn=="function"||"signMessage"in A.solana&&typeof A.solana.signMessage=="function"))S=A.solana;else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")}else{if(typeof v!="object"||!y?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");S=v}const T=new URL((t=y?.url)!==null&&t!==void 0?t:window.location.href);if("signIn"in S&&S.signIn){const A=await S.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},y?.signInWithSolana),{version:"1",domain:T.host,uri:T.href}),w?{statement:w}:null));let R;if(Array.isArray(A)&&A[0]&&typeof A[0]=="object")R=A[0];else if(A&&typeof A=="object"&&"signedMessage"in A&&"signature"in A)R=A;else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");if("signedMessage"in R&&"signature"in R&&(typeof R.signedMessage=="string"||R.signedMessage instanceof Uint8Array)&&R.signature instanceof Uint8Array)m=typeof R.signedMessage=="string"?R.signedMessage:new TextDecoder().decode(R.signedMessage),f=R.signature;else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")}else{if(!("signMessage"in S)||typeof S.signMessage!="function"||!("publicKey"in S)||typeof S!="object"||!S.publicKey||!("toBase58"in S.publicKey)||typeof S.publicKey.toBase58!="function")throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");m=[`${T.host} wants you to sign in with your Solana account:`,S.publicKey.toBase58(),...w?["",w,""]:[""],"Version: 1",`URI: ${T.href}`,`Issued At: ${(r=(a=y?.signInWithSolana)===null||a===void 0?void 0:a.issuedAt)!==null&&r!==void 0?r:new Date().toISOString()}`,...!((i=y?.signInWithSolana)===null||i===void 0)&&i.notBefore?[`Not Before: ${y.signInWithSolana.notBefore}`]:[],...!((n=y?.signInWithSolana)===null||n===void 0)&&n.expirationTime?[`Expiration Time: ${y.signInWithSolana.expirationTime}`]:[],...!((o=y?.signInWithSolana)===null||o===void 0)&&o.chainId?[`Chain ID: ${y.signInWithSolana.chainId}`]:[],...!((c=y?.signInWithSolana)===null||c===void 0)&&c.nonce?[`Nonce: ${y.signInWithSolana.nonce}`]:[],...!((u=y?.signInWithSolana)===null||u===void 0)&&u.requestId?[`Request ID: ${y.signInWithSolana.requestId}`]:[],...!((d=(h=y?.signInWithSolana)===null||h===void 0?void 0:h.resources)===null||d===void 0)&&d.length?["Resources:",...y.signInWithSolana.resources.map(R=>`- ${R}`)]:[]].join(`
`);const A=await S.signMessage(new TextEncoder().encode(m),"utf8");if(!A||!(A instanceof Uint8Array))throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");f=A}}try{const{data:b,error:v}=await Y(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"solana",message:m,signature:nt(f)},!((_=e.options)===null||_===void 0)&&_.captchaToken?{gotrue_meta_security:{captcha_token:(p=e.options)===null||p===void 0?void 0:p.captchaToken}}:null),xform:Le});if(v)throw v;if(!b||!b.session||!b.user){const w=new mt;return this._returnResult({data:{user:null,session:null},error:w})}return b.session&&(await this._saveSession(b.session),await this._notifyAllSubscribers("SIGNED_IN",b.session)),this._returnResult({data:Object.assign({},b),error:v})}catch(b){if(H(b))return this._returnResult({data:{user:null,session:null},error:b});throw b}}async _exchangeCodeForSession(e,t){const a=t?.flowId!=null,r=a?ys(t?.flowId):fe()?ys($r(window.location.href)[it]):null;a&&!r&&this._debug("#_exchangeCodeForSession()","provided flowId is not a valid flow id",t?.flowId);const{verifier:i,flowId:n}=a&&!r?{verifier:null,flowId:null}:await Jl(this.storage,this.storageKey,r),[o,c]=(i??"").split("/");try{if(!o&&this.flowType==="pkce")throw new Cl;const{data:u,error:h}=await Y(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:o},xform:Le});if(await qe(this.storage,this.storageKey,n),h)throw h;if(!u||!u.session||!u.user){const d=new mt;return this._returnResult({data:{user:null,session:null,redirectType:null},error:d})}return u.session&&(await this._saveSession(u.session),await this._notifyAllSubscribers(c==="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",u.session)),this._returnResult({data:Object.assign(Object.assign({},u),{redirectType:c??null}),error:h})}catch(u){if(await qe(this.storage,this.storageKey,n),H(u))return this._returnResult({data:{user:null,session:null,redirectType:null},error:u});throw u}}async signInWithIdToken(e){try{const{options:t,provider:a,token:r,access_token:i,nonce:n}=e,o=await Y(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:a,id_token:r,access_token:i,nonce:n,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:Le}),{data:c,error:u}=o;if(u)return this._returnResult({data:{user:null,session:null},error:u});if(!c||!c.session||!c.user){const h=new mt;return this._returnResult({data:{user:null,session:null},error:h})}return c.session&&(await this._saveSession(c.session),await this._notifyAllSubscribers("SIGNED_IN",c.session)),this._returnResult({data:c,error:u})}catch(t){if(H(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOtp(e){var t,a,r,i,n;let o=null;try{if("email"in e){const{email:c,options:u}=e;let h=null,d=null;this.flowType==="pkce"&&([h,d,o]=await this._getCodeChallengeAndMethod());const{error:_}=await Y(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:c,data:(t=u?.data)!==null&&t!==void 0?t:{},create_user:(a=u?.shouldCreateUser)!==null&&a!==void 0?a:!0,gotrue_meta_security:{captcha_token:u?.captchaToken},code_challenge:h,code_challenge_method:d},redirectTo:this._maybeAppendFlowIdToRedirect(u?.emailRedirectTo,o)});return this._returnResult({data:{user:null,session:null},error:_})}if("phone"in e){const{phone:c,options:u}=e,{data:h,error:d}=await Y(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:c,data:(r=u?.data)!==null&&r!==void 0?r:{},create_user:(i=u?.shouldCreateUser)!==null&&i!==void 0?i:!0,gotrue_meta_security:{captcha_token:u?.captchaToken},channel:(n=u?.channel)!==null&&n!==void 0?n:"sms"}});return this._returnResult({data:{user:null,session:null,messageId:h?.message_id},error:d})}throw new ps("You must provide either an email or phone number.")}catch(c){if(await qe(this.storage,this.storageKey,o),H(c))return this._returnResult({data:{user:null,session:null},error:c});throw c}}async verifyOtp(e){var t,a;try{let r,i;"options"in e&&(r=(t=e.options)===null||t===void 0?void 0:t.redirectTo,i=(a=e.options)===null||a===void 0?void 0:a.captchaToken);const{data:n,error:o}=await Y(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:i}}),redirectTo:r,xform:Le});if(o)throw o;if(!n)throw new Error("An error occurred on token verification.");const c=n.session,u=n.user;return c?.access_token&&(await this._saveSession(c),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",c)),this._returnResult({data:{user:u,session:c},error:null})}catch(r){if(H(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}}async signInWithSSO(e){var t,a,r,i;let n=null;try{let o=null,c=null;this.flowType==="pkce"&&([o,c,n]=await this._getCodeChallengeAndMethod());const u=await Y(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:this._maybeAppendFlowIdToRedirect((t=e.options)===null||t===void 0?void 0:t.redirectTo,n)}),!((a=e?.options)===null||a===void 0)&&a.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:o,code_challenge_method:c}),headers:this.headers,xform:oc});return!((r=u.data)===null||r===void 0)&&r.url&&fe()&&!(!((i=e.options)===null||i===void 0)&&i.skipBrowserRedirect)&&window.location.assign(u.data.url),this._returnResult(u)}catch(o){if(await qe(this.storage,this.storageKey,n),H(o))return this._returnResult({data:null,error:o});throw o}}async reauthenticate(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._reauthenticate()):await this._reauthenticate()}async _reauthenticate(){try{return await this._useSession(async e=>{const{data:{session:t},error:a}=e;if(a)throw a;if(!t)throw new me;const{error:r}=await Y(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return this._returnResult({data:{user:null,session:null},error:r})})}catch(e){if(H(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async resend(e){let t=null;try{const a=`${this.url}/resend`;if("email"in e){const{email:r,type:i,options:n}=e;let o=null,c=null;this.flowType==="pkce"&&([o,c,t]=await this._getCodeChallengeAndMethod());const{error:u}=await Y(this.fetch,"POST",a,{headers:this.headers,body:{email:r,type:i,gotrue_meta_security:{captcha_token:n?.captchaToken},code_challenge:o,code_challenge_method:c},redirectTo:this._maybeAppendFlowIdToRedirect(n?.emailRedirectTo,t)});return u&&await qe(this.storage,this.storageKey,t),this._returnResult({data:{user:null,session:null},error:u})}else if("phone"in e){const{phone:r,type:i,options:n}=e,{data:o,error:c}=await Y(this.fetch,"POST",a,{headers:this.headers,body:{phone:r,type:i,gotrue_meta_security:{captcha_token:n?.captchaToken}}});return this._returnResult({data:{user:null,session:null,messageId:o?.message_id},error:c})}throw new ps("You must provide either an email or phone number and a type")}catch(a){if(await qe(this.storage,this.storageKey,t),H(a))return this._returnResult({data:{user:null,session:null},error:a});throw a}}async getSession(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>this._useSession(async e=>e)):await this._useSession(async e=>e)}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const a=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),r=(async()=>(await a,await t()))();return this.pendingInLock.push((async()=>{try{await r}catch{}})()),r}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const a=t();for(this.pendingInLock.push((async()=>{try{await a}catch{}})()),await a;this.pendingInLock.length;){const r=[...this.pendingInLock];await Promise.all(r),this.pendingInLock.splice(0,r.length)}return await a}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lock!=null&&!this.lockAcquired&&this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null;const t=await ve(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const a=e.expires_at?e.expires_at*1e3-Date.now()<Qs:!1;if(this._debug("#__loadSession()",`session has${a?"":" not"} expired`,"expires_at",e.expires_at),!a)return{data:{session:await this._hydrateSessionUser(e)},error:null};const{data:r,error:i}=await this._callRefreshToken(e.refresh_token);if(i){const n=await ve(this.storage,this.storageKey);return n&&this._isValidSession(n)&&n.expires_at&&n.expires_at*1e3>Date.now()?this._returnResult({data:{session:await this._hydrateSessionUser(n)},error:null}):this._returnResult({data:{session:null},error:i})}return this._returnResult({data:{session:r},error:null})}finally{this._debug("#__loadSession()","end")}}async _hydrateSessionUser(e){if(this.userStorage){const t=await ve(this.userStorage,this.storageKey+"-user");e.user=t?.user?t.user:Xs()}if(this.storage.isServer&&e.user&&!e.user.__isUserNotAvailableProxy){const t={value:this.suppressGetSessionWarning};e.user=rc(e.user,t),t.value&&(this.suppressGetSessionWarning=!0)}return e}async getUser(e){if(e)return await this._getUser(e);await this.initializePromise;let t;return this.lock!=null?t=await this._acquireLock(this.lockAcquireTimeout,async()=>await this._getUser()):t=await this._getUser(),t.data.user&&(this.suppressGetSessionWarning=!0),t}async _getUser(e){try{return e?await Y(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:ot}):await this._useSession(async t=>{var a,r,i;const{data:n,error:o}=t;if(o)throw o;return!(!((a=n.session)===null||a===void 0)&&a.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new me}:await Y(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(i=(r=n.session)===null||r===void 0?void 0:r.access_token)!==null&&i!==void 0?i:void 0,xform:ot})})}catch(t){if(H(t))return hs(t)&&await this._removeSession(),this._returnResult({data:{user:null},error:t});throw t}}async updateUser(e,t={}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._updateUser(e,t)):await this._updateUser(e,t)}async _updateUser(e,t={}){let a=null;try{return await this._useSession(async r=>{const{data:i,error:n}=r;if(n)throw n;if(!i.session)throw new me;const o=i.session;let c=null,u=null;this.flowType==="pkce"&&e.email!=null&&([c,u,a]=await this._getCodeChallengeAndMethod());const{data:h,error:d}=await Y(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t?.emailRedirectTo,a),body:Object.assign(Object.assign({},e),{code_challenge:c,code_challenge_method:u}),jwt:o.access_token,xform:ot});if(d)throw d;return o.user=h.user,await this._saveSession(o),await this._notifyAllSubscribers("USER_UPDATED",o),this._returnResult({data:{user:o.user},error:null})})}catch(r){if(await qe(this.storage,this.storageKey,a),H(r))return this._returnResult({data:{user:null},error:r});throw r}}async setSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._setSession(e)):await this._setSession(e)}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new me;const t=Date.now()/1e3;let a=t,r=!0,i=null;const{payload:n}=ms(e.access_token);if(n.exp&&(a=n.exp,r=a<=t),r){const{data:o,error:c}=await this._callRefreshToken(e.refresh_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});if(!o)return{data:{user:null,session:null},error:null};i=o}else{const{data:o,error:c}=await this._getUser(e.access_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});i={access_token:e.access_token,refresh_token:e.refresh_token,user:o.user,token_type:"bearer",expires_in:a-t,expires_at:a},await this._saveSession(i),await this._notifyAllSubscribers("SIGNED_IN",i)}return this._returnResult({data:{user:i.user,session:i},error:null})}catch(t){if(H(t))return this._returnResult({data:{session:null,user:null},error:t});throw t}}async refreshSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._refreshSession(e)):await this._refreshSession(e)}async _refreshSession(e){try{return await this._useSession(async t=>{var a;if(!e){const{data:n,error:o}=t;if(o)throw o;e=(a=n.session)!==null&&a!==void 0?a:void 0}if(!e?.refresh_token)throw new me;const{data:r,error:i}=await this._callRefreshToken(e.refresh_token);return i?this._returnResult({data:{user:null,session:null},error:i}):r?this._returnResult({data:{user:r.user,session:r},error:null}):this._returnResult({data:{user:null,session:null},error:null})})}catch(t){if(H(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async _getSessionFromURL(e,t){var a;try{if(!fe())throw new _s("No browser detected.");if(e.error||e.error_description||e.error_code)throw new _s(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new gr("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new _s("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new gr("No code detected.");const{data:y,error:S}=await this._exchangeCodeForSession(e.code,{flowId:e[it]});if(S)throw S;const T=new URL(window.location.href);return T.searchParams.delete("code"),T.searchParams.delete(it),window.history.replaceState(window.history.state,"",T.toString()),{data:{session:y.session,redirectType:(a=y.redirectType)!==null&&a!==void 0?a:null},error:null}}const{provider_token:r,provider_refresh_token:i,access_token:n,refresh_token:o,expires_in:c,expires_at:u,token_type:h}=e;if(!n||!c||!o||!h)throw new _s("No session defined in URL");const d=Math.round(Date.now()/1e3),_=parseInt(c);let p=d+_;u&&(p=parseInt(u));const m=p-d;m*1e3<=Be&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${m}s, should have been closer to ${_}s`);const f=p-_;d-f>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",f,p,d):d-f<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",f,p,d);const{data:b,error:v}=await this._getUser(n);if(v)throw v;const w={provider_token:r,provider_refresh_token:i,access_token:n,expires_in:_,expires_at:p,refresh_token:o,token_type:h,user:b.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),this._returnResult({data:{session:w,redirectType:e.type},error:null})}catch(r){if(H(r))return this._returnResult({data:{session:null,redirectType:null},error:r});throw r}}_isImplicitGrantCallback(e){return typeof this.detectSessionInUrl=="function"?this.detectSessionInUrl(new URL(window.location.href),e):!!(e.access_token||e.error||e.error_description||e.error_code)}async _isPKCECallback(e){if(!e.code)return!1;const t=ys(e[it]);return t&&await ve(this.storage,Rt(this.storageKey,t))?!0:!!await ve(this.storage,`${this.storageKey}-code-verifier`)}async signOut(e={scope:"global"}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._signOut(e)):await this._signOut(e)}async _signOut({scope:e="global"}={}){return await this._useSession(async t=>{var a;const r=async()=>{await this._removeSession()},{data:i,error:n}=t;if(n&&!hs(n))return e==="local"&&Nt(n)&&await r(),this._returnResult({error:n});const o=(a=i.session)===null||a===void 0?void 0:a.access_token;let c=null;const u=h=>{if(c)throw c.thrown;return h};if(e==="local")try{await r()}catch(h){c={thrown:h}}if(o){const{error:h}=await this.admin.signOut(o,e);if(h&&!(fr(h)&&(h.status===404||h.status===401||h.status===403)||hs(h)))return u(this._returnResult({error:h}))}return e==="global"&&await r(),u(this._returnResult({error:null}))})}onAuthStateChange(e){const t=zl(),a={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,a),(async()=>(await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>{this._emitInitialSession(t)}):await this._emitInitialSession(t)))(),{data:{subscription:a}}}async _emitInitialSession(e){return await this._useSession(async t=>{var a,r;try{const{data:{session:i},error:n}=t;if(n)throw n;await((a=this.stateChangeEmitters.get(e))===null||a===void 0?void 0:a.callback("INITIAL_SESSION",i)),this._debug("INITIAL_SESSION","callback id",e,"session",i)}catch(i){if(await((r=this.stateChangeEmitters.get(e))===null||r===void 0?void 0:r.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",i),br(i))return;hs(i)||Nt(i)||fr(i)&&(i.code==="refresh_token_not_found"||i.code==="refresh_token_already_used"||i.code==="session_expired")?console.warn(i):console.error(i)}})}async resetPasswordForEmail(e,t={}){let a=null,r=null,i=null;this.flowType==="pkce"&&([a,r,i]=await this._getCodeChallengeAndMethod(!0));try{return await Y(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:a,code_challenge_method:r,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t.redirectTo,i)})}catch(n){if(await qe(this.storage,this.storageKey,i),H(n))return this._returnResult({data:null,error:n});throw n}}async getUserIdentities(){var e;try{const{data:t,error:a}=await this.getUser();if(a)throw a;return this._returnResult({data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null})}catch(t){if(H(t))return this._returnResult({data:null,error:t});throw t}}async linkIdentity(e){return"token"in e?this.linkIdentityIdToken(e):this.linkIdentityOAuth(e)}async linkIdentityOAuth(e){var t;let a=null;try{const{data:r,error:i}=await this._useSession(async n=>{var o,c,u,h,d;const{data:_,error:p}=n;if(p)throw p;const{url:m,flowId:f}=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(o=e.options)===null||o===void 0?void 0:o.redirectTo,scopes:(c=e.options)===null||c===void 0?void 0:c.scopes,queryParams:(u=e.options)===null||u===void 0?void 0:u.queryParams,skipBrowserRedirect:!0});return a=f,await Y(this.fetch,"GET",m,{headers:this.headers,jwt:(d=(h=_.session)===null||h===void 0?void 0:h.access_token)!==null&&d!==void 0?d:void 0})});if(i)throw i;return fe()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(r?.url),this._returnResult({data:{provider:e.provider,url:r?.url,flowId:a},error:null})}catch(r){if(H(r))return this._returnResult({data:{provider:e.provider,url:null,flowId:a},error:r});throw r}}async linkIdentityIdToken(e){return await this._useSession(async t=>{var a;try{const{error:r,data:{session:i}}=t;if(r)throw r;const{options:n,provider:o,token:c,access_token:u,nonce:h}=e,d=await Y(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,jwt:(a=i?.access_token)!==null&&a!==void 0?a:void 0,body:{provider:o,id_token:c,access_token:u,nonce:h,link_identity:!0,gotrue_meta_security:{captcha_token:n?.captchaToken}},xform:Le}),{data:_,error:p}=d;return p?this._returnResult({data:{user:null,session:null},error:p}):!_||!_.session||!_.user?this._returnResult({data:{user:null,session:null},error:new mt}):(_.session&&(await this._saveSession(_.session),await this._notifyAllSubscribers("USER_UPDATED",_.session)),this._returnResult({data:_,error:p}))}catch(r){if(await qe(this.storage,this.storageKey,null),H(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}})}async unlinkIdentity(e){try{return await this._useSession(async t=>{var a,r;const{data:i,error:n}=t;if(n)throw n;return await Y(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(r=(a=i.session)===null||a===void 0?void 0:a.access_token)!==null&&r!==void 0?r:void 0})})}catch(t){if(H(t))return this._returnResult({data:null,error:t});throw t}}async _refreshAccessToken(e){const t="#_refreshAccessToken()";this._debug(t,"begin");try{const a=Date.now();return await Bl(async r=>(r>0&&await Dl(200*Math.pow(2,r-1)),this._debug(t,"refreshing attempt",r),await Y(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:Le})),(r,i)=>{const n=200*Math.pow(2,r);return i&&Nt(i)&&Date.now()+n-a<Be})}catch(a){if(this._debug(t,"error",a),H(a))return this._returnResult({data:{session:null,user:null},error:a});throw a}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const{url:a,flowId:r}=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",a),fe()&&!t.skipBrowserRedirect&&window.location.assign(a),{data:{provider:e,url:a,flowId:r},error:null}}async _recoverAndRefresh(){var e,t;const a="#_recoverAndRefresh()";this._debug(a,"begin");try{const r=await ve(this.storage,this.storageKey);if(r&&this.userStorage){let n=await ve(this.userStorage,this.storageKey+"-user");!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!n&&(n={user:r.user},await Fe(this.userStorage,this.storageKey+"-user",n)),r.user=(e=n?.user)!==null&&e!==void 0?e:Xs()}else if(r&&!r.user&&!r.user){const n=await ve(this.storage,this.storageKey+"-user");n&&n?.user?(r.user=n.user,await xe(this.storage,this.storageKey+"-user"),await Fe(this.storage,this.storageKey,r)):r.user=Xs()}if(this._debug(a,"session from storage",r),!this._isValidSession(r)){this._debug(a,"session is not valid"),r!==null&&await this._removeSession();return}const i=((t=r.expires_at)!==null&&t!==void 0?t:1/0)*1e3-Date.now()<Qs;if(this._debug(a,`session has${i?"":" not"} expired with margin of ${Qs}s`),i){if(this.autoRefreshToken&&r.refresh_token){const{error:n}=await this._callRefreshToken(r.refresh_token);n&&(br(n)?this._debug(a,"refresh discarded by commit guard",n):this._debug(a,"refresh failed",n))}}else if(r.user&&r.user.__isUserNotAvailableProxy===!0)try{const{data:n,error:o}=await this._getUser(r.access_token);!o&&n?.user?(r.user=n.user,await this._saveSession(r),await this._notifyAllSubscribers("SIGNED_IN",r)):this._debug(a,"could not get user data, skipping SIGNED_IN notification")}catch(n){console.error("Error getting user data:",n),this._debug(a,"error getting user data, skipping SIGNED_IN notification",n)}else await this._notifyAllSubscribers("SIGNED_IN",r)}catch(r){this._debug(a,"error",r),Nt(r)?console.warn(r):console.error(r);return}finally{this._debug(a,"end")}}async _callRefreshToken(e){var t,a;if(!e)throw new me;if(this.refreshingDeferred)return this.refreshingDeferred.promise;if(this.lastRefreshFailure&&this.lastRefreshFailure.refreshToken===e&&Date.now()<this.lastRefreshFailure.expiresAt)return this._debug("#_callRefreshToken()","returning cached failure (cooldown active)"),this.lastRefreshFailure.result;const r="#_callRefreshToken()";this._debug(r,"begin");try{this.refreshingDeferred=new Us,this.refreshingDeferred.promise.then(void 0,()=>{});const i=await ve(this.storage,this.storageKey),{data:n,error:o}=await this._refreshAccessToken(e);if(o)throw o;if(!n.session)throw new me;const c=await ve(this.storage,this.storageKey);if(i!==null&&(c===null||c.refresh_token!==i.refresh_token)){this._debug(r,"commit guard: storage changed since refresh started, discarding rotated tokens",{startedWith:"present",nowHolds:c?"replaced":"cleared"});const _={data:null,error:new vr};return this.refreshingDeferred.resolve(_),_}const h=this._sessionRemovalEpoch;if(await this._saveSession(n.session),this._sessionRemovalEpoch!==h){this._debug(r,"commit guard (post-save): _removeSession ran during _saveSession, undoing write"),await xe(this.storage,this.storageKey),this.userStorage&&await xe(this.userStorage,this.storageKey+"-user");const _={data:null,error:new vr};return this.refreshingDeferred.resolve(_),_}await this._notifyAllSubscribers("TOKEN_REFRESHED",n.session);const d={data:n.session,error:null};return this.lastRefreshFailure=null,this.refreshingDeferred.resolve(d),d}catch(i){if(this._debug(r,"error",i),H(i)){const n={data:null,error:i};if(!Nt(i)){const o=await ve(this.storage,this.storageKey);!!(o?.expires_at&&o.expires_at*1e3>Date.now())?this._debug(r,"proactive refresh failed, access token still valid — preserving session"):await this._removeSession()}return this.lastRefreshFailure={refreshToken:e,result:n,expiresAt:Date.now()+$l},(t=this.refreshingDeferred)===null||t===void 0||t.resolve(n),n}throw(a=this.refreshingDeferred)===null||a===void 0||a.reject(i),i}finally{this.refreshingDeferred=null,this._debug(r,"end")}}async _notifyAllSubscribers(e,t,a=!0){if(this._pendingInitNotifications!==null&&a){this._pendingInitNotifications.push({event:e,session:t,broadcast:a});return}const r=`#_notifyAllSubscribers(${e})`;this._debug(r,"begin",t,`broadcast = ${a}`);try{this.broadcastChannel&&a&&this.broadcastChannel.postMessage({event:e,session:t});const i=[],n=Array.from(this.stateChangeEmitters.values()).map(async o=>{try{await o.callback(e,t)}catch(c){i.push(c)}});if(await Promise.all(n),i.length>0){for(let o=0;o<i.length;o+=1)console.error(i[o]);throw i[0]}}finally{this._debug(r,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0;const t=Object.assign({},e),a=t.user&&t.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!a&&t.user&&await Fe(this.userStorage,this.storageKey+"-user",{user:t.user});const r=Object.assign({},t);delete r.user;const i=Sr(r);await Fe(this.storage,this.storageKey,i)}else{const r=Sr(t);await Fe(this.storage,this.storageKey,r)}}async _removeSession(){this._sessionRemovalEpoch+=1,this._debug("#_removeSession()"),this.lastRefreshFailure=null,this.suppressGetSessionWarning=!1,await xe(this.storage,this.storageKey),await Yl(this.storage,this.storageKey),await xe(this.storage,this.storageKey+"-user"),this.userStorage&&await xe(this.userStorage,this.storageKey+"-user"),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&fe()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval(()=>this._autoRefreshTokenTick(),Be);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e);const t=setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0);this.autoRefreshTickTimeout=t,t&&typeof t=="object"&&typeof t.unref=="function"?t.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(t)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e);const t=this.autoRefreshTickTimeout;this.autoRefreshTickTimeout=null,t&&clearTimeout(t)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async dispose(){var e;this._removeVisibilityChangedCallback(),await this._stopAutoRefresh(),(e=this.broadcastChannel)===null||e===void 0||e.close(),this.broadcastChannel=null,this.stateChangeEmitters.clear()}async _autoRefreshTokenTick(){if(this._debug("#_autoRefreshTokenTick()","begin"),this.lock!=null){try{await this._acquireLock(0,async()=>{try{const e=Date.now();try{return await this._useSession(async t=>{const{data:{session:a}}=t;if(!a||!a.refresh_token||!a.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const r=Math.floor((a.expires_at*1e3-e)/Be);this._debug("#_autoRefreshTokenTick()",`access token expires in ${r} ticks, a tick lasts ${Be}ms, refresh threshold is ${Bt} ticks`),r<=Bt&&await this._callRefreshToken(a.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e instanceof uc)this._debug("auto refresh token tick lock not available");else throw e}return}if(this.refreshingDeferred!==null){this._debug("#_autoRefreshTokenTick()","refresh already in flight, skipping");return}try{const e=Date.now();try{await this._useSession(async t=>{const{data:{session:a}}=t;if(!a||!a.refresh_token||!a.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const r=Math.floor((a.expires_at*1e3-e)/Be);this._debug("#_autoRefreshTokenTick()",`access token expires in ${r} ticks, a tick lasts ${Be}ms, refresh threshold is ${Bt} ticks`),r<=Bt&&await this._callRefreshToken(a.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!fe()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>{try{await this._onVisibilityChanged(!1)}catch(e){this._debug("#visibilityChangedCallback","error",e)}},window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;if(this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"){if(this.autoRefreshToken&&this._startAutoRefresh(),!e)if(await this.initializePromise,this.lock!=null)await this._acquireLock(this.lockAcquireTimeout,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()});else{if(document.visibilityState!=="visible"){this._debug(t,"visibilityState is no longer visible, skipping recovery");return}await this._recoverAndRefresh()}}else document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,a){let r=a?.redirectTo,i=null,n=null,o=null;this.flowType==="pkce"&&([i,n,o]=await this._getCodeChallengeAndMethod(),r=this._maybeAppendFlowIdToRedirect(r,o));const c=[`provider=${encodeURIComponent(t)}`];if(r&&c.push(`redirect_to=${encodeURIComponent(r)}`),a?.scopes&&c.push(`scopes=${encodeURIComponent(a.scopes)}`),i!=null&&n!=null){const u=new URLSearchParams({code_challenge:`${encodeURIComponent(i)}`,code_challenge_method:`${encodeURIComponent(n)}`});c.push(u.toString())}if(a?.queryParams){const u=new URLSearchParams(a.queryParams);c.push(u.toString())}return a?.skipBrowserRedirect&&c.push(`skip_http_redirect=${a.skipBrowserRedirect}`),{url:`${e}?${c.join("&")}`,flowId:o}}_maybeAppendFlowIdToRedirect(e,t){return!e||!t||!this.experimental.appendPkceFlowIdToRedirects?e??void 0:Ql(e,t)}async _getCodeChallengeAndMethod(e=!1){return Xl(this.storage,this.storageKey,e,t=>this._debug("#_getCodeChallengeAndMethod()","evicted oldest pending PKCE verifier slot",t))}async _unenroll(e){try{return await this._useSession(async t=>{var a;const{data:r,error:i}=t;return i?this._returnResult({data:null,error:i}):await Y(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(a=r?.session)===null||a===void 0?void 0:a.access_token})})}catch(t){if(H(t))return this._returnResult({data:null,error:t});throw t}}async _enroll(e){try{return await this._useSession(async t=>{var a,r;const{data:i,error:n}=t;if(n)return this._returnResult({data:null,error:n});const o=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:e.factorType==="totp"?{issuer:e.issuer}:{}),{data:c,error:u}=await Y(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:(a=i?.session)===null||a===void 0?void 0:a.access_token});return u?this._returnResult({data:null,error:u}):(e.factorType==="totp"&&c.type==="totp"&&(!((r=c?.totp)===null||r===void 0)&&r.qr_code)&&(c.totp.qr_code=`data:image/svg+xml;utf-8,${c.totp.qr_code}`),this._returnResult({data:c,error:null}))})}catch(t){if(H(t))return this._returnResult({data:null,error:t});throw t}}async _verify(e){const t=async()=>{try{return await this._useSession(async a=>{var r;const{data:i,error:n}=a;if(n)return this._returnResult({data:null,error:n});const o=Object.assign({challenge_id:e.challengeId},"webauthn"in e?{webauthn:Object.assign(Object.assign({},e.webauthn),{credential_response:e.webauthn.type==="create"?Cr(e.webauthn.credential_response):Or(e.webauthn.credential_response)})}:{code:e.code}),{data:c,error:u}=await Y(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:o,headers:this.headers,jwt:(r=i?.session)===null||r===void 0?void 0:r.access_token});return u?this._returnResult({data:null,error:u}):(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+c.expires_in},c)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",c),this._returnResult({data:c,error:u}))})}catch(a){if(H(a))return this._returnResult({data:null,error:a});throw a}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challenge(e){const t=async()=>{try{return await this._useSession(async a=>{var r;const{data:i,error:n}=a;if(n)return this._returnResult({data:null,error:n});const o=await Y(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:e,headers:this.headers,jwt:(r=i?.session)===null||r===void 0?void 0:r.access_token});if(o.error)return o;const{data:c}=o;if(c.type!=="webauthn")return{data:c,error:null};switch(c.webauthn.type){case"create":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:qr(c.webauthn.credential_options.publicKey)})})}),error:null};case"request":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:Ir(c.webauthn.credential_options.publicKey)})})}),error:null}}})}catch(a){if(H(a))return this._returnResult({data:null,error:a});throw a}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challengeAndVerify(e){const{data:t,error:a}=await this._challenge({factorId:e.factorId});return a?this._returnResult({data:null,error:a}):await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){var e;const{data:{user:t},error:a}=await this.getUser();if(a)return{data:null,error:a};const r={all:[],phone:[],totp:[],webauthn:[],recovery_code:[]};for(const i of(e=t?.factors)!==null&&e!==void 0?e:[])r.all.push(i),i.status==="verified"&&i.factor_type in r&&Array.isArray(r[i.factor_type])&&r[i.factor_type].push(i);return{data:r,error:null}}async _getAuthenticatorAssuranceLevel(e){var t,a,r,i;if(e)try{const{payload:p}=ms(e);let m=null;p.aal&&(m=p.aal);let f=m;const{data:{user:b},error:v}=await this.getUser(e);if(v)return this._returnResult({data:null,error:v});((a=(t=b?.factors)===null||t===void 0?void 0:t.filter(S=>S.status==="verified"))!==null&&a!==void 0?a:[]).length>0&&(f="aal2");const y=p.amr||[];return{data:{currentLevel:m,nextLevel:f,currentAuthenticationMethods:y},error:null}}catch(p){if(H(p))return this._returnResult({data:null,error:p});throw p}const{data:{session:n},error:o}=await this.getSession();if(o)return this._returnResult({data:null,error:o});if(!n)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const{payload:c}=ms(n.access_token);let u=null;c.aal&&(u=c.aal);let h=u;((i=(r=n.user.factors)===null||r===void 0?void 0:r.filter(p=>p.status==="verified"))!==null&&i!==void 0?i:[]).length>0&&(h="aal2");const _=c.amr||[];return{data:{currentLevel:u,nextLevel:h,currentAuthenticationMethods:_},error:null}}async _getRecoveryCodesStatus(){Mt(this.experimental);try{return await this._useSession(async e=>{var t;const{data:a,error:r}=e;if(r)return this._returnResult({data:null,error:r});const{data:i,error:n}=await Y(this.fetch,"GET",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=a?.session)===null||t===void 0?void 0:t.access_token});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})})}catch(e){if(H(e))return this._returnResult({data:null,error:e});throw e}}async _generateRecoveryCodes(e){Mt(this.experimental);try{return await this._useSession(async t=>{var a;const{data:r,error:i}=t;if(i)return this._returnResult({data:null,error:i});const{data:n,error:o}=await Y(this.fetch,"POST",`${this.url}/factors/recovery-codes`,{body:e?.friendlyName?{friendly_name:e.friendlyName}:void 0,headers:this.headers,jwt:(a=r?.session)===null||a===void 0?void 0:a.access_token});return o?this._returnResult({data:null,error:o}):this._returnResult({data:n,error:null})})}catch(t){if(H(t))return this._returnResult({data:null,error:t});throw t}}async _verifyRecoveryCode(e){Mt(this.experimental);const t=async()=>{try{return await this._useSession(async a=>{var r;const{data:i,error:n}=a;if(n)return this._returnResult({data:null,error:n});const{data:o,error:c}=await Y(this.fetch,"POST",`${this.url}/factors/recovery-codes/verify`,{body:{code:e.code},headers:this.headers,jwt:(r=i?.session)===null||r===void 0?void 0:r.access_token});if(c)return this._returnResult({data:null,error:c});const u=Object.assign({expires_at:Vi(o.expires_in)},o);return await this._saveSession(u),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",u),this._returnResult({data:o,error:null})})}catch(a){if(H(a))return this._returnResult({data:null,error:a});throw a}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _regenerateRecoveryCodes(){Mt(this.experimental);try{return await this._useSession(async e=>{var t;const{data:a,error:r}=e;if(r)return this._returnResult({data:null,error:r});const{data:i,error:n}=await Y(this.fetch,"POST",`${this.url}/factors/recovery-codes/regenerate`,{headers:this.headers,jwt:(t=a?.session)===null||t===void 0?void 0:t.access_token});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})})}catch(e){if(H(e))return this._returnResult({data:null,error:e});throw e}}async _unenrollRecoveryCodes(){Mt(this.experimental);try{return await this._useSession(async e=>{var t;const{data:a,error:r}=e;if(r)return this._returnResult({data:null,error:r});const{data:i,error:n}=await Y(this.fetch,"DELETE",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=a?.session)===null||t===void 0?void 0:t.access_token});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})})}catch(e){if(H(e))return this._returnResult({data:null,error:e});throw e}}async _getAuthorizationDetails(e){try{return await this._useSession(async t=>{const{data:{session:a},error:r}=t;return r?this._returnResult({data:null,error:r}):a?await Y(this.fetch,"GET",`${this.url}/oauth/authorizations/${e}`,{headers:this.headers,jwt:a.access_token,xform:i=>({data:i,error:null})}):this._returnResult({data:null,error:new me})})}catch(t){if(H(t))return this._returnResult({data:null,error:t});throw t}}async _approveAuthorization(e,t){try{return await this._useSession(async a=>{const{data:{session:r},error:i}=a;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new me});const n=await Y(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:r.access_token,body:{action:"approve"},xform:o=>({data:o,error:null})});return n.data&&n.data.redirect_url&&fe()&&!t?.skipBrowserRedirect&&window.location.assign(n.data.redirect_url),n})}catch(a){if(H(a))return this._returnResult({data:null,error:a});throw a}}async _denyAuthorization(e,t){try{return await this._useSession(async a=>{const{data:{session:r},error:i}=a;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new me});const n=await Y(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:r.access_token,body:{action:"deny"},xform:o=>({data:o,error:null})});return n.data&&n.data.redirect_url&&fe()&&!t?.skipBrowserRedirect&&window.location.assign(n.data.redirect_url),n})}catch(a){if(H(a))return this._returnResult({data:null,error:a});throw a}}async _listOAuthGrants(){try{return await this._useSession(async e=>{const{data:{session:t},error:a}=e;return a?this._returnResult({data:null,error:a}):t?await Y(this.fetch,"GET",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:t.access_token,xform:r=>({data:r,error:null})}):this._returnResult({data:null,error:new me})})}catch(e){if(H(e))return this._returnResult({data:null,error:e});throw e}}async _revokeOAuthGrant(e){try{return await this._useSession(async t=>{const{data:{session:a},error:r}=t;return r?this._returnResult({data:null,error:r}):a?(await Y(this.fetch,"DELETE",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:a.access_token,query:{client_id:e.clientId},noResolveJson:!0}),{data:{},error:null}):this._returnResult({data:null,error:new me})})}catch(t){if(H(t))return this._returnResult({data:null,error:t});throw t}}async fetchJwk(e,t={keys:[]}){let a=t.keys.find(o=>o.kid===e);if(a)return a;const r=Date.now();if(a=this.jwks.keys.find(o=>o.kid===e),a&&this.jwks_cached_at+Rl>r)return a;const{data:i,error:n}=await Y(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(n)throw n;return!i.keys||i.keys.length===0||(this.jwks=i,this.jwks_cached_at=r,a=i.keys.find(o=>o.kid===e),!a)?null:a}async getClaims(e,t={}){try{let a=e;if(!a){const{data:p,error:m}=await this.getSession();if(m||!p.session)return this._returnResult({data:null,error:m});a=p.session.access_token}const{header:r,payload:i,signature:n,raw:{header:o,payload:c}}=ms(a);if(!t?.allowExpired)try{tc(i.exp)}catch(p){throw new qs(p instanceof Error?p.message:"JWT validation failed")}const u=!r.alg||r.alg.startsWith("HS")||!r.kid||!("crypto"in globalThis&&"subtle"in globalThis.crypto)?null:await this.fetchJwk(r.kid,t?.keys?{keys:t.keys}:t?.jwks);if(!u){const{error:p}=await this.getUser(a);if(p)throw p;return{data:{claims:i,header:r,signature:n},error:null}}const h=sc(r.alg),d=await crypto.subtle.importKey("jwk",u,h,!0,["verify"]);if(!await crypto.subtle.verify(h,d,n,Ml(`${o}.${c}`)))throw new qs("Invalid JWT signature");return{data:{claims:i,header:r,signature:n},error:null}}catch(a){if(H(a))return this._returnResult({data:null,error:a});throw a}}async signInWithPasskey(e){var t,a,r,i;try{if(!Os())return this._returnResult({data:null,error:new Ce("Browser does not support WebAuthn",null)});const{data:n,error:o}=await this._startPasskeyAuthentication({options:{captchaToken:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}});if(o||!n)return this._returnResult({data:null,error:o});const c=Ir(n.options),u=(r=(a=e?.options)===null||a===void 0?void 0:a.signal)!==null&&r!==void 0?r:ya.createNewAbortSignal(),{data:h,error:d}=await en({publicKey:c,signal:u,mediation:(i=e?.options)===null||i===void 0?void 0:i.mediation});if(d||!h)return this._returnResult({data:null,error:d??new Ce("WebAuthn ceremony failed",null)});const _=Or(h);return this._verifyPasskeyAuthentication({challengeId:n.challenge_id,credential:_})}catch(n){if(H(n))return this._returnResult({data:null,error:n});throw n}}async registerPasskey(e){var t,a;try{if(!Os())return this._returnResult({data:null,error:new Ce("Browser does not support WebAuthn",null)});const{data:r,error:i}=await this._startPasskeyRegistration();if(i||!r)return this._returnResult({data:null,error:i});const n=qr(r.options),o=(a=(t=e?.options)===null||t===void 0?void 0:t.signal)!==null&&a!==void 0?a:ya.createNewAbortSignal(),{data:c,error:u}=await Zi({publicKey:n,signal:o});if(u||!c)return this._returnResult({data:null,error:u??new Ce("WebAuthn ceremony failed",null)});const h=Cr(c);return this._verifyPasskeyRegistration({challengeId:r.challenge_id,credential:h})}catch(r){if(H(r))return this._returnResult({data:null,error:r});throw r}}async _startPasskeyRegistration(){try{return await this._useSession(async e=>{const{data:{session:t},error:a}=e;if(a)return this._returnResult({data:null,error:a});if(!t)return this._returnResult({data:null,error:new me});const{data:r,error:i}=await Y(this.fetch,"POST",`${this.url}/passkeys/registration/options`,{headers:this.headers,jwt:t.access_token,body:{}});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})})}catch(e){if(H(e))return this._returnResult({data:null,error:e});throw e}}async _verifyPasskeyRegistration(e){try{return await this._useSession(async t=>{const{data:{session:a},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!a)return this._returnResult({data:null,error:new me});const{data:i,error:n}=await Y(this.fetch,"POST",`${this.url}/passkeys/registration/verify`,{headers:this.headers,jwt:a.access_token,body:{challenge_id:e.challengeId,credential:e.credential}});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})})}catch(t){if(H(t))return this._returnResult({data:null,error:t});throw t}}async _startPasskeyAuthentication(e){var t;try{const{data:a,error:r}=await Y(this.fetch,"POST",`${this.url}/passkeys/authentication/options`,{headers:this.headers,body:{gotrue_meta_security:{captcha_token:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}}});return r?this._returnResult({data:null,error:r}):this._returnResult({data:a,error:null})}catch(a){if(H(a))return this._returnResult({data:null,error:a});throw a}}async _verifyPasskeyAuthentication(e){try{const{data:t,error:a}=await Y(this.fetch,"POST",`${this.url}/passkeys/authentication/verify`,{headers:this.headers,body:{challenge_id:e.challengeId,credential:e.credential},xform:Le});return a?this._returnResult({data:null,error:a}):(t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers("SIGNED_IN",t.session)),this._returnResult({data:t,error:null}))}catch(t){if(H(t))return this._returnResult({data:null,error:t});throw t}}async _listPasskeys(){try{return await this._useSession(async e=>{const{data:{session:t},error:a}=e;if(a)return this._returnResult({data:null,error:a});if(!t)return this._returnResult({data:null,error:new me});const{data:r,error:i}=await Y(this.fetch,"GET",`${this.url}/passkeys`,{headers:this.headers,jwt:t.access_token,xform:n=>({data:n,error:null})});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})})}catch(e){if(H(e))return this._returnResult({data:null,error:e});throw e}}async _updatePasskey(e){try{return await this._useSession(async t=>{const{data:{session:a},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!a)return this._returnResult({data:null,error:new me});const{data:i,error:n}=await Y(this.fetch,"PATCH",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:a.access_token,body:{friendly_name:e.friendlyName}});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})})}catch(t){if(H(t))return this._returnResult({data:null,error:t});throw t}}async _deletePasskey(e){try{return await this._useSession(async t=>{const{data:{session:a},error:r}=t;if(r)return this._returnResult({data:null,error:r});if(!a)return this._returnResult({data:null,error:new me});const{error:i}=await Y(this.fetch,"DELETE",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:a.access_token,noResolveJson:!0});return i?this._returnResult({data:null,error:i}):this._returnResult({data:null,error:null})})}catch(t){if(H(t))return this._returnResult({data:null,error:t});throw t}}}ts.nextInstanceID={};const Sc=ts,Ec="2.120.0";function ss(s){"@babel/helpers - typeof";return ss=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},ss(s)}function Tc(s,e){if(ss(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var a=t.call(s,e);if(ss(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function Ac(s){var e=Tc(s,"string");return ss(e)=="symbol"?e:e+""}function Lc(s,e,t){return(e=Ac(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function jr(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(s);e&&(a=a.filter(function(r){return Object.getOwnPropertyDescriptor(s,r).enumerable})),t.push.apply(t,a)}return t}function ce(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?jr(Object(t),!0).forEach(function(a){Lc(s,a,t[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):jr(Object(t)).forEach(function(a){Object.defineProperty(s,a,Object.getOwnPropertyDescriptor(t,a))})}return s}function wt(s){return typeof s=="string"&&s.length>0?s:void 0}function Rc(s){return typeof s.EdgeRuntime=="object"&&s.EdgeRuntime!==null?{platform:"edge-runtime",platformVersion:wt(s.SUPABASE_VERSION)}:typeof s.Netlify<"u"?{platform:"netlify-edge"}:{}}function qc(s){var e;const t=s==null||(e=s.match(/\bElectron\/([\w.-]+)/))===null||e===void 0?void 0:e[1];return t?{framework:"electron",frameworkVersion:t}:{}}function Ic(s=globalThis){var e,t,a,r,i;const n=wt((e=s.navigator)===null||e===void 0?void 0:e.userAgent);if(n==="Cloudflare-Workers")return{platform:"cloudflare-workers"};if(typeof s.Deno<"u"){var o;return ce(ce({},Rc(s)),{},{runtime:"deno",runtimeVersion:wt((o=s.Deno.version)===null||o===void 0?void 0:o.deno)})}if(typeof s.Bun<"u")return{runtime:"bun",runtimeVersion:wt(s.Bun.version)};if(typeof s.EdgeRuntime=="string")return{platform:"vercel-edge-runtime"};if(((t=s.navigator)===null||t===void 0?void 0:t.product)==="ReactNative")return{framework:"react-native"};if(typeof s.document<"u"||typeof s.WorkerGlobalScope<"u")return ce({platform:"browser"},qc(n));const c=(a=s.process)===null||a===void 0?void 0:a.versions,u=wt(c?.electron);return ce({runtime:"node",runtimeVersion:(r=wt((i=s.process)===null||i===void 0?void 0:i.version))===null||r===void 0?void 0:r.replace(/^v/,"")},u?{framework:"electron",frameworkVersion:u}:{})}function Cc(s){return[["platform",s.platform],["platform-version",s.platformVersion],["runtime",s.runtime],["runtime-version",s.runtimeVersion],["framework",s.framework],["framework-version",s.frameworkVersion]].filter(([,e])=>e).map(([e,t])=>`${e}=${t}`)}const Pa="X-Client-Info",Oc={[Pa]:[`supabase-js/${Ec}`,...Cc(Ic())].join("; ")},Pc={headers:Oc},jc={schema:"public"},Nc={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},Mc={},zc={enabled:!1,respectSamplingDecision:!0};function Uc(s){if(!s||typeof s!="string")return null;const e=s.split("-");if(e.length!==4)return null;const[t,a,r,i]=e;if(t.length!==2||a.length!==32||r.length!==16||i.length!==2)return null;const n=/^[0-9a-f]+$/i;return!n.test(t)||!n.test(a)||!n.test(r)||!n.test(i)||a==="00000000000000000000000000000000"||r==="0000000000000000"?null:{version:t,traceId:a,parentId:r,traceFlags:i,isSampled:(parseInt(i,16)&1)===1}}function Dc(s,e){if(!s||!e||e.length===0)return!1;let t;if(s instanceof URL)t=s;else try{t=new URL(s)}catch{return!1}for(const a of e)try{if(typeof a=="string"){if(Bc(t.hostname,a))return!0}else if(a instanceof RegExp){if(a.test(t.hostname))return!0}else if(typeof a=="function"&&a(t))return!0}catch{continue}return!1}function Bc(s,e){if(e===s)return!0;if(e.startsWith("*.")){const t=e.slice(2);if(s.endsWith(t)&&(s===t||s.endsWith("."+t)))return!0}return!1}function Fc(s){const e=[];try{const t=new URL(s);e.push(t.hostname)}catch{}return e.push("*.supabase.co","*.supabase.in"),e.push("localhost","127.0.0.1","[::1]"),e}const tn=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),Hc=()=>Headers,sn=s=>s.startsWith("sb_publishable_")||s.startsWith("sb_secret_"),Wc="sb_temp_",Nr=new Set,Kc=s=>{var e,t;if(!s.startsWith("sb_")||sn(s)||s.startsWith(Wc))return;const a=(e=(t=s.match(/^sb_[a-zA-Z0-9]+_/))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:"unknown";Nr.has(a)||(Nr.add(a),console.warn("@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type."))},ea=(s,e,t,a,r,i)=>{const n=tn(a),o=Hc(),c=r?.enabled===!0,u=r?.respectSamplingDecision!==!1,h=c?Fc(e):null,d=!(i?.omitApiKeyAsBearer&&sn(s));return async(_,p)=>{const m=await t();let f=new o(p?.headers);if(f.has("apikey")||f.set("apikey",s),!f.has("Authorization")){const b=m??(d?s:null);b&&f.set("Authorization",`Bearer ${b}`)}if(h){const b=Vc(_,h,u);b&&(b.traceparent&&!f.has("traceparent")&&f.set("traceparent",b.traceparent),b.tracestate&&!f.has("tracestate")&&f.set("tracestate",b.tracestate),b.baggage&&!f.has("baggage")&&f.set("baggage",b.baggage))}return n(_,ce(ce({},p),{},{headers:f}))}};let Mr=!1,zr=!1;function Vc(s,e,t){const a=Dn();if(!a)return Mr||(Mr=!0,console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")),null;if(!Dc(typeof s=="string"||s instanceof URL?s:s.url,e))return null;const r=a();if(!r||!r.traceparent){var i;if(!(r==null||(i=r.carrierKeys)===null||i===void 0)&&i.length&&!zr){zr=!0;const n=r.carrierKeys.includes("sentry-trace")?" Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it.":" Configure your tracing SDK to emit W3C trace context on outgoing requests.";console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${r.carrierKeys.join(", ")}] and no W3C traceparent header, so trace headers will not be attached.`+n)}return null}if(t){const n=Uc(r.traceparent);if(n&&!n.isSampled)return{traceparent:r.traceparent}}return r}function Ur(s){return typeof s=="boolean"?{enabled:s}:s}function Gc(s){return s.endsWith("/")?s:s+"/"}let Dr=!1;function Jc(s){Dr||typeof s!="object"||s===null||!("schema"in s)||s.schema===void 0||(Dr=!0,console.warn(`@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`))}const ta=s=>s.toLowerCase()===Pa.toLowerCase(),Yc=new Set(["platform","platform-version","platform-architecture","runtime","runtime-version","framework","framework-version","features"]);function Qc(s){return s.replace(/[^\x20-\x7e]|[;%]/gu,e=>Array.from(new TextEncoder().encode(e),t=>"%"+t.toString(16).toUpperCase().padStart(2,"0")).join(""))}function Xc(s){const e=new Set;for(const t of s.split(";").slice(1)){const a=t.split("=")[0].trim().toLowerCase();a&&e.add(a)}return e}function Zc(s,e,t){var a,r;const i=Object.entries(t);if(i.length===0)return s;const n=Object.keys(e??{}).reverse().find(ta),o=Object.keys(s).reverse().find(ta);let c=String((a=(r=n!==void 0?e?.[n]:void 0)!==null&&r!==void 0?r:o!==void 0?s[o]:void 0)!==null&&a!==void 0?a:"");const u=Xc(c);for(const[d,_]of i){if(!/^[A-Za-z0-9_-]+$/.test(d))throw new Error(`Invalid global.clientInfo key "${d}": expected only letters, numbers, underscores or hyphens.`);if(Yc.has(d.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${d}": this parameter is reserved by the SDK.`);if(u.has(d.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${d}": the X-Client-Info header already has this parameter.`);if(typeof _!="string"||_.trim()==="")throw new Error(`Invalid global.clientInfo value for "${d}": must be a non-empty string.`);u.add(d.toLowerCase()),c+=`; ${d}=${Qc(_.trim())}`}const h={};for(const[d,_]of Object.entries(s))ta(d)||(h[d]=_);return h[Pa]=c,h}function ed(s,e){var t,a,r,i,n,o,c;const{db:u,auth:h,realtime:d,global:_}=s,{db:p,auth:m,realtime:f,global:b}=e,v=Ur(s.tracePropagation),w=Ur(e.tracePropagation),y={db:ce(ce({},p),u),auth:ce(ce({},m),h),realtime:ce(ce({},f),d),storage:{},global:ce(ce(ce({},b),_),{},{headers:Zc(ce(ce({},(t=b?.headers)!==null&&t!==void 0?t:{}),(a=_?.headers)!==null&&a!==void 0?a:{}),_?.headers,(r=_?.clientInfo)!==null&&r!==void 0?r:{})}),tracePropagation:{enabled:(i=(n=v?.enabled)!==null&&n!==void 0?n:w?.enabled)!==null&&i!==void 0?i:!1,respectSamplingDecision:(o=(c=v?.respectSamplingDecision)!==null&&c!==void 0?c:w?.respectSamplingDecision)!==null&&o!==void 0?o:!0},accessToken:async()=>""};return s.accessToken?y.accessToken=s.accessToken:delete y.accessToken,y}function td(s){const e=s?.trim();if(!e)throw new Error("supabaseUrl is required.");if(!e.match(/^https?:\/\//i))throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");try{return new URL(Gc(e))}catch{throw Error("Invalid supabaseUrl: Provided URL is malformed.")}}var sd=class extends Sc{constructor(s){super(s)}},ad=class{constructor(s,e,t){var a,r;this.supabaseUrl=s,this.supabaseKey=e;const i=td(s);if(!e)throw new Error("supabaseKey is required.");Kc(e),Jc(t),this.realtimeUrl=new URL("realtime/v1",i),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace("http","ws"),this.authUrl=new URL("auth/v1",i),this.storageUrl=new URL("storage/v1",i),this.functionsUrl=new URL("functions/v1",i);const n=`sb-${i.hostname.split(".")[0]}-auth-token`,o={db:jc,realtime:Mc,auth:ce(ce({},Nc),{},{storageKey:n}),global:Pc,tracePropagation:zc},c=ed(t??{},o);if(this.settings=c,this.storageKey=(a=c.auth.storageKey)!==null&&a!==void 0?a:"",this.headers=(r=c.global.headers)!==null&&r!==void 0?r:{},c.accessToken)this.accessToken=c.accessToken,this.auth=new Proxy({},{get:(h,d)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(d)} is not possible`)}});else{var u;this.auth=this._initSupabaseAuthClient((u=c.auth)!==null&&u!==void 0?u:{},this.headers,c.global.fetch)}this.fetch=ea(e,s,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation),this.functionsFetch=ea(e,s,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation,{omitApiKeyAsBearer:!0}),this.realtime=this._initRealtimeClient(ce({headers:this.headers,accessToken:this._getAccessToken.bind(this),fetch:this.fetch},c.realtime)),this.accessToken&&Promise.resolve(this.accessToken()).then(h=>this.realtime.setAuth(h)).catch(h=>console.warn("Failed to set initial Realtime auth token:",h)),this.rest=new so(new URL("rest/v1",i).href,{headers:this.headers,schema:c.db.schema,fetch:tn(c.global.fetch),wrapFetch:h=>ea(e,s,this._getSessionToken.bind(this),h,c.tracePropagation),timeout:c.db.timeout,urlLengthLimit:c.db.urlLengthLimit,retry:c.db.retry}),this.storage=new xl(this.storageUrl.href,this.headers,this.fetch,t?.storage),c.accessToken||this._listenForAuthEvents()}get functions(){return new Wn(this.functionsUrl.href,{headers:this.headers,customFetch:this.functionsFetch})}from(s,e){return this.rest.from(s,e)}schema(s){return this.rest.schema(s)}getOpenApiSpec(){return this.rest.getOpenApiSpec()}rpc(s,e={},t={head:!1,get:!1,count:void 0}){return this.rest.rpc(s,e,t)}channel(s,e={config:{}}){return this.realtime.channel(s,e)}getChannels(){return this.realtime.getChannels()}removeChannel(s){return this.realtime.removeChannel(s)}removeAllChannels(){return this.realtime.removeAllChannels()}async _getSessionToken(){var s=this,e,t;if(s.accessToken)return await s.accessToken();const{data:a}=await s.auth.getSession();return(e=(t=a.session)===null||t===void 0?void 0:t.access_token)!==null&&e!==void 0?e:null}async _getAccessToken(){var s=this,e;return(e=await s._getSessionToken())!==null&&e!==void 0?e:s.supabaseKey}_initSupabaseAuthClient({autoRefreshToken:s,persistSession:e,detectSessionInUrl:t,storage:a,userStorage:r,storageKey:i,flowType:n,lock:o,debug:c,throwOnError:u,experimental:h,lockAcquireTimeout:d,skipAutoInitialize:_},p,m){const f={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new sd({url:this.authUrl.href,headers:ce(ce({},f),p),storageKey:i,autoRefreshToken:s,persistSession:e,detectSessionInUrl:t,storage:a,userStorage:r,flowType:n,lock:o,debug:c,throwOnError:u,experimental:h,fetch:m,lockAcquireTimeout:d,skipAutoInitialize:_,hasCustomAuthorizationHeader:Object.keys(this.headers).some(b=>b.toLowerCase()==="authorization")})}_initRealtimeClient(s){return new Ko(this.realtimeUrl.href,ce(ce({},s),{},{params:ce(ce({},{apikey:this.supabaseKey}),s?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((s,e)=>{this._handleTokenChanged(s,"CLIENT",e?.access_token)})}_handleTokenChanged(s,e,t){(s==="TOKEN_REFRESHED"||s==="SIGNED_IN"||s==="INITIAL_SESSION")&&this.changedAccessToken!==t?(this.changedAccessToken=t,this.realtime.setAuth(t)):s==="SIGNED_OUT"&&(this.realtime.setAuth(),e=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}};const rd=(s,e,t)=>new ad(s,e,t);function id(){if(typeof window<"u"||globalThis.Deno!==void 0)return!1;const s=globalThis.process;if(!s)return!1;const e=s.version;if(e==null)return!1;const t=e.match(/^v(\d+)\./);return t?parseInt(t[1],10)<=20:!1}id()&&console.warn("⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715");const nd="https://wrfqqbksykeqsmexlreu.supabase.co",od="sb_publishable_Qdvvyhek-iHoazDX_Li70w_KSagT6gN",k=rd(nd,od,{auth:{flowType:"pkce",persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0}}),ld="arabic_room_cache_v1",qt="lessons";function an(){return new Promise((s,e)=>{const t=indexedDB.open(ld,1);t.onupgradeneeded=()=>{const a=t.result;a.objectStoreNames.contains(qt)||a.createObjectStore(qt,{keyPath:"key"})},t.onsuccess=()=>s(t.result),t.onerror=()=>e(t.error)})}async function cd(s,e,t="ru"){try{const a=await an();return await new Promise(r=>{const n=a.transaction(qt,"readonly").objectStore(qt).get(`lesson:v6:${s}:${t}`);n.onsuccess=()=>{const o=n.result;r(o&&o.version===e?o.bundle:null)},n.onerror=()=>r(null)})}catch{return null}}async function dd(s,e="ru"){try{const t=await an();await new Promise(a=>{const r=t.transaction(qt,"readwrite"),i={key:`lesson:v6:${s.lesson.id}:${e}`,version:s.lesson.content_version,savedAt:Date.now(),bundle:s};r.objectStore(qt).put(i),r.oncomplete=()=>a(),r.onerror=()=>a()})}catch{}}const rn="arabic_room_lesson_progress_v1";function Ds(){try{const s=localStorage.getItem(rn);return s?JSON.parse(s):{}}catch{return{}}}function nn(s){const e=new Map;for(const t of s)t.text&&e.set(`${t.entity_type}:${t.entity_id}:${t.field}`,t.text);return(t,a,r="text")=>e.get(`${t}:${String(a)}:${r}`)??null}async function ja(s="ru"){const[e,t,a,r,i,n,o]=await Promise.all([k.from("levels").select("*").order("sort").order("number"),k.from("modules").select("*").order("sort").order("number"),k.from("chapters").select("*").order("sort").order("number"),k.from("lessons").select("*").order("sort").order("number"),k.from("characters").select("*").order("id"),k.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),s!=="ru"?k.from("translations").select("entity_type, entity_id, field, text").eq("lang",s).eq("status","published").in("entity_type",["level","module","chapter","lesson"]):Promise.resolve({data:null})]);if(e.error)throw e.error;let c=(e.data??[]).filter(v=>v.status==="published");const u=new Set(c.map(v=>v.id));let h=(t.data??[]).filter(v=>v.status==="published"&&u.has(v.level_id));const d=new Set(h.map(v=>v.id));let _=(a.data??[]).filter(v=>v.status==="published"&&d.has(v.module_id));const p=new Set(_.map(v=>v.id));let m=(r.data??[]).filter(v=>v.status==="published"&&p.has(v.chapter_id));if(s!=="ru"&&o.data?.length){const v=nn(o.data);c=c.map(w=>({...w,title:v("level",w.id,"title")??v("level",w.id,"text")??w.title,description:v("level",w.id,"description")??w.description})),h=h.map(w=>({...w,title:v("module",w.id,"title")??v("module",w.id,"text")??w.title,description:v("module",w.id,"description")??w.description})),_=_.map(w=>({...w,title:v("chapter",w.id,"title")??v("chapter",w.id,"text")??w.title,theme:v("chapter",w.id,"theme")??w.theme})),m=m.map(w=>({...w,title:v("lesson",w.id,"title")??v("lesson",w.id,"text")??w.title,summary:v("lesson",w.id,"summary")??w.summary}))}const f=new Set(m.map(v=>v.id)),b=(n.data??[]).filter(v=>f.has(v.lesson_id));return{levels:c,modules:h,chapters:_,lessons:m,characters:i.data??[],lessonWordLinks:b}}async function Na(s,e=!1,t="ru"){if(!e){const A=await cd(s.id,s.content_version,t);if(A)return A}const[a,r,i,n,o,c]=await Promise.all([k.from("lesson_sections").select("*").eq("lesson_id",s.id).order("sort"),k.from("dialog_lines").select("*").eq("lesson_id",s.id).order("sort"),k.from("lesson_words").select("is_new, context_note, sort, words(*)").eq("lesson_id",s.id).order("sort"),k.from("grammar_blocks").select("*").eq("lesson_id",s.id).order("sort"),k.from("exercises").select("*").eq("lesson_id",s.id).order("sort"),k.from("content_source_links").select("source_id, islamic_sources(*)").eq("lesson_id",s.id)]),u=i.data??[],h=u.map(A=>A.words?.id).filter(A=>typeof A=="number");let d=new Map;if(h.length>0){const A=await k.from("word_examples").select("*").in("word_id",h).order("sort");for(const R of A.data??[]){const j=d.get(R.word_id)??[];j.push(R),d.set(R.word_id,j)}}const _=u.filter(A=>A.words!==null).map(A=>({...A.words,is_new:A.is_new,context_note:A.context_note,examples:d.get(A.words.id)??[]})),p=c.data??[],m=new Map;for(const A of p)A.islamic_sources&&m.set(A.islamic_sources.id,A.islamic_sources);let f=a.data??[],b=r.data??[],v=n.data??[],w=o.data??[],y=[...m.values()],S=_;if(t!=="ru"){const A=new Set;f.forEach(C=>A.add(String(C.id))),b.forEach(C=>A.add(String(C.id))),S.forEach(C=>{A.add(String(C.id)),C.examples.forEach(O=>A.add(String(O.id)))}),v.forEach(C=>A.add(String(C.id))),w.forEach(C=>A.add(String(C.id))),y.forEach(C=>A.add(String(C.id)));const R=[...A],{data:j}=R.length>0?await k.from("translations").select("entity_type, entity_id, field, text").eq("lang",t).eq("status","published").in("entity_id",R).in("entity_type",["section","dialog_line","word","word_example","grammar_block","exercise","islamic_source"]):{data:null};if(j?.length){const C=nn(j);f=f.map(O=>{let Z=O.config;const P=C("section",O.id,"config_json");if(P&&O.config&&typeof O.config=="object")try{const x=JSON.parse(P),U=O.config,E=Array.isArray(U.letters)?U.letters:null,$=Array.isArray(x.letters)?x.letters:null,N=Array.isArray(U.harakat)?U.harakat:null,D=Array.isArray(x.harakat)?x.harakat:null;Z={...U,...E&&$?{letters:E.map((q,M)=>({...q,...$[M]?{name_ru:$[M].name_ru??q.name_ru,sound:$[M].sound??q.sound,tip:$[M].tip??q.tip}:{}}))}:{},...N&&D?{harakat:N.map((q,M)=>({...q,...D[M]?{name:D[M].name??q.name,desc:D[M].desc??q.desc}:{}}))}:{}}}catch{}return{...O,title:C("section",O.id,"title")??C("section",O.id,"text")??O.title,config:Z}}),b=b.map(O=>({...O,ru:C("dialog_line",O.id,"text")??C("dialog_line",O.id,"ru")??O.ru})),S=S.map(O=>({...O,ru:C("word",O.id,"text")??C("word",O.id,"ru")??O.ru,grammar_notes:C("word",O.id,"grammar_notes")??O.grammar_notes,examples:O.examples.map(Z=>({...Z,ru:C("word_example",Z.id,"text")??C("word_example",Z.id,"ru")??Z.ru}))})),v=v.map(O=>{const Z=(U,E)=>{if(!U)return E;try{return JSON.parse(U)}catch{return E}},P=Z(C("grammar_block",O.id,"examples_json"),O.examples_json),x=Array.isArray(P)?P.map((U,E)=>({...U,audio_url:O.examples_json?.[E]?.audio_url||U.audio_url})):O.examples_json;return{...O,title:C("grammar_block",O.id,"title")??O.title,explanation_md:C("grammar_block",O.id,"text")??C("grammar_block",O.id,"explanation_md")??O.explanation_md,tables_json:Z(C("grammar_block",O.id,"tables_json"),O.tables_json),comparisons_json:Z(C("grammar_block",O.id,"comparisons_json"),O.comparisons_json),examples_json:x}}),w=w.map(O=>({...O,prompt_ru:C("exercise",O.id,"prompt_ru")??C("exercise",O.id,"text")??O.prompt_ru,explanation:C("exercise",O.id,"explanation")??O.explanation,payload:Ma(O.payload,C("exercise",O.id,"payload_json"))})),y=y.map(O=>({...O,title:C("islamic_source",O.id,"title")??O.title,ru_translation:C("islamic_source",O.id,"text")??C("islamic_source",O.id,"ru_translation")??O.ru_translation,surah_name_ru:C("islamic_source",O.id,"surah_name_ru")??O.surah_name_ru,collection_name:C("islamic_source",O.id,"collection_name")??O.collection_name,bibliography_ref:C("islamic_source",O.id,"bibliography_ref")??O.bibliography_ref}))}}const T={lesson:s,sections:f,lines:b,words:S,grammar:v,exercises:w,sources:y};return await dd(T,t),T}function Ma(s,e){if(!s||!e)return s??{};try{const t=JSON.parse(e);if(!t||typeof t!="object")return s;const a={...s};return Array.isArray(t.options)&&Array.isArray(s.options)&&t.options.length===s.options.length&&(a.options=t.options),Array.isArray(t.pairs)&&Array.isArray(s.pairs)&&t.pairs.length===s.pairs.length&&(a.pairs=t.pairs),typeof t.passage_ru=="string"&&(a.passage_ru=t.passage_ru),typeof t.target_ru=="string"&&(a.target_ru=t.target_ru),a}catch{return s}}async function ud(s,e,t,a){const r=Ds(),i=r[e],n={best_score:Math.max(i?.best_score??0,t),golden:!!(i?.golden||t>=90),attempts:(i?.attempts??0)+1,updated_at:new Date().toISOString()};r[e]=n;try{localStorage.setItem(rn,JSON.stringify(r))}catch{}return s&&await k.from("lesson_progress").upsert({student_id:s,lesson_id:e,progress_pct:n.golden?100:Math.max(60,n.best_score),best_score:n.best_score,golden:n.golden,attempts:n.attempts,last_mistakes:a,completed_at:n.best_score>=75?new Date().toISOString():null,updated_at:new Date().toISOString()}),n}class hd{current=null;stopTimer=null;sequenceToken=0;studioRate=1;fallbackTtsRate=.9;stop(){this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.current&&(this.current.pause(),this.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel()}async speakArabic(e,t="m",a,r=!0){this.stop();const i=this.sequenceToken;return this.playSingleInternal(e,t,a,i,r)}playSingleInternal(e,t,a,r,i=!0){return r!==this.sequenceToken?Promise.resolve():a?new Promise(n=>{const o=new Audio(a);o.playbackRate=this.studioRate,this.current=o,o.onended=()=>n(),o.onerror=()=>{i?this.speakWithBrowserTts(e,t).then(n):n()},o.play().catch(()=>{i?this.speakWithBrowserTts(e,t).then(n):n()})}):i?this.speakWithBrowserTts(e,t):Promise.resolve()}speakWithBrowserTts(e,t){return!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(a=>{window.speechSynthesis.cancel();const r=e.replace(/___/g," ").trim(),i=new SpeechSynthesisUtterance(r);i.lang="ar-SA",i.rate=this.fallbackTtsRate,i.pitch=t==="f"?1.08:.98;const o=window.speechSynthesis.getVoices().filter(c=>c.lang.toLowerCase().startsWith("ar"));o.length>0&&(i.voice=o[0]),i.onend=()=>a(),i.onerror=()=>a(),window.speechSynthesis.speak(i)})}async playDialogSequence(e,t){this.stop();const a=this.sequenceToken;for(const r of e){if(a!==this.sequenceToken||(t(r.id),await this.playSingleInternal(r.ar_vocalized,r.voice,r.audio_url,a,!0),a!==this.sequenceToken))break;await new Promise(i=>window.setTimeout(i,300))}a===this.sequenceToken&&t(null)}}const ie=new hd,lt=[{code:"ru",label:"Русский",native:"Русский"},{code:"uz",label:"Узбекский (лат.)",native:"Oʻzbek"},{code:"uz-Cyrl",label:"Узбекский (кир.)",native:"Ўзбек"},{code:"tt",label:"Татарский",native:"Татарча"},{code:"tg",label:"Таджикский",native:"Тоҷикӣ"}],Br={ru:{nav_home:"Главная",nav_study:"Обучение",nav_study_mobile:"Учёба",nav_practice:"Практика",nav_exams:"Экзамены",nav_exams_mobile:"Экзамен",nav_profile:"Профиль",nav_program:"Программа и уроки",nav_words:"Слова и норма дня",nav_skills:"5 Навыков",nav_live_teacher:"Видеокласс",nav_live_student:"Эфир",nav_cabinet:"Личный кабинет",nav_teacher:"Преподаватель",nav_admin:"Администрирование",sign_in:"Войти",settings:"Настройки",loading:"Загрузка…",role_student:"Ученик",role_teacher:"Преподаватель",role_admin:"Администратор",notifications:"Уведомления",auth_subtitle:"Системный путь к пониманию арабского языка — от первых диалогов до первоисточников",auth_pill_1:"Уровни и живые диалоги",auth_pill_2:"Студийная озвучка и Коран",auth_pill_3:"Словарь, 5 навыков и экзамены",auth_choose_lang:"Язык обучения",auth_title_signin:"Вход в личный кабинет",auth_title_signup:"Регистрация",auth_title_forgot:"Восстановление пароля",auth_desc_signin:"Войдите, чтобы открыть учебную программу, личный словарь, практику и экзамены.",auth_desc_forgot:"Укажите электронную почту вашего аккаунта — мы отправим ссылку для установки нового пароля.",auth_btn_google:"Продолжить через Google",auth_or_email:"или по почте",auth_label_name:"Имя и фамилия",auth_label_email:"Электронная почта",auth_label_pass:"Пароль",auth_btn_signin:"Войти",auth_btn_signup:"Зарегистрироваться",auth_btn_forgot:"Отправить ссылку для сброса пароля",auth_toggle_signup:"Создать аккаунт",auth_toggle_signin:"Уже есть аккаунт",auth_back_signin:"← Ко входу",auth_forgot_link:"Забыли пароль?",auth_privacy:"Политика конфиденциальности",ob_title:"Как вы планируете обучаться?",ob_subtitle:"Выберите удобный формат — так мы сразу настроим ваш личный кабинет.",ob_solo_title:"Учиться самостоятельно",ob_solo_desc:"Свободный ритм, личная ежедневная норма слов, поэтапное открытие уроков, 5 навыков и экзамены.",ob_solo_cta:"Начать самостоятельно",ob_group_title:"У меня есть код от преподавателя",ob_group_desc:"Присоединитесь к учебной группе: домашние задания, проверка от устаза, уведомления и живой «Эфир».",ob_code_placeholder:"Код группы (например: A1B2C3)",ob_code_submit:"Присоединиться к группе",ob_footer_note:"Формат всегда можно изменить позже в разделе «Профиль».",ob_invite_detected:"Обнаружен код приглашения от преподавателя — просто нажмите кнопку ниже!",set_color:"Цвет",set_mode:"Режим",set_mode_auto:"Как в системе",set_mode_light:"Светлая",set_mode_dark:"Тёмная",set_lesson_font:"Шрифт текста уроков",set_ar_font:"Арабский шрифт",set_text_scale:"Размер текста в уроках",set_scale_normal:"Обычный",set_scale_large:"Крупнее",set_scale_xlarge:"Большой",set_lang_label:"Язык интерфейса и переводов",set_name:"Имя",set_name_placeholder:"Ваше имя",set_save:"Сохранить",set_group:"Группа",set_solo:"Самостоятельно",set_study_group:"Учебная группа",set_notif_on:"Включить",set_notif_off:"Выключить",set_notif_hint:"Сообщения учителя, новые задания и напоминание за день до срока.",set_done:"Готово",set_delete_account:"Удалить аккаунт",set_lang_changed:"Язык изменён",set_name_saved:"Имя сохранено!",set_c_indigo:"Индиго",set_c_emerald:"Изумруд",set_c_sand:"Песок",set_c_sea:"Синева",set_c_garnet:"Гранат",set_c_night:"Ночь и золото",set_f_normal:"Обычный",set_f_book:"Книжный",set_f_acad:"Академический",set_f_calm:"Спокойный",set_f_default:"по умолчанию",set_notif_status_on:"Включены на этом устройстве",set_notif_status_off:"Выключены на этом устройстве",set_notif_status_denied:"Заблокированы в настройках браузера",set_notif_status_unsup:"Не поддерживаются в этом браузере",page_title:"Arabic Room — образовательная платформа арабского языка",home_badge:"Arabic Room · Образовательная программа",home_cur_level:"Текущий уровень",home_hero_title:"Ас-саляму алейкум",home_hero_sub:"Каждый урок — уверенный шаг к пониманию арабского языка.",home_progress_level:"Прогресс текущего уровня",home_lessons_of:"из",home_continue:"Продолжить обучение",home_goto_study:"Перейти к обучению",home_daily_norm:"Норма дня",home_daily_norm_done:"Норма дня выполнена",home_placement:"Определить уровень",home_cur_lesson:"Текущий урок",home_words_of_day:"Слова дня и повторение",home_great_streak:"Отличная регулярность!",home_open_words_practice:"Открыть практику слов →",home_next_step:"Следующий шаг",home_continue_lesson:"Продолжить урок →",home_achievements:"Последние достижения",home_lessons_passed:"Пройдено уроков",home_words_and_exams:"Слова и экзамены",home_streak_and_xp:"Серия и опыт",home_live_badge:"Прямой эфир",home_live_title:"Эфир и живые занятия",home_live_btn:"Перейти в Эфир →",home_all_levels:"Все уровни →",home_open_module:"Открыть модуль →",home_locked:"Закрыт",home_in_order:"По очереди",home_completed:"Завершён",home_passed_of:"Пройдено",home_upcoming_title:"Следующие доступные уроки",home_upcoming_sub:"Продолжите с ближайшего урока вашей текущей программы",home_rec_daily_badge:"Ежедневный ритм",home_rec_daily_title:"Норма дня: {n} новых слов и повторение",home_rec_daily_setup:"Настройте ежедневную норму слов",home_rec_daily_desc:"Регулярное интервальное повторение удерживает арабскую лексику и корни в активной памяти.",home_rec_daily_cta:"Выполнить норму →",home_rec_start_badge:"Старт обучения",home_rec_start_title:"Определите свой точный уровень за 5 минут",home_rec_start_desc:"Вступительная диагностика проверит чтение и базовую грамматику, чтобы начать с подходящего уровня.",home_rec_start_cta:"Пройти тест уровня →",home_unit_words_day:"сл./день",home_unit_words:"слов",home_unit_exams:"экз.",home_unit_days:"дн.",home_unit_ch:"гл.",home_unit_les:"ур.",study_title:"Обучение и учебная программа",study_sub:"Поэтапное обучение: каждый следующий урок, глава и модуль открываются по мере освоения материала и слов.",study_all_modules:"← Все модули",study_credited:"Зачтено",study_objectives:"Цели обучения модуля",study_open_lessons:"Открыть уроки →",study_chapter_done:"Глава завершена",study_lesson_dialog:"Диалог",study_lesson_reading:"Текст",study_lesson_alphabet:"Пропись",study_min:"мин",study_golden:"Золотой",study_passed:"Зачтён",study_chapter_gate:"Рубеж главы (для перехода к следующей главе):",study_practice_ch_words:"Закрепить слова главы →",study_repeat_ch_words:"Повторить слова главы",study_take_ch_exam:"Сдать экзамен главы →",study_retake_ch_exam:"Пересдать экзамен главы",study_module_exam_btn:"Сдать экзамен модуля →",study_lessons_in_prog:"уроков в программе",study_module_word:"Модуль",les_back:"← К урокам модуля",les_harakat_full:"Огласовки: все",les_harakat_endings:"Окончания",les_harakat_plain:"Без огласовок",les_tr_on:"Перевод: ВКЛ",les_tr_off:"Перевод: СКРЫТ",les_tab_dialog:"📖 Диалог",les_tab_reading:"📜 Текст для чтения",les_tab_dialog_text:"📖 Диалог и текст",les_tab_alphabet:"✍️ Буквы и пропись",les_tab_vocab:"🔤 Словарь",les_tab_grammar:"📐 Грамматика",les_tab_exercises:"🧩 Упражнения",les_tab_final:"⭐ Итоговая проверка",les_main_course:"Основной курс",les_source_verified:"✓ Источник проверен · Акыда ахлю-с-Сунна",les_reciter_husary:"🎙 Чтец: шейх аль-Хусари",les_listen:"Слушать",les_stop:"Остановить",les_play_all_dialog:"Прослушать весь диалог",les_play_all_text:"Прослушать весь текст",les_tr_paragraph:"Абзацем",les_tr_sentences:"По предложениям",les_tr_divider:"✦ Перевод текста ✦",les_dialog_hint:"Нажмите на любую реплику или предложение, чтобы услышать их отдельно, или включите последовательное прослушивание с подсветкой.",les_reading_hint:"Читайте связный арабский абзац справа налево как страницу книги: нажмите на любое предложение для его озвучки или включите чтение всего текста.",prac_title:"Практика и повторение",prac_sub:"Ежедневная норма слов, интервальное повторение и тренировки 5 навыков строго по открытым вами урокам.",prac_sub_words:"Норма дня и повторение слов",prac_sub_skills:"5 навыков и упражнения",prac_back_all:"← Все направления практики",prac_start_ex:"Начать упражнения →",skill_listening:"Аудирование",skill_listening_desc:"Восприятие живой арабской речи, диалогов, связных текстов и аудиодиктантов на слух.",skill_speaking:"Говорение",skill_speaking_desc:"Произношение звуков (махрадж), повторение за диктором и построение фраз по ситуации.",skill_reading:"Чтение",skill_reading_desc:"От букв, соединений и огласовок — к осмысленному пониманию диалогов и книжных текстов.",skill_writing:"Письмо",skill_writing_desc:"Сборка предложений, перевод на арабский язык и самостоятельная письменная практика.",skill_grammar:"Грамматика и словарь",skill_grammar_desc:"Закрепление лексики, арабских корней, падежей, идафы и грамматических моделей.",srs_dict_tab:"📖 Личный словарь",srs_stats_tab:"📊 Статистика запоминания и история",srs_how_many_words:"Сколько новых слов в день?",srs_pick_tier_sub:"Выберите уровень, который вам по силам. Его можно сменить в любое время.",srs_cancel:"Отмена",srs_loading:"Загрузка словаря и системы повторения…",srs_change_goal:"Изменить уровень",srs_tier_3:"Начальный",srs_tier_5:"Базовый",srs_tier_7:"Продвинутый",srs_tier_10:"Интенсивный",srs_today_plan:"Сегодня: {n} новых слов",srs_today_plan_rev:"Сегодня: {n} новых и {r} на повторение",srs_pass_steps_hint:"Пройдите все шаги, чтобы закрыть дневную норму и получить +50 очков.",srs_step_intro:"Знакомство",srs_step_speak:"Произношение",srs_step_practice:"Практика",srs_step_review:"Повторение",srs_step_final:"Итоговая проверка",srs_start_norm:"Начать ежедневную норму",srs_continue_norm:"Продолжить норму →",srs_total_learned:"Всего выучено",srs_due_today:"на повторение сегодня",srs_confirmed:"закреплено повторением",srs_waiting_review:"Ждут повторения",srs_no_reviews:"Повторений нет, всё вовремя ✓",srs_norm_done_badge:"Норма на сегодня выполнена",srs_extra_3:"Ещё 3 слова",srs_train_badge:"Тренировка дня",srs_train_done:"✓ Выполнена сегодня",srs_train_desc:"{n} слов: свежие слова и те, что давались трудно. За тренировку +10 очков.",srs_train_btn:"Начать тренировку",srs_train_again:"Пройти ещё раз",srs_filter_all:"Все слова",srs_filter_fav:"⭐ Избранные",srs_filter_hard:"🔥 Сложные",srs_filter_learning:"🌱 На изучении",srs_filter_learned:"✓ Выучено",srs_drill_list:"🎯 Тренировать список",srs_search_ph:"Поиск по переводу, арабскому слову, транскрипции или корню…",srs_empty_cat:"В этой категории пока нет слов.",srs_badge_new:"Новое",srs_badge_learned:"✓ Выучено",srs_badge_stage:"Этап",srs_badge_rev:"повт.",srs_badge_hard:"🔥 Сложное",srs_root:"Корень",srs_plural:"Мн. ч.",quiz_listen_pick:"Прослушайте слово и выберите перевод",quiz_pick_tr:"Выберите верный перевод слова",quiz_how_ar:"Как сказать по-арабски?",quiz_rate_prompt:"Насколько легко вспомнили слово? От этого зависит интервал следующего повторения:",quiz_rate_hard:"Трудно",quiz_rate_ok:"Нормально",quiz_rate_easy:"Легко",quiz_next:"Дальше →",quiz_saving:"Сохраняем результаты…",quiz_done:"завершена!",quiz_correct_of:"Верно",quiz_accuracy:"точность",quiz_new_word:"Новое слово",quiz_pron_word:"Произношение: слово",quiz_speak_hint:"Послушайте образец и повторите вслух 2 раза. Запишите свой голос для самопроверки — запись остаётся только на вашем устройстве.",quiz_rec_self:"🎙 Записать себя",quiz_rec_again:"🎙 Записать ещё раз",quiz_rec_stop:"■ Остановить запись",quiz_know_already:"Уже знаю это слово (не повторять)",quiz_to_speak:"К произношению →",quiz_to_practice:"К практике →",quiz_session_words:"Слова сессии",quiz_norm_done_title:"Сегодняшняя норма выполнена!",quiz_extra_done_title:"Дополнительные слова выучены!",stat_mastered:"Твёрдо выучено",stat_of_avail:"из {n} доступных слов",stat_interval:"На интервальном закреплении",stat_hard_fav:"Сложных: {h} · Избранных: {f}",stat_accuracy:"Точность последних ответов",stat_streak_xp:"Серия дней: {s} · Очки: {x}",stat_memory_dist:"Распределение словарного запаса по памяти",stat_mem_long:"✓ Выучено и закреплено (интервал 7–180 дней)",stat_mem_short:"🌱 Первичное закрепление (интервал 1–6 дней)",stat_mem_new:"📖 Новые слова в очереди программы",stat_history_title:"История повторений",stat_history_empty:"История появится сразу после выполнения первой Ежедневной нормы или Тренировки дня.",stat_col_word:"Слово",stat_col_tr:"Перевод",stat_col_res:"Результат",stat_col_stage:"Этап памяти",stat_col_date:"Дата и время",stat_res_ok:"✓ Верно",stat_res_err:"✕ Ошибка",ex_check:"Проверить",ex_accept:"Принять ответ",ex_next_q:"Следующий вопрос →",ex_finish:"Завершить проверку",ex_ok:"✓ Верно!",ex_wrong:"✕ Обратите внимание:",ex_right_answer:"Правильный ответ",ex_tap_order:"Нажимайте на слова ниже в правильном порядке…",ex_reading_text:"Текст для чтения",ex_play_text:"Прослушать текст",ex_play_audio:"Прослушать запись",ex_kbd:"Экранная арабская клавиатура",ex_space:"Пробел",ex_clear:"Очистить",ex_show_result:"Показать итог",ex_type_ar2ru:"Словарь: арабский → перевод",ex_type_ru2ar:"Словарь: перевод → арабский",ex_type_listen:"Аудирование",ex_type_build:"Сборка предложения",ex_type_fill:"Восстановление пропуска",ex_type_compose:"Составление фразы по ситуации",ex_type_match:"Установление соответствий",ex_type_grammar:"Грамматика",ex_type_dlg_comp:"Понимание диалога",ex_type_read_comp:"Понимание текста",ex_type_translate:"Перевод предложения",ex_type_writing:"Письменная практика",ex_type_pron:"Произношение и речь",ex_final_badge:"⭐ Проверка без подсказок",ex_scope_placement:"Вступительный тест",ex_scope_chapter:"Экзамен после главы",ex_scope_module:"Экзамен после модуля",ex_scope_level:"Итоговый экзамен уровня",ex_scope_custom:"Авторский экзамен",prof_mode_group:"В группе с преподавателем",prof_mode_solo:"Самостоятельное обучение",prof_btn_settings:"Настройки профиля",prof_total_prog:"Общий прогресс по программе",prof_golden_lessons:"Золотых уроков (90%+)",prof_vocab_title:"Словарный запас",prof_vocab_sub:"Выучено · На закреплении",prof_exams_title:"Экзамены и тесты",prof_exams_sub:"Успешно сдано · Попыток",prof_activity_title:"Активность и опыт",prof_activity_sub:"Всего: {x} XP · Сегодня: +{t}",prof_opened_of:"Открыто",prof_history_title:"История занятий",prof_history_empty:"Завершите урок, ежедневную норму или экзамен — здесь появится хронология ваших занятий.",prof_params_title:"Параметры обучения и оформления",prof_params_desc:"Вы можете изменить тему, размер и начертание арабского шрифта, язык интерфейса или заново пройти диагностику уровня.",prof_open_settings:"Открыть настройки",prof_check_level:"Проверить уровень",les_vocab_practice_title:"Закрепление слов урока в Практике",les_vocab_practice_btn:"Тренировать слова урока →",les_roots_nav:"🌿 Навигатор арабских корней урока:",les_in_practice:"✓ В практике",les_gram_compare:"Сравнение конструкций",les_gram_examples:"Примеры с озвучкой",les_final_title:"⭐ Итоговая проверка урока без подсказок",les_final_start:"Начать проверку",gate_open_after:"Откроется после завершения «{name}» (≥ 80%).",gate_pass_lesson:"Сдайте итоговую проверку урока «{name}» на {pct}%+",gate_ch_lessons:"Уроки",gate_ch_words:"Слова в Практике",gate_ch_exam:"Экзамен главы",gate_exam_open:"Открыт",gate_exam_passed:"Сдан",gate_need_more:"нужно ещё {n}",gate_ch_exam_hint:"Экзамен главы откроется после сдачи уроков и 70% слов",gate_reach_ch:"Сначала дойдите до этой главы в разделе «Обучение».",gate_reach_mod:"Сначала откройте этот модуль в разделе «Обучение».",gate_complete_mods:"Завершите все модули уровня ({done}/{tot}), чтобы открыть выпускной экзамен.",gate_level_exam_badge:"Выпускной рубеж уровня",gate_level_exam_done:"✓ Выпускной экзамен уровня сдан",gate_level_exam_open:"Выпускной экзамен открыт",ex_card_meta:"До {q} заданий · {m} мин. · Проходной балл {p}% (+40 XP).",ex_card_locked_btn:"Откроется по мере учёбы",ex_card_start_btn:"Начать экзамен →",ex_card_retake_btn:"Пройти ещё раз →",ex_passed_badge:"✓ Сдан",ex_best_badge:"Лучший",ex_history_title:"📜 История ваших экзаменационных попыток",ex_history_empty:"Вы ещё не сдавали экзамены. Начните со вступительного теста или экзамена первой главы.",ex_col_exam:"Экзамен",ex_col_try:"Попытка",ex_col_res:"Результат",ex_col_status:"Статус",ex_col_date:"Дата",hw_group_title:"👨‍🏫 Учебная группа преподавателя",hw_group_solo_desc:"Вы пока учитесь самостоятельно. Если у вас есть наставник, введите 6-значный код приглашения группы:",hw_group_code_ph:"КОД ГРУППЫ",hw_group_join:"Вступить в группу",ach_1_t:"Первый шаг",ach_1_s:"Завершён первый урок программы",ach_2_t:"Золотой стандарт",ach_2_s:"Урок сдан на 90%+ без подсказок",ach_3_t:"Постоянство",ach_3_s:"Серия занятий от 3 дней подряд",ach_4_t:"Крепкий словарь",ach_4_s:"Закреплено 25+ арабских слов",ach_5_t:"Испытание пройдено",ach_5_s:"Успешно сдан контрольный экзамен",ach_6_t:"Модуль освоен",ach_6_s:"Пройдено 12+ уроков курса",src_norm:"Ежедневная норма слов",src_training:"Тренировка дня",src_lesson:"Проверка урока",src_skill:"Тренировка навыка",src_exam:"Успешная сдача экзамена",src_hw:"Домашнее задание",srs_approx_min:"~{m} мин/день",auth_signed_out:"Вы вышли из аккаунта.",ex_loading:"Загрузка экзаменов и вступительного теста…",ex_abort:"← Выйти из экзамена",ex_pass_pct:"Проходной балл",ex_placement_badge:"Вступительное тестирование",ex_placement_title:"Не начинайте с самого начала, если уже знаете базу",ex_placement_desc:"Пройдите диагностический тест (от базовых приветствий и именного предложения до глаголов, идафы, частиц إِنَّ / كَانَ и чтения текста). Система определит ваш уровень и настроит программу под вас.",ex_placement_btn:"Определить мой уровень",ex_placement_retake:"Пройти диагностику повторно",ex_filter_all:"Все экзамены",ex_filter_chapter:"После главы",ex_filter_module:"После модуля",ex_filter_level:"После уровня",ex_filter_custom:"Экзамены преподавателя",ex_start_now:"Начать экзамен сейчас →",ex_active_hint:"Во время экзамена подсказки и правильные ответы скрыты. Полный результат и подробный разбор ошибок откроются сразу после ответа на все вопросы ({n}).",ex_preparing:"Подготовка экзаменационного билета…",ex_no_questions:"В этом экзамене пока нет опубликованных вопросов.",ex_start_err:"Не удалось запустить экзамен",ex_load_err:"Ошибка загрузки экзаменов",ex_diag_result:"🎯 Результат вступительной диагностики",ex_diag_rec_start:"Рекомендуемый старт",ex_diag_of:"из",ex_diag_apply:"✓ Установить «{lv}» как мой текущий уровень",ex_diag_guest_apply:"✓ Применить «{lv}» сейчас",ex_diag_signin:"Войти и сохранить в аккаунт",ex_back_hub:"К списку экзаменов",ex_diag_applied:"✓ Ваш текущий уровень обучения установлен",ex_diag_guest_applied:"✓ На этом устройстве применён уровень",ex_passed_banner:"✓ Экзамен успешно сдан! (порог {pct}%)",ex_failed_banner:"✕ Экзамен пока не сдан (нужно от {pct}%)",ex_attempt_saved:"Попытка № {n} сохранена",ex_passed_desc:"Поздравляем! При первой успешной сдаче экзамена начисляется +40 очков опыта.",ex_failed_desc:"Изучите разбор ошибок ниже, повторите материал урока и попробуйте пересдать экзамен.",ex_return_list:"← Вернуться к экзаменам",ex_ready_badge:"Рубежный контроль готов к сдаче",ex_ready_desc:"Лимит {min} мин. · Проходной балл {pct}% — после сдачи откроется следующий этап программы.",ex_rec_badge:"Рекомендован",ex_status_passed:"✓ Сдан",ex_status_failed:"Не сдан",ex_default_name:"Экзамен",les_gender_m:"м.р.",les_gender_f:"ж.р.",les_quran_cite:"Священный Коран · Сура {num} «{name}», аят {ayah}",les_hadith_cite:"Хадис · {col}{num} ({grade})",les_hadith_sahih:"достоверный — сахих",les_passed_badge:"✓ Урок зачтён ({pct}%) · Следующий шаг открыт",les_failed_badge:"Пока не зачтено ({pct}% из нужных {need}%)",les_passed_desc:"Отличная работа! Теперь закрепите слова урока в Практике (для перехода между главами нужно ≥ 70% слов главы) или вернитесь к списку уроков модуля.",les_failed_desc:"Изучите разбор ошибок ниже и пройдите проверку повторно на {need}%+, чтобы открыть следующий урок.",les_practice_words_btn:"Закрепить слова урока →",les_back_module_btn:"← К урокам модуля",ex_golden_badge:"⭐ Золотой результат урока!",ex_check_done_badge:"Проверка завершена",ex_practice_done_badge:"Практика завершена",ex_correct_of:"Правильных ответов: {ok} из {tot}.",ex_golden_hint:"Наберите 90% и выше без подсказок, чтобы закрыть урок на золото.",ex_mistakes_title:"Разбор допущенных ошибок ({n})",ex_your_answer:"Ваш ответ",ex_correct_answer:"Правильно",home_staff_admin:"Рабочие инструменты администратора и преподавателя",home_staff_teacher:"Рабочие инструменты преподавателя",home_staff_desc_admin:"Быстрый доступ к управлению группами, проверке заданий, редактору курсов и Аудиостудии.",home_staff_desc_teacher:"Быстрый доступ к управлению группами и проверке заданий.",home_btn_teacher:"Кабинет преподавателя",home_btn_admin:"Администрирование",prof_sign_out:"Выйти",prof_settings:"Настройки",prof_achievements:"Достижения",prof_rec:"Рекомендация",prof_staff_badge:"Управление и преподавание",prof_staff_title_admin:"Панель администратора и преподавателя",prof_staff_desc_admin:"Управление курсами, уроками, исламскими источниками, переводами, Аудиостудией, учениками и эфирами.",prof_staff_desc_teacher:"Управление учебными группами, проверка домашних заданий, назначение экзаменов и проведение эфиров.",alpha_empty:"Материалы алфавита ещё не добавлены.",alpha_form_isolated:"Отдельно",alpha_form_initial:"В начале",alpha_form_medial:"В середине",alpha_form_final:"В конце",alpha_connects_both:"✓ Соединяется с обеих сторон",alpha_no_connect_left:"⊘ Не соединяется слева",alpha_sound_prefix:"Звучание",alpha_positions_title:"4 позиции в слове (нажмите для прописи):",alpha_syllables_title:"Чтение слогов с краткими гласными (нажмите, чтобы услышать):",alpha_tracing_title:"✍️ Интерактивная пропись (пишем справа налево ←)",alpha_tracing_hint:"Обведите форму «{g}» пальцем, стилусом или мышью по контуру на строке.",alpha_clear_sheet:"Очистить лист",alpha_rtl_arrow:"← направление письма справа налево",alpha_harakat_title:"Три краткие гласные (харакаты)"},uz:{nav_home:"Asosiy",nav_study:"Taʼlim",nav_study_mobile:"Taʼlim",nav_practice:"Mashq",nav_exams:"Imtihonlar",nav_exams_mobile:"Imtihon",nav_profile:"Profil",nav_program:"Dastur va darslar",nav_words:"Soʻzlar va kunlik meʼyor",nav_skills:"5 Koʻnikma",nav_live_teacher:"Videosinf",nav_live_student:"Efir",nav_cabinet:"Shaxsiy kabinet",nav_teacher:"Ustoz",nav_admin:"Boshqaruv",sign_in:"Kirish",settings:"Sozlamalar",loading:"Yuklanmoqda…",role_student:"Oʻquvchi",role_teacher:"Ustoz",role_admin:"Administrator",notifications:"Bildirishnomalar",auth_subtitle:"Arab tilini tizimli oʻrganish yoʻli — ilk suhbatlardan asl manbalargacha",auth_pill_1:"Darajalar va jonli dialoglar",auth_pill_2:"Studiyaviy ovoz va Qurʼon",auth_pill_3:"Lugʻat, 5 koʻnikma va imtihonlar",auth_choose_lang:"Taʼlim tili",auth_title_signin:"Shaxsiy kabinetga kirish",auth_title_signup:"Roʻyxatdan oʻtish",auth_title_forgot:"Parolni tiklash",auth_desc_signin:"Oʻquv dasturi, shaxsiy lugʻat, mashqlar va imtihonlarni ochish uchun tizimga kiring.",auth_desc_forgot:"Akkauntingiz elektron pochtasini kiriting — yangi parol oʻrnatish havolasini yuboramiz.",auth_btn_google:"Google orqali davom etish",auth_or_email:"yoki pochta orqali",auth_label_name:"Ism va familiya",auth_label_email:"Elektron pochta",auth_label_pass:"Parol",auth_btn_signin:"Kirish",auth_btn_signup:"Roʻyxatdan oʻtish",auth_btn_forgot:"Parolni tiklash havolasini yuborish",auth_toggle_signup:"Akkaunt yaratish",auth_toggle_signin:"Akkauntim bor",auth_back_signin:"← Kirishga qaytish",auth_forgot_link:"Parolni unutdingizmi?",auth_privacy:"Maxfiylik siyosati",ob_title:"Qanday tarzda taʼlim olmoqchisiz?",ob_subtitle:"Qulay formatni tanlang — shaxsiy kabinetingizni shunga moslab beramiz.",ob_solo_title:"Mustaqil oʻrganish",ob_solo_desc:"Erkin jadval, kunlik soʻz meʼyori, darslarni bosqichma-bosqich ochish, 5 koʻnikma va imtihonlar.",ob_solo_cta:"Mustaqil boshlash",ob_group_title:"Ustozdan guruh kodim bor",ob_group_desc:"Oʻquv guruhiga qoʻshiling: uy vazifalari, ustoz tekshiruvi, bildirishnomalar va jonli «Efir».",ob_code_placeholder:"Guruh kodi (masalan: A1B2C3)",ob_code_submit:"Guruhga qoʻshilish",ob_footer_note:"Formatni istalgan vaqtda «Profil» boʻlimida oʻzgartirishingiz mumkin.",ob_invite_detected:"Ustozning taklif kodi topildi — quyidagi tugmani bosing!",set_color:"Rang",set_mode:"Mavzu rejimi",set_mode_auto:"Tizim kabi",set_mode_light:"Yorugʻ",set_mode_dark:"Qorongʻi",set_lesson_font:"Dars matni shrifti",set_ar_font:"Arabcha shrift",set_text_scale:"Dars matni oʻlchami",set_scale_normal:"Odatiy",set_scale_large:"Kattaroq",set_scale_xlarge:"Katta",set_lang_label:"Interfeys va tarjima tili",set_name:"Ism",set_name_placeholder:"Ismingiz",set_save:"Saqlash",set_group:"Guruh",set_solo:"Mustaqil",set_study_group:"Oʻquv guruhi",set_notif_on:"Yoqish",set_notif_off:"Oʻchirish",set_notif_hint:"Ustoz xabarlari, yangi vazifalar va muddat eslatmalari.",set_done:"Tayyor",set_delete_account:"Akkauntni oʻchirish",set_lang_changed:"Til oʻzgartirildi",set_name_saved:"Ism saqlandi!",set_c_indigo:"Indigo",set_c_emerald:"Zumrad",set_c_sand:"Qum",set_c_sea:"Dengiz",set_c_garnet:"Anor",set_c_night:"Tun va oltin",set_f_normal:"Odatiy",set_f_book:"Kitobiy",set_f_acad:"Akademik",set_f_calm:"Sokin",set_f_default:"standart",set_notif_status_on:"Ushbu qurilmada yoqilgan",set_notif_status_off:"Ushbu qurilmada oʻchirilgan",set_notif_status_denied:"Brauzer sozlamalarida bloklangan",set_notif_status_unsup:"Ushbu brauzerda qoʻllab-quvvatlanmaydi",page_title:"Arabic Room — arab tili taʼlim platformasi",home_badge:"Arabic Room · Taʼlim dasturi",home_cur_level:"Joriy daraja",home_hero_title:"Assalomu alaykum",home_hero_sub:"Har bir dars — arab tilini tushunish sari ishonchli qadam.",home_progress_level:"Joriy daraja natijasi",home_lessons_of:"dan",home_continue:"Taʼlimni davom ettirish",home_goto_study:"Taʼlimga oʻtish",home_daily_norm:"Kunlik meʼyor",home_daily_norm_done:"Kunlik meʼyor bajarildi",home_placement:"Darajani aniqlash",home_cur_lesson:"Joriy dars",home_words_of_day:"Kun soʻzlari va takrorlash",home_great_streak:"Ajoyib muntazamlik!",home_open_words_practice:"Soʻzlar mashqini ochish →",home_next_step:"Keyingi qadam",home_continue_lesson:"Darsni davom ettirish →",home_achievements:"Soʻnggi yutuqlar",home_lessons_passed:"Oʻtilgan darslar",home_words_and_exams:"Soʻzlar va imtihonlar",home_streak_and_xp:"Seriya va tajriba",home_live_badge:"Jonli efir",home_live_title:"Efir va jonli darslar",home_live_btn:"Efirga oʻtish →",home_all_levels:"Barcha darajalar →",home_open_module:"Modulni ochish →",home_locked:"Yopiq",home_in_order:"Navbat bilan",home_completed:"Yakunlangan",home_passed_of:"Oʻtildi",home_upcoming_title:"Keyingi ochiq darslar",home_upcoming_sub:"Joriy dasturingizning eng yaqin darsidan davom eting",home_rec_daily_badge:"Kunlik ritm",home_rec_daily_title:"Kunlik meʼyor: {n} ta yangi soʻz va takrorlash",home_rec_daily_setup:"Kunlik soʻz meʼyorini sozlang",home_rec_daily_desc:"Muntazam intervalli takrorlash arab soʻzlari va oʻzaklarini faol xotirada mustahkamlaydi.",home_rec_daily_cta:"Meʼyorni bajarish →",home_rec_start_badge:"Taʼlim starti",home_rec_start_title:"Aniq darajangizni 5 daqiqada aniqlang",home_rec_start_desc:"Kirish diagnostikasi oʻqish va asosiy grammatikani tekshirib, sizga mos darajani tanlab beradi.",home_rec_start_cta:"Daraja testidan oʻtish →",home_unit_words_day:"soʻz/kun",home_unit_words:"soʻz",home_unit_exams:"imt.",home_unit_days:"kun",home_unit_ch:"bob",home_unit_les:"dars",study_title:"Taʼlim va oʻquv dasturi",study_sub:"Bosqichma-bosqich taʼlim: har bir keyingi dars, bob va modul material oʻzlashtirilgan sari ochiladi.",study_all_modules:"← Barcha modullar",study_credited:"Topshirildi",study_objectives:"Modulning oʻquv maqsadlari",study_open_lessons:"Darslarni ochish →",study_chapter_done:"Bob yakunlandi",study_lesson_dialog:"Dialog",study_lesson_reading:"Matn",study_lesson_alphabet:"Yozuv",study_min:"daq",study_golden:"Oltin",study_passed:"Topshirildi",study_chapter_gate:"Bob bosqichi (keyingi bobga oʻtish uchun):",study_practice_ch_words:"Bob soʻzlarini mustahkamlash →",study_repeat_ch_words:"Bob soʻzlarini takrorlash",study_take_ch_exam:"Bob imtihonini topshirish →",study_retake_ch_exam:"Bob imtihonini qayta topshirish",study_module_exam_btn:"Modul imtihonini topshirish →",study_lessons_in_prog:"ta dars dasturda",study_module_word:"Modul",les_back:"← Modul darslariga",les_harakat_full:"Harakatlar: barchasi",les_harakat_endings:"Oxirgilari",les_harakat_plain:"Harakatsiz",les_tr_on:"Tarjima: YOQ",les_tr_off:"Tarjima: YASHIRIN",les_tab_dialog:"📖 Dialog",les_tab_reading:"📜 Oʻqish matni",les_tab_dialog_text:"📖 Dialog va matn",les_tab_alphabet:"✍️ Harflar va yozuv",les_tab_vocab:"🔤 Lugʻat",les_tab_grammar:"📐 Grammatika",les_tab_exercises:"🧩 Mashqlar",les_tab_final:"⭐ Yakuniy tekshiruv",les_main_course:"Asosiy kurs",les_source_verified:"✓ Manba tekshirilgan · Ahli Sunna aqidasi",les_reciter_husary:"🎙 Qori: shayx al-Husariy",les_listen:"Tinglash",les_stop:"Toʻxtatish",les_play_all_dialog:"Butun dialogni tinglash",les_play_all_text:"Butun matnni tinglash",les_tr_paragraph:"Abzats bilan",les_tr_sentences:"Gapma-gap",les_tr_divider:"✦ Matn tarjimasi ✦",les_dialog_hint:"Alohida tinglash uchun istalgan jumlani bosing yoki ketma-ket tinglashni yoqing.",les_reading_hint:"Arabcha matnni oʻngdan chapga kitob sahifasi kabi oʻqing: istalgan gapni bosib tinglang.",prac_title:"Mashq va takrorlash",prac_sub:"Kunlik soʻz meʼyori, intervalli takrorlash va ochiq darslar boʻyicha 5 koʻnikma mashqlari.",prac_sub_words:"Kunlik meʼyor va soʻzlar",prac_sub_skills:"5 koʻnikma va mashqlar",prac_back_all:"← Barcha mashq yoʻnalishlari",prac_start_ex:"Mashqlarni boshlash →",skill_listening:"Tinglab tushunish",skill_listening_desc:"Jonli arab nutqi, dialoglar, matnlar va audiodiktantlarni eshitib tushunish.",skill_speaking:"Gapirish",skill_speaking_desc:"Tovushlar talaffuzi (maxraj), suxandon ortidan qaytarish va iboralar tuzish.",skill_reading:"Oʻqish",skill_reading_desc:"Harflar va harakatlardan tortib dialog va kitobiy matnlarni tushunishgacha.",skill_writing:"Yozish",skill_writing_desc:"Gap tuzish, arab tiliga tarjima qilish va mustaqil yozma mashq.",skill_grammar:"Grammatika va lugʻat",skill_grammar_desc:"Soʻz boyligi, arab oʻzaklari, kelishiklar, izofa va grammatik qolip mashqlari.",srs_dict_tab:"📖 Shaxsiy lugʻat",srs_stats_tab:"📊 Yodlash statistikasi va tarix",srs_how_many_words:"Kuniga nechta yangi soʻz?",srs_pick_tier_sub:"Oʻzingizga qulay surʼatni tanlang. Uni istalgan vaqtda oʻzgartirish mumkin.",srs_cancel:"Bekor qilish",srs_loading:"Lugʻat va takrorlash tizimi yuklanmoqda…",srs_change_goal:"Darajani oʻzgartirish",srs_tier_3:"Boshlangʻich",srs_tier_5:"Asosiy",srs_tier_7:"Yuqori",srs_tier_10:"Intensiv",srs_today_plan:"Bugun: {n} ta yangi soʻz",srs_today_plan_rev:"Bugun: {n} ta yangi va {r} ta takrorlashga",srs_pass_steps_hint:"Kunlik meʼyorni yopish va +50 ball olish uchun barcha bosqichlardan oʻting.",srs_step_intro:"Tanishuv",srs_step_speak:"Talaffuz",srs_step_practice:"Mashq",srs_step_review:"Takrorlash",srs_step_final:"Yakuniy tekshiruv",srs_start_norm:"Kunlik meʼyorni boshlash",srs_continue_norm:"Meʼyorni davom ettirish →",srs_total_learned:"Jami yodlangan",srs_due_today:"bugun takrorlashga",srs_confirmed:"takrorlash bilan mustahkamlangan",srs_waiting_review:"Takrorlashni kutmoqda",srs_no_reviews:"Takrorlash yoʻq, hammasi oʻz vaqtida ✓",srs_norm_done_badge:"Bugungi meʼyor bajarildi",srs_extra_3:"Yana 3 ta soʻz",srs_train_badge:"Kun mashqi",srs_train_done:"✓ Bugun bajarildi",srs_train_desc:"{n} ta soʻz: yangi va qiyinroq soʻzlar. Mashq uchun +10 ball.",srs_train_btn:"Mashqni boshlash",srs_train_again:"Qayta oʻtish",srs_filter_all:"Barcha soʻzlar",srs_filter_fav:"⭐ Tanlanganlar",srs_filter_hard:"🔥 Qiyinlar",srs_filter_learning:"🌱 Oʻrganilmoqda",srs_filter_learned:"✓ Yodlangan",srs_drill_list:"🎯 Roʻyxatni mashq qilish",srs_search_ph:"Tarjima, arabcha soʻz, transkripsiya yoki oʻzak boʻyicha qidirish…",srs_empty_cat:"Bu toifada hozircha soʻzlar yoʻq.",srs_badge_new:"Yangi",srs_badge_learned:"✓ Yodlangan",srs_badge_stage:"Bosqich",srs_badge_rev:"takr.",srs_badge_hard:"🔥 Qiyin",srs_root:"Oʻzak",srs_plural:"Koʻplik",quiz_listen_pick:"Soʻzni tinglang va tarjimasini tanlang",quiz_pick_tr:"Soʻzning toʻgʻri tarjimasini tanlang",quiz_how_ar:"Arabcha qanday aytiladi?",quiz_rate_prompt:"Soʻzni qanchalik oson esladingiz? Keyingi takrorlash oraligʻi shunga bogʻliq:",quiz_rate_hard:"Qiyin",quiz_rate_ok:"Oʻrtacha",quiz_rate_easy:"Oson",quiz_next:"Keyingi →",quiz_saving:"Natijalar saqlanmoqda…",quiz_done:"yakunlandi!",quiz_correct_of:"Toʻgʻri",quiz_accuracy:"aniqlik",quiz_new_word:"Yangi soʻz",quiz_pron_word:"Talaffuz: soʻz",quiz_speak_hint:"Namunani tinglang va ovoz chiqarib 2 marta takrorlang. Oʻzingizni tekshirish uchun ovozingizni yozib oling.",quiz_rec_self:"🎙 Ovozni yozish",quiz_rec_again:"🎙 Qayta yozish",quiz_rec_stop:"■ Yozishni toʻxtatish",quiz_know_already:"Bu soʻzni bilaman (takrorlamaslik)",quiz_to_speak:"Talaffuzga →",quiz_to_practice:"Mashqqa →",quiz_session_words:"Sessiya soʻzlari",quiz_norm_done_title:"Bugungi meʼyor bajarildi!",quiz_extra_done_title:"Qoʻshimcha soʻzlar oʻrganildi!",stat_mastered:"Mustahkam yodlangan",stat_of_avail:"{n} ta ochiq soʻzdan",stat_interval:"Intervalli mustahkamlashda",stat_hard_fav:"Qiyin: {h} · Tanlangan: {f}",stat_accuracy:"Soʻnggi javoblar aniqligi",stat_streak_xp:"Kunlar seriyasi: {s} · Ball: {x}",stat_memory_dist:"Soʻz boyligining xotiradagi taqsimoti",stat_mem_long:"✓ Yodlangan va mustahkamlangan (7–180 kun)",stat_mem_short:"🌱 Dastlabki mustahkamlash (1–6 kun)",stat_mem_new:"📖 Dastur navbatidagi yangi soʻzlar",stat_history_title:"Takrorlash tarixi",stat_history_empty:"Tarix birinchi Kunlik meʼyor yoki Kun mashqidan soʻng paydo boʻladi.",stat_col_word:"Soʻz",stat_col_tr:"Tarjima",stat_col_res:"Natija",stat_col_stage:"Xotira bosqichi",stat_col_date:"Sana va vaqt",stat_res_ok:"✓ Toʻgʻri",stat_res_err:"✕ Xato",ex_check:"Tekshirish",ex_accept:"Javobni qabul qilish",ex_next_q:"Keyingi savol →",ex_finish:"Tekshiruvni yakunlash",ex_ok:"✓ Toʻgʻri!",ex_wrong:"✕ Eʼtibor bering:",ex_right_answer:"Toʻgʻri javob",ex_tap_order:"Quyidagi soʻzlarni toʻgʻri tartibda bosing…",ex_reading_text:"Oʻqish matni",ex_play_text:"Matnni tinglash",ex_play_audio:"Audio yozuvni tinglash",ex_kbd:"Ekran arab klaviaturasi",ex_space:"Boʻsh joy",ex_clear:"Tozalash",ex_show_result:"Natijani koʻrsatish",ex_type_ar2ru:"Lugʻat: arabcha → tarjima",ex_type_ru2ar:"Lugʻat: tarjima → arabcha",ex_type_listen:"Tinglab tushunish",ex_type_build:"Gap tuzish",ex_type_fill:"Boʻsh joyni toʻldirish",ex_type_compose:"Vaziyatga mos ibora tuzish",ex_type_match:"Juftliklarni moslash",ex_type_grammar:"Grammatika",ex_type_dlg_comp:"Dialogni tushunish",ex_type_read_comp:"Matnni tushunish",ex_type_translate:"Gap tarjimasi",ex_type_writing:"Yozma mashq",ex_type_pron:"Talaffuz va nutq",ex_final_badge:"⭐ Yordamsiz tekshiruv",ex_scope_placement:"Kirish testi",ex_scope_chapter:"Bob imtihoni",ex_scope_module:"Modul imtihoni",ex_scope_level:"Daraja yakuniy imtihoni",ex_scope_custom:"Ustoz imtihoni",prof_mode_group:"Ustoz bilan guruhda",prof_mode_solo:"Mustaqil taʼlim",prof_btn_settings:"Profil sozlamalari",prof_total_prog:"Dastur boʻyicha umumiy natija",prof_golden_lessons:"Oltin darslar (90%+)",prof_vocab_title:"Soʻz boyligi",prof_vocab_sub:"Yodlangan · Mustahkamlashda",prof_exams_title:"Imtihonlar va testlar",prof_exams_sub:"Topshirilgan · Urinishlar",prof_activity_title:"Faollik va tajriba",prof_activity_sub:"Jami: {x} XP · Bugun: +{t}",prof_opened_of:"Ochilgan",prof_history_title:"Mashgʻulotlar tarixi",prof_history_empty:"Dars, kunlik meʼyor yoki imtihonni yakunlang — mashgʻulotlaringiz tarixi shu yerda chiqadi.",prof_params_title:"Taʼlim va bezak sozlamalari",prof_params_desc:"Rang mavzusi, arab shrifti oʻlchami, interfeys tilini oʻzgartiring yoki daraja testini qayta topshiring.",prof_open_settings:"Sozlamalarni ochish",prof_check_level:"Darajani tekshirish",les_vocab_practice_title:"Dars soʻzlarini Mashqda mustahkamlash",les_vocab_practice_btn:"Dars soʻzlarini mashq qilish →",les_roots_nav:"🌿 Darsning arab oʻzaklari:",les_in_practice:"✓ Mashqda",les_gram_compare:"Tuzilmalarni solishtirish",les_gram_examples:"Ovozli misollar",les_final_title:"⭐ Darsning yordamsiz yakuniy tekshiruvi",les_final_start:"Tekshiruvni boshlash",gate_open_after:"«{name}» yakunlangandan keyin ochiladi (≥ 80%).",gate_pass_lesson:"«{name}» darsining yakuniy tekshiruvini {pct}%+ ga topshiring",gate_ch_lessons:"Darslar",gate_ch_words:"Mashqdagi soʻzlar",gate_ch_exam:"Bob imtihoni",gate_exam_open:"Ochiq",gate_exam_passed:"Topshirildi",gate_need_more:"yana {n} ta kerak",gate_ch_exam_hint:"Bob imtihoni darslar va 70% soʻzlardan keyin ochiladi",gate_reach_ch:"Avval «Taʼlim» boʻlimida ushbu bobga yetib boring.",gate_reach_mod:"Avval «Taʼlim» boʻlimida ushbu modulni oching.",gate_complete_mods:"Yakuniy imtihonni ochish uchun barcha modullarni yakunlang ({done}/{tot}).",gate_level_exam_badge:"Daraja yakuniy bosqichi",gate_level_exam_done:"✓ Daraja yakuniy imtihoni topshirildi",gate_level_exam_open:"Yakuniy imtihon ochiq",ex_card_meta:"{q} tagacha savol · {m} daq. · Oʻtish bali {p}% (+40 XP).",ex_card_locked_btn:"Oʻqish davomida ochiladi",ex_card_start_btn:"Imtihonni boshlash →",ex_card_retake_btn:"Qayta topshirish →",ex_passed_badge:"✓ Topshirildi",ex_best_badge:"Eng yaxshi",ex_history_title:"📜 Imtihon urinishlaringiz tarixi",ex_history_empty:"Siz hali imtihon topshirmagansiz. Kirish testi yoki birinchi bob imtihonidan boshlang.",ex_col_exam:"Imtihon",ex_col_try:"Urinish",ex_col_res:"Natija",ex_col_status:"Holat",ex_col_date:"Sana",hw_group_title:"👨‍🏫 Ustoz oʻquv guruhi",hw_group_solo_desc:"Hozircha mustaqil oʻrganmoqdasiz. Agar ustozingiz boʻlsa, 6 xonali guruh kodini kiriting:",hw_group_code_ph:"GURUH KODI",hw_group_join:"Guruhga qoʻshilish",ach_1_t:"Birinchi qadam",ach_1_s:"Dasturning birinchi darsi yakunlandi",ach_2_t:"Oltin standart",ach_2_s:"Dars yordamsiz 90%+ ga topshirildi",ach_3_t:"Bardavomlik",ach_3_s:"Ketma-ket 3+ kunlik mashgʻulot",ach_4_t:"Boy lugʻat",ach_4_s:"25+ arabcha soʻz mustahkamlandi",ach_5_t:"Sinovdan oʻtildi",ach_5_s:"Nazorat imtihoni muvaffaqiyatli topshirildi",ach_6_t:"Modul oʻzlashtirildi",ach_6_s:"Kursning 12+ darsi yakunlandi",src_norm:"Kunlik soʻz meʼyori",src_training:"Kun mashqi",src_lesson:"Dars tekshiruvi",src_skill:"Koʻnikma mashqi",src_exam:"Imtihon topshirildi",src_hw:"Uy vazifasi",srs_approx_min:"~{m} daq/kun",auth_signed_out:"Siz akkauntdan chiqdingiz.",ex_loading:"Imtihonlar va kirish testi yuklanmoqda…",ex_abort:"← Imtihondan chiqish",ex_pass_pct:"Oʻtish bali",ex_placement_badge:"Kirish diagnostikasi",ex_placement_title:"Asosni bilsangiz, boshidan boshlamang",ex_placement_desc:"Diagnostik testdan oʻting (salomlashish va ism gapidan feʼllar, izofa, إِنَّ / كَانَ yuklamalari va matn oʻqishgacha). Tizim darajangizni aniqlab, dasturni sizga moslab beradi.",ex_placement_btn:"Darajamni aniqlash",ex_placement_retake:"Diagnostikani qayta topshirish",ex_filter_all:"Barcha imtihonlar",ex_filter_chapter:"Bobdan keyin",ex_filter_module:"Moduldan keyin",ex_filter_level:"Darajadan keyin",ex_filter_custom:"Ustoz imtihonlari",ex_start_now:"Imtihonni boshlash →",ex_active_hint:"Imtihon davomida yordam va toʻgʻri javoblar yashirin boʻladi. Toʻliq natija va xatolar tahlili barcha savollarga ({n}) javob bergach ochiladi.",ex_preparing:"Imtihon bileti tayyorlanmoqda…",ex_no_questions:"Bu imtihonda hozircha eʼlon qilingan savollar yoʻq.",ex_start_err:"Imtihonni boshlab boʻlmadi",ex_load_err:"Imtihonlarni yuklashda xatolik",ex_diag_result:"🎯 Kirish diagnostikasi natijasi",ex_diag_rec_start:"Tavsiya etilgan boshlanish",ex_diag_of:"dan",ex_diag_apply:"✓ «{lv}» ni joriy darajam sifatida belgilash",ex_diag_guest_apply:"✓ «{lv}» ni hozir qoʻllash",ex_diag_signin:"Kirish va akkauntda saqlash",ex_back_hub:"Imtihonlar roʻyxatiga",ex_diag_applied:"✓ Joriy oʻquv darajangiz belgilandi",ex_diag_guest_applied:"✓ Ushbu qurilmada daraja qoʻllandi",ex_passed_banner:"✓ Imtihon muvaffaqiyatli topshirildi! (chegara {pct}%)",ex_failed_banner:"✕ Imtihon hali topshirilmadi (kamida {pct}% kerak)",ex_attempt_saved:"{n}-urinish saqlandi",ex_passed_desc:"Tabriklaymiz! Imtihonni ilk bor muvaffaqiyatli topshirganda +40 XP beriladi.",ex_failed_desc:"Quyidagi xatolar tahlilini koʻrib chiqing, dars materialini takrorlang va qayta topshiring.",ex_return_list:"← Imtihonlarga qaytish",ex_ready_badge:"Bosqich nazorati topshirishga tayyor",ex_ready_desc:"Vaqt limiti {min} daq. · Oʻtish bali {pct}% — topshirgach dasturning keyingi bosqichi ochiladi.",ex_rec_badge:"Tavsiya",ex_status_passed:"✓ Topshirildi",ex_status_failed:"Topshirilmadi",ex_default_name:"Imtihon",les_gender_m:"m.j.",les_gender_f:"a.j.",les_quran_cite:"Qurʼoni Karim · {num}-sura «{name}», {ayah}-oyat",les_hadith_cite:"Hadis · {col}{num} ({grade})",les_hadith_sahih:"sahih (ishonchli)",les_passed_badge:"✓ Dars oʻtildi ({pct}%) · Keyingi bosqich ochildi",les_failed_badge:"Hali oʻtilmadi ({pct}%, kamida {need}% kerak)",les_passed_desc:"Ajoyib natija! Endi dars soʻzlarini Mashq boʻlimida mustahkamlang (keyingi bobga oʻtish uchun bob soʻzlarining ≥ 70% kerak) yoki modul darslariga qayting.",les_failed_desc:"Quyidagi xatolar tahlilini koʻrib chiqing va keyingi darsni ochish uchun tekshiruvni {need}%+ natija bilan qayta topshiring.",les_practice_words_btn:"Dars soʻzlarini mustahkamlash →",les_back_module_btn:"← Modul darslariga",ex_golden_badge:"⭐ Darsning oltin natijasi!",ex_check_done_badge:"Tekshiruv yakunlandi",ex_practice_done_badge:"Mashq yakunlandi",ex_correct_of:"Toʻgʻri javoblar: {tot} tadan {ok} ta.",ex_golden_hint:"Darsni oltin natija bilan yopish uchun yordamsiz 90% va undan yuqori ball toʻplang.",ex_mistakes_title:"Yoʻl qoʻyilgan xatolar tahlili ({n})",ex_your_answer:"Sizning javobingiz",ex_correct_answer:"Toʻgʻri javob",home_staff_admin:"Administrator va ustoz ish qurollari",home_staff_teacher:"Ustoz ish qurollari",home_staff_desc_admin:"Guruhlarni boshqarish, vazifalarni tekshirish, kurs muharriri va Audiostudiyaga tezkor kirish.",home_staff_desc_teacher:"Guruhlarni boshqarish va vazifalarni tekshirishga tezkor kirish.",home_btn_teacher:"Ustoz kabineti",home_btn_admin:"Boshqaruv paneli",prof_sign_out:"Chiqish",prof_settings:"Sozlamalar",prof_achievements:"Yutuqlar",prof_rec:"Tavsiya",prof_staff_badge:"Boshqaruv va oʻqitish",prof_staff_title_admin:"Administrator va ustoz paneli",prof_staff_desc_admin:"Kurslar, darslar, islomiy manbalar, tarjimalar, Audiostudiya, oʻquvchilar va efirlarni boshqarish.",prof_staff_desc_teacher:"Oʻquv guruhlarini boshqarish, uy vazifalarini tekshirish, imtihonlar tayinlash va efirlar oʻtkazish.",alpha_empty:"Alifbo materiallari hali qoʻshilmagan.",alpha_form_isolated:"Alohida",alpha_form_initial:"Boshida",alpha_form_medial:"Oʻrtasida",alpha_form_final:"Oxirida",alpha_connects_both:"✓ Har ikki tomondan ulanadi",alpha_no_connect_left:"⊘ Chap tomondan ulanmaydi",alpha_sound_prefix:"Talaffuzi",alpha_positions_title:"Soʻzdagi 4 koʻrinishi (yozish uchun bosing):",alpha_syllables_title:"Qisqa unlilar bilan boʻgʻinlarni oʻqish (eshitish uchun bosing):",alpha_tracing_title:"✍️ Interaktiv husnixat (oʻngdan chapga yozamiz ←)",alpha_tracing_hint:"«{g}» shaklini barmoq, stilus yoki sichqoncha bilan chiziq boʻylab chizing.",alpha_clear_sheet:"Varoqni tozalash",alpha_rtl_arrow:"← yozish yoʻnalishi oʻngdan chapga",alpha_harakat_title:"Uch qisqa unli (harakatlar)"},"uz-Cyrl":{nav_home:"Асосий",nav_study:"Таълим",nav_study_mobile:"Таълим",nav_practice:"Машқ",nav_exams:"Имтиҳонлар",nav_exams_mobile:"Имтиҳон",nav_profile:"Профил",nav_program:"Дастур ва дарслар",nav_words:"Сўзлар ва кунлик меъёр",nav_skills:"5 Кўникма",nav_live_teacher:"Видеосинф",nav_live_student:"Эфир",nav_cabinet:"Шахсий кабинет",nav_teacher:"Устоз",nav_admin:"Бошқарув",sign_in:"Кириш",settings:"Созламалар",loading:"Юкланмоқда…",role_student:"Ўқувчи",role_teacher:"Устоз",role_admin:"Администратор",notifications:"Билдиришномалар",auth_subtitle:"Араб тилини тизимли ўрганиш йўли — илк суҳбатлардан асл манбаларгача",auth_pill_1:"Даражалар ва жонли диалоглар",auth_pill_2:"Студиявий овоз ва Қуръон",auth_pill_3:"Луғат, 5 кўникма ва имтиҳонлар",auth_choose_lang:"Таълим тили",auth_title_signin:"Шахсий кабинетга кириш",auth_title_signup:"Рўйхатдан ўтиш",auth_title_forgot:"Паролни тиклаш",auth_desc_signin:"Ўқув дастури, шахсий луғат, машқлар ва имтиҳонларни очиш учун тизимга киринг.",auth_desc_forgot:"Аккаунтингиз электрон почтасини киритинг — янги парол ўрнатиш ҳаволасини юборамиз.",auth_btn_google:"Google орқали давом этиш",auth_or_email:"ёки почта орқали",auth_label_name:"Исм ва фамилия",auth_label_email:"Электрон почта",auth_label_pass:"Парол",auth_btn_signin:"Кириш",auth_btn_signup:"Рўйхатдан ўтиш",auth_btn_forgot:"Паролни тиклаш ҳаволасини юбориш",auth_toggle_signup:"Аккаунт яратиш",auth_toggle_signin:"Аккаунтим бор",auth_back_signin:"← Киришга қайтиш",auth_forgot_link:"Паролни унутдингизми?",auth_privacy:"Махфийлик сиёсати",ob_title:"Қандай тарзда таълим олмоқчисиз?",ob_subtitle:"Қулай форматни танланг — шахсий кабинетингизни шунга мослаб берамиз.",ob_solo_title:"Мустақил ўрганиш",ob_solo_desc:"Эркин жадвал, кунлик сўз меъёри, дарсларни босқичма-босқич очиш, 5 кўникма ва имтиҳонлар.",ob_solo_cta:"Мустақил бошлаш",ob_group_title:"Устоздан гуруҳ кодим бор",ob_group_desc:"Ўқув гуруҳига қўшилинг: уй вазифалари, устоз текшируви, билдиришномалар ва жонли «Эфир».",ob_code_placeholder:"Гуруҳ коди (масалан: A1B2C3)",ob_code_submit:"Гуруҳга қўшилиш",ob_footer_note:"Форматни исталган вақтда «Профил» бўлимида ўзгартиришингиз мумкин.",ob_invite_detected:"Устознинг таклиф коди топилди — қуйидаги тугмани босинг!",set_color:"Ранг",set_mode:"Мавзу режими",set_mode_auto:"Тизим каби",set_mode_light:"Ёруғ",set_mode_dark:"Қоронғи",set_lesson_font:"Дарс матни шрифти",set_ar_font:"Арабча шрифт",set_text_scale:"Дарс матни ўлчами",set_scale_normal:"Одатий",set_scale_large:"Каттароқ",set_scale_xlarge:"Катта",set_lang_label:"Интерфейс ва таржима тили",set_name:"Исм",set_name_placeholder:"Исмингиз",set_save:"Сақлаш",set_group:"Гуруҳ",set_solo:"Мустақил",set_study_group:"Ўқув гуруҳи",set_notif_on:"Ёқиш",set_notif_off:"Ўчириш",set_notif_hint:"Устоз хабарлари, янги вазифалар ва муддат эслатмалари.",set_done:"Тайёр",set_delete_account:"Аккаунтни ўчириш",set_lang_changed:"Тил ўзгартирилди",set_name_saved:"Исм сақланди!",set_c_indigo:"Индиго",set_c_emerald:"Зумрад",set_c_sand:"Қум",set_c_sea:"Денгиз",set_c_garnet:"Анор",set_c_night:"Тун ва олтин",set_f_normal:"Одатий",set_f_book:"Китобий",set_f_acad:"Академик",set_f_calm:"Сокин",set_f_default:"стандарт",set_notif_status_on:"Ушбу қурилмада ёқилган",set_notif_status_off:"Ушбу қурилмада ўчирилган",set_notif_status_denied:"Браузер созламаларида блокланган",set_notif_status_unsup:"Ушбу браузерда қўллаб-қувватланмайди",page_title:"Arabic Room — араб тили таълим платформаси",home_badge:"Arabic Room · Таълим дастури",home_cur_level:"Жорий даража",home_hero_title:"Ассалому алайкум",home_hero_sub:"Ҳар бир дарс — араб тилини тушуниш сари ишончли қадам.",home_progress_level:"Жорий даража натижаси",home_lessons_of:"дан",home_continue:"Таълимни давом эттириш",home_goto_study:"Таълимга ўтиш",home_daily_norm:"Кунлик меъёр",home_daily_norm_done:"Кунлик меъёр бажарилди",home_placement:"Даражани аниқлаш",home_cur_lesson:"Жорий дарс",home_words_of_day:"Кун сўзлари ва такрорлаш",home_great_streak:"Ажойиб мунтазамлик!",home_open_words_practice:"Сўзлар машқини очиш →",home_next_step:"Кейинги қадам",home_continue_lesson:"Дарсни давом эттириш →",home_achievements:"Сўнгги ютуқлар",home_lessons_passed:"Ўтилган дарслар",home_words_and_exams:"Сўзлар ва имтиҳонлар",home_streak_and_xp:"Серия ва тажриба",home_live_badge:"Жонли эфир",home_live_title:"Эфир ва жонли дарслар",home_live_btn:"Эфирга ўтиш →",home_all_levels:"Барча даражалар →",home_open_module:"Модулни очиш →",home_locked:"Ёпиқ",home_in_order:"Навбат билан",home_completed:"Якунланган",home_passed_of:"Ўтилди",home_upcoming_title:"Кейинги очиқ дарслар",home_upcoming_sub:"Жорий дастурингизнинг энг яқин дарсидан давом этинг",home_rec_daily_badge:"Кунлик ритм",home_rec_daily_title:"Кунлик меъёр: {n} та янги сўз ва такрорлаш",home_rec_daily_setup:"Кунлик сўз меъёрини созланг",home_rec_daily_desc:"Мунтазам интервалли такрорлаш араб сўзлари ва ўзакларини фаол хотирада мустаҳкамлайди.",home_rec_daily_cta:"Меъёрни бажариш →",home_rec_start_badge:"Таълим старти",home_rec_start_title:"Аниқ даражангизни 5 дақиқада аниқланг",home_rec_start_desc:"Кириш диагностикаси ўқиш ва асосий грамматикани текшириб, сизга мос даражани танлаб беради.",home_rec_start_cta:"Даража тестидан ўтиш →",home_unit_words_day:"сўз/кун",home_unit_words:"сўз",home_unit_exams:"имт.",home_unit_days:"кун",home_unit_ch:"боб",home_unit_les:"дарс",study_title:"Таълим ва ўқув дастури",study_sub:"Босқичма-босқич таълим: ҳар бир кейинги дарс, боб ва модул материал ўзлаштирилган сари очилади.",study_all_modules:"← Барча модуллар",study_credited:"Топширилди",study_objectives:"Модулнинг ўқув мақсадлари",study_open_lessons:"Дарсларни очиш →",study_chapter_done:"Боб якунланди",study_lesson_dialog:"Диалог",study_lesson_reading:"Матн",study_lesson_alphabet:"Ёзув",study_min:"дақ",study_golden:"Олтин",study_passed:"Топширилди",study_chapter_gate:"Боб босқичи (кейинги бобга ўтиш учун):",study_practice_ch_words:"Боб сўзларини мустаҳкамлаш →",study_repeat_ch_words:"Боб сўзларини такрорлаш",study_take_ch_exam:"Боб имтиҳонини топшириш →",study_retake_ch_exam:"Боб имтиҳонини қайта топшириш",study_module_exam_btn:"Модул имтиҳонини топшириш →",study_lessons_in_prog:"та дарс дастурда",study_module_word:"Модул",les_back:"← Модул дарсларига",les_harakat_full:"Ҳаракатлар: барчаси",les_harakat_endings:"Охиргилари",les_harakat_plain:"Ҳаракатсиз",les_tr_on:"Таржима: ЁҚ",les_tr_off:"Таржима: ЯШИРИН",les_tab_dialog:"📖 Диалог",les_tab_reading:"📜 Ўқиш матни",les_tab_dialog_text:"📖 Диалог ва матн",les_tab_alphabet:"✍️ Ҳарфлар ва ёзув",les_tab_vocab:"🔤 Луғат",les_tab_grammar:"📐 Грамматика",les_tab_exercises:"🧩 Машқлар",les_tab_final:"⭐ Якуний текширув",les_main_course:"Асосий курс",les_source_verified:"✓ Манба текширилган · Аҳли Сунна ақидаси",les_reciter_husary:"🎙 Қори: шайх ал-Ҳусарий",les_listen:"Тинглаш",les_stop:"Тўхтатиш",les_play_all_dialog:"Бутун диалогни тинглаш",les_play_all_text:"Бутун матнни тинглаш",les_tr_paragraph:"Абзац билан",les_tr_sentences:"Гапма-гап",les_tr_divider:"✦ Матн таржимаси ✦",les_dialog_hint:"Алоҳида тинглаш учун исталган жумлани босинг ёки кетма-кет тинглашни ёқинг.",les_reading_hint:"Арабча матнни ўнгдан чапга китоб саҳифаси каби ўқинг: исталган гапни босиб тингланг.",prac_title:"Машқ ва такрорлаш",prac_sub:"Кунлик сўз меъёри, интервалли такрорлаш ва очиқ дарслар бўйича 5 кўникма машқлари.",prac_sub_words:"Кунлик меъёр ва сўзлар",prac_sub_skills:"5 кўникма ва машқлар",prac_back_all:"← Барча машқ йўналишлари",prac_start_ex:"Машқларни бошлаш →",skill_listening:"Тинглаб тушуниш",skill_listening_desc:"Жонли араб нутқи, диалоглар, матнлар ва аудиодиктантларни эшитиб тушуниш.",skill_speaking:"Гапириш",skill_speaking_desc:"Товушлар талаффузи (махраж), сухандон ортидан қайтариш ва иборалар тузиш.",skill_reading:"Ўқиш",skill_reading_desc:"Ҳарфлар ва ҳаракатлардан тортиб диалог ва китобий матнларни тушунишгача.",skill_writing:"Ёзиш",skill_writing_desc:"Гап тузиш, араб тилига таржима қилиш ва мустақил ёзма машқ.",skill_grammar:"Грамматика ва луғат",skill_grammar_desc:"Сўз бойлиги, араб ўзаклари, келишиклар, изофа ва грамматик қолип машқлари.",srs_dict_tab:"📖 Шахсий луғат",srs_stats_tab:"📊 Ёдлаш статистикаси ва тарих",srs_how_many_words:"Кунига нечта янги сўз?",srs_pick_tier_sub:"Ўзингизга қулай суръатни танланг. Уни исталган вақтда ўзгартириш мумкин.",srs_cancel:"Бекор қилиш",srs_loading:"Луғат ва такрорлаш тизими юкланмоқда…",srs_change_goal:"Даражани ўзгартириш",srs_tier_3:"Бошланғич",srs_tier_5:"Асосий",srs_tier_7:"Юқори",srs_tier_10:"Интенсив",srs_today_plan:"Бугун: {n} та янги сўз",srs_today_plan_rev:"Бугун: {n} та янги ва {r} та такрорлашга",srs_pass_steps_hint:"Кунлик меъёрни ёпиш ва +50 балл олиш учун барча босқичлардан ўтинг.",srs_step_intro:"Танишув",srs_step_speak:"Талаффуз",srs_step_practice:"Машқ",srs_step_review:"Такрорлаш",srs_step_final:"Якуний текширув",srs_start_norm:"Кунлик меъёрни бошлаш",srs_continue_norm:"Меъёрни давом эттириш →",srs_total_learned:"Жами ёдланган",srs_due_today:"бугун такрорлашга",srs_confirmed:"такрорлаш билан мустаҳкамланган",srs_waiting_review:"Такрорлашни кутмоқда",srs_no_reviews:"Такрорлаш йўқ, ҳаммаси ўз вақтида ✓",srs_norm_done_badge:"Бугунги меъёр бажарилди",srs_extra_3:"Яна 3 та сўз",srs_train_badge:"Кун машқи",srs_train_done:"✓ Бугун бажарилди",srs_train_desc:"{n} та сўз: янги ва қийинроқ сўзлар. Машқ учун +10 балл.",srs_train_btn:"Машқни бошлаш",srs_train_again:"Қайта ўтиш",srs_filter_all:"Барча сўзлар",srs_filter_fav:"⭐ Танланганлар",srs_filter_hard:"🔥 Қийинлар",srs_filter_learning:"🌱 Ўрганилмоқда",srs_filter_learned:"✓ Ёдланган",srs_drill_list:"🎯 Рўйхатни машқ қилиш",srs_search_ph:"Таржима, арабча сўз, транскрипция ёки ўзак бўйича қидириш…",srs_empty_cat:"Бу тоифада ҳозирча сўзлар йўқ.",srs_badge_new:"Янги",srs_badge_learned:"✓ Ёдланган",srs_badge_stage:"Босқич",srs_badge_rev:"такр.",srs_badge_hard:"🔥 Қийин",srs_root:"Ўзак",srs_plural:"Кўплик",quiz_listen_pick:"Сўзни тингланг ва таржимасини танланг",quiz_pick_tr:"Сўзнинг тўғри таржимасини танланг",quiz_how_ar:"Арабча қандай айтилади?",quiz_rate_prompt:"Сўзни қанчалик осон эсладингиз? Кейинги такрорлаш оралиғи шунга боғлиқ:",quiz_rate_hard:"Қийин",quiz_rate_ok:"Ўртача",quiz_rate_easy:"Осон",quiz_next:"Кейинги →",quiz_saving:"Натижалар сақланмоқда…",quiz_done:"якунланди!",quiz_correct_of:"Тўғри",quiz_accuracy:"аниқлик",quiz_new_word:"Янги сўз",quiz_pron_word:"Талаффуз: сўз",quiz_speak_hint:"Намунани тингланг ва овоз чиқариб 2 марта такрорланг. Ўзингизни текшириш учун овозингизни ёзиб олинг.",quiz_rec_self:"🎙 Овозни ёзиш",quiz_rec_again:"🎙 Қайта ёзиш",quiz_rec_stop:"■ Ёзишни тўхтатиш",quiz_know_already:"Бу сўзни биламан (такрорламаслик)",quiz_to_speak:"Талаффузга →",quiz_to_practice:"Машққа →",quiz_session_words:"Сессия сўзлари",quiz_norm_done_title:"Бугунги меъёр бажарилди!",quiz_extra_done_title:"Қўшимча сўзлар ўрганилди!",stat_mastered:"Мустаҳкам ёдланган",stat_of_avail:"{n} та очиқ сўздан",stat_interval:"Интервалли мустаҳкамлашда",stat_hard_fav:"Қийин: {h} · Танланган: {f}",stat_accuracy:"Сўнгги жавоблар аниқлиги",stat_streak_xp:"Кунлар серияси: {s} · Балл: {x}",stat_memory_dist:"Сўз бойлигининг хотирадаги тақсимоти",stat_mem_long:"✓ Ёдланган ва мустаҳкамланган (7–180 кун)",stat_mem_short:"🌱 Дастлабки мустаҳкамлаш (1–6 кун)",stat_mem_new:"📖 Дастур навбатидаги янги сўзлар",stat_history_title:"Такрорлаш тарихи",stat_history_empty:"Тарих биринчи Кунлик меъёр ёки Кун машқидан сўнг пайдо бўлади.",stat_col_word:"Сўз",stat_col_tr:"Таржима",stat_col_res:"Натижа",stat_col_stage:"Хотира босқичи",stat_col_date:"Сана ва вақт",stat_res_ok:"✓ Тўғри",stat_res_err:"✕ Хато",ex_check:"Текшириш",ex_accept:"Жавобни қабул қилиш",ex_next_q:"Кейинги савол →",ex_finish:"Текширувни якунлаш",ex_ok:"✓ Тўғри!",ex_wrong:"✕ Эътибор беринг:",ex_right_answer:"Тўғри жавоб",ex_tap_order:"Қуйидаги сўзларни тўғри тартибда босинг…",ex_reading_text:"Ўқиш матни",ex_play_text:"Матнни тинглаш",ex_play_audio:"Аудио ёзувни тинглаш",ex_kbd:"Экран араб клавиатураси",ex_space:"Бўш жой",ex_clear:"Тозалаш",ex_show_result:"Натижани кўрсатиш",ex_type_ar2ru:"Луғат: арабча → таржима",ex_type_ru2ar:"Луғат: таржима → арабча",ex_type_listen:"Тинглаб тушуниш",ex_type_build:"Гап тузиш",ex_type_fill:"Бўш жойни тўлдириш",ex_type_compose:"Вазиятга мос ибора тузиш",ex_type_match:"Жуфтликларни мослаш",ex_type_grammar:"Грамматика",ex_type_dlg_comp:"Диалогни тушуниш",ex_type_read_comp:"Матнни тушуниш",ex_type_translate:"Гап таржимаси",ex_type_writing:"Ёзма машқ",ex_type_pron:"Талаффуз ва нутқ",ex_final_badge:"⭐ Ёрдамсиз текширув",ex_scope_placement:"Кириш тести",ex_scope_chapter:"Боб имтиҳони",ex_scope_module:"Модул имтиҳони",ex_scope_level:"Даража якуний имтиҳони",ex_scope_custom:"Устоз имтиҳони",prof_mode_group:"Устоз билан гуруҳда",prof_mode_solo:"Мустақил таълим",prof_btn_settings:"Профил созламалари",prof_total_prog:"Дастур бўйича умумий натижа",prof_golden_lessons:"Олтин дарслар (90%+)",prof_vocab_title:"Сўз бойлиги",prof_vocab_sub:"Ёдланган · Мустаҳкамлашда",prof_exams_title:"Имтиҳонлар ва тестлар",prof_exams_sub:"Топширилган · Уринишлар",prof_activity_title:"Фаоллик ва тажриба",prof_activity_sub:"Жами: {x} XP · Бугун: +{t}",prof_opened_of:"Очилган",prof_history_title:"Машғулотлар тарихи",prof_history_empty:"Дарс, кунлик меъёр ёки имтиҳонни якунланг — машғулотларингиз тарихи шу ерда чиқади.",prof_params_title:"Таълим ва безак созламалари",prof_params_desc:"Ранг мавзуси, араб шрифти ўлчами, интерфейс тилини ўзгартиринг ёки даража тестини қайта топширинг.",prof_open_settings:"Созламаларни очиш",prof_check_level:"Даражани текшириш",les_vocab_practice_title:"Дарс сўзларини Машқда мустаҳкамлаш",les_vocab_practice_btn:"Дарс сўзларини машқ қилиш →",les_roots_nav:"🌿 Дарснинг араб ўзаклари:",les_in_practice:"✓ Машқда",les_gram_compare:"Тузилмаларни солиштириш",les_gram_examples:"Овозли мисоллар",les_final_title:"⭐ Дарснинг ёрдамсиз якуний текшируви",les_final_start:"Текширувни бошлаш",gate_open_after:"«{name}» якунлангандан кейин очилади (≥ 80%).",gate_pass_lesson:"«{name}» дарсининг якуний текширувини {pct}%+ га топширинг",gate_ch_lessons:"Дарслар",gate_ch_words:"Машқдаги сўзлар",gate_ch_exam:"Боб имтиҳони",gate_exam_open:"Очиқ",gate_exam_passed:"Топширилди",gate_need_more:"яна {n} та керак",gate_ch_exam_hint:"Боб имтиҳони дарслар ва 70% сўзлардан кейин очилади",gate_reach_ch:"Аввал «Таълим» бўлимида ушбу бобга етиб боринг.",gate_reach_mod:"Аввал «Таълим» бўлимида ушбу модулни очинг.",gate_complete_mods:"Якуний имтиҳонни очиш учун барча модулларни якунланг ({done}/{tot}).",gate_level_exam_badge:"Даража якуний босқичи",gate_level_exam_done:"✓ Даража якуний имтиҳони топширилди",gate_level_exam_open:"Якуний имтиҳон очиқ",ex_card_meta:"{q} тагача савол · {m} дақ. · Ўтиш бали {p}% (+40 XP).",ex_card_locked_btn:"Ўқиш давомида очилади",ex_card_start_btn:"Имтиҳонни бошлаш →",ex_card_retake_btn:"Қайта топшириш →",ex_passed_badge:"✓ Топширилди",ex_best_badge:"Энг яхши",ex_history_title:"📜 Имтиҳон уринишларингиз тарихи",ex_history_empty:"Сиз ҳали имтиҳон топширмагансиз. Кириш тести ёки биринчи боб имтиҳонидан бошланг.",ex_col_exam:"Имтиҳон",ex_col_try:"Уриниш",ex_col_res:"Натижа",ex_col_status:"Ҳолат",ex_col_date:"Сана",hw_group_title:"👨‍🏫 Устоз ўқув гуруҳи",hw_group_solo_desc:"Ҳозирча мустақил ўрганмоқдасиз. Агар устозингиз бўлса, 6 хонали гуруҳ кодини киритинг:",hw_group_code_ph:"ГУРУҲ КОДИ",hw_group_join:"Гуруҳга қўшилиш",ach_1_t:"Биринчи қадам",ach_1_s:"Дастурнинг биринчи дарси якунланди",ach_2_t:"Олтин стандарт",ach_2_s:"Дарс ёрдамсиз 90%+ га топширилди",ach_3_t:"Бардавомлик",ach_3_s:"Кетма-кет 3+ кунлик машғулот",ach_4_t:"Бой луғат",ach_4_s:"25+ арабча сўз мустаҳкамланди",ach_5_t:"Синовдан ўтилди",ach_5_s:"Назорат имтиҳони муваффақиятли топширилди",ach_6_t:"Модул ўзлаштирилди",ach_6_s:"Курснинг 12+ дарси якунланди",src_norm:"Кунлик сўз меъёри",src_training:"Кун машқи",src_lesson:"Дарс текшируви",src_skill:"Кўникма машқи",src_exam:"Имтиҳон топширилди",src_hw:"Уй вазифаси",srs_approx_min:"~{m} дақ/кун",auth_signed_out:"Сиз аккаунтдан чиқдингиз.",ex_loading:"Имтиҳонлар ва кириш тести юкланмоқда…",ex_abort:"← Имтиҳондан чиқиш",ex_pass_pct:"Ўтиш бали",ex_placement_badge:"Кириш диагностикаси",ex_placement_title:"Асосни билсангиз, бошидан бошламанг",ex_placement_desc:"Диагностик тестдан ўтинг (саломлашиш ва исм гапидан феъллар, изофа, إِنَّ / كَانَ юкламалари ва матн ўқишгача). Тизим даражангизни аниқлаб, дастурни сизга мослаб беради.",ex_placement_btn:"Даражамни аниқлаш",ex_placement_retake:"Диагностикани қайта топшириш",ex_filter_all:"Барча имтиҳонлар",ex_filter_chapter:"Бобдан кейин",ex_filter_module:"Модулдан кейин",ex_filter_level:"Даражадан кейин",ex_filter_custom:"Устоз имтиҳонлари",ex_start_now:"Имтиҳонни бошлаш →",ex_active_hint:"Имтиҳон давомида ёрдам ва тўғри жавоблар яширин бўлади. Тўлиқ натижа ва хатолар таҳлили барча саволларга ({n}) жавоб бергач очилади.",ex_preparing:"Имтиҳон билети тайёрланмоқда…",ex_no_questions:"Бу имтиҳонда ҳозирча эълон қилинган саволлар йўқ.",ex_start_err:"Имтиҳонни бошлаб бўлмади",ex_load_err:"Имтиҳонларни юклашда хатолик",ex_diag_result:"🎯 Кириш диагностикаси натижаси",ex_diag_rec_start:"Тавсия этилган бошланиш",ex_diag_of:"дан",ex_diag_apply:"✓ «{lv}» ни жорий даражам сифатида белгилаш",ex_diag_guest_apply:"✓ «{lv}» ни ҳозир қўллаш",ex_diag_signin:"Кириш ва аккаунтда сақлаш",ex_back_hub:"Имтиҳонлар рўйхатига",ex_diag_applied:"✓ Жорий ўқув даражангиз белгиланди",ex_diag_guest_applied:"✓ Ушбу қурилмада даража қўлланди",ex_passed_banner:"✓ Имтиҳон муваффақиятли топширилди! (чегара {pct}%)",ex_failed_banner:"✕ Имтиҳон ҳали топширилмади (камида {pct}% керак)",ex_attempt_saved:"{n}-уриниш сақланди",ex_passed_desc:"Табриклаймиз! Имтиҳонни илк бор муваффақиятли топширганда +40 XP берилади.",ex_failed_desc:"Қуйидаги хатолар таҳлилини кўриб чиқинг, дарс материалини такрорланг ва қайта топширинг.",ex_return_list:"← Имтиҳонларга қайтиш",ex_ready_badge:"Босқич назорати топширишга тайёр",ex_ready_desc:"Вақт лимити {min} дақ. · Ўтиш бали {pct}% — топширгач дастурнинг кейинги босқичи очилади.",ex_rec_badge:"Тавсия",ex_status_passed:"✓ Топширилди",ex_status_failed:"Топширилмади",ex_default_name:"Имтиҳон",les_gender_m:"м.ж.",les_gender_f:"а.ж.",les_quran_cite:"Қуръони Карим · {num}-сура «{name}», {ayah}-оят",les_hadith_cite:"Ҳадис · {col}{num} ({grade})",les_hadith_sahih:"саҳиҳ (ишончли)",les_passed_badge:"✓ Дарс ўтилди ({pct}%) · Кейинги босқич очилди",les_failed_badge:"Ҳали ўтилмади ({pct}%, камида {need}% керак)",les_passed_desc:"Ажойиб натижа! Энди дарс сўзларини Машқ бўлимида мустаҳкамланг (кейинги бобга ўтиш учун боб сўзларининг ≥ 70% керак) ёки модул дарсларига қайтинг.",les_failed_desc:"Қуйидаги хатолар таҳлилини кўриб чиқинг ва кейинги дарсни очиш учун текширувни {need}%+ натижа билан қайта топширинг.",les_practice_words_btn:"Дарс сўзларини мустаҳкамлаш →",les_back_module_btn:"← Модул дарсларига",ex_golden_badge:"⭐ Дарснинг олтин натижаси!",ex_check_done_badge:"Текширув якунланди",ex_practice_done_badge:"Машқ якунланди",ex_correct_of:"Тўғри жавоблар: {tot} тадан {ok} та.",ex_golden_hint:"Дарсни олтин натижа билан ёпиш учун ёрдамсиз 90% ва ундан юқори балл тўпланг.",ex_mistakes_title:"Йўл қўйилган хатолар таҳлили ({n})",ex_your_answer:"Сизнинг жавобингиз",ex_correct_answer:"Тўғри жавоб",home_staff_admin:"Администратор ва устоз иш қуроллари",home_staff_teacher:"Устоз иш қуроллари",home_staff_desc_admin:"Гуруҳларни бошқариш, вазифаларни текшириш, курс муҳаррири ва Аудиостудияга тезкор кириш.",home_staff_desc_teacher:"Гуруҳларни бошқариш ва вазифаларни текширишга тезкор кириш.",home_btn_teacher:"Устоз кабинети",home_btn_admin:"Бошқарув панели",prof_sign_out:"Чиқиш",prof_settings:"Созламалар",prof_achievements:"Ютуқлар",prof_rec:"Тавсия",prof_staff_badge:"Бошқарув ва ўқитиш",prof_staff_title_admin:"Администратор ва устоз панели",prof_staff_desc_admin:"Курслар, дарслар, исломий манбалар, таржималар, Аудиостудия, ўқувчилар ва эфирларни бошқариш.",prof_staff_desc_teacher:"Ўқув гуруҳларини бошқариш, уй вазифаларини текшириш, имтиҳонлар тайинлаш ва эфирлар ўтказиш.",alpha_empty:"Алифбо материаллари ҳали қўшилмаган.",alpha_form_isolated:"Алоҳида",alpha_form_initial:"Бошида",alpha_form_medial:"Ўртасида",alpha_form_final:"Охирида",alpha_connects_both:"✓ Ҳар икки томондан уланади",alpha_no_connect_left:"⊘ Чап томондан уланмайди",alpha_sound_prefix:"Талаффузи",alpha_positions_title:"Сўздаги 4 кўриниши (ёзиш учун босинг):",alpha_syllables_title:"Қисқа унлилар билан бўғинларни ўқиш (эшитиш учун босинг):",alpha_tracing_title:"✍️ Интерактив ҳуснихат (ўнгдан чапга ёзамиз ←)",alpha_tracing_hint:"«{g}» шаклини бармоқ, стилус ёки сичқонча билан чизиқ бўйлаб чизинг.",alpha_clear_sheet:"Вароқни тозалаш",alpha_rtl_arrow:"← ёзиш йўналиши ўнгдан чапга",alpha_harakat_title:"Уч қисқа унли (ҳаракатлар)"},tt:{nav_home:"Баш бит",nav_study:"Уку",nav_study_mobile:"Уку",nav_practice:"Күнекмә",nav_exams:"Имтиханнар",nav_exams_mobile:"Имтихан",nav_profile:"Профиль",nav_program:"Программа һәм дәресләр",nav_words:"Сүзләр һәм көнлек норма",nav_skills:"5 Күнекмә",nav_live_teacher:"Видеосыйныф",nav_live_student:"Эфир",nav_cabinet:"Шәхси кабинет",nav_teacher:"Укытучы",nav_admin:"Идарә",sign_in:"Керү",settings:"Көйләүләр",loading:"Йөкләнә…",role_student:"Укучы",role_teacher:"Укытучы",role_admin:"Администратор",notifications:"Хәбәрләр",auth_subtitle:"Гарәп телен эзлекле өйрәнү юлы — беренче диалоглардан алып беренчел чыганакларга кадәр",auth_pill_1:"Дәрәҗәләр һәм җанлы диалоглар",auth_pill_2:"Студия тавышы һәм Коръән",auth_pill_3:"Сүзлек, 5 күнекмә һәм имтиханнар",auth_choose_lang:"Уку теле",auth_title_signin:"Шәхси кабинетка керү",auth_title_signup:"Теркәлү",auth_title_forgot:"Серсүзне торгызу",auth_desc_signin:"Уку программасын, шәхси сүзлекне, күнекмәләрне һәм имтиханнарны ачу өчен керегез.",auth_desc_forgot:"Электрон почтагызны языгыз — яңа серсүз кую өчен сылтама җибәрербез.",auth_btn_google:"Google аша дәвам итү",auth_or_email:"яки почта аша",auth_label_name:"Исем һәм фамилия",auth_label_email:"Электрон почта",auth_label_pass:"Серсүз",auth_btn_signin:"Керү",auth_btn_signup:"Теркәлү",auth_btn_forgot:"Серсүзне яңарту сылтамасын җибәрү",auth_toggle_signup:"Аккаунт ачу",auth_toggle_signin:"Аккаунтым бар",auth_back_signin:"← Керүгә кайту",auth_forgot_link:"Серсүзне оныттыгызмы?",auth_privacy:"Хосусыйлык сәясәте",ob_title:"Ничек укырга җыенасыз?",ob_subtitle:"Уңайлы форматны сайлагыз — шәхси кабинетыгызны шундук көйләрбез.",ob_solo_title:"Мөстәкыйль уку",ob_solo_desc:"Ирекле график, көнлек сүз нормасы, дәресләрне эзлекле ачу, 5 күнекмә һәм имтиханнар.",ob_solo_cta:"Мөстәкыйль башлау",ob_group_title:"Укытучыдан төркем кодым бар",ob_group_desc:"Уку төркеменә кушылыгыз: өй эшләре, остаз тикшерүе, хәбәрләр һәм җанлы «Эфир».",ob_code_placeholder:"Төркем коды (мәсәлән: A1B2C3)",ob_code_submit:"Төркемгә кушылу",ob_footer_note:"Форматны теләсә кайсы вакытта «Профиль» бүлегендә үзгәртеп була.",ob_invite_detected:"Укытучыдан чакыру коды табылды — түбәндәге төймәгә басыгыз!",set_color:"Төс",set_mode:"Тема режимы",set_mode_auto:"Системадагыча",set_mode_light:"Якты",set_mode_dark:"Караңгы",set_lesson_font:"Дәрес тексты шрифты",set_ar_font:"Гарәп шрифты",set_text_scale:"Дәрестә текст зурлыгы",set_scale_normal:"Гадәти",set_scale_large:"Эрерәк",set_scale_xlarge:"Зур",set_lang_label:"Интерфейс һәм тәрҗемә теле",set_name:"Исем",set_name_placeholder:"Исемегез",set_save:"Саклау",set_group:"Төркем",set_solo:"Мөстәкыйль",set_study_group:"Уку төркеме",set_notif_on:"Кабызу",set_notif_off:"Сүндерү",set_notif_hint:"Укытучы хәбәрләре, яңа биремнәр һәм вакыт искәртүләре.",set_done:"Әзер",set_delete_account:"Аккаунтны бетерү",set_lang_changed:"Тел үзгәртелде",set_name_saved:"Исем сакланды!",set_c_indigo:"Индиго",set_c_emerald:"Зөбәрҗәт",set_c_sand:"Ком",set_c_sea:"Диңгез",set_c_garnet:"Анар",set_c_night:"Төн һәм алтын",set_f_normal:"Гадәти",set_f_book:"Китапча",set_f_acad:"Академик",set_f_calm:"Тыныч",set_f_default:"төп",set_notif_status_on:"Бу җайланмада кабызылган",set_notif_status_off:"Бу җайланмада сүндерелгән",set_notif_status_denied:"Браузер көйләүләрендә тыелган",set_notif_status_unsup:"Бу браузерда хупланмый",page_title:"Arabic Room — гарәп теле белем бирү платформасы",home_badge:"Arabic Room · Уку программасы",home_cur_level:"Хәзерге дәрәҗә",home_hero_title:"Әссәламү галәйкүм",home_hero_sub:"Һәр дәрес — гарәп телен аңлауга ышанычлы адым.",home_progress_level:"Хәзерге дәрәҗә нәтиҗәсе",home_lessons_of:"дәрестән",home_continue:"Укуны дәвам итү",home_goto_study:"Укуга күчү",home_daily_norm:"Көнлек норма",home_daily_norm_done:"Көнлек норма үтәлде",home_placement:"Дәрәҗәне билгеләү",home_cur_lesson:"Хәзерге дәрес",home_words_of_day:"Көн сүзләре һәм кабатлау",home_great_streak:"Шәп даимилек!",home_open_words_practice:"Сүзләр күнекмәсен ачу →",home_next_step:"Киләсе адым",home_continue_lesson:"Дәресне дәвам итү →",home_achievements:"Соңгы казанышлар",home_lessons_passed:"Үтелгән дәресләр",home_words_and_exams:"Сүзләр һәм имтиханнар",home_streak_and_xp:"Серия һәм тәҗрибә",home_live_badge:"Туры эфир",home_live_title:"Эфир һәм җанлы дәресләр",home_live_btn:"Эфирга күчү →",home_all_levels:"Барлык дәрәҗәләр →",home_open_module:"Модульне ачу →",home_locked:"Ябык",home_in_order:"Чират белән",home_completed:"Тәмамланган",home_passed_of:"Үтелде",home_upcoming_title:"Киләсе ачык дәресләр",home_upcoming_sub:"Хәзерге программагызның иң якын дәресеннән дәвам итегез",home_rec_daily_badge:"Көнлек ритм",home_rec_daily_title:"Көнлек норма: {n} яңа сүз һәм кабатлау",home_rec_daily_setup:"Көнлек сүз нормасын көйләгез",home_rec_daily_desc:"Даими интерваллы кабатлау гарәп сүзләрен һәм тамырларын хәтердә нык саклый.",home_rec_daily_cta:"Норманы үтәү →",home_rec_start_badge:"Уку башы",home_rec_start_title:"Дәрәҗәгезне 5 минутта төгәл билгеләгез",home_rec_start_desc:"Кереш диагностикасы уку һәм төп грамматиканы тикшереп, сезгә туры килгән дәрәҗәне сайларга ярдәм итә.",home_rec_start_cta:"Дәрәҗә тестын узу →",home_unit_words_day:"сүз/көн",home_unit_words:"сүз",home_unit_exams:"имт.",home_unit_days:"көн",home_unit_ch:"бүл.",home_unit_les:"дәр.",study_title:"Уку һәм уку программасы",study_sub:"Эзлекле уку: һәр киләсе дәрес, бүлек һәм модуль материал үзләштерелгән саен ачыла.",study_all_modules:"← Барлык модульләр",study_credited:"Үтәлде",study_objectives:"Модульнең уку максатлары",study_open_lessons:"Дәресләрне ачу →",study_chapter_done:"Бүлек тәмамланды",study_lesson_dialog:"Диалог",study_lesson_reading:"Текст",study_lesson_alphabet:"Язу",study_min:"мин",study_golden:"Алтын",study_passed:"Үтәлде",study_chapter_gate:"Бүлек чиге (киләсе бүлеккә күчү өчен):",study_practice_ch_words:"Бүлек сүзләрен ныгыту →",study_repeat_ch_words:"Бүлек сүзләрен кабатлау",study_take_ch_exam:"Бүлек имтиханын тапшыру →",study_retake_ch_exam:"Бүлек имтиханын яңадан тапшыру",study_module_exam_btn:"Модуль имтиханын тапшыру →",study_lessons_in_prog:"дәрес программада",study_module_word:"Модуль",les_back:"← Модуль дәресләренә",les_harakat_full:"Хәрәкәләр: барысы",les_harakat_endings:"Ахыргылары",les_harakat_plain:"Хәрәкәсез",les_tr_on:"Тәрҗемә: КАБЫЗ",les_tr_off:"Тәрҗемә: ЯШЕРЕН",les_tab_dialog:"📖 Диалог",les_tab_reading:"📜 Уку тексты",les_tab_dialog_text:"📖 Диалог һәм текст",les_tab_alphabet:"✍️ Хәрефләр һәм язу",les_tab_vocab:"🔤 Сүзлек",les_tab_grammar:"📐 Грамматика",les_tab_exercises:"🧩 Күнегүләр",les_tab_final:"⭐ Йомгаклау тикшерүе",les_main_course:"Төп курс",les_source_verified:"✓ Чыганак тикшерелгән · Әһле Сөннәт гакыйдәсе",les_reciter_husary:"🎙 Коръән укучы: шәех әл-Хөсари",les_listen:"Тыңлау",les_stop:"Туктату",les_play_all_dialog:"Бөтен диалогны тыңлау",les_play_all_text:"Бөтен текстны тыңлау",les_tr_paragraph:"Абзац белән",les_tr_sentences:"Җөмләләп",les_tr_divider:"✦ Текст тәрҗемәсе ✦",les_dialog_hint:"Аерым тыңлау өчен теләсә кайсы җөмләгә басыгыз яки эзлекле тыңлауны кабызыгыз.",les_reading_hint:"Гарәп текстын уңнан сулга китап бите кебек укыгыз: тыңлау өчен теләсә кайсы җөмләгә басыгыз.",prac_title:"Күнекмә һәм кабатлау",prac_sub:"Көнлек сүз нормасы, интерваллы кабатлау һәм ачык дәресләр буенча 5 күнекмә.",prac_sub_words:"Көнлек норма һәм сүзләр",prac_sub_skills:"5 күнекмә һәм биремнәр",prac_back_all:"← Барлык күнекмә юнәлешләре",prac_start_ex:"Күнегүләрне башлау →",skill_listening:"Тыңлап аңлау",skill_listening_desc:"Җанлы гарәп сөйләмен, диалогларны, текстларны һәм аудиодиктантларны тыңлап аңлау.",skill_speaking:"Сөйләү",skill_speaking_desc:"Авазлар әйтелеше (мәхрәҗ), диктор артыннан кабатлау һәм җөмлә төзү.",skill_reading:"Уку",skill_reading_desc:"Хәрефләрдән һәм хәрәкәләрдән алып диалог һәм китап текстларын аңлап укуга кадәр.",skill_writing:"Язу",skill_writing_desc:"Җөмлә җыю, гарәп теленә тәрҗемә итү һәм мөстәкыйль язма күнегү.",skill_grammar:"Грамматика һәм сүзлек",skill_grammar_desc:"Сүз байлыгы, гарәп тамырлары, килешләр, изафә һәм грамматик калыплар.",srs_dict_tab:"📖 Шәхси сүзлек",srs_stats_tab:"📊 Истә калдыру статистикасы",srs_how_many_words:"Көнгә ничә яңа сүз?",srs_pick_tier_sub:"Үзегезгә уңайлы темпны сайлагыз. Аны теләсә кайсы вакытта үзгәртеп була.",srs_cancel:"Кире кагу",srs_loading:"Сүзлек һәм кабатлау системасы йөкләнә…",srs_change_goal:"Дәрәҗәне үзгәртү",srs_tier_3:"Башлангыч",srs_tier_5:"Төп",srs_tier_7:"Югары",srs_tier_10:"Интенсив",srs_today_plan:"Бүген: {n} яңа сүз",srs_today_plan_rev:"Бүген: {n} яңа һәм {r} кабатлауга",srs_pass_steps_hint:"Көнлек норманы ябу һәм +50 балл алу өчен барлык адымнарны үтегез.",srs_step_intro:"Танышу",srs_step_speak:"Әйтелеш",srs_step_practice:"Күнекмә",srs_step_review:"Кабатлау",srs_step_final:"Йомгаклау тикшерүе",srs_start_norm:"Көнлек норманы башлау",srs_continue_norm:"Норманы дәвам итү →",srs_total_learned:"Барлыгы өйрәнелгән",srs_due_today:"бүген кабатлауга",srs_confirmed:"кабатлау белән ныгытылган",srs_waiting_review:"Кабатлауны көтә",srs_no_reviews:"Кабатлау юк, барысы да вакытында ✓",srs_norm_done_badge:"Бүгенге норма үтәлде",srs_extra_3:"Тагын 3 сүз",srs_train_badge:"Көн күнекмәсе",srs_train_done:"✓ Бүген үтәлде",srs_train_desc:"{n} сүз: яңа һәм авыррак бирелгән сүзләр. Күнекмә өчен +10 балл.",srs_train_btn:"Күнекмәне башлау",srs_train_again:"Тагын узу",srs_filter_all:"Барлык сүзләр",srs_filter_fav:"⭐ Сайланганнар",srs_filter_hard:"🔥 Авырлар",srs_filter_learning:"🌱 Өйрәнелә",srs_filter_learned:"✓ Өйрәнелгән",srs_drill_list:"🎯 Исемлекне кабатлау",srs_search_ph:"Тәрҗемә, гарәп сүзе, транскрипция яки тамыр буенча эзләү…",srs_empty_cat:"Бу бүлектә әлегә сүзләр юк.",srs_badge_new:"Яңа",srs_badge_learned:"✓ Өйрәнелгән",srs_badge_stage:"Этап",srs_badge_rev:"каб.",srs_badge_hard:"🔥 Авыр",srs_root:"Тамыр",srs_plural:"Күплек",quiz_listen_pick:"Сүзне тыңлагыз һәм тәрҗемәсен сайлагыз",quiz_pick_tr:"Сүзнең дөрес тәрҗемәсен сайлагыз",quiz_how_ar:"Гарәпчә ничек әйтелә?",quiz_rate_prompt:"Сүзне никадәр җиңел искә төшердегез? Киләсе кабатлау вакыты шуннан тора:",quiz_rate_hard:"Авыр",quiz_rate_ok:"Уртача",quiz_rate_easy:"Җиңел",quiz_next:"Алга →",quiz_saving:"Нәтиҗәләр саклана…",quiz_done:"тәмамланды!",quiz_correct_of:"Дөрес",quiz_accuracy:"төгәллек",quiz_new_word:"Яңа сүз",quiz_pron_word:"Әйтелеш: сүз",quiz_speak_hint:"Үрнәкне тыңлагыз һәм кычкырып 2 тапкыр кабатлагыз. Үзегезне тикшерү өчен тавышыгызны яздырыгыз.",quiz_rec_self:"🎙 Тавышны яздыру",quiz_rec_again:"🎙 Тагын яздыру",quiz_rec_stop:"■ Яздыруны туктату",quiz_know_already:"Бу сүзне беләм (кабатламаска)",quiz_to_speak:"Әйтелешкә →",quiz_to_practice:"Күнекмәгә →",quiz_session_words:"Сессия сүзләре",quiz_norm_done_title:"Бүгенге норма үтәлде!",quiz_extra_done_title:"Өстәмә сүзләр өйрәнелде!",stat_mastered:"Нык өйрәнелгән",stat_of_avail:"{n} ачык сүздән",stat_interval:"Интерваллы ныгытуда",stat_hard_fav:"Авыр: {h} · Сайланган: {f}",stat_accuracy:"Соңгы җаваплар төгәллеге",stat_streak_xp:"Көннәр сериясе: {s} · Балл: {x}",stat_memory_dist:"Сүз байлыгының хәтердә бүленеше",stat_mem_long:"✓ Өйрәнелгән һәм ныгытылган (7–180 көн)",stat_mem_short:"🌱 Башлангыч ныгыту (1–6 көн)",stat_mem_new:"📖 Программа чиратындагы яңа сүзләр",stat_history_title:"Кабатлау тарихы",stat_history_empty:"Тарих беренче Көнлек норма яки Көн күнекмәсеннән соң күренәчәк.",stat_col_word:"Сүз",stat_col_tr:"Тәрҗемә",stat_col_res:"Нәтиҗә",stat_col_stage:"Хәтер этабы",stat_col_date:"Вакыт һәм дата",stat_res_ok:"✓ Дөрес",stat_res_err:"✕ Хата",ex_check:"Тикшерү",ex_accept:"Җавапны кабул итү",ex_next_q:"Киләсе сорау →",ex_finish:"Тикшерүне тәмамлау",ex_ok:"✓ Дөрес!",ex_wrong:"✕ Игътибар итегез:",ex_right_answer:"Дөрес җавап",ex_tap_order:"Түбәндәге сүзләргә дөрес тәртиптә басыгыз…",ex_reading_text:"Уку тексты",ex_play_text:"Текстны тыңлау",ex_play_audio:"Язманы тыңлау",ex_kbd:"Экран гарәп клавиатурасы",ex_space:"Буш ара",ex_clear:"Чистарту",ex_show_result:"Нәтиҗәне күрсәтү",ex_type_ar2ru:"Сүзлек: гарәпчә → тәрҗемә",ex_type_ru2ar:"Сүзлек: тәрҗемә → гарәпчә",ex_type_listen:"Тыңлап аңлау",ex_type_build:"Җөмлә җыю",ex_type_fill:"Буш урынны тутыру",ex_type_compose:"Вазгыять буенча җөмлә төзү",ex_type_match:"Парларны туры китерү",ex_type_grammar:"Грамматика",ex_type_dlg_comp:"Диалогны аңлау",ex_type_read_comp:"Текстны аңлау",ex_type_translate:"Җөмләне тәрҗемә итү",ex_type_writing:"Язма күнегү",ex_type_pron:"Әйтелеш һәм сөйләм",ex_final_badge:"⭐ Ярдәмсез тикшерү",ex_scope_placement:"Кереш тесты",ex_scope_chapter:"Бүлек имтиханы",ex_scope_module:"Модуль имтиханы",ex_scope_level:"Дәрәҗә йомгаклау имтиханы",ex_scope_custom:"Укытучы имтиханы",prof_mode_group:"Укытучы белән төркемдә",prof_mode_solo:"Мөстәкыйль уку",prof_btn_settings:"Профиль көйләүләре",prof_total_prog:"Программа буенча гомуми нәтиҗә",prof_golden_lessons:"Алтын дәресләр (90%+)",prof_vocab_title:"Сүз байлыгы",prof_vocab_sub:"Өйрәнелгән · Ныгытуда",prof_exams_title:"Имтиханнар һәм тестлар",prof_exams_sub:"Уңышлы тапшырылган · Омтылышлар",prof_activity_title:"Активлык һәм тәҗрибә",prof_activity_sub:"Барлыгы: {x} XP · Бүген: +{t}",prof_opened_of:"Ачылган",prof_history_title:"Дәресләр тарихы",prof_history_empty:"Дәрес, көнлек норма яки имтиханны тәмамлагыз — шөгыльләр тарихы монда күренәчәк.",prof_params_title:"Уку һәм бизәлеш көйләүләре",prof_params_desc:"Төс темасын, гарәп шрифты зурлыгын, интерфейс телен үзгәртегез яки дәрәҗә тестын яңадан узыгыз.",prof_open_settings:"Көйләүләрне ачу",prof_check_level:"Дәрәҗәне тикшерү",les_vocab_practice_title:"Дәрес сүзләрен Күнекмәдә ныгыту",les_vocab_practice_btn:"Дәрес сүзләрен кабатлау →",les_roots_nav:"🌿 Дәреснең гарәп тамырлары:",les_in_practice:"✓ Күнекмәдә",les_gram_compare:"Төзелмәләрне чагыштыру",les_gram_examples:"Тавышлы мисаллар",les_final_title:"⭐ Дәреснең ярдәмсез йомгаклау тикшерүе",les_final_start:"Тикшерүне башлау",gate_open_after:"«{name}» тәмамланганнан соң ачыла (≥ 80%).",gate_pass_lesson:"«{name}» дәресенең йомгаклау тикшерүен {pct}%+ ка тапшырыгыз",gate_ch_lessons:"Дәресләр",gate_ch_words:"Күнекмәдәге сүзләр",gate_ch_exam:"Бүлек имтиханы",gate_exam_open:"Ачык",gate_exam_passed:"Тапшырылды",gate_need_more:"тагын {n} кирәк",gate_ch_exam_hint:"Бүлек имтиханы дәресләр һәм 70% сүздән соң ачыла",gate_reach_ch:"Башта «Уку» бүлегендә бу бүлеккә җитегез.",gate_reach_mod:"Башта «Уку» бүлегендә бу модульны ачыгыз.",gate_complete_mods:"Йомгаклау имтиханын ачу өчен барлык модульләрне тәмамлагыз ({done}/{tot}).",gate_level_exam_badge:"Дәрәҗәнең йомгаклау чиге",gate_level_exam_done:"✓ Дәрәҗә имтиханы тапшырылды",gate_level_exam_open:"Йомгаклау имтиханы ачык",ex_card_meta:"{q} биремгә кадәр · {m} мин. · Үтү балы {p}% (+40 XP).",ex_card_locked_btn:"Уку барышында ачылачак",ex_card_start_btn:"Имтиханны башлау →",ex_card_retake_btn:"Яңадан тапшыру →",ex_passed_badge:"✓ Тапшырылды",ex_best_badge:"Иң яхшы",ex_history_title:"📜 Имтихан омтылышлары тарихы",ex_history_empty:"Сез әле имтихан тапшырмадыгыз. Кереш тестыннан яки беренче бүлек имтиханыннан башлагыз.",ex_col_exam:"Имтихан",ex_col_try:"Омтылыш",ex_col_res:"Нәтиҗә",ex_col_status:"Статус",ex_col_date:"Дата",hw_group_title:"👨‍🏫 Укытучы төркеме",hw_group_solo_desc:"Хәзергә мөстәкыйль укыйсыз. Әгәр остазыгыз булса, 6 урынлы төркем кодын кертегез:",hw_group_code_ph:"ТӨРКЕМ КОДЫ",hw_group_join:"Төркемгә кушылу",ach_1_t:"Беренче адым",ach_1_s:"Программаның беренче дәресе тәмамланды",ach_2_t:"Алтын стандарт",ach_2_s:"Дәрес ярдәмсез 90%+ ка тапшырылды",ach_3_t:"Даимилек",ach_3_s:"Рәттән 3+ көн дәрес уку",ach_4_t:"Нык сүзлек",ach_4_s:"25+ гарәп сүзе ныгытылды",ach_5_t:"Сынау үтелде",ach_5_s:"Контроль имтихан уңышлы тапшырылды",ach_6_t:"Модуль үзләштерелде",ach_6_s:"Курсның 12+ дәресе үтелде",src_norm:"Көнлек сүз нормасы",src_training:"Көн күнекмәсе",src_lesson:"Дәрес тикшерүе",src_skill:"Күнекмә биреме",src_exam:"Имтихан тапшырылды",src_hw:"Өй эше",srs_approx_min:"~{m} мин/көн",auth_signed_out:"Сез аккаунттан чыктыгыз.",ex_loading:"Имтиханнар һәм кереш тесты йөкләнә…",ex_abort:"← Имтиханнан чыгу",ex_pass_pct:"Үтү балы",ex_placement_badge:"Кереш диагностикасы",ex_placement_title:"Нигезне белсәгез, иң баштан башламагыз",ex_placement_desc:"Диагностика тестын узыгыз (сәламләшү һәм исем җөмләсеннән алып фигыльләр, изафә, إِنَّ / كَانَ кисәкчәләре һәм текст укуга кадәр). Система дәрәҗәгезне билгеләп, программаны сезгә көйләп бирер.",ex_placement_btn:"Дәрәҗәмне билгеләү",ex_placement_retake:"Диагностиканы яңадан узу",ex_filter_all:"Барлык имтиханнар",ex_filter_chapter:"Бүлектән соң",ex_filter_module:"Модульдән соң",ex_filter_level:"Дәрәҗәдән соң",ex_filter_custom:"Укытучы имтиханнары",ex_start_now:"Имтиханны башлау →",ex_active_hint:"Имтихан вакытында ярдәм һәм дөрес җаваплар яшерен була. Тулы нәтиҗә һәм хаталарны тикшерү барлык сорауларга ({n}) җавап биргәч ачылачак.",ex_preparing:"Имтихан билеты әзерләнә…",ex_no_questions:"Бу имтиханда әлегә бастырылган сораулар юк.",ex_start_err:"Имтиханны башлап булмады",ex_load_err:"Имтиханнарны йөкләүдә хата",ex_diag_result:"🎯 Кереш диагностикасы нәтиҗәсе",ex_diag_rec_start:"Тәкъдим ителгән башлангыч",ex_diag_of:"дән",ex_diag_apply:"✓ «{lv}» дәрәҗәсен минем агымдагы дәрәҗәм итеп кую",ex_diag_guest_apply:"✓ «{lv}» дәрәҗәсен хәзер куллану",ex_diag_signin:"Керү һәм аккаунтта саклау",ex_back_hub:"Имтиханнар исемлегенә",ex_diag_applied:"✓ Сезнең агымдагы уку дәрәҗәгез билгеләнде",ex_diag_guest_applied:"✓ Бу җайланмада дәрәҗә кулланылды",ex_passed_banner:"✓ Имтихан уңышлы тапшырылды! (чик {pct}%)",ex_failed_banner:"✕ Имтихан әлегә тапшырылмады (кимендә {pct}% кирәк)",ex_attempt_saved:"{n} нче омтылыш сакланды",ex_passed_desc:"Котлыйбыз! Имтиханны беренче тапкыр уңышлы тапшырганда +40 тәҗрибә балы өстәлә.",ex_failed_desc:"Түбәндәге хаталарны карап чыгыгыз, дәрес материалын кабатлагыз һәм имтиханны яңадан тапшырып карагыз.",ex_return_list:"← Имтиханнарга кайту",ex_ready_badge:"Арадаш тикшерү тапшыруга әзер",ex_ready_desc:"Вакыт чиге {min} мин. · Үтү балы {pct}% — тапшыргач программаның киләсе этабы ачыла.",ex_rec_badge:"Тәкъдим",ex_status_passed:"✓ Тапшырылды",ex_status_failed:"Тапшырылмады",ex_default_name:"Имтихан",les_gender_m:"ир.з.",les_gender_f:"хат.з.",les_quran_cite:"Изге Коръән · {num} нче сүрә «{name}», {ayah} нче аять",les_hadith_cite:"Хәдис · {col}{num} ({grade})",les_hadith_sahih:"сахих (ышанычлы)",les_passed_badge:"✓ Дәрес кабул ителде ({pct}%) · Киләсе адым ачылды",les_failed_badge:"Әлегә үтелмәде ({pct}%, кимендә {need}% кирәк)",les_passed_desc:"Бик яхшы нәтиҗә! Хәзер дәрес сүзләрен Күнекмә бүлегендә ныгытыгыз (киләсе бүлеккә күчү өчен бүлек сүзләренең ≥ 70% кирәк) яки модуль дәресләренә кайтыгыз.",les_failed_desc:"Түбәндәге хаталарны карап чыгыгыз һәм киләсе дәресне ачу өчен тикшерүне {need}%+ нәтиҗә белән яңадан узыгыз.",les_practice_words_btn:"Дәрес сүзләрен ныгыту →",les_back_module_btn:"← Модуль дәресләренә",ex_golden_badge:"⭐ Дәреснең алтын нәтиҗәсе!",ex_check_done_badge:"Тикшерү тәмамланды",ex_practice_done_badge:"Күнекмә тәмамланды",ex_correct_of:"Дөрес җаваплар: {tot} дән {ok}.",ex_golden_hint:"Дәресне алтын нәтиҗәгә ябу өчен ярдәмсез 90% һәм аннан югарырак балл җыегыз.",ex_mistakes_title:"Җибәрелгән хаталарны тикшерү ({n})",ex_your_answer:"Сезнең җавабыгыз",ex_correct_answer:"Дөрес җавап",home_staff_admin:"Администратор һәм укытучы кораллары",home_staff_teacher:"Укытучы кораллары",home_staff_desc_admin:"Төркемнәр белән идарә итү, биремнәрне тикшерү, курс редакторы һәм Аудиостудиягә тиз керү.",home_staff_desc_teacher:"Төркемнәр белән идарә итү һәм биремнәрне тикшерүгә тиз керү.",home_btn_teacher:"Укытучы кабинеты",home_btn_admin:"Идарә итү",prof_sign_out:"Чыгу",prof_settings:"Көйләүләр",prof_achievements:"Казанышлар",prof_rec:"Киңәш",prof_staff_badge:"Идарә итү һәм укыту",prof_staff_title_admin:"Администратор һәм укытучы панеле",prof_staff_desc_admin:"Курслар, дәресләр, ислам чыганаклары, тәрҗемәләр, Аудиостудия, укучылар һәм эфирлар белән идарә итү.",prof_staff_desc_teacher:"Уку төркемнәре белән идарә итү, өй эшләрен тикшерү, имтиханнар билгеләү һәм эфирлар үткәрү.",alpha_empty:"Әлифба материаллары әле өстәлмәгән.",alpha_form_isolated:"Аерым",alpha_form_initial:"Башта",alpha_form_medial:"Уртада",alpha_form_final:"Ахырда",alpha_connects_both:"✓ Ике яктан да тоташа",alpha_no_connect_left:"⊘ Сул яктан тоташмый",alpha_sound_prefix:"Яңгырашы",alpha_positions_title:"Сүздәге 4 рәвеше (язу өчен басыгыз):",alpha_syllables_title:"Кыска сузыклар белән иҗекләрне уку (ишетү өчен басыгыз):",alpha_tracing_title:"✍️ Интерактив язу (уңнан сулга язабыз ←)",alpha_tracing_hint:"«{g}» рәвешен бармак, стилус яки тычкан белән юл буйлап йөртеп языгыз.",alpha_clear_sheet:"Битне чистарту",alpha_rtl_arrow:"← язу юнәлеше уңнан сулга",alpha_harakat_title:"Өч кыска сузык (хәрәкәләр)"},tg:{nav_home:"Асосӣ",nav_study:"Омӯзиш",nav_study_mobile:"Омӯзиш",nav_practice:"Машқ",nav_exams:"Имтиҳонҳо",nav_exams_mobile:"Имтиҳон",nav_profile:"Профил",nav_program:"Барнома ва дарсҳо",nav_words:"Калимаҳо ва меъёри рӯз",nav_skills:"5 Малака",nav_live_teacher:"Видеосинф",nav_live_student:"Эфир",nav_cabinet:"Утоқи шахсӣ",nav_teacher:"Омӯзгор",nav_admin:"Идоракунӣ",sign_in:"Воридшавӣ",settings:"Танзимот",loading:"Боргирӣ…",role_student:"Донишҷӯ",role_teacher:"Омӯзгор",role_admin:"Маъмур",notifications:"Огоҳиномаҳо",auth_subtitle:"Роҳи низомманди омӯзиши забони арабӣ — аз нахустин муколамаҳо то сарчашмаҳои аслӣ",auth_pill_1:"Сатҳҳо ва муколамаҳои зинда",auth_pill_2:"Садогузории студиявӣ ва Қуръон",auth_pill_3:"Луғат, 5 малака ва имтиҳонҳо",auth_choose_lang:"Забони омӯзиш",auth_title_signin:"Воридшавӣ ба утоқи шахсӣ",auth_title_signup:"Сабти ном",auth_title_forgot:"Барқароркунии рамз",auth_desc_signin:"Барои кушодани барномаи таълимӣ, луғати шахсӣ, машқҳо ва имтиҳонҳо ворид шавед.",auth_desc_forgot:"Почтаи электронии худро ворид кунед — мо пайванди ивази рамзро мефиристем.",auth_btn_google:"Идома додан бо Google",auth_or_email:"ё тавассути почта",auth_label_name:"Ном ва насаб",auth_label_email:"Почтаи электронӣ",auth_label_pass:"Рамзи убур",auth_btn_signin:"Ворид шудан",auth_btn_signup:"Сабти ном кардан",auth_btn_forgot:"Фиристодани пайванди барқароркунӣ",auth_toggle_signup:"Сохтани аккаунт",auth_toggle_signin:"Аллакай аккаунт дорам",auth_back_signin:"← Бозгашт ба воридшавӣ",auth_forgot_link:"Рамзро фаромӯш кардед?",auth_privacy:"Сиёсати махфият",ob_title:"Чӣ гуна омӯхтан мехоҳед?",ob_subtitle:"Формати мувофиқро интихоб кунед — мо утоқи шахсии шуморо мувофиқан танзим мекунем.",ob_solo_title:"Омӯзиши мустақилона",ob_solo_desc:"Ҷадвали озод, меъёри рӯзонаи калимаҳо, кушодани марҳилавии дарсҳо, 5 малака ва имтиҳонҳо.",ob_solo_cta:"Мустақилона оғоз кардан",ob_group_title:"Аз устоз рамзи гурӯҳ дорам",ob_group_desc:"Ба гурӯҳи таълимӣ пайваст шавед: вазифаҳои хонагӣ, санҷиши устоз, огоҳиномаҳо ва «Эфир»-и зинда.",ob_code_placeholder:"Рамзи гурӯҳ (масалан: A1B2C3)",ob_code_submit:"Пайваст шудан ба гурӯҳ",ob_footer_note:"Форматро ҳар вақт дар бахши «Профил» иваз кардан мумкин аст.",ob_invite_detected:"Рамзи даъвати устоз ёфт шуд — тугмаи зерро пахш кунед!",set_color:"Ранг",set_mode:"Реҷаи мавзӯъ",set_mode_auto:"Мисли система",set_mode_light:"Равшан",set_mode_dark:"Торик",set_lesson_font:"Ҳуруфи матни дарсҳо",set_ar_font:"Ҳуруфи арабӣ",set_text_scale:"Андозаи матни дарсҳо",set_scale_normal:"Муқаррарӣ",set_scale_large:"Калонтар",set_scale_xlarge:"Калон",set_lang_label:"Забони интерфейс ва тарҷумаҳо",set_name:"Ном",set_name_placeholder:"Номи шумо",set_save:"Захира кардан",set_group:"Гурӯҳ",set_solo:"Мустақилона",set_study_group:"Гурӯҳи таълимӣ",set_notif_on:"Фаъол кардан",set_notif_off:"Хомӯш кардан",set_notif_hint:"Паёмҳои омӯзгор, вазифаҳои нав ва ёдоварии муҳлат.",set_done:"Тайёр",set_delete_account:"Нест кардани аккаунт",set_lang_changed:"Забон иваз карда шуд",set_name_saved:"Ном захира шуд!",set_c_indigo:"Индиго",set_c_emerald:"Зумуррад",set_c_sand:"Рег",set_c_sea:"Баҳр",set_c_garnet:"Анор",set_c_night:"Шаб ва тилло",set_f_normal:"Муқаррарӣ",set_f_book:"Китобӣ",set_f_acad:"Академӣ",set_f_calm:"Ором",set_f_default:"пешфарз",set_notif_status_on:"Дар ин дастгоҳ фаъол аст",set_notif_status_off:"Дар ин дастгоҳ хомӯш аст",set_notif_status_denied:"Дар танзимоти браузер манъ шудааст",set_notif_status_unsup:"Дар ин браузер дастгирӣ намешавад",page_title:"Arabic Room — платформаи таълимии забони арабӣ",home_badge:"Arabic Room · Барномаи таълимӣ",home_cur_level:"Сатҳи ҷорӣ",home_hero_title:"Ассалому алайкум",home_hero_sub:"Ҳар як дарс — қадами устувор ба сӯи фаҳмиши забони арабӣ.",home_progress_level:"Пешрафти сатҳи ҷорӣ",home_lessons_of:"аз",home_continue:"Идома додани омӯзиш",home_goto_study:"Гузаштан ба омӯзиш",home_daily_norm:"Меъёри рӯз",home_daily_norm_done:"Меъёри рӯз иҷро шуд",home_placement:"Муайян кардани сатҳ",home_cur_lesson:"Дарси ҷорӣ",home_words_of_day:"Калимаҳои рӯз ва такрор",home_great_streak:"Мунтазамии олӣ!",home_open_words_practice:"Кушодани машқи калимаҳо →",home_next_step:"Қадами навбатӣ",home_continue_lesson:"Идомаи дарс →",home_achievements:"Дастовардҳои охирин",home_lessons_passed:"Дарсҳои гузашта",home_words_and_exams:"Калимаҳо ва имтиҳонҳо",home_streak_and_xp:"Силсила ва таҷриба",home_live_badge:"Эфири мустақим",home_live_title:"Эфир ва дарсҳои зинда",home_live_btn:"Гузаштан ба Эфир →",home_all_levels:"Ҳамаи сатҳҳо →",home_open_module:"Кушодани модул →",home_locked:"Пӯшида",home_in_order:"Бо навбат",home_completed:"Анҷом ёфт",home_passed_of:"Гузашта",home_upcoming_title:"Дарсҳои дастраси навбатӣ",home_upcoming_sub:"Аз наздиктарин дарси барномаи ҷории худ идома диҳед",home_rec_daily_badge:"Ритми рӯзона",home_rec_daily_title:"Меъёри рӯз: {n} калимаи нав ва такрор",home_rec_daily_setup:"Меъёри рӯзонаи калимаҳоро танзим кунед",home_rec_daily_desc:"Такрори мунтазами фосилавӣ луғат ва решаҳои арабиро дар хотираи фаъол нигоҳ медорад.",home_rec_daily_cta:"Иҷрои меъёр →",home_rec_start_badge:"Оғози омӯзиш",home_rec_start_title:"Сатҳи дақиқи худро дар 5 дақиқа муайян кунед",home_rec_start_desc:"Санҷиши воридшавӣ хониш ва грамматикаи асосиро месанҷад, то аз сатҳи мувофиқ оғоз намоед.",home_rec_start_cta:"Гузаштани санҷиш →",home_unit_words_day:"калима/рӯз",home_unit_words:"кал.",home_unit_exams:"имт.",home_unit_days:"рӯз",home_unit_ch:"боб",home_unit_les:"дарс",study_title:"Омӯзиш ва барномаи таълимӣ",study_sub:"Омӯзиши марҳилавӣ: ҳар дарс, боб ва модули навбатӣ пас аз азхудкунии мавод кушода мешавад.",study_all_modules:"← Ҳамаи модулҳо",study_credited:"Қабул шуд",study_objectives:"Ҳадафҳои таълимии модул",study_open_lessons:"Кушодани дарсҳо →",study_chapter_done:"Боб анҷом ёфт",study_lesson_dialog:"Муколама",study_lesson_reading:"Матн",study_lesson_alphabet:"Хат",study_min:"дақ",study_golden:"Тиллоӣ",study_passed:"Қабул шуд",study_chapter_gate:"Марҳилаи боб (барои гузаштан ба боби навбатӣ):",study_practice_ch_words:"Мустаҳкам кардани калимаҳои боб →",study_repeat_ch_words:"Такрори калимаҳои боб",study_take_ch_exam:"Супоридани имтиҳони боб →",study_retake_ch_exam:"Бозсупории имтиҳони боб",study_module_exam_btn:"Супоридани имтиҳони модул →",study_lessons_in_prog:"дарс дар барнома",study_module_word:"Модул",les_back:"← Ба дарсҳои модул",les_harakat_full:"Ҳаракатҳо: ҳама",les_harakat_endings:"Анҷомаҳо",les_harakat_plain:"Бе ҳаракат",les_tr_on:"Тарҷума: ФАЪОЛ",les_tr_off:"Тарҷума: ПИНҲОН",les_tab_dialog:"📖 Муколама",les_tab_reading:"📜 Матни хониш",les_tab_dialog_text:"📖 Муколама ва матн",les_tab_alphabet:"✍️ Ҳарфҳо ва хат",les_tab_vocab:"🔤 Луғат",les_tab_grammar:"📐 Грамматика",les_tab_exercises:"🧩 Машқҳо",les_tab_final:"⭐ Санҷиши ниҳоӣ",les_main_course:"Курси асосӣ",les_source_verified:"✓ Сарчашма санҷида шуд · Ақидаи Аҳли Суннат",les_reciter_husary:"🎙 Қорӣ: шайх ал-Ҳусарӣ",les_listen:"Шунидан",les_stop:"Истодан",les_play_all_dialog:"Шунидани тамоми муколама",les_play_all_text:"Шунидани тамоми матн",les_tr_paragraph:"Ба шакли банд",les_tr_sentences:"Ҷумла ба ҷумла",les_tr_divider:"✦ Тарҷумаи матн ✦",les_dialog_hint:"Барои шунидани алоҳида ба ҳар ҷумла пахш кунед ё шунидани пайдарпайро фаъол намоед.",les_reading_hint:"Матни арабиро аз рост ба чап мисли саҳифаи китоб хонед: барои шунидан ба ҳар ҷумла пахш кунед.",prac_title:"Машқ ва такрор",prac_sub:"Меъёри рӯзонаи калимаҳо, такрори фосилавӣ ва машқи 5 малака аз рӯи дарсҳои кушодаи шумо.",prac_sub_words:"Меъёри рӯз ва калимаҳо",prac_sub_skills:"5 малака ва машқҳо",prac_back_all:"← Ҳамаи самтҳои машқ",prac_start_ex:"Оғози машқҳо →",skill_listening:"Шунидан",skill_listening_desc:"Дарки нутқи зиндаи арабӣ, муколамаҳо, матнҳо ва диктантҳои садоӣ.",skill_speaking:"Гуфтор",skill_speaking_desc:"Талаффузи овозҳо (махраҷ), такрор пас аз гӯянда ва сохтани ибораҳо.",skill_reading:"Хониш",skill_reading_desc:"Аз ҳарфҳо ва ҳаракатҳо то фаҳмиши пурраи муколамаҳо ва матнҳои китобӣ.",skill_writing:"Навиштор",skill_writing_desc:"Сохтани ҷумлаҳо, тарҷума ба забони арабӣ ва машқи мустақилонаи хаттӣ.",skill_grammar:"Грамматика ва луғат",skill_grammar_desc:"Мустаҳкам кардани луғат, решаҳои арабӣ, падежҳо, изофа ва қолабҳои грамматикӣ.",srs_dict_tab:"📖 Луғати шахсӣ",srs_stats_tab:"📊 Омори ёдгирӣ ва таърих",srs_how_many_words:"Рӯзе чанд калимаи нав?",srs_pick_tier_sub:"Суръати бароҳатро интихоб кунед. Онро ҳар вақт иваз кардан мумкин аст.",srs_cancel:"Бекор кардан",srs_loading:"Боргирии луғат ва низоми такрор…",srs_change_goal:"Ивази сатҳ",srs_tier_3:"Ибтидоӣ",srs_tier_5:"Асосӣ",srs_tier_7:"Пешрафта",srs_tier_10:"Бошиддат",srs_today_plan:"Имрӯз: {n} калимаи нав",srs_today_plan_rev:"Имрӯз: {n} нав ва {r} барои такрор",srs_pass_steps_hint:"Барои иҷрои меъёри рӯз ва гирифтани +50 хол ҳамаи марҳилаҳоро гузаред.",srs_step_intro:"Шиносоӣ",srs_step_speak:"Талаффуз",srs_step_practice:"Машқ",srs_step_review:"Такрор",srs_step_final:"Санҷиши ниҳоӣ",srs_start_norm:"Оғози меъёри рӯз",srs_continue_norm:"Идомаи меъёр →",srs_total_learned:"Ҳамагӣ ёд гирифта",srs_due_today:"барои такрор имрӯз",srs_confirmed:"бо такрор мустаҳкам шуд",srs_waiting_review:"Интизори такрор",srs_no_reviews:"Такрор нест, ҳамааш сари вақт ✓",srs_norm_done_badge:"Меъёри имрӯз иҷро шуд",srs_extra_3:"Боз 3 калима",srs_train_badge:"Машқи рӯз",srs_train_done:"✓ Имрӯз иҷро шуд",srs_train_desc:"{n} калима: калимаҳои нав ва душвор. Барои машқ +10 хол.",srs_train_btn:"Оғози машқ",srs_train_again:"Боз гузаштан",srs_filter_all:"Ҳамаи калимаҳо",srs_filter_fav:"⭐ Интихобшуда",srs_filter_hard:"🔥 Душвор",srs_filter_learning:"🌱 Дар омӯзиш",srs_filter_learned:"✓ Ёд гирифта",srs_drill_list:"🎯 Машқи рӯйхат",srs_search_ph:"Ҷустуҷӯ аз рӯи тарҷума, калимаи арабӣ, талаффуз ё реша…",srs_empty_cat:"Дар ин бахш ҳоло калима нест.",srs_badge_new:"Нав",srs_badge_learned:"✓ Ёд гирифта",srs_badge_stage:"Марҳила",srs_badge_rev:"такр.",srs_badge_hard:"🔥 Душвор",srs_root:"Реша",srs_plural:"Ҷамъ",quiz_listen_pick:"Калимаро гӯш кунед ва тарҷумаашро интихоб намоед",quiz_pick_tr:"Тарҷумаи дурусти калимаро интихоб кунед",quiz_how_ar:"Ба арабӣ чӣ гуна гуфта мешавад?",quiz_rate_prompt:"Калимаро чӣ қадар осон ба ёд овардед? Фосилаи такрори навбатӣ аз ин вобаста аст:",quiz_rate_hard:"Душвор",quiz_rate_ok:"Миёна",quiz_rate_easy:"Осон",quiz_next:"Баъдӣ →",quiz_saving:"Натиҷаҳо захира мешаванд…",quiz_done:"анҷом ёфт!",quiz_correct_of:"Дуруст",quiz_accuracy:"дақиқӣ",quiz_new_word:"Калимаи нав",quiz_pron_word:"Талаффуз: калима",quiz_speak_hint:"Намунаро гӯш кунед ва бо овози баланд 2 бор такрор кунед. Барои худсанҷӣ овозатонро сабт намоед.",quiz_rec_self:"🎙 Сабти овоз",quiz_rec_again:"🎙 Боз сабт кардан",quiz_rec_stop:"■ Қатъи сабт",quiz_know_already:"Ин калимаро медонам (такрор нашавад)",quiz_to_speak:"Ба талаффуз →",quiz_to_practice:"Ба машқ →",quiz_session_words:"Калимаҳои ҷаласа",quiz_norm_done_title:"Меъёри имрӯз иҷро шуд!",quiz_extra_done_title:"Калимаҳои иловагӣ омӯхта шуданд!",stat_mastered:"Устувор ёд гирифта",stat_of_avail:"аз {n} калимаи дастрас",stat_interval:"Дар такрори фосилавӣ",stat_hard_fav:"Душвор: {h} · Интихобшуда: {f}",stat_accuracy:"Дақиқии посухҳои охирин",stat_streak_xp:"Силсилаи рӯзҳо: {s} · Хол: {x}",stat_memory_dist:"Тақсимоти захираи луғавӣ дар хотира",stat_mem_long:"✓ Ёд гирифта ва мустаҳкам шуд (7–180 рӯз)",stat_mem_short:"🌱 Мустаҳкамкунии аввалия (1–6 рӯз)",stat_mem_new:"📖 Калимаҳои нав дар навбати барнома",stat_history_title:"Таърихи такрорҳо",stat_history_empty:"Таърих пас аз иҷрои аввалин Меъёри рӯз ё Машқи рӯз пайдо мешавад.",stat_col_word:"Калима",stat_col_tr:"Тарҷума",stat_col_res:"Натиҷа",stat_col_stage:"Марҳилаи хотира",stat_col_date:"Сана ва вақт",stat_res_ok:"✓ Дуруст",stat_res_err:"✕ Хато",ex_check:"Санҷидан",ex_accept:"Қабули посух",ex_next_q:"Саволи навбатӣ →",ex_finish:"Анҷоми санҷиш",ex_ok:"✓ Дуруст!",ex_wrong:"✕ Таваҷҷуҳ кунед:",ex_right_answer:"Посухи дуруст",ex_tap_order:"Ба калимаҳои зер бо тартиби дуруст пахш кунед…",ex_reading_text:"Матни хониш",ex_play_text:"Шунидани матн",ex_play_audio:"Шунидани сабт",ex_kbd:"Клавиатураи арабии экран",ex_space:"Фосила",ex_clear:"Пок кардан",ex_show_result:"Намоиши натиҷа",ex_type_ar2ru:"Луғат: арабӣ → тарҷума",ex_type_ru2ar:"Луғат: тарҷума → арабӣ",ex_type_listen:"Шунидан",ex_type_build:"Сохтани ҷумла",ex_type_fill:"Пур кардани ҷои холӣ",ex_type_compose:"Сохтани ибора мувофиқи вазъият",ex_type_match:"Мувофиқатдиҳӣ",ex_type_grammar:"Грамматика",ex_type_dlg_comp:"Фаҳмиши муколама",ex_type_read_comp:"Фаҳмиши матн",ex_type_translate:"Тарҷумаи ҷумла",ex_type_writing:"Машқи хаттӣ",ex_type_pron:"Талаффуз ва гуфтор",ex_final_badge:"⭐ Санҷиши бе кӯмак",ex_scope_placement:"Санҷиши воридшавӣ",ex_scope_chapter:"Имтиҳони боб",ex_scope_module:"Имтиҳони модул",ex_scope_level:"Имтиҳони ниҳоии сатҳ",ex_scope_custom:"Имтиҳони омӯзгор",prof_mode_group:"Дар гурӯҳ бо омӯзгор",prof_mode_solo:"Омӯзиши мустақилона",prof_btn_settings:"Танзимоти профил",prof_total_prog:"Пешрафти умумӣ дар барнома",prof_golden_lessons:"Дарсҳои тиллоӣ (90%+)",prof_vocab_title:"Захираи луғавӣ",prof_vocab_sub:"Ёд гирифта · Дар такрор",prof_exams_title:"Имтиҳонҳо ва тестҳо",prof_exams_sub:"Бомуваффақият · Кӯшишҳо",prof_activity_title:"Фаъолият ва таҷриба",prof_activity_sub:"Ҳамагӣ: {x} XP · Имрӯз: +{t}",prof_opened_of:"Кушода",prof_history_title:"Таърихи машғулиятҳо",prof_history_empty:"Дарс, меъёри рӯз ё имтиҳонро анҷом диҳед — таърихи машғулиятҳо инҷо пайдо мешавад.",prof_params_title:"Танзимоти омӯзиш ва намуд",prof_params_desc:"Ранги мавзӯъ, андозаи ҳуруфи арабӣ, забони интерфейс ва санҷиши сатҳро тағйир диҳед.",prof_open_settings:"Кушодани танзимот",prof_check_level:"Санҷидани сатҳ",les_vocab_practice_title:"Мустаҳкамкунии калимаҳои дарс дар Машқ",les_vocab_practice_btn:"Машқи калимаҳои дарс →",les_roots_nav:"🌿 Решаҳои арабии дарс:",les_in_practice:"✓ Дар машқ",les_gram_compare:"Муқоисаи сохторҳо",les_gram_examples:"Мисолҳои садодор",les_final_title:"⭐ Санҷиши ниҳоии дарс бе кӯмак",les_final_start:"Оғози санҷиш",gate_open_after:"Пас аз анҷоми «{name}» кушода мешавад (≥ 80%).",gate_pass_lesson:"Санҷиши ниҳоии дарси «{name}»-ро ба {pct}%+ супоред",gate_ch_lessons:"Дарсҳо",gate_ch_words:"Калимаҳо дар Машқ",gate_ch_exam:"Имтиҳони боб",gate_exam_open:"Кушода",gate_exam_passed:"Супорида шуд",gate_need_more:"боз {n} лозим",gate_ch_exam_hint:"Имтиҳони боб пас аз дарсҳо ва 70% калима кушода мешавад",gate_reach_ch:"Аввал дар бахши «Омӯзиш» ба ин боб расед.",gate_reach_mod:"Аввал дар бахши «Омӯзиш» ин модулро кушоед.",gate_complete_mods:"Барои кушодани имтиҳони ниҳоӣ ҳамаи модулҳоро анҷом диҳед ({done}/{tot}).",gate_level_exam_badge:"Марҳилаи ниҳоии сатҳ",gate_level_exam_done:"✓ Имтиҳони ниҳоии сатҳ супорида шуд",gate_level_exam_open:"Имтиҳони ниҳоӣ кушода аст",ex_card_meta:"То {q} савол · {m} дақ. · Холи гузариш {p}% (+40 XP).",ex_card_locked_btn:"Дар рафти омӯзиш кушода мешавад",ex_card_start_btn:"Оғози имтиҳон →",ex_card_retake_btn:"Боз супоридан →",ex_passed_badge:"✓ Супорида шуд",ex_best_badge:"Беҳтарин",ex_history_title:"📜 Таърихи кӯшишҳои имтиҳонӣ",ex_history_empty:"Шумо ҳанӯз имтиҳон насупоридаед. Аз санҷиши воридшавӣ ё имтиҳони боби аввал оғоз кунед.",ex_col_exam:"Имтиҳон",ex_col_try:"Кӯшиш",ex_col_res:"Натиҷа",ex_col_status:"Ҳолат",ex_col_date:"Сана",hw_group_title:"👨‍🏫 Гурӯҳи таълимии устоз",hw_group_solo_desc:"Ҳоло мустақилона меомӯзед. Агар устоз дошта бошед, рамзи 6-рақамаи гурӯҳро ворид кунед:",hw_group_code_ph:"РАМЗИ ГУРӮҲ",hw_group_join:"Пайваст шудан ба гурӯҳ",ach_1_t:"Қадами аввал",ach_1_s:"Дарси аввали барнома анҷом ёфт",ach_2_t:"Стандарти тиллоӣ",ach_2_s:"Дарс бе кӯмак ба 90%+ супорида шуд",ach_3_t:"Мунтазамӣ",ach_3_s:"Силсилаи омӯзиш аз 3 рӯз пайдарпай",ach_4_t:"Луғати устувор",ach_4_s:"25+ калимаи арабӣ мустаҳкам шуд",ach_5_t:"Санҷиш гузашт",ach_5_s:"Имтиҳони назоратӣ бомуваффақият супорида шуд",ach_6_t:"Модул аз худ шуд",ach_6_s:"12+ дарси курс гузашта шуд",src_norm:"Меъёри рӯзонаи калимаҳо",src_training:"Машқи рӯз",src_lesson:"Санҷиши дарс",src_skill:"Машқи малака",src_exam:"Имтиҳон супорида шуд",src_hw:"Вазифаи хонагӣ",srs_approx_min:"~{m} дақ/рӯз",auth_signed_out:"Шумо аз аккаунт баромадед.",ex_loading:"Боргирии имтиҳонҳо ва санҷиши воридшавӣ…",ex_abort:"← Хуруҷ аз имтиҳон",ex_pass_pct:"Холи гузариш",ex_placement_badge:"Санҷиши воридшавӣ",ex_placement_title:"Агар асосро донед, аз сифр оғоз накунед",ex_placement_desc:"Аз санҷиши ташхисӣ гузаред (аз салом ва ҷумлаи исмӣ то феълҳо, изофа, ҳиссачаҳои إِنَّ / كَانَ ва хониши матн). Низом сатҳи шуморо муайян карда, барномаро барои шумо танзим мекунад.",ex_placement_btn:"Муайян кардани сатҳам",ex_placement_retake:"Такроран гузаштани санҷиш",ex_filter_all:"Ҳамаи имтиҳонҳо",ex_filter_chapter:"Пас аз боб",ex_filter_module:"Пас аз модул",ex_filter_level:"Пас аз сатҳ",ex_filter_custom:"Имтиҳонҳои омӯзгор",ex_start_now:"Оғози имтиҳон →",ex_active_hint:"Ҳангоми имтиҳон ишораҳо ва ҷавобҳои дуруст пинҳон мемонанд. Натиҷаи пурра ва таҳлили хатоҳо пас аз ҷавоб ба ҳамаи саволҳо ({n}) кушода мешавад.",ex_preparing:"Омодасозии билети имтиҳон…",ex_no_questions:"Дар ин имтиҳон ҳоло саволҳои нашршуда нестанд.",ex_start_err:"Оғози имтиҳон имконнопазир шуд",ex_load_err:"Хатогии боргирии имтиҳонҳо",ex_diag_result:"🎯 Натиҷаи санҷиши воридшавӣ",ex_diag_rec_start:"Оғози тавсияшуда",ex_diag_of:"аз",ex_diag_apply:"✓ «{lv}»-ро ҳамчун сатҳи ҷории ман гузоштан",ex_diag_guest_apply:"✓ «{lv}»-ро ҳозир татбиқ кардан",ex_diag_signin:"Ворид шудан ва дар аккаунт нигоҳ доштан",ex_back_hub:"Ба рӯйхати имтиҳонҳо",ex_diag_applied:"✓ Сатҳи ҷории таҳсили шумо муқаррар шуд",ex_diag_guest_applied:"✓ Дар ин дастгоҳ сатҳ татбиқ шуд",ex_passed_banner:"✓ Имтиҳон бомуваффақият супорида шуд! (меъёр {pct}%)",ex_failed_banner:"✕ Имтиҳон ҳоло супорида нашуд (ҳадди ақал {pct}% лозим)",ex_attempt_saved:"Кӯшиши № {n} сабт шуд",ex_passed_desc:"Табрик! Ҳангоми бори аввал супоридани имтиҳон +40 холи таҷриба дода мешавад.",ex_failed_desc:"Таҳлили хатоҳои зерро бинед, маводи дарсро такрор кунед ва дубора имтиҳон супоред.",ex_return_list:"← Бозгашт ба имтиҳонҳо",ex_ready_badge:"Санҷиши марҳилавӣ барои супоридан омода аст",ex_ready_desc:"Маҳдудияти вақт {min} дақ. · Холи гузариш {pct}% — пас аз супоридан марҳилаи навбатии барнома кушода мешавад.",ex_rec_badge:"Тавсия",ex_status_passed:"✓ Супорида шуд",ex_status_failed:"Супорида нашуд",ex_default_name:"Имтиҳон",les_gender_m:"ҷ.м.",les_gender_f:"ҷ.з.",les_quran_cite:"Қуръони Карим · Сураи {num} «{name}», ояти {ayah}",les_hadith_cite:"Ҳадис · {col}{num} ({grade})",les_hadith_sahih:"саҳеҳ (мӯътамад)",les_passed_badge:"✓ Дарс қабул шуд ({pct}%) · Қадами навбатӣ кушода шуд",les_failed_badge:"Ҳоло қабул нашуд ({pct}%, ҳадди ақал {need}% лозим)",les_passed_desc:"Кори олӣ! Акнун калимаҳои дарсро дар бахши Машқ мустаҳкам кунед (барои гузаштан ба боби нав ≥ 70% калимаҳои боб лозим аст) ё ба рӯйхати дарсҳои модул баргардед.",les_failed_desc:"Таҳлили хатоҳои зерро бинед ва барои кушодани дарси навбатӣ санҷишро бо натиҷаи {need}%+ дубора супоред.",les_practice_words_btn:"Мустаҳкам кардани калимаҳо →",les_back_module_btn:"← Ба дарсҳои модул",ex_golden_badge:"⭐ Натиҷаи тиллоии дарс!",ex_check_done_badge:"Санҷиш анҷом ёфт",ex_practice_done_badge:"Машқ анҷом ёфт",ex_correct_of:"Ҷавобҳои дуруст: {ok} аз {tot}.",ex_golden_hint:"Барои бо натиҷаи тиллоӣ бастани дарс бе ишора 90% ва бештар ба даст оред.",ex_mistakes_title:"Таҳлили хатоҳои роҳдодашуда ({n})",ex_your_answer:"Ҷавоби шумо",ex_correct_answer:"Дуруст",home_staff_admin:"Абзорҳои мудир ва омӯзгор",home_staff_teacher:"Абзорҳои омӯзгор",home_staff_desc_admin:"Дастрасии зуд ба идораи гурӯҳҳо, санҷиши вазифаҳо, муҳаррири курс ва Аудиостудия.",home_staff_desc_teacher:"Дастрасии зуд ба идораи гурӯҳҳо ва санҷиши вазифаҳо.",home_btn_teacher:"Кабинети омӯзгор",home_btn_admin:"Мудирият",prof_sign_out:"Баромадан",prof_settings:"Танзимот",prof_achievements:"Дастовардҳо",prof_rec:"Тавсия",prof_staff_badge:"Идоракунӣ ва таълим",prof_staff_title_admin:"Панели мудир ва омӯзгор",prof_staff_desc_admin:"Идораи курсҳо, дарсҳо, сарчашмаҳои исломӣ, тарҷумаҳо, Аудиостудия, шогирдон ва эфирҳо.",prof_staff_desc_teacher:"Идораи гурӯҳҳои таълимӣ, санҷиши вазифаҳои хонагӣ, таъини имтиҳонҳо ва баргузории эфирҳо.",alpha_empty:"Маводи алифбо ҳанӯз илова нашудааст.",alpha_form_isolated:"Алоҳида",alpha_form_initial:"Дар аввал",alpha_form_medial:"Дар миёна",alpha_form_final:"Дар охир",alpha_connects_both:"✓ Аз ҳар ду тараф пайваст мешавад",alpha_no_connect_left:"⊘ Аз тарафи чап пайваст намешавад",alpha_sound_prefix:"Талаффуз",alpha_positions_title:"4 шакли ҳарф дар калима (барои машқи хат пахш кунед):",alpha_syllables_title:"Хондани ҳиҷоҳо бо садонокҳои кӯтоҳ (барои шунидан пахш кунед):",alpha_tracing_title:"✍️ Машқи хатти интерактивӣ (аз рост ба чап менависем ←)",alpha_tracing_hint:"Шакли «{g}»-ро бо ангушт, қалам ё муш дар болои хат кашед.",alpha_clear_sheet:"Тоза кардани саҳифа",alpha_rtl_arrow:"← самти навиштан аз рост ба чап",alpha_harakat_title:"Се садоноки кӯтоҳ (ҳаракатҳо)"}};function I(s,e){const t=lt.some(a=>a.code===s)?s:"ru";return Br[t][e]||Br.ru[e]}/*! Capacitor: https://capacitorjs.com/ - MIT License */var It;(function(s){s.Unimplemented="UNIMPLEMENTED",s.Unavailable="UNAVAILABLE"})(It||(It={}));class sa extends Error{constructor(e,t,a){super(e),this.message=e,this.code=t,this.data=a}}const pd=s=>{var e,t;return s?.androidBridge?"android":!((t=(e=s?.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},_d=s=>{const e=s.CapacitorCustomPlatform||null,t=s.Capacitor||{},a=t.Plugins=t.Plugins||{},r=()=>e!==null?e.name:pd(s),i=()=>r()!=="web",n=d=>{const _=u.get(d);return!!(_?.platforms.has(r())||o(d))},o=d=>{var _;return(_=t.PluginHeaders)===null||_===void 0?void 0:_.find(p=>p.name===d)},c=d=>s.console.error(d),u=new Map,h=(d,_={})=>{const p=u.get(d);if(p)return console.warn(`Capacitor plugin "${d}" already registered. Cannot register plugins twice.`),p.proxy;const m=r(),f=o(d);let b;const v=async()=>(!b&&m in _?b=typeof _[m]=="function"?b=await _[m]():b=_[m]:e!==null&&!b&&"web"in _&&(b=typeof _.web=="function"?b=await _.web():b=_.web),b),w=(j,C)=>{var O,Z;if(f){const P=f?.methods.find(x=>C===x.name);if(P)return P.rtype==="promise"?x=>t.nativePromise(d,C.toString(),x):(x,U)=>t.nativeCallback(d,C.toString(),x,U);if(j)return(O=j[C])===null||O===void 0?void 0:O.bind(j)}else{if(j)return(Z=j[C])===null||Z===void 0?void 0:Z.bind(j);throw new sa(`"${d}" plugin is not implemented on ${m}`,It.Unimplemented)}},y=j=>{let C;const O=(...Z)=>{const P=v().then(x=>{const U=w(x,j);if(U){const E=U(...Z);return C=E?.remove,E}else throw new sa(`"${d}.${j}()" is not implemented on ${m}`,It.Unimplemented)});return j==="addListener"&&(P.remove=async()=>C()),P};return O.toString=()=>`${j.toString()}() { [capacitor code] }`,Object.defineProperty(O,"name",{value:j,writable:!1,configurable:!1}),O},S=y("addListener"),T=y("removeListener"),A=(j,C)=>{const O=S({eventName:j},C).then(x=>x),Z=async()=>{const x=await O;await T({eventName:j,callbackId:x})},P=new Promise(x=>O.then(()=>x({remove:Z})));return P.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await Z()},P},R=new Proxy({},{get(j,C){switch(C){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return f?A:S;case"removeListener":return T;default:return y(C)}}});return a[d]=R,u.set(d,{name:d,proxy:R,platforms:new Set([...Object.keys(_),...f?[m]:[]])}),R};return t.convertFileSrc||(t.convertFileSrc=d=>d),t.getPlatform=r,t.handleError=c,t.isNativePlatform=i,t.isPluginAvailable=n,t.registerPlugin=h,t.Exception=sa,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},md=s=>s.Capacitor=_d(s),as=md(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),dt=as.registerPlugin;class za{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let a=!1;this.listeners[e]||(this.listeners[e]=[],a=!0),this.listeners[e].push(t);const i=this.windowListeners[e];i&&!i.registered&&this.addWindowListener(i),a&&this.sendRetainedArgumentsForEvent(e);const n=async()=>this.removeListener(e,t);return Promise.resolve({remove:n})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,a){const r=this.listeners[e];if(!r){if(a){let i=this.retainedEventArguments[e];i||(i=[]),i.push(t),this.retainedEventArguments[e]=i}return}r.forEach(i=>i(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:a=>{this.notifyListeners(t,a)}}}unimplemented(e="not implemented"){return new as.Exception(e,It.Unimplemented)}unavailable(e="not available"){return new as.Exception(e,It.Unavailable)}async removeListener(e,t){const a=this.listeners[e];if(!a)return;const r=a.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(a=>{this.notifyListeners(e,a)}))}}const Fr=s=>encodeURIComponent(s).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),Hr=s=>s.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class fd extends za{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(a=>{if(a.length<=0)return;let[r,i]=a.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");r=Hr(r).trim(),i=Hr(i).trim(),t[r]=i}),t}async setCookie(e){try{const t=Fr(e.key),a=Fr(e.value),r=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",i=(e.path||"/").replace("path=",""),n=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${a||""}${r}; path=${i}; ${n};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}dt("CapacitorCookies",{web:()=>new fd});const gd=async s=>new Promise((e,t)=>{const a=new FileReader;a.onload=()=>{const r=a.result;e(r.indexOf(",")>=0?r.split(",")[1]:r)},a.onerror=r=>t(r),a.readAsDataURL(s)}),vd=(s={})=>{const e=Object.keys(s);return Object.keys(s).map(r=>r.toLocaleLowerCase()).reduce((r,i,n)=>(r[i]=s[e[n]],r),{})},bd=(s,e=!0)=>s?Object.entries(s).reduce((a,r)=>{const[i,n]=r;let o,c;return Array.isArray(n)?(c="",n.forEach(u=>{o=e?encodeURIComponent(u):u,c+=`${i}=${o}&`}),c.slice(0,-1)):(o=e?encodeURIComponent(n):n,c=`${i}=${o}`),`${a}&${c}`},"").substr(1):null,yd=(s,e={})=>{const t=Object.assign({method:s.method||"GET",headers:s.headers},e),r=vd(s.headers)["content-type"]||"";if(typeof s.data=="string")t.body=s.data;else if(r.includes("application/x-www-form-urlencoded")){const i=new URLSearchParams;for(const[n,o]of Object.entries(s.data||{}))i.set(n,o);t.body=i.toString()}else if(r.includes("multipart/form-data")||s.data instanceof FormData){const i=new FormData;if(s.data instanceof FormData)s.data.forEach((o,c)=>{i.append(c,o)});else for(const o of Object.keys(s.data))i.append(o,s.data[o]);t.body=i;const n=new Headers(t.headers);n.delete("content-type"),t.headers=n}else(r.includes("application/json")||typeof s.data=="object")&&(t.body=JSON.stringify(s.data));return t};class wd extends za{async request(e){const t=yd(e,e.webFetchExtra),a=bd(e.params,e.shouldEncodeUrlParams),r=a?`${e.url}?${a}`:e.url,i=await fetch(r,t),n=i.headers.get("content-type")||"";let{responseType:o="text"}=i.ok?e:{};n.includes("application/json")&&(o="json");let c,u;switch(o){case"arraybuffer":case"blob":u=await i.blob(),c=await gd(u);break;case"json":c=await i.json();break;case"document":case"text":default:c=await i.text()}const h={};return i.headers.forEach((d,_)=>{h[_]=d}),{data:c,headers:h,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}dt("CapacitorHttp",{web:()=>new wd});var Wr;(function(s){s.Dark="DARK",s.Light="LIGHT",s.Default="DEFAULT"})(Wr||(Wr={}));var Kr;(function(s){s.StatusBar="StatusBar",s.NavigationBar="NavigationBar"})(Kr||(Kr={}));class kd extends za{async setStyle(){this.unavailable("not available for web")}async getStyle(){throw this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}dt("SystemBars",{web:()=>new kd});const xd="modulepreload",$d=function(s,e){return new URL(s,e).href},Vr={},on=function(e,t,a){let r=Promise.resolve();if(t&&t.length>0){let n=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(_=>({status:"fulfilled",value:_}),_=>({status:"rejected",reason:_}))))};const o=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),u=c?.nonce||c?.getAttribute("nonce");r=n(t.map(h=>{if(h=$d(h,a),h in Vr)return;Vr[h]=!0;const d=h.endsWith(".css"),_=d?'[rel="stylesheet"]':"";if(!!a)for(let f=o.length-1;f>=0;f--){const b=o[f];if(b.href===h&&(!d||b.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${_}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":xd,d||(m.as="script"),m.crossOrigin="",m.href=h,u&&m.setAttribute("nonce",u),document.head.appendChild(m),d)return new Promise((f,b)=>{m.addEventListener("load",f),m.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${h}`)))})}))}function i(n){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=n,window.dispatchEvent(o),!o.defaultPrevented)throw n}return r.then(n=>{for(const o of n||[])o.status==="rejected"&&i(o.reason);return e().catch(i)})},Sd=dt("App",{web:()=>on(()=>import("./web-BvtXTmlI.js"),[],import.meta.url).then(s=>new s.AppWeb)}),ln=dt("Browser",{web:()=>on(()=>import("./web-Dn52lCZz.js"),[],import.meta.url).then(s=>new s.BrowserWeb)}),Ge=dt("PushNotifications",{});var wa;(function(s){s.Dark="DARK",s.Light="LIGHT",s.Default="DEFAULT"})(wa||(wa={}));var Gr;(function(s){s.None="NONE",s.Slide="SLIDE",s.Fade="FADE"})(Gr||(Gr={}));const Ed=dt("StatusBar"),Td="ru.darulmaarif.arabicroom",cn=`${Td}://auth-callback`;function je(){return as.isNativePlatform()}function dn(){const s=as.getPlatform();return s==="ios"||s==="android"?s:"web"}let Jr=!1,Yr=null;async function Qr(s){const e=s==="google"?{prompt:"select_account"}:void 0;if(!je()){const r=`${window.location.origin}${window.location.pathname}`,{error:i}=await k.auth.signInWithOAuth({provider:s,options:{redirectTo:r,queryParams:e}});return{error:i?i.message:null}}const{data:t,error:a}=await k.auth.signInWithOAuth({provider:s,options:{redirectTo:cn,skipBrowserRedirect:!0,queryParams:e}});return a||!t?.url?{error:a?.message||"Не удалось получить ссылку авторизации"}:(await ln.open({url:t.url,presentationStyle:"popover"}),{error:null})}function Ad(s){!je()||Jr||(Jr=!0,Ed.setStyle({style:wa.Dark}).catch(()=>{}),Ge.addListener("pushNotificationActionPerformed",e=>{Ge.removeAllDeliveredNotifications().catch(()=>{});const t=e?.notification?.data??{},a=typeof t.target=="string"?t.target.trim().toLowerCase():"",i=new Set(["live","exams","homework","study","practice","profile","notifications"]).has(a)?a:"notifications",n=Number(t.lesson_id??t.lessonId??0),o=typeof t.exam_id=="string"?t.exam_id:typeof t.examId=="string"?t.examId:"";s.onPushTapped?.({target:i,lessonId:Number.isFinite(n)&&n>0?n:void 0,examId:o||void 0})}).catch(()=>{}),Sd.addListener("appUrlOpen",async({url:e})=>{if(e){if(e.startsWith(cn)){await ln.close().catch(()=>{});try{const t=new URL(e),a=t.searchParams.get("code");if(a){await k.auth.exchangeCodeForSession(a),s.onOAuthCompleted();return}const r=new URLSearchParams(t.hash.replace(/^#/,"")),i=r.get("access_token"),n=r.get("refresh_token");i&&n&&(await k.auth.setSession({access_token:i,refresh_token:n}),s.onOAuthCompleted())}catch(t){console.warn("Deep link OAuth error:",t)}return}try{const t=new URL(e),a=(t.searchParams.get("invite")||t.searchParams.get("code")||"").trim().toUpperCase();a&&a.length>=4&&s.onInviteCodeReceived&&s.onInviteCodeReceived(a)}catch{}}}).catch(()=>{}))}let Xr=!1,ka=null,xa=null;async function Ld(){Xr||!je()||(Xr=!0,await Ge.addListener("registration",async s=>{const e=dn();if(e==="web"||!s?.value||!ka)return;xa=s.value;const{error:t}=await k.from("device_tokens").upsert({user_id:ka,platform:e,token:s.value,updated_at:new Date().toISOString()},{onConflict:"token"});t&&console.warn("device_tokens upsert error:",t.message)}),await Ge.addListener("registrationError",s=>{console.warn("Push registration skipped/error:",s)}))}async function un(){if(!je())return"denied";try{const s=await Ge.checkPermissions();return s.receive==="granted"?"granted":s.receive==="denied"?"denied":"prompt"}catch{return"denied"}}async function hn(s,e=!1){if(!je()||!s)return"denied";if(ka=s,!e&&Yr===s)return un();Yr=s;try{let t=await Ge.checkPermissions();return(t.receive==="prompt"||t.receive==="prompt-with-rationale")&&(t=await Ge.requestPermissions()),t.receive!=="granted"?t.receive==="denied"?"denied":"prompt":(await Ld(),await Ge.register(),"granted")}catch(t){return console.warn("PushNotifications init skipped:",t),"denied"}}async function Rd(s){if(!(!je()||!s))try{xa&&await k.from("device_tokens").delete().eq("user_id",s).eq("token",xa)}catch{}}function l(s){return String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]||e)}function qd(s){return l(s).replace(/\\n/g,`
`).split(/\n{2,}/).map(e=>`<p>${e.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br/>")}</p>`).join("")}function Ua(s){const e=document.documentElement.lang||"ru",t={ru:{noun:"сущ.",verb:"глагол",adj:"прил.",pronoun:"мест.",preposition:"предлог",particle:"частица",numeral:"числ.",phrase:"выражение",letter:"буква"},uz:{noun:"ot",verb:"feʼl",adj:"sifat",pronoun:"olmosh",preposition:"koʻmakchi",particle:"yuklama",numeral:"son",phrase:"ibora",letter:"harf"},"uz-Cyrl":{noun:"от",verb:"феъл",adj:"сифат",pronoun:"олмош",preposition:"кўмакчи",particle:"юклама",numeral:"сон",phrase:"ибора",letter:"ҳарф"},tt:{noun:"исем",verb:"фигыль",adj:"сыйфат",pronoun:"алмашлык",preposition:"бәйлек",particle:"кисәкчә",numeral:"сан",phrase:"гыйбарә",letter:"хәреф"},tg:{noun:"исм",verb:"феъл",adj:"сифат",pronoun:"ҷонишин",preposition:"пешоянд",particle:"ҳиссача",numeral:"шумора",phrase:"ибора",letter:"ҳарф"}},a=t[e]||t.ru;return s?a[s]||s:""}const Zr='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',ei='<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',pe='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',Id='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',aa=[{id:"indigo",label:"Индиго",c1:"#3530b8",c2:"#ebb63f"},{id:"emerald",label:"Изумруд",c1:"#0f7a5e",c2:"#e8b84a"},{id:"sand",label:"Песок",c1:"#a8461f",c2:"#f2c14e"},{id:"sea",label:"Синева",c1:"#1868b7",c2:"#ffbf2e"},{id:"garnet",label:"Гранат",c1:"#962b50",c2:"#f0b84a"},{id:"night",label:"Ночь и золото",c1:"#1f2433",c2:"#e3b94a"}],ra=[{id:"auto",label:"Как в системе"},{id:"light",label:"Светлая"},{id:"dark",label:"Тёмная"}],fs=[{id:"manrope",title:"Обычный",sub:"Manrope · по умолчанию",cssFont:"'Manrope', system-ui, sans-serif"},{id:"literata",title:"Книжный",sub:"Literata",cssFont:"'Literata', Georgia, serif"},{id:"ptserif",title:"Академический",sub:"PT Serif",cssFont:"'PT Serif', Georgia, serif"},{id:"golos",title:"Спокойный",sub:"Golos Text",cssFont:"'Golos Text', system-ui, sans-serif"}],gs=[{id:"amiri",label:"Amiri",cssFont:"'Amiri', 'Noto Naskh Arabic', serif"},{id:"scheherazade",label:"Scheherazade",cssFont:"'Scheherazade New', 'Amiri', serif"},{id:"notonaskh",label:"Noto Naskh",cssFont:"'Noto Naskh Arabic', 'Amiri', serif"}],ti=[{id:"normal",label:"Обычный"},{id:"large",label:"Крупнее"},{id:"xlarge",label:"Большой"}],si="arabic_room_prefs_v1";class Cd{prefs=this.loadLocal();mediaWatcherBound=!1;loadLocal(){const t={lang:"ru",color:"emerald",mode:localStorage.getItem("ar_theme")==="light"?"light":"dark",uiFont:"manrope",arFont:"notonaskh",textScale:"normal",notificationsOn:!1};try{const a=localStorage.getItem(si);if(!a)return t;const r=JSON.parse(a);return{lang:lt.some(i=>i.code===r.lang)?r.lang:t.lang,color:aa.some(i=>i.id===r.color)?r.color:t.color,mode:ra.some(i=>i.id===r.mode)?r.mode:t.mode,uiFont:fs.some(i=>i.id===r.uiFont)?r.uiFont:t.uiFont,arFont:gs.some(i=>i.id===r.arFont)?r.arFont:t.arFont,textScale:ti.some(i=>i.id===r.textScale)?r.textScale:t.textScale,notificationsOn:!!r.notificationsOn}}catch{return t}}saveLocal(){try{localStorage.setItem(si,JSON.stringify(this.prefs))}catch{}}init(){this.applyToDocument(),!this.mediaWatcherBound&&typeof window.matchMedia=="function"&&(this.mediaWatcherBound=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>this.applyToDocument()))}syncFromProfile(e){if(!e)return;let t=!1;e.lang&&lt.some(a=>a.code===e.lang)&&e.lang!==this.prefs.lang&&(this.prefs.lang=e.lang,t=!0),e.theme&&aa.some(a=>a.id===e.theme)&&e.theme!==this.prefs.color&&(this.prefs.color=e.theme,t=!0),e.theme_mode&&ra.some(a=>a.id===e.theme_mode)&&e.theme_mode!==this.prefs.mode&&(this.prefs.mode=e.theme_mode,t=!0),t&&(this.saveLocal(),this.applyToDocument())}applyToDocument(){const e=document.documentElement,t=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches,a=this.prefs.mode==="dark"||this.prefs.mode==="auto"&&t;e.lang=this.prefs.lang,document.title=I(this.prefs.lang,"page_title"),e.setAttribute("data-palette",this.prefs.color),a?e.setAttribute("data-theme","dark"):e.removeAttribute("data-theme");const r=document.querySelector('meta[name="theme-color"]');r&&(r.content=a?"#0c1413":"#0f6e56");const i=fs.find(c=>c.id===this.prefs.uiFont)?.cssFont||fs[0].cssFont,n=gs.find(c=>c.id===this.prefs.arFont)?.cssFont||gs[2].cssFont,o=this.prefs.textScale==="xlarge"?"1.24":this.prefs.textScale==="large"?"1.12":"1";e.style.setProperty("--font-lesson",i),e.style.setProperty("--font-ar",n),e.style.setProperty("--lesson-scale",o),requestAnimationFrame(()=>{if(!document.body)return;const c=getComputedStyle(document.body).backgroundColor,u=document.querySelector('meta[name="theme-color"]');u&&c&&(u.content=c)})}async persistThemeToProfile(e){e&&await k.from("profiles").update({lang:this.prefs.lang,theme:this.prefs.color,theme_mode:this.prefs.mode}).eq("id",e)}async openModal(e){this.closeModal();let t=e.profile?.study_mode==="group"?"Учебная группа":"Самостоятельно";if(e.userId){const{data:h}=await k.from("group_members").select("groups(name)").eq("student_id",e.userId).limit(1),d=h?.[0]?.groups?.name;d?t=d:e.profile?.role==="admin"?t="Администратор":e.profile?.role==="teacher"&&(t="Преподаватель")}const a=document.createElement("div");a.className="settings-backdrop",a.id="arabic-room-settings-overlay";let r=e.profile?.full_name||"",i="",n="prompt";const o=()=>{const h=this.prefs.lang;return je()?n==="denied"?I(h,"set_notif_status_denied"):n==="granted"&&this.prefs.notificationsOn?I(h,"set_notif_status_on"):I(h,"set_notif_status_off"):"Notification"in window?Notification.permission==="denied"?I(h,"set_notif_status_denied"):Notification.permission==="granted"&&this.prefs.notificationsOn?I(h,"set_notif_status_on"):I(h,"set_notif_status_off"):I(h,"set_notif_status_unsup")},c=()=>{const h=this.prefs.lang,d=y=>I(h,y),_=je()?n==="granted"&&this.prefs.notificationsOn:"Notification"in window&&Notification.permission==="granted"&&this.prefs.notificationsOn,p=y=>d(y==="indigo"?"set_c_indigo":y==="emerald"?"set_c_emerald":y==="sand"?"set_c_sand":y==="sea"?"set_c_sea":y==="garnet"?"set_c_garnet":"set_c_night"),m=y=>d(y==="manrope"?"set_f_normal":y==="literata"?"set_f_book":y==="ptserif"?"set_f_acad":"set_f_calm"),f=y=>y.id==="manrope"?`Manrope · ${d("set_f_default")}`:y.sub,b=y=>d(y==="auto"?"set_mode_auto":y==="light"?"set_mode_light":"set_mode_dark"),v=y=>d(y==="normal"?"set_scale_normal":y==="large"?"set_scale_large":"set_scale_xlarge");a.innerHTML=`
        <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="${l(d("settings"))}">
          <h2 class="settings-title">${l(d("settings"))}</h2>

          <div class="settings-section-label">${l(d("set_color"))}</div>
          <div class="settings-color-grid">
            ${aa.map(y=>`
              <button
                type="button"
                class="settings-color-card ${this.prefs.color===y.id?"active":""}"
                data-set-color="${y.id}"
                aria-pressed="${this.prefs.color===y.id}"
              >
                <i class="settings-swatch" style="background:linear-gradient(135deg, ${y.c1} 0 52%, ${y.c2} 52% 100%)"></i>
                <span>${l(p(y.id))}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">${l(d("set_mode"))}</div>
          <div class="settings-pills">
            ${ra.map(y=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.mode===y.id?"active":""}"
                data-set-mode="${y.id}"
              >${l(b(y.id))}</button>
            `).join("")}
          </div>

          <div class="settings-section-label">${l(d("set_lesson_font"))}</div>
          <div class="settings-font-grid">
            ${fs.map(y=>`
              <button
                type="button"
                class="settings-font-card ${this.prefs.uiFont===y.id?"active":""}"
                style="font-family:${y.cssFont}"
                data-set-uifont="${y.id}"
              >
                <b>${l(m(y.id))}</b>
                <span class="small muted">${l(f(y))}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">${l(d("set_ar_font"))}</div>
          <div class="settings-pills">
            ${gs.map(y=>`
              <button
                type="button"
                class="settings-pill ar-font-pill ${this.prefs.arFont===y.id?"active":""}"
                data-set-arfont="${y.id}"
              >
                <span class="ar" style="font-family:${y.cssFont};font-size:21px;line-height:1.2">الْحُسْنَى</span>
                <span>${l(y.label)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">${l(d("set_text_scale"))}</div>
          <div class="settings-pills">
            ${ti.map(y=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.textScale===y.id?"active":""}"
                data-set-scale="${y.id}"
              >${l(v(y.id))}</button>
            `).join("")}
          </div>

          <div class="settings-section-label">${l(d("set_lang_label"))}</div>
          <div class="settings-pills">
            ${lt.map(y=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.lang===y.code?"active":""}"
                data-set-lang="${y.code}"
                title="${l(y.label)}"
              >${l(y.native)}</button>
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
      `,a.querySelectorAll("[data-set-color]").forEach(y=>{y.addEventListener("click",()=>{this.prefs.color=y.dataset.setColor,this.saveLocal(),this.applyToDocument(),this.persistThemeToProfile(e.userId),c()})}),a.querySelectorAll("[data-set-mode]").forEach(y=>{y.addEventListener("click",()=>{this.prefs.mode=y.dataset.setMode,this.saveLocal(),this.applyToDocument(),this.persistThemeToProfile(e.userId),c()})}),a.querySelectorAll("[data-set-uifont]").forEach(y=>{y.addEventListener("click",()=>{this.prefs.uiFont=y.dataset.setUifont,this.saveLocal(),this.applyToDocument(),c()})}),a.querySelectorAll("[data-set-arfont]").forEach(y=>{y.addEventListener("click",()=>{this.prefs.arFont=y.dataset.setArfont,this.saveLocal(),this.applyToDocument(),c()})}),a.querySelectorAll("[data-set-scale]").forEach(y=>{y.addEventListener("click",()=>{this.prefs.textScale=y.dataset.setScale,this.saveLocal(),this.applyToDocument(),c()})}),a.querySelectorAll("[data-set-lang]").forEach(y=>{y.addEventListener("click",async()=>{const S=y.dataset.setLang;!S||S===this.prefs.lang||(this.prefs.lang=S,this.saveLocal(),this.applyToDocument(),await this.persistThemeToProfile(e.userId),i=`✓ ${I(S,"set_lang_changed")} (${lt.find(T=>T.code===S)?.native||S}).`,c(),e.onLanguageChanged&&await e.onLanguageChanged(S))})});const w=a.querySelector("#settings-name-input");w?.addEventListener("input",()=>{r=w.value}),a.querySelector("#settings-save-name")?.addEventListener("click",async()=>{if(!e.userId)return;const y=r.trim();if(y.length<2){i="Введите имя длиной не менее 2 символов.",c();return}const{error:S}=await k.from("profiles").update({full_name:y}).eq("id",e.userId);S?i=`Ошибка сохранения имени: ${S.message}`:(i=`✓ ${I(this.prefs.lang,"set_name_saved")}`,e.onProfileNameUpdated(y)),c()}),a.querySelector("#settings-toggle-notif")?.addEventListener("click",async()=>{if(je()){if(this.prefs.notificationsOn&&n==="granted"){this.prefs.notificationsOn=!1,this.saveLocal(),e.userId&&await Rd(e.userId),i=I(this.prefs.lang,"set_notif_status_off"),c();return}if(!e.userId){c();return}n=await hn(e.userId,!0),n==="granted"?(this.prefs.notificationsOn=!0,this.saveLocal(),i=`✓ ${I(this.prefs.lang,"set_notif_status_on")}`):(this.prefs.notificationsOn=!1,this.saveLocal(),i=I(this.prefs.lang,"set_notif_status_denied")),c();return}if(!("Notification"in window)){i=I(this.prefs.lang,"set_notif_status_unsup"),c();return}if(this.prefs.notificationsOn&&Notification.permission==="granted"){this.prefs.notificationsOn=!1,this.saveLocal(),i=I(this.prefs.lang,"set_notif_status_off"),c();return}await Notification.requestPermission()==="granted"?(this.prefs.notificationsOn=!0,this.saveLocal(),i=`✓ ${I(this.prefs.lang,"set_notif_status_on")}`):(this.prefs.notificationsOn=!1,this.saveLocal(),i=I(this.prefs.lang,"set_notif_status_denied")),c()}),a.querySelector("#settings-delete-account")?.addEventListener("click",async()=>{if(!e.userId||!window.confirm("Безвозвратно удалить ваш аккаунт Arabic Room, весь прогресс обучения, результаты экзаменов и файлы домашних заданий?"))return;const{error:S}=await k.rpc("delete_own_account");if(S){i=`Не удалось удалить аккаунт: ${S.message}`,c();return}await k.auth.signOut().catch(()=>{}),this.closeModal(),e.onAccountDeleted&&await e.onAccountDeleted()}),a.querySelector("#settings-signout")?.addEventListener("click",async()=>{if(!e.onSignOut)return;const y={ru:"Вы уверены, что хотите выйти из аккаунта?",tt:"Аккаунттан чыгарга телисезме?",uz:"Hisobingizdan chiqishga ishonchingiz komilmi?","uz-Cyrl":"Ҳисобингиздан чиқишга ишончингиз комилми?",tg:"Оё мутмаинед, ки аз ҳисоб баромадан мехоҳед?"},S=y[this.prefs.lang]||y.ru;window.confirm(S)&&(this.closeModal(),await e.onSignOut())}),a.querySelector("#settings-done")?.addEventListener("click",()=>this.closeModal())};a.addEventListener("click",h=>{h.target===a&&this.closeModal()});const u=h=>{h.key==="Escape"&&(window.removeEventListener("keydown",u),this.closeModal())};window.addEventListener("keydown",u),document.body.appendChild(a),c(),je()&&un().then(h=>{n=h,h==="granted"&&(this.prefs.notificationsOn=!0,this.saveLocal()),c()})}closeModal(){document.getElementById("arabic-room-settings-overlay")?.remove()}}const G=new Cd,Od=/[\u064B-\u065F\u0670\u0640]/g,Pd=/([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;function pn(s){return(s||"").replace(Od,"")}function oe(s,e="full"){return s?e==="plain"?pn(s):e==="endings"?s.replace(Pd,""):s:""}function gt(s){return pn(s).replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g," ").replace(/\s+/g," ").trim()}function _n(s){return String(s).replace(/\d/g,e=>"٠١٢٣٤٥٦٧٨٩"[Number(e)]||e)}class mn{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=t=>{t.data&&t.data.size>0&&this.chunks.push(t.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,t)=>{const a=this.mediaRecorder;if(!a){t(new Error("Запись не была запущена"));return}a.onstop=async()=>{const r=a.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const i=new Blob(this.chunks,{type:r}),n=await jd(i,24e3),o=URL.createObjectURL(n.blob);e({blob:n.blob,url:o,durationSec:n.durationSec})}catch(i){t(i)}},a.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function jd(s,e){const t=await s.arrayBuffer(),a=window.AudioContext||window.webkitAudioContext,r=new a;try{const i=await r.decodeAudioData(t.slice(0)),n=i.getChannelData(0),o=i.numberOfChannels>1?i.getChannelData(1):null,c=new Float32Array(i.length);for(let S=0;S<i.length;S++)c[S]=o?(n[S]+o[S])*.5:n[S];const u=i.sampleRate/e,h=Math.max(1,Math.round(c.length/u)),d=new Float32Array(h);for(let S=0;S<h;S++){const T=Math.min(c.length-1,Math.floor(S*u));d[S]=c[T]}const _=.012,p=Math.round(e*.08);let m=0,f=d.length-1;for(;m<f&&Math.abs(d[m])<_;)m++;for(;f>m&&Math.abs(d[f])<_;)f--;m=Math.max(0,m-p),f=Math.min(d.length-1,f+p);const b=f>m+400?d.subarray(m,f+1):d;let v=0;for(let S=0;S<b.length;S++){const T=Math.abs(b[S]);T>v&&(v=T)}const w=v>.02?Math.min(3.2,.89/v):1,y=Nd(b,e,w);return{blob:new Blob([y],{type:"audio/wav"}),durationSec:Number((b.length/e).toFixed(2))}}finally{await r.close().catch(()=>{})}}function Nd(s,e,t){const a=s.length*2,r=new ArrayBuffer(44+a),i=new DataView(r),n=(c,u)=>{for(let h=0;h<u.length;h++)i.setUint8(c+h,u.charCodeAt(h))};n(0,"RIFF"),i.setUint32(4,36+a,!0),n(8,"WAVE"),n(12,"fmt "),i.setUint32(16,16,!0),i.setUint16(20,1,!0),i.setUint16(22,1,!0),i.setUint32(24,e,!0),i.setUint32(28,e*2,!0),i.setUint16(32,2,!0),i.setUint16(34,16,!0),n(36,"data"),i.setUint32(40,a,!0);let o=44;for(let c=0;c<s.length;c++){const u=Math.max(-1,Math.min(1,s[c]*t));i.setInt16(o,u<0?u*32768:u*32767,!0),o+=2}return r}const Md=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],ai={3:8,5:12,7:15,10:20},ws=20,zd={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function Ud(s,e){const t=Math.abs(s)%10,a=Math.abs(s)%100;return t===1&&a!==11?e[0]:t>=2&&t<=4&&(a<10||a>=20)?e[1]:e[2]}function Da(s="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:s})}catch{return new Date().toISOString().slice(0,10)}}const fn="arabic_room_fav_words_v1";function Ba(){try{const s=localStorage.getItem(fn);return s?new Set(JSON.parse(s)):new Set}catch{return new Set}}function gn(s){try{localStorage.setItem(fn,JSON.stringify([...s]))}catch{}}async function vn(s,e,t){const a=!t,r=Ba();return a?r.add(e):r.delete(e),gn(r),s&&(a?await k.from("favorite_words").upsert({student_id:s,word_id:e}):await k.from("favorite_words").delete().eq("student_id",s).eq("word_id",e)),a}async function ri(s,e="Europe/Moscow",t=null){const a=Da(e),r=G.prefs.lang,[i,n,o,c,u,h,d]=await Promise.all([k.from("words").select("*").eq("status","published").order("id"),k.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),k.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number"),k.from("chapters").select("id, module_id").eq("status","published"),k.from("modules").select("id, level_id").eq("status","published"),k.from("levels").select("id").eq("status","published"),r!=="ru"?k.from("translations").select("entity_id, field, text").eq("entity_type","word").eq("lang",r).eq("status","published").limit(2e3):Promise.resolve({data:null})]);if(i.error)throw i.error;const _=new Map;for(const D of d.data??[])D.text&&(D.field==="text"||D.field==="ru")&&_.set(D.entity_id,D.text);const p=new Map((i.data??[]).map(D=>[D.id,_.has(String(D.id))?{...D,ru:_.get(String(D.id))}:D])),m=new Set((h.data??[]).map(D=>D.id)),f=new Set((u.data??[]).filter(D=>m.has(D.level_id)).map(D=>D.id)),b=new Set((c.data??[]).filter(D=>f.has(D.module_id)).map(D=>D.id)),v=(o.data??[]).filter(D=>b.has(D.chapter_id)),w=new Set(v.map(D=>D.id)),y=[],S=new Set,T=new Map;v.forEach((D,q)=>T.set(D.id,q));const R=(n.data??[]).filter(D=>w.has(D.lesson_id)).sort((D,q)=>(T.get(D.lesson_id)??9999)-(T.get(q.lesson_id)??9999)||D.sort-q.sort);for(const D of R){const q=p.get(D.word_id);q&&!S.has(q.id)&&(S.add(q.id),y.push(q))}const j=y.length,C=Fa();if(!s){const D=new Map;for(const M of C)D.set(M,{student_id:"guest",word_id:M,stage:1,known:!1,mistakes:0,lapses:0,interval_days:1,first_seen:a,next_review:null,last_rating:2,learned_at:a,updated_at:a});return{words:t?y.filter(M=>t.has(M.id)||C.has(M.id)):y,totalProgramWords:j,progressMap:D,favorites:Ba(),todayStr:a,todayLog:null,todayTraining:null,history:[]}}const[O,Z,P,x,U]=await Promise.all([k.from("word_progress").select("*").eq("student_id",s),k.from("favorite_words").select("word_id").eq("student_id",s),k.from("daily_log").select("*").eq("student_id",s).eq("day",a).maybeSingle(),k.from("training_log").select("*").eq("student_id",s).eq("day",a).maybeSingle(),k.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",s).order("reviewed_at",{ascending:!1}).limit(40)]),E=new Map((O.data??[]).map(D=>[D.word_id,D])),$=new Set((Z.data??[]).map(D=>D.word_id));return gn($),{words:t?y.filter(D=>{if(t.has(D.id))return!0;const q=E.get(D.id);return!!(q&&(q.stage>0||q.known))}):y,totalProgramWords:j,progressMap:E,favorites:$,todayStr:a,todayLog:P.data??null,todayTraining:x.data??null,history:U.data??[]}}function ii(s){return!!(s&&(s.stage>0||s.known))}function js(s){return!!(s&&(s.stage>=3||s.known))}function Dd(s){return!!(s&&s.stage>=3)}function $a(s){return!!(s&&s.stage>0&&(s.mistakes>=2||s.lapses>=1))}function Ft(s,e,t,a=999){return s.filter(r=>{const i=e.get(r.id);return!!(i&&i.stage>0&&i.next_review&&i.next_review<=t)}).sort((r,i)=>{const n=e.get(r.id),o=e.get(i.id),c=(n.next_review||"").localeCompare(o.next_review||"");return c!==0?c:(o.mistakes||0)-(n.mistakes||0)}).slice(0,a)}function ks(s,e,t,a=[]){const r=new Set(a),i=new Set;for(const o of s)ii(e.get(o.id))&&i.add(`${o.ar_plain}|${o.ru}`);const n=[];for(const o of s){if(n.length>=t)break;if(r.has(o.id)||ii(e.get(o.id)))continue;const c=`${o.ar_plain}|${o.ru}`;i.has(c)||(i.add(c),n.push(o))}return n}function ia(s,e){return ks(s,e,99999).length}function ni(s,e){return e>ws?Math.max(3,Math.ceil(s/2)):s}function Sa(s,e){const t=[];return s.length>0&&t.push("intro","speak","practice"),e.length>0&&t.push("review"),s.length>0&&t.push("final"),t}function oi(s){const{words:e,progressMap:t,todayStr:a,todayLog:r}=s,i=new Set(r?.review_ids??[]),n=[],o=new Set,c=h=>{n.length>=10||o.has(h.id)||(o.add(h.id),n.push(h))},u=!!r?.completed_at;for(const h of e){const d=t.get(h.id);if(!d||d.stage<=0||d.first_seen!==a)continue;const _=d.learned_at?Date.now()-Date.parse(d.learned_at):0;(u||_>=4*3600*1e3)&&c(h)}for(const h of Ft(e,t,a,30))i.has(h.id)||c(h);for(const h of e)$a(t.get(h.id))&&c(h);for(const h of e)s.favorites.has(h.id)&&(t.get(h.id)?.stage??0)>0&&c(h);return n}async function Bd(s){const{error:e}=await k.rpc("set_daily_goal",{g:s});if(e)throw e}async function Fd(s,e){const{data:t,error:a}=await k.rpc("start_day",{p_new:s,p_review:e});if(a)throw a;return t}async function Hd(s){const{data:e,error:t}=await k.rpc("day_step",{p_step:s});if(t)throw t;return e}async function Wd(s){const{error:e}=await k.rpc("mark_word_known",{p_word_id:s});if(e)throw e}async function na(s){if(!s.length)return;const{error:e}=await k.rpc("record_words",{items:s});if(e)throw e}async function Kd(s){const{data:e,error:t}=await k.rpc("complete_day",{p_accuracy:s});if(t)throw t;return e}async function Vd(s,e){const{data:t,error:a}=await k.rpc("complete_training",{p_words:s,p_accuracy:e});if(a)throw a;return t}function at(s){const e=[...s];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function Gd(s,e,t){const a=t==="ar"?s.ar_vocalized:s.ru,r=at(e.filter(o=>o.id!==s.id).map(o=>t==="ar"?o.ar_vocalized:o.ru).filter(o=>o&&o!==a)),i=[];for(const o of r)if(i.includes(o)||i.push(o),i.length>=3)break;const n=at([a,...i]);return{options:n,correctIdx:n.indexOf(a)}}function zt(s,e,t){const a=s==="listen"&&!e.audio_url?"ar2ru":s,{options:r,correctIdx:i}=Gd(e,t,a==="ru2ar"?"ar":"ru");return{kind:a,word:e,options:r,correctIdx:i}}class Jd{recorder=new mn;clip=null;openDailyNorm(e){this.close();const t=this.createBackdrop(),a=new Map(e.allWords.map(f=>[f.id,f]));let r={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},i=r.accuracy??null;const n=f=>f.map(b=>a.get(b)).filter(b=>!!b),o=()=>{const f=Sa(r.new_ids,r.review_ids),b=f.find(y=>!r.steps[y]);if(!b){m();return}const v=f.indexOf(b)+1,w=f.length;if(b==="intro")_("intro",v,w);else if(b==="speak")_("speak",v,w);else if(b==="practice"){const y=n(r.new_ids),S=at(y).map((A,R)=>zt(R%2===0?"listen":"ar2ru",A,e.allWords)),T=at(y).map(A=>zt("ru2ar",A,e.allWords));S.length>1&&T[0]?.word.id===S[S.length-1]?.word.id&&T.push(T.shift()),p("practice",[...S,...T],v,w,!1)}else if(b==="review"){const y=n(r.review_ids),S=["ar2ru","ru2ar","listen"],T=at(y).map((A,R)=>zt(S[R%3],A,e.allWords));p("review",T,v,w,!0)}else{const y=n(r.new_ids),S=at(y).map(T=>zt("ru2ar",T,e.allWords));p("final",S,v,w,!1)}},c=async f=>{e.extraMode?r.steps[f]=!0:r=await Hd(f)},u=(f,b,v)=>`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${Math.round((f-1)/Math.max(1,b)*100)}%"></i></div>
          <span class="small muted" style="font-weight:700">${f}/${b} · ${l(v)}</span>
        </div>
      `,h=f=>I(G.prefs.lang,f),d=f=>h(f==="intro"?"srs_step_intro":f==="speak"?"srs_step_speak":f==="practice"?"srs_step_practice":f==="review"?"srs_step_review":"srs_step_final"),_=(f,b,v)=>{let w=0;const y=()=>{const S=n(r.new_ids);if(w>=S.length){c(f).then(o);return}const T=S[w];this.clearClip(),t.innerHTML=`
          <div class="card srs-modal">
            ${u(b,v,d(f))}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${l(h(f==="intro"?"quiz_new_word":"quiz_pron_word"))} ${w+1} / ${S.length}
            </div>

            <div class="ar srs-big-word">${l(oe(T.ar_vocalized,e.harakatMode))}</div>
            ${T.transcription?`<div class="small muted" style="text-align:center">[${l(T.transcription)}]</div>`:""}
            <div class="srs-word-ru">${l(T.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="${l(h("les_listen"))}">
                ${pe}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${T.root?`<span class="small muted">${l(h("srs_root"))}: <b class="ar" style="font-size:18px">${l(T.root)}</b></span>`:""}
              ${T.plural_ar?`<span class="small muted">${l(h("srs_plural"))}: <b class="ar" style="font-size:18px">${l(oe(T.plural_ar,e.harakatMode))}</b></span>`:""}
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
                ${l(w+1<S.length?h("quiz_next"):h(f==="intro"?"quiz_to_speak":"quiz_to_practice"))}
              </button>
              ${f==="intro"&&!e.extraMode&&S.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       ${l(h("quiz_know_already"))}
                     </button>`:""}
            </div>
          </div>
        `,t.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),t.querySelector("#srs-say-word")?.addEventListener("click",()=>{ie.speakArabic(T.ar_vocalized,"m",T.audio_url)}),f==="intro"&&ie.speakArabic(T.ar_vocalized,"m",T.audio_url);const A=t.querySelector("#srs-rec-btn");A?.addEventListener("click",async()=>{if(this.recorder.isRecording){A.disabled=!0,A.textContent="Обработка…";try{this.clip=await this.recorder.stop();const R=t.querySelector("#srs-rec-slot");R&&this.clip&&(R.innerHTML=`<audio controls autoplay src="${l(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}A.disabled=!1,A.textContent="🎙 Записать ещё раз";return}try{ie.stop(),await this.recorder.start(),A.textContent="■ Остановить запись"}catch{A.textContent="Нет доступа к микрофону"}}),t.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{oa([T.id]),await Wd(T.id),r.new_ids=r.new_ids.filter(R=>R!==T.id),y()}),t.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),w++,y()})};y()},p=(f,b,v,w,y)=>{this.mountQuizLoop({backdrop:t,questions:b,harakatMode:e.harakatMode,headerHtml:S=>u(v,w,`${d(f)} (${S+1}/${b.length})`),askSelfRating:y,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(S,T)=>{t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${l(h("quiz_saving"))}</p></div>`;const A=S.size,R=[...S.values()].filter(Boolean).length;if(f==="review"){const j=[...S.entries()].map(([C,O])=>({id:C,ok:O,r:O?T.get(C)??2:0}));await na(j)}else if(f==="final"){i=A>0?Math.round(R/A*100):100;const j=[...S.entries()].map(([C,O])=>({id:C,ok:O,new:!0}));await na(j)}await c(f),o()}})},m=async()=>{t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Завершаем дневную норму…</p></div>',oa([...r.new_ids,...r.review_ids]);let f=e.currentStreak;!e.extraMode&&!r.completed_at&&(r=await Kd(i??100),f=Math.max(1,e.currentStreak||1));const b=n(r.new_ids);t.innerHTML=`
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${l(e.extraMode?h("quiz_extra_done_title"):h("quiz_norm_done_title"))}
          </h2>
          <p class="muted" style="margin:0">
            ${e.extraMode?`${b.length}`:`${b.length} / ${r.review_ids.length}${r.accuracy!=null?` · ${r.accuracy}%`:""}`}
          </p>
          ${e.extraMode?"":`<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${f} ${l(h("home_unit_days"))}</span>
                   <span class="badge ok">+50 XP</span>
                 </div>`}

          ${b.length?`
            <h3 style="text-align:left;margin:20px 0 8px">${l(h("quiz_session_words"))}</h3>
            <div class="list-stack" style="text-align:left">
              ${b.map(v=>`
                <div class="admin-item-row" style="padding:10px 14px">
                  <div class="row">
                    <button type="button" class="icon-btn" data-done-say="${v.id}">${pe}</button>
                    <b>${l(v.ru)}</b>
                  </div>
                  <span class="ar" style="font-size:25px;color:var(--brand)">${l(oe(v.ar_vocalized,e.harakatMode))}</span>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="list-stack" style="margin-top:18px">
            ${e.onStartExtra?`<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">${l(h("srs_extra_3"))}</button>`:""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">${l(h("set_done"))}</button>
          </div>
        </div>
      `,t.querySelectorAll("[data-done-say]").forEach(v=>{v.addEventListener("click",()=>{const w=a.get(Number(v.dataset.doneSay));w&&ie.speakArabic(w.ar_vocalized,"m",w.audio_url)})}),t.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),t.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};o()}openWorkout(e){this.close();const t=this.createBackdrop(),a=["ar2ru","ru2ar","listen"],r=e.allWords.length>=4?e.allWords:e.targetWords,i=at(e.targetWords).map((n,o)=>zt(a[o%3],n,r));this.mountQuizLoop({backdrop:t,questions:i,harakatMode:e.harakatMode,headerHtml:n=>`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${Math.round(n/Math.max(1,i.length)*100)}%"></i></div>
            <span class="small muted" style="font-weight:700">${n+1}/${i.length} · ${l(e.title)}</span>
          </div>
        `,askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(n,o)=>{const c=n.size,u=[...n.values()].filter(Boolean).length,h=c>0?Math.round(u/c*100):100,d=[...n.entries()].filter(([,p])=>p).map(([p])=>p);oa(d.length>0?d:[...n.keys()]);const _=p=>I(G.prefs.lang,p);if(e.studentSignedIn){t.innerHTML=`<div class="card srs-modal"><p class="muted" style="text-align:center">${l(_("quiz_saving"))}</p></div>`;const p=[...n.entries()].map(([m,f])=>({id:m,ok:f,r:f?o.get(m)??2:0}));await na(p),e.isOfficialDailyTraining&&await Vd(c,h)}t.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${l(e.title)} — ${l(_("quiz_done"))}</h2>
            <p class="muted" style="margin:0">${l(_("quiz_correct_of"))}: <b>${u}</b> / <b>${c}</b> · ${l(_("quiz_accuracy"))} <b>${h}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 XP</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">${l(_("set_done"))}</button>
          </div>
        `,t.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let t=0,a=null;const r=new Map,i=new Map,n=()=>{if(t>=e.questions.length){e.onComplete(r,i);return}const o=d=>I(G.prefs.lang,d),c=e.questions[t],u=a!==null,h=u&&a===c.correctIdx;e.backdrop.innerHTML=`
        <div class="card srs-modal">
          ${e.headerHtml(t)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${l(c.kind==="listen"?o("quiz_listen_pick"):c.kind==="ar2ru"?o("quiz_pick_tr"):o("quiz_how_ar"))}
          </div>

          ${c.kind==="listen"?`<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${pe}</button>
                 </div>`:c.kind==="ar2ru"?`<div class="ar srs-big-word">${l(oe(c.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${pe} ${l(o("les_listen"))}</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${l(c.word.ru)}</div>`}

          <div class="options-grid">
            ${c.options.map((d,_)=>{let p="opt-btn";u&&(_===c.correctIdx?p+=" correct":_===a&&(p+=" wrong"));const m=/[\u0600-\u06FF]/.test(d);return`
                  <button type="button" class="${p}" data-srs-opt="${_}" ${u?"disabled":""}>
                    ${m?`<span class="ar" style="font-size:24px">${l(oe(d,e.harakatMode))}</span>`:l(d)}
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
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{ie.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url)}),!u&&c.kind==="listen"&&ie.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(d=>{d.addEventListener("click",()=>{a=Number(d.dataset.srsOpt);const _=a===c.correctIdx;r.has(c.word.id)?_||r.set(c.word.id,!1):r.set(c.word.id,_),ie.speakArabic(c.word.ar_vocalized,"m",c.word.audio_url),n()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(d=>{d.addEventListener("click",()=>{i.set(c.word.id,Number(d.dataset.srsRate)),a=null,t++,n()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{a=null,t++,n()})};n()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),ie.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const Ht=new Jd,$e=75,Yd=.7,bn="arabic_room_local_practiced_words_v1",yn="arabic_room_local_passed_exams_v1",wn="ar_placement_level_num";function Fa(){try{const s=localStorage.getItem(bn);return s?new Set(JSON.parse(s).filter(e=>typeof e=="number")):new Set}catch{return new Set}}function oa(s){try{const e=Fa();for(const t of s)typeof t=="number"&&t>0&&e.add(t);localStorage.setItem(bn,JSON.stringify([...e]))}catch{}}function kn(){try{const s=localStorage.getItem(yn);return s?new Set(JSON.parse(s).filter(Boolean)):new Set}catch{return new Set}}function Qd(s){if(s)try{const e=kn();e.add(s),localStorage.setItem(yn,JSON.stringify([...e]))}catch{}}function Xd(){try{const s=localStorage.getItem(wn);if(s===null||s==="")return null;const e=Number(s);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function li(s){try{localStorage.setItem(wn,String(s))}catch{}}async function Bs(s,e,t){const a=t?.role==="admin"||t?.role==="teacher",r=Ds(),i=new Map;for(const[E,$]of Object.entries(r)){const N=Number(E);Number.isFinite(N)&&i.set(N,{bestScore:$.best_score??0,golden:!!$.golden})}const n=Fa(),o=kn(),[c,u,h,d]=await Promise.all([k.from("exams").select("id, scope, title, level_id, module_id, chapter_id, status").eq("status","published"),e?k.from("lesson_progress").select("lesson_id, best_score, golden").eq("student_id",e):Promise.resolve({data:[]}),e?k.from("word_progress").select("word_id, stage, known").eq("student_id",e):Promise.resolve({data:[]}),e?k.from("exam_attempts").select("exam_id, passed").eq("student_id",e).eq("passed",!0):Promise.resolve({data:[]})]);for(const E of u.data??[]){const $=i.get(E.lesson_id);i.set(E.lesson_id,{bestScore:Math.max($?.bestScore??0,E.best_score??0),golden:!!($?.golden||E.golden)})}for(const E of h.data??[])(E.stage>0||E.known)&&n.add(E.word_id);for(const E of d.data??[])E.passed&&o.add(E.exam_id);const _=new Map,p=new Map,m=new Map,f=new Map,b=new Set,v=new Set,w=new Set,y=new Set,S=new Set(n);if(!s)return{bypassLocks:a,levels:_,modules:p,chapters:m,lessons:f,unlockedLevelIds:b,unlockedModuleIds:v,unlockedChapterIds:w,unlockedLessonIds:y,unlockedWordIds:S,practicedWordIds:n,passedExamIds:o,isExamUnlocked:()=>({unlocked:!0,reason:null})};const T=G.prefs.lang,A=E=>I(T,E);let R=c.data??[];if(T!=="ru"&&R.length>0){const{data:E}=await k.from("translations").select("entity_id, text").eq("entity_type","exam").eq("field","title").eq("lang",T).eq("status","published").in("entity_id",R.map($=>$.id));if(E?.length){const $=new Map;for(const N of E)N.text&&$.set(N.entity_id,N.text);R=R.map(N=>({...N,title:$.get(N.id)??N.title}))}}const j=new Map,C=new Map,O=new Map;for(const E of R)E.scope==="chapter"&&E.chapter_id!==null&&!j.has(E.chapter_id)?j.set(E.chapter_id,E):E.scope==="module"&&E.module_id!==null&&!C.has(E.module_id)?C.set(E.module_id,E):E.scope==="level"&&E.level_id!==null&&!O.has(E.level_id)&&O.set(E.level_id,E);const Z=new Map;for(const E of s.lessonWordLinks){const $=Z.get(E.lesson_id)??[];$.push(E.word_id),Z.set(E.lesson_id,$)}let P=null;if(t?.current_level_id){const E=s.levels.find($=>$.id===t.current_level_id);E&&(P=E.number)}if(P===null){const E=Xd();E!==null&&(P=E)}const x=[...s.levels];for(let E=0;E<x.length;E++){const $=x[E],N=P!==null&&$.number<P;let D=a||E===0||P!==null&&$.number<=P,q=null;if(!D&&E>0){const te=x[E-1];_.get(te.id)?.completed?D=!0:q=A("gate_open_after").replace("{name}",te.title)}const M=s.modules.filter(te=>te.level_id===$.id);let W=0;for(let te=0;te<M.length;te++){const ne=M[te];let B=a||N,Te=null;if(!B)if(!D)B=!1,Te=q;else if(te===0)B=!0;else{const de=M[te-1],ue=p.get(de.id);ue?.completed?B=!0:ue&&!ue.chaptersOk?Te=A("gate_open_after").replace("{name}",`${de.title} (${ue.chaptersCompleted}/${ue.chaptersTotal})`):Te=A("gate_open_after").replace("{name}",de.title)}const be=s.chapters.filter(de=>de.module_id===ne.id);let Re=0;for(let de=0;de<be.length;de++){const ue=be[de];let Se=a||N,He=null;if(!Se)if(!B)Se=!1,He=Te;else if(de===0)Se=!0;else{const Ae=be[de-1],ge=m.get(Ae.id);if(ge?.completed)Se=!0;else if(ge){const Qe=[];ge.lessonsOk||Qe.push(`${A("gate_ch_lessons")} ≥ ${$e}% (${ge.lessonsPassed}/${ge.lessonsTotal})`),ge.wordsOk||Qe.push(`${A("gate_ch_words")} 70% (${ge.wordsPracticed}/${ge.wordsRequired})`),!ge.examPassed&&ge.chapterExamId&&Qe.push(`${A("gate_ch_exam")} ≥ 80%`),He=`${Ae.title}: ${Qe.join(" · ")}.`}}const he=s.lessons.filter(Ae=>Ae.chapter_id===ue.id);let Pt=0;const Wa=new Set;for(let Ae=0;Ae<he.length;Ae++){const ge=he[Ae],Qe=Z.get(ge.id)??[];for(const ht of Qe)Wa.add(ht);const Ya=i.get(ge.id),Qa=Ya?.bestScore??0,zn=!!Ya?.golden,Xa=N||Qa>=$e;Xa&&Pt++;let Xe=a||N,Js=null;if(!Xe)if(!Se)Xe=!1,Js=He;else if(Ae===0)Xe=!0;else{const ht=he[Ae-1];f.get(ht.id)?.passed?Xe=!0:Js=A("gate_pass_lesson").replace("{name}",ht.title).replace("{pct}",String($e))}if(Xe){y.add(ge.id);for(const ht of Qe)S.add(ht)}f.set(ge.id,{lessonId:ge.id,chapterId:ue.id,unlocked:Xe,lockReason:Xe?null:Js,passed:Xa,golden:zn,bestScore:Qa})}const Hs=[...Wa],Ka=Hs.filter(Ae=>!n.has(Ae)),Ye=Hs.length,Ws=N?Ye:Ye-Ka.length,Va=Math.ceil(Ye*Yd),Nn=Ye>0?Math.round(Ws/Ye*100):100,Ks=N||Ye===0||Ws>=Va,Vs=he.length,Gs=N||Vs===0||Pt>=Vs,ls=j.get(ue.id)??null,Mn=Gs&&Ks,Ga=N||!ls||o.has(ls.id),Ja=Gs&&Ks&&Ga;Se&&w.add(ue.id),Ja&&Re++,m.set(ue.id,{chapterId:ue.id,moduleId:ne.id,unlocked:Se,lockReason:Se?null:He,lessonsPassed:Pt,lessonsTotal:Vs,lessonsOk:Gs,wordIds:Hs,unpracticedWordIds:Ka,wordsPracticed:Ws,wordsRequired:Va,wordsTotal:Ye,wordsPct:Nn,wordsOk:Ks,chapterExamId:ls?.id??null,chapterExamTitle:ls?.title??null,examReady:Mn,examPassed:Ga,completed:Ja})}const ut=be.length,Ot=N||ut>0&&Re>=ut,Je=C.get(ne.id)??null,F=Ot,Q=N||!Je||o.has(Je.id),re=Ot&&Q;B&&v.add(ne.id),re&&W++,p.set(ne.id,{moduleId:ne.id,levelId:$.id,unlocked:B,lockReason:B?null:Te,chaptersCompleted:Re,chaptersTotal:ut,chaptersOk:Ot,moduleExamId:Je?.id??null,moduleExamTitle:Je?.title??null,examReady:F,examPassed:Q,completed:re})}const z=M.length,L=N||z>0&&W>=z,K=O.get($.id)??null,V=L,J=N||!K||o.has(K.id),se=L&&J;D&&b.add($.id),_.set($.id,{levelId:$.id,levelNumber:$.number,unlocked:D,lockReason:D?null:q,modulesCompleted:W,modulesTotal:z,modulesOk:L,levelExamId:K?.id??null,levelExamTitle:K?.title??null,examReady:V,examPassed:J,completed:se})}return{bypassLocks:a,levels:_,modules:p,chapters:m,lessons:f,unlockedLevelIds:b,unlockedModuleIds:v,unlockedChapterIds:w,unlockedLessonIds:y,unlockedWordIds:S,practicedWordIds:n,passedExamIds:o,isExamUnlocked:E=>{if(a||E.scope==="placement"||E.scope==="group_custom")return{unlocked:!0,reason:null};if(o.has(E.id))return{unlocked:!0,reason:null};if(E.scope==="chapter"&&E.chapter_id!==null){const $=m.get(E.chapter_id);if(!$)return{unlocked:!0,reason:null};if(!$.unlocked)return{unlocked:!1,reason:A("gate_reach_ch")};if(!$.lessonsOk||!$.wordsOk){const N=[];return $.lessonsOk||N.push(`${A("gate_ch_lessons")} ≥ ${$e}% (${$.lessonsPassed}/${$.lessonsTotal})`),$.wordsOk||N.push(`${A("gate_ch_words")} 70% (${$.wordsPracticed}/${$.wordsRequired})`),{unlocked:!1,reason:N.join(" · ")}}return{unlocked:!0,reason:null}}if(E.scope==="module"&&E.module_id!==null){const $=p.get(E.module_id);return $?$.unlocked?$.chaptersOk?{unlocked:!0,reason:null}:{unlocked:!1,reason:`${A("gate_ch_lessons")} (${$.chaptersCompleted}/${$.chaptersTotal})`}:{unlocked:!1,reason:A("gate_reach_mod")}:{unlocked:!0,reason:null}}if(E.scope==="level"&&E.level_id!==null){const $=_.get(E.level_id);return $?!$.unlocked||!$.modulesOk?{unlocked:!1,reason:A("gate_complete_mods").replace("{done}",String($.modulesCompleted)).replace("{tot}",String($.modulesTotal))}:{unlocked:!0,reason:null}:{unlocked:!0,reason:null}}return{unlocked:!0,reason:null}}}}async function ci(s){const e=[...new Set([...s.targetWordIds,...s.fallbackAllWordIds??[]])];if(e.length===0)return;const{data:t}=await k.from("words").select("*").in("id",e).eq("status","published"),a=t??[];if(a.length===0)return;const r=new Map(a.map(n=>[n.id,n])),i=s.targetWordIds.map(n=>r.get(n)).filter(n=>!!n).slice(0,14);i.length!==0&&Ht.openWorkout({title:s.title,targetWords:i,allWords:a.length>=4?a:i,harakatMode:s.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:s.studentSignedIn,onFinished:s.onFinished})}const Lt={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",grammar:"📘 Грамматика (выбор и пропуски)",translate:"🌍 Перевод предложений (русский → арабский)",ar2ru:"📖 Словарь (арабский → русский и пары)",reading:"📄 Чтение и понимание текста",listen_pick:"🎧 Аудирование (Уровни 0–2)",build_sentence:"🧱 Сборка предложений (Уровни 0–2)",ru2ar:"🌍 Перевод (русский → арабский)",cards:"🧩 Интерактивный тест по уроку (микс)"},Zd=["written","mix","grammar","translate","ar2ru","reading","listen_pick","build_sentence"];function xs(s){return s==="male"?"Мужская группа":s==="female"?"Женская группа":"Общая группа"}async function xn(s,e){let t=k.from("groups").select("*").order("created_at",{ascending:!1});e||(t=t.eq("teacher_id",s));const{data:a,error:r}=await t;if(r)throw r;return a??[]}async function eu(s){const{data:e,error:t}=await k.from("groups").insert({teacher_id:s.teacherId,name:s.name.trim(),section:s.section,current_level_id:s.currentLevelId}).select("*").single();if(t)throw t;return e}async function tu(s,e){const{error:t}=await k.from("groups").update(e).eq("id",s);if(t)throw t}async function su(s){const{data:e,error:t}=await k.rpc("regenerate_group_invite_code",{p_group_id:s});if(t)throw t;return String(e||"")}async function au(s,e){const{error:t}=await k.from("group_members").delete().eq("group_id",s).eq("student_id",e);if(t)throw t}async function $n(s,e){const{error:t}=await k.rpc("teacher_set_student_level",{p_student_id:s,p_level_id:e});if(t)throw t}async function ru(s,e){const{data:t,error:a}=await k.rpc("teacher_set_group_students_level",{p_group_id:s,p_level_id:e});if(a)throw a;return Number(t??0)}async function iu(s,e){const{data:t,error:a}=await k.rpc("teacher_rename_student",{p_student_id:s,p_full_name:e});if(a)throw a;return String(t??e)}async function nu(s,e,t){const{error:a}=await k.rpc("teacher_transfer_student_group",{p_student_id:s,p_from_group_id:e,p_to_group_id:t});if(a)throw a}async function Ea(s){const{data:e,error:t}=await k.rpc("get_group_gradebook",{p_group_id:s});if(t)throw t;return Array.isArray(e)?e:[]}async function ou(s){const{data:e,error:t}=await k.from("assignments").select("*").eq("group_id",s).order("created_at",{ascending:!1});if(t)throw t;return e??[]}async function lu(s){const{data:e,error:t}=await k.rpc("create_group_assignment",{p_group_id:s.groupId,p_lesson_id:s.lessonId,p_title:s.title,p_type:s.type,p_question_count:s.questionCount,p_instructions:s.instructions||null,p_due_date:s.dueDate||null,p_ref_body:s.refBody||null,p_notify:s.notify,p_lesson_ids:s.lessonIds&&s.lessonIds.length>0?s.lessonIds:null});if(t)throw t;return e}async function cu(s){const{error:e}=await k.from("assignments").delete().eq("id",s);if(e)throw e}async function du(s){const[e,t]=await Promise.all([k.from("submissions").select("*, profiles(full_name)").eq("assignment_id",s).order("submitted_at",{ascending:!1}),k.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",s).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(t.error)throw t.error;return{quiz:e.data??[],written:t.data??[]}}async function uu(s){const{data:e,error:t}=await k.rpc("review_written_homework",{p_submission_id:s.submissionId,p_status:s.status,p_comment:s.comment});if(t)throw t;return e}async function hu(s,e){const{error:t}=await k.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",s);if(t)throw t}async function Sn(s){if(!s.length)return[];const e=[];for(const t of s){const{data:a}=await k.storage.from("homework").createSignedUrl(t,3600);if(a?.signedUrl){const r=t.split("/");e.push({path:t,url:a.signedUrl,name:r[r.length-1]||"Файл"})}}return e}async function Ta(s){const{data:e,error:t}=await k.rpc("send_teacher_message",{p_title:s.title,p_body:s.body,p_audience:s.audience,p_audience_ref:s.audienceRef,p_assignment_id:null});if(t)throw t;return(async()=>{try{let a=[];if(s.audience==="student"&&s.audienceRef)a=[s.audienceRef];else if(s.audience==="group"&&s.audienceRef){const{data:r}=await k.from("group_members").select("student_id").eq("group_id",s.audienceRef);a=(r??[]).map(i=>i.student_id)}a.length>0&&await k.functions.invoke("send-push",{body:{student_ids:a,title:s.title,body:s.body,data:{target:"notifications",audience:s.audience}}})}catch{}})(),Number(e??0)}async function pu(s){const{data:e,error:t}=await k.from("messages").select("*").eq("sender_id",s).order("created_at",{ascending:!1}).limit(25);if(t)throw t;return e??[]}async function _u(s){const{data:e,error:t}=await k.from("group_members").select("group_id, groups(*)").eq("student_id",s);if(t)throw t;const a=[];for(const p of e??[])p.groups&&!p.groups.archived_at&&a.push(p.groups);if(!a.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const r=a.map(p=>p.id),[i,n,o,c]=await Promise.all([k.from("assignments").select("*").in("group_id",r).order("created_at",{ascending:!1}),k.from("submissions").select("*").eq("student_id",s),k.from("written_subs").select("*").eq("student_id",s),k.from("assignment_refs").select("assignment_id, body")]),u=i.data??[],h={};for(const p of n.data??[])h[p.assignment_id]=p;const d={};for(const p of o.data??[])d[p.assignment_id]=p;const _={};for(const p of c.data??[])p.body&&(_[p.assignment_id]=p.body);return{groups:a,assignments:u,quizSubs:h,writtenSubs:d,refs:_}}async function mu(s){const{error:e}=await k.rpc("leave_group",{p_group_id:s});if(e)throw e}async function fu(s){const{data:e,error:t}=await k.rpc("get_homework_questions",{p_assignment_id:s});if(t)throw t;return e??[]}async function gu(s,e,t){const{data:a,error:r}=await k.rpc("submit_homework_quiz",{p_assignment_id:s,p_score:Math.round(e),p_answers:t??[]});if(r)throw r;return a}async function vu(s,e,t){const a=Array.from(t).slice(0,10),r=[];for(let i=0;i<a.length;i++){const n=a[i],o=n.name.replace(/[^a-zA-Z0-9._-]/g,"_"),c=`${s}/${e}/${Date.now()}_${i+1}_${o}`,{error:u}=await k.storage.from("homework").upload(c,n,{upsert:!0,contentType:n.type||"image/jpeg"});if(u)throw u;r.push(c)}return r}async function bu(s){const{data:e,error:t}=await k.rpc("submit_written_homework",{p_assignment_id:s.assignmentId,p_note:s.note,p_files:s.files});if(t)throw t;return e}async function yu(s){const{data:e,error:t}=await k.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",s).order("message_id",{ascending:!1}).limit(30);if(t)throw t;const a=[];for(const r of e??[])r.messages&&a.push({message_id:r.message_id,read_at:r.read_at,title:r.messages.title,body:r.messages.body,audience_label:r.messages.audience_label,assignment_id:r.messages.assignment_id,created_at:r.messages.created_at});return a.sort((r,i)=>r.created_at<i.created_at?1:-1),a}async function la(s){await k.rpc("mark_message_read",{p_message_id:s})}async function wu(){await k.rpc("mark_all_messages_read")}const Aa=[{id:"el:TL2AdQgi37ZHBi9kafrE",label:"Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)",gender:"m",sampleUrl:"./demo-el/mohammed_v4_r1.mp3"},{id:"el:BrKeRgI6Ivb2zWjD6qte",label:"Celil · ElevenLabs v4 (Ясир · классическая Фусха)",gender:"m",sampleUrl:"./demo-el/celil_v4_r1.mp3"},{id:"el:AaPQgKx5hTECmrEMhiZn",label:"Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)",gender:"m",sampleUrl:"./demo-el/mahmoud_v4_r1.mp3"},{id:"el:brtiSvnurnJNVsq4iW0N",label:"Farah · ElevenLabs v4 (Женский · Устаза Сальма)",gender:"f",sampleUrl:"./demo-el-f/farah_r7.mp3"},{id:"el:XqBsupHsDWDlQoYIcsuE",label:"Zagu · ElevenLabs v4 (Женский · Марьям)",gender:"f",sampleUrl:"./demo-el-f/zagu_r7.mp3"},{id:"el:AHbaqQt1RVWdzjGu18Q4",label:"Leen · ElevenLabs v4 (Женский · Амина)",gender:"f",sampleUrl:"./demo-el-f/leen_r7.mp3"},{id:"ar-SA-HamedNeural",label:"Хамед (Azure · Сауд. Аравия)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function Ke(s){const{data:e}=await k.from("lessons").select("content_version").eq("id",s).maybeSingle();e&&await k.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",s)}async function di(s){const e=String(s.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),t=`human/${s.targetKind}/${e}.${s.ext}`,a=await k.storage.from("audio").upload(t,s.fileOrBlob,{contentType:s.contentType,upsert:!0});if(a.error)throw a.error;const r=`${k.storage.from("audio").getPublicUrl(t).data.publicUrl}?v=${Date.now()}`;if(s.targetKind==="w"){const{error:i}=await k.from("words").update({audio_url:r}).eq("id",Number(s.targetId));if(i)throw i}else if(s.targetKind==="we"){const{error:i}=await k.from("word_examples").update({audio_url:r}).eq("id",Number(s.targetId));if(i)throw i}else if(s.targetKind==="l"){const{error:i}=await k.from("dialog_lines").update({audio_url:r}).eq("id",Number(s.targetId));if(i)throw i}else if(s.targetKind==="ex"){const{error:i}=await k.from("exercises").update({audio_url:r}).eq("id",Number(s.targetId));if(i)throw i}else if(s.targetKind==="source"){const{error:i}=await k.from("islamic_sources").update({audio_url:r}).eq("id",String(s.targetId));if(i)throw i}else if(s.targetKind==="alpha"&&s.lessonId&&s.alphaKey){const{data:i,error:n}=await k.from("lesson_sections").select("id, config").eq("lesson_id",s.lessonId).eq("kind","alphabet").maybeSingle();if(n)throw n;if(i){const o=i.config||{},c={...o.audio_map||{},[s.alphaKey]:r},{error:u}=await k.from("lesson_sections").update({config:{...o,audio_map:c}}).eq("id",i.id);if(u)throw u}}return s.lessonId&&await Ke(s.lessonId),r}async function La(s){const{data:e,error:t}=await k.functions.invoke("tts",{body:s});if(t)throw new Error(t.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function ui(){const[s,e,t,a,r]=await Promise.all([k.from("levels").select("*").order("sort").order("number"),k.from("modules").select("*").order("sort").order("number"),k.from("chapters").select("*").order("sort").order("number"),k.from("lessons").select("*").order("sort").order("number"),k.from("characters").select("*").order("id")]);if(s.error)throw s.error;return{levels:s.data??[],modules:e.data??[],chapters:t.data??[],lessons:a.data??[],characters:r.data??[]}}async function ku(){const[s,e]=await Promise.all([k.from("islamic_sources").select("*").order("created_at",{ascending:!1}),k.from("content_source_links").select("*").order("id",{ascending:!1})]);if(s.error)throw s.error;return{sources:s.data??[],links:e.data??[]}}async function xu(){const[s,e]=await Promise.all([k.from("languages").select("*").order("sort"),k.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(s.error)throw s.error;return{languages:s.data??[],translations:e.data??[]}}async function $u(){const[s,e,t,a,r,i,n,o]=await Promise.all([k.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),k.from("levels").select("id",{count:"exact",head:!0}),k.from("modules").select("id",{count:"exact",head:!0}),k.from("chapters").select("id",{count:"exact",head:!0}),k.from("lessons").select("id",{count:"exact",head:!0}),k.from("words").select("id",{count:"exact",head:!0}),k.from("exercises").select("id",{count:"exact",head:!0}),k.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:s.data??[],counts:{levels:e.count??0,modules:t.count??0,chapters:a.count??0,lessons:r.count??0,words:i.count??0,exercises:n.count??0,verifiedSources:o.count??0}}}async function Su(s,e){const{error:t}=await k.from("profiles").update({role:e}).eq("id",s);if(t)throw t}const Eu=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat"]),Tu=new Set(["listening","speaking","reading","writing","grammar_vocab"]),Au=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function Lu(s){const e=s.replace(/\r\n/g,`
`).split(`
`).map(n=>n.trim()).filter(n=>n.length>0);if(e.length<2)return[];const t=e[0],a=t.split(";").length>t.split(",").length?";":",",r=n=>{const o=[];let c="",u=!1;for(let h=0;h<n.length;h++){const d=n[h];d==='"'?u&&n[h+1]==='"'?(c+='"',h++):u=!u:d===a&&!u?(o.push(c.trim()),c=""):c+=d}return o.push(c.trim()),o},i=r(t).map(n=>n.replace(/^\uFEFF/,"").trim());return e.slice(1).map(n=>{const o=r(n),c={};return i.forEach((u,h)=>{u&&(c[u]=o[h]??"")}),c})}function Ru(s,e,t){let a=[];if(e==="json"){const n=JSON.parse(t);if(!Array.isArray(n))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");a=n}else if(a=Lu(t),!a.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const r=a.map((n,o)=>{const c=[],u=o+1;if(s==="words"){const f=String(n.ar_vocalized??n.ar??"").trim(),b=String(n.ru??"").trim(),v=String(n.part_of_speech??"").trim()||null,w=String(n.gender??"").trim()||null;return f?/[\u0600-\u06FF]/.test(f)||c.push("Поле ar_vocalized не содержит арабских букв"):c.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),b||c.push("Отсутствует русский перевод (ru)"),v&&!Au.has(v)&&c.push(`Недопустимая часть речи: ${v}`),w&&w!=="m"&&w!=="f"&&c.push("Пол (gender) должен быть m, f или пустым"),{rowNum:u,valid:c.length===0,errors:c,summaryAr:f||"—",summaryRu:b||"—",normalized:{ar_vocalized:f,ru:b,transcription:String(n.transcription??"").trim()||null,part_of_speech:v,gender:w,plural_ar:String(n.plural_ar??"").trim()||null,root:String(n.root??"").trim()||null,grammar_notes:String(n.grammar_notes??"").trim()||null,tts_hint:String(n.tts_hint??"").trim()||null,status:n.status==="published"||n.status==="reviewed"?n.status:"published"}}}if(s==="dialog_lines"){const f=String(n.ar_vocalized??n.ar??"").trim(),b=String(n.ru??"").trim(),v=String(n.speaker_slot??"a").trim(),w=String(n.voice??"m").trim();return f||c.push("Отсутствует арабская реплика (ar_vocalized)"),b||c.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(v)||c.push("speaker_slot должен быть a, b, c или narrator"),w!=="m"&&w!=="f"&&c.push("voice должен быть m или f"),{rowNum:u,valid:c.length===0,errors:c,summaryAr:f||"—",summaryRu:b||"—",normalized:{speaker_slot:v,speaker_name_ar:String(n.speaker_name_ar??"").trim()||null,voice:w,ar_vocalized:f,ru:b,tts_hint:String(n.tts_hint??"").trim()||null,sort:Number(n.sort??u)}}}const h=String(n.type??"").trim(),d=String(n.skill??"grammar_vocab").trim(),_=String(n.prompt_ru??"").trim(),p=String(n.prompt_ar??"").trim()||null;let m={};if(Eu.has(h)||c.push(`Неизвестный тип упражнения: "${h}"`),Tu.has(d)||c.push(`Неизвестный навык (skill): "${d}"`),_||c.push("Отсутствует формулировка задания (prompt_ru)"),typeof n.payload=="object"&&n.payload!==null)m=n.payload;else if(typeof n.payload=="string"&&n.payload.trim())try{m=JSON.parse(n.payload)}catch{c.push("Поле payload содержит некорректный JSON")}else typeof n.options=="string"&&n.options.trim()&&(m={options:n.options.split("|").map(f=>f.trim()),correct:Number(n.correct??0)});return{rowNum:u,valid:c.length===0,errors:c,summaryAr:p||h,summaryRu:_||"—",normalized:{type:h,skill:d,prompt_ru:_,prompt_ar:p,payload:m,explanation:String(n.explanation??"").trim()||null,difficulty:Number(n.difficulty??1),status:"published",sort:Number(n.sort??u)}}}),i=r.filter(n=>n.valid).length;return{kind:s,total:r.length,validCount:i,errorCount:r.length-i,rows:r}}async function qu(s,e,t){if(t.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const a=t.rows.map(n=>n.normalized);if(!a.length)return 0;if(t.kind==="words"){const{data:n,error:o}=await k.from("words").insert(a).select("id");if(o)throw o;const c=(n??[]).map((u,h)=>({lesson_id:s,word_id:u.id,is_new:!0,sort:h+1}));if(c.length){const{error:u}=await k.from("lesson_words").insert(c);if(u)throw u}return await Ke(s),c.length}if(t.kind==="dialog_lines"){const n=a.map(c=>({...c,lesson_id:s,section_id:e})),{error:o}=await k.from("dialog_lines").insert(n);if(o)throw o;return await Ke(s),n.length}const r=a.map(n=>({...n,lesson_id:s,section_id:e})),{error:i}=await k.from("exercises").insert(r);if(i)throw i;return await Ke(s),r.length}function Wt(s){return s?s.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':s.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':s.includes("/el/")?'<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class Iu{recorder=new mn;clip=null;timerHandle=null;elapsedSec=0;open(e,t){this.close();const a=document.createElement("div");a.className="studio-backdrop",a.id="arabic-room-audio-studio";let r=e.defaultGender==="f"?"el:brtiSvnurnJNVsq4iW0N":"el:TL2AdQgi37ZHBi9kafrE",i="-12%",n=e.currentTtsHint??"",o="",c=!1;const u=()=>{a.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${l(e.label)}</b>
              ${Wt(e.currentAudioUrl)}
            </div>
            <button type="button" class="btn outline sm" id="studio-close">✕ Закрыть</button>
          </div>

          <div class="studio-ar-preview">
            <div class="ar" style="font-size:28px">${l(e.arText)}</div>
            ${e.currentAudioUrl?`<button type="button" class="btn outline sm" id="studio-play-current">
                     ${pe} <span>Прослушать текущую запись</span>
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
                      ${Aa.map(m=>`<option value="${l(m.id)}" ${m.id===r?"selected":""}>${l(m.label)}</option>`).join("")}
                    </select>
                    <button type="button" class="btn outline sm" id="studio-audition-voice" title="Послушать образец голоса диктора">
                      ${pe} Образец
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
      `,a.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),a.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&ie.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const h=a.querySelector("#studio-tts-hint");h?.addEventListener("input",()=>{n=h.value}),a.querySelector("#ins-ana")?.addEventListener("click",()=>{n=(n?n+" ":"")+"{ph:ˈʔa.na|أَنَا}",u()}),a.querySelector("#ins-break")?.addEventListener("click",()=>{n=n+"{br:240}",u()}),a.querySelector("#ins-clear")?.addEventListener("click",()=>{n="",u()});const d=a.querySelector("#studio-voice-sel");d?.addEventListener("change",()=>{r=d.value}),a.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const m=Aa.find(f=>f.id===r);m&&ie.speakArabic("",m.gender,m.sampleUrl,!1)});const _=a.querySelector("#studio-rate-sel");_?.addEventListener("change",()=>{i=_.value}),a.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{o="Обработка и нормализация WAV…",u(),this.clip=await this.recorder.stop(),o="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(m){o=`Ошибка обработки записи: ${m.message}`}u();return}try{ie.stop(),await this.recorder.start(),this.elapsedSec=0,o="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,u()},1e3),u()}catch(m){o=`Не удалось получить доступ к микрофону: ${m.message}`,u()}}),a.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){c=!0,o="Загрузка живой записи WAV в Supabase Storage…",u();try{const m=await di({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=m,o="✓ Живая запись диктора сохранена и подключена к уроку!",c=!1,u(),t(m)}catch(m){c=!1,o=`Ошибка сохранения: ${m.message}`,u()}}});const p=a.querySelector("#studio-file-input");p?.addEventListener("change",async()=>{const m=p.files?.[0];if(m){c=!0,o=`Загрузка файла «${m.name}» в Supabase Storage…`,u();try{const f=(m.name.split(".").pop()||"mp3").toLowerCase(),b=await di({fileOrBlob:m,ext:f,contentType:m.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=b,o="✓ Аудиофайл успешно загружен и привязан к уроку!",c=!1,u(),t(b)}catch(f){c=!1,o=`Ошибка загрузки файла: ${f.message}`,u()}}}),a.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{c=!0,o="Генерация озвучки через облачный Azure Neural TTS…",u();try{const m=`${e.kind}:${e.id}`,f=await La({item:m,tts_hint:n,voice_override:r,rate:i});if(f.errors.length)throw new Error(f.errors.join("; "));const b=f.urls[m];b&&(e.currentAudioUrl=b,e.currentTtsHint=n||null,ie.speakArabic(e.arText,e.defaultGender||"m",b,!1),t(b)),c=!1,o="✓ Новая озвучка сгенерирована и воспроизводится!",u()}catch(m){c=!1,o=`Ошибка синтеза TTS: ${m.message}`,u()}})};document.body.appendChild(a),u()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const vt=new Iu;class Cu{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,t){const a=t.profile?.role;if(a!=="admin"&&a!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const r=a==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const i=await ui();if(!this.selectedLessonId&&i.lessons.length>0){const o=i.lessons.find(c=>c.lesson_type==="standard")||i.lessons[0];this.selectedLessonId=o.id}const n=async()=>{const o=await ui(),c=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",r],["sources","🕌 Исламские источники",r],["translations","🌍 Переводы",r],["import","📥 Массовый импорт (Dry-Run)",r],["stats","📊 Статистика и роли",r]];e.innerHTML=`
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
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>t.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>t.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>t.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(h=>{h.addEventListener("click",()=>{ie.stop(),this.tab=h.dataset.adminTab||"lesson_studio",this.flash=null,n()})});const u=e.querySelector("#admin-tab-slot");u&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(u,o,r,t,n):this.tab==="tree"?this.renderTreeTab(u,o,t,n):this.tab==="sources"?await this.renderSourcesTab(u,o.lessons,t.profile?.id||null,n):this.tab==="translations"?await this.renderTranslationsTab(u,n):this.tab==="import"?this.renderImportTab(u,o.lessons,t,n):this.tab==="stats"&&await this.renderStatsTab(u,t.profile?.id||"",o.levels,n))};await n()}catch(i){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${l(i.message)}</p></div>`}}async renderLessonStudioTab(e,t,a,r,i){if(!t.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const n=t.lessons.find(p=>p.id===this.selectedLessonId)||t.lessons[0];this.selectedLessonId=n.id,this.bundle=await Na(n,!0);const o=this.bundle,u=o.sections.find(p=>p.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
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
            ${Aa.map(p=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${l(p.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${l(p.sampleUrl)}">${pe} Слушать</button>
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
                <button type="button" class="icon-btn" data-quick-play="${l(m)}" title="Слушать">${pe}</button>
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
                  ${Wt(p.audio_url)}
                  ${p.tts_hint?`<span class="badge" title="${l(p.tts_hint)}">🔧 Настроена фонетика TTS</span>`:""}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${l(p.ar_vocalized)}</div>
                <div class="small muted">${l(p.ru)}</div>
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-line="${p.id}" title="Слушать текущую запись">${pe}</button>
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
                  ${p.part_of_speech?`<span class="badge">${l(Ua(p.part_of_speech))}</span>`:""}
                  ${p.root?`<span class="badge ar">${l(p.root)}</span>`:""}
                  ${Wt(p.audio_url)}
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
                <button type="button" class="icon-btn" data-play-word="${p.id}" title="Слушать слово">${pe}</button>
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
                  ${p.audio_url?Wt(p.audio_url):""}
                </div>
                <div style="font-weight:700">${l(p.prompt_ru)}</div>
                ${p.prompt_ar?`<div class="ar" style="font-size:21px">${l(p.prompt_ar)}</div>`:""}
              </div>
              <div class="row">
                ${p.audio_url?`<button type="button" class="icon-btn" data-quick-play="${l(p.audio_url)}">${pe}</button>`:""}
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
    `;const h=e.querySelector("#adm-lesson-picker");h?.addEventListener("change",()=>{this.selectedLessonId=Number(h.value),i()});const d=e.querySelector("#adm-lesson-status");d?.addEventListener("change",async()=>{const p=d.value,{error:m}=await k.from("lessons").update({status:p}).eq("id",n.id);m?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${m.message}`:(this.flash=`Статус урока обновлён на «${p}».`,await r.onCurriculumChanged()),i()});const _=async p=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await i();try{const m=await La({lesson_id:n.id,force:p});this.flash=m.errors.length?`Озвучено: ${m.done}, ошибки: ${m.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${m.done}!`,await r.onCurriculumChanged()}catch(m){this.flash=`Ошибка пакетной озвучки: ${m.message}`}await i()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>_(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>_(!0)),e.querySelectorAll("[data-audition-url]").forEach(p=>{p.addEventListener("click",()=>{ie.speakArabic("","m",p.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(p=>{p.addEventListener("click",()=>{ie.speakArabic("","m",p.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(p=>{p.addEventListener("click",()=>{const m=p.dataset.openAlphaStudio||"",f=p.dataset.alphaUrl||null;vt.open({kind:"alpha",id:`l${n.id}_${m}`,label:`Буква / слог «${m}»`,arText:m,currentAudioUrl:f,lessonId:n.id,alphaKey:m},async()=>{await r.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-play-line]").forEach(p=>{p.addEventListener("click",()=>{const m=o.lines.find(f=>f.id===Number(p.dataset.playLine));m&&ie.speakArabic(m.ar_vocalized,m.voice,m.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(p=>{p.addEventListener("click",()=>{const m=o.lines.find(f=>f.id===Number(p.dataset.studioLine));m&&vt.open({kind:"l",id:m.id,label:`Реплика #${m.sort}`,arText:m.ar_vocalized,currentAudioUrl:m.audio_url,currentTtsHint:m.tts_hint,defaultGender:m.voice,lessonId:n.id},async()=>{await r.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-del-line]").forEach(p=>{p.addEventListener("click",async()=>{const m=Number(p.dataset.delLine);await k.from("dialog_lines").delete().eq("id",m),await Ke(n.id),this.flash="Реплика удалена.",i()})}),e.querySelectorAll("[data-play-word]").forEach(p=>{p.addEventListener("click",()=>{const m=o.words.find(f=>f.id===Number(p.dataset.playWord));m&&ie.speakArabic(m.ar_vocalized,"m",m.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(p=>{p.addEventListener("click",()=>{const m=o.words.find(f=>f.id===Number(p.dataset.studioWord));m&&vt.open({kind:"w",id:m.id,label:`Слово «${m.ru}»`,arText:m.ar_vocalized,currentAudioUrl:m.audio_url,currentTtsHint:m.tts_hint,defaultGender:"m",lessonId:n.id},async()=>{await r.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-studio-we]").forEach(p=>{p.addEventListener("click",()=>{const m=Number(p.dataset.studioWe),f=p.dataset.weAr||"",b=p.dataset.weUrl||null;vt.open({kind:"we",id:m,label:"Пример к слову",arText:f,currentAudioUrl:b,defaultGender:"m",lessonId:n.id},async()=>{await r.onCurriculumChanged(),i()})})}),e.querySelectorAll("[data-studio-ex]").forEach(p=>{p.addEventListener("click",()=>{const m=o.exercises.find(b=>b.id===Number(p.dataset.studioEx));if(!m)return;const f=String(m.payload?.tts_text||m.prompt_ar||"");vt.open({kind:"ex",id:m.id,label:`Упражнение #${m.sort}`,arText:f||m.prompt_ru,currentAudioUrl:m.audio_url,currentTtsHint:typeof m.payload?.tts_text=="string"?m.payload.tts_text:null,defaultGender:"m",lessonId:n.id},async()=>{await r.onCurriculumChanged(),i()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async p=>{p.preventDefault();const m=new FormData(p.currentTarget),f=(o.lines[o.lines.length-1]?.sort??0)+1,{error:b}=await k.from("dialog_lines").insert({lesson_id:n.id,section_id:m.get("section_id")?Number(m.get("section_id")):null,character_id:m.get("character_id")?Number(m.get("character_id")):null,speaker_slot:String(m.get("speaker_slot")||"a"),voice:String(m.get("voice")||"m"),ar_vocalized:String(m.get("ar_vocalized")||"").trim(),ru:String(m.get("ru")||"").trim(),tts_hint:String(m.get("tts_hint")||"").trim()||null,sort:f});this.flash=b?`Ошибка: ${b.message}`:"✓ Реплика добавлена в урок!",b||await Ke(n.id),i()}),e.querySelector("#form-add-word")?.addEventListener("submit",async p=>{p.preventDefault();const m=new FormData(p.currentTarget),{data:f,error:b}=await k.from("words").insert({ar_vocalized:String(m.get("ar_vocalized")||"").trim(),ru:String(m.get("ru")||"").trim(),transcription:String(m.get("transcription")||"").trim()||null,root:String(m.get("root")||"").trim()||null,plural_ar:String(m.get("plural_ar")||"").trim()||null,part_of_speech:String(m.get("part_of_speech")||"noun"),gender:String(m.get("gender")||"")||null,grammar_notes:String(m.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(b||!f){this.flash=`Ошибка сохранения слова: ${b?.message||""}`,i();return}await k.from("lesson_words").insert({lesson_id:n.id,word_id:f.id,is_new:!0,sort:o.words.length+1}),await Ke(n.id),this.flash="✓ Слово добавлено в словарь урока!",i()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async p=>{p.preventDefault();const m=new FormData(p.currentTarget),f=String(m.get("options_pipe")||"").split("|").map(S=>S.trim()).filter(Boolean),b=String(m.get("type")||"ar2ru"),v=String(m.get("prompt_ar")||"").trim()||null,w={options:f,correct:0};b==="listen_pick"&&v&&(w.tts_text=v);const{error:y}=await k.from("exercises").insert({lesson_id:n.id,type:b,skill:String(m.get("skill")||"grammar_vocab"),prompt_ru:String(m.get("prompt_ru")||"").trim(),prompt_ar:b==="listen_pick"?null:v,payload:w,explanation:String(m.get("explanation")||"").trim()||null,status:"published",sort:o.exercises.length+1});this.flash=y?`Ошибка: ${y.message}`:"✓ Упражнение создано!",y||await Ke(n.id),i()})}renderTreeTab(e,t,a,r){e.innerHTML=`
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
    `,e.querySelectorAll("[data-lv-status]").forEach(i=>{i.addEventListener("change",async()=>{const n=i.value,o=i.dataset.lvTitle||"Уровень";await k.from("levels").update({status:n}).eq("id",Number(i.dataset.lvStatus)),navigator.serviceWorker?.controller?.postMessage("clear-api"),this.flash=n==="published"?`✓ «${o}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`:`✓ «${o}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`,await a.onCurriculumChanged(),r()})}),e.querySelectorAll("[data-jump-lesson]").forEach(i=>{i.addEventListener("click",()=>{this.selectedLessonId=Number(i.dataset.jumpLesson),this.tab="lesson_studio",r()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async i=>{i.preventDefault();const n=new FormData(i.currentTarget),o=Number(n.get("number")||1),{error:c}=await k.from("modules").insert({level_id:Number(n.get("level_id")),number:o,title:String(n.get("title")||"").trim(),title_ar:String(n.get("title_ar")||"").trim()||null,status:String(n.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Модуль создан!",await a.onCurriculumChanged(),r()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async i=>{i.preventDefault();const n=new FormData(i.currentTarget),o=Number(n.get("number")||1),{error:c}=await k.from("chapters").insert({module_id:Number(n.get("module_id")),number:o,title:String(n.get("title")||"").trim(),theme:String(n.get("theme")||"").trim()||null,status:String(n.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Глава создана!",await a.onCurriculumChanged(),r()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async i=>{i.preventDefault();const n=new FormData(i.currentTarget),o=Number(n.get("number")||1),c=String(n.get("lesson_type")||"standard"),{data:u,error:h}=await k.from("lessons").insert({chapter_id:Number(n.get("chapter_id")),number:o,title:String(n.get("title")||"").trim(),title_ar:String(n.get("title_ar")||"").trim()||null,lesson_type:c,status:"draft",sort:o}).select("id").single();if(h||!u){this.flash=`Ошибка: ${h?.message||""}`,r();return}await k.from("lesson_sections").insert([{lesson_id:u.id,kind:c==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:u.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:u.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:u.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:u.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=u.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await a.onCurriculumChanged(),r()})}async renderSourcesTab(e,t,a,r){const{sources:i,links:n}=await ku();e.innerHTML=`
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
                    ${Wt(o.audio_url)}
                  </div>
                  <div class="row">
                    ${o.audio_url?`<button type="button" class="icon-btn" data-play-src="${l(o.audio_url)}">${pe}</button>`:""}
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
    `,e.querySelectorAll("[data-play-src]").forEach(o=>{o.addEventListener("click",()=>{ie.speakArabic("","m",o.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.mirrorHusary||"",u=o.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${u}) в наш Supabase Storage…`,await r();try{const h=await La({quran_sources:[{source_id:c,ayah_code:u}]});this.flash=h.errors.length?`Ошибка загрузки: ${h.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${u}) сохранена в Supabase Storage!`}catch(h){this.flash=`Ошибка: ${h.message}`}await r()})}),e.querySelectorAll("[data-studio-src]").forEach(o=>{o.addEventListener("click",()=>{const c=i.find(u=>u.id===o.dataset.studioSrc);c&&vt.open({kind:"source",id:c.id,label:c.title,arText:c.ar_text,currentAudioUrl:c.audio_url,disableAiTts:c.source_type==="quran"},()=>r())})}),e.querySelectorAll("[data-verify-form]").forEach(o=>{o.addEventListener("submit",async c=>{c.preventDefault();const u=o.dataset.verifyForm||"",h=new FormData(o),{error:d}=await k.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:a,reviewed_at:new Date().toISOString(),reviewer_notes:String(h.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",u);this.flash=d?`Ошибка верификации: ${d.message}`:"✓ Источник верифицирован и разрешён к публикации!",r()})}),e.querySelectorAll("[data-set-draft]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.setDraft||"",{error:u}=await k.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",c);this.flash=u?`Ошибка: ${u.message}`:"Источник переведён в статус Draft.",r()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.currentTarget),h={source_type:String(c.get("source_type")||"quran"),title:String(c.get("title")||"").trim(),ar_text:String(c.get("ar_text")||"").trim(),ru_translation:String(c.get("ru_translation")||"").trim(),surah_number:c.get("surah_number")?Number(c.get("surah_number")):null,surah_name_ru:String(c.get("surah_name_ru")||"").trim()||null,ayah_from:c.get("ayah_from")?Number(c.get("ayah_from")):null,ayah_to:c.get("ayah_from")?Number(c.get("ayah_from")):null,collection_name:String(c.get("collection_name")||"").trim()||null,hadith_number:String(c.get("hadith_number")||"").trim()||null,authenticity_grade:String(c.get("authenticity_grade")||"")||null,bibliography_ref:String(c.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:d,error:_}=await k.from("islamic_sources").insert(h).select("id").single();if(_||!d){this.flash=`Ошибка сохранения источника: ${_?.message||""}`,r();return}const p=Number(c.get("lesson_id")||0);p>0&&await k.from("content_source_links").insert({source_id:d.id,lesson_id:p,target_type:"lesson",target_id:p}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",r()})}async renderTranslationsTab(e,t){const{languages:a,translations:r}=await xu();e.innerHTML=`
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
    `,e.querySelectorAll("[data-toggle-lang]").forEach(i=>{i.addEventListener("change",async()=>{await k.from("languages").update({is_active:i.checked}).eq("code",i.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",t()})}),e.querySelectorAll("[data-tr-entity]").forEach(i=>{i.addEventListener("change",async()=>{await k.from("translations").update({status:i.value,updated_at:new Date().toISOString()}).eq("entity_type",i.dataset.trEntity||"").eq("entity_id",i.dataset.trId||"").eq("field",i.dataset.trField||"").eq("lang",i.dataset.trLang||""),this.flash="Статус перевода обновлён.",t()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async i=>{i.preventDefault();const n=new FormData(i.currentTarget),{error:o}=await k.from("translations").upsert({lang:String(n.get("lang")),entity_type:String(n.get("entity_type")),entity_id:String(n.get("entity_id")).trim(),field:String(n.get("field")).trim(),text:String(n.get("text")).trim(),status:String(n.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=o?`Ошибка: ${o.message}`:"✓ Перевод сохранён!",t()})}renderImportTab(e,t,a,r){const i=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),n=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
    `;const o=e.querySelector("#imp-lesson"),c=e.querySelector("#imp-kind"),u=e.querySelector("#imp-format"),h=e.querySelector("#imp-textarea");o?.addEventListener("change",()=>{this.selectedLessonId=Number(o.value)}),c?.addEventListener("change",()=>{this.importKind=c.value,this.dryRunReport=null,r()}),u?.addEventListener("change",()=>{this.importFormat=u.value,this.dryRunReport=null,r()}),h?.addEventListener("input",()=>{this.importRawText=h.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?n:i,this.dryRunReport=null,r()});const d=e.querySelector("#imp-file");d?.addEventListener("change",async()=>{const _=d.files?.[0];_&&(this.importFormat=_.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await _.text(),this.dryRunReport=null,r())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=Ru(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(_){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${_.message}`}r()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const _=await qu(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${_}!`,this.dryRunReport=null,await a.onCurriculumChanged()}catch(_){this.flash=`Ошибка записи в БД: ${_.message}`}r()}})}async renderStatsTab(e,t,a,r){const{profiles:i,counts:n}=await $u(),o=a.filter(c=>c.status==="published").sort((c,u)=>c.number-u.number);e.innerHTML=`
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
    `,e.querySelectorAll("[data-level-user]").forEach(c=>{c.addEventListener("change",async()=>{const u=c.dataset.levelUser||"",h=c.dataset.levelUname||"Ученик",d=Number(c.value||0),_=o.find(p=>p.id===d)?.title||"выбранный уровень";if(!(!u||!d)){if(!window.confirm(`Перевести пользователя «${h}» на «${_}»?`)){r();return}try{await $n(u,d),this.flash=`✓ Пользователь «${h}» переведён на «${_}».`}catch(p){this.flash=`Ошибка изменения уровня: ${p.message}`}r()}})}),e.querySelectorAll("[data-role-user]").forEach(c=>{c.addEventListener("change",async()=>{try{await Su(c.dataset.roleUser||"",c.value),this.flash="Роль пользователя успешно обновлена."}catch(u){this.flash=`Ошибка изменения роли: ${u.message}`}r()})})}}async function Ou(){const{data:s,error:e}=await k.rpc("get_my_chat_rooms");if(e)throw new Error(e.message);return s??[]}async function Pu(){const{data:s,error:e}=await k.rpc("get_chat_contacts");if(e)throw new Error(e.message);return s??[]}async function ju(s){const{data:e,error:t}=await k.rpc("open_direct_chat",{p_target_user_id:s});if(t)throw new Error(t.message);return String(e)}async function Nu(s,e=100){const{data:t,error:a}=await k.rpc("get_chat_messages",{p_room_id:s,p_limit:e});if(a)throw new Error(a.message);return t??[]}async function Mu(s,e,t){const{data:a,error:r}=await k.rpc("send_chat_message",{p_room_id:s,p_body:e,p_reply_to_id:t||null});if(r)throw new Error(r.message);return String(a)}async function zu(s){await k.rpc("mark_chat_room_read",{p_room_id:s})}async function Uu(s,e){const{data:t,error:a}=await k.rpc("toggle_chat_reaction",{p_message_id:s,p_emoji:e});if(a)throw new Error(a.message);return t??{}}async function Du(s,e){const{error:t}=await k.rpc("edit_chat_message",{p_message_id:s,p_body:e});if(t)throw new Error(t.message)}async function Bu(s){const{error:e}=await k.rpc("delete_chat_message",{p_message_id:s});if(e)throw new Error(e.message)}async function hi(s,e){const{error:t}=await k.rpc("set_chat_room_pinned",{p_room_id:s,p_message_id:e});if(t)throw new Error(t.message)}async function Fu(s,e){const{error:t}=await k.rpc("set_chat_room_teacher_only",{p_room_id:s,p_teacher_only:e});if(t)throw new Error(t.message)}async function En(){const{data:s,error:e}=await k.rpc("get_total_unread_chat_count");return e?0:Number(s??0)}function Tn(s){let e=null;const t=()=>{e&&window.clearTimeout(e),e=window.setTimeout(()=>{e=null,s()},140)},a=k.channel(`chat-live-${Math.random().toString(36).slice(2,9)}`).on("postgres_changes",{event:"*",schema:"public",table:"chat_messages"},t).on("postgres_changes",{event:"UPDATE",schema:"public",table:"chat_rooms"},t).subscribe();return()=>{e&&window.clearTimeout(e),k.removeChannel(a)}}const pi={ru:{chatTitle:"Чат",close:"Закрыть чат",back:"Назад",groupChats:"Чаты групп",directChats:"Личные сообщения",newDirectBtn:"+ Написать лично",contactsTitle:"Написать лично",contactsEmpty:"В вашей группе пока нет других участников.",teacherBadge:"Преподаватель",adminBadge:"Админ",members:"участн.",emptyRooms:"У вас пока нет активных чатов. Вступите в группу преподавателя.",emptyMessages:"Сообщений пока нет. Напишите первым — Ас-саляму алейкум! 👋",placeholder:"Написать сообщение…",teacherOnlyBanner:"🔒 В этом чате сейчас может писать только преподаватель",teacherOnlyOn:"🔒 Только учитель",teacherOnlyOff:"🔓 Пишут все",pinnedLabel:"Закреплено",unpin:"Открепить",reply:"Ответить",edit:"Изменить",deleteMsg:"Удалить",pin:"Закрепить",edited:"изм.",replyingTo:"Ответ для",editingMsg:"Редактирование сообщения",cancel:"Отмена",confirmDelete:"Удалить это сообщение?",selectChatHint:"Выберите чат слева, чтобы начать общение",loading:"Загрузка…"},tt:{chatTitle:"Чат",close:"Чатны ябу",back:"Артка",groupChats:"Төркем чатлары",directChats:"Шәхси хәбәрләр",newDirectBtn:"+ Шәхси язу",contactsTitle:"Шәхси хәбәр язу",contactsEmpty:"Төркемегездә әлегә башка катнашучылар юк.",teacherBadge:"Укытучы",adminBadge:"Админ",members:"катнаш.",emptyRooms:"Әлегә актив чатлар юк. Укытучы төркеменә кушылыгыз.",emptyMessages:"Хәбәрләр әлегә юк. Беренче булып языгыз — Әссәламү галәйкүм! 👋",placeholder:"Хәбәр язу…",teacherOnlyBanner:"🔒 Бу чатта хәзер бары тик укытучы гына яза ала",teacherOnlyOn:"🔒 Бары укытучы",teacherOnlyOff:"🔓 Барысы да яза",pinnedLabel:"Беркетелгән",unpin:"Алу",reply:"Җавап бирү",edit:"Үзгәртү",deleteMsg:"Бетерү",pin:"Беркетү",edited:"үзг.",replyingTo:"Җавап:",editingMsg:"Хәбәрне үзгәртү",cancel:"Кире кагу",confirmDelete:"Бу хәбәрне бетерергәме?",selectChatHint:"Сөйләшү өчен сул яктан чат сайлагыз",loading:"Йөкләнә…"},uz:{chatTitle:"Chat",close:"Chatni yopish",back:"Orqaga",groupChats:"Guruh chatlari",directChats:"Shaxsiy xabarlar",newDirectBtn:"+ Shaxsiy yozish",contactsTitle:"Shaxsiy xabar yozish",contactsEmpty:"Guruhingizda hozircha boshqa ishtirokchilar yoʻq.",teacherBadge:"Ustoz",adminBadge:"Admin",members:"aʼzo",emptyRooms:"Hozircha faol chatlar yoʻq. Ustoz guruhiga qoʻshiling.",emptyMessages:"Hozircha xabarlar yoʻq. Birinchi boʻlib yozing — Assalomu alaykum! 👋",placeholder:"Xabar yozish…",teacherOnlyBanner:"🔒 Bu chatda hozir faqat ustoz yozishi mumkin",teacherOnlyOn:"🔒 Faqat ustoz",teacherOnlyOff:"🔓 Hamma yozadi",pinnedLabel:"Qadalgan",unpin:"Olib tashlash",reply:"Javob berish",edit:"Tahrirlash",deleteMsg:"Oʻchirish",pin:"Qadash",edited:"tahr.",replyingTo:"Javob:",editingMsg:"Xabarni tahrirlash",cancel:"Bekor qilish",confirmDelete:"Ushbu xabarni oʻchirasizmi?",selectChatHint:"Suhbatni boshlash uchun chapdan chatni tanlang",loading:"Yuklanmoqda…"},"uz-Cyrl":{chatTitle:"Чат",close:"Чатни ёпиш",back:"Орқага",groupChats:"Гуруҳ чатлари",directChats:"Шахсий хабарлар",newDirectBtn:"+ Шахсий ёзиш",contactsTitle:"Шахсий хабар ёзиш",contactsEmpty:"Гуруҳингизда ҳозирча бошқа иштирокчилар йўқ.",teacherBadge:"Устоз",adminBadge:"Админ",members:"аъзо",emptyRooms:"Ҳозирча фаол чатлар йўқ. Устоз гуруҳига қўшилинг.",emptyMessages:"Ҳозирча хабарлар йўқ. Биринчи бўлиб ёзинг — Ассалому алайкум! 👋",placeholder:"Хабар ёзиш…",teacherOnlyBanner:"🔒 Бу чатда ҳозир фақат устоз ёзиши мумкин",teacherOnlyOn:"🔒 Фақат устоз",teacherOnlyOff:"🔓 Ҳамма ёзади",pinnedLabel:"Қадалган",unpin:"Олиб ташлаш",reply:"Жавоб бериш",edit:"Таҳрирлаш",deleteMsg:"Ўчириш",pin:"Қадаш",edited:"таҳр.",replyingTo:"Жавоб:",editingMsg:"Хабарни таҳрирлаш",cancel:"Бекор қилиш",confirmDelete:"Ушбу хабарни ўчирасизми?",selectChatHint:"Суҳбатни бошлаш учун чапдан чатни танланг",loading:"Юкланмоқда…"},tg:{chatTitle:"Чат",close:"Пӯшидани чат",back:"Бозгашт",groupChats:"Чатҳои гурӯҳ",directChats:"Паёмҳои шахсӣ",newDirectBtn:"+ Навиштани шахсӣ",contactsTitle:"Навиштани паёми шахсӣ",contactsEmpty:"Дар гурӯҳи шумо ҳанӯз иштирокчиёни дигар нестанд.",teacherBadge:"Устод",adminBadge:"Админ",members:"аъзо",emptyRooms:"Ҳоло чатҳои фаъол нестанд. Ба гурӯҳи устод ҳамроҳ шавед.",emptyMessages:"Ҳоло паёме нест. Аввалин шуда нависед — Ассалому алайкум! 👋",placeholder:"Навиштани паём…",teacherOnlyBanner:"🔒 Дар ин чат ҳоло танҳо устод навишта метавонад",teacherOnlyOn:"🔒 Танҳо устод",teacherOnlyOff:"🔓 Ҳама менависанд",pinnedLabel:"Часпонида",unpin:"Бардоштан",reply:"Посух додан",edit:"Таҳрир",deleteMsg:"Нест кардан",pin:"Часпондан",edited:"таҳр.",replyingTo:"Посух ба",editingMsg:"Таҳрири паём",cancel:"Бекор кардан",confirmDelete:"Ин паёмро нест мекунед?",selectChatHint:"Барои сӯҳбат аз чап чатро интихоб кунед",loading:"Боркунӣ…"}};function ca(s){return pi[s]||pi.ru}const Ha=`
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
</svg>
`,Hu=["👍","❤️","🤲","✅","👏","✨"],Wu=["👋","😊","🙂","😁","😄","😅","🤗","🤔","👍","👏","🙌","🤝","🤲","❤️","💚","⭐","✨","🔥","✅","📌","📖","📚","✍️","📝","🕌","🌙","☀️","🌟","💡","🎯","🎓","🏆","💐","🌹","🙏","👌"];function Ku(s){try{return new Date(s).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}catch{return""}}function Vu(s){try{return new Date(s).toLocaleDateString(void 0,{day:"numeric",month:"long"})}catch{return""}}function Gu(s){if(!s)return"";try{const e=new Date(s),t=new Date;return e.getFullYear()===t.getFullYear()&&e.getMonth()===t.getMonth()&&e.getDate()===t.getDate()?e.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):e.toLocaleDateString([],{day:"2-digit",month:"2-digit"})}catch{return""}}function Ju(s){const e=(s.match(/[\u0600-\u06FF]/g)||[]).length;return e>0&&e>=s.trim().length*.35}function _i(s){const e=(s||"?").trim(),t=e.split(/\s+/).filter(Boolean);return t.length>=2?(t[0][0]+t[1][0]).toUpperCase():e.slice(0,2).toUpperCase()}let $s=null;function Ve(){$s&&($s(),$s=null)}function Yu(s){Ve();const e=document.createElement("div");e.className="chat-fullscreen",e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),document.body.appendChild(e);const t=document.body.style.overflow;document.body.style.overflow="hidden";let a=[],r=[],i=[],n=null,o=!1,c=!0,u=!1,h=!1,d=null,_=null,p=null,m=!1,f="",b=null,v=!1;const w=()=>window.innerWidth>=768,y=()=>{const $=a.reduce((N,D)=>N+(D.unread_count||0),0);s.onUnreadChanged($)},S=()=>a.find($=>$.room_id===n)??null,T=($=!1)=>{const N=e.querySelector("#chat-feed");if(!N)return;if($){N.scrollTop=N.scrollHeight;return}N.scrollHeight-N.scrollTop-N.clientHeight<140&&(N.scrollTop=N.scrollHeight)},A=async($=!1)=>{$||(c=!0,x());try{if(a=await Ou(),v)return;c=!1,!n&&w()&&a.length>0&&(n=a[0].room_id,R(n,!1,!0)),y(),x()}catch(N){if(v)return;c=!1,b=N.message,x()}},R=async($,N=!1,D=!1)=>{N||(u=!0,x());try{const q=e.querySelector("#chat-feed"),M=!q||q.scrollHeight-q.scrollTop-q.clientHeight<140,W=await Nu($,120);if(v||n!==$)return;i=W,u=!1;const z=a.find(L=>L.room_id===$);z&&z.unread_count>0&&(z.unread_count=0,y()),zu($),x(),(D||M)&&requestAnimationFrame(()=>T(!0))}catch(q){if(v)return;u=!1,b=q.message,x()}},j=async $=>{n=$,o=!1,d=null,_=null,p=null,m=!1,b=null,await R($,!1,!0)},C=async()=>{o=!0,x();try{r=await Pu(),v||x()}catch($){b=$.message,v||x()}},O=async()=>{const $=S();if(!$||h)return;const N=f.trim();if(N){h=!0,b=null,x();try{p?(await Du(p.id,N),p=null):(await Mu($.room_id,N,_?.id??null),_=null),f="",m=!1,h=!1,await Promise.all([R($.room_id,!0,!0),A(!0)])}catch(D){h=!1,b=D.message,x()}}},Z=()=>{const $=ca(G.prefs.lang),N=a.filter(M=>M.kind==="group"),D=a.filter(M=>M.kind==="direct"),q=M=>{const W=M.room_id===n,z=M.peer_role==="teacher"||M.peer_role==="admin",L=M.kind==="group"?"👥":_i(M.title);return`
        <button type="button" class="chat-room-item ${W?"active":""}" data-open-room="${M.room_id}">
          <div class="chat-avatar ${M.kind==="group"?"is-group":z?"is-teacher":""}">
            ${l(L)}
          </div>
          <div class="chat-room-meta">
            <div class="chat-room-top">
              <span class="chat-room-title">
                ${l(M.title)}
                ${M.kind==="direct"&&z?`<span class="chat-role-pill">${l(M.peer_role==="admin"?$.adminBadge:$.teacherBadge)}</span>`:""}
              </span>
              <span class="chat-room-time">${l(Gu(M.last_message_at))}</span>
            </div>
            <div class="chat-room-bottom">
              <span class="chat-room-preview">${l(M.last_message_preview||M.subtitle)}</span>
              ${M.unread_count>0?`<span class="chat-unread-pill">${M.unread_count>99?"99+":M.unread_count}</span>`:""}
            </div>
          </div>
        </button>
      `};return`
      <aside class="chat-sidebar ${n?"mobile-hidden":""}">
        <div class="chat-topbar">
          <div class="row" style="gap:8px;min-width:0">
            <span class="chat-topbar-icon">${Ha}</span>
            <h2 class="chat-topbar-title">${l(o?$.contactsTitle:$.chatTitle)}</h2>
          </div>
          <div class="row" style="gap:6px">
            ${o?`<button type="button" class="chat-icon-btn" id="chat-contacts-back" title="${l($.back)}">←</button>`:`<button type="button" class="btn sm" id="chat-new-dm-btn">${l($.newDirectBtn)}</button>`}
            <button type="button" class="chat-close-btn chat-close-mobile-only" id="chat-close-sidebar" title="${l($.close)}" aria-label="${l($.close)}">✕</button>
          </div>
        </div>

        ${b&&!n?`<div class="chat-error-bar">${l(b)}</div>`:""}

        <div class="chat-sidebar-scroll">
          ${o?r.length===0?`<p class="small muted" style="padding:20px;text-align:center">${l($.contactsEmpty)}</p>`:r.map(M=>`
                      <button type="button" class="chat-room-item" data-start-dm="${M.user_id}">
                        <div class="chat-avatar ${M.is_teacher?"is-teacher":""}">${l(_i(M.full_name))}</div>
                        <div class="chat-room-meta">
                          <div class="chat-room-top">
                            <span class="chat-room-title">
                              ${l(M.full_name)}
                              ${M.is_teacher?`<span class="chat-role-pill">${l($.teacherBadge)}</span>`:""}
                            </span>
                          </div>
                          <div class="chat-room-bottom">
                            <span class="chat-room-preview">${l(M.group_name)}</span>
                          </div>
                        </div>
                      </button>
                    `).join(""):c?`<p class="small muted" style="padding:24px;text-align:center">${l($.loading)}</p>`:a.length===0?`<p class="small muted" style="padding:24px;text-align:center">${l($.emptyRooms)}</p>`:`
                ${N.length>0?`<div class="chat-section-label">${l($.groupChats)}</div>
                       ${N.map(q).join("")}`:""}
                ${D.length>0?`<div class="chat-section-label">${l($.directChats)}</div>
                       ${D.map(q).join("")}`:""}
              `}
        </div>
      </aside>
    `},P=()=>{const $=ca(G.prefs.lang),N=S();if(!N)return`
        <main class="chat-main mobile-hidden">
          <div class="chat-topbar">
            <span></span>
            <button type="button" class="chat-close-btn" id="chat-close-main" title="${l($.close)}" aria-label="${l($.close)}">✕</button>
          </div>
          <div class="chat-empty-state">
            <div style="font-size:40px;margin-bottom:8px">💬</div>
            <p class="muted">${l($.selectChatHint)}</p>
          </div>
        </main>
      `;const D=N.kind==="direct"||!N.teacher_only||N.can_moderate,q=N.peer_role==="teacher"||N.peer_role==="admin";let M="";const W=i.map(z=>{const L=Vu(z.created_at),K=L&&L!==M?`<div class="chat-day-sep"><span>${l(L)}</span></div>`:"";M=L;const V=z.sender_id===s.userId,J=z.sender_role==="teacher"||z.sender_role==="admin",se=d===z.id,te=Ju(z.body)?"rtl":"auto",ne=Object.entries(z.reactions||{}).filter(([,B])=>Array.isArray(B)&&B.length>0);return`
          ${K}
          <div class="chat-msg-row ${V?"mine":"theirs"}">
            <div class="chat-bubble ${V?"mine":"theirs"} ${J&&!V?"is-teacher":""} ${se?"selected":""}" data-select-msg="${z.id}">
              ${!V&&N.kind==="group"?`<div class="chat-sender-line">
                       <span class="chat-sender-name">${l(z.sender_name)}</span>
                       ${J?`<span class="chat-role-pill">${l(z.sender_role==="admin"?$.adminBadge:$.teacherBadge)}</span>`:""}
                     </div>`:""}
              ${z.reply_body?`<div class="chat-reply-quote">
                       <div class="chat-reply-author">${l(z.reply_sender_name||"")}</div>
                       <div class="chat-reply-text">${l(z.reply_body.slice(0,120))}</div>
                     </div>`:""}
              <div class="chat-msg-body ${te==="rtl"?"ar-text":""}" dir="${te}">${l(z.body)}</div>
              <div class="chat-msg-footer">
                ${z.edited_at?`<span class="chat-msg-edited">${l($.edited)}</span>`:""}
                <span class="chat-msg-time">${l(Ku(z.created_at))}</span>
              </div>
            </div>

            ${ne.length>0?`<div class="chat-reactions-bar ${V?"mine":""}">
                     ${ne.map(([B,Te])=>`<button type="button" class="chat-react-chip ${Te.includes(s.userId)?"active":""}" data-react-msg="${z.id}" data-react-emoji="${l(B)}">
                                   ${l(B)} <span>${Te.length}</span>
                                 </button>`).join("")}
                   </div>`:""}

            ${se?`<div class="chat-msg-actions ${V?"mine":""}">
                     <div class="chat-quick-emojis">
                       ${Hu.map(B=>`<button type="button" class="chat-quick-em" data-react-msg="${z.id}" data-react-emoji="${B}">${B}</button>`).join("")}
                     </div>
                     <div class="chat-action-btns">
                       <button type="button" class="chat-act-btn" data-reply-msg="${z.id}">↩ ${l($.reply)}</button>
                       ${V?`<button type="button" class="chat-act-btn" data-edit-msg="${z.id}">✏️ ${l($.edit)}</button>`:""}
                       ${N.can_moderate?`<button type="button" class="chat-act-btn" data-pin-msg="${z.id}">📌 ${l($.pin)}</button>`:""}
                       ${V||N.can_moderate?`<button type="button" class="chat-act-btn danger" data-del-msg="${z.id}">🗑 ${l($.deleteMsg)}</button>`:""}
                     </div>
                   </div>`:""}
          </div>
        `}).join("");return`
      <main class="chat-main">
        <div class="chat-topbar">
          <div class="row" style="gap:8px;min-width:0;flex:1">
            <button type="button" class="chat-icon-btn chat-back-mobile" id="chat-back-list" title="${l($.back)}">←</button>
            <div style="min-width:0;flex:1">
              <div class="chat-conv-title">
                ${l(N.title)}
                ${N.kind==="direct"&&q?`<span class="chat-role-pill">${l(N.peer_role==="admin"?$.adminBadge:$.teacherBadge)}</span>`:""}
              </div>
              <div class="chat-conv-sub">
                ${N.kind==="group"?`${N.member_count} ${l($.members)} · ${l(N.subtitle)}`:l(N.subtitle)}
              </div>
            </div>
          </div>
          <div class="row" style="gap:6px;flex-shrink:0">
            ${N.can_moderate?`<button type="button" class="chat-mod-btn ${N.teacher_only?"locked":""}" id="chat-toggle-lock">
                     ${l(N.teacher_only?$.teacherOnlyOn:$.teacherOnlyOff)}
                   </button>`:""}
            <button type="button" class="chat-close-btn" id="chat-close-main" title="${l($.close)}" aria-label="${l($.close)}">✕</button>
          </div>
        </div>

        ${N.pinned_body?`<div class="chat-pinned-bar">
                 <div style="min-width:0;flex:1">
                   <span class="chat-pinned-label">📌 ${l($.pinnedLabel)}:</span>
                   <span class="chat-pinned-text">${l(N.pinned_body.slice(0,140))}</span>
                 </div>
                 ${N.can_moderate?`<button type="button" class="chat-unpin-btn" id="chat-unpin-btn" title="${l($.unpin)}">✕</button>`:""}
               </div>`:""}

        ${b?`<div class="chat-error-bar">${l(b)}</div>`:""}

        <div class="chat-feed" id="chat-feed">
          ${u?`<p class="small muted" style="text-align:center;margin:24px 0">${l($.loading)}</p>`:i.length===0?`<div class="chat-empty-state"><p class="muted">${l($.emptyMessages)}</p></div>`:W}
        </div>

        ${D?`
              ${_||p?`<div class="chat-context-bar">
                       <div style="min-width:0;flex:1">
                         <div class="chat-context-title">
                           ${p?`✏️ ${l($.editingMsg)}`:`↩ ${l($.replyingTo)} ${l(_.sender_name)}`}
                         </div>
                         <div class="chat-context-preview">${l((p?p.body:_.body).slice(0,100))}</div>
                       </div>
                       <button type="button" class="chat-unpin-btn" id="chat-cancel-ctx" title="${l($.cancel)}">✕</button>
                     </div>`:""}
              ${m?`<div class="chat-emoji-drawer" id="chat-emoji-drawer">
                       ${Wu.map(z=>`<button type="button" class="chat-emoji-btn" data-insert-emoji="${z}">${z}</button>`).join("")}
                     </div>`:""}
              <form class="chat-composer" id="chat-composer-form">
                <button type="button" class="chat-icon-btn ${m?"active":""}" id="chat-emoji-toggle" title="Emoji">😊</button>
                <textarea
                  id="chat-input"
                  class="chat-input"
                  rows="1"
                  maxlength="2000"
                  placeholder="${l($.placeholder)}"
                >${l(f)}</textarea>
                <button type="submit" class="chat-send-btn" id="chat-send-btn" ${h?"disabled":""} aria-label="Отправить">
                  ➤
                </button>
              </form>
            `:`<div class="chat-locked-bar">${l($.teacherOnlyBanner)}</div>`}
      </main>
    `},x=()=>{if(v)return;const $=e.querySelector("#chat-input"),N=document.activeElement===$,D=$?.selectionStart??f.length,q=e.querySelector("#chat-feed")?.scrollTop??null;if(e.innerHTML=`
      <div class="chat-shell">
        ${Z()}
        ${P()}
      </div>
    `,q!==null){const W=e.querySelector("#chat-feed");W&&(W.scrollTop=q)}e.querySelector("#chat-close-sidebar")?.addEventListener("click",Ve),e.querySelector("#chat-close-main")?.addEventListener("click",Ve),e.querySelector("#chat-new-dm-btn")?.addEventListener("click",()=>void C()),e.querySelector("#chat-contacts-back")?.addEventListener("click",()=>{o=!1,x()}),e.querySelectorAll("[data-open-room]").forEach(W=>{W.addEventListener("click",()=>{const z=W.dataset.openRoom;z&&j(z)})}),e.querySelectorAll("[data-start-dm]").forEach(W=>{W.addEventListener("click",async()=>{const z=W.dataset.startDm;if(z)try{const L=await ju(z);o=!1,await A(!0),await j(L)}catch(L){b=L.message,x()}})}),e.querySelector("#chat-back-list")?.addEventListener("click",()=>{n=null,d=null,_=null,p=null,m=!1,x()}),e.querySelector("#chat-toggle-lock")?.addEventListener("click",async()=>{const W=S();if(W)try{await Fu(W.room_id,!W.teacher_only),await A(!0)}catch(z){b=z.message,x()}}),e.querySelector("#chat-unpin-btn")?.addEventListener("click",async()=>{const W=S();if(W)try{await hi(W.room_id,null),await A(!0)}catch(z){b=z.message,x()}}),e.querySelectorAll("[data-select-msg]").forEach(W=>{W.addEventListener("click",()=>{const z=W.dataset.selectMsg||null;d=d===z?null:z,x()})}),e.querySelectorAll("[data-react-msg]").forEach(W=>{W.addEventListener("click",async z=>{z.stopPropagation();const L=W.dataset.reactMsg,K=W.dataset.reactEmoji;if(!(!L||!K)){d=null;try{const V=await Uu(L,K),J=i.find(se=>se.id===L);J&&(J.reactions=V),x()}catch(V){b=V.message,x()}}})}),e.querySelectorAll("[data-reply-msg]").forEach(W=>{W.addEventListener("click",z=>{z.stopPropagation();const L=i.find(K=>K.id===W.dataset.replyMsg);L&&(p=null,_=L,d=null,x(),e.querySelector("#chat-input")?.focus())})}),e.querySelectorAll("[data-edit-msg]").forEach(W=>{W.addEventListener("click",z=>{z.stopPropagation();const L=i.find(K=>K.id===W.dataset.editMsg);L&&(_=null,p=L,f=L.body,d=null,x(),e.querySelector("#chat-input")?.focus())})}),e.querySelectorAll("[data-pin-msg]").forEach(W=>{W.addEventListener("click",async z=>{z.stopPropagation();const L=S(),K=W.dataset.pinMsg;if(!(!L||!K)){d=null;try{await hi(L.room_id,K),await A(!0)}catch(V){b=V.message,x()}}})}),e.querySelectorAll("[data-del-msg]").forEach(W=>{W.addEventListener("click",async z=>{z.stopPropagation();const L=ca(G.prefs.lang),K=W.dataset.delMsg;if(K&&window.confirm(L.confirmDelete)){d=null;try{await Bu(K),i=i.filter(V=>V.id!==K),x(),A(!0)}catch(V){b=V.message,x()}}})}),e.querySelector("#chat-cancel-ctx")?.addEventListener("click",()=>{p&&(f=""),_=null,p=null,x()}),e.querySelector("#chat-emoji-toggle")?.addEventListener("click",()=>{m=!m,x()}),e.querySelectorAll("[data-insert-emoji]").forEach(W=>{W.addEventListener("click",()=>{const z=W.dataset.insertEmoji||"";f+=z;const L=e.querySelector("#chat-input");L?(L.value=f,L.focus()):x()})});const M=e.querySelector("#chat-input");if(M){const W=()=>{M.style.height="auto",M.style.height=`${Math.min(M.scrollHeight,112)}px`};if(W(),M.addEventListener("input",()=>{f=M.value,W()}),M.addEventListener("keydown",z=>{z.key==="Enter"&&!z.shiftKey&&w()&&(z.preventDefault(),O())}),N){M.focus();try{M.setSelectionRange(D,D)}catch{}}}e.querySelector("#chat-composer-form")?.addEventListener("submit",W=>{W.preventDefault(),O()})},U=$=>{$.key==="Escape"&&Ve()};window.addEventListener("keydown",U);const E=Tn(()=>{v||(A(!0),n&&R(n,!0,!1))});$s=()=>{v=!0,E(),window.removeEventListener("keydown",U),document.body.style.overflow=t,e.remove()},x(),A(!1)}const Qu=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],Xu=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function da(s){const e=[...s];for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function Ut(s){return/[\u0600-\u06FF]/.test(s)}function Zu(s){const e=G.prefs.lang,t={ar2ru:"ex_type_ar2ru",ru2ar:"ex_type_ru2ar",listen_pick:"ex_type_listen",build_sentence:"ex_type_build",fill_blank:"ex_type_fill",compose_sentence:"ex_type_compose",matching:"ex_type_match",grammar_choice:"ex_type_grammar",dialog_comprehension:"ex_type_dlg_comp",reading_comprehension:"ex_type_read_comp",translate_sentence:"ex_type_translate",writing_prompt:"ex_type_writing",pronunciation_repeat:"ex_type_pron"};return t[s]?I(e,t[s]):s}class rs{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;tilesPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,t){const a=t.exercises;if(!a.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(a[0],t.finalCheckMode);const r=()=>{if(this.index>=a.length){this.renderSummary(e,a.length,t,()=>{this.mount(e,t)});return}const i=a[this.index],n=Math.round(this.index/a.length*100),o=t.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${l(o?I(G.prefs.lang,"ex_final_badge"):Zu(i.type))}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} / ${a.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${n}%"></i></div>

          <h3 class="ex-prompt">${l(i.prompt_ru)}</h3>

          ${this.renderPromptStimulus(i,t)}
          ${this.renderInteractiveArea(i,t)}
          ${this.renderFeedbackAndActions(i,t,a.length)}
        </div>
      `,this.bindEvents(e,i,t,r),this.answered!==null&&window.requestAnimationFrame(()=>{e.querySelector("#ex-next")?.scrollIntoView({behavior:"smooth",block:"nearest"})})};r()}prepareQuestion(e,t){this.answered=null,this.lastExpected="",this.selectedOption=null,this.tilesPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const a=e.payload;if(e.type==="build_sentence"||e.type==="compose_sentence"){const r=a.target_tokens||[],i=a.distractors||[];this.tilesPool=da([...r,...i])}else if(e.type==="dictation"){const r=a.tiles||[];this.tilesPool=t?[]:da(r)}else if(e.type==="matching"){const r=a.pairs||[];this.matchRightPool=da(r.map(i=>i.right))}if(e.type==="listen_pick"||e.type==="dictation"){const r=String(a.tts_text||e.prompt_ar||"");(r||e.audio_url)&&window.setTimeout(()=>{ie.speakArabic(r,"m",e.audio_url)},220)}}renderPromptStimulus(e,t){const a=i=>I(G.prefs.lang,i),r=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const i=String(r.tts_text||e.prompt_ar||"");return`
        <div class="listen-box">
          <button type="button" class="btn gold" data-play-stimulus="${l(i)}">
            ${pe} <span>${l(a("ex_play_audio"))}</span>
          </button>
        </div>
      `}if(e.type==="reading_comprehension"&&e.prompt_ar){const i=!t.finalCheckMode&&r.passage_ru?String(r.passage_ru):"";return`
        <div class="reading-passage">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="small muted" style="font-weight:700">${l(a("ex_reading_text"))}</span>
            ${e.audio_url?`<button type="button" class="btn outline sm" data-play-stimulus="${l(e.prompt_ar)}">${pe} <span>${l(a("ex_play_text"))}</span></button>`:""}
          </div>
          <div class="ar" style="font-size:24px">${l(oe(e.prompt_ar,t.harakatMode))}</div>
          ${i?`<div class="small muted" style="margin-top:8px">${l(i)}</div>`:""}
        </div>
      `}if(e.prompt_ar){const i=!!e.audio_url||!e.prompt_ar.includes("___")&&!e.prompt_ar.includes("...");return`
        <div class="stimulus-ar">
          <span class="ar">${l(oe(e.prompt_ar,t.harakatMode))}</span>
          ${i?`<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${l(e.prompt_ar)}">
                   ${pe}
                 </button>`:""}
        </div>
      `}return""}renderInteractiveArea(e,t){const a=e.payload,r=this.answered!==null;if(Array.isArray(a.options)){const i=a.options,n=Number(a.correct??0);return`
        <div class="options-grid">
          ${i.map((o,c)=>{let u="opt-btn";this.selectedOption===c&&(u+=" selected"),r&&!t.finalCheckMode&&(c===n?u+=" correct":c===this.selectedOption&&(u+=" wrong"));const h=Ut(o)?`<span class="ar" style="font-size:22px">${l(oe(o,t.harakatMode))}</span>`:l(o);return`<button type="button" class="${u}" data-opt="${c}" ${r?"disabled":""}>${h}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((i,n)=>`<button type="button" class="word-tile active" data-unpick="${n}" ${r?"disabled":""}>${l(oe(this.tilesPool[i],t.harakatMode))}</button>`).join(""):`<span class="small muted" dir="ltr">${l(I(G.prefs.lang,"ex_tap_order"))}</span>`}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((i,n)=>{const o=this.builtIndices.includes(n);return`<button type="button" class="word-tile ${o?"used":""}" data-pick-tile="${n}" ${o||r?"disabled":""}>${l(oe(i,t.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const i=a.pairs||[],n=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${i.map((o,c)=>{const u=this.matchedPairs.has(c);return`
                  <button type="button" class="match-item ${this.matchLeftPick===c?"active":""} ${u?"matched":""}" data-match-left="${c}" ${r?"disabled":""}>
                    ${Ut(o.left)?`<span class="ar" style="font-size:21px">${l(o.left)}</span>`:l(o.left)}
                    ${u?`<span class="match-tag">#${c+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((o,c)=>{let u=null;for(const[h,d]of this.matchedPairs.entries())d===c&&(u=h+1);return`
                  <button type="button" class="match-item ${n.has(c)?"matched":""}" data-match-right="${c}" ${r?"disabled":""}>
                    ${u?`<span class="match-tag">#${u}</span>`:""}
                    ${Ut(o)?`<span class="ar" style="font-size:21px">${l(o)}</span>`:l(o)}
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
            <summary class="small muted" style="cursor:pointer;user-select:none">${l(I(G.prefs.lang,"ex_kbd"))}</summary>
            <div class="ar-kbd" dir="rtl">
              ${Qu.map(n=>`<button type="button" class="kbd-key ar" data-kbd="${n}" ${r?"disabled":""}>${n}</button>`).join("")}
              ${Xu.map(n=>`<button type="button" class="kbd-key ar" title="${l(n.title)}" data-kbd="${n.char}" ${r?"disabled":""}>${n.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${r?"disabled":""}>${l(I(G.prefs.lang,"ex_space"))}</button>
              <button type="button" class="kbd-key" data-kbd="BACK" ${r?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" data-kbd="CLEAR" ${r?"disabled":""}>${l(I(G.prefs.lang,"ex_clear"))}</button>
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
      `}return""}renderFeedbackAndActions(e,t,a){const r=n=>I(G.prefs.lang,n),i=this.canSubmitCurrent(e);return this.answered===null?`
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
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">${l(r("ex_right_answer"))}: <b class="${Ut(this.lastExpected)?"ar":""}">${l(this.lastExpected)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${l(e.explanation)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${l(this.index+1<a?r("quiz_next"):r("ex_show_result"))}
        </button>
      </div>
    `}canSubmitCurrent(e){const t=e.payload;if(Array.isArray(t.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const a=t.pairs||[];return this.matchedPairs.size===a.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const t=e.payload;let a=!1,r="",i="";if(Array.isArray(t.options)){const n=t.options,o=Number(t.correct??0);r=this.selectedOption!==null?n[this.selectedOption]:"—",i=n[o]??"",a=this.selectedOption===o}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const n=(t.target_tokens||[]).join(" ");r=this.builtIndices.map(o=>this.tilesPool[o]).join(" "),i=n,a=gt(r)===gt(n)}else if(e.type==="matching"){const n=t.pairs||[];a=n.every((o,c)=>{const u=this.matchedPairs.get(c);return u!==void 0&&this.matchRightPool[u]===o.right}),r=a?"Все пары верны":"Допущена ошибка в сопоставлении пар",i=n.map(o=>`${o.left} → ${o.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const n=t.accepted||[];r=this.textAnswer.trim(),i=n[0]||"";const o=gt(r);a=n.some(c=>gt(c)===o)}else if(e.type==="writing_prompt"){const n=Number(t.min_words||2),o=t.required_any||[];r=this.textAnswer.trim(),i=String(t.sample_answer||"");const c=gt(r),u=c.split(" ").filter(Boolean).length,h=o.length===0||o.some(d=>c.includes(gt(d)));a=u>=n&&h}else e.type==="pronunciation_repeat"&&(a=!0);this.answered=a,this.lastExpected=i,a?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:r,expected:i,explanation:e.explanation})}bindEvents(e,t,a,r){e.querySelectorAll("[data-play-stimulus]").forEach(u=>{u.addEventListener("click",()=>{ie.speakArabic(u.dataset.playStimulus||"","m",t.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(u=>{u.addEventListener("click",()=>{this.selectedOption=Number(u.dataset.opt),r()})}),e.querySelectorAll("[data-pick-tile]").forEach(u=>{u.addEventListener("click",()=>{this.builtIndices.push(Number(u.dataset.pickTile)),r()})}),e.querySelectorAll("[data-unpick]").forEach(u=>{u.addEventListener("click",()=>{this.builtIndices.splice(Number(u.dataset.unpick),1),r()})}),e.querySelectorAll("[data-match-left]").forEach(u=>{u.addEventListener("click",()=>{const h=Number(u.dataset.matchLeft);this.matchedPairs.has(h)?this.matchedPairs.delete(h):this.matchLeftPick=h,r()})}),e.querySelectorAll("[data-match-right]").forEach(u=>{u.addEventListener("click",()=>{const h=Number(u.dataset.matchRight);if(this.matchLeftPick!==null){for(const[d,_]of this.matchedPairs.entries())_===h&&this.matchedPairs.delete(d);this.matchedPairs.set(this.matchLeftPick,h),this.matchLeftPick=null,r()}})});const i=e.querySelector("#ar-input"),n=e.querySelector("#ar-kbd-details");n&&n.addEventListener("toggle",()=>{this.keyboardOpen=n.open});const o=(u,h)=>{if(this.textAnswer=u,i){i.value=u;const _=h??u.length;i.focus();try{i.setSelectionRange(_,_)}catch{}}const d=e.querySelector("#ex-submit");d&&(d.disabled=!this.canSubmitCurrent(t))};i&&i.addEventListener("input",()=>{this.textAnswer=i.value;const u=e.querySelector("#ex-submit");u&&(u.disabled=!this.canSubmitCurrent(t))}),e.querySelectorAll("[data-insert-word]").forEach(u=>{u.addEventListener("mousedown",h=>h.preventDefault()),u.addEventListener("click",()=>{const h=(u.dataset.insertWord||"").trim();if(!h)return;const d=i?i.value:this.textAnswer,_=i?i.selectionStart??d.length:d.length,p=i?i.selectionEnd??d.length:d.length,m=d.slice(0,_),f=d.slice(p),b=m.length>0&&!/\s$/.test(m),v=f.length===0||!/^\s/.test(f),w=`${b?" ":""}${h}${v?" ":""}`,y=m+w+f;o(y,m.length+w.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(u=>{u.addEventListener("mousedown",h=>h.preventDefault()),u.addEventListener("click",()=>{const h=u.dataset.insertSyllable||"";if(!h)return;const d=i?i.value:this.textAnswer,_=i?i.selectionStart??d.length:d.length,p=i?i.selectionEnd??d.length:d.length,m=d.slice(0,_),f=d.slice(p),b=m+h+f;o(b,m.length+h.length)})}),e.querySelectorAll("[data-kbd]").forEach(u=>{u.addEventListener("mousedown",h=>h.preventDefault()),u.addEventListener("click",()=>{const h=u.dataset.kbd||"",d=i?i.value:this.textAnswer,_=i?i.selectionStart??d.length:d.length,p=i?i.selectionEnd??d.length:d.length;if(h==="CLEAR"){o("",0);return}if(h==="BACK"){if(_!==p){const v=d.slice(0,_)+d.slice(p);o(v,_)}else if(_>0){const v=Array.from(d.slice(0,_));v.pop();const w=v.join("");o(w+d.slice(p),w.length)}return}const m=d.slice(0,_),f=d.slice(p),b=m+h+f;o(b,m.length+h.length)})});const c=e.querySelector("#rec-toggle");c&&c.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{const u=await navigator.mediaDevices.getUserMedia({audio:!0}),h=new MediaRecorder(u),d=[];h.ondataavailable=_=>d.push(_.data),h.onstop=()=>{u.getTracks().forEach(p=>p.stop());const _=new Blob(d,{type:h.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(_),r()},this.mediaRecorder=h,h.start(),c.textContent="■ Остановить запись"}catch{c.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(t),a.finalCheckMode&&(this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],!0)),r()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<a.exercises.length&&this.prepareQuestion(a.exercises[this.index],a.finalCheckMode),r(),window.requestAnimationFrame(()=>{e.scrollIntoView({behavior:"smooth",block:"nearest"})})})}renderSummary(e,t,a,r){const i=t>0?Math.round(this.correctCount/t*100):100,n=i>=90;a.onComplete&&a.onComplete(i,this.mistakes);const o=G.prefs.lang,c=u=>I(o,u);e.innerHTML=`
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
              <div class="small">${l(c("ex_correct_answer"))}: <b class="${Ut(u.expected)?"ar":""}">${l(u.expected)}</b></div>
              ${u.explanation?`<div class="small muted" style="margin-top:6px">${l(u.explanation)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",r)}}const mi='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',fi='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',gi='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',vi='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',bi='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',eh='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',An='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',Ln='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',th='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',sh='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',ah='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',rh='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',ih='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',ke='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',Ra='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function yi(s){const e=G.prefs.lang;return s==="placement"?I(e,"ex_scope_placement"):s==="chapter"?I(e,"ex_scope_chapter"):s==="module"?I(e,"ex_scope_module"):s==="level"?I(e,"ex_scope_level"):I(e,"ex_scope_custom")}async function wi(s){const[e,t,a,r,i]=await Promise.all([k.from("exams").select("*").order("created_at",{ascending:!0}),k.from("levels").select("*").order("number"),k.from("modules").select("id, level_id, status"),k.from("chapters").select("id, module_id, status"),s?k.from("exam_attempts").select("*").eq("student_id",s).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(e.error)throw e.error;const n=(t.data??[]).filter(m=>m.status==="published"),o=new Set(n.map(m=>m.id)),c=new Set((a.data??[]).filter(m=>m.status==="published"&&o.has(m.level_id)).map(m=>m.id)),u=new Set((r.data??[]).filter(m=>m.status==="published"&&c.has(m.module_id)).map(m=>m.id)),h=(e.data??[]).filter(m=>m.status==="published"&&(m.level_id===null||o.has(m.level_id))&&(m.module_id===null||c.has(m.module_id))&&(m.chapter_id===null||u.has(m.chapter_id))),d=G.prefs.lang;let _=h,p=n;if(d!=="ru"&&(h.length>0||n.length>0)){const m=[...h.map(b=>b.id),...n.map(b=>String(b.id))],{data:f}=await k.from("translations").select("entity_type, entity_id, field, text").eq("lang",d).eq("status","published").in("entity_type",["exam","level"]).in("entity_id",m);if(f?.length){const b=new Map;for(const v of f)v.text&&b.set(`${v.entity_type}:${v.entity_id}:${v.field}`,v.text);_=h.map(v=>({...v,title:b.get(`exam:${v.id}:title`)??v.title})),p=n.map(v=>({...v,title:b.get(`level:${v.id}:title`)??v.title}))}}return{exams:_,attempts:i.data??[],levels:p}}async function nh(s){const{data:e,error:t}=await k.rpc("get_exam_questions",{p_exam_id:s});if(t)throw t;const a=e??[],r=G.prefs.lang;if(r==="ru"||!a.length)return a;const{data:i}=await k.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",r).eq("status","published").in("entity_id",a.map(o=>String(o.id)));if(!i?.length)return a;const n=new Map;for(const o of i)o.text&&n.set(`${o.entity_id}:${o.field}`,o.text);return a.map(o=>({...o,prompt_ru:n.get(`${o.id}:prompt_ru`)??n.get(`${o.id}:text`)??o.prompt_ru,explanation:n.get(`${o.id}:explanation`)??o.explanation,payload:Ma(o.payload,n.get(`${o.id}:payload_json`))}))}async function ki(s){const{data:e,error:t}=await k.rpc("submit_exam_attempt",{p_exam_id:s.examId,p_score_pct:s.scorePct,p_answers:s.mistakes,p_breakdown:s.breakdown,p_recommended_level_num:s.recommendedLevelNumber??null});if(t)throw t;return e}async function oh(s){const{error:e}=await k.rpc("apply_placement_level",{p_level_number:s});if(e)throw e}async function lh(s){const{data:e,error:t}=await k.from("exams").insert({scope:s.scope,title:s.title,level_id:s.level_id,module_id:s.module_id,chapter_id:s.chapter_id,group_id:s.group_id??null,student_ids:s.student_ids&&s.student_ids.length>0?s.student_ids:null,config:{question_count:s.question_count},time_limit_min:s.time_limit_min,pass_pct:s.pass_pct,status:s.status,created_by:s.created_by,show_results:!0}).select("id").single();if(t)throw t;return e?.id??null}async function ch(s){const{error:e}=await k.from("exams").delete().eq("id",s);if(e)throw e}async function dh(s,e,t){const{data:a,error:r}=await k.rpc("count_exam_pool_questions",{p_level_id:s,p_module_id:e,p_chapter_id:t});if(r)throw r;return Number(a??0)}function uh(s,e,t=!0){const a={t0:{label:"Уровень 0 · Письменность и чтение огласовок",correct:0,total:0},t1:{label:"Уровень 1 · Приветствие, именное предложение и род",correct:0,total:0},t2:{label:"Уровень 2 · Глагол настоящего времени, предлоги и идафа",correct:0,total:0},t35:{label:"Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста",correct:0,total:0}};let r=0,i=0,n=0,o=0,c=0,u=0,h=0,d=0;for(const b of s){const v=Number(b.payload?.placement_tier??0),w=!e.has(b.prompt_ru);v===0?(i++,w&&r++,a.t0.total++,w&&a.t0.correct++):v===1?(o++,w&&n++,a.t1.total++,w&&a.t1.correct++):v===2?(u++,w&&c++,a.t2.total++,w&&a.t2.correct++):(d++,w&&h++,a.t35.total++,w&&a.t35.correct++)}let _=t?0:1,p=t?"Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.":"Рекомендуем начать с Уровня 1 (Начальный I), чтобы последовательно освоить приветствия, именное предложение, базовые диалоги и словарь.";(!t||i===0||r>=Math.ceil(i*.75))&&(t&&i>0&&(_=1,p="Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I)."),o>0&&n>=Math.ceil(o*.75)&&(_=2,p="Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).",u>0&&c>=Math.ceil(u*.66)&&(_=3,p="Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).",d>0&&h>=3&&(_=h===d?5:4,p=_===5?"Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).":"Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II)."))));const f=t&&i>0?[a.t0,a.t1,a.t2,a.t35]:[a.t1,a.t2,a.t35];return{recommendedLevelNumber:_,tierScores:f,summaryText:p}}class hh{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,t){this.stopTimer();const a=r=>I(G.prefs.lang,r);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${l(a("ex_loading"))}</p></div>`;try{let{exams:r,attempts:i,levels:n}=await wi(t.studentId);const o=t.profile?.role==="admin"||t.profile?.role==="teacher";let c=[];if(o&&t.studentId)try{c=(await xn(t.studentId,t.profile?.role==="admin")).filter(m=>!m.archived_at)}catch{c=[]}const u=async()=>{await t.onProfileUpdated();const p=await wi(t.studentId);r=p.exams,i=p.attempts,n=p.levels,_()},h=async p=>{const m=t.progression?.isExamUnlocked(p)??{unlocked:!0,reason:null};if(!m.unlocked){this.flash=m.reason||a("ex_card_locked_btn"),_();return}t.onClearFocusExam?.(),e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${l(a("ex_preparing"))}</p></div>`;try{const f=await nh(p.id);if(!f.length){this.flash=a("ex_no_questions"),_();return}this.activeExam=p,this.activeQuestions=f,this.remainingSec=p.time_limit_min*60,d()}catch(f){this.flash=`${a("ex_start_err")}: ${f.message}`,_()}},d=()=>{const p=this.activeExam;if(!p)return;this.stopTimer();const m=S=>{const T=Math.floor(Math.max(0,S)/60),A=Math.max(0,S)%60;return`${String(T).padStart(2,"0")}:${String(A).padStart(2,"0")}`},f=n.some(S=>S.number===0),b=f?p.title:p.title.replace(/Уровни\s*0[–-]5/gi,"Уровни 1–5");e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">${l(a("ex_abort"))}</button>
            <div class="row" style="gap:10px">
              <span class="badge">${l(yi(p.scope))}</span>
              ${p.scope!=="placement"?`<span class="badge warn">${l(a("ex_pass_pct"))}: ${p.pass_pct}%</span>`:`<span class="badge ok">${l(a("ex_placement_badge"))} (${f?"0":"1"}–5)</span>`}
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${m(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${l(b)}</h2>
            <p class="small muted" style="margin:0">
              ${l(a("ex_active_hint").replace("{n}",String(this.activeQuestions.length)))}
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),ie.stop(),this.activeExam=null,_()});let v=!1;const w=async(S,T)=>{if(v)return;v=!0,this.stopTimer();const A=e.querySelector("#exam-runner-slot");if(!A)return;if(p.scope==="placement"){try{localStorage.setItem("ar_placement_done","1")}catch{}const O=new Set(T.map(E=>E.prompt)),Z=n.some(E=>E.number===0),P=uh(this.activeQuestions,O,Z),x=n.find(E=>E.number===P.recommendedLevelNumber);if(t.studentId)try{await ki({examId:p.id,scorePct:S,mistakes:T.map(E=>({prompt:E.prompt,yours:E.yours,expected:E.expected})),breakdown:{tiers:P.tierScores},recommendedLevelNumber:P.recommendedLevelNumber}),await t.onProfileUpdated()}catch{}const U=document.createElement("div");U.className="card",U.style.marginBottom="16px",U.style.borderColor="var(--brand)",U.innerHTML=`
              <span class="badge ok">${l(a("ex_diag_result"))}</span>
              <h2 style="margin:8px 0 6px">
                ${l(a("ex_diag_rec_start"))}: ${l(x?x.title:`L${P.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${l(P.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${P.tierScores.map(E=>{const $=E.total>0?Math.round(E.correct/E.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${l(E.label)}</span>
                          <b>${E.correct} ${l(a("ex_diag_of"))} ${E.total} (${$}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${$}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${t.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ${l(a("ex_diag_apply").replace("{lv}",x?x.title:`L${P.recommendedLevelNumber}`))}
                       </button>`:`<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ${l(a("ex_diag_guest_apply").replace("{lv}",x?x.title:`L${P.recommendedLevelNumber}`))}
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         ${l(a("ex_diag_signin"))}
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">${l(a("ex_back_hub"))}</button>
              </div>
            `,A.prepend(U),U.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{li(P.recommendedLevelNumber),await oh(P.recommendedLevelNumber),this.activeExam=null;const E=x?x.title:`L${P.recommendedLevelNumber}`;if(await t.onProfileUpdated(),t.onPlacementApplied){t.onPlacementApplied(x?.id??null,E);return}this.flash=`${a("ex_diag_applied")}: ${E}!`,await u()}),U.querySelector("#exam-guest-apply-level")?.addEventListener("click",async()=>{li(P.recommendedLevelNumber),this.activeExam=null;const E=x?x.title:`L${P.recommendedLevelNumber}`;if(t.onPlacementApplied){t.onPlacementApplied(x?.id??null,E);return}this.flash=`${a("ex_diag_guest_applied")}: ${E}!`,await u()}),U.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,t.onRequireSignIn()}),U.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,u()});return}const R=S>=p.pass_pct;R&&Qd(p.id);let j=null;if(t.studentId)try{j=await ki({examId:p.id,scorePct:S,mistakes:T.map(O=>({prompt:O.prompt,yours:O.yours,expected:O.expected})),breakdown:{total:this.activeQuestions.length,mistakes:T.length}})}catch{}R&&await t.onProfileUpdated();const C=document.createElement("div");C.className="card",C.style.marginBottom="16px",C.style.borderColor=R?"var(--ok)":"var(--danger)",C.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${R?"ok":"danger-badge"}">
                ${l(a(R?"ex_passed_banner":"ex_failed_banner").replace("{pct}",String(p.pass_pct)))}
              </span>
              ${j?`<span class="small muted">${l(a("ex_attempt_saved").replace("{n}",String(j.attempt_no)))}</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${l(a(R?"ex_passed_desc":"ex_failed_desc"))}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">${l(a("ex_return_list"))}</button>
          `,A.prepend(C),C.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,u()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const S=e.querySelector("#exam-timer-badge");S&&(S.textContent=`⏱ ${m(this.remainingSec)}`,this.remainingSec<=60&&(S.classList.remove("ok"),S.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),w(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}]))},1e3);const y=e.querySelector("#exam-runner-slot");y&&new rs().mount(y,{exercises:this.activeQuestions,harakatMode:t.harakatMode,finalCheckMode:!0,onComplete:w})},_=()=>{const p=n.some(L=>L.number===0),m=n[0]?.number??(p?0:1),f=r.filter(L=>L.scope!=="placement"),b=this.scopeFilter==="all"?f:f.filter(L=>L.scope===this.scopeFilter),v=t.profile?.role==="admin"||t.profile?.role==="teacher",w=[...n].sort((L,K)=>L.number-K.number),y=new Map(w.map(L=>[L.id,L.number])),S=[...t.overview?.modules??[]].filter(L=>L.status==="published").sort((L,K)=>{const V=y.get(L.level_id)??99,J=y.get(K.level_id)??99;return V!==J?V-J:(L.sort??L.number)-(K.sort??K.number)}),T=new Map(S.map(L=>[L.id,L])),A=[...t.overview?.chapters??[]].filter(L=>L.status==="published").sort((L,K)=>{const V=T.get(L.module_id),J=T.get(K.module_id),se=V?y.get(V.level_id)??99:99,te=J?y.get(J.level_id)??99:99;if(se!==te)return se-te;const ne=V?V.sort??V.number:99,B=J?J.sort??J.number:99;return ne!==B?ne-B:(L.sort??L.number)-(K.sort??K.number)}),R=L=>['<option value="">Все модули</option>',...(L?S.filter(V=>V.level_id===L):S).map(V=>{const J=y.get(V.level_id),se=!L&&J!==void 0?`L${J} · `:"";return`<option value="${V.id}">${l(se+V.title)}</option>`})].join(""),j=(L,K)=>['<option value="">Все главы выбранного уровня/модуля</option>',...A.filter(J=>{const se=T.get(J.module_id);return!(K&&J.module_id!==K||L&&se?.level_id!==L)}).map(J=>{const se=T.get(J.module_id),te=se?y.get(se.level_id):void 0,ne=!L&&te!==void 0?`L${te} · `:"";return`<option value="${J.id}">${l(ne+J.title)}</option>`})].join(""),C=t.focusExamId?f.find(L=>L.id===t.focusExamId):void 0,O=C?t.progression?.isExamUnlocked(C)??{unlocked:!0,reason:null}:null;e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${l(this.flash)}</b></div>`:""}

          ${C&&O?.unlocked?`
            <div class="card" style="margin-bottom:16px;border-color:var(--gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
              <div>
                <span class="badge ok">${l(a("ex_ready_badge"))}</span>
                <h3 style="margin:6px 0 2px">${l(C.title)}</h3>
                <div class="small muted">${l(a("ex_ready_desc").replace("{min}",String(C.time_limit_min)).replace("{pct}",String(C.pass_pct)))}</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${l(C.id)}">${l(a("ex_start_now"))}</button>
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
                      ${w.map(L=>`<option value="${L.id}">${l(L.title)}</option>`).join("")}
                    </select>
                  </div>
                </div>
                <div class="grid" style="margin-top:0">
                  <div class="field">
                    <label class="small">Привязка к модулю (необязательно)</label>
                    <select name="module_id" id="ex-create-module" class="admin-select">
                      ${R(null)}
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к главе (необязательно)</label>
                    <select name="chapter_id" id="ex-create-chapter" class="admin-select">
                      ${j(null,null)}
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
                      ${c.map(L=>`<option value="${L.id}">${l(L.name)}</option>`).join("")}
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
            ${b.map(L=>{const K=i.filter(ne=>ne.exam_id===L.id),V=K.reduce((ne,B)=>Math.max(ne,B.score_pct??0),0),J=K.some(ne=>ne.passed)||!!t.progression?.passedExamIds.has(L.id),se=L.config?.question_count??10,te=t.progression?.isExamUnlocked(L)??{unlocked:!0,reason:null};return`
                  <article class="card ${te.unlocked?"":"is-locked"}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${l(yi(L.scope))}</span>
                        <div class="row" style="gap:6px">
                          ${te.unlocked?J?`<span class="badge ok">${l(a("ex_passed_badge"))}${V>0?` · ${V}%`:""}</span>`:K.length>0?`<span class="badge warn">${l(a("ex_best_badge"))}: ${V}%</span>`:"":`<span class="badge lock-badge">${ke} <span>${l(a("home_in_order"))}</span></span>`}
                          ${v&&L.scope==="group_custom"?`<button type="button" class="btn outline sm" style="padding:2px 8px" title="Удалить авторский экзамен" data-del-exam="${l(L.id)}" data-del-exam-title="${l(L.title)}">🗑</button>`:""}
                        </div>
                      </div>
                      <h3 style="margin:10px 0 6px">${l(L.title)}</h3>
                      ${v&&L.group_id?`<div class="small muted" style="margin:0 0 6px">👥 ${l(c.find(ne=>ne.id===L.group_id)?.name||"Учебная группа")}${L.student_ids&&L.student_ids.length>0?` · лично для ${L.student_ids.length} уч.`:" · вся группа"}</div>`:""}
                      <p class="small muted" style="margin:0 0 12px">
                        ${l(a("ex_card_meta").replace("{q}",String(se)).replace("{m}",String(L.time_limit_min)).replace("{p}",String(L.pass_pct)))}
                      </p>
                      ${!te.unlocked&&te.reason?`<div class="gate-lock-note" style="margin:0 0 12px">${ke} <span>${l(te.reason)}</span></div>`:""}
                    </div>
                    <button
                      type="button"
                      class="btn ${te.unlocked?J?"outline":"":"outline"} sm"
                      data-start-exam="${l(L.id)}"
                      ${te.unlocked?"":"disabled"}
                    >
                      ${l(te.unlocked?K.length>0||J?a("ex_card_retake_btn"):a("ex_card_start_btn"):a("ex_card_locked_btn"))}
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
                    ${i.map(L=>{const K=r.find(se=>se.id===L.exam_id),V=L.recommended_level_id?n.find(se=>se.id===L.recommended_level_id):void 0,J=L.finished_at?new Date(L.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${l(K?.title||a("ex_default_name"))}</b></td>
                            <td>#${L.attempt_no}</td>
                            <td><b>${L.score_pct??0}%</b></td>
                            <td>
                              ${K?.scope==="placement"?`<span class="badge ok">${l(a("ex_rec_badge"))}: ${l(V?.code||`L${m}`)}</span>`:L.passed?`<span class="badge ok">${l(a("ex_status_passed"))}</span>`:`<span class="badge danger-badge">${l(a("ex_status_failed"))}</span>`}
                            </td>
                            <td class="small muted">${l(J)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:`<p class="small muted" style="margin:0">${l(a("auth_desc_signin"))}</p>`}
          </section>
        `,e.querySelectorAll("[data-ex-filter]").forEach(L=>{L.addEventListener("click",()=>{this.scopeFilter=L.dataset.exFilter||"all",_()})}),e.querySelectorAll("[data-start-exam]").forEach(L=>{L.addEventListener("click",()=>{const K=r.find(V=>V.id===L.dataset.startExam);K&&h(K)})});const Z=e.querySelector("#ex-create-level"),P=e.querySelector("#ex-create-module"),x=e.querySelector("#ex-create-chapter"),U=e.querySelector("#ex-create-qcount"),E=e.querySelector("#ex-pool-hint"),$=async()=>{if(!E||!U)return;const L=Number(Z?.value||0)||null,K=Number(P?.value||0)||null,V=Number(x?.value||0)||null;E.textContent="Подсчёт доступных вопросов…";try{const J=await dh(L,K,V),se=Math.max(3,Math.min(100,J));U.max=String(se),J>0&&Number(U.value)>se&&(U.value=String(se)),J===0?E.innerHTML='<span style="color:var(--danger)">В выбранной области пока нет опубликованных вопросов.</span>':J>=100?E.innerHTML=`Доступно вопросов: <b style="color:var(--ok)">${J}</b> (можно задать до 100)`:E.innerHTML=`Доступно вопросов: <b style="color:var(--brand)">${J}</b> (максимум здесь: ${J})`}catch{E.textContent="Можно задать от 3 до 100 вопросов."}};v&&$(),Z?.addEventListener("change",()=>{const L=Number(Z.value)||null;P&&(P.innerHTML=R(L)),x&&(x.innerHTML=j(L,null)),$()}),P?.addEventListener("change",()=>{const L=Number(Z?.value||0)||null,K=Number(P.value)||null;x&&(x.innerHTML=j(L,K)),$()}),x?.addEventListener("change",()=>{$()});const N=e.querySelector("#ex-create-group"),D=e.querySelector("#ex-create-students-wrap"),q=e.querySelector("#ex-create-students-list"),M=e.querySelector("#ex-students-summary"),W=new Set,z=()=>{M&&(W.size===0?(M.textContent="Вся группа (или отметьте конкретных 1, 2, 3… учеников)",M.style.color="var(--ink)"):(M.textContent=`✓ Назначено лично выбранным ученикам: ${W.size} чел.`,M.style.color="var(--brand)"))};N?.addEventListener("change",async()=>{const L=N.value;if(W.clear(),z(),!L){D&&(D.style.display="none"),q&&(q.innerHTML="");return}D&&(D.style.display=""),q&&(q.innerHTML='<span class="small muted">Загрузка списка учеников…</span>');try{const K=await Ea(L);if(!q)return;if(!K.length){q.innerHTML='<span class="small muted">В этой группе пока нет учеников.</span>';return}q.innerHTML=K.map(V=>`
                  <label class="row small" style="gap:8px;cursor:pointer">
                    <input type="checkbox" class="ex-student-cb" value="${l(V.student_id)}" style="width:16px;height:16px;accent-color:var(--brand)" />
                    <span><b>${l(V.full_name||"Ученик")}</b> <span class="muted">(${l(V.level_title||"L0")})</span></span>
                  </label>
                `).join(""),q.querySelectorAll(".ex-student-cb").forEach(V=>{V.addEventListener("change",()=>{V.checked?W.add(V.value):W.delete(V.value),z()})})}catch(K){q&&(q.innerHTML=`<span class="small" style="color:var(--danger)">Не удалось загрузить учеников: ${l(K.message)}</span>`)}}),e.querySelector("#ex-students-clear")?.addEventListener("click",()=>{W.clear(),q?.querySelectorAll(".ex-student-cb").forEach(L=>{L.checked=!1}),z()}),e.querySelector("#ex-students-all")?.addEventListener("click",()=>{q?.querySelectorAll(".ex-student-cb").forEach(L=>{L.checked=!0,W.add(L.value)}),z()}),e.querySelectorAll("[data-del-exam]").forEach(L=>{L.addEventListener("click",async()=>{const K=L.dataset.delExam||"",V=L.dataset.delExamTitle||"экзамен";if(K&&window.confirm(`Удалить авторский экзамен «${V}»?`))try{await ch(K),this.flash=`Экзамен «${V}» удалён.`,await u()}catch(J){this.flash=`Ошибка удаления экзамена: ${J.message}`,_()}})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async L=>{L.preventDefault();const K=new FormData(L.currentTarget);try{const V=K.get("chapter_id")?Number(K.get("chapter_id")):null;let J=K.get("module_id")?Number(K.get("module_id")):null,se=K.get("level_id")?Number(K.get("level_id")):null;if(V&&t.overview){const be=t.overview.chapters.find(Re=>Re.id===V);be&&(J=be.module_id)}if(J&&!se&&t.overview){const be=t.overview.modules.find(Re=>Re.id===J);be&&(se=be.level_id)}const te=String(K.get("title")||"").trim(),ne=String(K.get("group_id")||"").trim()||null,B=ne&&W.size>0?[...W]:null,Te=K.get("notify_students")!==null;if(await lh({scope:String(K.get("scope")||"group_custom"),title:te,level_id:se,module_id:J,chapter_id:V,group_id:ne,student_ids:B,question_count:Number(K.get("question_count")||10),time_limit_min:Number(K.get("time_limit_min")||15),pass_pct:Number(K.get("pass_pct")||80),status:"published",created_by:t.studentId}),ne&&Te)try{if(B&&B.length>0)for(const be of B)await Ta({title:`Назначен экзамен: ${te}`,body:`Преподаватель назначил вам экзамен «${te}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"student",audienceRef:be});else await Ta({title:`Новый экзамен: ${te}`,body:`Преподаватель открыл экзамен «${te}». Перейдите во вкладку «Экзамен», чтобы пройти его.`,audience:"group",audienceRef:ne})}catch{}this.flash=B&&B.length>0?`✓ Экзамен назначен лично выбранным ученикам (${B.length} чел.)!`:ne?"✓ Экзамен опубликован для выбранной группы!":"✓ Новый экзамен создан и опубликован!",await u()}catch(V){this.flash=`Ошибка создания экзамена: ${V.message}`,_()}})};if(t.autoStartPlacement){t.onClearAutoStartPlacement?.();const p=r.find(m=>m.scope==="placement"&&m.status==="published");if(p){await h(p);return}}_()}catch(r){e.innerHTML=`<div class="card"><p style="color:var(--danger)">${l(a("ex_load_err"))}: ${l(r.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const xi={ru:{title:"Рейтинг группы",week:"Неделя",today:"Сегодня",all:"Всё время",words:"выучено слов",you:"Вы",showAll:"Показать всю группу",showTop:"Свернуть до Топ-5",weekNote:"Очки с понедельника. Каждую неделю рейтинг начинается заново.",todayNote:"Очки, набранные учениками группы за сегодняшний день.",allNote:"Общий рейтинг группы за всё время обучения.",empty:"В группе пока нет участников.",loading:"Загрузка рейтинга…"},tt:{title:"Төркем рейтингы",week:"Атна",today:"Бүген",all:"Бөтен вакыт",words:"өйрәнелгән сүз",you:"Сез",showAll:"Бөтен төркемне күрсәтү",showTop:"Топ-5 кә калдыру",weekNote:"Очколар дүшәмбедән санала. Һәр атна саен рейтинг яңадан башлана.",todayNote:"Төркем укучылары бүген җыйган очколар.",allNote:"Бөтен уку дәверендәге гомуми төркем рейтингы.",empty:"Төркемдә әлегә катнашучылар юк.",loading:"Рейтинг йөкләнә…"},uz:{title:"Guruh reytingi",week:"Hafta",today:"Bugun",all:"Barcha vaqt",words:"oʻrganilgan soʻz",you:"Siz",showAll:"Butun guruhni koʻrsatish",showTop:"Top-5 ga yigʻish",weekNote:"Ballar dushanbadan hisoblanadi. Har hafta reyting qaytadan boshlanadi.",todayNote:"Guruh oʻquvchilari bugun toʻplagan ballar.",allNote:"Barcha oʻqish davridagi umumiy guruh reytingi.",empty:"Guruhda hozircha ishtirokchilar yoʻq.",loading:"Reyting yuklanmoqda…"},"uz-Cyrl":{title:"Гуруҳ рейтинги",week:"Ҳафта",today:"Бугун",all:"Барча вақт",words:"ўрганилган сўз",you:"Сиз",showAll:"Бутун гуруҳни кўрсатиш",showTop:"Топ-5 га йиғиш",weekNote:"Баллар душанбадан ҳисобланади. Ҳар ҳафта рейтинг қайтадан бошланади.",todayNote:"Гуруҳ ўқувчилари бугун тўплаган баллар.",allNote:"Барча ўқиш давридаги умумий гуруҳ рейтинги.",empty:"Гуруҳда ҳозирча иштирокчилар йўқ.",loading:"Рейтинг юкланмоқда…"},tg:{title:"Рейтинги гурӯҳ",week:"Ҳафта",today:"Имрӯз",all:"Ҳама вақт",words:"калимаи омӯхташуда",you:"Шумо",showAll:"Нишон додани тамоми гурӯҳ",showTop:"Ҷамъ кардан то Топ-5",weekNote:"Имтиёзҳо аз рӯзи душанбе ҳисоб мешаванд. Ҳар ҳафта рейтинг аз нав оғоз мешавад.",todayNote:"Имтиёзҳое, ки шогирдони гурӯҳ имрӯз ба даст овардаанд.",allNote:"Рейтинги умумии гурӯҳ барои тамоми давраи омӯзиш.",empty:"Дар гурӯҳ ҳанӯз иштирокчиён нестанд.",loading:"Боркунии рейтинг…"}};function ph(s){return s===1?"🥇":s===2?"🥈":s===3?"🥉":String(s)}async function _h(s,e){if(!e){s.innerHTML="";return}const{data:t,error:a}=await k.from("group_members").select("group_id, groups(id, name, archived_at)").eq("student_id",e);if(a||!t?.length){s.innerHTML="";return}const r=[];for(const p of t)p.groups&&!p.groups.archived_at&&r.push({id:p.groups.id,name:p.groups.name});if(!r.length){s.innerHTML="";return}let i=r[0].id,n="week",o=!1,c=[],u=!0;const h=async()=>{u=!0,_();const{data:p,error:m}=await k.rpc("get_group_leaderboard",{p_group_id:i,p_period:n});u=!1,c=!m&&Array.isArray(p)?p:[],_()},d=(p,m,f)=>{const b=f?"border-color:var(--gold);background:rgba(228,173,59,.14)":"border-color:var(--border);background:var(--bg)",v=p.is_me?`${p.full_name} (${m.you})`:p.full_name;return`
      <div class="row" style="justify-content:space-between;padding:10px 14px;border-radius:14px;border:1px solid;${b}">
        <div class="row" style="gap:12px;min-width:0">
          <div style="min-width:26px;text-align:center;font-weight:800;font-size:${p.rank<=3?"18px":"15px"}">
            ${ph(p.rank)}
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
    `},_=()=>{const p=xi[G.prefs.lang]||xi.ru,m=r.find(y=>y.id===i)??r[0],f=o?c:c.slice(0,5),b=c.find(y=>y.is_me),v=!o&&b&&!f.some(y=>y.is_me),w=n==="week"?p.weekNote:n==="today"?p.todayNote:p.allNote;s.innerHTML=`
      <section class="card" style="margin-top:16px;margin-bottom:16px">
        <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px">
          <h3 style="margin:0;font-size:19px">🏆 ${l(p.title)} «${l(m.name)}»</h3>
          ${r.length>1?`<select id="lb-group-select" class="admin-select" style="width:auto;padding:4px 10px;font-size:13px">
                   ${r.map(y=>`<option value="${y.id}" ${y.id===i?"selected":""}>${l(y.name)}</option>`).join("")}
                 </select>`:""}
        </div>

        <div class="row" style="gap:6px;margin-bottom:12px;flex-wrap:wrap">
          <button type="button" class="seg-btn ${n==="week"?"active":""}" data-lb-period="week">${l(p.week)}</button>
          <button type="button" class="seg-btn ${n==="today"?"active":""}" data-lb-period="today">${l(p.today)}</button>
          <button type="button" class="seg-btn ${n==="all"?"active":""}" data-lb-period="all">${l(p.all)}</button>
        </div>

        ${u?`<p class="small muted" style="margin:0">${l(p.loading)}</p>`:c.length===0?`<p class="small muted" style="margin:0">${l(p.empty)}</p>`:`
          <div class="list-stack" style="gap:8px">
            ${f.map(y=>d(y,p,y.is_me)).join("")}
            ${v&&b?`<div style="margin-top:4px">${d(b,p,!0)}</div>`:""}
          </div>
          ${c.length>5?`<button type="button" class="btn outline sm" id="lb-toggle-all" style="margin-top:10px;width:100%">
                   ${l(o?p.showTop:`${p.showAll} (${c.length})`)}
                 </button>`:""}
          <p class="small muted" style="margin:10px 0 0">${l(w)}</p>
        `}
      </section>
    `,s.querySelector("#lb-group-select")?.addEventListener("change",y=>{i=y.target.value||r[0].id,o=!1,h()}),s.querySelectorAll("[data-lb-period]").forEach(y=>{y.addEventListener("click",()=>{const S=y.dataset.lbPeriod||"week";S!==n&&(n=S,h())})}),s.querySelector("#lb-toggle-all")?.addEventListener("click",()=>{o=!o,_()})};await h()}const Rn="ar_last_lesson_id",mh="ar_placement_done";function fh(s){try{localStorage.setItem(Rn,String(s))}catch{}}function gh(){try{const s=localStorage.getItem(Rn),e=s?Number(s):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function vh(s,e){const t=e.overview,a=t?.levels??[],r=t?.modules??[],i=t?.chapters??[],n=(t?.lessons??[]).filter(F=>F.status==="published"),o=new Set(n.map(F=>F.id)),c=e.profile,u=Ds(),h=new Set,d=new Set;for(const[F,Q]of Object.entries(u)){const re=Number(F);o.has(re)&&(Q.best_score>=$e&&h.add(re),Q.golden&&d.add(re))}let _=0,p=0,m=!1;if(e.userId){const F=Da(c?.tz||"Europe/Moscow");try{const[Q,re,de,ue]=await Promise.all([k.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),k.from("word_progress").select("stage, known").eq("student_id",e.userId),k.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),k.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",F).maybeSingle()]);for(const he of Q.data??[])o.has(he.lesson_id)&&((he.best_score>=$e||he.completed_at)&&h.add(he.lesson_id),he.golden&&d.add(he.lesson_id));_=(re.data??[]).filter(he=>js(he)).length,p=(de.data??[]).filter(he=>he.passed&&he.exams?.scope!=="placement").length,m=!!ue.data?.completed_at}catch{}}const f=e.progression??null,b=F=>!f||f.unlockedLessonIds.has(F),v=c?.current_level_id?a.find(F=>F.id===c.current_level_id):void 0,w=gh(),y=w&&b(w)?n.find(F=>F.id===w):void 0,S=(()=>{if(!y)return;const F=i.find(re=>re.id===y.chapter_id),Q=F?r.find(re=>re.id===F.module_id):void 0;return Q?a.find(re=>re.id===Q.level_id):void 0})(),T=a.find(F=>r.some(Q=>Q.level_id===F.id)&&(!f||f.unlockedLevelIds.has(F.id))),A=a.find(F=>r.some(Q=>Q.level_id===F.id)),R=(v&&(!f||f.unlockedLevelIds.has(v.id))?v:void 0)??S??T??A??a[0]??null,j=R?r.filter(F=>F.level_id===R.id):[],C=j.flatMap(F=>i.filter(Q=>Q.module_id===F.id).flatMap(Q=>n.filter(re=>re.chapter_id===Q.id))),O=C.filter(F=>h.has(F.id)).length,Z=Math.max(1,C.length),P=C.length>0?Math.min(100,Math.round(O/Z*100)):0,x=C.filter(F=>b(F.id)),U=n.filter(F=>b(F.id));let E;if(y&&!h.has(y.id))E=y;else if(y&&h.has(y.id)){const F=x.findIndex(Q=>Q.id===y.id);F>=0&&(E=x.slice(F+1).find(Q=>!h.has(Q.id))||x.find(Q=>!h.has(Q.id)))}E||(E=x.find(F=>!h.has(F.id))||U.find(F=>!h.has(F.id))||y||x[x.length-1]||U[0]||n[0]);const $=(()=>{const F=C.length>0?C:n,Q=F.filter(ue=>b(ue.id)&&!h.has(ue.id)),re=F.find(ue=>!b(ue.id)),de=[...Q.slice(0,3)];return re&&de.length<3&&de.push(re),de.length>0?de:x.slice(0,3)})(),N=(()=>{try{return localStorage.getItem(mh)==="1"}catch{return!1}})(),D=!c?.placement_completed_at&&!N&&c?.study_mode!=="group"&&h.size===0;let q="Следующий шаг",M=E?E.title:"Выберите модуль для старта",W="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",z="Продолжить урок →",L=()=>{E?e.onOpenLesson(E):e.onOpenStudyAll()};const K=j.flatMap(F=>i.filter(Q=>Q.module_id===F.id)),V=f?K.find(F=>{const Q=f.chapters.get(F.id);return!!(Q&&Q.unlocked&&!Q.completed)}):void 0,J=V?f?.chapters.get(V.id):void 0,se=f?j.find(F=>{const Q=f.modules.get(F.id);return!!(Q&&Q.unlocked&&Q.chaptersOk&&!Q.completed)}):void 0,te=se?f?.modules.get(se.id):void 0,ne=G.prefs.lang,B=F=>I(ne,F);D&&h.size===0?(q=B("home_rec_start_badge"),M=B("home_rec_start_title"),W=B("home_rec_start_desc"),z=B("home_rec_start_cta"),L=e.onOpenPlacement):te?.moduleExamId&&e.onOpenExamId?(q="Рубеж модуля",M=te.moduleExamTitle||"Сдайте итоговый экзамен модуля",W="Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.",z="Сдать экзамен модуля →",L=()=>e.onOpenExamId?.(te.moduleExamId)):V&&J&&J.lessonsOk&&!J.wordsOk?(q="Рубеж главы · Слова",M=`Закрепите 70% слов: ${V.title}`,W=`Все уроки главы сданы! В Практике освоено ${J.wordsPracticed} из ${J.wordsTotal} слов (нужно минимум ${J.wordsRequired}).`,z="Закрепить слова главы →",L=()=>{if(e.onPracticeChapterWords){const F=J.unpracticedWordIds.length>0?J.unpracticedWordIds:J.wordIds;e.onPracticeChapterWords(V.title,F,J.wordIds)}else e.onOpenDailyNorm()}):J&&J.examReady&&!J.examPassed&&J.chapterExamId?(q="Рубеж главы · Экзамен",M=J.chapterExamTitle||"Сдайте экзамен главы",W="Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.",z="Сдать экзамен главы →",L=()=>{e.onOpenExamId?e.onOpenExamId(J.chapterExamId):e.onOpenExams()}):e.userId&&!m?(q=B("home_rec_daily_badge"),M=c?.daily_goal?B("home_rec_daily_title").replace("{n}",String(c.daily_goal)):B("home_rec_daily_setup"),W=B("home_rec_daily_desc"),z=B("home_rec_daily_cta"),L=e.onOpenDailyNorm):C.length>0&&O>=C.length&&(q="Аттестация уровня",M="Все уроки текущего уровня пройдены",W="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",z="Открыть экзамены →",L=e.onOpenExams);const Te=[{label:B("home_lessons_passed"),value:`${h.size} ${d.size>0?`(${B("study_golden")}: ${d.size})`:""}`.trim(),accent:h.size>0},{label:B("home_words_and_exams"),value:`${_} ${B("home_unit_words")} · ${p} ${B("home_unit_exams")}`,accent:_>0||p>0},{label:B("home_streak_and_xp"),value:`${c?.streak??0} ${B("home_unit_days")} · ${c?.xp??0} XP`,accent:(c?.streak??0)>0||(c?.xp??0)>0}],be=c?.role==="teacher"||c?.role==="admin",Re=c?.role==="admin";q==="Следующий шаг"&&(q=B("home_next_step")),z==="Продолжить урок →"&&(z=B("home_continue_lesson"));const ut=(e.profile?.full_name||"").trim().split(/\s+/)[0]||"",Ot=`${B("home_hero_title")}${ut?`, ${ut}`:""}!`;s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${l(e.flash)}</div>`:""}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">${l(B("home_badge"))}</span>
          ${R?`<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   ${l(B("home_cur_level"))}: ${l(R.code)} · ${l(R.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}
                 </span>`:""}
        </div>
        <h1>${l(Ot)}</h1>
        <p class="hero-sub">
          ${l(B("home_hero_sub"))}
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>${l(B("home_progress_level"))} (${l(R?.code||"L1")})</span>
            <b>${O} / ${C.length} · ${P}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${P}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${E?`<button type="button" class="btn gold" id="home-btn-continue" title="${l(E.title)}">
                   ${l(B("home_continue"))}
                 </button>`:`<button type="button" class="btn gold" id="home-btn-study">${l(B("home_goto_study"))}</button>`}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">${l(B("home_daily_norm"))}</button>
          ${D?`<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">${l(B("home_placement"))}</button>`:""}
        </div>
        ${E?`<div class="small" style="margin-top:10px;opacity:0.88">
                 ${l(B("home_cur_lesson"))}: <b>${l(E.title)}</b>
               </div>`:""}
      </div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${m?"ok":""}">${l(B(m?"home_daily_norm_done":"home_daily_norm"))}</span>
          <span class="small muted">${c?.daily_goal?`${c.daily_goal} ${l(B("home_unit_words_day"))}`:""}</span>
        </div>
        <h3 style="margin:10px 0 4px">${l(B(m?"home_great_streak":"home_words_of_day"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${l(B("prac_sub"))}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">${l(B("home_open_words_practice"))}</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${l(q)}</span>
        <h3 style="margin:10px 0 4px">${l(M)}</h3>
        <p class="small muted" style="margin:0 0 12px">${l(W)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${l(z)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">${l(B("home_achievements"))}</span>
        <div class="home-ach-list">
          ${Te.map(F=>`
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

    ${be?`
      <section class="card home-staff-bar">
        <div class="row" style="justify-content:space-between;width:100%">
          <div>
            <b>${l(B(Re?"home_staff_admin":"home_staff_teacher"))}</b>
            <div class="small muted">${l(B(Re?"home_staff_desc_admin":"home_staff_desc_teacher"))}</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">${l(B("home_btn_teacher"))}</button>
            ${Re?`<button type="button" class="btn sm" id="home-open-admin">${l(B("home_btn_admin"))}</button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Текущий уровень обучения и список модулей (п. 6 ТЗ) -->
    ${R?`
      <div class="home-section-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ok">${l(R.code)}${R.cefr_hint?` · ${l(R.cefr_hint)}`:""}</span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${_n(R.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${l(R.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">${l(B("home_all_levels"))}</button>
      </div>

      <div class="modules-grid">
        ${j.map(F=>{const Q=f?.modules.get(F.id),re=!Q||Q.unlocked,de=i.filter(he=>he.module_id===F.id),ue=de.flatMap(he=>n.filter(Pt=>Pt.chapter_id===he.id)),Se=ue.filter(he=>h.has(he.id)).length,He=ue.length>0?Math.round(Se/ue.length*100):0;return`
              <button
                type="button"
                class="card module-card ${re?"":"is-locked"}"
                data-home-module="${F.id}"
                ${re?"":"disabled"}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${de.length} ${l(B("home_unit_ch"))} · ${ue.length} ${l(B("home_unit_les"))}</span>
                  ${re?Q?.completed?`<span class="badge ok">${Ra} <span>${l(B("home_completed"))}</span></span>`:`<span class="badge ${Se>0?"ok":""}">${He}%</span>`:`<span class="badge lock-badge">${ke} <span>${l(B("home_in_order"))}</span></span>`}
                </div>
                <div class="module-card-title">${l(F.title)}</div>
                ${F.title_ar?`<div class="ar module-card-ar">${l(F.title_ar)}</div>`:""}
                ${F.description?`<p class="small muted module-card-desc">${l(F.description)}</p>`:""}
                <div class="module-card-footer">
                  ${!re&&Q?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${ke} <span>${l(Q.lockReason)}</span></div>`:""}
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${He}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">${l(B("home_passed_of"))}: <b>${Se}</b> / ${ue.length}</span>
                    <span class="module-card-cta">${l(B(re?"home_open_module":"home_locked"))}</span>
                  </div>
                </div>
              </button>
            `}).join("")}
      </div>
    `:""}

    <!-- Следующие доступные уроки (п. 6 ТЗ) -->
    ${$.length>0?`
      <div class="home-section-head" style="margin-top:24px">
        <div>
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">${l(B("home_upcoming_title"))}</h2>
          <p class="small muted" style="margin:2px 0 0">${l(B("home_upcoming_sub"))}</p>
        </div>
      </div>
      <div class="list-stack">
        ${$.map(F=>{const Q=f?.lessons.get(F.id),re=!Q||Q.unlocked,de=F.lesson_type==="alphabet"?"Письменность":F.lesson_type==="reading"?"Текст для чтения":"Диалог и практика";return`
              <button
                type="button"
                class="lesson-row-btn ${re?"":"is-locked"}"
                data-home-lesson="${F.id}"
                ${re?"":"disabled"}
              >
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${de}</span>
                    <span class="small muted">~${F.estimated_min} мин</span>
                    ${h.has(F.id)?'<span class="badge ok">Пройден</span>':re?"":`<span class="badge lock-badge">${ke} <span>Следующий по очереди</span></span>`}
                  </div>
                  <div class="lesson-row-title">${l(F.title)}</div>
                  ${F.title_ar?`<div class="ar small muted lesson-row-ar">${l(F.title_ar)}</div>`:""}
                  ${!re&&Q?.lockReason?`<div class="small muted" style="margin-top:3px">${l(Q.lockReason)}</div>`:""}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">${re?"→":ke}</span>
              </button>
            `}).join("")}
      </div>
    `:""}
  `,s.querySelector("#home-btn-continue")?.addEventListener("click",()=>{E&&e.onOpenLesson(E)}),s.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),s.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),s.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),s.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),s.querySelector("#widget-rec-action")?.addEventListener("click",L),s.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),s.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),s.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.());const Je=s.querySelector("#home-group-leaderboard-slot");Je&&e.userId&&_h(Je,e.userId),s.querySelectorAll("[data-home-module]").forEach(F=>{F.addEventListener("click",()=>{const Q=Number(F.dataset.homeModule);f&&f.modules.get(Q)?.unlocked===!1||R&&Q&&e.onOpenModuleInStudy(R.id,Q)})}),s.querySelectorAll("[data-home-lesson]").forEach(F=>{F.addEventListener("click",()=>{const Q=Number(F.dataset.homeLesson);if(f&&f.lessons.get(Q)?.unlocked===!1)return;const re=n.find(de=>de.id===Q);re&&e.onOpenLesson(re)})})}const Vt="https://live.darulmaarif.ru";async function bh(){const{data:s}=await k.from("app_settings").select("value").eq("key","live_server_url").maybeSingle(),e=s?.value?.trim();return e?e.replace(/\/+$/,""):Vt}async function yh(s){const{data:e,error:t}=await k.rpc("set_live_server_url",{p_url:s});if(t)throw t;return String(e||Vt)}async function wh(){const{data:s,error:e}=await k.rpc("live_whoami");if(e)throw e;return s??null}async function qa(){const{data:s,error:e}=await k.rpc("live_audience_get");if(e)throw e;const t=s??{};return{male:t.male??{mode:"all",students:[]},female:t.female??{mode:"all",students:[]}}}async function kh(s,e,t){const{error:a}=await k.rpc("live_audience_set",{p_section:s,p_mode:e,p_ids:e==="selected"?t:[]});if(a)throw a}async function xh(s){const{data:e,error:t}=await k.rpc("live_notify",{p_title:s.title,p_body:s.body,p_section:s.section});if(t)throw t;const r=(Array.isArray(e)?e:[]).reduce((i,n)=>i+Number(n.count??0),0);return(async()=>{try{const i=await qa(),n=u=>u.students.filter(h=>u.mode==="all"||h.on).map(h=>h.id),o=new Set;(s.section==="male"||s.section===null)&&n(i.male).forEach(u=>o.add(u)),(s.section==="female"||s.section===null)&&n(i.female).forEach(u=>o.add(u));const c=[...o];c.length>0&&await k.functions.invoke("send-push",{body:{student_ids:c,title:s.title,body:s.body,data:{target:"live"}}})}catch{}})(),r}function $h(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class Sh{liveFrame=null;liveOrigin=Vt;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,t=!1){if(!(e===this.keepAwakeActive&&!t)){this.keepAwakeActive=e;try{const a=window.Capacitor?.Plugins?.KeepAwake;a&&(e?await a.keepAwake():await a.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const a=this.wakeLock;this.wakeLock=null,await a.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await k.auth.getSession(),t=e.session?.access_token;t&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:t},this.liveOrigin)}catch{}}async mount(e,t){if(this.unmount(),!t.userId||!t.profile){e.innerHTML=`
        <section class="card" style="max-width:580px;margin:0 auto;text-align:center">
          <div style="font-size:38px;margin-bottom:6px">📹</div>
          <h2 style="margin:0 0 8px">Онлайн-уроки и Видеокласс</h2>
          <p class="small muted" style="margin:0 0 16px">
            Войдите в свой аккаунт Arabic Room, чтобы подключаться к живым онлайн-урокам с преподавателем.
          </p>
          <button type="button" class="btn" id="live-signin-btn">Войти в аккаунт</button>
        </section>
      `,e.querySelector("#live-signin-btn")?.addEventListener("click",t.onRequireSignIn);return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const a=t.profile.role==="admin",r=a||t.profile.role==="teacher";let i=Vt,n=null;try{[i,n]=await Promise.all([bh(),wh()])}catch(p){e.innerHTML=`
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
        `;return}}try{this.liveOrigin=new URL(i).origin}catch{this.liveOrigin=Vt}const o=$h()?"camera; microphone; autoplay; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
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
    `;const c=e.querySelector("#live-iframe-host");if(c){const p=document.createElement("iframe");p.title=r?"Видеокласс":"Прямой эфир",p.allow=o,p.src=`${i}/`,c.appendChild(p),this.liveFrame=p,p.addEventListener("load",()=>{this.sendVkAuthToken()})}this.boundOnMessage=p=>{if(p.origin!==this.liveOrigin||!this.liveFrame||p.source!==this.liveFrame.contentWindow||!p.data)return;const m=p.data.type;m==="vk-ready"?this.sendVkAuthToken():m==="vk-need-auth"&&k.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken())},window.addEventListener("message",this.boundOnMessage);const{data:u}=k.auth.onAuthStateChange(p=>{(p==="TOKEN_REFRESHED"||p==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>u.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",t.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${i}/`)});const h=e.querySelector("#live-stage-wrap"),d=e.querySelector("#live-exit-fs"),_=p=>{this.fullscreenMode=p,h?.classList.toggle("fullscreen",p),document.body.classList.toggle("live-fullscreen-on",p),d&&(d.hidden=!p)};e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{_(!this.fullscreenMode)}),d?.addEventListener("click",()=>_(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async p=>{p.preventDefault();const m=new FormData(p.target),f=String(m.get("url")||"").trim();if(f)try{const b=await yh(f);this.flash=`✓ Адрес видеосервера обновлён: ${b}`,await this.mount(e,t)}catch(b){this.flash=`Ошибка сохранения адреса: ${b.message}`,await this.mount(e,t)}})}}const $i=[{key:"listening",icon:th,titleKey:"skill_listening",descKey:"skill_listening_desc"},{key:"speaking",icon:sh,titleKey:"skill_speaking",descKey:"skill_speaking_desc"},{key:"reading",icon:ah,titleKey:"skill_reading",descKey:"skill_reading_desc"},{key:"writing",icon:rh,titleKey:"skill_writing",descKey:"skill_writing_desc"},{key:"grammar_vocab",icon:ih,titleKey:"skill_grammar",descKey:"skill_grammar_desc"}];function Eh(s,e){const t=G.prefs.lang,a=i=>I(t,i);if(e.subTab==="skills"&&e.activeSkill){const i=$i.find(o=>o.key===e.activeSkill);s.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">${l(a("prac_back_all"))}</button>
        <span class="badge ok">${l(i?a(i.titleKey):"")}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `,s.querySelector("#practice-skill-back")?.addEventListener("click",e.onClearActiveSkill);const n=s.querySelector("#practice-skill-runner");n&&new rs().mount(n,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}s.innerHTML=`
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
      ${$i.map(i=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${i.icon}</div>
          <h3>${l(a(i.titleKey))}</h3>
          <p class="small muted" style="margin:6px 0 14px">${l(a(i.descKey))}</p>
          <button type="button" class="btn outline sm" data-start-skill="${i.key}">${l(a("prac_start_ex"))}</button>
        </article>
      `).join("")}
    </div>
  `,r.querySelectorAll("[data-start-skill]").forEach(i=>{i.addEventListener("click",()=>{e.onStartSkill(i.dataset.startSkill)})})}}class Th{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,t){const a=G.prefs.lang,r=i=>I(a,i);e.innerHTML=`<div class="card"><p class="muted" style="margin:0">${l(r("srs_loading"))}</p></div>`;try{let i=await ri(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null);const n=async()=>{await t.onProfileUpdated(),i=await ri(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null),o()},o=()=>{const c=i.words.filter(_=>$a(i.progressMap.get(_.id))),u=i.words.filter(_=>i.favorites.has(_.id)),h=i.words.filter(_=>{const p=i.progressMap.get(_.id);return!!(p&&p.stage>0&&p.stage<3&&!p.known)}),d=i.words.filter(_=>js(i.progressMap.get(_.id)));e.innerHTML=`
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
        `,this.bindEvents(e,i,t,o,n,{favWords:u,difficultWords:c,learningWords:h,learnedWords:d})};o()}catch(i){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${l(i.message)}</p></div>`}}renderDailyNormCard(e,t){const a=t.profile?.daily_goal||null,r=Math.max(1,ia(e.words,e.progressMap));if(!a||this.choosingGoal){const T=G.prefs.lang,A=R=>I(T,R);return`
        <section class="card srs-norm-card">
          <span class="badge warn">${l(A("home_daily_norm"))}</span>
          <h2 style="margin:10px 0 6px;font-size:22px">${l(A("srs_how_many_words"))}</h2>
          <p class="muted small" style="margin:0 0 14px">
            ${l(A("srs_pick_tier_sub"))}
          </p>

          <div class="srs-goals-grid">
            ${Md.map(R=>{const j=R.goal===3?A("srs_tier_3"):R.goal===5?A("srs_tier_5"):R.goal===7?A("srs_tier_7"):A("srs_tier_10");return`
              <button
                type="button"
                class="srs-goal-card ${a===R.goal?"active":""}"
                data-pick-goal="${R.goal}"
              >
                <b style="font-size:18px">${l(j)}</b>
                <span style="font-weight:600">${R.goal} ${l(A("home_unit_words_day"))}</span>
                <span class="small muted">
                  ${l(A("srs_approx_min").replace("{m}",String(R.minutes)))} · ${Math.ceil(r/R.goal)} ${l(A("home_unit_days"))}
                </span>
              </button>
            `}).join("")}
          </div>

          ${a?`<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">${l(A("srs_cancel"))}</button></div>`:""}
        </section>
      `}const i=G.prefs.lang,n=T=>I(i,T),o=T=>n(T===3?"srs_tier_3":T===5?"srs_tier_5":T===7?"srs_tier_7":"srs_tier_10"),c=T=>T==="intro"?n("srs_step_intro"):T==="speak"?n("srs_step_speak"):T==="practice"?n("srs_step_practice"):T==="review"?n("srs_step_review"):T==="final"?n("srs_step_final"):zd[T]||T,u=e.words.filter(T=>js(e.progressMap.get(T.id))).length,h=e.words.filter(T=>Dd(e.progressMap.get(T.id))).length,d=Ft(e.words,e.progressMap,e.todayStr,999).length,_=e.todayLog,p=`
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
        ${d>0?`<span class="badge ${d>ws?"danger-badge":"warn"}">${l(n("srs_waiting_review"))}: <b>${d}</b></span>`:`<span class="badge ok">${l(n("srs_no_reviews"))}</span>`}
      </div>
      ${d>ws?`<p class="muted small" style="margin:8px 0 0">
               ${l(n("srs_waiting_review"))}: ${d}
             </p>`:""}
    `;if(_?.completed_at){const T=ia(e.words,e.progressMap)>0&&d<=ws;return`
        <section class="card srs-norm-card">
          ${p}
          <div style="margin-top:12px">
            <span class="badge ok">${l(n("srs_norm_done_badge"))}</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            ${_.new_ids.length} / ${_.review_ids.length}${_.accuracy!=null?` · ${_.accuracy}%`:""}
          </h3>
          ${m}
          ${T?`<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">${l(n("srs_extra_3"))}</button>
                 </div>`:""}
        </section>
      `}let f=0,b=0,v=[];if(_?(f=_.new_ids.length,b=_.review_ids.length,v=Sa(_.new_ids,_.review_ids).map(T=>[c(T),!!_.steps[T]])):(f=ks(e.words,e.progressMap,ni(a,d)).length,b=Ft(e.words,e.progressMap,e.todayStr,ai[a]).length,v=Sa(Array.from({length:f},(T,A)=>A),Array.from({length:b},(T,A)=>A)).map(T=>[c(T),!1])),f===0&&b===0){const T=e.totalProgramWords>e.words.length;return`
        <section class="card srs-norm-card">
          ${p}
          <h3 style="margin:14px 0 4px">${T?"Все слова открытых уроков уже взяты в изучение!":"Все доступные слова программы освоены!"}</h3>
          <p class="muted small" style="margin:0">${T?"Сдайте следующий урок в разделе «Обучение», чтобы открыть новую порцию слов, или возвращайтесь завтра на интервальное повторение.":"Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра."}</p>
          ${m}
        </section>
      `}const w=v.filter(([,T])=>T).length,y=Math.max(1,v.length),S=2*Math.PI*34;return`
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
                stroke-dasharray="${S*w/y} ${S}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${w}/${y}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              ${l(b>0?n("srs_today_plan_rev").replace("{n}",String(f)).replace("{r}",String(b)):n("srs_today_plan").replace("{n}",String(f)))}
            </h3>
            <p class="muted small" style="margin:0">${l(n("srs_pass_steps_hint"))}</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${v.map(([T,A])=>`
            <span class="srs-step-chip ${A?"done":""}">
              <i>${A?"✓":"•"}</i> ${l(T)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${l(w>0?n("srs_continue_norm"):n("srs_start_norm"))}
        </button>

        ${m}
      </section>
    `}renderTrainingOfDayCard(e,t){const a=o=>I(G.prefs.lang,o),r=oi(e),i=!!e.todayTraining,n=r.length;return`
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
    `}renderPersonalDictionary(e,t,a){const r=this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:e.words,i=this.searchQuery.trim().toLowerCase(),n=i?r.filter(c=>c.ru.toLowerCase().includes(i)||c.ar_vocalized.includes(i)||c.ar_plain.includes(i)||c.root&&c.root.includes(i)||c.transcription&&c.transcription.toLowerCase().includes(i)):r,o=c=>I(G.prefs.lang,c);return`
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
    `}renderWordCard(e,t,a,r){const i=c=>I(G.prefs.lang,c);let n=`<span class="badge">${l(i("srs_badge_new"))}</span>`;t?.known||t&&t.stage>=3?n=`<span class="badge ok">${l(i("srs_badge_learned"))}${t.interval_days?` · ${t.interval_days} ${l(i("home_unit_days"))}`:""}</span>`:t&&t.stage>0&&(n=`<span class="badge warn">${l(i("srs_badge_stage"))} ${t.stage}/5${t.next_review?` · ${l(i("srs_badge_rev"))} ${t.next_review.slice(5)}`:""}</span>`);const o=$a(t)?`<span class="badge danger-badge">${l(i("srs_badge_hard"))}</span>`:"";return`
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
              ${pe}
            </button>
          </div>
        </div>

        <div class="ar vocab-ar">${l(oe(e.ar_vocalized,r))}</div>
        ${e.transcription?`<div class="small muted">[${l(e.transcription)}]</div>`:""}
        <div class="vocab-ru">${l(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${l(Ua(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>${l(i("srs_root"))}: <b class="ar">${l(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>${l(i("srs_plural"))}: <b class="ar">${l(oe(e.plural_ar,r))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,t,a){const r=h=>I(G.prefs.lang,h),i=Math.max(1,e.words.length),n=Math.max(0,e.words.length-a.learningCount-a.learnedCount),o=e.history.filter(h=>h.is_correct).length,c=e.history.length>0?Math.round(o/e.history.length*100):100,u=new Map(e.words.map(h=>[h.id,h]));return`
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
                        <td class="ar" style="font-size:21px">${l(d?oe(d.ar_vocalized,t.harakatMode):"—")}</td>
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
    `}bindEvents(e,t,a,r,i,n){e.querySelectorAll("[data-srs-sub]").forEach(u=>{u.addEventListener("click",()=>{this.subTab=u.dataset.srsSub||"dictionary",r()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",a.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,r()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,r()}),e.querySelectorAll("[data-pick-goal]").forEach(u=>{u.addEventListener("click",async()=>{if(!a.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",a.onRequireSignIn();return}const h=Number(u.dataset.pickGoal);try{await Bd(h),this.choosingGoal=!1,this.flash=t.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${h} ${Ud(h,["новое слово","новых слова","новых слов"])} в день!`,await i()}catch(d){this.flash=`Ошибка сохранения уровня: ${d.message}`,await i()}})});const o=()=>{const u=ks(t.words,t.progressMap,3,t.todayLog?.new_ids??[]);if(!u.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,a);return}Ht.openDailyNorm({log:{student_id:a.studentId||"",day:t.todayStr,goal:3,new_ids:u.map(h=>h.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:t.words,harakatMode:a.harakatMode,currentStreak:a.profile?.streak??0,onFinished:i})};e.querySelector("#srs-start-extra")?.addEventListener("click",o),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!a.studentId||!a.profile?.daily_goal){a.onRequireSignIn();return}try{let u=t.todayLog;if(!u){const h=a.profile.daily_goal,d=Ft(t.words,t.progressMap,t.todayStr,999).length,_=ks(t.words,t.progressMap,ni(h,d)),p=Ft(t.words,t.progressMap,t.todayStr,ai[h]);u=await Fd(_.map(m=>m.id),p.map(m=>m.id))}Ht.openDailyNorm({log:u,extraMode:!1,allWords:t.words,harakatMode:a.harakatMode,currentStreak:a.profile.streak,onFinished:i,onStartExtra:ia(t.words,t.progressMap)>u.new_ids.length?o:void 0})}catch(u){this.flash=`Не удалось запустить норму: ${u.message}`,await i()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const u=oi(t);u.length&&Ht.openWorkout({title:I(G.prefs.lang,"srs_train_badge"),targetWords:u,allWords:t.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!t.todayTraining,studentSignedIn:!!a.studentId,onFinished:i})}),e.querySelectorAll("[data-dict-filter]").forEach(u=>{u.addEventListener("click",()=>{this.filter=u.dataset.dictFilter||"all",r()})});const c=e.querySelector("#srs-dict-search");c?.addEventListener("input",()=>{this.searchQuery=c.value;const u=c.selectionStart??this.searchQuery.length;r();const h=e.querySelector("#srs-dict-search");h&&(h.focus(),h.setSelectionRange(u,u))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const h=(this.filter==="favorites"?n.favWords:this.filter==="difficult"?n.difficultWords:this.filter==="learning"?n.learningWords:this.filter==="learned"?n.learnedWords:t.words).slice(0,12);h.length<2||Ht.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:h,allWords:t.words,harakatMode:a.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!a.studentId,onFinished:i})}),e.querySelectorAll("[data-dict-say]").forEach(u=>{u.addEventListener("click",()=>{const h=t.words.find(d=>d.id===Number(u.dataset.dictSay));h&&ie.speakArabic(h.ar_vocalized,"m",h.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(u=>{u.addEventListener("click",async()=>{const h=Number(u.dataset.toggleFav),d=t.favorites.has(h),_=await vn(a.studentId,h,d);_?t.favorites.add(h):t.favorites.delete(h),u.textContent=_?"★":"☆",u.classList.toggle("fav-active",_)})})}}async function Ah(s,e){let t={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},a=null,r=[],i={},n=null,o={};const c=async()=>{t=await _u(e.studentId),i={};for(const[h,d]of Object.entries(t.writtenSubs))d.files?.length&&(i[h]=await Sn(d.files))},u=()=>{if(a){const h=a;s.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${l(Lt[h.type])}</span>
              <h3 style="margin:6px 0 0">${l(h.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,s.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{a=null,u()});const d=s.querySelector("#hw-runner-slot");d&&new rs().mount(d,{exercises:r,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(_,p)=>{await gu(h.id,_,p),a=null,n=`✓ Домашнее задание «${h.title}» сдано (${_}%)! Начислено +25 XP за первое выполнение.`,await c(),u(),await e.onChanged()}});return}s.innerHTML=`
      ${n?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${l(n)}</b></div>`:""}

      <div class="srs-top-cards" style="margin-bottom:16px">
        <!-- Мои группы + Вход по коду приглашения -->
        <section class="card">
          <h3 style="margin:0 0 8px">${l(I(G.prefs.lang,"hw_group_title"))}</h3>
          ${t.groups.length===0?`<p class="small muted" style="margin:0 0 12px">
                   ${l(I(G.prefs.lang,"hw_group_solo_desc"))}
                 </p>`:`
                <div class="list-stack" style="margin-bottom:12px">
                  ${t.groups.map(h=>`
                    <div class="admin-item-row" style="padding:10px 12px">
                      <div>
                        <b>${l(h.name)}</b>
                        <div class="small muted">${l(xs(h.section))}</div>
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
              placeholder="${l(I(G.prefs.lang,"hw_group_code_ph"))}"
              maxlength="12"
              class="admin-select"
              style="width:170px;text-transform:uppercase;font-weight:700"
            />
            <button class="btn sm" type="submit">${l(I(G.prefs.lang,"hw_group_join"))}</button>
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
            ${t.assignments.map(h=>{const d=t.groups.find(p=>p.id===h.group_id)?.name||"Группа";if(h.type==="written"){const p=t.writtenSubs[h.id],m=i[h.id]??[],f=t.refs[h.id],b=p?p.status==="checked"?'<span class="badge ok">✓ Зачтено преподавателем</span>':p.status==="redo"?'<span class="badge danger-badge">↻ Отправлено на доработку</span>':'<span class="badge">⏳ Отправлено на проверку</span>':'<span class="badge">Не сдано</span>';return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${l(d)}</span>
                          <span class="badge">${l(Lt[h.type])}</span>
                          ${h.due_date?`<span class="small muted">Срок: <b>${l(h.due_date)}</b></span>`:""}
                        </div>
                        ${b}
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
                        <span class="badge">${l(Lt[h.type])}</span>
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
    `,s.querySelectorAll("[data-leave-group]").forEach(h=>{h.addEventListener("click",async()=>{const d=h.dataset.leaveGroup||"",_=h.dataset.groupName||"группы";window.confirm(`Покинуть учебную группу «${_}»?`)&&(await mu(d),n=`Вы покинули группу «${_}».`,await c(),u(),await e.onChanged())})}),s.querySelectorAll("[data-start-hw-quiz]").forEach(h=>{h.addEventListener("click",async()=>{const d=h.dataset.startHwQuiz||"",_=t.assignments.find(p=>p.id===d);if(_){h.setAttribute("disabled","true"),h.textContent="Загрузка заданий…";try{delete o[d];const p=await fu(d);if(!p.length){o[d]="В выбранном уроке пока нет опубликованных тестовых упражнений.",u();return}a=_,r=p,u()}catch(p){o[d]=`Ошибка загрузки задания: ${p.message}`,u()}}})}),s.querySelectorAll(".form-submit-written").forEach(h=>{h.addEventListener("submit",async d=>{d.preventDefault();const _=h.dataset.asgId||"",p=h.querySelector('textarea[name="note"]'),m=h.querySelector('input[type="file"]'),f=h.querySelector('button[type="submit"]'),b=(p?.value||"").trim(),v=m?.files,w=t.writtenSubs[_]?.files??[];if(!b&&(!v||v.length===0)&&w.length===0){o[_]="Напишите ответ или прикрепите хотя бы одно фото тетради.",u();return}f&&(f.disabled=!0,f.textContent="Загрузка файлов в защищённое хранилище…");try{let y=[...w];if(v&&v.length>0){const S=await vu(e.studentId,_,v);y=[...w,...S].slice(-10)}await bu({assignmentId:_,note:b,files:y}),o[_]="✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!",await c(),u(),await e.onChanged()}catch(y){o[_]=`Не удалось отправить работу: ${y.message}`,u()}})})};await c(),u()}const Lh={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function Rh(s,e){const t=e.profile,a=e.overview,r=Da(t?.tz||"Europe/Moscow"),[i,n,o,c,u]=await Promise.all([k.from("lesson_progress").select("*").eq("student_id",e.userId),k.from("word_progress").select("*").eq("student_id",e.userId),k.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),k.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),k.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",r).maybeSingle()]),h=Ds(),d=i.data??[],_=(a?.lessons??[]).filter(q=>q.status==="published"),p=new Set(_.map(q=>q.id)),m=new Set,f=new Set;for(const[q,M]of Object.entries(h)){const W=Number(q);p.has(W)&&(M.best_score>=$e&&m.add(W),M.golden&&f.add(W))}for(const q of d)p.has(q.lesson_id)&&((q.best_score>=$e||q.completed_at)&&m.add(q.lesson_id),q.golden&&f.add(q.lesson_id));const b=Math.max(1,_.length),v=Math.min(100,Math.round(m.size/b*100)),w=n.data??[],y=w.filter(q=>js(q)).length,S=w.filter(q=>q.stage>0&&q.stage<3&&!q.known).length,T=o.data??[],A=T.filter(q=>q.passed&&q.exams?.scope!=="placement").length,R=c.data??[],j=R.filter(q=>q.day===r).reduce((q,M)=>q+M.amount,0),C=a?.levels.find(q=>q.id===t?.current_level_id)||a?.levels.find(q=>q.number===1)||a?.levels.find(q=>q.number===0)||null,O=a?.modules.find(q=>q.id===t?.current_module_id)||a?.modules.find(q=>q.level_id===C?.id)||null,Z=G.prefs.lang,P=q=>I(Z,q),x=q=>q==="norm"?P("src_norm"):q==="training"?P("src_training"):q==="lesson_check"?P("src_lesson"):q==="skill"?P("src_skill"):q==="exam"?P("src_exam"):q==="hw"?P("src_hw"):Lh[q]||q,U=[{title:P("ach_1_t"),sub:P("ach_1_s"),unlocked:m.size>=1},{title:P("ach_2_t"),sub:P("ach_2_s"),unlocked:f.size>=1},{title:P("ach_3_t"),sub:P("ach_3_s"),unlocked:(t?.streak??0)>=3},{title:P("ach_4_t"),sub:P("ach_4_s"),unlocked:y>=25},{title:P("ach_5_t"),sub:P("ach_5_s"),unlocked:A>=1},{title:P("ach_6_t"),sub:P("ach_6_s"),unlocked:m.size>=12}],E=t?.role==="teacher"||t?.role==="admin",$=t?.role==="admin",N=$?P("role_admin"):t?.role==="teacher"?P("role_teacher"):P("role_student");s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${l(e.flash)}</div>`:""}

    <!-- Шапка профиля -->
    <section class="card" style="margin-bottom:16px">
      <div>
        <div class="row" style="gap:8px">
          <span class="badge ok">${l(t?.study_mode==="group"?P("prof_mode_group"):P("prof_mode_solo"))}</span>
          <span class="badge">${l(N)}</span>
        </div>
        <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${l(t?.full_name||e.userEmail)}</h1>
        <p class="small muted" style="margin:0">${l(e.userEmail)}</p>
        <p class="small muted" style="margin:4px 0 0">
          ${l(P("home_cur_level"))}: <b style="color:var(--ink)">${l(C?.title||"L1")}</b>
          ${O?` · ${l(P("study_module_word"))}: <b style="color:var(--ink)">${l(O.title)}</b>`:""}
        </p>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>${l(P("prof_total_prog"))}</span>
          <b>${m.size} / ${_.length} (${v}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${v}%"></div></div>
      </div>
    </section>

    ${E?`
      <!-- Ролевая панель управления (отображается ТОЛЬКО преподавателю и администратору — п. 5 ТЗ) -->
      <section class="card" style="margin-bottom:16px;border-color:var(--brand)">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div>
            <span class="badge ok">${l(P("prof_staff_badge"))}</span>
            <h3 style="margin:8px 0 4px">${l(P($?"prof_staff_title_admin":"home_btn_teacher"))}</h3>
            <p class="small muted" style="margin:0">
              ${l(P($?"prof_staff_desc_admin":"prof_staff_desc_teacher"))}
            </p>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="prof-open-teacher">
              ${An} <span>${l(P("home_btn_teacher"))}</span>
            </button>
            ${$?`<button type="button" class="btn sm" id="prof-open-admin">
                     ${Ln} <span>${l(P("home_btn_admin"))}</span>
                   </button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Статистика обучения -->
    <div class="grid" style="margin-top:0;margin-bottom:16px">
      <div class="card">
        <div class="small muted">${l(P("home_lessons_passed"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${m.size}</div>
        <div class="small muted">${l(P("prof_golden_lessons"))}: <b>${f.size}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${l(P("prof_vocab_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--ok);margin:4px 0">${y}</div>
        <div class="small muted">${l(P("prof_vocab_sub"))}: <b>${S}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${l(P("prof_exams_title"))}</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${A}</div>
        <div class="small muted">${l(P("prof_exams_sub"))}: <b>${T.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">${l(P("prof_activity_title"))}</div>
        <div style="font-size:28px;font-weight:800;color:var(--brand);margin:4px 0">${t?.streak??0} ${l(P("home_unit_days"))}</div>
        <div class="small muted">${l(P("prof_activity_sub").replace("{x}",String(t?.xp??0)).replace("{t}",String(j)))}</div>
      </div>
    </div>

    <!-- Достижения ученика -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0">${l(P("prof_achievements"))}</h3>
        <span class="badge ok">${l(P("prof_opened_of"))}: ${U.filter(q=>q.unlocked).length} / ${U.length}</span>
      </div>
      <div class="ach-grid">
        ${U.map(q=>`
          <div class="ach-chip ${q.unlocked?"unlocked":""}">
            <div class="ach-dot">${q.unlocked?"✓":"•"}</div>
            <div>
              <div class="ach-title">${l(q.title)}</div>
              <div class="small muted">${l(q.sub)}</div>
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
          <span style="font-size:18px;font-weight:800">${l(P("prof_history_title"))}</span>
          <span class="badge">${R.length} ▾</span>
        </summary>
        <div style="margin-top:12px">
          ${R.length===0&&T.length===0?`<p class="small muted" style="margin:0">${l(P("prof_history_empty"))}</p>`:`
            <div class="list-stack" id="cab-history-list">
              ${R.map((q,M)=>{const W=new Date(q.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});return`
                    <div class="admin-item-row" ${M>=5?'data-hist-extra="1" style="display:none;padding:10px 12px"':'style="padding:10px 12px"'}>
                      <div>
                        <b>${l(x(q.source))}</b>
                        <div class="small muted">${l(W)}</div>
                      </div>
                      <span class="badge ok">+${q.amount} XP</span>
                    </div>
                  `}).join("")}
            </div>
            ${R.length>5?`<button type="button" class="btn outline sm" id="cab-history-more" style="margin-top:10px;width:100%">Показать все (${R.length})</button>`:""}
          `}
        </div>
      </details>
    </section>
  `,s.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),s.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),s.querySelector("#cab-history-more")?.addEventListener("click",q=>{s.querySelectorAll('[data-hist-extra="1"]').forEach(M=>{M.style.display=""}),q.currentTarget.remove()});const D=s.querySelector("#student-groups-hw-slot");D&&await Ah(D,{studentId:e.userId,harakatMode:t?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}function ye(s,e){let t=I(document.documentElement.lang,s);if(e)for(const[a,r]of Object.entries(e))t=t.replace(`{${a}}`,r);return t}class qh{selectedIndex=0;selectedForm="isolated";mount(e,t){const a=t.letters??[],r=t.harakat??[],i=t.audio_map??{};if(!a.length){e.innerHTML=`<p class="muted">${l(ye("alpha_empty"))}</p>`;return}const n=()=>{const o=a[this.selectedIndex]||a[0],c=[["isolated",ye("alpha_form_isolated")],["initial",ye("alpha_form_initial")],["medial",ye("alpha_form_medial")],["final",ye("alpha_form_final")]],u=o.forms[this.selectedForm];e.innerHTML=`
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
                ${pe} <span>${l(o.name_ru)} (${l(o.name_ar)})</span>
              </button>
            </div>
            <div class="alpha-details">
              <div class="row">
                <span class="badge ${o.connects_left?"ok":"warn"}">
                  ${l(o.connects_left?ye("alpha_connects_both"):ye("alpha_no_connect_left"))}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">${l(ye("alpha_sound_prefix"))}: ${l(o.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${l(o.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">${l(ye("alpha_positions_title"))}</div>
              <div class="forms-grid">
                ${c.map(([d,_])=>`
                  <button type="button" class="form-box ${this.selectedForm===d?"active":""}" data-form-key="${d}">
                    <span class="ar form-glyph">${l(o.forms[d])}</span>
                    <span class="small muted">${l(_)}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">${l(ye("alpha_syllables_title"))}</div>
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
              <h3 style="margin:0">${l(ye("alpha_tracing_title"))}</h3>
              <p class="small muted" style="margin:2px 0 0">${l(ye("alpha_tracing_hint",{g:u}))}</p>
            </div>
            <div class="row">
              <button type="button" class="btn outline sm" id="canvas-clear">${l(ye("alpha_clear_sheet"))}</button>
            </div>
          </div>
          <div class="canvas-wrap">
            <canvas id="trace-canvas" width="640" height="220"></canvas>
          </div>
        </div>

        ${r.length?`
          <h3 style="margin:22px 0 10px">${l(ye("alpha_harakat_title"))}</h3>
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
      `,e.querySelectorAll("[data-letter-idx]").forEach(d=>{d.addEventListener("click",()=>{this.selectedIndex=Number(d.dataset.letterIdx||0),this.selectedForm="isolated",n()})}),e.querySelectorAll("[data-form-key]").forEach(d=>{d.addEventListener("click",()=>{this.selectedForm=d.dataset.formKey||"isolated",n()})}),e.querySelectorAll("[data-speak]").forEach(d=>{d.addEventListener("click",()=>{const _=d.dataset.speak||"";ie.speakArabic(_,"m",i[_]||null)})});const h=e.querySelector("#trace-canvas");h&&(this.initTracingCanvas(h,u),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(h,u)}))};n()}initTracingCanvas(e,t){const a=e.getContext("2d");if(!a)return;const r=e.width,i=e.height;a.clearRect(0,0,r,i),a.save(),a.strokeStyle="rgba(15, 110, 86, 0.25)",a.setLineDash([8,6]),a.lineWidth=2,a.beginPath(),a.moveTo(32,i*.68),a.lineTo(r-32,i*.68),a.stroke(),a.setLineDash([]),a.fillStyle="rgba(15, 110, 86, 0.55)",a.font="600 13px Manrope, sans-serif",a.textAlign="right",a.fillText(ye("alpha_rtl_arrow"),r-36,26),a.fillStyle="rgba(15, 110, 86, 0.16)",a.font='700 126px "Noto Naskh Arabic", "Amiri", serif',a.textAlign="center",a.textBaseline="alphabetic",a.direction="rtl",a.fillText(t,r/2,i*.68),a.restore();let n=!1;const o=u=>{const h=e.getBoundingClientRect();return{x:(u.clientX-h.left)*e.width/h.width,y:(u.clientY-h.top)*e.height/h.height}};e.onpointerdown=u=>{n=!0,e.setPointerCapture(u.pointerId);const h=o(u);a.strokeStyle="#0f6e56",a.lineWidth=7,a.lineCap="round",a.lineJoin="round",a.beginPath(),a.moveTo(h.x,h.y)},e.onpointermove=u=>{if(!n)return;const h=o(u);a.lineTo(h.x,h.y),a.stroke()};const c=()=>{n=!1};e.onpointerup=c,e.onpointercancel=c}}class Ih{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;playingSectionId=null;activeLineId=null;mount(e,t){this.harakat=t.initialHarakat,this.tab="main",this.rootFilter=null;const{bundle:a}=t,r=a.lesson.lesson_type==="alphabet",i=a.sections.some(_=>_.kind==="dialog"),n=a.sections.some(_=>_.kind==="text")||a.lesson.lesson_type==="reading",o=G.prefs.lang,c=_=>I(o,_),u=c(r?"les_tab_alphabet":n&&!i?"les_tab_reading":n&&i?"les_tab_dialog_text":"les_tab_dialog"),h=new Map(t.characters.map(_=>[_.id,_])),d=()=>{ie.stop(),this.playingSectionId=null,this.activeLineId=null;const _=[["main",u],["vocabulary",`${c("les_tab_vocab")} (${a.words.length})`],["grammar",c("les_tab_grammar")],["exercises",`${c("les_tab_exercises")} (${a.exercises.length})`],["final_check",c("les_tab_final")]];e.innerHTML=`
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
          ${a.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${l(oe(a.lesson.title_ar,this.harakat))}</div>`:""}
          ${a.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${l(a.lesson.summary)}</p>`:""}
        </section>

        ${a.sources.length?this.renderIslamicSources(a.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${_.map(([m,f])=>`<button type="button" class="ltab ${this.tab===m?"active":""}" data-ltab="${m}">${f}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{ie.stop(),t.onBack()}),e.querySelectorAll("[data-harakat]").forEach(m=>{m.addEventListener("click",()=>{this.harakat=m.dataset.harakat||"full",d()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,d()}),e.querySelectorAll("[data-ltab]").forEach(m=>{m.addEventListener("click",()=>{this.tab=m.dataset.ltab||"main",d()})}),e.querySelectorAll("[data-speak-source]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.speakSource||"",b=m.dataset.sourceAudio||null,v=m.dataset.sourceType==="quran";ie.speakArabic(f,"m",b,!v)})});const p=e.querySelector("#lesson-tab-body");if(p)if(this.tab==="main")if(r){const m=a.sections.find(f=>f.kind==="alphabet");new qh().mount(p,m?.config||{})}else this.renderDialogs(p,a,h);else this.tab==="vocabulary"?this.renderVocabulary(p,a,t.studentId,t):this.tab==="grammar"?this.renderGrammar(p,a):this.tab==="exercises"?new rs().mount(p,{exercises:a.exercises,harakatMode:this.harakat,finalCheckMode:!1}):this.tab==="final_check"&&this.renderFinalCheck(p,t)};d()}renderIslamicSources(e){return e.map(t=>{let a=t.title;const r=G.prefs.lang;if(t.source_type==="quran"&&t.surah_name_ru&&t.ayah_from){const i=t.ayah_to&&t.ayah_to!==t.ayah_from?`${t.ayah_from}–${t.ayah_to}`:`${t.ayah_from}`;a=I(r,"les_quran_cite").replace("{num}",String(t.surah_number??"")).replace("{name}",t.surah_name_ru).replace("{ayah}",i)}else if(t.source_type==="hadith"&&t.collection_name){const i=t.authenticity_grade==="sahih"?I(r,"les_hadith_sahih"):t.authenticity_grade||"";a=I(r,"les_hadith_cite").replace("{col}",t.collection_name).replace("{num}",t.hadith_number?`, № ${t.hadith_number}`:"").replace("{grade}",i)}return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">${l(I(G.prefs.lang,"les_source_verified"))}</span>
                ${t.source_type==="quran"?`<span class="badge">${l(I(G.prefs.lang,"les_reciter_husary"))}</span>`:""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${l(t.ar_text)}"
                data-source-audio="${l(t.audio_url||"")}"
                data-source-type="${l(t.source_type)}"
              >
                ${pe} <span>${l(I(G.prefs.lang,"les_listen"))}</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${l(oe(t.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${l(t.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${l(a)}</div>
          </aside>
        `}).join("")}renderDialogs(e,t,a){const r=t.sections.filter(u=>u.kind==="dialog"||u.kind==="text"),i=t.lesson.lesson_type==="reading",n=r.length>0?r.map(u=>({id:u.id,kind:u.kind==="text"||i?"text":"dialog",title:u.title,titleAr:u.title_ar,lines:t.lines.filter(h=>h.section_id===u.id)})):[{id:0,kind:i?"text":"dialog",title:i?"Текст для чтения":"Диалог урока",titleAr:null,lines:t.lines}],o=n.every(u=>u.kind==="text"),c=()=>{const u=G.prefs.lang,h=d=>I(u,d);e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${l(h(o?"les_reading_hint":"les_dialog_hint"))}
        </p>
        ${n.map(d=>d.kind==="text"?`
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${l(d.title)}</h3>
                      ${d.titleAr?`<div class="ar small muted">${l(oe(d.titleAr,this.harakat))}</div>`:""}
                    </div>
                    <div class="row" style="gap:8px">
                      ${this.showTranslation?`
                        <div class="seg-group" role="group">
                          <button type="button" class="seg-btn ${this.readingTrMode==="paragraph"?"active":""}" data-tr-mode="paragraph">${l(h("les_tr_paragraph"))}</button>
                          <button type="button" class="seg-btn ${this.readingTrMode==="sentences"?"active":""}" data-tr-mode="sentences">${l(h("les_tr_sentences"))}</button>
                        </div>
                      `:""}
                      <button type="button" class="btn sm ${this.playingSectionId===d.id?"gold":""}" data-play-scene="${d.id}">
                        ${this.playingSectionId===d.id?`${ei} <span>${l(h("les_stop"))}</span>`:`${Zr} <span>${l(h("les_play_all_text"))}</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${d.lines.map((_,p)=>`
                            <div class="reading-sentence-row ${this.activeLineId===_.id?"speaking":""}" data-line-id="${_.id}">
                              <div class="reading-sentence-num">${p+1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${l(oe(_.ar_vocalized,this.harakat))}</div>
                                <div class="reading-ru-line">${l(_.ru)}</div>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `:`
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${d.lines.map(_=>`<span class="reading-sentence ${this.activeLineId===_.id?"speaking":""}" data-line-id="${_.id}" title="Нажмите, чтобы прослушать это предложение">${l(oe(_.ar_vocalized,this.harakat))}</span>`).join(" ")}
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
                    ${d.titleAr?`<div class="ar small muted">${l(oe(d.titleAr,this.harakat))}</div>`:""}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId===d.id?"gold":""}" data-play-scene="${d.id}">
                    ${this.playingSectionId===d.id?`${ei} <span>${l(h("les_stop"))}</span>`:`${Zr} <span>${l(h("les_play_all_dialog"))}</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${d.lines.map(_=>{const p=_.character_id?a.get(_.character_id):void 0,m=p?.name_ru||"",f=_.speaker_name_ar||p?.name_ar||"",b=this.activeLineId===_.id;return`
                        <div class="dlg-line slot-${_.speaker_slot} ${b?"speaking":""}" data-line-id="${_.id}">
                          <div class="dlg-avatar slot-${_.speaker_slot}">
                            <span class="ar">${l((f||"أ").slice(0,1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${l(m)}</span>
                              ${f?`<span class="ar small muted">${l(oe(f,this.harakat))}</span>`:""}
                            </div>
                            <div class="ar dlg-ar">${l(oe(_.ar_vocalized,this.harakat))}</div>
                            ${this.showTranslation?`<div class="dlg-ru">${l(_.ru)}</div>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `).join("")}
      `,e.querySelectorAll("[data-tr-mode]").forEach(d=>{d.addEventListener("click",()=>{this.readingTrMode=d.dataset.trMode||"paragraph",c()})}),e.querySelectorAll("[data-line-id]").forEach(d=>{d.addEventListener("click",()=>{const _=Number(d.dataset.lineId),p=t.lines.find(m=>m.id===_);p&&(this.playingSectionId=null,this.activeLineId=p.id,c(),ie.speakArabic(p.ar_vocalized,p.voice,p.audio_url).then(()=>{this.activeLineId===p.id&&(this.activeLineId=null,c())}))})}),e.querySelectorAll("[data-play-scene]").forEach(d=>{d.addEventListener("click",()=>{const _=Number(d.dataset.playScene);if(this.playingSectionId===_){ie.stop(),this.playingSectionId=null,this.activeLineId=null,c();return}const p=n.find(m=>m.id===_);p&&(this.playingSectionId=_,ie.playDialogSequence(p.lines,m=>{this.activeLineId=m,m===null&&(this.playingSectionId=null),c()}))})})};c()}renderVocabulary(e,t,a,r){const i=[...new Set(t.words.map(d=>d.root).filter(d=>!!d))],n=this.rootFilter?t.words.filter(d=>d.root===this.rootFilter):t.words,o=Ba(),c=r?.practicedWordIds??new Set,u=t.words.filter(d=>c.has(d.id)).length,h=d=>I(G.prefs.lang,d);e.innerHTML=`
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
                ${d.part_of_speech?`<span class="badge">${l(Ua(d.part_of_speech))}</span>`:""}
                ${d.gender?`<span class="badge">${l(I(G.prefs.lang,d.gender==="m"?"les_gender_m":"les_gender_f"))}</span>`:""}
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
                  ${pe}
                </button>
              </div>
            </div>

            <div class="ar vocab-ar">${l(oe(d.ar_vocalized,this.harakat))}</div>
            ${d.transcription?`<div class="small muted">[${l(d.transcription)}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${l(d.ru)}</div>`:""}

            <div class="vocab-meta">
              ${d.plural_ar?`<div><span class="muted">${l(h("srs_plural"))}:</span> <span class="ar" style="font-size:18px">${l(oe(d.plural_ar,this.harakat))}</span></div>`:""}
              ${d.root?`<div><span class="muted">${l(h("srs_root"))}:</span> <button type="button" class="link-chip ar" data-root="${l(d.root)}">${l(d.root)}</button></div>`:""}
            </div>

            ${d.grammar_notes?`<p class="small muted" style="margin:8px 0 0" dir="ltr">${this.renderMixedArabic(d.grammar_notes)}</p>`:""}

            ${d.examples.length?`
              <div class="vocab-examples">
                ${d.examples.map(_=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${l(_.ar_vocalized)}" data-speak-we-url="${l(_.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${l(oe(_.ar_vocalized,this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${pe}</span>
                    </div>
                    ${this.showTranslation?`<div class="small muted">${l(_.ru)}</div>`:""}
                  </div>
                `).join("")}
              </div>
            `:""}
          </article>
        `).join("")}
      </div>
    `,e.querySelector("#lesson-practice-words")?.addEventListener("click",()=>{r?.onPracticeLessonWords?.()}),e.querySelectorAll("[data-root]").forEach(d=>{d.addEventListener("click",()=>{const _=d.dataset.root||"";this.rootFilter=_||null,this.renderVocabulary(e,t,a,r)})}),e.querySelectorAll("[data-fav-word]").forEach(d=>{d.addEventListener("click",async()=>{const _=Number(d.dataset.favWord),p=await vn(a,_,o.has(_));p?o.add(_):o.delete(_),d.textContent=p?"★":"☆",d.classList.toggle("fav-active",p)})}),e.querySelectorAll("[data-speak-word]").forEach(d=>{d.addEventListener("click",()=>{const _=Number(d.dataset.speakWord),p=t.words.find(m=>m.id===_);p&&ie.speakArabic(p.ar_vocalized,"m",p.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(d=>{d.addEventListener("click",()=>{const _=d.dataset.speakWe||"",p=d.dataset.speakWeUrl||null;ie.speakArabic(_,"m",p)})})}renderGrammar(e,t){if(!t.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=t.grammar.map(a=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${l(a.title)}</h2>
        ${a.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${l(a.title_ar)}</div>`:""}
        <div class="gram-prose">${qd(a.explanation_md)}</div>

        ${(a.tables_json||[]).map(r=>`
          <div class="table-wrap" style="margin-top:16px">
            ${r.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${l(r.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${r.headers.map(i=>`<th>${l(i)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${r.rows.map(i=>`<tr>${i.map(n=>{const o=/[\u0600-\u06FF]/.test(n),c=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(n);return o&&!c?`<td class="ar" dir="rtl" style="font-size:20px">${l(oe(n,this.harakat))}</td>`:o?`<td dir="ltr">${this.renderMixedArabic(n)}</td>`:`<td>${l(n)}</td>`}).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(a.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">${l(I(G.prefs.lang,"les_gram_compare"))}</h3>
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
          <h3 style="margin:18px 0 8px">${l(I(G.prefs.lang,"les_gram_examples"))}</h3>
          <div class="list-stack">
            ${a.examples_json.map(r=>`
              <div class="gram-example" data-speak-gram="${l(r.ar)}" data-speak-gram-url="${l(r.audio_url||"")}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${l(oe(r.ar,this.harakat))}</div>
                  <span class="muted">${pe}</span>
                </div>
                <div class="muted small">${l(r.ru)}</div>
              </div>
            `).join("")}
          </div>
        `:""}
      </section>
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(a=>{a.addEventListener("click",()=>{ie.speakArabic(a.dataset.speakGram||"","m",a.dataset.speakGramUrl||null)})})}renderFinalCheck(e,t){const a=i=>I(G.prefs.lang,i),r=t.bundle.exercises.filter(i=>i.type!=="pronunciation_repeat");e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">${l(a("les_final_title"))}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ≥ <b>${$e}%</b> (≥ <b>90%</b> — ${l(a("study_golden"))})
        </p>
        <button type="button" class="btn gold" id="start-final-check">${l(a("les_final_start"))} (${r.length})</button>
      </div>
      <div id="final-runner-slot"></div>
    `,e.querySelector("#start-final-check")?.addEventListener("click",()=>{const i=e.querySelector("#final-runner-slot");i&&new rs().mount(i,{exercises:r,harakatMode:this.harakat,finalCheckMode:!0,onComplete:async(n,o)=>{await ud(t.studentId,t.bundle.lesson.id,n,o.map(d=>({prompt:d.prompt,yours:d.yours,expected:d.expected}))),await t.onProgressUpdated();const c=n>=$e,u=G.prefs.lang,h=document.createElement("div");h.className="card",h.style.marginBottom="14px",h.style.borderColor=c?"var(--ok)":"var(--danger)",h.innerHTML=`
            <span class="badge ${c?"ok":"danger-badge"}">
              ${l((c?I(u,"les_passed_badge"):I(u,"les_failed_badge")).replace("{pct}",String(n)).replace("{need}",String($e)))}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${l((c?I(u,"les_passed_desc"):I(u,"les_failed_desc")).replace("{need}",String($e)))}
            </p>
            <div class="row" style="gap:8px">
              ${t.bundle.words.length>0&&t.onPracticeLessonWords?`<button type="button" class="btn sm" id="final-practice-words">${l(I(u,"les_practice_words_btn"))}</button>`:""}
              <button type="button" class="btn outline sm" id="final-back-module">${l(I(u,"les_back_module_btn"))}</button>
            </div>
          `,i.prepend(h),h.querySelector("#final-practice-words")?.addEventListener("click",()=>{t.onPracticeLessonWords?.()}),h.querySelector("#final-back-module")?.addEventListener("click",()=>{ie.stop(),t.onBack()})}})})}renderMixedArabic(e){const t=/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[\s\u0640]+[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;let a="",r=0;for(const i of e.matchAll(t)){const n=i.index??0;n>r&&(a+=l(e.slice(r,n))),a+=`<span class="ar-inline" dir="rtl">${l(oe(i[0],this.harakat))}</span>`,r=n+i[0].length}return r<e.length&&(a+=l(e.slice(r))),a}renderCompareSide(e){const t=/[\u0600-\u06FF]/.test(e),a=/[A-Za-zА-Яа-яЁёҒғӢӣҚқӮӯҲҳҶҷӘәӨөҮүҖҗҢңҺһЎў]/.test(e);return t&&!a?`<div class="ar" dir="rtl" style="font-size:20px">${l(oe(e,this.harakat))}</div>`:t?`<div dir="ltr" style="font-size:15px;line-height:1.5">${this.renderMixedArabic(e)}</div>`:`<div style="font-size:15px">${l(e)}</div>`}}const Si='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';async function qn(s){document.getElementById("ar-notif-backdrop")?.remove();const e=document.createElement("div");e.id="ar-notif-backdrop",e.className="settings-backdrop",e.innerHTML=`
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
    `,a.querySelector("#notif-done-btn")?.addEventListener("click",t),a.querySelector("#notif-read-all")?.addEventListener("click",async()=>{await wu();const o=new Date().toISOString();r=r.map(c=>({...c,read_at:c.read_at||o})),i()}),a.querySelectorAll("[data-notif-id]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.notifId||"",u=r.find(h=>h.message_id===c);u&&!u.read_at&&(u.read_at=new Date().toISOString(),await la(c),i())})}),a.querySelectorAll("[data-goto-hw]").forEach(o=>{o.addEventListener("click",async c=>{c.stopPropagation();const u=o.dataset.gotoHw||"";await la(u),s.onUnreadChanged(r.filter(h=>!h.read_at&&h.message_id!==u).length),t(),s.onOpenHomework()})}),a.querySelectorAll("[data-goto-live]").forEach(o=>{o.addEventListener("click",async c=>{c.stopPropagation();const u=o.dataset.gotoLive||"";await la(u),s.onUnreadChanged(r.filter(h=>!h.read_at&&h.message_id!==u).length),t(),s.onOpenLive&&s.onOpenLive()})})};try{r=await yu(s.studentId),i()}catch(n){a.innerHTML=`<p class="small muted">Не удалось загрузить уведомления: ${l(n.message)}</p>`}}function Ch(s,e){const t=G.prefs.lang,a=v=>I(t,v),r=e.overview,i=e.progression,n=r?.lessons??[],o=r?.chapters??[],c=r?.modules??[],u=r?.levels??[];let h=e.selectedLevelId;if(h===null||!u.some(v=>v.id===h)){const v=e.profile?.current_level_id?u.find(S=>S.id===e.profile?.current_level_id&&(!i||i.unlockedLevelIds.has(S.id))):void 0,w=u.find(S=>c.some(T=>T.level_id===S.id)&&(!i||i.unlockedLevelIds.has(S.id))),y=u.find(S=>c.some(T=>T.level_id===S.id));h=(v??w??y??u[0])?.id??null}const d=e.activeModuleId!==null?c.find(v=>v.id===e.activeModuleId):void 0,_=d?i?.modules.get(d.id):void 0;if(d&&(!_||_.unlocked)){const v=u.find(R=>R.id===d.level_id),w=o.filter(R=>R.module_id===d.id),y=w.flatMap(R=>n.filter(j=>j.chapter_id===R.id)),S=y.filter(R=>!!i?.lessons.get(R.id)?.passed).length,T=y.length>0?Math.round(S/y.length*100):0,A=Array.isArray(d.objectives)?d.objectives:[];s.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${l(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">${l(a("study_all_modules"))}</button>
        <div class="row" style="gap:8px">
          ${v?`<span class="badge">${l(v.code)} · ${l(v.title)}</span>`:""}
          <span class="badge ok">${l(a("study_credited"))}: ${S}/${y.length} (${T}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${l(d.title)}</h1>
        ${d.title_ar?`<div class="ar" style="font-size:24px;color:var(--brand)">${l(d.title_ar)}</div>`:""}
        ${d.description?`<p class="small muted" style="margin:8px 0 0">${l(d.description)}</p>`:""}
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${T}%"></div>
        </div>
        ${A.length>0&&t==="ru"?`
          <details class="mod-objectives">
            <summary class="small">${l(a("study_objectives"))} (${A.length})</summary>
            <ul>
              ${A.map(R=>`<li class="small muted">${l(String(R))}</li>`).join("")}
            </ul>
          </details>
        `:""}
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${w.map(R=>{const j=i?.chapters.get(R.id),C=!j||j.unlocked,O=n.filter(P=>P.chapter_id===R.id),Z=O.filter(P=>!!i?.lessons.get(P.id)?.passed).length;return`
              <section class="card chapter-group-card ${C?"":"is-locked"}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${l(R.title)}</div>
                      ${C?j?.completed?`<span class="badge ok">${Ra} <span>${l(a("study_chapter_done"))}</span></span>`:"":`<span class="badge lock-badge">${ke} <span>${l(a("home_in_order"))}</span></span>`}
                    </div>
                    ${R.theme?`<div class="small muted">${l(R.theme)}</div>`:""}
                  </div>
                  <span class="badge ${Z===O.length&&O.length>0?"ok":""}">
                    ${Z}/${O.length} ${l(a("home_unit_les"))}
                  </span>
                </div>

                ${!C&&j?.lockReason?`<div class="gate-lock-note">${ke} <span>${l(j.lockReason)}</span></div>`:""}

                <div class="list-stack" style="margin-top:10px">
                  ${O.map(P=>{const x=i?.lessons.get(P.id),U=!x||x.unlocked,E=P.lesson_type==="alphabet"?a("study_lesson_alphabet"):P.lesson_type==="reading"?a("study_lesson_reading"):a("study_lesson_dialog");return`
                        <button
                          type="button"
                          class="lesson-row-btn ${U?"":"is-locked"}"
                          data-study-lesson="${P.id}"
                          ${U?"":"disabled"}
                        >
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${l(E)}</span>
                              <span class="small muted">~${P.estimated_min} ${l(a("study_min"))}</span>
                              ${x&&x.bestScore>0?x.golden?`<span class="badge ok">${l(a("study_golden"))} · ${x.bestScore}%</span>`:x.passed?`<span class="badge ok">${l(a("study_passed"))} · ${x.bestScore}%</span>`:`<span class="badge warn">${x.bestScore}% (≥ ${$e}%)</span>`:U?"":`<span class="badge lock-badge">${ke} <span>${l(a("home_locked"))}</span></span>`}
                            </div>
                            <div class="lesson-row-title">${l(P.title)}</div>
                            ${P.title_ar?`<div class="ar small muted lesson-row-ar">${l(P.title_ar)}</div>`:""}
                            ${!U&&C&&x?.lockReason?`<div class="small muted" style="margin-top:3px">${l(x.lockReason)}</div>`:""}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">${U?"→":ke}</span>
                        </button>
                      `}).join("")}
                </div>

                ${C&&j?`
                  <div class="chapter-gate-box">
                    <div class="chapter-gate-title">${l(a("study_chapter_gate"))}</div>
                    <div class="chapter-gate-steps">
                      <div class="gate-step-chip ${j.lessonsOk?"done":""}">
                        <span>${j.lessonsOk?"✓":"1."} ${l(a("gate_ch_lessons"))} (≥ ${$e}%): <b>${j.lessonsPassed}/${j.lessonsTotal}</b></span>
                      </div>
                      <div class="gate-step-chip ${j.wordsOk?"done":""}">
                        <span>${j.wordsOk?"✓":"2."} ${l(a("gate_ch_words"))} (≥ 70%): <b>${j.wordsPracticed}/${j.wordsTotal}</b> (${j.wordsPct}%)</span>
                      </div>
                      ${j.chapterExamId?`<div class="gate-step-chip ${j.examPassed?"done":""}">
                               <span>${j.examPassed?"✓":"3."} ${l(a("gate_ch_exam"))} (≥ 80%): <b>${l(j.examPassed?a("gate_exam_passed"):j.examReady?a("gate_exam_open"):a("home_in_order"))}</b></span>
                             </div>`:""}
                    </div>
                    <div class="row" style="margin-top:10px;gap:8px">
                      ${j.wordsTotal>0&&e.onPracticeChapterWords?`<button
                               type="button"
                               class="btn ${!j.wordsOk&&j.lessonsOk?"":"outline"} sm"
                               data-practice-chapter="${R.id}"
                             >
                               ${l(j.wordsOk?a("study_repeat_ch_words"):`${a("study_practice_ch_words")} (${a("gate_need_more").replace("{n}",String(Math.max(1,j.wordsRequired-j.wordsPracticed)))})`)}
                             </button>`:""}
                      ${j.chapterExamId&&e.onOpenExam?j.examReady?`<button
                                 type="button"
                                 class="btn ${j.examPassed?"outline":"gold"} sm"
                                 data-open-exam="${l(j.chapterExamId)}"
                               >
                                 ${l(j.examPassed?a("study_retake_ch_exam"):a("study_take_ch_exam"))}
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
    `,s.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),s.querySelectorAll("[data-study-lesson]").forEach(R=>{R.addEventListener("click",()=>{const j=Number(R.dataset.studyLesson),C=i?.lessons.get(j);if(C&&!C.unlocked)return;const O=n.find(Z=>Z.id===j);O&&e.onOpenLesson(O)})}),s.querySelectorAll("[data-practice-chapter]").forEach(R=>{R.addEventListener("click",()=>{const j=Number(R.dataset.practiceChapter),C=w.find(P=>P.id===j),O=i?.chapters.get(j);if(!C||!O||!e.onPracticeChapterWords)return;const Z=O.unpracticedWordIds.length>0?O.unpracticedWordIds:O.wordIds;e.onPracticeChapterWords(C.title,Z,O.wordIds)})}),s.querySelectorAll("[data-open-exam]").forEach(R=>{R.addEventListener("click",()=>{const j=R.dataset.openExam;j&&e.onOpenExam&&e.onOpenExam(j)})});return}const p=u.find(v=>v.id===h)??u[0],m=p?i?.levels.get(p.id):void 0,f=p?c.filter(v=>v.level_id===p.id):[],b=f.flatMap(v=>o.filter(w=>w.module_id===v.id).flatMap(w=>n.filter(y=>y.chapter_id===w.id)));s.innerHTML=`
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
          ${u.map(v=>{const w=c.filter(R=>R.level_id===v.id).length,y=p?.id===v.id,S=i?.levels.get(v.id),T=!S||S.unlocked,A=v.status==="published"&&w>0;return`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${y}"
                  class="level-pill ${y?"active":""} ${A?"":"soon"}"
                  data-study-level="${v.id}"
                >
                  <span class="level-pill-code">${T?"":`${ke} `}${l(v.code)}</span>
                  <span class="level-pill-name">${l(v.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
                  ${A?`<span class="level-pill-cnt">${w} мод.</span>`:'<span class="level-pill-cnt">Скоро</span>'}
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
              ${p.cefr_hint?l(p.cefr_hint)+" · ":""}${p.status==="published"&&f.length>0?`${b.length} ${l(a("study_lessons_in_prog"))}`:"…"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${_n(p.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${l(p.title)}</h2>
          ${p.description?`<p class="small muted" style="margin:4px 0 0">${l(p.description)}</p>`:""}
        </div>
      </div>

      ${m&&!m.unlocked&&m.lockReason?`<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${ke} <span>${l(m.lockReason)}</span></div></div>`:""}

      ${f.length>0?`
        <div class="modules-grid">
          ${f.map(v=>{const w=i?.modules.get(v.id),y=!w||w.unlocked,S=o.filter(C=>C.module_id===v.id),T=S.flatMap(C=>n.filter(O=>O.chapter_id===C.id)),A=T.filter(C=>!!i?.lessons.get(C.id)?.passed).length,R=T.filter(C=>!!i?.lessons.get(C.id)?.golden).length,j=T.length>0?Math.round(A/T.length*100):0;return`
                <button
                  type="button"
                  class="card module-card ${y?"":"is-locked"}"
                  data-study-module="${v.id}"
                  ${y?"":"disabled"}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${S.length} ${l(a("home_unit_ch"))} · ${T.length} ${l(a("home_unit_les"))}</span>
                    ${y?w?.completed?`<span class="badge ok">${Ra} <span>${l(a("home_completed"))}</span></span>`:R>0?`<span class="badge ok">${l(a("study_golden"))}: ${R}</span>`:A>0?`<span class="badge ok">${j}%</span>`:`<span class="small muted">${l(a("study_module_word"))} ${v.number}</span>`:`<span class="badge lock-badge">${ke} <span>${l(a("home_in_order"))}</span></span>`}
                  </div>
                  <div class="module-card-title">${l(v.title)}</div>
                  ${v.title_ar?`<div class="ar module-card-ar">${l(v.title_ar)}</div>`:""}
                  ${v.description?`<p class="small muted module-card-desc">${l(v.description)}</p>`:""}

                  <div class="module-card-footer">
                    ${!y&&w?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${ke} <span>${l(w.lockReason)}</span></div>`:""}
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${j}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">${l(a("home_passed_of"))}: <b>${A}</b> / ${T.length}</span>
                      <span class="module-card-cta">${l(a(y?"study_open_lessons":"home_locked"))}</span>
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
  `,s.querySelectorAll("[data-study-level]").forEach(v=>{v.addEventListener("click",()=>{e.onSelectLevel(Number(v.dataset.studyLevel))})}),s.querySelectorAll("[data-study-module]").forEach(v=>{v.addEventListener("click",()=>{const w=Number(v.dataset.studyModule),y=i?.modules.get(w);y&&!y.unlocked||(e.onSelectModule(w),window.scrollTo(0,0))})}),s.querySelector("[data-open-level-exam]")?.addEventListener("click",v=>{const w=v.currentTarget.dataset.openLevelExam;w&&e.onOpenExam&&e.onOpenExam(w)})}const ua={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function Oh(s,e){s.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let t;try{t=await qa()}catch(d){s.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${l(d.message)}</p></div>`;return}const a={male:{mode:t.male.mode,selected:new Set(t.male.students.filter(d=>d.on).map(d=>d.id)),query:"",inviteText:"",dirty:!1},female:{mode:t.female.mode,selected:new Set(t.female.students.filter(d=>d.on).map(d=>d.id)),query:"",inviteText:"",dirty:!1}};let r=null;const i=d=>{const _=a[d],p=t[d].students;return[_.mode==="all"?p.length:p.filter(f=>_.selected.has(f.id)).length,p.length]},n=d=>{const[_,p]=i(d);return p===0?"В этом отделении пока нет учеников":_>0?`Доступ к эфиру и ссылку получат: ${_} из ${p}`:"Никто из отделения не получит доступ к эфиру"},o=`${window.location.origin}${window.location.pathname}#live`,c=d=>{const _=a[d],p=t[d].students,m=_.mode==="selected",[f]=i(d),b=_.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${d}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${l(ua[d])}</h3>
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
            ${p.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':p.map(v=>{const w=b&&!v.name.toLowerCase().includes(b);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${l(v.name.toLowerCase())}"
                          ${w?"hidden":""}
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
    `},u=d=>{const _=a[d],[p]=i(d),m=s.querySelector(`[data-lv-counter="${d}"]`);m&&(m.textContent=n(d),m.style.color=p>0?"var(--ok)":"var(--danger)");const f=s.querySelector(`[data-lv-save="${d}"]`);f&&(f.disabled=!_.dirty,f.textContent=_.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const b=s.querySelector(`[data-lv-send="${d}"]`);b&&(b.disabled=!(p>0&&!_.dirty),b.textContent=_.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${p} уч.`)},h=()=>{s.innerHTML=`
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
    `,s.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),s.querySelectorAll("[data-lv-mode]").forEach(d=>{d.addEventListener("click",()=>{const _=d.dataset.lvMode,p=d.dataset.val;a[_].mode!==p&&(a[_].mode=p,a[_].dirty=!0,h())})}),s.querySelectorAll("[data-lv-search]").forEach(d=>{d.addEventListener("input",()=>{const _=d.dataset.lvSearch;a[_].query=d.value;const p=d.value.trim().toLowerCase();s.querySelectorAll(`[data-lv-list="${_}"] .lv-student-row`).forEach(m=>{const f=m.dataset.stName||"";m.hidden=!!p&&!f.includes(p)})})}),s.querySelectorAll("[data-lv-msg]").forEach(d=>{d.addEventListener("input",()=>{const _=d.dataset.lvMsg;a[_].inviteText=d.value})}),s.querySelectorAll("[data-lv-check]").forEach(d=>{d.addEventListener("change",()=>{const _=d.dataset.lvCheck;d.checked?a[_].selected.add(d.value):a[_].selected.delete(d.value),a[_].dirty=!0,u(_)})}),s.querySelectorAll("[data-lv-bulk]").forEach(d=>{d.addEventListener("click",()=>{const _=d.dataset.sec,p=d.dataset.lvBulk==="all";s.querySelectorAll(`[data-lv-list="${_}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(m=>{m.checked=p,p?a[_].selected.add(m.value):a[_].selected.delete(m.value)}),a[_].dirty=!0,u(_)})}),s.querySelectorAll("[data-lv-save]").forEach(d=>{d.addEventListener("click",async()=>{const _=d.dataset.lvSave,p=a[_];d.disabled=!0,d.textContent="Сохранение…";try{await kh(_,p.mode,[...p.selected]),t=await qa(),p.mode=t[_].mode,p.selected=new Set(t[_].students.filter(m=>m.on).map(m=>m.id)),p.dirty=!1,r=`✓ Настройки допуска к эфиру (${ua[_]}) сохранены.`,h()}catch(m){r=`Ошибка сохранения: ${m.message}`,h()}})}),s.querySelectorAll("[data-lv-send]").forEach(d=>{d.addEventListener("click",async()=>{const _=d.dataset.lvSend,p=a[_],[m]=i(_);if(!(p.dirty||m===0)&&window.confirm(`Отправить приглашение на прямой эфир (${m} уч. · ${ua[_]})?`)){d.disabled=!0,d.textContent="Отправка…";try{const f=p.inviteText.trim(),b=(f?`${f}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${o}`,v=await xh({title:"🔴 Прямой эфир урока в Видеоклассе",body:b,section:_});p.inviteText="",r=`✓ Приглашение на эфир отправлено допущенным ученикам (${v} уч.).`,h()}catch(f){r=`Ошибка рассылки: ${f.message}`,h()}}})})};h()}class Ph{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,t){const a=t.profile?.role==="admin";if(!(a||t.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let i=[],n=[],o=[],c={quiz:[],written:[]},u={},h=[];const d=async()=>{i=await xn(t.userId,a);const m=i.filter(f=>!f.archived_at);if((!this.selectedGroupId||!i.some(f=>f.id===this.selectedGroupId))&&(this.selectedGroupId=m[0]?.id??i[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?n=await Ea(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(n=await Ea(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(o=await ou(this.selectedGroupId),this.selectedAssignmentId&&!o.some(f=>f.id===this.selectedAssignmentId)?this.selectedAssignmentId=o[0]?.id??null:!this.selectedAssignmentId&&o.length>0&&(this.selectedAssignmentId=o[0].id),this.selectedAssignmentId){c=await du(this.selectedAssignmentId),u={};for(const f of c.written)f.files?.length&&(u[f.id]=await Sn(f.files))}else c={quiz:[],written:[]},u={};this.subTab==="messages"&&(h=await pu(t.userId))},_=async()=>{try{await d(),p()}catch(m){this.flash=`Ошибка: ${m.message}`,p()}},p=()=>{const m=t.overview?.levels??[],f=i.find(v=>v.id===this.selectedGroupId)??null;e.innerHTML=`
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
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>t.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>t.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>t.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(v=>{v.addEventListener("click",()=>{this.subTab=v.dataset.tTab||"groups",this.flash=null,_()})});const b=e.querySelector("#teacher-sub-slot");b&&(this.subTab==="groups"?this.renderGroupsTab(b,i,m,t.userId,_):this.subTab==="gradebook"?this.renderGradebookTab(b,i,f,m,n,_):this.subTab==="homework"?this.renderHomeworkTab(b,i,f,t.overview,o,c,u,_):this.subTab==="live_audience"?Oh(b,{onEnterLiveClassroom:()=>{t.onOpenLiveClassroom&&t.onOpenLiveClassroom()}}):this.renderMessagesTab(b,i,n,h,_))};await _()}renderGroupsTab(e,t,a,r,i){e.innerHTML=`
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
                    <span class="badge ${c?"":"ok"}">${c?"В архиве":l(xs(n.section))}</span>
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
    `,e.querySelector("#form-create-group")?.addEventListener("submit",async n=>{n.preventDefault();const o=new FormData(n.target),c=String(o.get("name")||"").trim(),u=String(o.get("section")||""),h=u==="male"||u==="female"?u:null,d=String(o.get("level_id")||""),_=d?Number(d):null;if(c)try{const p=await eu({teacherId:r,name:c,section:h,currentLevelId:_});this.selectedGroupId=p.id,this.flash=`✓ Группа «${p.name}» создана! Код приглашения для учеников: ${p.invite_code}`,await i()}catch(p){this.flash=`Ошибка создания группы: ${p.message}`,await i()}}),e.querySelectorAll("[data-copy-code]").forEach(n=>{n.addEventListener("click",async()=>{const o=n.dataset.copyCode||"";try{await navigator.clipboard.writeText(o),n.textContent="✓ Код",window.setTimeout(()=>{n.textContent="Код"},1500)}catch{this.flash=`Код приглашения: ${o}`,await i()}})}),e.querySelectorAll("[data-copy-link]").forEach(n=>{n.addEventListener("click",async()=>{const o=n.dataset.copyLink||"",c=`${window.location.origin}${window.location.pathname}?invite=${encodeURIComponent(o)}`;try{await navigator.clipboard.writeText(c),n.textContent="✓ Ссылка",window.setTimeout(()=>{n.textContent="Ссылка"},1500)}catch{this.flash=`Ссылка-приглашение: ${c}`,await i()}})}),e.querySelectorAll("[data-regen-code]").forEach(n=>{n.addEventListener("click",async()=>{const o=n.dataset.regenCode||"";if(!o)return;const c=await su(o);this.flash=`✓ Выпущен новый код приглашения группы: ${c}`,await i()})}),e.querySelectorAll("[data-open-gradebook]").forEach(n=>{n.addEventListener("click",()=>{this.selectedGroupId=n.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,i()})}),e.querySelectorAll("[data-open-hw]").forEach(n=>{n.addEventListener("click",()=>{this.selectedGroupId=n.dataset.openHw||null,this.subTab="homework",this.flash=null,i()})}),e.querySelectorAll("[data-toggle-archive]").forEach(n=>{n.addEventListener("click",async()=>{const o=n.dataset.toggleArchive||"",c=n.dataset.archived==="1";await tu(o,{archived_at:c?null:new Date().toISOString()}),this.flash=c?"Группа возвращена из архива.":"Группа перенесена в архив.",await i()})})}renderGradebookTab(e,t,a,r,i,n){const o=r.filter(d=>d.status==="published").sort((d,_)=>d.number-_.number);if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const c=i.reduce((d,_)=>d+_.words_learned,0),u=i.length?Math.round(c/i.length):0,h=i.reduce((d,_)=>d+_.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${t.map(d=>`<option value="${d.id}" ${d.id===a?.id?"selected":""}>${l(d.name)} · код ${l(d.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${a?`<span class="badge ok">Код входа: ${l(a.invite_code)} · ${l(xs(a.section))}</span>`:""}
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
    `,e.querySelector("#gb-group-select")?.addEventListener("change",d=>{this.selectedGroupId=d.target.value||null,n()}),e.querySelector("#gb-apply-group-level")?.addEventListener("click",async()=>{if(!a)return;const d=e.querySelector("#gb-bulk-level"),_=Number(d?.value||0),p=o.find(m=>m.id===_)?.title||"выбранный уровень";if(_&&window.confirm(`Перевести всех учеников группы «${a.name}» (${i.length} чел.) на «${p}»?`)){try{const m=await ru(a.id,_);this.flash=`✓ Группа «${a.name}» (${m} уч.) переведена на «${p}»!`}catch(m){this.flash=`Ошибка перевода группы: ${m.message}`}await n()}}),e.querySelectorAll("[data-st-level]").forEach(d=>{d.addEventListener("change",async()=>{const _=d.dataset.stLevel||"",p=d.dataset.stName||"Ученик",m=Number(d.value||0),f=o.find(b=>b.id===m)?.title||"выбранный уровень";if(!(!_||!m)){if(!window.confirm(`Перевести ученика «${p}» на «${f}»?`)){await n();return}try{await $n(_,m),this.flash=`✓ Ученик «${p}» переведён на «${f}»!`}catch(b){this.flash=`Ошибка смены уровня: ${b.message}`}await n()}})}),e.querySelectorAll("[data-rename-student]").forEach(d=>{d.addEventListener("click",async()=>{const _=d.dataset.renameStudent||"",p=d.dataset.renameName||"";if(!_)return;const m=window.prompt("Введите правильное имя ученика:",p);if(m===null)return;const f=m.trim();if(!(!f||f===p)){try{const b=await iu(_,f);this.flash=`✓ Имя ученика изменено на «${b}».`}catch(b){this.flash=`Ошибка изменения имени: ${b.message}`}await n()}})}),e.querySelectorAll("[data-transfer-student]").forEach(d=>{d.addEventListener("click",()=>{if(!a)return;const _=d.dataset.transferStudent||"",p=d.dataset.transferName||"Ученик",m=t.filter(v=>!v.archived_at&&v.id!==a.id);if(!_||!m.length)return;document.getElementById("transfer-student-overlay")?.remove();const f=document.createElement("div");f.id="transfer-student-overlay",f.className="settings-backdrop",f.innerHTML=`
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
                ${m.map(v=>`<option value="${v.id}">${l(v.name)} (${l(xs(v.section))})</option>`).join("")}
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
        `;const b=()=>f.remove();f.addEventListener("click",v=>{v.target===f&&b()}),f.querySelector("#tr-close")?.addEventListener("click",b),f.querySelector("#tr-cancel")?.addEventListener("click",b),f.querySelector("#tr-confirm")?.addEventListener("click",async v=>{const w=v.currentTarget,y=f.querySelector("#tr-target-group")?.value||"",S=m.find(T=>T.id===y)?.name||"новую группу";if(y){w.disabled=!0,w.textContent="Перевод…";try{await nu(_,a.id,y),this.flash=`✓ Ученик «${p}» переведён в группу «${S}»!`,b(),await n()}catch(T){this.flash=`Ошибка перевода: ${T.message}`,b(),await n()}}}),document.body.appendChild(f)})}),e.querySelectorAll("[data-dm-student]").forEach(d=>{d.addEventListener("click",()=>{this.dmTargetStudent={id:d.dataset.dmStudent||"",name:d.dataset.dmName||"Ученик"},this.subTab="messages",n()})}),e.querySelectorAll("[data-kick-student]").forEach(d=>{d.addEventListener("click",()=>{if(!a)return;const _=d.dataset.kickStudent||"",p=d.dataset.kickName||"Ученик";if(!_)return;document.getElementById("kick-student-overlay")?.remove();const m=document.createElement("div");m.id="kick-student-overlay",m.className="settings-backdrop",m.innerHTML=`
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
        `;const f=()=>m.remove();m.addEventListener("click",b=>{b.target===m&&f()}),m.querySelector("#kick-close")?.addEventListener("click",f),m.querySelector("#kick-cancel")?.addEventListener("click",f),m.querySelector("#kick-confirm")?.addEventListener("click",async b=>{const v=b.currentTarget;v.disabled=!0,v.textContent="Исключение…";try{await au(a.id,_),this.flash=`Ученик «${p}» исключён из группы «${a.name}».`}catch(w){this.flash=`Ошибка исключения: ${w.message}`}f(),await n()}),document.body.appendChild(m)})})}renderHomeworkTab(e,t,a,r,i,n,o,c){if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const u=(r?.levels??[]).filter(x=>x.status==="published").sort((x,U)=>x.number-U.number),h=(r?.modules??[]).filter(x=>x.status==="published"),d=(r?.chapters??[]).filter(x=>x.status==="published"),_=(r?.lessons??[]).filter(x=>x.status==="published"),p=new Map(_.map(x=>[x.id,x])),m=(a?.current_level_id&&u.some(x=>x.id===a.current_level_id)?a.current_level_id:u[0]?.id)??null,f=(x,U)=>{if(!x)return'<p class="small muted" style="margin:6px 0">Нет доступных опубликованных уроков.</p>';const E=h.filter($=>$.level_id===x).sort(($,N)=>($.sort??$.number)-(N.sort??N.number));return E.length?E.map($=>{const D=d.filter(q=>q.module_id===$.id).sort((q,M)=>(q.sort??q.number)-(M.sort??M.number)).map(q=>{const M=_.filter(z=>z.chapter_id===q.id).sort((z,L)=>(z.sort??z.number)-(L.sort??L.number));if(!M.length)return"";const W=M.map(z=>z.id).join(",");return`
                <div style="margin:8px 0;padding:8px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg)">
                  <div class="row" style="justify-content:space-between;gap:8px;margin-bottom:6px">
                    <span class="small" style="font-weight:700;color:var(--brand)">${l(q.title)}</span>
                    <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" data-hw-toggle-ch="${W}">
                      Вся глава
                    </button>
                  </div>
                  <div style="display:grid;gap:5px">
                    ${M.map(z=>`
                          <label class="row small" style="gap:8px;cursor:pointer;align-items:flex-start;line-height:1.35">
                            <input type="checkbox" class="hw-lesson-cb" value="${z.id}" ${U.has(z.id)?"checked":""} style="margin-top:2px;width:16px;height:16px;accent-color:var(--brand);flex-shrink:0" />
                            <span>${l(z.title)}</span>
                          </label>
                        `).join("")}
                  </div>
                </div>
              `}).join("");return D?`
            <div style="margin-bottom:10px">
              <div class="small muted" style="font-weight:800;text-transform:uppercase;letter-spacing:.03em;margin-bottom:4px">
                ${l($.title)}
              </div>
              ${D}
            </div>
          `:""}).join(""):'<p class="small muted" style="margin:6px 0">В этом уровне пока нет опубликованных модулей.</p>'},b=x=>{const U=x.lesson_ids?.length?x.lesson_ids:x.lesson_id?[x.lesson_id]:[];if(!U.length)return"";if(U.length===1){const N=p.get(U[0]);return N?`<div class="small muted">Урок: ${l(N.title)}</div>`:""}const E=U.map(N=>p.get(N)).filter(Boolean).map(N=>`Ур. ${N.number}`),$=E.length?E.join(", "):`${U.length} ур.`;return`<div class="small muted">Уроки (${U.length}): ${l($)}</div>`},v=i.find(x=>x.id===this.selectedAssignmentId)??null,w=t.filter(x=>!x.archived_at);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Группа для домашних заданий:</label>
            <select id="hw-group-select" class="admin-select">
              ${t.map(x=>`<option value="${x.id}" ${x.id===a?.id?"selected":""}>${l(x.name)}</option>`).join("")}
            </select>
          </div>
          <span class="badge">Всего заданий группы: ${i.length}</span>
        </div>

        <details style="margin-top:12px">
          <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
            + Назначить новое домашнее задание группе «${l(a?.name||"")}»
          </summary>
          <form id="form-create-hw" class="admin-form-box">
            ${w.length>1?`
              <div class="field" style="padding:10px 12px;border-radius:12px;border:1px solid var(--border);background:var(--surface);margin-bottom:12px">
                <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                  <label class="small" style="margin:0;font-weight:700">Отправить группам *</label>
                  <button type="button" class="btn outline sm" style="padding:2px 8px;font-size:11px" id="hw-target-groups-all">
                    Выбрать все группы (${w.length})
                  </button>
                </div>
                <div class="row" style="gap:12px;flex-wrap:wrap">
                  ${w.map(x=>`
                        <label class="row small" style="gap:6px;cursor:pointer">
                          <input type="checkbox" class="hw-target-group-cb" value="${l(x.id)}" ${x.id===a?.id?"checked":""} style="width:16px;height:16px;accent-color:var(--brand)" />
                          <span><b>${l(x.name)}</b></span>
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
                  ${Zd.map(x=>`<option value="${x}">${l(Lt[x])}</option>`).join("")}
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
                      ${u.map(x=>`<option value="${x.id}" ${x.id===m?"selected":""}>${l(x.title)}</option>`).join("")}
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
              ${i.map(x=>{const U=x.id===v?.id;return`
                    <div class="admin-item-row" style="cursor:pointer;border-color:${U?"var(--brand)":"var(--border)"};background:${U?"var(--brand-soft)":"var(--bg)"}" data-pick-asg="${x.id}">
                      <div>
                        <div class="row" style="gap:6px;margin-bottom:4px">
                          <span class="badge">${l(Lt[x.type]||x.type)}</span>
                          ${x.due_date?`<span class="small muted">до ${l(x.due_date)}</span>`:""}
                        </div>
                        <b>${l(x.title)}</b>
                        ${b(x)}
                      </div>
                      <button type="button" class="btn outline sm" title="Удалить задание" data-del-asg="${x.id}">🗑</button>
                    </div>
                  `}).join("")}
            </div>
          </section>

          <!-- Правая колонка: работы учеников по выбранному заданию -->
          <section class="card">
            ${v?`
              <div class="row" style="justify-content:space-between;margin-bottom:8px">
                <span class="badge ok">${l(Lt[v.type])}</span>
                ${v.due_date?`<span class="small muted">Срок: <b>${l(v.due_date)}</b></span>`:""}
              </div>
              <h3 style="margin:0 0 6px">${l(v.title)}</h3>
              ${v.instructions?`<p class="small muted" style="margin:0 0 14px">${l(v.instructions)}</p>`:""}

              ${v.type==="written"?this.renderWrittenSubmissionsReview(n.written,o):this.renderQuizSubmissionsReview(n.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",x=>{this.selectedGroupId=x.target.value||null,this.selectedAssignmentId=null,c()});const y=new Set,S=e.querySelector("#hw-lessons-summary"),T=e.querySelector("#hw-lessons-list"),A=e.querySelector("#hw-level-filter"),R=()=>{if(!S)return;if(y.size===0){S.textContent="По всему уровню группы (нажмите, чтобы выбрать конкретные уроки)",S.style.color="var(--text)";return}const x=[...y].map($=>p.get($)).filter(Boolean).sort(($,N)=>($.sort??$.number)-(N.sort??N.number)),U=x.slice(0,6).map($=>`Ур. ${$.number}`).join(", "),E=x.length>6?` и ещё ${x.length-6}`:"";S.textContent=`✓ Выбрано уроков: ${y.size} (${U}${E})`,S.style.color="var(--brand)"},j=()=>{T&&(T.querySelectorAll(".hw-lesson-cb").forEach(x=>{x.addEventListener("change",()=>{const U=Number(x.value);x.checked?y.add(U):y.delete(U),R()})}),T.querySelectorAll("[data-hw-toggle-ch]").forEach(x=>{x.addEventListener("click",()=>{const U=(x.dataset.hwToggleCh||"").split(",").map(Number).filter($=>Number.isFinite($)&&$>0),E=U.every($=>y.has($));for(const $ of U)E?y.delete($):y.add($);T.querySelectorAll(".hw-lesson-cb").forEach($=>{$.checked=y.has(Number($.value))}),R()})}))};j(),A?.addEventListener("change",()=>{const x=Number(A.value)||null;T&&(T.innerHTML=f(x,y),j())}),e.querySelector("#hw-lessons-clear")?.addEventListener("click",()=>{y.clear(),T?.querySelectorAll(".hw-lesson-cb").forEach(x=>{x.checked=!1}),R()}),e.querySelector("#hw-lessons-all")?.addEventListener("click",()=>{T?.querySelectorAll(".hw-lesson-cb").forEach(x=>{x.checked=!0,y.add(Number(x.value))}),R()});const C=e.querySelector("#hw-type-select"),O=e.querySelector("#hw-qcount-field"),Z=e.querySelector("#hw-ref-field"),P=()=>{const x=(C?.value||"written")==="written";O&&(O.style.display=x?"none":""),Z&&(Z.style.display=x?"":"none")};P(),C?.addEventListener("change",P),e.querySelector("#hw-target-groups-all")?.addEventListener("click",()=>{const x=Array.from(e.querySelectorAll(".hw-target-group-cb")),U=x.every(E=>E.checked);x.forEach(E=>{E.checked=!U||E.value===a?.id})}),e.querySelector("#form-create-hw")?.addEventListener("submit",async x=>{if(x.preventDefault(),!a)return;const U=new FormData(x.target),E=String(U.get("title")||"").trim(),$=String(U.get("type")||"written")||"written",N=[...y],D=N.length>0?N[0]:null,q=Number(U.get("question_count")||8),M=String(U.get("due_date")||"").trim()||null,W=String(U.get("instructions")||"").trim(),z=String(U.get("ref_body")||"").trim(),L=U.get("notify")!==null;if(!E)return;const K=Array.from(e.querySelectorAll(".hw-target-group-cb:checked")).map(se=>se.value),V=K.length>0?K:[a.id];let J=null;for(const se of V){const te=await lu({groupId:se,lessonId:D,lessonIds:N,title:E,type:$,questionCount:q,instructions:W,dueDate:M,refBody:z,notify:L});se===a.id&&(J=te)}J&&(this.selectedAssignmentId=J.id),this.flash=V.length>1?`✓ Домашнее задание «${E}» опубликовано сразу для ${V.length} групп${L?" и отправлено ученикам в уведомления":""}!`:`✓ Домашнее задание «${E}» опубликовано${L?" и отправлено ученикам в уведомления":""}!`,await c()}),e.querySelectorAll("[data-pick-asg]").forEach(x=>{x.addEventListener("click",U=>{U.target.closest("[data-del-asg]")||(this.selectedAssignmentId=x.dataset.pickAsg||null,c())})}),e.querySelectorAll("[data-del-asg]").forEach(x=>{x.addEventListener("click",async U=>{U.stopPropagation();const E=x.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await cu(E),this.selectedAssignmentId===E&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await c())})}),e.querySelectorAll("[data-review-ws]").forEach(x=>{x.addEventListener("click",async()=>{const U=x.dataset.reviewWs||"",E=x.dataset.status||"checked",N=e.querySelector(`#ws-comment-${U}`)?.value||"";await uu({submissionId:U,status:E,comment:N}),this.flash=E==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await c()})}),e.querySelectorAll("[data-save-qcomment]").forEach(x=>{x.addEventListener("click",async()=>{const U=x.dataset.saveQcomment||"",E=e.querySelector(`#qz-comment-${U}`);await hu(U,E?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await c()})})}renderWrittenSubmissionsReview(e,t){return e.length?`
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
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.target),u=String(c.get("audience_combo")||"all:"),[h,d]=u.split(":"),_=h||"all",p=d||null,m=String(c.get("title")||"").trim(),f=String(c.get("body")||"").trim();if(!m)return;const b=await Ta({title:m,body:f,audience:_,audienceRef:p});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${m}» отправлено (получателей: ${b}).`,await i()})}}const jh=new Cu,Nh=new Th,Mh=new hh,Ei=new Ph,xt=new Sh;let Ss=null;function In(s){const e=document.getElementById("chat-open-btn");e&&(e.innerHTML=`${Ha}${s>0?`<span class="bell-badge">${s>9?"9+":s}</span>`:""}`)}function is(){Ss&&(Ss(),Ss=null)}function zh(){is(),g.userId&&(Ss=Tn(async()=>{if(!g.userId)return;const s=await En();g.unreadChat=s,In(s)}))}const Ti=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function Cn(s){switch(s.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function On(s){if(window.location.hash.includes("type=recovery"))return;const e=s==="home"?"":`#${s}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const Ai=Cn(window.location.hash),g={loading:!0,tab:Ti?"profile":Ai.tab,practiceSubTab:Ai.practiceSub??"words",overview:null,progression:null,focusExamId:null,autoStartPlacement:!1,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,unreadChat:0,authMode:"signin",passwordRecoveryMode:Ti,flash:null};function Uh(s,e){return s==="admin"?I(e,"role_admin"):s==="teacher"?I(e,"role_teacher"):I(e,"role_student")}function ee(s,e){ie.stop(),g.tab==="live"&&s!=="live"&&xt.unmount(),e?.practiceSub&&(g.practiceSubTab=e.practiceSub),(e?.resetModule||s==="study"&&g.tab==="study")&&(g.activeModuleId=null),g.activeLesson=null,g.activeSkill=null,g.tab=s,On(s),ae(),window.scrollTo(0,0)}async function kt(){if(g.userId){const{data:s}=await k.from("profiles").select("*").eq("id",g.userId).maybeSingle();s&&(g.profile=s)}g.progression=await Bs(g.overview,g.userId,g.profile)}function Ns(){G.openModal({userId:g.userId,userEmail:g.userEmail,profile:g.profile,onProfileNameUpdated:s=>{g.profile&&(g.profile.full_name=s),ae()},onLanguageChanged:async s=>{if(g.profile&&(g.profile.lang=s),g.overview=await ja(s),g.progression=await Bs(g.overview,g.userId,g.profile),g.activeLesson){const e=g.overview.lessons.find(t=>t.id===g.activeLesson.lesson.id)??g.activeLesson.lesson;g.activeLesson=await Na(e,!0,s)}ae()},onSignOut:async()=>{await k.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,Ve(),is(),g.flash=I(G.prefs.lang,"auth_signed_out"),ae()},onAccountDeleted:async()=>{g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,Ve(),is(),g.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",ee("home")}})}const Fs="arabic_room_pending_invite_v1";function Dh(){try{const s=new URLSearchParams(window.location.search),e=(s.get("invite")||"").trim().toUpperCase();if(e&&e.length>=4){localStorage.setItem(Fs,e),s.delete("invite");const t=s.toString();history.replaceState(null,"",`${window.location.pathname}${t?`?${t}`:""}${window.location.hash}`)}}catch{}}function Pn(){try{return(localStorage.getItem(Fs)||"").trim().toUpperCase()}catch{return""}}function Li(){try{localStorage.removeItem(Fs)}catch{}}let et=0,Gt=null;function Ri(s){if(!g.userId||!g.overview){Gt=s;return}if(Gt=null,s.lessonId){const e=g.overview.lessons.find(t=>t.id===s.lessonId);e?Ms(e,"study"):ee("study");return}if(s.examId){g.focusExamId=s.examId,ee("exams");return}switch(s.target){case"live":ee("live");return;case"exams":ee("exams");return;case"study":ee("study");return;case"practice":ee("practice");return;case"homework":case"profile":ee("profile");return;case"notifications":default:g.userId&&qn({studentId:g.userId,onUnreadChanged:e=>{g.unreadNotifications=e,ae()},onOpenHomework:()=>ee("profile"),onOpenLive:()=>ee("live")});return}}async function ct(){const s=++et;Dh(),Ad({onOAuthCompleted:()=>{g.flash=null,ct()},onInviteCodeReceived:e=>{try{localStorage.setItem(Fs,e)}catch{}ct()},onPushTapped:e=>{Ri(e)}}),G.init(),g.loading=!0,ae();try{const{data:e}=await k.auth.getSession(),t=e.session?.user??null;if(g.userId=t?.id??null,g.userEmail=t?.email??null,t&&g.flash===I(G.prefs.lang,"auth_signed_out")&&(g.flash=null),!t){g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,Ve(),is();const c=new URLSearchParams(window.location.search),u=c.get("error_description")||c.get("error");u&&(g.flash=`Ошибка входа через Google: ${u}`,history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`));return}const a=await k.from("profiles").select("*").eq("id",t.id).maybeSingle();if(s!==et)return;g.profile=a.data??null;try{const c=localStorage.getItem("arabic_room_preauth_lang");if(c&&lt.some(u=>u.code===c)&&(G.prefs.lang=c,g.profile))if(g.profile.lang!==c){g.profile.lang=c;const{error:u}=await k.from("profiles").update({lang:c}).eq("id",t.id);u||localStorage.removeItem("arabic_room_preauth_lang")}else localStorage.removeItem("arabic_room_preauth_lang")}catch{}if(s!==et)return;G.syncFromProfile(g.profile);const r=G.prefs.lang,[i,n,o]=await Promise.all([ja(r),k.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",t.id).is("read_at",null),En()]);if(s!==et||(g.overview=i,g.progression=await Bs(i,g.userId,g.profile),s!==et))return;g.unreadNotifications=n.count??0,g.unreadChat=o,zh(),hn(t.id)}catch(e){if(s!==et)return;g.flash=`Ошибка загрузки данных: ${e.message}`}finally{if(s===et&&(g.loading=!1,ae(),Gt&&g.userId&&g.overview)){const e=Gt;Gt=null,Ri(e)}}}async function Ms(s,e){if(g.progression&&!g.progression.bypassLocks){const t=g.progression.lessons.get(s.id);if(t&&!t.unlocked){g.flash=t.lockReason||"Этот урок откроется после прохождения предыдущего этапа.",ae();return}}if(fh(s.id),g.activeLessonReturnTab=e??(g.tab==="home"?"home":"study"),g.overview){const t=g.overview.chapters.find(a=>a.id===s.chapter_id);if(t){g.activeModuleId=t.module_id;const a=g.overview.modules.find(r=>r.id===t.module_id);a&&(g.selectedLevelId=a.level_id)}}g.loading=!0,ae();try{g.activeLesson=await Na(s,!1,G.prefs.lang)}catch(t){g.flash=`Не удалось открыть урок: ${t.message}`}finally{g.loading=!1,ae(),window.scrollTo(0,0)}}async function Bh(s){g.loading=!0,ae();try{const e=(g.overview?.lessons??[]).map(h=>h.id),t=g.progression&&!g.progression.bypassLocks?e.filter(h=>g.progression.unlockedLessonIds.has(h)):e;let a=k.from("exercises").select("*").eq("skill",s).eq("status","published").eq("is_exam_pool",!1);t.length>0&&(a=a.in("lesson_id",t));const{data:r,error:i}=await a.order("sort").limit(48);if(i)throw i;const n=[...r??[]];for(let h=n.length-1;h>0;h--){const d=Math.floor(Math.random()*(h+1));[n[h],n[d]]=[n[d],n[h]]}const o=n.slice(0,12),c=G.prefs.lang;let u=o;if(c!=="ru"&&o.length>0){const{data:h}=await k.from("translations").select("entity_id, field, text").eq("entity_type","exercise").eq("lang",c).eq("status","published").in("entity_id",o.map(d=>String(d.id)));if(h?.length){const d=new Map;for(const _ of h)_.text&&d.set(`${_.entity_id}:${_.field}`,_.text);u=o.map(_=>({..._,prompt_ru:d.get(`${_.id}:prompt_ru`)??d.get(`${_.id}:text`)??_.prompt_ru,explanation:d.get(`${_.id}:explanation`)??_.explanation,payload:Ma(_.payload,d.get(`${_.id}:payload_json`))}))}}u.length===0?(g.flash="В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».",g.activeSkill=null,g.skillExercises=[]):(g.flash=null,g.activeSkill=s,g.skillExercises=u)}catch(e){g.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{g.loading=!1,ae()}}function ae(){const s=document.getElementById("app");if(!s)return;const e=g.profile,t=G.prefs.lang,a=e?.role==="teacher"||e?.role==="admin",r=e?.role==="admin",i=a||e?.study_mode==="group",n=!g.userId||g.passwordRecoveryMode,o=!!(g.profile?.onboarding_completed_at||g.profile?.study_mode==="group"||(g.profile?.xp??0)>0),c=!!(!n&&g.profile&&g.profile.role==="student"&&(!o||Pn())),u=n||c,h=g.tab==="teacher"||g.tab==="admin"?"profile":g.tab;s.innerHTML=`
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
                 ${eh}
                 <span>${l(a?I(t,"nav_live_teacher"):I(t,"nav_live_student"))}</span>
               </button>`}

        ${g.userEmail&&!u?`<span class="topbar-user-meta small muted">${l(e?.full_name||g.userEmail)} · <b>${l(Uh(e?.role,t))}</b></span>`:""}

        ${g.userId&&!u&&i?`<button type="button" class="bell-btn" id="chat-open-btn" title="Чат" aria-label="Чат">
                 ${Ha}
                 ${g.unreadChat>0?`<span class="bell-badge">${g.unreadChat>9?"9+":g.unreadChat}</span>`:""}
               </button>
               <button type="button" class="bell-btn" id="notif-bell-btn" title="${l(I(t,"notifications"))}" aria-label="${l(I(t,"notifications"))}">
                 ${Si}
                 ${g.unreadNotifications>0?`<span class="bell-badge">${g.unreadNotifications>9?"9+":g.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${l(I(t,"settings"))}" aria-label="${l(I(t,"settings"))}">
          ${Id}
        </button>
      </div>

      ${g.activeLesson||u?"":`
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${g.tab==="home"?"active":""}" data-goto-tab="home">
            ${mi}<span>${l(I(t,"nav_home"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="study"?"active":""}" data-goto-tab="study">
            ${fi}<span>${l(I(t,"nav_study"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="practice"?"active":""}" data-goto-tab="practice">
            ${gi}<span>${l(I(t,"nav_practice"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="exams"?"active":""}" data-goto-tab="exams">
            ${vi}<span>${l(I(t,"nav_exams"))}</span>
          </button>
          <button type="button" class="nav-tab ${g.tab==="profile"?"active":""}" data-goto-tab="profile">
            ${bi}<span>${l(I(t,"nav_profile"))}</span>
          </button>
          ${a?`<button type="button" class="nav-tab ${g.tab==="teacher"?"active":""}" data-goto-tab="teacher">
                   ${An}<span>${l(I(t,"nav_teacher"))}</span>
                 </button>`:""}
          ${r?`<button type="button" class="nav-tab ${g.tab==="admin"?"active":""}" data-goto-tab="admin">
                   ${Ln}<span>${l(I(t,"nav_admin"))}</span>
                 </button>`:""}
        </nav>
      `}
    </header>

    <main class="container ${g.activeLesson?"container-lesson":""} ${u?"container-auth-gate":""}" id="main-slot"></main>

    ${g.activeLesson||u?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${h==="home"?"active":""}" data-goto-tab="home">
          ${mi}
          <span>${l(I(t,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${h==="study"?"active":""}" data-goto-tab="study">
          ${fi}
          <span>${l(I(t,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${h==="practice"?"active":""}" data-goto-tab="practice">
          ${gi}
          <span>${l(I(t,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${h==="exams"?"active":""}" data-goto-tab="exams">
          ${vi}
          <span>${l(I(t,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${h==="profile"?"active":""}" data-goto-tab="profile">
          ${bi}
          <span>${l(I(t,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,s.querySelector("#brand-home")?.addEventListener("click",()=>{ee("home",{resetModule:!0})}),s.querySelector("#chat-open-btn")?.addEventListener("click",()=>{g.userId&&Yu({userId:g.userId,onUnreadChanged:m=>{g.unreadChat=m,In(m)}})}),s.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{g.userId&&qn({studentId:g.userId,onUnreadChanged:m=>{g.unreadNotifications=m;const f=document.getElementById("notif-bell-btn");f&&(f.innerHTML=`${Si}${m>0?`<span class="bell-badge">${m>9?"9+":m}</span>`:""}`)},onOpenHomework:()=>{ee("profile")},onOpenLive:()=>{ee("live")}})}),s.querySelector("#settings-btn")?.addEventListener("click",Ns),s.querySelectorAll("[data-goto-tab]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.gotoTab||"home";ee(f)})});const d=s.querySelector("#main-slot");if(!d)return;if(g.loading){d.innerHTML=`<div class="card"><p class="muted" style="margin:0">${l(I(t,"loading"))}</p></div>`;return}if(n){Es(d);return}if(c){Fh(d);return}if(g.activeLesson&&g.overview){const m=g.activeLesson;new Ih().mount(d,{bundle:m,characters:g.overview.characters,studentId:g.userId,initialHarakat:g.profile?.harakat_mode||"full",practicedWordIds:g.progression?.practicedWordIds,onPracticeLessonWords:()=>{const f=m.words.map(b=>b.id);ci({title:`Слова урока: ${m.lesson.title}`,targetWordIds:f,fallbackAllWordIds:[...g.progression?.unlockedWordIds??f],harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await kt(),ae()}})},onBack:()=>{g.activeLesson=null,g.tab=g.activeLessonReturnTab,On(g.tab),ae()},onProgressUpdated:async()=>{await kt()}});return}const _=(m,f,b)=>{ci({title:`Слова главы: ${m}`,targetWordIds:f,fallbackAllWordIds:b,harakatMode:g.profile?.harakat_mode||"full",studentSignedIn:!!g.userId,onFinished:async()=>{await kt(),ae()}})},p=m=>{g.focusExamId=m,ee("exams")};if(g.tab==="home")vh(d,{userId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onOpenLesson:m=>Ms(m,"home"),onOpenModuleInStudy:(m,f)=>{g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(f)?.unlocked===!1||(g.selectedLevelId=m,g.activeModuleId=f,ee("study"))},onOpenStudyAll:()=>ee("study",{resetModule:!0}),onOpenDailyNorm:()=>ee("practice",{practiceSub:"words"}),onOpenPlacement:()=>{g.autoStartPlacement=!0,ee("exams")},onOpenExams:()=>ee("exams"),onOpenExamId:p,onPracticeChapterWords:_,onOpenLive:()=>ee("live"),onOpenTeacher:()=>ee("teacher"),onOpenAdmin:()=>ee("admin")});else if(g.tab==="study")Ch(d,{overview:g.overview,profile:g.profile,progression:g.progression,selectedLevelId:g.selectedLevelId,activeModuleId:g.activeModuleId,flash:g.flash,onSelectLevel:m=>{g.selectedLevelId=m,g.activeModuleId=null,ae()},onSelectModule:m=>{m!==null&&g.progression&&!g.progression.bypassLocks&&g.progression.modules.get(m)?.unlocked===!1||(g.activeModuleId=m,ae())},onOpenLesson:m=>Ms(m,"study"),onPracticeChapterWords:_,onOpenExam:p});else if(g.tab==="practice"){const m=!!(g.progression&&!g.progression.bypassLocks);Eh(d,{subTab:g.practiceSubTab,activeSkill:g.activeSkill,skillExercises:g.skillExercises,studentId:g.userId,profile:g.profile,harakatMode:g.profile?.harakat_mode||"full",unlockedWordIds:m?g.progression.unlockedWordIds:null,unlockedLessonsCount:m?g.progression.unlockedLessonIds.size:void 0,totalLessonsCount:g.overview?.lessons.length,wordsSrsView:Nh,onChangeSubTab:f=>{g.practiceSubTab=f,g.activeSkill=null,ae()},onStartSkill:f=>Bh(f),onClearActiveSkill:()=>{g.activeSkill=null,ae()},onRequireSignIn:()=>ee("profile"),onProfileUpdated:async()=>{await kt()}})}else if(g.tab==="exams")Mh.mount(d,{studentId:g.userId,profile:g.profile,overview:g.overview,progression:g.progression,focusExamId:g.focusExamId,onClearFocusExam:()=>{g.focusExamId=null},autoStartPlacement:g.autoStartPlacement,onClearAutoStartPlacement:()=>{g.autoStartPlacement=!1},harakatMode:g.profile?.harakat_mode||"full",onRequireSignIn:()=>ee("profile"),onProfileUpdated:async()=>{await kt()},onPlacementApplied:(m,f)=>{m&&(g.selectedLevelId=m,g.activeModuleId=null),g.flash=`${I(G.prefs.lang,"ex_diag_applied")}: ${f}!`,ee("study")}});else if(g.tab==="live"){if(!i){d.innerHTML=`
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
      `,d.querySelector("#solo-live-goto-profile")?.addEventListener("click",()=>ee("profile")),d.querySelector("#solo-live-goto-home")?.addEventListener("click",()=>ee("home"));return}xt.mount(d,{userId:g.userId,profile:g.profile,onRequireSignIn:()=>{xt.unmount(),ee("profile")},onOpenJoinGroup:()=>{xt.unmount(),ee("profile")},onOpenAudienceSettings:()=>{xt.unmount(),Ei.selectSubTab("live_audience"),ee("teacher")}})}else g.tab==="teacher"?g.userId?a?Ei.mount(d,{userId:g.userId,profile:g.profile,overview:g.overview,onOpenLiveClassroom:()=>ee("live"),onOpenCourses:()=>ee("study",{resetModule:!0}),onOpenExams:()=>ee("exams")}):jn(d,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):Es(d):g.tab==="admin"?Hh(d):Es(d)}function jn(s,e){s.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${l(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,s.querySelector("#denied-go-home")?.addEventListener("click",()=>ee("home"))}function Fh(s){const e=G.prefs.lang,t=Pn();s.innerHTML=`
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
  `,s.querySelector("#ob-choose-solo")?.addEventListener("click",async a=>{const r=a.currentTarget;r.disabled=!0,Li();const i=new Date().toISOString();if(g.userId){const{error:n}=await k.rpc("complete_onboarding",{p_mode:"solo"});if(n){r.disabled=!1,g.flash=`Не удалось сохранить выбор: ${n.message}`,ae();return}g.profile&&(g.profile.study_mode="solo",g.profile.onboarding_completed_at=i)}g.flash=null,ee("home")}),s.querySelector("#ob-group-form")?.addEventListener("submit",async a=>{a.preventDefault();const r=a.currentTarget,i=r.querySelector('button[type="submit"]'),n=new FormData(r),o=String(n.get("invite_code")||"").trim().toUpperCase();if(!o)return;i&&(i.disabled=!0);const{error:c}=await k.rpc("join_group",{p_code:o});if(c){i&&(i.disabled=!1),g.flash=`Не удалось присоединиться к группе: ${c.message}`,ae();return}Li();const u=new Date().toISOString();g.userId&&(await k.rpc("complete_onboarding",{p_mode:"group"}),g.profile&&(g.profile.study_mode="group",g.profile.onboarding_completed_at=u)),g.flash="✓ Вы успешно присоединились к учебной группе преподавателя!",ee("home")})}function Es(s){if(g.passwordRecoveryMode){s.innerHTML=`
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
    `,s.querySelector("#cancel-recovery")?.addEventListener("click",()=>{g.passwordRecoveryMode=!1,g.flash=null,window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),ae()});return}if(!g.userEmail||!g.userId){const e=g.authMode==="signup",t=g.authMode==="forgot",a=G.prefs.lang;s.innerHTML=`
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
              ${lt.map(r=>`<button type="button" class="auth-lang-pill ${a===r.code?"active":""}" data-auth-lang="${r.code}">${l(r.native)}</button>`).join("")}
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
                 ${dn()==="ios"?`<button class="btn-apple" type="button" id="apple-auth-btn" style="margin-top:8px">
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
    `,s.querySelectorAll("[data-auth-lang]").forEach(r=>{r.addEventListener("click",()=>{const i=r.dataset.authLang;if(i){G.prefs.lang=i;try{localStorage.setItem("arabic_room_prefs_v1",JSON.stringify(G.prefs)),localStorage.setItem("arabic_room_preauth_lang",i)}catch{}document.documentElement.lang=i,ae()}})}),s.querySelector("#google-auth-btn")?.addEventListener("click",async r=>{const i=r.currentTarget;i.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",G.prefs.lang)}catch{}const{error:n}=await Qr("google");n&&(i.disabled=!1,g.flash=`Не удалось войти через Google: ${n}`,ae())}),s.querySelector("#apple-auth-btn")?.addEventListener("click",async r=>{const i=r.currentTarget;i.disabled=!0;try{localStorage.setItem("arabic_room_preauth_lang",G.prefs.lang)}catch{}const{error:n}=await Qr("apple");n&&(i.disabled=!1,g.flash=`Не удалось войти через Apple: ${n}`,ae())}),s.querySelector("#toggle-auth")?.addEventListener("click",()=>{g.authMode=g.authMode==="signin"?"signup":"signin",g.flash=null,ae()}),s.querySelector("#goto-forgot")?.addEventListener("click",()=>{g.authMode="forgot",g.flash=null,ae()}),s.querySelector("#back-to-signin")?.addEventListener("click",()=>{g.authMode="signin",g.flash=null,ae()}),s.querySelector("#guest-open-settings")?.addEventListener("click",Ns),s.querySelector("#guest-open-live")?.addEventListener("click",()=>ee("live"));return}s.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',Rh(s,{userId:g.userId,userEmail:g.userEmail,profile:g.profile,overview:g.overview,progression:g.progression,flash:g.flash,onSignOut:async()=>{await k.auth.signOut(),g.userId=null,g.userEmail=null,g.profile=null,g.overview=null,g.progression=null,g.activeLesson=null,g.activeSkill=null,g.unreadNotifications=0,g.unreadChat=0,Ve(),is(),g.flash=I(G.prefs.lang,"auth_signed_out"),ae()},onOpenSettings:Ns,onOpenLive:()=>ee("live"),onOpenTeacher:()=>ee("teacher"),onOpenAdmin:()=>ee("admin"),onOpenTab:e=>{g.flash=null,ee(e)},onOpenLesson:e=>{g.flash=null,Ms(e,"profile")},onProfileRefresh:async()=>{await kt()}})}function Hh(s){if(g.profile?.role==="admin"){jh.mount(s,{profile:g.profile,onCurriculumChanged:async()=>{g.overview=await ja(G.prefs.lang),g.progression=await Bs(g.overview,g.userId,g.profile)},onOpenExamsManager:()=>ee("exams"),onOpenLiveConfig:()=>ee("live"),onOpenPlatformSettings:Ns});return}if(!g.userId){Es(s);return}jn(s,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async s=>{const e=s.target;if(e.id==="auth-form"){s.preventDefault();const t=new FormData(e),a=String(t.get("email")||"").trim(),r=String(t.get("password")||""),i=String(t.get("full_name")||"").trim();if(g.authMode==="forgot"){const n=`${window.location.origin}${window.location.pathname}`,{error:o}=await k.auth.resetPasswordForEmail(a,{redirectTo:n});g.flash=o?`Не удалось отправить письмо: ${o.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",g.authMode="signin",ae();return}if(g.authMode==="signup"){const{error:n}=await k.auth.signUp({email:a,password:r,options:{data:{full_name:i,lang:G.prefs.lang}}});g.flash=n?`Ошибка регистрации: ${n.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:n}=await k.auth.signInWithPassword({email:a,password:r});g.flash=n?`Ошибка входа: ${n.message}`:null}await ct()}else if(e.id==="new-password-form"){s.preventDefault();const t=new FormData(e),a=String(t.get("new_password")||""),r=String(t.get("confirm_password")||"");if(a.length<6){g.flash="Пароль должен содержать не менее 6 символов.",ae();return}if(a!==r){g.flash="Введённые пароли не совпадают.",ae();return}const{error:i}=await k.auth.updateUser({password:a});if(i){g.flash=`Ошибка обновления пароля: ${i.message}`,ae();return}g.passwordRecoveryMode=!1,g.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await ct()}else if(e.id==="join-group-form"){s.preventDefault();const t=new FormData(e),a=String(t.get("code")||"").trim();if(!a)return;const{error:r}=await k.rpc("join_group",{p_code:a});g.flash=r?`Ошибка: ${r.message}`:"Вы успешно присоединились к учебной группе!",await ct()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const s=Cn(window.location.hash);s.practiceSub&&(g.practiceSubTab=s.practiceSub),g.tab!==s.tab&&(g.tab==="live"&&s.tab!=="live"&&xt.unmount(),g.activeLesson=null,g.activeSkill=null,g.tab=s.tab,ae())});k.auth.onAuthStateChange((s,e)=>{if(s==="PASSWORD_RECOVERY"){g.passwordRecoveryMode=!0,g.activeLesson=null,g.activeSkill=null,g.tab="profile",ae();return}s==="SIGNED_IN"&&e?.user&&(g.flash=null,window.location.search.includes("code=")&&history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`),g.userId!==e.user.id&&ct())});ct();export{za as W};
