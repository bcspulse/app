/* কার্ডের প্রশ্ন থেকে পরীক্ষা। pairs: [[প্রশ্ন, উত্তর]], pool: বাড়তি ভুল অপশনের তালিকা */
function cardQuiz(box,name,pairs,pool){
 cqHide(box,null,false);
 if(!pairs.length)return;
 var N=function(s){return String(s).normalize('NFC').trim()};
 function add(p,t,s){var e=document.createElement(t);if(s!=null)e.textContent=s;p.appendChild(e);return e}
 function mix(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
 var bank={};((window.MCQ||{}).qs||[]).forEach(function(x){bank[N(x.q)]=x});
 var start=add(box,'button','📝 এই জায়গার পরীক্ষা ('+Math.min(20,pairs.length)+'টি প্রশ্ন)'),area=add(box,'div');
 var sb=[].filter.call(box.querySelectorAll('button'),function(x){return x.textContent.indexOf('🚩')===0})[0];
 if(sb){sb.parentNode.insertBefore(start,sb.nextSibling);sb.parentNode.insertBefore(area,start.nextSibling)}
 start.onclick=function(){
  var qs=mix(pairs.slice()).slice(0,20).map(function(p){
   var m=bank[N(p[0])],o,right;
   if(m){o=m.o.slice();right=m.o[m.a]}
   else if(p[2]){right=p[1];o=p[2].slice()}
   else{right=p[1];o=[right].concat(mix(pool.filter(function(v,i){return N(v)!==N(right)&&pool.indexOf(v)===i})).slice(0,3))}
   return{q:p[0],o:mix(o),r:right}});
  var i=0,c=0,t0=Date.now();start.style.display='none';cqHide(box,area,true);
  function show(){
   area.innerHTML='';var q=qs[i];add(area,'p',(i+1)+'/'+qs.length+'. '+q.q);
   var done=false,t=Date.now(),bs=q.o.map(function(v){var b=add(area,'button',v);b.style.cssText='display:block;width:100%;margin:6px 0;text-align:left';
    b.onclick=function(){if(done)return;done=true;
     if(v===q.r)c++;else{cqMiss(name,q);b.style.background='#dc2626';b.style.color='#fff'}
     bs.forEach(function(x){if(x.textContent===q.r){x.style.background='#16a34a';x.style.color='#fff'}});
     var n=add(area,'button',i<qs.length-1?'পরের প্রশ্ন ▶':'🏁 শেষ করুন');n.onclick=function(){i++;i<qs.length?show():finish()}};return b})}
  function finish(){
   area.innerHTML='';cqHide(box,area,false);add(area,'h3','ফল: '+c+'/'+qs.length+' সঠিক');
   var pc=Math.round(c*100/qs.length),B=cqGet('cq_best',{});if(pc>=80){add(area,'p','✅ এই কার্ড আয়ত্তে ('+pc+'%)');var O=document.querySelectorAll('#sel option');for(var k2=0;k2<O.length;k2++){var tx=O[k2].textContent;if(tx.slice(-name.length)===name&&tx.indexOf('✅')<0)O[k2].textContent='✅ '+tx}}if(pc>(B[name]||0)){B[name]=pc;cqSet('cq_best',B);cqPaint();cqFill()}
   var d=new Date(),td=new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),nm='যাত্রা: '+name,saved=false;
   try{var X=JSON.parse(localStorage.getItem('exams')||'[]');
    if(X.some(function(e){return e[1]===nm&&e[2]===td}))add(area,'p','আজ এই জায়গার ফল আগেই গোনা হয়েছে, তাই এটি শুধু অনুশীলন।');
    else{X.push(['MCQ Bank',nm,td,qs.length,c,qs.length-c,0.5,qs.length*.4,Math.max(1,Math.round((Date.now()-t0)/6e4)),'']);localStorage.setItem('exams',JSON.stringify(X));saved=true;add(area,'p','ফল সেভ হয়েছে, যাত্রায় গোনা হবে।')}
   }catch(e){add(area,'p','ফল সেভ করা যায়নি।')}
   var k=add(area,'button',saved?'যাত্রা আপডেট করুন':'বন্ধ করুন');k.onclick=function(){if(saved)location.reload();else{area.innerHTML='';start.style.display=''}}}
  show()}}

function cqGet(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function cqSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function cqDay(n){var d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*6e4+(n||0)*864e5).toISOString().slice(0,10)}
function cardDone(n){return (cqGet('cq_best',{})[n]||0)>=80?'✅ ':''}
/* ভুলের খাতা (cfg.wq): [তারিখ, বিষয়, প্রশ্ন, উত্তর, টপিক, ধাপ, অপশন] */
function cqMiss(name,q){var C=cqGet('cfg',{});C.wq=C.wq||[];
 var x=C.wq.filter(function(r){return r[2]===q.q})[0];
 if(x){x[0]=cqDay();x[5]=0;x[6]=q.o}else C.wq.push([cqDay(),'যাত্রা',q.q,q.r,name,0,q.o]);
 cqSet('cfg',C)}
function cqDue(){var t=cqDay(),V=[1,3,7];return (cqGet('cfg',{}).wq||[]).filter(function(r){var s=r[5]||0;if(s>=3||!r[6])return false;var d=new Date(r[0]+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+V[s]);return d.toISOString().slice(0,10)<=t})}
(function(){var sel=document.getElementById('sel'),D=cqDue();if(!sel||!D.length)return;
 var box=document.createElement('div');sel.parentNode.insertBefore(box,sel);
 var i=0,ok=0;
 function add(t,s){var e=document.createElement(t);if(s!=null)e.textContent=s;box.appendChild(e);return e}
 var go=add('button','🔁 আজকের রিভিশন ('+D.length+'টি)');go.onclick=show;
 function show(){box.innerHTML='';
  if(i>=D.length){add('p','রিভিশন শেষ: '+ok+'/'+D.length+' সঠিক');return}
  var r=D[i],done=false;add('p',(i+1)+'/'+D.length+'. '+r[2]);
  var bs=r[6].map(function(v){var b=add('button',v);b.style.cssText='display:block;width:100%;margin:6px 0;text-align:left';
   b.onclick=function(){if(done)return;done=true;var right=v===r[3];if(right)ok++;
    var C=cqGet('cfg',{});(C.wq||[]).forEach(function(x){if(x[2]===r[2]){if(right)x[5]=(x[5]||0)+1;else{x[0]=cqDay();x[5]=0}}});cqSet('cfg',C);
    if(!right){b.style.background='#dc2626';b.style.color='#fff'}
    bs.forEach(function(y){if(y.textContent===r[3]){y.style.background='#16a34a';y.style.color='#fff'}});
    var n=add('button','পরের ▶');n.onclick=function(){i++;show()}};return b})}
})();
(function(){var s=document.getElementById('sel');if(!s)return;
 var row=document.createElement('div');row.style.cssText='display:flex;gap:8px;margin:10px 0';s.parentNode.insertBefore(row,s);
 function btn(t,d){var b=document.createElement('button');b.textContent=t;b.style.cssText='padding:10px 14px;border:0;border-radius:10px;background:#2563eb;color:#fff;font-size:15px';
  b.onclick=function(){var i=s.selectedIndex+d;if(i<0||i>=s.options.length)return;s.selectedIndex=i;s.onchange()};return b}
 row.appendChild(btn('◀ আগে',-1));s.style.cssText='flex:1;min-width:0;font-size:15px';row.appendChild(s);row.appendChild(btn('পরে ▶',1))})();
(function(){var st=document.createElement('style');st.textContent=
"body{background:linear-gradient(160deg,#eef2ff,#fdf4ff 50%,#ecfeff) fixed!important}"+
".c{border:0!important;border-radius:18px!important;box-shadow:0 6px 20px rgba(79,70,229,.12)}"+
"button{font:600 15px sans-serif;border:0;border-radius:14px;padding:12px 16px;margin:5px 4px 5px 0;color:#fff;background:linear-gradient(135deg,#7c3aed,#2563eb);box-shadow:0 4px 12px rgba(79,70,229,.3);cursor:pointer}"+
"button:active{transform:scale(.96)}"+
"button[style*='text-align']{background:#fff;color:#1e1b4b;border:2px solid #c7d2fe;box-shadow:none}"+
"select{padding:11px;border-radius:14px;border:2px solid #a5b4fc;background:#fff;color:#1e1b4b}"+
"progress{accent-color:#7c3aed}h2{color:#4338ca}";
document.head.appendChild(st);
var s=document.getElementById('sel');if(!s)return;var b=s.parentNode.querySelectorAll('button');
for(var i=0;i<b.length;i++){if(b[i].textContent==='পরে ▶')b[i].style.background='linear-gradient(135deg,#ec4899,#f97316)';if(b[i].textContent==='◀ আগে')b[i].style.background='linear-gradient(135deg,#06b6d4,#2563eb)';b[i].style.margin='0'}})();

/* পরীক্ষা চলার সময় উত্তর-সহ তথ্য লুকানো */
function cqHide(box,area,on){
 var list=[],n=area&&area.nextElementSibling;while(n){list.push(n);n=n.nextElementSibling}
 var all=document.getElementById('all');if(all){list.push(all);if(all.previousElementSibling)list.push(all.previousElementSibling)}
 list.forEach(function(e){e.style.display=on?'none':''})}

/* ম্যাপ জয়: ৮০%+ পাওয়া জেলা/দেশ সোনালি-গোলাপি */
function cqPaint(){
 var d=document.querySelectorAll('[data-n]'),s=document.getElementById('sel');if(!d.length||!s)return;
 var B=cqGet('cq_best',{}),w=0;
 for(var i=0;i<d.length;i++)if((B[d[i].getAttribute('data-n')]||0)>=80){w++;d[i].setAttribute('fill','#db2777');d[i].setAttribute('stroke','#facc15');d[i].setAttribute('stroke-width',+d[i].getAttribute('r')/3)}
 var t=document.getElementById('cqwin');
 if(!t){t=document.createElement('p');t.id='cqwin';t.style.cssText='font-weight:700;color:#be185d';var sv=d[0].ownerSVGElement;var h=sv.closest('.c')||sv;h.parentNode.insertBefore(t,h)}
 var bn=function(n){return String(n).replace(/[0-9]/g,function(x){return '০১২৩৪৫৬৭৮৯'[x]})};
 t.textContent='🏆 ম্যাপ জয়: '+bn(w)+' / '+bn(d.length)+(location.pathname.indexOf('world')>-1?' দেশ':' জেলা')}
setTimeout(cqPaint,0);

/* ৪ জেলার বাড়তি প্রশ্ন: [প্রশ্ন, উত্তর, অপশন] */
(function(){if(typeof JD==='undefined')return;
 var S=['২','৬','৯','১১'],J=['বঙ্গ','সমতট','পুণ্ড্র','হরিকেল'],R=['আছে','নেই'];
 function sec(n,a){return[n+' জেলা (সম্পূর্ণ বা অংশ) মুক্তিযুদ্ধের কোন সেক্টরে ছিল?',a,S]}
 function rail(n){return[n+' জেলায় রেলপথ আছে কি?','নেই',R]}
 var X={'শরীয়তপুর':[sec('শরীয়তপুর','২'),['শরীয়তপুর প্রাচীন কোন জনপদের অংশ?','বঙ্গ',J]],
 'ঝালকাঠি':[sec('ঝালকাঠি','৯'),['বঙ্গ ছাড়া ঝালকাঠি আর কোন প্রাচীন জনপদের অংশ?','চন্দ্রদ্বীপ',['চন্দ্রদ্বীপ','সমতট','পুণ্ড্র','হরিকেল']],rail('ঝালকাঠি')],
 'লক্ষ্মীপুর':[sec('লক্ষ্মীপুর','২'),['লক্ষ্মীপুর প্রাচীন কোন জনপদের অংশ?','সমতট',J],rail('লক্ষ্মীপুর')],
 'গাইবান্ধা':[['গাইবান্ধা কবে হানাদারমুক্ত হয় (১৯৭১)?','৭ ডিসেম্বর',['৩ ডিসেম্বর','৭ ডিসেম্বর','১১ ডিসেম্বর','১৪ ডিসেম্বর']]]};
 JD.forEach(function(d){if(X[d.n]&&!d.q.length)d.q=X[d.n]})})();
/* রঙিন জয়-মানচিত্র */
(function(){var s=document.getElementById('sel');if(!s)return;var world=location.pathname.indexOf('world')>-1;
 var j=document.createElement('script');j.src=world?'worldmap.js':'bdmap.js';
 j.onload=function(){var NS='http://www.w3.org/2000/svg',sv=document.createElementNS(NS,'svg');sv.id='cqgeo';sv.setAttribute('viewBox',CQGEO.vb);sv.style.cssText='width:100%;background:#e0f2fe;border-radius:18px;margin:6px 0';
  Object.keys(CQGEO.p).forEach(function(n){var p=document.createElementNS(NS,'path');p.setAttribute('d',CQGEO.p[n]);p.setAttribute('data-g',n);p.setAttribute('stroke','#64748b');p.setAttribute('stroke-width',world?.4:1);
   p.onclick=function(){for(var i=0;i<s.options.length;i++){var t=s.options[i].textContent;if(t.slice(-n.length-2)==='. '+n){s.selectedIndex=i;s.onchange();document.getElementById('card').scrollIntoView({behavior:'smooth'});break}}};sv.appendChild(p)});
  s.parentNode.parentNode.insertBefore(sv,s.parentNode);var k=document.createElement('p');k.textContent='⬜ খোলা · ▩ ধূসর = 🔒 · 🔵 বর্ডার = এখন · 🌈 রঙিন = 🏆 জয়';k.style.cssText='font-size:13px;margin:4px 0';sv.parentNode.insertBefore(k,sv.nextSibling);cqFill();new MutationObserver(cqFill).observe(document.getElementById('card'),{childList:true})};
 document.body.appendChild(j)})();
/* 🔒 ধূসর · খোলা সাদা · বর্তমান নীল বর্ডার · জয় রঙিন */
function cqFill(){var s=document.getElementById('sel'),B=cqGet('cq_best',{}),C=['#f472b6','#fb923c','#a78bfa','#34d399','#facc15','#38bdf8'],L={},cur='';
 [].forEach.call(s.options,function(o,i){var n=o.textContent.slice(o.textContent.indexOf('. ')+2);L[n]=o.textContent.indexOf('🔒')>-1;if(i===s.selectedIndex)cur=n});
 var w=location.pathname.indexOf('world')>-1,top=null;
 [].forEach.call(document.querySelectorAll('[data-g]'),function(p){var n=p.getAttribute('data-g');if(!p.getAttribute('data-c'))p.setAttribute('data-c',C[[].indexOf.call(p.parentNode.children,p)%C.length]);
  p.setAttribute('fill',(B[n]||0)>=80?p.getAttribute('data-c'):L[n]?'#cbd5e1':'#fff');
  var on=n===cur;p.setAttribute('stroke',on?'#1d4ed8':'#64748b');p.setAttribute('stroke-width',on?(w?2:4):(w?.4:1));if(on)top=p});
 if(top)top.parentNode.appendChild(top)}
