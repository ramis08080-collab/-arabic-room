(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const n of i)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(i){const n={};return i.integrity&&(n.integrity=i.integrity),i.referrerPolicy&&(n.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?n.credentials="include":i.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(i){if(i.ep)return;i.ep=!0;const n=t(i);fetch(i.href,n)}})();const Gi=Symbol.for("@supabase/supabase-js.traceContextExtractor");function Ji(){return globalThis[Gi]}function Zt(s,e){var t={};for(var r in s)Object.prototype.hasOwnProperty.call(s,r)&&e.indexOf(r)<0&&(t[r]=s[r]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(s);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(s,r[i])&&(t[r[i]]=s[r[i]]);return t}function Qi(s,e,t,r){function i(n){return n instanceof t?n:new t(function(a){a(n)})}return new(t||(t=Promise))(function(n,a){function o(d){try{l(r.next(d))}catch(u){a(u)}}function c(d){try{l(r.throw(d))}catch(u){a(u)}}function l(d){d.done?n(d.value):i(d.value).then(o,c)}l((r=r.apply(s,e||[])).next())})}const Yi=s=>s?(...e)=>s(...e):(...e)=>fetch(...e);class Is extends Error{constructor(e,t="FunctionsError",r){super(e),this.name=t,this.context=r}toJSON(){return{name:this.name,message:this.message,context:this.context}}}class Xi extends Is{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class zs extends Is{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class Ws extends Is{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var gs;(function(s){s.Any="any",s.ApNortheast1="ap-northeast-1",s.ApNortheast2="ap-northeast-2",s.ApSouth1="ap-south-1",s.ApSoutheast1="ap-southeast-1",s.ApSoutheast2="ap-southeast-2",s.CaCentral1="ca-central-1",s.EuCentral1="eu-central-1",s.EuWest1="eu-west-1",s.EuWest2="eu-west-2",s.EuWest3="eu-west-3",s.SaEast1="sa-east-1",s.UsEast1="us-east-1",s.UsWest1="us-west-1",s.UsWest2="us-west-2"})(gs||(gs={}));class Zi{constructor(e,{headers:t={},customFetch:r,region:i=gs.Any}={}){this.url=e,this.headers=t,this.region=i,this.fetch=Yi(r)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e){return Qi(this,arguments,void 0,function*(t,r={}){var i,n;let a,o,c;try{const{headers:l,method:d,body:u,signal:p,timeout:h}=r;let m={},{region:v}=r;v||(v=this.region);const g=new URL(`${this.url}/${t}`);v&&v!=="any"&&(m["x-region"]=v,g.searchParams.set("forceFunctionRegion",v));let w;const b=!!l&&Object.keys(l).some(R=>R.toLowerCase()==="content-type");u&&!b?typeof Blob<"u"&&u instanceof Blob||u instanceof ArrayBuffer?(m["Content-Type"]=u.type||"application/octet-stream",w=u):typeof u=="string"?(m["Content-Type"]="text/plain",w=u):typeof FormData<"u"&&u instanceof FormData?w=u:(m["Content-Type"]="application/json",w=JSON.stringify(u)):u&&typeof u!="string"&&!(typeof Blob<"u"&&u instanceof Blob)&&!(u instanceof ArrayBuffer)&&!(typeof FormData<"u"&&u instanceof FormData)?w=JSON.stringify(u):w=u;let _=p;h&&(o=new AbortController,a=setTimeout(()=>o.abort(),h),p?(_=o.signal,c=()=>o.abort(),p.addEventListener("abort",c)):_=o.signal);const $=yield this.fetch(g.toString(),{method:d||"POST",headers:Object.assign(Object.assign(Object.assign({},m),this.headers),l),body:w,signal:_}).catch(R=>{throw new Xi(R)}),L=$.headers.get("x-relay-error");if(L&&L==="true")throw new zs($);if(!$.ok)throw new Ws($);let x=((i=$.headers.get("Content-Type"))!==null&&i!==void 0?i:"text/plain").split(";")[0].trim().toLowerCase(),T;return x==="application/json"?T=yield $.json():x==="application/octet-stream"||x==="application/pdf"?T=yield $.blob():x==="text/event-stream"?T=$:x==="multipart/form-data"?T=yield $.formData():T=yield $.text(),{data:T,error:null,response:$}}catch(l){return{data:null,error:l,response:l instanceof Ws||l instanceof zs?l.context:void 0}}finally{a&&clearTimeout(a),c&&((n=r.signal)===null||n===void 0||n.removeEventListener("abort",c))}})}}var Ke=class extends Error{constructor(s){super(s.message),this.name="PostgrestError",this.details=s.details,this.hint=s.hint,this.code=s.code}toJSON(){return{name:this.name,message:this.message,details:this.details,hint:this.hint,code:this.code}}};const ai=3,Vs=s=>Math.min(1e3*2**s,3e4),en=[520,503],oi=["GET","HEAD","OPTIONS"];function pt(s){"@babel/helpers - typeof";return pt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},pt(s)}function tn(s,e){if(pt(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var r=t.call(s,e);if(pt(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function sn(s){var e=tn(s,"string");return pt(e)=="symbol"?e:e+""}function rn(s,e,t){return(e=sn(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function Ks(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(s);e&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(s,i).enumerable})),t.push.apply(t,r)}return t}function Te(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Ks(Object(t),!0).forEach(function(r){rn(s,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):Ks(Object(t)).forEach(function(r){Object.defineProperty(s,r,Object.getOwnPropertyDescriptor(t,r))})}return s}function Gs(s,e){return new Promise(t=>{if(e?.aborted){t();return}const r=setTimeout(()=>{e?.removeEventListener("abort",i),t()},s);function i(){clearTimeout(r),t()}e?.addEventListener("abort",i)})}function nn(s,e,t,r){return!(!r||t>=ai||!oi.includes(s)||!en.includes(e))}async function li(s,e,t,r){let i=0;for(;;){const c=Te({},t.headers);i>0&&(c["X-Retry-Count"]=String(i));let l;try{l=await s(e,{method:t.method,headers:c,body:t.body,signal:t.signal})}catch(d){var n;if(d?.name==="AbortError"||d?.code==="ABORT_ERR"||d?.name==="TimeoutError"&&(!((n=t.signal)===null||n===void 0)&&n.aborted)||!oi.includes(t.method))throw d;if(r&&i<ai){const u=Vs(i);i++,await Gs(u,t.signal);continue}throw d}if(nn(t.method,l.status,i,r)){var a,o;const d=(a=(o=l.headers)===null||o===void 0?void 0:o.get("Retry-After"))!==null&&a!==void 0?a:null,u=d!==null?Math.max(0,parseInt(d,10)||0)*1e3:Vs(i);await l.text(),i++,await Gs(u,t.signal);continue}return l}}var an=class{constructor(s){var e,t,r,i,n;this.shouldThrowOnError=!1,this.retryEnabled=!0,this.method=s.method,this.url=s.url,this.headers=new Headers(s.headers),this.schema=s.schema,this.body=s.body,this.shouldThrowOnError=(e=s.shouldThrowOnError)!==null&&e!==void 0?e:!1,this.signal=s.signal,this.isMaybeSingle=(t=s.isMaybeSingle)!==null&&t!==void 0?t:!1,this.shouldStripNulls=(r=s.shouldStripNulls)!==null&&r!==void 0?r:!1,this.urlLengthLimit=(i=s.urlLengthLimit)!==null&&i!==void 0?i:8e3,this.retryEnabled=(n=s.retry)!==null&&n!==void 0?n:!0,s.fetch?this.fetch=s.fetch:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}stripNulls(){if(this.headers.get("Accept")==="text/csv")throw new Error("stripNulls() cannot be used with csv()");return this.shouldStripNulls=!0,this}setHeader(s,e){return this.headers=new Headers(this.headers),this.headers.set(s,e),this}retry(s){return this.retryEnabled=s,this}then(s,e){var t=this;if(this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers.set("Accept-Profile",this.schema):this.headers.set("Content-Profile",this.schema)),this.method!=="GET"&&this.method!=="HEAD"&&this.headers.set("Content-Type","application/json"),this.shouldStripNulls){const a=this.headers.get("Accept");a==="application/vnd.pgrst.object+json"?this.headers.set("Accept","application/vnd.pgrst.object+json;nulls=stripped"):(!a||a==="application/json")&&this.headers.set("Accept","application/vnd.pgrst.array+json;nulls=stripped")}const r=this.fetch;let n=(async()=>{const a={};t.headers.forEach((c,l)=>{a[l]=c});const o=await li(r,t.url.toString(),{method:t.method,headers:a,body:JSON.stringify(t.body,(c,l)=>typeof l=="bigint"?l.toString():l),signal:t.signal},t.retryEnabled);return await t.processResponse(o)})();return this.shouldThrowOnError||(n=n.catch(a=>{var o;let c="",l="",d="";const u=a?.cause;if(u){var p,h,m,v;const b=(p=u?.message)!==null&&p!==void 0?p:"",_=(h=u?.code)!==null&&h!==void 0?h:"";c=`${(m=a?.name)!==null&&m!==void 0?m:"FetchError"}: ${a?.message}`,c+=`

Caused by: ${(v=u?.name)!==null&&v!==void 0?v:"Error"}: ${b}`,_&&(c+=` (${_})`),u?.stack&&(c+=`
${u.stack}`)}else{var g;c=(g=a?.stack)!==null&&g!==void 0?g:""}const w=this.url.toString().length;return a?.name==="AbortError"||a?.code==="ABORT_ERR"?(d="",l="Request was aborted (timeout or manual cancellation)",w>this.urlLengthLimit&&(l+=`. Note: Your request URL is ${w} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)):(u?.name==="HeadersOverflowError"||u?.code==="UND_ERR_HEADERS_OVERFLOW")&&(d="",l="HTTP headers exceeded server limits (typically 16KB)",w>this.urlLengthLimit&&(l+=`. Your request URL is ${w} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),{success:!1,error:{message:`${(o=a?.name)!==null&&o!==void 0?o:"FetchError"}: ${a?.message}`,details:c,hint:l,code:d},data:null,count:null,status:0,statusText:""}})),n.then(s,e)}async processResponse(s){var e=this;let t=null,r=null,i=null,n=s.status,a=s.statusText;if(s.ok){var o,c;if(e.method!=="HEAD"){var l;const h=await s.text();if(h!=="")if(e.headers.get("Accept")==="text/csv")r=h;else if(e.headers.get("Accept")&&(!((l=e.headers.get("Accept"))===null||l===void 0)&&l.includes("application/vnd.pgrst.plan+text")))r=h;else try{r=JSON.parse(h)}catch{if(t={message:h},r=null,e.shouldThrowOnError)throw new Ke({message:h,details:"",hint:"",code:""})}}const u=(o=e.headers.get("Prefer"))===null||o===void 0?void 0:o.match(/count=(exact|planned|estimated)/),p=(c=s.headers.get("content-range"))===null||c===void 0?void 0:c.split("/");if(u&&p&&p.length>1&&(i=parseInt(p[1])),e.isMaybeSingle&&Array.isArray(r))if(r.length>1){if(t={code:"PGRST116",details:`Results contain ${r.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},r=null,i=null,n=406,a="Not Acceptable",e.shouldThrowOnError){var d;throw new Ke(Te(Te({},t),{},{hint:(d=t.hint)!==null&&d!==void 0?d:""}))}}else r.length===1?r=r[0]:r=null}else{const u=await s.text();try{t=JSON.parse(u),Array.isArray(t)&&s.status===404&&(r=[],t=null,n=200,a="OK")}catch{s.status===404&&u===""?(n=204,a="No Content"):t={message:u}}if(t&&e.shouldThrowOnError)throw new Ke(t)}return{success:t===null,error:t,data:r,count:i,status:n,statusText:a}}returns(){return this}overrideTypes(){return this}},on=class extends an{throwOnError(){return super.throwOnError()}select(s){let e=!1;const t=(s??"*").split("").map(r=>/\s/.test(r)&&!e?"":(r==='"'&&(e=!e),r)).join("");return this.url.searchParams.set("select",t),this.headers.append("Prefer","return=representation"),this}order(s,{ascending:e=!0,nullsFirst:t,foreignTable:r,referencedTable:i=r}={}){const n=i?`${i}.order`:"order",a=this.url.searchParams.get(n);return this.url.searchParams.set(n,`${a?`${a},`:""}${s}.${e?"asc":"desc"}${t===void 0?"":t?".nullsfirst":".nullslast"}`),this}limit(s,{foreignTable:e,referencedTable:t=e}={}){const r=typeof t>"u"?"limit":`${t}.limit`;return this.url.searchParams.set(r,`${s}`),this}range(s,e,{foreignTable:t,referencedTable:r=t}={}){const i=typeof r>"u"?"offset":`${r}.offset`,n=typeof r>"u"?"limit":`${r}.limit`;return this.url.searchParams.set(i,`${s}`),this.url.searchParams.set(n,`${e-s+1}`),this}abortSignal(s){return this.signal=s,this}single(){return this.headers.set("Accept","application/vnd.pgrst.object+json"),this}maybeSingle(){return this.isMaybeSingle=!0,this}csv(){return this.headers.set("Accept","text/csv"),this}geojson(){return this.headers.set("Accept","application/geo+json"),this}explain({analyze:s=!1,verbose:e=!1,settings:t=!1,buffers:r=!1,wal:i=!1,format:n="text"}={}){var a;const o=[s?"analyze":null,e?"verbose":null,t?"settings":null,r?"buffers":null,i?"wal":null].filter(Boolean).join("|"),c=(a=this.headers.get("Accept"))!==null&&a!==void 0?a:"application/json";return this.headers.set("Accept",`application/vnd.pgrst.plan+${n}; for="${c}"; options=${o};`),n==="json"?this:this}rollback(){return this.headers.append("Prefer","tx=rollback"),this}returns(){return this}maxAffected(s){return this.headers.append("Prefer","handling=strict"),this.headers.append("Prefer",`max-affected=${s}`),this}};const Js=new RegExp("[,()]");var He=class extends on{throwOnError(){return super.throwOnError()}eq(s,e){return this.url.searchParams.append(s,`eq.${e}`),this}neq(s,e){return this.url.searchParams.append(s,`neq.${e}`),this}gt(s,e){return this.url.searchParams.append(s,`gt.${e}`),this}gte(s,e){return this.url.searchParams.append(s,`gte.${e}`),this}lt(s,e){return this.url.searchParams.append(s,`lt.${e}`),this}lte(s,e){return this.url.searchParams.append(s,`lte.${e}`),this}like(s,e){return this.url.searchParams.append(s,`like.${e}`),this}likeAllOf(s,e){return this.url.searchParams.append(s,`like(all).{${e.join(",")}}`),this}likeAnyOf(s,e){return this.url.searchParams.append(s,`like(any).{${e.join(",")}}`),this}ilike(s,e){return this.url.searchParams.append(s,`ilike.${e}`),this}ilikeAllOf(s,e){return this.url.searchParams.append(s,`ilike(all).{${e.join(",")}}`),this}ilikeAnyOf(s,e){return this.url.searchParams.append(s,`ilike(any).{${e.join(",")}}`),this}regexMatch(s,e){return this.url.searchParams.append(s,`match.${e}`),this}regexIMatch(s,e){return this.url.searchParams.append(s,`imatch.${e}`),this}is(s,e){return this.url.searchParams.append(s,`is.${e}`),this}isDistinct(s,e){return this.url.searchParams.append(s,`isdistinct.${e}`),this}in(s,e){const t=Array.from(new Set(e)).map(r=>typeof r=="string"&&Js.test(r)?`"${r}"`:`${r}`).join(",");return this.url.searchParams.append(s,`in.(${t})`),this}notIn(s,e){const t=Array.from(new Set(e)).map(r=>typeof r=="string"&&Js.test(r)?`"${r}"`:`${r}`).join(",");return this.url.searchParams.append(s,`not.in.(${t})`),this}contains(s,e){return typeof e=="string"?this.url.searchParams.append(s,`cs.${e}`):Array.isArray(e)?this.url.searchParams.append(s,`cs.{${e.join(",")}}`):this.url.searchParams.append(s,`cs.${JSON.stringify(e)}`),this}containedBy(s,e){return typeof e=="string"?this.url.searchParams.append(s,`cd.${e}`):Array.isArray(e)?this.url.searchParams.append(s,`cd.{${e.join(",")}}`):this.url.searchParams.append(s,`cd.${JSON.stringify(e)}`),this}rangeGt(s,e){return this.url.searchParams.append(s,`sr.${e}`),this}rangeGte(s,e){return this.url.searchParams.append(s,`nxl.${e}`),this}rangeLt(s,e){return this.url.searchParams.append(s,`sl.${e}`),this}rangeLte(s,e){return this.url.searchParams.append(s,`nxr.${e}`),this}rangeAdjacent(s,e){return this.url.searchParams.append(s,`adj.${e}`),this}overlaps(s,e){return typeof e=="string"?this.url.searchParams.append(s,`ov.${e}`):this.url.searchParams.append(s,`ov.{${e.join(",")}}`),this}textSearch(s,e,{config:t,type:r}={}){let i="";r==="plain"?i="pl":r==="phrase"?i="ph":r==="websearch"&&(i="w");const n=t===void 0?"":`(${t})`;return this.url.searchParams.append(s,`${i}fts${n}.${e}`),this}match(s){return Object.entries(s).filter(([e,t])=>t!==void 0).forEach(([e,t])=>{this.url.searchParams.append(e,`eq.${t}`)}),this}not(s,e,t){return this.url.searchParams.append(s,`not.${e}.${t}`),this}or(s,{foreignTable:e,referencedTable:t=e}={}){const r=t?`${t}.or`:"or";return this.url.searchParams.append(r,`(${s})`),this}filter(s,e,t){return this.url.searchParams.append(s,`${e}.${t}`),this}},ln=class{constructor(s,{headers:e={},schema:t,fetch:r,urlLengthLimit:i=8e3,retry:n}){this.url=s,this.headers=new Headers(e),this.schema=t,this.fetch=r,this.urlLengthLimit=i,this.retry=n}cloneRequestState(){return{url:new URL(this.url.toString()),headers:new Headers(this.headers)}}select(s,e){const{head:t=!1,count:r}=e??{},i=t?"HEAD":"GET";let n=!1;const a=(s??"*").split("").map(l=>/\s/.test(l)&&!n?"":(l==='"'&&(n=!n),l)).join(""),{url:o,headers:c}=this.cloneRequestState();return o.searchParams.set("select",a),r&&c.append("Prefer",`count=${r}`),new He({method:i,url:o,headers:c,schema:this.schema,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}insert(s,{count:e,defaultToNull:t=!0}={}){var r;const i="POST",{url:n,headers:a}=this.cloneRequestState();if(e&&a.append("Prefer",`count=${e}`),t||a.append("Prefer","missing=default"),Array.isArray(s)){const o=s.reduce((c,l)=>c.concat(Object.keys(l)),[]);if(o.length>0){const c=[...new Set(o)].map(l=>`"${l}"`);n.searchParams.set("columns",c.join(","))}}return new He({method:i,url:n,headers:a,schema:this.schema,body:s,fetch:(r=this.fetch)!==null&&r!==void 0?r:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}upsert(s,{onConflict:e,ignoreDuplicates:t=!1,count:r,defaultToNull:i=!0}={}){var n;const a="POST",{url:o,headers:c}=this.cloneRequestState();if(c.append("Prefer",`resolution=${t?"ignore":"merge"}-duplicates`),e!==void 0&&o.searchParams.set("on_conflict",e),r&&c.append("Prefer",`count=${r}`),i||c.append("Prefer","missing=default"),Array.isArray(s)){const l=s.reduce((d,u)=>d.concat(Object.keys(u)),[]);if(l.length>0){const d=[...new Set(l)].map(u=>`"${u}"`);o.searchParams.set("columns",d.join(","))}}return new He({method:a,url:o,headers:c,schema:this.schema,body:s,fetch:(n=this.fetch)!==null&&n!==void 0?n:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}update(s,{count:e}={}){var t;const r="PATCH",{url:i,headers:n}=this.cloneRequestState();return e&&n.append("Prefer",`count=${e}`),new He({method:r,url:i,headers:n,schema:this.schema,body:s,fetch:(t=this.fetch)!==null&&t!==void 0?t:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}delete({count:s}={}){var e;const t="DELETE",{url:r,headers:i}=this.cloneRequestState();return s&&i.append("Prefer",`count=${s}`),new He({method:t,url:r,headers:i,schema:this.schema,fetch:(e=this.fetch)!==null&&e!==void 0?e:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};function cn(s,e){try{const a=JSON.parse(s);if(a&&typeof a=="object"&&!Array.isArray(a)){var t,r,i,n;return new Ke({message:String((t=a.message)!==null&&t!==void 0?t:s),details:(r=a.details)!==null&&r!==void 0?r:"",hint:(i=a.hint)!==null&&i!==void 0?i:"",code:(n=a.code)!==null&&n!==void 0?n:""})}}catch{}return new Ke({message:s||e,details:"",hint:"",code:""})}function Qs(s,e,t){var r;const i=s;return{success:!1,error:new Ke({message:`${(r=i?.name)!==null&&r!==void 0?r:"FetchError"}: ${i?.message}`,details:"",hint:"",code:""}),data:null,count:null,status:e,statusText:t}}function dn(s,e){return e===void 0||e<=0?s:(t,r)=>{const i=new AbortController,n=setTimeout(()=>i.abort(),e),a=r?.signal;if(a){if(a.aborted)return clearTimeout(n),s(t,r);const o=()=>{clearTimeout(n),i.abort()};return a.addEventListener("abort",o,{once:!0}),s(t,Te(Te({},r),{},{signal:i.signal})).finally(()=>{clearTimeout(n),a.removeEventListener("abort",o)})}return s(t,Te(Te({},r),{},{signal:i.signal})).finally(()=>clearTimeout(n))}}var un=class ci{constructor(e,{headers:t={},schema:r,fetch:i,timeout:n,urlLengthLimit:a=8e3,retry:o,wrapFetch:c}={}){this.url=e,this.headers=new Headers(t),this.schemaName=r,this.urlLengthLimit=a,this.timeout=n,this.wrapFetch=c,this.baseFetch=i??globalThis.fetch,this.fetch=this.baseFetch?this.decorateFetch(this.baseFetch):void 0,this.retry=o}decorateFetch(e){return dn(this.wrapFetch?this.wrapFetch(e):e,this.timeout)}from(e,t){var r,i;if(!e||typeof e!="string"||e.trim()==="")throw new Error("Invalid relation name: relation must be a non-empty string.");return new ln(new URL(`${this.url}/${e}`),{headers:new Headers(this.headers),schema:this.schemaName,fetch:t?.fetch?this.decorateFetch(t.fetch):this.fetch,urlLengthLimit:(r=t?.urlLengthLimit)!==null&&r!==void 0?r:this.urlLengthLimit,retry:(i=t?.retry)!==null&&i!==void 0?i:this.retry})}schema(e){return new ci(this.url,{headers:this.headers,schema:e,fetch:this.baseFetch,timeout:this.timeout,wrapFetch:this.wrapFetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}async getOpenApiSpec(){var e=this,t;const r=new Headers(e.headers);r.set("Accept","application/openapi+json"),e.schemaName&&r.set("Accept-Profile",e.schemaName);const i={};r.forEach((l,d)=>{i[d]=l});const n=(t=e.fetch)!==null&&t!==void 0?t:globalThis.fetch;let a;try{var o;a=await li(n,`${e.url}/`,{method:"GET",headers:i},(o=e.retry)!==null&&o!==void 0?o:!0)}catch(l){return Qs(l,0,"")}let c;try{c=await a.text()}catch(l){return Qs(l,a.status,a.statusText)}if(a.ok)try{return{success:!0,error:null,data:JSON.parse(c),count:null,status:a.status,statusText:a.statusText}}catch{}return{success:!1,error:cn(c,a.statusText),data:null,count:null,status:a.status,statusText:a.statusText}}rpc(e,t={},{head:r=!1,get:i=!1,count:n}={}){var a;let o;const c=new URL(`${this.url}/rpc/${e}`);let l;const d=h=>h!==null&&typeof h=="object"&&(!Array.isArray(h)||h.some(d)),u=r&&Object.values(t).some(d);u?(o="POST",l=t):r||i?(o=r?"HEAD":"GET",Object.entries(t).filter(([h,m])=>m!==void 0).map(([h,m])=>[h,Array.isArray(m)?`{${m.join(",")}}`:`${m}`]).forEach(([h,m])=>{c.searchParams.append(h,m)})):(o="POST",l=t);const p=new Headers(this.headers);return u?p.set("Prefer",n?`count=${n},return=minimal`:"return=minimal"):n&&p.set("Prefer",`count=${n}`),new He({method:o,url:c,headers:p,schema:this.schemaName,body:l,fetch:(a=this.fetch)!==null&&a!==void 0?a:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};class hn{constructor(){}static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",wsConstructor:WebSocket};const t=globalThis;if(typeof globalThis<"u"&&typeof t.WebSocket<"u")return{type:"native",wsConstructor:t.WebSocket};const r=typeof global<"u"?global:void 0;if(r&&typeof r.WebSocket<"u")return{type:"native",wsConstructor:r.WebSocket};if(typeof globalThis<"u"&&typeof t.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&t.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};const i=globalThis.process;if(i){const n=i.versions;if(n&&n.node)return{type:"unsupported",error:"Node.js detected but native WebSocket not found.",workaround:"Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){const e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let t=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),new Error(t)}static isWebSocketSupported(){try{return this.detectEnvironment().type==="native"}catch{return!1}}}const pn="2.120.0",fn=`realtime-js/${pn}`,di="1.0.0",ui="2.0.0",mn=ui,vn=1e4,gn=15e3,bn=1e4,yn=100,ve={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},hi={close:"phx_close",error:"phx_error",join:"phx_join",leave:"phx_leave",access_token:"access_token"},bs={connecting:"connecting",closing:"closing",closed:"closed"};class ft{constructor(e){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT="broadcast",this.allowedMetadataKeys=ft.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=e??ft.DEFAULT_METADATA_KEYS}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event=="string")return t(this._binaryEncodeUserBroadcastPush(e));let r=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(r))}_binaryEncodeUserBroadcastPush(e){var t;return this._isArrayBuffer((t=e.payload)===null||t===void 0?void 0:t.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){var t,r;const i=(r=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&r!==void 0?r:new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,i)}_encodeJsonUserBroadcastPush(e){var t,r;const i=(r=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&r!==void 0?r:{},a=new TextEncoder().encode(JSON.stringify(i)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,a)}_encodeUserBroadcastPush(e,t,r){var i,n;const a=new TextEncoder,o=a.encode(e.topic),c=a.encode((i=e.ref)!==null&&i!==void 0?i:""),l=a.encode((n=e.join_ref)!==null&&n!==void 0?n:""),d=a.encode(e.payload.event),u=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},p=a.encode(Object.keys(u).length===0?"":JSON.stringify(u));if(l.length>255)throw new Error(`joinRef length ${l.length} exceeds maximum of 255`);if(c.length>255)throw new Error(`ref length ${c.length} exceeds maximum of 255`);if(o.length>255)throw new Error(`topic length ${o.length} exceeds maximum of 255`);if(d.length>255)throw new Error(`userEvent length ${d.length} exceeds maximum of 255`);if(p.length>255)throw new Error(`metadata length ${p.length} exceeds maximum of 255`);const h=this.USER_BROADCAST_PUSH_META_LENGTH+l.length+c.length+o.length+d.length+p.length,m=new ArrayBuffer(this.HEADER_LENGTH+h),v=new DataView(m),g=new Uint8Array(m);let w=0;v.setUint8(w++,this.KINDS.userBroadcastPush),v.setUint8(w++,l.length),v.setUint8(w++,c.length),v.setUint8(w++,o.length),v.setUint8(w++,d.length),v.setUint8(w++,p.length),v.setUint8(w++,t),g.set(l,w),w+=l.length,g.set(c,w),w+=c.length,g.set(o,w),w+=o.length,g.set(d,w),w+=d.length,g.set(p,w),w+=p.length;var b=new Uint8Array(m.byteLength+r.byteLength);return b.set(new Uint8Array(m),0),b.set(new Uint8Array(r),m.byteLength),b.buffer}decode(e,t){if(this._isArrayBuffer(e)){let r=this._binaryDecode(e);return t(r)}if(typeof e=="string"){const r=JSON.parse(e),[i,n,a,o,c]=r;return t({join_ref:i,ref:n,topic:a,event:o,payload:c})}return t({})}_binaryDecode(e){const t=new DataView(e),r=t.getUint8(0),i=new TextDecoder;switch(r){case this.KINDS.userBroadcast:return this._decodeUserBroadcast(e,t,i)}}_decodeUserBroadcast(e,t,r){const i=t.getUint8(1),n=t.getUint8(2),a=t.getUint8(3),o=t.getUint8(4);let c=this.HEADER_LENGTH+4;const l=r.decode(e.slice(c,c+i));c=c+i;const d=r.decode(e.slice(c,c+n));c=c+n;const u=r.decode(e.slice(c,c+a));c=c+a;const p=e.slice(c,e.byteLength),h=o===this.JSON_ENCODING?JSON.parse(r.decode(p)):p,m={type:this.BROADCAST_EVENT,event:d,payload:h};return a>0&&(m.meta=JSON.parse(u)),{join_ref:null,ref:null,topic:l,event:this.BROADCAST_EVENT,payload:m}}_isArrayBuffer(e){var t;return e instanceof ArrayBuffer||((t=e?.constructor)===null||t===void 0?void 0:t.name)==="ArrayBuffer"}_pick(e,t){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).filter(([r])=>t.includes(r)))}}ft.DEFAULT_METADATA_KEYS=["persist"];var M;(function(s){s.abstime="abstime",s.bool="bool",s.date="date",s.daterange="daterange",s.float4="float4",s.float8="float8",s.int2="int2",s.int4="int4",s.int4range="int4range",s.int8="int8",s.int8range="int8range",s.json="json",s.jsonb="jsonb",s.money="money",s.numeric="numeric",s.oid="oid",s.reltime="reltime",s.text="text",s.time="time",s.timestamp="timestamp",s.timestamptz="timestamptz",s.timetz="timetz",s.tsrange="tsrange",s.tstzrange="tstzrange"})(M||(M={}));const Ys=(s,e,t={})=>{var r;const i=(r=t.skipTypes)!==null&&r!==void 0?r:[];return e?Object.keys(e).reduce((n,a)=>(n[a]=wn(a,s,e,i),n),{}):{}},wn=(s,e,t,r)=>{const i=e.find(o=>o.name===s),n=i?.type,a=t[s];return n&&!r.includes(n)?pi(n,a):ys(a)},pi=(s,e)=>{if(s.charAt(0)==="_"){const t=s.slice(1,s.length);return Sn(e,t)}switch(s){case M.bool:return _n(e);case M.float4:case M.float8:case M.int2:case M.int4:case M.int8:case M.numeric:case M.oid:return kn(e);case M.json:case M.jsonb:return $n(e);case M.timestamp:return xn(e);case M.abstime:case M.date:case M.daterange:case M.int4range:case M.int8range:case M.money:case M.reltime:case M.text:case M.time:case M.timestamptz:case M.timetz:case M.tsrange:case M.tstzrange:return ys(e);default:return ys(e)}},ys=s=>s,_n=s=>{switch(s){case"t":return!0;case"f":return!1;default:return s}},kn=s=>{if(typeof s=="string"){const e=parseFloat(s);if(!Number.isNaN(e))return e}return s},$n=s=>{if(typeof s=="string")try{return JSON.parse(s)}catch{return s}return s},Sn=(s,e)=>{if(typeof s!="string")return s;const t=s.length-1,r=s[t];if(s[0]==="{"&&r==="}"){let n;const a=s.slice(1,t);try{n=JSON.parse("["+a+"]")}catch{n=a?a.split(","):[]}return n.map(o=>pi(e,o))}return s},xn=s=>typeof s=="string"?s.replace(" ","T"):s,fi=s=>{const e=new URL(s);return e.protocol=e.protocol.replace(/^ws/i,"http"),e.pathname=e.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),e.pathname===""||e.pathname==="/"?e.pathname="/api/broadcast":e.pathname=e.pathname+"/api/broadcast",e.href};var Ge=s=>typeof s=="function"?s:function(){return s},En=typeof self<"u"?self:null,ze=typeof window<"u"?window:null,ne=En||ze||globalThis,Tn="2.0.0",An=1e4,Rn=1e3,Ln=100,ae={connecting:0,open:1,closing:2,closed:3},G={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},ce={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave"},ws={longpoll:"longpoll",websocket:"websocket"},On={complete:4},_s="base64url.bearer.phx.",xt=class{constructor(s,e,t,r){this.channel=s,this.event=e,this.payload=t||function(){return{}},this.receivedResp=null,this.timeout=r,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(s){this.timeout=s,this.reset(),this.send()}send(){this.hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(s,e){return this.hasReceived(s)&&e(this.receivedResp.response),this.recHooks.push({status:s,callback:e}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:s,response:e,_ref:t}){this.recHooks.filter(r=>r.status===s).forEach(r=>r.callback(e))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,s=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=s,this.matchReceive(s)}),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}hasReceived(s){return this.receivedResp&&this.receivedResp.status===s}trigger(s,e){this.channel.trigger(this.refEvent,{status:s,response:e})}},mi=class{constructor(s,e){this.callback=s,this.timerCalc=e,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}},Cn=class{constructor(s,e,t){this.state=G.closed,this.topic=s,this.params=Ge(e||{}),this.socket=t,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new xt(this,ce.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new mi(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive("ok",()=>{this.state=G.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(r=>r.send()),this.pushBuffer=[]}),this.joinPush.receive("error",r=>{this.state=G.errored,this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,r),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log("channel",`close ${this.topic}`),this.state=G.closed,this.socket.remove(this)}),this.onError(r=>{this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,r),this.isJoining()&&this.joinPush.reset(),this.state=G.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive("timeout",()=>{this.socket.hasLogger()&&this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),new xt(this,ce.leave,Ge({}),this.timeout).send(),this.state=G.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(ce.reply,(r,i)=>{this.trigger(this.replyEventName(i),r)})}join(s=this.timeout){if(this.joinedOnce)throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");return this.timeout=s,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(s=>s.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=G.closed,this.bindings=[]}onClose(s){this.on(ce.close,s)}onError(s){return this.on(ce.error,e=>s(e))}on(s,e){let t=this.bindingRef++;return this.bindings.push({event:s,ref:t,callback:e}),t}off(s,e){this.bindings=this.bindings.filter(t=>!(t.event===s&&(typeof e>"u"||e===t.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(s,e,t=this.timeout){if(e=e||{},!this.joinedOnce)throw new Error(`tried to push '${s}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let r=new xt(this,s,function(){return e},t);return this.canPush()?r.send():(r.startTimeout(),this.pushBuffer.push(r)),r}leave(s=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=G.leaving;let e=()=>{this.socket.hasLogger()&&this.socket.log("channel",`leave ${this.topic}`),this.trigger(ce.close,"leave")},t=new xt(this,ce.leave,Ge({}),s);return t.receive("ok",()=>e()).receive("timeout",()=>e()),t.send(),this.canPush()||t.trigger("ok",{}),t}onMessage(s,e,t){return e}filterBindings(s,e,t){return!0}isMember(s,e,t,r){return this.topic!==s?!1:r&&r!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log("channel","dropping outdated message",{topic:s,event:e,payload:t,joinRef:r}),!1):!0}joinRef(){return this.joinPush.ref}rejoin(s=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=G.joining,this.joinPush.resend(s))}trigger(s,e,t,r){let i=this.onMessage(s,e,t,r);if(e&&!i)throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");let n=this.bindings.filter(a=>a.event===s&&this.filterBindings(a,e,t));for(let a=0;a<n.length;a++)n[a].callback(i,t,r||this.joinRef())}replyEventName(s){return`chan_reply_${s}`}isClosed(){return this.state===G.closed}isErrored(){return this.state===G.errored}isJoined(){return this.state===G.joined}isJoining(){return this.state===G.joining}isLeaving(){return this.state===G.leaving}},Bt=class{static request(s,e,t,r,i,n,a){if(ne.XDomainRequest){let o=new ne.XDomainRequest;return this.xdomainRequest(o,s,e,r,i,n,a)}else if(ne.XMLHttpRequest){let o=new ne.XMLHttpRequest;return this.xhrRequest(o,s,e,t,r,i,n,a)}else{if(ne.fetch&&ne.AbortController)return this.fetchRequest(s,e,t,r,i,n,a);throw new Error("No suitable XMLHttpRequest implementation found")}}static fetchRequest(s,e,t,r,i,n,a){let o={method:s,headers:t,body:r},c=null;return i&&(c=new AbortController,setTimeout(()=>c.abort(),i),o.signal=c.signal),ne.fetch(e,o).then(l=>l.text()).then(l=>this.parseJSON(l)).then(l=>a&&a(l)).catch(l=>{l.name==="AbortError"&&n?n():a&&a(null)}),c}static xdomainRequest(s,e,t,r,i,n,a){return s.timeout=i,s.open(e,t),s.onload=()=>{let o=this.parseJSON(s.responseText);a&&a(o)},n&&(s.ontimeout=n),s.onprogress=()=>{},s.send(r),s}static xhrRequest(s,e,t,r,i,n,a,o){s.open(e,t,!0),s.timeout=n;for(let[c,l]of Object.entries(r))s.setRequestHeader(c,l);return s.onerror=()=>o&&o(null),s.onreadystatechange=()=>{if(s.readyState===On.complete&&o){let c=this.parseJSON(s.responseText);o(c)}},a&&(s.ontimeout=a),s.send(i),s}static parseJSON(s){if(!s||s==="")return null;try{return JSON.parse(s)}catch{return console&&console.log("failed to parse JSON response",s),null}}static serialize(s,e){let t=[];for(var r in s){if(!Object.prototype.hasOwnProperty.call(s,r))continue;let i=e?`${e}[${r}]`:r,n=s[r];typeof n=="object"?t.push(this.serialize(n,i)):t.push(encodeURIComponent(i)+"="+encodeURIComponent(n))}return t.join("&")}static appendParams(s,e){if(Object.keys(e).length===0)return s;let t=s.match(/\?/)?"&":"?";return`${s}${t}${this.serialize(e)}`}},In=s=>{let e="",t=new Uint8Array(s),r=t.byteLength;for(let i=0;i<r;i++)e+=String.fromCharCode(t[i]);return btoa(e)},Ne=class{constructor(s,e){e&&e.length===2&&e[1].startsWith(_s)&&(this.authToken=atob(e[1].slice(_s.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(s),this.readyState=ae.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(s){return s.replace("ws://","http://").replace("wss://","https://").replace(new RegExp("(.*)/"+ws.websocket),"$1/"+ws.longpoll)}endpointURL(){return Bt.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(s,e,t){this.close(s,e,t),this.readyState=ae.connecting}ontimeout(){this.onerror("timeout"),this.closeAndRetry(1005,"timeout",!1)}isActive(){return this.readyState===ae.open||this.readyState===ae.connecting}poll(){const s={Accept:"application/json"};this.authToken&&(s["X-Phoenix-AuthToken"]=this.authToken),this.ajax("GET",s,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:r,messages:i}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,"session_gone",!1);return}this.token=r}else t=0;switch(t){case 200:i.forEach(n=>{setTimeout(()=>this.onmessage({data:n}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=ae.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,"forbidden",!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,"internal server error",500);break;default:throw new Error(`unhandled poll status ${t}`)}})}send(s){typeof s!="string"&&(s=In(s)),this.currentBatch?this.currentBatch.push(s):this.awaitingBatchAck?this.batchBuffer.push(s):(this.currentBatch=[s],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(s,e=0){this.awaitingBatchAck=!0;const t=e+Ln,r=s.slice(e,t);this.ajax("POST",{"Content-Type":"application/x-ndjson"},r.join(`
`),()=>this.onerror("timeout"),i=>{!i||i.status!==200?(this.awaitingBatchAck=!1,this.onerror(i&&i.status),this.closeAndRetry(1011,"internal server error",!1)):t<s.length?this.batchSend(s,t):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(s,e,t){for(let i of this.reqs)i.abort();this.readyState=ae.closed;let r=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:s,reason:e,wasClean:t});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<"u"?this.onclose(new CloseEvent("close",r)):this.onclose(r)}ajax(s,e,t,r,i){let n,a=()=>{this.reqs.delete(n),r()};n=Bt.request(s,this.endpointURL(),e,t,this.timeout,a,o=>{this.reqs.delete(n),this.isActive()&&i(o)}),this.reqs.add(n)}},Pn=class at{constructor(e,t={}){let r=t.events||{state:"presence_state",diff:"presence_diff"};this.state=Object.create(null),this.pendingDiffs=[],this.channel=e,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(r.state,i=>{let{onJoin:n,onLeave:a,onSync:o}=this.caller;this.joinRef=this.channel.joinRef(),this.state=at.syncState(this.state,i,n,a),this.pendingDiffs.forEach(c=>{this.state=at.syncDiff(this.state,c,n,a)}),this.pendingDiffs=[],o()}),this.channel.on(r.diff,i=>{let{onJoin:n,onLeave:a,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(i):(this.state=at.syncDiff(this.state,i,n,a),o())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(e){return at.list(this.state,e)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,r,i){let n=this.toNullProtoObj(this.clone(e));t=this.toNullProtoObj(t);let a=Object.create(null),o=Object.create(null);return this.map(n,(c,l)=>{t[c]||(o[c]=l)}),this.map(t,(c,l)=>{let d=n[c];if(d){let u=l.metas.map(v=>v.phx_ref),p=d.metas.map(v=>v.phx_ref),h=l.metas.filter(v=>p.indexOf(v.phx_ref)<0),m=d.metas.filter(v=>u.indexOf(v.phx_ref)<0);h.length>0&&(a[c]=l,a[c].metas=h),m.length>0&&(o[c]=this.clone(d),o[c].metas=m)}else a[c]=l}),this.syncDiff(n,{joins:a,leaves:o},r,i)}static syncDiff(e,t,r,i){e=this.toNullProtoObj(e);let{joins:n,leaves:a}=this.clone(t);return r||(r=function(){}),i||(i=function(){}),this.map(n,(o,c)=>{let l=e[o];if(e[o]=this.clone(c),l){let d=e[o].metas.map(p=>p.phx_ref),u=l.metas.filter(p=>d.indexOf(p.phx_ref)<0);e[o].metas.unshift(...u)}r(o,l,c)}),this.map(a,(o,c)=>{let l=e[o];if(!l)return;let d=c.metas.map(u=>u.phx_ref);l.metas=l.metas.filter(u=>d.indexOf(u.phx_ref)<0),i(o,l,c),l.metas.length===0&&delete e[o]}),e}static list(e,t){return t||(t=function(r,i){return i}),this.map(e,(r,i)=>t(r,i))}static map(e,t){return Object.getOwnPropertyNames(e).map(r=>t(r,e[r]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let t=Object.create(null);return Object.getOwnPropertyNames(e).forEach(r=>{t[r]=e[r]}),t}static clone(e){return JSON.parse(JSON.stringify(e))}},Et={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(s,e){if(s.payload.constructor===ArrayBuffer)return e(this.binaryEncode(s));{let t=[s.join_ref,s.ref,s.topic,s.event,s.payload];return e(JSON.stringify(t))}},decode(s,e){if(s.constructor===ArrayBuffer)return e(this.binaryDecode(s));{let[t,r,i,n,a]=JSON.parse(s);return e({join_ref:t,ref:r,topic:i,event:n,payload:a})}},binaryEncode(s){let{join_ref:e,ref:t,event:r,topic:i,payload:n}=s,a=new TextEncoder,o=a.encode(e),c=a.encode(t),l=a.encode(i),d=a.encode(r);this.assertFieldSize(o.byteLength,"join_ref"),this.assertFieldSize(c.byteLength,"ref"),this.assertFieldSize(l.byteLength,"topic"),this.assertFieldSize(d.byteLength,"event");let u=this.META_LENGTH+o.byteLength+c.byteLength+l.byteLength+d.byteLength,p=new ArrayBuffer(this.HEADER_LENGTH+u),h=new Uint8Array(p),m=new DataView(p),v=0;m.setUint8(v++,this.KINDS.push),m.setUint8(v++,o.byteLength),m.setUint8(v++,c.byteLength),m.setUint8(v++,l.byteLength),m.setUint8(v++,d.byteLength),h.set(o,v),v+=o.byteLength,h.set(c,v),v+=c.byteLength,h.set(l,v),v+=l.byteLength,h.set(d,v),v+=d.byteLength;var g=new Uint8Array(p.byteLength+n.byteLength);return g.set(h,0),g.set(new Uint8Array(n),p.byteLength),g.buffer},assertFieldSize(s,e){if(s>255)throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${s} bytes`)},binaryDecode(s){let e=new DataView(s),t=e.getUint8(0),r=new TextDecoder;switch(t){case this.KINDS.push:return this.decodePush(s,e,r);case this.KINDS.reply:return this.decodeReply(s,e,r);case this.KINDS.broadcast:return this.decodeBroadcast(s,e,r)}},decodePush(s,e,t){let r=e.getUint8(1),i=e.getUint8(2),n=e.getUint8(3),a=this.HEADER_LENGTH+this.META_LENGTH-1,o=t.decode(s.slice(a,a+r));a=a+r;let c=t.decode(s.slice(a,a+i));a=a+i;let l=t.decode(s.slice(a,a+n));a=a+n;let d=s.slice(a,s.byteLength);return{join_ref:o,ref:null,topic:c,event:l,payload:d}},decodeReply(s,e,t){let r=e.getUint8(1),i=e.getUint8(2),n=e.getUint8(3),a=e.getUint8(4),o=this.HEADER_LENGTH+this.META_LENGTH,c=t.decode(s.slice(o,o+r));o=o+r;let l=t.decode(s.slice(o,o+i));o=o+i;let d=t.decode(s.slice(o,o+n));o=o+n;let u=t.decode(s.slice(o,o+a));o=o+a;let p=s.slice(o,s.byteLength),h={status:u,response:p};return{join_ref:c,ref:l,topic:d,event:ce.reply,payload:h}},decodeBroadcast(s,e,t){let r=e.getUint8(1),i=e.getUint8(2),n=this.HEADER_LENGTH+2,a=t.decode(s.slice(n,n+r));n=n+r;let o=t.decode(s.slice(n,n+i));n=n+i;let c=s.slice(n,s.byteLength);return{join_ref:null,ref:null,topic:a,event:o,payload:c}}},jn=class{constructor(s,e={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=e.timeout||An,this.transport=e.transport||ne.WebSocket||Ne,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=e.longPollFallbackMs,this.fallbackTimer=null;let t=null;try{t=ne&&ne.sessionStorage}catch{}this.sessionStore=e.sessionStorage||t,this.establishedConnections=0,this.defaultEncoder=Et.encode.bind(Et),this.defaultDecoder=Et.decode.bind(Et),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=e.binaryType||"arraybuffer",this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport!==Ne?(this.encode=e.encode||this.defaultEncoder,this.decode=e.decode||this.defaultDecoder):(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder);let r=null;ze&&ze.addEventListener&&(ze.addEventListener("pagehide",i=>{this.conn&&(this.disconnect(),r=this.connectClock)}),ze.addEventListener("pageshow",i=>{r===this.connectClock&&(r=null,this.connect())}),ze.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=e.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=e.autoSendHeartbeat??!0,this.heartbeatCallback=e.heartbeatCallback??(()=>{}),this.rejoinAfterMs=i=>e.rejoinAfterMs?e.rejoinAfterMs(i):[1e3,2e3,5e3][i-1]||1e4,this.reconnectAfterMs=i=>e.reconnectAfterMs?e.reconnectAfterMs(i):[10,50,100,150,200,250,500,1e3,2e3][i-1]||5e3,this.logger=e.logger||null,!this.logger&&e.debug&&(this.logger=(i,n,a)=>{console.log(`${i}: ${n}`,a)}),this.longpollerTimeout=e.longpollerTimeout||2e4,this.params=Ge(e.params||{}),this.endPoint=`${s}/${ws.websocket}`,this.vsn=e.vsn||Tn,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new mi(()=>{if(this.pageHidden){this.log("Not reconnecting as page is hidden!"),this.teardown();return}this.teardown(async()=>{e.beforeReconnect&&await e.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=e.authToken&&Ge(e.authToken)}getLongPollTransport(){return Ne}replaceTransport(s){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&(this.conn.close(),this.conn=null),this.transport=s}protocol(){return location.protocol.match(/^https/)?"wss":"ws"}endPointURL(){let s=Bt.appendParams(Bt.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return s.charAt(0)!=="/"?s:s.charAt(1)==="/"?`${this.protocol()}:${s}`:`${this.protocol()}://${location.host}${s}`}disconnect(s,e,t){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,s&&s()},e,t)}connect(s){s&&(console&&console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"),this.params=Ge(s)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==Ne?this.connectWithFallback(Ne,this.longPollFallbackMs):this.transportConnect())}log(s,e,t){this.logger&&this.logger(s,e,t)}hasLogger(){return this.logger!==null}onOpen(s){let e=this.makeRef();return this.stateChangeCallbacks.open.push([e,s]),e}onClose(s){let e=this.makeRef();return this.stateChangeCallbacks.close.push([e,s]),e}onError(s){let e=this.makeRef();return this.stateChangeCallbacks.error.push([e,s]),e}onMessage(s){let e=this.makeRef();return this.stateChangeCallbacks.message.push([e,s]),e}onHeartbeat(s){this.heartbeatCallback=s}ping(s){if(!this.isConnected())return!1;let e=this.makeRef(),t=Date.now();this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:e});let r=this.onMessage(i=>{i.ref===e&&(this.off([r]),s(Date.now()-t))});return!0}transportName(s){switch(s){case Ne:return"LongPoll";default:return s.name}}transportConnect(){this.connectClock++,this.closeWasClean=!1;let s;this.authToken&&(s=["phoenix",`${_s}${btoa(this.authToken()).replace(/=/g,"")}`]),this.conn=new this.transport(this.endPointURL(),s),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(s){return this.sessionStore&&this.sessionStore.getItem(s)}storeSession(s,e){this.sessionStore&&this.sessionStore.setItem(s,e)}connectWithFallback(s,e=2500){clearTimeout(this.fallbackTimer);let t=!1,r=!0,i,n,a=this.transportName(s),o=c=>{this.log("transport",`falling back to ${a}...`,c),this.off([i,n]),r=!1,this.replaceTransport(s),this.transportConnect()};if(this.getSession(`phx:fallback:${a}`))return o("memorized");this.fallbackTimer=setTimeout(o,e),n=this.onError(c=>{this.log("transport","error",c),r&&!t&&(clearTimeout(this.fallbackTimer),o(c))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(t=!0,!r){let c=this.transportName(s);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${c}`,"true"),this.log("transport",`established ${c} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(o,e),this.ping(c=>{this.log("transport","connected to primary after",c),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log("transport",`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks("open")}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(s){this.log("error","error in heartbeat callback",s)}this.triggerChanError(new Error("heartbeat timeout")),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),Rn,"heartbeat timeout")}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(s,e,t){if(!this.conn)return s&&s();const r=this.conn;this.waitForBufferDone(r,()=>{e?r.close(e,t||""):r.close(),this.waitForSocketClosed(r,()=>{this.conn===r&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),s&&s()})})}waitForBufferDone(s,e,t=1){if(t===5||!s.bufferedAmount){e();return}setTimeout(()=>{this.waitForBufferDone(s,e,t+1)},150*t)}waitForSocketClosed(s,e,t=1){if(t===5||s.readyState===ae.closed){e();return}setTimeout(()=>{this.waitForSocketClosed(s,e,t+1)},150*t)}onConnClose(s){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log("transport","close",s),this.triggerChanError(s),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks("close",s)}onConnError(s){this.hasLogger()&&this.log("transport","error",s);let e=this.transport,t=this.establishedConnections;this.triggerStateCallbacks("error",s,e,t),(e===this.transport||t>0)&&this.triggerChanError(s)}triggerChanError(s){this.channels.forEach(e=>{e.isErrored()||e.isLeaving()||e.isClosed()||e.trigger(ce.error,s)})}connectionState(){switch(this.conn&&this.conn.readyState){case ae.connecting:return"connecting";case ae.open:return"open";case ae.closing:return"closing";default:return"closed"}}isConnected(){return this.connectionState()==="open"}remove(s){this.off(s.stateChangeRefs),this.channels=this.channels.filter(e=>e!==s)}off(s){for(let e in this.stateChangeCallbacks)this.stateChangeCallbacks[e]=this.stateChangeCallbacks[e].filter(([t])=>s.indexOf(t)===-1)}channel(s,e={}){let t=new Cn(s,e,this);return this.channels.push(t),t}push(s){if(this.hasLogger()){let{topic:e,event:t,payload:r,ref:i,join_ref:n}=s;this.log("push",`${e} ${t} (${n}, ${i})`,r)}this.isConnected()?this.encode(s,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(s,e=>this.conn.send(e)))}makeRef(){let s=this.ref+1;return s===this.ref?this.ref=0:this.ref=s,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(s){this.log("error","error in heartbeat callback",s)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(s){this.log("error","error in heartbeat callback",s)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(s=>s()),this.sendBuffer=[])}onConnMessage(s){this.decode(s.data,e=>{let{topic:t,event:r,payload:i,ref:n,join_ref:a}=e;if(n&&n===this.pendingHeartbeatRef){const o=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(i.status==="ok"?"ok":"error",o)}catch(c){this.log("error","error in heartbeat callback",c)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log("receive",`${i.status||""} ${t} ${r} ${n&&"("+n+")"||""}`.trim(),i);for(let o=0;o<this.channels.length;o++){const c=this.channels[o];c.isMember(t,r,i,a)&&c.trigger(r,i,n,a)}this.triggerStateCallbacks("message",e)})}triggerStateCallbacks(s,...e){try{this.stateChangeCallbacks[s].forEach(([t,r])=>{try{r(...e)}catch(i){this.log("error",`error in ${s} callback`,i)}})}catch(t){this.log("error",`error triggering ${s} callbacks`,t)}}leaveOpenTopic(s){let e=this.channels.find(t=>t.topic===s&&(t.isJoined()||t.isJoining()));e&&(this.hasLogger()&&this.log("transport",`leaving duplicate topic "${s}"`),e.leave())}};class ut{constructor(e,t){const r=Nn(t);this.presence=new Pn(e.getChannel(),r),this.presence.onJoin((i,n,a)=>{const o=ut.onJoinPayload(i,n,a);e.getChannel().trigger("presence",o)}),this.presence.onLeave((i,n,a)=>{const o=ut.onLeavePayload(i,n,a);e.getChannel().trigger("presence",o)}),this.presence.onSync(()=>{e.getChannel().trigger("presence",{event:"sync"})})}get state(){return ut.transformState(this.presence.state)}static transformState(e){return e=qn(e),Object.getOwnPropertyNames(e).reduce((t,r)=>{const i=e[r];return t[r]=jt(i),t},{})}static onJoinPayload(e,t,r){const i=Xs(t),n=jt(r);return{event:"join",key:e,currentPresences:i,newPresences:n}}static onLeavePayload(e,t,r){const i=Xs(t),n=jt(r);return{event:"leave",key:e,currentPresences:i,leftPresences:n}}}function jt(s){return s.metas.map(e=>{const t=Object.getOwnPropertyDescriptors(e),r=Object.defineProperties({},t);return r.presence_ref=r.phx_ref,delete r.phx_ref,delete r.phx_ref_prev,r})}function qn(s){return JSON.parse(JSON.stringify(s))}function Nn(s){return s?.events&&{events:s.events}}function Xs(s){return s?.metas?jt(s):[]}var Zs;(function(s){s.SYNC="sync",s.JOIN="join",s.LEAVE="leave"})(Zs||(Zs={}));class Mn{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new ut(this.channel.channelAdapter,t)}}function Un(s){if(s instanceof Error)return s;if(typeof s=="string")return new Error(s);if(s&&typeof s=="object"){const e=s;if(typeof e.code=="number"){const t=typeof e.reason=="string"&&e.reason?` (${e.reason})`:"";return new Error(`socket closed: ${e.code}${t}`,{cause:s})}return new Error("channel error: transport failure",{cause:s})}return new Error("channel error: connection lost")}class Dn{constructor(e,t,r){const i=Bn(r);this.channel=e.getSocket().channel(t,i),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,r){let i;try{i=this.channel.push(e,t,r)}catch{throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>yn){const n=this.channel.pushBuffer.shift();n.cancelTimeout(),this.socket.log("channel",`discarded push due to buffer overflow: ${n.event}`,n.payload())}return i}updateJoinPayload(e){const t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===ve.joined}isJoined(){return this.state===ve.joined}isJoining(){return this.state===ve.joining}isClosed(){return this.state===ve.closed}isLeaving(){return this.state===ve.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}}function Bn(s){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},s.config)}}const Fn=/[,()"\\]/,Hn=s=>Fn.test(s)||s!==s.trim(),zn=s=>`"${s.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`,er=s=>{const e=s===null?"null":String(s);return Hn(e)?zn(e):e},Wn=s=>s===null?"null":String(s),Vn=(s,e)=>{if(s==="in"){const t=Array.isArray(e)?e:[e];if(t.length===0)throw new Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(t)).map(i=>er(i)).join(",")})`}return s==="is"?`is.${Wn(e)}`:`${s}.${er(e)}`};class Kn{constructor(){this.filters=[]}add(e,t,r,i=!1){const n=i?"not.":"";return this.filters.push(`${e}=${n}${Vn(t,r)}`),this}eq(e,t){return this.add(e,"eq",t)}neq(e,t){return this.add(e,"neq",t)}gt(e,t){return this.add(e,"gt",t)}gte(e,t){return this.add(e,"gte",t)}lt(e,t){return this.add(e,"lt",t)}lte(e,t){return this.add(e,"lte",t)}in(e,t){return this.add(e,"in",t)}like(e,t){return this.add(e,"like",t)}ilike(e,t){return this.add(e,"ilike",t)}match(e,t){return this.add(e,"match",t)}imatch(e,t){return this.add(e,"imatch",t)}is(e,t){return this.add(e,"is",t)}isDistinct(e,t){return this.add(e,"isdistinct",t)}not(e,t,r){return this.add(e,t,r,!0)}build(){return this.filters.join(",")}toString(){return this.build()}}var tr;(function(s){s.ALL="*",s.INSERT="INSERT",s.UPDATE="UPDATE",s.DELETE="DELETE"})(tr||(tr={}));var Se;(function(s){s.BROADCAST="broadcast",s.PRESENCE="presence",s.POSTGRES_CHANGES="postgres_changes",s.SYSTEM="system"})(Se||(Se={}));var de;(function(s){s.SUBSCRIBED="SUBSCRIBED",s.TIMED_OUT="TIMED_OUT",s.CLOSED="CLOSED",s.CHANNEL_ERROR="CHANNEL_ERROR"})(de||(de={}));class ue{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},r){var i,n;if(this.topic=e,this.params=t,this.socket=r,this.bindings={},this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config),this.channelAdapter=new Dn(this.socket.socketAdapter,e,this.params),this.presence=new Mn(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=fi(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&(!((n=(i=this.params.config)===null||i===void 0?void 0:i.broadcast)===null||n===void 0)&&n.replay))throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,t=this.timeout){var r,i,n,a;if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){const{config:{broadcast:o,presence:c,private:l,postgres_changes_options:d}}=this.params,u=(i=(r=this.bindings.postgres_changes)===null||r===void 0?void 0:r.map(g=>g.filter))!==null&&i!==void 0?i:[],p=!!this.bindings[Se.PRESENCE]&&this.bindings[Se.PRESENCE].length>0||((n=this.params.config.presence)===null||n===void 0?void 0:n.enabled)===!0,h={},m=Object.assign({broadcast:o,presence:Object.assign(Object.assign({},c),{enabled:p}),postgres_changes:u,private:l},d?{postgres_changes_options:d}:{});this.socket.accessTokenValue&&(h.access_token=this.socket.accessTokenValue),this._onError(g=>{e?.(de.CHANNEL_ERROR,Un(g))}),this._onClose(()=>e?.(de.CLOSED)),this.updateJoinPayload(Object.assign({config:m},h)),this._updateFilterMessage();const v=d?.wait&&u.length>0?Math.max(t,((a=d.timeout)!==null&&a!==void 0?a:gn)+bn):t;this.channelAdapter.subscribe(v).receive("ok",async({postgres_changes:g})=>{if(this.socket._isManualToken()||this.socket.setAuth(),g===void 0){e?.(de.SUBSCRIBED);return}this._updatePostgresBindings(g,e)}).receive("error",g=>{this.state=ve.errored;const w=Object.values(g).join(", ")||"error";e?.(de.CHANNEL_ERROR,new Error(w,{cause:g}))}).receive("timeout",()=>{e?.(de.TIMED_OUT)})}return this}_updatePostgresBindings(e,t){var r;const i=this.bindings.postgres_changes,n=(r=i?.length)!==null&&r!==void 0?r:0,a=[];for(let o=0;o<n;o++){const c=i[o],{filter:{event:l,schema:d,table:u,filter:p}}=c,h=e&&e[o];if(h&&h.event===l&&ue.isFilterValueEqual(h.schema,d)&&ue.isFilterValueEqual(h.table,u)&&ue.isFilterValueEqual(h.filter,p))a.push(Object.assign(Object.assign({},c),{id:h.id}));else{this.unsubscribe(),this.state=ve.errored,t?.(de.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=a,this.state!=ve.errored&&t&&t(de.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,r){const i=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),n=e===Se.PRESENCE||e===Se.POSTGRES_CHANGES;if(i&&n)throw this.socket.log("channel",`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,t,r)}async httpSend(e,t,r={}){var i;if(t==null)return Promise.reject(new Error("Payload is required for httpSend()"));const n=t instanceof ArrayBuffer||ArrayBuffer.isView(t),a={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":n?"application/octet-stream":"application/json"};this.socket.accessTokenValue&&(a.Authorization=`Bearer ${this.socket.accessTokenValue}`);const o=new URL(this.broadcastEndpointURL);if(o.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&o.searchParams.set("private","true"),r.persist){if(!this.private)return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));const u=typeof r.persist=="object"?r.persist.ttl:void 0;u===void 0?o.searchParams.set("persist","true"):o.searchParams.set("persist[ttl]",String(u))}const c={method:"POST",headers:a,body:n?t:JSON.stringify(t)},l=await this._fetchWithTimeout(o.toString(),c,(i=r.timeout)!==null&&i!==void 0?i:this.timeout);if(l.status===202)return{success:!0};if(l.status===404)return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));let d=l.statusText;try{const u=await l.json();d=u.error||u.message||d}catch{}return Promise.reject(new Error(d))}async send(e,t={}){var r,i;if(e.type==="broadcast"&&e.persist&&(!this.private||this.socket.vsn===di)){const n=this.private?"Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.":"Realtime send() cannot store a message on a public channel.";return this.socket.hasLogger()?this.socket.log("channel",n):console.error(n),"error"}if(!this.channelAdapter.canPush()&&e.type==="broadcast"){const n="Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";this.socket.hasLogger()?this.socket.log("channel",n):console.warn(n);const{event:a,payload:o}=e;if(e.persist){const d="Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";return this.socket.hasLogger()?this.socket.log("channel",d):console.error(d),"error"}const c={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"};this.socket.accessTokenValue&&(c.Authorization=`Bearer ${this.socket.accessTokenValue}`);const l={method:"POST",headers:c,body:JSON.stringify({messages:[{topic:this.subTopic,event:a,payload:o,private:this.private}]})};try{const d=await this._fetchWithTimeout(this.broadcastEndpointURL,l,(r=t.timeout)!==null&&r!==void 0?r:this.timeout);return await((i=d.body)===null||i===void 0?void 0:i.cancel()),d.ok?"ok":"error"}catch(d){return d instanceof Error&&d.name==="AbortError"?"timed out":"error"}}else return new Promise(n=>{var a,o,c;const l=this.channelAdapter.push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((c=(o=(a=this.params)===null||a===void 0?void 0:a.config)===null||o===void 0?void 0:o.broadcast)===null||c===void 0)&&c.ack)&&n("ok"),l.receive("ok",()=>n("ok")),l.receive("error",d=>n(e.persist&&typeof d?.error=="string"?d.error:"error")),l.receive("timeout",()=>n("timed out"))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive("ok",()=>t("ok")).receive("timeout",()=>t("timed out")).receive("error",()=>t("error"))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,r){const i=new AbortController,n=setTimeout(()=>i.abort(),r),a=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:i.signal}));return clearTimeout(n),a}_on(e,t,r){var i;const n=e.toLocaleLowerCase(),a=t?.filter;if((a instanceof Kn||typeof a=="object"&&a!==null&&typeof a.build=="function")&&(t=Object.assign(Object.assign({},t),{filter:a.build()})),n===Se.POSTGRES_CHANGES&&((i=this.bindings[n])===null||i===void 0?void 0:i.find(d=>ue.isSamePostgresFilter(d.filter,t))))return this.socket.log("error",`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,t),this;const o=this.channelAdapter.on(e,r),c={type:n,filter:t,callback:r,ref:o};return this.bindings[n]?this.bindings[n].push(c):this.bindings[n]=[c],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,r)=>{var i,n,a,o,c,l,d;const u=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(u,r))return!1;const p=(i=this.bindings[u])===null||i===void 0?void 0:i.find(h=>h.ref===e.ref);if(!p)return!0;if(["broadcast","presence","postgres_changes"].includes(u))if("id"in p){const h=p.id,m=(n=p.filter)===null||n===void 0?void 0:n.event;return h&&((a=t.ids)===null||a===void 0?void 0:a.includes(h))&&(m==="*"||m?.toLocaleLowerCase()===((o=t.data)===null||o===void 0?void 0:o.type.toLocaleLowerCase()))}else{const h=(l=(c=p?.filter)===null||c===void 0?void 0:c.event)===null||l===void 0?void 0:l.toLocaleLowerCase();return h==="*"||h===((d=t?.event)===null||d===void 0?void 0:d.toLocaleLowerCase())}else return p.type.toLocaleLowerCase()===u})}_notThisChannelEvent(e,t){const{close:r,error:i,leave:n,join:a}=hi;return t&&[r,i,n,a].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,r)=>{if(typeof t=="object"&&"ids"in t){const i=t.data,{schema:n,table:a,commit_timestamp:o,type:c,errors:l}=i;return Object.assign(Object.assign({},{schema:n,table:a,commit_timestamp:o,eventType:c,new:{},old:{},errors:l}),this._getPayloadRecords(i))}return t})}copyBindings(e){if(this.joinedOnce)throw new Error("cannot copy bindings into joined channel");for(const t in e.bindings)for(const r of e.bindings[t])this._on(r.type,r.filter,r.callback)}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}static isSamePostgresFilter(e,t){var r,i,n,a;const o=(i=(r=e?.select)===null||r===void 0?void 0:r.join())!==null&&i!==void 0?i:void 0,c=(a=(n=t?.select)===null||n===void 0?void 0:n.join())!==null&&a!==void 0?a:void 0;return e?.event===t?.event&&ue.isFilterValueEqual(e?.schema,t?.schema)&&ue.isFilterValueEqual(e?.table,t?.table)&&ue.isFilterValueEqual(e?.filter,t?.filter)&&o===c}_getPayloadRecords(e){const t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=Ys(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=Ys(e.columns,e.old_record)),t}}class Gn{constructor(e,t){this.socket=new jn(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,r,i=1e4){return new Promise(n=>{setTimeout(()=>n("timeout"),i),this.socket.disconnect(()=>{e(),n("ok")},t,r)})}push(e){this.socket.push(e)}log(e,t,r){this.socket.log(e,t,r)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==bs.connecting}isDisconnecting(){return this.socket.connectionState()==bs.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}}const sr={HEARTBEAT_INTERVAL:25e3},Jn=[1e3,2e3,5e3,1e4],Qn=1e4;function Yn(){const s=new Map;return{get length(){return s.size},clear(){s.clear()},getItem(e){return s.has(e)?s.get(e):null},key(e){var t;return(t=Array.from(s.keys())[e])!==null&&t!==void 0?t:null},removeItem(e){s.delete(e)},setItem(e,t){s.set(e,String(t))}}}function Xn(){try{if(typeof globalThis<"u"&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return Yn()}const Zn=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;class ea{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){var r;if(this.channels=new Array,this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint="",this.headers={},this.params={},this.ref=0,this.serializer=new ft,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=n=>n?(...a)=>n(...a):(...a)=>fetch(...a),!(!((r=t?.params)===null||r===void 0)&&r.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=t.params.apikey;const i=this._initializeOptions(t);this.socketAdapter=new Gn(e,i),this.httpEndpoint=fi(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely("connect"),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){const t=e.message;throw new Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this._cancelPendingDisconnect(),this.isDisconnecting()?"ok":await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return t==="ok"&&e.teardown(),t}async removeAllChannels(){const e=this.channels.map(async r=>{const i=await r.unsubscribe();return r.teardown(),i}),t=await Promise.all(e);return await this.disconnect(),t}log(e,t,r){this.socketAdapter.log(e,t,r)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||bs.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){const r=`realtime:${e}`,i=this.getChannels().find(n=>n.topic===r);if(i)return i;{const n=new ue(`realtime:${e}`,t,this);return this._cancelPendingDisconnect(),this.channels.push(n),n}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){const t=++this._authGeneration,r=this._performAuth(e,t);t===this._authGeneration&&(this._authPromise=r);try{await r}finally{this._authPromise===r&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic),this.channels.length===0&&(this.log("transport","no channels remaining, scheduling disconnect"),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log("transport","disconnecting immediately - no channels"),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log("transport","deferred disconnect fired - no channels, disconnecting"),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log("transport",`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log("transport","pending disconnect cancelled - channel activity detected"),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,t){let r,i=!1;if(e)r=e,i=!0;else if(this.accessToken)try{r=await this.accessToken()}catch(n){this.log("error","Error fetching access token from callback",n),r=this.accessTokenValue}else r=this.accessTokenValue;t===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:i&&(this._manuallySetToken=!0),this.accessTokenValue!=r&&(this.accessTokenValue=r,this.channels.forEach(n=>{const a={access_token:r,version:fn};n.updateJoinPayload(a),n.joinedOnce&&n.channelAdapter.isJoined()&&n.channelAdapter.push(hi.access_token,{access_token:r})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this._isManualToken()||this.setAuth().catch(t=>{this.log("error",`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(t=>{this.log("error","error waiting for auth on connect",t)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,r)=>{t!=="disconnected"&&(t=="sent"&&this._setAuthSafely(),e&&e(t,r))}}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");const e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&(this.log("worker","terminating worker"),this.workerRef.terminate(),this.workerRef=void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{const r=new Blob([Zn],{type:"application/javascript"});t=URL.createObjectURL(r)}return t}_initializeOptions(e){var t,r,i,n,a,o,c,l,d,u,p,h;this.worker=(t=e?.worker)!==null&&t!==void 0?t:!1,this.accessToken=(r=e?.accessToken)!==null&&r!==void 0?r:null;const m={};m.timeout=(i=e?.timeout)!==null&&i!==void 0?i:vn,m.heartbeatIntervalMs=(n=e?.heartbeatIntervalMs)!==null&&n!==void 0?n:sr.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=(a=e?.disconnectOnEmptyChannelsAfterMs)!==null&&a!==void 0?a:2*((o=e?.heartbeatIntervalMs)!==null&&o!==void 0?o:sr.HEARTBEAT_INTERVAL),m.transport=(c=e?.transport)!==null&&c!==void 0?c:hn.getWebSocketConstructor(),m.params=e?.params,m.logger=e?.logger,m.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),m.sessionStorage=(l=e?.sessionStorage)!==null&&l!==void 0?l:Xn(),m.reconnectAfterMs=(d=e?.reconnectAfterMs)!==null&&d!==void 0?d:(b=>Jn[b-1]||Qn);let v,g;const w=(u=e?.vsn)!==null&&u!==void 0?u:mn;switch(w){case di:v=(b,_)=>_(JSON.stringify(b)),g=(b,_)=>_(JSON.parse(b));break;case ui:v=this.serializer.encode.bind(this.serializer),g=this.serializer.decode.bind(this.serializer);break;default:throw new Error(`Unsupported serializer version: ${w}`)}if(m.vsn=w,m.encode=(p=e?.encode)!==null&&p!==void 0?p:v,m.decode=(h=e?.decode)!==null&&h!==void 0?h:g,m.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,m.params=Object.assign(Object.assign({},m.params),{log_level:this.logLevel})),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e?.workerUrl,m.autoSendHeartbeat=!this.worker}return m}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}}var mt=class extends Error{constructor(s,e){super(s),this.name="IcebergError",this.status=e.status,this.icebergType=e.icebergType,this.icebergCode=e.icebergCode,this.details=e.details,this.isCommitStateUnknown=e.icebergType==="CommitStateUnknownException"||[500,502,504].includes(e.status)&&e.icebergType?.includes("CommitState")===!0}isNotFound(){return this.status===404}isConflict(){return this.status===409}isAuthenticationTimeout(){return this.status===419}};function ta(s,e,t){const r=new URL(e,s);if(t)for(const[i,n]of Object.entries(t))n!==void 0&&r.searchParams.set(i,n);return r.toString()}async function sa(s){return!s||s.type==="none"?{}:s.type==="bearer"?{Authorization:`Bearer ${s.token}`}:s.type==="header"?{[s.name]:s.value}:s.type==="custom"?await s.getHeaders():{}}function ra(s){const e=s.fetchImpl??globalThis.fetch;return{async request({method:t,path:r,query:i,body:n,headers:a}){const o=ta(s.baseUrl,r,i),c=await sa(s.auth),l=await e(o,{method:t,headers:{...n?{"Content-Type":"application/json"}:{},...c,...a},body:n?JSON.stringify(n):void 0}),d=await l.text(),u=(l.headers.get("content-type")||"").includes("application/json"),p=u&&d?JSON.parse(d):d;if(!l.ok){const h=u?p:void 0,m=h?.error;throw new mt(m?.message??`Request failed with status ${l.status}`,{status:l.status,icebergType:m?.type,icebergCode:m?.code,details:h})}return{status:l.status,headers:l.headers,data:p}}}}function Tt(s){return s.join("")}var ia=class{constructor(s,e=""){this.client=s,this.prefix=e}async listNamespaces(s){const e=s?{parent:Tt(s.namespace)}:void 0;return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces`,query:e})).data.namespaces.map(r=>({namespace:r}))}async createNamespace(s,e){const t={namespace:s.namespace,properties:e?.properties};return(await this.client.request({method:"POST",path:`${this.prefix}/namespaces`,body:t})).data}async dropNamespace(s){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${Tt(s.namespace)}`})}async loadNamespaceMetadata(s){return{properties:(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${Tt(s.namespace)}`})).data.properties}}async namespaceExists(s){try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${Tt(s.namespace)}`}),!0}catch(e){if(e instanceof mt&&e.status===404)return!1;throw e}}async createNamespaceIfNotExists(s,e){try{return await this.createNamespace(s,e)}catch(t){if(t instanceof mt&&t.status===409)return;throw t}}};function Me(s){return s.join("")}var na=class{constructor(s,e="",t){this.client=s,this.prefix=e,this.accessDelegation=t}async listTables(s){return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${Me(s.namespace)}/tables`})).data.identifiers}async createTable(s,e){const t={};return this.accessDelegation&&(t["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${Me(s.namespace)}/tables`,body:e,headers:t})).data.metadata}async updateTable(s,e){const t=await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${Me(s.namespace)}/tables/${s.name}`,body:e});return{"metadata-location":t.data["metadata-location"],metadata:t.data.metadata}}async dropTable(s,e){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${Me(s.namespace)}/tables/${s.name}`,query:{purgeRequested:String(e?.purge??!1)}})}async loadTable(s){const e={};return this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${Me(s.namespace)}/tables/${s.name}`,headers:e})).data.metadata}async tableExists(s){const e={};this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation);try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${Me(s.namespace)}/tables/${s.name}`,headers:e}),!0}catch(t){if(t instanceof mt&&t.status===404)return!1;throw t}}async createTableIfNotExists(s,e){try{return await this.createTable(s,e)}catch(t){if(t instanceof mt&&t.status===409)return await this.loadTable({namespace:s.namespace,name:e.name});throw t}}},aa=class{constructor(s){let e="v1";s.catalogName&&(e+=`/${s.catalogName}`);const t=s.baseUrl.endsWith("/")?s.baseUrl:`${s.baseUrl}/`;this.client=ra({baseUrl:t,auth:s.auth,fetchImpl:s.fetch}),this.accessDelegation=s.accessDelegation?.join(","),this.namespaceOps=new ia(this.client,e),this.tableOps=new na(this.client,e,this.accessDelegation)}async listNamespaces(s){return this.namespaceOps.listNamespaces(s)}async createNamespace(s,e){return this.namespaceOps.createNamespace(s,e)}async dropNamespace(s){await this.namespaceOps.dropNamespace(s)}async loadNamespaceMetadata(s){return this.namespaceOps.loadNamespaceMetadata(s)}async listTables(s){return this.tableOps.listTables(s)}async createTable(s,e){return this.tableOps.createTable(s,e)}async updateTable(s,e){return this.tableOps.updateTable(s,e)}async dropTable(s,e){await this.tableOps.dropTable(s,e)}async loadTable(s){return this.tableOps.loadTable(s)}async namespaceExists(s){return this.namespaceOps.namespaceExists(s)}async tableExists(s){return this.tableOps.tableExists(s)}async createNamespaceIfNotExists(s,e){return this.namespaceOps.createNamespaceIfNotExists(s,e)}async createTableIfNotExists(s,e){return this.tableOps.createTableIfNotExists(s,e)}};function vt(s){"@babel/helpers - typeof";return vt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},vt(s)}function oa(s,e){if(vt(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var r=t.call(s,e);if(vt(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function la(s){var e=oa(s,"string");return vt(e)=="symbol"?e:e+""}function ca(s,e,t){return(e=la(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function rr(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(s);e&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(s,i).enumerable})),t.push.apply(t,r)}return t}function O(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?rr(Object(t),!0).forEach(function(r){ca(s,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):rr(Object(t)).forEach(function(r){Object.defineProperty(s,r,Object.getOwnPropertyDescriptor(t,r))})}return s}var kt=class extends Error{constructor(s,e="storage",t,r){super(s),this.__isStorageError=!0,this.namespace=e,this.name=e==="vectors"?"StorageVectorsError":"StorageError",this.status=t,this.statusCode=r}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}};function Ps(s){return typeof s=="object"&&s!==null&&"__isStorageError"in s}var ks=class extends kt{constructor(s,e,t,r="storage",i){super(s,r,e,t),this.name=r==="vectors"?"StorageVectorsApiError":"StorageApiError",this.status=e,this.statusCode=t,this.code=i}toJSON(){return O(O({},super.toJSON()),{},{code:this.code})}},da=class extends kt{constructor(s,e,t="storage"){super(s,t),this.name=t==="vectors"?"StorageVectorsUnknownError":"StorageUnknownError",this.originalError=e}};function Ft(s,e,t){const r=O({},s),i=e.toLowerCase();for(const n of Object.keys(r))n.toLowerCase()===i&&delete r[n];return r[i]=t,r}function ua(s){const e={};for(const[t,r]of Object.entries(s))e[t.toLowerCase()]=r;return e}const ha=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),pa=s=>{if(typeof s!="object"||s===null)return!1;const e=Object.getPrototypeOf(s);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in s)&&!(Symbol.iterator in s)},$s=s=>{if(Array.isArray(s))return s.map(t=>$s(t));if(typeof s=="function"||s!==Object(s))return s;const e={};return Object.entries(s).forEach(([t,r])=>{const i=t.replace(/([-_][a-z])/gi,n=>n.toUpperCase().replace(/[-_]/g,""));e[i]=$s(r)}),e},fa=s=>!s||typeof s!="string"||s.length===0||s.length>100||s.trim()!==s||s.includes("/")||s.includes("\\")?!1:/^[\w!.\*'() &$@=;:+,?-]+$/.test(s),Ht=s=>s.split("/").map(encodeURIComponent).join("/"),ir=s=>{if(typeof s=="object"&&s!==null){const e=s;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error;if(typeof e.error=="object"&&e.error!==null){const t=e.error;if(typeof t.message=="string")return t.message}}return JSON.stringify(s)},ma=async(s,e,t,r)=>{if(s!==null&&typeof s=="object"&&"json"in s&&typeof s.json=="function"){const i=s;let n=parseInt(String(i.status),10);Number.isFinite(n)||(n=500),i.json().then(a=>{const o=a?.statusCode||a?.code||n+"";e(new ks(ir(a),n,o,r,a?.code))}).catch(()=>{const a=n+"";e(new ks(i.statusText||`HTTP ${n} error`,n,a,r))})}else e(new da(ir(s),s,r))},va=(s,e,t,r)=>{const i={method:s,headers:e?.headers||{}};if(s==="GET"||s==="HEAD"||!r)return O(O({},i),t);if(pa(r)){var n;const a=e?.headers||{};let o;for(const[c,l]of Object.entries(a))c.toLowerCase()==="content-type"&&(o=l);i.headers=Ft(a,"Content-Type",(n=o)!==null&&n!==void 0?n:"application/json"),i.body=JSON.stringify(r)}else i.body=r;return e?.duplex&&(i.duplex=e.duplex),O(O({},i),t)};async function tt(s,e,t,r,i,n,a){return new Promise((o,c)=>{s(t,va(e,r,i,n)).then(l=>{if(!l.ok)throw l;if(r?.noResolveJson)return l;if(a==="vectors"){const d=l.headers.get("content-type");if(l.headers.get("content-length")==="0"||l.status===204)return{};if(!d||!d.includes("application/json"))return{}}return l.json()}).then(l=>o(l)).catch(l=>ma(l,c,r,a))})}function vi(s="storage"){return{get:async(e,t,r,i)=>tt(e,"GET",t,r,i,void 0,s),post:async(e,t,r,i,n)=>tt(e,"POST",t,i,n,r,s),put:async(e,t,r,i,n)=>tt(e,"PUT",t,i,n,r,s),head:async(e,t,r,i)=>tt(e,"HEAD",t,O(O({},r),{},{noResolveJson:!0}),i,void 0,s),remove:async(e,t,r,i,n)=>tt(e,"DELETE",t,i,n,r,s)}}const ga=vi("storage"),{get:Je,post:Z,put:zt,remove:Qe}=ga,Q=vi("vectors");var et=class{constructor(s,e={},t,r="storage"){this.shouldThrowOnError=!1,this.url=s,this.headers=ua(e),this.fetch=ha(t),this.namespace=r}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(s,e){return this.headers=Ft(this.headers,s,e),this}async handleOperation(s){var e=this;try{return{data:await s(),error:null}}catch(t){if(e.shouldThrowOnError)throw t;if(Ps(t))return{data:null,error:t};throw t}}};let gi;gi=Symbol.toStringTag;var ba=class{constructor(s,e){this.downloadFn=s,this.shouldThrowOnError=e,this[gi]="StreamDownloadBuilder",this.promise=null}then(s,e){return this.getPromise().then(s,e)}catch(s){return this.getPromise().catch(s)}finally(s){return this.getPromise().finally(s)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var s=this;try{return{data:(await s.downloadFn()).body,error:null}}catch(e){if(s.shouldThrowOnError)throw e;if(Ps(e))return{data:null,error:e};throw e}}};let bi;bi=Symbol.toStringTag;var ya=class{constructor(s,e){this.downloadFn=s,this.shouldThrowOnError=e,this[bi]="BlobDownloadBuilder",this.promise=null}asStream(){return new ba(this.downloadFn,this.shouldThrowOnError)}then(s,e){return this.getPromise().then(s,e)}catch(s){return this.getPromise().catch(s)}finally(s){return this.getPromise().finally(s)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var s=this;try{return{data:await(await s.downloadFn()).blob(),error:null}}catch(e){if(s.shouldThrowOnError)throw e;if(Ps(e))return{data:null,error:e};throw e}}};function nr(s,e){const t=new URL(s),r=e.pathname.endsWith("/")?e.pathname:`${e.pathname}/`;if(t.origin!==e.origin||!t.pathname.startsWith(r))throw new kt("Object path escapes the intended bucket endpoint");return t.href}const rs={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},wa={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};function ar(s){const e=Object.fromEntries(Object.entries(s??{}).filter(([,t])=>t!==void 0));return O(O({},wa),e)}var _a=class extends et{constructor(s,e={},t,r){super(s,e,r,"storage"),this.bucketId=t}async uploadOrUpdate(s,e,t,r){var i=this;return i.handleOperation(async()=>{let n;const a=ar(r);let o=O(O({},i.headers),s==="POST"&&{"x-upsert":String(a.upsert)});const c=a.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?n=i.prepareUploadFormData(t,a):(n=t,o["cache-control"]=`max-age=${a.cacheControl}`,o["content-type"]=a.contentType,a.contentEncoding&&(o["content-encoding"]=a.contentEncoding),c&&(o["x-metadata"]=i.toBase64(i.encodeMetadata(c))),(typeof ReadableStream<"u"&&n instanceof ReadableStream||n&&typeof n=="object"&&"pipe"in n&&typeof n.pipe=="function")&&!a.duplex&&(a.duplex="half")),r?.headers)for(const[u,p]of Object.entries(r.headers))o=Ft(o,u,p);const l=i._removeEmptyFolders(e),d=await(s=="PUT"?zt:Z)(i.fetch,i._getRequestUrl("object",l),n,O({headers:o},a?.duplex?{duplex:a.duplex}:{}));return{path:l,id:d.Id,fullPath:d.Key}})}async upload(s,e,t){return this.uploadOrUpdate("POST",s,e,t)}async uploadToSignedUrl(s,e,t,r){var i=this;const n=i._removeEmptyFolders(s);return i.handleOperation(async()=>{const a=new URL(i._getRequestUrl("object/upload/sign",n));a.searchParams.set("token",e);let o;const c=ar(r);let l=O(O({},i.headers),{"x-upsert":String(c.upsert)});const d=c.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?o=i.prepareUploadFormData(t,c):(o=t,l["cache-control"]=`max-age=${c.cacheControl}`,l["content-type"]=c.contentType,c.contentEncoding&&(l["content-encoding"]=c.contentEncoding),d&&(l["x-metadata"]=i.toBase64(i.encodeMetadata(d))),(typeof ReadableStream<"u"&&o instanceof ReadableStream||o&&typeof o=="object"&&"pipe"in o&&typeof o.pipe=="function")&&!c.duplex&&(c.duplex="half")),r?.headers)for(const[u,p]of Object.entries(r.headers))l=Ft(l,u,p);return{path:n,fullPath:(await zt(i.fetch,a.toString(),o,O({headers:l},c?.duplex?{duplex:c.duplex}:{}))).Key}})}async createSignedUploadUrl(s,e){var t=this;return t.handleOperation(async()=>{const r=O({},t.headers);e?.upsert&&(r["x-upsert"]="true");const i=await Z(t.fetch,t._getRequestUrl("object/upload/sign",s),{},{headers:r}),n=new URL(t.url+i.url),a=n.searchParams.get("token");if(!a)throw new kt("No token returned by API");return{signedUrl:n.toString(),path:s,token:a}})}async update(s,e,t){return this.uploadOrUpdate("PUT",s,e,t)}async move(s,e,t){var r=this;return r.handleOperation(async()=>await Z(r.fetch,`${r.url}/object/move`,{bucketId:r.bucketId,sourceKey:s,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId},{headers:r.headers}))}async copy(s,e,t){var r=this;return r.handleOperation(async()=>{const i=t;return{path:(await Z(r.fetch,`${r.url}/object/copy`,{bucketId:r.bucketId,sourceKey:s,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId,copyMetadata:typeof i?.copyMetadata=="boolean"?i.copyMetadata:void 0,metadata:i?.copyMetadata===!1?i.metadata:void 0},{headers:r.headers})).Key}})}async createSignedUrl(s,e,t){var r=this;return r.handleOperation(async()=>{const i=typeof t?.transform=="object"&&t.transform!==null&&Object.keys(t.transform).length>0;let n=await Z(r.fetch,r._getRequestUrl("object/sign",s),O(O({expiresIn:e},i?{transform:t.transform}:{}),t?.versionId!=null?{versionId:t.versionId}:{}),{headers:r.headers});const a=new URLSearchParams;t?.download&&a.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&a.set("cacheNonce",String(t.cacheNonce));const o=a.toString();return{signedUrl:encodeURI(`${r.url}${n.signedURL}${o?`&${o}`:""}`)}})}async createSignedUrls(s,e,t){var r=this;return r.handleOperation(async()=>{const i=await Z(r.fetch,`${r.url}/object/sign/${r.bucketId}`,{expiresIn:e,paths:s},{headers:r.headers}),n=new URLSearchParams;t?.download&&n.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&n.set("cacheNonce",String(t.cacheNonce));const a=n.toString();return i.map(o=>O(O({},o),{},{signedUrl:o.signedURL?encodeURI(`${r.url}${o.signedURL}${a?`&${a}`:""}`):null}))})}download(s,e,t){const r=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image/authenticated":"object",i=new URLSearchParams;e?.transform&&this.applyTransformOptsToQuery(i,e.transform),e?.cacheNonce!=null&&i.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&i.set("versionId",String(e.versionId));const n=i.toString(),a=()=>Je(this.fetch,this._getRequestUrl(r,s,{queryString:n}),{headers:this.headers,noResolveJson:!0},t);return new ya(a,this.shouldThrowOnError)}async info(s,e){var t=this;const r=new URLSearchParams;e?.versionId!=null&&r.set("versionId",String(e.versionId));const i=r.toString();return t.handleOperation(async()=>$s(await Je(t.fetch,t._getRequestUrl("object/info",s,{queryString:i}),{headers:t.headers})))}async exists(s){const{error:e}=await this.info(s);if(!e)return{data:!0,error:null};if(e instanceof ks&&(e.code==="NoSuchKey"||e.status===404&&e.code===void 0))return{data:!1,error:e};throw e}getPublicUrl(s,e){const t=this._getFinalPath(s),r=new URLSearchParams;e?.download&&r.set("download",e.download===!0?"":e.download),e?.transform&&this.applyTransformOptsToQuery(r,e.transform),e?.cacheNonce!=null&&r.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&r.set("versionId",String(e.versionId));const i=r.toString(),n=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image":"object";return{data:{publicUrl:encodeURI(`${this.url}/${n}/public/${t}`)+(i?`?${i}`:"")}}}async remove(s){var e=this;return e.handleOperation(async()=>await Qe(e.fetch,`${e.url}/object/${e.bucketId}`,{prefixes:s},{headers:e.headers}))}async purgeCache(s,e,t){var r=this;return r.handleOperation(async()=>{const i=new URLSearchParams;e?.transformations&&i.set("transformations","true");const n=i.toString();return await Qe(r.fetch,r._getRequestUrl("cdn",s,{encodePath:!0,queryString:n}),{},{headers:r.headers},t)})}async list(s,e,t){var r=this;return r.handleOperation(async()=>{const i=e?.sortBy?O(O({},rs.sortBy),e.sortBy):rs.sortBy,n=O(O(O({},rs),e),{},{sortBy:i,prefix:s||""});return await Z(r.fetch,`${r.url}/object/list/${r.bucketId}`,n,{headers:r.headers},t)})}async listV2(s,e){var t=this;return t.handleOperation(async()=>{const r=O({},s);return await Z(t.fetch,`${t.url}/object/list-v2/${t.bucketId}`,r,{headers:t.headers},e)})}prepareUploadFormData(s,e){const t=new FormData,r=[];s instanceof FormData?s.forEach((i,n)=>{typeof i=="string"?t.append(n,i):r.push([n,i])}):r.push(["",s]),t.has("cacheControl")||t.append("cacheControl",e.cacheControl),e.metadata&&!t.has("metadata")&&t.append("metadata",this.encodeMetadata(e.metadata)),e.contentEncoding&&!t.has("contentEncoding")&&t.append("contentEncoding",e.contentEncoding);for(const[i,n]of r)t.append(i,n);return t}encodeMetadata(s){return JSON.stringify(s)}toBase64(s){return typeof Buffer<"u"?Buffer.from(s).toString("base64"):btoa(s)}_getRequestUrl(s,e,{encodePath:t=!1,queryString:r=""}={}){const i=this._getFinalPath(e),n=t?Ht(String(this.bucketId)):this.bucketId,a=`${this.url}/${s}/${t?Ht(i):i}${r?`?${r}`:""}`,o=new URL(`${this.url}/${s}/`),c=nr(a,o),l=new URL(`${this.url}/${s}/${n}/`);if(l.pathname.startsWith(o.pathname)){const d=l.pathname.slice(o.pathname.length).split("/")[0];d&&(l.pathname=`${o.pathname}${d}/`)}return nr(c,l)}_getFinalPath(s){return`${this.bucketId}/${s.replace(/^\/+/,"")}`}_removeEmptyFolders(s){return s.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}applyTransformOptsToQuery(s,e){return e.width&&s.set("width",e.width.toString()),e.height&&s.set("height",e.height.toString()),e.resize&&s.set("resize",e.resize),e.format&&s.set("format",e.format),e.quality&&s.set("quality",e.quality.toString()),s}};const ka="2.120.0",$t={"X-Client-Info":`storage-js/${ka}`};var $a=class extends et{constructor(s,e={},t,r){const i=new URL(s);r?.useNewHostname&&/supabase\.(co|in|red)$/.test(i.hostname)&&!i.hostname.includes("storage.supabase.")&&(i.hostname=i.hostname.replace("supabase.","storage.supabase."));const n=i.href.replace(/\/$/,""),a=O(O({},$t),e);super(n,a,t,"storage")}async listBuckets(s){var e=this;return e.handleOperation(async()=>{const t=e.listBucketOptionsToQueryString(s);return await Je(e.fetch,`${e.url}/bucket${t}`,{headers:e.headers})})}async getBucket(s){var e=this;return e.handleOperation(async()=>await Je(e.fetch,`${e.url}/bucket/${s}`,{headers:e.headers}))}async createBucket(s,e={public:!1}){var t=this;return t.handleOperation(async()=>await Z(t.fetch,`${t.url}/bucket`,{id:s,name:s,type:e.type,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async updateBucket(s,e){var t=this;return t.handleOperation(async()=>await zt(t.fetch,`${t.url}/bucket/${s}`,{id:s,name:s,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async emptyBucket(s){var e=this;return e.handleOperation(async()=>await Z(e.fetch,`${e.url}/bucket/${s}/empty`,{},{headers:e.headers}))}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await Qe(e.fetch,`${e.url}/bucket/${s}`,{},{headers:e.headers}))}async getBucketLifecycle(s){var e=this;return e.handleOperation(async()=>await Je(e.fetch,e.bucketLifecycleUrl(s),{headers:e.headers}))}async updateBucketLifecycle(s,e){var t=this;return t.handleOperation(async()=>await zt(t.fetch,t.bucketLifecycleUrl(s),e,{headers:t.headers}))}async deleteBucketLifecycle(s){var e=this;return e.handleOperation(async()=>await Qe(e.fetch,e.bucketLifecycleUrl(s),{},{headers:e.headers}))}async purgeBucketCache(s,e,t){var r=this;return r.handleOperation(async()=>{const i=new URLSearchParams;e?.transformations&&i.set("transformations","true");const n=i.toString();return await Qe(r.fetch,`${r.url}/cdn/${Ht(s)}${n?`?${n}`:""}`,{},{headers:r.headers},t)})}bucketLifecycleUrl(s){return`${this.url}/bucket/${Ht(s)}/lifecycle`}listBucketOptionsToQueryString(s){const e={};return s&&("limit"in s&&(e.limit=String(s.limit)),"offset"in s&&(e.offset=String(s.offset)),s.search&&(e.search=s.search),s.sortColumn&&(e.sortColumn=s.sortColumn),s.sortOrder&&(e.sortOrder=s.sortOrder)),Object.keys(e).length>0?"?"+new URLSearchParams(e).toString():""}},Sa=class extends et{constructor(s,e={},t){const r=s.replace(/\/$/,""),i=O(O({},$t),e);super(r,i,t,"storage")}async createBucket(s){var e=this;return e.handleOperation(async()=>await Z(e.fetch,`${e.url}/bucket`,{name:s},{headers:e.headers}))}async listBuckets(s){var e=this;return e.handleOperation(async()=>{const t=new URLSearchParams;s?.limit!==void 0&&t.set("limit",s.limit.toString()),s?.offset!==void 0&&t.set("offset",s.offset.toString()),s?.sortColumn&&t.set("sortColumn",s.sortColumn),s?.sortOrder&&t.set("sortOrder",s.sortOrder),s?.search&&t.set("search",s.search);const r=t.toString(),i=r?`${e.url}/bucket?${r}`:`${e.url}/bucket`;return await Je(e.fetch,i,{headers:e.headers})})}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await Qe(e.fetch,`${e.url}/bucket/${s}`,{},{headers:e.headers}))}from(s){var e=this;if(!fa(s))throw new kt("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");const t=new aa({baseUrl:this.url,catalogName:s,auth:{type:"custom",getHeaders:async()=>e.headers},fetch:this.fetch}),r=this.shouldThrowOnError;return new Proxy(t,{get(i,n){const a=i[n];return typeof a!="function"?a:async(...o)=>{try{return{data:await a.apply(i,o),error:null}}catch(c){if(r)throw c;return{data:null,error:c}}}}})}},xa=class extends et{constructor(s,e={},t){const r=s.replace(/\/$/,""),i=O(O({},$t),{},{"Content-Type":"application/json"},e);super(r,i,t,"vectors")}async createIndex(s){var e=this;return e.handleOperation(async()=>await Q.post(e.fetch,`${e.url}/CreateIndex`,s,{headers:e.headers})||{})}async getIndex(s,e){var t=this;return t.handleOperation(async()=>await Q.post(t.fetch,`${t.url}/GetIndex`,{vectorBucketName:s,indexName:e},{headers:t.headers}))}async listIndexes(s){var e=this;return e.handleOperation(async()=>await Q.post(e.fetch,`${e.url}/ListIndexes`,s,{headers:e.headers}))}async deleteIndex(s,e){var t=this;return t.handleOperation(async()=>await Q.post(t.fetch,`${t.url}/DeleteIndex`,{vectorBucketName:s,indexName:e},{headers:t.headers})||{})}},Ea=class extends et{constructor(s,e={},t){const r=s.replace(/\/$/,""),i=O(O({},$t),{},{"Content-Type":"application/json"},e);super(r,i,t,"vectors")}async putVectors(s){var e=this;if(s.vectors.length<1||s.vectors.length>500)throw new Error("Vector batch size must be between 1 and 500 items");return e.handleOperation(async()=>await Q.post(e.fetch,`${e.url}/PutVectors`,s,{headers:e.headers})||{})}async getVectors(s){var e=this;return e.handleOperation(async()=>await Q.post(e.fetch,`${e.url}/GetVectors`,s,{headers:e.headers}))}async listVectors(s){var e=this;if(s.segmentCount!==void 0){if(s.segmentCount<1||s.segmentCount>16)throw new Error("segmentCount must be between 1 and 16");if(s.segmentIndex!==void 0&&(s.segmentIndex<0||s.segmentIndex>=s.segmentCount))throw new Error(`segmentIndex must be between 0 and ${s.segmentCount-1}`)}return e.handleOperation(async()=>await Q.post(e.fetch,`${e.url}/ListVectors`,s,{headers:e.headers}))}async queryVectors(s){var e=this;return e.handleOperation(async()=>await Q.post(e.fetch,`${e.url}/QueryVectors`,s,{headers:e.headers}))}async deleteVectors(s){var e=this;if(s.keys.length<1||s.keys.length>500)throw new Error("Keys batch size must be between 1 and 500 items");return e.handleOperation(async()=>await Q.post(e.fetch,`${e.url}/DeleteVectors`,s,{headers:e.headers})||{})}},Ta=class extends et{constructor(s,e={},t){const r=s.replace(/\/$/,""),i=O(O({},$t),{},{"Content-Type":"application/json"},e);super(r,i,t,"vectors")}async createBucket(s){var e=this;return e.handleOperation(async()=>await Q.post(e.fetch,`${e.url}/CreateVectorBucket`,{vectorBucketName:s},{headers:e.headers})||{})}async getBucket(s){var e=this;return e.handleOperation(async()=>await Q.post(e.fetch,`${e.url}/GetVectorBucket`,{vectorBucketName:s},{headers:e.headers}))}async listBuckets(s={}){var e=this;return e.handleOperation(async()=>await Q.post(e.fetch,`${e.url}/ListVectorBuckets`,s,{headers:e.headers}))}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await Q.post(e.fetch,`${e.url}/DeleteVectorBucket`,{vectorBucketName:s},{headers:e.headers})||{})}},Aa=class extends Ta{constructor(s,e={}){super(s,e.headers||{},e.fetch)}from(s){return new Ra(this.url,this.headers,s,this.fetch)}async createBucket(s){var e=()=>super.createBucket,t=this;return e().call(t,s)}async getBucket(s){var e=()=>super.getBucket,t=this;return e().call(t,s)}async listBuckets(s={}){var e=()=>super.listBuckets,t=this;return e().call(t,s)}async deleteBucket(s){var e=()=>super.deleteBucket,t=this;return e().call(t,s)}},Ra=class extends xa{constructor(s,e,t,r){super(s,e,r),this.vectorBucketName=t}async createIndex(s){var e=()=>super.createIndex,t=this;return e().call(t,O(O({},s),{},{vectorBucketName:t.vectorBucketName}))}async listIndexes(s={}){var e=()=>super.listIndexes,t=this;return e().call(t,O(O({},s),{},{vectorBucketName:t.vectorBucketName}))}async getIndex(s){var e=()=>super.getIndex,t=this;return e().call(t,t.vectorBucketName,s)}async deleteIndex(s){var e=()=>super.deleteIndex,t=this;return e().call(t,t.vectorBucketName,s)}index(s){return new La(this.url,this.headers,this.vectorBucketName,s,this.fetch)}},La=class extends Ea{constructor(s,e,t,r,i){super(s,e,i),this.vectorBucketName=t,this.indexName=r}async putVectors(s){var e=()=>super.putVectors,t=this;return e().call(t,O(O({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async getVectors(s){var e=()=>super.getVectors,t=this;return e().call(t,O(O({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async listVectors(s={}){var e=()=>super.listVectors,t=this;return e().call(t,O(O({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async queryVectors(s){var e=()=>super.queryVectors,t=this;return e().call(t,O(O({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async deleteVectors(s){var e=()=>super.deleteVectors,t=this;return e().call(t,O(O({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}},Oa=class extends $a{constructor(s,e={},t,r){super(s,e,t,r)}from(s){return new _a(this.url,this.headers,s,this.fetch)}get vectors(){return new Aa(this.url+"/vector",{headers:this.headers,fetch:this.fetch})}get analytics(){return new Sa(this.url+"/iceberg",this.headers,this.fetch)}};const yi="2.120.0",he=30*1e3,ot=3,is=ot*he,Ca=2*he,Ia="http://localhost:9999",Pa="supabase.auth.token",ja={"X-Client-Info":`gotrue-js/${yi}`},Ss="X-Supabase-Api-Version",wi={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},qa=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,Ae="sb_flow_id",Na=5,Ma=600*1e3;class gt extends Error{constructor(e,t,r){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=r}toJSON(){return{name:this.name,message:this.message,status:this.status,code:this.code}}}function E(s){return typeof s=="object"&&s!==null&&"__isAuthError"in s}class Ua extends gt{constructor(e,t,r){super(e,t,r),this.name="AuthApiError",this.status=t,this.code=r}}function or(s){return E(s)&&s.name==="AuthApiError"}class ee extends gt{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class oe extends gt{constructor(e,t,r,i){super(e,r,i),this.name=t,this.status=r}}class W extends oe{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function At(s){return E(s)&&s.name==="AuthSessionMissingError"}class Ue extends oe{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class Rt extends oe{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class Lt extends oe{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}function Da(s){return E(s)&&s.name==="AuthImplicitGrantRedirectError"}class lr extends oe{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}class Ba extends oe{constructor(){super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.","AuthPKCECodeVerifierMissingError",400,"pkce_code_verifier_not_found")}}class qt extends oe{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function st(s){return E(s)&&s.name==="AuthRetryableFetchError"}class cr extends oe{constructor(e="Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)"){super(e,"AuthRefreshDiscardedError",409,void 0)}}function dr(s){return E(s)&&s.name==="AuthRefreshDiscardedError"}class ur extends oe{constructor(e,t,r){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=r}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{reasons:this.reasons})}}class Wt extends oe{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}}const Vt="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),hr=` 	
\r=`.split(""),Fa=(()=>{const s=new Array(128);for(let e=0;e<s.length;e+=1)s[e]=-1;for(let e=0;e<hr.length;e+=1)s[hr[e].charCodeAt(0)]=-2;for(let e=0;e<Vt.length;e+=1)s[Vt[e].charCodeAt(0)]=e;return s})();function pr(s,e,t){if(s!==null)for(e.queue=e.queue<<8|s,e.queuedBits+=8;e.queuedBits>=6;){const r=e.queue>>e.queuedBits-6&63;t(Vt[r]),e.queuedBits-=6}else if(e.queuedBits>0)for(e.queue=e.queue<<6-e.queuedBits,e.queuedBits=6;e.queuedBits>=6;){const r=e.queue>>e.queuedBits-6&63;t(Vt[r]),e.queuedBits-=6}}function _i(s,e,t){const r=Fa[s];if(r>-1)for(e.queue=e.queue<<6|r,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(r===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(s)}"`)}}function fr(s){const e=[],t=a=>{e.push(String.fromCodePoint(a))},r={utf8seq:0,codepoint:0},i={queue:0,queuedBits:0},n=a=>{Wa(a,r,t)};for(let a=0;a<s.length;a+=1)_i(s.charCodeAt(a),i,n);return e.join("")}function Ha(s,e){if(s<=127){e(s);return}else if(s<=2047){e(192|s>>6),e(128|s&63);return}else if(s<=65535){e(224|s>>12),e(128|s>>6&63),e(128|s&63);return}else if(s<=1114111){e(240|s>>18),e(128|s>>12&63),e(128|s>>6&63),e(128|s&63);return}throw new Error(`Unrecognized Unicode codepoint: ${s.toString(16)}`)}function za(s,e){for(let t=0;t<s.length;t+=1){let r=s.charCodeAt(t);if(r>55295&&r<=56319){const i=(r-55296)*1024&65535;r=(s.charCodeAt(t+1)-56320&65535|i)+65536,t+=1}Ha(r,e)}}function Wa(s,e,t){if(e.utf8seq===0){if(s<=127){t(s);return}for(let r=1;r<6;r+=1)if((s>>7-r&1)===0){e.utf8seq=r;break}if(e.utf8seq===2)e.codepoint=s&31;else if(e.utf8seq===3)e.codepoint=s&15;else if(e.utf8seq===4)e.codepoint=s&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(s<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|s&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function Ye(s){const e=[],t={queue:0,queuedBits:0},r=i=>{e.push(i)};for(let i=0;i<s.length;i+=1)_i(s.charCodeAt(i),t,r);return new Uint8Array(e)}function Va(s){const e=[];return za(s,t=>e.push(t)),new Uint8Array(e)}function Re(s){const e=[],t={queue:0,queuedBits:0},r=i=>{e.push(i)};return s.forEach(i=>pr(i,t,r)),pr(null,t,r),e.join("")}function ki(s){return Math.round(Date.now()/1e3)+s}function Ka(){return Symbol("auth-callback")}const V=()=>typeof window<"u"&&typeof document<"u",ke={tested:!1,writable:!1},$i=()=>{if(!V())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(ke.tested)return ke.writable;const s=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(s,s),globalThis.localStorage.removeItem(s),ke.tested=!0,ke.writable=!0}catch{ke.tested=!0,ke.writable=!1}return ke.writable};function mr(s){const e={},t=new URL(s);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((i,n)=>{e[n]=i})}catch{}return t.searchParams.forEach((r,i)=>{e[i]=r}),e}const Si=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),Ga=s=>typeof s=="object"&&s!==null&&"status"in s&&"ok"in s&&"json"in s&&typeof s.json=="function",pe=async(s,e,t)=>{await s.setItem(e,JSON.stringify(t))},K=async(s,e)=>{const t=await s.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return null}},J=async(s,e)=>{await s.removeItem(e)};class es{constructor(){this.promise=new es.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}}es.promiseConstructor=Promise;function Ot(s){const e=s.split(".");if(e.length!==3)throw new Wt("Invalid JWT structure");for(let r=0;r<e.length;r++)if(!qa.test(e[r]))throw new Wt("JWT not in base64url format");return{header:JSON.parse(fr(e[0])),payload:JSON.parse(fr(e[1])),signature:Ye(e[2]),raw:{header:e[0],payload:e[1]}}}async function Ja(s){return await new Promise(e=>{setTimeout(()=>e(null),s)})}function Qa(s,e){return new Promise((r,i)=>{(async()=>{for(let n=0;n<1/0;n++)try{const a=await s(n);if(!e(n,null,a)){r(a);return}}catch(a){if(!e(n,a)){i(a);return}}})()})}function xi(s){return("0"+s.toString(16)).substr(-2)}function Ya(){const e=new Uint32Array(56);if(typeof crypto>"u"){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",r=t.length;let i="";for(let n=0;n<56;n++)i+=t.charAt(Math.floor(Math.random()*r));return i}return crypto.getRandomValues(e),Array.from(e,xi).join("")}async function Xa(s){const t=new TextEncoder().encode(s),r=await crypto.subtle.digest("SHA-256",t),i=new Uint8Array(r);return Array.from(i).map(n=>String.fromCharCode(n)).join("")}async function Za(s){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),s;const t=await Xa(s);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}const eo=/^[a-zA-Z0-9_-]{8,64}$/;function Nt(s){return typeof s=="string"&&eo.test(s)?s:null}function to(){if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function"){const e=new Uint8Array(16);return crypto.getRandomValues(e),Array.from(e,xi).join("")}let s="";for(let e=0;e<32;e++)s+=Math.floor(Math.random()*16).toString(16);return s}const Xe=(s,e)=>`${s}-flow-${e}-code-verifier`,bt=s=>`${s}-flows-code-verifier`;async function js(s,e){const t=await K(s,bt(e));return Array.isArray(t)?t.filter(r=>Nt(r)!==null):[]}async function so(s,e,t,r,i){await pe(s,Xe(e,t),r);const n=(await js(s,e)).filter(a=>a!==t);for(n.push(t);n.length>Na;){const a=n.shift();await J(s,Xe(e,a)),i?.(a)}await pe(s,bt(e),n),await pe(s,`${e}-code-verifier`,r)}async function ro(s,e,t){if(t){const i=await K(s,Xe(e,t));return{verifier:typeof i=="string"?i:null,flowId:t}}const r=await K(s,`${e}-code-verifier`);return{verifier:typeof r=="string"?r:null,flowId:null}}async function X(s,e,t){const r=`${e}-code-verifier`;if(!t){await J(s,r);return}const i=Xe(e,t),n=await K(s,i);await J(s,i);const a=await js(s,e),o=a.filter(c=>c!==t);o.length!==a.length&&(o.length>0?await pe(s,bt(e),o):await J(s,bt(e))),n!=null&&n===await K(s,r)&&await J(s,r)}async function io(s,e){const t=await js(s,e);for(const r of t)await J(s,Xe(e,r));await J(s,bt(e)),await J(s,`${e}-code-verifier`)}function no(s,e){const t=s.indexOf("#");let r=t===-1?s:s.slice(0,t);const i=t===-1?"":s.slice(t),n=r.indexOf("?");if(n!==-1){const o=r.slice(0,n),c=r.slice(n+1).split("&").filter(l=>l!==""&&l!==Ae&&!l.startsWith(`${Ae}=`));r=c.length>0?`${o}?${c.join("&")}`:o}const a=r.includes("?")?"&":"?";return`${r}${a}${Ae}=${encodeURIComponent(e)}${i}`}async function ao(s,e,t=!1,r){const i=Ya();let n=i;t&&(n+="/recovery");const a=to();await so(s,e,a,n,r);const o=await Za(i);return[o,i===o?"plain":"s256",a]}const oo=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function lo(s){const e=s.headers.get(Ss);if(!e||!e.match(oo))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function co(s){if(!s)throw new Error("Missing exp claim");const e=Math.floor(Date.now()/1e3);if(s<=e)throw new Error("JWT has expired")}function uo(s){switch(s){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}const ho=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function le(s){if(!ho.test(s))throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")}function rt(s){if(!s.recoveryCodes)throw new Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).")}function ns(){const s={};return new Proxy(s,{get:(e,t)=>{if(t==="__isUserNotAvailableProxy")return!0;if(typeof t=="symbol"){const r=t.toString();if(r==="Symbol(Symbol.toPrimitive)"||r==="Symbol(Symbol.toStringTag)"||r==="Symbol(util.inspect.custom)")return}throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function po(s,e){return new Proxy(s,{get:(t,r,i)=>{if(r==="__isInsecureUserWarningProxy")return!0;if(typeof r=="symbol"){const n=r.toString();if(n==="Symbol(Symbol.toPrimitive)"||n==="Symbol(Symbol.toStringTag)"||n==="Symbol(util.inspect.custom)"||n==="Symbol(nodejs.util.inspect.custom)")return Reflect.get(t,r,i)}return!e.value&&typeof r=="string"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),e.value=!0),Reflect.get(t,r,i)}})}function vr(s){return JSON.parse(JSON.stringify(s))}const $e=s=>{if(typeof s=="object"&&s!==null){const e=s;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error}return JSON.stringify(s)},gr=[500,501,502,503,504,520,521,522,523,524,525,526,527,528,529,530];async function br(s){var e;if(!Ga(s))throw new qt($e(s),0);let t;try{t=await s.json()}catch(n){throw gr.includes(s.status)?new qt(s.statusText||`HTTP ${s.status}`,s.status):new ee($e(n),n)}if(gr.includes(s.status))throw new qt($e(t),s.status);let r;const i=lo(s);if(i&&i.getTime()>=wi["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?r=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(r=t.error_code),r){if(r==="weak_password")throw new ur($e(t),s.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(r==="session_not_found")throw new W}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((n,a)=>n&&typeof a=="string",!0))throw new ur($e(t),s.status,t.weak_password.reasons);throw new Ua($e(t),s.status||500,r)}const fo=(s,e,t,r)=>{const i={method:s,headers:e?.headers||{}};return s==="GET"?i:(i.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),i.body=JSON.stringify(r),Object.assign(Object.assign({},i),t))};async function A(s,e,t,r){var i;const n=Object.assign({},r?.headers);n[Ss]||(n[Ss]=wi["2024-01-01"].name),r?.jwt&&(n.Authorization=`Bearer ${r.jwt}`);const a=(i=r?.query)!==null&&i!==void 0?i:{};r?.redirectTo&&(a.redirect_to=r.redirectTo);const o=Object.keys(a).length?"?"+new URLSearchParams(a).toString():"",c=await mo(s,e,t+o,{headers:n,noResolveJson:r?.noResolveJson},{},r?.body);return r?.xform?r?.xform(c):{data:Object.assign({},c),error:null}}async function mo(s,e,t,r,i,n){const a=fo(e,r,i,n);let o;try{o=await s(t,Object.assign({},a))}catch(c){throw new qt($e(c),0)}if(o.ok||await br(o),r?.noResolveJson)return o;try{return await o.json()}catch(c){await br(c)}}function Y(s){var e;let t=null;bo(s)&&(t=Object.assign({},s),s.expires_at||(t.expires_at=ki(s.expires_in)));const r=(e=s.user)!==null&&e!==void 0?e:typeof s?.id=="string"?s:null;return{data:{session:t,user:r},error:null}}function yr(s){const e=Y(s);return!e.error&&s.weak_password&&typeof s.weak_password=="object"&&Array.isArray(s.weak_password.reasons)&&s.weak_password.reasons.length&&s.weak_password.message&&typeof s.weak_password.message=="string"&&s.weak_password.reasons.reduce((t,r)=>t&&typeof r=="string",!0)&&(e.data.weak_password=s.weak_password),e}function Le(s){var e;return{data:{user:(e=s.user)!==null&&e!==void 0?e:s},error:null}}function vo(s){return{data:s,error:null}}function go(s){const{action_link:e,email_otp:t,hashed_token:r,redirect_to:i,verification_type:n}=s,a=Zt(s,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),o={action_link:e,email_otp:t,hashed_token:r,redirect_to:i,verification_type:n},c=Object.assign({},a);return{data:{properties:o,user:c},error:null}}function wr(s){return s}function bo(s){return!!s.access_token&&!!s.refresh_token&&!!s.expires_in}const as=["global","local","others"];class yo{constructor({url:e="",headers:t={},fetch:r,experimental:i}){this.url=e,this.headers=t,this.fetch=Si(r),this.experimental=i??{},this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)},this.oauth={listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),updateClient:this._updateOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)},this.customProviders={listProviders:this._listCustomProviders.bind(this),createProvider:this._createCustomProvider.bind(this),getProvider:this._getCustomProvider.bind(this),updateProvider:this._updateCustomProvider.bind(this),deleteProvider:this._deleteCustomProvider.bind(this)},this.passkey={listPasskeys:this._adminListPasskeys.bind(this),deletePasskey:this._adminDeletePasskey.bind(this)}}async signOut(e,t=as[0]){if(as.indexOf(t)<0)throw new Error(`@supabase/auth-js: Parameter scope must be one of ${as.join(", ")}`);try{return await A(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(r){if(E(r))return{data:null,error:r};throw r}}async inviteUserByEmail(e,t={}){try{return await A(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:Le})}catch(r){if(E(r))return{data:{user:null},error:r};throw r}}async generateLink(e){try{const{options:t}=e,r=Zt(e,["options"]),i=Object.assign(Object.assign({},r),t);return"newEmail"in r&&(i.new_email=r?.newEmail,delete i.newEmail),await A(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:i,headers:this.headers,xform:go,redirectTo:t?.redirectTo})}catch(t){if(E(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await A(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:Le})}catch(t){if(E(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,r,i,n,a,o,c;try{const l={nextPage:null,lastPage:0,total:0},d=await A(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(r=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&r!==void 0?r:"",per_page:(n=(i=e?.perPage)===null||i===void 0?void 0:i.toString())!==null&&n!==void 0?n:""},xform:wr});if(d.error)throw d.error;const u=await d.json(),p=(a=d.headers.get("x-total-count"))!==null&&a!==void 0?a:0,h=(c=(o=d.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return h.length>0&&(h.forEach(m=>{const v=parseInt(m.split(";")[0].split("=")[1].substring(0,1)),g=JSON.parse(m.split(";")[1].split("=")[1]);l[`${g}Page`]=v}),l.total=parseInt(p)),{data:Object.assign(Object.assign({},u),l),error:null}}catch(l){if(E(l))return{data:{users:[]},error:l};throw l}}async getUserById(e){le(e);try{return await A(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:Le})}catch(t){if(E(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){le(e);try{return await A(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:Le})}catch(r){if(E(r))return{data:{user:null},error:r};throw r}}async deleteUser(e,t=!1){le(e);try{const{data:r,error:i}=await this.getUserById(e);return i?{data:{user:null},error:i}:(await A(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},noResolveJson:!0}),{data:r,error:null})}catch(r){if(E(r))return{data:{user:null},error:r};throw r}}async _listFactors(e){le(e.userId);try{const{data:t,error:r}=await A(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:i=>({data:{factors:i},error:null})});return{data:t,error:r}}catch(t){if(E(t))return{data:null,error:t};throw t}}async _deleteFactor(e){le(e.userId),le(e.id);try{return{data:await A(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(E(t))return{data:null,error:t};throw t}}async _listOAuthClients(e){var t,r,i,n,a,o,c;try{const l={nextPage:null,lastPage:0,total:0},d=await A(this.fetch,"GET",`${this.url}/admin/oauth/clients`,{headers:this.headers,noResolveJson:!0,query:{page:(r=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&r!==void 0?r:"",per_page:(n=(i=e?.perPage)===null||i===void 0?void 0:i.toString())!==null&&n!==void 0?n:""},xform:wr});if(d.error)throw d.error;const u=await d.json(),p=(a=d.headers.get("x-total-count"))!==null&&a!==void 0?a:0,h=(c=(o=d.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return h.length>0&&(h.forEach(m=>{const v=parseInt(m.split(";")[0].split("=")[1].substring(0,1)),g=JSON.parse(m.split(";")[1].split("=")[1]);l[`${g}Page`]=v}),l.total=parseInt(p)),{data:Object.assign(Object.assign({},u),l),error:null}}catch(l){if(E(l))return{data:{clients:[]},error:l};throw l}}async _createOAuthClient(e){try{return await A(this.fetch,"POST",`${this.url}/admin/oauth/clients`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(E(t))return{data:null,error:t};throw t}}async _getOAuthClient(e){try{return await A(this.fetch,"GET",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(E(t))return{data:null,error:t};throw t}}async _updateOAuthClient(e,t){try{return await A(this.fetch,"PUT",`${this.url}/admin/oauth/clients/${e}`,{body:t,headers:this.headers,xform:r=>({data:r,error:null})})}catch(r){if(E(r))return{data:null,error:r};throw r}}async _deleteOAuthClient(e){try{return await A(this.fetch,"DELETE",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(E(t))return{data:null,error:t};throw t}}async _regenerateOAuthClientSecret(e){try{return await A(this.fetch,"POST",`${this.url}/admin/oauth/clients/${e}/regenerate_secret`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(E(t))return{data:null,error:t};throw t}}async _listCustomProviders(e){try{const t={};return e?.type&&(t.type=e.type),await A(this.fetch,"GET",`${this.url}/admin/custom-providers`,{headers:this.headers,query:t,xform:r=>{var i;return{data:{providers:(i=r?.providers)!==null&&i!==void 0?i:[]},error:null}}})}catch(t){if(E(t))return{data:{providers:[]},error:t};throw t}}async _createCustomProvider(e){try{return await A(this.fetch,"POST",`${this.url}/admin/custom-providers`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(E(t))return{data:null,error:t};throw t}}async _getCustomProvider(e){try{return await A(this.fetch,"GET",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(E(t))return{data:null,error:t};throw t}}async _updateCustomProvider(e,t){try{return await A(this.fetch,"PUT",`${this.url}/admin/custom-providers/${e}`,{body:t,headers:this.headers,xform:r=>({data:r,error:null})})}catch(r){if(E(r))return{data:null,error:r};throw r}}async _deleteCustomProvider(e){try{return await A(this.fetch,"DELETE",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(E(t))return{data:null,error:t};throw t}}async _adminListPasskeys(e){le(e.userId);try{return await A(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/passkeys`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(E(t))return{data:null,error:t};throw t}}async _adminDeletePasskey(e){le(e.userId),le(e.passkeyId);try{return await A(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(E(t))return{data:null,error:t};throw t}}}function _r(s={}){return{getItem:e=>s[e]||null,setItem:(e,t)=>{s[e]=t},removeItem:e=>{delete s[e]}}}globalThis&&$i()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug");class wo extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}function _o(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}function Ei(s){if(!/^0x[a-fA-F0-9]{40}$/.test(s))throw new Error(`@supabase/auth-js: Address "${s}" is invalid.`);return s.toLowerCase()}function ko(s){return parseInt(s,16)}function $o(s){const e=new TextEncoder().encode(s);return"0x"+Array.from(e,r=>r.toString(16).padStart(2,"0")).join("")}function So(s){var e;const{chainId:t,domain:r,expirationTime:i,issuedAt:n=new Date,nonce:a,notBefore:o,requestId:c,resources:l,scheme:d,uri:u,version:p}=s;{if(!Number.isInteger(t))throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`);if(!r)throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');if(a&&a.length<8)throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${a}`);if(!u)throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');if(p!=="1")throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${p}`);if(!((e=s.statement)===null||e===void 0)&&e.includes(`
`))throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${s.statement}`)}const h=Ei(s.address),m=d?`${d}://${r}`:r,v=s.statement?`${s.statement}
`:"",g=`${m} wants you to sign in with your Ethereum account:
${h}

${v}`;let w=`URI: ${u}
Version: ${p}
Chain ID: ${t}${a?`
Nonce: ${a}`:""}
Issued At: ${n.toISOString()}`;if(i&&(w+=`
Expiration Time: ${i.toISOString()}`),o&&(w+=`
Not Before: ${o.toISOString()}`),c&&(w+=`
Request ID: ${c}`),l){let b=`
Resources:`;for(const _ of l){if(!_||typeof _!="string")throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${_}`);b+=`
- ${_}`}w+=b}return`${g}
${w}`}class H extends Error{constructor({message:e,code:t,cause:r,name:i}){var n;super(e,{cause:r}),this.__isWebAuthnError=!0,this.name=(n=i??(r instanceof Error?r.name:void 0))!==null&&n!==void 0?n:"Unknown Error",this.code=t}toJSON(){return{name:this.name,message:this.message,code:this.code}}}class Kt extends H{constructor(e,t){super({code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:t,message:e}),this.name="WebAuthnUnknownError",this.originalError=t}}function xo({error:s,options:e}){var t,r,i;const{publicKey:n}=e;if(!n)throw Error("options was missing required publicKey property");if(s.name==="AbortError"){if(e.signal instanceof AbortSignal)return new H({message:"Registration ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:s})}else if(s.name==="ConstraintError"){if(((t=n.authenticatorSelection)===null||t===void 0?void 0:t.requireResidentKey)===!0)return new H({message:"Discoverable credentials were required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",cause:s});if(e.mediation==="conditional"&&((r=n.authenticatorSelection)===null||r===void 0?void 0:r.userVerification)==="required")return new H({message:"User verification was required during automatic registration but it could not be performed",code:"ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",cause:s});if(((i=n.authenticatorSelection)===null||i===void 0?void 0:i.userVerification)==="required")return new H({message:"User verification was required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",cause:s})}else{if(s.name==="InvalidStateError")return new H({message:"The authenticator was previously registered",code:"ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",cause:s});if(s.name==="NotAllowedError")return new H({message:s.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s});if(s.name==="NotSupportedError")return n.pubKeyCredParams.filter(o=>o.type==="public-key").length===0?new H({message:'No entry in pubKeyCredParams was of type "public-key"',code:"ERROR_MALFORMED_PUBKEYCREDPARAMS",cause:s}):new H({message:"No available authenticator supported any of the specified pubKeyCredParams algorithms",code:"ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",cause:s});if(s.name==="SecurityError"){const a=window.location.hostname;if(Ti(a)){if(n.rp.id!==a)return new H({message:`The RP ID "${n.rp.id}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:s})}else return new H({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:s})}else if(s.name==="TypeError"){if(n.user.id.byteLength<1||n.user.id.byteLength>64)return new H({message:"User ID was not between 1 and 64 characters",code:"ERROR_INVALID_USER_ID_LENGTH",cause:s})}else if(s.name==="UnknownError")return new H({message:"The authenticator was unable to process the specified options, or could not create a new credential",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:s})}return new H({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s})}function Eo({error:s,options:e}){const{publicKey:t}=e;if(!t)throw Error("options was missing required publicKey property");if(s.name==="AbortError"){if(e.signal instanceof AbortSignal)return new H({message:"Authentication ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:s})}else{if(s.name==="NotAllowedError")return new H({message:s.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s});if(s.name==="SecurityError"){const r=window.location.hostname;if(Ti(r)){if(t.rpId!==r)return new H({message:`The RP ID "${t.rpId}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:s})}else return new H({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:s})}else if(s.name==="UnknownError")return new H({message:"The authenticator was unable to process the specified options, or could not create a new assertion signature",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:s})}return new H({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s})}class To{createNewAbortSignal(){if(this.controller){const t=new Error("Cancelling existing WebAuthn API call for new one");t.name="AbortError",this.controller.abort(t)}const e=new AbortController;return this.controller=e,e.signal}cancelCeremony(){if(this.controller){const e=new Error("Manually cancelling existing WebAuthn API call");e.name="AbortError",this.controller.abort(e),this.controller=void 0}}}const xs=new To;function kr(s){if(!s)throw new Error("Credential creation options are required");if(typeof PublicKeyCredential<"u"&&"parseCreationOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON=="function")return PublicKeyCredential.parseCreationOptionsFromJSON(s);const{challenge:e,user:t,excludeCredentials:r}=s,i=Zt(s,["challenge","user","excludeCredentials"]),n=Ye(e).buffer,a=Object.assign(Object.assign({},t),{id:Ye(t.id).buffer}),o=Object.assign(Object.assign({},i),{challenge:n,user:a});if(r&&r.length>0){o.excludeCredentials=new Array(r.length);for(let c=0;c<r.length;c++){const l=r[c];o.excludeCredentials[c]=Object.assign(Object.assign({},l),{id:Ye(l.id).buffer,type:l.type||"public-key",transports:l.transports})}}return o}function $r(s){if(!s)throw new Error("Credential request options are required");if(typeof PublicKeyCredential<"u"&&"parseRequestOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON=="function")return PublicKeyCredential.parseRequestOptionsFromJSON(s);const{challenge:e,allowCredentials:t}=s,r=Zt(s,["challenge","allowCredentials"]),i=Ye(e).buffer,n=Object.assign(Object.assign({},r),{challenge:i});if(t&&t.length>0){n.allowCredentials=new Array(t.length);for(let a=0;a<t.length;a++){const o=t[a];n.allowCredentials[a]=Object.assign(Object.assign({},o),{id:Ye(o.id).buffer,type:o.type||"public-key",transports:o.transports})}}return n}function Sr(s){var e;if("toJSON"in s&&typeof s.toJSON=="function")return s.toJSON();const t=s;return{id:s.id,rawId:s.id,response:{attestationObject:Re(new Uint8Array(s.response.attestationObject)),clientDataJSON:Re(new Uint8Array(s.response.clientDataJSON))},type:"public-key",clientExtensionResults:s.getClientExtensionResults(),authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function xr(s){var e;if("toJSON"in s&&typeof s.toJSON=="function")return s.toJSON();const t=s,r=s.getClientExtensionResults(),i=s.response;return{id:s.id,rawId:s.id,response:{authenticatorData:Re(new Uint8Array(i.authenticatorData)),clientDataJSON:Re(new Uint8Array(i.clientDataJSON)),signature:Re(new Uint8Array(i.signature)),userHandle:i.userHandle?Re(new Uint8Array(i.userHandle)):void 0},type:"public-key",clientExtensionResults:r,authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function Ti(s){return s==="localhost"||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(s)}function Gt(){var s,e;return!!(V()&&"PublicKeyCredential"in window&&window.PublicKeyCredential&&"credentials"in navigator&&typeof((s=navigator?.credentials)===null||s===void 0?void 0:s.create)=="function"&&typeof((e=navigator?.credentials)===null||e===void 0?void 0:e.get)=="function")}async function Ai(s){try{const e=await navigator.credentials.create(s);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new Kt("Browser returned unexpected credential type",e)}:{data:null,error:new Kt("Empty credential response",e)}}catch(e){return{data:null,error:xo({error:e,options:s})}}}async function Ri(s){try{const e=await navigator.credentials.get(s);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new Kt("Browser returned unexpected credential type",e)}:{data:null,error:new Kt("Empty credential response",e)}}catch(e){return{data:null,error:Eo({error:e,options:s})}}}const Ao={hints:["security-key"],authenticatorSelection:{authenticatorAttachment:"cross-platform",requireResidentKey:!1,userVerification:"preferred",residentKey:"discouraged"},attestation:"direct"},Ro={userVerification:"preferred",hints:["security-key"],attestation:"direct"};function Jt(...s){const e=i=>i!==null&&typeof i=="object"&&!Array.isArray(i),t=i=>i instanceof ArrayBuffer||ArrayBuffer.isView(i),r={};for(const i of s)if(i)for(const n in i){const a=i[n];if(a!==void 0)if(Array.isArray(a))r[n]=a;else if(t(a))r[n]=a;else if(e(a)){const o=r[n];e(o)?r[n]=Jt(o,a):r[n]=Jt(a)}else r[n]=a}return r}function Lo(s,e){return Jt(Ao,s,e||{})}function Oo(s,e){return Jt(Ro,s,e||{})}class Co{constructor(e){this.client=e,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}async _enroll(e){return this.client.mfa.enroll(Object.assign(Object.assign({},e),{factorType:"webauthn"}))}async _challenge({factorId:e,webauthn:t,friendlyName:r,signal:i},n){var a;try{const{data:o,error:c}=await this.client.mfa.challenge({factorId:e,webauthn:t});if(!o)return{data:null,error:c};const l=i??xs.createNewAbortSignal();if(o.webauthn.type==="create"){const{user:d}=o.webauthn.credential_options.publicKey;if(!d.name){const u=r;if(u)d.name=`${d.id}:${u}`;else{const h=(await this.client.getUser()).data.user,m=((a=h?.user_metadata)===null||a===void 0?void 0:a.name)||h?.email||h?.id||"User";d.name=`${d.id}:${m}`}}d.displayName||(d.displayName=d.name)}switch(o.webauthn.type){case"create":{const d=Lo(o.webauthn.credential_options.publicKey,n?.create),{data:u,error:p}=await Ai({publicKey:d,signal:l});return u?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:u}},error:null}:{data:null,error:p}}case"request":{const d=Oo(o.webauthn.credential_options.publicKey,n?.request),{data:u,error:p}=await Ri(Object.assign(Object.assign({},o.webauthn.credential_options),{publicKey:d,signal:l}));return u?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:u}},error:null}:{data:null,error:p}}}}catch(o){return E(o)?{data:null,error:o}:{data:null,error:new ee("Unexpected error in challenge",o)}}}async _verify({challengeId:e,factorId:t,webauthn:r}){return this.client.mfa.verify({factorId:t,challengeId:e,webauthn:r})}async _authenticate({factorId:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:r=typeof window<"u"?[window.location.origin]:void 0,signal:i}={}},n){if(!t)return{data:null,error:new gt("rpId is required for WebAuthn authentication")};try{if(!Gt())return{data:null,error:new ee("Browser does not support WebAuthn",null)};const{data:a,error:o}=await this.challenge({factorId:e,webauthn:{rpId:t,rpOrigins:r},signal:i},{request:n});if(!a)return{data:null,error:o};const{webauthn:c}=a;return this._verify({factorId:e,challengeId:a.challengeId,webauthn:{type:c.type,rpId:t,rpOrigins:r,credential_response:c.credential_response}})}catch(a){return E(a)?{data:null,error:a}:{data:null,error:new ee("Unexpected error in authenticate",a)}}}async _register({friendlyName:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:r=typeof window<"u"?[window.location.origin]:void 0,signal:i}={}},n){if(!t)return{data:null,error:new gt("rpId is required for WebAuthn registration")};try{if(!Gt())return{data:null,error:new ee("Browser does not support WebAuthn",null)};const{data:a,error:o}=await this._enroll({friendlyName:e});if(!a)return await this.client.mfa.listFactors().then(d=>{var u;return(u=d.data)===null||u===void 0?void 0:u.all.find(p=>p.factor_type==="webauthn"&&p.friendly_name===e&&p.status==="unverified")}).then(d=>d?this.client.mfa.unenroll({factorId:d?.id}):void 0),{data:null,error:o};const{data:c,error:l}=await this._challenge({factorId:a.id,friendlyName:a.friendly_name,webauthn:{rpId:t,rpOrigins:r},signal:i},{create:n});return c?this._verify({factorId:a.id,challengeId:c.challengeId,webauthn:{rpId:t,rpOrigins:r,type:c.webauthn.type,credential_response:c.webauthn.credential_response}}):{data:null,error:l}}catch(a){return E(a)?{data:null,error:a}:{data:null,error:new ee("Unexpected error in register",a)}}}}_o();const Io={url:Ia,storageKey:Pa,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:ja,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1,throwOnError:!1,lockAcquireTimeout:5e3,skipAutoInitialize:!1,experimental:{}},De={};let Er=!1;class yt{get jwks(){var e,t;return(t=(e=De[this.storageKey])===null||e===void 0?void 0:e.jwks)!==null&&t!==void 0?t:{keys:[]}}set jwks(e){De[this.storageKey]=Object.assign(Object.assign({},De[this.storageKey]),{jwks:e})}get jwks_cached_at(){var e,t;return(t=(e=De[this.storageKey])===null||e===void 0?void 0:e.cachedAt)!==null&&t!==void 0?t:Number.MIN_SAFE_INTEGER}set jwks_cached_at(e){De[this.storageKey]=Object.assign(Object.assign({},De[this.storageKey]),{cachedAt:e})}constructor(e){var t,r,i;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.autoRefreshTickTimeout=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.lastRefreshFailure=null,this._sessionRemovalEpoch=0,this.initializePromise=null,this._pendingInitNotifications=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lock=null,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log;const n=Object.assign(Object.assign({},Io),e);if(this.storageKey=n.storageKey,this.instanceID=(t=yt.nextInstanceID[this.storageKey])!==null&&t!==void 0?t:0,yt.nextInstanceID[this.storageKey]=this.instanceID+1,this.logDebugMessages=!!n.debug,typeof n.debug=="function"&&(this.logger=n.debug),this.instanceID>0&&V()){const a=`${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;console.warn(a),this.logDebugMessages&&console.trace(a)}if(this.persistSession=n.persistSession,this.autoRefreshToken=n.autoRefreshToken,this.experimental=(r=n.experimental)!==null&&r!==void 0?r:{},this.admin=new yo({url:n.url,headers:n.headers,fetch:n.fetch,experimental:this.experimental}),this.url=n.url,this.headers=n.headers,this.fetch=Si(n.fetch),this.detectSessionInUrl=n.detectSessionInUrl,this.flowType=n.flowType,this.hasCustomAuthorizationHeader=n.hasCustomAuthorizationHeader,this.throwOnError=n.throwOnError,this.lockAcquireTimeout=n.lockAcquireTimeout,n.lock!=null&&(this.lock=n.lock,Er||(Er=!0,console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))),this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new Co(this),recoveryCodes:{getStatus:this._getRecoveryCodesStatus.bind(this),generate:this._generateRecoveryCodes.bind(this),verify:this._verifyRecoveryCode.bind(this),regenerate:this._regenerateRecoveryCodes.bind(this),unenroll:this._unenrollRecoveryCodes.bind(this)}},this.oauth={getAuthorizationDetails:this._getAuthorizationDetails.bind(this),approveAuthorization:this._approveAuthorization.bind(this),denyAuthorization:this._denyAuthorization.bind(this),listGrants:this._listOAuthGrants.bind(this),revokeGrant:this._revokeOAuthGrant.bind(this)},this.passkey={startRegistration:this._startPasskeyRegistration.bind(this),verifyRegistration:this._verifyPasskeyRegistration.bind(this),startAuthentication:this._startPasskeyAuthentication.bind(this),verifyAuthentication:this._verifyPasskeyAuthentication.bind(this),list:this._listPasskeys.bind(this),update:this._updatePasskey.bind(this),delete:this._deletePasskey.bind(this)},this.persistSession?(n.storage?this.storage=n.storage:$i()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=_r(this.memoryStorage)),n.userStorage&&(this.userStorage=n.userStorage)):(this.memoryStorage={},this.storage=_r(this.memoryStorage)),V()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(a){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",a)}(i=this.broadcastChannel)===null||i===void 0||i.addEventListener("message",async a=>{this._debug("received broadcast notification from other tab or client",a),(a.data.event==="TOKEN_REFRESHED"||a.data.event==="SIGNED_IN")&&(this.lastRefreshFailure=null);try{await this._notifyAllSubscribers(a.data.event,a.data.session,!1)}catch(o){this._debug("#broadcastChannel","error",o)}})}n.skipAutoInitialize||this.initialize().catch(a=>{this._debug("#initialize()","error",a)})}isThrowOnErrorEnabled(){return this.throwOnError}_returnResult(e){if(this.throwOnError&&e&&e.error)throw e.error;return e}_logPrefix(){return`GoTrueClient@${this.storageKey}:${this.instanceID} (${yi}) ${new Date().toISOString()}`}_debug(...e){return this.logDebugMessages&&this.logger(this._logPrefix(),...e),this}async initialize(){var e;if(this.initializePromise)return await this.initializePromise;this._pendingInitNotifications=[],this.initializePromise=(async()=>this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._initialize()):await this._initialize())();const t=await this.initializePromise,r=(e=this._pendingInitNotifications)!==null&&e!==void 0?e:[];this._pendingInitNotifications=null;for(const i of r)await this._notifyAllSubscribers(i.event,i.session,i.broadcast);return t}async _initialize(){var e;try{let t={},r="none";if(V()&&(t=mr(window.location.href),this._isImplicitGrantCallback(t)?r="implicit":await this._isPKCECallback(t)&&(r="pkce")),V()&&this.detectSessionInUrl&&r!=="none"){const{data:i,error:n}=await this._getSessionFromURL(t,r);if(n){if(this._debug("#_initialize()","error detecting session from URL",n),Da(n)){const c=(e=n.details)===null||e===void 0?void 0:e.code;if(c==="identity_already_exists"||c==="identity_not_found"||c==="single_identity_not_deletable")return{error:n}}return{error:n}}const{session:a,redirectType:o}=i;return this._debug("#_initialize()","detected session in URL",a,"redirect type",o),await this._saveSession(a),setTimeout(async()=>{o==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",a):await this._notifyAllSubscribers("SIGNED_IN",a)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return E(t)?this._returnResult({error:t}):this._returnResult({error:new ee("Unexpected error during initialization",t)})}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,r,i;try{const n=await A(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(r=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&r!==void 0?r:{},gotrue_meta_security:{captcha_token:(i=e?.options)===null||i===void 0?void 0:i.captchaToken}},xform:Y}),{data:a,error:o}=n;if(o||!a)return this._returnResult({data:{user:null,session:null},error:o});const c=a.session,l=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",c)),this._returnResult({data:{user:l,session:c},error:null})}catch(n){if(E(n))return this._returnResult({data:{user:null,session:null},error:n});throw n}}async signUp(e){var t,r,i;let n=null;try{let a;if("email"in e){const{email:u,password:p,options:h}=e;let m=null,v=null;this.flowType==="pkce"&&([m,v,n]=await this._getCodeChallengeAndMethod()),a=await A(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(h?.emailRedirectTo,n),body:{email:u,password:p,data:(t=h?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:h?.captchaToken},code_challenge:m,code_challenge_method:v},xform:Y})}else if("phone"in e){const{phone:u,password:p,options:h}=e;a=await A(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:u,password:p,data:(r=h?.data)!==null&&r!==void 0?r:{},channel:(i=h?.channel)!==null&&i!==void 0?i:"sms",gotrue_meta_security:{captcha_token:h?.captchaToken}},xform:Y})}else throw new Rt("You must provide either an email or phone number and a password");const{data:o,error:c}=a;if(c||!o)return await X(this.storage,this.storageKey,n),this._returnResult({data:{user:null,session:null},error:c});const l=o.session,d=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",l)),this._returnResult({data:{user:d,session:l},error:null})}catch(a){if(await X(this.storage,this.storageKey,n),E(a))return this._returnResult({data:{user:null,session:null},error:a});throw a}}async signInWithPassword(e){try{let t;if("email"in e){const{email:n,password:a,options:o}=e;t=await A(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:n,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:yr})}else if("phone"in e){const{phone:n,password:a,options:o}=e;t=await A(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:n,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:yr})}else throw new Rt("You must provide either an email or phone number and a password");const{data:r,error:i}=t;if(i)return this._returnResult({data:{user:null,session:null},error:i});if(!r||!r.session||!r.user){const n=new Ue;return this._returnResult({data:{user:null,session:null},error:n})}return r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",r.session)),this._returnResult({data:Object.assign({user:r.user,session:r.session},r.weak_password?{weakPassword:r.weak_password}:null),error:i})}catch(t){if(E(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOAuth(e){var t,r,i,n;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(r=e.options)===null||r===void 0?void 0:r.scopes,queryParams:(i=e.options)===null||i===void 0?void 0:i.queryParams,skipBrowserRedirect:(n=e.options)===null||n===void 0?void 0:n.skipBrowserRedirect})}async exchangeCodeForSession(e,t){return await this.initializePromise,this.lock!=null?this._acquireLock(this.lockAcquireTimeout,async()=>this._exchangeCodeForSession(e,t)):this._exchangeCodeForSession(e,t)}async signInWithWeb3(e){const{chain:t}=e;switch(t){case"ethereum":return await this.signInWithEthereum(e);case"solana":return await this.signInWithSolana(e);default:throw new Error(`@supabase/auth-js: Unsupported chain "${t}"`)}}async signInWithEthereum(e){var t,r,i,n,a,o,c,l,d,u,p;let h,m;if("message"in e)h=e.message,m=e.signature;else{const{chain:v,wallet:g,statement:w,options:b}=e;let _;if(V())if(typeof g=="object")_=g;else{const I=window;if("ethereum"in I&&typeof I.ethereum=="object"&&"request"in I.ethereum&&typeof I.ethereum.request=="function")_=I.ethereum;else throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.")}else{if(typeof g!="object"||!b?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");_=g}const $=new URL((t=b?.url)!==null&&t!==void 0?t:window.location.href),L=await _.request({method:"eth_requestAccounts"}).then(I=>I).catch(()=>{throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")});if(!L||L.length===0)throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");const x=Ei(L[0]);let T=(r=b?.signInWithEthereum)===null||r===void 0?void 0:r.chainId;if(!T){const I=await _.request({method:"eth_chainId"});T=ko(I)}const R={domain:$.host,address:x,statement:w,uri:$.href,version:"1",chainId:T,nonce:(i=b?.signInWithEthereum)===null||i===void 0?void 0:i.nonce,issuedAt:(a=(n=b?.signInWithEthereum)===null||n===void 0?void 0:n.issuedAt)!==null&&a!==void 0?a:new Date,expirationTime:(o=b?.signInWithEthereum)===null||o===void 0?void 0:o.expirationTime,notBefore:(c=b?.signInWithEthereum)===null||c===void 0?void 0:c.notBefore,requestId:(l=b?.signInWithEthereum)===null||l===void 0?void 0:l.requestId,resources:(d=b?.signInWithEthereum)===null||d===void 0?void 0:d.resources};h=So(R),m=await _.request({method:"personal_sign",params:[$o(h),x]})}try{const{data:v,error:g}=await A(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"ethereum",message:h,signature:m},!((u=e.options)===null||u===void 0)&&u.captchaToken?{gotrue_meta_security:{captcha_token:(p=e.options)===null||p===void 0?void 0:p.captchaToken}}:null),xform:Y});if(g)throw g;if(!v||!v.session||!v.user){const w=new Ue;return this._returnResult({data:{user:null,session:null},error:w})}return v.session&&(await this._saveSession(v.session),await this._notifyAllSubscribers("SIGNED_IN",v.session)),this._returnResult({data:Object.assign({},v),error:g})}catch(v){if(E(v))return this._returnResult({data:{user:null,session:null},error:v});throw v}}async signInWithSolana(e){var t,r,i,n,a,o,c,l,d,u,p,h;let m,v;if("message"in e)m=e.message,v=e.signature;else{const{chain:g,wallet:w,statement:b,options:_}=e;let $;if(V())if(typeof w=="object")$=w;else{const x=window;if("solana"in x&&typeof x.solana=="object"&&("signIn"in x.solana&&typeof x.solana.signIn=="function"||"signMessage"in x.solana&&typeof x.solana.signMessage=="function"))$=x.solana;else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")}else{if(typeof w!="object"||!_?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");$=w}const L=new URL((t=_?.url)!==null&&t!==void 0?t:window.location.href);if("signIn"in $&&$.signIn){const x=await $.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},_?.signInWithSolana),{version:"1",domain:L.host,uri:L.href}),b?{statement:b}:null));let T;if(Array.isArray(x)&&x[0]&&typeof x[0]=="object")T=x[0];else if(x&&typeof x=="object"&&"signedMessage"in x&&"signature"in x)T=x;else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");if("signedMessage"in T&&"signature"in T&&(typeof T.signedMessage=="string"||T.signedMessage instanceof Uint8Array)&&T.signature instanceof Uint8Array)m=typeof T.signedMessage=="string"?T.signedMessage:new TextDecoder().decode(T.signedMessage),v=T.signature;else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")}else{if(!("signMessage"in $)||typeof $.signMessage!="function"||!("publicKey"in $)||typeof $!="object"||!$.publicKey||!("toBase58"in $.publicKey)||typeof $.publicKey.toBase58!="function")throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");m=[`${L.host} wants you to sign in with your Solana account:`,$.publicKey.toBase58(),...b?["",b,""]:[""],"Version: 1",`URI: ${L.href}`,`Issued At: ${(i=(r=_?.signInWithSolana)===null||r===void 0?void 0:r.issuedAt)!==null&&i!==void 0?i:new Date().toISOString()}`,...!((n=_?.signInWithSolana)===null||n===void 0)&&n.notBefore?[`Not Before: ${_.signInWithSolana.notBefore}`]:[],...!((a=_?.signInWithSolana)===null||a===void 0)&&a.expirationTime?[`Expiration Time: ${_.signInWithSolana.expirationTime}`]:[],...!((o=_?.signInWithSolana)===null||o===void 0)&&o.chainId?[`Chain ID: ${_.signInWithSolana.chainId}`]:[],...!((c=_?.signInWithSolana)===null||c===void 0)&&c.nonce?[`Nonce: ${_.signInWithSolana.nonce}`]:[],...!((l=_?.signInWithSolana)===null||l===void 0)&&l.requestId?[`Request ID: ${_.signInWithSolana.requestId}`]:[],...!((u=(d=_?.signInWithSolana)===null||d===void 0?void 0:d.resources)===null||u===void 0)&&u.length?["Resources:",..._.signInWithSolana.resources.map(T=>`- ${T}`)]:[]].join(`
`);const x=await $.signMessage(new TextEncoder().encode(m),"utf8");if(!x||!(x instanceof Uint8Array))throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");v=x}}try{const{data:g,error:w}=await A(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"solana",message:m,signature:Re(v)},!((p=e.options)===null||p===void 0)&&p.captchaToken?{gotrue_meta_security:{captcha_token:(h=e.options)===null||h===void 0?void 0:h.captchaToken}}:null),xform:Y});if(w)throw w;if(!g||!g.session||!g.user){const b=new Ue;return this._returnResult({data:{user:null,session:null},error:b})}return g.session&&(await this._saveSession(g.session),await this._notifyAllSubscribers("SIGNED_IN",g.session)),this._returnResult({data:Object.assign({},g),error:w})}catch(g){if(E(g))return this._returnResult({data:{user:null,session:null},error:g});throw g}}async _exchangeCodeForSession(e,t){const r=t?.flowId!=null,i=r?Nt(t?.flowId):V()?Nt(mr(window.location.href)[Ae]):null;r&&!i&&this._debug("#_exchangeCodeForSession()","provided flowId is not a valid flow id",t?.flowId);const{verifier:n,flowId:a}=r&&!i?{verifier:null,flowId:null}:await ro(this.storage,this.storageKey,i),[o,c]=(n??"").split("/");try{if(!o&&this.flowType==="pkce")throw new Ba;const{data:l,error:d}=await A(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:o},xform:Y});if(await X(this.storage,this.storageKey,a),d)throw d;if(!l||!l.session||!l.user){const u=new Ue;return this._returnResult({data:{user:null,session:null,redirectType:null},error:u})}return l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers(c==="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",l.session)),this._returnResult({data:Object.assign(Object.assign({},l),{redirectType:c??null}),error:d})}catch(l){if(await X(this.storage,this.storageKey,a),E(l))return this._returnResult({data:{user:null,session:null,redirectType:null},error:l});throw l}}async signInWithIdToken(e){try{const{options:t,provider:r,token:i,access_token:n,nonce:a}=e,o=await A(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:r,id_token:i,access_token:n,nonce:a,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:Y}),{data:c,error:l}=o;if(l)return this._returnResult({data:{user:null,session:null},error:l});if(!c||!c.session||!c.user){const d=new Ue;return this._returnResult({data:{user:null,session:null},error:d})}return c.session&&(await this._saveSession(c.session),await this._notifyAllSubscribers("SIGNED_IN",c.session)),this._returnResult({data:c,error:l})}catch(t){if(E(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOtp(e){var t,r,i,n,a;let o=null;try{if("email"in e){const{email:c,options:l}=e;let d=null,u=null;this.flowType==="pkce"&&([d,u,o]=await this._getCodeChallengeAndMethod());const{error:p}=await A(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:c,data:(t=l?.data)!==null&&t!==void 0?t:{},create_user:(r=l?.shouldCreateUser)!==null&&r!==void 0?r:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},code_challenge:d,code_challenge_method:u},redirectTo:this._maybeAppendFlowIdToRedirect(l?.emailRedirectTo,o)});return this._returnResult({data:{user:null,session:null},error:p})}if("phone"in e){const{phone:c,options:l}=e,{data:d,error:u}=await A(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:c,data:(i=l?.data)!==null&&i!==void 0?i:{},create_user:(n=l?.shouldCreateUser)!==null&&n!==void 0?n:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},channel:(a=l?.channel)!==null&&a!==void 0?a:"sms"}});return this._returnResult({data:{user:null,session:null,messageId:d?.message_id},error:u})}throw new Rt("You must provide either an email or phone number.")}catch(c){if(await X(this.storage,this.storageKey,o),E(c))return this._returnResult({data:{user:null,session:null},error:c});throw c}}async verifyOtp(e){var t,r;try{let i,n;"options"in e&&(i=(t=e.options)===null||t===void 0?void 0:t.redirectTo,n=(r=e.options)===null||r===void 0?void 0:r.captchaToken);const{data:a,error:o}=await A(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:n}}),redirectTo:i,xform:Y});if(o)throw o;if(!a)throw new Error("An error occurred on token verification.");const c=a.session,l=a.user;return c?.access_token&&(await this._saveSession(c),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",c)),this._returnResult({data:{user:l,session:c},error:null})}catch(i){if(E(i))return this._returnResult({data:{user:null,session:null},error:i});throw i}}async signInWithSSO(e){var t,r,i,n;let a=null;try{let o=null,c=null;this.flowType==="pkce"&&([o,c,a]=await this._getCodeChallengeAndMethod());const l=await A(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:this._maybeAppendFlowIdToRedirect((t=e.options)===null||t===void 0?void 0:t.redirectTo,a)}),!((r=e?.options)===null||r===void 0)&&r.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:o,code_challenge_method:c}),headers:this.headers,xform:vo});return!((i=l.data)===null||i===void 0)&&i.url&&V()&&!(!((n=e.options)===null||n===void 0)&&n.skipBrowserRedirect)&&window.location.assign(l.data.url),this._returnResult(l)}catch(o){if(await X(this.storage,this.storageKey,a),E(o))return this._returnResult({data:null,error:o});throw o}}async reauthenticate(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._reauthenticate()):await this._reauthenticate()}async _reauthenticate(){try{return await this._useSession(async e=>{const{data:{session:t},error:r}=e;if(r)throw r;if(!t)throw new W;const{error:i}=await A(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return this._returnResult({data:{user:null,session:null},error:i})})}catch(e){if(E(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async resend(e){let t=null;try{const r=`${this.url}/resend`;if("email"in e){const{email:i,type:n,options:a}=e;let o=null,c=null;this.flowType==="pkce"&&([o,c,t]=await this._getCodeChallengeAndMethod());const{error:l}=await A(this.fetch,"POST",r,{headers:this.headers,body:{email:i,type:n,gotrue_meta_security:{captcha_token:a?.captchaToken},code_challenge:o,code_challenge_method:c},redirectTo:this._maybeAppendFlowIdToRedirect(a?.emailRedirectTo,t)});return l&&await X(this.storage,this.storageKey,t),this._returnResult({data:{user:null,session:null},error:l})}else if("phone"in e){const{phone:i,type:n,options:a}=e,{data:o,error:c}=await A(this.fetch,"POST",r,{headers:this.headers,body:{phone:i,type:n,gotrue_meta_security:{captcha_token:a?.captchaToken}}});return this._returnResult({data:{user:null,session:null,messageId:o?.message_id},error:c})}throw new Rt("You must provide either an email or phone number and a type")}catch(r){if(await X(this.storage,this.storageKey,t),E(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}}async getSession(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>this._useSession(async e=>e)):await this._useSession(async e=>e)}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const r=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),i=(async()=>(await r,await t()))();return this.pendingInLock.push((async()=>{try{await i}catch{}})()),i}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const r=t();for(this.pendingInLock.push((async()=>{try{await r}catch{}})()),await r;this.pendingInLock.length;){const i=[...this.pendingInLock];await Promise.all(i),this.pendingInLock.splice(0,i.length)}return await r}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lock!=null&&!this.lockAcquired&&this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null;const t=await K(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const r=e.expires_at?e.expires_at*1e3-Date.now()<is:!1;if(this._debug("#__loadSession()",`session has${r?"":" not"} expired`,"expires_at",e.expires_at),!r)return{data:{session:await this._hydrateSessionUser(e)},error:null};const{data:i,error:n}=await this._callRefreshToken(e.refresh_token);if(n){const a=await K(this.storage,this.storageKey);return a&&this._isValidSession(a)&&a.expires_at&&a.expires_at*1e3>Date.now()?this._returnResult({data:{session:await this._hydrateSessionUser(a)},error:null}):this._returnResult({data:{session:null},error:n})}return this._returnResult({data:{session:i},error:null})}finally{this._debug("#__loadSession()","end")}}async _hydrateSessionUser(e){if(this.userStorage){const t=await K(this.userStorage,this.storageKey+"-user");e.user=t?.user?t.user:ns()}if(this.storage.isServer&&e.user&&!e.user.__isUserNotAvailableProxy){const t={value:this.suppressGetSessionWarning};e.user=po(e.user,t),t.value&&(this.suppressGetSessionWarning=!0)}return e}async getUser(e){if(e)return await this._getUser(e);await this.initializePromise;let t;return this.lock!=null?t=await this._acquireLock(this.lockAcquireTimeout,async()=>await this._getUser()):t=await this._getUser(),t.data.user&&(this.suppressGetSessionWarning=!0),t}async _getUser(e){try{return e?await A(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:Le}):await this._useSession(async t=>{var r,i,n;const{data:a,error:o}=t;if(o)throw o;return!(!((r=a.session)===null||r===void 0)&&r.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new W}:await A(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(n=(i=a.session)===null||i===void 0?void 0:i.access_token)!==null&&n!==void 0?n:void 0,xform:Le})})}catch(t){if(E(t))return At(t)&&await this._removeSession(),this._returnResult({data:{user:null},error:t});throw t}}async updateUser(e,t={}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._updateUser(e,t)):await this._updateUser(e,t)}async _updateUser(e,t={}){let r=null;try{return await this._useSession(async i=>{const{data:n,error:a}=i;if(a)throw a;if(!n.session)throw new W;const o=n.session;let c=null,l=null;this.flowType==="pkce"&&e.email!=null&&([c,l,r]=await this._getCodeChallengeAndMethod());const{data:d,error:u}=await A(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t?.emailRedirectTo,r),body:Object.assign(Object.assign({},e),{code_challenge:c,code_challenge_method:l}),jwt:o.access_token,xform:Le});if(u)throw u;return o.user=d.user,await this._saveSession(o),await this._notifyAllSubscribers("USER_UPDATED",o),this._returnResult({data:{user:o.user},error:null})})}catch(i){if(await X(this.storage,this.storageKey,r),E(i))return this._returnResult({data:{user:null},error:i});throw i}}async setSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._setSession(e)):await this._setSession(e)}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new W;const t=Date.now()/1e3;let r=t,i=!0,n=null;const{payload:a}=Ot(e.access_token);if(a.exp&&(r=a.exp,i=r<=t),i){const{data:o,error:c}=await this._callRefreshToken(e.refresh_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});if(!o)return{data:{user:null,session:null},error:null};n=o}else{const{data:o,error:c}=await this._getUser(e.access_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});n={access_token:e.access_token,refresh_token:e.refresh_token,user:o.user,token_type:"bearer",expires_in:r-t,expires_at:r},await this._saveSession(n),await this._notifyAllSubscribers("SIGNED_IN",n)}return this._returnResult({data:{user:n.user,session:n},error:null})}catch(t){if(E(t))return this._returnResult({data:{session:null,user:null},error:t});throw t}}async refreshSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._refreshSession(e)):await this._refreshSession(e)}async _refreshSession(e){try{return await this._useSession(async t=>{var r;if(!e){const{data:a,error:o}=t;if(o)throw o;e=(r=a.session)!==null&&r!==void 0?r:void 0}if(!e?.refresh_token)throw new W;const{data:i,error:n}=await this._callRefreshToken(e.refresh_token);return n?this._returnResult({data:{user:null,session:null},error:n}):i?this._returnResult({data:{user:i.user,session:i},error:null}):this._returnResult({data:{user:null,session:null},error:null})})}catch(t){if(E(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async _getSessionFromURL(e,t){var r;try{if(!V())throw new Lt("No browser detected.");if(e.error||e.error_description||e.error_code)throw new Lt(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new lr("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new Lt("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new lr("No code detected.");const{data:_,error:$}=await this._exchangeCodeForSession(e.code,{flowId:e[Ae]});if($)throw $;const L=new URL(window.location.href);return L.searchParams.delete("code"),L.searchParams.delete(Ae),window.history.replaceState(window.history.state,"",L.toString()),{data:{session:_.session,redirectType:(r=_.redirectType)!==null&&r!==void 0?r:null},error:null}}const{provider_token:i,provider_refresh_token:n,access_token:a,refresh_token:o,expires_in:c,expires_at:l,token_type:d}=e;if(!a||!c||!o||!d)throw new Lt("No session defined in URL");const u=Math.round(Date.now()/1e3),p=parseInt(c);let h=u+p;l&&(h=parseInt(l));const m=h-u;m*1e3<=he&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${m}s, should have been closer to ${p}s`);const v=h-p;u-v>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",v,h,u):u-v<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",v,h,u);const{data:g,error:w}=await this._getUser(a);if(w)throw w;const b={provider_token:i,provider_refresh_token:n,access_token:a,expires_in:p,expires_at:h,refresh_token:o,token_type:d,user:g.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),this._returnResult({data:{session:b,redirectType:e.type},error:null})}catch(i){if(E(i))return this._returnResult({data:{session:null,redirectType:null},error:i});throw i}}_isImplicitGrantCallback(e){return typeof this.detectSessionInUrl=="function"?this.detectSessionInUrl(new URL(window.location.href),e):!!(e.access_token||e.error||e.error_description||e.error_code)}async _isPKCECallback(e){if(!e.code)return!1;const t=Nt(e[Ae]);return t&&await K(this.storage,Xe(this.storageKey,t))?!0:!!await K(this.storage,`${this.storageKey}-code-verifier`)}async signOut(e={scope:"global"}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._signOut(e)):await this._signOut(e)}async _signOut({scope:e="global"}={}){return await this._useSession(async t=>{var r;const i=async()=>{await this._removeSession()},{data:n,error:a}=t;if(a&&!At(a))return e==="local"&&st(a)&&await i(),this._returnResult({error:a});const o=(r=n.session)===null||r===void 0?void 0:r.access_token;let c=null;const l=d=>{if(c)throw c.thrown;return d};if(e==="local")try{await i()}catch(d){c={thrown:d}}if(o){const{error:d}=await this.admin.signOut(o,e);if(d&&!(or(d)&&(d.status===404||d.status===401||d.status===403)||At(d)))return l(this._returnResult({error:d}))}return e==="global"&&await i(),l(this._returnResult({error:null}))})}onAuthStateChange(e){const t=Ka(),r={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,r),(async()=>(await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>{this._emitInitialSession(t)}):await this._emitInitialSession(t)))(),{data:{subscription:r}}}async _emitInitialSession(e){return await this._useSession(async t=>{var r,i;try{const{data:{session:n},error:a}=t;if(a)throw a;await((r=this.stateChangeEmitters.get(e))===null||r===void 0?void 0:r.callback("INITIAL_SESSION",n)),this._debug("INITIAL_SESSION","callback id",e,"session",n)}catch(n){if(await((i=this.stateChangeEmitters.get(e))===null||i===void 0?void 0:i.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",n),dr(n))return;At(n)||st(n)||or(n)&&(n.code==="refresh_token_not_found"||n.code==="refresh_token_already_used"||n.code==="session_expired")?console.warn(n):console.error(n)}})}async resetPasswordForEmail(e,t={}){let r=null,i=null,n=null;this.flowType==="pkce"&&([r,i,n]=await this._getCodeChallengeAndMethod(!0));try{return await A(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:r,code_challenge_method:i,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t.redirectTo,n)})}catch(a){if(await X(this.storage,this.storageKey,n),E(a))return this._returnResult({data:null,error:a});throw a}}async getUserIdentities(){var e;try{const{data:t,error:r}=await this.getUser();if(r)throw r;return this._returnResult({data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null})}catch(t){if(E(t))return this._returnResult({data:null,error:t});throw t}}async linkIdentity(e){return"token"in e?this.linkIdentityIdToken(e):this.linkIdentityOAuth(e)}async linkIdentityOAuth(e){var t;let r=null;try{const{data:i,error:n}=await this._useSession(async a=>{var o,c,l,d,u;const{data:p,error:h}=a;if(h)throw h;const{url:m,flowId:v}=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(o=e.options)===null||o===void 0?void 0:o.redirectTo,scopes:(c=e.options)===null||c===void 0?void 0:c.scopes,queryParams:(l=e.options)===null||l===void 0?void 0:l.queryParams,skipBrowserRedirect:!0});return r=v,await A(this.fetch,"GET",m,{headers:this.headers,jwt:(u=(d=p.session)===null||d===void 0?void 0:d.access_token)!==null&&u!==void 0?u:void 0})});if(n)throw n;return V()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(i?.url),this._returnResult({data:{provider:e.provider,url:i?.url,flowId:r},error:null})}catch(i){if(E(i))return this._returnResult({data:{provider:e.provider,url:null,flowId:r},error:i});throw i}}async linkIdentityIdToken(e){return await this._useSession(async t=>{var r;try{const{error:i,data:{session:n}}=t;if(i)throw i;const{options:a,provider:o,token:c,access_token:l,nonce:d}=e,u=await A(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,jwt:(r=n?.access_token)!==null&&r!==void 0?r:void 0,body:{provider:o,id_token:c,access_token:l,nonce:d,link_identity:!0,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:Y}),{data:p,error:h}=u;return h?this._returnResult({data:{user:null,session:null},error:h}):!p||!p.session||!p.user?this._returnResult({data:{user:null,session:null},error:new Ue}):(p.session&&(await this._saveSession(p.session),await this._notifyAllSubscribers("USER_UPDATED",p.session)),this._returnResult({data:p,error:h}))}catch(i){if(await X(this.storage,this.storageKey,null),E(i))return this._returnResult({data:{user:null,session:null},error:i});throw i}})}async unlinkIdentity(e){try{return await this._useSession(async t=>{var r,i;const{data:n,error:a}=t;if(a)throw a;return await A(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(i=(r=n.session)===null||r===void 0?void 0:r.access_token)!==null&&i!==void 0?i:void 0})})}catch(t){if(E(t))return this._returnResult({data:null,error:t});throw t}}async _refreshAccessToken(e){const t="#_refreshAccessToken()";this._debug(t,"begin");try{const r=Date.now();return await Qa(async i=>(i>0&&await Ja(200*Math.pow(2,i-1)),this._debug(t,"refreshing attempt",i),await A(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:Y})),(i,n)=>{const a=200*Math.pow(2,i);return n&&st(n)&&Date.now()+a-r<he})}catch(r){if(this._debug(t,"error",r),E(r))return this._returnResult({data:{session:null,user:null},error:r});throw r}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const{url:r,flowId:i}=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",r),V()&&!t.skipBrowserRedirect&&window.location.assign(r),{data:{provider:e,url:r,flowId:i},error:null}}async _recoverAndRefresh(){var e,t;const r="#_recoverAndRefresh()";this._debug(r,"begin");try{const i=await K(this.storage,this.storageKey);if(i&&this.userStorage){let a=await K(this.userStorage,this.storageKey+"-user");!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!a&&(a={user:i.user},await pe(this.userStorage,this.storageKey+"-user",a)),i.user=(e=a?.user)!==null&&e!==void 0?e:ns()}else if(i&&!i.user&&!i.user){const a=await K(this.storage,this.storageKey+"-user");a&&a?.user?(i.user=a.user,await J(this.storage,this.storageKey+"-user"),await pe(this.storage,this.storageKey,i)):i.user=ns()}if(this._debug(r,"session from storage",i),!this._isValidSession(i)){this._debug(r,"session is not valid"),i!==null&&await this._removeSession();return}const n=((t=i.expires_at)!==null&&t!==void 0?t:1/0)*1e3-Date.now()<is;if(this._debug(r,`session has${n?"":" not"} expired with margin of ${is}s`),n){if(this.autoRefreshToken&&i.refresh_token){const{error:a}=await this._callRefreshToken(i.refresh_token);a&&(dr(a)?this._debug(r,"refresh discarded by commit guard",a):this._debug(r,"refresh failed",a))}}else if(i.user&&i.user.__isUserNotAvailableProxy===!0)try{const{data:a,error:o}=await this._getUser(i.access_token);!o&&a?.user?(i.user=a.user,await this._saveSession(i),await this._notifyAllSubscribers("SIGNED_IN",i)):this._debug(r,"could not get user data, skipping SIGNED_IN notification")}catch(a){console.error("Error getting user data:",a),this._debug(r,"error getting user data, skipping SIGNED_IN notification",a)}else await this._notifyAllSubscribers("SIGNED_IN",i)}catch(i){this._debug(r,"error",i),st(i)?console.warn(i):console.error(i);return}finally{this._debug(r,"end")}}async _callRefreshToken(e){var t,r;if(!e)throw new W;if(this.refreshingDeferred)return this.refreshingDeferred.promise;if(this.lastRefreshFailure&&this.lastRefreshFailure.refreshToken===e&&Date.now()<this.lastRefreshFailure.expiresAt)return this._debug("#_callRefreshToken()","returning cached failure (cooldown active)"),this.lastRefreshFailure.result;const i="#_callRefreshToken()";this._debug(i,"begin");try{this.refreshingDeferred=new es,this.refreshingDeferred.promise.then(void 0,()=>{});const n=await K(this.storage,this.storageKey),{data:a,error:o}=await this._refreshAccessToken(e);if(o)throw o;if(!a.session)throw new W;const c=await K(this.storage,this.storageKey);if(n!==null&&(c===null||c.refresh_token!==n.refresh_token)){this._debug(i,"commit guard: storage changed since refresh started, discarding rotated tokens",{startedWith:"present",nowHolds:c?"replaced":"cleared"});const p={data:null,error:new cr};return this.refreshingDeferred.resolve(p),p}const d=this._sessionRemovalEpoch;if(await this._saveSession(a.session),this._sessionRemovalEpoch!==d){this._debug(i,"commit guard (post-save): _removeSession ran during _saveSession, undoing write"),await J(this.storage,this.storageKey),this.userStorage&&await J(this.userStorage,this.storageKey+"-user");const p={data:null,error:new cr};return this.refreshingDeferred.resolve(p),p}await this._notifyAllSubscribers("TOKEN_REFRESHED",a.session);const u={data:a.session,error:null};return this.lastRefreshFailure=null,this.refreshingDeferred.resolve(u),u}catch(n){if(this._debug(i,"error",n),E(n)){const a={data:null,error:n};if(!st(n)){const o=await K(this.storage,this.storageKey);!!(o?.expires_at&&o.expires_at*1e3>Date.now())?this._debug(i,"proactive refresh failed, access token still valid — preserving session"):await this._removeSession()}return this.lastRefreshFailure={refreshToken:e,result:a,expiresAt:Date.now()+Ca},(t=this.refreshingDeferred)===null||t===void 0||t.resolve(a),a}throw(r=this.refreshingDeferred)===null||r===void 0||r.reject(n),n}finally{this.refreshingDeferred=null,this._debug(i,"end")}}async _notifyAllSubscribers(e,t,r=!0){if(this._pendingInitNotifications!==null&&r){this._pendingInitNotifications.push({event:e,session:t,broadcast:r});return}const i=`#_notifyAllSubscribers(${e})`;this._debug(i,"begin",t,`broadcast = ${r}`);try{this.broadcastChannel&&r&&this.broadcastChannel.postMessage({event:e,session:t});const n=[],a=Array.from(this.stateChangeEmitters.values()).map(async o=>{try{await o.callback(e,t)}catch(c){n.push(c)}});if(await Promise.all(a),n.length>0){for(let o=0;o<n.length;o+=1)console.error(n[o]);throw n[0]}}finally{this._debug(i,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0;const t=Object.assign({},e),r=t.user&&t.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!r&&t.user&&await pe(this.userStorage,this.storageKey+"-user",{user:t.user});const i=Object.assign({},t);delete i.user;const n=vr(i);await pe(this.storage,this.storageKey,n)}else{const i=vr(t);await pe(this.storage,this.storageKey,i)}}async _removeSession(){this._sessionRemovalEpoch+=1,this._debug("#_removeSession()"),this.lastRefreshFailure=null,this.suppressGetSessionWarning=!1,await J(this.storage,this.storageKey),await io(this.storage,this.storageKey),await J(this.storage,this.storageKey+"-user"),this.userStorage&&await J(this.userStorage,this.storageKey+"-user"),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&V()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval(()=>this._autoRefreshTokenTick(),he);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e);const t=setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0);this.autoRefreshTickTimeout=t,t&&typeof t=="object"&&typeof t.unref=="function"?t.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(t)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e);const t=this.autoRefreshTickTimeout;this.autoRefreshTickTimeout=null,t&&clearTimeout(t)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async dispose(){var e;this._removeVisibilityChangedCallback(),await this._stopAutoRefresh(),(e=this.broadcastChannel)===null||e===void 0||e.close(),this.broadcastChannel=null,this.stateChangeEmitters.clear()}async _autoRefreshTokenTick(){if(this._debug("#_autoRefreshTokenTick()","begin"),this.lock!=null){try{await this._acquireLock(0,async()=>{try{const e=Date.now();try{return await this._useSession(async t=>{const{data:{session:r}}=t;if(!r||!r.refresh_token||!r.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const i=Math.floor((r.expires_at*1e3-e)/he);this._debug("#_autoRefreshTokenTick()",`access token expires in ${i} ticks, a tick lasts ${he}ms, refresh threshold is ${ot} ticks`),i<=ot&&await this._callRefreshToken(r.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e instanceof wo)this._debug("auto refresh token tick lock not available");else throw e}return}if(this.refreshingDeferred!==null){this._debug("#_autoRefreshTokenTick()","refresh already in flight, skipping");return}try{const e=Date.now();try{await this._useSession(async t=>{const{data:{session:r}}=t;if(!r||!r.refresh_token||!r.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const i=Math.floor((r.expires_at*1e3-e)/he);this._debug("#_autoRefreshTokenTick()",`access token expires in ${i} ticks, a tick lasts ${he}ms, refresh threshold is ${ot} ticks`),i<=ot&&await this._callRefreshToken(r.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!V()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>{try{await this._onVisibilityChanged(!1)}catch(e){this._debug("#visibilityChangedCallback","error",e)}},window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;if(this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"){if(this.autoRefreshToken&&this._startAutoRefresh(),!e)if(await this.initializePromise,this.lock!=null)await this._acquireLock(this.lockAcquireTimeout,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()});else{if(document.visibilityState!=="visible"){this._debug(t,"visibilityState is no longer visible, skipping recovery");return}await this._recoverAndRefresh()}}else document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,r){let i=r?.redirectTo,n=null,a=null,o=null;this.flowType==="pkce"&&([n,a,o]=await this._getCodeChallengeAndMethod(),i=this._maybeAppendFlowIdToRedirect(i,o));const c=[`provider=${encodeURIComponent(t)}`];if(i&&c.push(`redirect_to=${encodeURIComponent(i)}`),r?.scopes&&c.push(`scopes=${encodeURIComponent(r.scopes)}`),n!=null&&a!=null){const l=new URLSearchParams({code_challenge:`${encodeURIComponent(n)}`,code_challenge_method:`${encodeURIComponent(a)}`});c.push(l.toString())}if(r?.queryParams){const l=new URLSearchParams(r.queryParams);c.push(l.toString())}return r?.skipBrowserRedirect&&c.push(`skip_http_redirect=${r.skipBrowserRedirect}`),{url:`${e}?${c.join("&")}`,flowId:o}}_maybeAppendFlowIdToRedirect(e,t){return!e||!t||!this.experimental.appendPkceFlowIdToRedirects?e??void 0:no(e,t)}async _getCodeChallengeAndMethod(e=!1){return ao(this.storage,this.storageKey,e,t=>this._debug("#_getCodeChallengeAndMethod()","evicted oldest pending PKCE verifier slot",t))}async _unenroll(e){try{return await this._useSession(async t=>{var r;const{data:i,error:n}=t;return n?this._returnResult({data:null,error:n}):await A(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(r=i?.session)===null||r===void 0?void 0:r.access_token})})}catch(t){if(E(t))return this._returnResult({data:null,error:t});throw t}}async _enroll(e){try{return await this._useSession(async t=>{var r,i;const{data:n,error:a}=t;if(a)return this._returnResult({data:null,error:a});const o=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:e.factorType==="totp"?{issuer:e.issuer}:{}),{data:c,error:l}=await A(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:(r=n?.session)===null||r===void 0?void 0:r.access_token});return l?this._returnResult({data:null,error:l}):(e.factorType==="totp"&&c.type==="totp"&&(!((i=c?.totp)===null||i===void 0)&&i.qr_code)&&(c.totp.qr_code=`data:image/svg+xml;utf-8,${c.totp.qr_code}`),this._returnResult({data:c,error:null}))})}catch(t){if(E(t))return this._returnResult({data:null,error:t});throw t}}async _verify(e){const t=async()=>{try{return await this._useSession(async r=>{var i;const{data:n,error:a}=r;if(a)return this._returnResult({data:null,error:a});const o=Object.assign({challenge_id:e.challengeId},"webauthn"in e?{webauthn:Object.assign(Object.assign({},e.webauthn),{credential_response:e.webauthn.type==="create"?Sr(e.webauthn.credential_response):xr(e.webauthn.credential_response)})}:{code:e.code}),{data:c,error:l}=await A(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:o,headers:this.headers,jwt:(i=n?.session)===null||i===void 0?void 0:i.access_token});return l?this._returnResult({data:null,error:l}):(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+c.expires_in},c)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",c),this._returnResult({data:c,error:l}))})}catch(r){if(E(r))return this._returnResult({data:null,error:r});throw r}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challenge(e){const t=async()=>{try{return await this._useSession(async r=>{var i;const{data:n,error:a}=r;if(a)return this._returnResult({data:null,error:a});const o=await A(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:e,headers:this.headers,jwt:(i=n?.session)===null||i===void 0?void 0:i.access_token});if(o.error)return o;const{data:c}=o;if(c.type!=="webauthn")return{data:c,error:null};switch(c.webauthn.type){case"create":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:kr(c.webauthn.credential_options.publicKey)})})}),error:null};case"request":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:$r(c.webauthn.credential_options.publicKey)})})}),error:null}}})}catch(r){if(E(r))return this._returnResult({data:null,error:r});throw r}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challengeAndVerify(e){const{data:t,error:r}=await this._challenge({factorId:e.factorId});return r?this._returnResult({data:null,error:r}):await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){var e;const{data:{user:t},error:r}=await this.getUser();if(r)return{data:null,error:r};const i={all:[],phone:[],totp:[],webauthn:[],recovery_code:[]};for(const n of(e=t?.factors)!==null&&e!==void 0?e:[])i.all.push(n),n.status==="verified"&&n.factor_type in i&&Array.isArray(i[n.factor_type])&&i[n.factor_type].push(n);return{data:i,error:null}}async _getAuthenticatorAssuranceLevel(e){var t,r,i,n;if(e)try{const{payload:h}=Ot(e);let m=null;h.aal&&(m=h.aal);let v=m;const{data:{user:g},error:w}=await this.getUser(e);if(w)return this._returnResult({data:null,error:w});((r=(t=g?.factors)===null||t===void 0?void 0:t.filter($=>$.status==="verified"))!==null&&r!==void 0?r:[]).length>0&&(v="aal2");const _=h.amr||[];return{data:{currentLevel:m,nextLevel:v,currentAuthenticationMethods:_},error:null}}catch(h){if(E(h))return this._returnResult({data:null,error:h});throw h}const{data:{session:a},error:o}=await this.getSession();if(o)return this._returnResult({data:null,error:o});if(!a)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const{payload:c}=Ot(a.access_token);let l=null;c.aal&&(l=c.aal);let d=l;((n=(i=a.user.factors)===null||i===void 0?void 0:i.filter(h=>h.status==="verified"))!==null&&n!==void 0?n:[]).length>0&&(d="aal2");const p=c.amr||[];return{data:{currentLevel:l,nextLevel:d,currentAuthenticationMethods:p},error:null}}async _getRecoveryCodesStatus(){rt(this.experimental);try{return await this._useSession(async e=>{var t;const{data:r,error:i}=e;if(i)return this._returnResult({data:null,error:i});const{data:n,error:a}=await A(this.fetch,"GET",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=r?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:n,error:null})})}catch(e){if(E(e))return this._returnResult({data:null,error:e});throw e}}async _generateRecoveryCodes(e){rt(this.experimental);try{return await this._useSession(async t=>{var r;const{data:i,error:n}=t;if(n)return this._returnResult({data:null,error:n});const{data:a,error:o}=await A(this.fetch,"POST",`${this.url}/factors/recovery-codes`,{body:e?.friendlyName?{friendly_name:e.friendlyName}:void 0,headers:this.headers,jwt:(r=i?.session)===null||r===void 0?void 0:r.access_token});return o?this._returnResult({data:null,error:o}):this._returnResult({data:a,error:null})})}catch(t){if(E(t))return this._returnResult({data:null,error:t});throw t}}async _verifyRecoveryCode(e){rt(this.experimental);const t=async()=>{try{return await this._useSession(async r=>{var i;const{data:n,error:a}=r;if(a)return this._returnResult({data:null,error:a});const{data:o,error:c}=await A(this.fetch,"POST",`${this.url}/factors/recovery-codes/verify`,{body:{code:e.code},headers:this.headers,jwt:(i=n?.session)===null||i===void 0?void 0:i.access_token});if(c)return this._returnResult({data:null,error:c});const l=Object.assign({expires_at:ki(o.expires_in)},o);return await this._saveSession(l),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",l),this._returnResult({data:o,error:null})})}catch(r){if(E(r))return this._returnResult({data:null,error:r});throw r}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _regenerateRecoveryCodes(){rt(this.experimental);try{return await this._useSession(async e=>{var t;const{data:r,error:i}=e;if(i)return this._returnResult({data:null,error:i});const{data:n,error:a}=await A(this.fetch,"POST",`${this.url}/factors/recovery-codes/regenerate`,{headers:this.headers,jwt:(t=r?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:n,error:null})})}catch(e){if(E(e))return this._returnResult({data:null,error:e});throw e}}async _unenrollRecoveryCodes(){rt(this.experimental);try{return await this._useSession(async e=>{var t;const{data:r,error:i}=e;if(i)return this._returnResult({data:null,error:i});const{data:n,error:a}=await A(this.fetch,"DELETE",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=r?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:n,error:null})})}catch(e){if(E(e))return this._returnResult({data:null,error:e});throw e}}async _getAuthorizationDetails(e){try{return await this._useSession(async t=>{const{data:{session:r},error:i}=t;return i?this._returnResult({data:null,error:i}):r?await A(this.fetch,"GET",`${this.url}/oauth/authorizations/${e}`,{headers:this.headers,jwt:r.access_token,xform:n=>({data:n,error:null})}):this._returnResult({data:null,error:new W})})}catch(t){if(E(t))return this._returnResult({data:null,error:t});throw t}}async _approveAuthorization(e,t){try{return await this._useSession(async r=>{const{data:{session:i},error:n}=r;if(n)return this._returnResult({data:null,error:n});if(!i)return this._returnResult({data:null,error:new W});const a=await A(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:i.access_token,body:{action:"approve"},xform:o=>({data:o,error:null})});return a.data&&a.data.redirect_url&&V()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(r){if(E(r))return this._returnResult({data:null,error:r});throw r}}async _denyAuthorization(e,t){try{return await this._useSession(async r=>{const{data:{session:i},error:n}=r;if(n)return this._returnResult({data:null,error:n});if(!i)return this._returnResult({data:null,error:new W});const a=await A(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:i.access_token,body:{action:"deny"},xform:o=>({data:o,error:null})});return a.data&&a.data.redirect_url&&V()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(r){if(E(r))return this._returnResult({data:null,error:r});throw r}}async _listOAuthGrants(){try{return await this._useSession(async e=>{const{data:{session:t},error:r}=e;return r?this._returnResult({data:null,error:r}):t?await A(this.fetch,"GET",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:t.access_token,xform:i=>({data:i,error:null})}):this._returnResult({data:null,error:new W})})}catch(e){if(E(e))return this._returnResult({data:null,error:e});throw e}}async _revokeOAuthGrant(e){try{return await this._useSession(async t=>{const{data:{session:r},error:i}=t;return i?this._returnResult({data:null,error:i}):r?(await A(this.fetch,"DELETE",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:r.access_token,query:{client_id:e.clientId},noResolveJson:!0}),{data:{},error:null}):this._returnResult({data:null,error:new W})})}catch(t){if(E(t))return this._returnResult({data:null,error:t});throw t}}async fetchJwk(e,t={keys:[]}){let r=t.keys.find(o=>o.kid===e);if(r)return r;const i=Date.now();if(r=this.jwks.keys.find(o=>o.kid===e),r&&this.jwks_cached_at+Ma>i)return r;const{data:n,error:a}=await A(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(a)throw a;return!n.keys||n.keys.length===0||(this.jwks=n,this.jwks_cached_at=i,r=n.keys.find(o=>o.kid===e),!r)?null:r}async getClaims(e,t={}){try{let r=e;if(!r){const{data:h,error:m}=await this.getSession();if(m||!h.session)return this._returnResult({data:null,error:m});r=h.session.access_token}const{header:i,payload:n,signature:a,raw:{header:o,payload:c}}=Ot(r);if(!t?.allowExpired)try{co(n.exp)}catch(h){throw new Wt(h instanceof Error?h.message:"JWT validation failed")}const l=!i.alg||i.alg.startsWith("HS")||!i.kid||!("crypto"in globalThis&&"subtle"in globalThis.crypto)?null:await this.fetchJwk(i.kid,t?.keys?{keys:t.keys}:t?.jwks);if(!l){const{error:h}=await this.getUser(r);if(h)throw h;return{data:{claims:n,header:i,signature:a},error:null}}const d=uo(i.alg),u=await crypto.subtle.importKey("jwk",l,d,!0,["verify"]);if(!await crypto.subtle.verify(d,u,a,Va(`${o}.${c}`)))throw new Wt("Invalid JWT signature");return{data:{claims:n,header:i,signature:a},error:null}}catch(r){if(E(r))return this._returnResult({data:null,error:r});throw r}}async signInWithPasskey(e){var t,r,i,n;try{if(!Gt())return this._returnResult({data:null,error:new ee("Browser does not support WebAuthn",null)});const{data:a,error:o}=await this._startPasskeyAuthentication({options:{captchaToken:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}});if(o||!a)return this._returnResult({data:null,error:o});const c=$r(a.options),l=(i=(r=e?.options)===null||r===void 0?void 0:r.signal)!==null&&i!==void 0?i:xs.createNewAbortSignal(),{data:d,error:u}=await Ri({publicKey:c,signal:l,mediation:(n=e?.options)===null||n===void 0?void 0:n.mediation});if(u||!d)return this._returnResult({data:null,error:u??new ee("WebAuthn ceremony failed",null)});const p=xr(d);return this._verifyPasskeyAuthentication({challengeId:a.challenge_id,credential:p})}catch(a){if(E(a))return this._returnResult({data:null,error:a});throw a}}async registerPasskey(e){var t,r;try{if(!Gt())return this._returnResult({data:null,error:new ee("Browser does not support WebAuthn",null)});const{data:i,error:n}=await this._startPasskeyRegistration();if(n||!i)return this._returnResult({data:null,error:n});const a=kr(i.options),o=(r=(t=e?.options)===null||t===void 0?void 0:t.signal)!==null&&r!==void 0?r:xs.createNewAbortSignal(),{data:c,error:l}=await Ai({publicKey:a,signal:o});if(l||!c)return this._returnResult({data:null,error:l??new ee("WebAuthn ceremony failed",null)});const d=Sr(c);return this._verifyPasskeyRegistration({challengeId:i.challenge_id,credential:d})}catch(i){if(E(i))return this._returnResult({data:null,error:i});throw i}}async _startPasskeyRegistration(){try{return await this._useSession(async e=>{const{data:{session:t},error:r}=e;if(r)return this._returnResult({data:null,error:r});if(!t)return this._returnResult({data:null,error:new W});const{data:i,error:n}=await A(this.fetch,"POST",`${this.url}/passkeys/registration/options`,{headers:this.headers,jwt:t.access_token,body:{}});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})})}catch(e){if(E(e))return this._returnResult({data:null,error:e});throw e}}async _verifyPasskeyRegistration(e){try{return await this._useSession(async t=>{const{data:{session:r},error:i}=t;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new W});const{data:n,error:a}=await A(this.fetch,"POST",`${this.url}/passkeys/registration/verify`,{headers:this.headers,jwt:r.access_token,body:{challenge_id:e.challengeId,credential:e.credential}});return a?this._returnResult({data:null,error:a}):this._returnResult({data:n,error:null})})}catch(t){if(E(t))return this._returnResult({data:null,error:t});throw t}}async _startPasskeyAuthentication(e){var t;try{const{data:r,error:i}=await A(this.fetch,"POST",`${this.url}/passkeys/authentication/options`,{headers:this.headers,body:{gotrue_meta_security:{captcha_token:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}}});return i?this._returnResult({data:null,error:i}):this._returnResult({data:r,error:null})}catch(r){if(E(r))return this._returnResult({data:null,error:r});throw r}}async _verifyPasskeyAuthentication(e){try{const{data:t,error:r}=await A(this.fetch,"POST",`${this.url}/passkeys/authentication/verify`,{headers:this.headers,body:{challenge_id:e.challengeId,credential:e.credential},xform:Y});return r?this._returnResult({data:null,error:r}):(t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers("SIGNED_IN",t.session)),this._returnResult({data:t,error:null}))}catch(t){if(E(t))return this._returnResult({data:null,error:t});throw t}}async _listPasskeys(){try{return await this._useSession(async e=>{const{data:{session:t},error:r}=e;if(r)return this._returnResult({data:null,error:r});if(!t)return this._returnResult({data:null,error:new W});const{data:i,error:n}=await A(this.fetch,"GET",`${this.url}/passkeys`,{headers:this.headers,jwt:t.access_token,xform:a=>({data:a,error:null})});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})})}catch(e){if(E(e))return this._returnResult({data:null,error:e});throw e}}async _updatePasskey(e){try{return await this._useSession(async t=>{const{data:{session:r},error:i}=t;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new W});const{data:n,error:a}=await A(this.fetch,"PATCH",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:r.access_token,body:{friendly_name:e.friendlyName}});return a?this._returnResult({data:null,error:a}):this._returnResult({data:n,error:null})})}catch(t){if(E(t))return this._returnResult({data:null,error:t});throw t}}async _deletePasskey(e){try{return await this._useSession(async t=>{const{data:{session:r},error:i}=t;if(i)return this._returnResult({data:null,error:i});if(!r)return this._returnResult({data:null,error:new W});const{error:n}=await A(this.fetch,"DELETE",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:r.access_token,noResolveJson:!0});return n?this._returnResult({data:null,error:n}):this._returnResult({data:null,error:null})})}catch(t){if(E(t))return this._returnResult({data:null,error:t});throw t}}}yt.nextInstanceID={};const Po=yt,jo="2.120.0";function wt(s){"@babel/helpers - typeof";return wt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},wt(s)}function qo(s,e){if(wt(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var r=t.call(s,e);if(wt(r)!="object")return r;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function No(s){var e=qo(s,"string");return wt(e)=="symbol"?e:e+""}function Mo(s,e,t){return(e=No(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function Tr(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(s);e&&(r=r.filter(function(i){return Object.getOwnPropertyDescriptor(s,i).enumerable})),t.push.apply(t,r)}return t}function U(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Tr(Object(t),!0).forEach(function(r){Mo(s,r,t[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):Tr(Object(t)).forEach(function(r){Object.defineProperty(s,r,Object.getOwnPropertyDescriptor(t,r))})}return s}function We(s){return typeof s=="string"&&s.length>0?s:void 0}function Uo(s){return typeof s.EdgeRuntime=="object"&&s.EdgeRuntime!==null?{platform:"edge-runtime",platformVersion:We(s.SUPABASE_VERSION)}:typeof s.Netlify<"u"?{platform:"netlify-edge"}:{}}function Do(s){var e;const t=s==null||(e=s.match(/\bElectron\/([\w.-]+)/))===null||e===void 0?void 0:e[1];return t?{framework:"electron",frameworkVersion:t}:{}}function Bo(s=globalThis){var e,t,r,i,n;const a=We((e=s.navigator)===null||e===void 0?void 0:e.userAgent);if(a==="Cloudflare-Workers")return{platform:"cloudflare-workers"};if(typeof s.Deno<"u"){var o;return U(U({},Uo(s)),{},{runtime:"deno",runtimeVersion:We((o=s.Deno.version)===null||o===void 0?void 0:o.deno)})}if(typeof s.Bun<"u")return{runtime:"bun",runtimeVersion:We(s.Bun.version)};if(typeof s.EdgeRuntime=="string")return{platform:"vercel-edge-runtime"};if(((t=s.navigator)===null||t===void 0?void 0:t.product)==="ReactNative")return{framework:"react-native"};if(typeof s.document<"u"||typeof s.WorkerGlobalScope<"u")return U({platform:"browser"},Do(a));const c=(r=s.process)===null||r===void 0?void 0:r.versions,l=We(c?.electron);return U({runtime:"node",runtimeVersion:(i=We((n=s.process)===null||n===void 0?void 0:n.version))===null||i===void 0?void 0:i.replace(/^v/,"")},l?{framework:"electron",frameworkVersion:l}:{})}function Fo(s){return[["platform",s.platform],["platform-version",s.platformVersion],["runtime",s.runtime],["runtime-version",s.runtimeVersion],["framework",s.framework],["framework-version",s.frameworkVersion]].filter(([,e])=>e).map(([e,t])=>`${e}=${t}`)}const qs="X-Client-Info",Ho={[qs]:[`supabase-js/${jo}`,...Fo(Bo())].join("; ")},zo={headers:Ho},Wo={schema:"public"},Vo={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},Ko={},Go={enabled:!1,respectSamplingDecision:!0};function Jo(s){if(!s||typeof s!="string")return null;const e=s.split("-");if(e.length!==4)return null;const[t,r,i,n]=e;if(t.length!==2||r.length!==32||i.length!==16||n.length!==2)return null;const a=/^[0-9a-f]+$/i;return!a.test(t)||!a.test(r)||!a.test(i)||!a.test(n)||r==="00000000000000000000000000000000"||i==="0000000000000000"?null:{version:t,traceId:r,parentId:i,traceFlags:n,isSampled:(parseInt(n,16)&1)===1}}function Qo(s,e){if(!s||!e||e.length===0)return!1;let t;if(s instanceof URL)t=s;else try{t=new URL(s)}catch{return!1}for(const r of e)try{if(typeof r=="string"){if(Yo(t.hostname,r))return!0}else if(r instanceof RegExp){if(r.test(t.hostname))return!0}else if(typeof r=="function"&&r(t))return!0}catch{continue}return!1}function Yo(s,e){if(e===s)return!0;if(e.startsWith("*.")){const t=e.slice(2);if(s.endsWith(t)&&(s===t||s.endsWith("."+t)))return!0}return!1}function Xo(s){const e=[];try{const t=new URL(s);e.push(t.hostname)}catch{}return e.push("*.supabase.co","*.supabase.in"),e.push("localhost","127.0.0.1","[::1]"),e}const Li=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),Zo=()=>Headers,Oi=s=>s.startsWith("sb_publishable_")||s.startsWith("sb_secret_"),el="sb_temp_",Ar=new Set,tl=s=>{var e,t;if(!s.startsWith("sb_")||Oi(s)||s.startsWith(el))return;const r=(e=(t=s.match(/^sb_[a-zA-Z0-9]+_/))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:"unknown";Ar.has(r)||(Ar.add(r),console.warn("@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type."))},os=(s,e,t,r,i,n)=>{const a=Li(r),o=Zo(),c=i?.enabled===!0,l=i?.respectSamplingDecision!==!1,d=c?Xo(e):null,u=!(n?.omitApiKeyAsBearer&&Oi(s));return async(p,h)=>{const m=await t();let v=new o(h?.headers);if(v.has("apikey")||v.set("apikey",s),!v.has("Authorization")){const g=m??(u?s:null);g&&v.set("Authorization",`Bearer ${g}`)}if(d){const g=sl(p,d,l);g&&(g.traceparent&&!v.has("traceparent")&&v.set("traceparent",g.traceparent),g.tracestate&&!v.has("tracestate")&&v.set("tracestate",g.tracestate),g.baggage&&!v.has("baggage")&&v.set("baggage",g.baggage))}return a(p,U(U({},h),{},{headers:v}))}};let Rr=!1,Lr=!1;function sl(s,e,t){const r=Ji();if(!r)return Rr||(Rr=!0,console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")),null;if(!Qo(typeof s=="string"||s instanceof URL?s:s.url,e))return null;const i=r();if(!i||!i.traceparent){var n;if(!(i==null||(n=i.carrierKeys)===null||n===void 0)&&n.length&&!Lr){Lr=!0;const a=i.carrierKeys.includes("sentry-trace")?" Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it.":" Configure your tracing SDK to emit W3C trace context on outgoing requests.";console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${i.carrierKeys.join(", ")}] and no W3C traceparent header, so trace headers will not be attached.`+a)}return null}if(t){const a=Jo(i.traceparent);if(a&&!a.isSampled)return{traceparent:i.traceparent}}return i}function Or(s){return typeof s=="boolean"?{enabled:s}:s}function rl(s){return s.endsWith("/")?s:s+"/"}let Cr=!1;function il(s){Cr||typeof s!="object"||s===null||!("schema"in s)||s.schema===void 0||(Cr=!0,console.warn(`@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`))}const ls=s=>s.toLowerCase()===qs.toLowerCase(),nl=new Set(["platform","platform-version","platform-architecture","runtime","runtime-version","framework","framework-version","features"]);function al(s){return s.replace(/[^\x20-\x7e]|[;%]/gu,e=>Array.from(new TextEncoder().encode(e),t=>"%"+t.toString(16).toUpperCase().padStart(2,"0")).join(""))}function ol(s){const e=new Set;for(const t of s.split(";").slice(1)){const r=t.split("=")[0].trim().toLowerCase();r&&e.add(r)}return e}function ll(s,e,t){var r,i;const n=Object.entries(t);if(n.length===0)return s;const a=Object.keys(e??{}).reverse().find(ls),o=Object.keys(s).reverse().find(ls);let c=String((r=(i=a!==void 0?e?.[a]:void 0)!==null&&i!==void 0?i:o!==void 0?s[o]:void 0)!==null&&r!==void 0?r:"");const l=ol(c);for(const[u,p]of n){if(!/^[A-Za-z0-9_-]+$/.test(u))throw new Error(`Invalid global.clientInfo key "${u}": expected only letters, numbers, underscores or hyphens.`);if(nl.has(u.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${u}": this parameter is reserved by the SDK.`);if(l.has(u.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${u}": the X-Client-Info header already has this parameter.`);if(typeof p!="string"||p.trim()==="")throw new Error(`Invalid global.clientInfo value for "${u}": must be a non-empty string.`);l.add(u.toLowerCase()),c+=`; ${u}=${al(p.trim())}`}const d={};for(const[u,p]of Object.entries(s))ls(u)||(d[u]=p);return d[qs]=c,d}function cl(s,e){var t,r,i,n,a,o,c;const{db:l,auth:d,realtime:u,global:p}=s,{db:h,auth:m,realtime:v,global:g}=e,w=Or(s.tracePropagation),b=Or(e.tracePropagation),_={db:U(U({},h),l),auth:U(U({},m),d),realtime:U(U({},v),u),storage:{},global:U(U(U({},g),p),{},{headers:ll(U(U({},(t=g?.headers)!==null&&t!==void 0?t:{}),(r=p?.headers)!==null&&r!==void 0?r:{}),p?.headers,(i=p?.clientInfo)!==null&&i!==void 0?i:{})}),tracePropagation:{enabled:(n=(a=w?.enabled)!==null&&a!==void 0?a:b?.enabled)!==null&&n!==void 0?n:!1,respectSamplingDecision:(o=(c=w?.respectSamplingDecision)!==null&&c!==void 0?c:b?.respectSamplingDecision)!==null&&o!==void 0?o:!0},accessToken:async()=>""};return s.accessToken?_.accessToken=s.accessToken:delete _.accessToken,_}function dl(s){const e=s?.trim();if(!e)throw new Error("supabaseUrl is required.");if(!e.match(/^https?:\/\//i))throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");try{return new URL(rl(e))}catch{throw Error("Invalid supabaseUrl: Provided URL is malformed.")}}var ul=class extends Po{constructor(s){super(s)}},hl=class{constructor(s,e,t){var r,i;this.supabaseUrl=s,this.supabaseKey=e;const n=dl(s);if(!e)throw new Error("supabaseKey is required.");tl(e),il(t),this.realtimeUrl=new URL("realtime/v1",n),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace("http","ws"),this.authUrl=new URL("auth/v1",n),this.storageUrl=new URL("storage/v1",n),this.functionsUrl=new URL("functions/v1",n);const a=`sb-${n.hostname.split(".")[0]}-auth-token`,o={db:Wo,realtime:Ko,auth:U(U({},Vo),{},{storageKey:a}),global:zo,tracePropagation:Go},c=cl(t??{},o);if(this.settings=c,this.storageKey=(r=c.auth.storageKey)!==null&&r!==void 0?r:"",this.headers=(i=c.global.headers)!==null&&i!==void 0?i:{},c.accessToken)this.accessToken=c.accessToken,this.auth=new Proxy({},{get:(d,u)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(u)} is not possible`)}});else{var l;this.auth=this._initSupabaseAuthClient((l=c.auth)!==null&&l!==void 0?l:{},this.headers,c.global.fetch)}this.fetch=os(e,s,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation),this.functionsFetch=os(e,s,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation,{omitApiKeyAsBearer:!0}),this.realtime=this._initRealtimeClient(U({headers:this.headers,accessToken:this._getAccessToken.bind(this),fetch:this.fetch},c.realtime)),this.accessToken&&Promise.resolve(this.accessToken()).then(d=>this.realtime.setAuth(d)).catch(d=>console.warn("Failed to set initial Realtime auth token:",d)),this.rest=new un(new URL("rest/v1",n).href,{headers:this.headers,schema:c.db.schema,fetch:Li(c.global.fetch),wrapFetch:d=>os(e,s,this._getSessionToken.bind(this),d,c.tracePropagation),timeout:c.db.timeout,urlLengthLimit:c.db.urlLengthLimit,retry:c.db.retry}),this.storage=new Oa(this.storageUrl.href,this.headers,this.fetch,t?.storage),c.accessToken||this._listenForAuthEvents()}get functions(){return new Zi(this.functionsUrl.href,{headers:this.headers,customFetch:this.functionsFetch})}from(s,e){return this.rest.from(s,e)}schema(s){return this.rest.schema(s)}getOpenApiSpec(){return this.rest.getOpenApiSpec()}rpc(s,e={},t={head:!1,get:!1,count:void 0}){return this.rest.rpc(s,e,t)}channel(s,e={config:{}}){return this.realtime.channel(s,e)}getChannels(){return this.realtime.getChannels()}removeChannel(s){return this.realtime.removeChannel(s)}removeAllChannels(){return this.realtime.removeAllChannels()}async _getSessionToken(){var s=this,e,t;if(s.accessToken)return await s.accessToken();const{data:r}=await s.auth.getSession();return(e=(t=r.session)===null||t===void 0?void 0:t.access_token)!==null&&e!==void 0?e:null}async _getAccessToken(){var s=this,e;return(e=await s._getSessionToken())!==null&&e!==void 0?e:s.supabaseKey}_initSupabaseAuthClient({autoRefreshToken:s,persistSession:e,detectSessionInUrl:t,storage:r,userStorage:i,storageKey:n,flowType:a,lock:o,debug:c,throwOnError:l,experimental:d,lockAcquireTimeout:u,skipAutoInitialize:p},h,m){const v={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new ul({url:this.authUrl.href,headers:U(U({},v),h),storageKey:n,autoRefreshToken:s,persistSession:e,detectSessionInUrl:t,storage:r,userStorage:i,flowType:a,lock:o,debug:c,throwOnError:l,experimental:d,fetch:m,lockAcquireTimeout:u,skipAutoInitialize:p,hasCustomAuthorizationHeader:Object.keys(this.headers).some(g=>g.toLowerCase()==="authorization")})}_initRealtimeClient(s){return new ea(this.realtimeUrl.href,U(U({},s),{},{params:U(U({},{apikey:this.supabaseKey}),s?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((s,e)=>{this._handleTokenChanged(s,"CLIENT",e?.access_token)})}_handleTokenChanged(s,e,t){(s==="TOKEN_REFRESHED"||s==="SIGNED_IN"||s==="INITIAL_SESSION")&&this.changedAccessToken!==t?(this.changedAccessToken=t,this.realtime.setAuth(t)):s==="SIGNED_OUT"&&(this.realtime.setAuth(),e=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}};const pl=(s,e,t)=>new hl(s,e,t);function fl(){if(typeof window<"u"||globalThis.Deno!==void 0)return!1;const s=globalThis.process;if(!s)return!1;const e=s.version;if(e==null)return!1;const t=e.match(/^v(\d+)\./);return t?parseInt(t[1],10)<=20:!1}fl()&&console.warn("⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715");const ml="https://wrfqqbksykeqsmexlreu.supabase.co",vl="sb_publishable_Qdvvyhek-iHoazDX_Li70w_KSagT6gN",k=pl(ml,vl,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0}}),gl="arabic_room_cache_v1",Ze="lessons";function Ci(){return new Promise((s,e)=>{const t=indexedDB.open(gl,1);t.onupgradeneeded=()=>{const r=t.result;r.objectStoreNames.contains(Ze)||r.createObjectStore(Ze,{keyPath:"key"})},t.onsuccess=()=>s(t.result),t.onerror=()=>e(t.error)})}async function bl(s,e,t="ru"){try{const r=await Ci();return await new Promise(i=>{const a=r.transaction(Ze,"readonly").objectStore(Ze).get(`lesson:${s}:${t}`);a.onsuccess=()=>{const o=a.result;i(o&&o.version===e?o.bundle:null)},a.onerror=()=>i(null)})}catch{return null}}async function yl(s,e="ru"){try{const t=await Ci();await new Promise(r=>{const i=t.transaction(Ze,"readwrite"),n={key:`lesson:${s.lesson.id}:${e}`,version:s.lesson.content_version,savedAt:Date.now(),bundle:s};i.objectStore(Ze).put(n),i.oncomplete=()=>r(),i.onerror=()=>r()})}catch{}}const Ii="arabic_room_lesson_progress_v1";function ts(){try{const s=localStorage.getItem(Ii);return s?JSON.parse(s):{}}catch{return{}}}function Pi(s){const e=new Map;for(const t of s)t.text&&e.set(`${t.entity_type}:${t.entity_id}:${t.field}`,t.text);return(t,r,i="text")=>e.get(`${t}:${String(r)}:${i}`)??null}async function Ns(s="ru"){const[e,t,r,i,n,a]=await Promise.all([k.from("levels").select("*").order("sort").order("number"),k.from("modules").select("*").order("sort").order("number"),k.from("chapters").select("*").order("sort").order("number"),k.from("lessons").select("*").order("sort").order("number"),k.from("characters").select("*").order("id"),s!=="ru"?k.from("translations").select("entity_type, entity_id, field, text").eq("lang",s).eq("status","published").in("entity_type",["level","module","chapter","lesson"]):Promise.resolve({data:null})]);if(e.error)throw e.error;let o=e.data??[],c=t.data??[],l=r.data??[],d=i.data??[];if(s!=="ru"&&a.data?.length){const u=Pi(a.data);o=o.map(p=>({...p,title:u("level",p.id,"title")??u("level",p.id,"text")??p.title,description:u("level",p.id,"description")??p.description})),c=c.map(p=>({...p,title:u("module",p.id,"title")??u("module",p.id,"text")??p.title,description:u("module",p.id,"description")??p.description})),l=l.map(p=>({...p,title:u("chapter",p.id,"title")??u("chapter",p.id,"text")??p.title,theme:u("chapter",p.id,"theme")??p.theme})),d=d.map(p=>({...p,title:u("lesson",p.id,"title")??u("lesson",p.id,"text")??p.title,summary:u("lesson",p.id,"summary")??p.summary}))}return{levels:o,modules:c,chapters:l,lessons:d,characters:n.data??[]}}async function Ms(s,e=!1,t="ru"){if(!e&&t==="ru"){const x=await bl(s.id,s.content_version,t);if(x)return x}const[r,i,n,a,o,c]=await Promise.all([k.from("lesson_sections").select("*").eq("lesson_id",s.id).order("sort"),k.from("dialog_lines").select("*").eq("lesson_id",s.id).order("sort"),k.from("lesson_words").select("is_new, context_note, sort, words(*)").eq("lesson_id",s.id).order("sort"),k.from("grammar_blocks").select("*").eq("lesson_id",s.id).order("sort"),k.from("exercises").select("*").eq("lesson_id",s.id).order("sort"),k.from("content_source_links").select("source_id, islamic_sources(*)").eq("lesson_id",s.id)]),l=n.data??[],d=l.map(x=>x.words?.id).filter(x=>typeof x=="number");let u=new Map;if(d.length>0){const x=await k.from("word_examples").select("*").in("word_id",d).order("sort");for(const T of x.data??[]){const R=u.get(T.word_id)??[];R.push(T),u.set(T.word_id,R)}}const p=l.filter(x=>x.words!==null).map(x=>({...x.words,is_new:x.is_new,context_note:x.context_note,examples:u.get(x.words.id)??[]})),h=c.data??[],m=new Map;for(const x of h)x.islamic_sources&&m.set(x.islamic_sources.id,x.islamic_sources);let v=r.data??[],g=i.data??[],w=a.data??[],b=o.data??[],_=[...m.values()],$=p;if(t!=="ru"){const{data:x}=await k.from("translations").select("entity_type, entity_id, field, text").eq("lang",t).eq("status","published").in("entity_type",["section","dialog_line","word","word_example","grammar_block","exercise","islamic_source"]);if(x?.length){const T=Pi(x);v=v.map(R=>({...R,title:T("section",R.id,"title")??T("section",R.id,"text")??R.title})),g=g.map(R=>({...R,ru:T("dialog_line",R.id,"text")??T("dialog_line",R.id,"ru")??R.ru})),$=$.map(R=>({...R,ru:T("word",R.id,"text")??T("word",R.id,"ru")??R.ru,grammar_notes:T("word",R.id,"grammar_notes")??R.grammar_notes,examples:R.examples.map(I=>({...I,ru:T("word_example",I.id,"text")??T("word_example",I.id,"ru")??I.ru}))})),w=w.map(R=>({...R,title:T("grammar_block",R.id,"title")??R.title,explanation_md:T("grammar_block",R.id,"text")??T("grammar_block",R.id,"explanation_md")??R.explanation_md})),b=b.map(R=>({...R,prompt_ru:T("exercise",R.id,"prompt_ru")??T("exercise",R.id,"text")??R.prompt_ru,explanation:T("exercise",R.id,"explanation")??R.explanation})),_=_.map(R=>({...R,title:T("islamic_source",R.id,"title")??R.title,ru_translation:T("islamic_source",R.id,"text")??T("islamic_source",R.id,"ru_translation")??R.ru_translation}))}}const L={lesson:s,sections:v,lines:g,words:$,grammar:w,exercises:b,sources:_};return t==="ru"&&await yl(L,t),L}async function wl(s,e,t,r){const i=ts(),n=i[e],a={best_score:Math.max(n?.best_score??0,t),golden:!!(n?.golden||t>=90),attempts:(n?.attempts??0)+1,updated_at:new Date().toISOString()};i[e]=a;try{localStorage.setItem(Ii,JSON.stringify(i))}catch{}return s&&await k.from("lesson_progress").upsert({student_id:s,lesson_id:e,progress_pct:a.golden?100:Math.max(60,a.best_score),best_score:a.best_score,golden:a.golden,attempts:a.attempts,last_mistakes:r,completed_at:t>=70?new Date().toISOString():null,updated_at:new Date().toISOString()}),a}class _l{current=null;stopTimer=null;sequenceToken=0;studioRate=1;fallbackTtsRate=.9;stop(){this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.current&&(this.current.pause(),this.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel()}async speakArabic(e,t="m",r,i=!0){this.stop();const n=this.sequenceToken;return this.playSingleInternal(e,t,r,n,i)}playSingleInternal(e,t,r,i,n=!0){return i!==this.sequenceToken?Promise.resolve():r?new Promise(a=>{const o=new Audio(r);o.playbackRate=this.studioRate,this.current=o,o.onended=()=>a(),o.onerror=()=>{n?this.speakWithBrowserTts(e,t).then(a):a()},o.play().catch(()=>{n?this.speakWithBrowserTts(e,t).then(a):a()})}):n?this.speakWithBrowserTts(e,t):Promise.resolve()}speakWithBrowserTts(e,t){return!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(r=>{window.speechSynthesis.cancel();const i=e.replace(/___/g," ").trim(),n=new SpeechSynthesisUtterance(i);n.lang="ar-SA",n.rate=this.fallbackTtsRate,n.pitch=t==="f"?1.08:.98;const o=window.speechSynthesis.getVoices().filter(c=>c.lang.toLowerCase().startsWith("ar"));o.length>0&&(n.voice=o[0]),n.onend=()=>r(),n.onerror=()=>r(),window.speechSynthesis.speak(n)})}async playDialogSequence(e,t){this.stop();const r=this.sequenceToken;for(const i of e){if(r!==this.sequenceToken||(t(i.id),await this.playSingleInternal(i.ar_vocalized,i.voice,i.audio_url,r,!0),r!==this.sequenceToken))break;await new Promise(n=>window.setTimeout(n,300))}r===this.sequenceToken&&t(null)}}const P=new _l,lt=[{code:"ru",label:"Русский",native:"Русский"},{code:"uz",label:"Узбекский (лат.)",native:"Oʻzbek"},{code:"uz-Cyrl",label:"Узбекский (кир.)",native:"Ўзбек"},{code:"tt",label:"Татарский",native:"Татарча"},{code:"tg",label:"Таджикский",native:"Тоҷикӣ"}],Ir={ru:{nav_home:"Главная",nav_study:"Обучение",nav_study_mobile:"Учёба",nav_practice:"Практика",nav_exams:"Экзамены",nav_exams_mobile:"Экзамен",nav_profile:"Профиль",nav_program:"Программа и уроки",nav_words:"Слова и норма дня",nav_skills:"5 Навыков",nav_live_teacher:"Видеокласс",nav_live_student:"Эфир",nav_cabinet:"Личный кабинет",nav_teacher:"Преподаватель",nav_admin:"Администрирование",sign_in:"Войти",settings:"Настройки"},uz:{nav_home:"Asosiy",nav_study:"Taʼlim",nav_study_mobile:"Taʼlim",nav_practice:"Mashq",nav_exams:"Imtihonlar",nav_exams_mobile:"Imtihon",nav_profile:"Profil",nav_program:"Dastur va darslar",nav_words:"Soʻzlar va kunlik meʼyor",nav_skills:"5 Koʻnikma",nav_live_teacher:"Videosinf",nav_live_student:"Efir",nav_cabinet:"Shaxsiy kabinet",nav_teacher:"Ustoz",nav_admin:"Boshqaruv",sign_in:"Kirish",settings:"Sozlamalar"},"uz-Cyrl":{nav_home:"Асосий",nav_study:"Таълим",nav_study_mobile:"Таълим",nav_practice:"Машқ",nav_exams:"Имтиҳонлар",nav_exams_mobile:"Имтиҳон",nav_profile:"Профил",nav_program:"Дастур ва дарслар",nav_words:"Сўзлар ва кунлик меъёр",nav_skills:"5 Кўникма",nav_live_teacher:"Видеосинф",nav_live_student:"Эфир",nav_cabinet:"Шахсий кабинет",nav_teacher:"Устоз",nav_admin:"Бошқарув",sign_in:"Кириш",settings:"Созламалар"},tt:{nav_home:"Баш бит",nav_study:"Уку",nav_study_mobile:"Уку",nav_practice:"Күнекмә",nav_exams:"Имтиханнар",nav_exams_mobile:"Имтихан",nav_profile:"Профиль",nav_program:"Программа һәм дәресләр",nav_words:"Сүзләр һәм көнлек норма",nav_skills:"5 Күнекмә",nav_live_teacher:"Видеосыйныф",nav_live_student:"Эфир",nav_cabinet:"Шәхси кабинет",nav_teacher:"Укытучы",nav_admin:"Идарә",sign_in:"Керү",settings:"Көйләүләр"},tg:{nav_home:"Асосӣ",nav_study:"Омӯзиш",nav_study_mobile:"Омӯзиш",nav_practice:"Машқ",nav_exams:"Имтиҳонҳо",nav_exams_mobile:"Имтиҳон",nav_profile:"Профил",nav_program:"Барнома ва дарсҳо",nav_words:"Калимаҳо ва меъёри рӯз",nav_skills:"5 Малака",nav_live_teacher:"Видеосинф",nav_live_student:"Эфир",nav_cabinet:"Утоқи шахсӣ",nav_teacher:"Омӯзгор",nav_admin:"Идоракунӣ",sign_in:"Воридшавӣ",settings:"Танзимот"}};function z(s,e){const t=lt.some(r=>r.code===s)?s:"ru";return Ir[t][e]||Ir.ru[e]}function f(s){return String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]||e)}function kl(s){return f(s).replace(/\\n/g,`
`).split(/\n{2,}/).map(e=>`<p>${e.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br/>")}</p>`).join("")}function Us(s){return s?{noun:"сущ.",verb:"глагол",adj:"прил.",pronoun:"мест.",preposition:"предлог",particle:"частица",numeral:"числ.",phrase:"выражение",letter:"буква"}[s]||s:""}const Pr='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',jr='<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',F='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',Es=[{id:"ar-SA-HamedNeural",label:"Хамед (Фусха · Сауд. Аравия — эталонный мадд и ج)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function ge(s){const{data:e}=await k.from("lessons").select("content_version").eq("id",s).maybeSingle();e&&await k.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",s)}async function qr(s){const e=String(s.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),t=`human/${s.targetKind}/${e}.${s.ext}`,r=await k.storage.from("audio").upload(t,s.fileOrBlob,{contentType:s.contentType,upsert:!0});if(r.error)throw r.error;const i=`${k.storage.from("audio").getPublicUrl(t).data.publicUrl}?v=${Date.now()}`;if(s.targetKind==="w"){const{error:n}=await k.from("words").update({audio_url:i}).eq("id",Number(s.targetId));if(n)throw n}else if(s.targetKind==="we"){const{error:n}=await k.from("word_examples").update({audio_url:i}).eq("id",Number(s.targetId));if(n)throw n}else if(s.targetKind==="l"){const{error:n}=await k.from("dialog_lines").update({audio_url:i}).eq("id",Number(s.targetId));if(n)throw n}else if(s.targetKind==="ex"){const{error:n}=await k.from("exercises").update({audio_url:i}).eq("id",Number(s.targetId));if(n)throw n}else if(s.targetKind==="source"){const{error:n}=await k.from("islamic_sources").update({audio_url:i}).eq("id",String(s.targetId));if(n)throw n}else if(s.targetKind==="alpha"&&s.lessonId&&s.alphaKey){const{data:n,error:a}=await k.from("lesson_sections").select("id, config").eq("lesson_id",s.lessonId).eq("kind","alphabet").maybeSingle();if(a)throw a;if(n){const o=n.config||{},c={...o.audio_map||{},[s.alphaKey]:i},{error:l}=await k.from("lesson_sections").update({config:{...o,audio_map:c}}).eq("id",n.id);if(l)throw l}}return s.lessonId&&await ge(s.lessonId),i}async function Ts(s){const{data:e,error:t}=await k.functions.invoke("tts",{body:s});if(t)throw new Error(t.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function Nr(){const[s,e,t,r,i]=await Promise.all([k.from("levels").select("*").order("sort").order("number"),k.from("modules").select("*").order("sort").order("number"),k.from("chapters").select("*").order("sort").order("number"),k.from("lessons").select("*").order("sort").order("number"),k.from("characters").select("*").order("id")]);if(s.error)throw s.error;return{levels:s.data??[],modules:e.data??[],chapters:t.data??[],lessons:r.data??[],characters:i.data??[]}}async function $l(){const[s,e]=await Promise.all([k.from("islamic_sources").select("*").order("created_at",{ascending:!1}),k.from("content_source_links").select("*").order("id",{ascending:!1})]);if(s.error)throw s.error;return{sources:s.data??[],links:e.data??[]}}async function Sl(){const[s,e]=await Promise.all([k.from("languages").select("*").order("sort"),k.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(s.error)throw s.error;return{languages:s.data??[],translations:e.data??[]}}async function xl(){const[s,e,t,r,i,n,a,o]=await Promise.all([k.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),k.from("levels").select("id",{count:"exact",head:!0}),k.from("modules").select("id",{count:"exact",head:!0}),k.from("chapters").select("id",{count:"exact",head:!0}),k.from("lessons").select("id",{count:"exact",head:!0}),k.from("words").select("id",{count:"exact",head:!0}),k.from("exercises").select("id",{count:"exact",head:!0}),k.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:s.data??[],counts:{levels:e.count??0,modules:t.count??0,chapters:r.count??0,lessons:i.count??0,words:n.count??0,exercises:a.count??0,verifiedSources:o.count??0}}}async function El(s,e){const{error:t}=await k.from("profiles").update({role:e}).eq("id",s);if(t)throw t}const Tl=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat"]),Al=new Set(["listening","speaking","reading","writing","grammar_vocab"]),Rl=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function Ll(s){const e=s.replace(/\r\n/g,`
`).split(`
`).map(a=>a.trim()).filter(a=>a.length>0);if(e.length<2)return[];const t=e[0],r=t.split(";").length>t.split(",").length?";":",",i=a=>{const o=[];let c="",l=!1;for(let d=0;d<a.length;d++){const u=a[d];u==='"'?l&&a[d+1]==='"'?(c+='"',d++):l=!l:u===r&&!l?(o.push(c.trim()),c=""):c+=u}return o.push(c.trim()),o},n=i(t).map(a=>a.replace(/^\uFEFF/,"").trim());return e.slice(1).map(a=>{const o=i(a),c={};return n.forEach((l,d)=>{l&&(c[l]=o[d]??"")}),c})}function Ol(s,e,t){let r=[];if(e==="json"){const a=JSON.parse(t);if(!Array.isArray(a))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");r=a}else if(r=Ll(t),!r.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const i=r.map((a,o)=>{const c=[],l=o+1;if(s==="words"){const v=String(a.ar_vocalized??a.ar??"").trim(),g=String(a.ru??"").trim(),w=String(a.part_of_speech??"").trim()||null,b=String(a.gender??"").trim()||null;return v?/[\u0600-\u06FF]/.test(v)||c.push("Поле ar_vocalized не содержит арабских букв"):c.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),g||c.push("Отсутствует русский перевод (ru)"),w&&!Rl.has(w)&&c.push(`Недопустимая часть речи: ${w}`),b&&b!=="m"&&b!=="f"&&c.push("Пол (gender) должен быть m, f или пустым"),{rowNum:l,valid:c.length===0,errors:c,summaryAr:v||"—",summaryRu:g||"—",normalized:{ar_vocalized:v,ru:g,transcription:String(a.transcription??"").trim()||null,part_of_speech:w,gender:b,plural_ar:String(a.plural_ar??"").trim()||null,root:String(a.root??"").trim()||null,grammar_notes:String(a.grammar_notes??"").trim()||null,tts_hint:String(a.tts_hint??"").trim()||null,status:a.status==="published"||a.status==="reviewed"?a.status:"published"}}}if(s==="dialog_lines"){const v=String(a.ar_vocalized??a.ar??"").trim(),g=String(a.ru??"").trim(),w=String(a.speaker_slot??"a").trim(),b=String(a.voice??"m").trim();return v||c.push("Отсутствует арабская реплика (ar_vocalized)"),g||c.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(w)||c.push("speaker_slot должен быть a, b, c или narrator"),b!=="m"&&b!=="f"&&c.push("voice должен быть m или f"),{rowNum:l,valid:c.length===0,errors:c,summaryAr:v||"—",summaryRu:g||"—",normalized:{speaker_slot:w,speaker_name_ar:String(a.speaker_name_ar??"").trim()||null,voice:b,ar_vocalized:v,ru:g,tts_hint:String(a.tts_hint??"").trim()||null,sort:Number(a.sort??l)}}}const d=String(a.type??"").trim(),u=String(a.skill??"grammar_vocab").trim(),p=String(a.prompt_ru??"").trim(),h=String(a.prompt_ar??"").trim()||null;let m={};if(Tl.has(d)||c.push(`Неизвестный тип упражнения: "${d}"`),Al.has(u)||c.push(`Неизвестный навык (skill): "${u}"`),p||c.push("Отсутствует формулировка задания (prompt_ru)"),typeof a.payload=="object"&&a.payload!==null)m=a.payload;else if(typeof a.payload=="string"&&a.payload.trim())try{m=JSON.parse(a.payload)}catch{c.push("Поле payload содержит некорректный JSON")}else typeof a.options=="string"&&a.options.trim()&&(m={options:a.options.split("|").map(v=>v.trim()),correct:Number(a.correct??0)});return{rowNum:l,valid:c.length===0,errors:c,summaryAr:h||d,summaryRu:p||"—",normalized:{type:d,skill:u,prompt_ru:p,prompt_ar:h,payload:m,explanation:String(a.explanation??"").trim()||null,difficulty:Number(a.difficulty??1),status:"published",sort:Number(a.sort??l)}}}),n=i.filter(a=>a.valid).length;return{kind:s,total:i.length,validCount:n,errorCount:i.length-n,rows:i}}async function Cl(s,e,t){if(t.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const r=t.rows.map(a=>a.normalized);if(!r.length)return 0;if(t.kind==="words"){const{data:a,error:o}=await k.from("words").insert(r).select("id");if(o)throw o;const c=(a??[]).map((l,d)=>({lesson_id:s,word_id:l.id,is_new:!0,sort:d+1}));if(c.length){const{error:l}=await k.from("lesson_words").insert(c);if(l)throw l}return await ge(s),c.length}if(t.kind==="dialog_lines"){const a=r.map(c=>({...c,lesson_id:s,section_id:e})),{error:o}=await k.from("dialog_lines").insert(a);if(o)throw o;return await ge(s),a.length}const i=r.map(a=>({...a,lesson_id:s,section_id:e})),{error:n}=await k.from("exercises").insert(i);if(n)throw n;return await ge(s),i.length}class ji{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=t=>{t.data&&t.data.size>0&&this.chunks.push(t.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,t)=>{const r=this.mediaRecorder;if(!r){t(new Error("Запись не была запущена"));return}r.onstop=async()=>{const i=r.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const n=new Blob(this.chunks,{type:i}),a=await Il(n,24e3),o=URL.createObjectURL(a.blob);e({blob:a.blob,url:o,durationSec:a.durationSec})}catch(n){t(n)}},r.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function Il(s,e){const t=await s.arrayBuffer(),r=window.AudioContext||window.webkitAudioContext,i=new r;try{const n=await i.decodeAudioData(t.slice(0)),a=n.getChannelData(0),o=n.numberOfChannels>1?n.getChannelData(1):null,c=new Float32Array(n.length);for(let $=0;$<n.length;$++)c[$]=o?(a[$]+o[$])*.5:a[$];const l=n.sampleRate/e,d=Math.max(1,Math.round(c.length/l)),u=new Float32Array(d);for(let $=0;$<d;$++){const L=Math.min(c.length-1,Math.floor($*l));u[$]=c[L]}const p=.012,h=Math.round(e*.08);let m=0,v=u.length-1;for(;m<v&&Math.abs(u[m])<p;)m++;for(;v>m&&Math.abs(u[v])<p;)v--;m=Math.max(0,m-h),v=Math.min(u.length-1,v+h);const g=v>m+400?u.subarray(m,v+1):u;let w=0;for(let $=0;$<g.length;$++){const L=Math.abs(g[$]);L>w&&(w=L)}const b=w>.02?Math.min(3.2,.89/w):1,_=Pl(g,e,b);return{blob:new Blob([_],{type:"audio/wav"}),durationSec:Number((g.length/e).toFixed(2))}}finally{await i.close().catch(()=>{})}}function Pl(s,e,t){const r=s.length*2,i=new ArrayBuffer(44+r),n=new DataView(i),a=(c,l)=>{for(let d=0;d<l.length;d++)n.setUint8(c+d,l.charCodeAt(d))};a(0,"RIFF"),n.setUint32(4,36+r,!0),a(8,"WAVE"),a(12,"fmt "),n.setUint32(16,16,!0),n.setUint16(20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,e,!0),n.setUint32(28,e*2,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),a(36,"data"),n.setUint32(40,r,!0);let o=44;for(let c=0;c<s.length;c++){const l=Math.max(-1,Math.min(1,s[c]*t));n.setInt16(o,l<0?l*32768:l*32767,!0),o+=2}return i}function ct(s){return s?s.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':s.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class jl{recorder=new ji;clip=null;timerHandle=null;elapsedSec=0;open(e,t){this.close();const r=document.createElement("div");r.className="studio-backdrop",r.id="arabic-room-audio-studio";let i=e.defaultGender==="f"?"ar-QA-AmalNeural":"ar-SA-HamedNeural",n="-12%",a=e.currentTtsHint??"",o="",c=!1;const l=()=>{r.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${f(e.label)}</b>
              ${ct(e.currentAudioUrl)}
            </div>
            <button type="button" class="btn outline sm" id="studio-close">✕ Закрыть</button>
          </div>

          <div class="studio-ar-preview">
            <div class="ar" style="font-size:28px">${f(e.arText)}</div>
            ${e.currentAudioUrl?`<button type="button" class="btn outline sm" id="studio-play-current">
                     ${F} <span>Прослушать текущую запись</span>
                   </button>`:""}
          </div>

          ${o?`<div class="studio-status">${f(o)}</div>`:""}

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
                  <audio controls src="${f(this.clip.url)}" style="width:100%;height:38px"></audio>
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
                    value="${f(a)}"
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
                      ${Es.map(m=>`<option value="${f(m.id)}" ${m.id===i?"selected":""}>${f(m.label)}</option>`).join("")}
                    </select>
                    <button type="button" class="btn outline sm" id="studio-audition-voice" title="Послушать образец голоса диктора">
                      ${F} Образец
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
      `,r.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),r.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&P.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const d=r.querySelector("#studio-tts-hint");d?.addEventListener("input",()=>{a=d.value}),r.querySelector("#ins-ana")?.addEventListener("click",()=>{a=(a?a+" ":"")+"{ph:ˈʔa.na|أَنَا}",l()}),r.querySelector("#ins-break")?.addEventListener("click",()=>{a=a+"{br:240}",l()}),r.querySelector("#ins-clear")?.addEventListener("click",()=>{a="",l()});const u=r.querySelector("#studio-voice-sel");u?.addEventListener("change",()=>{i=u.value}),r.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const m=Es.find(v=>v.id===i);m&&P.speakArabic("",m.gender,m.sampleUrl,!1)});const p=r.querySelector("#studio-rate-sel");p?.addEventListener("change",()=>{n=p.value}),r.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{o="Обработка и нормализация WAV…",l(),this.clip=await this.recorder.stop(),o="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(m){o=`Ошибка обработки записи: ${m.message}`}l();return}try{P.stop(),await this.recorder.start(),this.elapsedSec=0,o="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,l()},1e3),l()}catch(m){o=`Не удалось получить доступ к микрофону: ${m.message}`,l()}}),r.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){c=!0,o="Загрузка живой записи WAV в Supabase Storage…",l();try{const m=await qr({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=m,o="✓ Живая запись диктора сохранена и подключена к уроку!",c=!1,l(),t(m)}catch(m){c=!1,o=`Ошибка сохранения: ${m.message}`,l()}}});const h=r.querySelector("#studio-file-input");h?.addEventListener("change",async()=>{const m=h.files?.[0];if(m){c=!0,o=`Загрузка файла «${m.name}» в Supabase Storage…`,l();try{const v=(m.name.split(".").pop()||"mp3").toLowerCase(),g=await qr({fileOrBlob:m,ext:v,contentType:m.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=g,o="✓ Аудиофайл успешно загружен и привязан к уроку!",c=!1,l(),t(g)}catch(v){c=!1,o=`Ошибка загрузки файла: ${v.message}`,l()}}}),r.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{c=!0,o="Генерация озвучки через облачный Azure Neural TTS…",l();try{const m=`${e.kind}:${e.id}`,v=await Ts({item:m,tts_hint:a,voice_override:i,rate:n});if(v.errors.length)throw new Error(v.errors.join("; "));const g=v.urls[m];g&&(e.currentAudioUrl=g,e.currentTtsHint=a||null,P.speakArabic(e.arText,e.defaultGender||"m",g,!1),t(g)),c=!1,o="✓ Новая озвучка сгенерирована и воспроизводится!",l()}catch(m){c=!1,o=`Ошибка синтеза TTS: ${m.message}`,l()}})};document.body.appendChild(r),l()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const Be=new jl;class ql{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,t){const r=t.profile?.role;if(r!=="admin"&&r!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const i=r==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const n=await Nr();if(!this.selectedLessonId&&n.lessons.length>0){const o=n.lessons.find(c=>c.lesson_type==="standard")||n.lessons[0];this.selectedLessonId=o.id}const a=async()=>{const o=await Nr(),c=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",i],["sources","🕌 Исламские источники",i],["translations","🌍 Переводы",i],["import","📥 Массовый импорт (Dry-Run)",i],["stats","📊 Статистика и роли",i]];e.innerHTML=`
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
                   <b>${f(this.flash)}</b>
                 </div>`:""}

          <nav class="lesson-tabs" style="margin-top:8px;margin-bottom:16px">
            ${c.filter(([,,d])=>d).map(([d,u])=>`<button type="button" class="ltab ${this.tab===d?"active":""}" data-admin-tab="${d}">${u}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>t.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>t.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>t.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(d=>{d.addEventListener("click",()=>{P.stop(),this.tab=d.dataset.adminTab||"lesson_studio",this.flash=null,a()})});const l=e.querySelector("#admin-tab-slot");l&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(l,o,i,t,a):this.tab==="tree"?this.renderTreeTab(l,o,t,a):this.tab==="sources"?await this.renderSourcesTab(l,o.lessons,t.profile?.id||null,a):this.tab==="translations"?await this.renderTranslationsTab(l,a):this.tab==="import"?this.renderImportTab(l,o.lessons,t,a):this.tab==="stats"&&await this.renderStatsTab(l,t.profile?.id||"",a))};await a()}catch(n){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${f(n.message)}</p></div>`}}async renderLessonStudioTab(e,t,r,i,n){if(!t.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const a=t.lessons.find(h=>h.id===this.selectedLessonId)||t.lessons[0];this.selectedLessonId=a.id,this.bundle=await Ms(a,!0);const o=this.bundle,l=o.sections.find(h=>h.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${t.lessons.map(h=>`<option value="${h.id}" ${h.id===a.id?"selected":""}>[${h.status.toUpperCase()}] #${h.id} · ${f(h.title)}</option>`).join("")}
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
            ${Es.map(h=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${f(h.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${f(h.sampleUrl)}">${F} Слушать</button>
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
            ${Object.entries(l).map(([h,m])=>`
              <div class="row" style="gap:6px;padding:6px 10px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <button type="button" class="icon-btn" data-quick-play="${f(m)}" title="Слушать">${F}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${f(h)}</span>
                ${m.includes("/human/")?'<span class="badge ok">🎙</span>':""}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${f(h)}" data-alpha-url="${f(m)}">🎙</button>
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
                  ${ct(h.audio_url)}
                  ${h.tts_hint?`<span class="badge" title="${f(h.tts_hint)}">🔧 Настроена фонетика TTS</span>`:""}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${f(h.ar_vocalized)}</div>
                <div class="small muted">${f(h.ru)}</div>
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-line="${h.id}" title="Слушать текущую запись">${F}</button>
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
                    ${o.sections.filter(h=>h.kind==="dialog"||h.kind==="text").map(h=>`<option value="${h.id}">${f(h.title)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Персонаж</label>
                  <select name="character_id" class="admin-select">
                    <option value="">—</option>
                    ${t.characters.map(h=>`<option value="${h.id}" data-gender="${h.gender}">${f(h.name_ru)} (${f(h.name_ar)})</option>`).join("")}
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
                  ${h.part_of_speech?`<span class="badge">${f(Us(h.part_of_speech))}</span>`:""}
                  ${h.root?`<span class="badge ar">${f(h.root)}</span>`:""}
                  ${ct(h.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${f(h.ar_vocalized)}</span>
                  <span>— <b>${f(h.ru)}</b></span>
                  ${h.transcription?`<span class="small muted">[${f(h.transcription)}]</span>`:""}
                </div>
                ${h.examples.length?`<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${h.examples.map(m=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${f(m.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${m.id}" data-we-ar="${f(m.ar_vocalized)}" data-we-url="${f(m.audio_url||"")}">🎙 пример</button>
                                </span>`).join("")}
                       </div>`:""}
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-word="${h.id}" title="Слушать слово">${F}</button>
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
                  <span class="badge">${f(h.type)} · ${f(h.skill)}</span>
                  ${h.audio_url?ct(h.audio_url):""}
                </div>
                <div style="font-weight:700">${f(h.prompt_ru)}</div>
                ${h.prompt_ar?`<div class="ar" style="font-size:21px">${f(h.prompt_ar)}</div>`:""}
              </div>
              <div class="row">
                ${h.audio_url?`<button type="button" class="icon-btn" data-quick-play="${f(h.audio_url)}">${F}</button>`:""}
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
    `;const d=e.querySelector("#adm-lesson-picker");d?.addEventListener("change",()=>{this.selectedLessonId=Number(d.value),n()});const u=e.querySelector("#adm-lesson-status");u?.addEventListener("change",async()=>{const h=u.value,{error:m}=await k.from("lessons").update({status:h}).eq("id",a.id);m?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${m.message}`:(this.flash=`Статус урока обновлён на «${h}».`,await i.onCurriculumChanged()),n()});const p=async h=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await n();try{const m=await Ts({lesson_id:a.id,force:h});this.flash=m.errors.length?`Озвучено: ${m.done}, ошибки: ${m.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${m.done}!`,await i.onCurriculumChanged()}catch(m){this.flash=`Ошибка пакетной озвучки: ${m.message}`}await n()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>p(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>p(!0)),e.querySelectorAll("[data-audition-url]").forEach(h=>{h.addEventListener("click",()=>{P.speakArabic("","m",h.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(h=>{h.addEventListener("click",()=>{P.speakArabic("","m",h.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(h=>{h.addEventListener("click",()=>{const m=h.dataset.openAlphaStudio||"",v=h.dataset.alphaUrl||null;Be.open({kind:"alpha",id:`l${a.id}_${m}`,label:`Буква / слог «${m}»`,arText:m,currentAudioUrl:v,lessonId:a.id,alphaKey:m},async()=>{await i.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-play-line]").forEach(h=>{h.addEventListener("click",()=>{const m=o.lines.find(v=>v.id===Number(h.dataset.playLine));m&&P.speakArabic(m.ar_vocalized,m.voice,m.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(h=>{h.addEventListener("click",()=>{const m=o.lines.find(v=>v.id===Number(h.dataset.studioLine));m&&Be.open({kind:"l",id:m.id,label:`Реплика #${m.sort}`,arText:m.ar_vocalized,currentAudioUrl:m.audio_url,currentTtsHint:m.tts_hint,defaultGender:m.voice,lessonId:a.id},async()=>{await i.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-del-line]").forEach(h=>{h.addEventListener("click",async()=>{const m=Number(h.dataset.delLine);await k.from("dialog_lines").delete().eq("id",m),await ge(a.id),this.flash="Реплика удалена.",n()})}),e.querySelectorAll("[data-play-word]").forEach(h=>{h.addEventListener("click",()=>{const m=o.words.find(v=>v.id===Number(h.dataset.playWord));m&&P.speakArabic(m.ar_vocalized,"m",m.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(h=>{h.addEventListener("click",()=>{const m=o.words.find(v=>v.id===Number(h.dataset.studioWord));m&&Be.open({kind:"w",id:m.id,label:`Слово «${m.ru}»`,arText:m.ar_vocalized,currentAudioUrl:m.audio_url,currentTtsHint:m.tts_hint,defaultGender:"m",lessonId:a.id},async()=>{await i.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-we]").forEach(h=>{h.addEventListener("click",()=>{const m=Number(h.dataset.studioWe),v=h.dataset.weAr||"",g=h.dataset.weUrl||null;Be.open({kind:"we",id:m,label:"Пример к слову",arText:v,currentAudioUrl:g,defaultGender:"m",lessonId:a.id},async()=>{await i.onCurriculumChanged(),n()})})}),e.querySelectorAll("[data-studio-ex]").forEach(h=>{h.addEventListener("click",()=>{const m=o.exercises.find(g=>g.id===Number(h.dataset.studioEx));if(!m)return;const v=String(m.payload?.tts_text||m.prompt_ar||"");Be.open({kind:"ex",id:m.id,label:`Упражнение #${m.sort}`,arText:v||m.prompt_ru,currentAudioUrl:m.audio_url,currentTtsHint:typeof m.payload?.tts_text=="string"?m.payload.tts_text:null,defaultGender:"m",lessonId:a.id},async()=>{await i.onCurriculumChanged(),n()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async h=>{h.preventDefault();const m=new FormData(h.currentTarget),v=(o.lines[o.lines.length-1]?.sort??0)+1,{error:g}=await k.from("dialog_lines").insert({lesson_id:a.id,section_id:m.get("section_id")?Number(m.get("section_id")):null,character_id:m.get("character_id")?Number(m.get("character_id")):null,speaker_slot:String(m.get("speaker_slot")||"a"),voice:String(m.get("voice")||"m"),ar_vocalized:String(m.get("ar_vocalized")||"").trim(),ru:String(m.get("ru")||"").trim(),tts_hint:String(m.get("tts_hint")||"").trim()||null,sort:v});this.flash=g?`Ошибка: ${g.message}`:"✓ Реплика добавлена в урок!",g||await ge(a.id),n()}),e.querySelector("#form-add-word")?.addEventListener("submit",async h=>{h.preventDefault();const m=new FormData(h.currentTarget),{data:v,error:g}=await k.from("words").insert({ar_vocalized:String(m.get("ar_vocalized")||"").trim(),ru:String(m.get("ru")||"").trim(),transcription:String(m.get("transcription")||"").trim()||null,root:String(m.get("root")||"").trim()||null,plural_ar:String(m.get("plural_ar")||"").trim()||null,part_of_speech:String(m.get("part_of_speech")||"noun"),gender:String(m.get("gender")||"")||null,grammar_notes:String(m.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(g||!v){this.flash=`Ошибка сохранения слова: ${g?.message||""}`,n();return}await k.from("lesson_words").insert({lesson_id:a.id,word_id:v.id,is_new:!0,sort:o.words.length+1}),await ge(a.id),this.flash="✓ Слово добавлено в словарь урока!",n()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async h=>{h.preventDefault();const m=new FormData(h.currentTarget),v=String(m.get("options_pipe")||"").split("|").map($=>$.trim()).filter(Boolean),g=String(m.get("type")||"ar2ru"),w=String(m.get("prompt_ar")||"").trim()||null,b={options:v,correct:0};g==="listen_pick"&&w&&(b.tts_text=w);const{error:_}=await k.from("exercises").insert({lesson_id:a.id,type:g,skill:String(m.get("skill")||"grammar_vocab"),prompt_ru:String(m.get("prompt_ru")||"").trim(),prompt_ar:g==="listen_pick"?null:w,payload:b,explanation:String(m.get("explanation")||"").trim()||null,status:"published",sort:o.exercises.length+1});this.flash=_?`Ошибка: ${_.message}`:"✓ Упражнение создано!",_||await ge(a.id),n()})}renderTreeTab(e,t,r,i){e.innerHTML=`
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <!-- Создание Модуля -->
        <form id="form-create-module" class="card">
          <h3 style="margin-top:0">+ Новый модуль</h3>
          <div class="field">
            <label class="small">Уровень</label>
            <select name="level_id" class="admin-select" required>
              ${t.levels.map(n=>`<option value="${n.id}">${f(n.title)}</option>`).join("")}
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
              ${t.modules.map(n=>`<option value="${n.id}">${f(n.title)}</option>`).join("")}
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
              ${t.chapters.map(n=>`<option value="${n.id}">${f(n.title)}</option>`).join("")}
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
                    <b>${f(n.title)} (${f(n.code)})</b>
                    <select class="admin-select" data-lv-status="${n.id}" style="width:auto">
                      <option value="draft" ${n.status==="draft"?"selected":""}>draft</option>
                      <option value="published" ${n.status==="published"?"selected":""}>published</option>
                    </select>
                  </div>
                  ${a.map(o=>{const c=t.chapters.filter(l=>l.module_id===o.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${f(o.title)} <span class="badge">${o.status}</span></div>
                          ${c.map(l=>{const d=t.lessons.filter(u=>u.chapter_id===l.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${f(l.title)}:</span>
                                  ${d.map(u=>`<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${u.id}">
                                           ${f(u.title)} [${u.status}]
                                         </button>`).join("")}
                                </div>
                              `}).join("")}
                        </div>
                      `}).join("")}
                </div>
              `}).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-lv-status]").forEach(n=>{n.addEventListener("change",async()=>{await k.from("levels").update({status:n.value}).eq("id",Number(n.dataset.lvStatus)),this.flash="Статус уровня обновлён.",await r.onCurriculumChanged(),i()})}),e.querySelectorAll("[data-jump-lesson]").forEach(n=>{n.addEventListener("click",()=>{this.selectedLessonId=Number(n.dataset.jumpLesson),this.tab="lesson_studio",i()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async n=>{n.preventDefault();const a=new FormData(n.currentTarget),o=Number(a.get("number")||1),{error:c}=await k.from("modules").insert({level_id:Number(a.get("level_id")),number:o,title:String(a.get("title")||"").trim(),title_ar:String(a.get("title_ar")||"").trim()||null,status:String(a.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Модуль создан!",await r.onCurriculumChanged(),i()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async n=>{n.preventDefault();const a=new FormData(n.currentTarget),o=Number(a.get("number")||1),{error:c}=await k.from("chapters").insert({module_id:Number(a.get("module_id")),number:o,title:String(a.get("title")||"").trim(),theme:String(a.get("theme")||"").trim()||null,status:String(a.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Глава создана!",await r.onCurriculumChanged(),i()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async n=>{n.preventDefault();const a=new FormData(n.currentTarget),o=Number(a.get("number")||1),c=String(a.get("lesson_type")||"standard"),{data:l,error:d}=await k.from("lessons").insert({chapter_id:Number(a.get("chapter_id")),number:o,title:String(a.get("title")||"").trim(),title_ar:String(a.get("title_ar")||"").trim()||null,lesson_type:c,status:"draft",sort:o}).select("id").single();if(d||!l){this.flash=`Ошибка: ${d?.message||""}`,i();return}await k.from("lesson_sections").insert([{lesson_id:l.id,kind:c==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:l.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:l.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:l.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:l.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=l.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await r.onCurriculumChanged(),i()})}async renderSourcesTab(e,t,r,i){const{sources:n,links:a}=await $l();e.innerHTML=`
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
                ${t.map(o=>`<option value="${o.id}">#${o.id} · ${f(o.title)}</option>`).join("")}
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
                    <span class="badge">${f(o.source_type)}</span>
                    ${ct(o.audio_url)}
                  </div>
                  <div class="row">
                    ${o.audio_url?`<button type="button" class="icon-btn" data-play-src="${f(o.audio_url)}">${F}</button>`:""}
                    ${l?`<button type="button" class="btn outline sm" data-mirror-husary="${f(o.id)}" data-ayah-code="${l}">
                             🕌 Загрузить чтение аль-Хусари (${l})
                           </button>`:""}
                    <button type="button" class="btn gold sm" data-studio-src="${f(o.id)}">🎙 Загрузить запись</button>
                  </div>
                </div>

                <h3 style="margin:8px 0 4px">${f(o.title)}</h3>
                <div class="ar" style="font-size:24px;margin:6px 0">${f(o.ar_text)}</div>
                <div class="small">«${f(o.ru_translation)}»</div>
                <div class="small muted" style="margin-top:6px">
                  ${o.source_type==="quran"?`Сура ${o.surah_number} «${f(o.surah_name_ru||"")}», аят ${o.ayah_from}`:`Сборник: ${f(o.collection_name||"—")} № ${f(o.hadith_number||"—")} (${f(o.authenticity_grade||"—")})`}
                  ${c.length?` · Привязан к: <b>${f(c.join(", "))}</b>`:""}
                </div>

                <!-- 6 обязательных пунктов проверки редактора (п. 9.6 ТЗ) -->
                <details style="margin-top:12px">
                  <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                    📋 Лист редакционной проверки (6 пунктов ТЗ п. 9.6) и утверждение публикации
                  </summary>
                  <form class="admin-form-box" data-verify-form="${f(o.id)}">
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
                      <input name="reviewer_notes" required value="${f(o.reviewer_notes||"")}" placeholder="Сверено по первоисточнику, одобрено к публикации." />
                    </div>
                    <div class="row">
                      <button type="submit" class="btn sm">✓ Подтвердить проверку (Verified)</button>
                      <button type="button" class="btn outline sm" data-set-draft="${f(o.id)}">Вернуть в Draft</button>
                    </div>
                  </form>
                </details>
              </article>
            `}).join("")}
      </div>
    `,e.querySelectorAll("[data-play-src]").forEach(o=>{o.addEventListener("click",()=>{P.speakArabic("","m",o.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.mirrorHusary||"",l=o.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${l}) в наш Supabase Storage…`,await i();try{const d=await Ts({quran_sources:[{source_id:c,ayah_code:l}]});this.flash=d.errors.length?`Ошибка загрузки: ${d.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${l}) сохранена в Supabase Storage!`}catch(d){this.flash=`Ошибка: ${d.message}`}await i()})}),e.querySelectorAll("[data-studio-src]").forEach(o=>{o.addEventListener("click",()=>{const c=n.find(l=>l.id===o.dataset.studioSrc);c&&Be.open({kind:"source",id:c.id,label:c.title,arText:c.ar_text,currentAudioUrl:c.audio_url,disableAiTts:c.source_type==="quran"},()=>i())})}),e.querySelectorAll("[data-verify-form]").forEach(o=>{o.addEventListener("submit",async c=>{c.preventDefault();const l=o.dataset.verifyForm||"",d=new FormData(o),{error:u}=await k.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:r,reviewed_at:new Date().toISOString(),reviewer_notes:String(d.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",l);this.flash=u?`Ошибка верификации: ${u.message}`:"✓ Источник верифицирован и разрешён к публикации!",i()})}),e.querySelectorAll("[data-set-draft]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.setDraft||"",{error:l}=await k.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",c);this.flash=l?`Ошибка: ${l.message}`:"Источник переведён в статус Draft.",i()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.currentTarget),d={source_type:String(c.get("source_type")||"quran"),title:String(c.get("title")||"").trim(),ar_text:String(c.get("ar_text")||"").trim(),ru_translation:String(c.get("ru_translation")||"").trim(),surah_number:c.get("surah_number")?Number(c.get("surah_number")):null,surah_name_ru:String(c.get("surah_name_ru")||"").trim()||null,ayah_from:c.get("ayah_from")?Number(c.get("ayah_from")):null,ayah_to:c.get("ayah_from")?Number(c.get("ayah_from")):null,collection_name:String(c.get("collection_name")||"").trim()||null,hadith_number:String(c.get("hadith_number")||"").trim()||null,authenticity_grade:String(c.get("authenticity_grade")||"")||null,bibliography_ref:String(c.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:u,error:p}=await k.from("islamic_sources").insert(d).select("id").single();if(p||!u){this.flash=`Ошибка сохранения источника: ${p?.message||""}`,i();return}const h=Number(c.get("lesson_id")||0);h>0&&await k.from("content_source_links").insert({source_id:u.id,lesson_id:h,target_type:"lesson",target_id:h}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",i()})}async renderTranslationsTab(e,t){const{languages:r,translations:i}=await Sl();e.innerHTML=`
      <div class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 8px">🌍 Поддерживаемые языки платформы (п. 10 ТЗ)</h3>
        <div class="row">
          ${r.map(n=>`
            <label class="seg-btn ${n.is_active?"active":""}" style="cursor:pointer">
              <input type="checkbox" data-toggle-lang="${f(n.code)}" ${n.is_active?"checked":""} style="margin-right:6px" />
              ${f(n.name)} (${f(n.code)})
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
              ${r.map(n=>`<option value="${f(n.code)}">${f(n.name)} (${f(n.code)})</option>`).join("")}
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
                  <span class="badge">${f(n.lang)}</span>
                  <span class="badge">${f(n.entity_type)} #${f(n.entity_id)} · ${f(n.field)}</span>
                  <div style="font-weight:700;margin-top:4px">${f(n.text)}</div>
                </div>
                <select
                  class="admin-select"
                  data-tr-entity="${f(n.entity_type)}"
                  data-tr-id="${f(n.entity_id)}"
                  data-tr-field="${f(n.field)}"
                  data-tr-lang="${f(n.lang)}"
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
    `,e.querySelectorAll("[data-toggle-lang]").forEach(n=>{n.addEventListener("change",async()=>{await k.from("languages").update({is_active:n.checked}).eq("code",n.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",t()})}),e.querySelectorAll("[data-tr-entity]").forEach(n=>{n.addEventListener("change",async()=>{await k.from("translations").update({status:n.value,updated_at:new Date().toISOString()}).eq("entity_type",n.dataset.trEntity||"").eq("entity_id",n.dataset.trId||"").eq("field",n.dataset.trField||"").eq("lang",n.dataset.trLang||""),this.flash="Статус перевода обновлён.",t()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async n=>{n.preventDefault();const a=new FormData(n.currentTarget),{error:o}=await k.from("translations").upsert({lang:String(a.get("lang")),entity_type:String(a.get("entity_type")),entity_id:String(a.get("entity_id")).trim(),field:String(a.get("field")).trim(),text:String(a.get("text")).trim(),status:String(a.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=o?`Ошибка: ${o.message}`:"✓ Перевод сохранён!",t()})}renderImportTab(e,t,r,i){const n=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),a=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
              ${t.map(p=>`<option value="${p.id}" ${p.id===this.selectedLessonId?"selected":""}>#${p.id} · ${f(p.title)}</option>`).join("")}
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

        <textarea id="imp-textarea" class="admin-textarea" rows="8" placeholder="Вставьте сюда JSON или CSV...">${f(this.importRawText)}</textarea>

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
                    <td class="ar" style="font-size:20px">${f(p.summaryAr)}</td>
                    <td>${f(p.summaryRu)}</td>
                    <td class="small" style="color:var(--danger)">${f(p.errors.join("; "))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `:""}
    `;const o=e.querySelector("#imp-lesson"),c=e.querySelector("#imp-kind"),l=e.querySelector("#imp-format"),d=e.querySelector("#imp-textarea");o?.addEventListener("change",()=>{this.selectedLessonId=Number(o.value)}),c?.addEventListener("change",()=>{this.importKind=c.value,this.dryRunReport=null,i()}),l?.addEventListener("change",()=>{this.importFormat=l.value,this.dryRunReport=null,i()}),d?.addEventListener("input",()=>{this.importRawText=d.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?a:n,this.dryRunReport=null,i()});const u=e.querySelector("#imp-file");u?.addEventListener("change",async()=>{const p=u.files?.[0];p&&(this.importFormat=p.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await p.text(),this.dryRunReport=null,i())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=Ol(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(p){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${p.message}`}i()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const p=await Cl(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${p}!`,this.dryRunReport=null,await r.onCurriculumChanged()}catch(p){this.flash=`Ошибка записи в БД: ${p.message}`}i()}})}async renderStatsTab(e,t,r){const{profiles:i,counts:n}=await xl();e.innerHTML=`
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
                <b>${f(a.full_name||"Без имени")}</b>
                <div class="small muted">ID: ${f(a.id.slice(0,8))}… · XP: ${a.xp} · Серия: ${a.streak} дн.</div>
              </div>
              <select class="admin-select" data-role-user="${f(a.id)}" style="width:auto" ${a.id===t?'disabled title="Нельзя снять роль администратора с самого себя"':""}>
                <option value="student" ${a.role==="student"?"selected":""}>Ученик (student)</option>
                <option value="teacher" ${a.role==="teacher"?"selected":""}>Преподаватель (teacher)</option>
                <option value="admin" ${a.role==="admin"?"selected":""}>Администратор (admin)</option>
              </select>
            </div>
          `).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-role-user]").forEach(a=>{a.addEventListener("change",async()=>{try{await El(a.dataset.roleUser||"",a.value),this.flash="Роль пользователя успешно обновлена."}catch(o){this.flash=`Ошибка изменения роли: ${o.message}`}r()})})}}const Nl=/[\u064B-\u065F\u0670\u0640]/g,Ml=/([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;function qi(s){return(s||"").replace(Nl,"")}function N(s,e="full"){return s?e==="plain"?qi(s):e==="endings"?s.replace(Ml,""):s:""}function Fe(s){return qi(s).replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g," ").replace(/\s+/g," ").trim()}function Ni(s){return String(s).replace(/\d/g,e=>"٠١٢٣٤٥٦٧٨٩"[Number(e)]||e)}const Ul=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],Dl=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function cs(s){const e=[...s];for(let t=e.length-1;t>0;t--){const r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}function it(s){return/[\u0600-\u06FF]/.test(s)}const Bl={ar2ru:"Словарь: арабский → русский",ru2ar:"Словарь: русский → арабский",listen_pick:"Аудирование",build_sentence:"Сборка предложения",fill_blank:"Восстановление пропуска",compose_sentence:"Составление фразы по ситуации",matching:"Установление соответствий",grammar_choice:"Грамматика",dialog_comprehension:"Понимание диалога",reading_comprehension:"Понимание текста",translate_sentence:"Перевод предложения",writing_prompt:"Письменная практика",letter_forms:"Формы букв",harakat_drill:"Огласовки (харакаты)",syllable_reading:"Чтение по слогам",dictation:"Аудиодиктант",pronunciation_repeat:"Произношение и речь"};class _t{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;tilesPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,t){const r=t.exercises;if(!r.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(r[0],t.finalCheckMode);const i=()=>{if(this.index>=r.length){this.renderSummary(e,r.length,t,()=>{this.mount(e,t)});return}const n=r[this.index],a=Math.round(this.index/r.length*100),o=t.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${o?"⭐ Проверка без подсказок":f(Bl[n.type]||n.type)}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} из ${r.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${a}%"></i></div>

          <h3 class="ex-prompt">${f(n.prompt_ru)}</h3>

          ${this.renderPromptStimulus(n,t)}
          ${this.renderInteractiveArea(n,t)}
          ${this.renderFeedbackAndActions(n,t,r.length)}
        </div>
      `,this.bindEvents(e,n,t,i)};i()}prepareQuestion(e,t){this.answered=null,this.lastExpected="",this.selectedOption=null,this.tilesPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const r=e.payload;if(e.type==="build_sentence"||e.type==="compose_sentence"){const i=r.target_tokens||[],n=r.distractors||[];this.tilesPool=cs([...i,...n])}else if(e.type==="dictation"){const i=r.tiles||[];this.tilesPool=t?[]:cs(i)}else if(e.type==="matching"){const i=r.pairs||[];this.matchRightPool=cs(i.map(n=>n.right))}if(e.type==="listen_pick"||e.type==="dictation"){const i=String(r.tts_text||e.prompt_ar||"");(i||e.audio_url)&&window.setTimeout(()=>{P.speakArabic(i,"m",e.audio_url)},220)}}renderPromptStimulus(e,t){const r=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const i=String(r.tts_text||e.prompt_ar||"");return`
        <div class="listen-box">
          <button type="button" class="btn gold" data-play-stimulus="${f(i)}">
            ${F} <span>Прослушать запись</span>
          </button>
        </div>
      `}if(e.type==="reading_comprehension"&&e.prompt_ar){const i=!t.finalCheckMode&&r.passage_ru?String(r.passage_ru):"";return`
        <div class="reading-passage">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="small muted" style="font-weight:700">Текст для чтения</span>
            ${e.audio_url?`<button type="button" class="btn outline sm" data-play-stimulus="${f(e.prompt_ar)}">${F} <span>Прослушать текст</span></button>`:""}
          </div>
          <div class="ar" style="font-size:24px">${f(N(e.prompt_ar,t.harakatMode))}</div>
          ${i?`<div class="small muted" style="margin-top:8px">${f(i)}</div>`:""}
        </div>
      `}if(e.prompt_ar){const i=!!e.audio_url||!e.prompt_ar.includes("___")&&!e.prompt_ar.includes("...");return`
        <div class="stimulus-ar">
          <span class="ar">${f(N(e.prompt_ar,t.harakatMode))}</span>
          ${i?`<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${f(e.prompt_ar)}">
                   ${F}
                 </button>`:""}
        </div>
      `}return""}renderInteractiveArea(e,t){const r=e.payload,i=this.answered!==null;if(Array.isArray(r.options)){const n=r.options,a=Number(r.correct??0);return`
        <div class="options-grid">
          ${n.map((o,c)=>{let l="opt-btn";this.selectedOption===c&&(l+=" selected"),i&&!t.finalCheckMode&&(c===a?l+=" correct":c===this.selectedOption&&(l+=" wrong"));const d=it(o)?`<span class="ar" style="font-size:22px">${f(N(o,t.harakatMode))}</span>`:f(o);return`<button type="button" class="${l}" data-opt="${c}" ${i?"disabled":""}>${d}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((n,a)=>`<button type="button" class="word-tile active" data-unpick="${a}" ${i?"disabled":""}>${f(N(this.tilesPool[n],t.harakatMode))}</button>`).join(""):'<span class="small muted" dir="ltr">Нажимайте на слова ниже в правильном порядке…</span>'}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((n,a)=>{const o=this.builtIndices.includes(a);return`<button type="button" class="word-tile ${o?"used":""}" data-pick-tile="${a}" ${o||i?"disabled":""}>${f(N(n,t.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const n=r.pairs||[],a=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${n.map((o,c)=>{const l=this.matchedPairs.has(c);return`
                  <button type="button" class="match-item ${this.matchLeftPick===c?"active":""} ${l?"matched":""}" data-match-left="${c}" ${i?"disabled":""}>
                    ${it(o.left)?`<span class="ar" style="font-size:21px">${f(o.left)}</span>`:f(o.left)}
                    ${l?`<span class="match-tag">#${c+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((o,c)=>{let l=null;for(const[d,u]of this.matchedPairs.entries())u===c&&(l=d+1);return`
                  <button type="button" class="match-item ${a.has(c)?"matched":""}" data-match-right="${c}" ${i?"disabled":""}>
                    ${l?`<span class="match-tag">#${l}</span>`:""}
                    ${it(o)?`<span class="ar" style="font-size:21px">${f(o)}</span>`:f(o)}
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
          >${f(this.textAnswer)}</textarea>

          ${e.type==="dictation"&&this.tilesPool.length?`<div class="small muted" style="margin-top:10px">Слоги для сборки слова:</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${this.tilesPool.map(a=>`<button type="button" class="word-tile" data-insert-syllable="${f(a)}" ${i?"disabled":""}><span class="ar">${f(a)}</span></button>`).join("")}
                 </div>`:""}

          ${n.length?`<div class="small muted" style="margin-top:10px">Опорные слова (нажмите для вставки):</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${n.map(a=>`<button type="button" class="word-tile" data-insert-word="${f(a.trim())}" ${i?"disabled":""}><span class="ar">${f(a.trim())}</span></button>`).join("")}
                 </div>`:""}

          <details id="ar-kbd-details" style="margin-top:10px" ${this.keyboardOpen?"open":""}>
            <summary class="small muted" style="cursor:pointer;user-select:none">Экранная арабская клавиатура</summary>
            <div class="ar-kbd" dir="rtl">
              ${Ul.map(a=>`<button type="button" class="kbd-key ar" data-kbd="${a}" ${i?"disabled":""}>${a}</button>`).join("")}
              ${Dl.map(a=>`<button type="button" class="kbd-key ar" title="${f(a.title)}" data-kbd="${a.char}" ${i?"disabled":""}>${a.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${i?"disabled":""}>Пробел</button>
              <button type="button" class="kbd-key" title="Удалить символ" data-kbd="BACK" ${i?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" title="Очистить поле" data-kbd="CLEAR" ${i?"disabled":""}>Очистить</button>
            </div>
          </details>
        </div>
      `}if(e.type==="pronunciation_repeat"){const n=String(r.target_ru||"");return`
        <div class="speak-box">
          ${n?`<p class="muted small" style="margin:0 0 12px">Транскрипция: <b>${f(n)}</b></p>`:""}
          <div class="row" style="justify-content:center">
            <button type="button" class="btn outline" id="rec-toggle">🎙 Записать свой голос</button>
          </div>
          ${this.recordedAudioUrl?`<div style="margin-top:12px"><audio controls src="${f(this.recordedAudioUrl)}" style="width:100%;max-width:340px"></audio></div>`:'<p class="small muted" style="margin:10px 0 0">Послушайте образец, повторите вслух 2–3 раза и нажмите «Проверить».</p>'}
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
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">Правильный ответ: <b class="${it(this.lastExpected)?"ar":""}">${f(this.lastExpected)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${f(e.explanation)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${this.index+1<r?"Дальше →":"Показать итог"}
        </button>
      </div>
    `}canSubmitCurrent(e){const t=e.payload;if(Array.isArray(t.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const r=t.pairs||[];return this.matchedPairs.size===r.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const t=e.payload;let r=!1,i="",n="";if(Array.isArray(t.options)){const a=t.options,o=Number(t.correct??0);i=this.selectedOption!==null?a[this.selectedOption]:"—",n=a[o]??"",r=this.selectedOption===o}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const a=(t.target_tokens||[]).join(" ");i=this.builtIndices.map(o=>this.tilesPool[o]).join(" "),n=a,r=Fe(i)===Fe(a)}else if(e.type==="matching"){const a=t.pairs||[];r=a.every((o,c)=>{const l=this.matchedPairs.get(c);return l!==void 0&&this.matchRightPool[l]===o.right}),i=r?"Все пары верны":"Допущена ошибка в сопоставлении пар",n=a.map(o=>`${o.left} → ${o.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const a=t.accepted||[];i=this.textAnswer.trim(),n=a[0]||"";const o=Fe(i);r=a.some(c=>Fe(c)===o)}else if(e.type==="writing_prompt"){const a=Number(t.min_words||2),o=t.required_any||[];i=this.textAnswer.trim(),n=String(t.sample_answer||"");const c=Fe(i),l=c.split(" ").filter(Boolean).length,d=o.length===0||o.some(u=>c.includes(Fe(u)));r=l>=a&&d}else e.type==="pronunciation_repeat"&&(r=!0);this.answered=r,this.lastExpected=n,r?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:i,expected:n,explanation:e.explanation})}bindEvents(e,t,r,i){e.querySelectorAll("[data-play-stimulus]").forEach(l=>{l.addEventListener("click",()=>{P.speakArabic(l.dataset.playStimulus||"","m",t.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(l=>{l.addEventListener("click",()=>{this.selectedOption=Number(l.dataset.opt),i()})}),e.querySelectorAll("[data-pick-tile]").forEach(l=>{l.addEventListener("click",()=>{this.builtIndices.push(Number(l.dataset.pickTile)),i()})}),e.querySelectorAll("[data-unpick]").forEach(l=>{l.addEventListener("click",()=>{this.builtIndices.splice(Number(l.dataset.unpick),1),i()})}),e.querySelectorAll("[data-match-left]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.matchLeft);this.matchedPairs.has(d)?this.matchedPairs.delete(d):this.matchLeftPick=d,i()})}),e.querySelectorAll("[data-match-right]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.matchRight);if(this.matchLeftPick!==null){for(const[u,p]of this.matchedPairs.entries())p===d&&this.matchedPairs.delete(u);this.matchedPairs.set(this.matchLeftPick,d),this.matchLeftPick=null,i()}})});const n=e.querySelector("#ar-input"),a=e.querySelector("#ar-kbd-details");a&&a.addEventListener("toggle",()=>{this.keyboardOpen=a.open});const o=(l,d)=>{if(this.textAnswer=l,n){n.value=l;const p=d??l.length;n.focus();try{n.setSelectionRange(p,p)}catch{}}const u=e.querySelector("#ex-submit");u&&(u.disabled=!this.canSubmitCurrent(t))};n&&n.addEventListener("input",()=>{this.textAnswer=n.value;const l=e.querySelector("#ex-submit");l&&(l.disabled=!this.canSubmitCurrent(t))}),e.querySelectorAll("[data-insert-word]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=(l.dataset.insertWord||"").trim();if(!d)return;const u=n?n.value:this.textAnswer,p=n?n.selectionStart??u.length:u.length,h=n?n.selectionEnd??u.length:u.length,m=u.slice(0,p),v=u.slice(h),g=m.length>0&&!/\s$/.test(m),w=v.length===0||!/^\s/.test(v),b=`${g?" ":""}${d}${w?" ":""}`,_=m+b+v;o(_,m.length+b.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=l.dataset.insertSyllable||"";if(!d)return;const u=n?n.value:this.textAnswer,p=n?n.selectionStart??u.length:u.length,h=n?n.selectionEnd??u.length:u.length,m=u.slice(0,p),v=u.slice(h),g=m+d+v;o(g,m.length+d.length)})}),e.querySelectorAll("[data-kbd]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=l.dataset.kbd||"",u=n?n.value:this.textAnswer,p=n?n.selectionStart??u.length:u.length,h=n?n.selectionEnd??u.length:u.length;if(d==="CLEAR"){o("",0);return}if(d==="BACK"){if(p!==h){const w=u.slice(0,p)+u.slice(h);o(w,p)}else if(p>0){const w=Array.from(u.slice(0,p));w.pop();const b=w.join("");o(b+u.slice(h),b.length)}return}const m=u.slice(0,p),v=u.slice(h),g=m+d+v;o(g,m.length+d.length)})});const c=e.querySelector("#rec-toggle");c&&c.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{const l=await navigator.mediaDevices.getUserMedia({audio:!0}),d=new MediaRecorder(l),u=[];d.ondataavailable=p=>u.push(p.data),d.onstop=()=>{l.getTracks().forEach(h=>h.stop());const p=new Blob(u,{type:d.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(p),i()},this.mediaRecorder=d,d.start(),c.textContent="■ Остановить запись"}catch{c.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(t),r.finalCheckMode&&(this.index++,this.index<r.exercises.length&&this.prepareQuestion(r.exercises[this.index],!0)),i()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<r.exercises.length&&this.prepareQuestion(r.exercises[this.index],r.finalCheckMode),i()})}renderSummary(e,t,r,i){const n=t>0?Math.round(this.correctCount/t*100):100,a=n>=90;r.onComplete&&r.onComplete(n,this.mistakes),e.innerHTML=`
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
              <div style="font-weight:700;margin-bottom:6px">${f(o.prompt)}</div>
              <div class="small muted">Ваш ответ: <span style="color:var(--danger)">${f(o.yours)}</span></div>
              <div class="small">Правильно: <b class="${it(o.expected)?"ar":""}">${f(o.expected)}</b></div>
              ${o.explanation?`<div class="small muted" style="margin-top:6px">${f(o.explanation)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",i)}}function Mr(s){return s==="placement"?"Вступительный тест":s==="chapter"?"Экзамен после главы":s==="module"?"Экзамен после модуля":s==="level"?"Итоговый экзамен уровня":"Авторский экзамен"}async function Ur(s){const[e,t,r]=await Promise.all([k.from("exams").select("*").order("created_at",{ascending:!0}),k.from("levels").select("*").order("number"),s?k.from("exam_attempts").select("*").eq("student_id",s).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(e.error)throw e.error;return{exams:e.data??[],attempts:r.data??[],levels:t.data??[]}}async function Fl(s){const{data:e,error:t}=await k.rpc("get_exam_questions",{p_exam_id:s});if(t)throw t;return e??[]}async function Dr(s){const{data:e,error:t}=await k.rpc("submit_exam_attempt",{p_exam_id:s.examId,p_score_pct:s.scorePct,p_answers:s.mistakes,p_breakdown:s.breakdown,p_recommended_level_num:s.recommendedLevelNumber??null});if(t)throw t;return e}async function Hl(s){const{error:e}=await k.rpc("apply_placement_level",{p_level_number:s});if(e)throw e}async function zl(s){const{error:e}=await k.from("exams").insert({scope:s.scope,title:s.title,level_id:s.level_id,module_id:s.module_id,chapter_id:s.chapter_id,config:{question_count:s.question_count},time_limit_min:s.time_limit_min,pass_pct:s.pass_pct,status:s.status,created_by:s.created_by,show_results:!0});if(e)throw e}function Wl(s,e){const t={t0:{label:"Уровень 0 · Письменность и чтение огласовок",correct:0,total:0},t1:{label:"Уровень 1 · Приветствие, именное предложение и род",correct:0,total:0},t2:{label:"Уровень 2 · Глагол настоящего времени, предлоги и идафа",correct:0,total:0},t35:{label:"Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста",correct:0,total:0}};let r=0,i=0,n=0,a=0,o=0,c=0,l=0,d=0;for(const h of s){const m=Number(h.payload?.placement_tier??0),v=!e.has(h.prompt_ru);m===0?(i++,v&&r++,t.t0.total++,v&&t.t0.correct++):m===1?(a++,v&&n++,t.t1.total++,v&&t.t1.correct++):m===2?(c++,v&&o++,t.t2.total++,v&&t.t2.correct++):(d++,v&&l++,t.t35.total++,v&&t.t35.correct++)}let u=0,p="Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.";return i>0&&r>=Math.ceil(i*.75)&&(u=1,p="Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I).",a>0&&n>=Math.ceil(a*.75)&&(u=2,p="Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).",c>0&&o>=Math.ceil(c*.66)&&(u=3,p="Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).",d>0&&l>=3&&(u=l===d?5:4,p=u===5?"Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).":"Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II).")))),{recommendedLevelNumber:u,tierScores:[t.t0,t.t1,t.t2,t.t35],summaryText:p}}class Vl{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,t){this.stopTimer(),e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка экзаменов и вступительного теста…</p></div>';try{let{exams:r,attempts:i,levels:n}=await Ur(t.studentId);const a=async()=>{await t.onProfileUpdated();const d=await Ur(t.studentId);r=d.exams,i=d.attempts,n=d.levels,l()},o=async d=>{e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подготовка экзаменационного билета…</p></div>';try{const u=await Fl(d.id);if(!u.length){this.flash="В этом экзамене пока нет опубликованных вопросов.",l();return}this.activeExam=d,this.activeQuestions=u,this.remainingSec=d.time_limit_min*60,c()}catch(u){this.flash=`Не удалось запустить экзамен: ${u.message}`,l()}},c=()=>{const d=this.activeExam;if(!d)return;this.stopTimer();const u=v=>{const g=Math.floor(Math.max(0,v)/60),w=Math.max(0,v)%60;return`${String(g).padStart(2,"0")}:${String(w).padStart(2,"0")}`};e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">← Выйти из экзамена</button>
            <div class="row" style="gap:10px">
              <span class="badge">${f(Mr(d.scope))}</span>
              ${d.scope!=="placement"?`<span class="badge warn">Проходной балл: ${d.pass_pct}%</span>`:'<span class="badge ok">Диагностика Уровней 0–5</span>'}
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${u(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${f(d.title)}</h2>
            <p class="small muted" style="margin:0">
              Во время экзамена подсказки и правильные ответы скрыты. Полный результат и подробный разбор ошибок откроются сразу после ответа на все вопросы (${this.activeQuestions.length}).
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),P.stop(),this.activeExam=null,l()});let p=!1;const h=async(v,g)=>{if(p)return;p=!0,this.stopTimer();const w=e.querySelector("#exam-runner-slot");if(!w)return;if(d.scope==="placement"){try{localStorage.setItem("ar_placement_done","1")}catch{}const L=new Set(g.map(I=>I.prompt)),x=Wl(this.activeQuestions,L),T=n.find(I=>I.number===x.recommendedLevelNumber);if(t.studentId)try{await Dr({examId:d.id,scorePct:v,mistakes:g.map(I=>({prompt:I.prompt,yours:I.yours,expected:I.expected})),breakdown:{tiers:x.tierScores},recommendedLevelNumber:x.recommendedLevelNumber}),await t.onProfileUpdated()}catch{}const R=document.createElement("div");R.className="card",R.style.marginBottom="16px",R.style.borderColor="var(--brand)",R.innerHTML=`
              <span class="badge ok">🎯 Результат вступительной диагностики</span>
              <h2 style="margin:8px 0 6px">
                Рекомендуемый старт: ${f(T?T.title:`Уровень ${x.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${f(x.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${x.tierScores.map(I=>{const B=I.total>0?Math.round(I.correct/I.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${f(I.label)}</span>
                          <b>${I.correct} из ${I.total} (${B}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${B}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${t.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ✓ Установить «${f(T?T.title:`Уровень ${x.recommendedLevelNumber}`)}» как мой текущий уровень
                       </button>`:`<button type="button" class="btn gold" id="exam-signin-apply">
                         Войти, чтобы сохранить рекомендованный уровень
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">К списку экзаменов</button>
              </div>
            `,w.prepend(R),R.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{await Hl(x.recommendedLevelNumber),this.activeExam=null,this.flash=`✓ Ваш текущий уровень обучения установлен: ${T?T.title:`Уровень ${x.recommendedLevelNumber}`}!`,await a()}),R.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,t.onRequireSignIn()}),R.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,a()});return}const b=v>=d.pass_pct;let _=null;if(t.studentId)try{_=await Dr({examId:d.id,scorePct:v,mistakes:g.map(L=>({prompt:L.prompt,yours:L.yours,expected:L.expected})),breakdown:{total:this.activeQuestions.length,mistakes:g.length}}),await t.onProfileUpdated()}catch{}const $=document.createElement("div");$.className="card",$.style.marginBottom="16px",$.style.borderColor=b?"var(--ok)":"var(--danger)",$.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${b?"ok":"danger-badge"}">
                ${b?`✓ Экзамен успешно сдан! (порог ${d.pass_pct}%)`:`✕ Экзамен пока не сдан (нужно от ${d.pass_pct}%)`}
              </span>
              ${_?`<span class="small muted">Попытка № ${_.attempt_no} сохранена</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${b?"Поздравляем! При первой успешной сдаче экзамена начисляется +40 очков опыта.":"Изучите разбор ошибок ниже, повторите материал урока и попробуйте пересдать экзамен."}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">← Вернуться к экзаменам</button>
          `,w.prepend($),$.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,a()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const v=e.querySelector("#exam-timer-badge");v&&(v.textContent=`⏱ ${u(this.remainingSec)}`,this.remainingSec<=60&&(v.classList.remove("ok"),v.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),h(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}]))},1e3);const m=e.querySelector("#exam-runner-slot");m&&new _t().mount(m,{exercises:this.activeQuestions,harakatMode:t.harakatMode,finalCheckMode:!0,onComplete:h})},l=()=>{const d=r.find(v=>v.scope==="placement"&&v.status==="published"),u=r.filter(v=>v.scope!=="placement"),p=this.scopeFilter==="all"?u:u.filter(v=>v.scope===this.scopeFilter),h=t.profile?.role==="admin"||t.profile?.role==="teacher",m=n.find(v=>v.id===t.profile?.current_level_id);e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${f(this.flash)}</b></div>`:""}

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
                  ${m?`<span class="badge" style="background:rgba(255,255,255,.18);color:#fff">
                           Ваш текущий уровень: ${f(m.title)}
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
                      ${n.map(v=>`<option value="${v.id}">${f(v.title)}</option>`).join("")}
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к главе (необязательно)</label>
                    <select name="chapter_id" class="admin-select">
                      <option value="">Все главы выбранного уровня</option>
                      ${(t.overview?.chapters??[]).map(v=>`<option value="${v.id}">${f(v.title)}</option>`).join("")}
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
            ${p.map(v=>{const g=i.filter($=>$.exam_id===v.id),w=g.reduce(($,L)=>Math.max($,L.score_pct??0),0),b=g.some($=>$.passed),_=v.config?.question_count??10;return`
                  <article class="card" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${f(Mr(v.scope))}</span>
                        ${b?`<span class="badge ok">✓ Сдан · ${w}%</span>`:g.length>0?`<span class="badge warn">Лучший: ${w}%</span>`:""}
                      </div>
                      <h3 style="margin:10px 0 6px">${f(v.title)}</h3>
                      <p class="small muted" style="margin:0 0 14px">
                        Случайная выборка до <b>${_}</b> заданий · Лимит <b>${v.time_limit_min} мин.</b> · Проходной балл <b>${v.pass_pct}%</b> (+40 очков).
                      </p>
                    </div>
                    <button type="button" class="btn ${b?"outline":""} sm" data-start-exam="${f(v.id)}">
                      ${g.length>0?"Пройти ещё раз →":"Начать экзамен →"}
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
                    ${i.map(v=>{const g=r.find(_=>_.id===v.exam_id),w=v.recommended_level_id?n.find(_=>_.id===v.recommended_level_id):void 0,b=v.finished_at?new Date(v.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${f(g?.title||"Экзамен")}</b></td>
                            <td>#${v.attempt_no}</td>
                            <td><b>${v.score_pct??0}%</b></td>
                            <td>
                              ${g?.scope==="placement"?`<span class="badge ok">Рекомендован: ${f(w?.code||"L0")}</span>`:v.passed?'<span class="badge ok">✓ Сдан</span>':'<span class="badge danger-badge">Не сдан</span>'}
                            </td>
                            <td class="small muted">${f(b)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:'<p class="small muted" style="margin:0">Войдите в аккаунт, чтобы сохранять историю попыток и получать очки за экзамены.</p>'}
          </section>
        `,e.querySelector("#btn-start-placement")?.addEventListener("click",()=>{d&&o(d)}),e.querySelectorAll("[data-ex-filter]").forEach(v=>{v.addEventListener("click",()=>{this.scopeFilter=v.dataset.exFilter||"all",l()})}),e.querySelectorAll("[data-start-exam]").forEach(v=>{v.addEventListener("click",()=>{const g=r.find(w=>w.id===v.dataset.startExam);g&&o(g)})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async v=>{v.preventDefault();const g=new FormData(v.currentTarget);try{const w=g.get("chapter_id")?Number(g.get("chapter_id")):null;let b=null;w&&t.overview&&(b=t.overview.chapters.find(_=>_.id===w)?.module_id??null),await zl({scope:String(g.get("scope")||"group_custom"),title:String(g.get("title")||"").trim(),level_id:g.get("level_id")?Number(g.get("level_id")):null,module_id:b,chapter_id:w,question_count:Number(g.get("question_count")||10),time_limit_min:Number(g.get("time_limit_min")||15),pass_pct:Number(g.get("pass_pct")||80),status:"published",created_by:t.studentId}),this.flash="✓ Новый экзамен создан и опубликован!",await a()}catch(w){this.flash=`Ошибка создания экзамена: ${w.message}`,l()}})};l()}catch(r){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки экзаменов: ${f(r.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const Br='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',Fr='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',Hr='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',zr='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',Wr='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',ss='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',Mi='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',Ui='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',Kl='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',Gl='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',Jl='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',Ql='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',Yl='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',ds=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],Vr={3:8,5:12,7:15,10:20},Mt=20,Qt={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function xe(s,e){const t=Math.abs(s)%10,r=Math.abs(s)%100;return t===1&&r!==11?e[0]:t>=2&&t<=4&&(r<10||r>=20)?e[1]:e[2]}function Xl(s){if(s<=0)return"0 дней";const e=Math.round(s/30);return s<60?`${s} ${xe(s,["день","дня","дней"])}`:e<24?`${e} мес.`:`${(e/12).toFixed(1).replace(".",",")} года`}function Ds(s="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:s})}catch{return new Date().toISOString().slice(0,10)}}const Di="arabic_room_fav_words_v1";function Bs(){try{const s=localStorage.getItem(Di);return s?new Set(JSON.parse(s)):new Set}catch{return new Set}}function Bi(s){try{localStorage.setItem(Di,JSON.stringify([...s]))}catch{}}async function Fi(s,e,t){const r=!t,i=Bs();return r?i.add(e):i.delete(e),Bi(i),s&&(r?await k.from("favorite_words").upsert({student_id:s,word_id:e}):await k.from("favorite_words").delete().eq("student_id",s).eq("word_id",e)),r}async function Kr(s,e="Europe/Moscow"){const t=Ds(e),[r,i,n]=await Promise.all([k.from("words").select("*").eq("status","published").order("id"),k.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),k.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number")]);if(r.error)throw r.error;const a=new Map((r.data??[]).map(b=>[b.id,b])),o=[],c=new Set,l=new Map;(n.data??[]).forEach((b,_)=>l.set(b.id,_));const d=[...i.data??[]].sort((b,_)=>(l.get(b.lesson_id)??9999)-(l.get(_.lesson_id)??9999)||b.sort-_.sort);for(const b of d){const _=a.get(b.word_id);_&&!c.has(_.id)&&(c.add(_.id),o.push(_))}for(const b of a.values())c.has(b.id)||(c.add(b.id),o.push(b));if(!s)return{words:o,progressMap:new Map,favorites:Bs(),todayStr:t,todayLog:null,todayTraining:null,history:[]};const[u,p,h,m,v]=await Promise.all([k.from("word_progress").select("*").eq("student_id",s),k.from("favorite_words").select("word_id").eq("student_id",s),k.from("daily_log").select("*").eq("student_id",s).eq("day",t).maybeSingle(),k.from("training_log").select("*").eq("student_id",s).eq("day",t).maybeSingle(),k.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",s).order("reviewed_at",{ascending:!1}).limit(40)]),g=new Map((u.data??[]).map(b=>[b.word_id,b])),w=new Set((p.data??[]).map(b=>b.word_id));return Bi(w),{words:o,progressMap:g,favorites:w,todayStr:t,todayLog:h.data??null,todayTraining:m.data??null,history:v.data??[]}}function Gr(s){return!!(s&&(s.stage>0||s.known))}function Yt(s){return!!(s&&(s.stage>=3||s.known))}function Zl(s){return!!(s&&s.stage>=3)}function As(s){return!!(s&&s.stage>0&&(s.mistakes>=2||s.lapses>=1))}function dt(s,e,t,r=999){return s.filter(i=>{const n=e.get(i.id);return!!(n&&n.stage>0&&n.next_review&&n.next_review<=t)}).sort((i,n)=>{const a=e.get(i.id),o=e.get(n.id),c=(a.next_review||"").localeCompare(o.next_review||"");return c!==0?c:(o.mistakes||0)-(a.mistakes||0)}).slice(0,r)}function Ut(s,e,t,r=[]){const i=new Set(r),n=new Set;for(const o of s)Gr(e.get(o.id))&&n.add(`${o.ar_plain}|${o.ru}`);const a=[];for(const o of s){if(a.length>=t)break;if(i.has(o.id)||Gr(e.get(o.id)))continue;const c=`${o.ar_plain}|${o.ru}`;n.has(c)||(n.add(c),a.push(o))}return a}function us(s,e){return Ut(s,e,99999).length}function Jr(s,e){return e>Mt?Math.max(3,Math.ceil(s/2)):s}function Rs(s,e){const t=[];return s.length>0&&t.push("intro","speak","practice"),e.length>0&&t.push("review"),s.length>0&&t.push("final"),t}function Qr(s){const{words:e,progressMap:t,todayStr:r,todayLog:i}=s,n=new Set(i?.review_ids??[]),a=[],o=new Set,c=d=>{a.length>=10||o.has(d.id)||(o.add(d.id),a.push(d))},l=!!i?.completed_at;for(const d of e){const u=t.get(d.id);if(!u||u.stage<=0||u.first_seen!==r)continue;const p=u.learned_at?Date.now()-Date.parse(u.learned_at):0;(l||p>=4*3600*1e3)&&c(d)}for(const d of dt(e,t,r,30))n.has(d.id)||c(d);for(const d of e)As(t.get(d.id))&&c(d);for(const d of e)s.favorites.has(d.id)&&(t.get(d.id)?.stage??0)>0&&c(d);return a}async function ec(s){const{error:e}=await k.rpc("set_daily_goal",{g:s});if(e)throw e}async function tc(s,e){const{data:t,error:r}=await k.rpc("start_day",{p_new:s,p_review:e});if(r)throw r;return t}async function sc(s){const{data:e,error:t}=await k.rpc("day_step",{p_step:s});if(t)throw t;return e}async function rc(s){const{error:e}=await k.rpc("mark_word_known",{p_word_id:s});if(e)throw e}async function hs(s){if(!s.length)return;const{error:e}=await k.rpc("record_words",{items:s});if(e)throw e}async function ic(s){const{data:e,error:t}=await k.rpc("complete_day",{p_accuracy:s});if(t)throw t;return e}async function nc(s,e){const{data:t,error:r}=await k.rpc("complete_training",{p_words:s,p_accuracy:e});if(r)throw r;return t}const Hi="ar_last_lesson_id",ac="ar_placement_done";function oc(s){try{localStorage.setItem(Hi,String(s))}catch{}}function lc(){try{const s=localStorage.getItem(Hi),e=s?Number(s):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function cc(s,e){const t=e.overview,r=t?.levels??[],i=t?.modules??[],n=t?.chapters??[],a=(t?.lessons??[]).filter(S=>S.status==="published"),o=e.profile,c=ts(),l=new Set,d=new Set;for(const[S,C]of Object.entries(c)){const q=Number(S);C.best_score>=70&&l.add(q),C.golden&&d.add(q)}let u=0,p=0,h=!1;if(e.userId){const S=Ds(o?.tz||"Europe/Moscow");try{const[C,q,_e,St]=await Promise.all([k.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),k.from("word_progress").select("stage, known").eq("student_id",e.userId),k.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),k.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",S).maybeSingle()]);for(const ie of C.data??[])(ie.best_score>=70||ie.completed_at)&&l.add(ie.lesson_id),ie.golden&&d.add(ie.lesson_id);u=(q.data??[]).filter(ie=>Yt(ie)).length,p=(_e.data??[]).filter(ie=>ie.passed&&ie.exams?.scope!=="placement").length,h=!!St.data?.completed_at}catch{}}const m=o?.current_level_id?r.find(S=>S.id===o.current_level_id):void 0,v=lc(),g=v?a.find(S=>S.id===v):void 0,w=(()=>{if(!g)return;const S=n.find(q=>q.id===g.chapter_id),C=S?i.find(q=>q.id===S.module_id):void 0;return C?r.find(q=>q.id===C.level_id):void 0})(),b=r.find(S=>S.number===1&&i.some(C=>C.level_id===S.id)),_=r.find(S=>i.some(C=>C.level_id===S.id)),$=m??w??b??_??r[0]??null,L=$?i.filter(S=>S.level_id===$.id):[],x=L.flatMap(S=>n.filter(C=>C.module_id===S.id).flatMap(C=>a.filter(q=>q.chapter_id===C.id))),T=x.filter(S=>l.has(S.id)).length,R=Math.max(1,x.length),I=x.length>0?Math.min(100,Math.round(T/R*100)):0;let B;if(g&&!l.has(g.id))B=g;else if(g&&l.has(g.id)){const S=x.findIndex(C=>C.id===g.id);S>=0&&(B=x.slice(S+1).find(C=>!l.has(C.id))||x.find(C=>!l.has(C.id)))}if(!B){let S=-1;x.forEach((C,q)=>{l.has(C.id)&&(S=q)}),S>=0&&S+1<x.length?B=x[S+1]:B=x.find(C=>!l.has(C.id))||a.find(C=>!l.has(C.id))||g||x[0]||a[0]}const ye=(()=>{const S=x.length>0?x:a,C=S.filter(q=>!l.has(q.id));return(C.length>0?C:S).slice(0,3)})(),we=(()=>{try{return localStorage.getItem(ac)==="1"}catch{return!1}})(),fe=!o?.placement_completed_at&&!we;let te="Следующий шаг",se=B?B.title:"Выберите модуль для старта",re="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",me="Продолжить урок →",Ce=()=>{B?e.onOpenLesson(B):e.onOpenStudyAll()};fe&&l.size===0?(te="Старт обучения",se="Определите свой точный уровень за 5 минут",re="Вступительная диагностика проверит чтение и базовую грамматику, чтобы начать с подходящего уровня.",me="Пройти тест уровня →",Ce=e.onOpenPlacement):e.userId&&!h?(te="Ежедневный ритм",se=o?.daily_goal?`Норма дня: ${o.daily_goal} новых слов и повторение`:"Настройте ежедневную норму слов",re="Регулярное интервальное повторение удерживает арабскую лексику и корни в активной памяти.",me="Выполнить норму →",Ce=e.onOpenDailyNorm):x.length>0&&T>=x.length&&(te="Аттестация уровня",se="Все уроки текущего уровня пройдены",re="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",me="Открыть экзамены →",Ce=e.onOpenExams);const Ie=[{label:"Пройдено уроков",value:`${l.size} ${d.size>0?`(золотых: ${d.size})`:""}`.trim(),accent:l.size>0},{label:"Слова и экзамены",value:`${u} слов · ${p} экз.`,accent:u>0||p>0},{label:"Серия и опыт",value:`${o?.streak??0} дн. · ${o?.xp??0} XP`,accent:(o?.streak??0)>0||(o?.xp??0)>0}],Pe=o?.role==="teacher"||o?.role==="admin",je=o?.role==="admin";s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${f(e.flash)}</div>`:""}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">Arabic Room · Образовательная программа</span>
          ${$?`<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   Текущий уровень: ${f($.code)} · ${f($.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}
                 </span>`:""}
        </div>
        <h1>Системный путь от первой буквы до первоисточников</h1>
        <p class="hero-sub">
          Последовательное освоение арабского языка: живые диалоги, связные книжные тексты, грамматика, интервальное повторение слов и проверенные исламские источники.
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>Прогресс текущего уровня (${f($?.code||"L1")})</span>
            <b>${T} из ${x.length} уроков · ${I}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${I}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${B?`<button type="button" class="btn gold" id="home-btn-continue" title="${f(B.title)}">
                   Продолжить обучение
                 </button>`:'<button type="button" class="btn gold" id="home-btn-study">Перейти к обучению</button>'}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">Норма дня</button>
          ${fe?'<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">Определить уровень</button>':""}
        </div>
        ${B?`<div class="small" style="margin-top:10px;opacity:0.88">
                 Текущий урок: <b>${f(B.title)}</b>
               </div>`:""}
      </div>
      <div class="hero-ar ar">${N("بِسْمِ اللَّهِ نَبْدَأُ طَريقَ العَرَبِيَّةِ")}</div>
    </section>

    <!-- Оперативная панель ученика: Норма дня · Рекомендация · Достижения · Эфир -->
    <div class="home-widgets-grid">
      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge ${h?"ok":""}">${h?"Норма дня выполнена":"Норма дня"}</span>
          <span class="small muted">${o?.daily_goal?`${o.daily_goal} сл./день`:"Темп не выбран"}</span>
        </div>
        <h3 style="margin:10px 0 4px">${h?"Отличная регулярность!":"Слова дня и повторение"}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${h?"Сегодняшний план закрыт. Можете пройти дополнительную тренировку дня или повторить сложные слова.":"Закрепите новые арабские слова и повторите карточки по расписанию интервальной памяти."}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-norm">Открыть практику слов →</button>
      </article>

      <article class="card home-widget-card home-widget-accent">
        <span class="badge ok">${f(te)}</span>
        <h3 style="margin:10px 0 4px">${f(se)}</h3>
        <p class="small muted" style="margin:0 0 12px">${f(re)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${f(me)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">Последние достижения</span>
        <div class="home-ach-list">
          ${Ie.map(S=>`
            <div class="home-ach-row">
              <span class="small muted">${f(S.label)}</span>
              <b class="small ${S.accent?"text-brand":""}">${f(S.value)}</b>
            </div>
          `).join("")}
        </div>
      </article>

      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge">${ss} <span>Прямой эфир</span></span>
          <span class="small muted">${Pe?"Видеокласс устаза":"Онлайн-уроки"}</span>
        </div>
        <h3 style="margin:10px 0 4px">${Pe?"Проведение эфира":"Эфир и живые занятия"}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${Pe?"Запустите онлайн-трансляцию урока и управляйте доступом учебных групп.":"Подключайтесь к живым онлайн-урокам и аудиоэфирам вашего преподавателя."}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-live">Перейти в Эфир →</button>
      </article>
    </div>

    ${Pe?`
      <section class="card home-staff-bar">
        <div class="row" style="justify-content:space-between;width:100%">
          <div>
            <b>Рабочие инструменты ${je?"администратора и преподавателя":"преподавателя"}</b>
            <div class="small muted">Быстрый доступ к управлению группами, проверке заданий${je?", редактору курсов и Аудиостудии":""}.</div>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="home-open-teacher">Кабинет преподавателя</button>
            ${je?'<button type="button" class="btn sm" id="home-open-admin">Администрирование</button>':""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Текущий уровень обучения и список модулей (п. 6 ТЗ) -->
    ${$?`
      <div class="home-section-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ok">${f($.code)}${$.cefr_hint?` · ${f($.cefr_hint)}`:""}</span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${Ni($.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${f($.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">Все уровни →</button>
      </div>

      <div class="modules-grid">
        ${L.map(S=>{const C=n.filter(qe=>qe.module_id===S.id),q=C.flatMap(qe=>a.filter(Hs=>Hs.chapter_id===qe.id)),_e=q.filter(qe=>l.has(qe.id)).length,St=q.length>0?Math.round(_e/q.length*100):0;return`
              <button type="button" class="card module-card" data-home-module="${S.id}">
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${C.length} гл. · ${q.length} ур.</span>
                  <span class="badge ${_e>0?"ok":""}">${St}%</span>
                </div>
                <div class="module-card-title">${f(S.title)}</div>
                ${S.title_ar?`<div class="ar module-card-ar">${f(S.title_ar)}</div>`:""}
                ${S.description?`<p class="small muted module-card-desc">${f(S.description)}</p>`:""}
                <div class="module-card-footer">
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${St}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">Пройдено: <b>${_e}</b> из ${q.length}</span>
                    <span class="module-card-cta">Открыть модуль →</span>
                  </div>
                </div>
              </button>
            `}).join("")}
      </div>
    `:""}

    <!-- Следующие доступные уроки (п. 6 ТЗ) -->
    ${ye.length>0?`
      <div class="home-section-head" style="margin-top:24px">
        <div>
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">Следующие доступные уроки</h2>
          <p class="small muted" style="margin:2px 0 0">Продолжите с ближайшего урока вашей текущей программы</p>
        </div>
      </div>
      <div class="list-stack">
        ${ye.map(S=>{const C=S.lesson_type==="alphabet"?"Письменность":S.lesson_type==="reading"?"Текст для чтения":"Диалог и практика";return`
              <button type="button" class="lesson-row-btn" data-home-lesson="${S.id}">
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${C}</span>
                    <span class="small muted">~${S.estimated_min} мин</span>
                    ${l.has(S.id)?'<span class="badge ok">Пройден</span>':""}
                  </div>
                  <div class="lesson-row-title">${f(S.title)}</div>
                  ${S.title_ar?`<div class="ar small muted lesson-row-ar">${f(S.title_ar)}</div>`:""}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">→</span>
              </button>
            `}).join("")}
      </div>
    `:""}
  `,s.querySelector("#home-btn-continue")?.addEventListener("click",()=>{B&&e.onOpenLesson(B)}),s.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),s.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),s.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),s.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),s.querySelector("#widget-rec-action")?.addEventListener("click",Ce),s.querySelector("#widget-open-live")?.addEventListener("click",e.onOpenLive),s.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),s.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),s.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),s.querySelectorAll("[data-home-module]").forEach(S=>{S.addEventListener("click",()=>{const C=Number(S.dataset.homeModule);$&&C&&e.onOpenModuleInStudy($.id,C)})}),s.querySelectorAll("[data-home-lesson]").forEach(S=>{S.addEventListener("click",()=>{const C=Number(S.dataset.homeLesson),q=a.find(_e=>_e.id===C);q&&e.onOpenLesson(q)})})}const ht="https://live.darulmaarif.ru";async function dc(){const{data:s}=await k.from("app_settings").select("value").eq("key","live_server_url").maybeSingle(),e=s?.value?.trim();return e?e.replace(/\/+$/,""):ht}async function uc(s){const{data:e,error:t}=await k.rpc("set_live_server_url",{p_url:s});if(t)throw t;return String(e||ht)}async function hc(){const{data:s,error:e}=await k.rpc("live_whoami");if(e)throw e;return s??null}async function Yr(){const{data:s,error:e}=await k.rpc("live_audience_get");if(e)throw e;const t=s??{};return{male:t.male??{mode:"all",students:[]},female:t.female??{mode:"all",students:[]}}}async function pc(s,e,t){const{error:r}=await k.rpc("live_audience_set",{p_section:s,p_mode:e,p_ids:e==="selected"?t:[]});if(r)throw r}async function fc(s){const{data:e,error:t}=await k.rpc("live_notify",{p_title:s.title,p_body:s.body,p_section:s.section});if(t)throw t;return(Array.isArray(e)?e:[]).reduce((i,n)=>i+Number(n.count??0),0)}function mc(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class vc{liveFrame=null;liveOrigin=ht;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,t=!1){if(!(e===this.keepAwakeActive&&!t)){this.keepAwakeActive=e;try{const r=window.Capacitor?.Plugins?.KeepAwake;r&&(e?await r.keepAwake():await r.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const r=this.wakeLock;this.wakeLock=null,await r.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await k.auth.getSession(),t=e.session?.access_token;t&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:t},this.liveOrigin)}catch{}}async mount(e,t){if(this.unmount(),!t.userId||!t.profile){e.innerHTML=`
        <section class="card" style="max-width:580px;margin:0 auto;text-align:center">
          <div style="font-size:38px;margin-bottom:6px">📹</div>
          <h2 style="margin:0 0 8px">Онлайн-уроки и Видеокласс</h2>
          <p class="small muted" style="margin:0 0 16px">
            Войдите в свой аккаунт Arabic Room, чтобы подключаться к живым онлайн-урокам с преподавателем.
          </p>
          <button type="button" class="btn" id="live-signin-btn">Войти в аккаунт</button>
        </section>
      `,e.querySelector("#live-signin-btn")?.addEventListener("click",t.onRequireSignIn);return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const r=t.profile.role==="admin",i=r||t.profile.role==="teacher";let n=ht,a=null;try{[n,a]=await Promise.all([dc(),hc()])}catch(h){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Не удалось загрузить данные Видеокласса</h3>
          <p class="small muted" style="margin:0">${f(h.message)}</p>
        </div>
      `;return}if(!i){const h=a?.classes??[];if(h.length===0){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">👨‍🏫</div>
            <h2 style="margin:0 0 8px">Прямой эфир доступен участникам учебных групп</h2>
            <p class="small muted" style="margin:0 0 16px">
              Чтобы заходить на живые онлайн-трансляции уроков, введите 6-значный код приглашения вашей мужской или женской группы в Личном кабинете.
            </p>
            <button type="button" class="btn gold" id="live-join-grp-btn">Ввести код группы в Личном кабинете →</button>
          </section>
        `,e.querySelector("#live-join-grp-btn")?.addEventListener("click",t.onOpenJoinGroup);return}if(!h.some(v=>v.live)){e.innerHTML=`
          <section class="card" style="max-width:620px;margin:0 auto;text-align:center">
            <div style="font-size:38px;margin-bottom:6px">🔒</div>
            <h2 style="margin:0 0 8px">Эфир сейчас закрыт или идёт для отдельной подгруппы</h2>
            <p class="small muted" style="margin:0">
              Преподаватель включил выборочный доступ к текущему эфиру. Когда начнётся урок для вашей группы, вам придёт уведомление в колокольчик 🔔.
            </p>
          </section>
        `;return}}try{this.liveOrigin=new URL(n).origin}catch{this.liveOrigin=ht}const o=mc()?"camera; microphone; autoplay; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
      ${this.flash?`<div class="card" style="margin-bottom:12px;border-color:var(--brand);background:var(--brand-soft)"><b>${f(this.flash)}</b></div>`:""}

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
            <a href="${f(n)}/" target="_blank" rel="noopener" class="btn outline sm">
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
              🌐 Настройка адреса видеосервера (текущий: ${f(n)})
            </summary>
            <form id="form-live-url" class="row" style="margin-top:8px">
              <input
                name="url"
                value="${f(n)}"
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
    `;const c=e.querySelector("#live-iframe-host");if(c){const h=document.createElement("iframe");h.title=i?"Видеокласс":"Прямой эфир",h.allow=o,h.src=`${n}/`,c.appendChild(h),this.liveFrame=h,h.addEventListener("load",()=>{this.sendVkAuthToken()})}this.boundOnMessage=h=>{if(h.origin!==this.liveOrigin||!this.liveFrame||h.source!==this.liveFrame.contentWindow||!h.data)return;const m=h.data.type;m==="vk-ready"?this.sendVkAuthToken():m==="vk-need-auth"&&k.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken())},window.addEventListener("message",this.boundOnMessage);const{data:l}=k.auth.onAuthStateChange(h=>{(h==="TOKEN_REFRESHED"||h==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>l.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",t.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${n}/`)});const d=e.querySelector("#live-stage-wrap"),u=e.querySelector("#live-exit-fs"),p=h=>{this.fullscreenMode=h,d?.classList.toggle("fullscreen",h),document.body.classList.toggle("live-fullscreen-on",h),u&&(u.hidden=!h)};e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{p(!this.fullscreenMode)}),u?.addEventListener("click",()=>p(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async h=>{h.preventDefault();const m=new FormData(h.target),v=String(m.get("url")||"").trim();if(v)try{const g=await uc(v);this.flash=`✓ Адрес видеосервера обновлён: ${g}`,await this.mount(e,t)}catch(g){this.flash=`Ошибка сохранения адреса: ${g.message}`,await this.mount(e,t)}})}}const Xr=[{key:"listening",icon:Kl,title:"Аудирование",desc:"Восприятие живой арабской речи, диалогов, связных текстов и аудиодиктантов на слух."},{key:"speaking",icon:Gl,title:"Говорение",desc:"Произношение звуков (махрадж), повторение за диктором и построение фраз по ситуации."},{key:"reading",icon:Jl,title:"Чтение",desc:"От букв, соединений и огласовок — к осмысленному пониманию диалогов и книжных текстов."},{key:"writing",icon:Ql,title:"Письмо",desc:"Сборка предложений, перевод на арабский язык и самостоятельная письменная практика."},{key:"grammar_vocab",icon:Yl,title:"Грамматика и словарь",desc:"Закрепление лексики, арабских корней, падежей, идафы и грамматических моделей."}];function gc(s,e){if(e.subTab==="skills"&&e.activeSkill){const r=Xr.find(n=>n.key===e.activeSkill);s.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">← Все направления практики</button>
        <span class="badge ok">${f(r?.title||"")}</span>
      </div>
      <div id="practice-skill-runner"></div>
    `,s.querySelector("#practice-skill-back")?.addEventListener("click",e.onClearActiveSkill);const i=s.querySelector("#practice-skill-runner");i&&new _t().mount(i,{exercises:e.skillExercises,harakatMode:e.harakatMode,finalCheckMode:!1});return}s.innerHTML=`
    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">Практика и повторение</h1>
        <p class="small muted" style="margin:0">Ежедневная норма слов, интервальное повторение изученного и целевые тренировки по 5 навыкам.</p>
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
  `,s.querySelectorAll("[data-practice-sub]").forEach(r=>{r.addEventListener("click",()=>{const i=r.dataset.practiceSub||"words";e.onChangeSubTab(i)})});const t=s.querySelector("#practice-sub-slot");if(t){if(e.subTab==="words"){e.wordsSrsView.mount(t,{studentId:e.studentId,profile:e.profile,harakatMode:e.harakatMode,onRequireSignIn:e.onRequireSignIn,onProfileUpdated:e.onProfileUpdated});return}t.innerHTML=`
    <div class="grid" style="margin-top:0">
      ${Xr.map(r=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${r.icon}</div>
          <h3>${f(r.title)}</h3>
          <p class="small muted" style="margin:6px 0 14px">${f(r.desc)}</p>
          <button type="button" class="btn outline sm" data-start-skill="${r.key}">Начать упражнения →</button>
        </article>
      `).join("")}
    </div>
  `,t.querySelectorAll("[data-start-skill]").forEach(r=>{r.addEventListener("click",()=>{e.onStartSkill(r.dataset.startSkill)})})}}const Fs='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',ps=[{id:"indigo",label:"Индиго",c1:"#3530b8",c2:"#ebb63f"},{id:"emerald",label:"Изумруд",c1:"#0f7a5e",c2:"#e8b84a"},{id:"sand",label:"Песок",c1:"#a8461f",c2:"#f2c14e"},{id:"sea",label:"Синева",c1:"#1868b7",c2:"#ffbf2e"},{id:"garnet",label:"Гранат",c1:"#962b50",c2:"#f0b84a"},{id:"night",label:"Ночь и золото",c1:"#1f2433",c2:"#e3b94a"}],fs=[{id:"auto",label:"Как в системе"},{id:"light",label:"Светлая"},{id:"dark",label:"Тёмная"}],Ct=[{id:"manrope",title:"Обычный",sub:"Manrope · по умолчанию",cssFont:"'Manrope', system-ui, sans-serif"},{id:"literata",title:"Книжный",sub:"Literata",cssFont:"'Literata', Georgia, serif"},{id:"ptserif",title:"Академический",sub:"PT Serif",cssFont:"'PT Serif', Georgia, serif"},{id:"golos",title:"Спокойный",sub:"Golos Text",cssFont:"'Golos Text', system-ui, sans-serif"}],It=[{id:"amiri",label:"Amiri",cssFont:"'Amiri', 'Noto Naskh Arabic', serif"},{id:"scheherazade",label:"Scheherazade",cssFont:"'Scheherazade New', 'Amiri', serif"},{id:"notonaskh",label:"Noto Naskh",cssFont:"'Noto Naskh Arabic', 'Amiri', serif"}],Zr=[{id:"normal",label:"Обычный"},{id:"large",label:"Крупнее"},{id:"xlarge",label:"Большой"}],ei="arabic_room_prefs_v1";class bc{prefs=this.loadLocal();mediaWatcherBound=!1;loadLocal(){const t={lang:"ru",color:"emerald",mode:localStorage.getItem("ar_theme")==="light"?"light":"dark",uiFont:"manrope",arFont:"notonaskh",textScale:"normal",notificationsOn:!1};try{const r=localStorage.getItem(ei);if(!r)return t;const i=JSON.parse(r);return{lang:lt.some(n=>n.code===i.lang)?i.lang:t.lang,color:ps.some(n=>n.id===i.color)?i.color:t.color,mode:fs.some(n=>n.id===i.mode)?i.mode:t.mode,uiFont:Ct.some(n=>n.id===i.uiFont)?i.uiFont:t.uiFont,arFont:It.some(n=>n.id===i.arFont)?i.arFont:t.arFont,textScale:Zr.some(n=>n.id===i.textScale)?i.textScale:t.textScale,notificationsOn:!!i.notificationsOn}}catch{return t}}saveLocal(){try{localStorage.setItem(ei,JSON.stringify(this.prefs))}catch{}}init(){this.applyToDocument(),!this.mediaWatcherBound&&typeof window.matchMedia=="function"&&(this.mediaWatcherBound=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>this.applyToDocument()))}syncFromProfile(e){if(!e)return;let t=!1;e.lang&&lt.some(r=>r.code===e.lang)&&e.lang!==this.prefs.lang&&(this.prefs.lang=e.lang,t=!0),e.theme&&ps.some(r=>r.id===e.theme)&&e.theme!==this.prefs.color&&(this.prefs.color=e.theme,t=!0),e.theme_mode&&fs.some(r=>r.id===e.theme_mode)&&e.theme_mode!==this.prefs.mode&&(this.prefs.mode=e.theme_mode,t=!0),t&&(this.saveLocal(),this.applyToDocument())}applyToDocument(){const e=document.documentElement,t=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches,r=this.prefs.mode==="dark"||this.prefs.mode==="auto"&&t;e.lang=this.prefs.lang,e.setAttribute("data-palette",this.prefs.color),r?e.setAttribute("data-theme","dark"):e.removeAttribute("data-theme");const i=document.querySelector('meta[name="theme-color"]');i&&(i.content=r?"#0c1413":"#0f6e56");const n=Ct.find(c=>c.id===this.prefs.uiFont)?.cssFont||Ct[0].cssFont,a=It.find(c=>c.id===this.prefs.arFont)?.cssFont||It[2].cssFont,o=this.prefs.textScale==="xlarge"?"1.24":this.prefs.textScale==="large"?"1.12":"1";e.style.setProperty("--font-lesson",n),e.style.setProperty("--font-ar",a),e.style.setProperty("--lesson-scale",o),requestAnimationFrame(()=>{if(!document.body)return;const c=getComputedStyle(document.body).backgroundColor,l=document.querySelector('meta[name="theme-color"]');l&&c&&(l.content=c)})}async persistThemeToProfile(e){e&&await k.from("profiles").update({lang:this.prefs.lang,theme:this.prefs.color,theme_mode:this.prefs.mode}).eq("id",e)}async openModal(e){this.closeModal();let t=e.profile?.study_mode==="group"?"Учебная группа":"Самостоятельно";if(e.userId){const{data:l}=await k.from("group_members").select("groups(name)").eq("student_id",e.userId).limit(1),d=l?.[0]?.groups?.name;d?t=d:e.profile?.role==="admin"?t="Администратор":e.profile?.role==="teacher"&&(t="Преподаватель")}const r=document.createElement("div");r.className="settings-backdrop",r.id="arabic-room-settings-overlay";let i=e.profile?.full_name||"",n="";const a=()=>"Notification"in window?Notification.permission==="denied"?"Заблокированы в настройках браузера":Notification.permission==="granted"&&this.prefs.notificationsOn?"Включены на этом устройстве":"Выключены на этом устройстве":"Не поддерживаются в этом браузере",o=()=>{const l="Notification"in window&&Notification.permission==="granted"&&this.prefs.notificationsOn;r.innerHTML=`
        <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Настройки">
          <h2 class="settings-title">Настройки</h2>

          <div class="settings-section-label">Цвет</div>
          <div class="settings-color-grid">
            ${ps.map(u=>`
              <button
                type="button"
                class="settings-color-card ${this.prefs.color===u.id?"active":""}"
                data-set-color="${u.id}"
                aria-pressed="${this.prefs.color===u.id}"
              >
                <i class="settings-swatch" style="background:linear-gradient(135deg, ${u.c1} 0 52%, ${u.c2} 52% 100%)"></i>
                <span>${f(u.label)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">Режим</div>
          <div class="settings-pills">
            ${fs.map(u=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.mode===u.id?"active":""}"
                data-set-mode="${u.id}"
              >${f(u.label)}</button>
            `).join("")}
          </div>

          <div class="settings-section-label">Шрифт текста уроков</div>
          <div class="settings-font-grid">
            ${Ct.map(u=>`
              <button
                type="button"
                class="settings-font-card ${this.prefs.uiFont===u.id?"active":""}"
                style="font-family:${u.cssFont}"
                data-set-uifont="${u.id}"
              >
                <b>${f(u.title)}</b>
                <span class="small muted">${f(u.sub)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">Арабский шрифт</div>
          <div class="settings-pills">
            ${It.map(u=>`
              <button
                type="button"
                class="settings-pill ar-font-pill ${this.prefs.arFont===u.id?"active":""}"
                data-set-arfont="${u.id}"
              >
                <span class="ar" style="font-family:${u.cssFont};font-size:21px;line-height:1.2">الْحُسْنَى</span>
                <span>${f(u.label)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">Размер текста в уроках</div>
          <div class="settings-pills">
            ${Zr.map(u=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.textScale===u.id?"active":""}"
                data-set-scale="${u.id}"
              >${f(u.label)}</button>
            `).join("")}
          </div>

          <div class="settings-section-label">Язык интерфейса и переводов</div>
          <div class="settings-pills">
            ${lt.map(u=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.lang===u.code?"active":""}"
                data-set-lang="${u.code}"
                title="${f(u.label)}"
              >${f(u.native)}</button>
            `).join("")}
          </div>

          ${e.userId&&e.userEmail?`
            <div class="settings-section-label">Имя</div>
            <div class="settings-name-row">
              <input
                type="text"
                id="settings-name-input"
                class="settings-input"
                value="${f(i)}"
                maxlength="80"
                placeholder="Ваше имя"
              />
              <button type="button" class="settings-outline-gold" id="settings-save-name">Сохранить</button>
            </div>
            <div class="small muted" style="margin:6px 0 14px">
              Группа: <b style="color:var(--ink)">${f(t)}</b> · ${f(e.userEmail)}
            </div>
          `:""}

          <div class="settings-section-label">Уведомления</div>
          <div class="settings-notif-row">
            <div style="font-weight:700">${f(a())}</div>
            <button type="button" class="settings-outline-gold" id="settings-toggle-notif">
              ${l?"Выключить":"Включить"}
            </button>
          </div>
          <p class="small muted" style="margin:6px 0 18px">
            Сообщения учителя, новые задания и напоминание за день до срока.
          </p>

          ${n?`<div class="settings-flash">${f(n)}</div>`:""}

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
      `,r.querySelectorAll("[data-set-color]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.color=u.dataset.setColor,this.saveLocal(),this.applyToDocument(),this.persistThemeToProfile(e.userId),o()})}),r.querySelectorAll("[data-set-mode]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.mode=u.dataset.setMode,this.saveLocal(),this.applyToDocument(),this.persistThemeToProfile(e.userId),o()})}),r.querySelectorAll("[data-set-uifont]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.uiFont=u.dataset.setUifont,this.saveLocal(),this.applyToDocument(),o()})}),r.querySelectorAll("[data-set-arfont]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.arFont=u.dataset.setArfont,this.saveLocal(),this.applyToDocument(),o()})}),r.querySelectorAll("[data-set-scale]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.textScale=u.dataset.setScale,this.saveLocal(),this.applyToDocument(),o()})}),r.querySelectorAll("[data-set-lang]").forEach(u=>{u.addEventListener("click",async()=>{const p=u.dataset.setLang;!p||p===this.prefs.lang||(this.prefs.lang=p,this.saveLocal(),this.applyToDocument(),await this.persistThemeToProfile(e.userId),n=`✓ Язык изменён (${lt.find(h=>h.code===p)?.native||p}).`,o(),e.onLanguageChanged&&await e.onLanguageChanged(p))})});const d=r.querySelector("#settings-name-input");d?.addEventListener("input",()=>{i=d.value}),r.querySelector("#settings-save-name")?.addEventListener("click",async()=>{if(!e.userId)return;const u=i.trim();if(u.length<2){n="Введите имя длиной не менее 2 символов.",o();return}const{error:p}=await k.from("profiles").update({full_name:u}).eq("id",e.userId);p?n=`Ошибка сохранения имени: ${p.message}`:(n="✓ Имя сохранено!",e.onProfileNameUpdated(u)),o()}),r.querySelector("#settings-toggle-notif")?.addEventListener("click",async()=>{if(!("Notification"in window)){n="Уведомления не поддерживаются вашим браузером.",o();return}if(this.prefs.notificationsOn&&Notification.permission==="granted"){this.prefs.notificationsOn=!1,this.saveLocal(),n="Уведомления на этом устройстве отключены.",o();return}await Notification.requestPermission()==="granted"?(this.prefs.notificationsOn=!0,this.saveLocal(),n="✓ Уведомления включены на этом устройстве!"):(this.prefs.notificationsOn=!1,this.saveLocal(),n="Разрешите уведомления для сайта в настройках браузера."),o()}),r.querySelector("#settings-delete-account")?.addEventListener("click",async()=>{if(!e.userId||!window.confirm("Безвозвратно удалить ваш аккаунт Arabic Room, весь прогресс обучения, результаты экзаменов и файлы домашних заданий?"))return;const{error:p}=await k.rpc("delete_own_account");if(p){n=`Не удалось удалить аккаунт: ${p.message}`,o();return}await k.auth.signOut().catch(()=>{}),this.closeModal(),e.onAccountDeleted&&await e.onAccountDeleted()}),r.querySelector("#settings-done")?.addEventListener("click",()=>this.closeModal())};r.addEventListener("click",l=>{l.target===r&&this.closeModal()});const c=l=>{l.key==="Escape"&&(window.removeEventListener("keydown",c),this.closeModal())};window.addEventListener("keydown",c),document.body.appendChild(r),o()}closeModal(){document.getElementById("arabic-room-settings-overlay")?.remove()}}const be=new bc;function Ee(s){const e=[...s];for(let t=e.length-1;t>0;t--){const r=Math.floor(Math.random()*(t+1));[e[t],e[r]]=[e[r],e[t]]}return e}function yc(s,e,t){const r=t==="ar"?s.ar_vocalized:s.ru,i=Ee(e.filter(o=>o.id!==s.id).map(o=>t==="ar"?o.ar_vocalized:o.ru).filter(o=>o&&o!==r)),n=[];for(const o of i)if(n.includes(o)||n.push(o),n.length>=3)break;const a=Ee([r,...n]);return{options:a,correctIdx:a.indexOf(r)}}function nt(s,e,t){const r=s==="listen"&&!e.audio_url?"ar2ru":s,{options:i,correctIdx:n}=yc(e,t,r==="ru2ar"?"ar":"ru");return{kind:r,word:e,options:i,correctIdx:n}}class wc{recorder=new ji;clip=null;openDailyNorm(e){this.close();const t=this.createBackdrop(),r=new Map(e.allWords.map(h=>[h.id,h]));let i={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},n=i.accuracy??null;const a=h=>h.map(m=>r.get(m)).filter(m=>!!m),o=()=>{const h=Rs(i.new_ids,i.review_ids),m=h.find(w=>!i.steps[w]);if(!m){p();return}const v=h.indexOf(m)+1,g=h.length;if(m==="intro")d("intro",v,g);else if(m==="speak")d("speak",v,g);else if(m==="practice"){const w=a(i.new_ids),b=Ee(w).map(($,L)=>nt(L%2===0?"listen":"ar2ru",$,e.allWords)),_=Ee(w).map($=>nt("ru2ar",$,e.allWords));b.length>1&&_[0]?.word.id===b[b.length-1]?.word.id&&_.push(_.shift()),u("practice",[...b,..._],v,g,!1)}else if(m==="review"){const w=a(i.review_ids),b=["ar2ru","ru2ar","listen"],_=Ee(w).map(($,L)=>nt(b[L%3],$,e.allWords));u("review",_,v,g,!0)}else{const w=a(i.new_ids),b=Ee(w).map(_=>nt("ru2ar",_,e.allWords));u("final",b,v,g,!1)}},c=async h=>{e.extraMode?i.steps[h]=!0:i=await sc(h)},l=(h,m,v)=>`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${Math.round((h-1)/Math.max(1,m)*100)}%"></i></div>
          <span class="small muted" style="font-weight:700">${h}/${m} · ${f(v)}</span>
        </div>
      `,d=(h,m,v)=>{let g=0;const w=()=>{const b=a(i.new_ids);if(g>=b.length){c(h).then(o);return}const _=b[g];this.clearClip(),t.innerHTML=`
          <div class="card srs-modal">
            ${l(m,v,Qt[h])}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${h==="intro"?"Новое слово":"Произношение: слово"} ${g+1} из ${b.length}
            </div>

            <div class="ar srs-big-word">${f(N(_.ar_vocalized,e.harakatMode))}</div>
            ${_.transcription?`<div class="small muted" style="text-align:center">[${f(_.transcription)}]</div>`:""}
            <div class="srs-word-ru">${f(_.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="Прослушать">
                ${F}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${_.root?`<span class="small muted">Корень: <b class="ar" style="font-size:18px">${f(_.root)}</b></span>`:""}
              ${_.plural_ar?`<span class="small muted">Мн. ч.: <b class="ar" style="font-size:18px">${f(N(_.plural_ar,e.harakatMode))}</b></span>`:""}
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
                ${g+1<b.length?h==="intro"?"Дальше →":"Получилось, дальше →":h==="intro"?"К произношению →":"К практике →"}
              </button>
              ${h==="intro"&&!e.extraMode&&b.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       Уже знаю это слово (не повторять)
                     </button>`:""}
            </div>
          </div>
        `,t.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),t.querySelector("#srs-say-word")?.addEventListener("click",()=>{P.speakArabic(_.ar_vocalized,"m",_.audio_url)}),h==="intro"&&P.speakArabic(_.ar_vocalized,"m",_.audio_url);const $=t.querySelector("#srs-rec-btn");$?.addEventListener("click",async()=>{if(this.recorder.isRecording){$.disabled=!0,$.textContent="Обработка…";try{this.clip=await this.recorder.stop();const L=t.querySelector("#srs-rec-slot");L&&this.clip&&(L.innerHTML=`<audio controls autoplay src="${f(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}$.disabled=!1,$.textContent="🎙 Записать ещё раз";return}try{P.stop(),await this.recorder.start(),$.textContent="■ Остановить запись"}catch{$.textContent="Нет доступа к микрофону"}}),t.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{await rc(_.id),i.new_ids=i.new_ids.filter(L=>L!==_.id),w()}),t.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),g++,w()})};w()},u=(h,m,v,g,w)=>{this.mountQuizLoop({backdrop:t,questions:m,harakatMode:e.harakatMode,headerHtml:b=>l(v,g,`${Qt[h]} (${b+1}/${m.length})`),askSelfRating:w,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(b,_)=>{t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Сохраняем результаты…</p></div>';const $=b.size,L=[...b.values()].filter(Boolean).length;if(h==="review"){const x=[...b.entries()].map(([T,R])=>({id:T,ok:R,r:R?_.get(T)??2:0}));await hs(x)}else if(h==="final"){n=$>0?Math.round(L/$*100):100;const x=[...b.entries()].map(([T,R])=>({id:T,ok:R,new:!0}));await hs(x)}await c(h),o()}})},p=async()=>{t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Завершаем дневную норму…</p></div>';let h=e.currentStreak;!e.extraMode&&!i.completed_at&&(i=await ic(n??100),h=Math.max(1,e.currentStreak||1));const m=a(i.new_ids);t.innerHTML=`
        <div class="card srs-modal" style="text-align:center">
          <div class="srs-done-check">✓</div>
          <h2 style="margin:8px 0 6px">
            ${e.extraMode?"Дополнительные слова выучены!":"Сегодняшняя норма выполнена!"}
          </h2>
          <p class="muted" style="margin:0">
            ${e.extraMode?`Новых слов: ${m.length}`:`Новых слов: ${m.length} · повторено: ${i.review_ids.length}${i.accuracy!=null?` · точность ${i.accuracy}%`:""}`}
          </p>
          ${e.extraMode?"":`<div class="row" style="justify-content:center;margin-top:12px">
                   <span class="badge ok">🔥 ${h} ${xe(h,["день","дня","дней"])} подряд</span>
                   <span class="badge ok">+50 очков</span>
                 </div>`}

          ${m.length?`
            <h3 style="text-align:left;margin:20px 0 8px">Слова сессии</h3>
            <div class="list-stack" style="text-align:left">
              ${m.map(v=>`
                <div class="admin-item-row" style="padding:10px 14px">
                  <div class="row">
                    <button type="button" class="icon-btn" data-done-say="${v.id}">${F}</button>
                    <b>${f(v.ru)}</b>
                  </div>
                  <span class="ar" style="font-size:25px;color:var(--brand)">${f(N(v.ar_vocalized,e.harakatMode))}</span>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="list-stack" style="margin-top:18px">
            ${e.onStartExtra?'<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">Ещё 3 слова</button>':""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">Готово</button>
          </div>
        </div>
      `,t.querySelectorAll("[data-done-say]").forEach(v=>{v.addEventListener("click",()=>{const g=r.get(Number(v.dataset.doneSay));g&&P.speakArabic(g.ar_vocalized,"m",g.audio_url)})}),t.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),t.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};o()}openWorkout(e){this.close();const t=this.createBackdrop(),r=["ar2ru","ru2ar","listen"],i=e.allWords.length>=4?e.allWords:e.targetWords,n=Ee(e.targetWords).map((a,o)=>nt(r[o%3],a,i));this.mountQuizLoop({backdrop:t,questions:n,harakatMode:e.harakatMode,headerHtml:a=>`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${Math.round(a/Math.max(1,n.length)*100)}%"></i></div>
            <span class="small muted" style="font-weight:700">${a+1}/${n.length} · ${f(e.title)}</span>
          </div>
        `,askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(a,o)=>{const c=a.size,l=[...a.values()].filter(Boolean).length,d=c>0?Math.round(l/c*100):100;if(e.studentSignedIn){t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Сохраняем прогресс…</p></div>';const u=[...a.entries()].map(([p,h])=>({id:p,ok:h,r:h?o.get(p)??2:0}));await hs(u),e.isOfficialDailyTraining&&await nc(c,d)}t.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${f(e.title)} завершена!</h2>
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
                   <button type="button" class="srs-play-circle" id="srs-q-say">${F}</button>
                 </div>`:o.kind==="ar2ru"?`<div class="ar srs-big-word">${f(N(o.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${F} Слушать</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${f(o.word.ru)}</div>`}

          <div class="options-grid">
            ${o.options.map((d,u)=>{let p="opt-btn";c&&(u===o.correctIdx?p+=" correct":u===r&&(p+=" wrong"));const h=/[\u0600-\u06FF]/.test(d);return`
                  <button type="button" class="${p}" data-srs-opt="${u}" ${c?"disabled":""}>
                    ${h?`<span class="ar" style="font-size:24px">${f(N(d,e.harakatMode))}</span>`:f(d)}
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
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{P.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url)}),!c&&o.kind==="listen"&&P.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(d=>{d.addEventListener("click",()=>{r=Number(d.dataset.srsOpt);const u=r===o.correctIdx;i.has(o.word.id)?u||i.set(o.word.id,!1):i.set(o.word.id,u),P.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url),a()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(d=>{d.addEventListener("click",()=>{n.set(o.word.id,Number(d.dataset.srsRate)),r=null,t++,a()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{r=null,t++,a()})};a()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),P.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const Pt=new wc;class _c{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,t){e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка словаря и системы повторения…</p></div>';try{let r=await Kr(t.studentId,t.profile?.tz||"Europe/Moscow");const i=async()=>{await t.onProfileUpdated(),r=await Kr(t.studentId,t.profile?.tz||"Europe/Moscow"),n()},n=()=>{const a=r.words.filter(d=>As(r.progressMap.get(d.id))),o=r.words.filter(d=>r.favorites.has(d.id)),c=r.words.filter(d=>{const u=r.progressMap.get(d.id);return!!(u&&u.stage>0&&u.stage<3&&!u.known)}),l=r.words.filter(d=>Yt(r.progressMap.get(d.id)));e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)"><b>${f(this.flash)}</b></div>`:""}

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
        `,this.bindEvents(e,r,t,n,i,{favWords:o,difficultWords:a,learningWords:c,learnedWords:l})};n()}catch(r){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${f(r.message)}</p></div>`}}renderDailyNormCard(e,t){const r=t.profile?.daily_goal||null,i=Math.max(1,us(e.words,e.progressMap));if(!r||this.choosingGoal)return`
        <section class="card srs-norm-card">
          <span class="badge warn">Ежедневная норма</span>
          <h2 style="margin:10px 0 6px;font-size:22px">Сколько новых слов в день?</h2>
          <p class="muted small" style="margin:0 0 14px">
            Выберите уровень, который вам по силам. Его можно сменить в любое время.
          </p>

          <div class="srs-goals-grid">
            ${ds.map(b=>`
              <button
                type="button"
                class="srs-goal-card ${r===b.goal?"active":""}"
                data-pick-goal="${b.goal}"
              >
                <b style="font-size:18px">${f(b.title)}</b>
                <span style="font-weight:600">${b.goal} ${xe(b.goal,["слово","слова","слов"])} в день</span>
                <span class="small muted">
                  около ${b.minutes} мин в день · доступный словарь за ${Xl(Math.ceil(i/b.goal))}
                </span>
              </button>
            `).join("")}
          </div>

          ${r?'<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">Отмена</button></div>':""}
        </section>
      `;const n=ds.find(b=>b.goal===r)||ds[0],a=e.words.filter(b=>Yt(e.progressMap.get(b.id))).length,o=e.words.filter(b=>Zl(e.progressMap.get(b.id))).length,c=dt(e.words,e.progressMap,e.todayStr,999).length,l=e.todayLog,d=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${f(n.title)} · ${r} ${xe(r,["слово","слова","слов"])} в день</span>
        <button type="button" class="settings-pill" id="srs-change-goal" style="padding:5px 14px;font-size:13.5px">Изменить уровень</button>
      </div>
    `,u=`
      <p class="muted small" style="margin:12px 0 0">
        Всего выучено: <b style="color:var(--ink)">${a}</b> из ${e.words.length} · на повторение сегодня: <b style="color:var(--ink)">${c}</b><br />
        закреплено повторением: <b style="color:var(--ink)">${o}</b>
      </p>
      <div style="margin-top:8px">
        ${c>0?`<span class="badge ${c>Mt?"danger-badge":"warn"}">Ждут повторения: <b>${c}</b></span>`:'<span class="badge ok">Повторений нет, всё вовремя ✓</span>'}
      </div>
      ${c>Mt?`<p class="muted small" style="margin:8px 0 0">
               Много слов ждут повторения, поэтому новых слов сегодня меньше. Так слова быстрее дойдут до «выучено».
             </p>`:""}
    `;if(l?.completed_at){const b=us(e.words,e.progressMap)>0&&c<=Mt;return`
        <section class="card srs-norm-card">
          ${d}
          <div style="margin-top:12px">
            <span class="badge ok">Норма на сегодня выполнена</span>
          </div>
          <h3 style="margin:10px 0 2px;font-size:21px">
            Новых слов: ${l.new_ids.length} · повторено: ${l.review_ids.length}${l.accuracy!=null?` · точность ${l.accuracy}%`:""}
          </h3>
          ${u}
          ${b?`<div style="margin-top:14px">
                   <button type="button" class="btn outline sm" id="srs-start-extra">Ещё 3 слова</button>
                 </div>`:""}
        </section>
      `}let p=0,h=0,m=[];if(l?(p=l.new_ids.length,h=l.review_ids.length,m=Rs(l.new_ids,l.review_ids).map(b=>[Qt[b],!!l.steps[b]])):(p=Ut(e.words,e.progressMap,Jr(r,c)).length,h=dt(e.words,e.progressMap,e.todayStr,Vr[r]).length,m=Rs(Array.from({length:p},(b,_)=>_),Array.from({length:h},(b,_)=>_)).map(b=>[Qt[b],!1])),p===0&&h===0)return`
        <section class="card srs-norm-card">
          ${d}
          <h3 style="margin:14px 0 4px">Все доступные слова программы освоены!</h3>
          <p class="muted small" style="margin:0">Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра.</p>
          ${u}
        </section>
      `;const v=m.filter(([,b])=>b).length,g=Math.max(1,m.length),w=2*Math.PI*34;return`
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
                stroke-dasharray="${w*v/g} ${w}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${v}/${g}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              Сегодня: ${p} ${xe(p,["новое слово","новых слова","новых слов"])}${h>0?` и ${h} на повторение`:""}
            </h3>
            <p class="muted small" style="margin:0">Пройдите все шаги, чтобы закрыть дневную норму и получить +50 очков.</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${m.map(([b,_])=>`
            <span class="srs-step-chip ${_?"done":""}">
              <i>${_?"✓":"•"}</i> ${f(b)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${v>0?"Продолжить норму →":"Начать ежедневную норму"}
        </button>

        ${u}
      </section>
    `}renderTrainingOfDayCard(e,t){const r=Qr(e),i=!!e.todayTraining,n=r.length;return`
      <section class="card srs-train-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge warn">Тренировка дня</span>
          ${i?'<span class="badge ok">✓ Выполнена сегодня</span>':""}
        </div>

        ${t.studentId?n===0&&!i?`<p class="muted small" style="margin:12px 0 0">
                 Пока тренировать нечего. Сначала выполните сегодняшнюю Ежедневную норму — выученные слова и те, что давались трудно, появятся здесь для закрепления.
               </p>`:`<p class="muted small" style="margin:12px 0 16px">
                 ${n>0?`${n} ${xe(n,["слово","слова","слов"])}: свежие слова и те, что давались трудно. ${i?"Можно пройти ещё раз (очки за сегодня уже получены).":"За тренировку +10 очков."}`:"На сегодня все свежие и сложные слова повторены!"}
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
            value="${f(this.searchQuery)}"
          />
        </div>
      </div>

      ${a.length===0?'<div class="card"><p class="muted" style="margin:0">В этой категории пока нет слов.</p></div>':`
        <div class="vocab-grid">
          ${a.map(o=>{const c=e.progressMap.get(o.id),l=e.favorites.has(o.id);return this.renderWordCard(o,c,l,t.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,t,r,i){let n='<span class="badge">Новое</span>';t?.known||t&&t.stage>=3?n=`<span class="badge ok">✓ Выучено${t.interval_days?` · ${t.interval_days} дн.`:""}</span>`:t&&t.stage>0&&(n=`<span class="badge warn">Этап ${t.stage}/5${t.next_review?` · повт. ${t.next_review.slice(5)}`:""}</span>`);const a=As(t)?`<span class="badge danger-badge" title="Ошибок: ${t?.mistakes??0}">🔥 Сложное</span>`:"";return`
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
              ${F}
            </button>
          </div>
        </div>

        <div class="ar vocab-ar">${f(N(e.ar_vocalized,i))}</div>
        ${e.transcription?`<div class="small muted">[${f(e.transcription)}]</div>`:""}
        <div class="vocab-ru">${f(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${f(Us(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>Корень: <b class="ar">${f(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>Мн. ч.: <b class="ar">${f(N(e.plural_ar,i))}</b></span>`:""}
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
                        <td class="ar" style="font-size:21px">${f(d?N(d.ar_vocalized,t.harakatMode):"—")}</td>
                        <td>${f(d?.ru||"—")}</td>
                        <td>${l.is_correct?`<span class="badge ok">✓ Верно${l.rating===3?" · Легко":l.rating===1?" · Трудно":""}</span>`:'<span class="badge danger-badge">✕ Ошибка</span>'}</td>
                        <td class="small muted">${l.stage_before??0} → <b>${l.stage_after??0}</b></td>
                        <td class="small muted">${f(u)}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `}bindEvents(e,t,r,i,n,a){e.querySelectorAll("[data-srs-sub]").forEach(l=>{l.addEventListener("click",()=>{this.subTab=l.dataset.srsSub||"dictionary",i()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",r.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,i()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,i()}),e.querySelectorAll("[data-pick-goal]").forEach(l=>{l.addEventListener("click",async()=>{if(!r.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",r.onRequireSignIn();return}const d=Number(l.dataset.pickGoal);try{await ec(d),this.choosingGoal=!1,this.flash=t.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${d} ${xe(d,["новое слово","новых слова","новых слов"])} в день!`,await n()}catch(u){this.flash=`Ошибка сохранения уровня: ${u.message}`,await n()}})});const o=()=>{const l=Ut(t.words,t.progressMap,3,t.todayLog?.new_ids??[]);if(!l.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,r);return}Pt.openDailyNorm({log:{student_id:r.studentId||"",day:t.todayStr,goal:3,new_ids:l.map(d=>d.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:t.words,harakatMode:r.harakatMode,currentStreak:r.profile?.streak??0,onFinished:n})};e.querySelector("#srs-start-extra")?.addEventListener("click",o),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!r.studentId||!r.profile?.daily_goal){r.onRequireSignIn();return}try{let l=t.todayLog;if(!l){const d=r.profile.daily_goal,u=dt(t.words,t.progressMap,t.todayStr,999).length,p=Ut(t.words,t.progressMap,Jr(d,u)),h=dt(t.words,t.progressMap,t.todayStr,Vr[d]);l=await tc(p.map(m=>m.id),h.map(m=>m.id))}Pt.openDailyNorm({log:l,extraMode:!1,allWords:t.words,harakatMode:r.harakatMode,currentStreak:r.profile.streak,onFinished:n,onStartExtra:us(t.words,t.progressMap)>l.new_ids.length?o:void 0})}catch(l){this.flash=`Не удалось запустить норму: ${l.message}`,await n()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const l=Qr(t);l.length&&Pt.openWorkout({title:"Тренировка дня",targetWords:l,allWords:t.words,harakatMode:r.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!t.todayTraining,studentSignedIn:!!r.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-filter]").forEach(l=>{l.addEventListener("click",()=>{this.filter=l.dataset.dictFilter||"all",i()})});const c=e.querySelector("#srs-dict-search");c?.addEventListener("input",()=>{this.searchQuery=c.value;const l=c.selectionStart??this.searchQuery.length;i();const d=e.querySelector("#srs-dict-search");d&&(d.focus(),d.setSelectionRange(l,l))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const d=(this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:t.words).slice(0,12);d.length<2||Pt.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:d,allWords:t.words,harakatMode:r.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!r.studentId,onFinished:n})}),e.querySelectorAll("[data-dict-say]").forEach(l=>{l.addEventListener("click",()=>{const d=t.words.find(u=>u.id===Number(l.dataset.dictSay));d&&P.speakArabic(d.ar_vocalized,"m",d.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(l=>{l.addEventListener("click",async()=>{const d=Number(l.dataset.toggleFav),u=t.favorites.has(d),p=await Fi(r.studentId,d,u);p?t.favorites.add(d):t.favorites.delete(d),l.textContent=p?"★":"☆",l.classList.toggle("fav-active",p)})})}}const Oe={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",ar2ru:"📖 Словарь: арабский → русский",ru2ar:"🔤 Словарь: русский → арабский",listen_pick:"🎧 Аудирование",build_sentence:"🧱 Сборка предложений",cards:"🗂 Карточки и упражнения"};function Ls(s){return s==="male"?"Мужская группа":s==="female"?"Женская группа":"Общая группа"}async function kc(s,e){let t=k.from("groups").select("*").order("created_at",{ascending:!1});e||(t=t.eq("teacher_id",s));const{data:r,error:i}=await t;if(i)throw i;return r??[]}async function $c(s){const{data:e,error:t}=await k.from("groups").insert({teacher_id:s.teacherId,name:s.name.trim(),section:s.section,current_level_id:s.currentLevelId}).select("*").single();if(t)throw t;return e}async function Sc(s,e){const{error:t}=await k.from("groups").update(e).eq("id",s);if(t)throw t}async function xc(s){const{data:e,error:t}=await k.rpc("regenerate_group_invite_code",{p_group_id:s});if(t)throw t;return String(e||"")}async function Ec(s,e){const{error:t}=await k.from("group_members").delete().eq("group_id",s).eq("student_id",e);if(t)throw t}async function ti(s){const{data:e,error:t}=await k.rpc("get_group_gradebook",{p_group_id:s});if(t)throw t;return Array.isArray(e)?e:[]}async function Tc(s){const{data:e,error:t}=await k.from("assignments").select("*").eq("group_id",s).order("created_at",{ascending:!1});if(t)throw t;return e??[]}async function Ac(s){const{data:e,error:t}=await k.rpc("create_group_assignment",{p_group_id:s.groupId,p_lesson_id:s.lessonId,p_title:s.title,p_type:s.type,p_question_count:s.questionCount,p_instructions:s.instructions||null,p_due_date:s.dueDate||null,p_ref_body:s.refBody||null,p_notify:s.notify});if(t)throw t;return e}async function Rc(s){const{error:e}=await k.from("assignments").delete().eq("id",s);if(e)throw e}async function Lc(s){const[e,t]=await Promise.all([k.from("submissions").select("*, profiles(full_name)").eq("assignment_id",s).order("submitted_at",{ascending:!1}),k.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",s).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(t.error)throw t.error;return{quiz:e.data??[],written:t.data??[]}}async function Oc(s){const{data:e,error:t}=await k.rpc("review_written_homework",{p_submission_id:s.submissionId,p_status:s.status,p_comment:s.comment});if(t)throw t;return e}async function Cc(s,e){const{error:t}=await k.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",s);if(t)throw t}async function zi(s){if(!s.length)return[];const e=[];for(const t of s){const{data:r}=await k.storage.from("homework").createSignedUrl(t,3600);if(r?.signedUrl){const i=t.split("/");e.push({path:t,url:r.signedUrl,name:i[i.length-1]||"Файл"})}}return e}async function Ic(s){const{data:e,error:t}=await k.rpc("send_teacher_message",{p_title:s.title,p_body:s.body,p_audience:s.audience,p_audience_ref:s.audienceRef,p_assignment_id:null});if(t)throw t;return Number(e??0)}async function Pc(s){const{data:e,error:t}=await k.from("messages").select("*").eq("sender_id",s).order("created_at",{ascending:!1}).limit(25);if(t)throw t;return e??[]}async function jc(s){const{data:e,error:t}=await k.from("group_members").select("group_id, groups(*)").eq("student_id",s);if(t)throw t;const r=[];for(const h of e??[])h.groups&&!h.groups.archived_at&&r.push(h.groups);if(!r.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const i=r.map(h=>h.id),[n,a,o,c]=await Promise.all([k.from("assignments").select("*").in("group_id",i).order("created_at",{ascending:!1}),k.from("submissions").select("*").eq("student_id",s),k.from("written_subs").select("*").eq("student_id",s),k.from("assignment_refs").select("assignment_id, body")]),l=n.data??[],d={};for(const h of a.data??[])d[h.assignment_id]=h;const u={};for(const h of o.data??[])u[h.assignment_id]=h;const p={};for(const h of c.data??[])h.body&&(p[h.assignment_id]=h.body);return{groups:r,assignments:l,quizSubs:d,writtenSubs:u,refs:p}}async function qc(s){const{error:e}=await k.rpc("leave_group",{p_group_id:s});if(e)throw e}async function Nc(s){const{data:e,error:t}=await k.rpc("get_homework_questions",{p_assignment_id:s});if(t)throw t;return e??[]}async function Mc(s,e,t){const{data:r,error:i}=await k.rpc("submit_homework_quiz",{p_assignment_id:s,p_score:Math.round(e),p_answers:t??[]});if(i)throw i;return r}async function Uc(s,e,t){const r=Array.from(t).slice(0,10),i=[];for(let n=0;n<r.length;n++){const a=r[n],o=a.name.replace(/[^a-zA-Z0-9._-]/g,"_"),c=`${s}/${e}/${Date.now()}_${n+1}_${o}`,{error:l}=await k.storage.from("homework").upload(c,a,{upsert:!0,contentType:a.type||"image/jpeg"});if(l)throw l;i.push(c)}return i}async function Dc(s){const{data:e,error:t}=await k.rpc("submit_written_homework",{p_assignment_id:s.assignmentId,p_note:s.note,p_files:s.files});if(t)throw t;return e}async function Bc(s){const{data:e,error:t}=await k.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",s).order("message_id",{ascending:!1}).limit(30);if(t)throw t;const r=[];for(const i of e??[])i.messages&&r.push({message_id:i.message_id,read_at:i.read_at,title:i.messages.title,body:i.messages.body,audience_label:i.messages.audience_label,assignment_id:i.messages.assignment_id,created_at:i.messages.created_at});return r.sort((i,n)=>i.created_at<n.created_at?1:-1),r}async function ms(s){await k.rpc("mark_message_read",{p_message_id:s})}async function Fc(){await k.rpc("mark_all_messages_read")}async function Hc(s,e){let t={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},r=null,i=[],n={},a=null;const o=async()=>{t=await jc(e.studentId),n={};for(const[l,d]of Object.entries(t.writtenSubs))d.files?.length&&(n[l]=await zi(d.files))},c=()=>{if(r){const l=r;s.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${f(Oe[l.type])}</span>
              <h3 style="margin:6px 0 0">${f(l.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,s.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{r=null,c()});const d=s.querySelector("#hw-runner-slot");d&&new _t().mount(d,{exercises:i,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(u,p)=>{await Mc(l.id,u,p),r=null,a=`✓ Домашнее задание «${l.title}» сдано (${u}%)! Начислено +25 XP за первое выполнение.`,await o(),c(),await e.onChanged()}});return}s.innerHTML=`
      ${a?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${f(a)}</b></div>`:""}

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
                        <b>${f(l.name)}</b>
                        <div class="small muted">${f(Ls(l.section))} · код ${f(l.invite_code)}</div>
                      </div>
                      <button type="button" class="btn outline sm" data-leave-group="${l.id}" data-group-name="${f(l.name)}">Выйти</button>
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
            ${t.assignments.map(l=>{const d=t.groups.find(p=>p.id===l.group_id)?.name||"Группа";if(l.type==="written"){const p=t.writtenSubs[l.id],h=n[l.id]??[],m=t.refs[l.id],v=p?p.status==="checked"?'<span class="badge ok">✓ Зачтено преподавателем</span>':p.status==="redo"?'<span class="badge danger-badge">↻ Отправлено на доработку</span>':'<span class="badge">⏳ Отправлено на проверку</span>':'<span class="badge">Не сдано</span>';return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${f(d)}</span>
                          <span class="badge">${f(Oe[l.type])}</span>
                          ${l.due_date?`<span class="small muted">Срок: <b>${f(l.due_date)}</b></span>`:""}
                        </div>
                        ${v}
                      </div>

                      <h4 style="margin:4px 0 6px;font-size:17px">${f(l.title)}</h4>
                      ${l.instructions?`<p class="small muted" style="margin:0 0 10px">${f(l.instructions)}</p>`:""}

                      ${p?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>Комментарий преподавателя:</b> ${f(p.teacher_comment)}
                             </div>`:""}

                      ${p&&m?`<div style="padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed var(--gold);margin-bottom:10px;font-size:14px">
                               <b>🔑 Эталон для самопроверки:</b>
                               <div style="margin-top:4px;white-space:pre-wrap">${f(m)}</div>
                             </div>`:""}

                      ${h.length?`<div class="small muted" style="margin-bottom:6px">Ваши загруженные фото тетради (${h.length}):</div>
                             <div class="row" style="gap:8px;margin-bottom:10px">
                               ${h.map(g=>g.name.toLowerCase().endsWith(".pdf")?`<a href="${f(g.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${f(g.name)}</a>`:`<a href="${f(g.url)}" target="_blank" rel="noopener">
                                          <img src="${f(g.url)}" alt="${f(g.name)}" style="width:76px;height:76px;object-fit:cover;border-radius:10px;border:1px solid var(--border)" />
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
                            >${f(p?.note||"")}</textarea>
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
                        <span class="badge">${f(d)}</span>
                        <span class="badge">${f(Oe[l.type])}</span>
                        ${l.due_date?`<span class="small muted">Срок: <b>${f(l.due_date)}</b></span>`:""}
                      </div>
                      ${u?`<span class="badge ok">✓ Сдано: ${u.score}%</span>`:`<span class="badge">Вопросов: ${l.question_count}</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${f(l.title)}</h4>
                    ${l.instructions?`<p class="small muted" style="margin:0 0 10px">${f(l.instructions)}</p>`:""}
                    ${u?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>Комментарий преподавателя:</b> ${f(u.teacher_comment)}
                           </div>`:""}
                    <button type="button" class="btn sm" data-start-hw-quiz="${l.id}">
                      ${u?"Пройти повторно для улучшения балла":"▶ Начать выполнение (+25 XP)"}
                    </button>
                  </div>
                `}).join("")}
          </div>
        </section>
      `:""}
    `,s.querySelectorAll("[data-leave-group]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.leaveGroup||"",u=l.dataset.groupName||"группы";window.confirm(`Покинуть учебную группу «${u}»?`)&&(await qc(d),a=`Вы покинули группу «${u}».`,await o(),c(),await e.onChanged())})}),s.querySelectorAll("[data-start-hw-quiz]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.startHwQuiz||"",u=t.assignments.find(p=>p.id===d);if(u){l.setAttribute("disabled","true"),l.textContent="Загрузка заданий…";try{const p=await Nc(d);if(!p.length){a="В выбранном уроке пока нет опубликованных тестовых упражнений этого типа.",c();return}r=u,i=p,c()}catch(p){a=`Ошибка загрузки задания: ${p.message}`,c()}}})}),s.querySelectorAll(".form-submit-written").forEach(l=>{l.addEventListener("submit",async d=>{d.preventDefault();const u=l.dataset.asgId||"",p=l.querySelector('textarea[name="note"]'),h=l.querySelector('input[type="file"]'),m=l.querySelector('button[type="submit"]'),v=(p?.value||"").trim(),g=h?.files,w=t.writtenSubs[u]?.files??[];if(!v&&(!g||g.length===0)&&w.length===0){a="Напишите ответ или прикрепите хотя бы одно фото тетради.",c();return}m&&(m.disabled=!0,m.textContent="Загрузка файлов в защищённое хранилище…");try{let b=[...w];if(g&&g.length>0){const _=await Uc(e.studentId,u,g);b=[...w,..._].slice(-10)}await Dc({assignmentId:u,note:v,files:b}),a="✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!",await o(),c(),await e.onChanged()}catch(b){a=`Не удалось отправить работу: ${b.message}`,c()}})})};await o(),c()}const zc={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function Wc(s,e){const t=e.profile,r=e.overview,i=Ds(t?.tz||"Europe/Moscow"),[n,a,o,c,l]=await Promise.all([k.from("lesson_progress").select("*").eq("student_id",e.userId),k.from("word_progress").select("*").eq("student_id",e.userId),k.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),k.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),k.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",i).maybeSingle()]),d=ts(),u=n.data??[],p=new Set,h=new Set;for(const[S,C]of Object.entries(d)){const q=Number(S);C.best_score>=70&&p.add(q),C.golden&&h.add(q)}for(const S of u)(S.best_score>=70||S.completed_at)&&p.add(S.lesson_id),S.golden&&h.add(S.lesson_id);const m=(r?.lessons??[]).filter(S=>S.status==="published"),v=Math.max(1,m.length),g=Math.min(100,Math.round(p.size/v*100)),w=a.data??[],b=w.filter(S=>Yt(S)).length,_=w.filter(S=>S.stage>0&&S.stage<3&&!S.known).length,$=o.data??[],L=$.filter(S=>S.passed&&S.exams?.scope!=="placement").length,x=c.data??[],T=x.filter(S=>S.day===i).reduce((S,C)=>S+C.amount,0),R=!!l.data?.completed_at,I=r?.levels.find(S=>S.id===t?.current_level_id)||r?.levels.find(S=>S.number===1)||r?.levels.find(S=>S.number===0)||null,B=r?.modules.find(S=>S.id===t?.current_module_id)||r?.modules.find(S=>S.level_id===I?.id)||null,ye=m.find(S=>!p.has(S.id))||m[0]||null;let we="Рекомендация",fe="Продолжайте движение по программе",te="Выберите следующий урок или выполните тренировку слов.",se="К обучению →",re=()=>e.onOpenTab("study");t?.placement_completed_at?!t?.daily_goal||!R?(we="Ежедневная норма",fe=t?.daily_goal?"Закройте сегодняшнюю норму слов":"Выберите комфортный темп изучения слов",te="Интервальное повторение закрепляет лексику в долговременной памяти и приносит +50 XP в день.",se="Перейти к практике →",re=()=>e.onOpenTab("practice")):ye&&!p.has(ye.id)?(we="Следующий урок",fe=ye.title,te="Пройдите урок и закройте итоговую проверку на 90%+, чтобы получить золотую отметку.",se="Открыть урок →",re=()=>e.onOpenLesson(ye)):(we="Контроль знаний",fe="Проверьте себя на экзамене главы или модуля",te="Закрепите изученный материал контрольным экзаменом с таймером (+40 XP).",se="Перейти к экзаменам →",re=()=>e.onOpenTab("exams")):(we="Определение уровня",fe="Пройдите Вступительное тестирование",te="Узнайте свой точный стартовый уровень (от Уровня 0 до Уровня 5), чтобы не повторять знакомые темы.",se="Определить уровень →",re=()=>e.onOpenTab("exams"));const me=[{title:"Первый шаг",sub:"Завершён первый урок программы",unlocked:p.size>=1},{title:"Золотой стандарт",sub:"Урок сдан на 90%+ без подсказок",unlocked:h.size>=1},{title:"Постоянство",sub:"Серия занятий от 3 дней подряд",unlocked:(t?.streak??0)>=3},{title:"Крепкий словарь",sub:"Закреплено 25+ арабских слов",unlocked:b>=25},{title:"Испытание пройдено",sub:"Успешно сдан контрольный экзамен",unlocked:L>=1},{title:"Модуль освоен",sub:"Пройдено 12+ уроков курса",unlocked:p.size>=12}],Ce=t?.role==="teacher"||t?.role==="admin",Ie=t?.role==="admin",Pe=Ie?"Администратор":t?.role==="teacher"?"Преподаватель":"Ученик";s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${f(e.flash)}</div>`:""}

    <!-- Шапка профиля и настройки -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;align-items:flex-start;gap:12px">
        <div>
          <div class="row" style="gap:8px">
            <span class="badge ok">${t?.study_mode==="group"?"В группе с преподавателем":"Самостоятельное обучение"}</span>
            <span class="badge">${Pe}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${f(t?.full_name||e.userEmail)}</h1>
          <p class="small muted" style="margin:0">${f(e.userEmail)}</p>
          <p class="small muted" style="margin:4px 0 0">
            Текущий уровень: <b style="color:var(--ink)">${f(I?.title||"Уровень 1")}</b>
            ${B?` · Модуль: <b style="color:var(--ink)">${f(B.title)}</b>`:""}
          </p>
        </div>

        <div class="row" style="gap:8px">
          <button type="button" class="btn outline sm" id="prof-open-settings">
            ${Fs} <span>Настройки профиля</span>
          </button>
          <button type="button" class="btn outline sm" id="prof-open-live">
            ${ss} <span>Эфир</span>
          </button>
          <button type="button" class="btn outline sm" id="btn-signout">Выйти</button>
        </div>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>Общий прогресс по опубликованной программе</span>
          <b>${p.size} из ${m.length} уроков (${g}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${g}%"></div></div>
      </div>
    </section>

    ${Ce?`
      <!-- Ролевая панель управления (отображается ТОЛЬКО преподавателю и администратору — п. 5 ТЗ) -->
      <section class="card" style="margin-bottom:16px;border-color:var(--brand)">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div>
            <span class="badge ok">Управление и преподавание</span>
            <h3 style="margin:8px 0 4px">${Ie?"Панель администратора и преподавателя":"Кабинет преподавателя"}</h3>
            <p class="small muted" style="margin:0">
              ${Ie?"Управление курсами, уроками, исламскими источниками, переводами, Аудиостудией, учениками и эфирами.":"Управление учебными группами, проверка домашних заданий, назначение экзаменов и проведение эфиров."}
            </p>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="prof-open-teacher">
              ${Mi} <span>Кабинет преподавателя</span>
            </button>
            ${Ie?`<button type="button" class="btn sm" id="prof-open-admin">
                     ${Ui} <span>Администрирование</span>
                   </button>`:""}
          </div>
        </div>
      </section>
    `:""}

    <!-- Статистика обучения -->
    <div class="grid" style="margin-top:0;margin-bottom:16px">
      <div class="card">
        <div class="small muted">Пройдено уроков</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${p.size}</div>
        <div class="small muted">Золотых уроков (90%+): <b>${h.size}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Словарный запас</div>
        <div style="font-size:28px;font-weight:800;color:var(--ok);margin:4px 0">${b}</div>
        <div class="small muted">Выучено · На закреплении: <b>${_}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Экзамены и тесты</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${L}</div>
        <div class="small muted">Успешно сдано · Попыток: <b>${$.length}</b></div>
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
        <span class="badge ok">Открыто: ${me.filter(S=>S.unlocked).length} из ${me.length}</span>
      </div>
      <div class="ach-grid">
        ${me.map(S=>`
          <div class="ach-chip ${S.unlocked?"unlocked":""}">
            <div class="ach-dot">${S.unlocked?"✓":"•"}</div>
            <div>
              <div class="ach-title">${f(S.title)}</div>
              <div class="small muted">${f(S.sub)}</div>
            </div>
          </div>
        `).join("")}
      </div>
    </section>

    <!-- Персональная рекомендация -->
    <section class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)">
      <div class="row" style="justify-content:space-between;gap:12px">
        <div>
          <span class="badge ok">${f(we)}</span>
          <h3 style="margin:8px 0 4px">${f(fe)}</h3>
          <p class="small muted" style="margin:0">${f(te)}</p>
        </div>
        <button type="button" class="btn gold sm" id="cab-rec-btn">${f(se)}</button>
      </div>
    </section>

    <!-- Учебные группы преподавателя и домашние задания -->
    <div id="student-groups-hw-slot"></div>

    <!-- История занятий и настройки уровня -->
    <div class="srs-top-cards">
      <section class="card">
        <h3 style="margin:0 0 10px">История занятий</h3>
        ${x.length===0&&$.length===0?'<p class="small muted" style="margin:0">Завершите урок, ежедневную норму, домашнее задание или экзамен — здесь появится хронология ваших занятий.</p>':`
          <div class="list-stack">
            ${x.map(S=>{const C=new Date(S.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"});return`
                  <div class="admin-item-row" style="padding:10px 12px">
                    <div>
                      <b>${f(zc[S.source]||S.source)}</b>
                      <div class="small muted">${f(C)}</div>
                    </div>
                    <span class="badge ok">+${S.amount} XP</span>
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
  `,s.querySelector("#btn-signout")?.addEventListener("click",e.onSignOut),s.querySelector("#prof-open-settings")?.addEventListener("click",e.onOpenSettings),s.querySelector("#cab-open-settings-card")?.addEventListener("click",e.onOpenSettings),s.querySelector("#prof-open-live")?.addEventListener("click",e.onOpenLive),s.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),s.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),s.querySelector("#cab-open-placement")?.addEventListener("click",()=>e.onOpenTab("exams")),s.querySelector("#cab-rec-btn")?.addEventListener("click",re);const je=s.querySelector("#student-groups-hw-slot");je&&await Hc(je,{studentId:e.userId,harakatMode:t?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}class Vc{selectedIndex=0;selectedForm="isolated";mount(e,t){const r=t.letters??[],i=t.harakat??[],n=t.audio_map??{};if(!r.length){e.innerHTML='<p class="muted">Материалы алфавита ещё не добавлены.</p>';return}const a=()=>{const o=r[this.selectedIndex]||r[0],c=[["isolated","Отдельно"],["initial","В начале"],["medial","В середине"],["final","В конце"]],l=o.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${r.map((u,p)=>`
            <button type="button" class="alpha-tab ${p===this.selectedIndex?"active":""}" data-letter-idx="${p}">
              <span class="ar alpha-tab-char">${f(u.char)}</span>
              <span>${f(u.name_ru)}</span>
            </button>
          `).join("")}
        </div>

        <div class="card alpha-spotlight">
          <div class="alpha-main">
            <div class="alpha-glyph-box">
              <div class="ar alpha-big-glyph">${f(o.char)}</div>
              <button type="button" class="btn outline sm" data-speak="${f(o.name_ar)}">
                ${F} <span>${f(o.name_ru)} (${f(o.name_ar)})</span>
              </button>
            </div>
            <div class="alpha-details">
              <div class="row">
                <span class="badge ${o.connects_left?"ok":"warn"}">
                  ${o.connects_left?"✓ Соединяется с обеих сторон":"⊘ Не соединяется слева"}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">Звучание: ${f(o.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${f(o.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">4 позиции в слове (нажмите для прописи):</div>
              <div class="forms-grid">
                ${c.map(([u,p])=>`
                  <button type="button" class="form-box ${this.selectedForm===u?"active":""}" data-form-key="${u}">
                    <span class="ar form-glyph">${f(o.forms[u])}</span>
                    <span class="small muted">${p}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">Чтение слогов с краткими гласными (нажмите, чтобы услышать):</div>
              <div class="row">
                ${o.syllables.map(u=>`
                  <button type="button" class="syllable-btn" data-speak="${f(u)}">
                    <span class="ar">${f(u)}</span>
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
              <p class="small muted" style="margin:2px 0 0">Обведите форму «${f(l)}» пальцем, стилусом или мышью по контуру на строке.</p>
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
                  <b>${f(u.name)}</b>
                  <button type="button" class="syllable-btn sm" data-speak="${f(u.sample)}">
                    <span class="ar">${f(u.sample)}</span>
                  </button>
                </div>
                <p class="small muted" style="margin:8px 0 0">${f(u.desc)}</p>
              </div>
            `).join("")}
          </div>
        `:""}
      `,e.querySelectorAll("[data-letter-idx]").forEach(u=>{u.addEventListener("click",()=>{this.selectedIndex=Number(u.dataset.letterIdx||0),this.selectedForm="isolated",a()})}),e.querySelectorAll("[data-form-key]").forEach(u=>{u.addEventListener("click",()=>{this.selectedForm=u.dataset.formKey||"isolated",a()})}),e.querySelectorAll("[data-speak]").forEach(u=>{u.addEventListener("click",()=>{const p=u.dataset.speak||"";P.speakArabic(p,"m",n[p]||null)})});const d=e.querySelector("#trace-canvas");d&&(this.initTracingCanvas(d,l),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(d,l)}))};a()}initTracingCanvas(e,t){const r=e.getContext("2d");if(!r)return;const i=e.width,n=e.height;r.clearRect(0,0,i,n),r.save(),r.strokeStyle="rgba(15, 110, 86, 0.25)",r.setLineDash([8,6]),r.lineWidth=2,r.beginPath(),r.moveTo(32,n*.68),r.lineTo(i-32,n*.68),r.stroke(),r.setLineDash([]),r.fillStyle="rgba(15, 110, 86, 0.55)",r.font="600 13px Manrope, sans-serif",r.textAlign="right",r.fillText("← направление письма справа налево",i-36,26),r.fillStyle="rgba(15, 110, 86, 0.16)",r.font='700 126px "Noto Naskh Arabic", "Amiri", serif',r.textAlign="center",r.textBaseline="alphabetic",r.direction="rtl",r.fillText(t,i/2,n*.68),r.restore();let a=!1;const o=l=>{const d=e.getBoundingClientRect();return{x:(l.clientX-d.left)*e.width/d.width,y:(l.clientY-d.top)*e.height/d.height}};e.onpointerdown=l=>{a=!0,e.setPointerCapture(l.pointerId);const d=o(l);r.strokeStyle="#0f6e56",r.lineWidth=7,r.lineCap="round",r.lineJoin="round",r.beginPath(),r.moveTo(d.x,d.y)},e.onpointermove=l=>{if(!a)return;const d=o(l);r.lineTo(d.x,d.y),r.stroke()};const c=()=>{a=!1};e.onpointerup=c,e.onpointercancel=c}}class Kc{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;playingSectionId=null;activeLineId=null;mount(e,t){this.harakat=t.initialHarakat,this.tab="main",this.rootFilter=null;const{bundle:r}=t,i=r.lesson.lesson_type==="alphabet",n=r.sections.some(d=>d.kind==="dialog"),a=r.sections.some(d=>d.kind==="text")||r.lesson.lesson_type==="reading",o=i?"✍️ Буквы и пропись":a&&!n?"📜 Текст для чтения":a&&n?"📖 Диалог и текст":"📖 Диалог",c=new Map(t.characters.map(d=>[d.id,d])),l=()=>{P.stop(),this.playingSectionId=null,this.activeLineId=null;const d=[["main",o],["vocabulary",`🔤 Словарь (${r.words.length})`],["grammar","📐 Грамматика"],["exercises",`🧩 Упражнения (${r.exercises.length})`],["final_check","⭐ Итоговая проверка"]];e.innerHTML=`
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
            <span class="badge ok">${i?"Уровень 0 · Письменность":a&&!n?"📜 Книжное чтение · Связный текст":"Основной курс"} · ~${r.lesson.estimated_min} мин</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,30px)">${f(r.lesson.title)}</h1>
          ${r.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${f(N(r.lesson.title_ar,this.harakat))}</div>`:""}
          ${r.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${f(r.lesson.summary)}</p>`:""}
        </section>

        ${r.sources.length?this.renderIslamicSources(r.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${d.map(([p,h])=>`<button type="button" class="ltab ${this.tab===p?"active":""}" data-ltab="${p}">${h}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{P.stop(),t.onBack()}),e.querySelectorAll("[data-harakat]").forEach(p=>{p.addEventListener("click",()=>{this.harakat=p.dataset.harakat||"full",l()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,l()}),e.querySelectorAll("[data-ltab]").forEach(p=>{p.addEventListener("click",()=>{this.tab=p.dataset.ltab||"main",l()})}),e.querySelectorAll("[data-speak-source]").forEach(p=>{p.addEventListener("click",()=>{const h=p.dataset.speakSource||"",m=p.dataset.sourceAudio||null,v=p.dataset.sourceType==="quran";P.speakArabic(h,"m",m,!v)})});const u=e.querySelector("#lesson-tab-body");if(u)if(this.tab==="main")if(i){const p=r.sections.find(h=>h.kind==="alphabet");new Vc().mount(u,p?.config||{})}else this.renderDialogs(u,r,c);else this.tab==="vocabulary"?this.renderVocabulary(u,r,t.studentId):this.tab==="grammar"?this.renderGrammar(u,r):this.tab==="exercises"?new _t().mount(u,{exercises:r.exercises,harakatMode:this.harakat,finalCheckMode:!1}):this.tab==="final_check"&&this.renderFinalCheck(u,t)};l()}renderIslamicSources(e){return e.map(t=>{let r=t.title;if(t.source_type==="quran"&&t.surah_name_ru&&t.ayah_from){const i=t.ayah_to&&t.ayah_to!==t.ayah_from?`${t.ayah_from}–${t.ayah_to}`:`${t.ayah_from}`;r=`Священный Коран · Сура ${t.surah_number} «${t.surah_name_ru}», аят ${i}`}else t.source_type==="hadith"&&t.collection_name&&(r=`Хадис · ${t.collection_name}${t.hadith_number?`, № ${t.hadith_number}`:""} (${t.authenticity_grade==="sahih"?"достоверный — сахих":t.authenticity_grade||""})`);return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">✓ Источник проверен · Акыда ахлю-с-Сунна</span>
                ${t.source_type==="quran"?'<span class="badge">🎙 Чтец: шейх аль-Хусари</span>':""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${f(t.ar_text)}"
                data-source-audio="${f(t.audio_url||"")}"
                data-source-type="${f(t.source_type)}"
              >
                ${F} <span>Слушать</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${f(N(t.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${f(t.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${f(r)}</div>
          </aside>
        `}).join("")}renderDialogs(e,t,r){const i=t.sections.filter(l=>l.kind==="dialog"||l.kind==="text"),n=t.lesson.lesson_type==="reading",a=i.length>0?i.map(l=>({id:l.id,kind:l.kind==="text"||n?"text":"dialog",title:l.title,titleAr:l.title_ar,lines:t.lines.filter(d=>d.section_id===l.id)})):[{id:0,kind:n?"text":"dialog",title:n?"Текст для чтения":"Диалог урока",titleAr:null,lines:t.lines}],o=a.every(l=>l.kind==="text"),c=()=>{e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${o?"Читайте связный арабский абзац справа налево как страницу книги: нажмите на любое предложение для его озвучки или включите чтение всего текста с живой подсветкой.":"Нажмите на любую реплику или предложение, чтобы услышать их отдельно, или включите последовательное прослушивание с подсветкой."}
        </p>
        ${a.map(l=>l.kind==="text"?`
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${f(l.title)}</h3>
                      ${l.titleAr?`<div class="ar small muted">${f(N(l.titleAr,this.harakat))}</div>`:""}
                    </div>
                    <div class="row" style="gap:8px">
                      ${this.showTranslation?`
                        <div class="seg-group" role="group" aria-label="Вид перевода текста">
                          <button type="button" class="seg-btn ${this.readingTrMode==="paragraph"?"active":""}" data-tr-mode="paragraph">Абзацем</button>
                          <button type="button" class="seg-btn ${this.readingTrMode==="sentences"?"active":""}" data-tr-mode="sentences">По предложениям</button>
                        </div>
                      `:""}
                      <button type="button" class="btn sm ${this.playingSectionId===l.id?"gold":""}" data-play-scene="${l.id}">
                        ${this.playingSectionId===l.id?`${jr} <span>Остановить</span>`:`${Pr} <span>Прослушать весь текст</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${l.lines.map((d,u)=>`
                            <div class="reading-sentence-row ${this.activeLineId===d.id?"speaking":""}" data-line-id="${d.id}">
                              <div class="reading-sentence-num">${u+1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${f(N(d.ar_vocalized,this.harakat))}</div>
                                <div class="reading-ru-line">${f(d.ru)}</div>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `:`
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${l.lines.map(d=>`<span class="reading-sentence ${this.activeLineId===d.id?"speaking":""}" data-line-id="${d.id}" title="Нажмите, чтобы прослушать это предложение">${f(N(d.ar_vocalized,this.harakat))}</span>`).join(" ")}
                      </div>
                      ${this.showTranslation?`
                        <div class="reading-divider" aria-hidden="true"><span>✦ Перевод текста ✦</span></div>
                        <div class="reading-tr-prose">
                          ${l.lines.map(d=>`<span class="reading-tr-sentence ${this.activeLineId===d.id?"speaking":""}" data-line-id="${d.id}">${f(d.ru)}</span>`).join(" ")}
                        </div>
                      `:""}
                    </div>
                  `}
                </article>
              `:`
              <div class="card" style="margin-bottom:16px">
                <div class="row" style="justify-content:space-between;margin-bottom:14px">
                  <div>
                    <h3 style="margin:0">${f(l.title)}</h3>
                    ${l.titleAr?`<div class="ar small muted">${f(N(l.titleAr,this.harakat))}</div>`:""}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId===l.id?"gold":""}" data-play-scene="${l.id}">
                    ${this.playingSectionId===l.id?`${jr} <span>Остановить</span>`:`${Pr} <span>Прослушать весь диалог</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${l.lines.map(d=>{const u=d.character_id?r.get(d.character_id):void 0,p=u?.name_ru||"",h=d.speaker_name_ar||u?.name_ar||"",m=this.activeLineId===d.id;return`
                        <div class="dlg-line slot-${d.speaker_slot} ${m?"speaking":""}" data-line-id="${d.id}">
                          <div class="dlg-avatar slot-${d.speaker_slot}">
                            <span class="ar">${f((h||"أ").slice(0,1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${f(p)}</span>
                              ${h?`<span class="ar small muted">${f(N(h,this.harakat))}</span>`:""}
                            </div>
                            <div class="ar dlg-ar">${f(N(d.ar_vocalized,this.harakat))}</div>
                            ${this.showTranslation?`<div class="dlg-ru">${f(d.ru)}</div>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `).join("")}
      `,e.querySelectorAll("[data-tr-mode]").forEach(l=>{l.addEventListener("click",()=>{this.readingTrMode=l.dataset.trMode||"paragraph",c()})}),e.querySelectorAll("[data-line-id]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.lineId),u=t.lines.find(p=>p.id===d);u&&(this.playingSectionId=null,this.activeLineId=u.id,c(),P.speakArabic(u.ar_vocalized,u.voice,u.audio_url).then(()=>{this.activeLineId===u.id&&(this.activeLineId=null,c())}))})}),e.querySelectorAll("[data-play-scene]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.playScene);if(this.playingSectionId===d){P.stop(),this.playingSectionId=null,this.activeLineId=null,c();return}const u=a.find(p=>p.id===d);u&&(this.playingSectionId=d,P.playDialogSequence(u.lines,p=>{this.activeLineId=p,p===null&&(this.playingSectionId=null),c()}))})})};c()}renderVocabulary(e,t,r){const i=[...new Set(t.words.map(o=>o.root).filter(o=>!!o))],n=this.rootFilter?t.words.filter(o=>o.root===this.rootFilter):t.words,a=Bs();e.innerHTML=`
      ${i.length?`
        <div class="card" style="margin-bottom:14px">
          <div class="small muted" style="font-weight:700;margin-bottom:8px">🌿 Навигатор арабских корней урока (нажмите, чтобы увидеть однокоренные слова):</div>
          <div class="row">
            <button type="button" class="seg-btn ${this.rootFilter===null?"active":""}" data-root="">Все слова (${t.words.length})</button>
            ${i.map(o=>`<button type="button" class="seg-btn ${this.rootFilter===o?"active":""}" data-root="${f(o)}"><span class="ar">${f(o)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${n.map(o=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${o.part_of_speech?`<span class="badge">${f(Us(o.part_of_speech))}</span>`:""}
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
                  ${F}
                </button>
              </div>
            </div>

            <div class="ar vocab-ar">${f(N(o.ar_vocalized,this.harakat))}</div>
            ${o.transcription?`<div class="small muted">[${f(o.transcription)}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${f(o.ru)}</div>`:""}

            <div class="vocab-meta">
              ${o.plural_ar?`<div><span class="muted">Мн. ч.:</span> <span class="ar" style="font-size:18px">${f(N(o.plural_ar,this.harakat))}</span></div>`:""}
              ${o.root?`<div><span class="muted">Корень:</span> <button type="button" class="link-chip ar" data-root="${f(o.root)}">${f(o.root)}</button></div>`:""}
            </div>

            ${o.grammar_notes?`<p class="small muted" style="margin:8px 0 0">${f(o.grammar_notes)}</p>`:""}

            ${o.examples.length?`
              <div class="vocab-examples">
                ${o.examples.map(c=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${f(c.ar_vocalized)}" data-speak-we-url="${f(c.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${f(N(c.ar_vocalized,this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${F}</span>
                    </div>
                    ${this.showTranslation?`<div class="small muted">${f(c.ru)}</div>`:""}
                  </div>
                `).join("")}
              </div>
            `:""}
          </article>
        `).join("")}
      </div>
    `,e.querySelectorAll("[data-root]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.root||"";this.rootFilter=c||null,this.renderVocabulary(e,t,r)})}),e.querySelectorAll("[data-fav-word]").forEach(o=>{o.addEventListener("click",async()=>{const c=Number(o.dataset.favWord),l=await Fi(r,c,a.has(c));l?a.add(c):a.delete(c),o.textContent=l?"★":"☆",o.classList.toggle("fav-active",l)})}),e.querySelectorAll("[data-speak-word]").forEach(o=>{o.addEventListener("click",()=>{const c=Number(o.dataset.speakWord),l=t.words.find(d=>d.id===c);l&&P.speakArabic(l.ar_vocalized,"m",l.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.speakWe||"",l=o.dataset.speakWeUrl||null;P.speakArabic(c,"m",l)})})}renderGrammar(e,t){if(!t.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=t.grammar.map(r=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${f(r.title)}</h2>
        ${r.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${f(r.title_ar)}</div>`:""}
        <div class="gram-prose">${kl(r.explanation_md)}</div>

        ${(r.tables_json||[]).map(i=>`
          <div class="table-wrap" style="margin-top:16px">
            ${i.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${f(i.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${i.headers.map(n=>`<th>${f(n)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${i.rows.map(n=>`<tr>${n.map(a=>/[\u0600-\u06FF]/.test(a)?`<td class="ar" style="font-size:20px">${f(N(a,this.harakat))}</td>`:`<td>${f(a)}</td>`).join("")}</tr>`).join("")}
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
                  <div class="ar" style="font-size:20px">${f(i.left)}</div>
                  <div style="font-weight:800;color:var(--brand)">↔</div>
                  <div class="ar" style="font-size:20px">${f(i.right)}</div>
                </div>
                <div class="small muted" style="margin-top:6px">${f(i.note)}</div>
              </div>
            `).join("")}
          </div>
        `:""}

        ${(r.examples_json||[]).length?`
          <h3 style="margin:18px 0 8px">Примеры с озвучкой</h3>
          <div class="list-stack">
            ${r.examples_json.map(i=>`
              <div class="gram-example" data-speak-gram="${f(i.ar)}" data-speak-gram-url="${f(i.audio_url||"")}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${f(N(i.ar,this.harakat))}</div>
                  <span class="muted">${F}</span>
                </div>
                <div class="muted small">${f(i.ru)}</div>
              </div>
            `).join("")}
          </div>
        `:""}
      </section>
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(r=>{r.addEventListener("click",()=>{P.speakArabic(r.dataset.speakGram||"","m",r.dataset.speakGramUrl||null)})})}renderFinalCheck(e,t){const r=t.bundle.exercises.filter(i=>i.type!=="pronunciation_repeat");e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">⭐ Итоговая проверка урока без подсказок</h3>
        <p class="small muted" style="margin:0 0 12px">
          Вопросы идут подряд без подсказок и без раскрытия ответов до завершения. Результат сохраняется, а в конце вы увидите полный разбор всех ошибок. При результате от <b>90%</b> урок получает золотой статус.
        </p>
        <button type="button" class="btn gold" id="start-final-check">Начать проверку (${r.length} заданий)</button>
      </div>
      <div id="final-runner-slot"></div>
    `,e.querySelector("#start-final-check")?.addEventListener("click",()=>{const i=e.querySelector("#final-runner-slot");i&&new _t().mount(i,{exercises:r,harakatMode:this.harakat,finalCheckMode:!0,onComplete:async(n,a)=>{await wl(t.studentId,t.bundle.lesson.id,n,a.map(o=>({prompt:o.prompt,yours:o.yours,expected:o.expected}))),t.onProgressUpdated()}})})}}const si='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';async function Gc(s){document.getElementById("ar-notif-backdrop")?.remove();const e=document.createElement("div");e.id="ar-notif-backdrop",e.className="settings-backdrop",e.innerHTML=`
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top">✕</button>
      </div>
      <div id="notif-body-slot">
        <p class="small muted">Загрузка уведомлений…</p>
      </div>
    </div>
  `,document.body.appendChild(e);const t=()=>{e.remove()};e.addEventListener("click",a=>{a.target===e&&t()}),e.querySelector("#notif-close-top")?.addEventListener("click",t);const r=e.querySelector("#notif-body-slot");if(!r)return;let i=[];const n=()=>{const a=i.filter(o=>!o.read_at).length;if(s.onUnreadChanged(a),!i.length){r.innerHTML=`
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
        ${i.map(o=>{const c=!o.read_at;return`
              <div
                class="notif-card ${c?"unread":""}"
                data-notif-id="${f(o.message_id)}"
                style="padding:12px 14px;border-radius:14px;border:1.5px solid ${c?"var(--brand)":"var(--border)"};background:${c?"var(--brand-soft)":"var(--bg)"}"
              >
                <div class="row" style="justify-content:space-between;margin-bottom:4px">
                  <div class="row" style="gap:6px">
                    ${c?'<span class="badge ok">Новое</span>':""}
                    ${o.audience_label?`<span class="badge">${f(o.audience_label)}</span>`:""}
                  </div>
                  <span class="small muted">${new Date(o.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}</span>
                </div>
                <div style="font-weight:800;margin-bottom:4px">${f(o.title)}</div>
                ${o.body?`<div class="small" style="white-space:pre-wrap;opacity:.92">${f(o.body)}</div>`:""}
                ${o.assignment_id?`<div style="margin-top:8px">
                         <button type="button" class="btn sm" data-goto-hw="${f(o.message_id)}">Открыть задание →</button>
                       </div>`:o.audience_label&&o.audience_label.includes("эфир")||o.body.includes("#live")?`<div style="margin-top:8px">
                         <button type="button" class="btn gold sm" data-goto-live="${f(o.message_id)}">📹 Войти в прямой эфир →</button>
                       </div>`:""}
              </div>
            `}).join("")}
      </div>
      <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
    `,r.querySelector("#notif-done-btn")?.addEventListener("click",t),r.querySelector("#notif-read-all")?.addEventListener("click",async()=>{await Fc();const o=new Date().toISOString();i=i.map(c=>({...c,read_at:c.read_at||o})),n()}),r.querySelectorAll("[data-notif-id]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.notifId||"",l=i.find(d=>d.message_id===c);l&&!l.read_at&&(l.read_at=new Date().toISOString(),await ms(c),n())})}),r.querySelectorAll("[data-goto-hw]").forEach(o=>{o.addEventListener("click",async c=>{c.stopPropagation();const l=o.dataset.gotoHw||"";await ms(l),s.onUnreadChanged(i.filter(d=>!d.read_at&&d.message_id!==l).length),t(),s.onOpenHomework()})}),r.querySelectorAll("[data-goto-live]").forEach(o=>{o.addEventListener("click",async c=>{c.stopPropagation();const l=o.dataset.gotoLive||"";await ms(l),s.onUnreadChanged(i.filter(d=>!d.read_at&&d.message_id!==l).length),t(),s.onOpenLive&&s.onOpenLive()})})};try{i=await Bc(s.studentId),n()}catch(a){r.innerHTML=`<p class="small muted">Не удалось загрузить уведомления: ${f(a.message)}</p>`}}function Jc(s,e){const t=e.overview,r=t?.lessons??[],i=t?.chapters??[],n=t?.modules??[],a=t?.levels??[],o=ts();let c=e.selectedLevelId;if(c===null||!a.some(h=>h.id===c)){const h=e.profile?.current_level_id?a.find(g=>g.id===e.profile?.current_level_id):void 0,m=a.find(g=>g.number===1&&n.some(w=>w.level_id===g.id)),v=a.find(g=>n.some(w=>w.level_id===g.id));c=(h??m??v??a[0])?.id??null}const l=e.activeModuleId!==null?n.find(h=>h.id===e.activeModuleId):void 0;if(l){const h=a.find(_=>_.id===l.level_id),m=i.filter(_=>_.module_id===l.id),v=m.flatMap(_=>r.filter($=>$.chapter_id===_.id)),g=v.filter(_=>!!o[_.id]).length,w=v.length>0?Math.round(g/v.length*100):0,b=Array.isArray(l.objectives)?l.objectives:[];s.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${f(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">← Все модули</button>
        <div class="row" style="gap:8px">
          ${h?`<span class="badge">${f(h.code)} · ${f(h.title)}</span>`:""}
          <span class="badge ok">Пройдено: ${g} из ${v.length} (${w}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${f(l.title)}</h1>
        ${l.title_ar?`<div class="ar" style="font-size:24px;color:var(--brand)">${f(l.title_ar)}</div>`:""}
        ${l.description?`<p class="small muted" style="margin:8px 0 0">${f(l.description)}</p>`:""}
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${w}%"></div>
        </div>
        ${b.length>0?`
          <details class="mod-objectives">
            <summary class="small">Цели обучения модуля (${b.length})</summary>
            <ul>
              ${b.map(_=>`<li class="small muted">${f(String(_))}</li>`).join("")}
            </ul>
          </details>
        `:""}
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${m.map(_=>{const $=r.filter(x=>x.chapter_id===_.id),L=$.filter(x=>!!o[x.id]).length;return`
              <section class="card chapter-group-card">
                <div class="chapter-group-head">
                  <div>
                    <div class="chapter-group-title">${f(_.title)}</div>
                    ${_.theme?`<div class="small muted">${f(_.theme)}</div>`:""}
                  </div>
                  <span class="badge ${L===$.length&&$.length>0?"ok":""}">
                    ${L}/${$.length} ур.
                  </span>
                </div>

                <div class="list-stack" style="margin-top:10px">
                  ${$.map(x=>{const T=o[x.id],R=x.lesson_type==="alphabet"?"Пропись":x.lesson_type==="reading"?"Текст":"Диалог";return`
                        <button type="button" class="lesson-row-btn" data-study-lesson="${x.id}">
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${R}</span>
                              <span class="small muted">~${x.estimated_min} мин</span>
                              ${T?T.golden?`<span class="badge ok">Золотой · ${T.best_score}%</span>`:`<span class="badge">${T.best_score}%</span>`:""}
                            </div>
                            <div class="lesson-row-title">${f(x.title)}</div>
                            ${x.title_ar?`<div class="ar small muted lesson-row-ar">${f(x.title_ar)}</div>`:""}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">→</span>
                        </button>
                      `}).join("")}
                </div>
              </section>
            `}).join("")}
      </div>
    `,s.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),s.querySelectorAll("[data-study-lesson]").forEach(_=>{_.addEventListener("click",()=>{const $=Number(_.dataset.studyLesson),L=r.find(x=>x.id===$);L&&e.onOpenLesson(L)})});return}const d=a.find(h=>h.id===c)??a[0],u=d?n.filter(h=>h.level_id===d.id):[],p=u.flatMap(h=>i.filter(m=>m.module_id===h.id).flatMap(m=>r.filter(v=>v.chapter_id===m.id)));s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${f(e.flash)}</div>`:""}

    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">Обучение и учебная программа</h1>
        <p class="small muted" style="margin:0">Выберите уровень обучения и откройте нужный модуль для прохождения уроков.</p>
      </div>
    </div>

    <div class="level-switcher-wrap" style="margin-top:12px">
      <div class="level-pills" role="tablist" aria-label="Уровни программы">
        ${a.map(h=>{const m=n.filter(w=>w.level_id===h.id).length,v=d?.id===h.id,g=h.status==="published"&&m>0;return`
              <button
                type="button"
                role="tab"
                aria-selected="${v}"
                class="level-pill ${v?"active":""} ${g?"":"soon"}"
                data-study-level="${h.id}"
              >
                <span class="level-pill-code">${f(h.code)}</span>
                <span class="level-pill-name">${f(h.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
                ${g?`<span class="level-pill-cnt">${m} мод.</span>`:'<span class="level-pill-cnt">Скоро</span>'}
              </button>
            `}).join("")}
      </div>
    </div>

    ${d?`
      <div class="active-level-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ${d.status==="published"&&u.length>0?"ok":""}">
              ${d.cefr_hint?f(d.cefr_hint)+" · ":""}${d.status==="published"&&u.length>0?`${p.length} уроков в программе`:"В разработке"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${Ni(d.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${f(d.title)}</h2>
          ${d.description?`<p class="small muted" style="margin:4px 0 0">${f(d.description)}</p>`:""}
        </div>
      </div>

      ${u.length>0?`
        <div class="modules-grid">
          ${u.map(h=>{const m=i.filter(_=>_.module_id===h.id),v=m.flatMap(_=>r.filter($=>$.chapter_id===_.id)),g=v.filter(_=>!!o[_.id]).length,w=v.filter(_=>!!o[_.id]?.golden).length,b=v.length>0?Math.round(g/v.length*100):0;return`
                <button type="button" class="card module-card" data-study-module="${h.id}">
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${m.length} гл. · ${v.length} ур.</span>
                    ${w>0?`<span class="badge ok">Золотых: ${w}</span>`:g>0?`<span class="badge ok">${b}%</span>`:`<span class="small muted">Модуль ${h.number}</span>`}
                  </div>
                  <div class="module-card-title">${f(h.title)}</div>
                  ${h.title_ar?`<div class="ar module-card-ar">${f(h.title_ar)}</div>`:""}
                  ${h.description?`<p class="small muted module-card-desc">${f(h.description)}</p>`:""}

                  <div class="module-card-footer">
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${b}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">Пройдено: <b>${g}</b> из ${v.length}</span>
                      <span class="module-card-cta">Открыть уроки →</span>
                    </div>
                  </div>
                </button>
              `}).join("")}
        </div>
      `:`
        <div class="card" style="margin-top:12px">
          <p class="muted" style="margin:0">
            Модули для <b>${f(d.title)}</b> готовятся к публикации по утверждённой методической программе. Выберите уровни <b>L0</b> или <b>L1</b> выше.
          </p>
        </div>
      `}
    `:""}
  `,s.querySelectorAll("[data-study-level]").forEach(h=>{h.addEventListener("click",()=>{e.onSelectLevel(Number(h.dataset.studyLevel))})}),s.querySelectorAll("[data-study-module]").forEach(h=>{h.addEventListener("click",()=>{e.onSelectModule(Number(h.dataset.studyModule)),window.scrollTo(0,0)})})}const vs={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function Qc(s,e){s.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let t;try{t=await Yr()}catch(u){s.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${f(u.message)}</p></div>`;return}const r={male:{mode:t.male.mode,selected:new Set(t.male.students.filter(u=>u.on).map(u=>u.id)),query:"",inviteText:"",dirty:!1},female:{mode:t.female.mode,selected:new Set(t.female.students.filter(u=>u.on).map(u=>u.id)),query:"",inviteText:"",dirty:!1}};let i=null;const n=u=>{const p=r[u],h=t[u].students;return[p.mode==="all"?h.length:h.filter(v=>p.selected.has(v.id)).length,h.length]},a=u=>{const[p,h]=n(u);return h===0?"В этом отделении пока нет учеников":p>0?`Доступ к эфиру и ссылку получат: ${p} из ${h}`:"Никто из отделения не получит доступ к эфиру"},o=`${window.location.origin}${window.location.pathname}#live`,c=u=>{const p=r[u],h=t[u].students,m=p.mode==="selected",[v]=n(u),g=p.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${u}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${f(vs[u])}</h3>
          <span class="badge ${v>0?"ok":""}">${v} уч.</span>
        </div>

        <div class="row" style="gap:8px;margin-bottom:12px">
          <button
            type="button"
            class="seg-btn ${m?"":"active"}"
            data-lv-mode="${u}"
            data-val="all"
          >
            Всем ученикам класса
          </button>
          <button
            type="button"
            class="seg-btn ${m?"active":""}"
            data-lv-mode="${u}"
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
              data-lv-search="${u}"
              value="${f(p.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${u}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${u}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${u}">
            ${h.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':h.map(w=>{const b=g&&!w.name.toLowerCase().includes(g);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${f(w.name.toLowerCase())}"
                          ${b?"hidden":""}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${u}"
                            value="${f(w.id)}"
                            ${p.selected.has(w.id)?"checked":""}
                          />
                          <span style="font-weight:700;flex:1">${f(w.name)}</span>
                          <span class="badge">${f(w.group)}</span>
                        </label>
                      `}).join("")}
          </div>
        `:`<p class="small muted" style="margin:0 0 10px">
                 Доступ к прямому эфиру открыт всем ученикам групп этого отделения, включая новых участников.
               </p>`}

        <div
          class="small"
          data-lv-counter="${u}"
          style="font-weight:700;margin:10px 0;color:${v>0?"var(--ok)":"var(--danger)"}"
        >
          ${f(a(u))}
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
              value="${f(p.inviteText)}"
            />
          </div>
          <button
            type="button"
            class="btn gold sm"
            data-lv-send="${u}"
            style="width:100%"
            ${v>0&&!p.dirty?"":"disabled"}
          >
            ${p.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${v} уч.`}
          </button>
        </div>
      </section>
    `},l=u=>{const p=r[u],[h]=n(u),m=s.querySelector(`[data-lv-counter="${u}"]`);m&&(m.textContent=a(u),m.style.color=h>0?"var(--ok)":"var(--danger)");const v=s.querySelector(`[data-lv-save="${u}"]`);v&&(v.disabled=!p.dirty,v.textContent=p.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const g=s.querySelector(`[data-lv-send="${u}"]`);g&&(g.disabled=!(h>0&&!p.dirty),g.textContent=p.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${h} уч.`)},d=()=>{s.innerHTML=`
      ${i?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${f(i)}</b></div>`:""}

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
    `,s.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),s.querySelectorAll("[data-lv-mode]").forEach(u=>{u.addEventListener("click",()=>{const p=u.dataset.lvMode,h=u.dataset.val;r[p].mode!==h&&(r[p].mode=h,r[p].dirty=!0,d())})}),s.querySelectorAll("[data-lv-search]").forEach(u=>{u.addEventListener("input",()=>{const p=u.dataset.lvSearch;r[p].query=u.value;const h=u.value.trim().toLowerCase();s.querySelectorAll(`[data-lv-list="${p}"] .lv-student-row`).forEach(m=>{const v=m.dataset.stName||"";m.hidden=!!h&&!v.includes(h)})})}),s.querySelectorAll("[data-lv-msg]").forEach(u=>{u.addEventListener("input",()=>{const p=u.dataset.lvMsg;r[p].inviteText=u.value})}),s.querySelectorAll("[data-lv-check]").forEach(u=>{u.addEventListener("change",()=>{const p=u.dataset.lvCheck;u.checked?r[p].selected.add(u.value):r[p].selected.delete(u.value),r[p].dirty=!0,l(p)})}),s.querySelectorAll("[data-lv-bulk]").forEach(u=>{u.addEventListener("click",()=>{const p=u.dataset.sec,h=u.dataset.lvBulk==="all";s.querySelectorAll(`[data-lv-list="${p}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(m=>{m.checked=h,h?r[p].selected.add(m.value):r[p].selected.delete(m.value)}),r[p].dirty=!0,l(p)})}),s.querySelectorAll("[data-lv-save]").forEach(u=>{u.addEventListener("click",async()=>{const p=u.dataset.lvSave,h=r[p];u.disabled=!0,u.textContent="Сохранение…";try{await pc(p,h.mode,[...h.selected]),t=await Yr(),h.mode=t[p].mode,h.selected=new Set(t[p].students.filter(m=>m.on).map(m=>m.id)),h.dirty=!1,i=`✓ Настройки допуска к эфиру (${vs[p]}) сохранены.`,d()}catch(m){i=`Ошибка сохранения: ${m.message}`,d()}})}),s.querySelectorAll("[data-lv-send]").forEach(u=>{u.addEventListener("click",async()=>{const p=u.dataset.lvSend,h=r[p],[m]=n(p);if(!(h.dirty||m===0)&&window.confirm(`Отправить приглашение на прямой эфир (${m} уч. · ${vs[p]})?`)){u.disabled=!0,u.textContent="Отправка…";try{const v=h.inviteText.trim(),g=(v?`${v}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${o}`,w=await fc({title:"🔴 Прямой эфир урока в Видеоклассе",body:g,section:p});h.inviteText="",i=`✓ Приглашение на эфир отправлено допущенным ученикам (${w} уч.).`,d()}catch(v){i=`Ошибка рассылки: ${v.message}`,d()}}})})};d()}class Yc{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,t){const r=t.profile?.role==="admin";if(!(r||t.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let n=[],a=[],o=[],c={quiz:[],written:[]},l={},d=[];const u=async()=>{n=await kc(t.userId,r);const m=n.filter(v=>!v.archived_at);if((!this.selectedGroupId||!n.some(v=>v.id===this.selectedGroupId))&&(this.selectedGroupId=m[0]?.id??n[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?a=await ti(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(a=await ti(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(o=await Tc(this.selectedGroupId),this.selectedAssignmentId&&!o.some(v=>v.id===this.selectedAssignmentId)?this.selectedAssignmentId=o[0]?.id??null:!this.selectedAssignmentId&&o.length>0&&(this.selectedAssignmentId=o[0].id),this.selectedAssignmentId){c=await Lc(this.selectedAssignmentId),l={};for(const v of c.written)v.files?.length&&(l[v.id]=await zi(v.files))}else c={quiz:[],written:[]},l={};this.subTab==="messages"&&(d=await Pc(t.userId))},p=async()=>{try{await u(),h()}catch(m){this.flash=`Ошибка: ${m.message}`,h()}},h=()=>{const m=t.overview?.levels??[],v=(t.overview?.lessons??[]).filter(b=>b.status==="published"),g=n.find(b=>b.id===this.selectedGroupId)??null;e.innerHTML=`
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
                 <b>${f(this.flash)}</b>
               </div>`:""}

        <div id="teacher-sub-slot"></div>
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>t.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>t.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>t.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(b=>{b.addEventListener("click",()=>{this.subTab=b.dataset.tTab||"groups",this.flash=null,p()})});const w=e.querySelector("#teacher-sub-slot");w&&(this.subTab==="groups"?this.renderGroupsTab(w,n,m,t.userId,p):this.subTab==="gradebook"?this.renderGradebookTab(w,n,g,a,p):this.subTab==="homework"?this.renderHomeworkTab(w,n,g,v,o,c,l,p):this.subTab==="live_audience"?Qc(w,{onEnterLiveClassroom:()=>{t.onOpenLiveClassroom&&t.onOpenLiveClassroom()}}):this.renderMessagesTab(w,n,a,d,p))};await p()}renderGroupsTab(e,t,r,i,n){e.innerHTML=`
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
                  ${r.map(a=>`<option value="${a.id}">${f(a.title)}</option>`).join("")}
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
                    <span class="badge ${c?"":"ok"}">${c?"В архиве":f(Ls(a.section))}</span>
                    <span class="small muted">${new Date(a.created_at).toLocaleDateString("ru-RU")}</span>
                  </div>
                  <h3 style="margin:0 0 4px">${f(a.name)}</h3>
                  <div class="small muted" style="margin-bottom:12px">
                    Уровень: <b>${f(o?.title||"Любой уровень")}</b>
                  </div>

                  <div style="padding:10px 12px;border-radius:12px;background:var(--bg);border:1.5px dashed var(--brand);margin-bottom:12px">
                    <div class="small muted">Код приглашения для учеников:</div>
                    <div class="row" style="justify-content:space-between;margin-top:4px">
                      <code style="font-size:22px;font-weight:800;letter-spacing:2px;color:var(--brand)">${f(a.invite_code)}</code>
                      <div class="row" style="gap:6px">
                        <button type="button" class="btn outline sm" data-copy-code="${f(a.invite_code)}">Копировать</button>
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
    `,e.querySelector("#form-create-group")?.addEventListener("submit",async a=>{a.preventDefault();const o=new FormData(a.target),c=String(o.get("name")||"").trim(),l=String(o.get("section")||""),d=l==="male"||l==="female"?l:null,u=String(o.get("level_id")||""),p=u?Number(u):null;if(c)try{const h=await $c({teacherId:i,name:c,section:d,currentLevelId:p});this.selectedGroupId=h.id,this.flash=`✓ Группа «${h.name}» создана! Код приглашения для учеников: ${h.invite_code}`,await n()}catch(h){this.flash=`Ошибка создания группы: ${h.message}`,await n()}}),e.querySelectorAll("[data-copy-code]").forEach(a=>{a.addEventListener("click",async()=>{const o=a.dataset.copyCode||"";try{await navigator.clipboard.writeText(o),a.textContent="✓ Скопировано",window.setTimeout(()=>{a.textContent="Копировать"},1500)}catch{this.flash=`Код приглашения: ${o}`,await n()}})}),e.querySelectorAll("[data-regen-code]").forEach(a=>{a.addEventListener("click",async()=>{const o=a.dataset.regenCode||"";if(!o)return;const c=await xc(o);this.flash=`✓ Выпущен новый код приглашения группы: ${c}`,await n()})}),e.querySelectorAll("[data-open-gradebook]").forEach(a=>{a.addEventListener("click",()=>{this.selectedGroupId=a.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,n()})}),e.querySelectorAll("[data-open-hw]").forEach(a=>{a.addEventListener("click",()=>{this.selectedGroupId=a.dataset.openHw||null,this.subTab="homework",this.flash=null,n()})}),e.querySelectorAll("[data-toggle-archive]").forEach(a=>{a.addEventListener("click",async()=>{const o=a.dataset.toggleArchive||"",c=a.dataset.archived==="1";await Sc(o,{archived_at:c?null:new Date().toISOString()}),this.flash=c?"Группа возвращена из архива.":"Группа перенесена в архив.",await n()})})}renderGradebookTab(e,t,r,i,n){if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const a=i.reduce((l,d)=>l+d.words_learned,0),o=i.length?Math.round(a/i.length):0,c=i.reduce((l,d)=>l+d.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${t.map(l=>`<option value="${l.id}" ${l.id===r?.id?"selected":""}>${f(l.name)} · код ${f(l.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${r?`<span class="badge ok">Код входа: ${f(r.invite_code)} · ${f(Ls(r.section))}</span>`:""}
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
                 Передайте ученикам код приглашения <b>${f(r?.invite_code||"")}</b> — после ввода кода в Личном кабинете они появятся в этом журнале.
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
                    <b>${f(l.full_name||"Ученик")}</b>
                    <div class="small muted">В группе с ${new Date(l.joined_at).toLocaleDateString("ru-RU")}</div>
                  </td>
                  <td><span class="badge">${f(l.level_title||"Уровень 0")}</span></td>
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
                    ${l.last_active?`<div class="small muted">был(а): ${f(l.last_active)}</div>`:""}
                  </td>
                  <td>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" data-dm-student="${l.student_id}" data-dm-name="${f(l.full_name||"Ученик")}">✉️</button>
                      <button type="button" class="btn outline sm" title="Исключить из группы" data-kick-student="${l.student_id}" data-kick-name="${f(l.full_name||"Ученик")}">✕</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      `}
    `,e.querySelector("#gb-group-select")?.addEventListener("change",l=>{this.selectedGroupId=l.target.value||null,n()}),e.querySelectorAll("[data-dm-student]").forEach(l=>{l.addEventListener("click",()=>{this.dmTargetStudent={id:l.dataset.dmStudent||"",name:l.dataset.dmName||"Ученик"},this.subTab="messages",n()})}),e.querySelectorAll("[data-kick-student]").forEach(l=>{l.addEventListener("click",async()=>{if(!r)return;const d=l.dataset.kickStudent||"",u=l.dataset.kickName||"Ученик";window.confirm(`Исключить ученика «${u}» из группы «${r.name}»?`)&&(await Ec(r.id,d),this.flash=`Ученик «${u}» удалён из группы.`,await n())})})}renderHomeworkTab(e,t,r,i,n,a,o,c){if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const l=n.find(d=>d.id===this.selectedAssignmentId)??null;e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Группа для домашних заданий:</label>
            <select id="hw-group-select" class="admin-select">
              ${t.map(d=>`<option value="${d.id}" ${d.id===r?.id?"selected":""}>${f(d.name)}</option>`).join("")}
            </select>
          </div>
          <span class="badge">Всего заданий группы: ${n.length}</span>
        </div>

        <details style="margin-top:12px">
          <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
            + Назначить новое домашнее задание группе «${f(r?.name||"")}»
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
                  ${Object.keys(Oe).map(d=>`<option value="${d}">${f(Oe[d])}</option>`).join("")}
                </select>
              </div>
            </div>

            <div class="grid" style="margin-top:0">
              <div class="field">
                <label class="small">Привязка к уроку (необязательно)</label>
                <select name="lesson_id" class="admin-select">
                  <option value="">По всему уровню группы</option>
                  ${i.map(d=>`<option value="${d.id}">${f(d.title)}</option>`).join("")}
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

      ${n.length===0?'<div class="card"><p class="small muted" style="margin:0">Для этой группы пока не назначено ни одного домашнего задания. Нажмите «+ Назначить новое домашнее задание» выше.</p></div>':`
        <div class="srs-top-cards">
          <!-- Левая колонка: список заданий -->
          <section class="card">
            <h3 style="margin:0 0 10px">Задания группы</h3>
            <div class="list-stack">
              ${n.map(d=>{const u=d.id===l?.id,p=i.find(h=>h.id===d.lesson_id);return`
                    <div class="admin-item-row" style="cursor:pointer;border-color:${u?"var(--brand)":"var(--border)"};background:${u?"var(--brand-soft)":"var(--bg)"}" data-pick-asg="${d.id}">
                      <div>
                        <div class="row" style="gap:6px;margin-bottom:4px">
                          <span class="badge">${f(Oe[d.type]||d.type)}</span>
                          ${d.due_date?`<span class="small muted">до ${f(d.due_date)}</span>`:""}
                        </div>
                        <b>${f(d.title)}</b>
                        ${p?`<div class="small muted">Урок: ${f(p.title)}</div>`:""}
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
                <span class="badge ok">${f(Oe[l.type])}</span>
                ${l.due_date?`<span class="small muted">Срок: <b>${f(l.due_date)}</b></span>`:""}
              </div>
              <h3 style="margin:0 0 6px">${f(l.title)}</h3>
              ${l.instructions?`<p class="small muted" style="margin:0 0 14px">${f(l.instructions)}</p>`:""}

              ${l.type==="written"?this.renderWrittenSubmissionsReview(a.written,o):this.renderQuizSubmissionsReview(a.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",d=>{this.selectedGroupId=d.target.value||null,this.selectedAssignmentId=null,c()}),e.querySelector("#form-create-hw")?.addEventListener("submit",async d=>{if(d.preventDefault(),!r)return;const u=new FormData(d.target),p=String(u.get("title")||"").trim(),h=String(u.get("type")||"written")||"written",m=String(u.get("lesson_id")||""),v=m?Number(m):null,g=Number(u.get("question_count")||8),w=String(u.get("due_date")||"").trim()||null,b=String(u.get("instructions")||"").trim(),_=String(u.get("ref_body")||"").trim(),$=u.get("notify")!==null;if(!p)return;const L=await Ac({groupId:r.id,lessonId:v,title:p,type:h,questionCount:g,instructions:b,dueDate:w,refBody:_,notify:$});this.selectedAssignmentId=L.id,this.flash=`✓ Домашнее задание «${L.title}» опубликовано${$?" и отправлено ученикам в уведомления":""}!`,await c()}),e.querySelectorAll("[data-pick-asg]").forEach(d=>{d.addEventListener("click",u=>{u.target.closest("[data-del-asg]")||(this.selectedAssignmentId=d.dataset.pickAsg||null,c())})}),e.querySelectorAll("[data-del-asg]").forEach(d=>{d.addEventListener("click",async u=>{u.stopPropagation();const p=d.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await Rc(p),this.selectedAssignmentId===p&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await c())})}),e.querySelectorAll("[data-review-ws]").forEach(d=>{d.addEventListener("click",async()=>{const u=d.dataset.reviewWs||"",p=d.dataset.status||"checked",m=e.querySelector(`#ws-comment-${u}`)?.value||"";await Oc({submissionId:u,status:p,comment:m}),this.flash=p==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await c()})}),e.querySelectorAll("[data-save-qcomment]").forEach(d=>{d.addEventListener("click",async()=>{const u=d.dataset.saveQcomment||"",p=e.querySelector(`#qz-comment-${u}`);await Cc(u,p?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await c()})})}renderWrittenSubmissionsReview(e,t){return e.length?`
      <div class="list-stack">
        ${e.map(r=>{const i=t[r.id]??[],n=r.status==="checked"?'<span class="badge ok">✓ Зачтено</span>':r.status==="redo"?'<span class="badge danger-badge">↻ На доработку</span>':'<span class="badge">⏳ Ждёт проверки</span>';return`
              <div style="padding:14px;border-radius:14px;border:1px solid var(--border);background:var(--bg)">
                <div class="row" style="justify-content:space-between;margin-bottom:6px">
                  <b>${f(r.profiles?.full_name||"Ученик")}</b>
                  <div class="row" style="gap:6px">
                    ${r.late?'<span class="badge danger-badge">Сдано после срока</span>':""}
                    ${n}
                  </div>
                </div>
                <div class="small muted" style="margin-bottom:8px">
                  Отправлено: ${new Date(r.updated_at).toLocaleString("ru-RU")}
                </div>
                ${r.note?`<div style="padding:10px 12px;border-radius:10px;background:var(--surface);border:1px solid var(--border);margin-bottom:10px;white-space:pre-wrap">${f(r.note)}</div>`:""}
                ${i.length?`<div class="small muted" style="margin-bottom:6px">Прикреплённые фото тетради / файлы (${i.length}):</div>
                       <div class="row" style="gap:10px;margin-bottom:10px">
                         ${i.map(a=>a.name.toLowerCase().endsWith(".pdf")?`<a href="${f(a.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${f(a.name)}</a>`:`<a href="${f(a.url)}" target="_blank" rel="noopener" title="Открыть фото в полном размере">
                                    <img src="${f(a.url)}" alt="${f(a.name)}" style="width:96px;height:96px;object-fit:cover;border-radius:10px;border:1.5px solid var(--border)" />
                                  </a>`).join("")}
                       </div>`:""}
                <div class="field" style="margin-bottom:8px">
                  <input
                    id="ws-comment-${r.id}"
                    value="${f(r.teacher_comment||"")}"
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
              <b>${f(t.profiles?.full_name||"Ученик")}</b>
              <span class="badge ${t.score>=75?"ok":"danger-badge"}">Результат: ${t.score}%</span>
            </div>
            <div class="small muted" style="margin-bottom:8px">
              Сдано: ${new Date(t.submitted_at).toLocaleString("ru-RU")}
            </div>
            <div class="row" style="gap:8px">
              <input
                id="qz-comment-${t.id}"
                value="${f(t.teacher_comment||"")}"
                placeholder="Комментарий преподавателя..."
                style="flex:1;padding:8px 11px;border-radius:10px;border:1px solid var(--border);background:var(--surface)"
              />
              <button type="button" class="btn outline sm" data-save-qcomment="${t.id}">Сохранить</button>
            </div>
          </div>
        `).join("")}
      </div>
    `:'<p class="small muted" style="margin:0">Пока никто из учеников не прошёл этот тест.</p>'}renderMessagesTab(e,t,r,i,n){const a=this.dmTargetStudent;e.innerHTML=`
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
                ${a?`<option value="student:${f(a.id)}" selected>Лично ученику: ${f(a.name)}</option>`:""}
                ${t.filter(o=>!o.archived_at).map(o=>`<option value="group:${o.id}">Группа: ${f(o.name)}</option>`).join("")}
                <option value="section:male">Все мужские группы (братья)</option>
                <option value="section:female">Все женские группы (сёстры)</option>
                <option value="all:">Все ученики моих групп</option>
                ${r.filter(o=>!a||o.student_id!==a.id).map(o=>`<option value="student:${o.student_id}">Лично: ${f(o.full_name||"Ученик")}</option>`).join("")}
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
                    <span class="badge">${f(o.audience_label||o.audience)}</span>
                    <span class="small muted">${new Date(o.created_at).toLocaleString("ru-RU")}</span>
                  </div>
                  <b>${f(o.title)}</b>
                  ${o.body?`<div class="small muted" style="margin-top:4px;white-space:pre-wrap">${f(o.body)}</div>`:""}
                </div>
              `).join("")}
            </div>
          `}
        </section>
      </div>
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.target),l=String(c.get("audience_combo")||"all:"),[d,u]=l.split(":"),p=d||"all",h=u||null,m=String(c.get("title")||"").trim(),v=String(c.get("body")||"").trim();if(!m)return;const g=await Ic({title:m,body:v,audience:p,audienceRef:h});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${m}» отправлено (получателей: ${g}).`,await n()})}}const Xc=new ql,Zc=new _c,ed=new Vl,ri=new Yc,Ve=new vc,ii=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function Wi(s){switch(s.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function Vi(s){if(window.location.hash.includes("type=recovery"))return;const e=s==="home"?"":`#${s}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const ni=Wi(window.location.hash),y={loading:!0,tab:ii?"profile":ni.tab,practiceSubTab:ni.practiceSub??"words",overview:null,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,authMode:"signin",passwordRecoveryMode:ii,flash:null};function td(s){return s==="admin"?"Администратор":s==="teacher"?"Преподаватель":"Ученик"}function j(s,e){P.stop(),y.tab==="live"&&s!=="live"&&Ve.unmount(),e?.practiceSub&&(y.practiceSubTab=e.practiceSub),(e?.resetModule||s==="study"&&y.tab==="study")&&(y.activeModuleId=null),y.activeLesson=null,y.activeSkill=null,y.tab=s,Vi(s),D(),window.scrollTo(0,0)}function Xt(){be.openModal({userId:y.userId,userEmail:y.userEmail,profile:y.profile,onProfileNameUpdated:s=>{y.profile&&(y.profile.full_name=s),D()},onLanguageChanged:async s=>{y.profile&&(y.profile.lang=s),y.overview=await Ns(s),y.activeLesson&&(y.activeLesson=await Ms(y.activeLesson.lesson,!0,s)),D()},onAccountDeleted:async()=>{y.userId=null,y.userEmail=null,y.profile=null,y.unreadNotifications=0,y.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",j("home")}})}async function Dt(){be.init(),y.loading=!0,D();try{const{data:s}=await k.auth.getSession(),e=s.session?.user??null;y.userId=e?.id??null,y.userEmail=e?.email??null;const t=e?await k.from("profiles").select("*").eq("id",e.id).maybeSingle():{data:null};y.profile=t.data??null,be.syncFromProfile(y.profile);const r=be.prefs.lang,[i,n]=await Promise.all([Ns(r),e?k.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",e.id).is("read_at",null):Promise.resolve({count:0})]);y.overview=i,y.unreadNotifications=n.count??0}catch(s){y.flash=`Ошибка загрузки данных: ${s.message}`}finally{y.loading=!1,D()}}async function Os(s,e){if(oc(s.id),y.activeLessonReturnTab=e??(y.tab==="home"?"home":"study"),y.overview){const t=y.overview.chapters.find(r=>r.id===s.chapter_id);if(t){y.activeModuleId=t.module_id;const r=y.overview.modules.find(i=>i.id===t.module_id);r&&(y.selectedLevelId=r.level_id)}}y.loading=!0,D();try{y.activeLesson=await Ms(s,!1,be.prefs.lang)}catch(t){y.flash=`Не удалось открыть урок: ${t.message}`}finally{y.loading=!1,D(),window.scrollTo(0,0)}}async function sd(s){y.loading=!0,D();try{const{data:e,error:t}=await k.from("exercises").select("*").eq("skill",s).eq("status","published").order("sort").limit(12);if(t)throw t;y.activeSkill=s,y.skillExercises=e??[]}catch(e){y.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{y.loading=!1,D()}}function D(){const s=document.getElementById("app");if(!s)return;const e=y.profile,t=be.prefs.lang,r=e?.role==="teacher"||e?.role==="admin",i=e?.role==="admin",n=y.tab==="teacher"||y.tab==="admin"?"profile":y.tab;s.innerHTML=`
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand" id="brand-home">
          <span class="brand-mark">ض</span>
          <span class="brand-title">Arabic Room</span>
        </div>

        <button
          type="button"
          class="topbar-live-pill ${y.tab==="live"?"active":""}"
          data-goto-tab="live"
          title="${f(r?z(t,"nav_live_teacher"):z(t,"nav_live_student"))}"
        >
          ${ss}
          <span>${f(r?z(t,"nav_live_teacher"):z(t,"nav_live_student"))}</span>
        </button>

        ${y.userEmail?`<span class="topbar-user-meta small muted">${f(e?.full_name||y.userEmail)} · <b>${td(e?.role)}</b></span>`:`<button type="button" class="btn outline sm topbar-signin-btn" data-goto-tab="profile">${f(z(t,"sign_in"))}</button>`}

        ${y.userId?`<button type="button" class="bell-btn" id="notif-bell-btn" title="Уведомления" aria-label="Уведомления">
                 ${si}
                 ${y.unreadNotifications>0?`<span class="bell-badge">${y.unreadNotifications>9?"9+":y.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${f(z(t,"settings"))}" aria-label="${f(z(t,"settings"))}">
          ${Fs}
        </button>
      </div>

      ${y.activeLesson?"":`
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${y.tab==="home"?"active":""}" data-goto-tab="home">
            ${Br}<span>${f(z(t,"nav_home"))}</span>
          </button>
          <button type="button" class="nav-tab ${y.tab==="study"?"active":""}" data-goto-tab="study">
            ${Fr}<span>${f(z(t,"nav_study"))}</span>
          </button>
          <button type="button" class="nav-tab ${y.tab==="practice"?"active":""}" data-goto-tab="practice">
            ${Hr}<span>${f(z(t,"nav_practice"))}</span>
          </button>
          <button type="button" class="nav-tab ${y.tab==="exams"?"active":""}" data-goto-tab="exams">
            ${zr}<span>${f(z(t,"nav_exams"))}</span>
          </button>
          <button type="button" class="nav-tab ${y.tab==="profile"?"active":""}" data-goto-tab="profile">
            ${Wr}<span>${f(z(t,"nav_profile"))}</span>
          </button>
          ${r?`<button type="button" class="nav-tab ${y.tab==="teacher"?"active":""}" data-goto-tab="teacher">
                   ${Mi}<span>${f(z(t,"nav_teacher"))}</span>
                 </button>`:""}
          ${i?`<button type="button" class="nav-tab ${y.tab==="admin"?"active":""}" data-goto-tab="admin">
                   ${Ui}<span>${f(z(t,"nav_admin"))}</span>
                 </button>`:""}
        </nav>
      `}
    </header>

    <main class="container ${y.activeLesson?"container-lesson":""}" id="main-slot"></main>

    ${y.activeLesson?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${n==="home"?"active":""}" data-goto-tab="home">
          ${Br}
          <span>${f(z(t,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${n==="study"?"active":""}" data-goto-tab="study">
          ${Fr}
          <span>${f(z(t,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${n==="practice"?"active":""}" data-goto-tab="practice">
          ${Hr}
          <span>${f(z(t,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${n==="exams"?"active":""}" data-goto-tab="exams">
          ${zr}
          <span>${f(z(t,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${n==="profile"?"active":""}" data-goto-tab="profile">
          ${Wr}
          <span>${f(z(t,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,s.querySelector("#brand-home")?.addEventListener("click",()=>{j("home",{resetModule:!0})}),s.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{y.userId&&Gc({studentId:y.userId,onUnreadChanged:o=>{y.unreadNotifications=o;const c=document.getElementById("notif-bell-btn");c&&(c.innerHTML=`${si}${o>0?`<span class="bell-badge">${o>9?"9+":o}</span>`:""}`)},onOpenHomework:()=>{j("profile")},onOpenLive:()=>{j("live")}})}),s.querySelector("#settings-btn")?.addEventListener("click",Xt),s.querySelectorAll("[data-goto-tab]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.gotoTab||"home";j(c)})});const a=s.querySelector("#main-slot");if(a){if(y.loading){a.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка…</p></div>';return}if(y.activeLesson&&y.overview){new Kc().mount(a,{bundle:y.activeLesson,characters:y.overview.characters,studentId:y.userId,initialHarakat:y.profile?.harakat_mode||"full",onBack:()=>{y.activeLesson=null,y.tab=y.activeLessonReturnTab,Vi(y.tab),D()},onProgressUpdated:()=>{}});return}y.tab==="home"?cc(a,{userId:y.userId,profile:y.profile,overview:y.overview,flash:y.flash,onOpenLesson:o=>Os(o,"home"),onOpenModuleInStudy:(o,c)=>{y.selectedLevelId=o,y.activeModuleId=c,j("study")},onOpenStudyAll:()=>j("study",{resetModule:!0}),onOpenDailyNorm:()=>j("practice",{practiceSub:"words"}),onOpenPlacement:()=>j("exams"),onOpenExams:()=>j("exams"),onOpenLive:()=>j("live"),onOpenTeacher:()=>j("teacher"),onOpenAdmin:()=>j("admin")}):y.tab==="study"?Jc(a,{overview:y.overview,profile:y.profile,selectedLevelId:y.selectedLevelId,activeModuleId:y.activeModuleId,flash:y.flash,onSelectLevel:o=>{y.selectedLevelId=o,y.activeModuleId=null,D()},onSelectModule:o=>{y.activeModuleId=o,D()},onOpenLesson:o=>Os(o,"study")}):y.tab==="practice"?gc(a,{subTab:y.practiceSubTab,activeSkill:y.activeSkill,skillExercises:y.skillExercises,studentId:y.userId,profile:y.profile,harakatMode:y.profile?.harakat_mode||"full",wordsSrsView:Zc,onChangeSubTab:o=>{y.practiceSubTab=o,y.activeSkill=null,D()},onStartSkill:o=>sd(o),onClearActiveSkill:()=>{y.activeSkill=null,D()},onRequireSignIn:()=>j("profile"),onProfileUpdated:async()=>{if(y.userId){const{data:o}=await k.from("profiles").select("*").eq("id",y.userId).maybeSingle();o&&(y.profile=o)}}}):y.tab==="exams"?ed.mount(a,{studentId:y.userId,profile:y.profile,overview:y.overview,harakatMode:y.profile?.harakat_mode||"full",onRequireSignIn:()=>j("profile"),onProfileUpdated:async()=>{if(y.userId){const{data:o}=await k.from("profiles").select("*").eq("id",y.userId).maybeSingle();o&&(y.profile=o)}}}):y.tab==="live"?Ve.mount(a,{userId:y.userId,profile:y.profile,onRequireSignIn:()=>{Ve.unmount(),j("profile")},onOpenJoinGroup:()=>{Ve.unmount(),j("profile")},onOpenAudienceSettings:()=>{Ve.unmount(),ri.selectSubTab("live_audience"),j("teacher")}}):y.tab==="teacher"?y.userId?r?ri.mount(a,{userId:y.userId,profile:y.profile,overview:y.overview,onOpenLiveClassroom:()=>j("live"),onOpenCourses:()=>j("study",{resetModule:!0}),onOpenExams:()=>j("exams")}):Ki(a,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):Cs(a):y.tab==="admin"?rd(a):Cs(a)}}function Ki(s,e){s.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${f(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,s.querySelector("#denied-go-home")?.addEventListener("click",()=>j("home"))}function Cs(s){if(y.passwordRecoveryMode){s.innerHTML=`
      ${y.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${f(y.flash)}</div>`:""}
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
    `,s.querySelector("#cancel-recovery")?.addEventListener("click",()=>{y.passwordRecoveryMode=!1,y.flash=null,window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),D()});return}if(!y.userEmail||!y.userId){const e=y.authMode==="signup",t=y.authMode==="forgot";s.innerHTML=`
      ${y.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${f(y.flash)}</div>`:""}
      <div style="max-width:540px;margin:0 auto" class="list-stack">
        <section class="card">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0">
              ${t?"Восстановление пароля":e?"Регистрация в Arabic Room":"Профиль и вход в аккаунт"}
            </h3>
            ${t?'<button class="btn outline sm" type="button" id="back-to-signin">← Ко входу</button>':`<button class="btn outline sm" type="button" id="toggle-auth">
                     ${e?"Уже есть аккаунт":"Создать аккаунт"}
                   </button>`}
          </div>
          <p class="small muted" style="margin:0 0 14px">
            ${t?"Укажите электронную почту вашего аккаунта — мы отправим ссылку для установки нового пароля.":"Войдите, чтобы синхронизировать прогресс, сохранять результаты экзаменов, статистику слов и заниматься в группе преподавателя."}
          </p>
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

        <section class="card">
          <div class="row" style="justify-content:space-between">
            <div>
              <b>Настройки интерфейса и прямой эфир</b>
              <div class="small muted">Тема оформления, шрифт арабского текста, язык и переход в Эфир.</div>
            </div>
            <div class="row" style="gap:8px">
              <button type="button" class="btn outline sm" id="guest-open-settings">${Fs} <span>Настройки</span></button>
              <button type="button" class="btn outline sm" id="guest-open-live">${ss} <span>Эфир</span></button>
            </div>
          </div>
        </section>
      </div>
    `,s.querySelector("#toggle-auth")?.addEventListener("click",()=>{y.authMode=y.authMode==="signin"?"signup":"signin",y.flash=null,D()}),s.querySelector("#goto-forgot")?.addEventListener("click",()=>{y.authMode="forgot",y.flash=null,D()}),s.querySelector("#back-to-signin")?.addEventListener("click",()=>{y.authMode="signin",y.flash=null,D()}),s.querySelector("#guest-open-settings")?.addEventListener("click",Xt),s.querySelector("#guest-open-live")?.addEventListener("click",()=>j("live"));return}s.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',Wc(s,{userId:y.userId,userEmail:y.userEmail,profile:y.profile,overview:y.overview,flash:y.flash,onSignOut:async()=>{await k.auth.signOut(),y.userId=null,y.userEmail=null,y.profile=null,y.flash="Вы вышли из аккаунта.",D()},onOpenSettings:Xt,onOpenLive:()=>j("live"),onOpenTeacher:()=>j("teacher"),onOpenAdmin:()=>j("admin"),onOpenTab:e=>{y.flash=null,j(e)},onOpenLesson:e=>{y.flash=null,Os(e,"profile")},onProfileRefresh:async()=>{if(y.userId){const{data:e}=await k.from("profiles").select("*").eq("id",y.userId).maybeSingle();e&&(y.profile=e)}}})}function rd(s){if(y.profile?.role==="admin"){Xc.mount(s,{profile:y.profile,onCurriculumChanged:async()=>{y.overview=await Ns(be.prefs.lang)},onOpenExamsManager:()=>j("exams"),onOpenLiveConfig:()=>j("live"),onOpenPlatformSettings:Xt});return}if(!y.userId){Cs(s);return}Ki(s,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async s=>{const e=s.target;if(e.id==="auth-form"){s.preventDefault();const t=new FormData(e),r=String(t.get("email")||"").trim(),i=String(t.get("password")||""),n=String(t.get("full_name")||"").trim();if(y.authMode==="forgot"){const a=`${window.location.origin}${window.location.pathname}`,{error:o}=await k.auth.resetPasswordForEmail(r,{redirectTo:a});y.flash=o?`Не удалось отправить письмо: ${o.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",y.authMode="signin",D();return}if(y.authMode==="signup"){const{error:a}=await k.auth.signUp({email:r,password:i,options:{data:{full_name:n,lang:be.prefs.lang}}});y.flash=a?`Ошибка регистрации: ${a.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:a}=await k.auth.signInWithPassword({email:r,password:i});y.flash=a?`Ошибка входа: ${a.message}`:null}await Dt()}else if(e.id==="new-password-form"){s.preventDefault();const t=new FormData(e),r=String(t.get("new_password")||""),i=String(t.get("confirm_password")||"");if(r.length<6){y.flash="Пароль должен содержать не менее 6 символов.",D();return}if(r!==i){y.flash="Введённые пароли не совпадают.",D();return}const{error:n}=await k.auth.updateUser({password:r});if(n){y.flash=`Ошибка обновления пароля: ${n.message}`,D();return}y.passwordRecoveryMode=!1,y.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await Dt()}else if(e.id==="join-group-form"){s.preventDefault();const t=new FormData(e),r=String(t.get("code")||"").trim();if(!r)return;const{error:i}=await k.rpc("join_group",{p_code:r});y.flash=i?`Ошибка: ${i.message}`:"Вы успешно присоединились к учебной группе!",await Dt()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const s=Wi(window.location.hash);s.practiceSub&&(y.practiceSubTab=s.practiceSub),y.tab!==s.tab&&(y.tab==="live"&&s.tab!=="live"&&Ve.unmount(),y.activeLesson=null,y.activeSkill=null,y.tab=s.tab,D())});k.auth.onAuthStateChange(s=>{s==="PASSWORD_RECOVERY"&&(y.passwordRecoveryMode=!0,y.activeLesson=null,y.activeSkill=null,y.tab="profile",D())});Dt();
