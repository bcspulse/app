/* BCS Pulse: অগ্রগতি সনদ */
(function(){
var P=[['d','দৈনিক'],['w','সাপ্তাহিক'],['m','মাসিক'],['q','ত্রৈমাসিক'],['h','ষান্মাসিক'],['y','বার্ষিক'],['c','তারিখ থেকে তারিখ']];
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function el(i){return document.getElementById(i)}
function range(k){var t=iso(new Date());if(k==='c')return[el('ctf').value,el('ctt').value];
 var a=new Date((el('ctd').value||t)+'T12:00:00'),y=a.getFullYear(),m=a.getMonth(),s=new Date(a),e=new Date(a),n={m:1,q:3,h:6,y:12}[k];
 if(k==='w'){s.setDate(a.getDate()-(a.getDay()+1)%7);e=new Date(s);e.setDate(s.getDate()+6)} /* শনি–শুক্র */
 else if(n){var st=Math.floor(m/n)*n;s=new Date(y,st,1,12);e=new Date(y,st+n,0,12)}
 var to=iso(e);return[iso(s),to>t?t:to]}
function bd(s){return new Date(s+'T12:00:00').toLocaleDateString('bn-BD',{day:'2-digit',month:'long',year:'numeric'})}
function img(src){return new Promise(function(ok){if(!src)return ok(null);var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){ok(null)};i.src=src})}
function make(){
 var k=el('ctk').value,r=range(k),msg=el('ctm');
 if(!r[0]||!r[1]||r[0]>r[1]){msg.textContent='শুরু ও শেষের তারিখ ঠিকভাবে দিন';return Promise.resolve(null)}
 var E=all().filter(function(e){return e.d>=r[0]&&e.d<=r[1]});
 if(!E.length){msg.textContent='এই সময়ে কোনো সেভ করা পরীক্ষা নেই';return Promise.resolve(null)}
 msg.textContent='';
 var sum=0,pass=0,sub={};E.forEach(function(e){sum+=+e.pct||0;if(e.pass)pass++;var o=sub[e.s]||(sub[e.s]=[0,0]);o[0]+=+e.pct||0;o[1]++});
 var best=Object.keys(sub).sort(function(a,b){return sub[b][0]/sub[b][1]-sub[a][0]/sub[a][1]})[0]||'—';
 var sg='';try{sg=localStorage.getItem('ep_sign')||''}catch(x){}
 var c={};try{c=(JSON.parse(localStorage.getItem('cfg'))||{}).pf||{}}catch(x){}
 var name=c.name||(typeof PROFILE!=='undefined'&&PROFILE.name)||'Student';
 return Promise.all([img(sg),img(window.ehQR&&ehQR.src)]).then(function(im){
  var cv=document.createElement('canvas');cv.width=1684;cv.height=1191;var g=cv.getContext('2d');g.scale(1.5,1.5);
  var F='system-ui,"Noto Sans Bengali",Arial,sans-serif';
  function tx(s,x,y,sz,col,w,max){g.font=(w||'400')+' '+sz+'px '+F;g.fillStyle=col||'#111c4e';g.textAlign='center';g.fillText(s,x,y,max)}
  g.fillStyle='#fff';g.fillRect(0,0,1123,794);g.strokeStyle='#14235c';g.lineWidth=10;g.strokeRect(23,23,1077,748);g.strokeStyle='#fbb024';g.lineWidth=3;g.strokeRect(38,38,1047,718);
  g.font='800 36px '+F;g.textAlign='left';var a=g.measureText('BCS ').width,x=561-(a+g.measureText('Pulse').width)/2;g.fillStyle='#111c4e';g.fillText('BCS ',x,108);g.fillStyle='#e99a00';g.fillText('Pulse',x+a,108);
  tx('Practice. Analyze. Improve.',561,132,15);
  var title=(k==='c'?'':P.filter(function(p){return p[0]===k})[0][1]+' ')+'অগ্রগতি সনদ';
  tx(title,561,205,48,'#111c4e','800');tx(r[0]===r[1]?bd(r[0]):bd(r[0])+' থেকে '+bd(r[1]),561,242,18);
  tx(name,561,320,42,'#111c4e','700',900);g.fillStyle='#fbb024';g.fillRect(350,338,423,3);
  tx('এই সময়ে পরীক্ষা দিয়ে নিচের ফলাফল অর্জন করেছেন।',561,378,19);
  [['মোট পরীক্ষা',E.length.toLocaleString('bn-BD'),'#1d45b8'],['গড় নম্বর',Math.round(sum/E.length).toLocaleString('bn-BD')+'%','#0d6e63'],['পাস',pass.toLocaleString('bn-BD'),'#6d2fc4'],['সেরা বিষয়',best,'#a84d0a']].forEach(function(s,i){
   var bx=155+i*208;g.fillStyle='#f5f7ff';g.fillRect(bx,422,188,92);g.fillStyle=s[2];g.fillRect(bx,422,188,5);tx(s[0],bx+94,456,15);tx(s[1],bx+94,495,28,s[2],'800',170)});
  if(im[1]){g.drawImage(im[1],100,590,100,100);tx('অ্যাপ খুলুন',150,712,14)}
  tx('প্রদানের তারিখ: '+bd(iso(new Date())),561,712,15);
  if(im[0]){var z=Math.min(190/im[0].width,80/im[0].height);g.drawImage(im[0],923-im[0].width*z/2,686-im[0].height*z,im[0].width*z,im[0].height*z)}
  g.fillStyle='#111c4e';g.fillRect(823,690,200,1.5);tx('স্বাক্ষর',923,712,14);
  return{cv:cv,name:'certificate-'+r[0]+'-to-'+r[1]+'.png',title:title}})}
function pdf(r){var rp=el('rp'),st=document.createElement('style');st.textContent='@media print{@page{size:A4 landscape;margin:0}#rp{padding:0!important}.bpcert{display:block;width:100%;max-height:100vh;object-fit:contain}}';
 rp.innerHTML='';var i=new Image();i.className='bpcert';i.onload=function(){document.head.appendChild(st);window.print()};rp.appendChild(i);
 addEventListener('afterprint',function f(){removeEventListener('afterprint',f);st.remove();rp.innerHTML=''});i.src=r.cv.toDataURL('image/png')}
function card(){var t=iso(new Date()),s='width:100%;margin:6px 0';
 return '<div class="card"><h2>🏅 অগ্রগতি সনদ</h2><label>সময়কাল</label><select id="ctk" style="'+s+'">'+P.map(function(p){return'<option value="'+p[0]+'"'+(p[0]==='m'?' selected':'')+'>'+p[1]+'</option>'}).join('')+'</select>'
 +'<div id="ct1"><label>যে তারিখের দিন/সপ্তাহ/মাস চান</label><input type="date" id="ctd" value="'+t+'" style="'+s+'"></div>'
 +'<div id="ct2" hidden><label>শুরু</label><input type="date" id="ctf" style="'+s+'"><label>শেষ</label><input type="date" id="ctt" value="'+t+'" style="'+s+'"></div>'
 +'<button class="btn" data-ct="png" style="'+s+'">📥 ছবি ডাউনলোড</button><button class="btn" data-ct="pdf" style="'+s+'">📄 PDF বানাও</button><p id="ctm"></p></div>'}
if(typeof window.pfUi==='function'){var ui=window.pfUi;window.pfUi=function(){return ui.apply(this,arguments)+card()}}
document.addEventListener('change',function(e){if(e.target.id==='ctk'){var c=e.target.value==='c';el('ct1').hidden=c;el('ct2').hidden=!c}});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-ct]');if(!b)return;var k=b.getAttribute('data-ct');make().then(function(r){if(r)(k==='pdf'?pdf:rpDl)(r)})});
window.ctMake=make;
})();
