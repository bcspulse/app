/* সংশোধন এই এক জায়গায়: এখান থেকে ম্যাপ, স্তর ও রিভিশনে যায় */
(function(){
/* [বইয়ের উত্তর, সঠিক তথ্য (সূত্র)] — ২৩ ডিসেম্বর ২০২৬-এ মেলানো */
const FIX=window.FIX={'কিয়েল খাল':['৯০ কিমি','প্রায় ৯৮ কিমি (Wikipedia)'],
'দক্ষিণ মহাসাগর':['গড় গভীরতা ১৪৯ মি.','গড় গভীরতা প্রায় ৩,২৭০ মি. (Eakins ও Sharman, ২০১০)'],
'গুয়াইরা':['বৃহত্তম জলপ্রপাত','১৯৮২ সালে ইতাইপু বাঁধের জলাধারে ডুবে গেছে (Wikipedia)'],
'মারিয়ানা ট্রেঞ্চ':['গভীরতা ১১,০৩৩ মি.','প্রায় ১০,৯৩৫ মি. (NOAA)']};
const n=s=>s.normalize('NFC');
Object.values(window.BOOK59||{}).forEach(t=>t.items.forEach(r=>{const f=Object.entries(FIX).find(([k])=>n(k)===n(r[0]));if(f)r[3]='⚠ বইয়ের উত্তর: '+f[1][0]+'\nসঠিক তথ্য: '+f[1][1]+'\nযাচাই: ২৩ ডিসেম্বর ২০২৬'}));
})();

/* "আরও টুল" মেনুর জায়গাতেই খুলবে */
addEventListener('load',function(){
var more=document.getElementById('more'),t=document.getElementById('tools');if(!more||!t)return;
more.addEventListener('click',function(){setTimeout(function(){
 if(!t.classList.contains('open'))return;
 var m=document.getElementById('mbtn');if(!m)return;
 if(document.getElementById('side').classList.contains('open'))m.click();
 t.classList.add('open');
 var b=innerHeight-m.getBoundingClientRect().top+8;
 t.style.cssText='left:8px;right:8px;bottom:'+b+'px;max-height:'+(innerHeight-b-16)+'px;box-sizing:border-box';
},0)});
});

/* আরও টুল: শিরোনাম, দুই কলাম, গাঢ় পটভূমি, ফোনের ব্যাক বোতাম */
addEventListener('load',function(){
var t=document.getElementById('tools'),s=document.getElementById('side'),m=document.getElementById('mbtn');if(!t||!s||!m)return;
var css=document.createElement('style');css.textContent='#tools.open{display:grid!important;grid-template-columns:1fr 1fr;align-content:start;background:#08233a;z-index:50;box-shadow:0 0 0 100vmax #000b}#tools>button{border-radius:12px;font-size:13px;padding:6px 8px}#th{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;font-weight:700}';document.head.append(css);
var h=document.createElement('div');h.id='th';h.innerHTML='<button>← মেনু</button><span>আরও টুল</span><button>✕</button>';t.prepend(h);
h.firstChild.onclick=function(e){e.stopPropagation();t.classList.remove('open');m.click()};
h.lastChild.onclick=function(e){e.stopPropagation();t.classList.remove('open')};
});

/* টুল প্যানেল স্ক্রিনের ভেতরে */
addEventListener('load',function(){
var t=document.getElementById('tools'),s=document.getElementById('side'),m=document.getElementById('mbtn');if(!t||!s||!m)return;
var css=document.createElement('style');css.textContent='#tools.open{box-sizing:border-box!important;left:8px!important;right:auto!important;width:calc(100% - 16px)!important;max-width:624px;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;overflow-x:hidden!important}#tools.open>button{min-width:0!important;width:100%!important;white-space:normal!important;overflow-wrap:anywhere}#th{min-width:0}';document.head.append(css);
});

/* ঐতিহাসিক স্থানের নামে ট্যাপ করলে সেই স্থানের তথ্য */
(function(){
var P={'মহাস্থানগড়':['বগুড়া','প্রাচীন পুণ্ড্রনগরের ধ্বংসাবশেষ।'],
'পাহাড়পুর':['নওগাঁ','সোমপুর মহাবিহার; পাল রাজা ধর্মপালের আমলে নির্মিত।'],
'ময়নামতি':['কুমিল্লা','শালবন বিহারসহ বৌদ্ধ প্রত্নস্থল।'],
'উয়ারী-বটেশ্বর':['নরসিংদী','প্রাচীন দুর্গনগরীর প্রত্নস্থল।'],
'ষাট গম্বুজ মসজিদ':['বাগেরহাট','পনেরো শতকে খান জাহান আলীর আমলে নির্মিত।'],
'লালবাগ কেল্লা':['ঢাকা','মুঘল দুর্গ; ১৬৭৮ সালে নির্মাণ শুরু।'],
'সোনারগাঁও':['নারায়ণগঞ্জ','মধ্যযুগে বাংলার একটি রাজধানী।'],
'কান্তজীর মন্দির':['দিনাজপুর','আঠারো শতকের টেরাকোটা অলংকৃত মন্দির।'],
'ছোট সোনা মসজিদ':['চাঁপাইনবাবগঞ্জ','হোসেন শাহী আমলের মসজিদ।'],
'মুজিবনগর':['মেহেরপুর','১৯৭১ সালের ১৭ এপ্রিল অস্থায়ী সরকার এখানে শপথ নেয়।'],
'জাতীয় স্মৃতিসৌধ':['সাভার, ঢাকা','মুক্তিযুদ্ধের শহীদদের স্মরণে নির্মিত।']};
var N={},d=null;Object.keys(P).forEach(function(k){N[k.normalize('NFC')]=k});
addEventListener('pointerdown',function(e){d=e.isPrimary?[e.clientX,e.clientY]:null},true);
addEventListener('pointerup',function(e){
 if(!d||e.target.tagName!=='CANVAS'||Math.hypot(e.clientX-d[0],e.clientY-d[1])>12||window.quizOn)return;
 var l=document.getElementById('labels');if(l.classList.contains('nb'))return;
 var hit=[].find.call(l.children,function(x){var r=x.getBoundingClientRect();return N[x.textContent.trim().normalize('NFC')]&&r.width&&getComputedStyle(x).opacity>0&&e.clientX>=r.left-6&&e.clientX<=r.right+6&&e.clientY>=r.top-8&&e.clientY<=r.bottom+8});
 if(!hit)return;var k=N[hit.textContent.trim().normalize('NFC')];
 setTimeout(function(){var i=document.getElementById('info');i.classList.remove('off');i.innerHTML='<div class="card"><i>📍</i><div><b>'+k+'</b><br>জেলা: '+P[k][0]+'<br>'+P[k][1]+'</div></div>'},0);
});
})();

/* ফোনে layout viewport চওড়া হলেও পূর্ণ পর্দার পাতা ও প্যানেল স্ক্রিনের সমান থাকবে */
(function(){
function w(){document.documentElement.style.setProperty('--vw',document.documentElement.clientWidth+'px')}
w();addEventListener('resize',w);
var c=document.createElement('style');
c.textContent='body>div[style*="position: fixed"][style*="z-index"][style*="inset"],#mcq{right:auto!important;width:var(--vw)!important;box-sizing:border-box!important}body #tools.open#tools{width:calc(var(--vw) - 16px)!important}';
document.head.append(c);
})();
