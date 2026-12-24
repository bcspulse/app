/* ===== ExamPulse add-on: Audio Books (library, resume, speed, sleep timer, bookmarks, lock-screen controls, offline) ===== */
(function(){
var BN_=function(){return CFG.lang==='bn'};function T(en,bn){return BN_()?bn:en}
var PK='ep_aup',BK='ep_aub',LK='ep_aul';
function jget(k){try{return JSON.parse(localStorage.getItem(k)||'{}')}catch(e){return{}}}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function uid(){return Date.now().toString(36)+Math.floor(Math.random()*1e5).toString(36)}
function mb(n){return(n/1048576).toFixed(n>1e7?0:1)+' MB'}
function hms(s){s=Math.max(0,Math.floor(s||0));var h=Math.floor(s/3600),m=Math.floor(s%3600/60),c=s%60;return(h?h+':'+('0'+m).slice(-2):m)+':'+('0'+c).slice(-2)}
/* ---- storage (IndexedDB: metas + audio blobs) ---- */
function adb(cb){try{var q=indexedDB.open('epaudio',1);q.onupgradeneeded=function(){var d=q.result;d.createObjectStore('m',{keyPath:'id'});d.createObjectStore('d')};q.onsuccess=function(){cb(q.result)};q.onerror=function(){cb(null)}}catch(e){cb(null)}}
function aMetas(cb){adb(function(d){if(!d)return cb([]);var r=d.transaction('m').objectStore('m').getAll();r.onsuccess=function(){cb(r.result||[])};r.onerror=function(){cb([])}})}
function aPut(m,blob,cb){adb(function(d){if(!d)return cb(0);var t=d.transaction(['m','d'],'readwrite');t.objectStore('m').put(m);t.objectStore('d').put(blob,m.id);t.oncomplete=function(){cb(1)};t.onerror=t.onabort=function(){cb(0)}})}
function aGet(id,cb){adb(function(d){if(!d)return cb(null);var r=d.transaction('d').objectStore('d').get(id);r.onsuccess=function(){cb(r.result||null)};r.onerror=function(){cb(null)}})}
function aDel(id,cb){adb(function(d){if(!d)return cb();var t=d.transaction(['m','d'],'readwrite');t.objectStore('m').delete(id);t.objectStore('d').delete(id);t.oncomplete=cb;t.onerror=t.onabort=cb})}
function aRen(id,name,cb){adb(function(d){if(!d)return cb();var t=d.transaction('m','readwrite'),o=t.objectStore('m'),r=o.get(id);r.onsuccess=function(){if(r.result){r.result.name=name;o.put(r.result)}};t.oncomplete=cb})}
/* ---- state ---- */
var LST=[],cur=null,au=new Audio(),url='',msg='',rates=[0.75,1,1.25,1.5,1.75,2],sl={m:0,end:0},lastSave=0,box=null,pl=null;
au.preload='metadata';
function sortL(){LST.sort(function(a,b){return a.name.localeCompare(b.name,undefined,{numeric:true,sensitivity:'base'})})}
function pos(id){return(jget(PK)[id]||{}).t||0}
function savePos(){if(!cur)return;var p=jget(PK);p[cur.id]={t:au.currentTime||0,r:au.playbackRate};jset(PK,p);jset(LK,{id:cur.id})}
/* ---- library UI (shown under the Books tab) ---- */
function listUI(){var P=jget(PK);
 return'<h2>🎧 '+T('Audio Books','অডিও বুক')+'</h2><div class="card"><label class="btn" style="margin:0;text-align:center;display:block">➕ '+T('Add audio files','অডিও ফাইল যোগ করো')+'<input id="k5af" type="file" accept="audio/*,.mp3,.m4a,.aac,.ogg,.opus,.wav,.flac" multiple style="display:none"></label><div class="pv" id="k5am">'+esc(msg)+'</div></div>'+
 '<div class="card" style="margin-top:12px">'+(LST.length?LST.map(function(b){var t=P[b.id]?P[b.id].t:0;if(b.dur&&t>=b.dur-3)t=0;var pc=b.dur?Math.min(100,Math.round(t/b.dur*100)):0,on=cur&&cur.id===b.id;
  return'<div class="bki"><div class="t" data-ap="'+b.id+'" style="cursor:pointer"><div>'+(on&&!au.paused?'🔊 ':'🎧 ')+esc(b.name)+'</div><small>'+mb(b.size)+(b.dur?' · '+hms(b.dur):'')+(t>5?' · '+T('resume ','চালু থেকে ')+hms(t)+' ('+pc+'%)':'')+'</small>'+(t>5?'<div class="bar"><i style="width:'+pc+'%;background:var(--blue)"></i></div>':'')+'</div><button class="del" data-ar="'+b.id+'" style="color:var(--mut)" aria-label="rename">✎</button><button class="del" data-ad="'+b.id+'" aria-label="delete">🗑</button></div>'}).join('')
  :'<div class="empty"><div>🎧</div><p>'+T('No audio yet. Add mp3/m4a files — once added they play offline, and resume where you stopped.','এখনো কোনো অডিও নেই। mp3/m4a ফাইল যোগ করো — একবার যোগ করলে অফলাইনেও চলবে এবং যেখানে থামিয়েছ সেখান থেকে শুরু হবে।')+'</p></div>')+'</div><div class="pv" id="k5ast"></div>'}
function est(){var e=document.getElementById('k5ast');if(e&&navigator.storage&&navigator.storage.estimate)navigator.storage.estimate().then(function(r){e.textContent='Storage: '+mb(r.usage||0)+' / '+mb(r.quota||0)}).catch(function(){})}
function ensureBox(){if(box&&box.isConnected)return box;var v=document.getElementById('v');if(!v)return null;box=document.createElement('div');box.id='k5au';box.style.cssText='padding:0 14px 12px';v.parentNode.insertBefore(box,v.nextSibling);
 box.addEventListener('click',function(e){var b=e.target.closest('[data-ap],[data-ar],[data-ad]');if(!b)return;
  if(b.hasAttribute('data-ap'))play(b.getAttribute('data-ap'));
  else if(b.hasAttribute('data-ar')){var id=b.getAttribute('data-ar'),it=LST.filter(function(x){return x.id===id})[0];if(it)ask(T('Rename','নাম বদলাও'),it.name,function(n){if(n&&n.trim()){aRen(id,n.trim(),function(){it.name=n.trim();if(cur&&cur.id===id)cur.name=n.trim();paint();plUpd()})}})}
  else{var id2=b.getAttribute('data-ad'),it2=LST.filter(function(x){return x.id===id2})[0];if(it2)cfm(T('Delete this audio?','এই অডিও মুছবে?'),function(){if(cur&&cur.id===id2)closeP();aDel(id2,function(){var p=jget(PK);delete p[id2];jset(PK,p);var a=jget(BK);delete a[id2];jset(BK,a);reload()})},T('Delete','মুছো'))}});
 box.addEventListener('change',function(e){if(e.target.id==='k5af'){addFiles(Array.prototype.slice.call(e.target.files));e.target.value=''}});return box}
function paint(){var b=ensureBox();if(!b)return;b.style.display=(tab==='bk')?'block':'none';b.style.paddingBottom=cur?'270px':'12px';if(tab==='bk'){b.innerHTML=listUI();est()}}
function reload(){aMetas(function(l){LST=l;sortL();paint()})}
function say(t){msg=t;var e=document.getElementById('k5am');if(e)e.textContent=t}
function addFiles(fs){fs=fs.filter(function(f){return/^audio\//.test(f.type)||/\.(mp3|m4a|aac|ogg|opus|wav|flac|wma)$/i.test(f.name)});if(!fs.length){say(T('Please choose audio files','অডিও ফাইল বেছে নাও'));return}
 var i=0,ok=0;(function next(){if(i>=fs.length){say(T('Added ','যোগ হয়েছে ')+ok+T(' of ',' / ')+fs.length);reload();return}var f=fs[i++];say(T('Adding ','যোগ হচ্ছে ')+i+'/'+fs.length+': '+f.name);
  var u=URL.createObjectURL(f),a=new Audio(),done=0,fin=function(d){if(done)return;done=1;URL.revokeObjectURL(u);a.src='';
   var m={id:uid(),name:f.name.replace(/\.[^.]+$/,''),size:f.size,type:f.type||'audio/mpeg',added:Date.now(),dur:isFinite(d)?d:0};
   aPut(m,f,function(s){if(s)ok++;else say(T('Could not save (storage full?)','সেভ হয়নি (জায়গা শেষ?)'));setTimeout(next,0)})};
  a.preload='metadata';a.onloadedmetadata=function(){fin(a.duration)};a.onerror=function(){fin(0)};setTimeout(function(){fin(0)},5000);a.src=u})()}
/* ---- player ---- */
function css(){var s=document.createElement('style');s.textContent='#k5pl{position:fixed;left:10px;right:10px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:60;background:linear-gradient(135deg,#1e3a8a,#4338ca);color:#fff;border-radius:20px;padding:10px 12px 8px;box-shadow:0 10px 28px rgba(0,0,0,.38);display:none}#k5pl.on{display:block}'+
 '#k5pl .r1{display:flex;align-items:center;gap:8px}#k5pl .tt{flex:1;min-width:0;font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#k5pl button{background:rgba(255,255,255,.16);border:0;color:#fff;border-radius:12px;min-width:40px;height:38px;font:700 14px inherit;font-family:inherit;padding:0 8px}'+
 '#k5pl .pp{background:#fff;color:#1e3a8a;min-width:50px;height:44px;border-radius:50%;font-size:20px}#k5pl input[type=range]{width:100%;padding:0;height:26px;margin:4px 0 0;background:none;border:0;accent-color:#facc15}#k5pl .tm{display:flex;justify-content:space-between;font-size:11px;opacity:.85}'+
 '#k5pl .r2{display:flex;gap:6px;justify-content:space-between;margin-top:6px}#k5pl .bm{max-height:120px;overflow:auto;margin-top:6px;font-size:12px}#k5pl .bm div{display:flex;justify-content:space-between;gap:8px;padding:5px 2px;border-top:1px solid rgba(255,255,255,.15)}';document.head.appendChild(s)}
css();
function ensureP(){if(pl&&pl.isConnected)return pl;pl=document.createElement('div');pl.id='k5pl';pl.innerHTML='<div class="r1"><div class="tt" id="k5t"></div><button id="k5bm" aria-label="bookmark">🔖</button><button id="k5x" aria-label="close">✕</button></div>'+
 '<input type="range" id="k5s" min="0" max="1000" value="0" aria-label="seek"><div class="tm"><span id="k5c">0:00</span><span id="k5d">0:00</span></div>'+
 '<div class="r2"><button id="k5pv" aria-label="previous">⏮</button><button id="k5b15">−15</button><button class="pp" id="k5pp" aria-label="play">▶</button><button id="k5f30">+30</button><button id="k5nx" aria-label="next">⏭</button></div>'+
 '<div class="r2"><button id="k5sp">1×</button><button id="k5sl">💤 Off</button><button id="k5bl">🔖 0</button></div><div class="bm" id="k5bmv" style="display:none"></div>';document.body.appendChild(pl);
 var g=function(i){return document.getElementById(i)};
 g('k5pp').onclick=function(){au.paused?au.play().catch(function(){}):au.pause()};
 g('k5b15').onclick=function(){au.currentTime=Math.max(0,au.currentTime-15)};g('k5f30').onclick=function(){au.currentTime=Math.min(au.duration||1e9,au.currentTime+30)};
 g('k5pv').onclick=function(){step(-1)};g('k5nx').onclick=function(){step(1)};g('k5x').onclick=closeP;
 g('k5s').oninput=function(){if(au.duration)au.currentTime=au.duration*this.value/1000};
 g('k5sp').onclick=function(){var i=(rates.indexOf(au.playbackRate)+1)%rates.length;au.playbackRate=rates[i];plUpd()};
 g('k5sl').onclick=function(){var o=[0,15,30,45,60],i=(o.indexOf(sl.m)+1)%o.length;sl.m=o[i];sl.end=sl.m?Date.now()+sl.m*6e4:0;plUpd()};
 g('k5bm').onclick=function(){if(!cur)return;var a=jget(BK),l=a[cur.id]=a[cur.id]||[];l.push({t:Math.floor(au.currentTime)});l.sort(function(x,y){return x.t-y.t});jset(BK,a);plUpd();cele('🔖',hms(au.currentTime))};
 g('k5bl').onclick=function(){var v=g('k5bmv');v.style.display=v.style.display==='none'?'block':'none';plUpd()};
 g('k5bmv').onclick=function(e){var j=e.target.closest('[data-j]'),d=e.target.closest('[data-x]');if(j){au.currentTime=+j.getAttribute('data-j')}else if(d&&cur){var a=jget(BK),l=a[cur.id]||[];l.splice(+d.getAttribute('data-x'),1);a[cur.id]=l;jset(BK,a);plUpd()}};
 return pl}
function plUpd(){if(!pl)return;var g=function(i){return document.getElementById(i)};if(!cur)return;g('k5t').textContent=cur.name;g('k5pp').textContent=au.paused?'▶':'⏸';g('k5sp').textContent=(+au.playbackRate.toFixed(2))+'×';g('k5sl').textContent='💤 '+(sl.m?sl.m+'m':'Off');
 var l=jget(BK)[cur.id]||[];g('k5bl').textContent='🔖 '+l.length;var v=g('k5bmv');if(v.style.display!=='none')v.innerHTML=l.length?l.map(function(b,i){return'<div><span data-j="'+b.t+'" style="cursor:pointer;flex:1">▶ '+hms(b.t)+'</span><span data-x="'+i+'" style="cursor:pointer">🗑</span></div>'}).join(''):'<div>'+T('No bookmarks yet — tap 🔖 while listening','বুকমার্ক নেই — শুনতে শুনতে 🔖 চাপো')+'</div>'}
function tick(){if(!pl||!cur)return;var g=function(i){return document.getElementById(i)},d=au.duration||cur.dur||0;g('k5c').textContent=hms(au.currentTime);g('k5d').textContent=hms(d);if(d&&document.activeElement!==g('k5s'))g('k5s').value=Math.round(au.currentTime/d*1000);
 if(sl.end&&Date.now()>=sl.end){sl.m=0;sl.end=0;au.pause();plUpd()}
 if(Date.now()-lastSave>4000){lastSave=Date.now();savePos()}}
function step(n){if(!cur)return;var i=LST.findIndex(function(x){return x.id===cur.id})+n;if(i>=0&&i<LST.length)play(LST[i].id);else if(n>0){au.pause();savePos()}}
function play(id){var m=LST.filter(function(x){return x.id===id})[0];if(!m)return;if(cur&&cur.id===id){ensureP().classList.add('on');au.paused?au.play().catch(function(){}):au.pause();return}
 aGet(id,function(b){if(!b){say(T('File not found','ফাইল পাওয়া যায়নি'));return}savePos();cur=m;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b.type?b:new Blob([b],{type:m.type}));au.src=url;var t=pos(id),r=(jget(PK)[id]||{}).r||1;
  au.onloadedmetadata=function(){if(t>3&&t<(au.duration||1e9)-3)au.currentTime=t;au.playbackRate=r;au.play().catch(function(){});plUpd();tick()};au.load();ensureP().classList.add('on');plUpd();meta();paint()})}
function closeP(){savePos();au.pause();if(pl)pl.classList.remove('on');cur=null;sl.m=0;sl.end=0;paint()}
function meta(){if(!('mediaSession' in navigator)||!cur)return;try{navigator.mediaSession.metadata=new MediaMetadata({title:cur.name,artist:'ExamPulse',album:'Audio Books',artwork:[{src:LOGO,sizes:'192x192',type:'image/png'}]});var h=function(a,f){try{navigator.mediaSession.setActionHandler(a,f)}catch(e){}};
 h('play',function(){au.play()});h('pause',function(){au.pause()});h('seekbackward',function(){au.currentTime=Math.max(0,au.currentTime-15)});h('seekforward',function(){au.currentTime+=30});h('previoustrack',function(){step(-1)});h('nexttrack',function(){step(1)});h('seekto',function(d){if(d.seekTime!=null)au.currentTime=d.seekTime})}catch(e){}}
au.addEventListener('timeupdate',tick);au.addEventListener('play',function(){plUpd();paint()});au.addEventListener('pause',function(){savePos();plUpd();paint()});au.addEventListener('ended',function(){var p=jget(PK);if(cur)p[cur.id]={t:0,r:au.playbackRate};jset(PK,p);step(1)});au.addEventListener('ratechange',plUpd);
document.addEventListener('visibilitychange',function(){if(document.hidden)savePos()});window.addEventListener('pagehide',savePos);
/* ---- wiring: show the audio section on the Books tab ---- */
var _rA=render;render=function(){_rA();if(tab==='bk'){paint();reload()}else if(box)box.style.display='none'};
/* restore last session (paused) so the mini player is ready */
aMetas(function(l){LST=l;sortL();var s=jget(LK);if(s.id){var m=l.filter(function(x){return x.id===s.id})[0];if(m){cur=m;aGet(m.id,function(b){if(!b)return;url=URL.createObjectURL(b.type?b:new Blob([b],{type:m.type}));au.src=url;var t=pos(m.id);au.onloadedmetadata=function(){if(t>3)au.currentTime=t;au.playbackRate=(jget(PK)[m.id]||{}).r||1;ensureP().classList.add('on');plUpd();tick();meta()};au.load()})}}if(tab==='bk')paint()});
})();
