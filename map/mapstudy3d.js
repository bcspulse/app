/* পৃথিবীর অক্ষরেখা, দ্রাঘিমারেখা ও গুরুত্বপূর্ণ রেখাসমূহ (3D) */
(function(){
const T=THREE,D=Math.PI/180,TITLE='মানচিত্র, GPS ও GIS';
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const el=(t,c,x,p)=>{const e=document.createElement(t);if(c)e.style.cssText=c;if(x)e.textContent=x;if(p)p.append(e);return e};
const V=(la,lo,r=1)=>new T.Vector3(r*Math.cos(la*D)*Math.sin(lo*D),r*Math.sin(la*D),r*Math.cos(la*D)*Math.cos(lo*D));
const P=(x,y,z)=>new T.Vector3(x,y,z);
function line(g,pts,c,w){const m=w?new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),pts.length*3,w,6),new T.MeshBasicMaterial({color:c})):new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:c}));g.add(m);return m}
const lat=(g,a,c,w,r=1.003)=>line(g,Array.from({length:73},(_,i)=>V(a,i*5,r)),c,w);
const lon=(g,o,c,w,r=1.003)=>line(g,Array.from({length:37},(_,i)=>V(i*5-90,o,r)),c,w);
function text(g,s,p,c='#fff'){const k=document.createElement('canvas'),x=k.getContext('2d'),f='bold 40px sans-serif';x.font=f;k.width=x.measureText(s).width+20;k.height=60;x.font=f;x.lineWidth=7;x.strokeStyle='#000';x.fillStyle=c;x.textBaseline='middle';x.strokeText(s,10,30);x.fillText(s,10,30);
  const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(k),depthTest:false}));sp.scale.set(k.width/300,60/300,1);sp.position.copy(p);g.add(sp);return sp}
function ball(g,r=1,o=1,c=0x2277bb){const m=new T.Mesh(new T.SphereGeometry(r,48,32),new T.MeshLambertMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o>=1}));g.add(m);return m}
const dot=(g,p,c=0xff5533,r=.04)=>{const m=ball(g,r,1,c);m.position.copy(p);return m};
const axis=(g,h=1.45)=>{line(g,[P(0,-h,0),P(0,h,0)],0xffffff,.008);text(g,'উত্তর মেরু ৯০°',P(0,h+.1,0));text(g,'দক্ষিণ মেরু ৯০°',P(0,-h-.1,0))};
const group=(p,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
function grid(g){for(let a=-60;a<=60;a+=30)lat(g,a,0x88aacc);for(let o=0;o<360;o+=15)lon(g,o,0x88aacc)}
function major(g,label){[[0,'নিরক্ষরেখা ০°',0xff4444],[23.5,'কর্কটক্রান্তি ২৩.৫° উ.',0xffcc00],[-23.5,'মকরক্রান্তি ২৩.৫° দ.',0xffcc00],[66.5,'সুমেরুবৃত্ত ৬৬.৫° উ.',0x66eeff],[-66.5,'কুমেরুবৃত্ত ৬৬.৫° দ.',0x66eeff]].forEach(([a,n,c])=>{lat(g,a,c,.008,1.01);if(label)text(g,n,V(a,25,1.15))})}
const mat=(c,o=1)=>new T.MeshLambertMaterial({color:c,side:2,transparent:o<1,opacity:o,depthWrite:o>=1});
const add=(g,geo,c,x=0,y=0,z=0,o)=>{const m=new T.Mesh(geo,mat(c,o));m.position.set(x,y,z);g.add(m);return m};
const box3=(g,w,h,d,c,x,y,z,o)=>add(g,new T.BoxGeometry(w,h,d),c,x,y,z,o);
function land(g,h,col,W=2.6,D2=1.6){const geo=new T.PlaneGeometry(W,D2,90,50);geo.rotateX(-Math.PI/2);const p=geo.attributes.position,c=[],k=new T.Color();geo.setAttribute('color',new T.Float32BufferAttribute(new Array(p.count*3).fill(0),3));
  const upd=t=>{for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=h(x,z,t);p.setY(i,y);k.set(col(x,z,y,t));geo.attributes.color.setXYZ(i,k.r,k.g,k.b)}p.needsUpdate=true;geo.attributes.color.needsUpdate=true;geo.computeVertexNormals()};upd(0);
  g.add(new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:2})));box3(g,W,.2,D2,0x6b4a2f,0,-.33,0);return upd}
const flow=(g,n,f,c=0x99ddff,r=.022)=>{const a=Array.from({length:n},()=>dot(g,f(0,0),c,r));return t=>a.forEach((m,i)=>m.position.copy(f((t*.25+i/n)%1,i)))};
const bump=(x,w)=>Math.exp(-x*x/w);
const green=y=>y>.55?0xffffff:y>.3?0x8d6e53:y>.08?0x7a9a4a:0x5cae4c;
function sheets(g,items,say,merge){const a=items.map(([n,c],i)=>{const q=group(g);box3(q,1.5,.05,1,c,0,0,0,.9);for(let k=0;k<5;k++)box3(q,.1+(k*i%3)*.07,.04,.1,0xffffff,-.55+k*.27,.05,((k*7+i*3)%5-2)*.17);text(q,n,P(0,.09,.52));return q});
return(t,s)=>{const n=a.length,j=Math.floor(s/2.5)%n,m=merge?(1-Math.cos(s*.6))/2:0;a.forEach((q,i)=>{q.position.y=((n-1)/2-i)*(2.2/n)*(1-m*.85);q.position.x=!merge&&i===j?.2:0});say(merge?(m>.7?'সব স্তর একসাথে = অঞ্চলের পুরো চিত্র':'আলাদা আলাদা উপাত্ত স্তর'):items[j][2])}}
const S=[
['মানচিত্র কী','নির্দিষ্ট স্কেলে অক্ষরেখা বা দ্রাঘিমারেখাসহ সমতলের ওপর পৃথিবী বা তার অংশের অঙ্কিত প্রতিরূপ।',(g,say)=>{const geo=new T.PlaneGeometry(1,1,36,18),p=geo.attributes.position,uv=geo.attributes.uv;add(g,geo,0x2277bb);const w=new T.LineSegments(new T.WireframeGeometry(geo),new T.LineBasicMaterial({color:0xcce6ff}));g.add(w);
const f=(t,s)=>{const m=(1-Math.cos(s*.6))/2;for(let i=0;i<p.count;i++){const u=uv.getX(i),v=uv.getY(i),q=V((v-.5)*180,(u-.5)*360,.85).lerp(P((u-.5)*2.6,(v-.5)*1.4,0),m);p.setXYZ(i,q.x,q.y,q.z)}p.needsUpdate=true;geo.computeVertexNormals();w.geometry.dispose();w.geometry=new T.WireframeGeometry(geo);say(m<.5?'গোল পৃথিবী':'সমতল মানচিত্র')};return f}],
['স্কেল নির্দেশের ৩ পদ্ধতি','বর্ণনা, রেখাচিত্র ও প্রতিভূ অনুপাত (R.F. / প্র.অ.)।',(g,say)=>{text(g,'ক. বর্ণনা: ১ ইঞ্চিতে ৪ মাইল',P(0,.8,0));text(g,'খ. রেখাচিত্র',P(0,.35,0));for(let i=0;i<5;i++)box3(g,.4,.1,.1,i%2?0xffffff:0xdd4444,-.8+i*.4,.1,0);for(let i=0;i<6;i++)text(g,bn(i),P(-1+i*.4,-.07,0));text(g,'গ. প্রতিভূ অনুপাত ১ : ১০০',P(0,-.45,0));const m=dot(g,P(-1,.22,0),0xffdd33,.05);return(t,s)=>{m.position.x=-1+(s*.5%2);say(['১ সেমি : ১ মিটার = ১ : ১০০','১ ইঞ্চি : ১ গজ = ১ : ৩৬','১ ইঞ্চি : ১ মাইল = ১ : ৬৩৩৬০'][Math.floor(s/3)%3])}},0],
['বৃহৎ ও ক্ষুদ্র স্কেল','স্কেল অনুযায়ী দুই প্রকার। বৃহৎ স্কেল: ছোট এলাকা বড় করে। ক্ষুদ্র স্কেল: বড় এলাকা ছোট করে।',g=>{const L=group(g,-.7),R2=group(g,.7);box3(L,1.2,.06,1.2,0x7a9a4a,0,0,0);box3(R2,1.2,.06,1.2,0x2277bb,0,0,0);for(let i=0;i<4;i++)box3(L,.3,.25,.3,0xddaa77,i%2*.5-.25,.15,(i>>1)*.5-.25);for(let i=0;i<40;i++)box3(R2,.05,.07,.05,0x5cae4c,((i*17)%23)/23-.5,.06,((i*11)%19)/19-.5);text(L,'বৃহৎ স্কেল',P(0,.6,0));text(R2,'ক্ষুদ্র স্কেল',P(0,.6,0))},.6],
['গুণগত ও পরিমাণগত','বিষয়বস্তু অনুযায়ী দুই প্রকার। বাঁয়ে ধরন বা বৈশিষ্ট্য, ডানে পরিসংখ্যান।',g=>{const L=group(g,-.7),R2=group(g,.7);[0x5cae4c,0x8d6e53,0x2277bb,0xddcc66].forEach((c,i)=>box3(L,.55,.08,.55,c,i%2*.55-.28,0,(i>>1)*.55-.28));box3(R2,1.1,.06,1.1,0x888888,0,0,0);const h=[.3,.7,.45,.9].map((v,i)=>box3(R2,.2,v,.2,0xff7744,i%2*.5-.25,v/2,(i>>1)*.5-.25));text(L,'গুণগত',P(0,.55,0));text(R2,'পরিমাণগত',P(0,1.1,0));return(t,s)=>h.forEach((m,i)=>m.scale.y=.85+.15*Math.sin(s*2+i))},.5],
['কাজভিত্তিক মানচিত্র (১–৪)','মৌজা, ভূসংস্থানিক, দেয়াল ও ভূচিত্রাবলি। ওপরে বৃহৎ স্কেল, নিচে ক্রমে ছোট।',(g,say)=>sheets(g,[['১. ক্যাডাস্ট্রাল/মৌজা',0xc9a66b,'১৬ বা ৩২ ইঞ্চিতে ১ মাইল'],['২. ভূসংস্থানিক',0x5c8c46,'১:২০,০০০ হলে বৈশিষ্ট্য ভালো বোঝা যায়'],['৩. দেয়াল',0x3377aa,'শ্রেণিকক্ষে ব্যবহার'],['৪. ভূচিত্রাবলি/এটলাস',0x885599,'খুব ছোট স্কেল, যেমন ১:১০,০০,০০০']],say),.45],
['কাজভিত্তিক মানচিত্র (৫–৯)','প্রাকৃতিক, ভূতাত্ত্বিক, জলবায়ু, উদ্ভিজ্জ ও মৃত্তিকা।',(g,say)=>sheets(g,[['৫. প্রাকৃতিক',0x6a9a4a,'পর্বত, মালভূমি, মরুভূমি, নদী, হ্রদ'],['৬. ভূতাত্ত্বিক',0x777777,'শিলার অবস্থান ও গঠন'],['৭. জলবায়ু',0x3388bb,'তাপ, চাপ, বায়ুপ্রবাহ, বৃষ্টি, আর্দ্রতা'],['৮. উদ্ভিজ্জ',0x2f7d32,'প্রাকৃতিক উদ্ভিদ'],['৯. মৃত্তিকা',0x8d5a3b,'মাটির ধরন; কৃষিবিদের কাজে লাগে']],say),.45],
['১০. সাংস্কৃতিক মানচিত্র','অর্থনৈতিক অবস্থা, রাষ্ট্রসীমা, ঐতিহাসিক স্থান, সমাজব্যবস্থা। পাঁচ ভাগ।',(g,say)=>sheets(g,[['ক. রাজনৈতিক',0xbb5555,'রাষ্ট্রসীমা, রাজধানী, শহর'],['খ. বণ্টন',0x3377aa,'জনসংখ্যা, শস্য, জীবজন্তু, শিল্প'],['গ. ঐতিহাসিক',0xaa8844,'ঐতিহাসিক স্থান ও স্থাপত্য'],['ঘ. সামাজিক',0x885599,'সমাজব্যবস্থা, প্রথা, বৈষম্য'],['ঙ. ভূমি ব্যবহার',0x55883c,'কোন ভূমি কোন কাজে, বা কোন কাজে উপযোগী']],say),.45],
['GPS','Global Positioning System: রিসিভার ভূ-উপগ্রহ থেকে তথ্য নিয়ে অবস্থান জানায়।',(g,say)=>{box3(g,2.4,.1,1.2,0x5c8c46,0,-.8,0);add(g,new T.ConeGeometry(.35,.8,20),0x8d6e53,.7,-.35,0);box3(g,.22,.4,.08,0x333333,-.3,-.5,.2);box3(g,.17,.18,.02,0x99ffcc,-.3,-.45,.25);const a=[0,1,2,3].map(i=>{const x=-1+i*.66,y=.65+(i%2)*.25,q=group(g,x,y);box3(q,.1,.1,.1,0xdddddd,0,0,0);box3(q,.36,.07,.02,0x3366ff,0,0,0);return P(x,y,0)});a.forEach(p=>line(g,[p,P(-.3,-.3,.2)],0x666688));const f=flow(g,8,(u,i)=>a[i%4].clone().lerp(P(-.3,-.3,.2),u),0xffdd33);return(t,s)=>{f(t);say(['অক্ষাংশ ও দ্রাঘিমাংশ','উচ্চতা ও দূরত্ব','উত্তর দিক, তারিখ ও সময়','জমির সীমানা ও দুর্যোগে সাহায্য'][Math.floor(s/2.5)%4])}},.15],
['GIS','Geographical Information System: কম্পিউটারে ভৌগোলিক তথ্য সংরক্ষণ, বিশ্লেষণ ও ব্যবস্থাপনা।',(g,say)=>sheets(g,[['পানি ব্যবস্থাপনা',0x2277bb],['টপোগ্রাফি',0x8d6e53],['ভূমি ব্যবহার',0x5cae4c],['যোগাযোগ',0x885599],['মৃত্তিকা',0xaa6644],['রাস্তা',0x555555]],say,true),.45]];
const N=[
'• সূত্র: ওরাকল বিসিএস, ভূগোল ও পরিবেশ, পৃ. ৩৫–৩৭।',
'• বর্ণনা: ১ ইঞ্চিতে ৪ মাইল, ১৬ ইঞ্চিতে ১ মাইল, ১ সেমিতে ১ হেক্টোমিটার। প্রথম সংখ্যা মানচিত্রের, দ্বিতীয়টি ভূমির দূরত্ব।\n• রেখাচিত্র: রেখাকে ইঞ্চি/সেমি ও ক্ষুদ্র অংশে ভাগ করে মান লেখা।\n• প্র.অ.: ভিন্ন দেশের ভিন্ন এককের অসুবিধা দূর করে। লব = মানচিত্রের দূরত্ব, হর = একই এককে ভূমির দূরত্ব।',
'• বৃহৎ: নাবিকদের চার্ট, বৈমানিকদের চার্ট, মৌজা/ক্যাডাস্ট্রাল।\n• ক্ষুদ্র: ভূচিত্রাবলি, দেয়াল মানচিত্র। পৃথিবী, মহাদেশ, দেশ দেখায়; বেশি কিছু দেখানো যায় না।\n⚠ যাচাই: বিমান চলাচলের চার্ট সাধারণত মাঝারি বা ক্ষুদ্র স্কেলের হয়।',
'• গুণগত: ভূতাত্ত্বিক, ভূসংস্থানিক, ভূমিরূপ, মৃত্তিকা, দেয়াল, ভূচিত্রাবলি, স্থানীয় বৈচিত্র্যসূচক, মৌজা।\n• পরিমাণগত: উত্তাপ, বৃষ্টিপাত, জনসংখ্যার বণ্টন ও ঘনত্ব, খনিজ, বনজ, শিল্পজ উৎপাদন।',
'• মৌজা: ফরাসি Cadastre (রেজিস্ট্রিকৃত সম্পত্তি) থেকে। ভূমি/বিল্ডিংয়ের মালিকানার নিখুঁত সীমানা; বৃহৎ স্কেল।\n• ভূসংস্থানিক = স্থানীয় বৈচিত্র্যসূচক। জরিপে তৈরি; প্রাকৃতিক ও সাংস্কৃতিক উপাদান। ব্রিটিশ ১:২৫,০০০–১:১,০০,০০০; আমেরিকা ১:৬২,৫০০ ও ১:১,২৫,০০০; বাংলাদেশ ব্রিটিশ স্কেল অনুসরণ করে।\n• দেয়াল: বিশ্ব, গোলার্ধ, দেশ বা মহাদেশ; স্কেল ভূসংস্থানিকের চেয়ে ছোট, এটলাসের চেয়ে বড়।\n• এটলাস: মানচিত্রের সমষ্টি। প্রাকৃতিক, জলবায়ু ও অর্থনৈতিক অঞ্চল; রং, আর পাহাড়চূড়া, নদী, রেলপথে প্রতীক।',
'• মৃত্তিকার গুণাগুণ থেকে কোথায় কোন ফসল হবে তা ঠিক করা যায়।',
'• সাংস্কৃতিকের ভাগ: রাজনৈতিক, বণ্টন, ঐতিহাসিক, সামাজিক, ভূমি ব্যবহার। সামাজিক মানচিত্র প্রথা, বৈষম্য ও জনসংখ্যার গবেষণায় লাগে।',
'• সুবিধা: মুহূর্তে অবস্থান, ঝামেলা ছাড়া জমি জরিপ, সময় বাঁচে, দুর্যোগে সাহায্য পাঠানো।\n• অসুবিধা: দাম বেশি, সহজলভ্য নয়, অনেকে চেনে না বা চালাতে পারে না, সনাতন পদ্ধতি না ছাড়ার প্রবণতা।\n• উঁচু পাহাড় বা ইমারতে সমস্যা হয়, সময় বেশি লাগে।\n• বইমতে মেঘমুক্ত আকাশ দরকার।\n⚠ যাচাই: সাধারণ মেঘে GPS সংকেত তেমন বাধা পায় না।',
'• স্থানিক সমস্যা চিহ্নিত করা, মানচিত্রায়ণ ও ভবিষ্যৎ পরিকল্পনা।\n• ১৯৬৪ সালে কানাডায় প্রথম; ১৯৮০ থেকে ব্যাপক ব্যবহার।\n• ভূমি ব্যবস্থাপনা, প্রাকৃতিক সম্পদ, পানি ও আঞ্চলিক গবেষণা, নগর পরিকল্পনা, জনসংখ্যা, পরিবহন ও যোগাযোগ।\n• এক মানচিত্রে বহু উপাত্ত দেখিয়ে উপযোগিতা বাড়ায়।'];
let read=false,box,R,scene,cam,root,anim,raf,i=0,rx,ry,zoom,play,t,s,last,live,info,cv,head;
function load(n){i=(n+S.length)%S.length;const[name,desc,build,tilt,light]=S[i];
  scene&&scene.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&(o.material.map&&o.material.map.dispose(),o.material.dispose())});
  scene=new T.Scene();root=group(scene);const amb=new T.AmbientLight(0xffffff,light?.18:.65);scene.add(amb);
  const l=light==='point'?new T.PointLight(0xffffff,1.5):new T.DirectionalLight(0xffffff,light?1.1:.55);if(light==='sun'){l.position.set(0,0,5);root.add(l)}else{if(!light)l.position.set(2,2,3);scene.add(l)}
  head.textContent=bn(i+1)+'/'+bn(S.length)+'  '+name;info.textContent=read?desc+'\n\n'+N[i]:desc;info.scrollTop=0;live.textContent='';anim=build(root,x=>{if(live.textContent!==x)live.textContent=x});rx=tilt??.3;ry=0;zoom=light==='point'?.7:.9;t=s=0;anim&&anim(0,0)}
function frame(now){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000||0);last=now;if(play){t+=dt;s+=dt;anim&&anim(t,s)}
  const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==Math.floor(w*R.getPixelRatio())||cv.height!==Math.floor(h*R.getPixelRatio()))R.setSize(w,h,false);cam.aspect=w/h;cam.position.z=Math.max(5.6,4.4/cam.aspect)/zoom;cam.updateProjectionMatrix();
  root.rotation.set(rx,ry,0);R.render(scene,cam)}
function close(){cancelAnimationFrame(raf);box.style.display='none'}
function init(){box=el('div','position:fixed;left:0;right:0;top:env(safe-area-inset-top,0px);bottom:env(safe-area-inset-bottom,0px);z-index:100;background:#06182b;color:#fff;display:flex;flex-direction:column;padding:8px',null,document.body);
  const top=el('div','display:flex;gap:8px;align-items:start',null,box);el('b','flex:1;font-size:15px',TITLE,top);el('button','','✕',top).onclick=close;
  const sel=el('select','margin-top:6px;padding:8px;font:inherit;border-radius:8px',null,box);S.forEach((x,k)=>el('option','',bn(k+1)+'. '+x[0],sel).value=k);sel.onchange=()=>load(+sel.value);
  head=el('div','margin-top:6px;font-weight:700',null,box);cv=el('canvas','flex:1;min-height:0;width:100%;touch-action:none',null,box);
  live=el('div','text-align:center;color:#ffdd66;min-height:22px',null,box);info=el('div','font-size:13px;line-height:1.5;max-height:22vh;overflow:auto;white-space:pre-line',null,box);
  const bar=el('div','display:flex;gap:6px;justify-content:center;padding-top:6px',null,box),go=n=>{load(n);sel.value=i};
  el('button','','‹ আগের',bar).onclick=()=>go(i-1);const pb=el('button','','',bar);el('button','','পরের ›',bar).onclick=()=>go(i+1);const nb=el('button','','📖 পড়া',bar);nb.onclick=()=>{read=!read;nb.textContent=read?'✕ পড়া':'📖 পড়া';info.style.maxHeight=read?'45vh':'22vh';info.textContent=read?S[i][1]+'\n\n'+N[i]:S[i][1];info.scrollTop=0};
  const set=v=>{play=v;pb.textContent=v?'⏸ থামাও':'▶ চালাও'};pb.onclick=()=>set(!play);set(!matchMedia('(prefers-reduced-motion:reduce)').matches);
  R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});R.setPixelRatio(Math.min(2,devicePixelRatio));cam=new T.PerspectiveCamera(35,1,.1,50);
  const f=new Map();let gap=0;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);f.set(e.pointerId,[e.clientX,e.clientY]);gap=0};cv.onpointerup=cv.onpointercancel=e=>{f.delete(e.pointerId);gap=0};
  cv.onpointermove=e=>{const p=f.get(e.pointerId);if(!p)return;if(f.size===1){ry+=(e.clientX-p[0])*.01;rx=Math.max(-1.5,Math.min(1.5,rx+(e.clientY-p[1])*.01))}f.set(e.pointerId,[e.clientX,e.clientY]);if(f.size===2){const[a,b]=[...f.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoom=Math.max(.6,Math.min(2.5,zoom*d/gap));gap=d}};
  load(0)}
const b=el('button','','🗺️',document.getElementById('side'));b.setAttribute('aria-label',TITLE);b.title=TITLE;
b.onclick=()=>{if(window.endQuiz)endQuiz();if(!box)init();else box.style.display='flex';cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(frame)};
})();
