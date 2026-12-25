/* ===== ExamPulse add-ons 15: routine link, PDF OCR + topics, OCR batch queue, image report, Home customize ===== */
(function(){
var CATMAP=[[/English Language|Grammar/i,/Grammar/i],[/English Lit|Literature/i,/Literature/i],[/বাংলা ভাষা|ব্যাকরণ/,/ব্যাকরণ/],[/বাংলা সাহিত্য|সাহিত্য/,/সাহিত্য/],[/বাংলাদেশ/,/বাংলাদেশ/],[/আন্তর্জাতিক/,/আন্তর্জাতিক/],[/গাণিতিক|গণিত|Math/i,/Math/i],[/মানসিক/,/মানসিক/],[/বিজ্ঞান|Science/i,/Science/i],[/কম্পিউটার|ICT/i,/ICT/],[/ভূগোল/,/ভূগোল/],[/নৈতিকতা/,/নৈতিকতা/]];
window.rtCat=function(sj){var r=null;CATMAP.forEach(function(p){if(!r&&p[0].test(sj))CATS.forEach(function(c){if(!r&&p[1].test(c))r=c})});return r};
function rtParse(x){var m=String(x.t).match(/পরীক্ষা-(\d+)(?: · (.*))?/);return{n:m?m[1]:'',subs:m&&m[2]?m[2].split(' + ').filter(function(s){return s&&s!=='রিভিশন পরীক্ষা'}):[],rev:/রিভিশন/.test(x.t)}}
function rtRow(x,i,tmr){var h='<div class="row" style="display:block"><div style="font-weight:700;white-space:normal">'+esc(x.t)+'</div>';
 if(x.tp)h+='<small style="display:block;white-space:normal;margin-top:4px">📖 '+esc(x.tp.length>260?x.tp.slice(0,260)+'…':x.tp)+'</small>';
 h+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">'+(tmr?'':'<button class="btn" style="margin:0;padding:8px 12px;font-size:13px" data-a="rt:add" data-i="'+i+'">➕ Result যোগ করো</button>')+(x.tp?'<button class="btn" style="margin:0;padding:8px 12px;font-size:13px;background:linear-gradient(135deg,#7c3aed,#a78bfa)" data-a="rt:ch" data-i="'+i+'">📖 Syllabus-এ যোগ</button>':'')+'</div></div>';return h}
window.rtHome=function(){var R=CFG.rx||[];if(!R.length)return'';var T=iso(new Date()),TM=iso(new Date(Date.now()+864e5)),h='',td=[],tw=[];
 R.forEach(function(x,i){if(x.d===T)td.push([x,i]);else if(x.d===TM)tw.push([x,i])});
 if(td.length)h+='<h2>📌 আজকের পরীক্ষা</h2><div class="card">'+td.map(function(a){return rtRow(a[0],a[1],0)}).join('')+'</div>';
 if(tw.length)h+='<h2>🔔 কালকের পরীক্ষা</h2><div class="card">'+tw.map(function(a){return rtRow(a[0],a[1],1)}).join('')+'</div>';
 if(!td.length&&!tw.length){var nx=R.filter(function(x){return x.d>T}).sort(function(a,b){return a.d<b.d?-1:1})[0];
  if(nx){var n=Math.round((new Date(nx.d)-new Date(T))/864e5);h+='<h2>⏭ পরের পরীক্ষা</h2><div class="card"><div class="row"><div class="t"><div style="white-space:normal">'+esc(nx.t)+'</div><small>'+nx.d+'</small></div><div class="pct" style="color:var(--blue)">'+n+' দিন</div></div></div>'}}
 return h};
function rtAdd(i){var x=(CFG.rx||[])[i];if(!x)return;var p=rtParse(x);document.querySelector('nav [data-t=add]').click();
 setTimeout(function(){var n=document.getElementById('n'),d=document.getElementById('d'),s=document.getElementById('s');if(!n)return;n.value='পরীক্ষা-'+p.n;d.value=x.d;
  if(p.subs.length===1){var c=rtCat(p.subs[0]);if(c)s.value=c}else if(p.subs.length>1){var lb=p.subs.join(' + ');s.add(new Option(lb,lb));s.value=lb}
  toast('📌 Routine থেকে নাম/তারিখ/subject বসানো হয়েছে')},80)}
function rtCh(i){var x=(CFG.rx||[])[i];if(!x||!x.tp)return;var add=0;
 x.tp.split(' | ').forEach(function(sec){var k=sec.indexOf(': ');if(k<0)return;var sj=sec.slice(0,k),body=sec.slice(k+2),cat=rtCat(sj)||CATS[0],items=body.split(/\s*[১-৯0-9]+\s*[.।)]\s+/).map(function(t){return t.replace(/\s+/g,' ').replace(/[\s।.]+$/,'').trim()}).filter(function(t){return t.length>2});
  if(items.length<2)items=body.split(/\s*[;।]\s*/).map(function(t){return t.trim()}).filter(function(t){return t.length>2});
  items.forEach(function(t){if(!CH.some(function(c){return c[0]===cat&&c[1]===t})){CH.push([cat,t,0]);add++}})});
 pc();toast(add?'📖 '+add+'টি topic Chapter checklist-এ যোগ হয়েছে':'সব topic আগেই যোগ করা আছে');render()}
/* OCR result <-> routine */
window.rtLink=function(){var d=document.getElementById('d').value,E=(CFG.rx||[]).filter(function(x){return x.d===d});if(!E.length)return;var x=E[0],p=rtParse(x),n=document.getElementById('n'),ie=document.getElementById('ie'),msg='';
 if(n&&/^Live MCQ/.test(n.value)&&p.n){n.value='পরীক্ষা-'+p.n;if(window.IMPS)window.IMPS.n=n.value}
 if(!window.IMPS&&p.subs.length===1&&/Subject চেনা যায়নি/.test(ie.textContent)){var c=rtCat(p.subs[0]);if(c){document.getElementById('s').value=c;msg=' · Subject routine থেকে: '+c;ie.innerHTML=ie.innerHTML.replace(' · ⚠ Subject চেনা যায়নি, নিজে বাছাই করো','')}}
 ie.insertAdjacentHTML('afterbegin','<div style="margin-bottom:6px">📌 Routine: '+esc(x.t)+esc(msg)+'</div>')};
/* OCR batch queue */
window.OCRQ=[];
window.ocrGroups=function(pg){var G=[];pg.forEach(function(p){if(!G.length||/মোট\s+পরীক্ষার্থ/.test(p.text))G.push([p]);else G[G.length-1].push(p)});return G};
function oqBanner(){var ie=document.getElementById('ie');if(!ie)return;var o=document.getElementById('oqb');if(o)o.remove();if(!OCRQ.length)return;
 ie.insertAdjacentHTML('afterbegin','<div id="oqb" style="margin-bottom:6px">📚 আরও '+OCRQ.length+'টি exam পাওয়া গেছে — এটা save করলে পরেরটা আসবে <button class="del" style="color:var(--blue);font-size:13px" data-a="oq:next">⏭ পরেরটা এখনই</button></div>')}
window.oqBanner=oqBanner;
function oqNext(){if(!OCRQ.length)return;var tx=OCRQ.shift();document.querySelector('nav [data-t=add]').click();setTimeout(function(){var ta=document.getElementById('ip');if(!ta)return;ocrClear();ta.value=tx;imp();rtLink();oqBanner()},120)}
['save','spl'].forEach(function(nm){var o=window[nm];if(typeof o!=='function')return;window[nm]=function(){var k=X.length,r=o.apply(this,arguments);if(OCRQ.length&&X.length>k)setTimeout(oqNext,700);return r}});
/* PDF OCR + topics */
window.rtTopics=function(lines){var sp=lines.map(function(l){return l.s}).join(' ').replace(/\s+/g,' '),parts=sp.split(/(?:বিষয়|রিষয়)\s*-\s*/),o=[],j,seg,mk,head,body,lb;
 for(j=1;j<parts.length;j++){seg=parts[j];mk=seg.search(/টপিক|টরপক|Topic/i);if(mk<0)continue;head=seg.slice(0,mk).trim();body=seg.slice(mk).replace(/^(?:টপিক[^\s:ঃ]*|টরপক[^\s:ঃ]*|Topics?)\s*[:ঃ]?\s*/i,'').replace(/\s*এবং\s*$/,'').trim();lb=head;
  for(var q=0;q<RSUB.length;q++)if(RSUB[q][0].test(head.replace(/\s+/g,''))){lb=RSUB[q][1];break}
  if(body)o.push(lb+': '+body)}
 return o.join(' | ').slice(0,900)};
function ocrMk(say){return Tesseract.createWorker('ben+eng',1,{errorHandler:function(e){say('⚠ OCR error: '+(e&&e.message||e))},workerPath:new URL('worker.min.js',location.href).href,corePath:new URL('.',location.href).href.replace(/\/$/,''),langPath:new URL('.',location.href).href.replace(/\/$/,''),gzip:false,legacyCore:true,cacheMethod:'none'})}
function pdfOcrPages(file,say){return ldPdf().then(function(){return file.arrayBuffer()}).then(function(b){return pdfjsLib.getDocument({data:b,isEvalSupported:false}).promise}).then(function(d){
  return new Promise(function(ok,no){ocrLoad(function(err){if(err||!window.Tesseract)return no(new Error('tesseract.min.js নেই'));
   ocrMk(say).then(function(w){var N=Math.min(d.numPages,window.PDF_OCR_MAX||1e9),i=0,pgs=[],t0=Date.now();
    (function next(){if(i>=N)return w.terminate().then(function(){ok(pgs)});i++;
     say('⏳ OCR '+i+'/'+N+(i>1?' · আনুমানিক বাকি '+Math.max(1,Math.round((Date.now()-t0)/(i-1)*(N-i+1)/60000))+' মিনিট':''));
     d.getPage(i).then(function(pg){var vp=pg.getViewport({scale:2}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;
      return pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise.then(function(){return w.recognize(c,{},{text:true,blocks:true})}).then(function(r){
       var H=c.height,it=ocrWords(r.data).map(function(w){return{s:w.t,x:w.x0/2,y:(H-w.yc)/2}});pgs.push({W:c.width/2,it:it,ocr:true,text:r.data.text});next()})}).catch(no)})()
   }).catch(no)})})})}
window.rpOcr=function(file){var m=document.getElementById('rpm'),say=function(t){m.textContent=t};say('⏳ PDF page-গুলো OCR-এর জন্য তৈরি হচ্ছে…');
 pdfOcrPages(file,say).then(function(pgs){var t='';try{t=rtable(pgs)}catch(e){t=''}if(!t)t=pgs.map(function(p){return p.text}).join('\n');
  document.getElementById('rpt').value=t;var c=(t.match(/^\d{4}-\d{2}-\d{2} /gm)||[]).length,tp=(t.match(/⟦/g)||[]).length;
  m.textContent='✔ OCR শেষ: '+(c?c+'টি exam date'+(tp?', '+tp+'টির topic':'')+' পাওয়া গেছে':'Text পাওয়া গেছে')+', দেখে "যোগ করো" চাপো'}).catch(function(e){m.textContent='⚠ OCR হয়নি: '+(e&&e.message||e)})};
document.addEventListener('change',function(e){var t=e.target;if(!t||t.id!=='rpf'||!t.files[0])return;var f=t.files[0],m=document.getElementById('rpm'),o=document.getElementById('rpo');window.RPF=f;
 if(o&&o.checked)return rpOcr(f);m.textContent='⏳ PDF পড়া হচ্ছে…';
 pdfText(f).then(function(x){document.getElementById('rpt').value=x;var c=(x.match(/^\d{4}-\d{2}-\d{2} /gm)||[]).length;
  if(c>=3)m.textContent='✔ '+c+'টি exam date পাওয়া গেছে, দেখে "যোগ করো" চাপো';
  else m.innerHTML=(x.trim()?'⚠ Text পাওয়া গেছে, কিন্তু ভাঙা বা table চেনা যায়নি।':'Text পাওয়া যায়নি (scan করা PDF?)')+' <button class="del" style="color:var(--blue);font-size:13px" data-a="rp:ocr">🔍 OCR দিয়ে পড়ো (ধীর)</button>'},function(){m.textContent='PDF পড়া যায়নি (internet লাগে)। Text নিজে paste করো।'})});
/* image report */
function riImg(){var E=all();if(!E.length){toast('আগে কিছু exam যোগ করো');return}
 var lim=iso(new Date(Date.now()-30*864e5)),R=E.filter(function(e){return e.d>=lim}),G=exs(R.length?R:E),nm=R.length?'গত ৩০ দিন':'সব exam',avg=R.length||E.length?(R.length?R:E).reduce(function(s,e){return s+e.pct},0)/(R.length||E.length):0,
 best=Math.max.apply(null,G.map(function(g){return g.t?g.sc/g.t*100:0})),cg=G.filter(function(g){return g.cut>0}),pass=cg.length?cg.filter(function(g){return g.sc>=g.cut}).length/cg.length*100:null,
 M={};(R.length?R:E).forEach(function(e){var a=M[e.s]=M[e.s]||[0,0];a[0]+=e.pct;a[1]++});
 var weak=Object.keys(M).map(function(k){return[k,M[k][0]/M[k][1],M[k][1]]}).sort(function(a,b){return a[1]-b[1]}).slice(0,3),tr=G.slice(-12).map(function(g){return g.t?g.sc/g.t*100:0});
 var c=document.createElement('canvas');c.width=1080;c.height=1350;var x=c.getContext('2d'),g=x.createLinearGradient(0,0,1080,1350);g.addColorStop(0,'#1e3a8a');g.addColorStop(1,'#7c3aed');x.fillStyle=g;x.fillRect(0,0,1080,1350);
 var F='"Noto Sans Bengali","Hind Siliguri",system-ui,sans-serif';x.fillStyle='#fff';x.font='700 64px '+F;x.fillText('BCS Pulse Report',70,130);x.font='400 36px '+F;x.fillStyle='rgba(255,255,255,.8)';x.fillText(nm+' · '+iso(new Date()),70,190);
 var tile=function(px,py,w,h,l,v,col){x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.roundRect(px,py,w,h,32);x.fill();x.fillStyle='rgba(255,255,255,.75)';x.font='400 34px '+F;x.fillText(l,px+34,py+60);x.fillStyle=col||'#fff';x.font='700 84px '+F;x.fillText(v,px+34,py+160)};
 tile(70,250,450,210,'গড় স্কোর',f(avg,1)+'%');tile(560,250,450,210,'সেরা exam',f(best,1)+'%','#86efac');tile(70,490,450,210,'Exam সংখ্যা',String(G.length));tile(560,490,450,210,'Cut পাস',pass===null?'—':f(pass,0)+'%',pass===null?'#fff':pass>=50?'#86efac':'#fca5a5');
 x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.roundRect(70,730,940,280,32);x.fill();x.fillStyle='rgba(255,255,255,.75)';x.font='400 34px '+F;x.fillText('শেষ '+tr.length+'টি exam-এর trend (%)',104,790);
 if(tr.length>1){var lo=Math.min.apply(null,tr),hi=Math.max.apply(null,tr),rg=hi-lo||1;x.strokeStyle='#fde68a';x.lineWidth=8;x.lineJoin='round';x.beginPath();tr.forEach(function(v,i){var px=110+i*(860/(tr.length-1)),py=980-(v-lo)/rg*140;i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke()}
 x.fillStyle='#fff';x.font='700 44px '+F;x.fillText('আরও practice দরকার',70,1085);x.font='400 42px '+F;weak.forEach(function(w,i){x.fillStyle='rgba(255,255,255,.92)';x.fillText((i+1)+'. '+(w[0].length>26?w[0].slice(0,25)+'…':w[0])+' — '+f(w[1],0)+'%',70,1155+i*68)});
 ehAdd(c).toBlob(function(b){if(!b){toast('Image বানানো যায়নি');return}window._riBlob=b;var file=new File([b],'exampulse-report.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]}))navigator.share({files:[file],title:'BCS Pulse Report'}).catch(function(){});else{var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='exampulse-report.png';a.click();toast('📥 Report image download হয়েছে')}},'image/png')}
window.riImg=riImg;
/* Home customize */
function hcHide(){if(tab!=='home'||!CFG.hh)return;Array.prototype.forEach.call(document.querySelectorAll('#v h2'),function(h){var k='home:'+h.textContent.replace(/^[▾▸]\s*/,'').replace(/[\d()]+/g,'').trim().slice(0,40);if(!CFG.hh[k])return;h.style.display='none';var n=h.nextElementSibling;while(n&&n.tagName!=='H2'){n.style.display='none';n=n.nextElementSibling}})}
function hcui(){var K=Object.keys(CFG.hseen||{}).filter(function(k){return/^home:/.test(k)}),u=[];K.forEach(function(k){if(u.indexOf(k)<0)u.push(k)});if(!u.length)return'';
 return'<h2>🏠 Home customize</h2><div class="card"><div class="pv" style="margin-top:0">Home-এ কোন section দেখাবে বেছে নাও (ঠিক চিহ্ন = দেখাবে)</div>'+u.map(function(k){return'<label style="display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)"><input type="checkbox" style="width:auto;margin:0" data-hc="'+esc(k)+'"'+(CFG.hh&&CFG.hh[k]?'':' checked')+'><span style="font-size:14px">'+esc(k.slice(5))+'</span></label>'}).join('')+'<button class="btn" data-a="hc:all">সব দেখাও</button></div>'}
document.addEventListener('change',function(e){var t=e.target,k=t&&t.getAttribute&&t.getAttribute('data-hc');if(!k)return;CFG.hh=CFG.hh||{};if(t.checked)delete CFG.hh[k];else CFG.hh[k]=1;saveCfg()});
/* clicks */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-a]');if(!b)return;var a=b.getAttribute('data-a');
 if(a==='rt:add')rtAdd(+b.getAttribute('data-i'));else if(a==='rt:ch')rtCh(+b.getAttribute('data-i'));else if(a==='oq:next')oqNext();else if(a==='rp:ocr'){if(window.RPF)rpOcr(window.RPF)}else if(a==='ri:img')riImg();else if(a==='hc:all'){CFG.hh={};saveCfg();render()}});
/* wrappers (outermost, so cards sit on top of Home) */
homeStep('routine',function(inner,E){return rtHome()+inner(E)});
profileStep('report-image',function(inner){return inner().replace('<button class="btn" data-a="sh">📤 Share summary</button>','<button class="btn" data-a="sh">📤 Share summary</button><button class="btn" data-a="ri:img">🖼 Report image share</button>')+hcui()});
var _r15=render;render=function(){_r15();hcHide()};
try{render()}catch(e){}
})();


/* ---- v37: embedded Boi Mission + Job Solution apps (Apps tab) ---- */
var APPSUB=(function(){try{return localStorage.getItem('ep_appsub')||'bm'}catch(e){return'bm'}})();
(function(){var st=document.createElement('style');st.textContent='.appsb{flex:1;padding:11px 6px;border-radius:12px;border:2px solid var(--line,#c7d2fe);background:var(--card,#fff);color:inherit;font:700 14px inherit;font-family:inherit}.appsb.on{background:linear-gradient(135deg,var(--g2,#2f55d4),var(--g4,#4f7bff));color:#fff;border-color:transparent}';document.head.appendChild(st)})();
var APPF={};
function appsSig(){var r=document.documentElement;return (r.getAttribute('data-theme')||'auto')+(r.classList.contains('am')?'am':'')}
function appsBox(){var bx=document.getElementById('appsbox');if(bx)return bx;bx=document.createElement('div');bx.id='appsbox';bx.style.cssText='display:none;padding:0 14px 12px;margin-top:-34px;position:relative';
 bx.innerHTML='<div style="display:flex;gap:8px;margin-bottom:8px"><button data-as="bm" class="appsb">📚 Boi Mission</button><button data-as="js" class="appsb">📘 Job Solution</button><button data-as="map" class="appsb">🌍 মানচিত্র</button></div><div id="appfw"></div>';
 document.getElementById('v').after(bx);
 Array.prototype.forEach.call(bx.querySelectorAll('.appsb'),function(x){x.onclick=function(){APPSUB=x.dataset.as;try{localStorage.setItem('ep_appsub',APPSUB)}catch(e){}render()}});return bx}
function appsShow(on){var bx=appsBox();bx.style.display=on?'block':'none';if(!on)return;
 var h=Math.max(300,window.innerHeight-240);
 Array.prototype.forEach.call(bx.querySelectorAll('.appsb'),function(x){x.className='appsb'+(x.dataset.as===APPSUB?' on':'')});
 ['bm','js','map'].forEach(function(k){var f=APPF[k],sig=k==='map'?'':appsSig();
  if(k===APPSUB&&!f){f=APPF[k]=document.createElement('iframe');f.title=k;f.style.cssText='width:100%;border:0;border-radius:14px;background:#fff';f.dataset.sig=sig;f.src=k==='js'?'jobs.html':k==='map'?'map.html':'book.html';document.getElementById('appfw').appendChild(f)}
  else if(k===APPSUB&&f&&f.dataset.sig!==sig){f.dataset.sig=sig;f.contentWindow.location.reload()}
  if(f){f.style.height=h+'px';f.style.display=k===APPSUB?'block':'none'}})}
function appsReset(){APPF={};var w=document.getElementById('appfw');if(w)w.innerHTML=''}
var _pswA=pswitch;pswitch=function(id){appsReset();return _pswA(id)};
var _rApps=render;render=function(){_rApps();var nav=document.getElementById('nav'),b=document.createElement('button');b.setAttribute('data-t','apps');b.innerHTML='<span>🧩</span>Apps';
 if(tab==='apps'){Array.prototype.forEach.call(nav.children,function(x){x.className=''});b.className='on';document.getElementById('v').innerHTML='';nav.appendChild(b);appsShow(true);return}
 appsShow(false);nav.appendChild(b)};
(function(){var g=(location.search.match(/[?&]go=(\w+)/)||[])[1];if(g==='bm'||g==='js'||g==='map'){APPSUB=g;tab='apps'}render()})();

/* ---- v42: keep reminder in step with the embedded apps ---- */
(function(){var tm=0;window.addEventListener('storage',function(e){if(e.key==='book-mission-sum'||e.key==='jobsolution-sum'){clearTimeout(tm);tm=setTimeout(function(){try{syncSW()}catch(x){}},1500)}})})();

/* ---- v47: 5-tab navigation + "More" sheet, per-app accent ---- */
(function(){var st=document.createElement('style');st.textContent='nav button{font-size:11.5px!important;letter-spacing:0!important;padding:7px 0!important}nav span{font-size:20px!important}'
 +'.appsb.on[data-as=bm]{background:#c2410c!important}.appsb.on[data-as=js]{background:#047857!important}'
 +'#moresh{position:fixed;left:12px;right:12px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:50;background:var(--card,#fff);color:var(--ink,#0f172a);border:1px solid var(--line,#e2e8f0);border-radius:20px;padding:10px;display:none;grid-template-columns:1fr 1fr;gap:8px;box-shadow:0 14px 34px rgba(15,23,80,.35)}'
 +'#moresh.open{display:grid}#moresh button{min-height:56px;border:1px solid var(--line,#e2e8f0);border-radius:14px;background:var(--bg,#eef2fb);color:inherit;font:600 15px inherit;font-family:inherit;display:flex;align-items:center;justify-content:center;gap:8px}#moresh button.on{background:var(--navy,#1e3a8a);color:#fff;border-color:transparent}';document.head.appendChild(st)})();
var MORE=[['sub','📚','Subjects','বিষয়'],['add','➕','Add','যোগ'],['bk','📖','Books','বই'],['pf','👤','Profile','প্রোফাইল']];
function moreClose(){var s=document.getElementById('moresh');if(s)s.classList.remove('open')}
function navRebuild(){var nav=document.getElementById('nav'),bn=CFG.lang==='bn',inMore=MORE.some(function(m){return m[0]===tab});
 var main=[['home','🏠','Home','হোম'],['ex','📝','Exams','Exam'],['apps','🧩','Apps','Apps'],['an','📊','Analysis','বিশ্লেষণ']];
 nav.innerHTML=MORE.map(function(m){return'<button data-t="'+m[0]+'" tabindex="-1" aria-hidden="true" style="display:none"></button>'}).join('')+main.map(function(t){return'<button data-t="'+t[0]+'" class="'+(tab===t[0]?'on':'')+'"><span>'+t[1]+'</span>'+t[bn?3:2]+'</button>'}).join('')+'<button data-more="1" data-t="'+(inMore?tab:'more')+'" class="'+(inMore?'on':'')+'" aria-haspopup="true"><span>⋯</span>'+(bn?'আরও':'More')+'</button>';
 var s=document.getElementById('moresh');if(!s){s=document.createElement('div');s.id='moresh';s.setAttribute('role','menu');document.body.appendChild(s)}
 s.innerHTML=MORE.map(function(m){return'<button role="menuitem" data-t="'+m[0]+'" class="'+(tab===m[0]?'on':'')+'"><span style="font-size:20px">'+m[1]+'</span>'+m[bn?3:2]+'</button>'}).join('');s.classList.remove('open')}
var _rxn=0,_rx0=rxlist;rxlist=function(){return _rxn++===0?_rx0():''};
evui=function(){return''};
function migEv(){try{if(CFG.ev&&CFG.ev.length){CFG.rx=CFG.rx||[];CFG.ev.forEach(function(v){if(v&&v.d&&v.n&&!CFG.rx.some(function(x){return x.d===v.d&&x.t===v.n}))CFG.rx.push({d:v.d,t:v.n})});CFG.rx.sort(function(a,b){return a.d<b.d?-1:1});CFG.ev=[];saveCfg()}}catch(e){}}
var _rNav=render;render=function(){_rxn=0;migEv();_rNav();navRebuild()};
document.getElementById('nav').onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.more){var s=document.getElementById('moresh');s.classList.toggle('open');return}moreClose();tab=b.dataset.t;editIdx=-1;render();window.scrollTo(0,0)};
document.addEventListener('click',function(e){var s=document.getElementById('moresh');if(!s||!s.classList.contains('open'))return;var b=e.target.closest('#moresh button');if(b){tab=b.dataset.t;editIdx=-1;render();window.scrollTo(0,0);return}if(!e.target.closest('#nav'))s.classList.remove('open')});
document.addEventListener('keydown',function(e){if(e.key==='Escape')moreClose()});
render();

/* ---- v48: Home hero summary, version label, background warm-up of offline libraries ---- */
function heroCard(E){try{var now=new Date(),t=iso(now),d=CFG.exd?days(now,new Date(CFG.exd+'T00:00')):-1,st=streak(E),te=E.filter(function(e){return e.d===t}),g=+CFG.goal||5,tl=0;
 try{tl=tks().filter(function(x){return !x.done}).length}catch(x){}
 var last=E.slice(-7),av=last.length?Math.round(last.reduce(function(s,e){return s+e.pct},0)/last.length):null;
 var chip=function(a,b){return'<div style="flex:1;background:rgba(255,255,255,.16);border-radius:14px;padding:9px 6px;text-align:center"><div style="font-size:19px;font-weight:800;line-height:1.15">'+a+'</div><div style="font-size:11.5px;opacity:.9">'+b+'</div></div>'};
 return'<section aria-label="'+T('Today summary','আজকের সারাংশ')+'" style="margin:12px 14px 0;color:#fff;border-radius:22px;padding:16px;background:linear-gradient(135deg,var(--g2,#2f55d4),var(--g4,#4f7bff));box-shadow:0 8px 22px rgba(30,58,138,.28)">'
 +'<div style="font-size:13px;opacity:.9">⏳ '+esc(CFG.exl||'Exam')+'</div>'
 +'<div style="display:flex;align-items:baseline;gap:8px;margin:2px 0 12px"><span style="font-size:44px;font-weight:800;line-height:1">'+(d>=0?d:'—')+'</span><span style="font-size:16px;opacity:.9">'+(d>=0?T('days left','দিন বাকি'):T('set exam date in Profile','Profile-এ exam-এর তারিখ দাও'))+'</span></div>'
 +'<div style="display:flex;gap:8px">'+chip('🔥 '+st,T('streak','টানা'))+chip('✅ '+te.length+'/'+g,T('today','আজ'))+chip('📋 '+tl,T('tasks','task বাকি'))+chip(av===null?'—':av+'%',T('avg 7','গড় ৭টা'))+'</div></section>'}catch(e){return''}}
homeStep('hero-card',function(inner,E){return heroCard(E)+inner(E)});
(function(){var s=document.getElementById('moresh');
 var _nb=navRebuild;navRebuild=function(){_nb();var s=document.getElementById('moresh');if(s&&!s.querySelector('.ver')){var v=document.createElement('div');v.className='ver';v.style.cssText='grid-column:1/-1;text-align:center;font-size:11px;white-space:nowrap;color:var(--mut,#64748b);padding-top:2px';var put=function(n){v.textContent='BCS Pulse'+(n?' v'+n:'')+' · '+T('data on this phone only','data শুধু এই ফোনে')};put(0);s.appendChild(v);if(window.caches)caches.keys().then(function(k){put(Math.max.apply(null,[0].concat(k.map(function(x){return +(/^examPulse-v(\d+)$/.exec(x)||[0,0])[1]}))))}).catch(function(){})}}})();
(function(){if(!('serviceWorker' in navigator))return;setTimeout(function(){if(!navigator.onLine)return;['map/sw.js','ict/sw.js'].forEach(function(u){navigator.serviceWorker.register(u).catch(function(){})});caches.match('./tesseract-core.wasm.js').then(function(m){if(m)return;navigator.serviceWorker.ready.then(function(r){if(r.active)r.active.postMessage({t:'warm'})})}).catch(function(){})},6000)})();
render();
