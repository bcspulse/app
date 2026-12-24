/* সার্চ, রিভিশন পাতা, ফোনের back */
(function(){
const T='যোগাযোগ ব্যবস্থা',L='মুক্তিযুদ্ধ ১৯৭১',H='প্রাচীন বাংলা';
const G=[[T,'স্থলবন্দর','বেনাপোল,বুড়িমারী,সোনামসজিদ,হিলি,তামাবিল,ভোলাগঞ্জ,আখাউড়া,বাংলাবান্ধা,টেকনাফ'],[T,'সেতু ও টানেল','পদ্মা সেতু,যমুনা সেতু,যমুনা রেল,হার্ডিঞ্জ,রূপসা,ভৈরব,কর্ণফুলী,মৈত্রী'],[T,'বিমানবন্দর','শাহজালাল,শাহ আমানত,ওসমানী,কক্সবাজার,যশোর,রাজশাহী,সৈয়দপুর,বরিশাল'],[T,'সমুদ্রবন্দর','চট্টগ্রাম সমুদ্রবন্দর,মোংলা,পায়রা,মাতারবাড়ী'],[L,'ভাস্কর্য','জাগ্রত চৌরঙ্গী,অপরাজেয় বাংলা,সাবাশ বাংলাদেশ,সংশপ্তক,মুক্ত বাংলা,বিজয়গাঁথা'],[L,'বাহিনী','কাদেরিয়া,হেমায়েত,আফসার,লতিফ মির্জা'],[H,'','পুণ্ড্র,বঙ্গ,গৌড়,সমতট,রাঢ়,হরিকেল,বরেন্দ্র,চন্দ্রদ্বীপ,তাম্রলিপ্ত']];
const REV={'মুক্তিযুদ্ধ':[['সেক্টর','১১টি; ১০ নম্বর নৌ সেক্টর'],['মুজিবনগর সরকারের শপথ','১৭ এপ্রিল ১৯৭১'],['অপারেশন জ্যাকপট','১৫ আগস্ট ১৯৭১'],['বীরশ্রেষ্ঠ','৭ জন'],['প্রথম স্বীকৃতি','ভুটান ও ভারত, ৬ ডিসেম্বর'],['বিজয়','১৬ ডিসেম্বর ১৯৭১']],
'যোগাযোগ':[['বৃহত্তম স্থলবন্দর','বেনাপোল'],['পদ্মা সেতু','৬.১৫ কিমি, ২৫ জুন ২০২২'],['যমুনা সেতু','৪.৮ কিমি, ১৯৯৮'],['যমুনা রেল সেতু','১৮ মার্চ ২০২৫'],['কর্ণফুলী টানেল','৩.৩২ কিমি, ২০২৩'],['প্রথম রেল','১৮৬২, দর্শনা–জগতী'],['কক্সবাজার বিমানবন্দর','আন্তর্জাতিক ফ্লাইট চালুর নিশ্চিত খবর পাওয়া যায়নি']],
'জনপদ':[['প্রাচীনতম','পুণ্ড্র'],['পুণ্ড্রনগর','বর্তমান মহাস্থানগড়'],['গৌড়ের রাজধানী','কর্ণসুবর্ণ'],['সমতটের রাজধানী','বড় কামতা'],['হরিকেল','সিলেট–চট্টগ্রাম অঞ্চল'],['তাম্রলিপ্ত','প্রাচীন সমুদ্রবন্দর']]};
const wait=()=>new Promise(r=>setTimeout(r,350));
const vis=()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null||b.closest('#side'));
const tap=f=>{const b=vis().find(f);if(b)b.click()};
const panels=()=>[...document.body.children].filter(e=>e.style.position==='fixed'&&e.style.display!=='none'&&+e.style.zIndex>=100);
const x=p=>[...p.querySelectorAll('button')].find(b=>b.textContent==='✕');
async function open(m,tab,item){tap(b=>b.title===m);await wait();if(tab){tap(b=>b.textContent.includes(tab));await wait()}tap(b=>b.textContent.includes(item)&&panels().some(p=>p.contains(b)))}
const el=(t,css,txt,p)=>{const e=document.createElement(t);e.style.cssText=css;if(txt)e.textContent=txt;if(p)p.append(e);return e};
const chip='margin:3px;padding:9px 12px;border-radius:14px;border:1px solid #4a7fa8;background:#0d3150;color:#fff;font:inherit';
let box,body;
function sheet(title){if(box)box.remove();box=el('div','position:fixed;inset:0;z-index:110;background:#06182b;color:#fff;overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 24px',null,document.body);el('button',chip+';float:right','✕',box).onclick=()=>box.remove();el('h1','',title,box);body=el('div','clear:both',null,box)}
function search(){sheet('🔍 খুঁজুন');const q=el('input','width:100%;box-sizing:border-box;padding:10px 14px;border-radius:16px;border:0;font:16px inherit',null,body);q.placeholder='যেমন: পদ্মা সেতু, হরিকেল';const out=el('div','margin-top:8px',null,body);
 const draw=()=>{out.textContent='';const s=q.value.trim().normalize('NFC');G.forEach(([m,tab,list])=>list.split(',').forEach(n=>{if(s&&!n.normalize('NFC').includes(s))return;el('button',chip,n,out).onclick=()=>{box.remove();open(m,tab,n)}}));if(!out.childNodes.length)el('p','','এখানে নেই। অন্য বানানে লিখে দেখুন।',out)};q.oninput=draw;draw();q.focus()}
function weak(){const X=window.MCQX;if(!X)return;const st=X.store.get('mcqStat'),ids=Object.keys(st).filter(i=>st[i]===0&&X.D.qs[i]);
 el('h1','color:#ffd27f','আমার ভুল করা প্রশ্ন ('+X.bn(ids.length)+')',body);
 if(!ids.length){el('p','','এখনো কোনো ভুল জমা নেই। MCQ দিলে এখানে দেখাবে।',body);return}
 const by={};ids.forEach(i=>{const q=X.D.qs[i];(by[q.c]=by[q.c]||[]).push(q)});
 Object.entries(by).sort((a,b)=>b[1].length-a[1].length).forEach(([c,l])=>{const d=el('details',chip+';display:block',null,body);el('summary','',X.D.ch[c]+' — '+X.bn(l.length),d);l.forEach(q=>{el('p','margin:10px 0 2px',q.q,d);el('b','color:#8ee6a0',q.o[q.a],d)})})}
/* পরিবর্তনশীল তথ্য: তারিখ কেবল সত্যিই যাচাই করলে বসবে, ফাঁকা মানে যাচাই বাকি */
const CHG={'কক্সবাজার বিমানবন্দর':'২৩ ডিসেম্বর ২০২৬','গ্রিনল্যান্ড':'২৩ ডিসেম্বর ২০২৬','বৃহত্তম স্থলবন্দর':'','আবু মুসা':'','কুরিল':'','স্প্রাটলি':'','সেনকাকু':''};
const stamp=(n,p)=>{if(n in CHG)el('div','font-size:11px;color:#ffd27f',CHG[n]?'✔ যাচাই করা: '+CHG[n]:'⏳ পরিবর্তনশীল, যাচাই বাকি',p)};
const FIX=window.FIX||{};
function chapters(){const X=window.MCQX;if(!X)return;
 el('h1','color:#7fd8ff','অধ্যায়ভিত্তিক রিভিশন',body);
 const sel=el('select','width:100%;padding:10px;border-radius:12px;font:inherit',null,body),out=el('div','',null,body);
 el('option','','— অধ্যায় বেছে নিন ('+X.bn(X.D.ch.length)+'টি) —',sel).value='';
 X.D.ch.forEach((n,c)=>{el('option','',n+' ('+X.bn(X.uniq.filter(i=>X.D.qs[i].c==c).length)+')',sel).value=c});
 const geo=window.BOOK59||{};Object.keys(geo).forEach(k=>{el('option','','বিশ্ব ভূগোল: '+k.replace('📗 ','')+' ('+X.bn(geo[k].items.length)+')',sel).value='g:'+k});
 sel.onchange=()=>{out.textContent='';if(sel.value==='')return;
  if(sel.value.startsWith('g:')){geo[sel.value.slice(2)].items.forEach(r=>{el('p','margin:12px 0 2px;font-weight:700',r[0],out);const f=Object.entries(FIX).find(([n])=>n.normalize('NFC')===r[0].normalize('NFC'));if(f){const g=el('div','display:grid;grid-template-columns:1fr 1fr;gap:6px',null,out);el('div','color:#ffb4a2','বইয়ের উত্তর: '+f[1][0],g);el('div','color:#8ee6a0','সঠিক তথ্য: '+f[1][1],g);el('div','font-size:11px;color:#ffd27f','✔ যাচাই করা: ২৩ ডিসেম্বর ২০২৬',out)}else el('div','color:#8ee6a0',r[3],out);stamp(r[0],out);el('div','font-size:11px;opacity:.75','উৎস: বই পৃ. '+r[4],out)});return}const l=X.uniq.filter(i=>X.D.qs[i].c==sel.value);let k=0;
  const more=el('button',chip,'আরও দেখুন');const next=()=>{l.slice(k,k+=30).forEach(i=>{const q=X.D.qs[i];el('p','margin:12px 0 2px',q.q,out);el('b','color:#8ee6a0',q.o[q.a],out)});more.remove();if(k<l.length)out.append(more)};more.onclick=next;next()}}
function revise(){sheet('📄 রিভিশন');chapters();weak();Object.entries(REV).forEach(([h,rows])=>{el('h1','color:#7fd8ff',h,body);const t=el('table','width:100%;border-collapse:collapse;font-size:14px',null,body);rows.forEach(r=>{const tr=el('tr','',null,t);r.forEach(c=>el('td','border:1px solid #2c5c80;padding:6px;vertical-align:top',c,tr));stamp(r[0],tr.lastChild)})});el('p','font-size:12px','তালিকা সর্বশেষ বদলানো: ২৩ ডিসেম্বর ২০২৬ (সব তথ্য নতুন করে যাচাই করা হয়নি)। বদলাতে পারে এমন তথ্য পরীক্ষার আগে সাম্প্রতিক সূত্রে মিলিয়ে নিন।',body)}
const side=document.getElementById('side');
[['🔍','বিষয় খুঁজুন',search],['📄','রিভিশন',revise]].forEach(([icon,name,f])=>{const n=el('button','',icon,side);n.title=name;n.onclick=f});
let pushed=false,skip=false;
new MutationObserver(()=>{const n=panels().length;if(n&&!pushed){history.pushState({p:1},'');pushed=true}else if(!n&&pushed){pushed=false;skip=true;history.back()}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['style']});
addEventListener('popstate',()=>{if(skip){skip=false;return}pushed=false;const p=panels().pop();if(!p)return;const b=x(p);if(b)b.click();else p.remove()});
})();
