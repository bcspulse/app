/* বিসিএস MCQ অনুশীলন ও জেলাভিত্তিক তথ্য */
(function(){
const D=window.MCQ;if(!D)return;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
const store={get(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const wrong=store.get('mcqWrong'),pos=store.get('mcqPos'),marks=store.get('mcqScore');
/* একই প্রশ্ন দুবার থাকলে একবার দেখানো (ডেটার ক্রম অপরিবর্তিত) */
const seen=new Set(),uniq=D.qs.map((q,i)=>{const k=q.q.normalize('NFC').replace(/\s+/g,' ').trim();return seen.has(k)?-1:(seen.add(k),i)}).filter(i=>i>=0);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

const box=el('div');box.id='mcq';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
const head=el('div',null,'mh'),title=el('b'),close=el('button','✕ বন্ধ'),body=el('div',null,'mb');
head.append(title,close);box.append(head,body);document.body.appendChild(box);
let atHome=true;
close.onclick=()=>{box.classList.remove('open');if(history.state&&history.state.mcq)history.back()};
/* ফোনের ব্যাক: অনুশীলন → অধ্যায় তালিকা → ম্যাপ */
addEventListener('popstate',()=>{
  if(box.classList.contains('open')){if(atHome)box.classList.remove('open');else{history.pushState({mcq:1},'');home()}}
  else if(!back.hidden){history.pushState({mcq:1},'');back.onclick()}
});
const back=el('button','⬅ প্রশ্নে ফিরুন');back.hidden=true;back.style.cssText='position:fixed;left:12px;top:45%;z-index:50;padding:12px 16px;border:0;border-radius:24px;background:#c98a12;color:#fff;font:inherit;font-weight:700';document.body.appendChild(back);
back.onclick=()=>{back.hidden=true;box.classList.add('open')};
const open=(t)=>{if(!(history.state&&history.state.mcq))history.pushState({mcq:1},'');atHome=false;back.hidden=true;title.textContent=t;body.textContent='';body.scrollTop=0;box.classList.add('open')};
const btn=(t,f,cls)=>{const b=el('button',t,cls);b.onclick=f;return b};

function home(){
  open('📚 MCQ অনুশীলন');
  body.append(el('p','মোট '+bn(uniq.length)+'টি প্রশ্ন। উত্তর বই (PDF) অনুযায়ী; কিছু "বর্তমান" তথ্য পুরনো হতে পারে।','mn'));
  const ids=uniq;
  atHome=true;
  body.append(btn('🔀 সব অধ্যায় থেকে ৫০টি',()=>run('মিশ্র অনুশীলন',shuffle(ids.slice()).slice(0,50))));
  const w=Object.keys(wrong).map(Number).filter(i=>D.qs[i]);
  if(w.length)body.append(btn('📕 ভুল করা প্রশ্ন ('+bn(w.length)+')',()=>run('ভুল করা প্রশ্ন',shuffle(w))));
  window.MCQX.extra&&window.MCQX.extra();
  D.ch.forEach((name,c)=>{const l=ids.filter(i=>D.qs[i].c==c),at=pos[c]>0&&pos[c]<=l.length?pos[c]:0;
    body.append(btn(bn(c+1)+'. '+name+' • '+bn(l.length)+(at?' (চলছে: '+bn(Math.min(at+1,l.length))+')':''),()=>run(name,l,at,c)))});
}
function run(name,list,at=0,chapter){
  let i=at,[score,done]=(chapter!=null&&at&&marks[chapter])||[0,0];
  const save=n=>{if(chapter==null)return;pos[chapter]=n;marks[chapter]=[score,done];store.set('mcqPos',pos);store.set('mcqScore',marks)};
  const show=()=>{
    open(name);
    if(i>=list.length){if(chapter!=null){pos[chapter]=0;delete marks[chapter];store.set('mcqPos',pos);store.set('mcqScore',marks)}
      body.append(el('h3','শেষ! স্কোর: '+bn(score)+'/'+bn(done)),btn('⬅ অধ্যায় তালিকা',home));return}
    save(i);
    const id=list[i],q=D.qs[id];
    body.append(el('p','প্রশ্ন '+bn(i+1)+'/'+bn(list.length)+' • স্কোর '+bn(score)+'/'+bn(done),'mn'),el('h3',q.q));
    const order=shuffle([0,1,2,3]),opts=order.map((k,n)=>{const b=btn('কখগঘ'[n]+') '+q.o[k],()=>{
      done++;const ok=k==q.a;if(ok){score++;delete wrong[id]}else wrong[id]=1;store.set('mcqWrong',wrong);save(i+1);window.MCQX.onAnswer&&window.MCQX.onAnswer(id,ok);
      opts.forEach((o,m)=>{o.disabled=true;if(order[m]==q.a)o.classList.add('ok')});if(!ok)b.classList.add('no');
      next.textContent=i==list.length-1?'ফলাফল দেখুন ➜':'পরের প্রশ্ন ➜';
      const pl=window.findPlace&&(findPlace(q.o[q.a])||findPlace(q.q));
      if(pl)next.before(btn('🗺️ মানচিত্রে দেখুন: '+pl.n,()=>{box.classList.remove('open');back.hidden=false;pl.go()},'mapgo'))},'op');return b});
    const next=btn('বাদ দিন ➜',()=>{i++;show()},'nx');
    body.append(...opts,next,btn('⬅ অধ্যায় তালিকা',home));
  };
  show();
}

/* তথ্যটি কোন জেলার: প্রশ্ন বা সঠিক উত্তরে জেলার নাম আছে কি না */
function facts(name){
  const re=new RegExp('(^|[^\\u0980-\\u09FF])'+name.normalize('NFC')+'(র|ের|ে|য়|তে|য়)?(?![\\u0980-\\u09FF])');
  return D.qs.filter(q=>re.test((q.q+' '+q.o[q.a]).normalize('NFC')));
}
function district(name){
  const l=facts(name);open('📍 '+name+' • '+bn(l.length)+'টি তথ্য');
  body.append(el('p','যেসব প্রশ্ন বা উত্তরে "'+name+'" নামটি আছে (একই নামের শহর, নদী বা প্রতিষ্ঠানের তথ্যও থাকতে পারে)।','mn'));
  l.forEach(q=>{const c=el('div',null,'fc');c.append(el('div',q.q),el('b','✔ '+q.o[q.a]));body.append(c)});
}
const info=document.getElementById('info');
function mini(name){
  open('🧠 '+name+' • ছোট কুইজ');
  shuffle(facts(name).slice()).slice(0,5).forEach(q=>{const c=el('div',null,'fc');c.append(el('div',q.q));
    const bs=shuffle([0,1,2,3]).map(k=>{const b=btn(q.o[k],()=>{bs.forEach(x=>{x.disabled=true;if(x.k===q.a)x.classList.add('ok')});if(k!==q.a)b.classList.add('no')});b.k=k;return b});c.append(...bs);body.append(c)});
}
/* বইয়ের স্থান ট্যাপ করলে আগের প্রশ্ন ও কুইজ */
new MutationObserver(()=>{const i=document.getElementById('info'),h=i.querySelector(':scope>b');
  if(!h||i.querySelector('.pq')||!i.textContent.includes('উৎস: বই পৃ.'))return;
  const name=h.textContent.split(' (')[0],n=facts(name).length;if(!n)return;
  const box=el('div',null,'pq');box.append(btn('📖 প্রশ্ন '+bn(n),()=>district(name)),btn('🧠 ছোট কুইজ',()=>mini(name)));i.append(box);
}).observe(document.getElementById('info'),{childList:true,subtree:true});
new MutationObserver(()=>{
  const card=info.querySelector('.card');
  if(!card||card.querySelector('.fb')||!/বিভাগ$/.test(card.textContent.trim()))return;
  const name=card.querySelector('b').textContent,n=facts(name).length;
  if(n)card.append(btn('📖 তথ্য '+bn(n),()=>district(name),'fb'));
}).observe(info,{childList:true,subtree:true});

window.MCQX={D,uniq,open,body,btn,el,bn,store,shuffle,run,home,answer(id,ok){if(ok)delete wrong[id];else wrong[id]=1;store.set('mcqWrong',wrong);this.onAnswer(id,ok)}};
const nav=document.getElementById('cont');
const start=btn('📚 MCQ',home,'mq');
new MutationObserver(()=>{if(nav.firstChild!==start)nav.prepend(start)}).observe(nav,{childList:true});
nav.prepend(start);
})();
