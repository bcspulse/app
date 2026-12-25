/* BCS Pulse: অগ্রগতি সনদ */
(function(){
var VURL='https://script.google.com/macros/s/AKfycbyzjJd_Rxgk_djtQooisdEUpWjUXCbQnQPYgbeLGvp_Thg1nPkjMVkWvPYq6n9zczAO/exec'; /* Apps Script-এর Web app URL এখানে বসান (শেষে /exec) */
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
function reqs(){try{return JSON.parse(localStorage.getItem('ep_certreq'))||[]}catch(x){return[]}}
function keep(rec){var L=reqs().filter(function(q){return q.id!==rec.id});L.unshift({id:rec.id,title:rec.title,period:rec.period});try{localStorage.setItem('ep_certreq',JSON.stringify(L.slice(0,20)))}catch(x){}var b=el('ctl');if(b)b.innerHTML=list()}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function list(){var L=reqs();if(!L.length)return'';return'<h3>আমার আবেদন</h3>'+L.map(function(q){return'<p>'+esc(q.title)+'<br><small>'+esc(q.period)+'</small><br><button class="btn" data-get="png" data-id="'+esc(q.id)+'">📥 ছবি</button> <button class="btn" data-get="pdf" data-id="'+esc(q.id)+'">📄 PDF</button></p>'}).join('')}
function timed(p){return Promise.race([p,new Promise(function(ok,no){setTimeout(no,15000)})])}
function make(){
 var k=el('ctk').value,r=range(k),msg=el('ctm');
 if(!r[0]||!r[1]||r[0]>r[1]){msg.textContent='শুরু ও শেষের তারিখ ঠিকভাবে দিন';return Promise.resolve(null)}
 var E=all().filter(function(e){return e.d>=r[0]&&e.d<=r[1]});
 if(!E.length){msg.textContent='এই সময়ে কোনো সেভ করা পরীক্ষা নেই';return Promise.resolve(null)}
 msg.textContent='';
 var sum=0,pass=0,sub={};E.forEach(function(e){sum+=+e.pct||0;if(e.pass)pass++;var o=sub[e.s]||(sub[e.s]=[0,0]);o[0]+=+e.pct||0;o[1]++});
 var best=Object.keys(sub).sort(function(a,b){return sub[b][0]/sub[b][1]-sub[a][0]/sub[a][1]})[0]||'—';
 var c={};try{c=(JSON.parse(localStorage.getItem('cfg'))||{}).pf||{}}catch(x){}
 var name=c.name||(typeof PROFILE!=='undefined'&&PROFILE.name)||'Student';
  var title=(k==='c'?'':P.filter(function(p){return p[0]===k})[0][1]+' ')+'অগ্রগতি সনদ';
  var period=r[0]===r[1]?bd(r[0]):bd(r[0])+' থেকে '+bd(r[1]),today=bd(iso(new Date()));
  var h=0;(name+r[0]+r[1]+E.length+Math.round(sum)+'|'+pass+'|'+best).split('').forEach(function(ch){h=(h*31+ch.charCodeAt(0))>>>0});
  var id='BP-'+r[1].replace(/-/g,'')+'-'+h.toString(16).toUpperCase(),no='সনদ নং: '+id;
  var rec={id:id,name:name,title:title,period:period,exams:E.length.toLocaleString('bn-BD'),avg:Math.round(sum/E.length).toLocaleString('bn-BD')+'%',pass:pass.toLocaleString('bn-BD'),best:best,issued:today};
  msg.textContent='আবেদন জমা হচ্ছে…';
  return timed(fetch(VURL,{method:'POST',body:JSON.stringify(rec)}).then(function(x){return x.text()})).then(function(t){
   if(t!=='ok'){msg.textContent='আবেদন জমা হয়নি। আবার চেষ্টা করুন।';return}
   keep(rec);msg.textContent='✅ আবেদন জমা হয়েছে। অনুমোদনের পরে নিচের বাটন থেকে ডাউনলোড করুন।'
  }).catch(function(){msg.textContent='আবেদন জমা হয়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।'})}
/* শিটে টিক থাকলে তবেই সনদ আঁকা হয়, তথ্যও শিট থেকে আসে */
function draw(d,vq){
 var sg='';try{sg=localStorage.getItem('ep_sign')||''}catch(x){}
 var sty=(el('cts')||{}).value||'c';
 return Promise.all([img(sg),img(window.ehQR&&ehQR.src)]).then(function(im){
  var cv=document.createElement('canvas');cv.width=1684;cv.height=1191;var g=cv.getContext('2d');g.scale(1.5,1.5);
  var F='system-ui,"Noto Sans Bengali",Arial,sans-serif',S='Georgia,"Noto Serif Bengali","Noto Sans Bengali",serif',NV='#14235c',GD='#b8860b',modern=sty==='m';
  function font(sz,w,f){g.font=(w||'400')+' '+sz+'px '+(f||F)}
  function tx(t,x,y,sz,col,w,max,f,al){font(sz,w,f);g.fillStyle=col||NV;g.textAlign=al||'center';g.fillText(t,x,y,max)}
  function line(x,y,w,col,h){g.fillStyle=col;g.fillRect(x,y,w,h||1.5)}
  function wrap(t,max){var out=[''];String(t).split(' ').forEach(function(w){var i=out.length-1,n=out[i]?out[i]+' '+w:w;if(out[i]&&g.measureText(n).width>max&&i<1)out.push(w);else out[i]=n});return out}
  function logo(x,y,al){font(32,'800');var a=g.measureText('BCS ').width,w=a+g.measureText('Pulse').width,l=al==='right'?x-w:x-w/2;g.textAlign='left';g.fillStyle=NV;g.fillText('BCS ',l,y);g.fillStyle='#e99a00';g.fillText('Pulse',l+a,y)}
  function seal(x,y,R){g.beginPath();for(var i=0;i<72;i++){var t=i*Math.PI/36,q=i%2?R:R*.93;g.lineTo(x+q*Math.cos(t),y+q*Math.sin(t))}g.closePath();
   var gr=g.createLinearGradient(x-R,y-R,x+R,y+R);gr.addColorStop(0,'#f7df8b');gr.addColorStop(.5,'#c9951f');gr.addColorStop(1,'#f1d275');g.fillStyle=gr;g.fill();
   g.strokeStyle='#fff8dc';g.lineWidth=2;[.82,.56].forEach(function(k){g.beginPath();g.arc(x,y,R*k,0,7);g.stroke()});
   function arc(t,mid,dir){font(R*.11,'700');var w=g.measureText(t).width,an=mid-dir*w/(R*.69)/2;g.textAlign='center';g.textBaseline='middle';g.fillStyle=NV;
    t.split('').forEach(function(ch){var cw=g.measureText(ch).width,m=an+dir*cw/(R*.69)/2;g.save();g.translate(x+R*.69*Math.cos(m),y+R*.69*Math.sin(m));g.rotate(m+dir*Math.PI/2);g.fillText(ch,0,0);g.restore();an+=dir*cw/(R*.69)});g.textBaseline='alphabetic'}
   arc('PROGRESS CERTIFICATE',-Math.PI/2,1);arc('PRACTICE • IMPROVE',Math.PI/2,-1);
   tx('BCS',x,y-2,R*.25,NV,'800');tx('Pulse',x,y+R*.22,R*.2,'#fff','800')}
  var name=d.name,title=d.title,period=d.period,today=d.issued,best=d.best,id=d.id,no='সনদ নং: '+id;
  var stats=[['মোট পরীক্ষা',d.exams],['গড় নম্বর',d.avg],['পাস',d.pass],['সেরা বিষয়',best]];
  function stat(i,cx,y,w){tx(stats[i][0],cx,y,13,'#667');
   if(i<3)return tx(stats[i][1],cx,y+32,26,NV,'800',w);
   font(15,'700');wrap(best,w).forEach(function(l,n){tx(l,cx,y+23+n*19,15,NV,'700',w)})}
  function sign(cx,y){if(im[0]){var z=Math.min(180/im[0].width,70/im[0].height);g.drawImage(im[0],cx-im[0].width*z/2,y-4-im[0].height*z,im[0].width*z,im[0].height*z)}line(cx-95,y,190,NV);tx('স্বাক্ষর',cx,y+22,13)}
  var qi=vq||im[1],cap=vq?'সনদের তথ্য':'অ্যাপ খুলুন';
  g.fillStyle=modern?'#f7f7f8':'#fffdf7';g.fillRect(0,0,1123,794);
  if(modern){
   g.lineWidth=.8;g.strokeStyle='rgba(20,35,92,.22)';
   for(var i=0;i<34;i++){g.beginPath();g.moveTo(-20,150+i*9);g.bezierCurveTo(330-i*4,230+i*7,40+i*9,640-i*2,470+i*5,820);g.stroke()}
   seal(215,310,125);logo(1063,80,'right');
   var X=460;function L(t,y,sz,col,w,f){tx(t,X,y,sz,col,w,600,f,'left')}
   L(name,215,40,NV,'700');L('এই সময়ে পরীক্ষা দিয়ে অর্জন করেছেন',252,17,'#555');
   L(title,310,36,'#c0272d','800');L(period,345,16,'#555');
   line(X,380,600,'#d5d5da');for(var j=0;j<3;j++)stat(j,X+60+j*120,410,110);stat(3,X+480,410,215);line(X,475,600,'#d5d5da');
   sign(555,612);tx('প্রদানের তারিখ: '+today,X,680,13,'#555','400',600,F,'left');tx(no,X,702,13,'#555','400',600,F,'left');
   if(qi){g.drawImage(qi,953,590,110,110);tx(cap,1008,716,12)}
  }else{
   [[22,9,NV],[36,2,GD],[43,1,GD]].forEach(function(b){g.strokeStyle=b[2];g.lineWidth=b[1];g.strokeRect(b[0],b[0],1123-2*b[0],794-2*b[0])});
   [[43,43,1,1],[1080,43,-1,1],[43,751,1,-1],[1080,751,-1,-1]].forEach(function(c){g.strokeStyle=GD;g.lineWidth=1;for(var i=1;i<8;i++){g.beginPath();g.moveTo(c[0]+c[2]*i*11,c[1]);g.quadraticCurveTo(c[0]+c[2]*12,c[1]+c[3]*12,c[0],c[1]+c[3]*(88-i*11));g.stroke()}});
   g.save();g.globalAlpha=.045;tx('BCS Pulse',561,470,150,NV,'800');g.restore();
   logo(561,100);tx('Practice. Analyze. Improve.',561,122,13);
   tx(title,561,190,46,NV,'800',900,S);line(461,210,200,GD,2);
   tx('এই মর্মে প্রত্যয়ন করা যাচ্ছে যে',561,252,18,'#555');
   tx(name,561,315,46,'#5b2a86','700',850,S);line(311,335,500,GD);
   tx(period+' সময়ে পরীক্ষা দিয়ে',561,373,18,'#444','400',900);
   tx('নিচের ফলাফল অর্জন করেছেন।',561,402,18,'#444');
   for(var m=0;m<4;m++){stat(m,231+m*220,458,200);if(m)line(121+m*220,445,1,'#d8c58f',70)}
   if(qi){g.drawImage(qi,506,572,110,110);tx(cap,561,696,12)}
   seal(220,625,72);sign(893,660);
   tx('প্রদানের তারিখ: '+today,561,722,13,'#555');tx(no,561,741,11,'#777');
  }
  return{cv:cv,name:'certificate-'+d.id+'.png',title:title}})}
function get(id,kind){var msg=el('ctm');msg.textContent='অনুমোদন যাচাই হচ্ছে…';
 timed(fetch(VURL+'?s=1&id='+encodeURIComponent(id)).then(function(x){return x.json()})).then(function(j){
  if(j.s!=='yes'){msg.textContent=j.s==='wait'?'⏳ এখনো অনুমোদন হয়নি।':'এই আবেদন পাওয়া যায়নি। আবার আবেদন করুন।';return}
  msg.textContent='';
  return draw(j.d,window.bpQR?bpQR(VURL+'?id='+encodeURIComponent(id)):null).then(kind==='pdf'?pdf:rpDl)
 }).catch(function(){msg.textContent='যাচাই করা যায়নি। আবার চেষ্টা করুন।'})}
/* A4 আড়াআড়ি PDF সরাসরি বানায়, প্রিন্ট সেটিংসের ওপর নির্ভর করে না */
function pdfBlob(cv){var bin=atob(cv.toDataURL('image/jpeg',.95).split(',')[1]),parts=[],off=[],len=0;
 function put(t){var u=new Uint8Array(t.length);for(var i=0;i<t.length;i++)u[i]=t.charCodeAt(i)&255;parts.push(u);len+=u.length}
 function obj(n,t){off[n]=len;put(n+' 0 obj\n'+t+'\nendobj\n')}
 var draw='q 841.89 0 0 595.28 0 0 cm /I Do Q';
 put('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>');
 obj(3,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 595.28]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>');
 obj(4,'<</Type/XObject/Subtype/Image/Width '+cv.width+'/Height '+cv.height+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+bin.length+'>>\nstream\n'+bin+'\nendstream');
 obj(5,'<</Length '+draw.length+'>>\nstream\n'+draw+'\nendstream');
 var x=len;put('xref\n0 6\n0000000000 65535 f \n');for(var n=1;n<6;n++)put(('000000000'+off[n]).slice(-10)+' 00000 n \n');
 put('trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n'+x+'\n%%EOF');return new Blob(parts,{type:'application/pdf'})}
function pdf(r){var a=document.createElement('a');a.href=URL.createObjectURL(pdfBlob(r.cv));a.download=r.name.replace(/png$/,'pdf');document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(a.href)},4000)}
function card(){var t=iso(new Date()),s='width:100%;margin:6px 0';
 return '<div class="card"><h2>🏅 অগ্রগতি সনদ</h2><label>ডিজাইন</label><select id="cts" style="'+s+'"><option value="c">ক্লাসিক (বর্ডার)</option><option value="m">আধুনিক (সিল ও ঢেউ)</option></select><label>সময়কাল</label><select id="ctk" style="'+s+'">'+P.map(function(p){return'<option value="'+p[0]+'"'+(p[0]==='m'?' selected':'')+'>'+p[1]+'</option>'}).join('')+'</select>'
 +'<div id="ct1"><label>যে তারিখের দিন/সপ্তাহ/মাস চান</label><input type="date" id="ctd" value="'+t+'" style="'+s+'"></div>'
 +'<div id="ct2" hidden><label>শুরু</label><input type="date" id="ctf" style="'+s+'"><label>শেষ</label><input type="date" id="ctt" value="'+t+'" style="'+s+'"></div>'
 +'<button class="btn" data-ct="apply" style="'+s+'">📨 অনুমোদনের আবেদন</button><p id="ctm"></p><div id="ctl">'+list()+'</div></div>'}
if(typeof window.pfUi==='function'){var ui=window.pfUi;window.pfUi=function(){return ui.apply(this,arguments)+card()}}
document.addEventListener('change',function(e){if(e.target.id==='ctk'){var c=e.target.value==='c';el('ct1').hidden=c;el('ct2').hidden=!c}});
document.addEventListener('click',function(e){if(!e.target.closest)return;
 if(e.target.closest('[data-ct]'))return void make();
 var b=e.target.closest('[data-get]');if(b)get(b.getAttribute('data-id'),b.getAttribute('data-get'))});
})();
