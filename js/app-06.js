/* ===== ExamPulse upgrade pack: pass predictor, weak-topic drill, guess advisor, Excel export, PIN recovery, push fallback, dark charts, extra Bangla ===== */
(function(){
var BL=function(){return CFG.lang==='bn'};
function T(en,bn){return BL()?bn:en}
function st(css){var s=document.createElement('style');s.textContent=css;document.head.appendChild(s)}
function $(i){return document.getElementById(i)}
function msg(m){try{cele('✅',m)}catch(e){toast(m)}}
function sorted(E){return E.slice().sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:a.i-b.i})}

/* ---------- dark-mode chart fix ---------- */
var DK='svg text{fill:#b6c2d6}svg line[stroke="#94a3b8"]{stroke:#3d4d6e}svg circle[stroke="#94a3b8"]{stroke:#5b6b8c}.bar{background:#2b3b61}svg rect[fill="#94a3b8"]{fill:#5b6b8c}svg [stroke="#333"]{stroke:#cbd5e1}';
st(':root[data-theme="dark"] '+DK.split('}').filter(Boolean).join('}:root[data-theme="dark"] ')+'}@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) '+DK.split('}').filter(Boolean).join('}:root:not([data-theme="light"]) ')+'}}'+
 '.k5p{height:12px;border-radius:7px;background:linear-gradient(90deg,#dc2626,#d97706 50%,#16a34a);position:relative;margin:12px 0 4px}.k5p i{position:absolute;top:-4px;width:4px;height:20px;border-radius:2px;background:var(--ink);box-shadow:0 0 0 2px var(--card)}'+
 '.k5b{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:68px;border:0;border-radius:99px;padding:5px 11px;font:700 11px inherit;font-family:inherit;color:#fff;background:rgba(255,255,255,.22);z-index:3}.hero{position:relative}');

/* ---------- Bangla dictionary (extends the existing label translator) ---------- */
Object.assign(BN,{'Save':'সেভ','Score':'স্কোর','Exam':'পরীক্ষা','Target score %':'লক্ষ্য স্কোর %','Result':'ফলাফল','Off':'বন্ধ','Mistake notebook':'ভুলের খাতা','Accuracy':'নির্ভুলতা','Skipped':'স্কিপ','Backup':'ব্যাকআপ','Week':'সপ্তাহ','Month':'মাস','Reminder time':'রিমাইন্ডারের সময়','Turn off':'বন্ধ করো','Weak topics':'দুর্বল টপিক','All subjects':'সব বিষয়','Questions':'প্রশ্ন','Minutes':'মিনিট','Negative per wrong':'ভুলে নেগেটিভ','Auto':'অটো','Light':'লাইট','Dark':'ডার্ক','Pass rate':'পাসের হার','Avg score':'গড় স্কোর','Streak':'ধারাবাহিকতা','Study':'পড়া','Calculate':'হিসাব','Total':'মোট','Start':'শুরু','Finish':'শেষ','Import':'ইমপোর্ট','Progress':'অগ্রগতি','Disconnect':'বিচ্ছিন্ন','Question':'প্রশ্ন','Answer':'উত্তর','Show answer':'উত্তর দেখো','Text size':'লেখার সাইজ','Cutoff':'কাট মার্ক','Gap':'ব্যবধান','Estimated score':'সম্ভাব্য স্কোর','Tools':'টুলস','Settings':'সেটিংস','Backup / Restore':'ব্যাকআপ / রিস্টোর','Download':'ডাউনলোড','Copy':'কপি','Restore':'রিস্টোর','Weekly exam target':'সাপ্তাহিক পরীক্ষার লক্ষ্য','Theme':'থিম','Language':'ভাষা','Analysis':'বিশ্লেষণ','🏠':'🏠','Score forecast':'স্কোর পূর্বাভাস','Pass probability':'পাসের সম্ভাবনা'});

/* ---------- language toggle in hero + font size is existing 'Text size' ---------- */
(function(){var h=document.querySelector('.hero');if(!h)return;var b=document.createElement('button');b.className='k5b';b.id='k5lg';b.onclick=function(){CFG.lang=CFG.lang==='bn'?'en':'bn';saveCfg();render();b.textContent=CFG.lang==='bn'?'EN':'বাং'};b.textContent=CFG.lang==='bn'?'EN':'বাং';b.setAttribute('aria-label','Language');h.appendChild(b)})();

/* ---------- 1. Pass-probability predictor ---------- */
function erf(x){var s=x<0?-1:1;x=Math.abs(x);var t=1/(1+.3275911*x),y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return s*y}
function cdf(z){return .5*(1+erf(z/Math.SQRT2))}
function predict(E){
 var L=sorted(E).slice(-15);if(L.length<5)return null;
 var n=L.length,xs=L.map(function(e,i){return i}),ys=L.map(function(e){return e.pct}),mx=(n-1)/2,my=ys.reduce(function(a,b){return a+b},0)/n,sxx=0,sxy=0;
 xs.forEach(function(x,i){sxx+=(x-mx)*(x-mx);sxy+=(x-mx)*(ys[i]-my)});var m=sxy/sxx,b=my-m*mx,rs=0;xs.forEach(function(x,i){var r=ys[i]-(b+m*x);rs+=r*r});var sd=Math.sqrt(rs/Math.max(1,n-2));
 var base=ys.slice(-7).reduce(function(a,b){return a+b},0)/Math.min(7,n),dl=Math.max(0,days(new Date(),new Date(CFG.exd+'T00:00'))),rem=dl*(CFG.goal||5)/7;
 var gain=Math.max(-10,Math.min(15,m*rem*.5)),pr=Math.max(0,Math.min(100,base+gain)),sp=Math.max(4,sd),tg=+CFG.pgt||+CFG.tgt||60;
 var cuts=L.filter(function(e){return e.t>0}).map(function(e){return e.cut/e.t*100}),cut=cuts.reduce(function(a,b){return a+b},0)/Math.max(1,cuts.length);
 return{n:n,pr:pr,sp:sp,base:base,m:m,dl:dl,tg:tg,cut:cut,pt:1-cdf((tg-pr)/sp),pc:1-cdf((cut-pr)/sp),lo:Math.max(0,pr-sp),hi:Math.min(100,pr+sp)}}
function predUI(E){var p=predict(E);
 if(!p)return'<h2>🔮 '+T('Pass probability','পাসের সম্ভাবনা')+'</h2><div class="card"><div class="pv" style="margin:0">'+T('Add at least 5 exams to see your prediction.','পূর্বাভাসের জন্য অন্তত ৫টি পরীক্ষা যোগ করো।')+'</div></div>';
 var col=function(v){return v>=70?'#16a34a':v>=40?'#d97706':'#dc2626'},pc=p.pc*100,pt=p.pt*100;
 return'<h2>🔮 '+T('Pass probability','পাসের সম্ভাবনা')+'</h2><div class="card">'+
 '<div class="row" style="border:0;padding:0"><div class="t"><div style="white-space:normal">'+T('Predicted score on exam day','পরীক্ষার দিনে সম্ভাব্য স্কোর')+'</div><small>'+f(p.lo,0)+'% – '+f(p.hi,0)+'% · '+p.dl+' '+T('days left','দিন বাকি')+'</small></div><div class="pct" style="font-size:24px;color:'+col(pc)+'">'+f(p.pr,0)+'%</div></div>'+
 '<div class="k5p"><i style="left:calc('+Math.max(1,Math.min(99,p.pr))+'% - 2px)"></i></div>'+
 '<div class="row"><div class="t"><div>'+T('Chance to beat typical cut mark','কাট মার্ক পার হওয়ার সম্ভাবনা')+' ('+f(p.cut,0)+'%)</div></div><div class="pct" style="color:'+col(pc)+'">'+f(pc,0)+'%</div></div>'+
 '<div class="row"><div class="t"><div>'+T('Chance to reach your target','লক্ষ্য ছোঁয়ার সম্ভাবনা')+' ('+f(p.tg,0)+'%)</div></div><div class="pct" style="color:'+col(pt)+'">'+f(pt,0)+'%</div></div>'+
 '<div class="ins '+(p.m>=0?'g':'r')+'">'+(p.m>=0?'▲ ':'▼ ')+T('Trend: ','ট্রেন্ড: ')+(p.m>=0?'+':'')+f(p.m,2)+T('% per exam over last ','% প্রতি পরীক্ষায় (শেষ ')+p.n+T(' exams',' পরীক্ষা)')+'</div>'+
 '<div class="pv" style="text-align:left">'+T('A statistical estimate from your recent scores (damped trend, ±1 spread). Treat it as a guide, not a promise.','তোমার সাম্প্রতিক স্কোর থেকে পরিসংখ্যানগত অনুমান। এটা দিকনির্দেশ, নিশ্চয়তা নয়।')+'</div></div>'}

/* ---------- 2. Weak-topic drill ---------- */
function ptp(str){var o=[];String(str||'').split(/\n|;/).forEach(function(l){l=l.trim();var m=l.match(/^(.+?)\s*[:：=]\s*([\d০-৯.]+)\s*\/\s*([\d০-৯.]+)\s*$/)||l.match(/^(.+?)\s+([\d০-৯.]+)\s*\/\s*([\d০-৯.]+)$/);if(m){var d=function(s){return +String(s).replace(/[০-৯]/g,function(c){return '০১২৩৪৫৬৭৮৯'.indexOf(c)})},c=d(m[2]),t=d(m[3]);if(t>0&&c>=0&&c<=t)o.push({n:m[1].trim(),c:c,t:t})}});return o}
function weak(E){
 var S=subj(E).filter(function(s){return s.n>=1}).sort(function(a,b){return a.a-b.a}),ws=S.filter(function(s){return s.a<60}).slice(0,3).map(function(s){return s.s});
 if(!ws.length&&S.length)ws=[S[0].s];
 var G={};E.forEach(function(e){ptp(e.tp).forEach(function(q){var k=q.n.toLowerCase(),g=G[k]=G[k]||{n:q.n,c:0,t:0};g.c+=q.c;g.t+=q.t})});
 var wt=Object.keys(G).map(function(k){return G[k]}).filter(function(g){return g.t>=4&&g.c/g.t<.7}).sort(function(a,b){return a.c/a.t-b.c/b.t}).slice(0,6);
 return{subs:ws,topics:wt}}
function pick(E,n){var w=weak(E),miss={};(CFG.wq||[]).forEach(function(r){miss[String(r[2]||'').trim().toLowerCase()]=1});
 var sc=(CFG.qb||[]).map(function(q){var txt=(q[1]+' '+(q[2]||[]).join(' ')).toLowerCase(),s=0;if(w.subs.indexOf(q[0])>-1)s+=2;w.topics.forEach(function(t){if(txt.indexOf(t.n.toLowerCase())>-1)s+=3});if(miss[String(q[1]).trim().toLowerCase()])s+=4;return{q:q,s:s+Math.random()*.9}}).filter(function(x){return x.s>=2});
 sc.sort(function(a,b){return b.s-a.s});return{q:sc.slice(0,n).map(function(x){return x.q}),w:w,pool:sc.length}}
function drillUI(E){if(!E.length)return'';var w=weak(E),B=(CFG.qb||[]).length;
 return'<h2>🎯 '+T('Weak-topic drill','দুর্বল টপিক ড্রিল')+'</h2><div class="card">'+
 '<div class="pv" style="margin:0;text-align:left">'+T('Weak subjects: ','দুর্বল বিষয়: ')+'<b>'+(w.subs.map(esc).join(', ')||'–')+'</b>'+(w.topics.length?'<br>'+T('Weak topics: ','দুর্বল টপিক: ')+'<b>'+w.topics.map(function(t){return esc(t.n)+' ('+f(t.c/t.t*100,0)+'%)'}).join(', ')+'</b>':'')+'<br>'+T('Question bank: ','প্রশ্ন ব্যাংক: ')+B+'</div>'+
 (B?'<div class="two"><div><label>'+T('Questions','প্রশ্ন')+'</label><input id="k5dn" type="number" value="15" min="5" max="50"></div><div><label>'+T('Minutes','মিনিট')+'</label><input id="k5dm" type="number" value="12" min="3"></div></div><button class="btn" data-a="k5:dr">▶ '+T('Start drill','ড্রিল শুরু করো')+'</button>'
 :'<div class="ins r">'+T('Your question bank is empty. Add questions in Exams → Mock test (bulk import works).','প্রশ্ন ব্যাংক ফাঁকা। Exams → Mock test-এ প্রশ্ন যোগ করো (bulk import আছে)।')+'</div>')+'</div>'}
function startDrill(){var E=all(),n=Math.max(5,Math.min(50,+gv('k5dn')||15)),r=pick(E,n);
 if(!r.q.length){msg(T('No matching questions in your bank yet','এই দুর্বল টপিকের কোনো প্রশ্ন ব্যাংকে নেই'));return}
 MT.q=r.q;MT.a=[];MT.qt=[];MT.pz=0;MT.fl=[];MT.i=0;MT.s=0;MT.mn=Math.max(3,+gv('k5dm')||12);MT.pen=.25;MT.on=1;MT.drill=1;clearInterval(MT.iv);
 MT.iv=setInterval(function(){if(MT.pz)return;MT.s++;MT.qt[MT.i]=(MT.qt[MT.i]||0)+1;var e=$('mtt');if(e)e.textContent=mtm();if(MT.s>=MT.mn*60)mfin()},1000);
 tab='ex';render();window.scrollTo(0,0)}
var _mfin=mfin;mfin=function(){var d=MT.drill;_mfin();if(d){MT.drill=0;var r=X[X.length-1];if(r&&/^Mock test/.test(r[1])){r[1]=r[1].replace('Mock test','Weak drill');persist()}}};

/* ---------- 3. Guess advisor (extends the negative-marking simulator) ---------- */
function guessUI(E){var l=sorted(E).filter(function(e){return e.p>0}).pop(),pen=+CFG.gpen||(l?l.p:.25),be=pen/(1+pen)*100,tot=E.reduce(function(s,e){return s+e.neg},0),n=E.length||1;
 var rows=[0,1,2].map(function(k){var c=1/(4-k),ev=c-(1-c)*pen;return'<div class="row"><div class="t"><div>'+T('Can eliminate ','বাদ দিতে পারো ')+k+T(' option(s)',' অপশন')+'</div><small>'+T('Chance to be right ','সঠিক হওয়ার সম্ভাবনা ')+f(c*100,0)+'%</small></div><div class="pct" style="color:'+(ev>0?'#16a34a':'#dc2626')+'">'+(ev>0?'+':'')+f(ev,2)+'</div><span class="chip" style="background:'+(ev>0?'#16a34a':'#dc2626')+'">'+(ev>0?T('GUESS','দাগাও'):T('SKIP','ছাড়ো'))+'</span></div>'}).join('');
 return'<h2>🎲 '+T('Guess advisor','গেস অ্যাডভাইজার')+'</h2><div class="card"><label>'+T('Penalty per wrong answer','প্রতি ভুলে নেগেটিভ')+'</label><div class="two"><input id="k5gp" type="number" step="0.05" value="'+pen+'"><button class="btn" style="margin:0" data-a="k5:gp">'+T('Update','আপডেট')+'</button></div>'+
 '<div class="ins g">'+T('Guess only if you are more than ','কমপক্ষে ')+'<b>'+f(be,1)+'%</b>'+T(' sure.',' নিশ্চিত হলে তবেই গেস করো।')+'</div>'+rows+'<div class="pv">'+T('Expected marks per guess (right = +1). Marks lost to negatives so far: ','প্রতি গেসে প্রত্যাশিত নম্বর (সঠিক = +১)। এ পর্যন্ত নেগেটিভে হারিয়েছ: ')+f(tot,2)+' ('+f(tot/n,2)+T(' per exam)',' প্রতি পরীক্ষায়)')+'</div></div>'}

/* ---------- 4. Excel export ---------- */
/* ---- minimal XLSX writer (no library): styled sheets, formulas, conditional colors, native charts ---- */
function epBuildXlsx(D){
var enc=new TextEncoder();
function X(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function col(n){var s='';n++;while(n>0){var m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=Math.floor((n-1)/26)}return s}
function r4(v){return Math.round(v*1e4)/1e4}
var ex=D.exams.slice().sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:a.i-b.i});
var N=ex.length,last=Math.max(2,N+1);
var PAL=['2563EB','7C3AED','0D9488','D97706','DC2626','16A34A','DB2777','0891B2','65A30D','9333EA','EA580C','4F46E5'];
/* cells */
function S(r,t,s){return '<c r="'+r+'"'+(s?' s="'+s+'"':'')+' t="inlineStr"><is><t xml:space="preserve">'+X(t)+'</t></is></c>'}
function V(r,v,s){return '<c r="'+r+'"'+(s?' s="'+s+'"':'')+'><v>'+r4(v)+'</v></c>'}
function F(r,f,v,s,str){return '<c r="'+r+'"'+(s?' s="'+s+'"':'')+(str?' t="str"':'')+'><f>'+X(f)+'</f><v>'+(str?X(v):r4(v))+'</v></c>'}
function row(n,cells,ht){return '<row r="'+n+'"'+(ht?' ht="'+ht+'" customHeight="1"':'')+'>'+cells.join('')+'</row>'}
function cols(w){return '<cols>'+w.map(function(x,i){return '<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+x+'" customWidth="1"/>'}).join('')+'</cols>'}
var NS='xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
var HD='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
/* ---- Exams sheet ---- */
var er=[],head=['#','Date','Subject','Exam','Total','Correct','Wrong','Skipped','Penalty/wrong','Negative','Net score','Score %','Cut mark','Result','Time (min)','Target %'];
er.push(row(1,head.map(function(h,i){return S(col(i)+'1',h,1)}),24));
var agg={},sumC=0,sumW=0,sumT=0,sumK=0,sumJ=0,pass=0,best=-1e9,avg=0;
ex.forEach(function(e,k){var n=k+2,w=e.w||0,p=e.p||0,sk=e.t-e.c-w,neg=w*p,net=e.c-neg,pct=e.t?net/e.t*100:0,ok=net>=e.cut;
 sumC+=e.c;sumW+=w;sumT+=e.t;sumK+=net;sumJ+=neg;if(ok)pass++;if(pct>best)best=pct;avg+=pct;
 var a=agg[e.s]=agg[e.s]||{n:0,s:0,b:-1e9,l:0,p:0,c:0,w:0,ng:0};a.n++;a.s+=pct;if(pct>a.b)a.b=pct;a.l=pct;if(ok)a.p++;a.c+=e.c;a.w+=w;a.ng+=neg;
 er.push(row(n,[V('A'+n,k+1,2),S('B'+n,e.d,2),S('C'+n,e.s,2),S('D'+n,e.n,2),V('E'+n,e.t,3),V('F'+n,e.c,3),V('G'+n,w,3),
  F('H'+n,'E'+n+'-F'+n+'-G'+n,sk,3),V('I'+n,p,4),F('J'+n,'G'+n+'*I'+n,neg,4),F('K'+n,'F'+n+'-J'+n,net,4),F('L'+n,'IF(E'+n+'=0,0,K'+n+'/E'+n+'*100)',pct,5),
  V('M'+n,e.cut,4),F('N'+n,'IF(K'+n+'>=M'+n+',"PASS","FAIL")',ok?'PASS':'FAIL',6,1),V('O'+n,e.tm||0,3),V('P'+n,D.target,3)]))});
avg=N?avg/N:0;
var cf='<conditionalFormatting sqref="L2:L'+last+'"><cfRule type="colorScale" priority="1"><colorScale><cfvo type="num" val="0"/><cfvo type="num" val="50"/><cfvo type="num" val="100"/><color rgb="FFF87171"/><color rgb="FFFDE68A"/><color rgb="FF4ADE80"/></colorScale></cfRule></conditionalFormatting>'+
 '<conditionalFormatting sqref="N2:N'+last+'"><cfRule type="cellIs" dxfId="0" priority="2" operator="equal"><formula>"PASS"</formula></cfRule><cfRule type="cellIs" dxfId="1" priority="3" operator="equal"><formula>"FAIL"</formula></cfRule></conditionalFormatting>';
var sh2=HD+'<worksheet '+NS+'><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="18"/>'+cols([5,12,28,30,8,9,8,9,13,10,11,10,10,10,11,10])+'<sheetData>'+er.join('')+'</sheetData><autoFilter ref="A1:P'+last+'"/>'+cf+'<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/></worksheet>';
/* ---- Subjects sheet ---- */
var subs=Object.keys(agg).sort(function(a,b){return agg[b].s/agg[b].n-agg[a].s/agg[a].n}),sr=[],sl=Math.max(2,subs.length+1);
sr.push(row(1,['Subject','Exams','Avg score %','Best %','Last %','Pass rate %','Accuracy %','Negative lost'].map(function(h,i){return S(col(i)+'1',h,1)}),24));
subs.forEach(function(s,k){var n=k+2,a=agg[s],av=a.s/a.n,acc=a.c+a.w?a.c/(a.c+a.w)*100:0;
 sr.push(row(n,[S('A'+n,s,2),F('B'+n,'COUNTIF(Exams!$C$2:$C$'+last+',A'+n+')',a.n,3),F('C'+n,'AVERAGEIF(Exams!$C$2:$C$'+last+',A'+n+',Exams!$L$2:$L$'+last+')',av,5),V('D'+n,a.b,5),V('E'+n,a.l,5),V('F'+n,a.p/a.n*100,5),V('G'+n,acc,5),V('H'+n,a.ng,4)]))});
var sh3=HD+'<worksheet '+NS+'><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="18"/>'+cols([32,9,13,10,10,12,12,13])+'<sheetData>'+sr.join('')+'</sheetData>'+
 '<conditionalFormatting sqref="C2:C'+sl+'"><cfRule type="dataBar" priority="1"><dataBar><cfvo type="num" val="0"/><cfvo type="num" val="100"/><color rgb="FF60A5FA"/></dataBar></cfRule></conditionalFormatting><pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/></worksheet>';
/* ---- Dashboard ---- */
var kp=[['EXAMS','COUNTA(Exams!A2:A'+last+')',N,7,0],['PASS RATE %','IF(COUNTA(Exams!A2:A'+last+')=0,0,COUNTIF(Exams!N2:N'+last+',"PASS")/COUNTA(Exams!A2:A'+last+')*100)',N?pass/N*100:0,8,1],
 ['AVG SCORE %','IFERROR(AVERAGE(Exams!L2:L'+last+'),0)',avg,9,1],['BEST %','MAX(Exams!L2:L'+last+')',N?best:0,10,1],
 ['ACCURACY %','IFERROR(SUM(Exams!F2:F'+last+')/(SUM(Exams!F2:F'+last+')+SUM(Exams!G2:G'+last+'))*100,0)',sumC+sumW?sumC/(sumC+sumW)*100:0,11,1],
 ['NEGATIVE LOST','SUM(Exams!J2:J'+last+')',sumJ,12,2],['NET MARKS %','IFERROR(SUM(Exams!K2:K'+last+')/SUM(Exams!E2:E'+last+')*100,0)',sumT?sumK/sumT*100:0,13,1]];
var d1=[];
d1.push(row(1,[S('A1','ExamPulse – '+D.name+' · Result Dashboard',14)],34));
d1.push(row(2,[S('A2','Generated '+D.date+(D.exam?' · '+D.exam:''),15)],18));
d1.push(row(4,kp.map(function(k,i){return S(col(i)+'4',k[0],16)}),20));
d1.push(row(5,kp.map(function(k,i){return F(col(i)+'5',k[1],k[2],k[3])}),38));
var sh1=HD+'<worksheet '+NS+'><sheetViews><sheetView showGridLines="0" workbookViewId="0"/></sheetViews><sheetFormatPr defaultRowHeight="18"/>'+cols([17,17,17,17,17,17,17,6,6,6,6,6,6,6,6])+'<sheetData>'+d1.join('')+'</sheetData><mergeCells count="2"><mergeCell ref="A1:G1"/><mergeCell ref="A2:G2"/></mergeCells><pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/><drawing r:id="rId1"/></worksheet>';
/* ---- charts ---- */
var C_NS='xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"';
function title(t){return '<c:title><c:tx><c:rich><a:bodyPr/><a:p><a:pPr><a:defRPr sz="1300" b="1"/></a:pPr><a:r><a:rPr lang="en-US" sz="1300" b="1"><a:solidFill><a:srgbClr val="1E3A8A"/></a:solidFill></a:rPr><a:t>'+X(t)+'</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title><c:autoTitleDeleted val="0"/>'}
function fill(c){return '<a:solidFill><a:srgbClr val="'+c+'"/></a:solidFill>'}
function axes(cat,mx){return '<c:catAx><c:axId val="111"/><c:scaling><c:orientation val="minMax"/></c:scaling><c:delete val="0"/><c:axPos val="b"/><c:numFmt formatCode="General" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/><c:crossAx val="112"/><c:crosses val="autoZero"/><c:auto val="1"/><c:lblAlgn val="ctr"/><c:lblOffset val="100"/><c:noMultiLvlLbl val="0"/></c:catAx>'+
 '<c:valAx><c:axId val="112"/><c:scaling><c:orientation val="minMax"/><c:max val="'+mx+'"/><c:min val="0"/></c:scaling><c:delete val="0"/><c:axPos val="l"/><c:majorGridlines><c:spPr><a:ln w="6350"><a:solidFill><a:srgbClr val="E2E8F0"/></a:solidFill></a:ln></c:spPr></c:majorGridlines><c:numFmt formatCode="0" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/><c:crossAx val="111"/><c:crosses val="autoZero"/><c:crossBetween val="between"/></c:valAx>'}
function wrap(t,plot,leg){return HD+'<c:chartSpace '+C_NS+'><c:roundedCorners val="0"/><c:chart>'+title(t)+'<c:plotArea><c:layout/>'+plot+'</c:plotArea>'+(leg?'<c:legend><c:legendPos val="b"/><c:overlay val="0"/></c:legend>':'')+'<c:plotVisOnly val="1"/><c:dispBlanksAs val="gap"/></c:chart><c:spPr>'+fill('FFFFFF')+'<a:ln w="9525"><a:solidFill><a:srgbClr val="CBD5E1"/></a:solidFill></a:ln></c:spPr></c:chartSpace>'}
var dpt=subs.map(function(s,i){return '<c:dPt><c:idx val="'+i+'"/><c:invertIfNegative val="0"/><c:bubble3D val="0"/><c:spPr>'+fill(PAL[i%PAL.length])+'</c:spPr></c:dPt>'}).join('');
var ch1=wrap('Subject-wise average score %','<c:barChart><c:barDir val="col"/><c:grouping val="clustered"/><c:varyColors val="0"/><c:ser><c:idx val="0"/><c:order val="0"/><c:tx><c:strRef><c:f>Subjects!$C$1</c:f></c:strRef></c:tx><c:spPr>'+fill('2563EB')+'</c:spPr><c:invertIfNegative val="0"/>'+dpt+
 '<c:dLbls><c:numFmt formatCode="0" sourceLinked="0"/><c:spPr><a:noFill/></c:spPr><c:showLegendKey val="0"/><c:showVal val="1"/><c:showCatName val="0"/><c:showSerName val="0"/><c:showPercent val="0"/><c:showBubbleSize val="0"/></c:dLbls><c:cat><c:strRef><c:f>Subjects!$A$2:$A$'+sl+'</c:f></c:strRef></c:cat><c:val><c:numRef><c:f>Subjects!$C$2:$C$'+sl+'</c:f></c:numRef></c:val></c:ser><c:gapWidth val="60"/><c:axId val="111"/><c:axId val="112"/></c:barChart>'+axes(1,100),0);
function lser(i,nm,cl,vc,c,dash,mk){return '<c:ser><c:idx val="'+i+'"/><c:order val="'+i+'"/><c:tx><c:strRef><c:f>Exams!$'+nm+'$1</c:f></c:strRef></c:tx><c:spPr><a:ln w="'+(dash?22225:31750)+'" cap="rnd">'+fill(c)+(dash?'<a:prstDash val="dash"/>':'')+'<a:round/></a:ln></c:spPr><c:marker>'+(mk?'<c:symbol val="circle"/><c:size val="6"/><c:spPr>'+fill(c)+'<a:ln w="9525">'+fill('FFFFFF')+'</a:ln></c:spPr>':'<c:symbol val="none"/>')+'</c:marker><c:cat><c:strRef><c:f>Exams!$B$2:$B$'+last+'</c:f></c:strRef></c:cat><c:val><c:numRef><c:f>Exams!$'+vc+'$2:$'+vc+'$'+last+'</c:f></c:numRef></c:val><c:smooth val="0"/></c:ser>'}
var ch2=wrap('Score % trend vs target','<c:lineChart><c:grouping val="standard"/><c:varyColors val="0"/>'+lser(0,'L','',"L",'7C3AED',0,1)+lser(1,'P','',"P",'D97706',1,0)+'<c:marker val="1"/><c:axId val="111"/><c:axId val="112"/></c:lineChart>'+axes(0,100),1);
var DR='xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart"';
function anc(id,rid,c1,r1,c2,r2){return '<xdr:twoCellAnchor><xdr:from><xdr:col>'+c1+'</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>'+r1+'</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:to><xdr:col>'+c2+'</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>'+r2+'</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to><xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="'+id+'" name="Chart '+id+'"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/chart"><c:chart r:id="'+rid+'"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:twoCellAnchor>'}
var dr=HD+'<xdr:wsDr '+DR+'>'+anc(2,'rId1',0,6,4,24)+anc(3,'rId2',4,6,7,24).replace('<xdr:col>4</xdr:col>','<xdr:col>4</xdr:col>')+'</xdr:wsDr>';
/* ---- styles ---- */
function xf(n,f,fl,b,al,fmt){return '<xf numFmtId="'+(fmt||0)+'" fontId="'+f+'" fillId="'+fl+'" borderId="'+b+'" xfId="0"'+(fmt?' applyNumberFormat="1"':'')+' applyFont="1" applyFill="1" applyBorder="1"'+(al?' applyAlignment="1"><alignment '+al+'/></xf>':'/>')}
var fonts=['<font><sz val="11"/><name val="Calibri"/></font>','<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>','<font><b/><sz val="11"/><name val="Calibri"/></font>',
 '<font><b/><sz val="20"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>','<font><sz val="10"/><color rgb="FF64748B"/><name val="Calibri"/></font>','<font><b/><sz val="9"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>','<font><b/><sz val="18"/><color rgb="FF1E3A8A"/><name val="Calibri"/></font>'];
var fills=['<fill><patternFill patternType="none"/></fill>','<fill><patternFill patternType="gray125"/></fill>'].concat(['1E3A8A','2563EB','16A34A','D97706','DC2626','7C3AED','0D9488','DB2777'].map(function(c){return '<fill><patternFill patternType="solid"><fgColor rgb="FF'+c+'"/><bgColor indexed="64"/></patternFill></fill>'}),['EFF6FF'].map(function(c){return '<fill><patternFill patternType="solid"><fgColor rgb="FF'+c+'"/><bgColor indexed="64"/></patternFill></fill>'}));
/* fill ids: 2 navy,3 blue,4 green,5 amber,6 red,7 violet,8 teal,9 pink,10 light */
var bd='<border><left style="thin"><color rgb="FFE2E8F0"/></left><right style="thin"><color rgb="FFE2E8F0"/></right><top style="thin"><color rgb="FFE2E8F0"/></top><bottom style="thin"><color rgb="FFE2E8F0"/></bottom><diagonal/></border>';
var xfs=[xf(0,0,0,0),xf(1,1,2,1,'horizontal="center" vertical="center" wrapText="1"'),xf(2,0,0,1,'vertical="center"'),xf(3,0,0,1,'horizontal="center"',1),xf(4,0,0,1,'horizontal="center"',2),
 xf(5,2,0,1,'horizontal="center"',164),xf(6,2,0,1,'horizontal="center"'),
 xf(7,3,3,0,'horizontal="center" vertical="center"',1),xf(8,3,4,0,'horizontal="center" vertical="center"',164),xf(9,3,5,0,'horizontal="center" vertical="center"',164),xf(10,3,7,0,'horizontal="center" vertical="center"',164),
 xf(11,3,8,0,'horizontal="center" vertical="center"',164),xf(12,3,6,0,'horizontal="center" vertical="center"',2),xf(13,3,9,0,'horizontal="center" vertical="center"',164),
 xf(14,6,0,0,'vertical="center"'),xf(15,4,0,0,'vertical="center"'),xf(16,5,2,0,'horizontal="center" vertical="center"')];
var sty=HD+'<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="0.0"/></numFmts><fonts count="'+fonts.length+'">'+fonts.join('')+'</fonts><fills count="'+fills.length+'">'+fills.join('')+'</fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>'+bd+'</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="'+xfs.length+'">'+xfs.join('')+'</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>'+
 '<dxfs count="2"><dxf><font><b/><color rgb="FF166534"/></font><fill><patternFill><bgColor rgb="FFBBF7D0"/></patternFill></fill></dxf><dxf><font><b/><color rgb="FF991B1B"/></font><fill><patternFill><bgColor rgb="FFFECACA"/></patternFill></fill></dxf></dxfs></styleSheet>';
var RT='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
var files=[
['[Content_Types].xml',HD+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'+[1,2,3].map(function(i){return '<Override PartName="/xl/worksheets/sheet'+i+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'}).join('')+'<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/><Override PartName="/xl/charts/chart1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/><Override PartName="/xl/charts/chart2.xml" ContentType="application/vnd.openxmlformats-officedocument.drawingml.chart+xml"/></Types>'],
['_rels/.rels',HD+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+RT+'/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
['xl/workbook.xml',HD+'<workbook '+NS+'><bookViews><workbookView activeTab="0"/></bookViews><sheets><sheet name="Dashboard" sheetId="1" r:id="rId1"/><sheet name="Exams" sheetId="2" r:id="rId2"/><sheet name="Subjects" sheetId="3" r:id="rId3"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="1" hidden="1">Exams!$A$1:$P$'+last+'</definedName></definedNames><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>'],
['xl/_rels/workbook.xml.rels',HD+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+[1,2,3].map(function(i){return '<Relationship Id="rId'+i+'" Type="'+RT+'/worksheet" Target="worksheets/sheet'+i+'.xml"/>'}).join('')+'<Relationship Id="rId4" Type="'+RT+'/styles" Target="styles.xml"/></Relationships>'],
['xl/styles.xml',sty],['xl/worksheets/sheet1.xml',sh1],['xl/worksheets/sheet2.xml',sh2],['xl/worksheets/sheet3.xml',sh3],
['xl/worksheets/_rels/sheet1.xml.rels',HD+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+RT+'/drawing" Target="../drawings/drawing1.xml"/></Relationships>'],
['xl/drawings/drawing1.xml',dr],
['xl/drawings/_rels/drawing1.xml.rels',HD+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+RT+'/chart" Target="../charts/chart1.xml"/><Relationship Id="rId2" Type="'+RT+'/chart" Target="../charts/chart2.xml"/></Relationships>'],
['xl/charts/chart1.xml',ch1],['xl/charts/chart2.xml',ch2]];
/* ---- zip (store) ---- */
var T=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[n]=c>>>0}
function crc(u){var c=-1;for(var i=0;i<u.length;i++)c=T[(c^u[i])&255]^(c>>>8);return(c^-1)>>>0}
var now=new Date(),dt=((now.getHours()<<11)|(now.getMinutes()<<5)|(now.getSeconds()>>1))&65535,dd=(((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate())&65535;
var parts=[],cen=[],off=0;
files.forEach(function(f){var nb=enc.encode(f[0]),d=enc.encode(f[1]),cc=crc(d),h=new DataView(new ArrayBuffer(30));
 h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint16(10,dt,true);h.setUint16(12,dd,true);h.setUint32(14,cc,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,nb.length,true);h.setUint16(28,0,true);
 parts.push(new Uint8Array(h.buffer),nb,d);
 var g=new DataView(new ArrayBuffer(46));g.setUint32(0,0x02014b50,true);g.setUint16(4,20,true);g.setUint16(6,20,true);g.setUint16(8,0x0800,true);g.setUint16(10,0,true);g.setUint16(12,dt,true);g.setUint16(14,dd,true);g.setUint32(16,cc,true);g.setUint32(20,d.length,true);g.setUint32(24,d.length,true);g.setUint16(28,nb.length,true);g.setUint32(42,off,true);
 cen.push(new Uint8Array(g.buffer),nb);off+=30+nb.length+d.length});
var cs=0;cen.forEach(function(u){cs+=u.length});
var e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
var all=parts.concat(cen,[new Uint8Array(e.buffer)]),tl=0;all.forEach(function(u){tl+=u.length});var out=new Uint8Array(tl),p=0;all.forEach(function(u){out.set(u,p);p+=u.length});return out}

function xl(){var E=all();if(!E.length){msg(T('No exams to export','এক্সপোর্ট করার মতো পরীক্ষা নেই'));return}
 try{var u8=epBuildXlsx({exams:E.map(function(e){return{i:e.i,s:e.s,n:e.n,d:e.d,t:e.t,c:e.c,w:e.w,p:e.p,cut:e.cut,tm:e.tm}}),target:+CFG.tgt||60,name:PROFILE.name,date:iso(new Date()),exam:CFG.exl||''}),
 bl=new Blob([u8],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='ExamPulse-'+iso(new Date())+'.xlsx';document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(a.href)},4000);msg('Excel ready ✔')}catch(e){msg('⚠ Excel error')}}

/* ---------- 6. PIN recovery ---------- */
function hsh(s){s='ep|'+String(s).trim().toLowerCase();if(window.crypto&&crypto.subtle&&window.TextEncoder)return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('')});var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return Promise.resolve('f'+(h>>>0).toString(16))}
function recover(){var lk=$('lk');if(!CFG.rq||!CFG.rh){toast(T('No recovery question was set. If you have a backup file, clear this site\'s data in browser settings and restore it.','Recovery প্রশ্ন সেট করা নেই। Backup থাকলে ব্রাউজারে এই সাইটের ডেটা মুছে Backup থেকে restore করো।'));return}
 var tries;try{tries=JSON.parse(localStorage.getItem('ep_rt')||'{"n":0,"u":0}')}catch(e){tries=null}if(!tries||typeof tries!=='object')tries={n:0,u:0};if(Date.now()<tries.u){toast(T('Too many attempts. Try again in a few minutes.','অনেকবার ভুল হয়েছে। কিছুক্ষণ পরে চেষ্টা করো।'));return}
 ask(CFG.rq,'',function(a){if(a===null)return;hsh(a).then(function(h){if(h===CFG.rh){localStorage.setItem('ep_rt','{"n":0,"u":0}');CFG.pin='';saveCfg();if(lk)lk.remove();msg(T('PIN removed. Set a new one in Profile.','PIN মুছেছে। Profile-এ নতুন PIN দাও।'))}else{tries.n++;if(tries.n>=5){tries={n:0,u:Date.now()+3e5}}localStorage.setItem('ep_rt',JSON.stringify(tries));toast(T('Wrong answer','উত্তর ভুল'))}})})}
function hookLock(){var lk=$('lk');if(!lk||lk.querySelector('.k5r'))return;var b=document.createElement('button');b.className='k5r';b.textContent=T('Forgot PIN?','PIN ভুলে গেছ?');b.style.cssText='background:none;border:0;color:var(--blue);font:600 13px inherit;font-family:inherit;margin-top:8px';b.onclick=recover;lk.appendChild(b)}
new MutationObserver(hookLock).observe(document.body,{childList:true});hookLock();

/* ---------- 7. Push / background reminder fallback ---------- */
(function(){var N0=window.Notification;if(!N0||N0.__k5)return;function NW(t,o){try{return new N0(t,o)}catch(e){if(navigator.serviceWorker)navigator.serviceWorker.ready.then(function(r){r.showNotification(t,o)}).catch(function(){})}}
 NW.__k5=1;NW.requestPermission=function(){return N0.requestPermission.apply(N0,arguments)};Object.defineProperty(NW,'permission',{get:function(){return N0.permission}});window.Notification=NW})();
function syncSW(){if(!navigator.serviceWorker)return;var E=all(),l=sorted(E).pop();navigator.serviceWorker.ready.then(function(r){var xs=function(k){try{return JSON.parse(localStorage.getItem(k)||'null')||{}}catch(e){return{}}},bs=xs('book-mission-sum'),js=xs('jobsolution-sum'),m={t:'cfg',bm:bs.rem||0,rv:js.due||0,rt:CFG.rt||'',exd:CFG.exd,exl:CFG.exl||'',last:l?l.d:'',on:(CFG.rt&&window.Notification&&Notification.permission==='granted')?1:0};if(r.active)r.active.postMessage(m);if(m.on&&r.periodicSync)r.periodicSync.register('ep-remind',{minInterval:4*36e5}).catch(function(){})}).catch(function(){})}
setTimeout(syncSW,3000);document.addEventListener('visibilitychange',function(){if(document.hidden)syncSW()});

function csInit(){CFG.csb=CFG.csb||[];CFG.csb.forEach(function(n){if(CATS.indexOf(n)<0)CATS.push(n)})}csInit();
/* ---------- Profile cards ---------- */
function subUI(){var L=CFG.csb||[];return'<div class="card" style="margin-bottom:12px"><b>➕ '+T('Add a new subject','নতুন বিষয় যোগ')+'</b><div class="two" style="margin-top:8px"><input id="k5sn" placeholder="'+T('Subject name','বিষয়ের নাম')+'" maxlength="60"><button class="btn" style="margin:0" data-a="k5:sa">'+T('Add','যোগ করো')+'</button></div>'+L.map(function(n,i){return'<div class="row"><div class="t"><div>'+esc(n)+'</div></div><button class="del" data-a="k5:sd'+i+'">🗑</button></div>'}).join('')+'<div class="pv" style="text-align:left">'+T('It appears in the Subject list when you add an exam. Removing a subject keeps old exams.','পরীক্ষা যোগ করার সময় বিষয় তালিকায় আসবে। বিষয় মুছলে পুরনো পরীক্ষা থাকবে।')+'</div></div>'}
function upg(){var gOn=!!CFG.gda,lbl=function(en,bn){return T(en,bn)};
 return'<h2>🚀 '+T('Upgrades','আপগ্রেড')+'</h2>'+subUI()+
 '<div class="card"><b>📗 '+T('Excel export','Excel এক্সপোর্ট')+'</b><div class="pv" style="text-align:left;margin:6px 0 0">'+T('Colourful .xlsx with Dashboard, Exams (live formulas) and Subjects sheets + charts.','রঙিন .xlsx: Dashboard, Exams (লাইভ ফর্মুলা), Subjects শিট ও চার্টসহ।')+'</div><button class="btn" data-a="k5:xl">⬇ '+T('Download .xlsx','.xlsx ডাউনলোড')+'</button></div>'+
 '<div class="card" style="margin-top:12px"><b>🔔 '+T('Notification','নোটিফিকেশন')+'</b><div class="pv" style="text-align:left;margin:6px 0 0">'+T('Turn the daily reminder on above, then test here. When the app is installed, Android Chrome may also deliver it in the background, but timing is up to the phone.','উপরে ডেইলি রিমাইন্ডার চালু করে এখানে টেস্ট করো। অ্যাপ ইনস্টল করা থাকলে Android Chrome ব্যাকগ্রাউন্ডেও দিতে পারে, তবে সময় ফোনের ওপর নির্ভর করে।')+'</div><button class="btn" data-a="k5:nt">🔔 '+T('Send test notification','টেস্ট নোটিফিকেশন')+'</button></div>'+
 '<div class="card" style="margin-top:12px"><b>🔑 '+T('PIN recovery','PIN রিকভারি')+'</b><label>'+T('Security question','সিকিউরিটি প্রশ্ন')+'</label><input id="k5q" value="'+esc(CFG.rq||'')+'" placeholder="'+T('e.g. My first school?','যেমন: আমার প্রথম স্কুলের নাম?')+'"><label>'+T('Answer','উত্তর')+'</label><input id="k5a" placeholder="'+(CFG.rh?T('(saved — type to change)','(সেভ আছে — বদলাতে লেখো)'):T('answer','উত্তর'))+'"><button class="btn" data-a="k5:rq">'+T('Save recovery','রিকভারি সেভ')+'</button>'+
 (CFG.rh?'<button class="btn" style="background:var(--mut);box-shadow:none" data-a="k5:rx">'+T('Remove recovery','রিকভারি মুছো')+'</button>':'')+'<div class="pv" style="text-align:left">'+T('The answer is stored only as a hash. On the PIN screen tap "Forgot PIN?".','উত্তর শুধু hash আকারে থাকে। PIN স্ক্রিনে "PIN ভুলে গেছ?" চাপো।')+'</div></div>'}

/* ---------- action dispatcher ---------- */
var _a0=act;act=function(a){if(a.indexOf('k5:')!==0)return _a0(a);var s=a.slice(3);
 if(s==='dr')startDrill();
 else if(s==='xl')xl();
 else if(s==='gp'){var v=parseFloat(gv('k5gp'));if(v>=0&&v<=2){CFG.gpen=v;saveCfg();render()}}
 else if(s==='nt'){var go=function(){var o={body:T('Test notification from ExamPulse ✔','ExamPulse টেস্ট নোটিফিকেশন ✔'),icon:LOGO};try{navigator.serviceWorker.ready.then(function(r){return r.showNotification('ExamPulse',o)}).catch(function(){new Notification('ExamPulse',o)})}catch(e){}};
  if(!window.Notification)msg(T('Notifications not supported','এই ব্রাউজারে সাপোর্ট নেই'));else if(Notification.permission==='granted')go();else Notification.requestPermission().then(function(p){p==='granted'?go():msg(T('Permission not granted','অনুমতি দেওয়া হয়নি'))})}
 else if(s==='rq'){var q=gv('k5q').trim(),an=gv('k5a').trim();if(!q){msg(T('Enter a question','প্রশ্ন লেখো'));return}if(!an&&!CFG.rh){msg(T('Enter an answer','উত্তর লেখো'));return}CFG.rq=q;if(an){hsh(an).then(function(h){CFG.rh=h;saveCfg();render();msg(T('Recovery saved ✔','রিকভারি সেভ হয়েছে ✔'))})}else{saveCfg();render()}}
 else if(s==='rx'){CFG.rq='';CFG.rh='';saveCfg();render()}
 else if(s==='sa'){var nm=gv('k5sn').trim().replace(/\s+/g,' ');if(!nm)return;if(CATS.indexOf(nm)>-1){msg(T('Subject already exists','এই বিষয় আগে থেকেই আছে'));return}CFG.csb=CFG.csb||[];CFG.csb.push(nm);CATS.push(nm);saveCfg();render();msg(T('Subject added ✔','বিষয় যোগ হয়েছে ✔'))}
 else if(s.indexOf('sd')===0){var k=+s.slice(2),n2=(CFG.csb||[])[k];if(n2===undefined)return;CFG.csb.splice(k,1);var ix=CATS.indexOf(n2);if(ix>-1)CATS.splice(ix,1);saveCfg();render()}};

/* ---------- wiring ---------- */
homeStep('pass-predictor',function(inner,E){var h=inner(E);if(!E.length)return h;var i=h.indexOf('<div class="ins g">');return i>-1?h.slice(0,i)+predUI(E)+h.slice(i):h+predUI(E)});
var _sub=subjects;subjects=function(E){return drillUI(E)+_sub(E)};
var _an=window.anui;window.anui=function(E){var h=_an(E);if(!E.length)return h;var i=h.lastIndexOf('<div class="no-print">');return i>-1?h.slice(0,i)+guessUI(E)+h.slice(i):h+guessUI(E)};
profileStep('upgrades',function(inner){return inner()+upg()});
var _r=render;render=function(){csInit();_r();var b=$('k5lg');if(b)b.textContent=CFG.lang==='bn'?'EN':'বাং'};
render();
})();
