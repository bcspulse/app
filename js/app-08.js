/* ===== add-on: Link tasks (task + link + date + syllabus tick + reminder) ===== */
function tks(){return CFG.tk=CFG.tk||[]}
function tkEmbed(u){var m;u=String(u||'');
 if(m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/))return'https://www.youtube.com/embed/'+m[1];
 if(m=u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]+)/))return'https://drive.google.com/file/d/'+m[1]+'/preview';
 if(m=u.match(/docs\.google\.com\/(document|spreadsheets)\/d\/([\w-]+)/))return'https://docs.google.com/'+m[1]+'/d/'+m[2]+'/preview';
 if(m=u.match(/docs\.google\.com\/presentation\/d\/([\w-]+)/))return'https://docs.google.com/presentation/d/'+m[1]+'/embed';
 return''}
function tkOpen(t){if(!t.u)return;var em=tkEmbed(t.u);if(!em){window.open(t.u,'_blank','noopener');return}
 var v=document.getElementById('tkv');if(v)v.remove();v=document.createElement('div');v.id='tkv';v.style.cssText='position:fixed;inset:0;z-index:99999;background:var(--bg);display:flex;flex-direction:column;padding-top:env(safe-area-inset-top,0px)';
 v.innerHTML='<div style="display:flex;gap:8px;align-items:center;padding:10px"><b style="flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">'+esc(t.t)+'</b><button class="del" style="color:var(--blue);font-weight:700" id="tkb">'+T('Open in browser','ব্রাউজারে খোলো')+'</button><button class="del" style="font-size:20px" id="tkx">✕</button></div><iframe src="'+esc(em)+'" allowfullscreen allow="autoplay; fullscreen" style="flex:1;border:0;width:100%;padding-bottom:env(safe-area-inset-bottom,0px)"></iframe>';
 document.body.appendChild(v);document.getElementById('tkx').onclick=function(){v.remove()};document.getElementById('tkb').onclick=function(){window.open(t.u,'_blank','noopener')}}
function tkRow(t){var td=td0(),c=t.d&&t.d<td&&!t.done?'var(--red)':t.d===td?'var(--amber)':'var(--mut)';
 return'<div class="row"><button class="del" style="font-size:22px" data-a="tk:t'+t.id+'">'+(t.done?'✅':'⬜')+'</button><div class="t"><div style="white-space:normal;'+(t.done?'text-decoration:line-through;opacity:.6':'')+'">'+esc(t.t)+'</div><small style="color:'+c+'">'+(t.s?esc(t.s)+' · ':'')+(t.d?(t.d<td&&!t.done?'⚠ ':'')+t.d.slice(5):T('no date','তারিখ নেই'))+(t.y?' · 📚 '+esc(t.y[1]):'')+'</small></div>'+(t.u?'<button class="del" style="color:var(--blue)" data-a="tk:o'+t.id+'">'+(tkEmbed(t.u)?'▶':'🔗')+'</button>':'')+'<button class="del" data-a="tk:d'+t.id+'">🗑</button></div>'}
function tkSort(a,b){return (a.d||'9999')<(b.d||'9999')?-1:(a.d||'9999')>(b.d||'9999')?1:a.id-b.id}
function tkUi(){var T0=tks(),P=T0.filter(function(x){return!x.done}).sort(tkSort),D=T0.filter(function(x){return x.done}).slice(-5).reverse();
 var sy=CH.map(function(c,i){return c[2]?'':'<option value="'+i+'">'+esc(c[0].slice(0,18)+' · '+c[1].slice(0,40))+'</option>'}).join('');
 var h='<h2>📋 '+T('Tasks & links','Task ও link')+' ('+P.length+')</h2><div class="card"><label>'+T('Task','কাজের নাম')+'</label><input id="tkn" placeholder="'+T('e.g. Math class-5 video','যেমন: Math class-5 video')+'"><label>'+T('Link (YouTube, Drive, Docs… optional)','Link (YouTube, Drive, Docs… ঐচ্ছিক)')+'</label><input id="tku" inputmode="url" placeholder="https://"><div class="two"><div><label>Subject</label><select id="tks">'+opts(CATS)+'</select></div><div><label>'+T('Date','তারিখ')+'</label><input id="tkd" type="date" value="'+td0()+'"></div></div>'+(sy?'<label>'+T('Tick this syllabus topic when done (optional)','শেষ হলে এই syllabus টপিক tick হবে (ঐচ্ছিক)')+'</label><select id="tky"><option value="">—</option>'+sy+'</select>':'<input id="tky" type="hidden" value="">')+'<button class="btn" data-a="tk:add">＋ '+T('Add task','Task যোগ করো')+'</button>';
 h+=P.length?P.map(tkRow).join(''):'<div class="pv">'+T('No pending tasks 🎉','কোনো task বাকি নেই 🎉')+'</div>';
 if(D.length)h+='<div class="pv" style="margin-top:10px">'+T('Recently done','সম্প্রতি শেষ')+'</div>'+D.map(tkRow).join('');
 return h+'</div>'}
function tkHome(){var td=td0(),P=tks().filter(function(x){return!x.done&&x.d&&x.d<=td}).sort(tkSort);if(!P.length)return'';
 return'<h2>📋 '+T('Today','আজকের কাজ')+' ('+P.length+')</h2><div class="card">'+P.slice(0,5).map(tkRow).join('')+(P.length>5?'<div class="pv">+'+(P.length-5)+' more · Subjects</div>':'')+'</div>'}
function tkSync(){var td=td0(),n=tks().filter(function(x){return!x.done&&x.d&&x.d<=td}).length;if(navigator.serviceWorker)navigator.serviceWorker.ready.then(function(r){if(r.active)r.active.postMessage({t:'tkn',n:n})}).catch(function(){})}
var _tkChap=chap;chap=function(){return tkUi()+_tkChap()};
homeStep('tasks',function(inner,E){return tkHome()+inner(E)});
var _tkRend=render;render=function(){_tkRend();tkSync()};
var _tkAct=act;act=function(a){
 if(a==='tk:add'){var t=gv('tkn').trim();if(!t){cele('⚠',T('Write a task name','কাজের নাম লেখো'));return}var u=gv('tku').trim();if(u&&!/^https?:\/\//i.test(u))u='https://'+u;var y=gv('tky'),s=gv('tks'),yy=null;if(y!==''&&CH[+y]){s=CH[+y][0];yy=[CH[+y][0],CH[+y][1]]}
  tks().push({id:Date.now(),t:t,u:u,s:s,d:gv('tkd'),y:yy,done:0});saveCfg();render();cele('📋',T('Task added','Task যোগ হয়েছে'));return}
 var m=a.match(/^tk:([tdo])(\d+)$/);if(m){var L=tks(),i=L.findIndex(function(x){return x.id==m[2]});if(i<0)return;var k=L[i];
  if(m[1]==='o'){tkOpen(k);return}
  if(m[1]==='d'){cfm(T('Delete this task?','এই task মুছবে?'),function(){L.splice(i,1);saveCfg();render()},T('Delete','মুছো'));return}
  k.done=k.done?0:1;var msg='✅';if(k.done&&k.y){CH.forEach(function(c){if(c[0]===k.y[0]&&c[1]===k.y[1]&&!c[2]){c[2]=1;c[3]=k.t;msg='✅ + syllabus tick'}});pc()}
  saveCfg();render();if(k.done)cele('✅',msg);return}
 return _tkAct(a)};
