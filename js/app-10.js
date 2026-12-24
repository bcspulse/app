/* ===== Mark sheet (visual PNG) ===== */
function msDraw(idx){
 var E=all(),e=E[idx];if(!e)return null;
 var W=1080,H=1730,cv=document.createElement('canvas');cv.width=W;cv.height=H;var g=cv.getContext('2d');
 var FONT='system-ui,-apple-system,"Noto Sans Bengali","Kalpurush",Arial,sans-serif';
 function ft(sz,w){g.font=(w||'400')+' '+sz+'px '+FONT}
 function rr(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
 function tx(s,x,y,col,sz,w,al){ft(sz,w);g.fillStyle=col;g.textAlign=al||'left';g.textBaseline='alphabetic';g.fillText(s,x,y)}
 function card(x,y,w,h){g.save();g.shadowColor='rgba(30,58,138,.12)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle='#fff';rr(x,y,w,h,26);g.fill();g.restore();g.strokeStyle='#e2e8f0';g.lineWidth=2;rr(x,y,w,h,26);g.stroke()}
 function wrap(s,x,y,mw,lh,col,sz,maxL){ft(sz);g.fillStyle=col;g.textAlign='left';var w=String(s).split(/\s+/),ln='',n=0,i;for(i=0;i<w.length;i++){var t=ln?ln+' '+w[i]:w[i];if(g.measureText(t).width>mw&&ln){if(++n>=maxL){ln+='…';break}g.fillText(ln,x,y);y+=lh;ln=w[i]}else ln=t}g.fillText(ln,x,y);return y+lh}
 var lvl=lv(e.pct),col=lvl[2],ok=e.pass,PADX=48;
 /* background */
 g.fillStyle='#eef2fb';g.fillRect(0,0,W,H);
 /* header */
 var gr=g.createLinearGradient(0,0,W,260);gr.addColorStop(0,'#172a6e');gr.addColorStop(.6,'#2349c4');gr.addColorStop(1,'#3b6cf0');
 g.fillStyle=gr;rr(0,-40,W,330,44);g.fill();
 g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.arc(W-40,20,160,0,7);g.fill();
 g.fillStyle='rgba(255,255,255,.2)';g.beginPath();g.arc(PADX+34,70,34,0,7);g.fill();
 tx('EP',PADX+34,82,'#fff',28,'800','center');
 tx('ExamPulse',PADX+86,66,'#fff',30,'800');tx('MARK SHEET',PADX+86,98,'rgba(255,255,255,.8)',20,'600');
 tx(String(PROFILE.name||'Student'),W-PADX,66,'#fff',30,'700','right');
 tx(e.d,W-PADX,98,'rgba(255,255,255,.8)',22,'500','right');
 var nm=String(e.n);if(nm.length>30)nm=nm.slice(0,29)+'…';
 tx(nm,PADX,190,'#fff',50,'800');
 g.fillStyle=scol(e.s);g.beginPath();g.arc(PADX+10,238,10,0,7);g.fill();
 tx(e.s+(e.tp?' · '+e.tp:''),PADX+30,246,'rgba(255,255,255,.9)',26,'600');
 /* score card */
 var y=270;card(PADX,y,W-2*PADX,330);
 var cx=PADX+190,cy=y+165,R=116;
 g.lineCap='round';g.lineWidth=28;g.strokeStyle='#e2e8f0';g.beginPath();g.arc(cx,cy,R,Math.PI*.75,Math.PI*2.25);g.stroke();
 var p=Math.max(0,Math.min(100,e.pct)),a0=Math.PI*.75,a1=a0+Math.PI*1.5*p/100;
 g.strokeStyle=col;g.beginPath();g.arc(cx,cy,R,a0,Math.max(a1,a0+.001));g.stroke();
 var ta=a0+Math.PI*1.5*Math.max(0,Math.min(100,CFG.tgt))/100;
 g.strokeStyle='#d97706';g.lineWidth=6;g.lineCap='butt';g.beginPath();g.moveTo(cx+(R-24)*Math.cos(ta),cy+(R-24)*Math.sin(ta));g.lineTo(cx+(R+24)*Math.cos(ta),cy+(R+24)*Math.sin(ta));g.stroke();
 tx(f(e.pct)+'%',cx,cy+14,col,56,'800','center');tx('score',cx,cy+50,'#64748b',22,'600','center');
 var rx=PADX+390;
 tx('MARKS OBTAINED',rx,y+70,'#64748b',20,'700');
 tx(f(e.sc,2),rx,y+142,'#0f172a',84,'800');
 var sw=(function(){ft(84,'800');return g.measureText(f(e.sc,2)).width})();
 tx(' / '+e.t,rx+sw,y+142,'#64748b',40,'600');
 g.fillStyle=ok?'#16a34a':'#dc2626';rr(rx,y+172,150,54,27);g.fill();tx(ok?'PASS':'FAIL',rx+75,y+210,'#fff',28,'800','center');
 g.fillStyle=col;rr(rx+166,y+172,210,54,27);g.globalAlpha=.14;g.fill();g.globalAlpha=1;tx(lvl[0]+' '+lvl[1],rx+271,y+210,col,26,'800','center');
 var ln2='Cut mark '+f(e.cut,2)+'  ·  Target '+CFG.tgt+'%';
 if(e.rk&&e.pt)ln2='Rank '+e.rk+' / '+e.pt+'  ·  Top '+f(Math.max(1,e.rk/e.pt*100),0)+'%';
 tx(ln2,rx,y+280,'#475569',24,'600');
 if(e.rk&&e.pt)tx('Cut mark '+f(e.cut,2)+'  ·  Target '+CFG.tgt+'%',rx,y+312,'#94a3b8',20,'500');
 /* correct / wrong / skipped bar */
 y=630;card(PADX,y,W-2*PADX,230);
 tx('ANSWER BREAKDOWN',PADX+32,y+52,'#64748b',20,'700');
 var bx=PADX+32,bw=W-2*PADX-64,tot=Math.max(1,e.c+e.w+Math.max(0,e.sk)),parts=[[e.c,'#16a34a','Correct'],[e.w,'#dc2626','Wrong'],[Math.max(0,e.sk),'#94a3b8','Skipped']];
 g.save();rr(bx,y+76,bw,46,23);g.clip();var px=bx;parts.forEach(function(q){var w=bw*q[0]/tot;g.fillStyle=q[1];g.fillRect(px,y+76,w,46);px+=w});g.restore();
 parts.forEach(function(q,k){var x=bx+k*(bw/3);g.fillStyle=q[1];g.beginPath();g.arc(x+12,y+164,10,0,7);g.fill();tx(String(f(q[0],0)),x+34,y+172,'#0f172a',40,'800');tx(q[2]+' · '+f(q[0]/tot*100,0)+'%',x+34,y+204,'#64748b',20,'600')});
 /* detail grid */
 y=890;card(PADX,y,W-2*PADX,250);
 var acc=e.c+e.w?e.c/(e.c+e.w)*100:0;
 var cells=[['Total marks',f(e.t,2)],['Penalty / wrong','−'+f(e.p,2)],['Marks lost',f(e.neg,2)],['Net marks',f(e.sc,2)],['Accuracy',f(acc,0)+'%'],['Time taken',e.tm?e.tm+' min':'—'],['Time / question',e.tm&&e.c+e.w?f(e.tm*60/(e.c+e.w),0)+' sec':'—'],['Attempted',f(e.c+e.w,0)+' / '+f(e.t,0)]];
 cells.forEach(function(c,k){var cw=(W-2*PADX-64)/4,x=PADX+32+(k%4)*cw,yy=y+68+Math.floor(k/4)*100;tx(c[0].toUpperCase(),x,yy,'#64748b',17,'700');tx(c[1],x,yy+40,'#0f172a',34,'800')});
 /* compare bars */
 y=1170;card(PADX,y,W-2*PADX,230);
 tx('HOW YOU COMPARE',PADX+32,y+52,'#64748b',20,'700');
 var same=E.filter(function(q){return q.s===e.s}),sa=same.reduce(function(a,q){return a+q.pct},0)/same.length,oa=E.reduce(function(a,q){return a+q.pct},0)/E.length;
 var bars=[['This exam',e.pct,col],[e.s+' avg',sa,'#6366f1'],['Overall avg',oa,'#0ea5e9'],['Target',CFG.tgt,'#d97706']];
 bars.forEach(function(b,k){var yy=y+84+k*34,lw=260,mw=W-2*PADX-64-lw-90,v=Math.max(0,Math.min(100,b[1]));var lb=String(b[0]);if(lb.length>24)lb=lb.slice(0,23)+'…';tx(lb,PADX+32,yy+16,'#334155',20,'600');g.fillStyle='#e2e8f0';rr(PADX+32+lw,yy,mw,20,10);g.fill();g.fillStyle=b[2];rr(PADX+32+lw,yy,Math.max(20,mw*v/100),20,10);g.fill();tx(f(b[1],0)+'%',W-PADX-32,yy+17,'#0f172a',20,'800','right')});
 /* trend */
 y=1430;card(PADX,y,W-2*PADX,150);
 var tr=(same.length>=2?same:E).slice(-8),lab=same.length>=2?e.s+' trend':'All-exam trend';
 tx(lab.toUpperCase(),PADX+32,y+40,'#64748b',18,'700');
 var gx=PADX+40,gw=W-2*PADX-80,gy=y+62,gh=62,n=tr.length;
 g.strokeStyle='#d97706';g.setLineDash([8,8]);g.lineWidth=2;var ty=gy+gh*(1-CFG.tgt/100);g.beginPath();g.moveTo(gx,ty);g.lineTo(gx+gw,ty);g.stroke();g.setLineDash([]);
 function pt(k,v){return[gx+(n>1?gw*k/(n-1):gw/2),gy+gh*(1-Math.max(0,Math.min(100,v))/100)]}
 g.strokeStyle='#2563eb';g.lineWidth=4;g.lineJoin='round';g.beginPath();tr.forEach(function(q,k){var P=pt(k,q.pct);k?g.lineTo(P[0],P[1]):g.moveTo(P[0],P[1])});g.stroke();
 tr.forEach(function(q,k){var P=pt(k,q.pct),me=q.i===e.i;g.fillStyle=me?col:'#fff';g.strokeStyle=me?col:'#2563eb';g.lineWidth=3;g.beginPath();g.arc(P[0],P[1],me?11:6,0,7);g.fill();g.stroke();if(me)tx(f(q.pct,0)+'%',P[0],P[1]-18,col,22,'800','center')});
 /* mistake notes + footer */
 var fy=H-30;
 if(e.nt){g.fillStyle='#fff7ed';rr(PADX,1600,W-2*PADX,84,20);g.fill();g.strokeStyle='#fed7aa';g.lineWidth=2;rr(PADX,1600,W-2*PADX,84,20);g.stroke();wrap('📝 '+String(e.nt).replace(/\s+/g,' '),PADX+26,1636,W-2*PADX-52,28,'#92400e',22,2)}
 tx('Generated by ExamPulse · '+new Date().toISOString().slice(0,10),W/2,fy,'#94a3b8',20,'500','center');
 return cv}
function msName(e){return 'marksheet-'+String(e.n).replace(/[^\wঀ-৿-]+/g,'_').slice(0,30)+'-'+e.d+'.png'}
function msBlob(idx,cb){var c=msDraw(idx);if(!c)return cb(null);try{c.toBlob(cb,'image/png')}catch(x){cb(null)}}
function msDownload(idx){if(wvOn()){var c0=msDraw(idx);if(c0)wvSave(c0,msName(all()[idx]));return}var e=all()[idx];msBlob(idx,function(b){if(!b){toast('Mark sheet বানানো যায়নি');return}var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=msName(e);document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(a.href)},4000);toast('🧾 Mark sheet download শুরু হয়েছে')})}
function msShare(idx){var e=all()[idx];msBlob(idx,function(b){if(!b)return;var fl=new File([b],msName(e),{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[fl]})){navigator.share({files:[fl],title:'Mark sheet – '+e.n}).catch(function(){})}else{msDownload(idx)}})}
function msShow(idx){
 var e=all()[idx],c=msDraw(idx);if(!e||!c)return;
 var old=document.getElementById('msm');if(old)old.remove();
 var d=document.createElement('div');d.id='msm';
 d.style.cssText='position:fixed;inset:0;z-index:99;background:rgba(8,14,31,.72);display:flex;flex-direction:column;align-items:center;padding:calc(14px + env(safe-area-inset-top,0px)) 14px calc(14px + env(safe-area-inset-bottom,0px));overflow:auto';
 d.innerHTML='<div style="color:#fff;font-weight:800;font-size:16px;margin-bottom:10px">🧾 Mark sheet তৈরি হয়েছে</div><img alt="Mark sheet" style="width:100%;max-width:440px;border-radius:14px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.4)"><div style="color:#cbd5e1;font-size:12px;margin-top:6px">💡 সবচেয়ে সহজ: screenshot নিয়ে Gallery থেকে share করো</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:440px;margin-top:12px"><button class="btn" style="margin:0" data-ms-a="dl">⬇ Download PNG</button><button class="btn" style="margin:0;background:linear-gradient(135deg,#16a34a,#4ade80)" data-ms-a="sh">📤 Share</button></div><button class="btn" style="margin-top:10px;max-width:440px;background:#0f766e;box-shadow:none" data-ms-a="cp">📋 ছবি Copy করো</button><button class="btn" style="margin-top:10px;max-width:440px;background:#7c3aed;box-shadow:none" data-ms-a="op">🖼 আলাদা পাতায় খোলো</button><button class="btn" style="margin-top:10px;max-width:440px;background:#475569;box-shadow:none" data-ms-a="x">বন্ধ করো</button>';
 d.querySelector('img').src=c.toDataURL('image/png');
 d.onclick=function(ev){var b=ev.target.closest('button');if(!b&&ev.target===d){d.remove();return}if(!b)return;var a=b.getAttribute('data-ms-a');if(a==='dl')msDownload(idx);else if(a==='sh')msShare(idx);else if(a==='cp')cpImg(c);else if(a==='op')wvOpen(c);else if(a==='x')d.remove()};
 document.body.appendChild(d)}
/* open from exam list rows */
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-ms]');if(!b)return;ev.stopPropagation();msShow(+b.getAttribute('data-ms'))},true);
/* show right after saving an exam */
var _msSave=save;save=function(){var ei=editIdx,n0=X.length;_msSave();var ok=ei>=0?editIdx===-1:X.length>n0;if(ok){var ix=BASE.length+(ei>=0?ei:X.length-1);setTimeout(function(){msShow(ix)},350)}};
