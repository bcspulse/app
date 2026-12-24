/* মডেল টেস্ট, অগ্রগতি, রিভিশন, ব্যাকআপ, আপডেট নোটিশ */
(function(){
const X=window.MCQX;if(!X)return;const{D,uniq,open,body,btn,el,bn,store,shuffle,run,home}=X;
const DAY=864e5,GAP=[1,3,7,15],stat=store.get('mcqStat'),due=store.get('mcqDue');let token=0;
X.onAnswer=(id,ok)=>{stat[id]=ok?1:0;
  if(!ok)due[id]=[0,Date.now()+DAY];
  else if(due[id]&&due[id][1]<=Date.now()){const l=due[id][0]+1;if(l<GAP.length)due[id]=[l,Date.now()+GAP[l]*DAY];else delete due[id]}
  store.set('mcqStat',stat);store.set('mcqDue',due)};

function test(n,min){
  const t=++token,list=shuffle(uniq.slice()).slice(0,n),ans={},end=Date.now()+min*6e4;
  open('⏱️ মডেল টেস্ট');const clock=el('p',null,'mn');clock.style.cssText='position:sticky;top:-10px;background:#08233a;padding:8px 0;font-size:16px';body.append(clock);
  list.forEach((id,i)=>{const q=D.qs[id];body.append(el('h3',bn(i+1)+'. '+q.q));
    const bs=shuffle([0,1,2,3]).map((k,m)=>{const b=btn('কখগঘ'[m]+') '+q.o[k],()=>{ans[id]=k;bs.forEach(x=>x.style.background='');b.style.background='#2b6cb0'});b.k=k;return b});
    body.append(...bs);q._b=bs});
  const finish=()=>{if(t!==token)return;token++;clearInterval(timer);let r=0,w=0;
    list.forEach(id=>{const q=D.qs[id],a=ans[id];q._b.forEach(b=>{b.disabled=true;b.style.background='';if(b.k===q.a)b.classList.add('ok');else if(b.k===a)b.classList.add('no')});
      if(a!=null){const ok=a===q.a;ok?r++:w++;X.answer(id,ok)}});
    clock.textContent='সঠিক '+bn(r)+' • ভুল '+bn(w)+' • বাদ '+bn(n-r-w)+' • নম্বর '+bn(r-w*.5)+'/'+bn(n);body.scrollTop=0};
  const tick=()=>{if(t!==token)return clearInterval(timer);if(!clock.isConnected){token++;return clearInterval(timer)}
    const s=Math.max(0,Math.round((end-Date.now())/1000));clock.textContent='বাকি সময় '+bn((s/60|0)+':'+String(s%60).padStart(2,'0'))+' • ভুলে −০.৫০';if(!s)finish()};
  const timer=setInterval(tick,1000);tick();body.append(btn('✔ জমা দিন',finish,'nx'));
}
function progress(){
  open('📊 আমার অগ্রগতি');
  D.ch.forEach((name,c)=>{const l=uniq.filter(i=>D.qs[i].c==c),d=l.filter(i=>i in stat),r=d.filter(i=>stat[i]).length,p=d.length?Math.round(r*100/d.length):0;
    const box=el('div',null,'fc');box.append(el('div',name),el('b','পড়া '+bn(d.length)+'/'+bn(l.length)+(d.length?' • সঠিক '+bn(p)+'%'+(p<60?' ⚠️ দুর্বল':''):'')));body.append(box)});
}
const KEYS=['mcqWrong','mcqPos','mcqScore','mcqStat','mcqDue'];
function backup(){const o={};KEYS.forEach(k=>o[k]=store.get(k));const a=el('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'}));a.download='map-backup.json';a.click()}
function restore(){const f=el('input');f.type='file';f.accept='.json,application/json';f.onchange=()=>f.files[0].text().then(s=>{const o=JSON.parse(s);if(!KEYS.some(k=>o[k]))throw 0;KEYS.forEach(k=>o[k]&&store.set(k,o[k]));location.reload()}).catch(()=>alert('ব্যাকআপ ফাইলটি পড়া যায়নি'));f.click()}
X.extra=()=>{const d=Object.keys(due).map(Number).filter(i=>D.qs[i]&&due[i][1]<=Date.now());
  body.append(btn('⏱️ মডেল টেস্ট: ৫০ প্রশ্ন, ৩০ মিনিট',()=>test(50,30)),btn('⏱️ মডেল টেস্ট: ১০০ প্রশ্ন, ৬০ মিনিট',()=>test(100,60)));
  if(d.length)body.append(btn('🔁 আজকের রিভিশন ('+bn(d.length)+')',()=>run('আজকের রিভিশন',shuffle(d))));
  body.append(btn('📊 আমার অগ্রগতি',progress),btn('💾 ব্যাকআপ রাখুন',backup),btn('📂 ব্যাকআপ ফেরত আনুন',restore))};
if(navigator.serviceWorker){const had=navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had)return;const b=btn('🔄 নতুন আপডেট — চাপুন',()=>location.reload());b.style.cssText='position:fixed;left:12px;right:12px;top:8px;z-index:60;background:#1f9d55';document.body.append(b)})}
})();
/* পাশের বাটন এক সারিতে + পূর্ণ পর্দা */
(function(){
const side=document.getElementById('side');if(!side)return;
const css=document.createElement('style');css.textContent=`
#side{top:-48px!important;flex-direction:row!important;gap:5px}
#side button{width:40px!important;height:40px!important;min-height:40px!important;opacity:.85}
#info,#info:has(.long){max-height:var(--h,9vh)}
body.full header,body.full #bar,body.full #info,body.full #grab{display:none!important}
body.full #side{position:fixed;top:auto!important;right:8px;bottom:calc(8px + env(safe-area-inset-bottom,0px))}`;
document.body.appendChild(css);
const b=document.createElement('button');b.textContent='⛶';b.setAttribute('aria-label','পূর্ণ পর্দায় ম্যাপ');
b.onclick=()=>{const on=document.body.classList.toggle('full');b.textContent=on?'✕':'⛶';dispatchEvent(new Event('resize'))};
side.appendChild(b);
/* কুইজের প্রশ্ন যেন লুকানো না থাকে */
document.getElementById('quiz').addEventListener('click',()=>{document.body.classList.remove('full');b.textContent='⛶'});
})();
