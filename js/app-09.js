/* ===== add-on: topic notes, study-plan PDF/share, syllabus % on Home, app shortcuts ===== */
var TNI='',TNIMG='';
function tnKey(i){var c=CH[+i];return i===''||!c?'':c[0]+'|'+c[1]}
function tnImg(file,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var s=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.7))};im.src=r.result};r.readAsDataURL(file)}
function planData(){var by={};CH.forEach(function(c){var b=by[c[0]]=by[c[0]]||{t:0,d:0,p:[]};b.t++;c[2]?b.d++:b.p.push(c[1])});var td=td0();
 return{by:by,P:tks().filter(function(x){return!x.done}).sort(tkSort),left:Math.max(0,Math.ceil((new Date(CFG.exd+'T00:00')-new Date(td+'T00:00'))/864e5))}}
function tnUi(){CFG.tn=CFG.tn||{};var h='<h2>📝 '+T('Topic notes','টপিক নোট')+'</h2><div class="card">';
 if(!CH.length)h+='<div class="pv">'+T('Add syllabus topics first','আগে syllabus-এ টপিক যোগ করো')+'</div>';
 else{var o=CH.map(function(c,i){return'<option value="'+i+'"'+(String(i)===String(TNI)?' selected':'')+'>'+(CFG.tn[c[0]+'|'+c[1]]?'📝 ':'')+esc(c[0].slice(0,16)+' · '+c[1].slice(0,40))+'</option>'}).join(''),n=CFG.tn[tnKey(TNI)]||{t:'',im:''};
  h+='<label>'+T('Topic','টপিক')+'</label><select id="tnS"><option value="">—</option>'+o+'</select>';
  if(TNI!=='')h+='<label>'+T('Note','নোট')+'</label><textarea id="tnT" rows="5" style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font-family:inherit">'+esc(n.t)+'</textarea><label>'+T('Photo (optional)','ছবি (ঐচ্ছিক)')+'</label><input id="tni" type="file" accept="image/*"><img id="tnp" alt="" style="display:none;max-width:100%;border-radius:12px;margin-top:8px"><button class="btn" data-a="tn:s">💾 '+T('Save note','নোট সেভ')+'</button>'+(n.t||n.im?'<button class="btn" style="background:#dc2626" data-a="tn:d">🗑 '+T('Delete note','নোট মুছো')+'</button>':'')}
 return h+'</div><h2>📑 '+T('Study plan','Study plan')+'</h2><div class="card"><button class="btn" style="margin-top:0" data-a="pl:pdf">🖨 '+T('Plan (PDF)','Plan (PDF)')+'</button><button class="btn" data-a="pl:sh">📤 '+T('Share plan','Plan শেয়ার')+'</button></div>'}
function planTxt(){var D=planData(),L=['📑 ExamPulse Study Plan · '+td0(),(CFG.exl||'Exam')+': '+D.left+' দিন বাকি',''];
 Object.keys(D.by).forEach(function(s){var b=D.by[s];L.push('📚 '+s+': '+b.d+'/'+b.t+' ('+f(b.d/b.t*100,0)+'%)');if(b.p.length)L.push('   বাকি: '+b.p.slice(0,15).join(', ')+(b.p.length>15?' …+'+(b.p.length-15):''))});
 if(D.P.length){L.push('','📋 Tasks');D.P.forEach(function(x){L.push('• '+(x.d?x.d.slice(5)+' ':'')+x.t+(x.u?' '+x.u:''))})}return L.join('\n')}
function planPdf(){var D=planData(),h='<h2>ExamPulse Study Plan</h2><p>'+esc(PROFILE.name)+' · '+td0()+'<br>'+esc(CFG.exl||'Exam')+': '+D.left+' দিন বাকি</p>';
 if(CH.length){h+='<h3>Syllabus</h3><table><tr><th>Subject</th><th>Done</th><th>%</th><th>বাকি টপিক</th></tr>'+Object.keys(D.by).map(function(s){var b=D.by[s];return'<tr><td>'+esc(s)+'</td><td>'+b.d+'/'+b.t+'</td><td>'+f(b.d/b.t*100,0)+'</td><td>'+(b.p.length?b.p.map(function(x){return'☐ '+esc(x)}).join(' · '):'✔')+'</td></tr>'}).join('')+'</table>'}
 if(D.P.length)h+='<h3>Tasks</h3><table><tr><th>Date</th><th>Task</th><th>Subject</th><th>Link</th></tr>'+D.P.map(function(x){return'<tr><td>'+(x.d||'')+'</td><td>'+esc(x.t)+'</td><td>'+esc(x.s||'')+'</td><td>'+esc(x.u||'')+'</td></tr>'}).join('')+'</table>';
 var tt=(CFG.tt||[]).map(function(x,i){return x?'<tr><td>'+DN[i]+'</td><td>'+esc(x)+'</td></tr>':''}).join('');if(tt)h+='<h3>Weekly routine</h3><table>'+tt+'</table>';
 var rx=(CFG.rx||[]).filter(function(x){return x.d>=td0()}).slice(0,10);if(rx.length)h+='<h3>Exam dates</h3><table>'+rx.map(function(x){return'<tr><td>'+x.d+'</td><td>'+esc(x.t)+'</td></tr>'}).join('')+'</table>';
 document.getElementById('rp').innerHTML=h;window.print()}
function syHome(){if(!CH.length)return'';var t=CH.length,d=CH.filter(function(c){return c[2]}).length,p=d/t*100,D=planData(),r=t-d;
 return'<h2>📚 Syllabus</h2><div class="card"><div style="display:flex;align-items:baseline;gap:8px"><b style="font-size:30px">'+f(p,0)+'%</b><small>'+d+' / '+t+' '+T('topics done','টপিক শেষ')+'</small></div><div class="bar"><i style="width:'+p+'%;background:var(--green)"></i></div>'+(r&&D.left>0?'<div class="pv">'+T('To finish on time: ','সময়ে শেষ করতে: ')+'≥ '+Math.ceil(r/D.left)+' '+T('topics/day','টপিক/দিন')+'</div>':'')+'</div>'}
var _tnChap=chap;chap=function(){return _tnChap()+tnUi()};
homeStep('syllabus',function(inner,E){return syHome()+inner(E)});
var _tnRend=render;render=function(){_tnRend();var p=document.getElementById('tnp'),n=CFG.tn&&CFG.tn[tnKey(TNI)];if(p&&n&&n.im&&!TNIMG)vget(n.im,function(d){if(d&&p){p.src=d;p.style.display='block'}})};
document.addEventListener('change',function(e){var t=e.target;if(!t)return;if(t.id==='tnS'){TNI=t.value;TNIMG='';render();return}
 if(t.id==='tni'&&t.files[0])tnImg(t.files[0],function(d){TNIMG=d;var p=document.getElementById('tnp');if(p){p.src=d;p.style.display='block'}})});
var _tnAct=act;act=function(a){CFG.tn=CFG.tn||{};
 if(a==='tn:s'){var k=tnKey(TNI);if(!k)return;var t=gv('tnT').trim(),o=CFG.tn[k]||{},im=o.im||'';if(TNIMG){im=im||'n'+Date.now();vput(im,TNIMG)}if(!t&&!im)delete CFG.tn[k];else CFG.tn[k]={t:t,im:im};TNIMG='';saveCfg();render();cele('📝',T('Note saved','নোট সেভ হয়েছে'));return}
 if(a==='tn:d'){var k2=tnKey(TNI),o2=CFG.tn[k2];if(k2)cfm(T('Delete this note?','এই নোট মুছবে?'),function(){if(o2&&o2.im)idb(function(s){s.delete(o2.im)});delete CFG.tn[k2];TNIMG='';saveCfg();render()},T('Delete','মুছো'));return}
 if(a==='pl:pdf'){planPdf();return}
 if(a==='pl:sh'){var x=planTxt();if(navigator.share)navigator.share({text:x}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(x).then(function(){cele('📋','Copied')});return}
 return _tnAct(a)};
(function(){var g=(location.search.match(/[?&]go=(\w+)/)||[])[1];if(g&&/^(home|sub|an|ex|add|pf)$/.test(g)){tab=g;render()}})();
