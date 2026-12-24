/* ===== ExamPulse add-on: PDF Books (folders, bookmarks, highlights, notes, search) ===== */
(function(){
var DB='epbooks',LIB='pdf_min.js',WK='pdf_worker_min.js',PK='ep_bkp',NK='ep_bkn',AK='ep_bka';
var R={pdf:null,id:null,n:1,total:0,z:1,busy:0,again:0,open:0,hm:0,q:'',tx:[],sm:[],st:0,sh:'',night:localStorage.getItem(NK)==='1',th:+localStorage.getItem(NK)||0,t0:0,hc:localStorage.getItem('ep_bkc')||'rgba(250,204,21,.4)'},msg='',CAT='',LST=[];
var css=document.createElement('style');
css.textContent='.bkr{position:fixed;inset:0;z-index:999;background:var(--bg);display:none;flex-direction:column}.bkr.on{display:flex}'
+'.bkt,.bkb{display:flex;align-items:center;gap:6px;padding:8px 8px;background:#16225a;color:#fff}'
+'.bkt{padding-top:calc(8px + env(safe-area-inset-top,0px))}.bkb{padding-bottom:calc(8px + env(safe-area-inset-bottom,0px));justify-content:center}'
+'.bkt b{flex:1;min-width:0;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
+'.bkt button,.bkb button{background:rgba(255,255,255,.14);border:0;color:#fff;border-radius:10px;min-width:36px;height:38px;font-size:16px;font-family:inherit;padding:0 6px}'
+'.bkr button.act{background:#facc15;color:#000}'
+'.bkb input{width:54px;text-align:center;padding:8px 4px;height:38px;font-size:15px;border-radius:10px;border:0;background:#fff;color:#0f172a}'
+'.bkw{flex:1;overflow:auto;background:#6b7280;touch-action:pan-x pan-y;-webkit-overflow-scrolling:touch;text-align:center}'
+'.bkp{position:relative;display:inline-block;vertical-align:top}.bkp canvas{display:block;background:#fff}'
+'.bko{position:absolute;inset:0;pointer-events:none}.bkw.hm .bko{pointer-events:auto;touch-action:none;cursor:crosshair}.bkw.hm .hl{pointer-events:none}'
+'.bko .hl{position:absolute;background:rgba(250,204,21,.4);mix-blend-mode:multiply;pointer-events:auto;border-radius:2px}.bko .hl i{position:absolute;right:-2px;top:-9px;font-size:11px;font-style:normal}'
+'.bko .sm{position:absolute;background:rgba(249,115,22,.35);outline:1px solid #f97316;border-radius:2px}'
+'.bkw.night{background:#000}.bkw.night canvas{filter:invert(1) hue-rotate(180deg)}.bkw.night .hl{mix-blend-mode:normal;background:rgba(250,204,21,.3)}'
+'.bkm{position:absolute;left:0;right:0;top:45%;text-align:center;color:#fff;font-size:14px;pointer-events:none;z-index:2}.bkm:empty{display:none}.bkm span{background:rgba(0,0,0,.7);padding:8px 14px;border-radius:12px}'
+'.bki{display:flex;align-items:center;gap:8px;padding:11px 0;border-bottom:1px solid var(--line)}.bki:last-child{border:0}'
+'.bki .t{flex:1;min-width:0}.bki .t div{font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bki .t small{color:var(--mut);font-size:11px}'
+'.bks{position:absolute;left:0;right:0;bottom:0;height:72%;background:var(--card);color:var(--ink);border-radius:18px 18px 0 0;display:none;flex-direction:column;box-shadow:0 -8px 28px rgba(0,0,0,.45);z-index:3}.bks.on{display:flex}'
+'.bsh{display:flex;gap:8px;padding:10px 12px;border-bottom:1px solid var(--line)}.bsb{overflow:auto;padding:6px 14px 20px;flex:1}'
+'.bks button{background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:8px 12px;font-family:inherit;font-size:14px}.bks button.on{background:var(--blue);color:#fff;border-color:var(--blue)}'
+'.bks input{flex:1;min-width:0}.bks .bki .t small{white-space:normal}'
+'.chs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px}.chs button{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:99px;padding:6px 13px;font-size:12px;font-weight:600;font-family:inherit}.chs button.on{background:var(--blue);color:#fff;border-color:var(--blue)}';
document.head.appendChild(css);

function jget(k){try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return{}}}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function odb(cb){try{var q=indexedDB.open(DB,1);q.onupgradeneeded=function(){var d=q.result;d.createObjectStore('m',{keyPath:'id'});d.createObjectStore('d')};q.onsuccess=function(){cb(q.result)};q.onerror=function(){cb(null)}}catch(e){cb(null)}}
function metas(cb){odb(function(d){if(!d)return cb([]);var r=d.transaction('m').objectStore('m').getAll();r.onsuccess=function(){cb((r.result||[]).sort(function(a,b){return b.added-a.added}))};r.onerror=function(){cb([])}})}
function putBook(m,buf,cb){odb(function(d){if(!d)return cb(0);var t=d.transaction(['m','d'],'readwrite');t.objectStore('m').put(m);t.objectStore('d').put(buf,m.id);t.oncomplete=function(){cb(1)};t.onerror=t.onabort=function(){cb(0)}})}
function getBuf(id,cb){odb(function(d){if(!d)return cb(null);var r=d.transaction('d').objectStore('d').get(id);r.onsuccess=function(){cb(r.result||null)};r.onerror=function(){cb(null)}})}
function setMeta(id,k,v,cb){odb(function(d){if(!d)return cb&&cb();var s=d.transaction('m','readwrite'),o=s.objectStore('m'),r=o.get(id);r.onsuccess=function(){if(r.result){r.result[k]=v;o.put(r.result)}};s.oncomplete=function(){cb&&cb()}})}
function delBook(id,cb){odb(function(d){if(!d)return cb();var t=d.transaction(['m','d'],'readwrite');t.objectStore('m').delete(id);t.objectStore('d').delete(id);t.oncomplete=cb;t.onerror=t.onabort=cb})}
function saveProg(){var p=jget(PK);p[R.id]={p:R.n,z:R.z};jset(PK,p)}
function AL(){return jget(AK)[R.id]||[]}
function setAL(l){var a=jget(AK);a[R.id]=l;jset(AK,a)}
function uid(){return Date.now().toString(36)+Math.floor(Math.random()*1e5).toString(36)}
function mb(n){return(n/1048576).toFixed(n>1e7?0:1)+' MB'}
function cats(){var s={};LST.forEach(function(b){if(b.cat)s[b.cat]=1});return Object.keys(s).sort()}

/* ---- library ---- */
function ui(){var p=jget(PK),A=jget(AK),cs=cats(),hasO=LST.some(function(b){return!b.cat}),ch=[['','All']].concat(cs.map(function(c){return[c,c]}));if(cs.length&&hasO)ch.push(['*','Other']);
 var L=LST.filter(function(b){return CAT===''?true:CAT==='*'?!b.cat:b.cat===CAT}).sort(srt);
 return '<h2>📖 PDF Books<select id="bkso" style="width:auto;float:right;font-size:12px;padding:4px"><option value="r">নতুন আগে</option><option value="n">নাম</option><option value="p">Progress</option></select></h2><div class="card"><label class="btn" style="margin:0;text-align:center;display:block">➕ PDF বই যোগ করো<input id="bkf" type="file" accept="application/pdf,.pdf" multiple style="display:none"></label>'
 +'<div class="pv" id="bkmsg">'+esc(msg||(CAT&&CAT!=='*'?'নতুন বই যাবে: 📁 '+CAT:''))+'</div></div>'
 +(LST.length?'<div class="chs" style="margin-top:12px">'+ch.map(function(c){return'<button data-c="'+esc(c[0])+'" class="'+(CAT===c[0]?'on':'')+'">'+(c[0]&&c[0]!=='*'?'📁 ':'')+esc(c[1])+'</button>'}).join('')+'</div>':'')
 +'<div class="card" style="margin-top:6px">'+(L.length?L.map(function(b){var q=p[b.id],pc=q&&b.pages?Math.min(100,Math.round(q.p/b.pages*100)):0,an=(A[b.id]||[]).length;
  return '<div class="bki">'+(b.cover?'<img src="'+b.cover+'" data-o="'+b.id+'" style="width:42px;height:56px;object-fit:cover;border-radius:6px;border:1px solid var(--line);cursor:pointer">':'')+'<div class="t" data-o="'+b.id+'" style="cursor:pointer"><div>'+(b.pin?'⭐ ':'📕 ')+esc(b.name)+'</div><small>'+(b.cat?'📁 '+esc(b.cat)+' · ':'')+mb(b.size)+(b.pages?' · '+b.pages+' pages':'')+(q?' · page '+q.p:'')+(an?' · 🔖 '+an:'')+'</small><div class="bar"><i style="width:'+pc+'%;background:var(--blue)"></i></div></div><button class="del" data-p="'+b.id+'">'+(b.pin?'★':'☆')+'</button><button class="del" data-n="'+b.id+'">✎</button><button class="del" data-g="'+b.id+'">🏷</button><button class="del" data-x="'+b.id+'">🗑</button></div>'}).join('')
  :'<div class="empty"><div>'+(LST.length?'📁':'📚')+'</div><p>'+(LST.length?'এই folder-এ কোনো বই নেই।':'এখনো কোনো বই নেই।<br>উপরের বাটনে PDF বেছে নাও — একবার add করলে offline-এও পড়তে পারবে।')+'</p></div>')+'</div>'
 +'<div class="pv" id="bkst"></div>'}
function refresh(){metas(function(l){LST=l;if(tab==='bk'){document.getElementById('v').innerHTML=ui();bind();est()}})}
function est(){var e=document.getElementById('bkst');if(e&&navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(function(r){e.textContent='Storage: '+mb(r.usage||0)+' / '+mb(r.quota||0)}).catch(function(){})}
function say(t){msg=t;var e=document.getElementById('bkmsg');if(e)e.textContent=t}
function bind(){var v=document.getElementById('v'),f=document.getElementById('bkf');if(f)f.onchange=function(){addFiles(Array.prototype.slice.call(this.files));this.value=''};
 Array.prototype.forEach.call(v.querySelectorAll('[data-c]'),function(e){e.onclick=function(){CAT=e.getAttribute('data-c');msg='';v.innerHTML=ui();bind();est()}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-o]'),function(e){e.onclick=function(){openBook(e.getAttribute('data-o'))}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-g]'),function(e){e.onclick=function(){var id=e.getAttribute('data-g'),b=LST.filter(function(x){return x.id===id})[0];if(!b)return;
  ask('Folder/category-র নাম (খালি রাখলে folder থাকবে না)'+(cats().length?'\nআছে: '+cats().join(', '):''),b.cat||'',function(c){if(c===null)return;c=c.trim();if(c==='*')c='';setMeta(id,'cat',c,function(){if(CAT&&CAT!=='*'&&c!==CAT&&!LST.some(function(x){return x.id!==id&&x.cat===CAT}))CAT='';refresh()})})}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-x]'),function(e){e.onclick=function(){var id=e.getAttribute('data-x');cfm('এই বই (bookmark/note সহ) মুছবে?',function(){delBook(id,function(){var p=jget(PK),a=jget(AK);delete p[id];delete a[id];jset(PK,p);jset(AK,a);refresh()})},'মুছো')}})}
function addFiles(fs){var i=0,ok=0,cat=CAT&&CAT!=='*'?CAT:'';(function next(){if(i>=fs.length){say(ok?'✔ '+ok+'টি বই যোগ হয়েছে':'⚠ কিছু যোগ হয়নি');refresh();return}
 var f=fs[i++];say('⏳ '+f.name+' সেভ হচ্ছে…');
 f.arrayBuffer().then(function(buf){var m={id:'b'+Date.now()+Math.floor(Math.random()*1e4),name:f.name.replace(/\.pdf$/i,''),size:f.size,added:Date.now(),pages:0,cat:cat};
  putBook(m,buf,function(r){if(r)ok++;next()})}).catch(function(){next()})})()}

/* ---- reader shell ---- */
var ov=document.createElement('div');ov.className='bkr';
ov.innerHTML='<div class="bkt"><button id="bkc">←</button><b id="bkn"></b><button id="bks1">☆</button><button id="bkh">🖍</button><button id="bkq">🔍</button><button id="bkl">📑</button><button id="bkni">🌙</button></div>'
+'<div class="bkw" id="bkw"><div class="bkp"><canvas id="bkv"></canvas><div class="bko" id="bko"></div></div></div><div class="bkm" id="bkms"></div>'
+'<div class="bkb"><button id="bkp">◀</button><input id="bkg" type="number" min="1" inputmode="numeric"><span id="bkto" style="font-size:13px;min-width:34px"></span><button id="bkx">▶</button><button id="bkz-">−</button><button id="bkz+">+</button></div>'
+'<div class="bks" id="bks"><div class="bsh"><button data-s="m">🔖 Marks</button><button data-s="s">🔍 Search</button><button data-s="t">📚</button><button data-s="g">🖼</button><button data-s="o">⚙</button><span style="flex:1"></span><button id="bksx">✕</button></div><div class="bsb" id="bsb"></div></div>';
document.body.appendChild(ov);
var $=function(i){return document.getElementById(i)};
function rm(x){var t=$('bkms');t.innerHTML='<span>'+esc(x)+'</span>';clearTimeout(rm.t);rm.t=setTimeout(function(){t.innerHTML=''},1800)}
function lib(cb){if(window.pdfjsLib)return cb();var s=document.createElement('script');s.src=LIB;s.onload=function(){pdfjsLib.GlobalWorkerOptions.workerSrc=WK;cb()};s.onerror=function(){say('⚠ '+LIB+' ফাইল পাওয়া যায়নি (index.html-এর পাশে আপলোড করো)')};document.head.appendChild(s)}
function openBook(id){var m=LST.filter(function(b){return b.id===id})[0];if(!m)return;say('⏳ বই খুলছে…');
 lib(function(){getBuf(id,function(buf){if(!buf){say('⚠ বই পাওয়া যায়নি');return}
  pdfjsLib.getDocument({data:new Uint8Array(buf),isEvalSupported:false}).promise.then(function(pdf){
   var q=jget(PK)[id]||{};R.pdf=pdf;R.id=id;R.total=pdf.numPages;R.n=Math.min(Math.max(1,q.p||1),R.total);R.z=q.z||1;R.tx=[];R.q='';R.sm=[];R.st++;R.hm=0;
   if(m.pages!==pdf.numPages){m.pages=pdf.numPages;setMeta(id,'pages',pdf.numPages)}
   $('bkn').textContent=m.name;$('bks').classList.remove('on');$('bkh').classList.remove('act');
   var w=$('bkw');w.classList.toggle('night',R.night);w.classList.remove('hm');ov.classList.add('on');R.open=1;
   try{history.pushState({bk:1},'')}catch(e){}
   say('');draw()
  }).catch(function(e){say(e&&e.name==='PasswordException'?'⚠ Password দেওয়া PDF সাপোর্ট করে না':'⚠ PDF খোলা যায়নি')})})})}
function closeR(){if(!R.open)return;R.open=0;R.st++;ov.classList.remove('on');if(R.pdf){try{R.pdf.destroy()}catch(e){}}R.pdf=null;refresh()}
function draw(){if(!R.pdf)return;if(R.busy){R.again=1;return}R.busy=1;var n=R.n;
 $('bkg').value=n;$('bkto').textContent='/ '+R.total;saveProg();upStar();R.sm=[];ann();markPage();
 R.pdf.getPage(n).then(function(pg){var w=$('bkw'),v0=pg.getViewport({scale:1}),sc=(w.clientWidth/v0.width)*R.z,vp=pg.getViewport({scale:sc}),
  dpr=Math.min(window.devicePixelRatio||1,2.5,Math.sqrt(16e6/(vp.width*vp.height))),cv=$('bkv');
  cv.width=Math.floor(vp.width*dpr);cv.height=Math.floor(vp.height*dpr);cv.style.width=vp.width+'px';cv.style.height=vp.height+'px';
  var done=function(){R.busy=0;if(R.again){R.again=0;draw()}};
  pg.render({canvasContext:cv.getContext('2d'),viewport:vp,transform:[dpr,0,0,dpr,0,0],background:'#fff'}).promise.then(done,done)
 }).catch(function(){R.busy=0})}
function go(n){if(!R.pdf)return;n=Math.min(Math.max(1,n|0),R.total);if(n===R.n)return draw();R.n=n;$('bkw').scrollTop=0;draw()}
function zoom(z){R.z=Math.min(4,Math.max(.5,z));draw()}

/* ---- annotations: bookmark / highlight / note ---- */
function ann(){var h='';AL().forEach(function(a){if(a.t==='h'&&a.p===R.n)h+='<div class="hl" data-a="'+a.i+'" style="left:'+a.x*100+'%;top:'+a.y*100+'%;width:'+a.w*100+'%;height:'+a.h*100+'%">'+(a.s?'<i>📝</i>':'')+'</div>'});
 R.sm.forEach(function(m){h+='<div class="sm" style="left:'+m.x*100+'%;top:'+m.y*100+'%;width:'+m.w*100+'%;height:'+m.h*100+'%"></div>'});$('bko').innerHTML=h}
function upStar(){var on=AL().some(function(a){return a.t==='b'&&a.p===R.n});$('bks1').textContent=on?'★':'☆';$('bks1').classList.toggle('act',on)}
function edit(id){var l=AL(),a=l.filter(function(x){return x.i===id})[0];if(!a)return;ask('Note লেখো (খালি রাখলে note মুছবে):',a.s||'',function(v){if(v===null)return;a.s=v.trim();setAL(l);ann();if(R.sh==='m')sheet('m')},{multi:1})}
$('bks1').onclick=function(){var l=AL(),i=-1;l.forEach(function(a,k){if(a.t==='b'&&a.p===R.n)i=k});if(i>=0)l.splice(i,1);else l.push({i:uid(),t:'b',p:R.n,s:''});setAL(l);upStar();rm(i>=0?'বুকমার্ক সরানো হলো':'🔖 বুকমার্ক হলো');if(R.sh==='m')sheet('m')};
$('bkh').onclick=function(){R.hm=!R.hm;$('bkw').classList.toggle('hm',R.hm);this.classList.toggle('act',R.hm);rm(R.hm?'🖍 ON — আঙুল টেনে highlight করো':'🖍 OFF')};
var ob=$('bko'),dr=null,dv=null;
ob.addEventListener('pointerdown',function(e){if(!R.hm)return;e.preventDefault();var r=ob.getBoundingClientRect();dr={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,r:r};dv=document.createElement('div');dv.className='hl';dv.style.pointerEvents='none';ob.appendChild(dv);try{ob.setPointerCapture(e.pointerId)}catch(x){}});
ob.addEventListener('pointermove',function(e){if(!dr)return;var x=Math.min(1,Math.max(0,(e.clientX-dr.r.left)/dr.r.width)),y=Math.min(1,Math.max(0,(e.clientY-dr.r.top)/dr.r.height));dr.cx=x;dr.cy=y;
 dv.style.left=Math.min(dr.x,x)*100+'%';dv.style.top=Math.min(dr.y,y)*100+'%';dv.style.width=Math.abs(x-dr.x)*100+'%';dv.style.height=Math.abs(y-dr.y)*100+'%'});
function endDraw(){if(!dr)return;var d=dr;dr=null;if(dv){dv.remove();dv=null}if(d.cx===undefined)return;var w=Math.abs(d.cx-d.x),h=Math.abs(d.cy-d.y);
 if(w>.015&&h>.004){var l=AL();l.push({i:uid(),t:'h',p:R.n,x:Math.min(d.x,d.cx),y:Math.min(d.y,d.cy),w:w,h:h,s:'',c:R.hc});setAL(l);rm('✔ Highlight হলো')}ann();if(R.sh==='m')sheet('m')}
ob.addEventListener('pointerup',endDraw);ob.addEventListener('pointercancel',endDraw);
ob.addEventListener('click',function(e){var t=e.target.closest('.hl');if(t&&!R.hm&&t.getAttribute('data-a'))edit(t.getAttribute('data-a'))});

/* ---- search ---- */
function ptxt(n,cb){if(R.tx[n]!==undefined)return cb(R.tx[n]);var pdf=R.pdf;if(!pdf)return cb('');pdf.getPage(n).then(function(pg){return pg.getTextContent()}).then(function(tc){var s='';tc.items.forEach(function(i){s+=i.str+(i.hasEOL?' ':'')});if(R.pdf===pdf)R.tx[n]=s;cb(s)}).catch(function(){cb('')})}
function markPage(){if(!R.q||!R.pdf)return;var n=R.n,q=R.q;R.pdf.getPage(n).then(function(pg){return pg.getTextContent().then(function(tc){if(n!==R.n||q!==R.q||pg.rotate)return;
 var v=pg.view,x0=v[0],W=v[2]-v[0],H=v[3]-v[1],m=[];
 tc.items.forEach(function(it){var s=it.str.toLowerCase(),i=s.indexOf(q);if(i<0||!it.width||m.length>40)return;var t=it.transform,hh=it.height||Math.abs(t[3]);
  m.push({x:(t[4]-x0+it.width*i/s.length)/W,y:(v[3]-(t[5]+hh*1.05))/H,w:Math.min(1,q.length/s.length)*it.width/W,h:hh*1.25/H})});
 R.sm=m;ann()})}).catch(function(){})}
function runSearch(q){q=q.trim().toLowerCase();R.st++;var tok=R.st;R.q=q;R.sm=[];ann();var bsr=$('bsr'),bsp=$('bsp');if(!bsr)return;bsr.innerHTML='';if(!q){bsp.textContent='';return}
 markPage();var n=0,out=[],empty=0;
 function paint(){bsp.textContent=(n<R.total?'🔎 '+n+' / '+R.total+' page… ':'')+out.length+'টি ফল';bsr.innerHTML=out.map(function(o){return'<div class="bki" data-g="'+o.p+'"><div class="t"><div>Page '+o.p+'</div><small>'+esc(o.s)+'</small></div></div>'}).join('')}
 (function step(){if(tok!==R.st||!R.pdf)return;if(n>=R.total||out.length>=300){paint();if(!out.length)bsp.textContent=empty===R.total?'⚠ এই PDF-এ selectable text নেই (scan করা বই) — search কাজ করবে না':'কিছু পাওয়া যায়নি';return}
  n++;ptxt(n,function(t){if(!t.trim())empty++;var lo=t.toLowerCase(),i=0,c=0;while((i=lo.indexOf(q,i))>=0&&c<5){out.push({p:n,s:t.slice(Math.max(0,i-30),i+q.length+50).replace(/\s+/g,' ')});c++;i+=q.length}
   if(n%10===0)paint();setTimeout(step,0)})})()}

/* ---- sheet (marks + search) ---- */
function sheet(s){R.sh=s;$('bks').classList.add('on');Array.prototype.forEach.call($('bks').querySelectorAll('[data-s]'),function(b){b.classList.toggle('on',b.getAttribute('data-s')===s)});var b=$('bsb');
 if(s==='m'){var l=AL().slice().sort(function(a,b){return a.p-b.p||(a.y||0)-(b.y||0)});
  b.innerHTML='<div style="display:flex;gap:8px;margin:8px 0"><button data-k="pn">＋ Page '+R.n+' note</button><button data-k="cp">📋 Copy</button></div>'
  +(l.length?l.map(function(a){return'<div class="bki" data-g="'+a.p+'"><div class="t"><div>'+(a.t==='h'?'🖍':a.t==='n'?'📝':'🔖')+' Page '+a.p+'</div><small>'+esc(a.s||(a.t==='h'?'highlight':a.t==='b'?'bookmark':''))+'</small></div><button data-e="'+a.i+'">✏</button><button data-d="'+a.i+'">🗑</button></div>'}).join(''):'<div class="pv">এখনো কিছু নেই।<br>☆ চাপলে বুকমার্ক, 🖍 দিয়ে highlight, আর ＋ দিয়ে note যোগ করো।</div>')}
 else{b.innerHTML='<div style="display:flex;gap:8px;margin:8px 0"><input id="bsq" placeholder="বইয়ের ভেতরে খোঁজো…" value="'+esc(R.q)+'"><button id="bsg">Go</button></div><div class="pv" id="bsp" style="margin:0 0 6px"></div><div id="bsr"></div>';
  $('bsq').onkeydown=function(e){if(e.key==='Enter')runSearch(this.value)};$('bsg').onclick=function(){runSearch($('bsq').value)};if(R.q)runSearch(R.q);else setTimeout(function(){$('bsq').focus()},50)}}
$('bsb').addEventListener('click',function(e){var t=e.target.closest('button');
 if(t){var d=t.getAttribute('data-d'),ed=t.getAttribute('data-e'),k=t.getAttribute('data-k');
  if(d){setAL(AL().filter(function(a){return a.i!==d}));ann();upStar();sheet('m')}
  else if(ed)edit(ed);
  else if(k==='pn'){ask('Page '+R.n+' note:','',function(v){if(v&&v.trim()){var l=AL();l.push({i:uid(),t:'n',p:R.n,s:v.trim()});setAL(l);sheet('m')}},{multi:1})}
  else if(k==='cp'){var tx=AL().sort(function(a,b){return a.p-b.p}).map(function(a){return'Page '+a.p+' ['+(a.t==='h'?'highlight':a.t==='n'?'note':'bookmark')+']'+(a.s?': '+a.s:'')}).join('\n');
   try{navigator.clipboard.writeText(tx);rm('✔ Copied')}catch(x){ask('Copy করো:',tx,function(){},{multi:1})}}
  return}
 var r=e.target.closest('[data-g]');if(r){$('bks').classList.remove('on');R.sh='';go(parseInt(r.getAttribute('data-g')))}});
$('bkl').onclick=function(){sheet('m')};$('bkq').onclick=function(){sheet('s')};$('bksx').onclick=function(){$('bks').classList.remove('on');R.sh=''};
Array.prototype.forEach.call($('bks').querySelectorAll('[data-s]'),function(b){b.onclick=function(){sheet(b.getAttribute('data-s'))}});

/* ---- controls ---- */
$('bkc').onclick=function(){try{history.back()}catch(e){closeR()}};
window.addEventListener('popstate',function(){if(R.open)closeR()});
$('bkp').onclick=function(){go(R.n-1)};$('bkx').onclick=function(){go(R.n+1)};
$('bkz-').onclick=function(){zoom(R.z/1.25)};$('bkz+').onclick=function(){zoom(R.z*1.25)};
$('bkg').onchange=function(){go(parseInt(this.value)||R.n)};
$('bkni').onclick=function(){R.night=!R.night;try{localStorage.setItem(NK,R.night?'1':'0')}catch(e){}$('bkw').classList.toggle('night',R.night)};
document.addEventListener('keydown',function(e){if(!R.open||e.target.tagName==='INPUT')return;if(e.key==='ArrowRight'||e.key==='PageDown')go(R.n+1);else if(e.key==='ArrowLeft'||e.key==='PageUp')go(R.n-1)});
var tx=0,ty=0,lt=0,w=$('bkw');
w.addEventListener('touchstart',function(e){if(e.touches.length===1){tx=e.touches[0].clientX;ty=e.touches[0].clientY}},{passive:true});
w.addEventListener('touchend',function(e){if(R.hm||e.target.closest('.hl'))return;var t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty,now=Date.now();
 if(R.z<=1.05&&Math.abs(dx)>70&&Math.abs(dy)<60){go(R.n+(dx<0?1:-1));lt=0;return}
 if(Math.abs(dx)<10&&Math.abs(dy)<10){if(now-lt<300){zoom(R.z>1.05?1:2);lt=0}else lt=now}},{passive:true});
window.addEventListener('resize',function(){if(R.open)draw()});

/* ---- hook into app render / nav ---- */
var _r=render;render=function(){_r();var nav=document.getElementById('nav'),b=document.createElement('button');b.setAttribute('data-t','bk');b.innerHTML='<span>📖</span>Books';
 if(tab==='bk'){Array.prototype.forEach.call(nav.children,function(x){x.className=''});b.className='on';document.getElementById('v').innerHTML=ui();nav.appendChild(b);bind();refresh();return}
 nav.appendChild(b)};
/* ---- v2 add-ons: TOC, thumbnails, colors, sepia, TTS, wake-lock, timer, covers, sort, pin, rename ---- */
var SK='ep_bks',BT='ep_bkt',HC=[['rgba(250,204,21,.4)','⭐'],['rgba(34,197,94,.4)','✅'],['rgba(239,68,68,.4)','❓'],['rgba(59,130,246,.4)','💡']],tts=0,wl=null,cvb=0;
var st2=document.createElement('style');st2.textContent='.bsh{flex-wrap:wrap}.bkw.sepia canvas{filter:sepia(.55) brightness(.95)}';document.head.appendChild(st2);
function thm(){var w=$('bkw');w.classList.toggle('night',R.th===1);w.classList.toggle('sepia',R.th===2)}
$('bkni').onclick=function(){R.th=(R.th+1)%3;try{localStorage.setItem(NK,R.th)}catch(e){}thm();rm(['☀ Normal','🌙 Night','📜 Sepia'][R.th])};
var _d=draw;draw=function(){thm();if(!R.t0)R.t0=Date.now();if(!wl&&navigator.wakeLock){wl=1;navigator.wakeLock.request('screen').then(function(l){wl=l}).catch(function(){wl=null})}_d()};
var _c=closeR;closeR=function(){if(R.open){tts=0;if(window.speechSynthesis)speechSynthesis.cancel();try{if(wl&&wl.release)wl.release()}catch(e){}wl=null;var m=Math.round((Date.now()-R.t0)/6e4);if(m>0&&R.id){var t=jget(BT);t[R.id]=(t[R.id]||0)+m;jset(BT,t);try{addm(m)}catch(e){}}R.t0=0}_c()};
var _an=ann;ann=function(){_an();var m={};AL().forEach(function(a){m[a.i]=a.c});Array.prototype.forEach.call($('bko').querySelectorAll('.hl[data-a]'),function(e){var c=m[e.getAttribute('data-a')];if(c)e.style.background=c})};
var _s=sheet;sheet=function(s){var b=$('bsb');b.onclick=null;if('tgo'.indexOf(s)<0)return _s(s);R.sh=s;$('bks').classList.add('on');Array.prototype.forEach.call($('bks').querySelectorAll('[data-s]'),function(x){x.classList.toggle('on',x.getAttribute('data-s')===s)});if(s==='t')toc(b);else if(s==='g')thumbs(b);else more(b)};
function pgOf(d){var pdf=R.pdf;return(typeof d==='string'?pdf.getDestination(d):Promise.resolve(d)).then(function(a){if(!a)return 0;return typeof a[0]==='object'?pdf.getPageIndex(a[0]):+a[0]}).then(function(i){return i+1})}
function toc(b){b.innerHTML='<div class="pv">⏳…</div>';R.pdf.getOutline().then(function(o){if(!o||!o.length){b.innerHTML='<div class="pv">এই PDF-এ chapter list (TOC) নেই।</div>';return}var fl=[];(function w(a,d){a.forEach(function(i){fl.push([i,d]);if(i.items)w(i.items,d+1)})})(o,0);
 b.innerHTML=fl.map(function(x,k){return'<div class="bki" data-i="'+k+'" style="padding-left:'+x[1]*16+'px;cursor:pointer"><div class="t"><div>'+esc(x[0].title||'—')+'</div></div></div>'}).join('');
 b.onclick=function(e){var r=e.target.closest('[data-i]');if(!r)return;pgOf(fl[+r.getAttribute('data-i')][0].dest).then(function(p){$('bks').classList.remove('on');R.sh='';go(p)}).catch(function(){rm('⚠ Page পাওয়া যায়নি')})}}).catch(function(){b.innerHTML='<div class="pv">TOC পড়া যায়নি।</div>'})}
function thumbs(b){var pdf=R.pdf,h='';for(var i=1;i<=R.total;i++)h+='<div data-g="'+i+'" data-th="'+i+'" style="width:30%;aspect-ratio:3/4;background:#e5e7eb;border-radius:6px;position:relative;overflow:hidden;cursor:pointer"><small style="position:absolute;bottom:2px;right:4px;background:#0009;color:#fff;padding:0 5px;border-radius:6px;z-index:1">'+i+'</small></div>';
 b.innerHTML='<div style="display:flex;flex-wrap:wrap;gap:3%;row-gap:8px;margin-top:8px">'+h+'</div>';
 var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;io.unobserve(en.target);var el=en.target;pdf.getPage(+el.getAttribute('data-th')).then(function(pg){var v0=pg.getViewport({scale:1}),vp=pg.getViewport({scale:140/v0.width}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;c.style.cssText='width:100%;height:100%;object-fit:cover';return pg.render({canvasContext:c.getContext('2d'),viewport:vp,background:'#fff'}).promise.then(function(){el.insertBefore(c,el.firstChild)})}).catch(function(){})})},{root:b});
 Array.prototype.forEach.call(b.querySelectorAll('[data-th]'),function(e){io.observe(e)})}
function speak(){var ss=window.speechSynthesis;if(!ss){rm('⚠ এই browser-এ read-aloud নেই');tts=0;return}ss.cancel();var n=R.n,tk=speak.k=(speak.k||0)+1;
 ptxt(n,function(t){if(!tts||tk!==speak.k)return;if(!t.trim()){if(n<R.total){go(n+1);speak()}else tts=0;return}var u=new SpeechSynthesisUtterance(t);u.lang=/[\u0980-\u09FF]/.test(t)?'bn-BD':'en-US';u.onend=function(){if(tts&&tk===speak.k&&n<R.total){go(n+1);speak()}else if(tk===speak.k)tts=0};ss.speak(u)})}
function more(b){var n=$('bkn').textContent,t=jget(BT)[R.id]||0;
 b.innerHTML='<div class="pv" style="margin:8px 0">🖍 Highlight color</div><div style="display:flex;gap:8px">'+HC.map(function(c){return'<button data-hc="'+c[0]+'" class="'+(R.hc===c[0]?'on':'')+'" style="background:'+c[0].replace('.4','.8')+'">'+c[1]+'</button>'}).join('')+'</div><div class="pv">⭐ গুরুত্বপূর্ণ · ✅ মুখস্থ · ❓ doubt · 💡 idea</div>'
 +'<div style="display:grid;gap:8px;margin-top:10px"><button data-k2="mi">📓 Page '+R.n+' → Mistake notebook</button><button data-k2="tt">'+(tts?'⏹ Read aloud বন্ধ':'🔊 Read aloud (এই page থেকে)')+'</button><button data-k2="ex">⬇ Notes/highlights export (.txt)</button></div><div class="pv">⏱ এই বইয়ে মোট '+t+' মিনিট পড়েছ (Study log-এও যোগ হয়)</div>';
 b.onclick=function(e){var x=e.target.closest('button');if(!x)return;var hc=x.getAttribute('data-hc'),k=x.getAttribute('data-k2');
  if(hc){R.hc=hc;try{localStorage.setItem('ep_bkc',hc)}catch(z){}more(b)}
  else if(k==='mi'){ask('ভুল/প্রশ্নের বিবরণ:','Page '+R.n,function(q){if(q===null)return;ask('সঠিক উত্তর / কেন ভুল (optional):','',function(a){a=a||'';CFG.wq.push([td0(),n,q,a,'Page '+R.n,0]);saveCfg();rm('✔ Mistake notebook-এ save হলো')},{multi:1})},{multi:1})}
  else if(k==='tt'){tts=!tts;if(tts)speak();else if(window.speechSynthesis)speechSynthesis.cancel();more(b)}
  else if(k==='ex'){var l=AL().sort(function(a,b){return a.p-b.p}),tx=n+'\n\n'+l.map(function(a){return'Page '+a.p+' ['+(a.t==='h'?'highlight':a.t==='n'?'note':'bookmark')+']'+(a.s?': '+a.s:'')}).join('\n'),A=document.createElement('a');A.href=URL.createObjectURL(new Blob(['\ufeff'+tx],{type:'text/plain'}));A.download=n+'-notes.txt';A.click()}}}
function srt(a,b){var S=localStorage.getItem(SK)||'r',p=jget(PK),d=(b.pin?1:0)-(a.pin?1:0);if(d)return d;if(S==='n')return a.name.localeCompare(b.name);if(S==='p'){var f=function(x){var q=p[x.id];return q&&x.pages?q.p/x.pages:0};return f(b)-f(a)}return b.added-a.added}
var _b=bind;bind=function(){_b();var v=$('v'),s=$('bkso'),g=function(id){return LST.filter(function(x){return x.id===id})[0]};
 if(s){s.value=localStorage.getItem(SK)||'r';s.onchange=function(){try{localStorage.setItem(SK,this.value)}catch(e){}v.innerHTML=ui();bind();est()}}
 Array.prototype.forEach.call(v.querySelectorAll('[data-p]'),function(e){e.onclick=function(){var id=e.getAttribute('data-p'),b=g(id);if(b)setMeta(id,'pin',!b.pin,refresh)}});
 Array.prototype.forEach.call(v.querySelectorAll('[data-n]'),function(e){e.onclick=function(){var id=e.getAttribute('data-n'),b=g(id);if(!b)return;ask('নতুন নাম:',b.name,function(n){if(n&&n.trim())setMeta(id,'name',n.trim(),refresh)})}})};
function cov(){if(cvb||tab!=='bk')return;var b=LST.filter(function(x){return x.cover===undefined})[0];if(!b)return;cvb=1;var fin=function(u){cvb=0;setMeta(b.id,'cover',u||'',function(){refresh()})};
 lib(function(){getBuf(b.id,function(buf){if(!buf)return fin('');pdfjsLib.getDocument({data:new Uint8Array(buf),isEvalSupported:false}).promise.then(function(p){return p.getPage(1).then(function(pg){var v0=pg.getViewport({scale:1}),vp=pg.getViewport({scale:120/v0.width}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;return pg.render({canvasContext:c.getContext('2d'),viewport:vp,background:'#fff'}).promise.then(function(){var u=c.toDataURL('image/jpeg',.6);p.destroy();fin(u)})})}).catch(function(){fin('')})})})}
var _rf=refresh;refresh=function(){_rf();setTimeout(cov,400)};

/* ---- v3 add-ons: brightness, daily goal, flashcards, dictionary ---- */
var FK='ep_bkf',DK='ep_bkd';R.br=+localStorage.getItem('ep_bkbr')||100;
var _t=thm;thm=function(){_t();$('bkw').style.filter='brightness('+(R.br/100)+')'};
function dcount(){var D=jget(DK);return D.d===td0()?D.s.length:0}
var _d2=draw;draw=function(){if(R.pdf){var D=jget(DK),k=R.id+':'+R.n,g=+localStorage.getItem('ep_bkg')||0;if(D.d!==td0())D={d:td0(),s:[]};if(D.s.indexOf(k)<0){D.s.push(k);jset(DK,D);if(g&&D.s.length===g)rm('🎯 আজকের page goal পূর্ণ!')}}_d2()};
function fcr(b,i){var C=jget(FK)[R.id]||[];if(!C.length){more(b);return}i=(i+C.length)%C.length;var c=C[i];
 b.innerHTML='<div class="pv">'+(i+1)+' / '+C.length+' · Page '+(c.p||'')+'</div><div class="card" style="text-align:center;font-size:18px;font-weight:700;margin:10px 0;white-space:pre-wrap">'+esc(c.q)+'</div><div id="fca" class="card" style="text-align:center;display:none;white-space:pre-wrap">'+esc(c.a)+'</div><div style="display:flex;gap:8px;margin-top:8px"><button data-f="sh">👁 Answer</button><button data-f="nx">Next ▶</button><button data-f="dl">🗑</button><button data-f="bk">⬅</button></div>';
 b.onclick=function(e){var x=e.target.closest('button');if(!x)return;var f=x.getAttribute('data-f');if(f==='sh')$('fca').style.display='block';else if(f==='nx')fcr(b,i+1);else if(f==='bk')more(b);else if(f==='dl'){var A=jget(FK);A[R.id].splice(i,1);jset(FK,A);fcr(b,i)}}}
var _m=more;more=function(b){_m(b);var old=b.onclick,C=(jget(FK)[R.id]||[]).length,g=+localStorage.getItem('ep_bkg')||0;
 b.innerHTML+='<hr style="border:0;border-top:1px solid var(--line);margin:12px 0"><div class="pv">☀ Brightness</div><input id="bkbr" type="range" min="40" max="100" value="'+R.br+'" style="width:100%"><div class="pv">📅 আজ '+dcount()+' page পড়েছ'+(g?' / goal '+g:'')+'</div><div style="display:grid;gap:8px"><button data-k3="gl">🎯 Daily page goal set করো</button><button data-k3="fa">＋ Flashcard (Page '+R.n+')</button><button data-k3="fr">🗂 Flashcard review ('+C+')</button></div><div style="display:flex;gap:8px;margin-top:10px"><input id="bkdw" placeholder="English word → meaning"><button data-k3="dc">🔎</button></div><div class="pv" id="bkdm"></div>';
 $('bkbr').oninput=function(){R.br=+this.value;try{localStorage.setItem('ep_bkbr',R.br)}catch(e){}thm()};
 b.onclick=function(e){var x=e.target.closest('button'),k=x&&x.getAttribute('data-k3');if(!k)return old&&old.call(this,e);
  if(k==='gl'){ask('প্রতিদিন কত page পড়বে?',g||20,function(v){if(v!==null){try{localStorage.setItem('ep_bkg',Math.max(0,parseInt(v)||0))}catch(z){}more(b)}},{num:1})}
  else if(k==='fa'){ask('প্রশ্ন / front:','',function(q){if(!q||!q.trim())return;ask('উত্তর / back:','',function(a){a=a||'';var A=jget(FK);(A[R.id]=A[R.id]||[]).push({q:q.trim(),a:a.trim(),p:R.n});jset(FK,A);more(b)},{multi:1})},{multi:1})}
  else if(k==='fr')fcr(b,0);
  else if(k==='dc'){var w=$('bkdw').value.trim().toLowerCase(),o=$('bkdm');if(!w)return;o.textContent='⏳…';fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(w)).then(function(r){return r.json()}).then(function(j){if(!Array.isArray(j)){o.textContent='কিছু পাওয়া যায়নি';return}o.innerHTML=j[0].meanings.slice(0,3).map(function(m){return'<b>'+esc(m.partOfSpeech)+'</b>: '+esc(m.definitions[0].definition)}).join('<br>')}).catch(function(){o.textContent='⚠ Internet লাগবে'})}}};

render();
})();
