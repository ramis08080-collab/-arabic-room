(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=t(n);fetch(n.href,r)}})();const Jr=Symbol.for("@supabase/supabase-js.traceContextExtractor");function Qr(){return globalThis[Jr]}function Ss(s,e){var t={};for(var i in s)Object.prototype.hasOwnProperty.call(s,i)&&e.indexOf(i)<0&&(t[i]=s[i]);if(s!=null&&typeof Object.getOwnPropertySymbols=="function")for(var n=0,i=Object.getOwnPropertySymbols(s);n<i.length;n++)e.indexOf(i[n])<0&&Object.prototype.propertyIsEnumerable.call(s,i[n])&&(t[i[n]]=s[i[n]]);return t}function Yr(s,e,t,i){function n(r){return r instanceof t?r:new t(function(a){a(r)})}return new(t||(t=Promise))(function(r,a){function o(d){try{l(i.next(d))}catch(u){a(u)}}function c(d){try{l(i.throw(d))}catch(u){a(u)}}function l(d){d.done?r(d.value):n(d.value).then(o,c)}l((i=i.apply(s,e||[])).next())})}const Xr=s=>s?(...e)=>s(...e):(...e)=>fetch(...e);class hi extends Error{constructor(e,t="FunctionsError",i){super(e),this.name=t,this.context=i}toJSON(){return{name:this.name,message:this.message,context:this.context}}}class Zr extends hi{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class Ci extends hi{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class Oi extends hi{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var Qs;(function(s){s.Any="any",s.ApNortheast1="ap-northeast-1",s.ApNortheast2="ap-northeast-2",s.ApSouth1="ap-south-1",s.ApSoutheast1="ap-southeast-1",s.ApSoutheast2="ap-southeast-2",s.CaCentral1="ca-central-1",s.EuCentral1="eu-central-1",s.EuWest1="eu-west-1",s.EuWest2="eu-west-2",s.EuWest3="eu-west-3",s.SaEast1="sa-east-1",s.UsEast1="us-east-1",s.UsWest1="us-west-1",s.UsWest2="us-west-2"})(Qs||(Qs={}));class ea{constructor(e,{headers:t={},customFetch:i,region:n=Qs.Any}={}){this.url=e,this.headers=t,this.region=n,this.fetch=Xr(i)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e){return Yr(this,arguments,void 0,function*(t,i={}){var n,r;let a,o,c;try{const{headers:l,method:d,body:u,signal:m,timeout:h}=i;let f={},{region:g}=i;g||(g=this.region);const b=new URL(`${this.url}/${t}`);g&&g!=="any"&&(f["x-region"]=g,b.searchParams.set("forceFunctionRegion",g));let y;const _=!!l&&Object.keys(l).some(j=>j.toLowerCase()==="content-type");u&&!_?typeof Blob<"u"&&u instanceof Blob||u instanceof ArrayBuffer?(f["Content-Type"]=u.type||"application/octet-stream",y=u):typeof u=="string"?(f["Content-Type"]="text/plain",y=u):typeof FormData<"u"&&u instanceof FormData?y=u:(f["Content-Type"]="application/json",y=JSON.stringify(u)):u&&typeof u!="string"&&!(typeof Blob<"u"&&u instanceof Blob)&&!(u instanceof ArrayBuffer)&&!(typeof FormData<"u"&&u instanceof FormData)?y=JSON.stringify(u):y=u;let w=m;h&&(o=new AbortController,a=setTimeout(()=>o.abort(),h),m?(w=o.signal,c=()=>o.abort(),m.addEventListener("abort",c)):w=o.signal);const S=yield this.fetch(b.toString(),{method:d||"POST",headers:Object.assign(Object.assign(Object.assign({},f),this.headers),l),body:y,signal:w}).catch(j=>{throw new Zr(j)}),x=S.headers.get("x-relay-error");if(x&&x==="true")throw new Ci(S);if(!S.ok)throw new Oi(S);let $=((n=S.headers.get("Content-Type"))!==null&&n!==void 0?n:"text/plain").split(";")[0].trim().toLowerCase(),E;return $==="application/json"?E=yield S.json():$==="application/octet-stream"||$==="application/pdf"?E=yield S.blob():$==="text/event-stream"?E=S:$==="multipart/form-data"?E=yield S.formData():E=yield S.text(),{data:E,error:null,response:S}}catch(l){return{data:null,error:l,response:l instanceof Oi||l instanceof Ci?l.context:void 0}}finally{a&&clearTimeout(a),c&&((r=i.signal)===null||r===void 0||r.removeEventListener("abort",c))}})}}var gt=class extends Error{constructor(s){super(s.message),this.name="PostgrestError",this.details=s.details,this.hint=s.hint,this.code=s.code}toJSON(){return{name:this.name,message:this.message,details:this.details,hint:this.hint,code:this.code}}};const Xn=3,Pi=s=>Math.min(1e3*2**s,3e4),ta=[520,503],Zn=["GET","HEAD","OPTIONS"];function Nt(s){"@babel/helpers - typeof";return Nt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Nt(s)}function sa(s,e){if(Nt(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var i=t.call(s,e);if(Nt(i)!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function ia(s){var e=sa(s,"string");return Nt(e)=="symbol"?e:e+""}function na(s,e,t){return(e=ia(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function ji(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(s);e&&(i=i.filter(function(n){return Object.getOwnPropertyDescriptor(s,n).enumerable})),t.push.apply(t,i)}return t}function Xe(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?ji(Object(t),!0).forEach(function(i){na(s,i,t[i])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):ji(Object(t)).forEach(function(i){Object.defineProperty(s,i,Object.getOwnPropertyDescriptor(t,i))})}return s}function qi(s,e){return new Promise(t=>{if(e?.aborted){t();return}const i=setTimeout(()=>{e?.removeEventListener("abort",n),t()},s);function n(){clearTimeout(i),t()}e?.addEventListener("abort",n)})}function ra(s,e,t,i){return!(!i||t>=Xn||!Zn.includes(s)||!ta.includes(e))}async function er(s,e,t,i){let n=0;for(;;){const c=Xe({},t.headers);n>0&&(c["X-Retry-Count"]=String(n));let l;try{l=await s(e,{method:t.method,headers:c,body:t.body,signal:t.signal})}catch(d){var r;if(d?.name==="AbortError"||d?.code==="ABORT_ERR"||d?.name==="TimeoutError"&&(!((r=t.signal)===null||r===void 0)&&r.aborted)||!Zn.includes(t.method))throw d;if(i&&n<Xn){const u=Pi(n);n++,await qi(u,t.signal);continue}throw d}if(ra(t.method,l.status,n,i)){var a,o;const d=(a=(o=l.headers)===null||o===void 0?void 0:o.get("Retry-After"))!==null&&a!==void 0?a:null,u=d!==null?Math.max(0,parseInt(d,10)||0)*1e3:Pi(n);await l.text(),n++,await qi(u,t.signal);continue}return l}}var aa=class{constructor(s){var e,t,i,n,r;this.shouldThrowOnError=!1,this.retryEnabled=!0,this.method=s.method,this.url=s.url,this.headers=new Headers(s.headers),this.schema=s.schema,this.body=s.body,this.shouldThrowOnError=(e=s.shouldThrowOnError)!==null&&e!==void 0?e:!1,this.signal=s.signal,this.isMaybeSingle=(t=s.isMaybeSingle)!==null&&t!==void 0?t:!1,this.shouldStripNulls=(i=s.shouldStripNulls)!==null&&i!==void 0?i:!1,this.urlLengthLimit=(n=s.urlLengthLimit)!==null&&n!==void 0?n:8e3,this.retryEnabled=(r=s.retry)!==null&&r!==void 0?r:!0,s.fetch?this.fetch=s.fetch:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}stripNulls(){if(this.headers.get("Accept")==="text/csv")throw new Error("stripNulls() cannot be used with csv()");return this.shouldStripNulls=!0,this}setHeader(s,e){return this.headers=new Headers(this.headers),this.headers.set(s,e),this}retry(s){return this.retryEnabled=s,this}then(s,e){var t=this;if(this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers.set("Accept-Profile",this.schema):this.headers.set("Content-Profile",this.schema)),this.method!=="GET"&&this.method!=="HEAD"&&this.headers.set("Content-Type","application/json"),this.shouldStripNulls){const a=this.headers.get("Accept");a==="application/vnd.pgrst.object+json"?this.headers.set("Accept","application/vnd.pgrst.object+json;nulls=stripped"):(!a||a==="application/json")&&this.headers.set("Accept","application/vnd.pgrst.array+json;nulls=stripped")}const i=this.fetch;let r=(async()=>{const a={};t.headers.forEach((c,l)=>{a[l]=c});const o=await er(i,t.url.toString(),{method:t.method,headers:a,body:JSON.stringify(t.body,(c,l)=>typeof l=="bigint"?l.toString():l),signal:t.signal},t.retryEnabled);return await t.processResponse(o)})();return this.shouldThrowOnError||(r=r.catch(a=>{var o;let c="",l="",d="";const u=a?.cause;if(u){var m,h,f,g;const _=(m=u?.message)!==null&&m!==void 0?m:"",w=(h=u?.code)!==null&&h!==void 0?h:"";c=`${(f=a?.name)!==null&&f!==void 0?f:"FetchError"}: ${a?.message}`,c+=`

Caused by: ${(g=u?.name)!==null&&g!==void 0?g:"Error"}: ${_}`,w&&(c+=` (${w})`),u?.stack&&(c+=`
${u.stack}`)}else{var b;c=(b=a?.stack)!==null&&b!==void 0?b:""}const y=this.url.toString().length;return a?.name==="AbortError"||a?.code==="ABORT_ERR"?(d="",l="Request was aborted (timeout or manual cancellation)",y>this.urlLengthLimit&&(l+=`. Note: Your request URL is ${y} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)):(u?.name==="HeadersOverflowError"||u?.code==="UND_ERR_HEADERS_OVERFLOW")&&(d="",l="HTTP headers exceeded server limits (typically 16KB)",y>this.urlLengthLimit&&(l+=`. Your request URL is ${y} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),{success:!1,error:{message:`${(o=a?.name)!==null&&o!==void 0?o:"FetchError"}: ${a?.message}`,details:c,hint:l,code:d},data:null,count:null,status:0,statusText:""}})),r.then(s,e)}async processResponse(s){var e=this;let t=null,i=null,n=null,r=s.status,a=s.statusText;if(s.ok){var o,c;if(e.method!=="HEAD"){var l;const h=await s.text();if(h!=="")if(e.headers.get("Accept")==="text/csv")i=h;else if(e.headers.get("Accept")&&(!((l=e.headers.get("Accept"))===null||l===void 0)&&l.includes("application/vnd.pgrst.plan+text")))i=h;else try{i=JSON.parse(h)}catch{if(t={message:h},i=null,e.shouldThrowOnError)throw new gt({message:h,details:"",hint:"",code:""})}}const u=(o=e.headers.get("Prefer"))===null||o===void 0?void 0:o.match(/count=(exact|planned|estimated)/),m=(c=s.headers.get("content-range"))===null||c===void 0?void 0:c.split("/");if(u&&m&&m.length>1&&(n=parseInt(m[1])),e.isMaybeSingle&&Array.isArray(i))if(i.length>1){if(t={code:"PGRST116",details:`Results contain ${i.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},i=null,n=null,r=406,a="Not Acceptable",e.shouldThrowOnError){var d;throw new gt(Xe(Xe({},t),{},{hint:(d=t.hint)!==null&&d!==void 0?d:""}))}}else i.length===1?i=i[0]:i=null}else{const u=await s.text();try{t=JSON.parse(u),Array.isArray(t)&&s.status===404&&(i=[],t=null,r=200,a="OK")}catch{s.status===404&&u===""?(r=204,a="No Content"):t={message:u}}if(t&&e.shouldThrowOnError)throw new gt(t)}return{success:t===null,error:t,data:i,count:n,status:r,statusText:a}}returns(){return this}overrideTypes(){return this}},oa=class extends aa{throwOnError(){return super.throwOnError()}select(s){let e=!1;const t=(s??"*").split("").map(i=>/\s/.test(i)&&!e?"":(i==='"'&&(e=!e),i)).join("");return this.url.searchParams.set("select",t),this.headers.append("Prefer","return=representation"),this}order(s,{ascending:e=!0,nullsFirst:t,foreignTable:i,referencedTable:n=i}={}){const r=n?`${n}.order`:"order",a=this.url.searchParams.get(r);return this.url.searchParams.set(r,`${a?`${a},`:""}${s}.${e?"asc":"desc"}${t===void 0?"":t?".nullsfirst":".nullslast"}`),this}limit(s,{foreignTable:e,referencedTable:t=e}={}){const i=typeof t>"u"?"limit":`${t}.limit`;return this.url.searchParams.set(i,`${s}`),this}range(s,e,{foreignTable:t,referencedTable:i=t}={}){const n=typeof i>"u"?"offset":`${i}.offset`,r=typeof i>"u"?"limit":`${i}.limit`;return this.url.searchParams.set(n,`${s}`),this.url.searchParams.set(r,`${e-s+1}`),this}abortSignal(s){return this.signal=s,this}single(){return this.headers.set("Accept","application/vnd.pgrst.object+json"),this}maybeSingle(){return this.isMaybeSingle=!0,this}csv(){return this.headers.set("Accept","text/csv"),this}geojson(){return this.headers.set("Accept","application/geo+json"),this}explain({analyze:s=!1,verbose:e=!1,settings:t=!1,buffers:i=!1,wal:n=!1,format:r="text"}={}){var a;const o=[s?"analyze":null,e?"verbose":null,t?"settings":null,i?"buffers":null,n?"wal":null].filter(Boolean).join("|"),c=(a=this.headers.get("Accept"))!==null&&a!==void 0?a:"application/json";return this.headers.set("Accept",`application/vnd.pgrst.plan+${r}; for="${c}"; options=${o};`),r==="json"?this:this}rollback(){return this.headers.append("Prefer","tx=rollback"),this}returns(){return this}maxAffected(s){return this.headers.append("Prefer","handling=strict"),this.headers.append("Prefer",`max-affected=${s}`),this}};const Ni=new RegExp("[,()]");var ut=class extends oa{throwOnError(){return super.throwOnError()}eq(s,e){return this.url.searchParams.append(s,`eq.${e}`),this}neq(s,e){return this.url.searchParams.append(s,`neq.${e}`),this}gt(s,e){return this.url.searchParams.append(s,`gt.${e}`),this}gte(s,e){return this.url.searchParams.append(s,`gte.${e}`),this}lt(s,e){return this.url.searchParams.append(s,`lt.${e}`),this}lte(s,e){return this.url.searchParams.append(s,`lte.${e}`),this}like(s,e){return this.url.searchParams.append(s,`like.${e}`),this}likeAllOf(s,e){return this.url.searchParams.append(s,`like(all).{${e.join(",")}}`),this}likeAnyOf(s,e){return this.url.searchParams.append(s,`like(any).{${e.join(",")}}`),this}ilike(s,e){return this.url.searchParams.append(s,`ilike.${e}`),this}ilikeAllOf(s,e){return this.url.searchParams.append(s,`ilike(all).{${e.join(",")}}`),this}ilikeAnyOf(s,e){return this.url.searchParams.append(s,`ilike(any).{${e.join(",")}}`),this}regexMatch(s,e){return this.url.searchParams.append(s,`match.${e}`),this}regexIMatch(s,e){return this.url.searchParams.append(s,`imatch.${e}`),this}is(s,e){return this.url.searchParams.append(s,`is.${e}`),this}isDistinct(s,e){return this.url.searchParams.append(s,`isdistinct.${e}`),this}in(s,e){const t=Array.from(new Set(e)).map(i=>typeof i=="string"&&Ni.test(i)?`"${i}"`:`${i}`).join(",");return this.url.searchParams.append(s,`in.(${t})`),this}notIn(s,e){const t=Array.from(new Set(e)).map(i=>typeof i=="string"&&Ni.test(i)?`"${i}"`:`${i}`).join(",");return this.url.searchParams.append(s,`not.in.(${t})`),this}contains(s,e){return typeof e=="string"?this.url.searchParams.append(s,`cs.${e}`):Array.isArray(e)?this.url.searchParams.append(s,`cs.{${e.join(",")}}`):this.url.searchParams.append(s,`cs.${JSON.stringify(e)}`),this}containedBy(s,e){return typeof e=="string"?this.url.searchParams.append(s,`cd.${e}`):Array.isArray(e)?this.url.searchParams.append(s,`cd.{${e.join(",")}}`):this.url.searchParams.append(s,`cd.${JSON.stringify(e)}`),this}rangeGt(s,e){return this.url.searchParams.append(s,`sr.${e}`),this}rangeGte(s,e){return this.url.searchParams.append(s,`nxl.${e}`),this}rangeLt(s,e){return this.url.searchParams.append(s,`sl.${e}`),this}rangeLte(s,e){return this.url.searchParams.append(s,`nxr.${e}`),this}rangeAdjacent(s,e){return this.url.searchParams.append(s,`adj.${e}`),this}overlaps(s,e){return typeof e=="string"?this.url.searchParams.append(s,`ov.${e}`):this.url.searchParams.append(s,`ov.{${e.join(",")}}`),this}textSearch(s,e,{config:t,type:i}={}){let n="";i==="plain"?n="pl":i==="phrase"?n="ph":i==="websearch"&&(n="w");const r=t===void 0?"":`(${t})`;return this.url.searchParams.append(s,`${n}fts${r}.${e}`),this}match(s){return Object.entries(s).filter(([e,t])=>t!==void 0).forEach(([e,t])=>{this.url.searchParams.append(e,`eq.${t}`)}),this}not(s,e,t){return this.url.searchParams.append(s,`not.${e}.${t}`),this}or(s,{foreignTable:e,referencedTable:t=e}={}){const i=t?`${t}.or`:"or";return this.url.searchParams.append(i,`(${s})`),this}filter(s,e,t){return this.url.searchParams.append(s,`${e}.${t}`),this}},la=class{constructor(s,{headers:e={},schema:t,fetch:i,urlLengthLimit:n=8e3,retry:r}){this.url=s,this.headers=new Headers(e),this.schema=t,this.fetch=i,this.urlLengthLimit=n,this.retry=r}cloneRequestState(){return{url:new URL(this.url.toString()),headers:new Headers(this.headers)}}select(s,e){const{head:t=!1,count:i}=e??{},n=t?"HEAD":"GET";let r=!1;const a=(s??"*").split("").map(l=>/\s/.test(l)&&!r?"":(l==='"'&&(r=!r),l)).join(""),{url:o,headers:c}=this.cloneRequestState();return o.searchParams.set("select",a),i&&c.append("Prefer",`count=${i}`),new ut({method:n,url:o,headers:c,schema:this.schema,fetch:this.fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}insert(s,{count:e,defaultToNull:t=!0}={}){var i;const n="POST",{url:r,headers:a}=this.cloneRequestState();if(e&&a.append("Prefer",`count=${e}`),t||a.append("Prefer","missing=default"),Array.isArray(s)){const o=s.reduce((c,l)=>c.concat(Object.keys(l)),[]);if(o.length>0){const c=[...new Set(o)].map(l=>`"${l}"`);r.searchParams.set("columns",c.join(","))}}return new ut({method:n,url:r,headers:a,schema:this.schema,body:s,fetch:(i=this.fetch)!==null&&i!==void 0?i:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}upsert(s,{onConflict:e,ignoreDuplicates:t=!1,count:i,defaultToNull:n=!0}={}){var r;const a="POST",{url:o,headers:c}=this.cloneRequestState();if(c.append("Prefer",`resolution=${t?"ignore":"merge"}-duplicates`),e!==void 0&&o.searchParams.set("on_conflict",e),i&&c.append("Prefer",`count=${i}`),n||c.append("Prefer","missing=default"),Array.isArray(s)){const l=s.reduce((d,u)=>d.concat(Object.keys(u)),[]);if(l.length>0){const d=[...new Set(l)].map(u=>`"${u}"`);o.searchParams.set("columns",d.join(","))}}return new ut({method:a,url:o,headers:c,schema:this.schema,body:s,fetch:(r=this.fetch)!==null&&r!==void 0?r:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}update(s,{count:e}={}){var t;const i="PATCH",{url:n,headers:r}=this.cloneRequestState();return e&&r.append("Prefer",`count=${e}`),new ut({method:i,url:n,headers:r,schema:this.schema,body:s,fetch:(t=this.fetch)!==null&&t!==void 0?t:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}delete({count:s}={}){var e;const t="DELETE",{url:i,headers:n}=this.cloneRequestState();return s&&n.append("Prefer",`count=${s}`),new ut({method:t,url:i,headers:n,schema:this.schema,fetch:(e=this.fetch)!==null&&e!==void 0?e:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};function ca(s,e){try{const a=JSON.parse(s);if(a&&typeof a=="object"&&!Array.isArray(a)){var t,i,n,r;return new gt({message:String((t=a.message)!==null&&t!==void 0?t:s),details:(i=a.details)!==null&&i!==void 0?i:"",hint:(n=a.hint)!==null&&n!==void 0?n:"",code:(r=a.code)!==null&&r!==void 0?r:""})}}catch{}return new gt({message:s||e,details:"",hint:"",code:""})}function Mi(s,e,t){var i;const n=s;return{success:!1,error:new gt({message:`${(i=n?.name)!==null&&i!==void 0?i:"FetchError"}: ${n?.message}`,details:"",hint:"",code:""}),data:null,count:null,status:e,statusText:t}}function da(s,e){return e===void 0||e<=0?s:(t,i)=>{const n=new AbortController,r=setTimeout(()=>n.abort(),e),a=i?.signal;if(a){if(a.aborted)return clearTimeout(r),s(t,i);const o=()=>{clearTimeout(r),n.abort()};return a.addEventListener("abort",o,{once:!0}),s(t,Xe(Xe({},i),{},{signal:n.signal})).finally(()=>{clearTimeout(r),a.removeEventListener("abort",o)})}return s(t,Xe(Xe({},i),{},{signal:n.signal})).finally(()=>clearTimeout(r))}}var ua=class tr{constructor(e,{headers:t={},schema:i,fetch:n,timeout:r,urlLengthLimit:a=8e3,retry:o,wrapFetch:c}={}){this.url=e,this.headers=new Headers(t),this.schemaName=i,this.urlLengthLimit=a,this.timeout=r,this.wrapFetch=c,this.baseFetch=n??globalThis.fetch,this.fetch=this.baseFetch?this.decorateFetch(this.baseFetch):void 0,this.retry=o}decorateFetch(e){return da(this.wrapFetch?this.wrapFetch(e):e,this.timeout)}from(e,t){var i,n;if(!e||typeof e!="string"||e.trim()==="")throw new Error("Invalid relation name: relation must be a non-empty string.");return new la(new URL(`${this.url}/${e}`),{headers:new Headers(this.headers),schema:this.schemaName,fetch:t?.fetch?this.decorateFetch(t.fetch):this.fetch,urlLengthLimit:(i=t?.urlLengthLimit)!==null&&i!==void 0?i:this.urlLengthLimit,retry:(n=t?.retry)!==null&&n!==void 0?n:this.retry})}schema(e){return new tr(this.url,{headers:this.headers,schema:e,fetch:this.baseFetch,timeout:this.timeout,wrapFetch:this.wrapFetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}async getOpenApiSpec(){var e=this,t;const i=new Headers(e.headers);i.set("Accept","application/openapi+json"),e.schemaName&&i.set("Accept-Profile",e.schemaName);const n={};i.forEach((l,d)=>{n[d]=l});const r=(t=e.fetch)!==null&&t!==void 0?t:globalThis.fetch;let a;try{var o;a=await er(r,`${e.url}/`,{method:"GET",headers:n},(o=e.retry)!==null&&o!==void 0?o:!0)}catch(l){return Mi(l,0,"")}let c;try{c=await a.text()}catch(l){return Mi(l,a.status,a.statusText)}if(a.ok)try{return{success:!0,error:null,data:JSON.parse(c),count:null,status:a.status,statusText:a.statusText}}catch{}return{success:!1,error:ca(c,a.statusText),data:null,count:null,status:a.status,statusText:a.statusText}}rpc(e,t={},{head:i=!1,get:n=!1,count:r}={}){var a;let o;const c=new URL(`${this.url}/rpc/${e}`);let l;const d=h=>h!==null&&typeof h=="object"&&(!Array.isArray(h)||h.some(d)),u=i&&Object.values(t).some(d);u?(o="POST",l=t):i||n?(o=i?"HEAD":"GET",Object.entries(t).filter(([h,f])=>f!==void 0).map(([h,f])=>[h,Array.isArray(f)?`{${f.join(",")}}`:`${f}`]).forEach(([h,f])=>{c.searchParams.append(h,f)})):(o="POST",l=t);const m=new Headers(this.headers);return u?m.set("Prefer",r?`count=${r},return=minimal`:"return=minimal"):r&&m.set("Prefer",`count=${r}`),new ut({method:o,url:c,headers:m,schema:this.schemaName,body:l,fetch:(a=this.fetch)!==null&&a!==void 0?a:fetch,urlLengthLimit:this.urlLengthLimit,retry:this.retry})}};class ha{constructor(){}static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",wsConstructor:WebSocket};const t=globalThis;if(typeof globalThis<"u"&&typeof t.WebSocket<"u")return{type:"native",wsConstructor:t.WebSocket};const i=typeof global<"u"?global:void 0;if(i&&typeof i.WebSocket<"u")return{type:"native",wsConstructor:i.WebSocket};if(typeof globalThis<"u"&&typeof t.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&t.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};const n=globalThis.process;if(n){const r=n.versions;if(r&&r.node)return{type:"unsupported",error:"Node.js detected but native WebSocket not found.",workaround:"Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){const e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let t=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),new Error(t)}static isWebSocketSupported(){try{return this.detectEnvironment().type==="native"}catch{return!1}}}const pa="2.120.0",ma=`realtime-js/${pa}`,sr="1.0.0",ir="2.0.0",fa=ir,ga=1e4,va=15e3,ba=1e4,ya=100,Me={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},nr={close:"phx_close",error:"phx_error",join:"phx_join",leave:"phx_leave",access_token:"access_token"},Ys={connecting:"connecting",closing:"closing",closed:"closed"};class Mt{constructor(e){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT="broadcast",this.allowedMetadataKeys=Mt.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=e??Mt.DEFAULT_METADATA_KEYS}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event=="string")return t(this._binaryEncodeUserBroadcastPush(e));let i=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(i))}_binaryEncodeUserBroadcastPush(e){var t;return this._isArrayBuffer((t=e.payload)===null||t===void 0?void 0:t.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){var t,i;const n=(i=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&i!==void 0?i:new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,n)}_encodeJsonUserBroadcastPush(e){var t,i;const n=(i=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&i!==void 0?i:{},a=new TextEncoder().encode(JSON.stringify(n)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,a)}_encodeUserBroadcastPush(e,t,i){var n,r;const a=new TextEncoder,o=a.encode(e.topic),c=a.encode((n=e.ref)!==null&&n!==void 0?n:""),l=a.encode((r=e.join_ref)!==null&&r!==void 0?r:""),d=a.encode(e.payload.event),u=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},m=a.encode(Object.keys(u).length===0?"":JSON.stringify(u));if(l.length>255)throw new Error(`joinRef length ${l.length} exceeds maximum of 255`);if(c.length>255)throw new Error(`ref length ${c.length} exceeds maximum of 255`);if(o.length>255)throw new Error(`topic length ${o.length} exceeds maximum of 255`);if(d.length>255)throw new Error(`userEvent length ${d.length} exceeds maximum of 255`);if(m.length>255)throw new Error(`metadata length ${m.length} exceeds maximum of 255`);const h=this.USER_BROADCAST_PUSH_META_LENGTH+l.length+c.length+o.length+d.length+m.length,f=new ArrayBuffer(this.HEADER_LENGTH+h),g=new DataView(f),b=new Uint8Array(f);let y=0;g.setUint8(y++,this.KINDS.userBroadcastPush),g.setUint8(y++,l.length),g.setUint8(y++,c.length),g.setUint8(y++,o.length),g.setUint8(y++,d.length),g.setUint8(y++,m.length),g.setUint8(y++,t),b.set(l,y),y+=l.length,b.set(c,y),y+=c.length,b.set(o,y),y+=o.length,b.set(d,y),y+=d.length,b.set(m,y),y+=m.length;var _=new Uint8Array(f.byteLength+i.byteLength);return _.set(new Uint8Array(f),0),_.set(new Uint8Array(i),f.byteLength),_.buffer}decode(e,t){if(this._isArrayBuffer(e)){let i=this._binaryDecode(e);return t(i)}if(typeof e=="string"){const i=JSON.parse(e),[n,r,a,o,c]=i;return t({join_ref:n,ref:r,topic:a,event:o,payload:c})}return t({})}_binaryDecode(e){const t=new DataView(e),i=t.getUint8(0),n=new TextDecoder;switch(i){case this.KINDS.userBroadcast:return this._decodeUserBroadcast(e,t,n)}}_decodeUserBroadcast(e,t,i){const n=t.getUint8(1),r=t.getUint8(2),a=t.getUint8(3),o=t.getUint8(4);let c=this.HEADER_LENGTH+4;const l=i.decode(e.slice(c,c+n));c=c+n;const d=i.decode(e.slice(c,c+r));c=c+r;const u=i.decode(e.slice(c,c+a));c=c+a;const m=e.slice(c,e.byteLength),h=o===this.JSON_ENCODING?JSON.parse(i.decode(m)):m,f={type:this.BROADCAST_EVENT,event:d,payload:h};return a>0&&(f.meta=JSON.parse(u)),{join_ref:null,ref:null,topic:l,event:this.BROADCAST_EVENT,payload:f}}_isArrayBuffer(e){var t;return e instanceof ArrayBuffer||((t=e?.constructor)===null||t===void 0?void 0:t.name)==="ArrayBuffer"}_pick(e,t){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).filter(([i])=>t.includes(i)))}}Mt.DEFAULT_METADATA_KEYS=["persist"];var Y;(function(s){s.abstime="abstime",s.bool="bool",s.date="date",s.daterange="daterange",s.float4="float4",s.float8="float8",s.int2="int2",s.int4="int4",s.int4range="int4range",s.int8="int8",s.int8range="int8range",s.json="json",s.jsonb="jsonb",s.money="money",s.numeric="numeric",s.oid="oid",s.reltime="reltime",s.text="text",s.time="time",s.timestamp="timestamp",s.timestamptz="timestamptz",s.timetz="timetz",s.tsrange="tsrange",s.tstzrange="tstzrange"})(Y||(Y={}));const Ui=(s,e,t={})=>{var i;const n=(i=t.skipTypes)!==null&&i!==void 0?i:[];return e?Object.keys(e).reduce((r,a)=>(r[a]=_a(a,s,e,n),r),{}):{}},_a=(s,e,t,i)=>{const n=e.find(o=>o.name===s),r=n?.type,a=t[s];return r&&!i.includes(r)?rr(r,a):Xs(a)},rr=(s,e)=>{if(s.charAt(0)==="_"){const t=s.slice(1,s.length);return Sa(e,t)}switch(s){case Y.bool:return wa(e);case Y.float4:case Y.float8:case Y.int2:case Y.int4:case Y.int8:case Y.numeric:case Y.oid:return ka(e);case Y.json:case Y.jsonb:return $a(e);case Y.timestamp:return xa(e);case Y.abstime:case Y.date:case Y.daterange:case Y.int4range:case Y.int8range:case Y.money:case Y.reltime:case Y.text:case Y.time:case Y.timestamptz:case Y.timetz:case Y.tsrange:case Y.tstzrange:return Xs(e);default:return Xs(e)}},Xs=s=>s,wa=s=>{switch(s){case"t":return!0;case"f":return!1;default:return s}},ka=s=>{if(typeof s=="string"){const e=parseFloat(s);if(!Number.isNaN(e))return e}return s},$a=s=>{if(typeof s=="string")try{return JSON.parse(s)}catch{return s}return s},Sa=(s,e)=>{if(typeof s!="string")return s;const t=s.length-1,i=s[t];if(s[0]==="{"&&i==="}"){let r;const a=s.slice(1,t);try{r=JSON.parse("["+a+"]")}catch{r=a?a.split(","):[]}return r.map(o=>rr(e,o))}return s},xa=s=>typeof s=="string"?s.replace(" ","T"):s,ar=s=>{const e=new URL(s);return e.protocol=e.protocol.replace(/^ws/i,"http"),e.pathname=e.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),e.pathname===""||e.pathname==="/"?e.pathname="/api/broadcast":e.pathname=e.pathname+"/api/broadcast",e.href};var vt=s=>typeof s=="function"?s:function(){return s},Ea=typeof self<"u"?self:null,ht=typeof window<"u"?window:null,Ae=Ea||ht||globalThis,Ta="2.0.0",Aa=1e4,La=1e3,Ra=100,Le={connecting:0,open:1,closing:2,closed:3},he={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},Oe={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave"},Zs={longpoll:"longpoll",websocket:"websocket"},Ia={complete:4},ei="base64url.bearer.phx.",Yt=class{constructor(s,e,t,i){this.channel=s,this.event=e,this.payload=t||function(){return{}},this.receivedResp=null,this.timeout=i,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(s){this.timeout=s,this.reset(),this.send()}send(){this.hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(s,e){return this.hasReceived(s)&&e(this.receivedResp.response),this.recHooks.push({status:s,callback:e}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:s,response:e,_ref:t}){this.recHooks.filter(i=>i.status===s).forEach(i=>i.callback(e))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,s=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=s,this.matchReceive(s)}),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}hasReceived(s){return this.receivedResp&&this.receivedResp.status===s}trigger(s,e){this.channel.trigger(this.refEvent,{status:s,response:e})}},or=class{constructor(s,e){this.callback=s,this.timerCalc=e,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}},Ca=class{constructor(s,e,t){this.state=he.closed,this.topic=s,this.params=vt(e||{}),this.socket=t,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new Yt(this,Oe.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new or(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive("ok",()=>{this.state=he.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(i=>i.send()),this.pushBuffer=[]}),this.joinPush.receive("error",i=>{this.state=he.errored,this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,i),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log("channel",`close ${this.topic}`),this.state=he.closed,this.socket.remove(this)}),this.onError(i=>{this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,i),this.isJoining()&&this.joinPush.reset(),this.state=he.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive("timeout",()=>{this.socket.hasLogger()&&this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),new Yt(this,Oe.leave,vt({}),this.timeout).send(),this.state=he.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(Oe.reply,(i,n)=>{this.trigger(this.replyEventName(n),i)})}join(s=this.timeout){if(this.joinedOnce)throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");return this.timeout=s,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(s=>s.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=he.closed,this.bindings=[]}onClose(s){this.on(Oe.close,s)}onError(s){return this.on(Oe.error,e=>s(e))}on(s,e){let t=this.bindingRef++;return this.bindings.push({event:s,ref:t,callback:e}),t}off(s,e){this.bindings=this.bindings.filter(t=>!(t.event===s&&(typeof e>"u"||e===t.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(s,e,t=this.timeout){if(e=e||{},!this.joinedOnce)throw new Error(`tried to push '${s}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let i=new Yt(this,s,function(){return e},t);return this.canPush()?i.send():(i.startTimeout(),this.pushBuffer.push(i)),i}leave(s=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=he.leaving;let e=()=>{this.socket.hasLogger()&&this.socket.log("channel",`leave ${this.topic}`),this.trigger(Oe.close,"leave")},t=new Yt(this,Oe.leave,vt({}),s);return t.receive("ok",()=>e()).receive("timeout",()=>e()),t.send(),this.canPush()||t.trigger("ok",{}),t}onMessage(s,e,t){return e}filterBindings(s,e,t){return!0}isMember(s,e,t,i){return this.topic!==s?!1:i&&i!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log("channel","dropping outdated message",{topic:s,event:e,payload:t,joinRef:i}),!1):!0}joinRef(){return this.joinPush.ref}rejoin(s=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=he.joining,this.joinPush.resend(s))}trigger(s,e,t,i){let n=this.onMessage(s,e,t,i);if(e&&!n)throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");let r=this.bindings.filter(a=>a.event===s&&this.filterBindings(a,e,t));for(let a=0;a<r.length;a++)r[a].callback(n,t,i||this.joinRef())}replyEventName(s){return`chan_reply_${s}`}isClosed(){return this.state===he.closed}isErrored(){return this.state===he.errored}isJoined(){return this.state===he.joined}isJoining(){return this.state===he.joining}isLeaving(){return this.state===he.leaving}},hs=class{static request(s,e,t,i,n,r,a){if(Ae.XDomainRequest){let o=new Ae.XDomainRequest;return this.xdomainRequest(o,s,e,i,n,r,a)}else if(Ae.XMLHttpRequest){let o=new Ae.XMLHttpRequest;return this.xhrRequest(o,s,e,t,i,n,r,a)}else{if(Ae.fetch&&Ae.AbortController)return this.fetchRequest(s,e,t,i,n,r,a);throw new Error("No suitable XMLHttpRequest implementation found")}}static fetchRequest(s,e,t,i,n,r,a){let o={method:s,headers:t,body:i},c=null;return n&&(c=new AbortController,setTimeout(()=>c.abort(),n),o.signal=c.signal),Ae.fetch(e,o).then(l=>l.text()).then(l=>this.parseJSON(l)).then(l=>a&&a(l)).catch(l=>{l.name==="AbortError"&&r?r():a&&a(null)}),c}static xdomainRequest(s,e,t,i,n,r,a){return s.timeout=n,s.open(e,t),s.onload=()=>{let o=this.parseJSON(s.responseText);a&&a(o)},r&&(s.ontimeout=r),s.onprogress=()=>{},s.send(i),s}static xhrRequest(s,e,t,i,n,r,a,o){s.open(e,t,!0),s.timeout=r;for(let[c,l]of Object.entries(i))s.setRequestHeader(c,l);return s.onerror=()=>o&&o(null),s.onreadystatechange=()=>{if(s.readyState===Ia.complete&&o){let c=this.parseJSON(s.responseText);o(c)}},a&&(s.ontimeout=a),s.send(n),s}static parseJSON(s){if(!s||s==="")return null;try{return JSON.parse(s)}catch{return console&&console.log("failed to parse JSON response",s),null}}static serialize(s,e){let t=[];for(var i in s){if(!Object.prototype.hasOwnProperty.call(s,i))continue;let n=e?`${e}[${i}]`:i,r=s[i];typeof r=="object"?t.push(this.serialize(r,n)):t.push(encodeURIComponent(n)+"="+encodeURIComponent(r))}return t.join("&")}static appendParams(s,e){if(Object.keys(e).length===0)return s;let t=s.match(/\?/)?"&":"?";return`${s}${t}${this.serialize(e)}`}},Oa=s=>{let e="",t=new Uint8Array(s),i=t.byteLength;for(let n=0;n<i;n++)e+=String.fromCharCode(t[n]);return btoa(e)},rt=class{constructor(s,e){e&&e.length===2&&e[1].startsWith(ei)&&(this.authToken=atob(e[1].slice(ei.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(s),this.readyState=Le.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(s){return s.replace("ws://","http://").replace("wss://","https://").replace(new RegExp("(.*)/"+Zs.websocket),"$1/"+Zs.longpoll)}endpointURL(){return hs.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(s,e,t){this.close(s,e,t),this.readyState=Le.connecting}ontimeout(){this.onerror("timeout"),this.closeAndRetry(1005,"timeout",!1)}isActive(){return this.readyState===Le.open||this.readyState===Le.connecting}poll(){const s={Accept:"application/json"};this.authToken&&(s["X-Phoenix-AuthToken"]=this.authToken),this.ajax("GET",s,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:i,messages:n}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,"session_gone",!1);return}this.token=i}else t=0;switch(t){case 200:n.forEach(r=>{setTimeout(()=>this.onmessage({data:r}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=Le.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,"forbidden",!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,"internal server error",500);break;default:throw new Error(`unhandled poll status ${t}`)}})}send(s){typeof s!="string"&&(s=Oa(s)),this.currentBatch?this.currentBatch.push(s):this.awaitingBatchAck?this.batchBuffer.push(s):(this.currentBatch=[s],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(s,e=0){this.awaitingBatchAck=!0;const t=e+Ra,i=s.slice(e,t);this.ajax("POST",{"Content-Type":"application/x-ndjson"},i.join(`
`),()=>this.onerror("timeout"),n=>{!n||n.status!==200?(this.awaitingBatchAck=!1,this.onerror(n&&n.status),this.closeAndRetry(1011,"internal server error",!1)):t<s.length?this.batchSend(s,t):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(s,e,t){for(let n of this.reqs)n.abort();this.readyState=Le.closed;let i=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:s,reason:e,wasClean:t});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<"u"?this.onclose(new CloseEvent("close",i)):this.onclose(i)}ajax(s,e,t,i,n){let r,a=()=>{this.reqs.delete(r),i()};r=hs.request(s,this.endpointURL(),e,t,this.timeout,a,o=>{this.reqs.delete(r),this.isActive()&&n(o)}),this.reqs.add(r)}},Pa=class Lt{constructor(e,t={}){let i=t.events||{state:"presence_state",diff:"presence_diff"};this.state=Object.create(null),this.pendingDiffs=[],this.channel=e,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(i.state,n=>{let{onJoin:r,onLeave:a,onSync:o}=this.caller;this.joinRef=this.channel.joinRef(),this.state=Lt.syncState(this.state,n,r,a),this.pendingDiffs.forEach(c=>{this.state=Lt.syncDiff(this.state,c,r,a)}),this.pendingDiffs=[],o()}),this.channel.on(i.diff,n=>{let{onJoin:r,onLeave:a,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(n):(this.state=Lt.syncDiff(this.state,n,r,a),o())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(e){return Lt.list(this.state,e)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,i,n){let r=this.toNullProtoObj(this.clone(e));t=this.toNullProtoObj(t);let a=Object.create(null),o=Object.create(null);return this.map(r,(c,l)=>{t[c]||(o[c]=l)}),this.map(t,(c,l)=>{let d=r[c];if(d){let u=l.metas.map(g=>g.phx_ref),m=d.metas.map(g=>g.phx_ref),h=l.metas.filter(g=>m.indexOf(g.phx_ref)<0),f=d.metas.filter(g=>u.indexOf(g.phx_ref)<0);h.length>0&&(a[c]=l,a[c].metas=h),f.length>0&&(o[c]=this.clone(d),o[c].metas=f)}else a[c]=l}),this.syncDiff(r,{joins:a,leaves:o},i,n)}static syncDiff(e,t,i,n){e=this.toNullProtoObj(e);let{joins:r,leaves:a}=this.clone(t);return i||(i=function(){}),n||(n=function(){}),this.map(r,(o,c)=>{let l=e[o];if(e[o]=this.clone(c),l){let d=e[o].metas.map(m=>m.phx_ref),u=l.metas.filter(m=>d.indexOf(m.phx_ref)<0);e[o].metas.unshift(...u)}i(o,l,c)}),this.map(a,(o,c)=>{let l=e[o];if(!l)return;let d=c.metas.map(u=>u.phx_ref);l.metas=l.metas.filter(u=>d.indexOf(u.phx_ref)<0),n(o,l,c),l.metas.length===0&&delete e[o]}),e}static list(e,t){return t||(t=function(i,n){return n}),this.map(e,(i,n)=>t(i,n))}static map(e,t){return Object.getOwnPropertyNames(e).map(i=>t(i,e[i]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let t=Object.create(null);return Object.getOwnPropertyNames(e).forEach(i=>{t[i]=e[i]}),t}static clone(e){return JSON.parse(JSON.stringify(e))}},Xt={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(s,e){if(s.payload.constructor===ArrayBuffer)return e(this.binaryEncode(s));{let t=[s.join_ref,s.ref,s.topic,s.event,s.payload];return e(JSON.stringify(t))}},decode(s,e){if(s.constructor===ArrayBuffer)return e(this.binaryDecode(s));{let[t,i,n,r,a]=JSON.parse(s);return e({join_ref:t,ref:i,topic:n,event:r,payload:a})}},binaryEncode(s){let{join_ref:e,ref:t,event:i,topic:n,payload:r}=s,a=new TextEncoder,o=a.encode(e),c=a.encode(t),l=a.encode(n),d=a.encode(i);this.assertFieldSize(o.byteLength,"join_ref"),this.assertFieldSize(c.byteLength,"ref"),this.assertFieldSize(l.byteLength,"topic"),this.assertFieldSize(d.byteLength,"event");let u=this.META_LENGTH+o.byteLength+c.byteLength+l.byteLength+d.byteLength,m=new ArrayBuffer(this.HEADER_LENGTH+u),h=new Uint8Array(m),f=new DataView(m),g=0;f.setUint8(g++,this.KINDS.push),f.setUint8(g++,o.byteLength),f.setUint8(g++,c.byteLength),f.setUint8(g++,l.byteLength),f.setUint8(g++,d.byteLength),h.set(o,g),g+=o.byteLength,h.set(c,g),g+=c.byteLength,h.set(l,g),g+=l.byteLength,h.set(d,g),g+=d.byteLength;var b=new Uint8Array(m.byteLength+r.byteLength);return b.set(h,0),b.set(new Uint8Array(r),m.byteLength),b.buffer},assertFieldSize(s,e){if(s>255)throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${s} bytes`)},binaryDecode(s){let e=new DataView(s),t=e.getUint8(0),i=new TextDecoder;switch(t){case this.KINDS.push:return this.decodePush(s,e,i);case this.KINDS.reply:return this.decodeReply(s,e,i);case this.KINDS.broadcast:return this.decodeBroadcast(s,e,i)}},decodePush(s,e,t){let i=e.getUint8(1),n=e.getUint8(2),r=e.getUint8(3),a=this.HEADER_LENGTH+this.META_LENGTH-1,o=t.decode(s.slice(a,a+i));a=a+i;let c=t.decode(s.slice(a,a+n));a=a+n;let l=t.decode(s.slice(a,a+r));a=a+r;let d=s.slice(a,s.byteLength);return{join_ref:o,ref:null,topic:c,event:l,payload:d}},decodeReply(s,e,t){let i=e.getUint8(1),n=e.getUint8(2),r=e.getUint8(3),a=e.getUint8(4),o=this.HEADER_LENGTH+this.META_LENGTH,c=t.decode(s.slice(o,o+i));o=o+i;let l=t.decode(s.slice(o,o+n));o=o+n;let d=t.decode(s.slice(o,o+r));o=o+r;let u=t.decode(s.slice(o,o+a));o=o+a;let m=s.slice(o,s.byteLength),h={status:u,response:m};return{join_ref:c,ref:l,topic:d,event:Oe.reply,payload:h}},decodeBroadcast(s,e,t){let i=e.getUint8(1),n=e.getUint8(2),r=this.HEADER_LENGTH+2,a=t.decode(s.slice(r,r+i));r=r+i;let o=t.decode(s.slice(r,r+n));r=r+n;let c=s.slice(r,s.byteLength);return{join_ref:null,ref:null,topic:a,event:o,payload:c}}},ja=class{constructor(s,e={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=e.timeout||Aa,this.transport=e.transport||Ae.WebSocket||rt,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=e.longPollFallbackMs,this.fallbackTimer=null;let t=null;try{t=Ae&&Ae.sessionStorage}catch{}this.sessionStore=e.sessionStorage||t,this.establishedConnections=0,this.defaultEncoder=Xt.encode.bind(Xt),this.defaultDecoder=Xt.decode.bind(Xt),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=e.binaryType||"arraybuffer",this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport!==rt?(this.encode=e.encode||this.defaultEncoder,this.decode=e.decode||this.defaultDecoder):(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder);let i=null;ht&&ht.addEventListener&&(ht.addEventListener("pagehide",n=>{this.conn&&(this.disconnect(),i=this.connectClock)}),ht.addEventListener("pageshow",n=>{i===this.connectClock&&(i=null,this.connect())}),ht.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=e.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=e.autoSendHeartbeat??!0,this.heartbeatCallback=e.heartbeatCallback??(()=>{}),this.rejoinAfterMs=n=>e.rejoinAfterMs?e.rejoinAfterMs(n):[1e3,2e3,5e3][n-1]||1e4,this.reconnectAfterMs=n=>e.reconnectAfterMs?e.reconnectAfterMs(n):[10,50,100,150,200,250,500,1e3,2e3][n-1]||5e3,this.logger=e.logger||null,!this.logger&&e.debug&&(this.logger=(n,r,a)=>{console.log(`${n}: ${r}`,a)}),this.longpollerTimeout=e.longpollerTimeout||2e4,this.params=vt(e.params||{}),this.endPoint=`${s}/${Zs.websocket}`,this.vsn=e.vsn||Ta,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new or(()=>{if(this.pageHidden){this.log("Not reconnecting as page is hidden!"),this.teardown();return}this.teardown(async()=>{e.beforeReconnect&&await e.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=e.authToken&&vt(e.authToken)}getLongPollTransport(){return rt}replaceTransport(s){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&(this.conn.close(),this.conn=null),this.transport=s}protocol(){return location.protocol.match(/^https/)?"wss":"ws"}endPointURL(){let s=hs.appendParams(hs.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return s.charAt(0)!=="/"?s:s.charAt(1)==="/"?`${this.protocol()}:${s}`:`${this.protocol()}://${location.host}${s}`}disconnect(s,e,t){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,s&&s()},e,t)}connect(s){s&&(console&&console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"),this.params=vt(s)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==rt?this.connectWithFallback(rt,this.longPollFallbackMs):this.transportConnect())}log(s,e,t){this.logger&&this.logger(s,e,t)}hasLogger(){return this.logger!==null}onOpen(s){let e=this.makeRef();return this.stateChangeCallbacks.open.push([e,s]),e}onClose(s){let e=this.makeRef();return this.stateChangeCallbacks.close.push([e,s]),e}onError(s){let e=this.makeRef();return this.stateChangeCallbacks.error.push([e,s]),e}onMessage(s){let e=this.makeRef();return this.stateChangeCallbacks.message.push([e,s]),e}onHeartbeat(s){this.heartbeatCallback=s}ping(s){if(!this.isConnected())return!1;let e=this.makeRef(),t=Date.now();this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:e});let i=this.onMessage(n=>{n.ref===e&&(this.off([i]),s(Date.now()-t))});return!0}transportName(s){switch(s){case rt:return"LongPoll";default:return s.name}}transportConnect(){this.connectClock++,this.closeWasClean=!1;let s;this.authToken&&(s=["phoenix",`${ei}${btoa(this.authToken()).replace(/=/g,"")}`]),this.conn=new this.transport(this.endPointURL(),s),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(s){return this.sessionStore&&this.sessionStore.getItem(s)}storeSession(s,e){this.sessionStore&&this.sessionStore.setItem(s,e)}connectWithFallback(s,e=2500){clearTimeout(this.fallbackTimer);let t=!1,i=!0,n,r,a=this.transportName(s),o=c=>{this.log("transport",`falling back to ${a}...`,c),this.off([n,r]),i=!1,this.replaceTransport(s),this.transportConnect()};if(this.getSession(`phx:fallback:${a}`))return o("memorized");this.fallbackTimer=setTimeout(o,e),r=this.onError(c=>{this.log("transport","error",c),i&&!t&&(clearTimeout(this.fallbackTimer),o(c))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(t=!0,!i){let c=this.transportName(s);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${c}`,"true"),this.log("transport",`established ${c} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(o,e),this.ping(c=>{this.log("transport","connected to primary after",c),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log("transport",`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks("open")}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(s){this.log("error","error in heartbeat callback",s)}this.triggerChanError(new Error("heartbeat timeout")),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),La,"heartbeat timeout")}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(s,e,t){if(!this.conn)return s&&s();const i=this.conn;this.waitForBufferDone(i,()=>{e?i.close(e,t||""):i.close(),this.waitForSocketClosed(i,()=>{this.conn===i&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),s&&s()})})}waitForBufferDone(s,e,t=1){if(t===5||!s.bufferedAmount){e();return}setTimeout(()=>{this.waitForBufferDone(s,e,t+1)},150*t)}waitForSocketClosed(s,e,t=1){if(t===5||s.readyState===Le.closed){e();return}setTimeout(()=>{this.waitForSocketClosed(s,e,t+1)},150*t)}onConnClose(s){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log("transport","close",s),this.triggerChanError(s),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks("close",s)}onConnError(s){this.hasLogger()&&this.log("transport","error",s);let e=this.transport,t=this.establishedConnections;this.triggerStateCallbacks("error",s,e,t),(e===this.transport||t>0)&&this.triggerChanError(s)}triggerChanError(s){this.channels.forEach(e=>{e.isErrored()||e.isLeaving()||e.isClosed()||e.trigger(Oe.error,s)})}connectionState(){switch(this.conn&&this.conn.readyState){case Le.connecting:return"connecting";case Le.open:return"open";case Le.closing:return"closing";default:return"closed"}}isConnected(){return this.connectionState()==="open"}remove(s){this.off(s.stateChangeRefs),this.channels=this.channels.filter(e=>e!==s)}off(s){for(let e in this.stateChangeCallbacks)this.stateChangeCallbacks[e]=this.stateChangeCallbacks[e].filter(([t])=>s.indexOf(t)===-1)}channel(s,e={}){let t=new Ca(s,e,this);return this.channels.push(t),t}push(s){if(this.hasLogger()){let{topic:e,event:t,payload:i,ref:n,join_ref:r}=s;this.log("push",`${e} ${t} (${r}, ${n})`,i)}this.isConnected()?this.encode(s,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(s,e=>this.conn.send(e)))}makeRef(){let s=this.ref+1;return s===this.ref?this.ref=0:this.ref=s,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(s){this.log("error","error in heartbeat callback",s)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(s){this.log("error","error in heartbeat callback",s)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(s=>s()),this.sendBuffer=[])}onConnMessage(s){this.decode(s.data,e=>{let{topic:t,event:i,payload:n,ref:r,join_ref:a}=e;if(r&&r===this.pendingHeartbeatRef){const o=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(n.status==="ok"?"ok":"error",o)}catch(c){this.log("error","error in heartbeat callback",c)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log("receive",`${n.status||""} ${t} ${i} ${r&&"("+r+")"||""}`.trim(),n);for(let o=0;o<this.channels.length;o++){const c=this.channels[o];c.isMember(t,i,n,a)&&c.trigger(i,n,r,a)}this.triggerStateCallbacks("message",e)})}triggerStateCallbacks(s,...e){try{this.stateChangeCallbacks[s].forEach(([t,i])=>{try{i(...e)}catch(n){this.log("error",`error in ${s} callback`,n)}})}catch(t){this.log("error",`error triggering ${s} callbacks`,t)}}leaveOpenTopic(s){let e=this.channels.find(t=>t.topic===s&&(t.isJoined()||t.isJoining()));e&&(this.hasLogger()&&this.log("transport",`leaving duplicate topic "${s}"`),e.leave())}};class Pt{constructor(e,t){const i=Na(t);this.presence=new Pa(e.getChannel(),i),this.presence.onJoin((n,r,a)=>{const o=Pt.onJoinPayload(n,r,a);e.getChannel().trigger("presence",o)}),this.presence.onLeave((n,r,a)=>{const o=Pt.onLeavePayload(n,r,a);e.getChannel().trigger("presence",o)}),this.presence.onSync(()=>{e.getChannel().trigger("presence",{event:"sync"})})}get state(){return Pt.transformState(this.presence.state)}static transformState(e){return e=qa(e),Object.getOwnPropertyNames(e).reduce((t,i)=>{const n=e[i];return t[i]=as(n),t},{})}static onJoinPayload(e,t,i){const n=Di(t),r=as(i);return{event:"join",key:e,currentPresences:n,newPresences:r}}static onLeavePayload(e,t,i){const n=Di(t),r=as(i);return{event:"leave",key:e,currentPresences:n,leftPresences:r}}}function as(s){return s.metas.map(e=>{const t=Object.getOwnPropertyDescriptors(e),i=Object.defineProperties({},t);return i.presence_ref=i.phx_ref,delete i.phx_ref,delete i.phx_ref_prev,i})}function qa(s){return JSON.parse(JSON.stringify(s))}function Na(s){return s?.events&&{events:s.events}}function Di(s){return s?.metas?as(s):[]}var Bi;(function(s){s.SYNC="sync",s.JOIN="join",s.LEAVE="leave"})(Bi||(Bi={}));class Ma{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new Pt(this.channel.channelAdapter,t)}}function Ua(s){if(s instanceof Error)return s;if(typeof s=="string")return new Error(s);if(s&&typeof s=="object"){const e=s;if(typeof e.code=="number"){const t=typeof e.reason=="string"&&e.reason?` (${e.reason})`:"";return new Error(`socket closed: ${e.code}${t}`,{cause:s})}return new Error("channel error: transport failure",{cause:s})}return new Error("channel error: connection lost")}class Da{constructor(e,t,i){const n=Ba(i);this.channel=e.getSocket().channel(t,n),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,i){let n;try{n=this.channel.push(e,t,i)}catch{throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>ya){const r=this.channel.pushBuffer.shift();r.cancelTimeout(),this.socket.log("channel",`discarded push due to buffer overflow: ${r.event}`,r.payload())}return n}updateJoinPayload(e){const t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===Me.joined}isJoined(){return this.state===Me.joined}isJoining(){return this.state===Me.joining}isClosed(){return this.state===Me.closed}isLeaving(){return this.state===Me.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}}function Ba(s){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},s.config)}}const Fa=/[,()"\\]/,Wa=s=>Fa.test(s)||s!==s.trim(),Ha=s=>`"${s.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`,Fi=s=>{const e=s===null?"null":String(s);return Wa(e)?Ha(e):e},za=s=>s===null?"null":String(s),Va=(s,e)=>{if(s==="in"){const t=Array.isArray(e)?e:[e];if(t.length===0)throw new Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(t)).map(n=>Fi(n)).join(",")})`}return s==="is"?`is.${za(e)}`:`${s}.${Fi(e)}`};class Ka{constructor(){this.filters=[]}add(e,t,i,n=!1){const r=n?"not.":"";return this.filters.push(`${e}=${r}${Va(t,i)}`),this}eq(e,t){return this.add(e,"eq",t)}neq(e,t){return this.add(e,"neq",t)}gt(e,t){return this.add(e,"gt",t)}gte(e,t){return this.add(e,"gte",t)}lt(e,t){return this.add(e,"lt",t)}lte(e,t){return this.add(e,"lte",t)}in(e,t){return this.add(e,"in",t)}like(e,t){return this.add(e,"like",t)}ilike(e,t){return this.add(e,"ilike",t)}match(e,t){return this.add(e,"match",t)}imatch(e,t){return this.add(e,"imatch",t)}is(e,t){return this.add(e,"is",t)}isDistinct(e,t){return this.add(e,"isdistinct",t)}not(e,t,i){return this.add(e,t,i,!0)}build(){return this.filters.join(",")}toString(){return this.build()}}var Wi;(function(s){s.ALL="*",s.INSERT="INSERT",s.UPDATE="UPDATE",s.DELETE="DELETE"})(Wi||(Wi={}));var Je;(function(s){s.BROADCAST="broadcast",s.PRESENCE="presence",s.POSTGRES_CHANGES="postgres_changes",s.SYSTEM="system"})(Je||(Je={}));var Pe;(function(s){s.SUBSCRIBED="SUBSCRIBED",s.TIMED_OUT="TIMED_OUT",s.CLOSED="CLOSED",s.CHANNEL_ERROR="CHANNEL_ERROR"})(Pe||(Pe={}));class je{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},i){var n,r;if(this.topic=e,this.params=t,this.socket=i,this.bindings={},this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config),this.channelAdapter=new Da(this.socket.socketAdapter,e,this.params),this.presence=new Ma(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=ar(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&(!((r=(n=this.params.config)===null||n===void 0?void 0:n.broadcast)===null||r===void 0)&&r.replay))throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,t=this.timeout){var i,n,r,a;if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){const{config:{broadcast:o,presence:c,private:l,postgres_changes_options:d}}=this.params,u=(n=(i=this.bindings.postgres_changes)===null||i===void 0?void 0:i.map(b=>b.filter))!==null&&n!==void 0?n:[],m=!!this.bindings[Je.PRESENCE]&&this.bindings[Je.PRESENCE].length>0||((r=this.params.config.presence)===null||r===void 0?void 0:r.enabled)===!0,h={},f=Object.assign({broadcast:o,presence:Object.assign(Object.assign({},c),{enabled:m}),postgres_changes:u,private:l},d?{postgres_changes_options:d}:{});this.socket.accessTokenValue&&(h.access_token=this.socket.accessTokenValue),this._onError(b=>{e?.(Pe.CHANNEL_ERROR,Ua(b))}),this._onClose(()=>e?.(Pe.CLOSED)),this.updateJoinPayload(Object.assign({config:f},h)),this._updateFilterMessage();const g=d?.wait&&u.length>0?Math.max(t,((a=d.timeout)!==null&&a!==void 0?a:va)+ba):t;this.channelAdapter.subscribe(g).receive("ok",async({postgres_changes:b})=>{if(this.socket._isManualToken()||this.socket.setAuth(),b===void 0){e?.(Pe.SUBSCRIBED);return}this._updatePostgresBindings(b,e)}).receive("error",b=>{this.state=Me.errored;const y=Object.values(b).join(", ")||"error";e?.(Pe.CHANNEL_ERROR,new Error(y,{cause:b}))}).receive("timeout",()=>{e?.(Pe.TIMED_OUT)})}return this}_updatePostgresBindings(e,t){var i;const n=this.bindings.postgres_changes,r=(i=n?.length)!==null&&i!==void 0?i:0,a=[];for(let o=0;o<r;o++){const c=n[o],{filter:{event:l,schema:d,table:u,filter:m}}=c,h=e&&e[o];if(h&&h.event===l&&je.isFilterValueEqual(h.schema,d)&&je.isFilterValueEqual(h.table,u)&&je.isFilterValueEqual(h.filter,m))a.push(Object.assign(Object.assign({},c),{id:h.id}));else{this.unsubscribe(),this.state=Me.errored,t?.(Pe.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=a,this.state!=Me.errored&&t&&t(Pe.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,i){const n=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),r=e===Je.PRESENCE||e===Je.POSTGRES_CHANGES;if(n&&r)throw this.socket.log("channel",`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,t,i)}async httpSend(e,t,i={}){var n;if(t==null)return Promise.reject(new Error("Payload is required for httpSend()"));const r=t instanceof ArrayBuffer||ArrayBuffer.isView(t),a={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":r?"application/octet-stream":"application/json"};this.socket.accessTokenValue&&(a.Authorization=`Bearer ${this.socket.accessTokenValue}`);const o=new URL(this.broadcastEndpointURL);if(o.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&o.searchParams.set("private","true"),i.persist){if(!this.private)return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));const u=typeof i.persist=="object"?i.persist.ttl:void 0;u===void 0?o.searchParams.set("persist","true"):o.searchParams.set("persist[ttl]",String(u))}const c={method:"POST",headers:a,body:r?t:JSON.stringify(t)},l=await this._fetchWithTimeout(o.toString(),c,(n=i.timeout)!==null&&n!==void 0?n:this.timeout);if(l.status===202)return{success:!0};if(l.status===404)return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));let d=l.statusText;try{const u=await l.json();d=u.error||u.message||d}catch{}return Promise.reject(new Error(d))}async send(e,t={}){var i,n;if(e.type==="broadcast"&&e.persist&&(!this.private||this.socket.vsn===sr)){const r=this.private?"Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.":"Realtime send() cannot store a message on a public channel.";return this.socket.hasLogger()?this.socket.log("channel",r):console.error(r),"error"}if(!this.channelAdapter.canPush()&&e.type==="broadcast"){const r="Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";this.socket.hasLogger()?this.socket.log("channel",r):console.warn(r);const{event:a,payload:o}=e;if(e.persist){const d="Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";return this.socket.hasLogger()?this.socket.log("channel",d):console.error(d),"error"}const c={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"};this.socket.accessTokenValue&&(c.Authorization=`Bearer ${this.socket.accessTokenValue}`);const l={method:"POST",headers:c,body:JSON.stringify({messages:[{topic:this.subTopic,event:a,payload:o,private:this.private}]})};try{const d=await this._fetchWithTimeout(this.broadcastEndpointURL,l,(i=t.timeout)!==null&&i!==void 0?i:this.timeout);return await((n=d.body)===null||n===void 0?void 0:n.cancel()),d.ok?"ok":"error"}catch(d){return d instanceof Error&&d.name==="AbortError"?"timed out":"error"}}else return new Promise(r=>{var a,o,c;const l=this.channelAdapter.push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((c=(o=(a=this.params)===null||a===void 0?void 0:a.config)===null||o===void 0?void 0:o.broadcast)===null||c===void 0)&&c.ack)&&r("ok"),l.receive("ok",()=>r("ok")),l.receive("error",d=>r(e.persist&&typeof d?.error=="string"?d.error:"error")),l.receive("timeout",()=>r("timed out"))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive("ok",()=>t("ok")).receive("timeout",()=>t("timed out")).receive("error",()=>t("error"))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,i){const n=new AbortController,r=setTimeout(()=>n.abort(),i),a=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:n.signal}));return clearTimeout(r),a}_on(e,t,i){var n;const r=e.toLocaleLowerCase(),a=t?.filter;if((a instanceof Ka||typeof a=="object"&&a!==null&&typeof a.build=="function")&&(t=Object.assign(Object.assign({},t),{filter:a.build()})),r===Je.POSTGRES_CHANGES&&((n=this.bindings[r])===null||n===void 0?void 0:n.find(d=>je.isSamePostgresFilter(d.filter,t))))return this.socket.log("error",`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,t),this;const o=this.channelAdapter.on(e,i),c={type:r,filter:t,callback:i,ref:o};return this.bindings[r]?this.bindings[r].push(c):this.bindings[r]=[c],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,i)=>{var n,r,a,o,c,l,d;const u=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(u,i))return!1;const m=(n=this.bindings[u])===null||n===void 0?void 0:n.find(h=>h.ref===e.ref);if(!m)return!0;if(["broadcast","presence","postgres_changes"].includes(u))if("id"in m){const h=m.id,f=(r=m.filter)===null||r===void 0?void 0:r.event;return h&&((a=t.ids)===null||a===void 0?void 0:a.includes(h))&&(f==="*"||f?.toLocaleLowerCase()===((o=t.data)===null||o===void 0?void 0:o.type.toLocaleLowerCase()))}else{const h=(l=(c=m?.filter)===null||c===void 0?void 0:c.event)===null||l===void 0?void 0:l.toLocaleLowerCase();return h==="*"||h===((d=t?.event)===null||d===void 0?void 0:d.toLocaleLowerCase())}else return m.type.toLocaleLowerCase()===u})}_notThisChannelEvent(e,t){const{close:i,error:n,leave:r,join:a}=nr;return t&&[i,n,r,a].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,i)=>{if(typeof t=="object"&&"ids"in t){const n=t.data,{schema:r,table:a,commit_timestamp:o,type:c,errors:l}=n;return Object.assign(Object.assign({},{schema:r,table:a,commit_timestamp:o,eventType:c,new:{},old:{},errors:l}),this._getPayloadRecords(n))}return t})}copyBindings(e){if(this.joinedOnce)throw new Error("cannot copy bindings into joined channel");for(const t in e.bindings)for(const i of e.bindings[t])this._on(i.type,i.filter,i.callback)}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}static isSamePostgresFilter(e,t){var i,n,r,a;const o=(n=(i=e?.select)===null||i===void 0?void 0:i.join())!==null&&n!==void 0?n:void 0,c=(a=(r=t?.select)===null||r===void 0?void 0:r.join())!==null&&a!==void 0?a:void 0;return e?.event===t?.event&&je.isFilterValueEqual(e?.schema,t?.schema)&&je.isFilterValueEqual(e?.table,t?.table)&&je.isFilterValueEqual(e?.filter,t?.filter)&&o===c}_getPayloadRecords(e){const t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=Ui(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=Ui(e.columns,e.old_record)),t}}class Ga{constructor(e,t){this.socket=new ja(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,i,n=1e4){return new Promise(r=>{setTimeout(()=>r("timeout"),n),this.socket.disconnect(()=>{e(),r("ok")},t,i)})}push(e){this.socket.push(e)}log(e,t,i){this.socket.log(e,t,i)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==Ys.connecting}isDisconnecting(){return this.socket.connectionState()==Ys.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}}const Hi={HEARTBEAT_INTERVAL:25e3},Ja=[1e3,2e3,5e3,1e4],Qa=1e4;function Ya(){const s=new Map;return{get length(){return s.size},clear(){s.clear()},getItem(e){return s.has(e)?s.get(e):null},key(e){var t;return(t=Array.from(s.keys())[e])!==null&&t!==void 0?t:null},removeItem(e){s.delete(e)},setItem(e,t){s.set(e,String(t))}}}function Xa(){try{if(typeof globalThis<"u"&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return Ya()}const Za=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;class eo{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){var i;if(this.channels=new Array,this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint="",this.headers={},this.params={},this.ref=0,this.serializer=new Mt,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=r=>r?(...a)=>r(...a):(...a)=>fetch(...a),!(!((i=t?.params)===null||i===void 0)&&i.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=t.params.apikey;const n=this._initializeOptions(t);this.socketAdapter=new Ga(e,n),this.httpEndpoint=ar(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely("connect"),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){const t=e.message;throw new Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this._cancelPendingDisconnect(),this.isDisconnecting()?"ok":await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return t==="ok"&&e.teardown(),t}async removeAllChannels(){const e=this.channels.map(async i=>{const n=await i.unsubscribe();return i.teardown(),n}),t=await Promise.all(e);return await this.disconnect(),t}log(e,t,i){this.socketAdapter.log(e,t,i)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||Ys.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){const i=`realtime:${e}`,n=this.getChannels().find(r=>r.topic===i);if(n)return n;{const r=new je(`realtime:${e}`,t,this);return this._cancelPendingDisconnect(),this.channels.push(r),r}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){const t=++this._authGeneration,i=this._performAuth(e,t);t===this._authGeneration&&(this._authPromise=i);try{await i}finally{this._authPromise===i&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic),this.channels.length===0&&(this.log("transport","no channels remaining, scheduling disconnect"),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log("transport","disconnecting immediately - no channels"),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log("transport","deferred disconnect fired - no channels, disconnecting"),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log("transport",`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log("transport","pending disconnect cancelled - channel activity detected"),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,t){let i,n=!1;if(e)i=e,n=!0;else if(this.accessToken)try{i=await this.accessToken()}catch(r){this.log("error","Error fetching access token from callback",r),i=this.accessTokenValue}else i=this.accessTokenValue;t===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:n&&(this._manuallySetToken=!0),this.accessTokenValue!=i&&(this.accessTokenValue=i,this.channels.forEach(r=>{const a={access_token:i,version:ma};r.updateJoinPayload(a),r.joinedOnce&&r.channelAdapter.isJoined()&&r.channelAdapter.push(nr.access_token,{access_token:i})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this._isManualToken()||this.setAuth().catch(t=>{this.log("error",`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(t=>{this.log("error","error waiting for auth on connect",t)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,i)=>{t!=="disconnected"&&(t=="sent"&&this._setAuthSafely(),e&&e(t,i))}}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");const e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&(this.log("worker","terminating worker"),this.workerRef.terminate(),this.workerRef=void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{const i=new Blob([Za],{type:"application/javascript"});t=URL.createObjectURL(i)}return t}_initializeOptions(e){var t,i,n,r,a,o,c,l,d,u,m,h;this.worker=(t=e?.worker)!==null&&t!==void 0?t:!1,this.accessToken=(i=e?.accessToken)!==null&&i!==void 0?i:null;const f={};f.timeout=(n=e?.timeout)!==null&&n!==void 0?n:ga,f.heartbeatIntervalMs=(r=e?.heartbeatIntervalMs)!==null&&r!==void 0?r:Hi.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=(a=e?.disconnectOnEmptyChannelsAfterMs)!==null&&a!==void 0?a:2*((o=e?.heartbeatIntervalMs)!==null&&o!==void 0?o:Hi.HEARTBEAT_INTERVAL),f.transport=(c=e?.transport)!==null&&c!==void 0?c:ha.getWebSocketConstructor(),f.params=e?.params,f.logger=e?.logger,f.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),f.sessionStorage=(l=e?.sessionStorage)!==null&&l!==void 0?l:Xa(),f.reconnectAfterMs=(d=e?.reconnectAfterMs)!==null&&d!==void 0?d:(_=>Ja[_-1]||Qa);let g,b;const y=(u=e?.vsn)!==null&&u!==void 0?u:fa;switch(y){case sr:g=(_,w)=>w(JSON.stringify(_)),b=(_,w)=>w(JSON.parse(_));break;case ir:g=this.serializer.encode.bind(this.serializer),b=this.serializer.decode.bind(this.serializer);break;default:throw new Error(`Unsupported serializer version: ${y}`)}if(f.vsn=y,f.encode=(m=e?.encode)!==null&&m!==void 0?m:g,f.decode=(h=e?.decode)!==null&&h!==void 0?h:b,f.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,f.params=Object.assign(Object.assign({},f.params),{log_level:this.logLevel})),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e?.workerUrl,f.autoSendHeartbeat=!this.worker}return f}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}}var Ut=class extends Error{constructor(s,e){super(s),this.name="IcebergError",this.status=e.status,this.icebergType=e.icebergType,this.icebergCode=e.icebergCode,this.details=e.details,this.isCommitStateUnknown=e.icebergType==="CommitStateUnknownException"||[500,502,504].includes(e.status)&&e.icebergType?.includes("CommitState")===!0}isNotFound(){return this.status===404}isConflict(){return this.status===409}isAuthenticationTimeout(){return this.status===419}};function to(s,e,t){const i=new URL(e,s);if(t)for(const[n,r]of Object.entries(t))r!==void 0&&i.searchParams.set(n,r);return i.toString()}async function so(s){return!s||s.type==="none"?{}:s.type==="bearer"?{Authorization:`Bearer ${s.token}`}:s.type==="header"?{[s.name]:s.value}:s.type==="custom"?await s.getHeaders():{}}function io(s){const e=s.fetchImpl??globalThis.fetch;return{async request({method:t,path:i,query:n,body:r,headers:a}){const o=to(s.baseUrl,i,n),c=await so(s.auth),l=await e(o,{method:t,headers:{...r?{"Content-Type":"application/json"}:{},...c,...a},body:r?JSON.stringify(r):void 0}),d=await l.text(),u=(l.headers.get("content-type")||"").includes("application/json"),m=u&&d?JSON.parse(d):d;if(!l.ok){const h=u?m:void 0,f=h?.error;throw new Ut(f?.message??`Request failed with status ${l.status}`,{status:l.status,icebergType:f?.type,icebergCode:f?.code,details:h})}return{status:l.status,headers:l.headers,data:m}}}}function Zt(s){return s.join("")}var no=class{constructor(s,e=""){this.client=s,this.prefix=e}async listNamespaces(s){const e=s?{parent:Zt(s.namespace)}:void 0;return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces`,query:e})).data.namespaces.map(i=>({namespace:i}))}async createNamespace(s,e){const t={namespace:s.namespace,properties:e?.properties};return(await this.client.request({method:"POST",path:`${this.prefix}/namespaces`,body:t})).data}async dropNamespace(s){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${Zt(s.namespace)}`})}async loadNamespaceMetadata(s){return{properties:(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${Zt(s.namespace)}`})).data.properties}}async namespaceExists(s){try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${Zt(s.namespace)}`}),!0}catch(e){if(e instanceof Ut&&e.status===404)return!1;throw e}}async createNamespaceIfNotExists(s,e){try{return await this.createNamespace(s,e)}catch(t){if(t instanceof Ut&&t.status===409)return;throw t}}};function at(s){return s.join("")}var ro=class{constructor(s,e="",t){this.client=s,this.prefix=e,this.accessDelegation=t}async listTables(s){return(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${at(s.namespace)}/tables`})).data.identifiers}async createTable(s,e){const t={};return this.accessDelegation&&(t["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${at(s.namespace)}/tables`,body:e,headers:t})).data.metadata}async updateTable(s,e){const t=await this.client.request({method:"POST",path:`${this.prefix}/namespaces/${at(s.namespace)}/tables/${s.name}`,body:e});return{"metadata-location":t.data["metadata-location"],metadata:t.data.metadata}}async dropTable(s,e){await this.client.request({method:"DELETE",path:`${this.prefix}/namespaces/${at(s.namespace)}/tables/${s.name}`,query:{purgeRequested:String(e?.purge??!1)}})}async loadTable(s){const e={};return this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation),(await this.client.request({method:"GET",path:`${this.prefix}/namespaces/${at(s.namespace)}/tables/${s.name}`,headers:e})).data.metadata}async tableExists(s){const e={};this.accessDelegation&&(e["X-Iceberg-Access-Delegation"]=this.accessDelegation);try{return await this.client.request({method:"HEAD",path:`${this.prefix}/namespaces/${at(s.namespace)}/tables/${s.name}`,headers:e}),!0}catch(t){if(t instanceof Ut&&t.status===404)return!1;throw t}}async createTableIfNotExists(s,e){try{return await this.createTable(s,e)}catch(t){if(t instanceof Ut&&t.status===409)return await this.loadTable({namespace:s.namespace,name:e.name});throw t}}},ao=class{constructor(s){let e="v1";s.catalogName&&(e+=`/${s.catalogName}`);const t=s.baseUrl.endsWith("/")?s.baseUrl:`${s.baseUrl}/`;this.client=io({baseUrl:t,auth:s.auth,fetchImpl:s.fetch}),this.accessDelegation=s.accessDelegation?.join(","),this.namespaceOps=new no(this.client,e),this.tableOps=new ro(this.client,e,this.accessDelegation)}async listNamespaces(s){return this.namespaceOps.listNamespaces(s)}async createNamespace(s,e){return this.namespaceOps.createNamespace(s,e)}async dropNamespace(s){await this.namespaceOps.dropNamespace(s)}async loadNamespaceMetadata(s){return this.namespaceOps.loadNamespaceMetadata(s)}async listTables(s){return this.tableOps.listTables(s)}async createTable(s,e){return this.tableOps.createTable(s,e)}async updateTable(s,e){return this.tableOps.updateTable(s,e)}async dropTable(s,e){await this.tableOps.dropTable(s,e)}async loadTable(s){return this.tableOps.loadTable(s)}async namespaceExists(s){return this.namespaceOps.namespaceExists(s)}async tableExists(s){return this.tableOps.tableExists(s)}async createNamespaceIfNotExists(s,e){return this.namespaceOps.createNamespaceIfNotExists(s,e)}async createTableIfNotExists(s,e){return this.tableOps.createTableIfNotExists(s,e)}};function Dt(s){"@babel/helpers - typeof";return Dt=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Dt(s)}function oo(s,e){if(Dt(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var i=t.call(s,e);if(Dt(i)!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function lo(s){var e=oo(s,"string");return Dt(e)=="symbol"?e:e+""}function co(s,e,t){return(e=lo(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function zi(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(s);e&&(i=i.filter(function(n){return Object.getOwnPropertyDescriptor(s,n).enumerable})),t.push.apply(t,i)}return t}function U(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?zi(Object(t),!0).forEach(function(i){co(s,i,t[i])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):zi(Object(t)).forEach(function(i){Object.defineProperty(s,i,Object.getOwnPropertyDescriptor(t,i))})}return s}var Vt=class extends Error{constructor(s,e="storage",t,i){super(s),this.__isStorageError=!0,this.namespace=e,this.name=e==="vectors"?"StorageVectorsError":"StorageError",this.status=t,this.statusCode=i}toJSON(){return{name:this.name,message:this.message,status:this.status,statusCode:this.statusCode}}};function pi(s){return typeof s=="object"&&s!==null&&"__isStorageError"in s}var ti=class extends Vt{constructor(s,e,t,i="storage",n){super(s,i,e,t),this.name=i==="vectors"?"StorageVectorsApiError":"StorageApiError",this.status=e,this.statusCode=t,this.code=n}toJSON(){return U(U({},super.toJSON()),{},{code:this.code})}},uo=class extends Vt{constructor(s,e,t="storage"){super(s,t),this.name=t==="vectors"?"StorageVectorsUnknownError":"StorageUnknownError",this.originalError=e}};function ps(s,e,t){const i=U({},s),n=e.toLowerCase();for(const r of Object.keys(i))r.toLowerCase()===n&&delete i[r];return i[n]=t,i}function ho(s){const e={};for(const[t,i]of Object.entries(s))e[t.toLowerCase()]=i;return e}const po=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),mo=s=>{if(typeof s!="object"||s===null)return!1;const e=Object.getPrototypeOf(s);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in s)&&!(Symbol.iterator in s)},si=s=>{if(Array.isArray(s))return s.map(t=>si(t));if(typeof s=="function"||s!==Object(s))return s;const e={};return Object.entries(s).forEach(([t,i])=>{const n=t.replace(/([-_][a-z])/gi,r=>r.toUpperCase().replace(/[-_]/g,""));e[n]=si(i)}),e},fo=s=>!s||typeof s!="string"||s.length===0||s.length>100||s.trim()!==s||s.includes("/")||s.includes("\\")?!1:/^[\w!.\*'() &$@=;:+,?-]+$/.test(s),ms=s=>s.split("/").map(encodeURIComponent).join("/"),Vi=s=>{if(typeof s=="object"&&s!==null){const e=s;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error;if(typeof e.error=="object"&&e.error!==null){const t=e.error;if(typeof t.message=="string")return t.message}}return JSON.stringify(s)},go=async(s,e,t,i)=>{if(s!==null&&typeof s=="object"&&"json"in s&&typeof s.json=="function"){const n=s;let r=parseInt(String(n.status),10);Number.isFinite(r)||(r=500),n.json().then(a=>{const o=a?.statusCode||a?.code||r+"";e(new ti(Vi(a),r,o,i,a?.code))}).catch(()=>{const a=r+"";e(new ti(n.statusText||`HTTP ${r} error`,r,a,i))})}else e(new uo(Vi(s),s,i))},vo=(s,e,t,i)=>{const n={method:s,headers:e?.headers||{}};if(s==="GET"||s==="HEAD"||!i)return U(U({},n),t);if(mo(i)){var r;const a=e?.headers||{};let o;for(const[c,l]of Object.entries(a))c.toLowerCase()==="content-type"&&(o=l);n.headers=ps(a,"Content-Type",(r=o)!==null&&r!==void 0?r:"application/json"),n.body=JSON.stringify(i)}else n.body=i;return e?.duplex&&(n.duplex=e.duplex),U(U({},n),t)};async function St(s,e,t,i,n,r,a){return new Promise((o,c)=>{s(t,vo(e,i,n,r)).then(l=>{if(!l.ok)throw l;if(i?.noResolveJson)return l;if(a==="vectors"){const d=l.headers.get("content-type");if(l.headers.get("content-length")==="0"||l.status===204)return{};if(!d||!d.includes("application/json"))return{}}return l.json()}).then(l=>o(l)).catch(l=>go(l,c,i,a))})}function lr(s="storage"){return{get:async(e,t,i,n)=>St(e,"GET",t,i,n,void 0,s),post:async(e,t,i,n,r)=>St(e,"POST",t,n,r,i,s),put:async(e,t,i,n,r)=>St(e,"PUT",t,n,r,i,s),head:async(e,t,i,n)=>St(e,"HEAD",t,U(U({},i),{},{noResolveJson:!0}),n,void 0,s),remove:async(e,t,i,n,r)=>St(e,"DELETE",t,n,r,i,s)}}const bo=lr("storage"),{get:bt,post:xe,put:fs,remove:yt}=bo,be=lr("vectors");var $t=class{constructor(s,e={},t,i="storage"){this.shouldThrowOnError=!1,this.url=s,this.headers=ho(e),this.fetch=po(t),this.namespace=i}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(s,e){return this.headers=ps(this.headers,s,e),this}async handleOperation(s){var e=this;try{return{data:await s(),error:null}}catch(t){if(e.shouldThrowOnError)throw t;if(pi(t))return{data:null,error:t};throw t}}};let cr;cr=Symbol.toStringTag;var yo=class{constructor(s,e){this.downloadFn=s,this.shouldThrowOnError=e,this[cr]="StreamDownloadBuilder",this.promise=null}then(s,e){return this.getPromise().then(s,e)}catch(s){return this.getPromise().catch(s)}finally(s){return this.getPromise().finally(s)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var s=this;try{return{data:(await s.downloadFn()).body,error:null}}catch(e){if(s.shouldThrowOnError)throw e;if(pi(e))return{data:null,error:e};throw e}}};let dr;dr=Symbol.toStringTag;var _o=class{constructor(s,e){this.downloadFn=s,this.shouldThrowOnError=e,this[dr]="BlobDownloadBuilder",this.promise=null}asStream(){return new yo(this.downloadFn,this.shouldThrowOnError)}then(s,e){return this.getPromise().then(s,e)}catch(s){return this.getPromise().catch(s)}finally(s){return this.getPromise().finally(s)}getPromise(){return this.promise||(this.promise=this.execute()),this.promise}async execute(){var s=this;try{return{data:await(await s.downloadFn()).blob(),error:null}}catch(e){if(s.shouldThrowOnError)throw e;if(pi(e))return{data:null,error:e};throw e}}};function Ki(s,e){const t=new URL(s),i=e.pathname.endsWith("/")?e.pathname:`${e.pathname}/`;if(t.origin!==e.origin||!t.pathname.startsWith(i))throw new Vt("Object path escapes the intended bucket endpoint");return t.href}const js={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},wo={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};function Gi(s){const e=Object.fromEntries(Object.entries(s??{}).filter(([,t])=>t!==void 0));return U(U({},wo),e)}var ko=class extends $t{constructor(s,e={},t,i){super(s,e,i,"storage"),this.bucketId=t}async uploadOrUpdate(s,e,t,i){var n=this;return n.handleOperation(async()=>{let r;const a=Gi(i);let o=U(U({},n.headers),s==="POST"&&{"x-upsert":String(a.upsert)});const c=a.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?r=n.prepareUploadFormData(t,a):(r=t,o["cache-control"]=`max-age=${a.cacheControl}`,o["content-type"]=a.contentType,a.contentEncoding&&(o["content-encoding"]=a.contentEncoding),c&&(o["x-metadata"]=n.toBase64(n.encodeMetadata(c))),(typeof ReadableStream<"u"&&r instanceof ReadableStream||r&&typeof r=="object"&&"pipe"in r&&typeof r.pipe=="function")&&!a.duplex&&(a.duplex="half")),i?.headers)for(const[u,m]of Object.entries(i.headers))o=ps(o,u,m);const l=n._removeEmptyFolders(e),d=await(s=="PUT"?fs:xe)(n.fetch,n._getRequestUrl("object",l),r,U({headers:o},a?.duplex?{duplex:a.duplex}:{}));return{path:l,id:d.Id,fullPath:d.Key}})}async upload(s,e,t){return this.uploadOrUpdate("POST",s,e,t)}async uploadToSignedUrl(s,e,t,i){var n=this;const r=n._removeEmptyFolders(s);return n.handleOperation(async()=>{const a=new URL(n._getRequestUrl("object/upload/sign",r));a.searchParams.set("token",e);let o;const c=Gi(i);let l=U(U({},n.headers),{"x-upsert":String(c.upsert)});const d=c.metadata;if(typeof Blob<"u"&&t instanceof Blob||typeof FormData<"u"&&t instanceof FormData?o=n.prepareUploadFormData(t,c):(o=t,l["cache-control"]=`max-age=${c.cacheControl}`,l["content-type"]=c.contentType,c.contentEncoding&&(l["content-encoding"]=c.contentEncoding),d&&(l["x-metadata"]=n.toBase64(n.encodeMetadata(d))),(typeof ReadableStream<"u"&&o instanceof ReadableStream||o&&typeof o=="object"&&"pipe"in o&&typeof o.pipe=="function")&&!c.duplex&&(c.duplex="half")),i?.headers)for(const[u,m]of Object.entries(i.headers))l=ps(l,u,m);return{path:r,fullPath:(await fs(n.fetch,a.toString(),o,U({headers:l},c?.duplex?{duplex:c.duplex}:{}))).Key}})}async createSignedUploadUrl(s,e){var t=this;return t.handleOperation(async()=>{const i=U({},t.headers);e?.upsert&&(i["x-upsert"]="true");const n=await xe(t.fetch,t._getRequestUrl("object/upload/sign",s),{},{headers:i}),r=new URL(t.url+n.url),a=r.searchParams.get("token");if(!a)throw new Vt("No token returned by API");return{signedUrl:r.toString(),path:s,token:a}})}async update(s,e,t){return this.uploadOrUpdate("PUT",s,e,t)}async move(s,e,t){var i=this;return i.handleOperation(async()=>await xe(i.fetch,`${i.url}/object/move`,{bucketId:i.bucketId,sourceKey:s,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId},{headers:i.headers}))}async copy(s,e,t){var i=this;return i.handleOperation(async()=>{const n=t;return{path:(await xe(i.fetch,`${i.url}/object/copy`,{bucketId:i.bucketId,sourceKey:s,destinationKey:e,destinationBucket:t?.destinationBucket,sourceVersionId:t?.sourceVersionId,copyMetadata:typeof n?.copyMetadata=="boolean"?n.copyMetadata:void 0,metadata:n?.copyMetadata===!1?n.metadata:void 0},{headers:i.headers})).Key}})}async createSignedUrl(s,e,t){var i=this;return i.handleOperation(async()=>{const n=typeof t?.transform=="object"&&t.transform!==null&&Object.keys(t.transform).length>0;let r=await xe(i.fetch,i._getRequestUrl("object/sign",s),U(U({expiresIn:e},n?{transform:t.transform}:{}),t?.versionId!=null?{versionId:t.versionId}:{}),{headers:i.headers});const a=new URLSearchParams;t?.download&&a.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&a.set("cacheNonce",String(t.cacheNonce));const o=a.toString();return{signedUrl:encodeURI(`${i.url}${r.signedURL}${o?`&${o}`:""}`)}})}async createSignedUrls(s,e,t){var i=this;return i.handleOperation(async()=>{const n=await xe(i.fetch,`${i.url}/object/sign/${i.bucketId}`,{expiresIn:e,paths:s},{headers:i.headers}),r=new URLSearchParams;t?.download&&r.set("download",t.download===!0?"":t.download),t?.cacheNonce!=null&&r.set("cacheNonce",String(t.cacheNonce));const a=r.toString();return n.map(o=>U(U({},o),{},{signedUrl:o.signedURL?encodeURI(`${i.url}${o.signedURL}${a?`&${a}`:""}`):null}))})}download(s,e,t){const i=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image/authenticated":"object",n=new URLSearchParams;e?.transform&&this.applyTransformOptsToQuery(n,e.transform),e?.cacheNonce!=null&&n.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&n.set("versionId",String(e.versionId));const r=n.toString(),a=()=>bt(this.fetch,this._getRequestUrl(i,s,{queryString:r}),{headers:this.headers,noResolveJson:!0},t);return new _o(a,this.shouldThrowOnError)}async info(s,e){var t=this;const i=new URLSearchParams;e?.versionId!=null&&i.set("versionId",String(e.versionId));const n=i.toString();return t.handleOperation(async()=>si(await bt(t.fetch,t._getRequestUrl("object/info",s,{queryString:n}),{headers:t.headers})))}async exists(s){const{error:e}=await this.info(s);if(!e)return{data:!0,error:null};if(e instanceof ti&&(e.code==="NoSuchKey"||e.status===404&&e.code===void 0))return{data:!1,error:e};throw e}getPublicUrl(s,e){const t=this._getFinalPath(s),i=new URLSearchParams;e?.download&&i.set("download",e.download===!0?"":e.download),e?.transform&&this.applyTransformOptsToQuery(i,e.transform),e?.cacheNonce!=null&&i.set("cacheNonce",String(e.cacheNonce)),e?.versionId!=null&&i.set("versionId",String(e.versionId));const n=i.toString(),r=typeof e?.transform=="object"&&e.transform!==null&&Object.keys(e.transform).length>0?"render/image":"object";return{data:{publicUrl:encodeURI(`${this.url}/${r}/public/${t}`)+(n?`?${n}`:"")}}}async remove(s){var e=this;return e.handleOperation(async()=>await yt(e.fetch,`${e.url}/object/${e.bucketId}`,{prefixes:s},{headers:e.headers}))}async purgeCache(s,e,t){var i=this;return i.handleOperation(async()=>{const n=new URLSearchParams;e?.transformations&&n.set("transformations","true");const r=n.toString();return await yt(i.fetch,i._getRequestUrl("cdn",s,{encodePath:!0,queryString:r}),{},{headers:i.headers},t)})}async list(s,e,t){var i=this;return i.handleOperation(async()=>{const n=e?.sortBy?U(U({},js.sortBy),e.sortBy):js.sortBy,r=U(U(U({},js),e),{},{sortBy:n,prefix:s||""});return await xe(i.fetch,`${i.url}/object/list/${i.bucketId}`,r,{headers:i.headers},t)})}async listV2(s,e){var t=this;return t.handleOperation(async()=>{const i=U({},s);return await xe(t.fetch,`${t.url}/object/list-v2/${t.bucketId}`,i,{headers:t.headers},e)})}prepareUploadFormData(s,e){const t=new FormData,i=[];s instanceof FormData?s.forEach((n,r)=>{typeof n=="string"?t.append(r,n):i.push([r,n])}):i.push(["",s]),t.has("cacheControl")||t.append("cacheControl",e.cacheControl),e.metadata&&!t.has("metadata")&&t.append("metadata",this.encodeMetadata(e.metadata)),e.contentEncoding&&!t.has("contentEncoding")&&t.append("contentEncoding",e.contentEncoding);for(const[n,r]of i)t.append(n,r);return t}encodeMetadata(s){return JSON.stringify(s)}toBase64(s){return typeof Buffer<"u"?Buffer.from(s).toString("base64"):btoa(s)}_getRequestUrl(s,e,{encodePath:t=!1,queryString:i=""}={}){const n=this._getFinalPath(e),r=t?ms(String(this.bucketId)):this.bucketId,a=`${this.url}/${s}/${t?ms(n):n}${i?`?${i}`:""}`,o=new URL(`${this.url}/${s}/`),c=Ki(a,o),l=new URL(`${this.url}/${s}/${r}/`);if(l.pathname.startsWith(o.pathname)){const d=l.pathname.slice(o.pathname.length).split("/")[0];d&&(l.pathname=`${o.pathname}${d}/`)}return Ki(c,l)}_getFinalPath(s){return`${this.bucketId}/${s.replace(/^\/+/,"")}`}_removeEmptyFolders(s){return s.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}applyTransformOptsToQuery(s,e){return e.width&&s.set("width",e.width.toString()),e.height&&s.set("height",e.height.toString()),e.resize&&s.set("resize",e.resize),e.format&&s.set("format",e.format),e.quality&&s.set("quality",e.quality.toString()),s}};const $o="2.120.0",Kt={"X-Client-Info":`storage-js/${$o}`};var So=class extends $t{constructor(s,e={},t,i){const n=new URL(s);i?.useNewHostname&&/supabase\.(co|in|red)$/.test(n.hostname)&&!n.hostname.includes("storage.supabase.")&&(n.hostname=n.hostname.replace("supabase.","storage.supabase."));const r=n.href.replace(/\/$/,""),a=U(U({},Kt),e);super(r,a,t,"storage")}async listBuckets(s){var e=this;return e.handleOperation(async()=>{const t=e.listBucketOptionsToQueryString(s);return await bt(e.fetch,`${e.url}/bucket${t}`,{headers:e.headers})})}async getBucket(s){var e=this;return e.handleOperation(async()=>await bt(e.fetch,`${e.url}/bucket/${s}`,{headers:e.headers}))}async createBucket(s,e={public:!1}){var t=this;return t.handleOperation(async()=>await xe(t.fetch,`${t.url}/bucket`,{id:s,name:s,type:e.type,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async updateBucket(s,e){var t=this;return t.handleOperation(async()=>await fs(t.fetch,`${t.url}/bucket/${s}`,{id:s,name:s,public:e.public,file_size_limit:e.fileSizeLimit,allowed_mime_types:e.allowedMimeTypes,versioning_status:e.versioningStatus},{headers:t.headers}))}async emptyBucket(s){var e=this;return e.handleOperation(async()=>await xe(e.fetch,`${e.url}/bucket/${s}/empty`,{},{headers:e.headers}))}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await yt(e.fetch,`${e.url}/bucket/${s}`,{},{headers:e.headers}))}async getBucketLifecycle(s){var e=this;return e.handleOperation(async()=>await bt(e.fetch,e.bucketLifecycleUrl(s),{headers:e.headers}))}async updateBucketLifecycle(s,e){var t=this;return t.handleOperation(async()=>await fs(t.fetch,t.bucketLifecycleUrl(s),e,{headers:t.headers}))}async deleteBucketLifecycle(s){var e=this;return e.handleOperation(async()=>await yt(e.fetch,e.bucketLifecycleUrl(s),{},{headers:e.headers}))}async purgeBucketCache(s,e,t){var i=this;return i.handleOperation(async()=>{const n=new URLSearchParams;e?.transformations&&n.set("transformations","true");const r=n.toString();return await yt(i.fetch,`${i.url}/cdn/${ms(s)}${r?`?${r}`:""}`,{},{headers:i.headers},t)})}bucketLifecycleUrl(s){return`${this.url}/bucket/${ms(s)}/lifecycle`}listBucketOptionsToQueryString(s){const e={};return s&&("limit"in s&&(e.limit=String(s.limit)),"offset"in s&&(e.offset=String(s.offset)),s.search&&(e.search=s.search),s.sortColumn&&(e.sortColumn=s.sortColumn),s.sortOrder&&(e.sortOrder=s.sortOrder)),Object.keys(e).length>0?"?"+new URLSearchParams(e).toString():""}},xo=class extends $t{constructor(s,e={},t){const i=s.replace(/\/$/,""),n=U(U({},Kt),e);super(i,n,t,"storage")}async createBucket(s){var e=this;return e.handleOperation(async()=>await xe(e.fetch,`${e.url}/bucket`,{name:s},{headers:e.headers}))}async listBuckets(s){var e=this;return e.handleOperation(async()=>{const t=new URLSearchParams;s?.limit!==void 0&&t.set("limit",s.limit.toString()),s?.offset!==void 0&&t.set("offset",s.offset.toString()),s?.sortColumn&&t.set("sortColumn",s.sortColumn),s?.sortOrder&&t.set("sortOrder",s.sortOrder),s?.search&&t.set("search",s.search);const i=t.toString(),n=i?`${e.url}/bucket?${i}`:`${e.url}/bucket`;return await bt(e.fetch,n,{headers:e.headers})})}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await yt(e.fetch,`${e.url}/bucket/${s}`,{},{headers:e.headers}))}from(s){var e=this;if(!fo(s))throw new Vt("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");const t=new ao({baseUrl:this.url,catalogName:s,auth:{type:"custom",getHeaders:async()=>e.headers},fetch:this.fetch}),i=this.shouldThrowOnError;return new Proxy(t,{get(n,r){const a=n[r];return typeof a!="function"?a:async(...o)=>{try{return{data:await a.apply(n,o),error:null}}catch(c){if(i)throw c;return{data:null,error:c}}}}})}},Eo=class extends $t{constructor(s,e={},t){const i=s.replace(/\/$/,""),n=U(U({},Kt),{},{"Content-Type":"application/json"},e);super(i,n,t,"vectors")}async createIndex(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/CreateIndex`,s,{headers:e.headers})||{})}async getIndex(s,e){var t=this;return t.handleOperation(async()=>await be.post(t.fetch,`${t.url}/GetIndex`,{vectorBucketName:s,indexName:e},{headers:t.headers}))}async listIndexes(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/ListIndexes`,s,{headers:e.headers}))}async deleteIndex(s,e){var t=this;return t.handleOperation(async()=>await be.post(t.fetch,`${t.url}/DeleteIndex`,{vectorBucketName:s,indexName:e},{headers:t.headers})||{})}},To=class extends $t{constructor(s,e={},t){const i=s.replace(/\/$/,""),n=U(U({},Kt),{},{"Content-Type":"application/json"},e);super(i,n,t,"vectors")}async putVectors(s){var e=this;if(s.vectors.length<1||s.vectors.length>500)throw new Error("Vector batch size must be between 1 and 500 items");return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/PutVectors`,s,{headers:e.headers})||{})}async getVectors(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/GetVectors`,s,{headers:e.headers}))}async listVectors(s){var e=this;if(s.segmentCount!==void 0){if(s.segmentCount<1||s.segmentCount>16)throw new Error("segmentCount must be between 1 and 16");if(s.segmentIndex!==void 0&&(s.segmentIndex<0||s.segmentIndex>=s.segmentCount))throw new Error(`segmentIndex must be between 0 and ${s.segmentCount-1}`)}return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/ListVectors`,s,{headers:e.headers}))}async queryVectors(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/QueryVectors`,s,{headers:e.headers}))}async deleteVectors(s){var e=this;if(s.keys.length<1||s.keys.length>500)throw new Error("Keys batch size must be between 1 and 500 items");return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/DeleteVectors`,s,{headers:e.headers})||{})}},Ao=class extends $t{constructor(s,e={},t){const i=s.replace(/\/$/,""),n=U(U({},Kt),{},{"Content-Type":"application/json"},e);super(i,n,t,"vectors")}async createBucket(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/CreateVectorBucket`,{vectorBucketName:s},{headers:e.headers})||{})}async getBucket(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/GetVectorBucket`,{vectorBucketName:s},{headers:e.headers}))}async listBuckets(s={}){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/ListVectorBuckets`,s,{headers:e.headers}))}async deleteBucket(s){var e=this;return e.handleOperation(async()=>await be.post(e.fetch,`${e.url}/DeleteVectorBucket`,{vectorBucketName:s},{headers:e.headers})||{})}},Lo=class extends Ao{constructor(s,e={}){super(s,e.headers||{},e.fetch)}from(s){return new Ro(this.url,this.headers,s,this.fetch)}async createBucket(s){var e=()=>super.createBucket,t=this;return e().call(t,s)}async getBucket(s){var e=()=>super.getBucket,t=this;return e().call(t,s)}async listBuckets(s={}){var e=()=>super.listBuckets,t=this;return e().call(t,s)}async deleteBucket(s){var e=()=>super.deleteBucket,t=this;return e().call(t,s)}},Ro=class extends Eo{constructor(s,e,t,i){super(s,e,i),this.vectorBucketName=t}async createIndex(s){var e=()=>super.createIndex,t=this;return e().call(t,U(U({},s),{},{vectorBucketName:t.vectorBucketName}))}async listIndexes(s={}){var e=()=>super.listIndexes,t=this;return e().call(t,U(U({},s),{},{vectorBucketName:t.vectorBucketName}))}async getIndex(s){var e=()=>super.getIndex,t=this;return e().call(t,t.vectorBucketName,s)}async deleteIndex(s){var e=()=>super.deleteIndex,t=this;return e().call(t,t.vectorBucketName,s)}index(s){return new Io(this.url,this.headers,this.vectorBucketName,s,this.fetch)}},Io=class extends To{constructor(s,e,t,i,n){super(s,e,n),this.vectorBucketName=t,this.indexName=i}async putVectors(s){var e=()=>super.putVectors,t=this;return e().call(t,U(U({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async getVectors(s){var e=()=>super.getVectors,t=this;return e().call(t,U(U({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async listVectors(s={}){var e=()=>super.listVectors,t=this;return e().call(t,U(U({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async queryVectors(s){var e=()=>super.queryVectors,t=this;return e().call(t,U(U({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}async deleteVectors(s){var e=()=>super.deleteVectors,t=this;return e().call(t,U(U({},s),{},{vectorBucketName:t.vectorBucketName,indexName:t.indexName}))}},Co=class extends So{constructor(s,e={},t,i){super(s,e,t,i)}from(s){return new ko(this.url,this.headers,s,this.fetch)}get vectors(){return new Lo(this.url+"/vector",{headers:this.headers,fetch:this.fetch})}get analytics(){return new xo(this.url+"/iceberg",this.headers,this.fetch)}};const ur="2.120.0",qe=30*1e3,Rt=3,qs=Rt*qe,Oo=2*qe,Po="http://localhost:9999",jo="supabase.auth.token",qo={"X-Client-Info":`gotrue-js/${ur}`},ii="X-Supabase-Api-Version",hr={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},No=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,Ze="sb_flow_id",Mo=5,Uo=600*1e3;class Bt extends Error{constructor(e,t,i){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=i}toJSON(){return{name:this.name,message:this.message,status:this.status,code:this.code}}}function R(s){return typeof s=="object"&&s!==null&&"__isAuthError"in s}class Do extends Bt{constructor(e,t,i){super(e,t,i),this.name="AuthApiError",this.status=t,this.code=i}}function Ji(s){return R(s)&&s.name==="AuthApiError"}class Ee extends Bt{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class Re extends Bt{constructor(e,t,i,n){super(e,i,n),this.name=t,this.status=i}}class ie extends Re{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function es(s){return R(s)&&s.name==="AuthSessionMissingError"}class ot extends Re{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class ts extends Re{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class ss extends Re{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}function Bo(s){return R(s)&&s.name==="AuthImplicitGrantRedirectError"}class Qi extends Re{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{details:this.details})}}class Fo extends Re{constructor(){super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.","AuthPKCECodeVerifierMissingError",400,"pkce_code_verifier_not_found")}}class os extends Re{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function xt(s){return R(s)&&s.name==="AuthRetryableFetchError"}class Yi extends Re{constructor(e="Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)"){super(e,"AuthRefreshDiscardedError",409,void 0)}}function Xi(s){return R(s)&&s.name==="AuthRefreshDiscardedError"}class Zi extends Re{constructor(e,t,i){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=i}toJSON(){return Object.assign(Object.assign({},super.toJSON()),{reasons:this.reasons})}}class gs extends Re{constructor(e){super(e,"AuthInvalidJwtError",400,"invalid_jwt")}}const vs="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""),en=` 	
\r=`.split(""),Wo=(()=>{const s=new Array(128);for(let e=0;e<s.length;e+=1)s[e]=-1;for(let e=0;e<en.length;e+=1)s[en[e].charCodeAt(0)]=-2;for(let e=0;e<vs.length;e+=1)s[vs[e].charCodeAt(0)]=e;return s})();function tn(s,e,t){if(s!==null)for(e.queue=e.queue<<8|s,e.queuedBits+=8;e.queuedBits>=6;){const i=e.queue>>e.queuedBits-6&63;t(vs[i]),e.queuedBits-=6}else if(e.queuedBits>0)for(e.queue=e.queue<<6-e.queuedBits,e.queuedBits=6;e.queuedBits>=6;){const i=e.queue>>e.queuedBits-6&63;t(vs[i]),e.queuedBits-=6}}function pr(s,e,t){const i=Wo[s];if(i>-1)for(e.queue=e.queue<<6|i,e.queuedBits+=6;e.queuedBits>=8;)t(e.queue>>e.queuedBits-8&255),e.queuedBits-=8;else{if(i===-2)return;throw new Error(`Invalid Base64-URL character "${String.fromCharCode(s)}"`)}}function sn(s){const e=[],t=a=>{e.push(String.fromCodePoint(a))},i={utf8seq:0,codepoint:0},n={queue:0,queuedBits:0},r=a=>{Vo(a,i,t)};for(let a=0;a<s.length;a+=1)pr(s.charCodeAt(a),n,r);return e.join("")}function Ho(s,e){if(s<=127){e(s);return}else if(s<=2047){e(192|s>>6),e(128|s&63);return}else if(s<=65535){e(224|s>>12),e(128|s>>6&63),e(128|s&63);return}else if(s<=1114111){e(240|s>>18),e(128|s>>12&63),e(128|s>>6&63),e(128|s&63);return}throw new Error(`Unrecognized Unicode codepoint: ${s.toString(16)}`)}function zo(s,e){for(let t=0;t<s.length;t+=1){let i=s.charCodeAt(t);if(i>55295&&i<=56319){const n=(i-55296)*1024&65535;i=(s.charCodeAt(t+1)-56320&65535|n)+65536,t+=1}Ho(i,e)}}function Vo(s,e,t){if(e.utf8seq===0){if(s<=127){t(s);return}for(let i=1;i<6;i+=1)if((s>>7-i&1)===0){e.utf8seq=i;break}if(e.utf8seq===2)e.codepoint=s&31;else if(e.utf8seq===3)e.codepoint=s&15;else if(e.utf8seq===4)e.codepoint=s&7;else throw new Error("Invalid UTF-8 sequence");e.utf8seq-=1}else if(e.utf8seq>0){if(s<=127)throw new Error("Invalid UTF-8 sequence");e.codepoint=e.codepoint<<6|s&63,e.utf8seq-=1,e.utf8seq===0&&t(e.codepoint)}}function _t(s){const e=[],t={queue:0,queuedBits:0},i=n=>{e.push(n)};for(let n=0;n<s.length;n+=1)pr(s.charCodeAt(n),t,i);return new Uint8Array(e)}function Ko(s){const e=[];return zo(s,t=>e.push(t)),new Uint8Array(e)}function et(s){const e=[],t={queue:0,queuedBits:0},i=n=>{e.push(n)};return s.forEach(n=>tn(n,t,i)),tn(null,t,i),e.join("")}function mr(s){return Math.round(Date.now()/1e3)+s}function Go(){return Symbol("auth-callback")}const re=()=>typeof window<"u"&&typeof document<"u",Ke={tested:!1,writable:!1},fr=()=>{if(!re())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(Ke.tested)return Ke.writable;const s=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(s,s),globalThis.localStorage.removeItem(s),Ke.tested=!0,Ke.writable=!0}catch{Ke.tested=!0,Ke.writable=!1}return Ke.writable};function nn(s){const e={},t=new URL(s);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((n,r)=>{e[r]=n})}catch{}return t.searchParams.forEach((i,n)=>{e[n]=i}),e}const gr=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),Jo=s=>typeof s=="object"&&s!==null&&"status"in s&&"ok"in s&&"json"in s&&typeof s.json=="function",Ne=async(s,e,t)=>{await s.setItem(e,JSON.stringify(t))},oe=async(s,e)=>{const t=await s.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return null}},me=async(s,e)=>{await s.removeItem(e)};class xs{constructor(){this.promise=new xs.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}}xs.promiseConstructor=Promise;function is(s){const e=s.split(".");if(e.length!==3)throw new gs("Invalid JWT structure");for(let i=0;i<e.length;i++)if(!No.test(e[i]))throw new gs("JWT not in base64url format");return{header:JSON.parse(sn(e[0])),payload:JSON.parse(sn(e[1])),signature:_t(e[2]),raw:{header:e[0],payload:e[1]}}}async function Qo(s){return await new Promise(e=>{setTimeout(()=>e(null),s)})}function Yo(s,e){return new Promise((i,n)=>{(async()=>{for(let r=0;r<1/0;r++)try{const a=await s(r);if(!e(r,null,a)){i(a);return}}catch(a){if(!e(r,a)){n(a);return}}})()})}function vr(s){return("0"+s.toString(16)).substr(-2)}function Xo(){const e=new Uint32Array(56);if(typeof crypto>"u"){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",i=t.length;let n="";for(let r=0;r<56;r++)n+=t.charAt(Math.floor(Math.random()*i));return n}return crypto.getRandomValues(e),Array.from(e,vr).join("")}async function Zo(s){const t=new TextEncoder().encode(s),i=await crypto.subtle.digest("SHA-256",t),n=new Uint8Array(i);return Array.from(n).map(r=>String.fromCharCode(r)).join("")}async function el(s){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),s;const t=await Zo(s);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}const tl=/^[a-zA-Z0-9_-]{8,64}$/;function ls(s){return typeof s=="string"&&tl.test(s)?s:null}function sl(){if(typeof crypto<"u"&&typeof crypto.getRandomValues=="function"){const e=new Uint8Array(16);return crypto.getRandomValues(e),Array.from(e,vr).join("")}let s="";for(let e=0;e<32;e++)s+=Math.floor(Math.random()*16).toString(16);return s}const wt=(s,e)=>`${s}-flow-${e}-code-verifier`,Ft=s=>`${s}-flows-code-verifier`;async function mi(s,e){const t=await oe(s,Ft(e));return Array.isArray(t)?t.filter(i=>ls(i)!==null):[]}async function il(s,e,t,i,n){await Ne(s,wt(e,t),i);const r=(await mi(s,e)).filter(a=>a!==t);for(r.push(t);r.length>Mo;){const a=r.shift();await me(s,wt(e,a)),n?.(a)}await Ne(s,Ft(e),r),await Ne(s,`${e}-code-verifier`,i)}async function nl(s,e,t){if(t){const n=await oe(s,wt(e,t));return{verifier:typeof n=="string"?n:null,flowId:t}}const i=await oe(s,`${e}-code-verifier`);return{verifier:typeof i=="string"?i:null,flowId:null}}async function Se(s,e,t){const i=`${e}-code-verifier`;if(!t){await me(s,i);return}const n=wt(e,t),r=await oe(s,n);await me(s,n);const a=await mi(s,e),o=a.filter(c=>c!==t);o.length!==a.length&&(o.length>0?await Ne(s,Ft(e),o):await me(s,Ft(e))),r!=null&&r===await oe(s,i)&&await me(s,i)}async function rl(s,e){const t=await mi(s,e);for(const i of t)await me(s,wt(e,i));await me(s,Ft(e)),await me(s,`${e}-code-verifier`)}function al(s,e){const t=s.indexOf("#");let i=t===-1?s:s.slice(0,t);const n=t===-1?"":s.slice(t),r=i.indexOf("?");if(r!==-1){const o=i.slice(0,r),c=i.slice(r+1).split("&").filter(l=>l!==""&&l!==Ze&&!l.startsWith(`${Ze}=`));i=c.length>0?`${o}?${c.join("&")}`:o}const a=i.includes("?")?"&":"?";return`${i}${a}${Ze}=${encodeURIComponent(e)}${n}`}async function ol(s,e,t=!1,i){const n=Xo();let r=n;t&&(r+="/recovery");const a=sl();await il(s,e,a,r,i);const o=await el(n);return[o,n===o?"plain":"s256",a]}const ll=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function cl(s){const e=s.headers.get(ii);if(!e||!e.match(ll))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}function dl(s){if(!s)throw new Error("Missing exp claim");const e=Math.floor(Date.now()/1e3);if(s<=e)throw new Error("JWT has expired")}function ul(s){switch(s){case"RS256":return{name:"RSASSA-PKCS1-v1_5",hash:{name:"SHA-256"}};case"ES256":return{name:"ECDSA",namedCurve:"P-256",hash:{name:"SHA-256"}};default:throw new Error("Invalid alg claim")}}const hl=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;function Ce(s){if(!hl.test(s))throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not")}function Et(s){if(!s.recoveryCodes)throw new Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).")}function Ns(){const s={};return new Proxy(s,{get:(e,t)=>{if(t==="__isUserNotAvailableProxy")return!0;if(typeof t=="symbol"){const i=t.toString();if(i==="Symbol(Symbol.toPrimitive)"||i==="Symbol(Symbol.toStringTag)"||i==="Symbol(util.inspect.custom)")return}throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${t}" property of the session object is not supported. Please use getUser() instead.`)},set:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)},deleteProperty:(e,t)=>{throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${t}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`)}})}function pl(s,e){return new Proxy(s,{get:(t,i,n)=>{if(i==="__isInsecureUserWarningProxy")return!0;if(typeof i=="symbol"){const r=i.toString();if(r==="Symbol(Symbol.toPrimitive)"||r==="Symbol(Symbol.toStringTag)"||r==="Symbol(util.inspect.custom)"||r==="Symbol(nodejs.util.inspect.custom)")return Reflect.get(t,i,n)}return!e.value&&typeof i=="string"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),e.value=!0),Reflect.get(t,i,n)}})}function rn(s){return JSON.parse(JSON.stringify(s))}const Ge=s=>{if(typeof s=="object"&&s!==null){const e=s;if(typeof e.msg=="string")return e.msg;if(typeof e.message=="string")return e.message;if(typeof e.error_description=="string")return e.error_description;if(typeof e.error=="string")return e.error}return JSON.stringify(s)},an=[500,501,502,503,504,520,521,522,523,524,525,526,527,528,529,530];async function on(s){var e;if(!Jo(s))throw new os(Ge(s),0);let t;try{t=await s.json()}catch(r){throw an.includes(s.status)?new os(s.statusText||`HTTP ${s.status}`,s.status):new Ee(Ge(r),r)}if(an.includes(s.status))throw new os(Ge(t),s.status);let i;const n=cl(s);if(n&&n.getTime()>=hr["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?i=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(i=t.error_code),i){if(i==="weak_password")throw new Zi(Ge(t),s.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(i==="session_not_found")throw new ie}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((r,a)=>r&&typeof a=="string",!0))throw new Zi(Ge(t),s.status,t.weak_password.reasons);throw new Do(Ge(t),s.status||500,i)}const ml=(s,e,t,i)=>{const n={method:s,headers:e?.headers||{}};return s==="GET"?n:(n.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),n.body=JSON.stringify(i),Object.assign(Object.assign({},n),t))};async function C(s,e,t,i){var n;const r=Object.assign({},i?.headers);r[ii]||(r[ii]=hr["2024-01-01"].name),i?.jwt&&(r.Authorization=`Bearer ${i.jwt}`);const a=(n=i?.query)!==null&&n!==void 0?n:{};i?.redirectTo&&(a.redirect_to=i.redirectTo);const o=Object.keys(a).length?"?"+new URLSearchParams(a).toString():"",c=await fl(s,e,t+o,{headers:r,noResolveJson:i?.noResolveJson},{},i?.body);return i?.xform?i?.xform(c):{data:Object.assign({},c),error:null}}async function fl(s,e,t,i,n,r){const a=ml(e,i,n,r);let o;try{o=await s(t,Object.assign({},a))}catch(c){throw new os(Ge(c),0)}if(o.ok||await on(o),i?.noResolveJson)return o;try{return await o.json()}catch(c){await on(c)}}function ke(s){var e;let t=null;bl(s)&&(t=Object.assign({},s),s.expires_at||(t.expires_at=mr(s.expires_in)));const i=(e=s.user)!==null&&e!==void 0?e:typeof s?.id=="string"?s:null;return{data:{session:t,user:i},error:null}}function ln(s){const e=ke(s);return!e.error&&s.weak_password&&typeof s.weak_password=="object"&&Array.isArray(s.weak_password.reasons)&&s.weak_password.reasons.length&&s.weak_password.message&&typeof s.weak_password.message=="string"&&s.weak_password.reasons.reduce((t,i)=>t&&typeof i=="string",!0)&&(e.data.weak_password=s.weak_password),e}function tt(s){var e;return{data:{user:(e=s.user)!==null&&e!==void 0?e:s},error:null}}function gl(s){return{data:s,error:null}}function vl(s){const{action_link:e,email_otp:t,hashed_token:i,redirect_to:n,verification_type:r}=s,a=Ss(s,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),o={action_link:e,email_otp:t,hashed_token:i,redirect_to:n,verification_type:r},c=Object.assign({},a);return{data:{properties:o,user:c},error:null}}function cn(s){return s}function bl(s){return!!s.access_token&&!!s.refresh_token&&!!s.expires_in}const Ms=["global","local","others"];class yl{constructor({url:e="",headers:t={},fetch:i,experimental:n}){this.url=e,this.headers=t,this.fetch=gr(i),this.experimental=n??{},this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)},this.oauth={listClients:this._listOAuthClients.bind(this),createClient:this._createOAuthClient.bind(this),getClient:this._getOAuthClient.bind(this),updateClient:this._updateOAuthClient.bind(this),deleteClient:this._deleteOAuthClient.bind(this),regenerateClientSecret:this._regenerateOAuthClientSecret.bind(this)},this.customProviders={listProviders:this._listCustomProviders.bind(this),createProvider:this._createCustomProvider.bind(this),getProvider:this._getCustomProvider.bind(this),updateProvider:this._updateCustomProvider.bind(this),deleteProvider:this._deleteCustomProvider.bind(this)},this.passkey={listPasskeys:this._adminListPasskeys.bind(this),deletePasskey:this._adminDeletePasskey.bind(this)}}async signOut(e,t=Ms[0]){if(Ms.indexOf(t)<0)throw new Error(`@supabase/auth-js: Parameter scope must be one of ${Ms.join(", ")}`);try{return await C(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(i){if(R(i))return{data:null,error:i};throw i}}async inviteUserByEmail(e,t={}){try{return await C(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:tt})}catch(i){if(R(i))return{data:{user:null},error:i};throw i}}async generateLink(e){try{const{options:t}=e,i=Ss(e,["options"]),n=Object.assign(Object.assign({},i),t);return"newEmail"in i&&(n.new_email=i?.newEmail,delete n.newEmail),await C(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:n,headers:this.headers,xform:vl,redirectTo:t?.redirectTo})}catch(t){if(R(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await C(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:tt})}catch(t){if(R(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,i,n,r,a,o,c;try{const l={nextPage:null,lastPage:0,total:0},d=await C(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(i=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&i!==void 0?i:"",per_page:(r=(n=e?.perPage)===null||n===void 0?void 0:n.toString())!==null&&r!==void 0?r:""},xform:cn});if(d.error)throw d.error;const u=await d.json(),m=(a=d.headers.get("x-total-count"))!==null&&a!==void 0?a:0,h=(c=(o=d.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return h.length>0&&(h.forEach(f=>{const g=parseInt(f.split(";")[0].split("=")[1].substring(0,1)),b=JSON.parse(f.split(";")[1].split("=")[1]);l[`${b}Page`]=g}),l.total=parseInt(m)),{data:Object.assign(Object.assign({},u),l),error:null}}catch(l){if(R(l))return{data:{users:[]},error:l};throw l}}async getUserById(e){Ce(e);try{return await C(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:tt})}catch(t){if(R(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){Ce(e);try{return await C(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:tt})}catch(i){if(R(i))return{data:{user:null},error:i};throw i}}async deleteUser(e,t=!1){Ce(e);try{const{data:i,error:n}=await this.getUserById(e);return n?{data:{user:null},error:n}:(await C(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},noResolveJson:!0}),{data:i,error:null})}catch(i){if(R(i))return{data:{user:null},error:i};throw i}}async _listFactors(e){Ce(e.userId);try{const{data:t,error:i}=await C(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:n=>({data:{factors:n},error:null})});return{data:t,error:i}}catch(t){if(R(t))return{data:null,error:t};throw t}}async _deleteFactor(e){Ce(e.userId),Ce(e.id);try{return{data:await C(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(R(t))return{data:null,error:t};throw t}}async _listOAuthClients(e){var t,i,n,r,a,o,c;try{const l={nextPage:null,lastPage:0,total:0},d=await C(this.fetch,"GET",`${this.url}/admin/oauth/clients`,{headers:this.headers,noResolveJson:!0,query:{page:(i=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&i!==void 0?i:"",per_page:(r=(n=e?.perPage)===null||n===void 0?void 0:n.toString())!==null&&r!==void 0?r:""},xform:cn});if(d.error)throw d.error;const u=await d.json(),m=(a=d.headers.get("x-total-count"))!==null&&a!==void 0?a:0,h=(c=(o=d.headers.get("link"))===null||o===void 0?void 0:o.split(","))!==null&&c!==void 0?c:[];return h.length>0&&(h.forEach(f=>{const g=parseInt(f.split(";")[0].split("=")[1].substring(0,1)),b=JSON.parse(f.split(";")[1].split("=")[1]);l[`${b}Page`]=g}),l.total=parseInt(m)),{data:Object.assign(Object.assign({},u),l),error:null}}catch(l){if(R(l))return{data:{clients:[]},error:l};throw l}}async _createOAuthClient(e){try{return await C(this.fetch,"POST",`${this.url}/admin/oauth/clients`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(R(t))return{data:null,error:t};throw t}}async _getOAuthClient(e){try{return await C(this.fetch,"GET",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(R(t))return{data:null,error:t};throw t}}async _updateOAuthClient(e,t){try{return await C(this.fetch,"PUT",`${this.url}/admin/oauth/clients/${e}`,{body:t,headers:this.headers,xform:i=>({data:i,error:null})})}catch(i){if(R(i))return{data:null,error:i};throw i}}async _deleteOAuthClient(e){try{return await C(this.fetch,"DELETE",`${this.url}/admin/oauth/clients/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(R(t))return{data:null,error:t};throw t}}async _regenerateOAuthClientSecret(e){try{return await C(this.fetch,"POST",`${this.url}/admin/oauth/clients/${e}/regenerate_secret`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(R(t))return{data:null,error:t};throw t}}async _listCustomProviders(e){try{const t={};return e?.type&&(t.type=e.type),await C(this.fetch,"GET",`${this.url}/admin/custom-providers`,{headers:this.headers,query:t,xform:i=>{var n;return{data:{providers:(n=i?.providers)!==null&&n!==void 0?n:[]},error:null}}})}catch(t){if(R(t))return{data:{providers:[]},error:t};throw t}}async _createCustomProvider(e){try{return await C(this.fetch,"POST",`${this.url}/admin/custom-providers`,{body:e,headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(R(t))return{data:null,error:t};throw t}}async _getCustomProvider(e){try{return await C(this.fetch,"GET",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(R(t))return{data:null,error:t};throw t}}async _updateCustomProvider(e,t){try{return await C(this.fetch,"PUT",`${this.url}/admin/custom-providers/${e}`,{body:t,headers:this.headers,xform:i=>({data:i,error:null})})}catch(i){if(R(i))return{data:null,error:i};throw i}}async _deleteCustomProvider(e){try{return await C(this.fetch,"DELETE",`${this.url}/admin/custom-providers/${e}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(R(t))return{data:null,error:t};throw t}}async _adminListPasskeys(e){Ce(e.userId);try{return await C(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/passkeys`,{headers:this.headers,xform:t=>({data:t,error:null})})}catch(t){if(R(t))return{data:null,error:t};throw t}}async _adminDeletePasskey(e){Ce(e.userId),Ce(e.passkeyId);try{return await C(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,{headers:this.headers,noResolveJson:!0}),{data:null,error:null}}catch(t){if(R(t))return{data:null,error:t};throw t}}}function dn(s={}){return{getItem:e=>s[e]||null,setItem:(e,t)=>{s[e]=t},removeItem:e=>{delete s[e]}}}globalThis&&fr()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug");class _l extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}function wl(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}function br(s){if(!/^0x[a-fA-F0-9]{40}$/.test(s))throw new Error(`@supabase/auth-js: Address "${s}" is invalid.`);return s.toLowerCase()}function kl(s){return parseInt(s,16)}function $l(s){const e=new TextEncoder().encode(s);return"0x"+Array.from(e,i=>i.toString(16).padStart(2,"0")).join("")}function Sl(s){var e;const{chainId:t,domain:i,expirationTime:n,issuedAt:r=new Date,nonce:a,notBefore:o,requestId:c,resources:l,scheme:d,uri:u,version:m}=s;{if(!Number.isInteger(t))throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${t}`);if(!i)throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');if(a&&a.length<8)throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${a}`);if(!u)throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');if(m!=="1")throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${m}`);if(!((e=s.statement)===null||e===void 0)&&e.includes(`
`))throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${s.statement}`)}const h=br(s.address),f=d?`${d}://${i}`:i,g=s.statement?`${s.statement}
`:"",b=`${f} wants you to sign in with your Ethereum account:
${h}

${g}`;let y=`URI: ${u}
Version: ${m}
Chain ID: ${t}${a?`
Nonce: ${a}`:""}
Issued At: ${r.toISOString()}`;if(n&&(y+=`
Expiration Time: ${n.toISOString()}`),o&&(y+=`
Not Before: ${o.toISOString()}`),c&&(y+=`
Request ID: ${c}`),l){let _=`
Resources:`;for(const w of l){if(!w||typeof w!="string")throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${w}`);_+=`
- ${w}`}y+=_}return`${b}
${y}`}class te extends Error{constructor({message:e,code:t,cause:i,name:n}){var r;super(e,{cause:i}),this.__isWebAuthnError=!0,this.name=(r=n??(i instanceof Error?i.name:void 0))!==null&&r!==void 0?r:"Unknown Error",this.code=t}toJSON(){return{name:this.name,message:this.message,code:this.code}}}class bs extends te{constructor(e,t){super({code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:t,message:e}),this.name="WebAuthnUnknownError",this.originalError=t}}function xl({error:s,options:e}){var t,i,n;const{publicKey:r}=e;if(!r)throw Error("options was missing required publicKey property");if(s.name==="AbortError"){if(e.signal instanceof AbortSignal)return new te({message:"Registration ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:s})}else if(s.name==="ConstraintError"){if(((t=r.authenticatorSelection)===null||t===void 0?void 0:t.requireResidentKey)===!0)return new te({message:"Discoverable credentials were required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",cause:s});if(e.mediation==="conditional"&&((i=r.authenticatorSelection)===null||i===void 0?void 0:i.userVerification)==="required")return new te({message:"User verification was required during automatic registration but it could not be performed",code:"ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",cause:s});if(((n=r.authenticatorSelection)===null||n===void 0?void 0:n.userVerification)==="required")return new te({message:"User verification was required but no available authenticator supported it",code:"ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",cause:s})}else{if(s.name==="InvalidStateError")return new te({message:"The authenticator was previously registered",code:"ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",cause:s});if(s.name==="NotAllowedError")return new te({message:s.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s});if(s.name==="NotSupportedError")return r.pubKeyCredParams.filter(o=>o.type==="public-key").length===0?new te({message:'No entry in pubKeyCredParams was of type "public-key"',code:"ERROR_MALFORMED_PUBKEYCREDPARAMS",cause:s}):new te({message:"No available authenticator supported any of the specified pubKeyCredParams algorithms",code:"ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",cause:s});if(s.name==="SecurityError"){const a=window.location.hostname;if(yr(a)){if(r.rp.id!==a)return new te({message:`The RP ID "${r.rp.id}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:s})}else return new te({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:s})}else if(s.name==="TypeError"){if(r.user.id.byteLength<1||r.user.id.byteLength>64)return new te({message:"User ID was not between 1 and 64 characters",code:"ERROR_INVALID_USER_ID_LENGTH",cause:s})}else if(s.name==="UnknownError")return new te({message:"The authenticator was unable to process the specified options, or could not create a new credential",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:s})}return new te({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s})}function El({error:s,options:e}){const{publicKey:t}=e;if(!t)throw Error("options was missing required publicKey property");if(s.name==="AbortError"){if(e.signal instanceof AbortSignal)return new te({message:"Authentication ceremony was sent an abort signal",code:"ERROR_CEREMONY_ABORTED",cause:s})}else{if(s.name==="NotAllowedError")return new te({message:s.message,code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s});if(s.name==="SecurityError"){const i=window.location.hostname;if(yr(i)){if(t.rpId!==i)return new te({message:`The RP ID "${t.rpId}" is invalid for this domain`,code:"ERROR_INVALID_RP_ID",cause:s})}else return new te({message:`${window.location.hostname} is an invalid domain`,code:"ERROR_INVALID_DOMAIN",cause:s})}else if(s.name==="UnknownError")return new te({message:"The authenticator was unable to process the specified options, or could not create a new assertion signature",code:"ERROR_AUTHENTICATOR_GENERAL_ERROR",cause:s})}return new te({message:"a Non-Webauthn related error has occurred",code:"ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",cause:s})}class Tl{createNewAbortSignal(){if(this.controller){const t=new Error("Cancelling existing WebAuthn API call for new one");t.name="AbortError",this.controller.abort(t)}const e=new AbortController;return this.controller=e,e.signal}cancelCeremony(){if(this.controller){const e=new Error("Manually cancelling existing WebAuthn API call");e.name="AbortError",this.controller.abort(e),this.controller=void 0}}}const ni=new Tl;function un(s){if(!s)throw new Error("Credential creation options are required");if(typeof PublicKeyCredential<"u"&&"parseCreationOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseCreationOptionsFromJSON=="function")return PublicKeyCredential.parseCreationOptionsFromJSON(s);const{challenge:e,user:t,excludeCredentials:i}=s,n=Ss(s,["challenge","user","excludeCredentials"]),r=_t(e).buffer,a=Object.assign(Object.assign({},t),{id:_t(t.id).buffer}),o=Object.assign(Object.assign({},n),{challenge:r,user:a});if(i&&i.length>0){o.excludeCredentials=new Array(i.length);for(let c=0;c<i.length;c++){const l=i[c];o.excludeCredentials[c]=Object.assign(Object.assign({},l),{id:_t(l.id).buffer,type:l.type||"public-key",transports:l.transports})}}return o}function hn(s){if(!s)throw new Error("Credential request options are required");if(typeof PublicKeyCredential<"u"&&"parseRequestOptionsFromJSON"in PublicKeyCredential&&typeof PublicKeyCredential.parseRequestOptionsFromJSON=="function")return PublicKeyCredential.parseRequestOptionsFromJSON(s);const{challenge:e,allowCredentials:t}=s,i=Ss(s,["challenge","allowCredentials"]),n=_t(e).buffer,r=Object.assign(Object.assign({},i),{challenge:n});if(t&&t.length>0){r.allowCredentials=new Array(t.length);for(let a=0;a<t.length;a++){const o=t[a];r.allowCredentials[a]=Object.assign(Object.assign({},o),{id:_t(o.id).buffer,type:o.type||"public-key",transports:o.transports})}}return r}function pn(s){var e;if("toJSON"in s&&typeof s.toJSON=="function")return s.toJSON();const t=s;return{id:s.id,rawId:s.id,response:{attestationObject:et(new Uint8Array(s.response.attestationObject)),clientDataJSON:et(new Uint8Array(s.response.clientDataJSON))},type:"public-key",clientExtensionResults:s.getClientExtensionResults(),authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function mn(s){var e;if("toJSON"in s&&typeof s.toJSON=="function")return s.toJSON();const t=s,i=s.getClientExtensionResults(),n=s.response;return{id:s.id,rawId:s.id,response:{authenticatorData:et(new Uint8Array(n.authenticatorData)),clientDataJSON:et(new Uint8Array(n.clientDataJSON)),signature:et(new Uint8Array(n.signature)),userHandle:n.userHandle?et(new Uint8Array(n.userHandle)):void 0},type:"public-key",clientExtensionResults:i,authenticatorAttachment:(e=t.authenticatorAttachment)!==null&&e!==void 0?e:void 0}}function yr(s){return s==="localhost"||/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(s)}function ys(){var s,e;return!!(re()&&"PublicKeyCredential"in window&&window.PublicKeyCredential&&"credentials"in navigator&&typeof((s=navigator?.credentials)===null||s===void 0?void 0:s.create)=="function"&&typeof((e=navigator?.credentials)===null||e===void 0?void 0:e.get)=="function")}async function _r(s){try{const e=await navigator.credentials.create(s);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new bs("Browser returned unexpected credential type",e)}:{data:null,error:new bs("Empty credential response",e)}}catch(e){return{data:null,error:xl({error:e,options:s})}}}async function wr(s){try{const e=await navigator.credentials.get(s);return e?e instanceof PublicKeyCredential?{data:e,error:null}:{data:null,error:new bs("Browser returned unexpected credential type",e)}:{data:null,error:new bs("Empty credential response",e)}}catch(e){return{data:null,error:El({error:e,options:s})}}}const Al={hints:["security-key"],authenticatorSelection:{authenticatorAttachment:"cross-platform",requireResidentKey:!1,userVerification:"preferred",residentKey:"discouraged"},attestation:"direct"},Ll={userVerification:"preferred",hints:["security-key"],attestation:"direct"};function _s(...s){const e=n=>n!==null&&typeof n=="object"&&!Array.isArray(n),t=n=>n instanceof ArrayBuffer||ArrayBuffer.isView(n),i={};for(const n of s)if(n)for(const r in n){const a=n[r];if(a!==void 0)if(Array.isArray(a))i[r]=a;else if(t(a))i[r]=a;else if(e(a)){const o=i[r];e(o)?i[r]=_s(o,a):i[r]=_s(a)}else i[r]=a}return i}function Rl(s,e){return _s(Al,s,e||{})}function Il(s,e){return _s(Ll,s,e||{})}class Cl{constructor(e){this.client=e,this.enroll=this._enroll.bind(this),this.challenge=this._challenge.bind(this),this.verify=this._verify.bind(this),this.authenticate=this._authenticate.bind(this),this.register=this._register.bind(this)}async _enroll(e){return this.client.mfa.enroll(Object.assign(Object.assign({},e),{factorType:"webauthn"}))}async _challenge({factorId:e,webauthn:t,friendlyName:i,signal:n},r){var a;try{const{data:o,error:c}=await this.client.mfa.challenge({factorId:e,webauthn:t});if(!o)return{data:null,error:c};const l=n??ni.createNewAbortSignal();if(o.webauthn.type==="create"){const{user:d}=o.webauthn.credential_options.publicKey;if(!d.name){const u=i;if(u)d.name=`${d.id}:${u}`;else{const h=(await this.client.getUser()).data.user,f=((a=h?.user_metadata)===null||a===void 0?void 0:a.name)||h?.email||h?.id||"User";d.name=`${d.id}:${f}`}}d.displayName||(d.displayName=d.name)}switch(o.webauthn.type){case"create":{const d=Rl(o.webauthn.credential_options.publicKey,r?.create),{data:u,error:m}=await _r({publicKey:d,signal:l});return u?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:u}},error:null}:{data:null,error:m}}case"request":{const d=Il(o.webauthn.credential_options.publicKey,r?.request),{data:u,error:m}=await wr(Object.assign(Object.assign({},o.webauthn.credential_options),{publicKey:d,signal:l}));return u?{data:{factorId:e,challengeId:o.id,webauthn:{type:o.webauthn.type,credential_response:u}},error:null}:{data:null,error:m}}}}catch(o){return R(o)?{data:null,error:o}:{data:null,error:new Ee("Unexpected error in challenge",o)}}}async _verify({challengeId:e,factorId:t,webauthn:i}){return this.client.mfa.verify({factorId:t,challengeId:e,webauthn:i})}async _authenticate({factorId:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:i=typeof window<"u"?[window.location.origin]:void 0,signal:n}={}},r){if(!t)return{data:null,error:new Bt("rpId is required for WebAuthn authentication")};try{if(!ys())return{data:null,error:new Ee("Browser does not support WebAuthn",null)};const{data:a,error:o}=await this.challenge({factorId:e,webauthn:{rpId:t,rpOrigins:i},signal:n},{request:r});if(!a)return{data:null,error:o};const{webauthn:c}=a;return this._verify({factorId:e,challengeId:a.challengeId,webauthn:{type:c.type,rpId:t,rpOrigins:i,credential_response:c.credential_response}})}catch(a){return R(a)?{data:null,error:a}:{data:null,error:new Ee("Unexpected error in authenticate",a)}}}async _register({friendlyName:e,webauthn:{rpId:t=typeof window<"u"?window.location.hostname:void 0,rpOrigins:i=typeof window<"u"?[window.location.origin]:void 0,signal:n}={}},r){if(!t)return{data:null,error:new Bt("rpId is required for WebAuthn registration")};try{if(!ys())return{data:null,error:new Ee("Browser does not support WebAuthn",null)};const{data:a,error:o}=await this._enroll({friendlyName:e});if(!a)return await this.client.mfa.listFactors().then(d=>{var u;return(u=d.data)===null||u===void 0?void 0:u.all.find(m=>m.factor_type==="webauthn"&&m.friendly_name===e&&m.status==="unverified")}).then(d=>d?this.client.mfa.unenroll({factorId:d?.id}):void 0),{data:null,error:o};const{data:c,error:l}=await this._challenge({factorId:a.id,friendlyName:a.friendly_name,webauthn:{rpId:t,rpOrigins:i},signal:n},{create:r});return c?this._verify({factorId:a.id,challengeId:c.challengeId,webauthn:{rpId:t,rpOrigins:i,type:c.webauthn.type,credential_response:c.webauthn.credential_response}}):{data:null,error:l}}catch(a){return R(a)?{data:null,error:a}:{data:null,error:new Ee("Unexpected error in register",a)}}}}wl();const Ol={url:Po,storageKey:jo,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:qo,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1,throwOnError:!1,lockAcquireTimeout:5e3,skipAutoInitialize:!1,experimental:{}},lt={};let fn=!1;class Wt{get jwks(){var e,t;return(t=(e=lt[this.storageKey])===null||e===void 0?void 0:e.jwks)!==null&&t!==void 0?t:{keys:[]}}set jwks(e){lt[this.storageKey]=Object.assign(Object.assign({},lt[this.storageKey]),{jwks:e})}get jwks_cached_at(){var e,t;return(t=(e=lt[this.storageKey])===null||e===void 0?void 0:e.cachedAt)!==null&&t!==void 0?t:Number.MIN_SAFE_INTEGER}set jwks_cached_at(e){lt[this.storageKey]=Object.assign(Object.assign({},lt[this.storageKey]),{cachedAt:e})}constructor(e){var t,i,n;this.userStorage=null,this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.autoRefreshTickTimeout=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.lastRefreshFailure=null,this._sessionRemovalEpoch=0,this.initializePromise=null,this._pendingInitNotifications=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lock=null,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log;const r=Object.assign(Object.assign({},Ol),e);if(this.storageKey=r.storageKey,this.instanceID=(t=Wt.nextInstanceID[this.storageKey])!==null&&t!==void 0?t:0,Wt.nextInstanceID[this.storageKey]=this.instanceID+1,this.logDebugMessages=!!r.debug,typeof r.debug=="function"&&(this.logger=r.debug),this.instanceID>0&&re()){const a=`${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;console.warn(a),this.logDebugMessages&&console.trace(a)}if(this.persistSession=r.persistSession,this.autoRefreshToken=r.autoRefreshToken,this.experimental=(i=r.experimental)!==null&&i!==void 0?i:{},this.admin=new yl({url:r.url,headers:r.headers,fetch:r.fetch,experimental:this.experimental}),this.url=r.url,this.headers=r.headers,this.fetch=gr(r.fetch),this.detectSessionInUrl=r.detectSessionInUrl,this.flowType=r.flowType,this.hasCustomAuthorizationHeader=r.hasCustomAuthorizationHeader,this.throwOnError=r.throwOnError,this.lockAcquireTimeout=r.lockAcquireTimeout,r.lock!=null&&(this.lock=r.lock,fn||(fn=!0,console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))),this.jwks||(this.jwks={keys:[]},this.jwks_cached_at=Number.MIN_SAFE_INTEGER),this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this),webauthn:new Cl(this),recoveryCodes:{getStatus:this._getRecoveryCodesStatus.bind(this),generate:this._generateRecoveryCodes.bind(this),verify:this._verifyRecoveryCode.bind(this),regenerate:this._regenerateRecoveryCodes.bind(this),unenroll:this._unenrollRecoveryCodes.bind(this)}},this.oauth={getAuthorizationDetails:this._getAuthorizationDetails.bind(this),approveAuthorization:this._approveAuthorization.bind(this),denyAuthorization:this._denyAuthorization.bind(this),listGrants:this._listOAuthGrants.bind(this),revokeGrant:this._revokeOAuthGrant.bind(this)},this.passkey={startRegistration:this._startPasskeyRegistration.bind(this),verifyRegistration:this._verifyPasskeyRegistration.bind(this),startAuthentication:this._startPasskeyAuthentication.bind(this),verifyAuthentication:this._verifyPasskeyAuthentication.bind(this),list:this._listPasskeys.bind(this),update:this._updatePasskey.bind(this),delete:this._deletePasskey.bind(this)},this.persistSession?(r.storage?this.storage=r.storage:fr()?this.storage=globalThis.localStorage:(this.memoryStorage={},this.storage=dn(this.memoryStorage)),r.userStorage&&(this.userStorage=r.userStorage)):(this.memoryStorage={},this.storage=dn(this.memoryStorage)),re()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(a){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",a)}(n=this.broadcastChannel)===null||n===void 0||n.addEventListener("message",async a=>{this._debug("received broadcast notification from other tab or client",a),(a.data.event==="TOKEN_REFRESHED"||a.data.event==="SIGNED_IN")&&(this.lastRefreshFailure=null);try{await this._notifyAllSubscribers(a.data.event,a.data.session,!1)}catch(o){this._debug("#broadcastChannel","error",o)}})}r.skipAutoInitialize||this.initialize().catch(a=>{this._debug("#initialize()","error",a)})}isThrowOnErrorEnabled(){return this.throwOnError}_returnResult(e){if(this.throwOnError&&e&&e.error)throw e.error;return e}_logPrefix(){return`GoTrueClient@${this.storageKey}:${this.instanceID} (${ur}) ${new Date().toISOString()}`}_debug(...e){return this.logDebugMessages&&this.logger(this._logPrefix(),...e),this}async initialize(){var e;if(this.initializePromise)return await this.initializePromise;this._pendingInitNotifications=[],this.initializePromise=(async()=>this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._initialize()):await this._initialize())();const t=await this.initializePromise,i=(e=this._pendingInitNotifications)!==null&&e!==void 0?e:[];this._pendingInitNotifications=null;for(const n of i)await this._notifyAllSubscribers(n.event,n.session,n.broadcast);return t}async _initialize(){var e;try{let t={},i="none";if(re()&&(t=nn(window.location.href),this._isImplicitGrantCallback(t)?i="implicit":await this._isPKCECallback(t)&&(i="pkce")),re()&&this.detectSessionInUrl&&i!=="none"){const{data:n,error:r}=await this._getSessionFromURL(t,i);if(r){if(this._debug("#_initialize()","error detecting session from URL",r),Bo(r)){const c=(e=r.details)===null||e===void 0?void 0:e.code;if(c==="identity_already_exists"||c==="identity_not_found"||c==="single_identity_not_deletable")return{error:r}}return{error:r}}const{session:a,redirectType:o}=n;return this._debug("#_initialize()","detected session in URL",a,"redirect type",o),await this._saveSession(a),setTimeout(async()=>{o==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",a):await this._notifyAllSubscribers("SIGNED_IN",a)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(t){return R(t)?this._returnResult({error:t}):this._returnResult({error:new Ee("Unexpected error during initialization",t)})}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,i,n;try{const r=await C(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(i=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&i!==void 0?i:{},gotrue_meta_security:{captcha_token:(n=e?.options)===null||n===void 0?void 0:n.captchaToken}},xform:ke}),{data:a,error:o}=r;if(o||!a)return this._returnResult({data:{user:null,session:null},error:o});const c=a.session,l=a.user;return a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",c)),this._returnResult({data:{user:l,session:c},error:null})}catch(r){if(R(r))return this._returnResult({data:{user:null,session:null},error:r});throw r}}async signUp(e){var t,i,n;let r=null;try{let a;if("email"in e){const{email:u,password:m,options:h}=e;let f=null,g=null;this.flowType==="pkce"&&([f,g,r]=await this._getCodeChallengeAndMethod()),a=await C(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(h?.emailRedirectTo,r),body:{email:u,password:m,data:(t=h?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:h?.captchaToken},code_challenge:f,code_challenge_method:g},xform:ke})}else if("phone"in e){const{phone:u,password:m,options:h}=e;a=await C(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:u,password:m,data:(i=h?.data)!==null&&i!==void 0?i:{},channel:(n=h?.channel)!==null&&n!==void 0?n:"sms",gotrue_meta_security:{captcha_token:h?.captchaToken}},xform:ke})}else throw new ts("You must provide either an email or phone number and a password");const{data:o,error:c}=a;if(c||!o)return await Se(this.storage,this.storageKey,r),this._returnResult({data:{user:null,session:null},error:c});const l=o.session,d=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",l)),this._returnResult({data:{user:d,session:l},error:null})}catch(a){if(await Se(this.storage,this.storageKey,r),R(a))return this._returnResult({data:{user:null,session:null},error:a});throw a}}async signInWithPassword(e){try{let t;if("email"in e){const{email:r,password:a,options:o}=e;t=await C(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:r,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:ln})}else if("phone"in e){const{phone:r,password:a,options:o}=e;t=await C(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:r,password:a,gotrue_meta_security:{captcha_token:o?.captchaToken}},xform:ln})}else throw new ts("You must provide either an email or phone number and a password");const{data:i,error:n}=t;if(n)return this._returnResult({data:{user:null,session:null},error:n});if(!i||!i.session||!i.user){const r=new ot;return this._returnResult({data:{user:null,session:null},error:r})}return i.session&&(await this._saveSession(i.session),await this._notifyAllSubscribers("SIGNED_IN",i.session)),this._returnResult({data:Object.assign({user:i.user,session:i.session},i.weak_password?{weakPassword:i.weak_password}:null),error:n})}catch(t){if(R(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOAuth(e){var t,i,n,r;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(i=e.options)===null||i===void 0?void 0:i.scopes,queryParams:(n=e.options)===null||n===void 0?void 0:n.queryParams,skipBrowserRedirect:(r=e.options)===null||r===void 0?void 0:r.skipBrowserRedirect})}async exchangeCodeForSession(e,t){return await this.initializePromise,this.lock!=null?this._acquireLock(this.lockAcquireTimeout,async()=>this._exchangeCodeForSession(e,t)):this._exchangeCodeForSession(e,t)}async signInWithWeb3(e){const{chain:t}=e;switch(t){case"ethereum":return await this.signInWithEthereum(e);case"solana":return await this.signInWithSolana(e);default:throw new Error(`@supabase/auth-js: Unsupported chain "${t}"`)}}async signInWithEthereum(e){var t,i,n,r,a,o,c,l,d,u,m;let h,f;if("message"in e)h=e.message,f=e.signature;else{const{chain:g,wallet:b,statement:y,options:_}=e;let w;if(re())if(typeof b=="object")w=b;else{const T=window;if("ethereum"in T&&typeof T.ethereum=="object"&&"request"in T.ethereum&&typeof T.ethereum.request=="function")w=T.ethereum;else throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.")}else{if(typeof b!="object"||!_?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");w=b}const S=new URL((t=_?.url)!==null&&t!==void 0?t:window.location.href),x=await w.request({method:"eth_requestAccounts"}).then(T=>T).catch(()=>{throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid")});if(!x||x.length===0)throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");const $=br(x[0]);let E=(i=_?.signInWithEthereum)===null||i===void 0?void 0:i.chainId;if(!E){const T=await w.request({method:"eth_chainId"});E=kl(T)}const j={domain:S.host,address:$,statement:y,uri:S.href,version:"1",chainId:E,nonce:(n=_?.signInWithEthereum)===null||n===void 0?void 0:n.nonce,issuedAt:(a=(r=_?.signInWithEthereum)===null||r===void 0?void 0:r.issuedAt)!==null&&a!==void 0?a:new Date,expirationTime:(o=_?.signInWithEthereum)===null||o===void 0?void 0:o.expirationTime,notBefore:(c=_?.signInWithEthereum)===null||c===void 0?void 0:c.notBefore,requestId:(l=_?.signInWithEthereum)===null||l===void 0?void 0:l.requestId,resources:(d=_?.signInWithEthereum)===null||d===void 0?void 0:d.resources};h=Sl(j),f=await w.request({method:"personal_sign",params:[$l(h),$]})}try{const{data:g,error:b}=await C(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"ethereum",message:h,signature:f},!((u=e.options)===null||u===void 0)&&u.captchaToken?{gotrue_meta_security:{captcha_token:(m=e.options)===null||m===void 0?void 0:m.captchaToken}}:null),xform:ke});if(b)throw b;if(!g||!g.session||!g.user){const y=new ot;return this._returnResult({data:{user:null,session:null},error:y})}return g.session&&(await this._saveSession(g.session),await this._notifyAllSubscribers("SIGNED_IN",g.session)),this._returnResult({data:Object.assign({},g),error:b})}catch(g){if(R(g))return this._returnResult({data:{user:null,session:null},error:g});throw g}}async signInWithSolana(e){var t,i,n,r,a,o,c,l,d,u,m,h;let f,g;if("message"in e)f=e.message,g=e.signature;else{const{chain:b,wallet:y,statement:_,options:w}=e;let S;if(re())if(typeof y=="object")S=y;else{const $=window;if("solana"in $&&typeof $.solana=="object"&&("signIn"in $.solana&&typeof $.solana.signIn=="function"||"signMessage"in $.solana&&typeof $.solana.signMessage=="function"))S=$.solana;else throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.")}else{if(typeof y!="object"||!w?.url)throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");S=y}const x=new URL((t=w?.url)!==null&&t!==void 0?t:window.location.href);if("signIn"in S&&S.signIn){const $=await S.signIn(Object.assign(Object.assign(Object.assign({issuedAt:new Date().toISOString()},w?.signInWithSolana),{version:"1",domain:x.host,uri:x.href}),_?{statement:_}:null));let E;if(Array.isArray($)&&$[0]&&typeof $[0]=="object")E=$[0];else if($&&typeof $=="object"&&"signedMessage"in $&&"signature"in $)E=$;else throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");if("signedMessage"in E&&"signature"in E&&(typeof E.signedMessage=="string"||E.signedMessage instanceof Uint8Array)&&E.signature instanceof Uint8Array)f=typeof E.signedMessage=="string"?E.signedMessage:new TextDecoder().decode(E.signedMessage),g=E.signature;else throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields")}else{if(!("signMessage"in S)||typeof S.signMessage!="function"||!("publicKey"in S)||typeof S!="object"||!S.publicKey||!("toBase58"in S.publicKey)||typeof S.publicKey.toBase58!="function")throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");f=[`${x.host} wants you to sign in with your Solana account:`,S.publicKey.toBase58(),..._?["",_,""]:[""],"Version: 1",`URI: ${x.href}`,`Issued At: ${(n=(i=w?.signInWithSolana)===null||i===void 0?void 0:i.issuedAt)!==null&&n!==void 0?n:new Date().toISOString()}`,...!((r=w?.signInWithSolana)===null||r===void 0)&&r.notBefore?[`Not Before: ${w.signInWithSolana.notBefore}`]:[],...!((a=w?.signInWithSolana)===null||a===void 0)&&a.expirationTime?[`Expiration Time: ${w.signInWithSolana.expirationTime}`]:[],...!((o=w?.signInWithSolana)===null||o===void 0)&&o.chainId?[`Chain ID: ${w.signInWithSolana.chainId}`]:[],...!((c=w?.signInWithSolana)===null||c===void 0)&&c.nonce?[`Nonce: ${w.signInWithSolana.nonce}`]:[],...!((l=w?.signInWithSolana)===null||l===void 0)&&l.requestId?[`Request ID: ${w.signInWithSolana.requestId}`]:[],...!((u=(d=w?.signInWithSolana)===null||d===void 0?void 0:d.resources)===null||u===void 0)&&u.length?["Resources:",...w.signInWithSolana.resources.map(E=>`- ${E}`)]:[]].join(`
`);const $=await S.signMessage(new TextEncoder().encode(f),"utf8");if(!$||!($ instanceof Uint8Array))throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");g=$}}try{const{data:b,error:y}=await C(this.fetch,"POST",`${this.url}/token?grant_type=web3`,{headers:this.headers,body:Object.assign({chain:"solana",message:f,signature:et(g)},!((m=e.options)===null||m===void 0)&&m.captchaToken?{gotrue_meta_security:{captcha_token:(h=e.options)===null||h===void 0?void 0:h.captchaToken}}:null),xform:ke});if(y)throw y;if(!b||!b.session||!b.user){const _=new ot;return this._returnResult({data:{user:null,session:null},error:_})}return b.session&&(await this._saveSession(b.session),await this._notifyAllSubscribers("SIGNED_IN",b.session)),this._returnResult({data:Object.assign({},b),error:y})}catch(b){if(R(b))return this._returnResult({data:{user:null,session:null},error:b});throw b}}async _exchangeCodeForSession(e,t){const i=t?.flowId!=null,n=i?ls(t?.flowId):re()?ls(nn(window.location.href)[Ze]):null;i&&!n&&this._debug("#_exchangeCodeForSession()","provided flowId is not a valid flow id",t?.flowId);const{verifier:r,flowId:a}=i&&!n?{verifier:null,flowId:null}:await nl(this.storage,this.storageKey,n),[o,c]=(r??"").split("/");try{if(!o&&this.flowType==="pkce")throw new Fo;const{data:l,error:d}=await C(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:o},xform:ke});if(await Se(this.storage,this.storageKey,a),d)throw d;if(!l||!l.session||!l.user){const u=new ot;return this._returnResult({data:{user:null,session:null,redirectType:null},error:u})}return l.session&&(await this._saveSession(l.session),await this._notifyAllSubscribers(c==="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",l.session)),this._returnResult({data:Object.assign(Object.assign({},l),{redirectType:c??null}),error:d})}catch(l){if(await Se(this.storage,this.storageKey,a),R(l))return this._returnResult({data:{user:null,session:null,redirectType:null},error:l});throw l}}async signInWithIdToken(e){try{const{options:t,provider:i,token:n,access_token:r,nonce:a}=e,o=await C(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:i,id_token:n,access_token:r,nonce:a,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:ke}),{data:c,error:l}=o;if(l)return this._returnResult({data:{user:null,session:null},error:l});if(!c||!c.session||!c.user){const d=new ot;return this._returnResult({data:{user:null,session:null},error:d})}return c.session&&(await this._saveSession(c.session),await this._notifyAllSubscribers("SIGNED_IN",c.session)),this._returnResult({data:c,error:l})}catch(t){if(R(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async signInWithOtp(e){var t,i,n,r,a;let o=null;try{if("email"in e){const{email:c,options:l}=e;let d=null,u=null;this.flowType==="pkce"&&([d,u,o]=await this._getCodeChallengeAndMethod());const{error:m}=await C(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:c,data:(t=l?.data)!==null&&t!==void 0?t:{},create_user:(i=l?.shouldCreateUser)!==null&&i!==void 0?i:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},code_challenge:d,code_challenge_method:u},redirectTo:this._maybeAppendFlowIdToRedirect(l?.emailRedirectTo,o)});return this._returnResult({data:{user:null,session:null},error:m})}if("phone"in e){const{phone:c,options:l}=e,{data:d,error:u}=await C(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:c,data:(n=l?.data)!==null&&n!==void 0?n:{},create_user:(r=l?.shouldCreateUser)!==null&&r!==void 0?r:!0,gotrue_meta_security:{captcha_token:l?.captchaToken},channel:(a=l?.channel)!==null&&a!==void 0?a:"sms"}});return this._returnResult({data:{user:null,session:null,messageId:d?.message_id},error:u})}throw new ts("You must provide either an email or phone number.")}catch(c){if(await Se(this.storage,this.storageKey,o),R(c))return this._returnResult({data:{user:null,session:null},error:c});throw c}}async verifyOtp(e){var t,i;try{let n,r;"options"in e&&(n=(t=e.options)===null||t===void 0?void 0:t.redirectTo,r=(i=e.options)===null||i===void 0?void 0:i.captchaToken);const{data:a,error:o}=await C(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:r}}),redirectTo:n,xform:ke});if(o)throw o;if(!a)throw new Error("An error occurred on token verification.");const c=a.session,l=a.user;return c?.access_token&&(await this._saveSession(c),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",c)),this._returnResult({data:{user:l,session:c},error:null})}catch(n){if(R(n))return this._returnResult({data:{user:null,session:null},error:n});throw n}}async signInWithSSO(e){var t,i,n,r;let a=null;try{let o=null,c=null;this.flowType==="pkce"&&([o,c,a]=await this._getCodeChallengeAndMethod());const l=await C(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:this._maybeAppendFlowIdToRedirect((t=e.options)===null||t===void 0?void 0:t.redirectTo,a)}),!((i=e?.options)===null||i===void 0)&&i.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:o,code_challenge_method:c}),headers:this.headers,xform:gl});return!((n=l.data)===null||n===void 0)&&n.url&&re()&&!(!((r=e.options)===null||r===void 0)&&r.skipBrowserRedirect)&&window.location.assign(l.data.url),this._returnResult(l)}catch(o){if(await Se(this.storage,this.storageKey,a),R(o))return this._returnResult({data:null,error:o});throw o}}async reauthenticate(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._reauthenticate()):await this._reauthenticate()}async _reauthenticate(){try{return await this._useSession(async e=>{const{data:{session:t},error:i}=e;if(i)throw i;if(!t)throw new ie;const{error:n}=await C(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return this._returnResult({data:{user:null,session:null},error:n})})}catch(e){if(R(e))return this._returnResult({data:{user:null,session:null},error:e});throw e}}async resend(e){let t=null;try{const i=`${this.url}/resend`;if("email"in e){const{email:n,type:r,options:a}=e;let o=null,c=null;this.flowType==="pkce"&&([o,c,t]=await this._getCodeChallengeAndMethod());const{error:l}=await C(this.fetch,"POST",i,{headers:this.headers,body:{email:n,type:r,gotrue_meta_security:{captcha_token:a?.captchaToken},code_challenge:o,code_challenge_method:c},redirectTo:this._maybeAppendFlowIdToRedirect(a?.emailRedirectTo,t)});return l&&await Se(this.storage,this.storageKey,t),this._returnResult({data:{user:null,session:null},error:l})}else if("phone"in e){const{phone:n,type:r,options:a}=e,{data:o,error:c}=await C(this.fetch,"POST",i,{headers:this.headers,body:{phone:n,type:r,gotrue_meta_security:{captcha_token:a?.captchaToken}}});return this._returnResult({data:{user:null,session:null,messageId:o?.message_id},error:c})}throw new ts("You must provide either an email or phone number and a type")}catch(i){if(await Se(this.storage,this.storageKey,t),R(i))return this._returnResult({data:{user:null,session:null},error:i});throw i}}async getSession(){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>this._useSession(async e=>e)):await this._useSession(async e=>e)}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const i=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),n=(async()=>(await i,await t()))();return this.pendingInLock.push((async()=>{try{await n}catch{}})()),n}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const i=t();for(this.pendingInLock.push((async()=>{try{await i}catch{}})()),await i;this.pendingInLock.length;){const n=[...this.pendingInLock];await Promise.all(n),this.pendingInLock.splice(0,n.length)}return await i}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lock!=null&&!this.lockAcquired&&this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null;const t=await oe(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const i=e.expires_at?e.expires_at*1e3-Date.now()<qs:!1;if(this._debug("#__loadSession()",`session has${i?"":" not"} expired`,"expires_at",e.expires_at),!i)return{data:{session:await this._hydrateSessionUser(e)},error:null};const{data:n,error:r}=await this._callRefreshToken(e.refresh_token);if(r){const a=await oe(this.storage,this.storageKey);return a&&this._isValidSession(a)&&a.expires_at&&a.expires_at*1e3>Date.now()?this._returnResult({data:{session:await this._hydrateSessionUser(a)},error:null}):this._returnResult({data:{session:null},error:r})}return this._returnResult({data:{session:n},error:null})}finally{this._debug("#__loadSession()","end")}}async _hydrateSessionUser(e){if(this.userStorage){const t=await oe(this.userStorage,this.storageKey+"-user");e.user=t?.user?t.user:Ns()}if(this.storage.isServer&&e.user&&!e.user.__isUserNotAvailableProxy){const t={value:this.suppressGetSessionWarning};e.user=pl(e.user,t),t.value&&(this.suppressGetSessionWarning=!0)}return e}async getUser(e){if(e)return await this._getUser(e);await this.initializePromise;let t;return this.lock!=null?t=await this._acquireLock(this.lockAcquireTimeout,async()=>await this._getUser()):t=await this._getUser(),t.data.user&&(this.suppressGetSessionWarning=!0),t}async _getUser(e){try{return e?await C(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:tt}):await this._useSession(async t=>{var i,n,r;const{data:a,error:o}=t;if(o)throw o;return!(!((i=a.session)===null||i===void 0)&&i.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new ie}:await C(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(r=(n=a.session)===null||n===void 0?void 0:n.access_token)!==null&&r!==void 0?r:void 0,xform:tt})})}catch(t){if(R(t))return es(t)&&await this._removeSession(),this._returnResult({data:{user:null},error:t});throw t}}async updateUser(e,t={}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._updateUser(e,t)):await this._updateUser(e,t)}async _updateUser(e,t={}){let i=null;try{return await this._useSession(async n=>{const{data:r,error:a}=n;if(a)throw a;if(!r.session)throw new ie;const o=r.session;let c=null,l=null;this.flowType==="pkce"&&e.email!=null&&([c,l,i]=await this._getCodeChallengeAndMethod());const{data:d,error:u}=await C(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t?.emailRedirectTo,i),body:Object.assign(Object.assign({},e),{code_challenge:c,code_challenge_method:l}),jwt:o.access_token,xform:tt});if(u)throw u;return o.user=d.user,await this._saveSession(o),await this._notifyAllSubscribers("USER_UPDATED",o),this._returnResult({data:{user:o.user},error:null})})}catch(n){if(await Se(this.storage,this.storageKey,i),R(n))return this._returnResult({data:{user:null},error:n});throw n}}async setSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._setSession(e)):await this._setSession(e)}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new ie;const t=Date.now()/1e3;let i=t,n=!0,r=null;const{payload:a}=is(e.access_token);if(a.exp&&(i=a.exp,n=i<=t),n){const{data:o,error:c}=await this._callRefreshToken(e.refresh_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});if(!o)return{data:{user:null,session:null},error:null};r=o}else{const{data:o,error:c}=await this._getUser(e.access_token);if(c)return this._returnResult({data:{user:null,session:null},error:c});r={access_token:e.access_token,refresh_token:e.refresh_token,user:o.user,token_type:"bearer",expires_in:i-t,expires_at:i},await this._saveSession(r),await this._notifyAllSubscribers("SIGNED_IN",r)}return this._returnResult({data:{user:r.user,session:r},error:null})}catch(t){if(R(t))return this._returnResult({data:{session:null,user:null},error:t});throw t}}async refreshSession(e){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._refreshSession(e)):await this._refreshSession(e)}async _refreshSession(e){try{return await this._useSession(async t=>{var i;if(!e){const{data:a,error:o}=t;if(o)throw o;e=(i=a.session)!==null&&i!==void 0?i:void 0}if(!e?.refresh_token)throw new ie;const{data:n,error:r}=await this._callRefreshToken(e.refresh_token);return r?this._returnResult({data:{user:null,session:null},error:r}):n?this._returnResult({data:{user:n.user,session:n},error:null}):this._returnResult({data:{user:null,session:null},error:null})})}catch(t){if(R(t))return this._returnResult({data:{user:null,session:null},error:t});throw t}}async _getSessionFromURL(e,t){var i;try{if(!re())throw new ss("No browser detected.");if(e.error||e.error_description||e.error_code)throw new ss(e.error_description||"Error in URL with unspecified error_description",{error:e.error||"unspecified_error",code:e.error_code||"unspecified_code"});switch(t){case"implicit":if(this.flowType==="pkce")throw new Qi("Not a valid PKCE flow url.");break;case"pkce":if(this.flowType==="implicit")throw new ss("Not a valid implicit grant flow url.");break;default:}if(t==="pkce"){if(this._debug("#_initialize()","begin","is PKCE flow",!0),!e.code)throw new Qi("No code detected.");const{data:w,error:S}=await this._exchangeCodeForSession(e.code,{flowId:e[Ze]});if(S)throw S;const x=new URL(window.location.href);return x.searchParams.delete("code"),x.searchParams.delete(Ze),window.history.replaceState(window.history.state,"",x.toString()),{data:{session:w.session,redirectType:(i=w.redirectType)!==null&&i!==void 0?i:null},error:null}}const{provider_token:n,provider_refresh_token:r,access_token:a,refresh_token:o,expires_in:c,expires_at:l,token_type:d}=e;if(!a||!c||!o||!d)throw new ss("No session defined in URL");const u=Math.round(Date.now()/1e3),m=parseInt(c);let h=u+m;l&&(h=parseInt(l));const f=h-u;f*1e3<=qe&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${f}s, should have been closer to ${m}s`);const g=h-m;u-g>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",g,h,u):u-g<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",g,h,u);const{data:b,error:y}=await this._getUser(a);if(y)throw y;const _={provider_token:n,provider_refresh_token:r,access_token:a,expires_in:m,expires_at:h,refresh_token:o,token_type:d,user:b.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),this._returnResult({data:{session:_,redirectType:e.type},error:null})}catch(n){if(R(n))return this._returnResult({data:{session:null,redirectType:null},error:n});throw n}}_isImplicitGrantCallback(e){return typeof this.detectSessionInUrl=="function"?this.detectSessionInUrl(new URL(window.location.href),e):!!(e.access_token||e.error||e.error_description||e.error_code)}async _isPKCECallback(e){if(!e.code)return!1;const t=ls(e[Ze]);return t&&await oe(this.storage,wt(this.storageKey,t))?!0:!!await oe(this.storage,`${this.storageKey}-code-verifier`)}async signOut(e={scope:"global"}){return await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>await this._signOut(e)):await this._signOut(e)}async _signOut({scope:e="global"}={}){return await this._useSession(async t=>{var i;const n=async()=>{await this._removeSession()},{data:r,error:a}=t;if(a&&!es(a))return e==="local"&&xt(a)&&await n(),this._returnResult({error:a});const o=(i=r.session)===null||i===void 0?void 0:i.access_token;let c=null;const l=d=>{if(c)throw c.thrown;return d};if(e==="local")try{await n()}catch(d){c={thrown:d}}if(o){const{error:d}=await this.admin.signOut(o,e);if(d&&!(Ji(d)&&(d.status===404||d.status===401||d.status===403)||es(d)))return l(this._returnResult({error:d}))}return e==="global"&&await n(),l(this._returnResult({error:null}))})}onAuthStateChange(e){const t=Go(),i={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,i),(async()=>(await this.initializePromise,this.lock!=null?await this._acquireLock(this.lockAcquireTimeout,async()=>{this._emitInitialSession(t)}):await this._emitInitialSession(t)))(),{data:{subscription:i}}}async _emitInitialSession(e){return await this._useSession(async t=>{var i,n;try{const{data:{session:r},error:a}=t;if(a)throw a;await((i=this.stateChangeEmitters.get(e))===null||i===void 0?void 0:i.callback("INITIAL_SESSION",r)),this._debug("INITIAL_SESSION","callback id",e,"session",r)}catch(r){if(await((n=this.stateChangeEmitters.get(e))===null||n===void 0?void 0:n.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",r),Xi(r))return;es(r)||xt(r)||Ji(r)&&(r.code==="refresh_token_not_found"||r.code==="refresh_token_already_used"||r.code==="session_expired")?console.warn(r):console.error(r)}})}async resetPasswordForEmail(e,t={}){let i=null,n=null,r=null;this.flowType==="pkce"&&([i,n,r]=await this._getCodeChallengeAndMethod(!0));try{return await C(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:i,code_challenge_method:n,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:this._maybeAppendFlowIdToRedirect(t.redirectTo,r)})}catch(a){if(await Se(this.storage,this.storageKey,r),R(a))return this._returnResult({data:null,error:a});throw a}}async getUserIdentities(){var e;try{const{data:t,error:i}=await this.getUser();if(i)throw i;return this._returnResult({data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null})}catch(t){if(R(t))return this._returnResult({data:null,error:t});throw t}}async linkIdentity(e){return"token"in e?this.linkIdentityIdToken(e):this.linkIdentityOAuth(e)}async linkIdentityOAuth(e){var t;let i=null;try{const{data:n,error:r}=await this._useSession(async a=>{var o,c,l,d,u;const{data:m,error:h}=a;if(h)throw h;const{url:f,flowId:g}=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(o=e.options)===null||o===void 0?void 0:o.redirectTo,scopes:(c=e.options)===null||c===void 0?void 0:c.scopes,queryParams:(l=e.options)===null||l===void 0?void 0:l.queryParams,skipBrowserRedirect:!0});return i=g,await C(this.fetch,"GET",f,{headers:this.headers,jwt:(u=(d=m.session)===null||d===void 0?void 0:d.access_token)!==null&&u!==void 0?u:void 0})});if(r)throw r;return re()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(n?.url),this._returnResult({data:{provider:e.provider,url:n?.url,flowId:i},error:null})}catch(n){if(R(n))return this._returnResult({data:{provider:e.provider,url:null,flowId:i},error:n});throw n}}async linkIdentityIdToken(e){return await this._useSession(async t=>{var i;try{const{error:n,data:{session:r}}=t;if(n)throw n;const{options:a,provider:o,token:c,access_token:l,nonce:d}=e,u=await C(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,jwt:(i=r?.access_token)!==null&&i!==void 0?i:void 0,body:{provider:o,id_token:c,access_token:l,nonce:d,link_identity:!0,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:ke}),{data:m,error:h}=u;return h?this._returnResult({data:{user:null,session:null},error:h}):!m||!m.session||!m.user?this._returnResult({data:{user:null,session:null},error:new ot}):(m.session&&(await this._saveSession(m.session),await this._notifyAllSubscribers("USER_UPDATED",m.session)),this._returnResult({data:m,error:h}))}catch(n){if(await Se(this.storage,this.storageKey,null),R(n))return this._returnResult({data:{user:null,session:null},error:n});throw n}})}async unlinkIdentity(e){try{return await this._useSession(async t=>{var i,n;const{data:r,error:a}=t;if(a)throw a;return await C(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(n=(i=r.session)===null||i===void 0?void 0:i.access_token)!==null&&n!==void 0?n:void 0})})}catch(t){if(R(t))return this._returnResult({data:null,error:t});throw t}}async _refreshAccessToken(e){const t="#_refreshAccessToken()";this._debug(t,"begin");try{const i=Date.now();return await Yo(async n=>(n>0&&await Qo(200*Math.pow(2,n-1)),this._debug(t,"refreshing attempt",n),await C(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:ke})),(n,r)=>{const a=200*Math.pow(2,n);return r&&xt(r)&&Date.now()+a-i<qe})}catch(i){if(this._debug(t,"error",i),R(i))return this._returnResult({data:{session:null,user:null},error:i});throw i}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const{url:i,flowId:n}=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",i),re()&&!t.skipBrowserRedirect&&window.location.assign(i),{data:{provider:e,url:i,flowId:n},error:null}}async _recoverAndRefresh(){var e,t;const i="#_recoverAndRefresh()";this._debug(i,"begin");try{const n=await oe(this.storage,this.storageKey);if(n&&this.userStorage){let a=await oe(this.userStorage,this.storageKey+"-user");!this.storage.isServer&&Object.is(this.storage,this.userStorage)&&!a&&(a={user:n.user},await Ne(this.userStorage,this.storageKey+"-user",a)),n.user=(e=a?.user)!==null&&e!==void 0?e:Ns()}else if(n&&!n.user&&!n.user){const a=await oe(this.storage,this.storageKey+"-user");a&&a?.user?(n.user=a.user,await me(this.storage,this.storageKey+"-user"),await Ne(this.storage,this.storageKey,n)):n.user=Ns()}if(this._debug(i,"session from storage",n),!this._isValidSession(n)){this._debug(i,"session is not valid"),n!==null&&await this._removeSession();return}const r=((t=n.expires_at)!==null&&t!==void 0?t:1/0)*1e3-Date.now()<qs;if(this._debug(i,`session has${r?"":" not"} expired with margin of ${qs}s`),r){if(this.autoRefreshToken&&n.refresh_token){const{error:a}=await this._callRefreshToken(n.refresh_token);a&&(Xi(a)?this._debug(i,"refresh discarded by commit guard",a):this._debug(i,"refresh failed",a))}}else if(n.user&&n.user.__isUserNotAvailableProxy===!0)try{const{data:a,error:o}=await this._getUser(n.access_token);!o&&a?.user?(n.user=a.user,await this._saveSession(n),await this._notifyAllSubscribers("SIGNED_IN",n)):this._debug(i,"could not get user data, skipping SIGNED_IN notification")}catch(a){console.error("Error getting user data:",a),this._debug(i,"error getting user data, skipping SIGNED_IN notification",a)}else await this._notifyAllSubscribers("SIGNED_IN",n)}catch(n){this._debug(i,"error",n),xt(n)?console.warn(n):console.error(n);return}finally{this._debug(i,"end")}}async _callRefreshToken(e){var t,i;if(!e)throw new ie;if(this.refreshingDeferred)return this.refreshingDeferred.promise;if(this.lastRefreshFailure&&this.lastRefreshFailure.refreshToken===e&&Date.now()<this.lastRefreshFailure.expiresAt)return this._debug("#_callRefreshToken()","returning cached failure (cooldown active)"),this.lastRefreshFailure.result;const n="#_callRefreshToken()";this._debug(n,"begin");try{this.refreshingDeferred=new xs,this.refreshingDeferred.promise.then(void 0,()=>{});const r=await oe(this.storage,this.storageKey),{data:a,error:o}=await this._refreshAccessToken(e);if(o)throw o;if(!a.session)throw new ie;const c=await oe(this.storage,this.storageKey);if(r!==null&&(c===null||c.refresh_token!==r.refresh_token)){this._debug(n,"commit guard: storage changed since refresh started, discarding rotated tokens",{startedWith:"present",nowHolds:c?"replaced":"cleared"});const m={data:null,error:new Yi};return this.refreshingDeferred.resolve(m),m}const d=this._sessionRemovalEpoch;if(await this._saveSession(a.session),this._sessionRemovalEpoch!==d){this._debug(n,"commit guard (post-save): _removeSession ran during _saveSession, undoing write"),await me(this.storage,this.storageKey),this.userStorage&&await me(this.userStorage,this.storageKey+"-user");const m={data:null,error:new Yi};return this.refreshingDeferred.resolve(m),m}await this._notifyAllSubscribers("TOKEN_REFRESHED",a.session);const u={data:a.session,error:null};return this.lastRefreshFailure=null,this.refreshingDeferred.resolve(u),u}catch(r){if(this._debug(n,"error",r),R(r)){const a={data:null,error:r};if(!xt(r)){const o=await oe(this.storage,this.storageKey);!!(o?.expires_at&&o.expires_at*1e3>Date.now())?this._debug(n,"proactive refresh failed, access token still valid — preserving session"):await this._removeSession()}return this.lastRefreshFailure={refreshToken:e,result:a,expiresAt:Date.now()+Oo},(t=this.refreshingDeferred)===null||t===void 0||t.resolve(a),a}throw(i=this.refreshingDeferred)===null||i===void 0||i.reject(r),r}finally{this.refreshingDeferred=null,this._debug(n,"end")}}async _notifyAllSubscribers(e,t,i=!0){if(this._pendingInitNotifications!==null&&i){this._pendingInitNotifications.push({event:e,session:t,broadcast:i});return}const n=`#_notifyAllSubscribers(${e})`;this._debug(n,"begin",t,`broadcast = ${i}`);try{this.broadcastChannel&&i&&this.broadcastChannel.postMessage({event:e,session:t});const r=[],a=Array.from(this.stateChangeEmitters.values()).map(async o=>{try{await o.callback(e,t)}catch(c){r.push(c)}});if(await Promise.all(a),r.length>0){for(let o=0;o<r.length;o+=1)console.error(r[o]);throw r[0]}}finally{this._debug(n,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0;const t=Object.assign({},e),i=t.user&&t.user.__isUserNotAvailableProxy===!0;if(this.userStorage){!i&&t.user&&await Ne(this.userStorage,this.storageKey+"-user",{user:t.user});const n=Object.assign({},t);delete n.user;const r=rn(n);await Ne(this.storage,this.storageKey,r)}else{const n=rn(t);await Ne(this.storage,this.storageKey,n)}}async _removeSession(){this._sessionRemovalEpoch+=1,this._debug("#_removeSession()"),this.lastRefreshFailure=null,this.suppressGetSessionWarning=!1,await me(this.storage,this.storageKey),await rl(this.storage,this.storageKey),await me(this.storage,this.storageKey+"-user"),this.userStorage&&await me(this.userStorage,this.storageKey+"-user"),await this._notifyAllSubscribers("SIGNED_OUT",null)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&re()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval(()=>this._autoRefreshTokenTick(),qe);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e);const t=setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0);this.autoRefreshTickTimeout=t,t&&typeof t=="object"&&typeof t.unref=="function"?t.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(t)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e);const t=this.autoRefreshTickTimeout;this.autoRefreshTickTimeout=null,t&&clearTimeout(t)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async dispose(){var e;this._removeVisibilityChangedCallback(),await this._stopAutoRefresh(),(e=this.broadcastChannel)===null||e===void 0||e.close(),this.broadcastChannel=null,this.stateChangeEmitters.clear()}async _autoRefreshTokenTick(){if(this._debug("#_autoRefreshTokenTick()","begin"),this.lock!=null){try{await this._acquireLock(0,async()=>{try{const e=Date.now();try{return await this._useSession(async t=>{const{data:{session:i}}=t;if(!i||!i.refresh_token||!i.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const n=Math.floor((i.expires_at*1e3-e)/qe);this._debug("#_autoRefreshTokenTick()",`access token expires in ${n} ticks, a tick lasts ${qe}ms, refresh threshold is ${Rt} ticks`),n<=Rt&&await this._callRefreshToken(i.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e instanceof _l)this._debug("auto refresh token tick lock not available");else throw e}return}if(this.refreshingDeferred!==null){this._debug("#_autoRefreshTokenTick()","refresh already in flight, skipping");return}try{const e=Date.now();try{await this._useSession(async t=>{const{data:{session:i}}=t;if(!i||!i.refresh_token||!i.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}const n=Math.floor((i.expires_at*1e3-e)/qe);this._debug("#_autoRefreshTokenTick()",`access token expires in ${n} ticks, a tick lasts ${qe}ms, refresh threshold is ${Rt} ticks`),n<=Rt&&await this._callRefreshToken(i.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!re()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>{try{await this._onVisibilityChanged(!1)}catch(e){this._debug("#visibilityChangedCallback","error",e)}},window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;if(this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"){if(this.autoRefreshToken&&this._startAutoRefresh(),!e)if(await this.initializePromise,this.lock!=null)await this._acquireLock(this.lockAcquireTimeout,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()});else{if(document.visibilityState!=="visible"){this._debug(t,"visibilityState is no longer visible, skipping recovery");return}await this._recoverAndRefresh()}}else document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,i){let n=i?.redirectTo,r=null,a=null,o=null;this.flowType==="pkce"&&([r,a,o]=await this._getCodeChallengeAndMethod(),n=this._maybeAppendFlowIdToRedirect(n,o));const c=[`provider=${encodeURIComponent(t)}`];if(n&&c.push(`redirect_to=${encodeURIComponent(n)}`),i?.scopes&&c.push(`scopes=${encodeURIComponent(i.scopes)}`),r!=null&&a!=null){const l=new URLSearchParams({code_challenge:`${encodeURIComponent(r)}`,code_challenge_method:`${encodeURIComponent(a)}`});c.push(l.toString())}if(i?.queryParams){const l=new URLSearchParams(i.queryParams);c.push(l.toString())}return i?.skipBrowserRedirect&&c.push(`skip_http_redirect=${i.skipBrowserRedirect}`),{url:`${e}?${c.join("&")}`,flowId:o}}_maybeAppendFlowIdToRedirect(e,t){return!e||!t||!this.experimental.appendPkceFlowIdToRedirects?e??void 0:al(e,t)}async _getCodeChallengeAndMethod(e=!1){return ol(this.storage,this.storageKey,e,t=>this._debug("#_getCodeChallengeAndMethod()","evicted oldest pending PKCE verifier slot",t))}async _unenroll(e){try{return await this._useSession(async t=>{var i;const{data:n,error:r}=t;return r?this._returnResult({data:null,error:r}):await C(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(i=n?.session)===null||i===void 0?void 0:i.access_token})})}catch(t){if(R(t))return this._returnResult({data:null,error:t});throw t}}async _enroll(e){try{return await this._useSession(async t=>{var i,n;const{data:r,error:a}=t;if(a)return this._returnResult({data:null,error:a});const o=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:e.factorType==="totp"?{issuer:e.issuer}:{}),{data:c,error:l}=await C(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:(i=r?.session)===null||i===void 0?void 0:i.access_token});return l?this._returnResult({data:null,error:l}):(e.factorType==="totp"&&c.type==="totp"&&(!((n=c?.totp)===null||n===void 0)&&n.qr_code)&&(c.totp.qr_code=`data:image/svg+xml;utf-8,${c.totp.qr_code}`),this._returnResult({data:c,error:null}))})}catch(t){if(R(t))return this._returnResult({data:null,error:t});throw t}}async _verify(e){const t=async()=>{try{return await this._useSession(async i=>{var n;const{data:r,error:a}=i;if(a)return this._returnResult({data:null,error:a});const o=Object.assign({challenge_id:e.challengeId},"webauthn"in e?{webauthn:Object.assign(Object.assign({},e.webauthn),{credential_response:e.webauthn.type==="create"?pn(e.webauthn.credential_response):mn(e.webauthn.credential_response)})}:{code:e.code}),{data:c,error:l}=await C(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:o,headers:this.headers,jwt:(n=r?.session)===null||n===void 0?void 0:n.access_token});return l?this._returnResult({data:null,error:l}):(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+c.expires_in},c)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",c),this._returnResult({data:c,error:l}))})}catch(i){if(R(i))return this._returnResult({data:null,error:i});throw i}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challenge(e){const t=async()=>{try{return await this._useSession(async i=>{var n;const{data:r,error:a}=i;if(a)return this._returnResult({data:null,error:a});const o=await C(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:e,headers:this.headers,jwt:(n=r?.session)===null||n===void 0?void 0:n.access_token});if(o.error)return o;const{data:c}=o;if(c.type!=="webauthn")return{data:c,error:null};switch(c.webauthn.type){case"create":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:un(c.webauthn.credential_options.publicKey)})})}),error:null};case"request":return{data:Object.assign(Object.assign({},c),{webauthn:Object.assign(Object.assign({},c.webauthn),{credential_options:Object.assign(Object.assign({},c.webauthn.credential_options),{publicKey:hn(c.webauthn.credential_options.publicKey)})})}),error:null}}})}catch(i){if(R(i))return this._returnResult({data:null,error:i});throw i}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _challengeAndVerify(e){const{data:t,error:i}=await this._challenge({factorId:e.factorId});return i?this._returnResult({data:null,error:i}):await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){var e;const{data:{user:t},error:i}=await this.getUser();if(i)return{data:null,error:i};const n={all:[],phone:[],totp:[],webauthn:[],recovery_code:[]};for(const r of(e=t?.factors)!==null&&e!==void 0?e:[])n.all.push(r),r.status==="verified"&&r.factor_type in n&&Array.isArray(n[r.factor_type])&&n[r.factor_type].push(r);return{data:n,error:null}}async _getAuthenticatorAssuranceLevel(e){var t,i,n,r;if(e)try{const{payload:h}=is(e);let f=null;h.aal&&(f=h.aal);let g=f;const{data:{user:b},error:y}=await this.getUser(e);if(y)return this._returnResult({data:null,error:y});((i=(t=b?.factors)===null||t===void 0?void 0:t.filter(S=>S.status==="verified"))!==null&&i!==void 0?i:[]).length>0&&(g="aal2");const w=h.amr||[];return{data:{currentLevel:f,nextLevel:g,currentAuthenticationMethods:w},error:null}}catch(h){if(R(h))return this._returnResult({data:null,error:h});throw h}const{data:{session:a},error:o}=await this.getSession();if(o)return this._returnResult({data:null,error:o});if(!a)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const{payload:c}=is(a.access_token);let l=null;c.aal&&(l=c.aal);let d=l;((r=(n=a.user.factors)===null||n===void 0?void 0:n.filter(h=>h.status==="verified"))!==null&&r!==void 0?r:[]).length>0&&(d="aal2");const m=c.amr||[];return{data:{currentLevel:l,nextLevel:d,currentAuthenticationMethods:m},error:null}}async _getRecoveryCodesStatus(){Et(this.experimental);try{return await this._useSession(async e=>{var t;const{data:i,error:n}=e;if(n)return this._returnResult({data:null,error:n});const{data:r,error:a}=await C(this.fetch,"GET",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=i?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:r,error:null})})}catch(e){if(R(e))return this._returnResult({data:null,error:e});throw e}}async _generateRecoveryCodes(e){Et(this.experimental);try{return await this._useSession(async t=>{var i;const{data:n,error:r}=t;if(r)return this._returnResult({data:null,error:r});const{data:a,error:o}=await C(this.fetch,"POST",`${this.url}/factors/recovery-codes`,{body:e?.friendlyName?{friendly_name:e.friendlyName}:void 0,headers:this.headers,jwt:(i=n?.session)===null||i===void 0?void 0:i.access_token});return o?this._returnResult({data:null,error:o}):this._returnResult({data:a,error:null})})}catch(t){if(R(t))return this._returnResult({data:null,error:t});throw t}}async _verifyRecoveryCode(e){Et(this.experimental);const t=async()=>{try{return await this._useSession(async i=>{var n;const{data:r,error:a}=i;if(a)return this._returnResult({data:null,error:a});const{data:o,error:c}=await C(this.fetch,"POST",`${this.url}/factors/recovery-codes/verify`,{body:{code:e.code},headers:this.headers,jwt:(n=r?.session)===null||n===void 0?void 0:n.access_token});if(c)return this._returnResult({data:null,error:c});const l=Object.assign({expires_at:mr(o.expires_in)},o);return await this._saveSession(l),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",l),this._returnResult({data:o,error:null})})}catch(i){if(R(i))return this._returnResult({data:null,error:i});throw i}};return this.lock!=null?this._acquireLock(this.lockAcquireTimeout,t):t()}async _regenerateRecoveryCodes(){Et(this.experimental);try{return await this._useSession(async e=>{var t;const{data:i,error:n}=e;if(n)return this._returnResult({data:null,error:n});const{data:r,error:a}=await C(this.fetch,"POST",`${this.url}/factors/recovery-codes/regenerate`,{headers:this.headers,jwt:(t=i?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:r,error:null})})}catch(e){if(R(e))return this._returnResult({data:null,error:e});throw e}}async _unenrollRecoveryCodes(){Et(this.experimental);try{return await this._useSession(async e=>{var t;const{data:i,error:n}=e;if(n)return this._returnResult({data:null,error:n});const{data:r,error:a}=await C(this.fetch,"DELETE",`${this.url}/factors/recovery-codes`,{headers:this.headers,jwt:(t=i?.session)===null||t===void 0?void 0:t.access_token});return a?this._returnResult({data:null,error:a}):this._returnResult({data:r,error:null})})}catch(e){if(R(e))return this._returnResult({data:null,error:e});throw e}}async _getAuthorizationDetails(e){try{return await this._useSession(async t=>{const{data:{session:i},error:n}=t;return n?this._returnResult({data:null,error:n}):i?await C(this.fetch,"GET",`${this.url}/oauth/authorizations/${e}`,{headers:this.headers,jwt:i.access_token,xform:r=>({data:r,error:null})}):this._returnResult({data:null,error:new ie})})}catch(t){if(R(t))return this._returnResult({data:null,error:t});throw t}}async _approveAuthorization(e,t){try{return await this._useSession(async i=>{const{data:{session:n},error:r}=i;if(r)return this._returnResult({data:null,error:r});if(!n)return this._returnResult({data:null,error:new ie});const a=await C(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:n.access_token,body:{action:"approve"},xform:o=>({data:o,error:null})});return a.data&&a.data.redirect_url&&re()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(i){if(R(i))return this._returnResult({data:null,error:i});throw i}}async _denyAuthorization(e,t){try{return await this._useSession(async i=>{const{data:{session:n},error:r}=i;if(r)return this._returnResult({data:null,error:r});if(!n)return this._returnResult({data:null,error:new ie});const a=await C(this.fetch,"POST",`${this.url}/oauth/authorizations/${e}/consent`,{headers:this.headers,jwt:n.access_token,body:{action:"deny"},xform:o=>({data:o,error:null})});return a.data&&a.data.redirect_url&&re()&&!t?.skipBrowserRedirect&&window.location.assign(a.data.redirect_url),a})}catch(i){if(R(i))return this._returnResult({data:null,error:i});throw i}}async _listOAuthGrants(){try{return await this._useSession(async e=>{const{data:{session:t},error:i}=e;return i?this._returnResult({data:null,error:i}):t?await C(this.fetch,"GET",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:t.access_token,xform:n=>({data:n,error:null})}):this._returnResult({data:null,error:new ie})})}catch(e){if(R(e))return this._returnResult({data:null,error:e});throw e}}async _revokeOAuthGrant(e){try{return await this._useSession(async t=>{const{data:{session:i},error:n}=t;return n?this._returnResult({data:null,error:n}):i?(await C(this.fetch,"DELETE",`${this.url}/user/oauth/grants`,{headers:this.headers,jwt:i.access_token,query:{client_id:e.clientId},noResolveJson:!0}),{data:{},error:null}):this._returnResult({data:null,error:new ie})})}catch(t){if(R(t))return this._returnResult({data:null,error:t});throw t}}async fetchJwk(e,t={keys:[]}){let i=t.keys.find(o=>o.kid===e);if(i)return i;const n=Date.now();if(i=this.jwks.keys.find(o=>o.kid===e),i&&this.jwks_cached_at+Uo>n)return i;const{data:r,error:a}=await C(this.fetch,"GET",`${this.url}/.well-known/jwks.json`,{headers:this.headers});if(a)throw a;return!r.keys||r.keys.length===0||(this.jwks=r,this.jwks_cached_at=n,i=r.keys.find(o=>o.kid===e),!i)?null:i}async getClaims(e,t={}){try{let i=e;if(!i){const{data:h,error:f}=await this.getSession();if(f||!h.session)return this._returnResult({data:null,error:f});i=h.session.access_token}const{header:n,payload:r,signature:a,raw:{header:o,payload:c}}=is(i);if(!t?.allowExpired)try{dl(r.exp)}catch(h){throw new gs(h instanceof Error?h.message:"JWT validation failed")}const l=!n.alg||n.alg.startsWith("HS")||!n.kid||!("crypto"in globalThis&&"subtle"in globalThis.crypto)?null:await this.fetchJwk(n.kid,t?.keys?{keys:t.keys}:t?.jwks);if(!l){const{error:h}=await this.getUser(i);if(h)throw h;return{data:{claims:r,header:n,signature:a},error:null}}const d=ul(n.alg),u=await crypto.subtle.importKey("jwk",l,d,!0,["verify"]);if(!await crypto.subtle.verify(d,u,a,Ko(`${o}.${c}`)))throw new gs("Invalid JWT signature");return{data:{claims:r,header:n,signature:a},error:null}}catch(i){if(R(i))return this._returnResult({data:null,error:i});throw i}}async signInWithPasskey(e){var t,i,n,r;try{if(!ys())return this._returnResult({data:null,error:new Ee("Browser does not support WebAuthn",null)});const{data:a,error:o}=await this._startPasskeyAuthentication({options:{captchaToken:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}});if(o||!a)return this._returnResult({data:null,error:o});const c=hn(a.options),l=(n=(i=e?.options)===null||i===void 0?void 0:i.signal)!==null&&n!==void 0?n:ni.createNewAbortSignal(),{data:d,error:u}=await wr({publicKey:c,signal:l,mediation:(r=e?.options)===null||r===void 0?void 0:r.mediation});if(u||!d)return this._returnResult({data:null,error:u??new Ee("WebAuthn ceremony failed",null)});const m=mn(d);return this._verifyPasskeyAuthentication({challengeId:a.challenge_id,credential:m})}catch(a){if(R(a))return this._returnResult({data:null,error:a});throw a}}async registerPasskey(e){var t,i;try{if(!ys())return this._returnResult({data:null,error:new Ee("Browser does not support WebAuthn",null)});const{data:n,error:r}=await this._startPasskeyRegistration();if(r||!n)return this._returnResult({data:null,error:r});const a=un(n.options),o=(i=(t=e?.options)===null||t===void 0?void 0:t.signal)!==null&&i!==void 0?i:ni.createNewAbortSignal(),{data:c,error:l}=await _r({publicKey:a,signal:o});if(l||!c)return this._returnResult({data:null,error:l??new Ee("WebAuthn ceremony failed",null)});const d=pn(c);return this._verifyPasskeyRegistration({challengeId:n.challenge_id,credential:d})}catch(n){if(R(n))return this._returnResult({data:null,error:n});throw n}}async _startPasskeyRegistration(){try{return await this._useSession(async e=>{const{data:{session:t},error:i}=e;if(i)return this._returnResult({data:null,error:i});if(!t)return this._returnResult({data:null,error:new ie});const{data:n,error:r}=await C(this.fetch,"POST",`${this.url}/passkeys/registration/options`,{headers:this.headers,jwt:t.access_token,body:{}});return r?this._returnResult({data:null,error:r}):this._returnResult({data:n,error:null})})}catch(e){if(R(e))return this._returnResult({data:null,error:e});throw e}}async _verifyPasskeyRegistration(e){try{return await this._useSession(async t=>{const{data:{session:i},error:n}=t;if(n)return this._returnResult({data:null,error:n});if(!i)return this._returnResult({data:null,error:new ie});const{data:r,error:a}=await C(this.fetch,"POST",`${this.url}/passkeys/registration/verify`,{headers:this.headers,jwt:i.access_token,body:{challenge_id:e.challengeId,credential:e.credential}});return a?this._returnResult({data:null,error:a}):this._returnResult({data:r,error:null})})}catch(t){if(R(t))return this._returnResult({data:null,error:t});throw t}}async _startPasskeyAuthentication(e){var t;try{const{data:i,error:n}=await C(this.fetch,"POST",`${this.url}/passkeys/authentication/options`,{headers:this.headers,body:{gotrue_meta_security:{captcha_token:(t=e?.options)===null||t===void 0?void 0:t.captchaToken}}});return n?this._returnResult({data:null,error:n}):this._returnResult({data:i,error:null})}catch(i){if(R(i))return this._returnResult({data:null,error:i});throw i}}async _verifyPasskeyAuthentication(e){try{const{data:t,error:i}=await C(this.fetch,"POST",`${this.url}/passkeys/authentication/verify`,{headers:this.headers,body:{challenge_id:e.challengeId,credential:e.credential},xform:ke});return i?this._returnResult({data:null,error:i}):(t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers("SIGNED_IN",t.session)),this._returnResult({data:t,error:null}))}catch(t){if(R(t))return this._returnResult({data:null,error:t});throw t}}async _listPasskeys(){try{return await this._useSession(async e=>{const{data:{session:t},error:i}=e;if(i)return this._returnResult({data:null,error:i});if(!t)return this._returnResult({data:null,error:new ie});const{data:n,error:r}=await C(this.fetch,"GET",`${this.url}/passkeys`,{headers:this.headers,jwt:t.access_token,xform:a=>({data:a,error:null})});return r?this._returnResult({data:null,error:r}):this._returnResult({data:n,error:null})})}catch(e){if(R(e))return this._returnResult({data:null,error:e});throw e}}async _updatePasskey(e){try{return await this._useSession(async t=>{const{data:{session:i},error:n}=t;if(n)return this._returnResult({data:null,error:n});if(!i)return this._returnResult({data:null,error:new ie});const{data:r,error:a}=await C(this.fetch,"PATCH",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:i.access_token,body:{friendly_name:e.friendlyName}});return a?this._returnResult({data:null,error:a}):this._returnResult({data:r,error:null})})}catch(t){if(R(t))return this._returnResult({data:null,error:t});throw t}}async _deletePasskey(e){try{return await this._useSession(async t=>{const{data:{session:i},error:n}=t;if(n)return this._returnResult({data:null,error:n});if(!i)return this._returnResult({data:null,error:new ie});const{error:r}=await C(this.fetch,"DELETE",`${this.url}/passkeys/${e.passkeyId}`,{headers:this.headers,jwt:i.access_token,noResolveJson:!0});return r?this._returnResult({data:null,error:r}):this._returnResult({data:null,error:null})})}catch(t){if(R(t))return this._returnResult({data:null,error:t});throw t}}}Wt.nextInstanceID={};const Pl=Wt,jl="2.120.0";function Ht(s){"@babel/helpers - typeof";return Ht=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Ht(s)}function ql(s,e){if(Ht(s)!="object"||!s)return s;var t=s[Symbol.toPrimitive];if(t!==void 0){var i=t.call(s,e);if(Ht(i)!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(s)}function Nl(s){var e=ql(s,"string");return Ht(e)=="symbol"?e:e+""}function Ml(s,e,t){return(e=Nl(e))in s?Object.defineProperty(s,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):s[e]=t,s}function gn(s,e){var t=Object.keys(s);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(s);e&&(i=i.filter(function(n){return Object.getOwnPropertyDescriptor(s,n).enumerable})),t.push.apply(t,i)}return t}function X(s){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?gn(Object(t),!0).forEach(function(i){Ml(s,i,t[i])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(t)):gn(Object(t)).forEach(function(i){Object.defineProperty(s,i,Object.getOwnPropertyDescriptor(t,i))})}return s}function pt(s){return typeof s=="string"&&s.length>0?s:void 0}function Ul(s){return typeof s.EdgeRuntime=="object"&&s.EdgeRuntime!==null?{platform:"edge-runtime",platformVersion:pt(s.SUPABASE_VERSION)}:typeof s.Netlify<"u"?{platform:"netlify-edge"}:{}}function Dl(s){var e;const t=s==null||(e=s.match(/\bElectron\/([\w.-]+)/))===null||e===void 0?void 0:e[1];return t?{framework:"electron",frameworkVersion:t}:{}}function Bl(s=globalThis){var e,t,i,n,r;const a=pt((e=s.navigator)===null||e===void 0?void 0:e.userAgent);if(a==="Cloudflare-Workers")return{platform:"cloudflare-workers"};if(typeof s.Deno<"u"){var o;return X(X({},Ul(s)),{},{runtime:"deno",runtimeVersion:pt((o=s.Deno.version)===null||o===void 0?void 0:o.deno)})}if(typeof s.Bun<"u")return{runtime:"bun",runtimeVersion:pt(s.Bun.version)};if(typeof s.EdgeRuntime=="string")return{platform:"vercel-edge-runtime"};if(((t=s.navigator)===null||t===void 0?void 0:t.product)==="ReactNative")return{framework:"react-native"};if(typeof s.document<"u"||typeof s.WorkerGlobalScope<"u")return X({platform:"browser"},Dl(a));const c=(i=s.process)===null||i===void 0?void 0:i.versions,l=pt(c?.electron);return X({runtime:"node",runtimeVersion:(n=pt((r=s.process)===null||r===void 0?void 0:r.version))===null||n===void 0?void 0:n.replace(/^v/,"")},l?{framework:"electron",frameworkVersion:l}:{})}function Fl(s){return[["platform",s.platform],["platform-version",s.platformVersion],["runtime",s.runtime],["runtime-version",s.runtimeVersion],["framework",s.framework],["framework-version",s.frameworkVersion]].filter(([,e])=>e).map(([e,t])=>`${e}=${t}`)}const fi="X-Client-Info",Wl={[fi]:[`supabase-js/${jl}`,...Fl(Bl())].join("; ")},Hl={headers:Wl},zl={schema:"public"},Vl={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},Kl={},Gl={enabled:!1,respectSamplingDecision:!0};function Jl(s){if(!s||typeof s!="string")return null;const e=s.split("-");if(e.length!==4)return null;const[t,i,n,r]=e;if(t.length!==2||i.length!==32||n.length!==16||r.length!==2)return null;const a=/^[0-9a-f]+$/i;return!a.test(t)||!a.test(i)||!a.test(n)||!a.test(r)||i==="00000000000000000000000000000000"||n==="0000000000000000"?null:{version:t,traceId:i,parentId:n,traceFlags:r,isSampled:(parseInt(r,16)&1)===1}}function Ql(s,e){if(!s||!e||e.length===0)return!1;let t;if(s instanceof URL)t=s;else try{t=new URL(s)}catch{return!1}for(const i of e)try{if(typeof i=="string"){if(Yl(t.hostname,i))return!0}else if(i instanceof RegExp){if(i.test(t.hostname))return!0}else if(typeof i=="function"&&i(t))return!0}catch{continue}return!1}function Yl(s,e){if(e===s)return!0;if(e.startsWith("*.")){const t=e.slice(2);if(s.endsWith(t)&&(s===t||s.endsWith("."+t)))return!0}return!1}function Xl(s){const e=[];try{const t=new URL(s);e.push(t.hostname)}catch{}return e.push("*.supabase.co","*.supabase.in"),e.push("localhost","127.0.0.1","[::1]"),e}const kr=s=>s?(...e)=>s(...e):(...e)=>fetch(...e),Zl=()=>Headers,$r=s=>s.startsWith("sb_publishable_")||s.startsWith("sb_secret_"),ec="sb_temp_",vn=new Set,tc=s=>{var e,t;if(!s.startsWith("sb_")||$r(s)||s.startsWith(ec))return;const i=(e=(t=s.match(/^sb_[a-zA-Z0-9]+_/))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:"unknown";vn.has(i)||(vn.add(i),console.warn("@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type."))},Us=(s,e,t,i,n,r)=>{const a=kr(i),o=Zl(),c=n?.enabled===!0,l=n?.respectSamplingDecision!==!1,d=c?Xl(e):null,u=!(r?.omitApiKeyAsBearer&&$r(s));return async(m,h)=>{const f=await t();let g=new o(h?.headers);if(g.has("apikey")||g.set("apikey",s),!g.has("Authorization")){const b=f??(u?s:null);b&&g.set("Authorization",`Bearer ${b}`)}if(d){const b=sc(m,d,l);b&&(b.traceparent&&!g.has("traceparent")&&g.set("traceparent",b.traceparent),b.tracestate&&!g.has("tracestate")&&g.set("tracestate",b.tracestate),b.baggage&&!g.has("baggage")&&g.set("baggage",b.baggage))}return a(m,X(X({},h),{},{headers:g}))}};let bn=!1,yn=!1;function sc(s,e,t){const i=Qr();if(!i)return bn||(bn=!0,console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")),null;if(!Ql(typeof s=="string"||s instanceof URL?s:s.url,e))return null;const n=i();if(!n||!n.traceparent){var r;if(!(n==null||(r=n.carrierKeys)===null||r===void 0)&&r.length&&!yn){yn=!0;const a=n.carrierKeys.includes("sentry-trace")?" Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it.":" Configure your tracing SDK to emit W3C trace context on outgoing requests.";console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${n.carrierKeys.join(", ")}] and no W3C traceparent header, so trace headers will not be attached.`+a)}return null}if(t){const a=Jl(n.traceparent);if(a&&!a.isSampled)return{traceparent:n.traceparent}}return n}function _n(s){return typeof s=="boolean"?{enabled:s}:s}function ic(s){return s.endsWith("/")?s:s+"/"}let wn=!1;function nc(s){wn||typeof s!="object"||s===null||!("schema"in s)||s.schema===void 0||(wn=!0,console.warn(`@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`))}const Ds=s=>s.toLowerCase()===fi.toLowerCase(),rc=new Set(["platform","platform-version","platform-architecture","runtime","runtime-version","framework","framework-version","features"]);function ac(s){return s.replace(/[^\x20-\x7e]|[;%]/gu,e=>Array.from(new TextEncoder().encode(e),t=>"%"+t.toString(16).toUpperCase().padStart(2,"0")).join(""))}function oc(s){const e=new Set;for(const t of s.split(";").slice(1)){const i=t.split("=")[0].trim().toLowerCase();i&&e.add(i)}return e}function lc(s,e,t){var i,n;const r=Object.entries(t);if(r.length===0)return s;const a=Object.keys(e??{}).reverse().find(Ds),o=Object.keys(s).reverse().find(Ds);let c=String((i=(n=a!==void 0?e?.[a]:void 0)!==null&&n!==void 0?n:o!==void 0?s[o]:void 0)!==null&&i!==void 0?i:"");const l=oc(c);for(const[u,m]of r){if(!/^[A-Za-z0-9_-]+$/.test(u))throw new Error(`Invalid global.clientInfo key "${u}": expected only letters, numbers, underscores or hyphens.`);if(rc.has(u.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${u}": this parameter is reserved by the SDK.`);if(l.has(u.toLowerCase()))throw new Error(`Invalid global.clientInfo key "${u}": the X-Client-Info header already has this parameter.`);if(typeof m!="string"||m.trim()==="")throw new Error(`Invalid global.clientInfo value for "${u}": must be a non-empty string.`);l.add(u.toLowerCase()),c+=`; ${u}=${ac(m.trim())}`}const d={};for(const[u,m]of Object.entries(s))Ds(u)||(d[u]=m);return d[fi]=c,d}function cc(s,e){var t,i,n,r,a,o,c;const{db:l,auth:d,realtime:u,global:m}=s,{db:h,auth:f,realtime:g,global:b}=e,y=_n(s.tracePropagation),_=_n(e.tracePropagation),w={db:X(X({},h),l),auth:X(X({},f),d),realtime:X(X({},g),u),storage:{},global:X(X(X({},b),m),{},{headers:lc(X(X({},(t=b?.headers)!==null&&t!==void 0?t:{}),(i=m?.headers)!==null&&i!==void 0?i:{}),m?.headers,(n=m?.clientInfo)!==null&&n!==void 0?n:{})}),tracePropagation:{enabled:(r=(a=y?.enabled)!==null&&a!==void 0?a:_?.enabled)!==null&&r!==void 0?r:!1,respectSamplingDecision:(o=(c=y?.respectSamplingDecision)!==null&&c!==void 0?c:_?.respectSamplingDecision)!==null&&o!==void 0?o:!0},accessToken:async()=>""};return s.accessToken?w.accessToken=s.accessToken:delete w.accessToken,w}function dc(s){const e=s?.trim();if(!e)throw new Error("supabaseUrl is required.");if(!e.match(/^https?:\/\//i))throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");try{return new URL(ic(e))}catch{throw Error("Invalid supabaseUrl: Provided URL is malformed.")}}var uc=class extends Pl{constructor(s){super(s)}},hc=class{constructor(s,e,t){var i,n;this.supabaseUrl=s,this.supabaseKey=e;const r=dc(s);if(!e)throw new Error("supabaseKey is required.");tc(e),nc(t),this.realtimeUrl=new URL("realtime/v1",r),this.realtimeUrl.protocol=this.realtimeUrl.protocol.replace("http","ws"),this.authUrl=new URL("auth/v1",r),this.storageUrl=new URL("storage/v1",r),this.functionsUrl=new URL("functions/v1",r);const a=`sb-${r.hostname.split(".")[0]}-auth-token`,o={db:zl,realtime:Kl,auth:X(X({},Vl),{},{storageKey:a}),global:Hl,tracePropagation:Gl},c=cc(t??{},o);if(this.settings=c,this.storageKey=(i=c.auth.storageKey)!==null&&i!==void 0?i:"",this.headers=(n=c.global.headers)!==null&&n!==void 0?n:{},c.accessToken)this.accessToken=c.accessToken,this.auth=new Proxy({},{get:(d,u)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(u)} is not possible`)}});else{var l;this.auth=this._initSupabaseAuthClient((l=c.auth)!==null&&l!==void 0?l:{},this.headers,c.global.fetch)}this.fetch=Us(e,s,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation),this.functionsFetch=Us(e,s,this._getSessionToken.bind(this),c.global.fetch,c.tracePropagation,{omitApiKeyAsBearer:!0}),this.realtime=this._initRealtimeClient(X({headers:this.headers,accessToken:this._getAccessToken.bind(this),fetch:this.fetch},c.realtime)),this.accessToken&&Promise.resolve(this.accessToken()).then(d=>this.realtime.setAuth(d)).catch(d=>console.warn("Failed to set initial Realtime auth token:",d)),this.rest=new ua(new URL("rest/v1",r).href,{headers:this.headers,schema:c.db.schema,fetch:kr(c.global.fetch),wrapFetch:d=>Us(e,s,this._getSessionToken.bind(this),d,c.tracePropagation),timeout:c.db.timeout,urlLengthLimit:c.db.urlLengthLimit,retry:c.db.retry}),this.storage=new Co(this.storageUrl.href,this.headers,this.fetch,t?.storage),c.accessToken||this._listenForAuthEvents()}get functions(){return new ea(this.functionsUrl.href,{headers:this.headers,customFetch:this.functionsFetch})}from(s,e){return this.rest.from(s,e)}schema(s){return this.rest.schema(s)}getOpenApiSpec(){return this.rest.getOpenApiSpec()}rpc(s,e={},t={head:!1,get:!1,count:void 0}){return this.rest.rpc(s,e,t)}channel(s,e={config:{}}){return this.realtime.channel(s,e)}getChannels(){return this.realtime.getChannels()}removeChannel(s){return this.realtime.removeChannel(s)}removeAllChannels(){return this.realtime.removeAllChannels()}async _getSessionToken(){var s=this,e,t;if(s.accessToken)return await s.accessToken();const{data:i}=await s.auth.getSession();return(e=(t=i.session)===null||t===void 0?void 0:t.access_token)!==null&&e!==void 0?e:null}async _getAccessToken(){var s=this,e;return(e=await s._getSessionToken())!==null&&e!==void 0?e:s.supabaseKey}_initSupabaseAuthClient({autoRefreshToken:s,persistSession:e,detectSessionInUrl:t,storage:i,userStorage:n,storageKey:r,flowType:a,lock:o,debug:c,throwOnError:l,experimental:d,lockAcquireTimeout:u,skipAutoInitialize:m},h,f){const g={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new uc({url:this.authUrl.href,headers:X(X({},g),h),storageKey:r,autoRefreshToken:s,persistSession:e,detectSessionInUrl:t,storage:i,userStorage:n,flowType:a,lock:o,debug:c,throwOnError:l,experimental:d,fetch:f,lockAcquireTimeout:u,skipAutoInitialize:m,hasCustomAuthorizationHeader:Object.keys(this.headers).some(b=>b.toLowerCase()==="authorization")})}_initRealtimeClient(s){return new eo(this.realtimeUrl.href,X(X({},s),{},{params:X(X({},{apikey:this.supabaseKey}),s?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((s,e)=>{this._handleTokenChanged(s,"CLIENT",e?.access_token)})}_handleTokenChanged(s,e,t){(s==="TOKEN_REFRESHED"||s==="SIGNED_IN"||s==="INITIAL_SESSION")&&this.changedAccessToken!==t?(this.changedAccessToken=t,this.realtime.setAuth(t)):s==="SIGNED_OUT"&&(this.realtime.setAuth(),e=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}};const pc=(s,e,t)=>new hc(s,e,t);function mc(){if(typeof window<"u"||globalThis.Deno!==void 0)return!1;const s=globalThis.process;if(!s)return!1;const e=s.version;if(e==null)return!1;const t=e.match(/^v(\d+)\./);return t?parseInt(t[1],10)<=20:!1}mc()&&console.warn("⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715");const fc="https://wrfqqbksykeqsmexlreu.supabase.co",gc="sb_publishable_Qdvvyhek-iHoazDX_Li70w_KSagT6gN",k=pc(fc,gc,{auth:{flowType:"pkce",persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0}}),vc="arabic_room_cache_v1",kt="lessons";function Sr(){return new Promise((s,e)=>{const t=indexedDB.open(vc,1);t.onupgradeneeded=()=>{const i=t.result;i.objectStoreNames.contains(kt)||i.createObjectStore(kt,{keyPath:"key"})},t.onsuccess=()=>s(t.result),t.onerror=()=>e(t.error)})}async function bc(s,e,t="ru"){try{const i=await Sr();return await new Promise(n=>{const a=i.transaction(kt,"readonly").objectStore(kt).get(`lesson:${s}:${t}`);a.onsuccess=()=>{const o=a.result;n(o&&o.version===e?o.bundle:null)},a.onerror=()=>n(null)})}catch{return null}}async function yc(s,e="ru"){try{const t=await Sr();await new Promise(i=>{const n=t.transaction(kt,"readwrite"),r={key:`lesson:${s.lesson.id}:${e}`,version:s.lesson.content_version,savedAt:Date.now(),bundle:s};n.objectStore(kt).put(r),n.oncomplete=()=>i(),n.onerror=()=>i()})}catch{}}const xr="arabic_room_lesson_progress_v1";function Es(){try{const s=localStorage.getItem(xr);return s?JSON.parse(s):{}}catch{return{}}}function Er(s){const e=new Map;for(const t of s)t.text&&e.set(`${t.entity_type}:${t.entity_id}:${t.field}`,t.text);return(t,i,n="text")=>e.get(`${t}:${String(i)}:${n}`)??null}async function gi(s="ru"){const[e,t,i,n,r,a,o]=await Promise.all([k.from("levels").select("*").order("sort").order("number"),k.from("modules").select("*").order("sort").order("number"),k.from("chapters").select("*").order("sort").order("number"),k.from("lessons").select("*").order("sort").order("number"),k.from("characters").select("*").order("id"),k.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),s!=="ru"?k.from("translations").select("entity_type, entity_id, field, text").eq("lang",s).eq("status","published").in("entity_type",["level","module","chapter","lesson"]):Promise.resolve({data:null})]);if(e.error)throw e.error;let c=(e.data??[]).filter(y=>y.status==="published");const l=new Set(c.map(y=>y.id));let d=(t.data??[]).filter(y=>y.status==="published"&&l.has(y.level_id));const u=new Set(d.map(y=>y.id));let m=(i.data??[]).filter(y=>y.status==="published"&&u.has(y.module_id));const h=new Set(m.map(y=>y.id));let f=(n.data??[]).filter(y=>y.status==="published"&&h.has(y.chapter_id));if(s!=="ru"&&o.data?.length){const y=Er(o.data);c=c.map(_=>({..._,title:y("level",_.id,"title")??y("level",_.id,"text")??_.title,description:y("level",_.id,"description")??_.description})),d=d.map(_=>({..._,title:y("module",_.id,"title")??y("module",_.id,"text")??_.title,description:y("module",_.id,"description")??_.description})),m=m.map(_=>({..._,title:y("chapter",_.id,"title")??y("chapter",_.id,"text")??_.title,theme:y("chapter",_.id,"theme")??_.theme})),f=f.map(_=>({..._,title:y("lesson",_.id,"title")??y("lesson",_.id,"text")??_.title,summary:y("lesson",_.id,"summary")??_.summary}))}const g=new Set(f.map(y=>y.id)),b=(a.data??[]).filter(y=>g.has(y.lesson_id));return{levels:c,modules:d,chapters:m,lessons:f,characters:r.data??[],lessonWordLinks:b}}async function vi(s,e=!1,t="ru"){if(!e){const $=await bc(s.id,s.content_version,t);if($)return $}const[i,n,r,a,o,c]=await Promise.all([k.from("lesson_sections").select("*").eq("lesson_id",s.id).order("sort"),k.from("dialog_lines").select("*").eq("lesson_id",s.id).order("sort"),k.from("lesson_words").select("is_new, context_note, sort, words(*)").eq("lesson_id",s.id).order("sort"),k.from("grammar_blocks").select("*").eq("lesson_id",s.id).order("sort"),k.from("exercises").select("*").eq("lesson_id",s.id).order("sort"),k.from("content_source_links").select("source_id, islamic_sources(*)").eq("lesson_id",s.id)]),l=r.data??[],d=l.map($=>$.words?.id).filter($=>typeof $=="number");let u=new Map;if(d.length>0){const $=await k.from("word_examples").select("*").in("word_id",d).order("sort");for(const E of $.data??[]){const j=u.get(E.word_id)??[];j.push(E),u.set(E.word_id,j)}}const m=l.filter($=>$.words!==null).map($=>({...$.words,is_new:$.is_new,context_note:$.context_note,examples:u.get($.words.id)??[]})),h=c.data??[],f=new Map;for(const $ of h)$.islamic_sources&&f.set($.islamic_sources.id,$.islamic_sources);let g=i.data??[],b=n.data??[],y=a.data??[],_=o.data??[],w=[...f.values()],S=m;if(t!=="ru"){const $=new Set;g.forEach(T=>$.add(String(T.id))),b.forEach(T=>$.add(String(T.id))),S.forEach(T=>{$.add(String(T.id)),T.examples.forEach(A=>$.add(String(A.id)))}),y.forEach(T=>$.add(String(T.id))),_.forEach(T=>$.add(String(T.id))),w.forEach(T=>$.add(String(T.id)));const E=[...$],{data:j}=E.length>0?await k.from("translations").select("entity_type, entity_id, field, text").eq("lang",t).eq("status","published").in("entity_id",E).in("entity_type",["section","dialog_line","word","word_example","grammar_block","exercise","islamic_source"]):{data:null};if(j?.length){const T=Er(j);g=g.map(A=>({...A,title:T("section",A.id,"title")??T("section",A.id,"text")??A.title})),b=b.map(A=>({...A,ru:T("dialog_line",A.id,"text")??T("dialog_line",A.id,"ru")??A.ru})),S=S.map(A=>({...A,ru:T("word",A.id,"text")??T("word",A.id,"ru")??A.ru,grammar_notes:T("word",A.id,"grammar_notes")??A.grammar_notes,examples:A.examples.map(B=>({...B,ru:T("word_example",B.id,"text")??T("word_example",B.id,"ru")??B.ru}))})),y=y.map(A=>({...A,title:T("grammar_block",A.id,"title")??A.title,explanation_md:T("grammar_block",A.id,"text")??T("grammar_block",A.id,"explanation_md")??A.explanation_md})),_=_.map(A=>({...A,prompt_ru:T("exercise",A.id,"prompt_ru")??T("exercise",A.id,"text")??A.prompt_ru,explanation:T("exercise",A.id,"explanation")??A.explanation})),w=w.map(A=>({...A,title:T("islamic_source",A.id,"title")??A.title,ru_translation:T("islamic_source",A.id,"text")??T("islamic_source",A.id,"ru_translation")??A.ru_translation}))}}const x={lesson:s,sections:g,lines:b,words:S,grammar:y,exercises:_,sources:w};return await yc(x,t),x}async function _c(s,e,t,i){const n=Es(),r=n[e],a={best_score:Math.max(r?.best_score??0,t),golden:!!(r?.golden||t>=90),attempts:(r?.attempts??0)+1,updated_at:new Date().toISOString()};n[e]=a;try{localStorage.setItem(xr,JSON.stringify(n))}catch{}return s&&await k.from("lesson_progress").upsert({student_id:s,lesson_id:e,progress_pct:a.golden?100:Math.max(60,a.best_score),best_score:a.best_score,golden:a.golden,attempts:a.attempts,last_mistakes:i,completed_at:a.best_score>=75?new Date().toISOString():null,updated_at:new Date().toISOString()}),a}class wc{current=null;stopTimer=null;sequenceToken=0;studioRate=1;fallbackTtsRate=.9;stop(){this.sequenceToken++,this.stopTimer!==null&&(window.clearTimeout(this.stopTimer),this.stopTimer=null),this.current&&(this.current.pause(),this.current=null),"speechSynthesis"in window&&window.speechSynthesis.cancel()}async speakArabic(e,t="m",i,n=!0){this.stop();const r=this.sequenceToken;return this.playSingleInternal(e,t,i,r,n)}playSingleInternal(e,t,i,n,r=!0){return n!==this.sequenceToken?Promise.resolve():i?new Promise(a=>{const o=new Audio(i);o.playbackRate=this.studioRate,this.current=o,o.onended=()=>a(),o.onerror=()=>{r?this.speakWithBrowserTts(e,t).then(a):a()},o.play().catch(()=>{r?this.speakWithBrowserTts(e,t).then(a):a()})}):r?this.speakWithBrowserTts(e,t):Promise.resolve()}speakWithBrowserTts(e,t){return!("speechSynthesis"in window)||!e.trim()?Promise.resolve():new Promise(i=>{window.speechSynthesis.cancel();const n=e.replace(/___/g," ").trim(),r=new SpeechSynthesisUtterance(n);r.lang="ar-SA",r.rate=this.fallbackTtsRate,r.pitch=t==="f"?1.08:.98;const o=window.speechSynthesis.getVoices().filter(c=>c.lang.toLowerCase().startsWith("ar"));o.length>0&&(r.voice=o[0]),r.onend=()=>i(),r.onerror=()=>i(),window.speechSynthesis.speak(r)})}async playDialogSequence(e,t){this.stop();const i=this.sequenceToken;for(const n of e){if(i!==this.sequenceToken||(t(n.id),await this.playSingleInternal(n.ar_vocalized,n.voice,n.audio_url,i,!0),i!==this.sequenceToken))break;await new Promise(r=>window.setTimeout(r,300))}i===this.sequenceToken&&t(null)}}const z=new wc,st=[{code:"ru",label:"Русский",native:"Русский"},{code:"uz",label:"Узбекский (лат.)",native:"Oʻzbek"},{code:"uz-Cyrl",label:"Узбекский (кир.)",native:"Ўзбек"},{code:"tt",label:"Татарский",native:"Татарча"},{code:"tg",label:"Таджикский",native:"Тоҷикӣ"}],kn={ru:{nav_home:"Главная",nav_study:"Обучение",nav_study_mobile:"Учёба",nav_practice:"Практика",nav_exams:"Экзамены",nav_exams_mobile:"Экзамен",nav_profile:"Профиль",nav_program:"Программа и уроки",nav_words:"Слова и норма дня",nav_skills:"5 Навыков",nav_live_teacher:"Видеокласс",nav_live_student:"Эфир",nav_cabinet:"Личный кабинет",nav_teacher:"Преподаватель",nav_admin:"Администрирование",sign_in:"Войти",settings:"Настройки",auth_subtitle:"Системный путь к пониманию арабского языка — от первых диалогов до первоисточников",auth_pill_1:"Уровни и живые диалоги",auth_pill_2:"Студийная озвучка и Коран",auth_pill_3:"Словарь, 5 навыков и экзамены",auth_choose_lang:"Язык обучения",auth_title_signin:"Вход в личный кабинет",auth_title_signup:"Регистрация",auth_title_forgot:"Восстановление пароля",auth_desc_signin:"Войдите, чтобы открыть учебную программу, личный словарь, практику и экзамены.",auth_desc_forgot:"Укажите электронную почту вашего аккаунта — мы отправим ссылку для установки нового пароля.",auth_btn_google:"Продолжить через Google",auth_or_email:"или по почте",auth_label_name:"Имя и фамилия",auth_label_email:"Электронная почта",auth_label_pass:"Пароль",auth_btn_signin:"Войти",auth_btn_signup:"Зарегистрироваться",auth_btn_forgot:"Отправить ссылку для сброса пароля",auth_toggle_signup:"Создать аккаунт",auth_toggle_signin:"Уже есть аккаунт",auth_back_signin:"← Ко входу",auth_forgot_link:"Забыли пароль?",auth_privacy:"Политика конфиденциальности",ob_title:"Как вы планируете обучаться?",ob_subtitle:"Выберите удобный формат — так мы сразу настроим ваш личный кабинет.",ob_solo_title:"Учиться самостоятельно",ob_solo_desc:"Свободный ритм, личная ежедневная норма слов, поэтапное открытие уроков, 5 навыков и экзамены.",ob_solo_cta:"Начать самостоятельно",ob_group_title:"У меня есть код от преподавателя",ob_group_desc:"Присоединитесь к учебной группе: домашние задания, проверка от устаза, уведомления и живой «Эфир».",ob_code_placeholder:"Код группы (например: A1B2C3)",ob_code_submit:"Присоединиться к группе",ob_footer_note:"Формат всегда можно изменить позже в разделе «Профиль».",ob_invite_detected:"Обнаружен код приглашения от преподавателя — просто нажмите кнопку ниже!"},uz:{nav_home:"Asosiy",nav_study:"Taʼlim",nav_study_mobile:"Taʼlim",nav_practice:"Mashq",nav_exams:"Imtihonlar",nav_exams_mobile:"Imtihon",nav_profile:"Profil",nav_program:"Dastur va darslar",nav_words:"Soʻzlar va kunlik meʼyor",nav_skills:"5 Koʻnikma",nav_live_teacher:"Videosinf",nav_live_student:"Efir",nav_cabinet:"Shaxsiy kabinet",nav_teacher:"Ustoz",nav_admin:"Boshqaruv",sign_in:"Kirish",settings:"Sozlamalar",auth_subtitle:"Arab tilini tizimli oʻrganish yoʻli — ilk suhbatlardan asl manbalargacha",auth_pill_1:"Darajalar va jonli dialoglar",auth_pill_2:"Studiyaviy ovoz va Qurʼon",auth_pill_3:"Lugʻat, 5 koʻnikma va imtihonlar",auth_choose_lang:"Taʼlim tili",auth_title_signin:"Shaxsiy kabinetga kirish",auth_title_signup:"Roʻyxatdan oʻtish",auth_title_forgot:"Parolni tiklash",auth_desc_signin:"Oʻquv dasturi, shaxsiy lugʻat, mashqlar va imtihonlarni ochish uchun tizimga kiring.",auth_desc_forgot:"Akkauntingiz elektron pochtasini kiriting — yangi parol oʻrnatish havolasini yuboramiz.",auth_btn_google:"Google orqali davom etish",auth_or_email:"yoki pochta orqali",auth_label_name:"Ism va familiya",auth_label_email:"Elektron pochta",auth_label_pass:"Parol",auth_btn_signin:"Kirish",auth_btn_signup:"Roʻyxatdan oʻtish",auth_btn_forgot:"Parolni tiklash havolasini yuborish",auth_toggle_signup:"Akkaunt yaratish",auth_toggle_signin:"Akkauntim bor",auth_back_signin:"← Kirishga qaytish",auth_forgot_link:"Parolni unutdingizmi?",auth_privacy:"Maxfiylik siyosati",ob_title:"Qanday tarzda taʼlim olmoqchisiz?",ob_subtitle:"Qulay formatni tanlang — shaxsiy kabinetingizni shunga moslab beramiz.",ob_solo_title:"Mustaqil oʻrganish",ob_solo_desc:"Erkin jadval, kunlik soʻz meʼyori, darslarni bosqichma-bosqich ochish, 5 koʻnikma va imtihonlar.",ob_solo_cta:"Mustaqil boshlash",ob_group_title:"Ustozdan guruh kodim bor",ob_group_desc:"Oʻquv guruhiga qoʻshiling: uy vazifalari, ustoz tekshiruvi, bildirishnomalar va jonli «Efir».",ob_code_placeholder:"Guruh kodi (masalan: A1B2C3)",ob_code_submit:"Guruhga qoʻshilish",ob_footer_note:"Formatni istalgan vaqtda «Profil» boʻlimida oʻzgartirishingiz mumkin.",ob_invite_detected:"Ustozning taklif kodi topildi — quyidagi tugmani bosing!"},"uz-Cyrl":{nav_home:"Асосий",nav_study:"Таълим",nav_study_mobile:"Таълим",nav_practice:"Машқ",nav_exams:"Имтиҳонлар",nav_exams_mobile:"Имтиҳон",nav_profile:"Профил",nav_program:"Дастур ва дарслар",nav_words:"Сўзлар ва кунлик меъёр",nav_skills:"5 Кўникма",nav_live_teacher:"Видеосинф",nav_live_student:"Эфир",nav_cabinet:"Шахсий кабинет",nav_teacher:"Устоз",nav_admin:"Бошқарув",sign_in:"Кириш",settings:"Созламалар",auth_subtitle:"Араб тилини тизимли ўрганиш йўли — илк суҳбатлардан асл манбаларгача",auth_pill_1:"Даражалар ва жонли диалоглар",auth_pill_2:"Студиявий овоз ва Қуръон",auth_pill_3:"Луғат, 5 кўникма ва имтиҳонлар",auth_choose_lang:"Таълим тили",auth_title_signin:"Шахсий кабинетга кириш",auth_title_signup:"Рўйхатдан ўтиш",auth_title_forgot:"Паролни тиклаш",auth_desc_signin:"Ўқув дастури, шахсий луғат, машқлар ва имтиҳонларни очиш учун тизимга киринг.",auth_desc_forgot:"Аккаунтингиз электрон почтасини киритинг — янги парол ўрнатиш ҳаволасини юборамиз.",auth_btn_google:"Google орқали давом этиш",auth_or_email:"ёки почта орқали",auth_label_name:"Исм ва фамилия",auth_label_email:"Электрон почта",auth_label_pass:"Парол",auth_btn_signin:"Кириш",auth_btn_signup:"Рўйхатдан ўтиш",auth_btn_forgot:"Паролни тиклаш ҳаволасини юбориш",auth_toggle_signup:"Аккаунт яратиш",auth_toggle_signin:"Аккаунтим бор",auth_back_signin:"← Киришга қайтиш",auth_forgot_link:"Паролни унутдингизми?",auth_privacy:"Махфийлик сиёсати",ob_title:"Қандай тарзда таълим олмоқчисиз?",ob_subtitle:"Қулай форматни танланг — шахсий кабинетингизни шунга мослаб берамиз.",ob_solo_title:"Мустақил ўрганиш",ob_solo_desc:"Эркин жадвал, кунлик сўз меъёри, дарсларни босқичма-босқич очиш, 5 кўникма ва имтиҳонлар.",ob_solo_cta:"Мустақил бошлаш",ob_group_title:"Устоздан гуруҳ кодим бор",ob_group_desc:"Ўқув гуруҳига қўшилинг: уй вазифалари, устоз текшируви, билдиришномалар ва жонли «Эфир».",ob_code_placeholder:"Гуруҳ коди (масалан: A1B2C3)",ob_code_submit:"Гуруҳга қўшилиш",ob_footer_note:"Форматни исталган вақтда «Профил» бўлимида ўзгартиришингиз мумкин.",ob_invite_detected:"Устознинг таклиф коди топилди — қуйидаги тугмани босинг!"},tt:{nav_home:"Баш бит",nav_study:"Уку",nav_study_mobile:"Уку",nav_practice:"Күнекмә",nav_exams:"Имтиханнар",nav_exams_mobile:"Имтихан",nav_profile:"Профиль",nav_program:"Программа һәм дәресләр",nav_words:"Сүзләр һәм көнлек норма",nav_skills:"5 Күнекмә",nav_live_teacher:"Видеосыйныф",nav_live_student:"Эфир",nav_cabinet:"Шәхси кабинет",nav_teacher:"Укытучы",nav_admin:"Идарә",sign_in:"Керү",settings:"Көйләүләр",auth_subtitle:"Гарәп телен эзлекле өйрәнү юлы — беренче диалоглардан алып беренчел чыганакларга кадәр",auth_pill_1:"Дәрәҗәләр һәм җанлы диалоглар",auth_pill_2:"Студия тавышы һәм Коръән",auth_pill_3:"Сүзлек, 5 күнекмә һәм имтиханнар",auth_choose_lang:"Уку теле",auth_title_signin:"Шәхси кабинетка керү",auth_title_signup:"Теркәлү",auth_title_forgot:"Серсүзне торгызу",auth_desc_signin:"Уку программасын, шәхси сүзлекне, күнекмәләрне һәм имтиханнарны ачу өчен керегез.",auth_desc_forgot:"Электрон почтагызны языгыз — яңа серсүз кую өчен сылтама җибәрербез.",auth_btn_google:"Google аша дәвам итү",auth_or_email:"яки почта аша",auth_label_name:"Исем һәм фамилия",auth_label_email:"Электрон почта",auth_label_pass:"Серсүз",auth_btn_signin:"Керү",auth_btn_signup:"Теркәлү",auth_btn_forgot:"Серсүзне яңарту сылтамасын җибәрү",auth_toggle_signup:"Аккаунт ачу",auth_toggle_signin:"Аккаунтым бар",auth_back_signin:"← Керүгә кайту",auth_forgot_link:"Серсүзне оныттыгызмы?",auth_privacy:"Хосусыйлык сәясәте",ob_title:"Ничек укырга җыенасыз?",ob_subtitle:"Уңайлы форматны сайлагыз — шәхси кабинетыгызны шундук көйләрбез.",ob_solo_title:"Мөстәкыйль уку",ob_solo_desc:"Ирекле график, көнлек сүз нормасы, дәресләрне эзлекле ачу, 5 күнекмә һәм имтиханнар.",ob_solo_cta:"Мөстәкыйль башлау",ob_group_title:"Укытучыдан төркем кодым бар",ob_group_desc:"Уку төркеменә кушылыгыз: өй эшләре, остаз тикшерүе, хәбәрләр һәм җанлы «Эфир».",ob_code_placeholder:"Төркем коды (мәсәлән: A1B2C3)",ob_code_submit:"Төркемгә кушылу",ob_footer_note:"Форматны теләсә кайсы вакытта «Профиль» бүлегендә үзгәртеп була.",ob_invite_detected:"Укытучыдан чакыру коды табылды — түбәндәге төймәгә басыгыз!"},tg:{nav_home:"Асосӣ",nav_study:"Омӯзиш",nav_study_mobile:"Омӯзиш",nav_practice:"Машқ",nav_exams:"Имтиҳонҳо",nav_exams_mobile:"Имтиҳон",nav_profile:"Профил",nav_program:"Барнома ва дарсҳо",nav_words:"Калимаҳо ва меъёри рӯз",nav_skills:"5 Малака",nav_live_teacher:"Видеосинф",nav_live_student:"Эфир",nav_cabinet:"Утоқи шахсӣ",nav_teacher:"Омӯзгор",nav_admin:"Идоракунӣ",sign_in:"Воридшавӣ",settings:"Танзимот",auth_subtitle:"Роҳи низомманди омӯзиши забони арабӣ — аз нахустин муколамаҳо то сарчашмаҳои аслӣ",auth_pill_1:"Сатҳҳо ва муколамаҳои зинда",auth_pill_2:"Садогузории студиявӣ ва Қуръон",auth_pill_3:"Луғат, 5 малака ва имтиҳонҳо",auth_choose_lang:"Забони омӯзиш",auth_title_signin:"Воридшавӣ ба утоқи шахсӣ",auth_title_signup:"Сабти ном",auth_title_forgot:"Барқароркунии рамз",auth_desc_signin:"Барои кушодани барномаи таълимӣ, луғати шахсӣ, машқҳо ва имтиҳонҳо ворид шавед.",auth_desc_forgot:"Почтаи электронии худро ворид кунед — мо пайванди ивази рамзро мефиристем.",auth_btn_google:"Идома додан бо Google",auth_or_email:"ё тавассути почта",auth_label_name:"Ном ва насаб",auth_label_email:"Почтаи электронӣ",auth_label_pass:"Рамзи убур",auth_btn_signin:"Ворид шудан",auth_btn_signup:"Сабти ном кардан",auth_btn_forgot:"Фиристодани пайванди барқароркунӣ",auth_toggle_signup:"Сохтани аккаунт",auth_toggle_signin:"Аллакай аккаунт дорам",auth_back_signin:"← Бозгашт ба воридшавӣ",auth_forgot_link:"Рамзро фаромӯш кардед?",auth_privacy:"Сиёсати махфият",ob_title:"Чӣ гуна омӯхтан мехоҳед?",ob_subtitle:"Формати мувофиқро интихоб кунед — мо утоқи шахсии шуморо мувофиқан танзим мекунем.",ob_solo_title:"Омӯзиши мустақилона",ob_solo_desc:"Ҷадвали озод, меъёри рӯзонаи калимаҳо, кушодани марҳилавии дарсҳо, 5 малака ва имтиҳонҳо.",ob_solo_cta:"Мустақилона оғоз кардан",ob_group_title:"Аз устоз рамзи гурӯҳ дорам",ob_group_desc:"Ба гурӯҳи таълимӣ пайваст шавед: вазифаҳои хонагӣ, санҷиши устоз, огоҳиномаҳо ва «Эфир»-и зинда.",ob_code_placeholder:"Рамзи гурӯҳ (масалан: A1B2C3)",ob_code_submit:"Пайваст шудан ба гурӯҳ",ob_footer_note:"Форматро ҳар вақт дар бахши «Профил» иваз кардан мумкин аст.",ob_invite_detected:"Рамзи даъвати устоз ёфт шуд — тугмаи зерро пахш кунед!"}};function N(s,e){const t=st.some(i=>i.code===s)?s:"ru";return kn[t][e]||kn.ru[e]}const kc=/[\u064B-\u065F\u0670\u0640]/g,$c=/([\u064B-\u065F\u0670])(?=[^\s.,!?:;،؛؟«»"()[\]…–—-])/g;function Tr(s){return(s||"").replace(kc,"")}function Q(s,e="full"){return s?e==="plain"?Tr(s):e==="endings"?s.replace($c,""):s:""}function ct(s){return Tr(s).replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[.,!?:;،؛؟«»"()[\]…–—-]/g," ").replace(/\s+/g," ").trim()}function Ar(s){return String(s).replace(/\d/g,e=>"٠١٢٣٤٥٦٧٨٩"[Number(e)]||e)}function p(s){return String(s??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]||e)}function Sc(s){return p(s).replace(/\\n/g,`
`).split(/\n{2,}/).map(e=>`<p>${e.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br/>")}</p>`).join("")}function bi(s){return s?{noun:"сущ.",verb:"глагол",adj:"прил.",pronoun:"мест.",preposition:"предлог",particle:"частица",numeral:"числ.",phrase:"выражение",letter:"буква"}[s]||s:""}const $n='<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',Sn='<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',ee='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';class Lr{mediaRecorder=null;stream=null;chunks=[];get isRecording(){return this.mediaRecorder!==null&&this.mediaRecorder.state==="recording"}async start(){if(this.isRecording)return;this.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),this.chunks=[];const e=new MediaRecorder(this.stream);e.ondataavailable=t=>{t.data&&t.data.size>0&&this.chunks.push(t.data)},this.mediaRecorder=e,e.start()}stop(){return new Promise((e,t)=>{const i=this.mediaRecorder;if(!i){t(new Error("Запись не была запущена"));return}i.onstop=async()=>{const n=i.mimeType||"audio/webm";this.cleanupStream(),this.mediaRecorder=null;try{const r=new Blob(this.chunks,{type:n}),a=await xc(r,24e3),o=URL.createObjectURL(a.blob);e({blob:a.blob,url:o,durationSec:a.durationSec})}catch(r){t(r)}},i.stop()})}cancel(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&(this.mediaRecorder.onstop=null,this.mediaRecorder.stop()),this.mediaRecorder=null,this.cleanupStream()}cleanupStream(){this.stream&&(this.stream.getTracks().forEach(e=>e.stop()),this.stream=null)}}async function xc(s,e){const t=await s.arrayBuffer(),i=window.AudioContext||window.webkitAudioContext,n=new i;try{const r=await n.decodeAudioData(t.slice(0)),a=r.getChannelData(0),o=r.numberOfChannels>1?r.getChannelData(1):null,c=new Float32Array(r.length);for(let S=0;S<r.length;S++)c[S]=o?(a[S]+o[S])*.5:a[S];const l=r.sampleRate/e,d=Math.max(1,Math.round(c.length/l)),u=new Float32Array(d);for(let S=0;S<d;S++){const x=Math.min(c.length-1,Math.floor(S*l));u[S]=c[x]}const m=.012,h=Math.round(e*.08);let f=0,g=u.length-1;for(;f<g&&Math.abs(u[f])<m;)f++;for(;g>f&&Math.abs(u[g])<m;)g--;f=Math.max(0,f-h),g=Math.min(u.length-1,g+h);const b=g>f+400?u.subarray(f,g+1):u;let y=0;for(let S=0;S<b.length;S++){const x=Math.abs(b[S]);x>y&&(y=x)}const _=y>.02?Math.min(3.2,.89/y):1,w=Ec(b,e,_);return{blob:new Blob([w],{type:"audio/wav"}),durationSec:Number((b.length/e).toFixed(2))}}finally{await n.close().catch(()=>{})}}function Ec(s,e,t){const i=s.length*2,n=new ArrayBuffer(44+i),r=new DataView(n),a=(c,l)=>{for(let d=0;d<l.length;d++)r.setUint8(c+d,l.charCodeAt(d))};a(0,"RIFF"),r.setUint32(4,36+i,!0),a(8,"WAVE"),a(12,"fmt "),r.setUint32(16,16,!0),r.setUint16(20,1,!0),r.setUint16(22,1,!0),r.setUint32(24,e,!0),r.setUint32(28,e*2,!0),r.setUint16(32,2,!0),r.setUint16(34,16,!0),a(36,"data"),r.setUint32(40,i,!0);let o=44;for(let c=0;c<s.length;c++){const l=Math.max(-1,Math.min(1,s[c]*t));r.setInt16(o,l<0?l*32768:l*32767,!0),o+=2}return n}const Rr='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',Bs=[{id:"indigo",label:"Индиго",c1:"#3530b8",c2:"#ebb63f"},{id:"emerald",label:"Изумруд",c1:"#0f7a5e",c2:"#e8b84a"},{id:"sand",label:"Песок",c1:"#a8461f",c2:"#f2c14e"},{id:"sea",label:"Синева",c1:"#1868b7",c2:"#ffbf2e"},{id:"garnet",label:"Гранат",c1:"#962b50",c2:"#f0b84a"},{id:"night",label:"Ночь и золото",c1:"#1f2433",c2:"#e3b94a"}],Fs=[{id:"auto",label:"Как в системе"},{id:"light",label:"Светлая"},{id:"dark",label:"Тёмная"}],ns=[{id:"manrope",title:"Обычный",sub:"Manrope · по умолчанию",cssFont:"'Manrope', system-ui, sans-serif"},{id:"literata",title:"Книжный",sub:"Literata",cssFont:"'Literata', Georgia, serif"},{id:"ptserif",title:"Академический",sub:"PT Serif",cssFont:"'PT Serif', Georgia, serif"},{id:"golos",title:"Спокойный",sub:"Golos Text",cssFont:"'Golos Text', system-ui, sans-serif"}],rs=[{id:"amiri",label:"Amiri",cssFont:"'Amiri', 'Noto Naskh Arabic', serif"},{id:"scheherazade",label:"Scheherazade",cssFont:"'Scheherazade New', 'Amiri', serif"},{id:"notonaskh",label:"Noto Naskh",cssFont:"'Noto Naskh Arabic', 'Amiri', serif"}],xn=[{id:"normal",label:"Обычный"},{id:"large",label:"Крупнее"},{id:"xlarge",label:"Большой"}],En="arabic_room_prefs_v1";class Tc{prefs=this.loadLocal();mediaWatcherBound=!1;loadLocal(){const t={lang:"ru",color:"emerald",mode:localStorage.getItem("ar_theme")==="light"?"light":"dark",uiFont:"manrope",arFont:"notonaskh",textScale:"normal",notificationsOn:!1};try{const i=localStorage.getItem(En);if(!i)return t;const n=JSON.parse(i);return{lang:st.some(r=>r.code===n.lang)?n.lang:t.lang,color:Bs.some(r=>r.id===n.color)?n.color:t.color,mode:Fs.some(r=>r.id===n.mode)?n.mode:t.mode,uiFont:ns.some(r=>r.id===n.uiFont)?n.uiFont:t.uiFont,arFont:rs.some(r=>r.id===n.arFont)?n.arFont:t.arFont,textScale:xn.some(r=>r.id===n.textScale)?n.textScale:t.textScale,notificationsOn:!!n.notificationsOn}}catch{return t}}saveLocal(){try{localStorage.setItem(En,JSON.stringify(this.prefs))}catch{}}init(){this.applyToDocument(),!this.mediaWatcherBound&&typeof window.matchMedia=="function"&&(this.mediaWatcherBound=!0,window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>this.applyToDocument()))}syncFromProfile(e){if(!e)return;let t=!1;e.lang&&st.some(i=>i.code===e.lang)&&e.lang!==this.prefs.lang&&(this.prefs.lang=e.lang,t=!0),e.theme&&Bs.some(i=>i.id===e.theme)&&e.theme!==this.prefs.color&&(this.prefs.color=e.theme,t=!0),e.theme_mode&&Fs.some(i=>i.id===e.theme_mode)&&e.theme_mode!==this.prefs.mode&&(this.prefs.mode=e.theme_mode,t=!0),t&&(this.saveLocal(),this.applyToDocument())}applyToDocument(){const e=document.documentElement,t=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-color-scheme: dark)").matches,i=this.prefs.mode==="dark"||this.prefs.mode==="auto"&&t;e.lang=this.prefs.lang,e.setAttribute("data-palette",this.prefs.color),i?e.setAttribute("data-theme","dark"):e.removeAttribute("data-theme");const n=document.querySelector('meta[name="theme-color"]');n&&(n.content=i?"#0c1413":"#0f6e56");const r=ns.find(c=>c.id===this.prefs.uiFont)?.cssFont||ns[0].cssFont,a=rs.find(c=>c.id===this.prefs.arFont)?.cssFont||rs[2].cssFont,o=this.prefs.textScale==="xlarge"?"1.24":this.prefs.textScale==="large"?"1.12":"1";e.style.setProperty("--font-lesson",r),e.style.setProperty("--font-ar",a),e.style.setProperty("--lesson-scale",o),requestAnimationFrame(()=>{if(!document.body)return;const c=getComputedStyle(document.body).backgroundColor,l=document.querySelector('meta[name="theme-color"]');l&&c&&(l.content=c)})}async persistThemeToProfile(e){e&&await k.from("profiles").update({lang:this.prefs.lang,theme:this.prefs.color,theme_mode:this.prefs.mode}).eq("id",e)}async openModal(e){this.closeModal();let t=e.profile?.study_mode==="group"?"Учебная группа":"Самостоятельно";if(e.userId){const{data:l}=await k.from("group_members").select("groups(name)").eq("student_id",e.userId).limit(1),d=l?.[0]?.groups?.name;d?t=d:e.profile?.role==="admin"?t="Администратор":e.profile?.role==="teacher"&&(t="Преподаватель")}const i=document.createElement("div");i.className="settings-backdrop",i.id="arabic-room-settings-overlay";let n=e.profile?.full_name||"",r="";const a=()=>"Notification"in window?Notification.permission==="denied"?"Заблокированы в настройках браузера":Notification.permission==="granted"&&this.prefs.notificationsOn?"Включены на этом устройстве":"Выключены на этом устройстве":"Не поддерживаются в этом браузере",o=()=>{const l="Notification"in window&&Notification.permission==="granted"&&this.prefs.notificationsOn;i.innerHTML=`
        <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Настройки">
          <h2 class="settings-title">Настройки</h2>

          <div class="settings-section-label">Цвет</div>
          <div class="settings-color-grid">
            ${Bs.map(u=>`
              <button
                type="button"
                class="settings-color-card ${this.prefs.color===u.id?"active":""}"
                data-set-color="${u.id}"
                aria-pressed="${this.prefs.color===u.id}"
              >
                <i class="settings-swatch" style="background:linear-gradient(135deg, ${u.c1} 0 52%, ${u.c2} 52% 100%)"></i>
                <span>${p(u.label)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">Режим</div>
          <div class="settings-pills">
            ${Fs.map(u=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.mode===u.id?"active":""}"
                data-set-mode="${u.id}"
              >${p(u.label)}</button>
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
                <b>${p(u.title)}</b>
                <span class="small muted">${p(u.sub)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">Арабский шрифт</div>
          <div class="settings-pills">
            ${rs.map(u=>`
              <button
                type="button"
                class="settings-pill ar-font-pill ${this.prefs.arFont===u.id?"active":""}"
                data-set-arfont="${u.id}"
              >
                <span class="ar" style="font-family:${u.cssFont};font-size:21px;line-height:1.2">الْحُسْنَى</span>
                <span>${p(u.label)}</span>
              </button>
            `).join("")}
          </div>

          <div class="settings-section-label">Размер текста в уроках</div>
          <div class="settings-pills">
            ${xn.map(u=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.textScale===u.id?"active":""}"
                data-set-scale="${u.id}"
              >${p(u.label)}</button>
            `).join("")}
          </div>

          <div class="settings-section-label">Язык интерфейса и переводов</div>
          <div class="settings-pills">
            ${st.map(u=>`
              <button
                type="button"
                class="settings-pill ${this.prefs.lang===u.code?"active":""}"
                data-set-lang="${u.code}"
                title="${p(u.label)}"
              >${p(u.native)}</button>
            `).join("")}
          </div>

          ${e.userId&&e.userEmail?`
            <div class="settings-section-label">Имя</div>
            <div class="settings-name-row">
              <input
                type="text"
                id="settings-name-input"
                class="settings-input"
                value="${p(n)}"
                maxlength="80"
                placeholder="Ваше имя"
              />
              <button type="button" class="settings-outline-gold" id="settings-save-name">Сохранить</button>
            </div>
            <div class="small muted" style="margin:6px 0 14px">
              Группа: <b style="color:var(--ink)">${p(t)}</b> · ${p(e.userEmail)}
            </div>
          `:""}

          <div class="settings-section-label">Уведомления</div>
          <div class="settings-notif-row">
            <div style="font-weight:700">${p(a())}</div>
            <button type="button" class="settings-outline-gold" id="settings-toggle-notif">
              ${l?"Выключить":"Включить"}
            </button>
          </div>
          <p class="small muted" style="margin:6px 0 18px">
            Сообщения учителя, новые задания и напоминание за день до срока.
          </p>

          ${r?`<div class="settings-flash">${p(r)}</div>`:""}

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
      `,i.querySelectorAll("[data-set-color]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.color=u.dataset.setColor,this.saveLocal(),this.applyToDocument(),this.persistThemeToProfile(e.userId),o()})}),i.querySelectorAll("[data-set-mode]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.mode=u.dataset.setMode,this.saveLocal(),this.applyToDocument(),this.persistThemeToProfile(e.userId),o()})}),i.querySelectorAll("[data-set-uifont]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.uiFont=u.dataset.setUifont,this.saveLocal(),this.applyToDocument(),o()})}),i.querySelectorAll("[data-set-arfont]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.arFont=u.dataset.setArfont,this.saveLocal(),this.applyToDocument(),o()})}),i.querySelectorAll("[data-set-scale]").forEach(u=>{u.addEventListener("click",()=>{this.prefs.textScale=u.dataset.setScale,this.saveLocal(),this.applyToDocument(),o()})}),i.querySelectorAll("[data-set-lang]").forEach(u=>{u.addEventListener("click",async()=>{const m=u.dataset.setLang;!m||m===this.prefs.lang||(this.prefs.lang=m,this.saveLocal(),this.applyToDocument(),await this.persistThemeToProfile(e.userId),r=`✓ Язык изменён (${st.find(h=>h.code===m)?.native||m}).`,o(),e.onLanguageChanged&&await e.onLanguageChanged(m))})});const d=i.querySelector("#settings-name-input");d?.addEventListener("input",()=>{n=d.value}),i.querySelector("#settings-save-name")?.addEventListener("click",async()=>{if(!e.userId)return;const u=n.trim();if(u.length<2){r="Введите имя длиной не менее 2 символов.",o();return}const{error:m}=await k.from("profiles").update({full_name:u}).eq("id",e.userId);m?r=`Ошибка сохранения имени: ${m.message}`:(r="✓ Имя сохранено!",e.onProfileNameUpdated(u)),o()}),i.querySelector("#settings-toggle-notif")?.addEventListener("click",async()=>{if(!("Notification"in window)){r="Уведомления не поддерживаются вашим браузером.",o();return}if(this.prefs.notificationsOn&&Notification.permission==="granted"){this.prefs.notificationsOn=!1,this.saveLocal(),r="Уведомления на этом устройстве отключены.",o();return}await Notification.requestPermission()==="granted"?(this.prefs.notificationsOn=!0,this.saveLocal(),r="✓ Уведомления включены на этом устройстве!"):(this.prefs.notificationsOn=!1,this.saveLocal(),r="Разрешите уведомления для сайта в настройках браузера."),o()}),i.querySelector("#settings-delete-account")?.addEventListener("click",async()=>{if(!e.userId||!window.confirm("Безвозвратно удалить ваш аккаунт Arabic Room, весь прогресс обучения, результаты экзаменов и файлы домашних заданий?"))return;const{error:m}=await k.rpc("delete_own_account");if(m){r=`Не удалось удалить аккаунт: ${m.message}`,o();return}await k.auth.signOut().catch(()=>{}),this.closeModal(),e.onAccountDeleted&&await e.onAccountDeleted()}),i.querySelector("#settings-done")?.addEventListener("click",()=>this.closeModal())};i.addEventListener("click",l=>{l.target===i&&this.closeModal()});const c=l=>{l.key==="Escape"&&(window.removeEventListener("keydown",c),this.closeModal())};window.addEventListener("keydown",c),document.body.appendChild(i),o()}closeModal(){document.getElementById("arabic-room-settings-overlay")?.remove()}}const fe=new Tc,Ws=[{goal:3,title:"Начальный",minutes:6},{goal:5,title:"Базовый",minutes:9},{goal:7,title:"Продвинутый",minutes:12},{goal:10,title:"Интенсивный",minutes:17}],Tn={3:8,5:12,7:15,10:20},cs=20,ws={intro:"Знакомство",speak:"Произношение",practice:"Практика",review:"Повторение",final:"Итоговая проверка"};function Qe(s,e){const t=Math.abs(s)%10,i=Math.abs(s)%100;return t===1&&i!==11?e[0]:t>=2&&t<=4&&(i<10||i>=20)?e[1]:e[2]}function Ac(s){if(s<=0)return"0 дней";const e=Math.round(s/30);return s<60?`${s} ${Qe(s,["день","дня","дней"])}`:e<24?`${e} мес.`:`${(e/12).toFixed(1).replace(".",",")} года`}function yi(s="Europe/Moscow"){try{return new Date().toLocaleDateString("sv-SE",{timeZone:s})}catch{return new Date().toISOString().slice(0,10)}}const Ir="arabic_room_fav_words_v1";function _i(){try{const s=localStorage.getItem(Ir);return s?new Set(JSON.parse(s)):new Set}catch{return new Set}}function Cr(s){try{localStorage.setItem(Ir,JSON.stringify([...s]))}catch{}}async function Or(s,e,t){const i=!t,n=_i();return i?n.add(e):n.delete(e),Cr(n),s&&(i?await k.from("favorite_words").upsert({student_id:s,word_id:e}):await k.from("favorite_words").delete().eq("student_id",s).eq("word_id",e)),i}async function An(s,e="Europe/Moscow",t=null){const i=yi(e),n=fe.prefs.lang,[r,a,o,c,l,d,u]=await Promise.all([k.from("words").select("*").eq("status","published").order("id"),k.from("lesson_words").select("lesson_id, word_id, sort").order("lesson_id").order("sort"),k.from("lessons").select("id, chapter_id, number, sort").eq("status","published").order("sort").order("number"),k.from("chapters").select("id, module_id").eq("status","published"),k.from("modules").select("id, level_id").eq("status","published"),k.from("levels").select("id").eq("status","published"),n!=="ru"?k.from("translations").select("entity_id, field, text").eq("entity_type","word").eq("lang",n).eq("status","published").limit(2e3):Promise.resolve({data:null})]);if(r.error)throw r.error;const m=new Map;for(const O of u.data??[])O.text&&(O.field==="text"||O.field==="ru")&&m.set(O.entity_id,O.text);const h=new Map((r.data??[]).map(O=>[O.id,m.has(String(O.id))?{...O,ru:m.get(String(O.id))}:O])),f=new Set((d.data??[]).map(O=>O.id)),g=new Set((l.data??[]).filter(O=>f.has(O.level_id)).map(O=>O.id)),b=new Set((c.data??[]).filter(O=>g.has(O.module_id)).map(O=>O.id)),y=(o.data??[]).filter(O=>b.has(O.chapter_id)),_=new Set(y.map(O=>O.id)),w=[],S=new Set,x=new Map;y.forEach((O,V)=>x.set(O.id,V));const E=(a.data??[]).filter(O=>_.has(O.lesson_id)).sort((O,V)=>(x.get(O.lesson_id)??9999)-(x.get(V.lesson_id)??9999)||O.sort-V.sort);for(const O of E){const V=h.get(O.word_id);V&&!S.has(V.id)&&(S.add(V.id),w.push(V))}const j=w.length,T=wi();if(!s){const O=new Map;for(const Z of T)O.set(Z,{student_id:"guest",word_id:Z,stage:1,known:!1,mistakes:0,lapses:0,interval_days:1,first_seen:i,next_review:null,last_rating:2,learned_at:i,updated_at:i});return{words:t?w.filter(Z=>t.has(Z.id)||T.has(Z.id)):w,totalProgramWords:j,progressMap:O,favorites:_i(),todayStr:i,todayLog:null,todayTraining:null,history:[]}}const[A,B,K,I,M]=await Promise.all([k.from("word_progress").select("*").eq("student_id",s),k.from("favorite_words").select("word_id").eq("student_id",s),k.from("daily_log").select("*").eq("student_id",s).eq("day",i).maybeSingle(),k.from("training_log").select("*").eq("student_id",s).eq("day",i).maybeSingle(),k.from("review_history").select("id, word_id, is_correct, rating, stage_before, stage_after, reviewed_at").eq("student_id",s).order("reviewed_at",{ascending:!1}).limit(40)]),D=new Map((A.data??[]).map(O=>[O.word_id,O])),se=new Set((B.data??[]).map(O=>O.word_id));return Cr(se),{words:t?w.filter(O=>{if(t.has(O.id))return!0;const V=D.get(O.id);return!!(V&&(V.stage>0||V.known))}):w,totalProgramWords:j,progressMap:D,favorites:se,todayStr:i,todayLog:K.data??null,todayTraining:I.data??null,history:M.data??[]}}function Ln(s){return!!(s&&(s.stage>0||s.known))}function ks(s){return!!(s&&(s.stage>=3||s.known))}function Lc(s){return!!(s&&s.stage>=3)}function ri(s){return!!(s&&s.stage>0&&(s.mistakes>=2||s.lapses>=1))}function It(s,e,t,i=999){return s.filter(n=>{const r=e.get(n.id);return!!(r&&r.stage>0&&r.next_review&&r.next_review<=t)}).sort((n,r)=>{const a=e.get(n.id),o=e.get(r.id),c=(a.next_review||"").localeCompare(o.next_review||"");return c!==0?c:(o.mistakes||0)-(a.mistakes||0)}).slice(0,i)}function ds(s,e,t,i=[]){const n=new Set(i),r=new Set;for(const o of s)Ln(e.get(o.id))&&r.add(`${o.ar_plain}|${o.ru}`);const a=[];for(const o of s){if(a.length>=t)break;if(n.has(o.id)||Ln(e.get(o.id)))continue;const c=`${o.ar_plain}|${o.ru}`;r.has(c)||(r.add(c),a.push(o))}return a}function Hs(s,e){return ds(s,e,99999).length}function Rn(s,e){return e>cs?Math.max(3,Math.ceil(s/2)):s}function ai(s,e){const t=[];return s.length>0&&t.push("intro","speak","practice"),e.length>0&&t.push("review"),s.length>0&&t.push("final"),t}function In(s){const{words:e,progressMap:t,todayStr:i,todayLog:n}=s,r=new Set(n?.review_ids??[]),a=[],o=new Set,c=d=>{a.length>=10||o.has(d.id)||(o.add(d.id),a.push(d))},l=!!n?.completed_at;for(const d of e){const u=t.get(d.id);if(!u||u.stage<=0||u.first_seen!==i)continue;const m=u.learned_at?Date.now()-Date.parse(u.learned_at):0;(l||m>=4*3600*1e3)&&c(d)}for(const d of It(e,t,i,30))r.has(d.id)||c(d);for(const d of e)ri(t.get(d.id))&&c(d);for(const d of e)s.favorites.has(d.id)&&(t.get(d.id)?.stage??0)>0&&c(d);return a}async function Rc(s){const{error:e}=await k.rpc("set_daily_goal",{g:s});if(e)throw e}async function Ic(s,e){const{data:t,error:i}=await k.rpc("start_day",{p_new:s,p_review:e});if(i)throw i;return t}async function Cc(s){const{data:e,error:t}=await k.rpc("day_step",{p_step:s});if(t)throw t;return e}async function Oc(s){const{error:e}=await k.rpc("mark_word_known",{p_word_id:s});if(e)throw e}async function zs(s){if(!s.length)return;const{error:e}=await k.rpc("record_words",{items:s});if(e)throw e}async function Pc(s){const{data:e,error:t}=await k.rpc("complete_day",{p_accuracy:s});if(t)throw t;return e}async function jc(s,e){const{data:t,error:i}=await k.rpc("complete_training",{p_words:s,p_accuracy:e});if(i)throw i;return t}function Ye(s){const e=[...s];for(let t=e.length-1;t>0;t--){const i=Math.floor(Math.random()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e}function qc(s,e,t){const i=t==="ar"?s.ar_vocalized:s.ru,n=Ye(e.filter(o=>o.id!==s.id).map(o=>t==="ar"?o.ar_vocalized:o.ru).filter(o=>o&&o!==i)),r=[];for(const o of n)if(r.includes(o)||r.push(o),r.length>=3)break;const a=Ye([i,...r]);return{options:a,correctIdx:a.indexOf(i)}}function Tt(s,e,t){const i=s==="listen"&&!e.audio_url?"ar2ru":s,{options:n,correctIdx:r}=qc(e,t,i==="ru2ar"?"ar":"ru");return{kind:i,word:e,options:n,correctIdx:r}}class Nc{recorder=new Lr;clip=null;openDailyNorm(e){this.close();const t=this.createBackdrop(),i=new Map(e.allWords.map(h=>[h.id,h]));let n={...e.log,new_ids:[...e.log.new_ids],review_ids:[...e.log.review_ids],steps:{...e.log.steps}},r=n.accuracy??null;const a=h=>h.map(f=>i.get(f)).filter(f=>!!f),o=()=>{const h=ai(n.new_ids,n.review_ids),f=h.find(y=>!n.steps[y]);if(!f){m();return}const g=h.indexOf(f)+1,b=h.length;if(f==="intro")d("intro",g,b);else if(f==="speak")d("speak",g,b);else if(f==="practice"){const y=a(n.new_ids),_=Ye(y).map((S,x)=>Tt(x%2===0?"listen":"ar2ru",S,e.allWords)),w=Ye(y).map(S=>Tt("ru2ar",S,e.allWords));_.length>1&&w[0]?.word.id===_[_.length-1]?.word.id&&w.push(w.shift()),u("practice",[..._,...w],g,b,!1)}else if(f==="review"){const y=a(n.review_ids),_=["ar2ru","ru2ar","listen"],w=Ye(y).map((S,x)=>Tt(_[x%3],S,e.allWords));u("review",w,g,b,!0)}else{const y=a(n.new_ids),_=Ye(y).map(w=>Tt("ru2ar",w,e.allWords));u("final",_,g,b,!1)}},c=async h=>{e.extraMode?n.steps[h]=!0:n=await Cc(h)},l=(h,f,g)=>`
        <div class="srs-qtop">
          <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
          <div class="progress-track" style="flex:1"><i style="width:${Math.round((h-1)/Math.max(1,f)*100)}%"></i></div>
          <span class="small muted" style="font-weight:700">${h}/${f} · ${p(g)}</span>
        </div>
      `,d=(h,f,g)=>{let b=0;const y=()=>{const _=a(n.new_ids);if(b>=_.length){c(h).then(o);return}const w=_[b];this.clearClip(),t.innerHTML=`
          <div class="card srs-modal">
            ${l(f,g,ws[h])}
            <div class="small muted" style="text-align:center;font-weight:700;margin-top:8px">
              ${h==="intro"?"Новое слово":"Произношение: слово"} ${b+1} из ${_.length}
            </div>

            <div class="ar srs-big-word">${p(Q(w.ar_vocalized,e.harakatMode))}</div>
            ${w.transcription?`<div class="small muted" style="text-align:center">[${p(w.transcription)}]</div>`:""}
            <div class="srs-word-ru">${p(w.ru)}</div>

            <div style="text-align:center;margin:14px 0">
              <button type="button" class="srs-play-circle" id="srs-say-word" aria-label="Прослушать">
                ${ee}
              </button>
            </div>

            <div class="row" style="justify-content:center;gap:14px;margin-bottom:12px">
              ${w.root?`<span class="small muted">Корень: <b class="ar" style="font-size:18px">${p(w.root)}</b></span>`:""}
              ${w.plural_ar?`<span class="small muted">Мн. ч.: <b class="ar" style="font-size:18px">${p(Q(w.plural_ar,e.harakatMode))}</b></span>`:""}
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
                ${b+1<_.length?h==="intro"?"Дальше →":"Получилось, дальше →":h==="intro"?"К произношению →":"К практике →"}
              </button>
              ${h==="intro"&&!e.extraMode&&_.length>1?`<button type="button" class="btn outline sm" id="srs-mark-known" style="width:100%">
                       Уже знаю это слово (не повторять)
                     </button>`:""}
            </div>
          </div>
        `,t.querySelector("#srs-close")?.addEventListener("click",()=>{this.close(),e.onFinished()}),t.querySelector("#srs-say-word")?.addEventListener("click",()=>{z.speakArabic(w.ar_vocalized,"m",w.audio_url)}),h==="intro"&&z.speakArabic(w.ar_vocalized,"m",w.audio_url);const S=t.querySelector("#srs-rec-btn");S?.addEventListener("click",async()=>{if(this.recorder.isRecording){S.disabled=!0,S.textContent="Обработка…";try{this.clip=await this.recorder.stop();const x=t.querySelector("#srs-rec-slot");x&&this.clip&&(x.innerHTML=`<audio controls autoplay src="${p(this.clip.url)}" style="width:100%;max-width:340px;height:38px"></audio>`)}catch{}S.disabled=!1,S.textContent="🎙 Записать ещё раз";return}try{z.stop(),await this.recorder.start(),S.textContent="■ Остановить запись"}catch{S.textContent="Нет доступа к микрофону"}}),t.querySelector("#srs-mark-known")?.addEventListener("click",async()=>{Vs([w.id]),await Oc(w.id),n.new_ids=n.new_ids.filter(x=>x!==w.id),y()}),t.querySelector("#srs-card-next")?.addEventListener("click",()=>{this.recorder.cancel(),b++,y()})};y()},u=(h,f,g,b,y)=>{this.mountQuizLoop({backdrop:t,questions:f,harakatMode:e.harakatMode,headerHtml:_=>l(g,b,`${ws[h]} (${_+1}/${f.length})`),askSelfRating:y,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(_,w)=>{t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Сохраняем результаты…</p></div>';const S=_.size,x=[..._.values()].filter(Boolean).length;if(h==="review"){const $=[..._.entries()].map(([E,j])=>({id:E,ok:j,r:j?w.get(E)??2:0}));await zs($)}else if(h==="final"){r=S>0?Math.round(x/S*100):100;const $=[..._.entries()].map(([E,j])=>({id:E,ok:j,new:!0}));await zs($)}await c(h),o()}})},m=async()=>{t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Завершаем дневную норму…</p></div>',Vs([...n.new_ids,...n.review_ids]);let h=e.currentStreak;!e.extraMode&&!n.completed_at&&(n=await Pc(r??100),h=Math.max(1,e.currentStreak||1));const f=a(n.new_ids);t.innerHTML=`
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
                    <button type="button" class="icon-btn" data-done-say="${g.id}">${ee}</button>
                    <b>${p(g.ru)}</b>
                  </div>
                  <span class="ar" style="font-size:25px;color:var(--brand)">${p(Q(g.ar_vocalized,e.harakatMode))}</span>
                </div>
              `).join("")}
            </div>
          `:""}

          <div class="list-stack" style="margin-top:18px">
            ${e.onStartExtra?'<button type="button" class="btn outline" id="srs-done-extra" style="width:100%">Ещё 3 слова</button>':""}
            <button type="button" class="btn gold" id="srs-done-close" style="width:100%">Готово</button>
          </div>
        </div>
      `,t.querySelectorAll("[data-done-say]").forEach(g=>{g.addEventListener("click",()=>{const b=i.get(Number(g.dataset.doneSay));b&&z.speakArabic(b.ar_vocalized,"m",b.audio_url)})}),t.querySelector("#srs-done-extra")?.addEventListener("click",()=>{this.close(),e.onStartExtra?.()}),t.querySelector("#srs-done-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})};o()}openWorkout(e){this.close();const t=this.createBackdrop(),i=["ar2ru","ru2ar","listen"],n=e.allWords.length>=4?e.allWords:e.targetWords,r=Ye(e.targetWords).map((a,o)=>Tt(i[o%3],a,n));this.mountQuizLoop({backdrop:t,questions:r,harakatMode:e.harakatMode,headerHtml:a=>`
          <div class="srs-qtop">
            <button type="button" class="icon-btn" id="srs-close" aria-label="Закрыть">✕</button>
            <div class="progress-track" style="flex:1"><i style="width:${Math.round(a/Math.max(1,r.length)*100)}%"></i></div>
            <span class="small muted" style="font-weight:700">${a+1}/${r.length} · ${p(e.title)}</span>
          </div>
        `,askSelfRating:e.studentSignedIn,onCancel:()=>{this.close(),e.onFinished()},onComplete:async(a,o)=>{const c=a.size,l=[...a.values()].filter(Boolean).length,d=c>0?Math.round(l/c*100):100,u=[...a.entries()].filter(([,m])=>m).map(([m])=>m);if(Vs(u.length>0?u:[...a.keys()]),e.studentSignedIn){t.innerHTML='<div class="card srs-modal"><p class="muted" style="text-align:center">Сохраняем прогресс…</p></div>';const m=[...a.entries()].map(([h,f])=>({id:h,ok:f,r:f?o.get(h)??2:0}));await zs(m),e.isOfficialDailyTraining&&await jc(c,d)}t.innerHTML=`
          <div class="card srs-modal" style="text-align:center">
            <div class="srs-done-check">✓</div>
            <h2 style="margin:8px 0 6px">${p(e.title)} завершена!</h2>
            <p class="muted" style="margin:0">Верно: <b>${l}</b> из <b>${c}</b> · точность <b>${d}%</b></p>
            ${e.isOfficialDailyTraining&&e.studentSignedIn&&!e.alreadyRewardedToday?'<div style="margin-top:12px"><span class="badge ok">+10 очков опыта</span></div>':""}
            <button type="button" class="btn gold" id="srs-workout-close" style="width:100%;margin-top:18px">Готово</button>
          </div>
        `,t.querySelector("#srs-workout-close")?.addEventListener("click",()=>{this.close(),e.onFinished()})}})}mountQuizLoop(e){let t=0,i=null;const n=new Map,r=new Map,a=()=>{if(t>=e.questions.length){e.onComplete(n,r);return}const o=e.questions[t],c=i!==null,l=c&&i===o.correctIdx;e.backdrop.innerHTML=`
        <div class="card srs-modal">
          ${e.headerHtml(t)}

          <div class="small muted" style="text-align:center;font-weight:700;margin:10px 0 6px">
            ${o.kind==="listen"?"Прослушайте слово и выберите перевод":o.kind==="ar2ru"?"Выберите верный перевод слова":"Как сказать по-арабски?"}
          </div>

          ${o.kind==="listen"?`<div style="text-align:center;margin:14px 0 18px">
                   <button type="button" class="srs-play-circle" id="srs-q-say">${ee}</button>
                 </div>`:o.kind==="ar2ru"?`<div class="ar srs-big-word">${p(Q(o.word.ar_vocalized,e.harakatMode))}</div>
                 <div style="text-align:center;margin-bottom:14px">
                   <button type="button" class="btn outline sm" id="srs-q-say">${ee} Слушать</button>
                 </div>`:`<div class="srs-word-ru" style="margin:12px 0 18px;font-size:24px">${p(o.word.ru)}</div>`}

          <div class="options-grid">
            ${o.options.map((d,u)=>{let m="opt-btn";c&&(u===o.correctIdx?m+=" correct":u===i&&(m+=" wrong"));const h=/[\u0600-\u06FF]/.test(d);return`
                  <button type="button" class="${m}" data-srs-opt="${u}" ${c?"disabled":""}>
                    ${h?`<span class="ar" style="font-size:24px">${p(Q(d,e.harakatMode))}</span>`:p(d)}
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
      `,e.backdrop.querySelector("#srs-close")?.addEventListener("click",e.onCancel),e.backdrop.querySelector("#srs-q-say")?.addEventListener("click",()=>{z.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url)}),!c&&o.kind==="listen"&&z.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url),e.backdrop.querySelectorAll("[data-srs-opt]").forEach(d=>{d.addEventListener("click",()=>{i=Number(d.dataset.srsOpt);const u=i===o.correctIdx;n.has(o.word.id)?u||n.set(o.word.id,!1):n.set(o.word.id,u),z.speakArabic(o.word.ar_vocalized,"m",o.word.audio_url),a()})}),e.backdrop.querySelectorAll("[data-srs-rate]").forEach(d=>{d.addEventListener("click",()=>{r.set(o.word.id,Number(d.dataset.srsRate)),i=null,t++,a()})}),e.backdrop.querySelector("#srs-q-next")?.addEventListener("click",()=>{i=null,t++,a()})};a()}createBackdrop(){const e=document.createElement("div");return e.className="studio-backdrop",e.id="arabic-room-srs-session",document.body.appendChild(e),e}clearClip(){this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null)}close(){this.recorder.cancel(),this.clearClip(),z.stop(),document.getElementById("arabic-room-srs-session")?.remove()}}const Ct=new Nc,ge=75,Mc=.7,Pr="arabic_room_local_practiced_words_v1",jr="arabic_room_local_passed_exams_v1",qr="ar_placement_level_num";function wi(){try{const s=localStorage.getItem(Pr);return s?new Set(JSON.parse(s).filter(e=>typeof e=="number")):new Set}catch{return new Set}}function Vs(s){try{const e=wi();for(const t of s)typeof t=="number"&&t>0&&e.add(t);localStorage.setItem(Pr,JSON.stringify([...e]))}catch{}}function Nr(){try{const s=localStorage.getItem(jr);return s?new Set(JSON.parse(s).filter(Boolean)):new Set}catch{return new Set}}function Uc(s){if(s)try{const e=Nr();e.add(s),localStorage.setItem(jr,JSON.stringify([...e]))}catch{}}function Dc(){try{const s=localStorage.getItem(qr);if(s===null||s==="")return null;const e=Number(s);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function Cn(s){try{localStorage.setItem(qr,String(s))}catch{}}async function Ts(s,e,t){const i=t?.role==="admin"||t?.role==="teacher",n=Es(),r=new Map;for(const[I,M]of Object.entries(n)){const D=Number(I);Number.isFinite(D)&&r.set(D,{bestScore:M.best_score??0,golden:!!M.golden})}const a=wi(),o=Nr(),[c,l,d,u]=await Promise.all([k.from("exams").select("id, scope, title, level_id, module_id, chapter_id, status").eq("status","published"),e?k.from("lesson_progress").select("lesson_id, best_score, golden").eq("student_id",e):Promise.resolve({data:[]}),e?k.from("word_progress").select("word_id, stage, known").eq("student_id",e):Promise.resolve({data:[]}),e?k.from("exam_attempts").select("exam_id, passed").eq("student_id",e).eq("passed",!0):Promise.resolve({data:[]})]);for(const I of l.data??[]){const M=r.get(I.lesson_id);r.set(I.lesson_id,{bestScore:Math.max(M?.bestScore??0,I.best_score??0),golden:!!(M?.golden||I.golden)})}for(const I of d.data??[])(I.stage>0||I.known)&&a.add(I.word_id);for(const I of u.data??[])I.passed&&o.add(I.exam_id);const m=new Map,h=new Map,f=new Map,g=new Map,b=new Set,y=new Set,_=new Set,w=new Set,S=new Set(a);if(!s)return{bypassLocks:i,levels:m,modules:h,chapters:f,lessons:g,unlockedLevelIds:b,unlockedModuleIds:y,unlockedChapterIds:_,unlockedLessonIds:w,unlockedWordIds:S,practicedWordIds:a,passedExamIds:o,isExamUnlocked:()=>({unlocked:!0,reason:null})};const x=c.data??[],$=new Map,E=new Map,j=new Map;for(const I of x)I.scope==="chapter"&&I.chapter_id!==null&&!$.has(I.chapter_id)?$.set(I.chapter_id,I):I.scope==="module"&&I.module_id!==null&&!E.has(I.module_id)?E.set(I.module_id,I):I.scope==="level"&&I.level_id!==null&&!j.has(I.level_id)&&j.set(I.level_id,I);const T=new Map;for(const I of s.lessonWordLinks){const M=T.get(I.lesson_id)??[];M.push(I.word_id),T.set(I.lesson_id,M)}let A=null;if(t?.current_level_id){const I=s.levels.find(M=>M.id===t.current_level_id);I&&(A=I.number)}if(A===null){const I=Dc();I!==null&&(A=I)}const B=[...s.levels];for(let I=0;I<B.length;I++){const M=B[I],D=A!==null&&M.number<A;let se=i||I===0||A!==null&&M.number<=A,ye=null;if(!se&&I>0){const W=B[I-1];m.get(W.id)?.completed?se=!0:ye=`Откроется после завершения «${W.title}» и сдачи выпускного экзамена уровня (от 80%).`}const O=s.modules.filter(W=>W.level_id===M.id);let V=0;for(let W=0;W<O.length;W++){const ue=O[W];let _e=i||D,Be=null;if(!_e)if(!se)_e=!1,Be=ye;else if(W===0)_e=!0;else{const de=O[W-1],J=h.get(de.id);J?.completed?_e=!0:J&&!J.chaptersOk?Be=`Откроется после завершения всех глав «${de.title}» (${J.chaptersCompleted}/${J.chaptersTotal}) и сдачи экзамена модуля.`:Be=`Сдайте итоговый экзамен «${de.title}» на 80%+, чтобы открыть этот модуль.`}const Ie=s.chapters.filter(de=>de.module_id===ue.id);let Fe=0;for(let de=0;de<Ie.length;de++){const J=Ie[de];let Te=i||D,Gt=null;if(!Te)if(!_e)Te=!1,Gt=Be;else if(de===0)Te=!0;else{const we=Ie[de-1],ae=f.get(we.id);if(ae?.completed)Te=!0;else if(ae){const ze=[];ae.lessonsOk||ze.push(`уроки ≥ ${ge}% (${ae.lessonsPassed}/${ae.lessonsTotal})`),ae.wordsOk||ze.push(`70% слов в Практике (${ae.wordsPracticed}/${ae.wordsRequired})`),!ae.examPassed&&ae.chapterExamId&&ze.push("экзамен главы ≥ 80%"),Gt=`Для открытия завершите «${we.title}»: ${ze.join(" · ")}.`}}const Jt=s.lessons.filter(we=>we.chapter_id===J.id);let As=0;const Si=new Set;for(let we=0;we<Jt.length;we++){const ae=Jt[we],ze=T.get(ae.id)??[];for(const nt of ze)Si.add(nt);const Li=r.get(ae.id),Ri=Li?.bestScore??0,Gr=!!Li?.golden,Ii=D||Ri>=ge;Ii&&As++;let Ve=i||D,Ps=null;if(!Ve)if(!Te)Ve=!1,Ps=Gt;else if(we===0)Ve=!0;else{const nt=Jt[we-1];g.get(nt.id)?.passed?Ve=!0:Ps=`Сдайте Итоговую проверку урока «${nt.title}» на ${ge}%+`}if(Ve){w.add(ae.id);for(const nt of ze)S.add(nt)}g.set(ae.id,{lessonId:ae.id,chapterId:J.id,unlocked:Ve,lockReason:Ve?null:Ps,passed:Ii,golden:Gr,bestScore:Ri})}const Ls=[...Si],xi=Ls.filter(we=>!a.has(we)),He=Ls.length,Rs=D?He:He-xi.length,Ei=Math.ceil(He*Mc),Vr=He>0?Math.round(Rs/He*100):100,Is=D||He===0||Rs>=Ei,Cs=Jt.length,Os=D||Cs===0||As>=Cs,Qt=$.get(J.id)??null,Kr=Os&&Is,Ti=D||!Qt||o.has(Qt.id),Ai=Os&&Is&&Ti;Te&&_.add(J.id),Ai&&Fe++,f.set(J.id,{chapterId:J.id,moduleId:ue.id,unlocked:Te,lockReason:Te?null:Gt,lessonsPassed:As,lessonsTotal:Cs,lessonsOk:Os,wordIds:Ls,unpracticedWordIds:xi,wordsPracticed:Rs,wordsRequired:Ei,wordsTotal:He,wordsPct:Vr,wordsOk:Is,chapterExamId:Qt?.id??null,chapterExamTitle:Qt?.title??null,examReady:Kr,examPassed:Ti,completed:Ai})}const L=Ie.length,q=D||L>0&&Fe>=L,F=E.get(ue.id)??null,le=q,ce=D||!F||o.has(F.id),We=q&&ce;_e&&y.add(ue.id),We&&V++,h.set(ue.id,{moduleId:ue.id,levelId:M.id,unlocked:_e,lockReason:_e?null:Be,chaptersCompleted:Fe,chaptersTotal:L,chaptersOk:q,moduleExamId:F?.id??null,moduleExamTitle:F?.title??null,examReady:le,examPassed:ce,completed:We})}const Z=O.length,ve=D||Z>0&&V>=Z,ne=j.get(M.id)??null,$e=ve,De=D||!ne||o.has(ne.id),P=ve&&De;se&&b.add(M.id),m.set(M.id,{levelId:M.id,levelNumber:M.number,unlocked:se,lockReason:se?null:ye,modulesCompleted:V,modulesTotal:Z,modulesOk:ve,levelExamId:ne?.id??null,levelExamTitle:ne?.title??null,examReady:$e,examPassed:De,completed:P})}return{bypassLocks:i,levels:m,modules:h,chapters:f,lessons:g,unlockedLevelIds:b,unlockedModuleIds:y,unlockedChapterIds:_,unlockedLessonIds:w,unlockedWordIds:S,practicedWordIds:a,passedExamIds:o,isExamUnlocked:I=>{if(i||I.scope==="placement"||I.scope==="group_custom")return{unlocked:!0,reason:null};if(o.has(I.id))return{unlocked:!0,reason:null};if(I.scope==="chapter"&&I.chapter_id!==null){const M=f.get(I.chapter_id);if(!M)return{unlocked:!0,reason:null};if(!M.unlocked)return{unlocked:!1,reason:"Сначала дойдите до этой главы в разделе «Обучение»."};if(!M.lessonsOk||!M.wordsOk){const D=[];return M.lessonsOk||D.push(`уроки главы ≥ ${ge}% (${M.lessonsPassed}/${M.lessonsTotal})`),M.wordsOk||D.push(`70% слов главы в Практике (${M.wordsPracticed}/${M.wordsRequired})`),{unlocked:!1,reason:`Для допуска к экзамену завершите: ${D.join(" и ")}.`}}return{unlocked:!0,reason:null}}if(I.scope==="module"&&I.module_id!==null){const M=h.get(I.module_id);return M?M.unlocked?M.chaptersOk?{unlocked:!0,reason:null}:{unlocked:!1,reason:`Завершите все главы модуля и их экзамены (${M.chaptersCompleted}/${M.chaptersTotal}).`}:{unlocked:!1,reason:"Сначала откройте этот модуль в разделе «Обучение»."}:{unlocked:!0,reason:null}}if(I.scope==="level"&&I.level_id!==null){const M=m.get(I.level_id);return M?!M.unlocked||!M.modulesOk?{unlocked:!1,reason:`Завершите все модули уровня (${M.modulesCompleted}/${M.modulesTotal}).`}:{unlocked:!0,reason:null}:{unlocked:!0,reason:null}}return{unlocked:!0,reason:null}}}}async function On(s){const e=[...new Set([...s.targetWordIds,...s.fallbackAllWordIds??[]])];if(e.length===0)return;const{data:t}=await k.from("words").select("*").in("id",e).eq("status","published"),i=t??[];if(i.length===0)return;const n=new Map(i.map(a=>[a.id,a])),r=s.targetWordIds.map(a=>n.get(a)).filter(a=>!!a).slice(0,14);r.length!==0&&Ct.openWorkout({title:s.title,targetWords:r,allWords:i.length>=4?i:r,harakatMode:s.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:s.studentSignedIn,onFinished:s.onFinished})}const oi=[{id:"el:TL2AdQgi37ZHBi9kafrE",label:"Mohammed · ElevenLabs v4 (глубокий диктор · эталонный тафхым)",gender:"m",sampleUrl:"./demo-el/mohammed_v4_r1.mp3"},{id:"el:BrKeRgI6Ivb2zWjD6qte",label:"Celil · ElevenLabs v4 (Ясир · классическая Фусха)",gender:"m",sampleUrl:"./demo-el/celil_v4_r1.mp3"},{id:"el:AaPQgKx5hTECmrEMhiZn",label:"Mahmoud · ElevenLabs v4 (Тарик · Arabic Teacher)",gender:"m",sampleUrl:"./demo-el/mahmoud_v4_r1.mp3"},{id:"el:brtiSvnurnJNVsq4iW0N",label:"Farah · ElevenLabs v4 (Женский · Устаза Сальма)",gender:"f",sampleUrl:"./demo-el-f/farah_r7.mp3"},{id:"el:XqBsupHsDWDlQoYIcsuE",label:"Zagu · ElevenLabs v4 (Женский · Марьям)",gender:"f",sampleUrl:"./demo-el-f/zagu_r7.mp3"},{id:"el:AHbaqQt1RVWdzjGu18Q4",label:"Leen · ElevenLabs v4 (Женский · Амина)",gender:"f",sampleUrl:"./demo-el-f/leen_r7.mp3"},{id:"ar-SA-HamedNeural",label:"Хамед (Azure · Сауд. Аравия)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_hamed.mp3?v=1797783121886"},{id:"ar-QA-MoazNeural",label:"Муаз (Фусха · Катар — мягкий дикторский тембр)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_moaz.mp3?v=1797783125759"},{id:"ar-JO-TaimNeural",label:"Тайм (Фусха · Иордания — чёткая артикуляция)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_jo_taim.mp3?v=1797783127196"},{id:"ar-OM-AbdullahNeural",label:"Абдуллах (Оман — глубокий баритон)",gender:"m",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_om_abdullah.mp3?v=1797783123944"},{id:"ar-QA-AmalNeural",label:"Амаль (Женский · Фусха Катар — чистый мадд и танвин)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_qa_amal.mp3?v=1797783128568"},{id:"ar-SA-ZariyahNeural",label:"Зария (Женский · Фусха Сауд. Аравия)",gender:"f",sampleUrl:"https://wrfqqbksykeqsmexlreu.supabase.co/storage/v1/object/public/audio/tts/alpha/aud_sa_zariyah.mp3?v=1797783127949"}];async function Ue(s){const{data:e}=await k.from("lessons").select("content_version").eq("id",s).maybeSingle();e&&await k.from("lessons").update({content_version:Number(e.content_version||1)+1}).eq("id",s)}async function Pn(s){const e=String(s.targetId).replace(/[^a-zA-Z0-9_-]/g,"_"),t=`human/${s.targetKind}/${e}.${s.ext}`,i=await k.storage.from("audio").upload(t,s.fileOrBlob,{contentType:s.contentType,upsert:!0});if(i.error)throw i.error;const n=`${k.storage.from("audio").getPublicUrl(t).data.publicUrl}?v=${Date.now()}`;if(s.targetKind==="w"){const{error:r}=await k.from("words").update({audio_url:n}).eq("id",Number(s.targetId));if(r)throw r}else if(s.targetKind==="we"){const{error:r}=await k.from("word_examples").update({audio_url:n}).eq("id",Number(s.targetId));if(r)throw r}else if(s.targetKind==="l"){const{error:r}=await k.from("dialog_lines").update({audio_url:n}).eq("id",Number(s.targetId));if(r)throw r}else if(s.targetKind==="ex"){const{error:r}=await k.from("exercises").update({audio_url:n}).eq("id",Number(s.targetId));if(r)throw r}else if(s.targetKind==="source"){const{error:r}=await k.from("islamic_sources").update({audio_url:n}).eq("id",String(s.targetId));if(r)throw r}else if(s.targetKind==="alpha"&&s.lessonId&&s.alphaKey){const{data:r,error:a}=await k.from("lesson_sections").select("id, config").eq("lesson_id",s.lessonId).eq("kind","alphabet").maybeSingle();if(a)throw a;if(r){const o=r.config||{},c={...o.audio_map||{},[s.alphaKey]:n},{error:l}=await k.from("lesson_sections").update({config:{...o,audio_map:c}}).eq("id",r.id);if(l)throw l}}return s.lessonId&&await Ue(s.lessonId),n}async function li(s){const{data:e,error:t}=await k.functions.invoke("tts",{body:s});if(t)throw new Error(t.message);if(e?.error)throw new Error(String(e.error));return{done:Number(e?.done??0),urls:e?.urls??{},errors:e?.errors??[]}}async function jn(){const[s,e,t,i,n]=await Promise.all([k.from("levels").select("*").order("sort").order("number"),k.from("modules").select("*").order("sort").order("number"),k.from("chapters").select("*").order("sort").order("number"),k.from("lessons").select("*").order("sort").order("number"),k.from("characters").select("*").order("id")]);if(s.error)throw s.error;return{levels:s.data??[],modules:e.data??[],chapters:t.data??[],lessons:i.data??[],characters:n.data??[]}}async function Bc(){const[s,e]=await Promise.all([k.from("islamic_sources").select("*").order("created_at",{ascending:!1}),k.from("content_source_links").select("*").order("id",{ascending:!1})]);if(s.error)throw s.error;return{sources:s.data??[],links:e.data??[]}}async function Fc(){const[s,e]=await Promise.all([k.from("languages").select("*").order("sort"),k.from("translations").select("*").order("updated_at",{ascending:!1}).limit(150)]);if(s.error)throw s.error;return{languages:s.data??[],translations:e.data??[]}}async function Wc(){const[s,e,t,i,n,r,a,o]=await Promise.all([k.from("profiles").select("*").order("xp",{ascending:!1}).limit(100),k.from("levels").select("id",{count:"exact",head:!0}),k.from("modules").select("id",{count:"exact",head:!0}),k.from("chapters").select("id",{count:"exact",head:!0}),k.from("lessons").select("id",{count:"exact",head:!0}),k.from("words").select("id",{count:"exact",head:!0}),k.from("exercises").select("id",{count:"exact",head:!0}),k.from("islamic_sources").select("id",{count:"exact",head:!0}).eq("verification_status","verified")]);return{profiles:s.data??[],counts:{levels:e.count??0,modules:t.count??0,chapters:i.count??0,lessons:n.count??0,words:r.count??0,exercises:a.count??0,verifiedSources:o.count??0}}}async function Hc(s,e){const{error:t}=await k.from("profiles").update({role:e}).eq("id",s);if(t)throw t}const zc=new Set(["ar2ru","ru2ar","listen_pick","build_sentence","fill_blank","compose_sentence","matching","grammar_choice","dialog_comprehension","reading_comprehension","translate_sentence","writing_prompt","letter_forms","harakat_drill","syllable_reading","dictation","pronunciation_repeat"]),Vc=new Set(["listening","speaking","reading","writing","grammar_vocab"]),Kc=new Set(["noun","verb","adj","pronoun","preposition","particle","numeral","phrase","letter"]);function Gc(s){const e=s.replace(/\r\n/g,`
`).split(`
`).map(a=>a.trim()).filter(a=>a.length>0);if(e.length<2)return[];const t=e[0],i=t.split(";").length>t.split(",").length?";":",",n=a=>{const o=[];let c="",l=!1;for(let d=0;d<a.length;d++){const u=a[d];u==='"'?l&&a[d+1]==='"'?(c+='"',d++):l=!l:u===i&&!l?(o.push(c.trim()),c=""):c+=u}return o.push(c.trim()),o},r=n(t).map(a=>a.replace(/^\uFEFF/,"").trim());return e.slice(1).map(a=>{const o=n(a),c={};return r.forEach((l,d)=>{l&&(c[l]=o[d]??"")}),c})}function Jc(s,e,t){let i=[];if(e==="json"){const a=JSON.parse(t);if(!Array.isArray(a))throw new Error("JSON должен быть массивом объектов: [ { ... }, { ... } ]");i=a}else if(i=Gc(t),!i.length)throw new Error("CSV пуст или не содержит строки заголовков и данных");const n=i.map((a,o)=>{const c=[],l=o+1;if(s==="words"){const g=String(a.ar_vocalized??a.ar??"").trim(),b=String(a.ru??"").trim(),y=String(a.part_of_speech??"").trim()||null,_=String(a.gender??"").trim()||null;return g?/[\u0600-\u06FF]/.test(g)||c.push("Поле ar_vocalized не содержит арабских букв"):c.push("Отсутствует арабское слово с огласовками (ar_vocalized)"),b||c.push("Отсутствует русский перевод (ru)"),y&&!Kc.has(y)&&c.push(`Недопустимая часть речи: ${y}`),_&&_!=="m"&&_!=="f"&&c.push("Пол (gender) должен быть m, f или пустым"),{rowNum:l,valid:c.length===0,errors:c,summaryAr:g||"—",summaryRu:b||"—",normalized:{ar_vocalized:g,ru:b,transcription:String(a.transcription??"").trim()||null,part_of_speech:y,gender:_,plural_ar:String(a.plural_ar??"").trim()||null,root:String(a.root??"").trim()||null,grammar_notes:String(a.grammar_notes??"").trim()||null,tts_hint:String(a.tts_hint??"").trim()||null,status:a.status==="published"||a.status==="reviewed"?a.status:"published"}}}if(s==="dialog_lines"){const g=String(a.ar_vocalized??a.ar??"").trim(),b=String(a.ru??"").trim(),y=String(a.speaker_slot??"a").trim(),_=String(a.voice??"m").trim();return g||c.push("Отсутствует арабская реплика (ar_vocalized)"),b||c.push("Отсутствует русский перевод реплики (ru)"),["a","b","c","narrator"].includes(y)||c.push("speaker_slot должен быть a, b, c или narrator"),_!=="m"&&_!=="f"&&c.push("voice должен быть m или f"),{rowNum:l,valid:c.length===0,errors:c,summaryAr:g||"—",summaryRu:b||"—",normalized:{speaker_slot:y,speaker_name_ar:String(a.speaker_name_ar??"").trim()||null,voice:_,ar_vocalized:g,ru:b,tts_hint:String(a.tts_hint??"").trim()||null,sort:Number(a.sort??l)}}}const d=String(a.type??"").trim(),u=String(a.skill??"grammar_vocab").trim(),m=String(a.prompt_ru??"").trim(),h=String(a.prompt_ar??"").trim()||null;let f={};if(zc.has(d)||c.push(`Неизвестный тип упражнения: "${d}"`),Vc.has(u)||c.push(`Неизвестный навык (skill): "${u}"`),m||c.push("Отсутствует формулировка задания (prompt_ru)"),typeof a.payload=="object"&&a.payload!==null)f=a.payload;else if(typeof a.payload=="string"&&a.payload.trim())try{f=JSON.parse(a.payload)}catch{c.push("Поле payload содержит некорректный JSON")}else typeof a.options=="string"&&a.options.trim()&&(f={options:a.options.split("|").map(g=>g.trim()),correct:Number(a.correct??0)});return{rowNum:l,valid:c.length===0,errors:c,summaryAr:h||d,summaryRu:m||"—",normalized:{type:d,skill:u,prompt_ru:m,prompt_ar:h,payload:f,explanation:String(a.explanation??"").trim()||null,difficulty:Number(a.difficulty??1),status:"published",sort:Number(a.sort??l)}}}),r=n.filter(a=>a.valid).length;return{kind:s,total:n.length,validCount:r,errorCount:n.length-r,rows:n}}async function Qc(s,e,t){if(t.errorCount>0)throw new Error("Импорт заблокирован: сначала исправьте строки с ошибками в предпросмотре");const i=t.rows.map(a=>a.normalized);if(!i.length)return 0;if(t.kind==="words"){const{data:a,error:o}=await k.from("words").insert(i).select("id");if(o)throw o;const c=(a??[]).map((l,d)=>({lesson_id:s,word_id:l.id,is_new:!0,sort:d+1}));if(c.length){const{error:l}=await k.from("lesson_words").insert(c);if(l)throw l}return await Ue(s),c.length}if(t.kind==="dialog_lines"){const a=i.map(c=>({...c,lesson_id:s,section_id:e})),{error:o}=await k.from("dialog_lines").insert(a);if(o)throw o;return await Ue(s),a.length}const n=i.map(a=>({...a,lesson_id:s,section_id:e})),{error:r}=await k.from("exercises").insert(n);if(r)throw r;return await Ue(s),n.length}function Ot(s){return s?s.includes("/human/")?'<span class="badge ok">🎙 Живой голос диктора</span>':s.includes("/quran/")?'<span class="badge ok">🕌 Чтец Корана</span>':s.includes("/el/")?'<span class="badge ok">⚡ ИИ (ElevenLabs v4)</span>':'<span class="badge">⚡ ИИ (Azure Neural)</span>':'<span class="badge warn">Нет аудио</span>'}class Yc{recorder=new Lr;clip=null;timerHandle=null;elapsedSec=0;open(e,t){this.close();const i=document.createElement("div");i.className="studio-backdrop",i.id="arabic-room-audio-studio";let n=e.defaultGender==="f"?"el:brtiSvnurnJNVsq4iW0N":"el:TL2AdQgi37ZHBi9kafrE",r="-12%",a=e.currentTtsHint??"",o="",c=!1;const l=()=>{i.innerHTML=`
        <div class="card studio-modal" role="dialog" aria-modal="true">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <div class="row" style="gap:8px">
              <span style="font-size:20px">🎙</span>
              <b>Аудиостудия: ${p(e.label)}</b>
              ${Ot(e.currentAudioUrl)}
            </div>
            <button type="button" class="btn outline sm" id="studio-close">✕ Закрыть</button>
          </div>

          <div class="studio-ar-preview">
            <div class="ar" style="font-size:28px">${p(e.arText)}</div>
            ${e.currentAudioUrl?`<button type="button" class="btn outline sm" id="studio-play-current">
                     ${ee} <span>Прослушать текущую запись</span>
                   </button>`:""}
          </div>

          ${o?`<div class="studio-status">${p(o)}</div>`:""}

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
                  <audio controls src="${p(this.clip.url)}" style="width:100%;height:38px"></audio>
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
                    value="${p(a)}"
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
                      ${oi.map(f=>`<option value="${p(f.id)}" ${f.id===n?"selected":""}>${p(f.label)}</option>`).join("")}
                    </select>
                    <button type="button" class="btn outline sm" id="studio-audition-voice" title="Послушать образец голоса диктора">
                      ${ee} Образец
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
      `,i.querySelector("#studio-close")?.addEventListener("click",()=>this.close()),i.querySelector("#studio-play-current")?.addEventListener("click",()=>{e.currentAudioUrl&&z.speakArabic(e.arText,e.defaultGender||"m",e.currentAudioUrl,!1)});const d=i.querySelector("#studio-tts-hint");d?.addEventListener("input",()=>{a=d.value}),i.querySelector("#ins-ana")?.addEventListener("click",()=>{a=(a?a+" ":"")+"{ph:ˈʔa.na|أَنَا}",l()}),i.querySelector("#ins-break")?.addEventListener("click",()=>{a=a+"{br:240}",l()}),i.querySelector("#ins-clear")?.addEventListener("click",()=>{a="",l()});const u=i.querySelector("#studio-voice-sel");u?.addEventListener("change",()=>{n=u.value}),i.querySelector("#studio-audition-voice")?.addEventListener("click",()=>{const f=oi.find(g=>g.id===n);f&&z.speakArabic("",f.gender,f.sampleUrl,!1)});const m=i.querySelector("#studio-rate-sel");m?.addEventListener("change",()=>{r=m.value}),i.querySelector("#studio-rec-btn")?.addEventListener("click",async()=>{if(this.recorder.isRecording){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null);try{o="Обработка и нормализация WAV…",l(),this.clip=await this.recorder.stop(),o="Запись готова! Прослушайте её ниже и нажмите «Сохранить живую запись в урок»."}catch(f){o=`Ошибка обработки записи: ${f.message}`}l();return}try{z.stop(),await this.recorder.start(),this.elapsedSec=0,o="Идёт запись с микрофона… Произнесите слово или реплику чётко и нажмите «Остановить».",this.timerHandle=window.setInterval(()=>{this.elapsedSec++,l()},1e3),l()}catch(f){o=`Не удалось получить доступ к микрофону: ${f.message}`,l()}}),i.querySelector("#studio-save-mic")?.addEventListener("click",async()=>{if(this.clip){c=!0,o="Загрузка живой записи WAV в Supabase Storage…",l();try{const f=await Pn({fileOrBlob:this.clip.blob,ext:"wav",contentType:"audio/wav",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=f,o="✓ Живая запись диктора сохранена и подключена к уроку!",c=!1,l(),t(f)}catch(f){c=!1,o=`Ошибка сохранения: ${f.message}`,l()}}});const h=i.querySelector("#studio-file-input");h?.addEventListener("change",async()=>{const f=h.files?.[0];if(f){c=!0,o=`Загрузка файла «${f.name}» в Supabase Storage…`,l();try{const g=(f.name.split(".").pop()||"mp3").toLowerCase(),b=await Pn({fileOrBlob:f,ext:g,contentType:f.type||"audio/mpeg",targetKind:e.kind,targetId:e.id,lessonId:e.lessonId,alphaKey:e.alphaKey});e.currentAudioUrl=b,o="✓ Аудиофайл успешно загружен и привязан к уроку!",c=!1,l(),t(b)}catch(g){c=!1,o=`Ошибка загрузки файла: ${g.message}`,l()}}}),i.querySelector("#studio-run-tts")?.addEventListener("click",async()=>{c=!0,o="Генерация озвучки через облачный Azure Neural TTS…",l();try{const f=`${e.kind}:${e.id}`,g=await li({item:f,tts_hint:a,voice_override:n,rate:r});if(g.errors.length)throw new Error(g.errors.join("; "));const b=g.urls[f];b&&(e.currentAudioUrl=b,e.currentTtsHint=a||null,z.speakArabic(e.arText,e.defaultGender||"m",b,!1),t(b)),c=!1,o="✓ Новая озвучка сгенерирована и воспроизводится!",l()}catch(f){c=!1,o=`Ошибка синтеза TTS: ${f.message}`,l()}})};document.body.appendChild(i),l()}close(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null),this.recorder.cancel(),this.clip&&(URL.revokeObjectURL(this.clip.url),this.clip=null),document.getElementById("arabic-room-audio-studio")?.remove()}}const dt=new Yc;class Xc{tab="lesson_studio";selectedLessonId=null;bundle=null;flash=null;dryRunReport=null;importRawText="";importKind="words";importFormat="json";async mount(e,t){const i=t.profile?.role;if(i!=="admin"&&i!=="teacher"){e.innerHTML=`
        <div class="card">
          <h3>Доступ ограничен</h3>
          <p class="small muted">
            Административная панель и Аудиостудия доступны только пользователям с ролью <b>Администратор</b> или <b>Преподаватель</b>.
            Войдите в разделе «Личный кабинет» и активируйте роль Администратора (для первого владельца проекта).
          </p>
        </div>
      `;return}const n=i==="admin";e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели управления…</p></div>';try{const r=await jn();if(!this.selectedLessonId&&r.lessons.length>0){const o=r.lessons.find(c=>c.lesson_type==="standard")||r.lessons[0];this.selectedLessonId=o.id}const a=async()=>{const o=await jn(),c=[["lesson_studio","🎙 Редактор урока и Аудиостудия",!0],["tree","📚 Структура программы",n],["sources","🕌 Исламские источники",n],["translations","🌍 Переводы",n],["import","📥 Массовый импорт (Dry-Run)",n],["stats","📊 Статистика и роли",n]];e.innerHTML=`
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
                   <b>${p(this.flash)}</b>
                 </div>`:""}

          <nav class="lesson-tabs" style="margin-top:8px;margin-bottom:16px">
            ${c.filter(([,,d])=>d).map(([d,u])=>`<button type="button" class="ltab ${this.tab===d?"active":""}" data-admin-tab="${d}">${u}</button>`).join("")}
          </nav>

          <div id="admin-tab-slot"></div>
        `,e.querySelector("#adm-goto-exams")?.addEventListener("click",()=>t.onOpenExamsManager?.()),e.querySelector("#adm-goto-live")?.addEventListener("click",()=>t.onOpenLiveConfig?.()),e.querySelector("#adm-goto-settings")?.addEventListener("click",()=>t.onOpenPlatformSettings?.()),e.querySelectorAll("[data-admin-tab]").forEach(d=>{d.addEventListener("click",()=>{z.stop(),this.tab=d.dataset.adminTab||"lesson_studio",this.flash=null,a()})});const l=e.querySelector("#admin-tab-slot");l&&(this.tab==="lesson_studio"?await this.renderLessonStudioTab(l,o,n,t,a):this.tab==="tree"?this.renderTreeTab(l,o,t,a):this.tab==="sources"?await this.renderSourcesTab(l,o.lessons,t.profile?.id||null,a):this.tab==="translations"?await this.renderTranslationsTab(l,a):this.tab==="import"?this.renderImportTab(l,o.lessons,t,a):this.tab==="stats"&&await this.renderStatsTab(l,t.profile?.id||"",a))};await a()}catch(r){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки админ-панели: ${p(r.message)}</p></div>`}}async renderLessonStudioTab(e,t,i,n,r){if(!t.lessons.length){e.innerHTML='<div class="card"><p class="muted">Сначала создайте первый урок во вкладке «Структура программы».</p></div>';return}const a=t.lessons.find(h=>h.id===this.selectedLessonId)||t.lessons[0];this.selectedLessonId=a.id,this.bundle=await vi(a,!0);const o=this.bundle,l=o.sections.find(h=>h.kind==="alphabet")?.config?.audio_map||{};e.innerHTML=`
      <!-- Панель выбора урока и пакетной озвучки + сравнение дикторов Фусхи -->
      <div class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="field" style="margin:0">
            <label class="small muted" style="font-weight:700">Выберите урок для редактирования и озвучки:</label>
            <select id="adm-lesson-picker" class="admin-select">
              ${t.lessons.map(h=>`<option value="${h.id}" ${h.id===a.id?"selected":""}>[${h.status.toUpperCase()}] #${h.id} · ${p(h.title)}</option>`).join("")}
            </select>
          </div>

          <div class="row">
            ${i?`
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
            ${oi.map(h=>`
              <div class="row" style="justify-content:space-between;padding:10px 12px;border-radius:12px;background:var(--bg);border:1px solid var(--border)">
                <span class="small" style="font-weight:600">${p(h.label)}</span>
                <button type="button" class="btn outline sm" data-audition-url="${p(h.sampleUrl)}">${ee} Слушать</button>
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
                <button type="button" class="icon-btn" data-quick-play="${p(f)}" title="Слушать">${ee}</button>
                <span class="ar" style="font-size:24px;padding:0 4px">${p(h)}</span>
                ${f.includes("/human/")?'<span class="badge ok">🎙</span>':""}
                <button type="button" class="btn gold sm" data-open-alpha-studio="${p(h)}" data-alpha-url="${p(f)}">🎙</button>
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
                  ${Ot(h.audio_url)}
                  ${h.tts_hint?`<span class="badge" title="${p(h.tts_hint)}">🔧 Настроена фонетика TTS</span>`:""}
                </div>
                <div class="ar" style="font-size:25px;text-align:right;width:100%">${p(h.ar_vocalized)}</div>
                <div class="small muted">${p(h.ru)}</div>
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-line="${h.id}" title="Слушать текущую запись">${ee}</button>
                <button type="button" class="btn gold sm" data-studio-line="${h.id}">🎙 Аудиостудия</button>
                ${i?`<button type="button" class="btn outline sm" data-del-line="${h.id}" title="Удалить реплику">✕</button>`:""}
              </div>
            </div>
          `).join("")}
        </div>

        ${i?`
          <details style="margin-top:14px">
            <summary class="btn outline sm">+ Добавить новую реплику в урок</summary>
            <form id="form-add-line" class="admin-form-box">
              <div class="grid" style="margin-top:0">
                <div class="field">
                  <label class="small">Раздел диалога</label>
                  <select name="section_id" class="admin-select">
                    <option value="">Без привязки к сцене</option>
                    ${o.sections.filter(h=>h.kind==="dialog"||h.kind==="text").map(h=>`<option value="${h.id}">${p(h.title)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label class="small">Персонаж</label>
                  <select name="character_id" class="admin-select">
                    <option value="">—</option>
                    ${t.characters.map(h=>`<option value="${h.id}" data-gender="${h.gender}">${p(h.name_ru)} (${p(h.name_ar)})</option>`).join("")}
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
                  ${h.part_of_speech?`<span class="badge">${p(bi(h.part_of_speech))}</span>`:""}
                  ${h.root?`<span class="badge ar">${p(h.root)}</span>`:""}
                  ${Ot(h.audio_url)}
                </div>
                <div class="row" style="gap:12px">
                  <span class="ar" style="font-size:27px;color:var(--brand)">${p(h.ar_vocalized)}</span>
                  <span>— <b>${p(h.ru)}</b></span>
                  ${h.transcription?`<span class="small muted">[${p(h.transcription)}]</span>`:""}
                </div>
                ${h.examples.length?`<div class="small muted" style="margin-top:4px">
                         Примеры:
                         ${h.examples.map(f=>`<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px">
                                  <span class="ar" style="font-size:17px">${p(f.ar_vocalized)}</span>
                                  <button type="button" class="seg-btn" data-studio-we="${f.id}" data-we-ar="${p(f.ar_vocalized)}" data-we-url="${p(f.audio_url||"")}">🎙 пример</button>
                                </span>`).join("")}
                       </div>`:""}
              </div>
              <div class="row">
                <button type="button" class="icon-btn" data-play-word="${h.id}" title="Слушать слово">${ee}</button>
                <button type="button" class="btn gold sm" data-studio-word="${h.id}">🎙 Аудиостудия</button>
              </div>
            </div>
          `).join("")}
        </div>

        ${i?`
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
                  <span class="badge">${p(h.type)} · ${p(h.skill)}</span>
                  ${h.audio_url?Ot(h.audio_url):""}
                </div>
                <div style="font-weight:700">${p(h.prompt_ru)}</div>
                ${h.prompt_ar?`<div class="ar" style="font-size:21px">${p(h.prompt_ar)}</div>`:""}
              </div>
              <div class="row">
                ${h.audio_url?`<button type="button" class="icon-btn" data-quick-play="${p(h.audio_url)}">${ee}</button>`:""}
                <button type="button" class="btn gold sm" data-studio-ex="${h.id}">🎙 Аудио</button>
              </div>
            </div>
          `).join("")}
        </div>

        ${i?`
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
    `;const d=e.querySelector("#adm-lesson-picker");d?.addEventListener("change",()=>{this.selectedLessonId=Number(d.value),r()});const u=e.querySelector("#adm-lesson-status");u?.addEventListener("change",async()=>{const h=u.value,{error:f}=await k.from("lessons").update({status:h}).eq("id",a.id);f?this.flash=`Публикация отклонена БД (проверьте верификацию исламских источников!): ${f.message}`:(this.flash=`Статус урока обновлён на «${h}».`,await n.onCurriculumChanged()),r()});const m=async h=>{this.flash="Запущена облачная озвучка урока через Azure Neural TTS… Пожалуйста, подождите 10–20 секунд.",await r();try{const f=await li({lesson_id:a.id,force:h});this.flash=f.errors.length?`Озвучено: ${f.done}, ошибки: ${f.errors.join("; ")}`:`✓ Успешно озвучено элементов урока: ${f.done}!`,await n.onCurriculumChanged()}catch(f){this.flash=`Ошибка пакетной озвучки: ${f.message}`}await r()};e.querySelector("#adm-tts-missing")?.addEventListener("click",()=>m(!1)),e.querySelector("#adm-tts-force")?.addEventListener("click",()=>m(!0)),e.querySelectorAll("[data-audition-url]").forEach(h=>{h.addEventListener("click",()=>{z.speakArabic("","m",h.dataset.auditionUrl||null,!1)})}),e.querySelectorAll("[data-quick-play]").forEach(h=>{h.addEventListener("click",()=>{z.speakArabic("","m",h.dataset.quickPlay||null,!1)})}),e.querySelectorAll("[data-open-alpha-studio]").forEach(h=>{h.addEventListener("click",()=>{const f=h.dataset.openAlphaStudio||"",g=h.dataset.alphaUrl||null;dt.open({kind:"alpha",id:`l${a.id}_${f}`,label:`Буква / слог «${f}»`,arText:f,currentAudioUrl:g,lessonId:a.id,alphaKey:f},async()=>{await n.onCurriculumChanged(),r()})})}),e.querySelectorAll("[data-play-line]").forEach(h=>{h.addEventListener("click",()=>{const f=o.lines.find(g=>g.id===Number(h.dataset.playLine));f&&z.speakArabic(f.ar_vocalized,f.voice,f.audio_url)})}),e.querySelectorAll("[data-studio-line]").forEach(h=>{h.addEventListener("click",()=>{const f=o.lines.find(g=>g.id===Number(h.dataset.studioLine));f&&dt.open({kind:"l",id:f.id,label:`Реплика #${f.sort}`,arText:f.ar_vocalized,currentAudioUrl:f.audio_url,currentTtsHint:f.tts_hint,defaultGender:f.voice,lessonId:a.id},async()=>{await n.onCurriculumChanged(),r()})})}),e.querySelectorAll("[data-del-line]").forEach(h=>{h.addEventListener("click",async()=>{const f=Number(h.dataset.delLine);await k.from("dialog_lines").delete().eq("id",f),await Ue(a.id),this.flash="Реплика удалена.",r()})}),e.querySelectorAll("[data-play-word]").forEach(h=>{h.addEventListener("click",()=>{const f=o.words.find(g=>g.id===Number(h.dataset.playWord));f&&z.speakArabic(f.ar_vocalized,"m",f.audio_url)})}),e.querySelectorAll("[data-studio-word]").forEach(h=>{h.addEventListener("click",()=>{const f=o.words.find(g=>g.id===Number(h.dataset.studioWord));f&&dt.open({kind:"w",id:f.id,label:`Слово «${f.ru}»`,arText:f.ar_vocalized,currentAudioUrl:f.audio_url,currentTtsHint:f.tts_hint,defaultGender:"m",lessonId:a.id},async()=>{await n.onCurriculumChanged(),r()})})}),e.querySelectorAll("[data-studio-we]").forEach(h=>{h.addEventListener("click",()=>{const f=Number(h.dataset.studioWe),g=h.dataset.weAr||"",b=h.dataset.weUrl||null;dt.open({kind:"we",id:f,label:"Пример к слову",arText:g,currentAudioUrl:b,defaultGender:"m",lessonId:a.id},async()=>{await n.onCurriculumChanged(),r()})})}),e.querySelectorAll("[data-studio-ex]").forEach(h=>{h.addEventListener("click",()=>{const f=o.exercises.find(b=>b.id===Number(h.dataset.studioEx));if(!f)return;const g=String(f.payload?.tts_text||f.prompt_ar||"");dt.open({kind:"ex",id:f.id,label:`Упражнение #${f.sort}`,arText:g||f.prompt_ru,currentAudioUrl:f.audio_url,currentTtsHint:typeof f.payload?.tts_text=="string"?f.payload.tts_text:null,defaultGender:"m",lessonId:a.id},async()=>{await n.onCurriculumChanged(),r()})})}),e.querySelector("#form-add-line")?.addEventListener("submit",async h=>{h.preventDefault();const f=new FormData(h.currentTarget),g=(o.lines[o.lines.length-1]?.sort??0)+1,{error:b}=await k.from("dialog_lines").insert({lesson_id:a.id,section_id:f.get("section_id")?Number(f.get("section_id")):null,character_id:f.get("character_id")?Number(f.get("character_id")):null,speaker_slot:String(f.get("speaker_slot")||"a"),voice:String(f.get("voice")||"m"),ar_vocalized:String(f.get("ar_vocalized")||"").trim(),ru:String(f.get("ru")||"").trim(),tts_hint:String(f.get("tts_hint")||"").trim()||null,sort:g});this.flash=b?`Ошибка: ${b.message}`:"✓ Реплика добавлена в урок!",b||await Ue(a.id),r()}),e.querySelector("#form-add-word")?.addEventListener("submit",async h=>{h.preventDefault();const f=new FormData(h.currentTarget),{data:g,error:b}=await k.from("words").insert({ar_vocalized:String(f.get("ar_vocalized")||"").trim(),ru:String(f.get("ru")||"").trim(),transcription:String(f.get("transcription")||"").trim()||null,root:String(f.get("root")||"").trim()||null,plural_ar:String(f.get("plural_ar")||"").trim()||null,part_of_speech:String(f.get("part_of_speech")||"noun"),gender:String(f.get("gender")||"")||null,grammar_notes:String(f.get("grammar_notes")||"").trim()||null,status:"published"}).select("id").single();if(b||!g){this.flash=`Ошибка сохранения слова: ${b?.message||""}`,r();return}await k.from("lesson_words").insert({lesson_id:a.id,word_id:g.id,is_new:!0,sort:o.words.length+1}),await Ue(a.id),this.flash="✓ Слово добавлено в словарь урока!",r()}),e.querySelector("#form-add-ex")?.addEventListener("submit",async h=>{h.preventDefault();const f=new FormData(h.currentTarget),g=String(f.get("options_pipe")||"").split("|").map(S=>S.trim()).filter(Boolean),b=String(f.get("type")||"ar2ru"),y=String(f.get("prompt_ar")||"").trim()||null,_={options:g,correct:0};b==="listen_pick"&&y&&(_.tts_text=y);const{error:w}=await k.from("exercises").insert({lesson_id:a.id,type:b,skill:String(f.get("skill")||"grammar_vocab"),prompt_ru:String(f.get("prompt_ru")||"").trim(),prompt_ar:b==="listen_pick"?null:y,payload:_,explanation:String(f.get("explanation")||"").trim()||null,status:"published",sort:o.exercises.length+1});this.flash=w?`Ошибка: ${w.message}`:"✓ Упражнение создано!",w||await Ue(a.id),r()})}renderTreeTab(e,t,i,n){e.innerHTML=`
      <div class="grid" style="margin-top:0;margin-bottom:18px">
        <!-- Создание Модуля -->
        <form id="form-create-module" class="card">
          <h3 style="margin-top:0">+ Новый модуль</h3>
          <div class="field">
            <label class="small">Уровень</label>
            <select name="level_id" class="admin-select" required>
              ${t.levels.map(r=>`<option value="${r.id}">${p(r.title)}</option>`).join("")}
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
              ${t.modules.map(r=>`<option value="${r.id}">${p(r.title)}</option>`).join("")}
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
              ${t.chapters.map(r=>`<option value="${r.id}">${p(r.title)}</option>`).join("")}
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
          ${t.levels.map(r=>{const a=t.modules.filter(o=>o.level_id===r.id);return`
                <div style="padding:12px 14px;border-radius:14px;background:var(--bg);border:1px solid var(--border)">
                  <div class="row" style="justify-content:space-between;gap:10px">
                    <div class="row" style="gap:8px">
                      <b>${p(r.title)} (${p(r.code)})</b>
                      <span class="badge ${r.status==="published"?"ok":"warn"}">
                        ${r.status==="published"?"Виден ученикам":"Скрыт от учеников"}
                      </span>
                    </div>
                    <select class="admin-select" data-lv-status="${r.id}" data-lv-title="${p(r.title)}" style="width:auto">
                      <option value="draft" ${r.status==="draft"?"selected":""}>Скрыт от учеников (draft)</option>
                      <option value="published" ${r.status==="published"?"selected":""}>Виден ученикам (published)</option>
                    </select>
                  </div>
                  ${a.map(o=>{const c=t.chapters.filter(l=>l.module_id===o.id);return`
                        <div style="margin:8px 0 0 16px;padding-left:12px;border-left:2px solid var(--brand)">
                          <div style="font-weight:700">${p(o.title)} <span class="badge">${o.status}</span></div>
                          ${c.map(l=>{const d=t.lessons.filter(u=>u.chapter_id===l.id);return`
                                <div class="small" style="margin:6px 0 0 12px">
                                  <span class="muted">${p(l.title)}:</span>
                                  ${d.map(u=>`<button type="button" class="seg-btn" style="margin:3px" data-jump-lesson="${u.id}">
                                           ${p(u.title)} [${u.status}]
                                         </button>`).join("")}
                                </div>
                              `}).join("")}
                        </div>
                      `}).join("")}
                </div>
              `}).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-lv-status]").forEach(r=>{r.addEventListener("change",async()=>{const a=r.value,o=r.dataset.lvTitle||"Уровень";await k.from("levels").update({status:a}).eq("id",Number(r.dataset.lvStatus)),navigator.serviceWorker?.controller?.postMessage("clear-api"),this.flash=a==="published"?`✓ «${o}» включён: его модули, уроки, словарь и экзамены снова видны ученикам.`:`✓ «${o}» временно отключён: его модули, уроки, словарь и экзамены полностью скрыты от учеников.`,await i.onCurriculumChanged(),n()})}),e.querySelectorAll("[data-jump-lesson]").forEach(r=>{r.addEventListener("click",()=>{this.selectedLessonId=Number(r.dataset.jumpLesson),this.tab="lesson_studio",n()})}),e.querySelector("#form-create-module")?.addEventListener("submit",async r=>{r.preventDefault();const a=new FormData(r.currentTarget),o=Number(a.get("number")||1),{error:c}=await k.from("modules").insert({level_id:Number(a.get("level_id")),number:o,title:String(a.get("title")||"").trim(),title_ar:String(a.get("title_ar")||"").trim()||null,status:String(a.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Модуль создан!",await i.onCurriculumChanged(),n()}),e.querySelector("#form-create-chapter")?.addEventListener("submit",async r=>{r.preventDefault();const a=new FormData(r.currentTarget),o=Number(a.get("number")||1),{error:c}=await k.from("chapters").insert({module_id:Number(a.get("module_id")),number:o,title:String(a.get("title")||"").trim(),theme:String(a.get("theme")||"").trim()||null,status:String(a.get("status")||"draft"),sort:o});this.flash=c?`Ошибка: ${c.message}`:"✓ Глава создана!",await i.onCurriculumChanged(),n()}),e.querySelector("#form-create-lesson")?.addEventListener("submit",async r=>{r.preventDefault();const a=new FormData(r.currentTarget),o=Number(a.get("number")||1),c=String(a.get("lesson_type")||"standard"),{data:l,error:d}=await k.from("lessons").insert({chapter_id:Number(a.get("chapter_id")),number:o,title:String(a.get("title")||"").trim(),title_ar:String(a.get("title_ar")||"").trim()||null,lesson_type:c,status:"draft",sort:o}).select("id").single();if(d||!l){this.flash=`Ошибка: ${d?.message||""}`,n();return}await k.from("lesson_sections").insert([{lesson_id:l.id,kind:c==="alphabet"?"alphabet":"dialog",title:"Основной раздел",sort:1},{lesson_id:l.id,kind:"vocabulary",title:"Словарь урока",sort:2},{lesson_id:l.id,kind:"grammar",title:"Грамматика",sort:3},{lesson_id:l.id,kind:"exercises",title:"Упражнения",sort:4},{lesson_id:l.id,kind:"final_check",title:"Итоговая проверка",sort:5}]),this.selectedLessonId=l.id,this.tab="lesson_studio",this.flash="✓ Новый урок и его разделы созданы! Теперь можно наполнять его в редакторе.",await i.onCurriculumChanged(),n()})}async renderSourcesTab(e,t,i,n){const{sources:r,links:a}=await Bc();e.innerHTML=`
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
                ${t.map(o=>`<option value="${o.id}">#${o.id} · ${p(o.title)}</option>`).join("")}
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
        ${r.map(o=>{const c=a.filter(d=>d.source_id===o.id).map(d=>t.find(u=>u.id===d.lesson_id)?.title||`Урок #${d.lesson_id}`),l=o.source_type==="quran"&&o.surah_number&&o.ayah_from?`${String(o.surah_number).padStart(3,"0")}${String(o.ayah_from).padStart(3,"0")}`:null;return`
              <article class="card">
                <div class="row" style="justify-content:space-between">
                  <div class="row" style="gap:8px">
                    <span class="badge ${o.verification_status==="verified"?"ok":"warn"}">
                      ${o.verification_status==="verified"?"✓ Проверено редактором":o.verification_status.toUpperCase()}
                    </span>
                    <span class="badge">${p(o.source_type)}</span>
                    ${Ot(o.audio_url)}
                  </div>
                  <div class="row">
                    ${o.audio_url?`<button type="button" class="icon-btn" data-play-src="${p(o.audio_url)}">${ee}</button>`:""}
                    ${l?`<button type="button" class="btn outline sm" data-mirror-husary="${p(o.id)}" data-ayah-code="${l}">
                             🕌 Загрузить чтение аль-Хусари (${l})
                           </button>`:""}
                    <button type="button" class="btn gold sm" data-studio-src="${p(o.id)}">🎙 Загрузить запись</button>
                  </div>
                </div>

                <h3 style="margin:8px 0 4px">${p(o.title)}</h3>
                <div class="ar" style="font-size:24px;margin:6px 0">${p(o.ar_text)}</div>
                <div class="small">«${p(o.ru_translation)}»</div>
                <div class="small muted" style="margin-top:6px">
                  ${o.source_type==="quran"?`Сура ${o.surah_number} «${p(o.surah_name_ru||"")}», аят ${o.ayah_from}`:`Сборник: ${p(o.collection_name||"—")} № ${p(o.hadith_number||"—")} (${p(o.authenticity_grade||"—")})`}
                  ${c.length?` · Привязан к: <b>${p(c.join(", "))}</b>`:""}
                </div>

                <!-- 6 обязательных пунктов проверки редактора (п. 9.6 ТЗ) -->
                <details style="margin-top:12px">
                  <summary class="small" style="cursor:pointer;font-weight:700;color:var(--brand)">
                    📋 Лист редакционной проверки (6 пунктов ТЗ п. 9.6) и утверждение публикации
                  </summary>
                  <form class="admin-form-box" data-verify-form="${p(o.id)}">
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
                      <input name="reviewer_notes" required value="${p(o.reviewer_notes||"")}" placeholder="Сверено по первоисточнику, одобрено к публикации." />
                    </div>
                    <div class="row">
                      <button type="submit" class="btn sm">✓ Подтвердить проверку (Verified)</button>
                      <button type="button" class="btn outline sm" data-set-draft="${p(o.id)}">Вернуть в Draft</button>
                    </div>
                  </form>
                </details>
              </article>
            `}).join("")}
      </div>
    `,e.querySelectorAll("[data-play-src]").forEach(o=>{o.addEventListener("click",()=>{z.speakArabic("","m",o.dataset.playSrc||null,!1)})}),e.querySelectorAll("[data-mirror-husary]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.mirrorHusary||"",l=o.dataset.ayahCode||"";this.flash=`Загрузка записи шейха аль-Хусари (${l}) в наш Supabase Storage…`,await n();try{const d=await li({quran_sources:[{source_id:c,ayah_code:l}]});this.flash=d.errors.length?`Ошибка загрузки: ${d.errors.join("; ")}`:`✓ Запись шейха аль-Хусари (${l}) сохранена в Supabase Storage!`}catch(d){this.flash=`Ошибка: ${d.message}`}await n()})}),e.querySelectorAll("[data-studio-src]").forEach(o=>{o.addEventListener("click",()=>{const c=r.find(l=>l.id===o.dataset.studioSrc);c&&dt.open({kind:"source",id:c.id,label:c.title,arText:c.ar_text,currentAudioUrl:c.audio_url,disableAiTts:c.source_type==="quran"},()=>n())})}),e.querySelectorAll("[data-verify-form]").forEach(o=>{o.addEventListener("submit",async c=>{c.preventDefault();const l=o.dataset.verifyForm||"",d=new FormData(o),{error:u}=await k.from("islamic_sources").update({aqeedah_checked:!0,verification_status:"verified",reviewer_id:i,reviewed_at:new Date().toISOString(),reviewer_notes:String(d.get("reviewer_notes")||"").trim(),updated_at:new Date().toISOString()}).eq("id",l);this.flash=u?`Ошибка верификации: ${u.message}`:"✓ Источник верифицирован и разрешён к публикации!",n()})}),e.querySelectorAll("[data-set-draft]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.setDraft||"",{error:l}=await k.from("islamic_sources").update({verification_status:"draft",updated_at:new Date().toISOString()}).eq("id",c);this.flash=l?`Ошибка: ${l.message}`:"Источник переведён в статус Draft.",n()})}),e.querySelector("#form-add-source")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.currentTarget),d={source_type:String(c.get("source_type")||"quran"),title:String(c.get("title")||"").trim(),ar_text:String(c.get("ar_text")||"").trim(),ru_translation:String(c.get("ru_translation")||"").trim(),surah_number:c.get("surah_number")?Number(c.get("surah_number")):null,surah_name_ru:String(c.get("surah_name_ru")||"").trim()||null,ayah_from:c.get("ayah_from")?Number(c.get("ayah_from")):null,ayah_to:c.get("ayah_from")?Number(c.get("ayah_from")):null,collection_name:String(c.get("collection_name")||"").trim()||null,hadith_number:String(c.get("hadith_number")||"").trim()||null,authenticity_grade:String(c.get("authenticity_grade")||"")||null,bibliography_ref:String(c.get("bibliography_ref")||"").trim()||null,aqeedah_checked:!1,verification_status:"draft"},{data:u,error:m}=await k.from("islamic_sources").insert(d).select("id").single();if(m||!u){this.flash=`Ошибка сохранения источника: ${m?.message||""}`,n();return}const h=Number(c.get("lesson_id")||0);h>0&&await k.from("content_source_links").insert({source_id:u.id,lesson_id:h,target_type:"lesson",target_id:h}),this.flash="✓ Источник добавлен со статусом Draft. Проведите проверку по 6 пунктам для публикации.",n()})}async renderTranslationsTab(e,t){const{languages:i,translations:n}=await Fc();e.innerHTML=`
      <div class="card" style="margin-bottom:16px">
        <h3 style="margin:0 0 8px">🌍 Поддерживаемые языки платформы (п. 10 ТЗ)</h3>
        <div class="row">
          ${i.map(r=>`
            <label class="seg-btn ${r.is_active?"active":""}" style="cursor:pointer">
              <input type="checkbox" data-toggle-lang="${p(r.code)}" ${r.is_active?"checked":""} style="margin-right:6px" />
              ${p(r.name)} (${p(r.code)})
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
              ${i.map(r=>`<option value="${p(r.code)}">${p(r.name)} (${p(r.code)})</option>`).join("")}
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
            ${n.map(r=>`
              <div class="admin-item-row">
                <div>
                  <span class="badge">${p(r.lang)}</span>
                  <span class="badge">${p(r.entity_type)} #${p(r.entity_id)} · ${p(r.field)}</span>
                  <div style="font-weight:700;margin-top:4px">${p(r.text)}</div>
                </div>
                <select
                  class="admin-select"
                  data-tr-entity="${p(r.entity_type)}"
                  data-tr-id="${p(r.entity_id)}"
                  data-tr-field="${p(r.field)}"
                  data-tr-lang="${p(r.lang)}"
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
    `,e.querySelectorAll("[data-toggle-lang]").forEach(r=>{r.addEventListener("change",async()=>{await k.from("languages").update({is_active:r.checked}).eq("code",r.dataset.toggleLang||""),this.flash="Список активных языков обновлён.",t()})}),e.querySelectorAll("[data-tr-entity]").forEach(r=>{r.addEventListener("change",async()=>{await k.from("translations").update({status:r.value,updated_at:new Date().toISOString()}).eq("entity_type",r.dataset.trEntity||"").eq("entity_id",r.dataset.trId||"").eq("field",r.dataset.trField||"").eq("lang",r.dataset.trLang||""),this.flash="Статус перевода обновлён.",t()})}),e.querySelector("#form-add-tr")?.addEventListener("submit",async r=>{r.preventDefault();const a=new FormData(r.currentTarget),{error:o}=await k.from("translations").upsert({lang:String(a.get("lang")),entity_type:String(a.get("entity_type")),entity_id:String(a.get("entity_id")).trim(),field:String(a.get("field")).trim(),text:String(a.get("text")).trim(),status:String(a.get("status")),updated_at:new Date().toISOString()},{onConflict:"entity_type,entity_id,field,lang"});this.flash=o?`Ошибка: ${o.message}`:"✓ Перевод сохранён!",t()})}renderImportTab(e,t,i,n){const r=JSON.stringify([{ar_vocalized:"كِتَابٌ",ru:"книга",transcription:"кита̄бун",part_of_speech:"noun",gender:"m",plural_ar:"كُتُبٌ",root:"ك ت ب"},{ar_vocalized:"قَلَمٌ",ru:"ручка, калям",transcription:"калямун",part_of_speech:"noun",gender:"m",plural_ar:"أَقْلَامٌ",root:"ق ل م"}],null,2),a=`ar_vocalized;ru;transcription;part_of_speech;gender;plural_ar;root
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
              ${t.map(m=>`<option value="${m.id}" ${m.id===this.selectedLessonId?"selected":""}>#${m.id} · ${p(m.title)}</option>`).join("")}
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

        <textarea id="imp-textarea" class="admin-textarea" rows="8" placeholder="Вставьте сюда JSON или CSV...">${p(this.importRawText)}</textarea>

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
                    <td class="ar" style="font-size:20px">${p(m.summaryAr)}</td>
                    <td>${p(m.summaryRu)}</td>
                    <td class="small" style="color:var(--danger)">${p(m.errors.join("; "))}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `:""}
    `;const o=e.querySelector("#imp-lesson"),c=e.querySelector("#imp-kind"),l=e.querySelector("#imp-format"),d=e.querySelector("#imp-textarea");o?.addEventListener("change",()=>{this.selectedLessonId=Number(o.value)}),c?.addEventListener("change",()=>{this.importKind=c.value,this.dryRunReport=null,n()}),l?.addEventListener("change",()=>{this.importFormat=l.value,this.dryRunReport=null,n()}),d?.addEventListener("input",()=>{this.importRawText=d.value}),e.querySelector("#imp-fill-sample")?.addEventListener("click",()=>{this.importKind="words",this.importRawText=this.importFormat==="csv"?a:r,this.dryRunReport=null,n()});const u=e.querySelector("#imp-file");u?.addEventListener("change",async()=>{const m=u.files?.[0];m&&(this.importFormat=m.name.toLowerCase().endsWith(".csv")?"csv":"json",this.importRawText=await m.text(),this.dryRunReport=null,n())}),e.querySelector("#imp-run-dry")?.addEventListener("click",()=>{try{this.dryRunReport=Jc(this.importKind,this.importFormat,this.importRawText),this.flash=null}catch(m){this.dryRunReport=null,this.flash=`Ошибка разбора файла: ${m.message}`}n()}),e.querySelector("#imp-commit")?.addEventListener("click",async()=>{if(!(!this.dryRunReport||!this.selectedLessonId)){try{const m=await Qc(this.selectedLessonId,null,this.dryRunReport);this.flash=`✓ Успешно импортировано записей: ${m}!`,this.dryRunReport=null,await i.onCurriculumChanged()}catch(m){this.flash=`Ошибка записи в БД: ${m.message}`}n()}})}async renderStatsTab(e,t,i){const{profiles:n,counts:r}=await Wc();e.innerHTML=`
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
          ${n.map(a=>`
            <div class="admin-item-row">
              <div>
                <b>${p(a.full_name||"Без имени")}</b>
                <div class="small muted">ID: ${p(a.id.slice(0,8))}… · XP: ${a.xp} · Серия: ${a.streak} дн.</div>
              </div>
              <select class="admin-select" data-role-user="${p(a.id)}" style="width:auto" ${a.id===t?'disabled title="Нельзя снять роль администратора с самого себя"':""}>
                <option value="student" ${a.role==="student"?"selected":""}>Ученик (student)</option>
                <option value="teacher" ${a.role==="teacher"?"selected":""}>Преподаватель (teacher)</option>
                <option value="admin" ${a.role==="admin"?"selected":""}>Администратор (admin)</option>
              </select>
            </div>
          `).join("")}
        </div>
      </section>
    `,e.querySelectorAll("[data-role-user]").forEach(a=>{a.addEventListener("change",async()=>{try{await Hc(a.dataset.roleUser||"",a.value),this.flash="Роль пользователя успешно обновлена."}catch(o){this.flash=`Ошибка изменения роли: ${o.message}`}i()})})}}const Zc=["ض","ص","ث","ق","ف","غ","ع","ه","خ","ح","ج","د","ش","س","ي","ب","ل","ا","أ","إ","ت","ن","م","ك","ط","ئ","ء","ؤ","ر","ى","ة","و","ز","ظ","ذ"],ed=[{label:"ـَ",char:"َ",title:"Фатха"},{label:"ـِ",char:"ِ",title:"Кясра"},{label:"ـُ",char:"ُ",title:"Дамма"},{label:"ـْ",char:"ْ",title:"Сукун"},{label:"ـّ",char:"ّ",title:"Шадда"},{label:"ـً",char:"ً",title:"Танвин фатх"},{label:"ـٍ",char:"ٍ",title:"Танвин кяср"},{label:"ـٌ",char:"ٌ",title:"Танвин дамм"}];function Ks(s){const e=[...s];for(let t=e.length-1;t>0;t--){const i=Math.floor(Math.random()*(t+1));[e[t],e[i]]=[e[i],e[t]]}return e}function At(s){return/[\u0600-\u06FF]/.test(s)}const td={ar2ru:"Словарь: арабский → русский",ru2ar:"Словарь: русский → арабский",listen_pick:"Аудирование",build_sentence:"Сборка предложения",fill_blank:"Восстановление пропуска",compose_sentence:"Составление фразы по ситуации",matching:"Установление соответствий",grammar_choice:"Грамматика",dialog_comprehension:"Понимание диалога",reading_comprehension:"Понимание текста",translate_sentence:"Перевод предложения",writing_prompt:"Письменная практика",letter_forms:"Формы букв",harakat_drill:"Огласовки (харакаты)",syllable_reading:"Чтение по слогам",dictation:"Аудиодиктант",pronunciation_repeat:"Произношение и речь"};class zt{index=0;correctCount=0;mistakes=[];answered=null;lastExpected="";selectedOption=null;tilesPool=[];builtIndices=[];matchRightPool=[];matchLeftPick=null;matchedPairs=new Map;textAnswer="";keyboardOpen=!1;recordedAudioUrl=null;mediaRecorder=null;mount(e,t){const i=t.exercises;if(!i.length){e.innerHTML='<div class="card"><p class="muted">В этом разделе пока нет упражнений.</p></div>';return}this.index=0,this.correctCount=0,this.mistakes=[],this.prepareQuestion(i[0],t.finalCheckMode);const n=()=>{if(this.index>=i.length){this.renderSummary(e,i.length,t,()=>{this.mount(e,t)});return}const r=i[this.index],a=Math.round(this.index/i.length*100),o=t.finalCheckMode;e.innerHTML=`
        <div class="card ex-card">
          <div class="ex-header">
            <span class="badge">${o?"⭐ Проверка без подсказок":p(td[r.type]||r.type)}</span>
            <span class="small muted" style="font-weight:700">${this.index+1} из ${i.length}</span>
          </div>
          <div class="progress-track" style="margin:10px 0 18px"><i style="width:${a}%"></i></div>

          <h3 class="ex-prompt">${p(r.prompt_ru)}</h3>

          ${this.renderPromptStimulus(r,t)}
          ${this.renderInteractiveArea(r,t)}
          ${this.renderFeedbackAndActions(r,t,i.length)}
        </div>
      `,this.bindEvents(e,r,t,n),this.answered!==null&&window.requestAnimationFrame(()=>{e.querySelector("#ex-next")?.scrollIntoView({behavior:"smooth",block:"nearest"})})};n()}prepareQuestion(e,t){this.answered=null,this.lastExpected="",this.selectedOption=null,this.tilesPool=[],this.builtIndices=[],this.matchRightPool=[],this.matchLeftPick=null,this.matchedPairs=new Map,this.textAnswer="",this.recordedAudioUrl=null;const i=e.payload;if(e.type==="build_sentence"||e.type==="compose_sentence"){const n=i.target_tokens||[],r=i.distractors||[];this.tilesPool=Ks([...n,...r])}else if(e.type==="dictation"){const n=i.tiles||[];this.tilesPool=t?[]:Ks(n)}else if(e.type==="matching"){const n=i.pairs||[];this.matchRightPool=Ks(n.map(r=>r.right))}if(e.type==="listen_pick"||e.type==="dictation"){const n=String(i.tts_text||e.prompt_ar||"");(n||e.audio_url)&&window.setTimeout(()=>{z.speakArabic(n,"m",e.audio_url)},220)}}renderPromptStimulus(e,t){const i=e.payload;if(e.type==="listen_pick"||e.type==="dictation"){const n=String(i.tts_text||e.prompt_ar||"");return`
        <div class="listen-box">
          <button type="button" class="btn gold" data-play-stimulus="${p(n)}">
            ${ee} <span>Прослушать запись</span>
          </button>
        </div>
      `}if(e.type==="reading_comprehension"&&e.prompt_ar){const n=!t.finalCheckMode&&i.passage_ru?String(i.passage_ru):"";return`
        <div class="reading-passage">
          <div class="row" style="justify-content:space-between;margin-bottom:6px">
            <span class="small muted" style="font-weight:700">Текст для чтения</span>
            ${e.audio_url?`<button type="button" class="btn outline sm" data-play-stimulus="${p(e.prompt_ar)}">${ee} <span>Прослушать текст</span></button>`:""}
          </div>
          <div class="ar" style="font-size:24px">${p(Q(e.prompt_ar,t.harakatMode))}</div>
          ${n?`<div class="small muted" style="margin-top:8px">${p(n)}</div>`:""}
        </div>
      `}if(e.prompt_ar){const n=!!e.audio_url||!e.prompt_ar.includes("___")&&!e.prompt_ar.includes("...");return`
        <div class="stimulus-ar">
          <span class="ar">${p(Q(e.prompt_ar,t.harakatMode))}</span>
          ${n?`<button type="button" class="icon-btn" title="Озвучить" data-play-stimulus="${p(e.prompt_ar)}">
                   ${ee}
                 </button>`:""}
        </div>
      `}return""}renderInteractiveArea(e,t){const i=e.payload,n=this.answered!==null;if(Array.isArray(i.options)){const r=i.options,a=Number(i.correct??0);return`
        <div class="options-grid">
          ${r.map((o,c)=>{let l="opt-btn";this.selectedOption===c&&(l+=" selected"),n&&!t.finalCheckMode&&(c===a?l+=" correct":c===this.selectedOption&&(l+=" wrong"));const d=At(o)?`<span class="ar" style="font-size:22px">${p(Q(o,t.harakatMode))}</span>`:p(o);return`<button type="button" class="${l}" data-opt="${c}" ${n?"disabled":""}>${d}</button>`}).join("")}
        </div>
      `}if(e.type==="build_sentence"||e.type==="compose_sentence")return`
        <div class="sentence-builder ar" dir="rtl">
          ${this.builtIndices.length?this.builtIndices.map((r,a)=>`<button type="button" class="word-tile active" data-unpick="${a}" ${n?"disabled":""}>${p(Q(this.tilesPool[r],t.harakatMode))}</button>`).join(""):'<span class="small muted" dir="ltr">Нажимайте на слова ниже в правильном порядке…</span>'}
        </div>
        <div class="tiles-pool ar" dir="rtl">
          ${this.tilesPool.map((r,a)=>{const o=this.builtIndices.includes(a);return`<button type="button" class="word-tile ${o?"used":""}" data-pick-tile="${a}" ${o||n?"disabled":""}>${p(Q(r,t.harakatMode))}</button>`}).join("")}
        </div>
      `;if(e.type==="matching"){const r=i.pairs||[],a=new Set(this.matchedPairs.values());return`
        <div class="matching-grid">
          <div class="match-col">
            ${r.map((o,c)=>{const l=this.matchedPairs.has(c);return`
                  <button type="button" class="match-item ${this.matchLeftPick===c?"active":""} ${l?"matched":""}" data-match-left="${c}" ${n?"disabled":""}>
                    ${At(o.left)?`<span class="ar" style="font-size:21px">${p(o.left)}</span>`:p(o.left)}
                    ${l?`<span class="match-tag">#${c+1}</span>`:""}
                  </button>
                `}).join("")}
          </div>
          <div class="match-col">
            ${this.matchRightPool.map((o,c)=>{let l=null;for(const[d,u]of this.matchedPairs.entries())u===c&&(l=d+1);return`
                  <button type="button" class="match-item ${a.has(c)?"matched":""}" data-match-right="${c}" ${n?"disabled":""}>
                    ${l?`<span class="match-tag">#${l}</span>`:""}
                    ${At(o)?`<span class="ar" style="font-size:21px">${p(o)}</span>`:p(o)}
                  </button>
                `}).join("")}
          </div>
        </div>
      `}if(e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"){const r=!t.finalCheckMode&&Array.isArray(i.hint_words)?i.hint_words:[];return`
        <div class="writing-area">
          <textarea
            id="ar-input"
            class="ar ar-textarea"
            dir="rtl"
            rows="2"
            placeholder="اُكْتُبْ هُنا..."
            ${n?"disabled":""}
          >${p(this.textAnswer)}</textarea>

          ${e.type==="dictation"&&this.tilesPool.length?`<div class="small muted" style="margin-top:10px">Слоги для сборки слова:</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${this.tilesPool.map(a=>`<button type="button" class="word-tile" data-insert-syllable="${p(a)}" ${n?"disabled":""}><span class="ar">${p(a)}</span></button>`).join("")}
                 </div>`:""}

          ${r.length?`<div class="small muted" style="margin-top:10px">Опорные слова (нажмите для вставки):</div>
                 <div class="row" style="margin-top:6px" dir="rtl">
                   ${r.map(a=>`<button type="button" class="word-tile" data-insert-word="${p(a.trim())}" ${n?"disabled":""}><span class="ar">${p(a.trim())}</span></button>`).join("")}
                 </div>`:""}

          <details id="ar-kbd-details" style="margin-top:10px" ${this.keyboardOpen?"open":""}>
            <summary class="small muted" style="cursor:pointer;user-select:none">Экранная арабская клавиатура</summary>
            <div class="ar-kbd" dir="rtl">
              ${Zc.map(a=>`<button type="button" class="kbd-key ar" data-kbd="${a}" ${n?"disabled":""}>${a}</button>`).join("")}
              ${ed.map(a=>`<button type="button" class="kbd-key ar" title="${p(a.title)}" data-kbd="${a.char}" ${n?"disabled":""}>${a.label}</button>`).join("")}
              <button type="button" class="kbd-key" data-kbd=" " ${n?"disabled":""}>Пробел</button>
              <button type="button" class="kbd-key" title="Удалить символ" data-kbd="BACK" ${n?"disabled":""}>⌫</button>
              <button type="button" class="kbd-key" title="Очистить поле" data-kbd="CLEAR" ${n?"disabled":""}>Очистить</button>
            </div>
          </details>
        </div>
      `}if(e.type==="pronunciation_repeat"){const r=String(i.target_ru||"");return`
        <div class="speak-box">
          ${r?`<p class="muted small" style="margin:0 0 12px">Транскрипция: <b>${p(r)}</b></p>`:""}
          <div class="row" style="justify-content:center">
            <button type="button" class="btn outline" id="rec-toggle">🎙 Записать свой голос</button>
          </div>
          ${this.recordedAudioUrl?`<div style="margin-top:12px"><audio controls src="${p(this.recordedAudioUrl)}" style="width:100%;max-width:340px"></audio></div>`:'<p class="small muted" style="margin:10px 0 0">Послушайте образец, повторите вслух 2–3 раза и нажмите «Проверить».</p>'}
        </div>
      `}return""}renderFeedbackAndActions(e,t,i){const n=this.canSubmitCurrent(e);return this.answered===null?`
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-submit" style="width:100%" ${n?"":"disabled"}>
            ${t.finalCheckMode?"Принять ответ":"Проверить"}
          </button>
        </div>
      `:t.finalCheckMode?`
        <div class="ex-footer">
          <button type="button" class="btn" id="ex-next" style="width:100%">
            ${this.index+1<i?"Следующий вопрос →":"Завершить проверку"}
          </button>
        </div>
      `:`
      <div class="feedback-box ${this.answered?"ok":"bad"}">
        <b>${this.answered?"✓ Верно!":"✕ Обратите внимание:"}</b>
        ${!this.answered&&this.lastExpected?`<div style="margin-top:4px">Правильный ответ: <b class="${At(this.lastExpected)?"ar":""}">${p(this.lastExpected)}</b></div>`:""}
        ${e.explanation?`<div class="small" style="margin-top:6px;opacity:.92">${p(e.explanation)}</div>`:""}
      </div>
      <div class="ex-footer">
        <button type="button" class="btn" id="ex-next" style="width:100%">
          ${this.index+1<i?"Дальше →":"Показать итог"}
        </button>
      </div>
    `}canSubmitCurrent(e){const t=e.payload;if(Array.isArray(t.options))return this.selectedOption!==null;if(e.type==="build_sentence"||e.type==="compose_sentence")return this.builtIndices.length>0;if(e.type==="matching"){const i=t.pairs||[];return this.matchedPairs.size===i.length}return e.type==="dictation"||e.type==="translate_sentence"||e.type==="writing_prompt"?this.textAnswer.trim().length>0:e.type==="pronunciation_repeat"}evaluateCurrent(e){const t=e.payload;let i=!1,n="",r="";if(Array.isArray(t.options)){const a=t.options,o=Number(t.correct??0);n=this.selectedOption!==null?a[this.selectedOption]:"—",r=a[o]??"",i=this.selectedOption===o}else if(e.type==="build_sentence"||e.type==="compose_sentence"){const a=(t.target_tokens||[]).join(" ");n=this.builtIndices.map(o=>this.tilesPool[o]).join(" "),r=a,i=ct(n)===ct(a)}else if(e.type==="matching"){const a=t.pairs||[];i=a.every((o,c)=>{const l=this.matchedPairs.get(c);return l!==void 0&&this.matchRightPool[l]===o.right}),n=i?"Все пары верны":"Допущена ошибка в сопоставлении пар",r=a.map(o=>`${o.left} → ${o.right}`).join(" · ")}else if(e.type==="dictation"||e.type==="translate_sentence"){const a=t.accepted||[];n=this.textAnswer.trim(),r=a[0]||"";const o=ct(n);i=a.some(c=>ct(c)===o)}else if(e.type==="writing_prompt"){const a=Number(t.min_words||2),o=t.required_any||[];n=this.textAnswer.trim(),r=String(t.sample_answer||"");const c=ct(n),l=c.split(" ").filter(Boolean).length,d=o.length===0||o.some(u=>c.includes(ct(u)));i=l>=a&&d}else e.type==="pronunciation_repeat"&&(i=!0);this.answered=i,this.lastExpected=r,i?this.correctCount++:this.mistakes.push({prompt:e.prompt_ru,yours:n,expected:r,explanation:e.explanation})}bindEvents(e,t,i,n){e.querySelectorAll("[data-play-stimulus]").forEach(l=>{l.addEventListener("click",()=>{z.speakArabic(l.dataset.playStimulus||"","m",t.audio_url)})}),e.querySelectorAll("[data-opt]").forEach(l=>{l.addEventListener("click",()=>{this.selectedOption=Number(l.dataset.opt),n()})}),e.querySelectorAll("[data-pick-tile]").forEach(l=>{l.addEventListener("click",()=>{this.builtIndices.push(Number(l.dataset.pickTile)),n()})}),e.querySelectorAll("[data-unpick]").forEach(l=>{l.addEventListener("click",()=>{this.builtIndices.splice(Number(l.dataset.unpick),1),n()})}),e.querySelectorAll("[data-match-left]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.matchLeft);this.matchedPairs.has(d)?this.matchedPairs.delete(d):this.matchLeftPick=d,n()})}),e.querySelectorAll("[data-match-right]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.matchRight);if(this.matchLeftPick!==null){for(const[u,m]of this.matchedPairs.entries())m===d&&this.matchedPairs.delete(u);this.matchedPairs.set(this.matchLeftPick,d),this.matchLeftPick=null,n()}})});const r=e.querySelector("#ar-input"),a=e.querySelector("#ar-kbd-details");a&&a.addEventListener("toggle",()=>{this.keyboardOpen=a.open});const o=(l,d)=>{if(this.textAnswer=l,r){r.value=l;const m=d??l.length;r.focus();try{r.setSelectionRange(m,m)}catch{}}const u=e.querySelector("#ex-submit");u&&(u.disabled=!this.canSubmitCurrent(t))};r&&r.addEventListener("input",()=>{this.textAnswer=r.value;const l=e.querySelector("#ex-submit");l&&(l.disabled=!this.canSubmitCurrent(t))}),e.querySelectorAll("[data-insert-word]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=(l.dataset.insertWord||"").trim();if(!d)return;const u=r?r.value:this.textAnswer,m=r?r.selectionStart??u.length:u.length,h=r?r.selectionEnd??u.length:u.length,f=u.slice(0,m),g=u.slice(h),b=f.length>0&&!/\s$/.test(f),y=g.length===0||!/^\s/.test(g),_=`${b?" ":""}${d}${y?" ":""}`,w=f+_+g;o(w,f.length+_.length)})}),e.querySelectorAll("[data-insert-syllable]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=l.dataset.insertSyllable||"";if(!d)return;const u=r?r.value:this.textAnswer,m=r?r.selectionStart??u.length:u.length,h=r?r.selectionEnd??u.length:u.length,f=u.slice(0,m),g=u.slice(h),b=f+d+g;o(b,f.length+d.length)})}),e.querySelectorAll("[data-kbd]").forEach(l=>{l.addEventListener("mousedown",d=>d.preventDefault()),l.addEventListener("click",()=>{const d=l.dataset.kbd||"",u=r?r.value:this.textAnswer,m=r?r.selectionStart??u.length:u.length,h=r?r.selectionEnd??u.length:u.length;if(d==="CLEAR"){o("",0);return}if(d==="BACK"){if(m!==h){const y=u.slice(0,m)+u.slice(h);o(y,m)}else if(m>0){const y=Array.from(u.slice(0,m));y.pop();const _=y.join("");o(_+u.slice(h),_.length)}return}const f=u.slice(0,m),g=u.slice(h),b=f+d+g;o(b,f.length+d.length)})});const c=e.querySelector("#rec-toggle");c&&c.addEventListener("click",async()=>{if(this.mediaRecorder){this.mediaRecorder.stop(),this.mediaRecorder=null;return}try{const l=await navigator.mediaDevices.getUserMedia({audio:!0}),d=new MediaRecorder(l),u=[];d.ondataavailable=m=>u.push(m.data),d.onstop=()=>{l.getTracks().forEach(h=>h.stop());const m=new Blob(u,{type:d.mimeType||"audio/webm"});this.recordedAudioUrl=URL.createObjectURL(m),n()},this.mediaRecorder=d,d.start(),c.textContent="■ Остановить запись"}catch{c.textContent="Микрофон недоступен в браузере"}}),e.querySelector("#ex-submit")?.addEventListener("click",()=>{this.evaluateCurrent(t),i.finalCheckMode&&(this.index++,this.index<i.exercises.length&&this.prepareQuestion(i.exercises[this.index],!0)),n()}),e.querySelector("#ex-next")?.addEventListener("click",()=>{this.index++,this.index<i.exercises.length&&this.prepareQuestion(i.exercises[this.index],i.finalCheckMode),n(),window.requestAnimationFrame(()=>{e.scrollIntoView({behavior:"smooth",block:"nearest"})})})}renderSummary(e,t,i,n){const r=t>0?Math.round(this.correctCount/t*100):100,a=r>=90;i.onComplete&&i.onComplete(r,this.mistakes),e.innerHTML=`
      <div class="card" style="text-align:center;padding:28px 20px">
        <span class="badge ${a?"ok":"warn"}">
          ${i.finalCheckMode?a?"⭐ Золотой результат урока!":"Проверка завершена":"Практика завершена"}
        </span>
        <div style="font-size:48px;font-weight:800;color:var(--brand);margin:8px 0">${r}%</div>
        <p class="muted" style="margin:0 0 16px">
          Правильных ответов: <b>${this.correctCount}</b> из <b>${t}</b>.
          ${i.finalCheckMode&&!a?"Наберите 90% и выше без подсказок, чтобы закрыть урок на золото.":""}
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
              <div style="font-weight:700;margin-bottom:6px">${p(o.prompt)}</div>
              <div class="small muted">Ваш ответ: <span style="color:var(--danger)">${p(o.yours)}</span></div>
              <div class="small">Правильно: <b class="${At(o.expected)?"ar":""}">${p(o.expected)}</b></div>
              ${o.explanation?`<div class="small muted" style="margin-top:6px">${p(o.explanation)}</div>`:""}
            </div>
          `).join("")}
        </div>
      `:""}
    `,e.querySelector("#ex-restart")?.addEventListener("click",n)}}const qn='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-5.5h3V21H18a1 1 0 0 0 1-1V9.5"/></svg>',Nn='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></svg>',Mn='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',Un='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"/><path d="M12 3l7 3v6c0 4.6-3 7.9-7 9-4-1.1-7-4.4-7-9V6z"/></svg>',Dn='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',ki='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.5 8.5a5 5 0 0 0 0 7"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M5.5 5.5a9.2 9.2 0 0 0 0 13"/><path d="M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>',Mr='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/><path d="M12 16v4"/></svg>',Ur='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="var(--surface)"/><circle cx="15" cy="12" r="2" fill="var(--surface)"/><circle cx="10" cy="18" r="2" fill="var(--surface)"/></svg>',sd='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',id='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>',nd='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 8h7"/><path d="M8 12h7"/><path d="M8 16h4"/></svg>',rd='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',ad='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',pe='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',ci='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';function Bn(s){return s==="placement"?"Вступительный тест":s==="chapter"?"Экзамен после главы":s==="module"?"Экзамен после модуля":s==="level"?"Итоговый экзамен уровня":"Авторский экзамен"}async function Fn(s){const[e,t,i,n,r]=await Promise.all([k.from("exams").select("*").order("created_at",{ascending:!0}),k.from("levels").select("*").order("number"),k.from("modules").select("id, level_id, status"),k.from("chapters").select("id, module_id, status"),s?k.from("exam_attempts").select("*").eq("student_id",s).order("finished_at",{ascending:!1}):Promise.resolve({data:[]})]);if(e.error)throw e.error;const a=(t.data??[]).filter(u=>u.status==="published"),o=new Set(a.map(u=>u.id)),c=new Set((i.data??[]).filter(u=>u.status==="published"&&o.has(u.level_id)).map(u=>u.id)),l=new Set((n.data??[]).filter(u=>u.status==="published"&&c.has(u.module_id)).map(u=>u.id));return{exams:(e.data??[]).filter(u=>u.status==="published"&&(u.level_id===null||o.has(u.level_id))&&(u.module_id===null||c.has(u.module_id))&&(u.chapter_id===null||l.has(u.chapter_id))),attempts:r.data??[],levels:a}}async function od(s){const{data:e,error:t}=await k.rpc("get_exam_questions",{p_exam_id:s});if(t)throw t;return e??[]}async function Wn(s){const{data:e,error:t}=await k.rpc("submit_exam_attempt",{p_exam_id:s.examId,p_score_pct:s.scorePct,p_answers:s.mistakes,p_breakdown:s.breakdown,p_recommended_level_num:s.recommendedLevelNumber??null});if(t)throw t;return e}async function ld(s){const{error:e}=await k.rpc("apply_placement_level",{p_level_number:s});if(e)throw e}async function cd(s){const{error:e}=await k.from("exams").insert({scope:s.scope,title:s.title,level_id:s.level_id,module_id:s.module_id,chapter_id:s.chapter_id,config:{question_count:s.question_count},time_limit_min:s.time_limit_min,pass_pct:s.pass_pct,status:s.status,created_by:s.created_by,show_results:!0});if(e)throw e}function dd(s,e,t=!0){const i={t0:{label:"Уровень 0 · Письменность и чтение огласовок",correct:0,total:0},t1:{label:"Уровень 1 · Приветствие, именное предложение и род",correct:0,total:0},t2:{label:"Уровень 2 · Глагол настоящего времени, предлоги и идафа",correct:0,total:0},t35:{label:"Уровни 3–5 · Прошедшее время, частицы إِنَّ / كَانَ и чтение текста",correct:0,total:0}};let n=0,r=0,a=0,o=0,c=0,l=0,d=0,u=0;for(const b of s){const y=Number(b.payload?.placement_tier??0),_=!e.has(b.prompt_ru);y===0?(r++,_&&n++,i.t0.total++,_&&i.t0.correct++):y===1?(o++,_&&a++,i.t1.total++,_&&i.t1.correct++):y===2?(l++,_&&c++,i.t2.total++,_&&i.t2.correct++):(u++,_&&d++,i.t35.total++,_&&i.t35.correct++)}let m=t?0:1,h=t?"Рекомендуем начать с Уровня 0 (Арабская письменность), чтобы уверенно освоить соединение букв, огласовки, шадду и беглое чтение.":"Рекомендуем начать с Уровня 1 (Начальный I), чтобы последовательно освоить приветствия, именное предложение, базовые диалоги и словарь.";(!t||r===0||n>=Math.ceil(r*.75))&&(t&&r>0&&(m=1,h="Вы уверенно читаете по-арабски и знаете правила письма! Вам не нужно проходить Уровень 0 — рекомендуем начать сразу с Уровня 1 (Начальный I)."),o>0&&a>=Math.ceil(o*.75)&&(m=2,h="Вы отлично владеете базой Уровня 1 (именное предложение, род и базовые диалоги). Рекомендуем начать с Уровня 2 (Начальный II).",l>0&&c>=Math.ceil(l*.66)&&(m=3,h="Вы уверенно строите глагольные конструкции, предложные обороты и идафу! Рекомендуемый старт — Уровень 3 (Базовый I).",u>0&&d>=3&&(m=d===u?5:4,h=m===5?"Высокий результат! Вы знаете управление частиц إِنَّ и كَانَ и свободно понимаете связный классический текст. Рекомендуемый старт — Уровень 5 (Средний I).":"Отличное знание базовой грамматики и падежного управления! Рекомендуемый старт — Уровень 4 (Базовый II)."))));const g=t&&r>0?[i.t0,i.t1,i.t2,i.t35]:[i.t1,i.t2,i.t35];return{recommendedLevelNumber:m,tierScores:g,summaryText:h}}class ud{activeExam=null;activeQuestions=[];timerHandle=null;remainingSec=0;flash=null;scopeFilter="all";async mount(e,t){this.stopTimer(),e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка экзаменов и вступительного теста…</p></div>';try{let{exams:i,attempts:n,levels:r}=await Fn(t.studentId);const a=async()=>{await t.onProfileUpdated();const d=await Fn(t.studentId);i=d.exams,n=d.attempts,r=d.levels,l()},o=async d=>{const u=t.progression?.isExamUnlocked(d)??{unlocked:!0,reason:null};if(!u.unlocked){this.flash=u.reason||"Этот экзамен откроется после прохождения предыдущих этапов.",l();return}t.onClearFocusExam?.(),e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подготовка экзаменационного билета…</p></div>';try{const m=await od(d.id);if(!m.length){this.flash="В этом экзамене пока нет опубликованных вопросов.",l();return}this.activeExam=d,this.activeQuestions=m,this.remainingSec=d.time_limit_min*60,c()}catch(m){this.flash=`Не удалось запустить экзамен: ${m.message}`,l()}},c=()=>{const d=this.activeExam;if(!d)return;this.stopTimer();const u=y=>{const _=Math.floor(Math.max(0,y)/60),w=Math.max(0,y)%60;return`${String(_).padStart(2,"0")}:${String(w).padStart(2,"0")}`},m=r.some(y=>y.number===0),h=m?d.title:d.title.replace(/Уровни\s*0[–-]5/gi,"Уровни 1–5");e.innerHTML=`
          <div class="lesson-topbar">
            <button type="button" class="btn outline sm" id="exam-abort">← Выйти из экзамена</button>
            <div class="row" style="gap:10px">
              <span class="badge">${p(Bn(d.scope))}</span>
              ${d.scope!=="placement"?`<span class="badge warn">Проходной балл: ${d.pass_pct}%</span>`:`<span class="badge ok">Диагностика Уровней ${m?"0":"1"}–5</span>`}
              <span class="badge ok" id="exam-timer-badge" style="font-size:14px">⏱ ${u(this.remainingSec)}</span>
            </div>
          </div>

          <section class="card" style="margin-bottom:16px">
            <h2 style="margin:0 0 4px">${p(h)}</h2>
            <p class="small muted" style="margin:0">
              Во время экзамена подсказки и правильные ответы скрыты. Полный результат и подробный разбор ошибок откроются сразу после ответа на все вопросы (${this.activeQuestions.length}).
            </p>
          </section>

          <div id="exam-runner-slot"></div>
        `,e.querySelector("#exam-abort")?.addEventListener("click",()=>{this.stopTimer(),z.stop(),this.activeExam=null,l()});let f=!1;const g=async(y,_)=>{if(f)return;f=!0,this.stopTimer();const w=e.querySelector("#exam-runner-slot");if(!w)return;if(d.scope==="placement"){try{localStorage.setItem("ar_placement_done","1")}catch{}const E=new Set(_.map(K=>K.prompt)),j=r.some(K=>K.number===0),T=dd(this.activeQuestions,E,j),A=r.find(K=>K.number===T.recommendedLevelNumber);if(t.studentId)try{await Wn({examId:d.id,scorePct:y,mistakes:_.map(K=>({prompt:K.prompt,yours:K.yours,expected:K.expected})),breakdown:{tiers:T.tierScores},recommendedLevelNumber:T.recommendedLevelNumber}),await t.onProfileUpdated()}catch{}const B=document.createElement("div");B.className="card",B.style.marginBottom="16px",B.style.borderColor="var(--brand)",B.innerHTML=`
              <span class="badge ok">🎯 Результат вступительной диагностики</span>
              <h2 style="margin:8px 0 6px">
                Рекомендуемый старт: ${p(A?A.title:`Уровень ${T.recommendedLevelNumber}`)}
              </h2>
              <p class="muted" style="margin:0 0 14px">${p(T.summaryText)}</p>

              <div class="list-stack" style="margin-bottom:16px">
                ${T.tierScores.map(K=>{const I=K.total>0?Math.round(K.correct/K.total*100):0;return`
                      <div>
                        <div class="row" style="justify-content:space-between;font-size:14px">
                          <span>${p(K.label)}</span>
                          <b>${K.correct} из ${K.total} (${I}%)</b>
                        </div>
                        <div class="progress-track"><i style="width:${I}%"></i></div>
                      </div>
                    `}).join("")}
              </div>

              <div class="row">
                ${t.studentId?`<button type="button" class="btn gold" id="exam-apply-level">
                         ✓ Установить «${p(A?A.title:`Уровень ${T.recommendedLevelNumber}`)}» как мой текущий уровень
                       </button>`:`<button type="button" class="btn gold" id="exam-guest-apply-level">
                         ✓ Применить «${p(A?A.title:`Уровень ${T.recommendedLevelNumber}`)}» сейчас
                       </button>
                       <button type="button" class="btn outline" id="exam-signin-apply">
                         Войти и сохранить в аккаунт
                       </button>`}
                <button type="button" class="btn outline" id="exam-back-hub">К списку экзаменов</button>
              </div>
            `,w.prepend(B),B.querySelector("#exam-apply-level")?.addEventListener("click",async()=>{Cn(T.recommendedLevelNumber),await ld(T.recommendedLevelNumber),this.activeExam=null,this.flash=`✓ Ваш текущий уровень обучения установлен: ${A?A.title:`Уровень ${T.recommendedLevelNumber}`}!`,await a()}),B.querySelector("#exam-guest-apply-level")?.addEventListener("click",async()=>{Cn(T.recommendedLevelNumber),this.activeExam=null,this.flash=`✓ На этом устройстве применён уровень: ${A?A.title:`Уровень ${T.recommendedLevelNumber}`}!`,await a()}),B.querySelector("#exam-signin-apply")?.addEventListener("click",()=>{this.activeExam=null,t.onRequireSignIn()}),B.querySelector("#exam-back-hub")?.addEventListener("click",()=>{this.activeExam=null,a()});return}const S=y>=d.pass_pct;S&&Uc(d.id);let x=null;if(t.studentId)try{x=await Wn({examId:d.id,scorePct:y,mistakes:_.map(E=>({prompt:E.prompt,yours:E.yours,expected:E.expected})),breakdown:{total:this.activeQuestions.length,mistakes:_.length}})}catch{}S&&await t.onProfileUpdated();const $=document.createElement("div");$.className="card",$.style.marginBottom="16px",$.style.borderColor=S?"var(--ok)":"var(--danger)",$.innerHTML=`
            <div class="row" style="justify-content:space-between">
              <span class="badge ${S?"ok":"danger-badge"}">
                ${S?`✓ Экзамен успешно сдан! (порог ${d.pass_pct}%)`:`✕ Экзамен пока не сдан (нужно от ${d.pass_pct}%)`}
              </span>
              ${x?`<span class="small muted">Попытка № ${x.attempt_no} сохранена</span>`:""}
            </div>
            <p class="small muted" style="margin:8px 0 12px">
              ${S?"Поздравляем! При первой успешной сдаче экзамена начисляется +40 очков опыта.":"Изучите разбор ошибок ниже, повторите материал урока и попробуйте пересдать экзамен."}
            </p>
            <button type="button" class="btn outline sm" id="exam-return-list">← Вернуться к экзаменам</button>
          `,w.prepend($),$.querySelector("#exam-return-list")?.addEventListener("click",()=>{this.activeExam=null,a()})};this.timerHandle=window.setInterval(()=>{this.remainingSec--;const y=e.querySelector("#exam-timer-badge");y&&(y.textContent=`⏱ ${u(this.remainingSec)}`,this.remainingSec<=60&&(y.classList.remove("ok"),y.classList.add("danger-badge"))),this.remainingSec<=0&&(this.stopTimer(),g(0,[{prompt:"Время экзамена истекло",yours:"Таймер дошёл до 00:00",expected:"Завершить ответы до окончания отведённого времени",explanation:null}]))},1e3);const b=e.querySelector("#exam-runner-slot");b&&new zt().mount(b,{exercises:this.activeQuestions,harakatMode:t.harakatMode,finalCheckMode:!0,onComplete:g})},l=()=>{const d=r.some(w=>w.number===0),u=r[0]?.number??(d?0:1),m=i.find(w=>w.scope==="placement"&&w.status==="published"),h=i.filter(w=>w.scope!=="placement"),f=this.scopeFilter==="all"?h:h.filter(w=>w.scope===this.scopeFilter),g=t.profile?.role==="admin"||t.profile?.role==="teacher",b=r.find(w=>w.id===t.profile?.current_level_id),y=t.focusExamId?h.find(w=>w.id===t.focusExamId):void 0,_=y?t.progression?.isExamUnlocked(y)??{unlocked:!0,reason:null}:null;e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${p(this.flash)}</b></div>`:""}

          ${y&&_?.unlocked?`
            <div class="card" style="margin-bottom:16px;border-color:var(--gold);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
              <div>
                <span class="badge ok">Рубежный контроль готов к сдаче</span>
                <h3 style="margin:6px 0 2px">${p(y.title)}</h3>
                <div class="small muted">Лимит ${y.time_limit_min} мин. · Проходной балл ${y.pass_pct}% — после сдачи откроется следующий этап программы.</div>
              </div>
              <button type="button" class="btn gold sm" data-start-exam="${p(y.id)}">Начать экзамен сейчас →</button>
            </div>
          `:""}

          <!-- Карточка Вступительного тестирования (п. 13 ТЗ) -->
          ${m?`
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
                           Ваш текущий уровень: ${p(b.title)}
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
                      ${r.map(w=>`<option value="${w.id}">${p(w.title)}</option>`).join("")}
                    </select>
                  </div>
                  <div class="field">
                    <label class="small">Привязка к главе (необязательно)</label>
                    <select name="chapter_id" class="admin-select">
                      <option value="">Все главы выбранного уровня</option>
                      ${(t.overview?.chapters??[]).map(w=>`<option value="${w.id}">${p(w.title)}</option>`).join("")}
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
            ${f.map(w=>{const S=n.filter(T=>T.exam_id===w.id),x=S.reduce((T,A)=>Math.max(T,A.score_pct??0),0),$=S.some(T=>T.passed)||!!t.progression?.passedExamIds.has(w.id),E=w.config?.question_count??10,j=t.progression?.isExamUnlocked(w)??{unlocked:!0,reason:null};return`
                  <article class="card ${j.unlocked?"":"is-locked"}" style="display:flex;flex-direction:column;justify-content:space-between">
                    <div>
                      <div class="row" style="justify-content:space-between">
                        <span class="badge">${p(Bn(w.scope))}</span>
                        ${j.unlocked?$?`<span class="badge ok">✓ Сдан${x>0?` · ${x}%`:""}</span>`:S.length>0?`<span class="badge warn">Лучший: ${x}%</span>`:"":`<span class="badge lock-badge">${pe} <span>По очереди</span></span>`}
                      </div>
                      <h3 style="margin:10px 0 6px">${p(w.title)}</h3>
                      <p class="small muted" style="margin:0 0 12px">
                        Случайная выборка до <b>${E}</b> заданий · Лимит <b>${w.time_limit_min} мин.</b> · Проходной балл <b>${w.pass_pct}%</b> (+40 очков).
                      </p>
                      ${!j.unlocked&&j.reason?`<div class="gate-lock-note" style="margin:0 0 12px">${pe} <span>${p(j.reason)}</span></div>`:""}
                    </div>
                    <button
                      type="button"
                      class="btn ${j.unlocked?$?"outline":"":"outline"} sm"
                      data-start-exam="${p(w.id)}"
                      ${j.unlocked?"":"disabled"}
                    >
                      ${j.unlocked?S.length>0||$?"Пройти ещё раз →":"Начать экзамен →":"Откроется по мере учёбы"}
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
                    ${n.map(w=>{const S=i.find(E=>E.id===w.exam_id),x=w.recommended_level_id?r.find(E=>E.id===w.recommended_level_id):void 0,$=w.finished_at?new Date(w.finished_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}):"—";return`
                          <tr>
                            <td><b>${p(S?.title||"Экзамен")}</b></td>
                            <td>#${w.attempt_no}</td>
                            <td><b>${w.score_pct??0}%</b></td>
                            <td>
                              ${S?.scope==="placement"?`<span class="badge ok">Рекомендован: ${p(x?.code||`L${u}`)}</span>`:w.passed?'<span class="badge ok">✓ Сдан</span>':'<span class="badge danger-badge">Не сдан</span>'}
                            </td>
                            <td class="small muted">${p($)}</td>
                          </tr>
                        `}).join("")}
                  </tbody>
                </table>
              </div>
            `:'<p class="small muted" style="margin:0">Войдите в аккаунт, чтобы сохранять историю попыток и получать очки за экзамены.</p>'}
          </section>
        `,e.querySelector("#btn-start-placement")?.addEventListener("click",()=>{m&&o(m)}),e.querySelectorAll("[data-ex-filter]").forEach(w=>{w.addEventListener("click",()=>{this.scopeFilter=w.dataset.exFilter||"all",l()})}),e.querySelectorAll("[data-start-exam]").forEach(w=>{w.addEventListener("click",()=>{const S=i.find(x=>x.id===w.dataset.startExam);S&&o(S)})}),e.querySelector("#form-create-exam")?.addEventListener("submit",async w=>{w.preventDefault();const S=new FormData(w.currentTarget);try{const x=S.get("chapter_id")?Number(S.get("chapter_id")):null;let $=null;x&&t.overview&&($=t.overview.chapters.find(E=>E.id===x)?.module_id??null),await cd({scope:String(S.get("scope")||"group_custom"),title:String(S.get("title")||"").trim(),level_id:S.get("level_id")?Number(S.get("level_id")):null,module_id:$,chapter_id:x,question_count:Number(S.get("question_count")||10),time_limit_min:Number(S.get("time_limit_min")||15),pass_pct:Number(S.get("pass_pct")||80),status:"published",created_by:t.studentId}),this.flash="✓ Новый экзамен создан и опубликован!",await a()}catch(x){this.flash=`Ошибка создания экзамена: ${x.message}`,l()}})};l()}catch(i){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки экзаменов: ${p(i.message)}</p></div>`}}stopTimer(){this.timerHandle!==null&&(window.clearInterval(this.timerHandle),this.timerHandle=null)}}const Dr="ar_last_lesson_id",hd="ar_placement_done";function pd(s){try{localStorage.setItem(Dr,String(s))}catch{}}function md(){try{const s=localStorage.getItem(Dr),e=s?Number(s):NaN;return Number.isFinite(e)&&e>0?e:null}catch{return null}}async function fd(s,e){const t=e.overview,i=t?.levels??[],n=t?.modules??[],r=t?.chapters??[],a=(t?.lessons??[]).filter(L=>L.status==="published"),o=new Set(a.map(L=>L.id)),c=e.profile,l=Es(),d=new Set,u=new Set;for(const[L,q]of Object.entries(l)){const F=Number(L);o.has(F)&&(q.best_score>=ge&&d.add(F),q.golden&&u.add(F))}let m=0,h=0,f=!1;if(e.userId){const L=yi(c?.tz||"Europe/Moscow");try{const[q,F,le,ce]=await Promise.all([k.from("lesson_progress").select("lesson_id, best_score, golden, completed_at").eq("student_id",e.userId),k.from("word_progress").select("stage, known").eq("student_id",e.userId),k.from("exam_attempts").select("passed, exams(scope)").eq("student_id",e.userId),k.from("daily_log").select("completed_at").eq("student_id",e.userId).eq("day",L).maybeSingle()]);for(const J of q.data??[])o.has(J.lesson_id)&&((J.best_score>=ge||J.completed_at)&&d.add(J.lesson_id),J.golden&&u.add(J.lesson_id));m=(F.data??[]).filter(J=>ks(J)).length,h=(le.data??[]).filter(J=>J.passed&&J.exams?.scope!=="placement").length,f=!!ce.data?.completed_at}catch{}}const g=e.progression??null,b=L=>!g||g.unlockedLessonIds.has(L),y=c?.current_level_id?i.find(L=>L.id===c.current_level_id):void 0,_=md(),w=_&&b(_)?a.find(L=>L.id===_):void 0,S=(()=>{if(!w)return;const L=r.find(F=>F.id===w.chapter_id),q=L?n.find(F=>F.id===L.module_id):void 0;return q?i.find(F=>F.id===q.level_id):void 0})(),x=i.find(L=>n.some(q=>q.level_id===L.id)&&(!g||g.unlockedLevelIds.has(L.id))),$=i.find(L=>n.some(q=>q.level_id===L.id)),E=(y&&(!g||g.unlockedLevelIds.has(y.id))?y:void 0)??S??x??$??i[0]??null,j=E?n.filter(L=>L.level_id===E.id):[],T=j.flatMap(L=>r.filter(q=>q.module_id===L.id).flatMap(q=>a.filter(F=>F.chapter_id===q.id))),A=T.filter(L=>d.has(L.id)).length,B=Math.max(1,T.length),K=T.length>0?Math.min(100,Math.round(A/B*100)):0,I=T.filter(L=>b(L.id)),M=a.filter(L=>b(L.id));let D;if(w&&!d.has(w.id))D=w;else if(w&&d.has(w.id)){const L=I.findIndex(q=>q.id===w.id);L>=0&&(D=I.slice(L+1).find(q=>!d.has(q.id))||I.find(q=>!d.has(q.id)))}D||(D=I.find(L=>!d.has(L.id))||M.find(L=>!d.has(L.id))||w||I[I.length-1]||M[0]||a[0]);const se=(()=>{const L=T.length>0?T:a,q=L.filter(ce=>b(ce.id)&&!d.has(ce.id)),F=L.find(ce=>!b(ce.id)),le=[...q.slice(0,3)];return F&&le.length<3&&le.push(F),le.length>0?le:I.slice(0,3)})(),ye=(()=>{try{return localStorage.getItem(hd)==="1"}catch{return!1}})(),O=!c?.placement_completed_at&&!ye;let V="Следующий шаг",Z=D?D.title:"Выберите модуль для старта",ve="Пройдите диалог или связный текст, изучите словарь и закрепите тему итоговой проверкой.",ne="Продолжить урок →",$e=()=>{D?e.onOpenLesson(D):e.onOpenStudyAll()};const De=j.flatMap(L=>r.filter(q=>q.module_id===L.id)),P=g?De.find(L=>{const q=g.chapters.get(L.id);return!!(q&&q.unlocked&&!q.completed)}):void 0,W=P?g?.chapters.get(P.id):void 0,ue=g?j.find(L=>{const q=g.modules.get(L.id);return!!(q&&q.unlocked&&q.chaptersOk&&!q.completed)}):void 0,_e=ue?g?.modules.get(ue.id):void 0;O&&d.size===0?(V="Старт обучения",Z="Определите свой точный уровень за 5 минут",ve="Вступительная диагностика проверит чтение и базовую грамматику, чтобы начать с подходящего уровня.",ne="Пройти тест уровня →",$e=e.onOpenPlacement):_e?.moduleExamId&&e.onOpenExamId?(V="Рубеж модуля",Z=_e.moduleExamTitle||"Сдайте итоговый экзамен модуля",ve="Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.",ne="Сдать экзамен модуля →",$e=()=>e.onOpenExamId?.(_e.moduleExamId)):P&&W&&W.lessonsOk&&!W.wordsOk?(V="Рубеж главы · Слова",Z=`Закрепите 70% слов: ${P.title}`,ve=`Все уроки главы сданы! В Практике освоено ${W.wordsPracticed} из ${W.wordsTotal} слов (нужно минимум ${W.wordsRequired}).`,ne="Закрепить слова главы →",$e=()=>{if(e.onPracticeChapterWords){const L=W.unpracticedWordIds.length>0?W.unpracticedWordIds:W.wordIds;e.onPracticeChapterWords(P.title,L,W.wordIds)}else e.onOpenDailyNorm()}):W&&W.examReady&&!W.examPassed&&W.chapterExamId?(V="Рубеж главы · Экзамен",Z=W.chapterExamTitle||"Сдайте экзамен главы",ve="Уроки и 70% слов главы освоены! Сдайте экзамен главы на 80%+, чтобы открыть следующую главу.",ne="Сдать экзамен главы →",$e=()=>{e.onOpenExamId?e.onOpenExamId(W.chapterExamId):e.onOpenExams()}):e.userId&&!f?(V="Ежедневный ритм",Z=c?.daily_goal?`Норма дня: ${c.daily_goal} новых слов и повторение`:"Настройте ежедневную норму слов",ve="Регулярное интервальное повторение удерживает арабскую лексику и корни в активной памяти.",ne="Выполнить норму →",$e=e.onOpenDailyNorm):T.length>0&&A>=T.length&&(V="Аттестация уровня",Z="Все уроки текущего уровня пройдены",ve="Сдайте итоговый экзамен уровня, чтобы подтвердить знания и перейти на следующую ступень.",ne="Открыть экзамены →",$e=e.onOpenExams);const Be=[{label:"Пройдено уроков",value:`${d.size} ${u.size>0?`(золотых: ${u.size})`:""}`.trim(),accent:d.size>0},{label:"Слова и экзамены",value:`${m} слов · ${h} экз.`,accent:m>0||h>0},{label:"Серия и опыт",value:`${c?.streak??0} дн. · ${c?.xp??0} XP`,accent:(c?.streak??0)>0||(c?.xp??0)>0}],Ie=c?.role==="teacher"||c?.role==="admin",Fe=c?.role==="admin";s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${p(e.flash)}</div>`:""}

    <!-- Главная карточка текущей программы обучения (п. 6 ТЗ) -->
    <section class="hero home-program-hero">
      <div class="home-hero-content">
        <div class="row" style="gap:8px;margin-bottom:6px">
          <span class="badge" style="background:rgba(255,255,255,.16);color:#fff">Arabic Room · Образовательная программа</span>
          ${E?`<span class="badge" style="background:rgba(228,173,59,.24);color:#ffe49c">
                   Текущий уровень: ${p(E.code)} · ${p(E.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}
                 </span>`:""}
        </div>
        <h1>Системный путь от первой буквы до первоисточников</h1>
        <p class="hero-sub">
          Последовательное освоение арабского языка: живые диалоги, связные книжные тексты, грамматика, интервальное повторение слов и проверенные исламские источники.
        </p>

        <div class="home-hero-progress">
          <div class="row" style="justify-content:space-between;font-size:13.5px;margin-bottom:6px">
            <span>Прогресс текущего уровня (${p(E?.code||"L1")})</span>
            <b>${A} из ${T.length} уроков · ${K}%</b>
          </div>
          <div class="home-hero-track">
            <div class="home-hero-fill" style="width:${K}%"></div>
          </div>
        </div>

        <div class="row hero-actions">
          ${D?`<button type="button" class="btn gold" id="home-btn-continue" title="${p(D.title)}">
                   Продолжить обучение
                 </button>`:'<button type="button" class="btn gold" id="home-btn-study">Перейти к обучению</button>'}
          <button type="button" class="btn hero-ghost-btn" id="home-btn-norm">Норма дня</button>
          ${O?'<button type="button" class="btn hero-ghost-btn" id="home-btn-placement">Определить уровень</button>':""}
        </div>
        ${D?`<div class="small" style="margin-top:10px;opacity:0.88">
                 Текущий урок: <b>${p(D.title)}</b>
               </div>`:""}
      </div>
      <div class="hero-ar ar">${Q("بِسْمِ اللَّهِ نَبْدَأُ طَريقَ العَرَبِيَّةِ")}</div>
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
        <span class="badge ok">${p(V)}</span>
        <h3 style="margin:10px 0 4px">${p(Z)}</h3>
        <p class="small muted" style="margin:0 0 12px">${p(ve)}</p>
        <button type="button" class="btn sm" id="widget-rec-action">${p(ne)}</button>
      </article>

      <article class="card home-widget-card">
        <span class="badge">Последние достижения</span>
        <div class="home-ach-list">
          ${Be.map(L=>`
            <div class="home-ach-row">
              <span class="small muted">${p(L.label)}</span>
              <b class="small ${L.accent?"text-brand":""}">${p(L.value)}</b>
            </div>
          `).join("")}
        </div>
      </article>

      <article class="card home-widget-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge">${ki} <span>Прямой эфир</span></span>
          <span class="small muted">${Ie?"Видеокласс устаза":"Онлайн-уроки"}</span>
        </div>
        <h3 style="margin:10px 0 4px">${Ie?"Проведение эфира":"Эфир и живые занятия"}</h3>
        <p class="small muted" style="margin:0 0 12px">
          ${Ie?"Запустите онлайн-трансляцию урока и управляйте доступом учебных групп.":"Подключайтесь к живым онлайн-урокам и аудиоэфирам вашего преподавателя."}
        </p>
        <button type="button" class="btn outline sm" id="widget-open-live">Перейти в Эфир →</button>
      </article>
    </div>

    ${Ie?`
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
    ${E?`
      <div class="home-section-head">
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="badge ok">${p(E.code)}${E.cefr_hint?` · ${p(E.cefr_hint)}`:""}</span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${Ar(E.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.4vw,24px)">${p(E.title)}</h2>
        </div>
        <button type="button" class="btn outline sm" id="home-all-levels">Все уровни →</button>
      </div>

      <div class="modules-grid">
        ${j.map(L=>{const q=g?.modules.get(L.id),F=!q||q.unlocked,le=r.filter(J=>J.module_id===L.id),ce=le.flatMap(J=>a.filter(Te=>Te.chapter_id===J.id)),We=ce.filter(J=>d.has(J.id)).length,de=ce.length>0?Math.round(We/ce.length*100):0;return`
              <button
                type="button"
                class="card module-card ${F?"":"is-locked"}"
                data-home-module="${L.id}"
                ${F?"":"disabled"}
              >
                <div class="row" style="justify-content:space-between;width:100%">
                  <span class="badge">${le.length} гл. · ${ce.length} ур.</span>
                  ${F?q?.completed?`<span class="badge ok">${ci} <span>Завершён</span></span>`:`<span class="badge ${We>0?"ok":""}">${de}%</span>`:`<span class="badge lock-badge">${pe} <span>По очереди</span></span>`}
                </div>
                <div class="module-card-title">${p(L.title)}</div>
                ${L.title_ar?`<div class="ar module-card-ar">${p(L.title_ar)}</div>`:""}
                ${L.description?`<p class="small muted module-card-desc">${p(L.description)}</p>`:""}
                <div class="module-card-footer">
                  ${!F&&q?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${pe} <span>${p(q.lockReason)}</span></div>`:""}
                  <div class="mod-progress-track">
                    <div class="mod-progress-fill" style="width:${de}%"></div>
                  </div>
                  <div class="row" style="justify-content:space-between;margin-top:8px">
                    <span class="small muted">Пройдено: <b>${We}</b> из ${ce.length}</span>
                    <span class="module-card-cta">${F?"Открыть модуль →":"Закрыт"}</span>
                  </div>
                </div>
              </button>
            `}).join("")}
      </div>
    `:""}

    <!-- Следующие доступные уроки (п. 6 ТЗ) -->
    ${se.length>0?`
      <div class="home-section-head" style="margin-top:24px">
        <div>
          <h2 style="margin:0;font-size:clamp(18px,2.2vw,22px)">Следующие доступные уроки</h2>
          <p class="small muted" style="margin:2px 0 0">Продолжите с ближайшего урока вашей текущей программы</p>
        </div>
      </div>
      <div class="list-stack">
        ${se.map(L=>{const q=g?.lessons.get(L.id),F=!q||q.unlocked,le=L.lesson_type==="alphabet"?"Письменность":L.lesson_type==="reading"?"Текст для чтения":"Диалог и практика";return`
              <button
                type="button"
                class="lesson-row-btn ${F?"":"is-locked"}"
                data-home-lesson="${L.id}"
                ${F?"":"disabled"}
              >
                <div class="lesson-row-main">
                  <div class="row" style="gap:6px;margin-bottom:3px">
                    <span class="lesson-kind-pill">${le}</span>
                    <span class="small muted">~${L.estimated_min} мин</span>
                    ${d.has(L.id)?'<span class="badge ok">Пройден</span>':F?"":`<span class="badge lock-badge">${pe} <span>Следующий по очереди</span></span>`}
                  </div>
                  <div class="lesson-row-title">${p(L.title)}</div>
                  ${L.title_ar?`<div class="ar small muted lesson-row-ar">${p(L.title_ar)}</div>`:""}
                  ${!F&&q?.lockReason?`<div class="small muted" style="margin-top:3px">${p(q.lockReason)}</div>`:""}
                </div>
                <span class="lesson-row-arrow" aria-hidden="true">${F?"→":pe}</span>
              </button>
            `}).join("")}
      </div>
    `:""}
  `,s.querySelector("#home-btn-continue")?.addEventListener("click",()=>{D&&e.onOpenLesson(D)}),s.querySelector("#home-btn-study")?.addEventListener("click",e.onOpenStudyAll),s.querySelector("#home-btn-norm")?.addEventListener("click",e.onOpenDailyNorm),s.querySelector("#home-btn-placement")?.addEventListener("click",e.onOpenPlacement),s.querySelector("#widget-open-norm")?.addEventListener("click",e.onOpenDailyNorm),s.querySelector("#widget-rec-action")?.addEventListener("click",$e),s.querySelector("#widget-open-live")?.addEventListener("click",e.onOpenLive),s.querySelector("#home-all-levels")?.addEventListener("click",e.onOpenStudyAll),s.querySelector("#home-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),s.querySelector("#home-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),s.querySelectorAll("[data-home-module]").forEach(L=>{L.addEventListener("click",()=>{const q=Number(L.dataset.homeModule);g&&g.modules.get(q)?.unlocked===!1||E&&q&&e.onOpenModuleInStudy(E.id,q)})}),s.querySelectorAll("[data-home-lesson]").forEach(L=>{L.addEventListener("click",()=>{const q=Number(L.dataset.homeLesson);if(g&&g.lessons.get(q)?.unlocked===!1)return;const F=a.find(le=>le.id===q);F&&e.onOpenLesson(F)})})}const jt="https://live.darulmaarif.ru";async function gd(){const{data:s}=await k.from("app_settings").select("value").eq("key","live_server_url").maybeSingle(),e=s?.value?.trim();return e?e.replace(/\/+$/,""):jt}async function vd(s){const{data:e,error:t}=await k.rpc("set_live_server_url",{p_url:s});if(t)throw t;return String(e||jt)}async function bd(){const{data:s,error:e}=await k.rpc("live_whoami");if(e)throw e;return s??null}async function Hn(){const{data:s,error:e}=await k.rpc("live_audience_get");if(e)throw e;const t=s??{};return{male:t.male??{mode:"all",students:[]},female:t.female??{mode:"all",students:[]}}}async function yd(s,e,t){const{error:i}=await k.rpc("live_audience_set",{p_section:s,p_mode:e,p_ids:e==="selected"?t:[]});if(i)throw i}async function _d(s){const{data:e,error:t}=await k.rpc("live_notify",{p_title:s.title,p_body:s.body,p_section:s.section});if(t)throw t;return(Array.isArray(e)?e:[]).reduce((n,r)=>n+Number(r.count??0),0)}function wd(){return window.Capacitor?.getPlatform?.()==="ios"?!0:/iPad|iPhone|iPod/.test(navigator.userAgent)}class kd{liveFrame=null;liveOrigin=jt;wakeLock=null;keepAwakeActive=!1;fullscreenMode=!1;flash=null;boundOnMessage=null;boundOnVisibility=null;authUnsubscribe=null;unmount(){this.boundOnMessage&&(window.removeEventListener("message",this.boundOnMessage),this.boundOnMessage=null),this.boundOnVisibility&&(document.removeEventListener("visibilitychange",this.boundOnVisibility),this.boundOnVisibility=null),this.authUnsubscribe&&(this.authUnsubscribe(),this.authUnsubscribe=null),this.liveFrame=null,this.fullscreenMode=!1,document.body.classList.remove("live-fullscreen-on"),this.setScreenAwake(!1)}async setScreenAwake(e,t=!1){if(!(e===this.keepAwakeActive&&!t)){this.keepAwakeActive=e;try{const i=window.Capacitor?.Plugins?.KeepAwake;i&&(e?await i.keepAwake():await i.allowSleep())}catch{}try{if(e)!this.wakeLock&&"wakeLock"in navigator&&navigator.wakeLock&&(this.wakeLock=await navigator.wakeLock.request("screen"),this.wakeLock.addEventListener("release",()=>{this.wakeLock=null}));else if(this.wakeLock){const i=this.wakeLock;this.wakeLock=null,await i.release()}}catch{this.wakeLock=null}}}async sendVkAuthToken(){if(this.liveFrame?.contentWindow)try{const{data:e}=await k.auth.getSession(),t=e.session?.access_token;t&&this.liveFrame.contentWindow.postMessage({type:"vk-auth",token:t},this.liveOrigin)}catch{}}async mount(e,t){if(this.unmount(),!t.userId||!t.profile){e.innerHTML=`
        <section class="card" style="max-width:580px;margin:0 auto;text-align:center">
          <div style="font-size:38px;margin-bottom:6px">📹</div>
          <h2 style="margin:0 0 8px">Онлайн-уроки и Видеокласс</h2>
          <p class="small muted" style="margin:0 0 16px">
            Войдите в свой аккаунт Arabic Room, чтобы подключаться к живым онлайн-урокам с преподавателем.
          </p>
          <button type="button" class="btn" id="live-signin-btn">Войти в аккаунт</button>
        </section>
      `,e.querySelector("#live-signin-btn")?.addEventListener("click",t.onRequireSignIn);return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Подключение к Видеоклассу…</p></div>';const i=t.profile.role==="admin",n=i||t.profile.role==="teacher";let r=jt,a=null;try{[r,a]=await Promise.all([gd(),bd()])}catch(h){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Не удалось загрузить данные Видеокласса</h3>
          <p class="small muted" style="margin:0">${p(h.message)}</p>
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
        `;return}}try{this.liveOrigin=new URL(r).origin}catch{this.liveOrigin=jt}const o=wd()?"camera; microphone; autoplay; screen-wake-lock":"camera; microphone; display-capture; autoplay; fullscreen; screen-wake-lock";e.innerHTML=`
      ${this.flash?`<div class="card" style="margin-bottom:12px;border-color:var(--brand);background:var(--brand-soft)"><b>${p(this.flash)}</b></div>`:""}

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
            <a href="${p(r)}/" target="_blank" rel="noopener" class="btn outline sm">
              ↗ В новом окне
            </a>
            <button type="button" class="btn sm" id="live-toggle-fs">
              ⛶ На весь экран
            </button>
          </div>
        </div>

        ${i?`
          <details style="margin-top:10px;width:100%">
            <summary class="small muted" style="cursor:pointer;font-weight:700">
              🌐 Настройка адреса видеосервера (текущий: ${p(r)})
            </summary>
            <form id="form-live-url" class="row" style="margin-top:8px">
              <input
                name="url"
                value="${p(r)}"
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
    `;const c=e.querySelector("#live-iframe-host");if(c){const h=document.createElement("iframe");h.title=n?"Видеокласс":"Прямой эфир",h.allow=o,h.src=`${r}/`,c.appendChild(h),this.liveFrame=h,h.addEventListener("load",()=>{this.sendVkAuthToken()})}this.boundOnMessage=h=>{if(h.origin!==this.liveOrigin||!this.liveFrame||h.source!==this.liveFrame.contentWindow||!h.data)return;const f=h.data.type;f==="vk-ready"?this.sendVkAuthToken():f==="vk-need-auth"&&k.auth.refreshSession().then(()=>this.sendVkAuthToken(),()=>this.sendVkAuthToken())},window.addEventListener("message",this.boundOnMessage);const{data:l}=k.auth.onAuthStateChange(h=>{(h==="TOKEN_REFRESHED"||h==="SIGNED_IN")&&this.sendVkAuthToken()});this.authUnsubscribe=()=>l.subscription.unsubscribe(),this.setScreenAwake(!0),this.boundOnVisibility=()=>{document.visibilityState==="visible"&&this.keepAwakeActive&&this.setScreenAwake(!0,!0)},document.addEventListener("visibilitychange",this.boundOnVisibility),e.querySelector("#live-open-audience")?.addEventListener("click",t.onOpenAudienceSettings),e.querySelector("#live-reload-frame")?.addEventListener("click",()=>{this.liveFrame&&(this.liveFrame.src=`${r}/`)});const d=e.querySelector("#live-stage-wrap"),u=e.querySelector("#live-exit-fs"),m=h=>{this.fullscreenMode=h,d?.classList.toggle("fullscreen",h),document.body.classList.toggle("live-fullscreen-on",h),u&&(u.hidden=!h)};e.querySelector("#live-toggle-fs")?.addEventListener("click",()=>{m(!this.fullscreenMode)}),u?.addEventListener("click",()=>m(!1)),e.querySelector("#form-live-url")?.addEventListener("submit",async h=>{h.preventDefault();const f=new FormData(h.target),g=String(f.get("url")||"").trim();if(g)try{const b=await vd(g);this.flash=`✓ Адрес видеосервера обновлён: ${b}`,await this.mount(e,t)}catch(b){this.flash=`Ошибка сохранения адреса: ${b.message}`,await this.mount(e,t)}})}}const zn=[{key:"listening",icon:sd,title:"Аудирование",desc:"Восприятие живой арабской речи, диалогов, связных текстов и аудиодиктантов на слух."},{key:"speaking",icon:id,title:"Говорение",desc:"Произношение звуков (махрадж), повторение за диктором и построение фраз по ситуации."},{key:"reading",icon:nd,title:"Чтение",desc:"От букв, соединений и огласовок — к осмысленному пониманию диалогов и книжных текстов."},{key:"writing",icon:rd,title:"Письмо",desc:"Сборка предложений, перевод на арабский язык и самостоятельная письменная практика."},{key:"grammar_vocab",icon:ad,title:"Грамматика и словарь",desc:"Закрепление лексики, арабских корней, падежей, идафы и грамматических моделей."}];function $d(s,e){if(e.subTab==="skills"&&e.activeSkill){const i=zn.find(r=>r.key===e.activeSkill);s.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:14px">
        <button type="button" class="btn outline sm" id="practice-skill-back">← Все направления практики</button>
        <span class="badge ok">${p(i?.title||"")}</span>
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
  `,s.querySelectorAll("[data-practice-sub]").forEach(i=>{i.addEventListener("click",()=>{const n=i.dataset.practiceSub||"words";e.onChangeSubTab(n)})});const t=s.querySelector("#practice-sub-slot");if(t){if(e.subTab==="words"){e.wordsSrsView.mount(t,{studentId:e.studentId,profile:e.profile,harakatMode:e.harakatMode,unlockedWordIds:e.unlockedWordIds??null,onRequireSignIn:e.onRequireSignIn,onProfileUpdated:e.onProfileUpdated});return}t.innerHTML=`
    <div class="grid" style="margin-top:0">
      ${zn.map(i=>`
        <article class="card skill-practice-card">
          <div class="skill-icon-box">${i.icon}</div>
          <h3>${p(i.title)}</h3>
          <p class="small muted" style="margin:6px 0 14px">${p(i.desc)}</p>
          <button type="button" class="btn outline sm" data-start-skill="${i.key}">Начать упражнения →</button>
        </article>
      `).join("")}
    </div>
  `,t.querySelectorAll("[data-start-skill]").forEach(i=>{i.addEventListener("click",()=>{e.onStartSkill(i.dataset.startSkill)})})}}class Sd{choosingGoal=!1;subTab="dictionary";filter="all";searchQuery="";flash=null;async mount(e,t){e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка словаря и системы повторения…</p></div>';try{let i=await An(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null);const n=async()=>{await t.onProfileUpdated(),i=await An(t.studentId,t.profile?.tz||"Europe/Moscow",t.unlockedWordIds??null),r()},r=()=>{const a=i.words.filter(d=>ri(i.progressMap.get(d.id))),o=i.words.filter(d=>i.favorites.has(d.id)),c=i.words.filter(d=>{const u=i.progressMap.get(d.id);return!!(u&&u.stage>0&&u.stage<3&&!u.known)}),l=i.words.filter(d=>ks(i.progressMap.get(d.id)));e.innerHTML=`
          ${this.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand);background:var(--brand-soft)"><b>${p(this.flash)}</b></div>`:""}

          <!-- Верхний блок: Ежедневная норма + Тренировка дня (точно по эталону движка) -->
          <div class="srs-top-cards">
            ${this.renderDailyNormCard(i,t)}
            ${this.renderTrainingOfDayCard(i,t)}
          </div>

          <!-- Переключатель разделов Части 7 ТЗ: Личный словарь / Статистика и история -->
          <nav class="lesson-tabs" style="margin:22px 0 14px">
            <button type="button" class="ltab ${this.subTab==="dictionary"?"active":""}" data-srs-sub="dictionary">
              📖 Личный словарь (${i.words.length}${i.totalProgramWords>i.words.length?` из ${i.totalProgramWords} открыто`:""})
            </button>
            <button type="button" class="ltab ${this.subTab==="stats"?"active":""}" data-srs-sub="stats">
              📊 Статистика запоминания и история (${i.history.length})
            </button>
          </nav>

          ${this.subTab==="dictionary"?this.renderPersonalDictionary(i,t,{favWords:o,difficultWords:a,learningWords:c,learnedWords:l}):this.renderRetentionStatsAndHistory(i,t,{favCount:o.length,difficultCount:a.length,learningCount:c.length,learnedCount:l.length})}
        `,this.bindEvents(e,i,t,r,n,{favWords:o,difficultWords:a,learningWords:c,learnedWords:l})};r()}catch(i){e.innerHTML=`<div class="card"><p style="color:var(--danger)">Ошибка загрузки раздела повторения: ${p(i.message)}</p></div>`}}renderDailyNormCard(e,t){const i=t.profile?.daily_goal||null,n=Math.max(1,Hs(e.words,e.progressMap));if(!i||this.choosingGoal)return`
        <section class="card srs-norm-card">
          <span class="badge warn">Ежедневная норма</span>
          <h2 style="margin:10px 0 6px;font-size:22px">Сколько новых слов в день?</h2>
          <p class="muted small" style="margin:0 0 14px">
            Выберите уровень, который вам по силам. Его можно сменить в любое время.
          </p>

          <div class="srs-goals-grid">
            ${Ws.map(_=>`
              <button
                type="button"
                class="srs-goal-card ${i===_.goal?"active":""}"
                data-pick-goal="${_.goal}"
              >
                <b style="font-size:18px">${p(_.title)}</b>
                <span style="font-weight:600">${_.goal} ${Qe(_.goal,["слово","слова","слов"])} в день</span>
                <span class="small muted">
                  около ${_.minutes} мин в день · доступный словарь за ${Ac(Math.ceil(n/_.goal))}
                </span>
              </button>
            `).join("")}
          </div>

          ${i?'<div style="margin-top:14px"><button type="button" class="settings-pill" id="srs-cancel-goal">Отмена</button></div>':""}
        </section>
      `;const r=Ws.find(_=>_.goal===i)||Ws[0],a=e.words.filter(_=>ks(e.progressMap.get(_.id))).length,o=e.words.filter(_=>Lc(e.progressMap.get(_.id))).length,c=It(e.words,e.progressMap,e.todayStr,999).length,l=e.todayLog,d=`
      <div class="row" style="justify-content:space-between">
        <span class="badge warn">${p(r.title)} · ${i} ${Qe(i,["слово","слова","слов"])} в день</span>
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
    `;if(l?.completed_at){const _=Hs(e.words,e.progressMap)>0&&c<=cs;return`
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
      `}let m=0,h=0,f=[];if(l?(m=l.new_ids.length,h=l.review_ids.length,f=ai(l.new_ids,l.review_ids).map(_=>[ws[_],!!l.steps[_]])):(m=ds(e.words,e.progressMap,Rn(i,c)).length,h=It(e.words,e.progressMap,e.todayStr,Tn[i]).length,f=ai(Array.from({length:m},(_,w)=>w),Array.from({length:h},(_,w)=>w)).map(_=>[ws[_],!1])),m===0&&h===0){const _=e.totalProgramWords>e.words.length;return`
        <section class="card srs-norm-card">
          ${d}
          <h3 style="margin:14px 0 4px">${_?"Все слова открытых уроков уже взяты в изучение!":"Все доступные слова программы освоены!"}</h3>
          <p class="muted small" style="margin:0">${_?"Сдайте следующий урок в разделе «Обучение», чтобы открыть новую порцию слов, или возвращайтесь завтра на интервальное повторение.":"Новых слов пока нет, и очередь повторений на сегодня чиста. Возвращайтесь завтра."}</p>
          ${u}
        </section>
      `}const g=f.filter(([,_])=>_).length,b=Math.max(1,f.length),y=2*Math.PI*34;return`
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
                stroke-dasharray="${y*g/b} ${y}"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <b>${g}/${b}</b>
          </div>
          <div>
            <h3 style="margin:0 0 4px;font-size:20px">
              Сегодня: ${m} ${Qe(m,["новое слово","новых слова","новых слов"])}${h>0?` и ${h} на повторение`:""}
            </h3>
            <p class="muted small" style="margin:0">Пройдите все шаги, чтобы закрыть дневную норму и получить +50 очков.</p>
          </div>
        </div>

        <div class="srs-steps-pills">
          ${f.map(([_,w])=>`
            <span class="srs-step-chip ${w?"done":""}">
              <i>${w?"✓":"•"}</i> ${p(_)}
            </span>
          `).join("")}
        </div>

        <button type="button" class="btn" id="srs-start-norm" style="width:100%;margin-top:12px">
          ${g>0?"Продолжить норму →":"Начать ежедневную норму"}
        </button>

        ${u}
      </section>
    `}renderTrainingOfDayCard(e,t){const i=In(e),n=!!e.todayTraining,r=i.length;return`
      <section class="card srs-train-card">
        <div class="row" style="justify-content:space-between">
          <span class="badge warn">Тренировка дня</span>
          ${n?'<span class="badge ok">✓ Выполнена сегодня</span>':""}
        </div>

        ${t.studentId?r===0&&!n?`<p class="muted small" style="margin:12px 0 0">
                 Пока тренировать нечего. Сначала выполните сегодняшнюю Ежедневную норму — выученные слова и те, что давались трудно, появятся здесь для закрепления.
               </p>`:`<p class="muted small" style="margin:12px 0 16px">
                 ${r>0?`${r} ${Qe(r,["слово","слова","слов"])}: свежие слова и те, что давались трудно. ${n?"Можно пройти ещё раз (очки за сегодня уже получены).":"За тренировку +10 очков."}`:"На сегодня все свежие и сложные слова повторены!"}
               </p>
               ${r>0?`<button type="button" class="btn ${n?"outline":""}" id="srs-start-training">
                        ${n?"Пройти ещё раз":"Начать тренировку"}
                      </button>`:""}`:`<p class="muted small" style="margin:12px 0 14px">
                 Войдите в аккаунт и выберите уровень ежедневной нормы, чтобы система автоматически подбирала свежие и сложные слова для закрепления (+10 очков).
               </p>
               <button type="button" class="btn outline sm" id="srs-goto-signin">Войти в аккаунт</button>`}
      </section>
    `}renderPersonalDictionary(e,t,i){const n=this.filter==="favorites"?i.favWords:this.filter==="difficult"?i.difficultWords:this.filter==="learning"?i.learningWords:this.filter==="learned"?i.learnedWords:e.words,r=this.searchQuery.trim().toLowerCase(),a=r?n.filter(o=>o.ru.toLowerCase().includes(r)||o.ar_vocalized.includes(r)||o.ar_plain.includes(r)||o.root&&o.root.includes(r)||o.transcription&&o.transcription.toLowerCase().includes(r)):n;return`
      <div class="card" style="margin-bottom:14px">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div class="row" style="gap:6px">
            <button type="button" class="seg-btn ${this.filter==="all"?"active":""}" data-dict-filter="all">
              Все слова (${e.words.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="favorites"?"active":""}" data-dict-filter="favorites">
              ⭐ Избранные (${i.favWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="difficult"?"active":""}" data-dict-filter="difficult">
              🔥 Сложные (${i.difficultWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learning"?"active":""}" data-dict-filter="learning">
              🌱 На изучении (${i.learningWords.length})
            </button>
            <button type="button" class="seg-btn ${this.filter==="learned"?"active":""}" data-dict-filter="learned">
              ✓ Выучено (${i.learnedWords.length})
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
            value="${p(this.searchQuery)}"
          />
        </div>
      </div>

      ${a.length===0?'<div class="card"><p class="muted" style="margin:0">В этой категории пока нет слов.</p></div>':`
        <div class="vocab-grid">
          ${a.map(o=>{const c=e.progressMap.get(o.id),l=e.favorites.has(o.id);return this.renderWordCard(o,c,l,t.harakatMode)}).join("")}
        </div>
      `}
    `}renderWordCard(e,t,i,n){let r='<span class="badge">Новое</span>';t?.known||t&&t.stage>=3?r=`<span class="badge ok">✓ Выучено${t.interval_days?` · ${t.interval_days} дн.`:""}</span>`:t&&t.stage>0&&(r=`<span class="badge warn">Этап ${t.stage}/5${t.next_review?` · повт. ${t.next_review.slice(5)}`:""}</span>`);const a=ri(t)?`<span class="badge danger-badge" title="Ошибок: ${t?.mistakes??0}">🔥 Сложное</span>`:"";return`
      <article class="card vocab-card">
        <div class="row" style="justify-content:space-between">
          <div class="row" style="gap:6px">
            ${r}
            ${a}
          </div>
          <div class="row" style="gap:6px">
            <button
              type="button"
              class="icon-btn ${i?"fav-active":""}"
              title="${i?"Убрать из избранного":"В избранное"}"
              data-toggle-fav="${e.id}"
            >${i?"★":"☆"}</button>
            <button type="button" class="icon-btn" title="Прослушать" data-dict-say="${e.id}">
              ${ee}
            </button>
          </div>
        </div>

        <div class="ar vocab-ar">${p(Q(e.ar_vocalized,n))}</div>
        ${e.transcription?`<div class="small muted">[${p(e.transcription)}]</div>`:""}
        <div class="vocab-ru">${p(e.ru)}</div>

        <div class="vocab-meta">
          ${e.part_of_speech?`<span>${p(bi(e.part_of_speech))}</span>`:""}
          ${e.root?`<span>Корень: <b class="ar">${p(e.root)}</b></span>`:""}
          ${e.plural_ar?`<span>Мн. ч.: <b class="ar">${p(Q(e.plural_ar,n))}</b></span>`:""}
        </div>
      </article>
    `}renderRetentionStatsAndHistory(e,t,i){const n=Math.max(1,e.words.length),r=Math.max(0,e.words.length-i.learningCount-i.learnedCount),a=e.history.filter(l=>l.is_correct).length,o=e.history.length>0?Math.round(a/e.history.length*100):100,c=new Map(e.words.map(l=>[l.id,l]));return`
      <div class="grid" style="margin-top:0;margin-bottom:16px">
        <div class="card">
          <div class="small muted">Твёрдо выучено</div>
          <div style="font-size:30px;font-weight:800;color:var(--ok)">${i.learnedCount}</div>
          <div class="small muted">из ${e.words.length} доступных слов</div>
        </div>
        <div class="card">
          <div class="small muted">На интервальном закреплении</div>
          <div style="font-size:30px;font-weight:800">${i.learningCount}</div>
          <div class="small muted">Сложных слов: <b>${i.difficultCount}</b> · Избранных: <b>${i.favCount}</b></div>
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
              <b>${i.learnedCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(i.learnedCount/n*100)}%;background:var(--ok)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>🌱 Первичное закрепление (интервал 1–6 дней)</span>
              <b>${i.learningCount}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(i.learningCount/n*100)}%;background:var(--gold)"></i></div>
          </div>
          <div>
            <div class="row" style="justify-content:space-between;font-size:14px">
              <span>📖 Новые слова в очереди программы</span>
              <b>${r}</b>
            </div>
            <div class="progress-track"><i style="width:${Math.round(r/n*100)}%"></i></div>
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
                        <td class="ar" style="font-size:21px">${p(d?Q(d.ar_vocalized,t.harakatMode):"—")}</td>
                        <td>${p(d?.ru||"—")}</td>
                        <td>${l.is_correct?`<span class="badge ok">✓ Верно${l.rating===3?" · Легко":l.rating===1?" · Трудно":""}</span>`:'<span class="badge danger-badge">✕ Ошибка</span>'}</td>
                        <td class="small muted">${l.stage_before??0} → <b>${l.stage_after??0}</b></td>
                        <td class="small muted">${p(u)}</td>
                      </tr>
                    `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </section>
    `}bindEvents(e,t,i,n,r,a){e.querySelectorAll("[data-srs-sub]").forEach(l=>{l.addEventListener("click",()=>{this.subTab=l.dataset.srsSub||"dictionary",n()})}),e.querySelector("#srs-goto-signin")?.addEventListener("click",i.onRequireSignIn),e.querySelector("#srs-change-goal")?.addEventListener("click",()=>{this.choosingGoal=!0,n()}),e.querySelector("#srs-cancel-goal")?.addEventListener("click",()=>{this.choosingGoal=!1,n()}),e.querySelectorAll("[data-pick-goal]").forEach(l=>{l.addEventListener("click",async()=>{if(!i.studentId){this.flash="Войдите или зарегистрируйтесь, чтобы сохранить ваш индивидуальный план повторений.",i.onRequireSignIn();return}const d=Number(l.dataset.pickGoal);try{await Rc(d),this.choosingGoal=!1,this.flash=t.todayLog?"Уровень сохранён! Сегодняшний начатый план не меняется, новый объём вступит в силу завтра.":`✓ Выбран уровень: ${d} ${Qe(d,["новое слово","новых слова","новых слов"])} в день!`,await r()}catch(u){this.flash=`Ошибка сохранения уровня: ${u.message}`,await r()}})});const o=()=>{const l=ds(t.words,t.progressMap,3,t.todayLog?.new_ids??[]);if(!l.length){this.flash="Новых слов в доступных уроках пока больше нет.",this.mount(e,i);return}Ct.openDailyNorm({log:{student_id:i.studentId||"",day:t.todayStr,goal:3,new_ids:l.map(d=>d.id),review_ids:[],steps:{},accuracy:null,completed_at:null},extraMode:!0,allWords:t.words,harakatMode:i.harakatMode,currentStreak:i.profile?.streak??0,onFinished:r})};e.querySelector("#srs-start-extra")?.addEventListener("click",o),e.querySelector("#srs-start-norm")?.addEventListener("click",async()=>{if(!i.studentId||!i.profile?.daily_goal){i.onRequireSignIn();return}try{let l=t.todayLog;if(!l){const d=i.profile.daily_goal,u=It(t.words,t.progressMap,t.todayStr,999).length,m=ds(t.words,t.progressMap,Rn(d,u)),h=It(t.words,t.progressMap,t.todayStr,Tn[d]);l=await Ic(m.map(f=>f.id),h.map(f=>f.id))}Ct.openDailyNorm({log:l,extraMode:!1,allWords:t.words,harakatMode:i.harakatMode,currentStreak:i.profile.streak,onFinished:r,onStartExtra:Hs(t.words,t.progressMap)>l.new_ids.length?o:void 0})}catch(l){this.flash=`Не удалось запустить норму: ${l.message}`,await r()}}),e.querySelector("#srs-start-training")?.addEventListener("click",()=>{const l=In(t);l.length&&Ct.openWorkout({title:"Тренировка дня",targetWords:l,allWords:t.words,harakatMode:i.harakatMode,isOfficialDailyTraining:!0,alreadyRewardedToday:!!t.todayTraining,studentSignedIn:!!i.studentId,onFinished:r})}),e.querySelectorAll("[data-dict-filter]").forEach(l=>{l.addEventListener("click",()=>{this.filter=l.dataset.dictFilter||"all",n()})});const c=e.querySelector("#srs-dict-search");c?.addEventListener("input",()=>{this.searchQuery=c.value;const l=c.selectionStart??this.searchQuery.length;n();const d=e.querySelector("#srs-dict-search");d&&(d.focus(),d.setSelectionRange(l,l))}),e.querySelector("#srs-custom-drill")?.addEventListener("click",()=>{const d=(this.filter==="favorites"?a.favWords:this.filter==="difficult"?a.difficultWords:this.filter==="learning"?a.learningWords:this.filter==="learned"?a.learnedWords:t.words).slice(0,12);d.length<2||Ct.openWorkout({title:this.filter==="favorites"?"Тренировка избранных слов":this.filter==="difficult"?"Отработка сложных слов":"Индивидуальная тренировка",targetWords:d,allWords:t.words,harakatMode:i.harakatMode,isOfficialDailyTraining:!1,alreadyRewardedToday:!0,studentSignedIn:!!i.studentId,onFinished:r})}),e.querySelectorAll("[data-dict-say]").forEach(l=>{l.addEventListener("click",()=>{const d=t.words.find(u=>u.id===Number(l.dataset.dictSay));d&&z.speakArabic(d.ar_vocalized,"m",d.audio_url)})}),e.querySelectorAll("[data-toggle-fav]").forEach(l=>{l.addEventListener("click",async()=>{const d=Number(l.dataset.toggleFav),u=t.favorites.has(d),m=await Or(i.studentId,d,u);m?t.favorites.add(d):t.favorites.delete(d),l.textContent=m?"★":"☆",l.classList.toggle("fav-active",m)})})}}const it={written:"✍️ Письменная работа / фото тетради",mix:"🧩 Интерактивный тест по уроку (микс)",ar2ru:"📖 Словарь: арабский → русский",ru2ar:"🔤 Словарь: русский → арабский",listen_pick:"🎧 Аудирование",build_sentence:"🧱 Сборка предложений",cards:"🗂 Карточки и упражнения"};function di(s){return s==="male"?"Мужская группа":s==="female"?"Женская группа":"Общая группа"}async function xd(s,e){let t=k.from("groups").select("*").order("created_at",{ascending:!1});e||(t=t.eq("teacher_id",s));const{data:i,error:n}=await t;if(n)throw n;return i??[]}async function Ed(s){const{data:e,error:t}=await k.from("groups").insert({teacher_id:s.teacherId,name:s.name.trim(),section:s.section,current_level_id:s.currentLevelId}).select("*").single();if(t)throw t;return e}async function Td(s,e){const{error:t}=await k.from("groups").update(e).eq("id",s);if(t)throw t}async function Ad(s){const{data:e,error:t}=await k.rpc("regenerate_group_invite_code",{p_group_id:s});if(t)throw t;return String(e||"")}async function Ld(s,e){const{error:t}=await k.from("group_members").delete().eq("group_id",s).eq("student_id",e);if(t)throw t}async function Vn(s){const{data:e,error:t}=await k.rpc("get_group_gradebook",{p_group_id:s});if(t)throw t;return Array.isArray(e)?e:[]}async function Rd(s){const{data:e,error:t}=await k.from("assignments").select("*").eq("group_id",s).order("created_at",{ascending:!1});if(t)throw t;return e??[]}async function Id(s){const{data:e,error:t}=await k.rpc("create_group_assignment",{p_group_id:s.groupId,p_lesson_id:s.lessonId,p_title:s.title,p_type:s.type,p_question_count:s.questionCount,p_instructions:s.instructions||null,p_due_date:s.dueDate||null,p_ref_body:s.refBody||null,p_notify:s.notify});if(t)throw t;return e}async function Cd(s){const{error:e}=await k.from("assignments").delete().eq("id",s);if(e)throw e}async function Od(s){const[e,t]=await Promise.all([k.from("submissions").select("*, profiles(full_name)").eq("assignment_id",s).order("submitted_at",{ascending:!1}),k.from("written_subs").select("*, profiles(full_name)").eq("assignment_id",s).order("updated_at",{ascending:!1})]);if(e.error)throw e.error;if(t.error)throw t.error;return{quiz:e.data??[],written:t.data??[]}}async function Pd(s){const{data:e,error:t}=await k.rpc("review_written_homework",{p_submission_id:s.submissionId,p_status:s.status,p_comment:s.comment});if(t)throw t;return e}async function jd(s,e){const{error:t}=await k.from("submissions").update({teacher_comment:e.trim()||null}).eq("id",s);if(t)throw t}async function Br(s){if(!s.length)return[];const e=[];for(const t of s){const{data:i}=await k.storage.from("homework").createSignedUrl(t,3600);if(i?.signedUrl){const n=t.split("/");e.push({path:t,url:i.signedUrl,name:n[n.length-1]||"Файл"})}}return e}async function qd(s){const{data:e,error:t}=await k.rpc("send_teacher_message",{p_title:s.title,p_body:s.body,p_audience:s.audience,p_audience_ref:s.audienceRef,p_assignment_id:null});if(t)throw t;return Number(e??0)}async function Nd(s){const{data:e,error:t}=await k.from("messages").select("*").eq("sender_id",s).order("created_at",{ascending:!1}).limit(25);if(t)throw t;return e??[]}async function Md(s){const{data:e,error:t}=await k.from("group_members").select("group_id, groups(*)").eq("student_id",s);if(t)throw t;const i=[];for(const h of e??[])h.groups&&!h.groups.archived_at&&i.push(h.groups);if(!i.length)return{groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}};const n=i.map(h=>h.id),[r,a,o,c]=await Promise.all([k.from("assignments").select("*").in("group_id",n).order("created_at",{ascending:!1}),k.from("submissions").select("*").eq("student_id",s),k.from("written_subs").select("*").eq("student_id",s),k.from("assignment_refs").select("assignment_id, body")]),l=r.data??[],d={};for(const h of a.data??[])d[h.assignment_id]=h;const u={};for(const h of o.data??[])u[h.assignment_id]=h;const m={};for(const h of c.data??[])h.body&&(m[h.assignment_id]=h.body);return{groups:i,assignments:l,quizSubs:d,writtenSubs:u,refs:m}}async function Ud(s){const{error:e}=await k.rpc("leave_group",{p_group_id:s});if(e)throw e}async function Dd(s){const{data:e,error:t}=await k.rpc("get_homework_questions",{p_assignment_id:s});if(t)throw t;return e??[]}async function Bd(s,e,t){const{data:i,error:n}=await k.rpc("submit_homework_quiz",{p_assignment_id:s,p_score:Math.round(e),p_answers:t??[]});if(n)throw n;return i}async function Fd(s,e,t){const i=Array.from(t).slice(0,10),n=[];for(let r=0;r<i.length;r++){const a=i[r],o=a.name.replace(/[^a-zA-Z0-9._-]/g,"_"),c=`${s}/${e}/${Date.now()}_${r+1}_${o}`,{error:l}=await k.storage.from("homework").upload(c,a,{upsert:!0,contentType:a.type||"image/jpeg"});if(l)throw l;n.push(c)}return n}async function Wd(s){const{data:e,error:t}=await k.rpc("submit_written_homework",{p_assignment_id:s.assignmentId,p_note:s.note,p_files:s.files});if(t)throw t;return e}async function Hd(s){const{data:e,error:t}=await k.from("message_recipients").select("message_id, read_at, messages(id, title, body, audience_label, assignment_id, created_at)").eq("student_id",s).order("message_id",{ascending:!1}).limit(30);if(t)throw t;const i=[];for(const n of e??[])n.messages&&i.push({message_id:n.message_id,read_at:n.read_at,title:n.messages.title,body:n.messages.body,audience_label:n.messages.audience_label,assignment_id:n.messages.assignment_id,created_at:n.messages.created_at});return i.sort((n,r)=>n.created_at<r.created_at?1:-1),i}async function Gs(s){await k.rpc("mark_message_read",{p_message_id:s})}async function zd(){await k.rpc("mark_all_messages_read")}async function Vd(s,e){let t={groups:[],assignments:[],quizSubs:{},writtenSubs:{},refs:{}},i=null,n=[],r={},a=null;const o=async()=>{t=await Md(e.studentId),r={};for(const[l,d]of Object.entries(t.writtenSubs))d.files?.length&&(r[l]=await Br(d.files))},c=()=>{if(i){const l=i;s.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;margin-bottom:12px">
            <div>
              <span class="badge ok">${p(it[l.type])}</span>
              <h3 style="margin:6px 0 0">${p(l.title)}</h3>
            </div>
            <button type="button" class="btn outline sm" id="hw-quiz-cancel">← К списку заданий</button>
          </div>
          <div id="hw-runner-slot"></div>
        </section>
      `,s.querySelector("#hw-quiz-cancel")?.addEventListener("click",()=>{i=null,c()});const d=s.querySelector("#hw-runner-slot");d&&new zt().mount(d,{exercises:n,harakatMode:e.harakatMode,finalCheckMode:!1,onComplete:async(u,m)=>{await Bd(l.id,u,m),i=null,a=`✓ Домашнее задание «${l.title}» сдано (${u}%)! Начислено +25 XP за первое выполнение.`,await o(),c(),await e.onChanged()}});return}s.innerHTML=`
      ${a?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${p(a)}</b></div>`:""}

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
                        <b>${p(l.name)}</b>
                        <div class="small muted">${p(di(l.section))} · код ${p(l.invite_code)}</div>
                      </div>
                      <button type="button" class="btn outline sm" data-leave-group="${l.id}" data-group-name="${p(l.name)}">Выйти</button>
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
            ${t.assignments.map(l=>{const d=t.groups.find(m=>m.id===l.group_id)?.name||"Группа";if(l.type==="written"){const m=t.writtenSubs[l.id],h=r[l.id]??[],f=t.refs[l.id],g=m?m.status==="checked"?'<span class="badge ok">✓ Зачтено преподавателем</span>':m.status==="redo"?'<span class="badge danger-badge">↻ Отправлено на доработку</span>':'<span class="badge">⏳ Отправлено на проверку</span>':'<span class="badge">Не сдано</span>';return`
                    <div style="padding:14px 16px;border-radius:15px;border:1px solid var(--border);background:var(--bg)">
                      <div class="row" style="justify-content:space-between;margin-bottom:6px">
                        <div class="row" style="gap:6px">
                          <span class="badge">${p(d)}</span>
                          <span class="badge">${p(it[l.type])}</span>
                          ${l.due_date?`<span class="small muted">Срок: <b>${p(l.due_date)}</b></span>`:""}
                        </div>
                        ${g}
                      </div>

                      <h4 style="margin:4px 0 6px;font-size:17px">${p(l.title)}</h4>
                      ${l.instructions?`<p class="small muted" style="margin:0 0 10px">${p(l.instructions)}</p>`:""}

                      ${m?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                               <b>Комментарий преподавателя:</b> ${p(m.teacher_comment)}
                             </div>`:""}

                      ${m&&f?`<div style="padding:10px 12px;border-radius:11px;background:var(--surface);border:1px dashed var(--gold);margin-bottom:10px;font-size:14px">
                               <b>🔑 Эталон для самопроверки:</b>
                               <div style="margin-top:4px;white-space:pre-wrap">${p(f)}</div>
                             </div>`:""}

                      ${h.length?`<div class="small muted" style="margin-bottom:6px">Ваши загруженные фото тетради (${h.length}):</div>
                             <div class="row" style="gap:8px;margin-bottom:10px">
                               ${h.map(b=>b.name.toLowerCase().endsWith(".pdf")?`<a href="${p(b.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${p(b.name)}</a>`:`<a href="${p(b.url)}" target="_blank" rel="noopener">
                                          <img src="${p(b.url)}" alt="${p(b.name)}" style="width:76px;height:76px;object-fit:cover;border-radius:10px;border:1px solid var(--border)" />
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
                            >${p(m?.note||"")}</textarea>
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
                        <span class="badge">${p(d)}</span>
                        <span class="badge">${p(it[l.type])}</span>
                        ${l.due_date?`<span class="small muted">Срок: <b>${p(l.due_date)}</b></span>`:""}
                      </div>
                      ${u?`<span class="badge ok">✓ Сдано: ${u.score}%</span>`:`<span class="badge">Вопросов: ${l.question_count}</span>`}
                    </div>
                    <h4 style="margin:4px 0 6px;font-size:17px">${p(l.title)}</h4>
                    ${l.instructions?`<p class="small muted" style="margin:0 0 10px">${p(l.instructions)}</p>`:""}
                    ${u?.teacher_comment?`<div style="padding:10px 12px;border-radius:11px;background:var(--brand-soft);border:1px solid var(--brand);margin-bottom:10px;font-size:14px">
                             <b>Комментарий преподавателя:</b> ${p(u.teacher_comment)}
                           </div>`:""}
                    <button type="button" class="btn sm" data-start-hw-quiz="${l.id}">
                      ${u?"Пройти повторно для улучшения балла":"▶ Начать выполнение (+25 XP)"}
                    </button>
                  </div>
                `}).join("")}
          </div>
        </section>
      `:""}
    `,s.querySelectorAll("[data-leave-group]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.leaveGroup||"",u=l.dataset.groupName||"группы";window.confirm(`Покинуть учебную группу «${u}»?`)&&(await Ud(d),a=`Вы покинули группу «${u}».`,await o(),c(),await e.onChanged())})}),s.querySelectorAll("[data-start-hw-quiz]").forEach(l=>{l.addEventListener("click",async()=>{const d=l.dataset.startHwQuiz||"",u=t.assignments.find(m=>m.id===d);if(u){l.setAttribute("disabled","true"),l.textContent="Загрузка заданий…";try{const m=await Dd(d);if(!m.length){a="В выбранном уроке пока нет опубликованных тестовых упражнений этого типа.",c();return}i=u,n=m,c()}catch(m){a=`Ошибка загрузки задания: ${m.message}`,c()}}})}),s.querySelectorAll(".form-submit-written").forEach(l=>{l.addEventListener("submit",async d=>{d.preventDefault();const u=l.dataset.asgId||"",m=l.querySelector('textarea[name="note"]'),h=l.querySelector('input[type="file"]'),f=l.querySelector('button[type="submit"]'),g=(m?.value||"").trim(),b=h?.files,y=t.writtenSubs[u]?.files??[];if(!g&&(!b||b.length===0)&&y.length===0){a="Напишите ответ или прикрепите хотя бы одно фото тетради.",c();return}f&&(f.disabled=!0,f.textContent="Загрузка файлов в защищённое хранилище…");try{let _=[...y];if(b&&b.length>0){const w=await Fd(e.studentId,u,b);_=[...y,...w].slice(-10)}await Wd({assignmentId:u,note:g,files:_}),a="✓ Письменная работа успешно отправлена преподавателю (+25 XP за первую сдачу)!",await o(),c(),await e.onChanged()}catch(_){a=`Не удалось отправить работу: ${_.message}`,c()}})})};await o(),c()}const Kd={norm:"Ежедневная норма слов",training:"Тренировка дня",lesson_check:"Проверка урока",skill:"Тренировка навыка",exam:"Успешная сдача экзамена",hw:"Домашнее задание"};async function Gd(s,e){const t=e.profile,i=e.overview,n=yi(t?.tz||"Europe/Moscow"),[r,a,o,c,l]=await Promise.all([k.from("lesson_progress").select("*").eq("student_id",e.userId),k.from("word_progress").select("*").eq("student_id",e.userId),k.from("exam_attempts").select("id, exam_id, score_pct, passed, finished_at, exams(title, scope)").eq("student_id",e.userId).order("finished_at",{ascending:!1}).limit(10),k.from("xp_log").select("*").eq("student_id",e.userId).order("created_at",{ascending:!1}).limit(12),k.from("daily_log").select("completed_at, accuracy").eq("student_id",e.userId).eq("day",n).maybeSingle()]),d=Es(),u=r.data??[],m=(i?.lessons??[]).filter(P=>P.status==="published"),h=new Set(m.map(P=>P.id)),f=new Set,g=new Set;for(const[P,W]of Object.entries(d)){const ue=Number(P);h.has(ue)&&(W.best_score>=ge&&f.add(ue),W.golden&&g.add(ue))}for(const P of u)h.has(P.lesson_id)&&((P.best_score>=ge||P.completed_at)&&f.add(P.lesson_id),P.golden&&g.add(P.lesson_id));const b=Math.max(1,m.length),y=Math.min(100,Math.round(f.size/b*100)),_=a.data??[],w=_.filter(P=>ks(P)).length,S=_.filter(P=>P.stage>0&&P.stage<3&&!P.known).length,x=o.data??[],$=x.filter(P=>P.passed&&P.exams?.scope!=="placement").length,E=c.data??[],j=E.filter(P=>P.day===n).reduce((P,W)=>P+W.amount,0),T=!!l.data?.completed_at,A=i?.levels.find(P=>P.id===t?.current_level_id)||i?.levels.find(P=>P.number===1)||i?.levels.find(P=>P.number===0)||null,B=i?.modules.find(P=>P.id===t?.current_module_id)||i?.modules.find(P=>P.level_id===A?.id)||null,K=e.progression??null,I=K?m.filter(P=>K.unlockedLessonIds.has(P.id)):m,M=I.find(P=>!f.has(P.id))||I[0]||null;let D="Рекомендация",se="Продолжайте движение по программе",ye="Выберите следующий урок или выполните тренировку слов.",O="К обучению →",V=()=>e.onOpenTab("study");t?.placement_completed_at?!t?.daily_goal||!T?(D="Ежедневная норма",se=t?.daily_goal?"Закройте сегодняшнюю норму слов":"Выберите комфортный темп изучения слов",ye="Интервальное повторение закрепляет лексику в долговременной памяти и приносит +50 XP в день.",O="Перейти к практике →",V=()=>e.onOpenTab("practice")):M&&!f.has(M.id)?(D="Следующий урок",se=M.title,ye="Пройдите урок и закройте итоговую проверку на 90%+, чтобы получить золотую отметку.",O="Открыть урок →",V=()=>e.onOpenLesson(M)):(D="Контроль знаний",se="Проверьте себя на экзамене главы или модуля",ye="Закрепите изученный материал контрольным экзаменом с таймером (+40 XP).",O="Перейти к экзаменам →",V=()=>e.onOpenTab("exams")):(D="Определение уровня",se="Пройдите Вступительное тестирование",ye=`Узнайте свой точный стартовый уровень (от Уровня ${i?.levels[0]?.number??1} до Уровня 5), чтобы не повторять знакомые темы.`,O="Определить уровень →",V=()=>e.onOpenTab("exams"));const Z=[{title:"Первый шаг",sub:"Завершён первый урок программы",unlocked:f.size>=1},{title:"Золотой стандарт",sub:"Урок сдан на 90%+ без подсказок",unlocked:g.size>=1},{title:"Постоянство",sub:"Серия занятий от 3 дней подряд",unlocked:(t?.streak??0)>=3},{title:"Крепкий словарь",sub:"Закреплено 25+ арабских слов",unlocked:w>=25},{title:"Испытание пройдено",sub:"Успешно сдан контрольный экзамен",unlocked:$>=1},{title:"Модуль освоен",sub:"Пройдено 12+ уроков курса",unlocked:f.size>=12}],ve=t?.role==="teacher"||t?.role==="admin",ne=t?.role==="admin",$e=ne?"Администратор":t?.role==="teacher"?"Преподаватель":"Ученик";s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${p(e.flash)}</div>`:""}

    <!-- Шапка профиля и настройки -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;align-items:flex-start;gap:12px">
        <div>
          <div class="row" style="gap:8px">
            <span class="badge ok">${t?.study_mode==="group"?"В группе с преподавателем":"Самостоятельное обучение"}</span>
            <span class="badge">${$e}</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,28px)">${p(t?.full_name||e.userEmail)}</h1>
          <p class="small muted" style="margin:0">${p(e.userEmail)}</p>
          <p class="small muted" style="margin:4px 0 0">
            Текущий уровень: <b style="color:var(--ink)">${p(A?.title||"Уровень 1")}</b>
            ${B?` · Модуль: <b style="color:var(--ink)">${p(B.title)}</b>`:""}
          </p>
        </div>

        <div class="row" style="gap:8px">
          <button type="button" class="btn outline sm" id="prof-open-settings">
            ${Rr} <span>Настройки профиля</span>
          </button>
          ${t?.role==="admin"||t?.role==="teacher"||t?.study_mode==="group"?`<button type="button" class="btn outline sm" id="prof-open-live">
                   ${ki} <span>Эфир</span>
                 </button>`:""}
          <button type="button" class="btn outline sm" id="btn-signout">Выйти</button>
        </div>
      </div>

      <div style="margin-top:16px">
        <div class="row" style="justify-content:space-between;font-size:14px;margin-bottom:6px">
          <span>Общий прогресс по опубликованной программе</span>
          <b>${f.size} из ${m.length} уроков (${y}%)</b>
        </div>
        <div class="mod-progress-track"><div class="mod-progress-fill" style="width:${y}%"></div></div>
      </div>
    </section>

    ${ve?`
      <!-- Ролевая панель управления (отображается ТОЛЬКО преподавателю и администратору — п. 5 ТЗ) -->
      <section class="card" style="margin-bottom:16px;border-color:var(--brand)">
        <div class="row" style="justify-content:space-between;gap:12px">
          <div>
            <span class="badge ok">Управление и преподавание</span>
            <h3 style="margin:8px 0 4px">${ne?"Панель администратора и преподавателя":"Кабинет преподавателя"}</h3>
            <p class="small muted" style="margin:0">
              ${ne?"Управление курсами, уроками, исламскими источниками, переводами, Аудиостудией, учениками и эфирами.":"Управление учебными группами, проверка домашних заданий, назначение экзаменов и проведение эфиров."}
            </p>
          </div>
          <div class="row" style="gap:8px">
            <button type="button" class="btn outline sm" id="prof-open-teacher">
              ${Mr} <span>Кабинет преподавателя</span>
            </button>
            ${ne?`<button type="button" class="btn sm" id="prof-open-admin">
                     ${Ur} <span>Администрирование</span>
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
        <div class="small muted">Выучено · На закреплении: <b>${S}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Экзамены и тесты</div>
        <div style="font-size:28px;font-weight:800;margin:4px 0">${$}</div>
        <div class="small muted">Успешно сдано · Попыток: <b>${x.length}</b></div>
      </div>

      <div class="card">
        <div class="small muted">Активность и опыт</div>
        <div style="font-size:28px;font-weight:800;color:var(--brand);margin:4px 0">${t?.streak??0} дн.</div>
        <div class="small muted">Всего: <b>${t?.xp??0} XP</b> · Сегодня: <b>+${j}</b></div>
      </div>
    </div>

    <!-- Достижения ученика -->
    <section class="card" style="margin-bottom:16px">
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <h3 style="margin:0">Достижения</h3>
        <span class="badge ok">Открыто: ${Z.filter(P=>P.unlocked).length} из ${Z.length}</span>
      </div>
      <div class="ach-grid">
        ${Z.map(P=>`
          <div class="ach-chip ${P.unlocked?"unlocked":""}">
            <div class="ach-dot">${P.unlocked?"✓":"•"}</div>
            <div>
              <div class="ach-title">${p(P.title)}</div>
              <div class="small muted">${p(P.sub)}</div>
            </div>
          </div>
        `).join("")}
      </div>
    </section>

    <!-- Персональная рекомендация -->
    <section class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)">
      <div class="row" style="justify-content:space-between;gap:12px">
        <div>
          <span class="badge ok">${p(D)}</span>
          <h3 style="margin:8px 0 4px">${p(se)}</h3>
          <p class="small muted" style="margin:0">${p(ye)}</p>
        </div>
        <button type="button" class="btn gold sm" id="cab-rec-btn">${p(O)}</button>
      </div>
    </section>

    <!-- Учебные группы преподавателя и домашние задания -->
    <div id="student-groups-hw-slot"></div>

    <!-- История занятий и настройки уровня -->
    <div class="srs-top-cards">
      <section class="card">
        <h3 style="margin:0 0 10px">История занятий</h3>
        ${E.length===0&&x.length===0?'<p class="small muted" style="margin:0">Завершите урок, ежедневную норму, домашнее задание или экзамен — здесь появится хронология ваших занятий.</p>':`
          <div class="list-stack">
            ${E.map(P=>{const W=new Date(P.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"});return`
                  <div class="admin-item-row" style="padding:10px 12px">
                    <div>
                      <b>${p(Kd[P.source]||P.source)}</b>
                      <div class="small muted">${p(W)}</div>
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
  `,s.querySelector("#btn-signout")?.addEventListener("click",e.onSignOut),s.querySelector("#prof-open-settings")?.addEventListener("click",e.onOpenSettings),s.querySelector("#cab-open-settings-card")?.addEventListener("click",e.onOpenSettings),s.querySelector("#prof-open-live")?.addEventListener("click",e.onOpenLive),s.querySelector("#prof-open-teacher")?.addEventListener("click",()=>e.onOpenTeacher?.()),s.querySelector("#prof-open-admin")?.addEventListener("click",()=>e.onOpenAdmin?.()),s.querySelector("#cab-open-placement")?.addEventListener("click",()=>e.onOpenTab("exams")),s.querySelector("#cab-rec-btn")?.addEventListener("click",V);const De=s.querySelector("#student-groups-hw-slot");De&&await Vd(De,{studentId:e.userId,harakatMode:t?.harakat_mode||"full",onChanged:async()=>{e.onProfileRefresh&&await e.onProfileRefresh()}})}class Jd{selectedIndex=0;selectedForm="isolated";mount(e,t){const i=t.letters??[],n=t.harakat??[],r=t.audio_map??{};if(!i.length){e.innerHTML='<p class="muted">Материалы алфавита ещё не добавлены.</p>';return}const a=()=>{const o=i[this.selectedIndex]||i[0],c=[["isolated","Отдельно"],["initial","В начале"],["medial","В середине"],["final","В конце"]],l=o.forms[this.selectedForm];e.innerHTML=`
        <div class="alpha-tabs">
          ${i.map((u,m)=>`
            <button type="button" class="alpha-tab ${m===this.selectedIndex?"active":""}" data-letter-idx="${m}">
              <span class="ar alpha-tab-char">${p(u.char)}</span>
              <span>${p(u.name_ru)}</span>
            </button>
          `).join("")}
        </div>

        <div class="card alpha-spotlight">
          <div class="alpha-main">
            <div class="alpha-glyph-box">
              <div class="ar alpha-big-glyph">${p(o.char)}</div>
              <button type="button" class="btn outline sm" data-speak="${p(o.name_ar)}">
                ${ee} <span>${p(o.name_ru)} (${p(o.name_ar)})</span>
              </button>
            </div>
            <div class="alpha-details">
              <div class="row">
                <span class="badge ${o.connects_left?"ok":"warn"}">
                  ${o.connects_left?"✓ Соединяется с обеих сторон":"⊘ Не соединяется слева"}
                </span>
              </div>
              <h3 style="margin:10px 0 4px">Звучание: ${p(o.sound)}</h3>
              <p class="muted small" style="margin:0 0 14px">${p(o.tip)}</p>

              <div class="small muted" style="font-weight:700;margin-bottom:6px">4 позиции в слове (нажмите для прописи):</div>
              <div class="forms-grid">
                ${c.map(([u,m])=>`
                  <button type="button" class="form-box ${this.selectedForm===u?"active":""}" data-form-key="${u}">
                    <span class="ar form-glyph">${p(o.forms[u])}</span>
                    <span class="small muted">${m}</span>
                  </button>
                `).join("")}
              </div>

              <div class="small muted" style="font-weight:700;margin:14px 0 6px">Чтение слогов с краткими гласными (нажмите, чтобы услышать):</div>
              <div class="row">
                ${o.syllables.map(u=>`
                  <button type="button" class="syllable-btn" data-speak="${p(u)}">
                    <span class="ar">${p(u)}</span>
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
              <p class="small muted" style="margin:2px 0 0">Обведите форму «${p(l)}» пальцем, стилусом или мышью по контуру на строке.</p>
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
                  <b>${p(u.name)}</b>
                  <button type="button" class="syllable-btn sm" data-speak="${p(u.sample)}">
                    <span class="ar">${p(u.sample)}</span>
                  </button>
                </div>
                <p class="small muted" style="margin:8px 0 0">${p(u.desc)}</p>
              </div>
            `).join("")}
          </div>
        `:""}
      `,e.querySelectorAll("[data-letter-idx]").forEach(u=>{u.addEventListener("click",()=>{this.selectedIndex=Number(u.dataset.letterIdx||0),this.selectedForm="isolated",a()})}),e.querySelectorAll("[data-form-key]").forEach(u=>{u.addEventListener("click",()=>{this.selectedForm=u.dataset.formKey||"isolated",a()})}),e.querySelectorAll("[data-speak]").forEach(u=>{u.addEventListener("click",()=>{const m=u.dataset.speak||"";z.speakArabic(m,"m",r[m]||null)})});const d=e.querySelector("#trace-canvas");d&&(this.initTracingCanvas(d,l),e.querySelector("#canvas-clear")?.addEventListener("click",()=>{this.initTracingCanvas(d,l)}))};a()}initTracingCanvas(e,t){const i=e.getContext("2d");if(!i)return;const n=e.width,r=e.height;i.clearRect(0,0,n,r),i.save(),i.strokeStyle="rgba(15, 110, 86, 0.25)",i.setLineDash([8,6]),i.lineWidth=2,i.beginPath(),i.moveTo(32,r*.68),i.lineTo(n-32,r*.68),i.stroke(),i.setLineDash([]),i.fillStyle="rgba(15, 110, 86, 0.55)",i.font="600 13px Manrope, sans-serif",i.textAlign="right",i.fillText("← направление письма справа налево",n-36,26),i.fillStyle="rgba(15, 110, 86, 0.16)",i.font='700 126px "Noto Naskh Arabic", "Amiri", serif',i.textAlign="center",i.textBaseline="alphabetic",i.direction="rtl",i.fillText(t,n/2,r*.68),i.restore();let a=!1;const o=l=>{const d=e.getBoundingClientRect();return{x:(l.clientX-d.left)*e.width/d.width,y:(l.clientY-d.top)*e.height/d.height}};e.onpointerdown=l=>{a=!0,e.setPointerCapture(l.pointerId);const d=o(l);i.strokeStyle="#0f6e56",i.lineWidth=7,i.lineCap="round",i.lineJoin="round",i.beginPath(),i.moveTo(d.x,d.y)},e.onpointermove=l=>{if(!a)return;const d=o(l);i.lineTo(d.x,d.y),i.stroke()};const c=()=>{a=!1};e.onpointerup=c,e.onpointercancel=c}}class Qd{tab="main";harakat="full";showTranslation=!0;readingTrMode="paragraph";rootFilter=null;playingSectionId=null;activeLineId=null;mount(e,t){this.harakat=t.initialHarakat,this.tab="main",this.rootFilter=null;const{bundle:i}=t,n=i.lesson.lesson_type==="alphabet",r=i.sections.some(d=>d.kind==="dialog"),a=i.sections.some(d=>d.kind==="text")||i.lesson.lesson_type==="reading",o=n?"✍️ Буквы и пропись":a&&!r?"📜 Текст для чтения":a&&r?"📖 Диалог и текст":"📖 Диалог",c=new Map(t.characters.map(d=>[d.id,d])),l=()=>{z.stop(),this.playingSectionId=null,this.activeLineId=null;const d=[["main",o],["vocabulary",`🔤 Словарь (${i.words.length})`],["grammar","📐 Грамматика"],["exercises",`🧩 Упражнения (${i.exercises.length})`],["final_check","⭐ Итоговая проверка"]];e.innerHTML=`
        <div class="lesson-topbar">
          <button type="button" class="btn outline sm" id="lesson-back">← К урокам модуля</button>
          <div class="row">
            <div class="seg-group" role="group" aria-label="Режим огласовок">
              ${[["full","Огласовки: все"],["endings","Окончания"],["plain","Без огласовок"]].map(([m,h])=>`<button type="button" class="seg-btn ${this.harakat===m?"active":""}" data-harakat="${m}">${h}</button>`).join("")}
            </div>
            <button type="button" class="seg-btn ${this.showTranslation?"active":""}" id="toggle-tr">
              ${this.showTranslation?"Перевод: ВКЛ":"Перевод: СКРЫТ"}
            </button>
          </div>
        </div>

        <section class="card lesson-banner">
          <div class="row" style="justify-content:space-between">
            <span class="badge ok">${n?"Уровень 0 · Письменность":a&&!r?"📜 Книжное чтение · Связный текст":"Основной курс"} · ~${i.lesson.estimated_min} мин</span>
          </div>
          <h1 style="margin:8px 0 4px;font-size:clamp(22px,3vw,30px)">${p(i.lesson.title)}</h1>
          ${i.lesson.title_ar?`<div class="ar" style="font-size:26px;color:var(--brand)">${p(Q(i.lesson.title_ar,this.harakat))}</div>`:""}
          ${i.lesson.summary?`<p class="small muted" style="margin:8px 0 0">${p(i.lesson.summary)}</p>`:""}
        </section>

        ${i.sources.length?this.renderIslamicSources(i.sources):""}

        <nav class="lesson-tabs" aria-label="Разделы урока">
          ${d.map(([m,h])=>`<button type="button" class="ltab ${this.tab===m?"active":""}" data-ltab="${m}">${h}</button>`).join("")}
        </nav>

        <div id="lesson-tab-body" style="margin-top:16px"></div>
      `,e.querySelector("#lesson-back")?.addEventListener("click",()=>{z.stop(),t.onBack()}),e.querySelectorAll("[data-harakat]").forEach(m=>{m.addEventListener("click",()=>{this.harakat=m.dataset.harakat||"full",l()})}),e.querySelector("#toggle-tr")?.addEventListener("click",()=>{this.showTranslation=!this.showTranslation,l()}),e.querySelectorAll("[data-ltab]").forEach(m=>{m.addEventListener("click",()=>{this.tab=m.dataset.ltab||"main",l()})}),e.querySelectorAll("[data-speak-source]").forEach(m=>{m.addEventListener("click",()=>{const h=m.dataset.speakSource||"",f=m.dataset.sourceAudio||null,g=m.dataset.sourceType==="quran";z.speakArabic(h,"m",f,!g)})});const u=e.querySelector("#lesson-tab-body");if(u)if(this.tab==="main")if(n){const m=i.sections.find(h=>h.kind==="alphabet");new Jd().mount(u,m?.config||{})}else this.renderDialogs(u,i,c);else this.tab==="vocabulary"?this.renderVocabulary(u,i,t.studentId,t):this.tab==="grammar"?this.renderGrammar(u,i):this.tab==="exercises"?new zt().mount(u,{exercises:i.exercises,harakatMode:this.harakat,finalCheckMode:!1}):this.tab==="final_check"&&this.renderFinalCheck(u,t)};l()}renderIslamicSources(e){return e.map(t=>{let i=t.title;if(t.source_type==="quran"&&t.surah_name_ru&&t.ayah_from){const n=t.ayah_to&&t.ayah_to!==t.ayah_from?`${t.ayah_from}–${t.ayah_to}`:`${t.ayah_from}`;i=`Священный Коран · Сура ${t.surah_number} «${t.surah_name_ru}», аят ${n}`}else t.source_type==="hadith"&&t.collection_name&&(i=`Хадис · ${t.collection_name}${t.hadith_number?`, № ${t.hadith_number}`:""} (${t.authenticity_grade==="sahih"?"достоверный — сахих":t.authenticity_grade||""})`);return`
          <aside class="source-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                <span class="badge ok">✓ Источник проверен · Акыда ахлю-с-Сунна</span>
                ${t.source_type==="quran"?'<span class="badge">🎙 Чтец: шейх аль-Хусари</span>':""}
              </div>
              <button
                type="button"
                class="btn outline sm"
                data-speak-source="${p(t.ar_text)}"
                data-source-audio="${p(t.audio_url||"")}"
                data-source-type="${p(t.source_type)}"
              >
                ${ee} <span>Слушать</span>
              </button>
            </div>
            <div class="ar source-ar">﴿ ${p(Q(t.ar_text,this.harakat))} ﴾</div>
            ${this.showTranslation?`<div class="source-ru">«${p(t.ru_translation)}»</div>`:""}
            <div class="small muted" style="margin-top:6px;font-weight:600">${p(i)}</div>
          </aside>
        `}).join("")}renderDialogs(e,t,i){const n=t.sections.filter(l=>l.kind==="dialog"||l.kind==="text"),r=t.lesson.lesson_type==="reading",a=n.length>0?n.map(l=>({id:l.id,kind:l.kind==="text"||r?"text":"dialog",title:l.title,titleAr:l.title_ar,lines:t.lines.filter(d=>d.section_id===l.id)})):[{id:0,kind:r?"text":"dialog",title:r?"Текст для чтения":"Диалог урока",titleAr:null,lines:t.lines}],o=a.every(l=>l.kind==="text"),c=()=>{e.innerHTML=`
        <p class="small muted" style="margin:0 0 12px">
          ${o?"Читайте связный арабский абзац справа налево как страницу книги: нажмите на любое предложение для его озвучки или включите чтение всего текста с живой подсветкой.":"Нажмите на любую реплику или предложение, чтобы услышать их отдельно, или включите последовательное прослушивание с подсветкой."}
        </p>
        ${a.map(l=>l.kind==="text"?`
                <article class="card reading-book-card" style="margin-bottom:16px">
                  <div class="row" style="justify-content:space-between;margin-bottom:14px;gap:10px">
                    <div>
                      <span class="badge" style="margin-bottom:6px">📜 Связный текст для чтения</span>
                      <h3 style="margin:0">${p(l.title)}</h3>
                      ${l.titleAr?`<div class="ar small muted">${p(Q(l.titleAr,this.harakat))}</div>`:""}
                    </div>
                    <div class="row" style="gap:8px">
                      ${this.showTranslation?`
                        <div class="seg-group" role="group" aria-label="Вид перевода текста">
                          <button type="button" class="seg-btn ${this.readingTrMode==="paragraph"?"active":""}" data-tr-mode="paragraph">Абзацем</button>
                          <button type="button" class="seg-btn ${this.readingTrMode==="sentences"?"active":""}" data-tr-mode="sentences">По предложениям</button>
                        </div>
                      `:""}
                      <button type="button" class="btn sm ${this.playingSectionId===l.id?"gold":""}" data-play-scene="${l.id}">
                        ${this.playingSectionId===l.id?`${Sn} <span>Остановить</span>`:`${$n} <span>Прослушать весь текст</span>`}
                      </button>
                    </div>
                  </div>

                  ${this.showTranslation&&this.readingTrMode==="sentences"?`
                    <div class="reading-sentences-list">
                      ${l.lines.map((d,u)=>`
                            <div class="reading-sentence-row ${this.activeLineId===d.id?"speaking":""}" data-line-id="${d.id}">
                              <div class="reading-sentence-num">${u+1}</div>
                              <div style="flex:1">
                                <div class="ar reading-ar-line" dir="rtl">${p(Q(d.ar_vocalized,this.harakat))}</div>
                                <div class="reading-ru-line">${p(d.ru)}</div>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `:`
                    <div class="reading-page">
                      <div class="ar reading-prose" dir="rtl">
                        ${l.lines.map(d=>`<span class="reading-sentence ${this.activeLineId===d.id?"speaking":""}" data-line-id="${d.id}" title="Нажмите, чтобы прослушать это предложение">${p(Q(d.ar_vocalized,this.harakat))}</span>`).join(" ")}
                      </div>
                      ${this.showTranslation?`
                        <div class="reading-divider" aria-hidden="true"><span>✦ Перевод текста ✦</span></div>
                        <div class="reading-tr-prose">
                          ${l.lines.map(d=>`<span class="reading-tr-sentence ${this.activeLineId===d.id?"speaking":""}" data-line-id="${d.id}">${p(d.ru)}</span>`).join(" ")}
                        </div>
                      `:""}
                    </div>
                  `}
                </article>
              `:`
              <div class="card" style="margin-bottom:16px">
                <div class="row" style="justify-content:space-between;margin-bottom:14px">
                  <div>
                    <h3 style="margin:0">${p(l.title)}</h3>
                    ${l.titleAr?`<div class="ar small muted">${p(Q(l.titleAr,this.harakat))}</div>`:""}
                  </div>
                  <button type="button" class="btn sm ${this.playingSectionId===l.id?"gold":""}" data-play-scene="${l.id}">
                    ${this.playingSectionId===l.id?`${Sn} <span>Остановить</span>`:`${$n} <span>Прослушать весь диалог</span>`}
                  </button>
                </div>

                <div class="dialog-list">
                  ${l.lines.map(d=>{const u=d.character_id?i.get(d.character_id):void 0,m=u?.name_ru||"",h=d.speaker_name_ar||u?.name_ar||"",f=this.activeLineId===d.id;return`
                        <div class="dlg-line slot-${d.speaker_slot} ${f?"speaking":""}" data-line-id="${d.id}">
                          <div class="dlg-avatar slot-${d.speaker_slot}">
                            <span class="ar">${p((h||"أ").slice(0,1))}</span>
                          </div>
                          <div class="dlg-bubble">
                            <div class="dlg-meta">
                              <span class="small muted">${p(m)}</span>
                              ${h?`<span class="ar small muted">${p(Q(h,this.harakat))}</span>`:""}
                            </div>
                            <div class="ar dlg-ar">${p(Q(d.ar_vocalized,this.harakat))}</div>
                            ${this.showTranslation?`<div class="dlg-ru">${p(d.ru)}</div>`:""}
                          </div>
                        </div>
                      `}).join("")}
                </div>
              </div>
            `).join("")}
      `,e.querySelectorAll("[data-tr-mode]").forEach(l=>{l.addEventListener("click",()=>{this.readingTrMode=l.dataset.trMode||"paragraph",c()})}),e.querySelectorAll("[data-line-id]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.lineId),u=t.lines.find(m=>m.id===d);u&&(this.playingSectionId=null,this.activeLineId=u.id,c(),z.speakArabic(u.ar_vocalized,u.voice,u.audio_url).then(()=>{this.activeLineId===u.id&&(this.activeLineId=null,c())}))})}),e.querySelectorAll("[data-play-scene]").forEach(l=>{l.addEventListener("click",()=>{const d=Number(l.dataset.playScene);if(this.playingSectionId===d){z.stop(),this.playingSectionId=null,this.activeLineId=null,c();return}const u=a.find(m=>m.id===d);u&&(this.playingSectionId=d,z.playDialogSequence(u.lines,m=>{this.activeLineId=m,m===null&&(this.playingSectionId=null),c()}))})})};c()}renderVocabulary(e,t,i,n){const r=[...new Set(t.words.map(d=>d.root).filter(d=>!!d))],a=this.rootFilter?t.words.filter(d=>d.root===this.rootFilter):t.words,o=_i(),c=n?.practicedWordIds??new Set,l=t.words.filter(d=>c.has(d.id)).length;e.innerHTML=`
      ${t.words.length>0&&n?.onPracticeLessonWords?`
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
            ${r.map(d=>`<button type="button" class="seg-btn ${this.rootFilter===d?"active":""}" data-root="${p(d)}"><span class="ar">${p(d)}</span></button>`).join("")}
          </div>
        </div>
      `:""}

      <div class="vocab-grid">
        ${a.map(d=>`
          <article class="card vocab-card">
            <div class="row" style="justify-content:space-between">
              <div class="row" style="gap:6px">
                ${d.part_of_speech?`<span class="badge">${p(bi(d.part_of_speech))}</span>`:""}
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
                  ${ee}
                </button>
              </div>
            </div>

            <div class="ar vocab-ar">${p(Q(d.ar_vocalized,this.harakat))}</div>
            ${d.transcription?`<div class="small muted">[${p(d.transcription)}]</div>`:""}
            ${this.showTranslation?`<div class="vocab-ru">${p(d.ru)}</div>`:""}

            <div class="vocab-meta">
              ${d.plural_ar?`<div><span class="muted">Мн. ч.:</span> <span class="ar" style="font-size:18px">${p(Q(d.plural_ar,this.harakat))}</span></div>`:""}
              ${d.root?`<div><span class="muted">Корень:</span> <button type="button" class="link-chip ar" data-root="${p(d.root)}">${p(d.root)}</button></div>`:""}
            </div>

            ${d.grammar_notes?`<p class="small muted" style="margin:8px 0 0">${p(d.grammar_notes)}</p>`:""}

            ${d.examples.length?`
              <div class="vocab-examples">
                ${d.examples.map(u=>`
                  <div class="vocab-ex-item" style="cursor:pointer" data-speak-we="${p(u.ar_vocalized)}" data-speak-we-url="${p(u.audio_url||"")}" title="Нажмите, чтобы прослушать пример">
                    <div class="row" style="justify-content:space-between;align-items:flex-start">
                      <div class="ar" style="font-size:19px">${p(Q(u.ar_vocalized,this.harakat))}</div>
                      <span class="muted" style="opacity:.7">${ee}</span>
                    </div>
                    ${this.showTranslation?`<div class="small muted">${p(u.ru)}</div>`:""}
                  </div>
                `).join("")}
              </div>
            `:""}
          </article>
        `).join("")}
      </div>
    `,e.querySelector("#lesson-practice-words")?.addEventListener("click",()=>{n?.onPracticeLessonWords?.()}),e.querySelectorAll("[data-root]").forEach(d=>{d.addEventListener("click",()=>{const u=d.dataset.root||"";this.rootFilter=u||null,this.renderVocabulary(e,t,i,n)})}),e.querySelectorAll("[data-fav-word]").forEach(d=>{d.addEventListener("click",async()=>{const u=Number(d.dataset.favWord),m=await Or(i,u,o.has(u));m?o.add(u):o.delete(u),d.textContent=m?"★":"☆",d.classList.toggle("fav-active",m)})}),e.querySelectorAll("[data-speak-word]").forEach(d=>{d.addEventListener("click",()=>{const u=Number(d.dataset.speakWord),m=t.words.find(h=>h.id===u);m&&z.speakArabic(m.ar_vocalized,"m",m.audio_url)})}),e.querySelectorAll("[data-speak-we]").forEach(d=>{d.addEventListener("click",()=>{const u=d.dataset.speakWe||"",m=d.dataset.speakWeUrl||null;z.speakArabic(u,"m",m)})})}renderGrammar(e,t){if(!t.grammar.length){e.innerHTML='<div class="card"><p class="muted">Грамматический разбор для этого урока не требуется.</p></div>';return}e.innerHTML=t.grammar.map(i=>`
      <section class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 4px;font-size:21px">${p(i.title)}</h2>
        ${i.title_ar?`<div class="ar muted" style="font-size:20px;margin-bottom:10px">${p(i.title_ar)}</div>`:""}
        <div class="gram-prose">${Sc(i.explanation_md)}</div>

        ${(i.tables_json||[]).map(n=>`
          <div class="table-wrap" style="margin-top:16px">
            ${n.caption?`<div class="small muted" style="font-weight:700;margin-bottom:6px">${p(n.caption)}</div>`:""}
            <table class="gram-table">
              <thead>
                <tr>${n.headers.map(r=>`<th>${p(r)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${n.rows.map(r=>`<tr>${r.map(a=>/[\u0600-\u06FF]/.test(a)?`<td class="ar" style="font-size:20px">${p(Q(a,this.harakat))}</td>`:`<td>${p(a)}</td>`).join("")}</tr>`).join("")}
              </tbody>
            </table>
          </div>
        `).join("")}

        ${(i.comparisons_json||[]).length?`
          <h3 style="margin:18px 0 8px">Сравнение конструкций</h3>
          <div class="list-stack">
            ${i.comparisons_json.map(n=>`
              <div class="compare-box">
                <div class="compare-pair">
                  <div class="ar" style="font-size:20px">${p(n.left)}</div>
                  <div style="font-weight:800;color:var(--brand)">↔</div>
                  <div class="ar" style="font-size:20px">${p(n.right)}</div>
                </div>
                <div class="small muted" style="margin-top:6px">${p(n.note)}</div>
              </div>
            `).join("")}
          </div>
        `:""}

        ${(i.examples_json||[]).length?`
          <h3 style="margin:18px 0 8px">Примеры с озвучкой</h3>
          <div class="list-stack">
            ${i.examples_json.map(n=>`
              <div class="gram-example" data-speak-gram="${p(n.ar)}" data-speak-gram-url="${p(n.audio_url||"")}">
                <div class="row" style="justify-content:space-between">
                  <div class="ar" style="font-size:22px">${p(Q(n.ar,this.harakat))}</div>
                  <span class="muted">${ee}</span>
                </div>
                <div class="muted small">${p(n.ru)}</div>
              </div>
            `).join("")}
          </div>
        `:""}
      </section>
    `).join(""),e.querySelectorAll("[data-speak-gram]").forEach(i=>{i.addEventListener("click",()=>{z.speakArabic(i.dataset.speakGram||"","m",i.dataset.speakGramUrl||null)})})}renderFinalCheck(e,t){const i=t.bundle.exercises.filter(n=>n.type!=="pronunciation_repeat");e.innerHTML=`
      <div class="card" style="margin-bottom:14px">
        <h3 style="margin:0 0 6px">⭐ Итоговая проверка урока без подсказок</h3>
        <p class="small muted" style="margin:0 0 12px">
          Вопросы идут подряд без подсказок и без раскрытия ответов до завершения. Для зачёта урока и открытия следующего урока наберите от <b>${ge}%</b> (от <b>90%</b> — золотой статус).
        </p>
        <button type="button" class="btn gold" id="start-final-check">Начать проверку (${i.length} заданий)</button>
      </div>
      <div id="final-runner-slot"></div>
    `,e.querySelector("#start-final-check")?.addEventListener("click",()=>{const n=e.querySelector("#final-runner-slot");n&&new zt().mount(n,{exercises:i,harakatMode:this.harakat,finalCheckMode:!0,onComplete:async(r,a)=>{await _c(t.studentId,t.bundle.lesson.id,r,a.map(l=>({prompt:l.prompt,yours:l.yours,expected:l.expected}))),await t.onProgressUpdated();const o=r>=ge,c=document.createElement("div");c.className="card",c.style.marginBottom="14px",c.style.borderColor=o?"var(--ok)":"var(--danger)",c.innerHTML=`
            <span class="badge ${o?"ok":"danger-badge"}">
              ${o?`✓ Урок зачтён (${r}%) · Следующий шаг открыт`:`Пока не зачтено (${r}% из нужных ${ge}%)`}
            </span>
            <p class="small muted" style="margin:8px 0 12px">
              ${o?"Отличная работа! Теперь закрепите слова урока в Практике (для перехода между главами нужно ≥ 70% слов главы) или вернитесь к списку уроков модуля.":`Изучите разбор ошибок ниже и пройдите проверку повторно на ${ge}%+, чтобы открыть следующий урок.`}
            </p>
            <div class="row" style="gap:8px">
              ${t.bundle.words.length>0&&t.onPracticeLessonWords?'<button type="button" class="btn sm" id="final-practice-words">Закрепить слова урока →</button>':""}
              <button type="button" class="btn outline sm" id="final-back-module">← К урокам модуля</button>
            </div>
          `,n.prepend(c),c.querySelector("#final-practice-words")?.addEventListener("click",()=>{t.onPracticeLessonWords?.()}),c.querySelector("#final-back-module")?.addEventListener("click",()=>{z.stop(),t.onBack()})}})})}}const Kn='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';async function Yd(s){document.getElementById("ar-notif-backdrop")?.remove();const e=document.createElement("div");e.id="ar-notif-backdrop",e.className="settings-backdrop",e.innerHTML=`
    <div class="settings-sheet" role="dialog" aria-modal="true" aria-label="Уведомления">
      <div class="row" style="justify-content:space-between;margin-bottom:10px">
        <h2 class="settings-title" style="margin:0">🔔 Уведомления</h2>
        <button type="button" class="btn outline sm" id="notif-close-top">✕</button>
      </div>
      <div id="notif-body-slot">
        <p class="small muted">Загрузка уведомлений…</p>
      </div>
    </div>
  `,document.body.appendChild(e);const t=()=>{e.remove()};e.addEventListener("click",a=>{a.target===e&&t()}),e.querySelector("#notif-close-top")?.addEventListener("click",t);const i=e.querySelector("#notif-body-slot");if(!i)return;let n=[];const r=()=>{const a=n.filter(o=>!o.read_at).length;if(s.onUnreadChanged(a),!n.length){i.innerHTML=`
        <p class="small muted" style="margin:8px 0 16px">
          У вас пока нет уведомлений. Здесь будут появляться сообщения от преподавателя, новые домашние задания и результаты проверки ваших письменных работ.
        </p>
        <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
      `,i.querySelector("#notif-done-btn")?.addEventListener("click",t);return}i.innerHTML=`
      <div class="row" style="justify-content:space-between;margin-bottom:12px">
        <span class="small muted">Непрочитанных: <b>${a}</b></span>
        ${a>0?'<button type="button" class="btn outline sm" id="notif-read-all">Отметить все прочитанными</button>':""}
      </div>
      <div class="list-stack" style="max-height:58vh;overflow-y:auto;margin-bottom:14px">
        ${n.map(o=>{const c=!o.read_at;return`
              <div
                class="notif-card ${c?"unread":""}"
                data-notif-id="${p(o.message_id)}"
                style="padding:12px 14px;border-radius:14px;border:1.5px solid ${c?"var(--brand)":"var(--border)"};background:${c?"var(--brand-soft)":"var(--bg)"}"
              >
                <div class="row" style="justify-content:space-between;margin-bottom:4px">
                  <div class="row" style="gap:6px">
                    ${c?'<span class="badge ok">Новое</span>':""}
                    ${o.audience_label?`<span class="badge">${p(o.audience_label)}</span>`:""}
                  </div>
                  <span class="small muted">${new Date(o.created_at).toLocaleString("ru-RU",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}</span>
                </div>
                <div style="font-weight:800;margin-bottom:4px">${p(o.title)}</div>
                ${o.body?`<div class="small" style="white-space:pre-wrap;opacity:.92">${p(o.body)}</div>`:""}
                ${o.assignment_id?`<div style="margin-top:8px">
                         <button type="button" class="btn sm" data-goto-hw="${p(o.message_id)}">Открыть задание →</button>
                       </div>`:o.audience_label&&o.audience_label.includes("эфир")||o.body.includes("#live")?`<div style="margin-top:8px">
                         <button type="button" class="btn gold sm" data-goto-live="${p(o.message_id)}">📹 Войти в прямой эфир →</button>
                       </div>`:""}
              </div>
            `}).join("")}
      </div>
      <button type="button" class="btn gold settings-done-btn" id="notif-done-btn">Готово</button>
    `,i.querySelector("#notif-done-btn")?.addEventListener("click",t),i.querySelector("#notif-read-all")?.addEventListener("click",async()=>{await zd();const o=new Date().toISOString();n=n.map(c=>({...c,read_at:c.read_at||o})),r()}),i.querySelectorAll("[data-notif-id]").forEach(o=>{o.addEventListener("click",async()=>{const c=o.dataset.notifId||"",l=n.find(d=>d.message_id===c);l&&!l.read_at&&(l.read_at=new Date().toISOString(),await Gs(c),r())})}),i.querySelectorAll("[data-goto-hw]").forEach(o=>{o.addEventListener("click",async c=>{c.stopPropagation();const l=o.dataset.gotoHw||"";await Gs(l),s.onUnreadChanged(n.filter(d=>!d.read_at&&d.message_id!==l).length),t(),s.onOpenHomework()})}),i.querySelectorAll("[data-goto-live]").forEach(o=>{o.addEventListener("click",async c=>{c.stopPropagation();const l=o.dataset.gotoLive||"";await Gs(l),s.onUnreadChanged(n.filter(d=>!d.read_at&&d.message_id!==l).length),t(),s.onOpenLive&&s.onOpenLive()})})};try{n=await Hd(s.studentId),r()}catch(a){i.innerHTML=`<p class="small muted">Не удалось загрузить уведомления: ${p(a.message)}</p>`}}function Xd(s,e){const t=e.overview,i=e.progression,n=t?.lessons??[],r=t?.chapters??[],a=t?.modules??[],o=t?.levels??[];let c=e.selectedLevelId;if(c===null||!o.some(g=>g.id===c)){const g=e.profile?.current_level_id?o.find(_=>_.id===e.profile?.current_level_id&&(!i||i.unlockedLevelIds.has(_.id))):void 0,b=o.find(_=>a.some(w=>w.level_id===_.id)&&(!i||i.unlockedLevelIds.has(_.id))),y=o.find(_=>a.some(w=>w.level_id===_.id));c=(g??b??y??o[0])?.id??null}const l=e.activeModuleId!==null?a.find(g=>g.id===e.activeModuleId):void 0,d=l?i?.modules.get(l.id):void 0;if(l&&(!d||d.unlocked)){const g=o.find(x=>x.id===l.level_id),b=r.filter(x=>x.module_id===l.id),y=b.flatMap(x=>n.filter($=>$.chapter_id===x.id)),_=y.filter(x=>!!i?.lessons.get(x.id)?.passed).length,w=y.length>0?Math.round(_/y.length*100):0,S=Array.isArray(l.objectives)?l.objectives:[];s.innerHTML=`
      ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${p(e.flash)}</div>`:""}

      <div class="module-topbar">
        <button type="button" class="btn outline sm" id="study-back-to-modules">← Все модули</button>
        <div class="row" style="gap:8px">
          ${g?`<span class="badge">${p(g.code)} · ${p(g.title)}</span>`:""}
          <span class="badge ok">Зачтено: ${_} из ${y.length} (${w}%)</span>
        </div>
      </div>

      <section class="card module-hero-card">
        <h1 class="module-detail-title">${p(l.title)}</h1>
        ${l.title_ar?`<div class="ar" style="font-size:24px;color:var(--brand)">${p(l.title_ar)}</div>`:""}
        ${l.description?`<p class="small muted" style="margin:8px 0 0">${p(l.description)}</p>`:""}
        <div class="mod-progress-track" style="margin-top:12px">
          <div class="mod-progress-fill" style="width:${w}%"></div>
        </div>
        ${S.length>0?`
          <details class="mod-objectives">
            <summary class="small">Цели обучения модуля (${S.length})</summary>
            <ul>
              ${S.map(x=>`<li class="small muted">${p(String(x))}</li>`).join("")}
            </ul>
          </details>
        `:""}
      </section>

      <div class="list-stack" style="margin-top:16px">
        ${b.map(x=>{const $=i?.chapters.get(x.id),E=!$||$.unlocked,j=n.filter(A=>A.chapter_id===x.id),T=j.filter(A=>!!i?.lessons.get(A.id)?.passed).length;return`
              <section class="card chapter-group-card ${E?"":"is-locked"}">
                <div class="chapter-group-head">
                  <div>
                    <div class="row" style="gap:8px;margin-bottom:2px">
                      <div class="chapter-group-title">${p(x.title)}</div>
                      ${E?$?.completed?`<span class="badge ok">${ci} <span>Глава завершена</span></span>`:"":`<span class="badge lock-badge">${pe} <span>По очереди</span></span>`}
                    </div>
                    ${x.theme?`<div class="small muted">${p(x.theme)}</div>`:""}
                  </div>
                  <span class="badge ${T===j.length&&j.length>0?"ok":""}">
                    ${T}/${j.length} ур.
                  </span>
                </div>

                ${!E&&$?.lockReason?`<div class="gate-lock-note">${pe} <span>${p($.lockReason)}</span></div>`:""}

                <div class="list-stack" style="margin-top:10px">
                  ${j.map(A=>{const B=i?.lessons.get(A.id),K=!B||B.unlocked,I=A.lesson_type==="alphabet"?"Пропись":A.lesson_type==="reading"?"Текст":"Диалог";return`
                        <button
                          type="button"
                          class="lesson-row-btn ${K?"":"is-locked"}"
                          data-study-lesson="${A.id}"
                          ${K?"":"disabled"}
                        >
                          <div class="lesson-row-main">
                            <div class="row" style="gap:6px;margin-bottom:3px">
                              <span class="lesson-kind-pill">${I}</span>
                              <span class="small muted">~${A.estimated_min} мин</span>
                              ${B&&B.bestScore>0?B.golden?`<span class="badge ok">Золотой · ${B.bestScore}%</span>`:B.passed?`<span class="badge ok">Зачтён · ${B.bestScore}%</span>`:`<span class="badge warn">${B.bestScore}% (нужно ${ge}%)</span>`:K?"":`<span class="badge lock-badge">${pe} <span>Закрыт</span></span>`}
                            </div>
                            <div class="lesson-row-title">${p(A.title)}</div>
                            ${A.title_ar?`<div class="ar small muted lesson-row-ar">${p(A.title_ar)}</div>`:""}
                            ${!K&&E&&B?.lockReason?`<div class="small muted" style="margin-top:3px">${p(B.lockReason)}</div>`:""}
                          </div>
                          <span class="lesson-row-arrow" aria-hidden="true">${K?"→":pe}</span>
                        </button>
                      `}).join("")}
                </div>

                ${E&&$?`
                  <div class="chapter-gate-box">
                    <div class="chapter-gate-title">Рубеж главы (для перехода к следующей главе):</div>
                    <div class="chapter-gate-steps">
                      <div class="gate-step-chip ${$.lessonsOk?"done":""}">
                        <span>${$.lessonsOk?"✓":"1."} Уроки (≥ ${ge}%): <b>${$.lessonsPassed}/${$.lessonsTotal}</b></span>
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
                               data-practice-chapter="${x.id}"
                             >
                               ${$.wordsOk?"Повторить слова главы":`Закрепить слова главы (нужно ещё ${Math.max(1,$.wordsRequired-$.wordsPracticed)}) →`}
                             </button>`:""}
                      ${$.chapterExamId&&e.onOpenExam?$.examReady?`<button
                                 type="button"
                                 class="btn ${$.examPassed?"outline":"gold"} sm"
                                 data-open-exam="${p($.chapterExamId)}"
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
              <h3 style="margin:8px 0 4px">${p(d.moduleExamTitle||"Итоговый экзамен модуля")}</h3>
              <p class="small muted" style="margin:0">
                ${d.examPassed?"Экзамен модуля успешно сдан (80%+). Следующий модуль программы разблокирован!":d.examReady?"Все главы модуля пройдены! Сдайте итоговый экзамен модуля на 80%+, чтобы открыть следующий модуль.":`Завершите все главы модуля (${d.chaptersCompleted} из ${d.chaptersTotal}), чтобы получить допуск к итоговому экзамену модуля.`}
              </p>
            </div>
            ${d.examReady?`<button type="button" class="btn ${d.examPassed?"outline":"gold"} sm" data-open-exam="${p(d.moduleExamId)}">
                     ${d.examPassed?"Пройти ещё раз":"Сдать экзамен модуля →"}
                   </button>`:""}
          </div>
        </section>
      `:""}
    `,s.querySelector("#study-back-to-modules")?.addEventListener("click",()=>{e.onSelectModule(null),window.scrollTo(0,0)}),s.querySelectorAll("[data-study-lesson]").forEach(x=>{x.addEventListener("click",()=>{const $=Number(x.dataset.studyLesson),E=i?.lessons.get($);if(E&&!E.unlocked)return;const j=n.find(T=>T.id===$);j&&e.onOpenLesson(j)})}),s.querySelectorAll("[data-practice-chapter]").forEach(x=>{x.addEventListener("click",()=>{const $=Number(x.dataset.practiceChapter),E=b.find(A=>A.id===$),j=i?.chapters.get($);if(!E||!j||!e.onPracticeChapterWords)return;const T=j.unpracticedWordIds.length>0?j.unpracticedWordIds:j.wordIds;e.onPracticeChapterWords(E.title,T,j.wordIds)})}),s.querySelectorAll("[data-open-exam]").forEach(x=>{x.addEventListener("click",()=>{const $=x.dataset.openExam;$&&e.onOpenExam&&e.onOpenExam($)})});return}const u=o.find(g=>g.id===c)??o[0],m=u?i?.levels.get(u.id):void 0,h=u?a.filter(g=>g.level_id===u.id):[],f=h.flatMap(g=>r.filter(b=>b.module_id===g.id).flatMap(b=>n.filter(y=>y.chapter_id===b.id)));s.innerHTML=`
    ${e.flash?`<div class="card" style="margin-bottom:14px;border-color:var(--brand)">${p(e.flash)}</div>`:""}

    <div class="section-page-head">
      <div>
        <h1 style="margin:0 0 4px;font-size:clamp(22px,2.8vw,28px)">Обучение и учебная программа</h1>
        <p class="small muted" style="margin:0">Поэтапное обучение: каждый следующий урок, глава и модуль открываются по мере освоения материала и слов.</p>
      </div>
    </div>

    ${o.length>1?`
      <div class="level-switcher-wrap" style="margin-top:12px">
        <div class="level-pills" role="tablist" aria-label="Уровни программы">
          ${o.map(g=>{const b=a.filter(x=>x.level_id===g.id).length,y=u?.id===g.id,_=i?.levels.get(g.id),w=!_||_.unlocked,S=g.status==="published"&&b>0;return`
                <button
                  type="button"
                  role="tab"
                  aria-selected="${y}"
                  class="level-pill ${y?"active":""} ${S?"":"soon"}"
                  data-study-level="${g.id}"
                >
                  <span class="level-pill-code">${w?"":`${pe} `}${p(g.code)}</span>
                  <span class="level-pill-name">${p(g.title.replace(/^Уровень\s*\d+\s*·\s*/i,""))}</span>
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
              ${u.cefr_hint?p(u.cefr_hint)+" · ":""}${u.status==="published"&&h.length>0?`${f.length} уроков в программе`:"В разработке"}
            </span>
            <span class="ar" style="font-size:20px;color:var(--brand)">${Ar(u.number)}</span>
          </div>
          <h2 style="margin:0;font-size:clamp(19px,2.5vw,24px)">${p(u.title)}</h2>
          ${u.description?`<p class="small muted" style="margin:4px 0 0">${p(u.description)}</p>`:""}
        </div>
      </div>

      ${m&&!m.unlocked&&m.lockReason?`<div class="card" style="margin-bottom:14px"><div class="gate-lock-note" style="margin:0">${pe} <span>${p(m.lockReason)}</span></div></div>`:""}

      ${h.length>0?`
        <div class="modules-grid">
          ${h.map(g=>{const b=i?.modules.get(g.id),y=!b||b.unlocked,_=r.filter(E=>E.module_id===g.id),w=_.flatMap(E=>n.filter(j=>j.chapter_id===E.id)),S=w.filter(E=>!!i?.lessons.get(E.id)?.passed).length,x=w.filter(E=>!!i?.lessons.get(E.id)?.golden).length,$=w.length>0?Math.round(S/w.length*100):0;return`
                <button
                  type="button"
                  class="card module-card ${y?"":"is-locked"}"
                  data-study-module="${g.id}"
                  ${y?"":"disabled"}
                >
                  <div class="row" style="justify-content:space-between;width:100%">
                    <span class="badge">${_.length} гл. · ${w.length} ур.</span>
                    ${y?b?.completed?`<span class="badge ok">${ci} <span>Завершён</span></span>`:x>0?`<span class="badge ok">Золотых: ${x}</span>`:S>0?`<span class="badge ok">${$}%</span>`:`<span class="small muted">Модуль ${g.number}</span>`:`<span class="badge lock-badge">${pe} <span>По очереди</span></span>`}
                  </div>
                  <div class="module-card-title">${p(g.title)}</div>
                  ${g.title_ar?`<div class="ar module-card-ar">${p(g.title_ar)}</div>`:""}
                  ${g.description?`<p class="small muted module-card-desc">${p(g.description)}</p>`:""}

                  <div class="module-card-footer">
                    ${!y&&b?.lockReason?`<div class="gate-lock-note" style="margin:0 0 8px">${pe} <span>${p(b.lockReason)}</span></div>`:""}
                    <div class="mod-progress-track">
                      <div class="mod-progress-fill" style="width:${$}%"></div>
                    </div>
                    <div class="row" style="justify-content:space-between;margin-top:8px">
                      <span class="small muted">Пройдено: <b>${S}</b> из ${w.length}</span>
                      <span class="module-card-cta">${y?"Открыть уроки →":"Закрыт"}</span>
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
                  ${m.examPassed?"✓ Выпускной экзамен уровня сдан":m.examReady?"Выпускной экзамен открыт":"Выпускной рубеж уровня"}
                </span>
                <h3 style="margin:8px 0 4px">${p(m.levelExamTitle||"Выпускной экзамен уровня")}</h3>
                <p class="small muted" style="margin:0">
                  ${m.examPassed?"Поздравляем! Вы успешно защитили весь уровень.":m.examReady?"Все модули уровня завершены! Сдайте выпускной экзамен уровня на 80%+.":`Завершите все модули уровня (${m.modulesCompleted} из ${m.modulesTotal}), чтобы открыть выпускной экзамен.`}
                </p>
              </div>
              ${m.examReady?`<button type="button" class="btn ${m.examPassed?"outline":"gold"} sm" data-open-level-exam="${p(m.levelExamId)}">
                       ${m.examPassed?"Пройти ещё раз":"Сдать выпускной экзамен →"}
                     </button>`:""}
            </div>
          </section>
        `:""}
      `:`
        <div class="card" style="margin-top:12px">
          <p class="muted" style="margin:0">
            Модули для <b>${p(u.title)}</b> готовятся к публикации по утверждённой методической программе.
          </p>
        </div>
      `}
    `:""}
  `,s.querySelectorAll("[data-study-level]").forEach(g=>{g.addEventListener("click",()=>{e.onSelectLevel(Number(g.dataset.studyLevel))})}),s.querySelectorAll("[data-study-module]").forEach(g=>{g.addEventListener("click",()=>{const b=Number(g.dataset.studyModule),y=i?.modules.get(b);y&&!y.unlocked||(e.onSelectModule(b),window.scrollTo(0,0))})}),s.querySelector("[data-open-level-exam]")?.addEventListener("click",g=>{const b=g.currentTarget.dataset.openLevelExam;b&&e.onOpenExam&&e.onOpenExam(b)})}const Js={male:"Мужской класс (братья)",female:"Женский класс (сёстры)"};async function Zd(s,e){s.innerHTML='<div class="card"><p class="small muted" style="margin:0">Загрузка настроек допуска к эфиру…</p></div>';let t;try{t=await Hn()}catch(u){s.innerHTML=`<div class="card"><p class="small muted" style="margin:0">Ошибка загрузки: ${p(u.message)}</p></div>`;return}const i={male:{mode:t.male.mode,selected:new Set(t.male.students.filter(u=>u.on).map(u=>u.id)),query:"",inviteText:"",dirty:!1},female:{mode:t.female.mode,selected:new Set(t.female.students.filter(u=>u.on).map(u=>u.id)),query:"",inviteText:"",dirty:!1}};let n=null;const r=u=>{const m=i[u],h=t[u].students;return[m.mode==="all"?h.length:h.filter(g=>m.selected.has(g.id)).length,h.length]},a=u=>{const[m,h]=r(u);return h===0?"В этом отделении пока нет учеников":m>0?`Доступ к эфиру и ссылку получат: ${m} из ${h}`:"Никто из отделения не получит доступ к эфиру"},o=`${window.location.origin}${window.location.pathname}#live`,c=u=>{const m=i[u],h=t[u].students,f=m.mode==="selected",[g]=r(u),b=m.query.trim().toLowerCase();return`
      <section class="card" data-lv-card="${u}">
        <div class="row" style="justify-content:space-between;margin-bottom:10px">
          <h3 style="margin:0">📹 Эфир · ${p(Js[u])}</h3>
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
              value="${p(m.query)}"
              autocomplete="off"
            />
          </div>
          <div class="row" style="gap:6px;margin-bottom:8px">
            <button type="button" class="btn outline sm" data-lv-bulk="all" data-sec="${u}">Отметить всех</button>
            <button type="button" class="btn outline sm" data-lv-bulk="none" data-sec="${u}">Снять все</button>
          </div>
          <div class="lv-student-list" data-lv-list="${u}">
            ${h.length===0?'<div class="small muted" style="padding:10px">В группах этого отделения пока нет учеников.</div>':h.map(y=>{const _=b&&!y.name.toLowerCase().includes(b);return`
                        <label
                          class="lv-student-row"
                          data-st-name="${p(y.name.toLowerCase())}"
                          ${_?"hidden":""}
                        >
                          <input
                            type="checkbox"
                            data-lv-check="${u}"
                            value="${p(y.id)}"
                            ${m.selected.has(y.id)?"checked":""}
                          />
                          <span style="font-weight:700;flex:1">${p(y.name)}</span>
                          <span class="badge">${p(y.group)}</span>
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
          ${p(a(u))}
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
              value="${p(m.inviteText)}"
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
    `},l=u=>{const m=i[u],[h]=r(u),f=s.querySelector(`[data-lv-counter="${u}"]`);f&&(f.textContent=a(u),f.style.color=h>0?"var(--ok)":"var(--danger)");const g=s.querySelector(`[data-lv-save="${u}"]`);g&&(g.disabled=!m.dirty,g.textContent=m.dirty?"Сохранить настройки допуска":"✓ Настройки допуска сохранены");const b=s.querySelector(`[data-lv-send="${u}"]`);b&&(b.disabled=!(h>0&&!m.dirty),b.textContent=m.dirty?"Сначала сохраните изменения допуска":`🔔 Отправить приглашение на эфир · ${h} уч.`)},d=()=>{s.innerHTML=`
      ${n?`<div class="card" style="margin-bottom:16px;border-color:var(--brand);background:var(--brand-soft)"><b>${p(n)}</b></div>`:""}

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
    `,s.querySelector("#lv-go-room-btn")?.addEventListener("click",e.onEnterLiveClassroom),s.querySelectorAll("[data-lv-mode]").forEach(u=>{u.addEventListener("click",()=>{const m=u.dataset.lvMode,h=u.dataset.val;i[m].mode!==h&&(i[m].mode=h,i[m].dirty=!0,d())})}),s.querySelectorAll("[data-lv-search]").forEach(u=>{u.addEventListener("input",()=>{const m=u.dataset.lvSearch;i[m].query=u.value;const h=u.value.trim().toLowerCase();s.querySelectorAll(`[data-lv-list="${m}"] .lv-student-row`).forEach(f=>{const g=f.dataset.stName||"";f.hidden=!!h&&!g.includes(h)})})}),s.querySelectorAll("[data-lv-msg]").forEach(u=>{u.addEventListener("input",()=>{const m=u.dataset.lvMsg;i[m].inviteText=u.value})}),s.querySelectorAll("[data-lv-check]").forEach(u=>{u.addEventListener("change",()=>{const m=u.dataset.lvCheck;u.checked?i[m].selected.add(u.value):i[m].selected.delete(u.value),i[m].dirty=!0,l(m)})}),s.querySelectorAll("[data-lv-bulk]").forEach(u=>{u.addEventListener("click",()=>{const m=u.dataset.sec,h=u.dataset.lvBulk==="all";s.querySelectorAll(`[data-lv-list="${m}"] .lv-student-row:not([hidden]) input[type="checkbox"]`).forEach(f=>{f.checked=h,h?i[m].selected.add(f.value):i[m].selected.delete(f.value)}),i[m].dirty=!0,l(m)})}),s.querySelectorAll("[data-lv-save]").forEach(u=>{u.addEventListener("click",async()=>{const m=u.dataset.lvSave,h=i[m];u.disabled=!0,u.textContent="Сохранение…";try{await yd(m,h.mode,[...h.selected]),t=await Hn(),h.mode=t[m].mode,h.selected=new Set(t[m].students.filter(f=>f.on).map(f=>f.id)),h.dirty=!1,n=`✓ Настройки допуска к эфиру (${Js[m]}) сохранены.`,d()}catch(f){n=`Ошибка сохранения: ${f.message}`,d()}})}),s.querySelectorAll("[data-lv-send]").forEach(u=>{u.addEventListener("click",async()=>{const m=u.dataset.lvSend,h=i[m],[f]=r(m);if(!(h.dirty||f===0)&&window.confirm(`Отправить приглашение на прямой эфир (${f} уч. · ${Js[m]})?`)){u.disabled=!0,u.textContent="Отправка…";try{const g=h.inviteText.trim(),b=(g?`${g}

`:"")+`Откройте вкладку «📹 Эфир» в приложении Arabic Room: ${o}`,y=await _d({title:"🔴 Прямой эфир урока в Видеоклассе",body:b,section:m});h.inviteText="",n=`✓ Приглашение на эфир отправлено допущенным ученикам (${y} уч.).`,d()}catch(g){n=`Ошибка рассылки: ${g.message}`,d()}}})})};d()}class eu{subTab="groups";selectSubTab(e){this.subTab=e}selectedGroupId=null;selectedAssignmentId=null;dmTargetStudent=null;flash=null;async mount(e,t){const i=t.profile?.role==="admin";if(!(i||t.profile?.role==="teacher")){e.innerHTML=`
        <div class="card">
          <h3 style="margin:0 0 6px">Доступ только для преподавателей</h3>
          <p class="small muted" style="margin:0">
            Эта панель предназначена для наставников и администраторов платформы Arabic Room.
          </p>
        </div>
      `;return}e.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка панели преподавателя…</p></div>';let r=[],a=[],o=[],c={quiz:[],written:[]},l={},d=[];const u=async()=>{r=await xd(t.userId,i);const f=r.filter(g=>!g.archived_at);if((!this.selectedGroupId||!r.some(g=>g.id===this.selectedGroupId))&&(this.selectedGroupId=f[0]?.id??r[0]?.id??null),this.selectedGroupId&&(this.subTab==="gradebook"||this.subTab==="messages")?a=await Vn(this.selectedGroupId):this.selectedGroupId&&this.subTab==="groups"&&(a=await Vn(this.selectedGroupId)),this.selectedGroupId&&this.subTab==="homework")if(o=await Rd(this.selectedGroupId),this.selectedAssignmentId&&!o.some(g=>g.id===this.selectedAssignmentId)?this.selectedAssignmentId=o[0]?.id??null:!this.selectedAssignmentId&&o.length>0&&(this.selectedAssignmentId=o[0].id),this.selectedAssignmentId){c=await Od(this.selectedAssignmentId),l={};for(const g of c.written)g.files?.length&&(l[g.id]=await Br(g.files))}else c={quiz:[],written:[]},l={};this.subTab==="messages"&&(d=await Nd(t.userId))},m=async()=>{try{await u(),h()}catch(f){this.flash=`Ошибка: ${f.message}`,h()}},h=()=>{const f=t.overview?.levels??[],g=(t.overview?.lessons??[]).filter(_=>_.status==="published"),b=r.find(_=>_.id===this.selectedGroupId)??null;e.innerHTML=`
        <section class="card" style="margin-bottom:16px">
          <div class="row" style="justify-content:space-between;gap:12px">
            <div>
              <span class="badge ok">Кабинет преподавателя · ${i?"Администратор":"Преподаватель"}</span>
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
                 <b>${p(this.flash)}</b>
               </div>`:""}

        <div id="teacher-sub-slot"></div>
      `,e.querySelector("#tch-goto-courses")?.addEventListener("click",()=>t.onOpenCourses?.()),e.querySelector("#tch-goto-exams")?.addEventListener("click",()=>t.onOpenExams?.()),e.querySelector("#tch-goto-live")?.addEventListener("click",()=>t.onOpenLiveClassroom?.()),e.querySelectorAll("[data-t-tab]").forEach(_=>{_.addEventListener("click",()=>{this.subTab=_.dataset.tTab||"groups",this.flash=null,m()})});const y=e.querySelector("#teacher-sub-slot");y&&(this.subTab==="groups"?this.renderGroupsTab(y,r,f,t.userId,m):this.subTab==="gradebook"?this.renderGradebookTab(y,r,b,a,m):this.subTab==="homework"?this.renderHomeworkTab(y,r,b,g,o,c,l,m):this.subTab==="live_audience"?Zd(y,{onEnterLiveClassroom:()=>{t.onOpenLiveClassroom&&t.onOpenLiveClassroom()}}):this.renderMessagesTab(y,r,a,d,m))};await m()}renderGroupsTab(e,t,i,n,r){e.innerHTML=`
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
                  ${i.map(a=>`<option value="${a.id}">${p(a.title)}</option>`).join("")}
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
          ${t.map(a=>{const o=i.find(l=>l.id===a.current_level_id),c=!!a.archived_at;return`
                <article class="card" style="${c?"opacity:.68":""}">
                  <div class="row" style="justify-content:space-between;margin-bottom:8px">
                    <span class="badge ${c?"":"ok"}">${c?"В архиве":p(di(a.section))}</span>
                    <span class="small muted">${new Date(a.created_at).toLocaleDateString("ru-RU")}</span>
                  </div>
                  <h3 style="margin:0 0 4px">${p(a.name)}</h3>
                  <div class="small muted" style="margin-bottom:12px">
                    Уровень: <b>${p(o?.title||"Любой уровень")}</b>
                  </div>

                  <div style="padding:10px 12px;border-radius:12px;background:var(--bg);border:1.5px dashed var(--brand);margin-bottom:12px">
                    <div class="small muted">Код приглашения для учеников:</div>
                    <div class="row" style="justify-content:space-between;margin-top:4px">
                      <code style="font-size:22px;font-weight:800;letter-spacing:2px;color:var(--brand)">${p(a.invite_code)}</code>
                      <div class="row" style="gap:6px">
                        <button type="button" class="btn outline sm" data-copy-code="${p(a.invite_code)}">Код</button>
                        <button type="button" class="btn outline sm" data-copy-link="${p(a.invite_code)}" title="Скопировать ссылку-приглашение">Ссылка</button>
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
    `,e.querySelector("#form-create-group")?.addEventListener("submit",async a=>{a.preventDefault();const o=new FormData(a.target),c=String(o.get("name")||"").trim(),l=String(o.get("section")||""),d=l==="male"||l==="female"?l:null,u=String(o.get("level_id")||""),m=u?Number(u):null;if(c)try{const h=await Ed({teacherId:n,name:c,section:d,currentLevelId:m});this.selectedGroupId=h.id,this.flash=`✓ Группа «${h.name}» создана! Код приглашения для учеников: ${h.invite_code}`,await r()}catch(h){this.flash=`Ошибка создания группы: ${h.message}`,await r()}}),e.querySelectorAll("[data-copy-code]").forEach(a=>{a.addEventListener("click",async()=>{const o=a.dataset.copyCode||"";try{await navigator.clipboard.writeText(o),a.textContent="✓ Код",window.setTimeout(()=>{a.textContent="Код"},1500)}catch{this.flash=`Код приглашения: ${o}`,await r()}})}),e.querySelectorAll("[data-copy-link]").forEach(a=>{a.addEventListener("click",async()=>{const o=a.dataset.copyLink||"",c=`${window.location.origin}${window.location.pathname}?invite=${encodeURIComponent(o)}`;try{await navigator.clipboard.writeText(c),a.textContent="✓ Ссылка",window.setTimeout(()=>{a.textContent="Ссылка"},1500)}catch{this.flash=`Ссылка-приглашение: ${c}`,await r()}})}),e.querySelectorAll("[data-regen-code]").forEach(a=>{a.addEventListener("click",async()=>{const o=a.dataset.regenCode||"";if(!o)return;const c=await Ad(o);this.flash=`✓ Выпущен новый код приглашения группы: ${c}`,await r()})}),e.querySelectorAll("[data-open-gradebook]").forEach(a=>{a.addEventListener("click",()=>{this.selectedGroupId=a.dataset.openGradebook||null,this.subTab="gradebook",this.flash=null,r()})}),e.querySelectorAll("[data-open-hw]").forEach(a=>{a.addEventListener("click",()=>{this.selectedGroupId=a.dataset.openHw||null,this.subTab="homework",this.flash=null,r()})}),e.querySelectorAll("[data-toggle-archive]").forEach(a=>{a.addEventListener("click",async()=>{const o=a.dataset.toggleArchive||"",c=a.dataset.archived==="1";await Td(o,{archived_at:c?null:new Date().toISOString()}),this.flash=c?"Группа возвращена из архива.":"Группа перенесена в архив.",await r()})})}renderGradebookTab(e,t,i,n,r){if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const a=n.reduce((l,d)=>l+d.words_learned,0),o=n.length?Math.round(a/n.length):0,c=n.reduce((l,d)=>l+d.written_pending,0);e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Выберите группу:</label>
            <select id="gb-group-select" class="admin-select">
              ${t.map(l=>`<option value="${l.id}" ${l.id===i?.id?"selected":""}>${p(l.name)} · код ${p(l.invite_code)}</option>`).join("")}
            </select>
          </div>
          ${i?`<span class="badge ok">Код входа: ${p(i.invite_code)} · ${p(di(i.section))}</span>`:""}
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
                 Передайте ученикам код приглашения <b>${p(i?.invite_code||"")}</b> — после ввода кода в Личном кабинете они появятся в этом журнале.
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
                    <b>${p(l.full_name||"Ученик")}</b>
                    <div class="small muted">В группе с ${new Date(l.joined_at).toLocaleDateString("ru-RU")}</div>
                  </td>
                  <td><span class="badge">${p(l.level_title||"Уровень 0")}</span></td>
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
                    ${l.last_active?`<div class="small muted">был(а): ${p(l.last_active)}</div>`:""}
                  </td>
                  <td>
                    <div class="row" style="gap:6px">
                      <button type="button" class="btn outline sm" data-dm-student="${l.student_id}" data-dm-name="${p(l.full_name||"Ученик")}">✉️</button>
                      <button type="button" class="btn outline sm" title="Исключить из группы" data-kick-student="${l.student_id}" data-kick-name="${p(l.full_name||"Ученик")}">✕</button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </section>
      `}
    `,e.querySelector("#gb-group-select")?.addEventListener("change",l=>{this.selectedGroupId=l.target.value||null,r()}),e.querySelectorAll("[data-dm-student]").forEach(l=>{l.addEventListener("click",()=>{this.dmTargetStudent={id:l.dataset.dmStudent||"",name:l.dataset.dmName||"Ученик"},this.subTab="messages",r()})}),e.querySelectorAll("[data-kick-student]").forEach(l=>{l.addEventListener("click",async()=>{if(!i)return;const d=l.dataset.kickStudent||"",u=l.dataset.kickName||"Ученик";window.confirm(`Исключить ученика «${u}» из группы «${i.name}»?`)&&(await Ld(i.id,d),this.flash=`Ученик «${u}» удалён из группы.`,await r())})})}renderHomeworkTab(e,t,i,n,r,a,o,c){if(!t.length){e.innerHTML='<div class="card"><p class="small muted" style="margin:0">Сначала создайте учебную группу во вкладке «Учебные группы».</p></div>';return}const l=r.find(d=>d.id===this.selectedAssignmentId)??null;e.innerHTML=`
      <section class="card" style="margin-bottom:16px">
        <div class="admin-toolbar">
          <div class="row">
            <label class="small muted" style="font-weight:700">Группа для домашних заданий:</label>
            <select id="hw-group-select" class="admin-select">
              ${t.map(d=>`<option value="${d.id}" ${d.id===i?.id?"selected":""}>${p(d.name)}</option>`).join("")}
            </select>
          </div>
          <span class="badge">Всего заданий группы: ${r.length}</span>
        </div>

        <details style="margin-top:12px">
          <summary style="cursor:pointer;font-weight:800;color:var(--brand)">
            + Назначить новое домашнее задание группе «${p(i?.name||"")}»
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
                  ${Object.keys(it).map(d=>`<option value="${d}">${p(it[d])}</option>`).join("")}
                </select>
              </div>
            </div>

            <div class="grid" style="margin-top:0">
              <div class="field">
                <label class="small">Привязка к уроку (необязательно)</label>
                <select name="lesson_id" class="admin-select">
                  <option value="">По всему уровню группы</option>
                  ${n.map(d=>`<option value="${d.id}">${p(d.title)}</option>`).join("")}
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
              ${r.map(d=>{const u=d.id===l?.id,m=n.find(h=>h.id===d.lesson_id);return`
                    <div class="admin-item-row" style="cursor:pointer;border-color:${u?"var(--brand)":"var(--border)"};background:${u?"var(--brand-soft)":"var(--bg)"}" data-pick-asg="${d.id}">
                      <div>
                        <div class="row" style="gap:6px;margin-bottom:4px">
                          <span class="badge">${p(it[d.type]||d.type)}</span>
                          ${d.due_date?`<span class="small muted">до ${p(d.due_date)}</span>`:""}
                        </div>
                        <b>${p(d.title)}</b>
                        ${m?`<div class="small muted">Урок: ${p(m.title)}</div>`:""}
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
                <span class="badge ok">${p(it[l.type])}</span>
                ${l.due_date?`<span class="small muted">Срок: <b>${p(l.due_date)}</b></span>`:""}
              </div>
              <h3 style="margin:0 0 6px">${p(l.title)}</h3>
              ${l.instructions?`<p class="small muted" style="margin:0 0 14px">${p(l.instructions)}</p>`:""}

              ${l.type==="written"?this.renderWrittenSubmissionsReview(a.written,o):this.renderQuizSubmissionsReview(a.quiz)}
            `:'<p class="small muted" style="margin:0">Выберите задание слева для просмотра и проверки работ учеников.</p>'}
          </section>
        </div>
      `}
    `,e.querySelector("#hw-group-select")?.addEventListener("change",d=>{this.selectedGroupId=d.target.value||null,this.selectedAssignmentId=null,c()}),e.querySelector("#form-create-hw")?.addEventListener("submit",async d=>{if(d.preventDefault(),!i)return;const u=new FormData(d.target),m=String(u.get("title")||"").trim(),h=String(u.get("type")||"written")||"written",f=String(u.get("lesson_id")||""),g=f?Number(f):null,b=Number(u.get("question_count")||8),y=String(u.get("due_date")||"").trim()||null,_=String(u.get("instructions")||"").trim(),w=String(u.get("ref_body")||"").trim(),S=u.get("notify")!==null;if(!m)return;const x=await Id({groupId:i.id,lessonId:g,title:m,type:h,questionCount:b,instructions:_,dueDate:y,refBody:w,notify:S});this.selectedAssignmentId=x.id,this.flash=`✓ Домашнее задание «${x.title}» опубликовано${S?" и отправлено ученикам в уведомления":""}!`,await c()}),e.querySelectorAll("[data-pick-asg]").forEach(d=>{d.addEventListener("click",u=>{u.target.closest("[data-del-asg]")||(this.selectedAssignmentId=d.dataset.pickAsg||null,c())})}),e.querySelectorAll("[data-del-asg]").forEach(d=>{d.addEventListener("click",async u=>{u.stopPropagation();const m=d.dataset.delAsg||"";window.confirm("Удалить это домашнее задание и все ответы по нему?")&&(await Cd(m),this.selectedAssignmentId===m&&(this.selectedAssignmentId=null),this.flash="Домашнее задание удалено.",await c())})}),e.querySelectorAll("[data-review-ws]").forEach(d=>{d.addEventListener("click",async()=>{const u=d.dataset.reviewWs||"",m=d.dataset.status||"checked",f=e.querySelector(`#ws-comment-${u}`)?.value||"";await Pd({submissionId:u,status:m,comment:f}),this.flash=m==="checked"?"✓ Работа проверена и зачтена! Ученику отправлено уведомление.":"↻ Работа отправлена на доработку с вашим комментарием.",await c()})}),e.querySelectorAll("[data-save-qcomment]").forEach(d=>{d.addEventListener("click",async()=>{const u=d.dataset.saveQcomment||"",m=e.querySelector(`#qz-comment-${u}`);await jd(u,m?.value||""),this.flash="✓ Комментарий к тесту сохранён.",await c()})})}renderWrittenSubmissionsReview(e,t){return e.length?`
      <div class="list-stack">
        ${e.map(i=>{const n=t[i.id]??[],r=i.status==="checked"?'<span class="badge ok">✓ Зачтено</span>':i.status==="redo"?'<span class="badge danger-badge">↻ На доработку</span>':'<span class="badge">⏳ Ждёт проверки</span>';return`
              <div style="padding:14px;border-radius:14px;border:1px solid var(--border);background:var(--bg)">
                <div class="row" style="justify-content:space-between;margin-bottom:6px">
                  <b>${p(i.profiles?.full_name||"Ученик")}</b>
                  <div class="row" style="gap:6px">
                    ${i.late?'<span class="badge danger-badge">Сдано после срока</span>':""}
                    ${r}
                  </div>
                </div>
                <div class="small muted" style="margin-bottom:8px">
                  Отправлено: ${new Date(i.updated_at).toLocaleString("ru-RU")}
                </div>
                ${i.note?`<div style="padding:10px 12px;border-radius:10px;background:var(--surface);border:1px solid var(--border);margin-bottom:10px;white-space:pre-wrap">${p(i.note)}</div>`:""}
                ${n.length?`<div class="small muted" style="margin-bottom:6px">Прикреплённые фото тетради / файлы (${n.length}):</div>
                       <div class="row" style="gap:10px;margin-bottom:10px">
                         ${n.map(a=>a.name.toLowerCase().endsWith(".pdf")?`<a href="${p(a.url)}" target="_blank" rel="noopener" class="btn outline sm">📄 ${p(a.name)}</a>`:`<a href="${p(a.url)}" target="_blank" rel="noopener" title="Открыть фото в полном размере">
                                    <img src="${p(a.url)}" alt="${p(a.name)}" style="width:96px;height:96px;object-fit:cover;border-radius:10px;border:1.5px solid var(--border)" />
                                  </a>`).join("")}
                       </div>`:""}
                <div class="field" style="margin-bottom:8px">
                  <input
                    id="ws-comment-${i.id}"
                    value="${p(i.teacher_comment||"")}"
                    placeholder="Комментарий наставника (замечания по почерку, огласовкам, грамматике)..."
                  />
                </div>
                <div class="row" style="gap:8px">
                  <button type="button" class="btn sm" data-review-ws="${i.id}" data-status="checked">✓ Зачесть работу</button>
                  <button type="button" class="btn outline sm" data-review-ws="${i.id}" data-status="redo">↻ Отправить на доработку</button>
                </div>
              </div>
            `}).join("")}
      </div>
    `:'<p class="small muted" style="margin:0">Пока никто из учеников не прислал письменную работу по этому заданию.</p>'}renderQuizSubmissionsReview(e){return e.length?`
      <div class="list-stack">
        ${e.map(t=>`
          <div style="padding:12px 14px;border-radius:14px;border:1px solid var(--border);background:var(--bg)">
            <div class="row" style="justify-content:space-between;margin-bottom:6px">
              <b>${p(t.profiles?.full_name||"Ученик")}</b>
              <span class="badge ${t.score>=75?"ok":"danger-badge"}">Результат: ${t.score}%</span>
            </div>
            <div class="small muted" style="margin-bottom:8px">
              Сдано: ${new Date(t.submitted_at).toLocaleString("ru-RU")}
            </div>
            <div class="row" style="gap:8px">
              <input
                id="qz-comment-${t.id}"
                value="${p(t.teacher_comment||"")}"
                placeholder="Комментарий преподавателя..."
                style="flex:1;padding:8px 11px;border-radius:10px;border:1px solid var(--border);background:var(--surface)"
              />
              <button type="button" class="btn outline sm" data-save-qcomment="${t.id}">Сохранить</button>
            </div>
          </div>
        `).join("")}
      </div>
    `:'<p class="small muted" style="margin:0">Пока никто из учеников не прошёл этот тест.</p>'}renderMessagesTab(e,t,i,n,r){const a=this.dmTargetStudent;e.innerHTML=`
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
                ${a?`<option value="student:${p(a.id)}" selected>Лично ученику: ${p(a.name)}</option>`:""}
                ${t.filter(o=>!o.archived_at).map(o=>`<option value="group:${o.id}">Группа: ${p(o.name)}</option>`).join("")}
                <option value="section:male">Все мужские группы (братья)</option>
                <option value="section:female">Все женские группы (сёстры)</option>
                <option value="all:">Все ученики моих групп</option>
                ${i.filter(o=>!a||o.student_id!==a.id).map(o=>`<option value="student:${o.student_id}">Лично: ${p(o.full_name||"Ученик")}</option>`).join("")}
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
                    <span class="badge">${p(o.audience_label||o.audience)}</span>
                    <span class="small muted">${new Date(o.created_at).toLocaleString("ru-RU")}</span>
                  </div>
                  <b>${p(o.title)}</b>
                  ${o.body?`<div class="small muted" style="margin-top:4px;white-space:pre-wrap">${p(o.body)}</div>`:""}
                </div>
              `).join("")}
            </div>
          `}
        </section>
      </div>
    `,e.querySelector("#form-send-msg")?.addEventListener("submit",async o=>{o.preventDefault();const c=new FormData(o.target),l=String(c.get("audience_combo")||"all:"),[d,u]=l.split(":"),m=d||"all",h=u||null,f=String(c.get("title")||"").trim(),g=String(c.get("body")||"").trim();if(!f)return;const b=await qd({title:f,body:g,audience:m,audienceRef:h});this.dmTargetStudent=null,this.flash=`✓ Уведомление «${f}» отправлено (получателей: ${b}).`,await r()})}}const tu=new Xc,su=new Sd,iu=new ud,Gn=new eu,ft=new kd,Jn=window.location.hash.includes("type=recovery")||new URLSearchParams(window.location.search).get("type")==="recovery";function Fr(s){switch(s.replace(/^#\/?/,"").split("?")[0].trim().toLowerCase()){case"home":return{tab:"home"};case"study":case"program":return{tab:"study"};case"practice":return{tab:"practice"};case"words":return{tab:"practice",practiceSub:"words"};case"skills":return{tab:"practice",practiceSub:"skills"};case"exams":case"exam":return{tab:"exams"};case"profile":case"cabinet":return{tab:"profile"};case"live":return{tab:"live"};case"teacher":return{tab:"teacher"};case"admin":return{tab:"admin"};default:return{tab:"home"}}}function Wr(s){if(window.location.hash.includes("type=recovery"))return;const e=s==="home"?"":`#${s}`;e===""&&window.location.hash?history.replaceState(null,"",window.location.pathname+window.location.search):e&&window.location.hash!==e&&history.replaceState(null,"",e)}const Qn=Fr(window.location.hash),v={loading:!0,tab:Jn?"profile":Qn.tab,practiceSubTab:Qn.practiceSub??"words",overview:null,progression:null,focusExamId:null,selectedLevelId:null,activeModuleId:null,activeLesson:null,activeLessonReturnTab:"study",activeSkill:null,skillExercises:[],userId:null,userEmail:null,profile:null,unreadNotifications:0,authMode:"signin",passwordRecoveryMode:Jn,flash:null};function nu(s){return s==="admin"?"Администратор":s==="teacher"?"Преподаватель":"Ученик"}function H(s,e){z.stop(),v.tab==="live"&&s!=="live"&&ft.unmount(),e?.practiceSub&&(v.practiceSubTab=e.practiceSub),(e?.resetModule||s==="study"&&v.tab==="study")&&(v.activeModuleId=null),v.activeLesson=null,v.activeSkill=null,v.tab=s,Wr(s),G(),window.scrollTo(0,0)}async function mt(){if(v.userId){const{data:s}=await k.from("profiles").select("*").eq("id",v.userId).maybeSingle();s&&(v.profile=s)}v.progression=await Ts(v.overview,v.userId,v.profile)}function $s(){fe.openModal({userId:v.userId,userEmail:v.userEmail,profile:v.profile,onProfileNameUpdated:s=>{v.profile&&(v.profile.full_name=s),G()},onLanguageChanged:async s=>{v.profile&&(v.profile.lang=s),v.overview=await gi(s),v.progression=await Ts(v.overview,v.userId,v.profile),v.activeLesson&&(v.activeLesson=await vi(v.activeLesson.lesson,!0,s)),G()},onAccountDeleted:async()=>{v.userId=null,v.userEmail=null,v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0,v.flash="Ваш аккаунт и связанные данные безвозвратно удалены.",H("home")}})}const $i="arabic_room_pending_invite_v1";function ru(){try{const s=new URLSearchParams(window.location.search),e=(s.get("invite")||"").trim().toUpperCase();if(e&&e.length>=4){localStorage.setItem($i,e),s.delete("invite");const t=s.toString();history.replaceState(null,"",`${window.location.pathname}${t?`?${t}`:""}${window.location.hash}`)}}catch{}}function Hr(){try{return(localStorage.getItem($i)||"").trim().toUpperCase()}catch{return""}}function Yn(){try{localStorage.removeItem($i)}catch{}}async function qt(){ru(),fe.init(),v.loading=!0,G();try{const{data:s}=await k.auth.getSession(),e=s.session?.user??null;if(v.userId=e?.id??null,v.userEmail=e?.email??null,!e){v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0;const a=new URLSearchParams(window.location.search),o=a.get("error_description")||a.get("error");o&&(v.flash=`Ошибка входа через Google: ${o}`,history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`));return}const t=await k.from("profiles").select("*").eq("id",e.id).maybeSingle();v.profile=t.data??null;try{const a=localStorage.getItem("arabic_room_preauth_lang");a&&st.some(o=>o.code===a)&&(localStorage.removeItem("arabic_room_preauth_lang"),v.profile&&v.profile.lang!==a&&(v.profile.lang=a,await k.from("profiles").update({lang:a}).eq("id",e.id)))}catch{}fe.syncFromProfile(v.profile);const i=fe.prefs.lang,[n,r]=await Promise.all([gi(i),k.from("message_recipients").select("message_id",{count:"exact",head:!0}).eq("student_id",e.id).is("read_at",null)]);v.overview=n,v.progression=await Ts(n,v.userId,v.profile),v.unreadNotifications=r.count??0}catch(s){v.flash=`Ошибка загрузки данных: ${s.message}`}finally{v.loading=!1,G()}}async function ui(s,e){if(v.progression&&!v.progression.bypassLocks){const t=v.progression.lessons.get(s.id);if(t&&!t.unlocked){v.flash=t.lockReason||"Этот урок откроется после прохождения предыдущего этапа.",G();return}}if(pd(s.id),v.activeLessonReturnTab=e??(v.tab==="home"?"home":"study"),v.overview){const t=v.overview.chapters.find(i=>i.id===s.chapter_id);if(t){v.activeModuleId=t.module_id;const i=v.overview.modules.find(n=>n.id===t.module_id);i&&(v.selectedLevelId=i.level_id)}}v.loading=!0,G();try{v.activeLesson=await vi(s,!1,fe.prefs.lang)}catch(t){v.flash=`Не удалось открыть урок: ${t.message}`}finally{v.loading=!1,G(),window.scrollTo(0,0)}}async function au(s){v.loading=!0,G();try{const e=(v.overview?.lessons??[]).map(o=>o.id),t=v.progression&&!v.progression.bypassLocks?e.filter(o=>v.progression.unlockedLessonIds.has(o)):e;let i=k.from("exercises").select("*").eq("skill",s).eq("status","published").eq("is_exam_pool",!1);t.length>0&&(i=i.in("lesson_id",t));const{data:n,error:r}=await i.order("sort").limit(48);if(r)throw r;const a=[...n??[]];for(let o=a.length-1;o>0;o--){const c=Math.floor(Math.random()*(o+1));[a[o],a[c]]=[a[c],a[o]]}a.length===0?(v.flash="В открытых вами уроках пока нет упражнений этого типа — откройте следующий урок в разделе «Обучение».",v.activeSkill=null,v.skillExercises=[]):(v.flash=null,v.activeSkill=s,v.skillExercises=a.slice(0,12))}catch(e){v.flash=`Не удалось загрузить тренировку: ${e.message}`}finally{v.loading=!1,G()}}function G(){const s=document.getElementById("app");if(!s)return;const e=v.profile,t=fe.prefs.lang,i=e?.role==="teacher"||e?.role==="admin",n=e?.role==="admin",r=i||e?.study_mode==="group",a=!v.userId||v.passwordRecoveryMode,o=!!(!a&&v.profile&&v.profile.role==="student"&&(!v.profile.onboarding_completed_at||Hr())),c=a||o,l=v.tab==="teacher"||v.tab==="admin"?"profile":v.tab;s.innerHTML=`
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
                 title="${p(i?N(t,"nav_live_teacher"):N(t,"nav_live_student"))}"
               >
                 ${ki}
                 <span>${p(i?N(t,"nav_live_teacher"):N(t,"nav_live_student"))}</span>
               </button>`}

        ${v.userEmail&&!c?`<span class="topbar-user-meta small muted">${p(e?.full_name||v.userEmail)} · <b>${nu(e?.role)}</b></span>`:""}

        ${v.userId&&!c&&r?`<button type="button" class="bell-btn" id="notif-bell-btn" title="Уведомления" aria-label="Уведомления">
                 ${Kn}
                 ${v.unreadNotifications>0?`<span class="bell-badge">${v.unreadNotifications>9?"9+":v.unreadNotifications}</span>`:""}
               </button>`:""}

        <button type="button" class="gear-btn" id="settings-btn" title="${p(N(t,"settings"))}" aria-label="${p(N(t,"settings"))}">
          ${Rr}
        </button>
      </div>

      ${v.activeLesson||c?"":`
        <!-- Десктопная и планшетная верхняя навигация (5 основных разделов + ролевые вкладки только для teacher/admin) -->
        <nav class="main-nav" aria-label="Основная навигация">
          <button type="button" class="nav-tab ${v.tab==="home"?"active":""}" data-goto-tab="home">
            ${qn}<span>${p(N(t,"nav_home"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="study"?"active":""}" data-goto-tab="study">
            ${Nn}<span>${p(N(t,"nav_study"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="practice"?"active":""}" data-goto-tab="practice">
            ${Mn}<span>${p(N(t,"nav_practice"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="exams"?"active":""}" data-goto-tab="exams">
            ${Un}<span>${p(N(t,"nav_exams"))}</span>
          </button>
          <button type="button" class="nav-tab ${v.tab==="profile"?"active":""}" data-goto-tab="profile">
            ${Dn}<span>${p(N(t,"nav_profile"))}</span>
          </button>
          ${i?`<button type="button" class="nav-tab ${v.tab==="teacher"?"active":""}" data-goto-tab="teacher">
                   ${Mr}<span>${p(N(t,"nav_teacher"))}</span>
                 </button>`:""}
          ${n?`<button type="button" class="nav-tab ${v.tab==="admin"?"active":""}" data-goto-tab="admin">
                   ${Ur}<span>${p(N(t,"nav_admin"))}</span>
                 </button>`:""}
        </nav>
      `}
    </header>

    <main class="container ${v.activeLesson?"container-lesson":""} ${c?"container-auth-gate":""}" id="main-slot"></main>

    ${v.activeLesson||c?"":`
      <!-- Фиксированная нижняя мобильная навигация для смартфонов и iPhone (п. 4 ТЗ) -->
      <nav class="bottom-nav" aria-label="Мобильная навигация">
        <button type="button" class="bottom-nav-btn ${l==="home"?"active":""}" data-goto-tab="home">
          ${qn}
          <span>${p(N(t,"nav_home"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${l==="study"?"active":""}" data-goto-tab="study">
          ${Nn}
          <span>${p(N(t,"nav_study_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${l==="practice"?"active":""}" data-goto-tab="practice">
          ${Mn}
          <span>${p(N(t,"nav_practice"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${l==="exams"?"active":""}" data-goto-tab="exams">
          ${Un}
          <span>${p(N(t,"nav_exams_mobile"))}</span>
        </button>
        <button type="button" class="bottom-nav-btn ${l==="profile"?"active":""}" data-goto-tab="profile">
          ${Dn}
          <span>${p(N(t,"nav_profile"))}</span>
        </button>
      </nav>
    `}
  `,s.querySelector("#brand-home")?.addEventListener("click",()=>{H("home",{resetModule:!0})}),s.querySelector("#notif-bell-btn")?.addEventListener("click",()=>{v.userId&&Yd({studentId:v.userId,onUnreadChanged:h=>{v.unreadNotifications=h;const f=document.getElementById("notif-bell-btn");f&&(f.innerHTML=`${Kn}${h>0?`<span class="bell-badge">${h>9?"9+":h}</span>`:""}`)},onOpenHomework:()=>{H("profile")},onOpenLive:()=>{H("live")}})}),s.querySelector("#settings-btn")?.addEventListener("click",$s),s.querySelectorAll("[data-goto-tab]").forEach(h=>{h.addEventListener("click",()=>{const f=h.dataset.gotoTab||"home";H(f)})});const d=s.querySelector("#main-slot");if(!d)return;if(v.loading){d.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка…</p></div>';return}if(a){us(d);return}if(o){ou(d);return}if(v.activeLesson&&v.overview){const h=v.activeLesson;new Qd().mount(d,{bundle:h,characters:v.overview.characters,studentId:v.userId,initialHarakat:v.profile?.harakat_mode||"full",practicedWordIds:v.progression?.practicedWordIds,onPracticeLessonWords:()=>{const f=h.words.map(g=>g.id);On({title:`Слова урока: ${h.lesson.title}`,targetWordIds:f,fallbackAllWordIds:[...v.progression?.unlockedWordIds??f],harakatMode:v.profile?.harakat_mode||"full",studentSignedIn:!!v.userId,onFinished:async()=>{await mt(),G()}})},onBack:()=>{v.activeLesson=null,v.tab=v.activeLessonReturnTab,Wr(v.tab),G()},onProgressUpdated:async()=>{await mt()}});return}const u=(h,f,g)=>{On({title:`Слова главы: ${h}`,targetWordIds:f,fallbackAllWordIds:g,harakatMode:v.profile?.harakat_mode||"full",studentSignedIn:!!v.userId,onFinished:async()=>{await mt(),G()}})},m=h=>{v.focusExamId=h,H("exams")};if(v.tab==="home")fd(d,{userId:v.userId,profile:v.profile,overview:v.overview,progression:v.progression,flash:v.flash,onOpenLesson:h=>ui(h,"home"),onOpenModuleInStudy:(h,f)=>{v.progression&&!v.progression.bypassLocks&&v.progression.modules.get(f)?.unlocked===!1||(v.selectedLevelId=h,v.activeModuleId=f,H("study"))},onOpenStudyAll:()=>H("study",{resetModule:!0}),onOpenDailyNorm:()=>H("practice",{practiceSub:"words"}),onOpenPlacement:()=>H("exams"),onOpenExams:()=>H("exams"),onOpenExamId:m,onPracticeChapterWords:u,onOpenLive:()=>H("live"),onOpenTeacher:()=>H("teacher"),onOpenAdmin:()=>H("admin")});else if(v.tab==="study")Xd(d,{overview:v.overview,profile:v.profile,progression:v.progression,selectedLevelId:v.selectedLevelId,activeModuleId:v.activeModuleId,flash:v.flash,onSelectLevel:h=>{v.selectedLevelId=h,v.activeModuleId=null,G()},onSelectModule:h=>{h!==null&&v.progression&&!v.progression.bypassLocks&&v.progression.modules.get(h)?.unlocked===!1||(v.activeModuleId=h,G())},onOpenLesson:h=>ui(h,"study"),onPracticeChapterWords:u,onOpenExam:m});else if(v.tab==="practice"){const h=!!(v.progression&&!v.progression.bypassLocks);$d(d,{subTab:v.practiceSubTab,activeSkill:v.activeSkill,skillExercises:v.skillExercises,studentId:v.userId,profile:v.profile,harakatMode:v.profile?.harakat_mode||"full",unlockedWordIds:h?v.progression.unlockedWordIds:null,unlockedLessonsCount:h?v.progression.unlockedLessonIds.size:void 0,totalLessonsCount:v.overview?.lessons.length,wordsSrsView:su,onChangeSubTab:f=>{v.practiceSubTab=f,v.activeSkill=null,G()},onStartSkill:f=>au(f),onClearActiveSkill:()=>{v.activeSkill=null,G()},onRequireSignIn:()=>H("profile"),onProfileUpdated:async()=>{await mt()}})}else if(v.tab==="exams")iu.mount(d,{studentId:v.userId,profile:v.profile,overview:v.overview,progression:v.progression,focusExamId:v.focusExamId,onClearFocusExam:()=>{v.focusExamId=null},harakatMode:v.profile?.harakat_mode||"full",onRequireSignIn:()=>H("profile"),onProfileUpdated:async()=>{await mt()}});else if(v.tab==="live"){if(!r){d.innerHTML=`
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
      `,d.querySelector("#solo-live-goto-profile")?.addEventListener("click",()=>H("profile")),d.querySelector("#solo-live-goto-home")?.addEventListener("click",()=>H("home"));return}ft.mount(d,{userId:v.userId,profile:v.profile,onRequireSignIn:()=>{ft.unmount(),H("profile")},onOpenJoinGroup:()=>{ft.unmount(),H("profile")},onOpenAudienceSettings:()=>{ft.unmount(),Gn.selectSubTab("live_audience"),H("teacher")}})}else v.tab==="teacher"?v.userId?i?Gn.mount(d,{userId:v.userId,profile:v.profile,overview:v.overview,onOpenLiveClassroom:()=>H("live"),onOpenCourses:()=>H("study",{resetModule:!0}),onOpenExams:()=>H("exams")}):zr(d,"Кабинет преподавателя доступен только пользователям с ролью «Преподаватель» или «Администратор»."):us(d):v.tab==="admin"?lu(d):us(d)}function zr(s,e){s.innerHTML=`
    <section class="card" style="max-width:540px;margin:0 auto">
      <span class="badge">Ограничение доступа</span>
      <h3 style="margin:10px 0 6px">Раздел недоступен для вашей роли</h3>
      <p class="small muted" style="margin:0 0 14px">${p(e)}</p>
      <button type="button" class="btn sm" id="denied-go-home">Вернуться на Главную</button>
    </section>
  `,s.querySelector("#denied-go-home")?.addEventListener("click",()=>H("home"))}function ou(s){const e=fe.prefs.lang,t=Hr();s.innerHTML=`
    ${v.flash?`<div class="card" style="margin:0 auto 16px;max-width:720px;border-color:var(--brand)">${p(v.flash)}</div>`:""}
    <div class="onboarding-wrap">
      <div class="auth-gate-hero">
        <div class="auth-gate-emblem">ض</div>
        <h1 class="auth-gate-title">${p(N(e,"ob_title"))}</h1>
        <p class="auth-gate-subtitle">${p(N(e,"ob_subtitle"))}</p>
      </div>

      ${t?`<div class="card" style="border-color:var(--brand);text-align:center;padding:12px 16px">
               <b>${p(N(e,"ob_invite_detected"))}</b>
             </div>`:""}

      <div class="onboarding-grid">
        <section class="card onboarding-card ${t?"":"onboarding-card-featured"}">
          <div class="onboarding-icon">🧭</div>
          <h3 style="margin:0 0 8px">${p(N(e,"ob_solo_title"))}</h3>
          <p class="small muted" style="margin:0 0 18px;flex:1">${p(N(e,"ob_solo_desc"))}</p>
          <button type="button" class="btn ${t?"outline":""}" id="ob-choose-solo" style="width:100%">
            ${p(N(e,"ob_solo_cta"))}
          </button>
        </section>

        <section class="card onboarding-card ${t?"onboarding-card-featured":""}">
          <div class="onboarding-icon">🎓</div>
          <h3 style="margin:0 0 8px">${p(N(e,"ob_group_title"))}</h3>
          <p class="small muted" style="margin:0 0 14px;flex:1">${p(N(e,"ob_group_desc"))}</p>
          <form id="ob-group-form" style="display:flex;flex-direction:column;gap:10px">
            <input
              name="invite_code"
              value="${p(t)}"
              maxlength="12"
              required
              autocomplete="off"
              style="text-transform:uppercase;letter-spacing:2px;font-weight:700;text-align:center"
              placeholder="${p(N(e,"ob_code_placeholder"))}"
            />
            <button type="submit" class="btn ${t?"":"outline"}" style="width:100%">
              ${p(N(e,"ob_code_submit"))}
            </button>
          </form>
        </section>
      </div>

      <p class="small muted" style="text-align:center;margin:0">${p(N(e,"ob_footer_note"))}</p>
    </div>
  `,s.querySelector("#ob-choose-solo")?.addEventListener("click",async i=>{const n=i.currentTarget;n.disabled=!0,Yn();const r=new Date().toISOString();v.userId&&(await k.from("profiles").update({study_mode:"solo",onboarding_completed_at:r}).eq("id",v.userId),v.profile&&(v.profile.study_mode="solo",v.profile.onboarding_completed_at=r)),v.flash=null,H("home")}),s.querySelector("#ob-group-form")?.addEventListener("submit",async i=>{i.preventDefault();const n=i.currentTarget,r=n.querySelector('button[type="submit"]'),a=new FormData(n),o=String(a.get("invite_code")||"").trim().toUpperCase();if(!o)return;r&&(r.disabled=!0);const{error:c}=await k.rpc("join_group",{p_code:o});if(c){r&&(r.disabled=!1),v.flash=`Не удалось присоединиться к группе: ${c.message}`,G();return}Yn();const l=new Date().toISOString();v.userId&&(await k.from("profiles").update({study_mode:"group",onboarding_completed_at:l}).eq("id",v.userId),v.profile&&(v.profile.study_mode="group",v.profile.onboarding_completed_at=l)),v.flash="✓ Вы успешно присоединились к учебной группе преподавателя!",H("home")})}function us(s){if(v.passwordRecoveryMode){s.innerHTML=`
      ${v.flash?`<div class="card" style="margin-bottom:16px;border-color:var(--brand)">${p(v.flash)}</div>`:""}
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
    `,s.querySelector("#cancel-recovery")?.addEventListener("click",()=>{v.passwordRecoveryMode=!1,v.flash=null,window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),G()});return}if(!v.userEmail||!v.userId){const e=v.authMode==="signup",t=v.authMode==="forgot",i=fe.prefs.lang;s.innerHTML=`
      ${v.flash?`<div class="auth-flash">${p(v.flash)}</div>`:""}
      <div class="auth-gate-wrap">
        <div class="auth-gate-left">
          <div class="auth-gate-hero">
            <div class="auth-gate-emblem">ض</div>
            <h1 class="auth-gate-title">Arabic Room</h1>
            <p class="auth-gate-subtitle">${p(N(i,"auth_subtitle"))}</p>
            <div class="auth-gate-pills">
              <span class="auth-feature-pill">✦ ${p(N(i,"auth_pill_1"))}</span>
              <span class="auth-feature-pill">✦ ${p(N(i,"auth_pill_2"))}</span>
              <span class="auth-feature-pill">✦ ${p(N(i,"auth_pill_3"))}</span>
            </div>
          </div>

          <div class="auth-lang-box">
            <div class="auth-lang-label">${p(N(i,"auth_choose_lang"))}</div>
            <div class="auth-lang-bar" role="group" aria-label="${p(N(i,"auth_choose_lang"))}">
              ${st.map(n=>`<button type="button" class="auth-lang-pill ${i===n.code?"active":""}" data-auth-lang="${n.code}">${p(n.native)}</button>`).join("")}
            </div>
          </div>
        </div>

        <section class="card auth-gate-card">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <h3 style="margin:0">
              ${p(t?N(i,"auth_title_forgot"):e?N(i,"auth_title_signup"):N(i,"auth_title_signin"))}
            </h3>
            ${t?`<button class="btn outline sm" type="button" id="back-to-signin">${p(N(i,"auth_back_signin"))}</button>`:`<button class="btn outline sm" type="button" id="toggle-auth">
                     ${p(e?N(i,"auth_toggle_signin"):N(i,"auth_toggle_signup"))}
                   </button>`}
          </div>
          <p class="small muted" style="margin:0 0 14px">
            ${p(t?N(i,"auth_desc_forgot"):N(i,"auth_desc_signin"))}
          </p>
          ${t?"":`<button class="btn-google" type="button" id="google-auth-btn">
                   <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                     <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                     <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                     <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                     <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                   </svg>
                   <span>${p(N(i,"auth_btn_google"))}</span>
                 </button>
                 <div class="auth-divider"><span>${p(N(i,"auth_or_email"))}</span></div>`}
          <form id="auth-form">
            ${e?`<div class="field"><label class="small">${p(N(i,"auth_label_name"))}</label><input name="full_name" required minlength="2" placeholder="Ясир Ахмадов" /></div>`:""}
            <div class="field"><label class="small">${p(N(i,"auth_label_email"))}</label><input name="email" type="email" required placeholder="name@example.com" /></div>
            ${t?"":`<div class="field"><label class="small">${p(N(i,"auth_label_pass"))}</label><input name="password" type="password" required minlength="6" placeholder="••••••••" /></div>`}
            <button class="btn" type="submit" style="width:100%">
              ${p(t?N(i,"auth_btn_forgot"):e?N(i,"auth_btn_signup"):N(i,"auth_btn_signin"))}
            </button>
            ${!e&&!t?`<div class="row" style="justify-content:space-between;margin-top:12px">
                     <button type="button" class="btn outline sm" id="goto-forgot">${p(N(i,"auth_forgot_link"))}</button>
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${p(N(i,"auth_privacy"))}</a>
                   </div>`:`<div style="text-align:center;margin-top:12px">
                     <a href="./privacy.html" target="_blank" rel="noopener" class="small muted" style="text-decoration:underline">${p(N(i,"auth_privacy"))}</a>
                   </div>`}
          </form>
        </section>
      </div>
    `,s.querySelectorAll("[data-auth-lang]").forEach(n=>{n.addEventListener("click",()=>{const r=n.dataset.authLang;if(!(!r||r===fe.prefs.lang)){fe.prefs.lang=r;try{localStorage.setItem("arabic_room_prefs_v1",JSON.stringify(fe.prefs)),localStorage.setItem("arabic_room_preauth_lang",r)}catch{}document.documentElement.lang=r,G()}})}),s.querySelector("#google-auth-btn")?.addEventListener("click",async n=>{const r=n.currentTarget;r.disabled=!0;const a=`${window.location.origin}${window.location.pathname}`,{error:o}=await k.auth.signInWithOAuth({provider:"google",options:{redirectTo:a,queryParams:{prompt:"select_account"}}});o&&(r.disabled=!1,v.flash=`Не удалось войти через Google: ${o.message}`,G())}),s.querySelector("#toggle-auth")?.addEventListener("click",()=>{v.authMode=v.authMode==="signin"?"signup":"signin",v.flash=null,G()}),s.querySelector("#goto-forgot")?.addEventListener("click",()=>{v.authMode="forgot",v.flash=null,G()}),s.querySelector("#back-to-signin")?.addEventListener("click",()=>{v.authMode="signin",v.flash=null,G()}),s.querySelector("#guest-open-settings")?.addEventListener("click",$s),s.querySelector("#guest-open-live")?.addEventListener("click",()=>H("live"));return}s.innerHTML='<div class="card"><p class="muted" style="margin:0">Загрузка профиля…</p></div>',Gd(s,{userId:v.userId,userEmail:v.userEmail,profile:v.profile,overview:v.overview,progression:v.progression,flash:v.flash,onSignOut:async()=>{await k.auth.signOut(),v.userId=null,v.userEmail=null,v.profile=null,v.overview=null,v.progression=null,v.activeLesson=null,v.activeSkill=null,v.unreadNotifications=0,v.flash="Вы вышли из аккаунта.",G()},onOpenSettings:$s,onOpenLive:()=>H("live"),onOpenTeacher:()=>H("teacher"),onOpenAdmin:()=>H("admin"),onOpenTab:e=>{v.flash=null,H(e)},onOpenLesson:e=>{v.flash=null,ui(e,"profile")},onProfileRefresh:async()=>{await mt()}})}function lu(s){if(v.profile?.role==="admin"){tu.mount(s,{profile:v.profile,onCurriculumChanged:async()=>{v.overview=await gi(fe.prefs.lang),v.progression=await Ts(v.overview,v.userId,v.profile)},onOpenExamsManager:()=>H("exams"),onOpenLiveConfig:()=>H("live"),onOpenPlatformSettings:$s});return}if(!v.userId){us(s);return}zr(s,"Административная панель и Аудиостудия доступны только администраторам и преподавателям платформы.")}document.addEventListener("submit",async s=>{const e=s.target;if(e.id==="auth-form"){s.preventDefault();const t=new FormData(e),i=String(t.get("email")||"").trim(),n=String(t.get("password")||""),r=String(t.get("full_name")||"").trim();if(v.authMode==="forgot"){const a=`${window.location.origin}${window.location.pathname}`,{error:o}=await k.auth.resetPasswordForEmail(i,{redirectTo:a});v.flash=o?`Не удалось отправить письмо: ${o.message}`:"✓ Ссылка для сброса пароля отправлена на вашу почту! Проверьте входящие (и папку «Спам»).",v.authMode="signin",G();return}if(v.authMode==="signup"){const{error:a}=await k.auth.signUp({email:i,password:n,options:{data:{full_name:r,lang:fe.prefs.lang}}});v.flash=a?`Ошибка регистрации: ${a.message}`:"Аккаунт создан! Если включено подтверждение почты — проверьте письмо, иначе вы уже вошли."}else{const{error:a}=await k.auth.signInWithPassword({email:i,password:n});v.flash=a?`Ошибка входа: ${a.message}`:null}await qt()}else if(e.id==="new-password-form"){s.preventDefault();const t=new FormData(e),i=String(t.get("new_password")||""),n=String(t.get("confirm_password")||"");if(i.length<6){v.flash="Пароль должен содержать не менее 6 символов.",G();return}if(i!==n){v.flash="Введённые пароли не совпадают.",G();return}const{error:r}=await k.auth.updateUser({password:i});if(r){v.flash=`Ошибка обновления пароля: ${r.message}`,G();return}v.passwordRecoveryMode=!1,v.flash="✓ Новый пароль успешно сохранён!",window.location.hash.includes("type=recovery")&&history.replaceState(null,"",window.location.pathname),await qt()}else if(e.id==="join-group-form"){s.preventDefault();const t=new FormData(e),i=String(t.get("code")||"").trim();if(!i)return;const{error:n}=await k.rpc("join_group",{p_code:i});v.flash=n?`Ошибка: ${n.message}`:"Вы успешно присоединились к учебной группе!",await qt()}});"serviceWorker"in navigator&&location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});window.addEventListener("hashchange",()=>{if(window.location.hash.includes("type=recovery"))return;const s=Fr(window.location.hash);s.practiceSub&&(v.practiceSubTab=s.practiceSub),v.tab!==s.tab&&(v.tab==="live"&&s.tab!=="live"&&ft.unmount(),v.activeLesson=null,v.activeSkill=null,v.tab=s.tab,G())});k.auth.onAuthStateChange((s,e)=>{if(s==="PASSWORD_RECOVERY"){v.passwordRecoveryMode=!0,v.activeLesson=null,v.activeSkill=null,v.tab="profile",G();return}s==="SIGNED_IN"&&e?.user&&(window.location.search.includes("code=")&&history.replaceState(null,"",`${window.location.pathname}${window.location.hash}`),v.userId!==e.user.id&&qt())});qt();
