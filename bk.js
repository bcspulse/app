(function(){
const NAMES=['ep', 'epaudio', 'epbooks'];
const noPin=s=>{try{const c=JSON.parse(s);delete c.pin;delete c.rq;delete c.rh;return JSON.stringify(c)}catch(e){return '{}'}};
const keepPin=s=>{const n=JSON.parse(noPin(s));let o={};try{o=JSON.parse(localStorage.getItem('cfg')||'{}')}catch(e){}for(const k of ['pin','rq','rh'])if(o[k]!==undefined)n[k]=o[k];return JSON.stringify(n)};
const secret=k=>/tok|^ep_g|^gd_exp/i.test(k); // লগইন টোকেন ব্যাকআপে যায় না
const req=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});

const b64=blob=>new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result.split(',')[1]||'');f.onerror=()=>no(f.error);f.readAsDataURL(blob)});
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function pack(v){
 if(v instanceof Blob)return{__t:'blob',type:v.type,name:v.name,d:await b64(v)};
 if(v instanceof ArrayBuffer)return{__t:'buf',d:await b64(new Blob([v]))};
 if(ArrayBuffer.isView(v))return{__t:'view',c:v.constructor.name,d:await b64(new Blob([v]))};
 if(v instanceof Date)return{__t:'date',d:v.getTime()};
 if(Array.isArray(v))return Promise.all(v.map(pack));
 if(v&&typeof v==='object'){const o={};for(const k in v)o[k]=await pack(v[k]);return o}
 return v;
}
function unpack(v){
 if(Array.isArray(v))return v.map(unpack);
 if(!v||typeof v!=='object')return v;
 if(v.__t==='blob')return v.name?new File([bytes(v.d)],v.name,{type:v.type}):new Blob([bytes(v.d)],{type:v.type});
 if(v.__t==='buf')return bytes(v.d).buffer;
 if(v.__t==='view'){const b=bytes(v.d).buffer;return new window[v.c](b)}
 if(v.__t==='date')return new Date(v.d);
 const o={};for(const k in v)o[k]=unpack(v[k]);return o;
}
async function names(){
 const all=new Set(NAMES);
 if(indexedDB.databases)(await indexedDB.databases()).forEach(d=>all.add(d.name));
 return [...all];
}
async function readDB(name){
 let fresh=false;const r=indexedDB.open(name);r.onupgradeneeded=()=>{fresh=true;r.transaction.abort()};
 let db;try{db=await req(r)}catch(e){if(fresh)return null;throw e}
 const out={name,version:db.version,stores:[]};
 for(const s of db.objectStoreNames){
  const st=db.transaction(s).objectStore(s);
  const [keys,vals]=await Promise.all([req(st.getAllKeys()),req(st.getAll())]);
  const rows=[];for(let i=0;i<keys.length;i++)rows.push([await pack(keys[i]),await pack(vals[i])]);
  out.stores.push({name:s,keyPath:st.keyPath,auto:st.autoIncrement,rows});
 }
 db.close();return out;
}
async function writeDB(d){
 const r=indexedDB.open(d.name);let fresh=false;
 r.onupgradeneeded=()=>{fresh=true;r.transaction.abort()};
 let db;try{db=await req(r);db.close()}catch(e){if(!fresh)throw e}
 const o=indexedDB.open(d.name,fresh?d.version:undefined);
 o.onupgradeneeded=()=>d.stores.forEach(s=>o.result.createObjectStore(s.name,{keyPath:s.keyPath??undefined,autoIncrement:s.auto}));
 db=await req(o);
 for(const s of d.stores){
  const tx=db.transaction(s.name,'readwrite'),st=tx.objectStore(s.name);
  s.rows.forEach(([k,v])=>s.keyPath===null?st.put(unpack(v),unpack(k)):st.put(unpack(v)));
  await new Promise((ok,no)=>{tx.oncomplete=ok;tx.onerror=tx.onabort=()=>no(tx.error)});
 }
 db.close();
}

const skip=k=>secret(k)||/^tala-|^gd_/.test(k);
window.BK={
 async dump(){const local={};Object.keys(localStorage).filter(k=>!skip(k)).sort().forEach(k=>local[k]=k==='cfg'?noPin(localStorage.getItem(k)):localStorage.getItem(k));
  const dbs=[];for(const n of (await names()).sort()){if(n==='epaudio')continue;const d=await readDB(n);if(d)dbs.push(d)}
  return JSON.stringify({app:'bcs-pulse-full',v:1,local,dbs})},
 async restore(t){const data=JSON.parse(t);for(const d of data.dbs)await writeDB(d);
  for(const [k,v] of Object.entries(data.local))if(!skip(k))localStorage.setItem(k,k==='cfg'?keepPin(v):v)}
};
})();
