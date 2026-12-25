/* BCS Pulse: অগ্রগতি সনদ */
(function(){
var VURL='https://script.google.com/macros/s/AKfycbyzjJd_Rxgk_djtQooisdEUpWjUXCbQnQPYgbeLGvp_Thg1nPkjMVkWvPYq6n9zczAO/exec'; /* Apps Script-এর Web app URL এখানে বসান (শেষে /exec) */
var PAGE='https://bcspulse.github.io/app/verify.html';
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
function keep(rec){var L=reqs().filter(function(q){return q.id!==rec.id});L.unshift({id:rec.id,title:rec.title,period:rec.period,sub:rec.sub,st:'wait'});try{localStorage.setItem('ep_certreq',JSON.stringify(L))}catch(x){}var b=el('ctl');if(b)b.innerHTML=list()}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function short(p){var M=[['জানু','জানু'],['ফেব','ফেব্রু'],['মার্চ','মার্চ'],['এপ্রি','এপ্রিল'],['মে','মে'],['জুন','জুন'],['জুল','জুলাই'],['আগ','আগস্ট'],['সেপ','সেপ্টে'],['অক্টো','অক্টো'],['নভে','নভে'],['ডিসে','ডিসে']];
 var now=new Date().getFullYear().toLocaleString('bn-BD',{useGrouping:false});
 var D=String(p).split(' থেকে ').map(function(s){var x=s.replace(/,/g,'').trim().split(/\s+/);if(x.length!==3)return null;var m=M.filter(function(k){return x[1].indexOf(k[0])===0})[0];return{d:x[0],m:m?m[1]:x[1],y:x[2]}});
 if(D.indexOf(null)>-1)return p;
 var a=D[0],b=D[D.length-1],yr=function(o){return o.y===now?'':' '+o.y};
 if(D.length<2)return a.d+' '+a.m+yr(a);
 if(a.y!==b.y)return a.d+' '+a.m+' '+a.y+'–'+b.d+' '+b.m+' '+b.y;
 return(a.m===b.m?a.d:a.d+' '+a.m)+'–'+b.d+' '+b.m+yr(b)}
function list(){var L=reqs();if(!L.length)return'';
 var B=[['data-get="png"','📥','ছবি'],['data-get="pdf"','📄','PDF'],['data-get="share"','📤','শেয়ার'],['data-rep','📊','রিপোর্ট'],['data-del','🗑','মুছুন']];
 return'<h3>আমার আবেদন ('+L.length.toLocaleString('bn-BD')+')</h3><small>'+B.map(function(x){return x[1]+' '+x[2]}).join(' · ')+'</small>'+L.map(function(q){
  var kind=String(q.title).replace('অগ্রগতি সনদ','').trim();
  return'<div style="display:flex;align-items:center;gap:4px;padding:8px 0;border-bottom:1px solid rgba(128,128,128,.25)"><span style="flex:1;min-width:0;font-size:13px">'+(q.st==='yes'?'✅':q.st==='no'?'❌':'⏳')+' '+(kind?esc(kind)+' ':'')+esc(short(q.period))+'</span>'+B.map(function(x){return'<button type="button" aria-label="'+x[2]+'" title="'+x[2]+'" '+(x[0]==='data-rep'||x[0]==='data-del'?x[0]+'="'+esc(q.id)+'"':x[0]+' data-id="'+esc(q.id)+'"')+' style="flex:none;width:34px;height:36px;padding:0;border:0;border-radius:10px;background:#dbe4ff;font-size:18px">'+x[1]+'</button>'}).join('')+'</div>'}).join('')}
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
  var SB=Object.keys(sub).map(function(n){return[n,Math.round(sub[n][0]/sub[n][1])]});
  msg.textContent='আবেদন জমা হচ্ছে…';
  return smallSign().then(function(sg){if(sg)rec.sign=sg;return timed(fetch(VURL,{method:'POST',body:JSON.stringify(rec)}).then(function(x){return x.text()}))}).then(function(t){
   if(t!=='ok'){msg.textContent='আবেদন জমা হয়নি। আবার চেষ্টা করুন।';return}
   rec.sub=SB;keep(rec);msg.textContent='✅ আবেদন জমা হয়েছে। অনুমোদনের পরে নিচের বাটন থেকে ডাউনলোড করুন।'
  }).catch(function(){msg.textContent='আবেদন জমা হয়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।'})}
/* স্বাক্ষর ছোট করে আবেদনের সাথে সার্ভারে পাঠানো হয় */
function smallSign(){var s='';try{s=localStorage.getItem('ep_sign')||''}catch(x){}
 return img(s).then(function(i){if(!i)return'';var z=Math.min(1,240/i.width,100/i.height),c=document.createElement('canvas');c.width=Math.round(i.width*z);c.height=Math.round(i.height*z);c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c.toDataURL('image/png')})}
/* শিটে টিক থাকলে তবেই সনদ আঁকা হয়, তথ্যও শিট থেকে আসে */
function draw(d,vq){
 var sg=/^data:image\//.test(d.sign||'')?d.sign:'';if(!sg)try{sg=localStorage.getItem('ep_sign')||''}catch(x){}
 var sty=(el('cts')||{}).value||'c';
 return Promise.all([img(sg),img(window.ehQR&&ehQR.src)]).then(function(im){
  var cv=document.createElement('canvas');cv.width=1684;cv.height=1191;var g=cv.getContext('2d');g.scale(1.5,1.5);
  var F='system-ui,"Noto Sans Bengali",Arial,sans-serif',S='Georgia,"Noto Serif Bengali","Noto Sans Bengali",serif',NV='#14235c',LV=level(num(d.avg)),GD=LV[2],modern=sty==='m';
  function font(sz,w,f){g.font=(w||'400')+' '+sz+'px '+(f||F)}
  function tx(t,x,y,sz,col,w,max,f,al){font(sz,w,f);g.fillStyle=col||NV;g.textAlign=al||'center';g.fillText(t,x,y,max)}
  function line(x,y,w,col,h){g.fillStyle=col;g.fillRect(x,y,w,h||1.5)}
  function wrap(t,max){var out=[''];String(t).split(' ').forEach(function(w){var i=out.length-1,n=out[i]?out[i]+' '+w:w;if(out[i]&&g.measureText(n).width>max&&i<1)out.push(w);else out[i]=n});return out}
  function logo(x,y,al){font(32,'800');var a=g.measureText('BCS ').width,w=a+g.measureText('Pulse').width,l=al==='right'?x-w:x-w/2;g.textAlign='left';g.fillStyle=NV;g.fillText('BCS ',l,y);g.fillStyle='#e99a00';g.fillText('Pulse',l+a,y)}
  function seal(x,y,R){g.beginPath();for(var i=0;i<72;i++){var t=i*Math.PI/36,q=i%2?R:R*.93;g.lineTo(x+q*Math.cos(t),y+q*Math.sin(t))}g.closePath();
   var gr=g.createLinearGradient(x-R,y-R,x+R,y+R);gr.addColorStop(0,LV[3]);gr.addColorStop(.5,LV[2]);gr.addColorStop(1,LV[3]);g.fillStyle=gr;g.fill();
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
  var qi=vq||im[1],cap=vq?'স্ক্যান করে যাচাই করুন':'অ্যাপ খুলুন',addr='যাচাই: '+PAGE.replace('https://','');
  g.fillStyle=modern?'#f7f7f8':'#fffdf7';g.fillRect(0,0,1123,794);
  if(modern){
   g.lineWidth=.8;g.strokeStyle='rgba(20,35,92,.22)';
   for(var i=0;i<34;i++){g.beginPath();g.moveTo(-20,150+i*9);g.bezierCurveTo(330-i*4,230+i*7,40+i*9,640-i*2,470+i*5,820);g.stroke()}
   seal(215,310,125);logo(1063,80,'right');
   var X=460;function L(t,y,sz,col,w,f){tx(t,X,y,sz,col,w,600,f,'left')}
   L(name,215,40,NV,'700');L('এই সময়ে পরীক্ষা দিয়ে অর্জন করেছেন',252,17,'#555');
   L(title,310,36,'#c0272d','800');L(period,345,16,'#555');L(LV[1]+' সনদ • অ্যাপে অনুশীলনের ফলাফল',370,13,GD,'800');
   line(X,380,600,'#d5d5da');for(var j=0;j<3;j++)stat(j,X+60+j*120,410,110);stat(3,X+480,410,215);line(X,475,600,'#d5d5da');
   sign(555,612);tx('প্রদানের তারিখ: '+today,X,680,13,'#555','400',600,F,'left');tx(no,X,702,13,'#555','400',600,F,'left');tx(addr,X,724,13,NV,'700',480,F,'left');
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
   tx(LV[1]+' সনদ • অ্যাপে অনুশীলনের ফলাফল',561,545,15,GD,'800');tx('প্রদানের তারিখ: '+today,561,722,13,'#555');tx(no+'   •   '+addr,561,742,11,'#555','400',900);
  }
  return{cv:cv,name:'certificate-'+d.id+'.png',title:title}})}
function get(id,kind){var msg=el('ctm');msg.textContent='অনুমোদন যাচাই হচ্ছে…';
 timed(fetch(VURL+'?s=1&id='+encodeURIComponent(id)).then(function(x){return x.json()})).then(function(j){
  if(j.s!=='yes'){mark(id,j.s);msg.textContent=j.s==='wait'?'⏳ এখনো অনুমোদন হয়নি।':'এই আবেদন পাওয়া যায়নি। আবার আবেদন করুন।';return}
  msg.textContent='';
  return draw(j.d,window.bpQR?bpQR(vlink(id)):null).then(function(r){mark(id,'yes');party();if(kind==='share')share(r);else if(kind==='pdf')pdf(r);else rpDl(r)})
 }).catch(function(){msg.textContent='যাচাই করা যায়নি। আবার চেষ্টা করুন।'})}
/* A4 আড়াআড়ি PDF সরাসরি বানায়, প্রিন্ট সেটিংসের ওপর নির্ভর করে না */
function pdfBlob(cvs){cvs=[].concat(cvs);var parts=[],off=[],len=0,N=cvs.length,kids=[];
 function put(t){var u=new Uint8Array(t.length);for(var i=0;i<t.length;i++)u[i]=t.charCodeAt(i)&255;parts.push(u);len+=u.length}
 function obj(n,t){off[n]=len;put(n+' 0 obj\n'+t+'\nendobj\n')}
 var draw='q 841.89 0 0 595.28 0 0 cm /I Do Q';for(var k=0;k<N;k++)kids.push((3+k*3)+' 0 R');
 put('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids['+kids.join(' ')+']/Count '+N+'>>');
 cvs.forEach(function(cv,k){var n=3+k*3,bin=atob(cv.toDataURL('image/jpeg',.95).split(',')[1]);
  obj(n,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 595.28]/Resources<</XObject<</I '+(n+1)+' 0 R>>>>/Contents '+(n+2)+' 0 R>>');
  obj(n+1,'<</Type/XObject/Subtype/Image/Width '+cv.width+'/Height '+cv.height+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+bin.length+'>>\nstream\n'+bin+'\nendstream');
  obj(n+2,'<</Length '+draw.length+'>>\nstream\n'+draw+'\nendstream')});
 var x=len,T=3+N*3;put('xref\n0 '+T+'\n0000000000 65535 f \n');for(var n=1;n<T;n++)put(('000000000'+off[n]).slice(-10)+' 00000 n \n');
 put('trailer\n<</Size '+T+'/Root 1 0 R>>\nstartxref\n'+x+'\n%%EOF');return new Blob(parts,{type:'application/pdf'})}
function marksheet(){var r=range(el('ctk').value),m=el('ctm');
 var E=all().filter(function(e){return e.d>=r[0]&&e.d<=r[1]}).sort(function(a,b){return a.d<b.d?-1:1});
 if(!E.length){m.textContent='এই সময়ে কোনো সেভ করা পরীক্ষা নেই';return}
 var c={};try{c=(JSON.parse(localStorage.getItem('cfg'))||{}).pf||{}}catch(x){}
 var per=20,N=Math.ceil(E.length/per),cvs=[],avg=Math.round(E.reduce(function(t,e){return t+(+e.pct||0)},0)/E.length),ps=E.filter(function(e){return e.pass}).length;
 var H=['তারিখ','বিষয়','পরীক্ষা','পূর্ণমান','সঠিক','ভুল','প্রাপ্ত','শতকরা','ফল'],X=[40,150,320,625,710,780,845,935,1030];
 function f(v){return bn(Math.round(v*100)/100)}
 for(var k=0;k<N;k++){var cv=document.createElement('canvas');cv.width=1684;cv.height=1191;var g=cv.getContext('2d');g.scale(1.5,1.5);
  function t(v,x,y,sz,col,w,max){g.font=(w||'400')+' '+sz+'px system-ui,"Noto Sans Bengali",sans-serif';g.fillStyle=col||'#14235c';g.fillText(v,x,y,max)}
  g.fillStyle='#fff';g.fillRect(0,0,1123,794);t('BCS Pulse মার্কশিট',40,55,30,null,'800');t('নাম: '+(c.name||'Student'),40,88,18);t('সময়: '+bd(r[0])+' থেকে '+bd(r[1]),40,115,15);
  g.fillStyle='#14235c';g.fillRect(30,135,1063,30);H.forEach(function(h,i){t(h,X[i],156,14,'#fff','700')});
  E.slice(k*per,(k+1)*per).forEach(function(e,i){var y=188+i*27;if(i%2){g.fillStyle='#f1f4fb';g.fillRect(30,y-19,1063,27)}
   [bd(e.d),e.s,e.n,f(e.t),f(e.c),f(e.w),f(e.sc),f(e.pct)+'%',e.pass?'পাস':'ফেল'].forEach(function(v,j){t(v,X[j],y,13,j===8?(e.pass?'#15803d':'#b91c1c'):null,'400',(X[j+1]||1090)-X[j]-8)})});
  if(k===N-1)t('মোট পরীক্ষা: '+bn(E.length)+'    পাস: '+bn(ps)+'    গড়: '+bn(avg)+'%',40,740,18,null,'800');
  t('অ্যাপে অনুশীলনের ফলাফল (অফিসিয়াল মার্কশিট নয়)',40,772,12,'#666');t('পাতা '+bn(k+1)+'/'+bn(N),1020,772,12,'#666');cvs.push(cv)}
 if(window.wvOn&&wvOn()){cvs.forEach(function(cv,k){wvSave(cv,'marksheet-'+(k+1)+'.png')});return}
 pdf({cv:cvs,name:'marksheet-'+r[0]+'-'+r[1]+'.png'});m.textContent='✅ মার্কশিট ডাউনলোড হয়েছে'}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-mksheet]'))marksheet()});
function pdf(r){var a=document.createElement('a');a.href=URL.createObjectURL(pdfBlob(r.cv));a.download=r.name.replace(/png$/,'pdf');document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(a.href)},4000)}
function card(){var t=iso(new Date()),s='width:100%;margin:6px 0';
 return '<div class="card"><h2>🏅 অগ্রগতি সনদ</h2><label>ডিজাইন</label><select id="cts" style="'+s+'"><option value="c">ক্লাসিক (বর্ডার)</option><option value="m">আধুনিক (সিল ও ঢেউ)</option></select><label>সময়কাল</label><select id="ctk" style="'+s+'">'+P.map(function(p){return'<option value="'+p[0]+'"'+(p[0]==='m'?' selected':'')+'>'+p[1]+'</option>'}).join('')+'</select>'
 +'<div id="ct1"><label>যে তারিখের দিন/সপ্তাহ/মাস চান</label><input type="date" id="ctd" value="'+t+'" style="'+s+'"></div>'
 +'<div id="ct2" hidden><label>শুরু</label><input type="date" id="ctf" style="'+s+'"><label>শেষ</label><input type="date" id="ctt" value="'+t+'" style="'+s+'"></div>'
 +'<button class="btn" data-ct="apply" style="'+s+'">📨 অনুমোদনের আবেদন</button><button class="btn" data-mksheet="1" style="'+s+'">📋 মার্কশিট ডাউনলোড (PDF)</button><div id="ctpv"></div><p id="ctm"></p><div id="ctl">'+list()+'</div>'+badges()+'</div>'}
if(typeof window.pfUi==='function'){var ui=window.pfUi;window.pfUi=function(){return ui.apply(this,arguments)+card()}}
document.addEventListener('change',function(e){if(e.target.id==='ctk'){var c=e.target.value==='c';el('ct1').hidden=c;el('ct2').hidden=!c}});
document.addEventListener('click',function(e){if(!e.target.closest)return;
 if(e.target.closest('[data-ct]'))return void make();
 var b=e.target.closest('[data-get]');if(b)get(b.getAttribute('data-id'),b.getAttribute('data-get'))});

/* ---- নতুন ফিচার ---- */
function num(t){return +String(t).replace(/[০-৯]/g,function(c){return '০১২৩৪৫৬৭৮৯'.indexOf(c)}).replace(/[^\d.]/g,'')||0}
function bn(n){return n.toLocaleString('bn-BD')}
function level(a){return a>=80?['g','গোল্ড','#b8860b','#f7df8b']:a>=65?['s','সিলভার','#6f7f91','#e3e9f0']:['b','ব্রোঞ্জ','#a0582a','#efbe95']}
function track(st){if(st==='no')return'<small>❌ আবেদন পাওয়া যায়নি</small><br>';var n=st==='yes'?3:2;return'<span style="display:flex;gap:4px;margin:6px 0">'+['জমা','যাচাই','অনুমোদিত'].map(function(t,i){return'<small style="flex:1;text-align:center;border-top:5px solid '+(i<n?'#16a34a':'#9ca3af')+'">'+t+'</small>'}).join('')+'</span>'}
function mark(id,st){var L=reqs(),ch=false;L.forEach(function(q){if(q.id===id&&q.st!==st){q.st=st;ch=true}});if(!ch)return false;try{localStorage.setItem('ep_certreq',JSON.stringify(L))}catch(x){}var b=el('ctl');if(b)b.innerHTML=list();return true}
function party(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;for(var i=0;i<70;i++){var p=document.createElement('i');p.style.cssText='position:fixed;top:-12px;width:8px;height:12px;z-index:9999;pointer-events:none;left:'+Math.random()*100+'vw;background:hsl('+Math.random()*360+',90%,55%)';document.body.appendChild(p);p.animate([{transform:'none'},{transform:'translate('+(Math.random()*120-60)+'px,105vh) rotate(720deg)'}],{duration:1800+Math.random()*1500,fill:'forwards'});setTimeout(p.remove.bind(p),3400)}}
function sync(){reqs().filter(function(q){return q.st!=='yes'}).slice(0,5).forEach(function(q){fetch(VURL+'?s=1&id='+encodeURIComponent(q.id)).then(function(x){return x.json()}).then(function(j){if(mark(q.id,j.s)&&j.s==='yes'){party();if(window.toast)toast('🎉 আপনার সনদ অনুমোদিত হয়েছে')}}).catch(function(){})})}
function vlink(id){return PAGE+'?id='+encodeURIComponent(id)}
window.bpCert={api:VURL,draw:draw,pdf:pdf,vlink:vlink};
function share(r){r.cv.toBlob(function(b){var f=new File([b],r.name,{type:'image/png'}),m=el('ctm');
 if(!navigator.canShare||!navigator.canShare({files:[f]})){m.textContent='এই ফোনে সরাসরি শেয়ার হয় না। ছবিটি নামিয়ে শেয়ার করুন।';return}
 m.innerHTML='<button class="btn">📤 ফেসবুক/হোয়াটসঅ্যাপে পাঠান</button>';m.firstChild.onclick=function(){navigator.share({files:[f],title:r.title}).catch(function(){})}})}
function preview(){var b=el('ctpv');if(!b)return;var r=range(el('ctk').value),E=all().filter(function(e){return e.d>=r[0]&&e.d<=r[1]});if(!E.length){b.innerHTML='';return}
 var a=E.reduce(function(t,e){return t+(+e.pct||0)},0)/E.length;a=Math.max(0,Math.round(a));var L=level(a),need=a>=80?0:(a>=65?80:65)-a,c={};try{c=(JSON.parse(localStorage.getItem('cfg'))||{}).pf||{}}catch(x){}
 b.innerHTML='<div style="border:4px double '+L[2]+';border-radius:6px;padding:14px;text-align:center;background:#fffdf7;color:#14235c"><b>'+esc(c.name||'আপনার নাম')+'</b><div style="filter:blur(4px)" aria-hidden="true">অগ্রগতি সনদ<br>গড় নম্বর ও সেরা বিষয়</div><b style="color:'+L[2]+'">🔒 '+L[1]+'</b><br><small>'+(need?(a>=65?'গোল্ড':'সিলভার')+' পেতে গড়ে আরও '+bn(Math.ceil(need))+'% দরকার':'দারুণ! আপনি গোল্ড পর্যায়ে আছেন')+'</small></div>'}
function badges(){var E=all(),days={},sub={},best=0,run=0,prev=0;E.forEach(function(e){days[e.d]=1;var o=sub[e.s]||(sub[e.s]=[0,0]);o[0]+=+e.pct||0;o[1]++});
 Object.keys(days).sort().forEach(function(d){var t=Date.parse(d)/864e5;run=t-prev===1?run+1:1;prev=t;best=Math.max(best,run)});
 var B=[['🔥','টানা ৭ দিন',best>=7,bn(Math.min(best,7))+'/৭'],['🎯','৫০টি পরীক্ষা',E.length>=50,bn(Math.min(E.length,50))+'/৫০']];
 Object.keys(sub).forEach(function(n){var o=sub[n];if(o[1]>=10&&o[0]/o[1]>=80)B.push(['👑',n+' মাস্টার',true,''])});
 return'<h3>ব্যাজ</h3><div style="display:flex;flex-wrap:wrap;gap:8px">'+B.map(function(x){return'<span style="border:2px solid '+(x[2]?'#e99a00':'#9ca3af')+';border-radius:20px;padding:6px 12px">'+(x[2]?x[0]:'🔒')+' '+esc(x[1])+(x[2]?'':' <small>'+x[3]+'</small>')+'</span>'}).join('')+'</div>'}
function report(id){var q=reqs().filter(function(q){return q.id===id})[0],m=el('ctm');if(!q||!q.sub){m.textContent='পুরনো আবেদনে বিষয়ের তথ্য নেই। আবার আবেদন করুন।';return}
 var L=q.sub.slice().sort(function(a,b){return b[1]-a[1]}),cv=document.createElement('canvas');cv.width=1000;cv.height=170+L.length*70;var g=cv.getContext('2d');
 g.fillStyle='#fff';g.fillRect(0,0,1000,cv.height);g.fillStyle='#14235c';g.font='800 34px sans-serif';g.fillText('বিষয়ভিত্তিক রিপোর্ট',40,60);g.font='20px sans-serif';g.fillText(q.period,40,100);
 L.forEach(function(x,i){var y=140+i*70,w=Math.max(0,Math.min(100,x[1]));g.fillStyle='#14235c';g.font='22px sans-serif';g.fillText(x[0],40,y+28,280);g.fillStyle=w>=80?'#16a34a':w>=65?'#e99a00':'#dc2626';g.fillRect(340,y,w*5.2,38);g.fillStyle='#14235c';g.fillText(bn(x[1])+'%',350+w*5.2,y+28)});
 g.fillText('সবুজ: সবল, কমলা: মাঝারি, লাল: দুর্বল',40,cv.height-12);rpDl({cv:cv,name:'report-'+id+'.png',title:'বিষয় রিপোর্ট'})}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-rep]');if(b)report(b.getAttribute('data-rep'))});
function del(id){var go=function(){var L=reqs().filter(function(q){return q.id!==id});try{localStorage.setItem('ep_certreq',JSON.stringify(L))}catch(x){return}var b=el('ctl');if(b)b.innerHTML=list()},msg='এই সনদ তালিকা থেকে মুছবেন?';
 if(typeof window.cfm==='function')cfm(msg,go,'হ্যাঁ, মুছুন');else if(confirm(msg))go()}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-del]');if(b)del(b.getAttribute('data-del'))});
document.addEventListener('change',function(e){if(/^ct/.test(e.target.id))preview()});
new MutationObserver(function(){var b=el('ctpv');if(b&&!b.dataset.on){b.dataset.on=1;preview();sync()}}).observe(document.body,{childList:true,subtree:true});
setTimeout(sync,2000);
})();
