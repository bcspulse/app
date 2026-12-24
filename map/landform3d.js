/* পৃথিবীর অক্ষরেখা, দ্রাঘিমারেখা ও গুরুত্বপূর্ণ রেখাসমূহ (3D) */
(function(){
const T=THREE,D=Math.PI/180,TITLE='পৃথিবীর গঠন, ভূমিরূপ ও নদী';
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const el=(t,c,x,p)=>{const e=document.createElement(t);if(c)e.style.cssText=c;if(x)e.textContent=x;if(p)p.append(e);return e};
const V=(la,lo,r=1)=>new T.Vector3(r*Math.cos(la*D)*Math.sin(lo*D),r*Math.sin(la*D),r*Math.cos(la*D)*Math.cos(lo*D));
const P=(x,y,z)=>new T.Vector3(x,y,z);
function line(g,pts,c,w){const m=w?new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),pts.length*3,w,6),new T.MeshBasicMaterial({color:c})):new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:c}));g.add(m);return m}
const lat=(g,a,c,w,r=1.003)=>line(g,Array.from({length:73},(_,i)=>V(a,i*5,r)),c,w);
const lon=(g,o,c,w,r=1.003)=>line(g,Array.from({length:37},(_,i)=>V(i*5-90,o,r)),c,w);
function text(g,s,p,c='#fff'){const k=document.createElement('canvas'),x=k.getContext('2d'),f='bold 40px sans-serif';x.font=f;k.width=x.measureText(s).width+20;k.height=60;x.font=f;x.lineWidth=7;x.strokeStyle='#000';x.fillStyle=c;x.textBaseline='middle';x.strokeText(s,10,30);x.fillText(s,10,30);
  const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(k),depthTest:false}));sp.scale.set(k.width/450,60/450,1);sp.position.copy(p);g.add(sp);return sp}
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
const S=[
['পৃথিবীর অভ্যন্তর','ব্যাসার্ধের অনুপাতে কাটা গোলক। ভূত্বক এত পাতলা যে সরু রেখার মতো।',g=>{const U=1.25/6371;[[1216,0xfff1a0,'অন্তঃকেন্দ্র ১,২১৬ কিমি'],[3486,0xffa226,'তরল বহিঃকেন্দ্র ২,২৭০ কিমি'],[5671,0xc4432b,'নিম্ন গুরুমণ্ডল'],[6351,0xe06a3a,'ঊর্ধ্ব গুরুমণ্ডল (৭০০ কিমি পর্যন্ত)'],[6371,0x6b4a2f,'ভূত্বক গড় ২০ কিমি']].forEach(([r,c,n],i,l)=>{const R2=r*U,q=i?l[i-1][0]*U:0;for(const a of[0,-Math.PI/2]){const m=add(g,new T.RingGeometry(q,R2,48,1,-Math.PI/2,Math.PI),c);m.rotation.y=a;if(a)m.scale.x=1}text(g,n,P(.72,-1+i*.47+(i>3?.05:0),.75))});
  add(g,new T.SphereGeometry(1.251,48,32,Math.PI,Math.PI*1.5),0x2f7fb5)},.25],
['শিলার তিন শ্রেণি','নিচের গলিত ম্যাগমা ঠান্ডা হয়ে আগ্নেয়, পলি জমে পাললিক, চাপ ও তাপে রূপান্তরিত শিলা।',g=>{box3(g,2,.3,1,0xff6a1a,0,-.95,0);box3(g,2,.35,1,0x555a63,0,-.62,0);for(let i=0;i<5;i++)box3(g,2,.1,1,i%2?0x9a7bb0:0x7d5f96,0,-.39+i*.1,0);for(let i=0;i<5;i++)box3(g,2,.12,1,i%2?0xd9b46a:0xc2954f,0,.13+i*.12,0);for(let i=0;i<14;i++)dot(g,P(-.9+i*.137,.14+(i*7%5)*.12,.51),0xffffff,.025);
  text(g,'পাললিক (স্তর ও জীবাশ্ম)',P(0,.85,.55));text(g,'রূপান্তরিত',P(0,-.2,.6));text(g,'আগ্নেয়',P(0,-.62,.6));text(g,'ম্যাগমা',P(0,-.95,.6));return flow(g,10,u=>P(1.15,-.95+u*1.6,0),0xff8833,.035)},.15],
['ভঙ্গিল পর্বত','দুই পাশের চাপে কোমল পাললিক শিলায় ভাঁজ পড়ে।',g=>{const f=(x,z,t)=>{const k=.5-.5*Math.cos(t*.6);return k*.42*Math.cos(x*7)*bump(x,.8)+k*.25*bump(x,.6)-.05};const u=land(g,f,(x,z,y)=>green(y));const a=[-1,1].map(s=>{const h=new T.ArrowHelper(P(-s,0,0),P(s*1.75,.1,0),.4,0xffdd44,.14,.1);g.add(h);return[h,s]});text(g,'চাপ → ভাঁজ ← চাপ',P(0,.95,0));return t=>{u(t);a.forEach(([h,s])=>h.position.x=s*(1.75-.15*(.5-.5*Math.cos(t*.6))))}},.5],
['আগ্নেয় পর্বত','উদগিরিত লাভা ও ছাই জমে মোচাকৃতি পর্বত।',g=>{land(g,(x,z)=>{const r=Math.hypot(x,z);return r<.13?.62-(.13-r):Math.max(-.2,.75-r)-.0},(x,z,y)=>y>.55?0xff5522:y>.15?0x5b4a44:0x6b8f46);text(g,'জ্বালামুখ',P(0,1.15,0));return flow(g,40,(u,i)=>P(Math.cos(i*2.4)*u*.45,.6+1.6*u-1.7*u*u,Math.sin(i*2.4)*u*.45),0xffaa22,.03)},.4],
['চ্যুতি-স্তূপ পর্বত','ফাটল বরাবর কোনো অংশ উপরে ওঠে, কোনো অংশ নিচে নামে।',g=>{const B=[-1,0,1].map(i=>{const q=group(g,i*.75);for(let k=0;k<5;k++)box3(q,.7,.18,1.2,[0x6b4a2f,0x8d6e53,0xc2954f,0x9a7bb0,0x5cae4c][k],0,-.55+k*.18,0);return q});text(g,'স্তূপ পর্বত',P(0,1,0));text(g,'গ্রস্ত (নেমে যাওয়া) অংশ',P(.95,-.95,.6));return t=>{const k=.5-.5*Math.cos(t*.7);B[1].position.y=.45*k;B[0].position.y=B[2].position.y=-.2*k}},.35],
['ল্যাকোলিথ পর্বত','ম্যাগমা বের হতে না পেরে নিচে জমে; উপরের ভূত্বক গম্বুজের মতো ফুলে ওঠে। শৃঙ্গ থাকে না।',g=>{const m=add(g,new T.SphereGeometry(.6,40,20,0,Math.PI*2,0,Math.PI/2),0xff6a1a,0,-.35,0);const c=add(g,new T.SphereGeometry(.78,40,20,0,Math.PI*2,0,Math.PI/2),0x7a9a4a,0,-.35,0,.45);box3(g,2.4,.5,1.4,0x8d6e53,0,-.6,0,.6);box3(g,.1,.5,.1,0xff6a1a,0,-.6,0);text(g,'গম্বুজ আকৃতি',P(0,.75,0));text(g,'ম্যাগমা',P(0,-.2,.7));return t=>{const k=.2+.8*(.5-.5*Math.cos(t*.6));m.scale.y=c.scale.y=k}},.3],
['পর্বত, মালভূমি, সমভূমি','উচ্চতার তুলনা (উচ্চতা বাড়িয়ে দেখানো)। পর্বত ১,০০০ মিটারের বেশি; মালভূমি উপরে সমতল, ঢাল খাড়া।',g=>{land(g,(x,z)=>x<-.45?.85*bump(x+.85,.06)*(.8+.2*Math.cos(z*6)):x<.5?.38*Math.min(1,(x+.45)*9,(.5-x)*9)+.02*Math.sin(x*20):0,(x,z,y)=>x>.5?0x5cae4c:green(y));text(g,'পর্বত',P(-.85,1.05,0));text(g,'মালভূমি',P(0,.65,0));text(g,'সমভূমি',P(.95,.25,0))},.4],
['নদীর তিন গতি','ঊর্ধ্বগতিতে ক্ষয়, মধ্যগতিতে বিস্তার ও সঞ্চয় শুরু, নিম্নগতিতে ব-দ্বীপ।',g=>{const rz=x=>x<-.4?0:.3*Math.sin((x+.4)*5),base=x=>x<-.4?(-.4-x)*.55:0;land(g,(x,z)=>x>1?-.2:base(x)+(x<-.4?Math.abs(z)*.45*(-x-.4):0)+(Math.abs(z-rz(x))<(x<-.4?.04:.04+(x+.4)*.07)?-.04:.02),(x,z,y)=>x>1?0x1f6fb2:Math.abs(z-rz(x))<(x<-.4?.05:.04+(x+.4)*.07)?0x39a7e8:green(y),2.8);text(g,'ঊর্ধ্বগতি',P(-1,.95,0));text(g,'মধ্যগতি',P(0,.4,0));text(g,'নিম্নগতি',P(.85,.4,0));return flow(g,30,u=>{const x=-1.4+2.6*u;return P(x,base(x)+.03,rz(x))})},.65],
['V উপত্যকা ও গিরিখাত','ঊর্ধ্বগতিতে পাশের চেয়ে নিচের দিকে ক্ষয় বেশি, তাই V আকৃতি ক্রমশ গভীর হয়।',g=>{const d=t=>.25+.65*(.5-.5*Math.cos(t*.5));const u=land(g,(x,z,t)=>.55-d(t)*Math.max(0,1-Math.abs(x)/(.25+.3*(1-d(t)))),(x,z,y)=>Math.abs(x)<.05?0x39a7e8:y<.2?0x8d5a3b:y<.45?0xb98a55:0x6b8f46);const f=flow(g,14,u2=>P(0,.6-d(t),-.8+1.6*u2));text(g,'নিম্নক্ষয়',P(0,1,0));return x=>{u(x);f(x)}},.45],
['জলপ্রপাত','উপরের কঠিন শিলা টিকে থাকে, নিচের নরম শিলা বেশি ক্ষয় হয়; পানি খাড়া নিচে পড়ে।',g=>{box3(g,1.3,.3,.9,0x555a63,-.65,.35,0);const s=box3(g,1.3,.75,.9,0xd9b46a,-.65,-.17,0);box3(g,2.6,.2,.9,0x6b4a2f,0,-.65,0);box3(g,1.2,.06,.9,0x39a7e8,.65,-.52,0,.8);text(g,'কঠিন শিলা',P(-.9,.38,.55));text(g,'নরম শিলা',P(-.9,-.15,.55));const f=flow(g,60,(u,i)=>{const z=(i%5-2)*.09;return u<.4?P(-1.3+u*3.25,.53,z):P((u-.4)*.6,.53-Math.pow((u-.4)/.6,2)*1.02,z)});return t=>{f(t);const k=1-.25*(.5-.5*Math.cos(t*.4));s.scale.x=k;s.position.x=-1.3+.65*k}},.2],
['পলল পাখা ও পাদদেশীয় সমভূমি','পাহাড় থেকে হঠাৎ সমভূমিতে নেমে নদী হাতপাখার মতো পলি বিছায়।',g=>{const u=land(g,(x,z,t)=>x<-.3?(-.3-x)*(.55+Math.min(.5,Math.abs(z))):0,(x,z,y,t)=>{const dx=x+.3;return dx>0&&Math.hypot(dx,z)<.15+1.1*(.5-.5*Math.cos((t||0)*.5))&&Math.abs(Math.atan2(z,dx))<1?0xe3c27a:dx<=0&&Math.abs(z)<.05?0x39a7e8:green(y)});text(g,'পাহাড়',P(-1.1,.85,0));text(g,'পলল পাখা',P(.45,.25,0));return u},.75],
['প্লাবন সমভূমি','বর্ষায় দুই কূল ডোবে; পানি নামলে পলি থেকে যায়। বছরের পর বছরে সমভূমি গড়ে ওঠে।',g=>{land(g,(x,z)=>-.12*bump(z,.03)+.07*bump(Math.abs(z)-.24,.004),(x,z,y)=>y<-.04?0x2b8fd0:y>.03?0xc2954f:0x5cae4c);const w=box3(g,2.58,.02,1.58,0x5fb8ee,0,-.1,0,.6);const l=text(g,'',P(0,.6,0));text(g,'প্রাকৃতিক বাঁধ',P(-.8,.25,.3));const a=text(g,'বর্ষা: প্লাবন',P(0,.65,0)),b=text(g,'শুষ্ক সময়: পলি থেকে যায়',P(0,.65,0));return t=>{const k=.5-.5*Math.cos(t*.7);w.position.y=-.08+.19*k;a.visible=k>.5;b.visible=!a.visible}},.55],
['ব-দ্বীপ','মোহনায় স্রোত কমে পলি জমে; নদী শাখায় ভাগ হয়ে ত্রিকোণ ভূমি বেষ্টন করে সাগরে পড়ে।',g=>{const br=x=>x<-.3?[0]:[-.75,0,.75].map(k=>k*(x+.3)*.8),wet=(x,z)=>br(x).some(c=>Math.abs(z-c)<.045);const u=land(g,(x,z,t)=>{const dx=x+.3,L=.25+1*(.5-.5*Math.cos((t||0)*.45));return dx<=0?(wet(x,z)?-.03:.05):dx<L&&Math.abs(z)<dx*.75+.08?(wet(x,z)?-.03:.03):-.12},(x,z,y)=>y<-.08?0x1f6fb2:y<0?0x39a7e8:x<-.3?0x5cae4c:0xd9c27a);text(g,'নদী',P(-1,.3,0));text(g,'ব-দ্বীপ',P(.3,.4,0));text(g,'সাগর',P(1.1,.2,0));const f=flow(g,24,(v,i)=>{const x=-1.3+2.1*v,b=br(x);return P(x,.06,b[i%b.length])});return t=>{u(t);f(t)}},.8]];
const N=[
'• ভূত্বক: গড় ২০ কিমি; মহাদেশের নিচে ৩৫, সমুদ্রের নিচে ৫ কিমি। উপরের স্তর সিয়াল (সিলিকন, অ্যালুমিনিয়াম)।\n• গুরুমণ্ডল: প্রায় ২,৮৮৫ কিমি পর্যন্ত।\n• কেন্দ্রমণ্ডল: ৩,৪৮৬ কিমি, প্রধানত লোহা ও নিকেল।\n⚠ যাচাই: বইয়ে গুরুমণ্ডল মূলত ব্যাসল্টে গঠিত লেখা; আসলে প্রধানত পেরিডোটাইট। ব্যাসল্ট সমুদ্রতলের ভূত্বকের শিলা।',
'• আগ্নেয় (ব্যাসল্ট, গ্রানাইট): স্ফটিকাকার, শক্ত, জীবাশ্ম নেই।\n• পাললিক (বেলেপাথর, চুনাপাথর, কয়লা, শেল): স্তরীভূত, নরম, জীবাশ্ম থাকে।\n• রূপান্তর: চুনাপাথর→মার্বেল, বেলেপাথর→কোয়ার্টজাইট, শেল→স্লেট, গ্রানাইট→নিস, কয়লা→গ্রাফাইট।',
'• উদাহরণ: হিমালয়, আল্পস, রকি, আন্দিজ।',
'• উদাহরণ: ভিসুভিয়াস, কিলিমানজারো, ফুজিয়ামা, পিনাটুবো।\n⚠ যাচাই: কিলিমানজারো তানজানিয়ায়, বইয়ে কেনিয়া লেখা।',
'• উদাহরণ: বিন্ধ্যা, সাতপুরা, ব্ল্যাক ফরেস্ট, লবণ পর্বত।',
'• উদাহরণ: যুক্তরাষ্ট্রের হেনরি পর্বত।',
'• মালভূমি: পর্বতমধ্যবর্তী (তিব্বত), পাদদেশীয় (কলোরাডো, পাতাগোনিয়া), মহাদেশীয় (স্পেন, অস্ট্রেলিয়া)।\n• সমভূমি: ক্ষয়জাত (ফিনল্যান্ড, সাইবেরিয়া) ও সঞ্চয়জাত (প্লাবন, ব-দ্বীপ, হিমবাহ)।',
'• উৎস, মোহনা, খাঁড়ি, দোয়াব, সংগম।\n• উপনদী: তিস্তা, করতোয়া (যমুনার)। শাখানদী: কুমার, গড়াই (পদ্মার)।\n• ধীর পরিবর্তন: বিচূর্ণীভবন ও ক্ষয়, অপসারণ, নগ্নীভবন, অবক্ষেপণ।',
'• গিরিখাত: সিন্ধু। ক্যানিয়ন: শুষ্ক অঞ্চলের গভীর খাত, যেমন গ্র্যান্ড ক্যানিয়ন।\n⚠ যাচাই: গ্র্যান্ড ক্যানিয়ন প্রায় ৪৪৬ কিমি দীর্ঘ ও ২৯ কিমি পর্যন্ত চওড়া; বইয়ের "১৩৭–১৫৭ মিটার বিস্তৃত" ঠিক নয়।',
'• উদাহরণ: নায়াগ্রা।\n⚠ যাচাই: নায়াগ্রা জলপ্রপাত নায়াগ্রা নদীতে; বইয়ে সেন্ট লরেন্স লেখা।',
'• পানি বেশি শোষিত হলে পলল কোণ, কম হলে পলল পাখা।\n• রংপুর ও দিনাজপুরের বেশির ভাগ পাদদেশীয় পলল সমভূমি।',
'• বাংলাদেশের অধিকাংশ পদ্মা, যমুনা, মেঘনার প্লাবন সমভূমি।\n• অশ্বখুরাকৃতি হ্রদ, বালুচর, প্রাকৃতিক বাঁধ।',
'• হুগলি থেকে মেঘনা পর্যন্ত গঙ্গা-পদ্মার বিখ্যাত ব-দ্বীপ।'];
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
const b=el('button','','⛰️',document.getElementById('side'));b.setAttribute('aria-label',TITLE);b.title=TITLE;
b.onclick=()=>{if(window.endQuiz)endQuiz();if(!box)init();else box.style.display='flex';cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(frame)};
})();
