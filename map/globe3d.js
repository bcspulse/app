/* পৃথিবীর অক্ষরেখা, দ্রাঘিমারেখা ও গুরুত্বপূর্ণ রেখাসমূহ (3D) */
(function(){
const T=THREE,D=Math.PI/180,TITLE='পৃথিবীর অক্ষরেখা, দ্রাঘিমারেখা ও গুরুত্বপূর্ণ রেখাসমূহ';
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
/* প্রতিটি দৃশ্য: [নাম, বর্ণনা, তৈরি(root) → অ্যানিমেশন(সময়), হেলানো] */
const S=[
['অক্ষাংশ: কৌণিক দূরত্ব','কেন্দ্রে নিরক্ষীয় তলের সঙ্গে যে কোণ, সেটিই অক্ষাংশ (০° থেকে ৯০° উ. বা দ.)।',g=>{ball(g,1,.22);axis(g);[-60,-30,0,30,60].forEach(a=>{lat(g,a,a?0xffffff:0xff4444,.006);line(g,[P(0,0,0),V(a,90)],0xffcc00,.007);text(g,bn(Math.abs(a))+'°'+(a>0?' উ.':a<0?' দ.':''),V(a,90,1.22))});const d=dot(g,V(0,90));return t=>{const a=75*Math.sin(t*.6);d.position.copy(V(a,90))}},0],
['নিরক্ষীয় তল ও মেরু','পৃথিবীর কেন্দ্র দিয়ে যাওয়া নিরক্ষীয় তল থেকে দুই মেরুর কৌণিক দূরত্ব ৯০°।',g=>{ball(g,1,.18);axis(g);const d=new T.Mesh(new T.CircleGeometry(1,64),new T.MeshBasicMaterial({color:0xffaa33,transparent:true,opacity:.45,side:2,depthWrite:false}));d.rotation.x=-Math.PI/2;g.add(d);lat(g,0,0xff4444,.01);line(g,Array.from({length:19},(_,i)=>V(i*5,40,.45)),0x66ff88,.01);line(g,[V(0,40),P(0,0,0),P(0,1,0)],0x66ff88,.008);text(g,'৯০°',V(45,40,.62));text(g,'নিরক্ষীয় তল ০°',V(0,-35,.6))}],
['অক্ষরেখা ও দ্রাঘিমারেখা','পূর্ব-পশ্চিমে বৃত্ত: অক্ষরেখা। মেরু থেকে মেরু অর্ধবৃত্ত: দ্রাঘিমারেখা (এখানে ১৫° পরপর)।',g=>{ball(g);grid(g);lon(g,0,0x66ff88,.012,1.01);major(g);axis(g);text(g,'মূল মধ্যরেখা ০°',V(35,0,1.2));return (t,s)=>{g.rotation.y=s*.25}}],
['গুরুত্বপূর্ণ রেখাসমূহ','বাংলাদেশের মাঝখান দিয়ে কর্কটক্রান্তি গেছে। মূল মধ্যরেখা লন্ডনের গ্রিনিচ দিয়ে।',g=>{const e=group(g);ball(e);major(e,1);lon(e,0,0x66ff88,.012,1.01);dot(e,V(51.5,0));text(e,'গ্রিনিচ',V(51.5,0,1.15));dot(e,V(23.7,90.4));text(e,'ঢাকা',V(18,90.4,1.15));axis(e);return (t,s)=>{e.rotation.y=-.5-.6*Math.sin(s*.25)}}],
['দ্রাঘিমা: কৌণিক দূরত্ব','মূল মধ্যরেখা থেকে পূর্বে ০°–১৮০° এবং পশ্চিমে ০°–১৮০°।',g=>{ball(g,1,.15);lat(g,0,0xff4444,.008);lon(g,0,0x66ff88,.012);for(let o=-160;o<=180;o+=20){line(g,[P(0,0,0),V(0,o)],o<0?0xff99cc:o%180?0xffcc00:0x66ff88);text(g,bn(Math.abs(o))+'°'+(o%180?(o>0?' পূ.':' প.'):''),V(0,o,1.25))}},.7],
['দ্রাঘিমা ও সময়','১° = ৪ মিনিট, ১৫° = ১ ঘণ্টা। পূর্বে সময় এগিয়ে থাকে।',(g,say)=>{const e=group(g);ball(e);for(let o=0;o<360;o+=30)lon(e,o,0x88aacc);lat(e,0,0xff4444,.008);lon(e,0,0x66ff88,.014,1.01);lon(e,90,0xffcc00,.014,1.01);text(e,'গ্রিনিচ ০°',V(12,0,1.2));text(e,'ঢাকা অঞ্চল ৯০° পূ.',V(30,90,1.2));text(g,'☀ দুপুর ১২টা',P(0,0,1.75),'#ffdd44');return (t,s)=>{e.rotation.y=s*.3;const h=o=>{const m=Math.round(((12+(o+s*.3/D)/15)%24)*60)%1440;return bn(Math.floor(m/60))+':'+bn(String(m%60).padStart(2,'0'))};say('গ্রিনিচ '+h(0)+'  |  ৯০° পূ. '+h(90)+' (২৪ ঘণ্টার ঘড়ি)')}},1.3],
['আন্তর্জাতিক তারিখ রেখা','মোটামুটি ১৮০° দ্রাঘিমা বরাবর, দেশ ও দ্বীপ এড়াতে আঁকাবাঁকা (আনুমানিক)। পশ্চিমে পার হলে একদিন যোগ, পূর্বে পার হলে একদিন বাদ।',r=>{const g=group(r);ball(g);grid(g);lon(g,180,0xffffff);line(g,[[75,180],[65,191],[52,170],[48,180],[5,180],[3,210],[-10,210],[-15,187.5],[-45,187.5],[-52,180],[-75,180]].flatMap(([a,o],i,l)=>{const n=l[i+1];return n?Array.from({length:8},(_,k)=>V(a+(n[0]-a)*k/8,o+(n[1]-o)*k/8,1.012)):[V(a,o,1.012)]}),0xff55ff,.012);text(g,'এশিয়ার দিক',V(25,150,1.2));text(g,'আমেরিকার দিক',V(25,212,1.2));g.rotation.y=Math.PI}],
['প্রতিপাদ স্থান','কেন্দ্র ভেদ করে ঠিক বিপরীত বিন্দু: অক্ষাংশ সমান কিন্তু উল্টো দিকের, দ্রাঘিমার পার্থক্য ১৮০°। ঢাকার প্রতিপাদ চিলির কাছে প্রশান্ত মহাসাগরে।',g=>{const e=group(g);ball(e,1,.25);grid(e);const a=V(23.8,90.4),b=a.clone().negate();line(e,[a,b],0xffcc00,.012);dot(e,a);dot(e,b,0x66ff88);text(e,'ঢাকা ২৩.৮° উ. ৯০.৪° পূ.',a.clone().multiplyScalar(1.2));text(e,'২৩.৮° দ. ৮৯.৬° প.',b.clone().multiplyScalar(1.2));return (t,s)=>{e.rotation.y=s*.25}}],
['পৃথিবীর চাপা আকৃতি','ঘূর্ণনের ফলে নিরক্ষীয় অংশ স্ফীত, মেরু চাপা। আসল ব্যাস ১২,৭৫৬ ও ১২,৭১৪ কি.মি. (পার্থক্য খুব কম; এখানে বোঝাতে বাড়িয়ে দেখানো)।',g=>{const e=group(g);ball(e);grid(e);lat(e,0,0xff4444,.012);axis(g);return (t,s)=>{e.rotation.y=s*2;const k=.09*(1-Math.cos(s*.8));e.scale.set(1+k/2,1-k,1+k/2)}}],
['ফেরেলের সূত্র','ঘূর্ণনের কারণে বায়ু উত্তর গোলার্ধে ডানে, দক্ষিণ গোলার্ধে বামে বেঁকে যায়। সাদা: সোজা পথ, হলুদ: বাঁকা পথ।',g=>{ball(g);lat(g,0,0xff4444,.008);const M=[];[[30,0,-1],[30,60,1],[-30,0,-1],[-30,-60,1]].forEach(([a,b,k])=>[-30,30].forEach(o=>{const f=u=>V(a+(b-a)*u,o+k*28*u*u,1.02);line(g,[0,.25,.5,.75,1].map(u=>V(a+(b-a)*u,o,1.01)),0xffffff);line(g,Array.from({length:21},(_,i)=>f(i/20)),0xffcc00,.009);M.push([dot(g,f(0),0xffff66,.035),f])}));text(g,'উত্তরে ডানে',V(48,0,1.25));text(g,'দক্ষিণে বামে',V(-48,0,1.25));return t=>M.forEach(([m,f])=>m.position.copy(f((t*.3)%1)))}],
['দিন ও রাত','পৃথিবী ২৪ ঘণ্টায় পশ্চিম থেকে পূর্বে ঘোরে। আলো পড়া অর্ধেকে দিন, অন্য অর্ধেকে রাত।',g=>{const e=group(g);ball(e);grid(e);const p=dot(e,V(0,0,1.08),0xff5533,.07);[['মধ্যাহ্ন',0],['সন্ধ্যা',90],['মধ্যরাত্রি',180],['প্রভাত',270]].forEach(([n,o])=>text(g,n,V(0,o,1.35)));text(g,'☀ সূর্যরশ্মি',P(0,0,1.9),'#ffdd44');for(let x=-.8;x<1;x+=.4)g.add(new T.ArrowHelper(P(0,0,-1),P(x,0,1.75),.55,0xffdd44,.12,.08));return (t,s)=>{e.rotation.y=s*.5}},1.45,'sun'],
['অক্ষের হেলানো অবস্থা','মেরুরেখা কক্ষপথের লম্ব থেকে ২৩.৫° হেলে, কক্ষতলের সঙ্গে ৬৬.৫° কোণ করে।',g=>{const e=group(g);e.rotation.z=23.5*D;const s0=group(e);ball(s0);grid(s0);lat(s0,0,0xff4444,.01);axis(e);line(g,[P(0,-1.5,0),P(0,1.5,0)],0x66ff88);line(g,[P(-1.7,0,0),P(1.7,0,0)],0xffcc00,.012);text(g,'কক্ষতল',P(1.6,-.15,0));text(g,'২৩.৫°',V(78,-90,1.3));text(g,'৬৬.৫°',P(-1.25,.45,0));return (t,s)=>{s0.rotation.y=s*.6}},0],
['লম্ব ও তির্যক রশ্মি','একই পরিমাণ রশ্মি লম্বভাবে কম জায়গায় পড়ে, তাই বেশি গরম। ৩০° কোণে পড়লে দ্বিগুণ জায়গায় ছড়ায়।',g=>{const sq=(x,w,c)=>{const m=new T.Mesh(new T.PlaneGeometry(w,.6),new T.MeshBasicMaterial({color:c,side:2}));m.rotation.x=-Math.PI/2;m.position.set(x,-.6,0);g.add(m)};sq(-.9,.6,0xff5522);sq(.49,1.2,0xffaa55);const A=[];[0,1,2,3].forEach(i=>{const a=P(-1.17+i*.18,1,0),b=P(-1.17+i*.18,-.6,0),c=P(-.05+i*.36,-.6,0),d=c.clone().add(P(1.2,1.2*Math.tan(30*D),0));[[a,b],[d,c]].forEach(([p,q])=>{line(g,[p,q],0xffdd44,.007);A.push([dot(g,p,0xffffff,.03),p,q])})});text(g,'লম্ব: ৯০°',P(-.9,-.85,0));text(g,'তির্যক: ৩০°',P(.49,-.85,0));return t=>A.forEach(([m,p,q])=>m.position.lerpVectors(p,q,(t*.6)%1))},.35],
['পরিক্রমণ ও ঋতু','অক্ষ সবসময় একই দিকে হেলে থাকে, তাই উত্তর ও দক্ষিণ গোলার্ধে ঋতু উল্টো। দূরত্ব ও আকার স্কেল অনুযায়ী নয়।',(g,say)=>{ball(g,.28,1,0xffcc22).material.emissive.set(0xffaa00);const R=1.6,at=a=>P(R*Math.cos(a),0,-R*Math.sin(a));line(g,Array.from({length:97},(_,i)=>at(i*Math.PI/48)),0x88aacc);['২১ জুন','২৩ সেপ্টেম্বর','২২ ডিসেম্বর','২১ মার্চ'].forEach((n,i)=>text(g,n,at(i*Math.PI/2).multiplyScalar(1.12).add(P(0,.42,0))));const e=group(g);e.rotation.z=23.5*D;const b=group(e);ball(b,.26);lat(b,0,0xff4444,0,.262);for(let o=0;o<360;o+=45)lon(b,o,0xaaccee,0,.262);line(e,[P(0,-.42,0),P(0,.42,0)],0xffffff,.008);
  return (t,s)=>{const a=(s*.25)%(2*Math.PI);e.position.copy(at(a));b.rotation.y=s*3;say(['উত্তরে গ্রীষ্ম, দক্ষিণে শীত','উত্তরে শরৎ, দক্ষিণে বসন্ত','উত্তরে শীত, দক্ষিণে গ্রীষ্ম','উত্তরে বসন্ত, দক্ষিণে শরৎ'][Math.round(a/(Math.PI/2))%4])}},.6,'point']];
const N=[
`• অক্ষ (মেরুরেখা): কেন্দ্র দিয়ে উত্তর-দক্ষিণে কল্পিত রেখা; দুই প্রান্ত সুমেরু ও কুমেরু।
• নিরক্ষরেখা (বিষুবরেখা, মহাবৃত্ত) পৃথিবীকে উত্তর ও দক্ষিণ গোলার্ধে ভাগ করে।
• অক্ষাংশ: নিরক্ষরেখা থেকে উত্তর বা দক্ষিণে কৌণিক দূরত্ব। সমান অক্ষাংশের রেখাই অক্ষরেখা (সমাক্ষরেখা)।
• ১° = ৬০ মিনিট, ১ মিনিট = ৬০ সেকেন্ড।`,
`অক্ষাংশ নির্ণয়
• ধ্রুবতারা (শুধু উত্তর গোলার্ধে): ধ্রুবতারার উন্নতি = অক্ষাংশ। নিরক্ষরেখায় ০°, সুমেরুতে ৯০°।
• সেক্সট্যান্টে মধ্যাহ্ন সূর্যের উন্নতি মাপা হয়। বিষুবলম্ব: সেদিন সূর্য যে অক্ষাংশে লম্ব।
• স্থান ও বিষুবলম্ব একই গোলার্ধে: অক্ষাংশ = (৯০° − উন্নতি) + বিষুবলম্ব। বিপরীত গোলার্ধে: বিয়োগ। (দুপুরের সূর্য নিরক্ষরেখার দিকে দেখা গেলে।)
⚠ যাচাই: বইয়ের উদাহরণে (দক্ষিণ গোলার্ধ, উন্নতি ৫০°, বিষুবলম্ব ১২° দ.) উত্তর ২৮° দ. লেখা। হিসাবে হয় ৪০° + ১২° = ৫২° দ.।`,
`• দ্রাঘিমারেখা: মেরু থেকে মেরু পর্যন্ত কল্পিত অর্ধবৃত্ত।
• লন্ডনের কাছে গ্রিনিচ মানমন্দিরের উপর দিয়ে যাওয়া রেখা মূল মধ্যরেখা (০°)।
• দ্রাঘিমা: মূল মধ্যরেখা থেকে পূর্ব বা পশ্চিমে কৌণিক দূরত্ব, ১৮০° পর্যন্ত।`,
`• কর্কটক্রান্তি ২৩.৫° উ. (বাংলাদেশের উপর দিয়ে গেছে), মকরক্রান্তি ২৩.৫° দ.।
• সুমেরুবৃত্ত ৬৬.৫° উ., কুমেরুবৃত্ত ৬৬.৫° দ.।
• সূর্য শুধু দুই ক্রান্তির মাঝের অঞ্চলে লম্বভাবে কিরণ দিতে পারে।`,
`দ্রাঘিমা নির্ণয়
• স্থানীয় সময়ের পার্থক্য থেকে: প্রতি ৪ মিনিটে ১°। দুপুর ১২টার স্থান থেকে ১০° পূর্বে ১২:৪০, ১০° পশ্চিমে ১১:২০।
• গ্রিনিচের সময়ের সঙ্গে তুলনা করে।
• ১৮০° পূর্ব ও ১৮০° পশ্চিম একই রেখা।`,
`• ৩৬০° ÷ ২৪ ঘণ্টা: ১৫° = ১ ঘণ্টা, ১° = ৪ মিনিট, দ্রাঘিমার ১ মিনিট = সময়ের ৪ সেকেন্ড।
• স্থানীয় সময়: সূর্য মাথার উপরে এলে সেখানে দুপুর ১২টা।
• প্রমাণ সময়: দেশের মাঝের দ্রাঘিমা ধরে ঠিক করা একটি সময়। বড় দেশে একাধিক।
• বাংলাদেশ ৯০° পূ.: গ্রিনিচের চেয়ে ৬ ঘণ্টা (৩৬০ মিনিট) এগিয়ে।
⚠ যাচাই: বইয়ে যুক্তরাষ্ট্রে ৪টি ও কানাডায় ৫টি প্রমাণ সময় লেখা। ৪টি শুধু যুক্তরাষ্ট্রের মূল ভূখণ্ডের হিসাব; কানাডায় ৬টি।`,
`• ১৮৮৪ সালে ওয়াশিংটনের সম্মেলনে ১৮০° দ্রাঘিমা ধরে স্থির করা হয়।
• পশ্চিমগামী যান একদিন যোগ করে, পূর্বগামী যান একদিন বাদ দেয়।
• সাইবেরিয়ার পূর্বাংশ, অ্যালিউসিয়ান, ফিজি, চ্যাথাম ইত্যাদি এড়াতে রেখা বাঁকানো।
• উদাহরণ: গ্রিনিচে ১৬ ডিসেম্বর সকাল ৬টা হলে ১৮০° পূ. হিসাবে ১৬ তারিখ সন্ধ্যা ৬টা, ১৮০° প. হিসাবে ১৫ তারিখ সন্ধ্যা ৬টা।`,
`• ভূকেন্দ্রভেদী ব্যাসের অপর প্রান্ত হলো প্রতিপাদ স্থান।
• দ্রাঘিমার পার্থক্য ১৮০°, তাই সময়ের পার্থক্য ১২ ঘণ্টা।
• ঢাকার প্রতিপাদ চিলির কাছে প্রশান্ত মহাসাগরে।`,
`আহ্নিক গতির প্রমাণ
• মহাকাশযান থেকে তোলা ছবি।
• ঘূর্ণনে কেন্দ্রবিমুখী প্রভাবে মেরু চাপা, মাঝখান স্ফীত (নিউটন)।
• পর্যায়ক্রমে দিন ও রাত।
• বায়ু ও স্রোতের বেঁকে যাওয়া (ফেরেলের সূত্র)।`,
`• বায়ু ও সমুদ্রস্রোত উচ্চচাপ থেকে নিম্নচাপে সোজা না গিয়ে উত্তরে ডানে, দক্ষিণে বামে বাঁকে।
আহ্নিক গতির ফল: দিন-রাত, জোয়ার-ভাটা (প্রতিদিন প্রায় ৫২ মিনিট পিছায়), বায়ুপ্রবাহ ও স্রোত, তাপমাত্রার ওঠানামা, সময় গণনা, উদ্ভিদ ও প্রাণীর জীবনছন্দ।`,
`আহ্নিক গতি: পশ্চিম থেকে পূর্বে আবর্তন।
• নিরক্ষরেখায় বেগ ঘণ্টায় প্রায় ১৭০০ কি.মি., মেরুর দিকে কমে।
• আমরা টের পাই না, কারণ সবকিছু একই সঙ্গে ঘোরে; অভিকর্ষ আমাদের ধরে রাখে।
⚠ যাচাই: ২৩ ঘ. ৫৬ মি. ৪ সে. নাক্ষত্র দিন, আর ২৪ ঘণ্টা সৌর দিন। বই দুটিকে মিলিয়ে লিখেছে। ঢাকায় বেগ হিসাবে প্রায় ১৫৩০ কি.মি. (বইয়ে ১৬০০)।`,
`বার্ষিক গতি: সূর্যের চারদিকে ঘড়ির কাঁটার বিপরীতে (উত্তর দিক থেকে দেখলে)।
• সৌরবছর ৩৬৫ দিন ৫ ঘ. ৪৮ মি. ৪৭ সে.। তাই অধিবর্ষে ফেব্রুয়ারি ২৯ দিন।
• ৪ দিয়ে বিভাজ্য বছর অধিবর্ষ; তবে শতবর্ষ হলে ৪০০ দিয়ে বিভাজ্য হতে হবে (১৯০০ নয়, ২০০০ হ্যাঁ)।
• ফল: দিন-রাতের হ্রাস-বৃদ্ধি ও ঋতু পরিবর্তন।`,
`ঋতু পরিবর্তনের কারণ
• অক্ষ ৬৬.৫° কোণে একই দিকে হেলে থাকে।
• তাই কোথাও রশ্মি লম্ব, কোথাও তির্যক, আর দিন-রাত ছোট-বড় হয়।
• বড় দিনে পাওয়া তাপ ছোট রাতে পুরো বেরোয় না, তাই গরম।
⚠ যাচাই: বইয়ে উপবৃত্তাকার কক্ষপথও কারণ বলা হয়েছে। দূরত্বের প্রভাব সামান্য; জানুয়ারিতেই পৃথিবী সূর্যের সবচেয়ে কাছে থাকে। মূল কারণ অক্ষের হেলানো।`,
`• ২১ মার্চ: বাসন্ত বিষুব, সর্বত্র দিন-রাত সমান।
• ২১ জুন: কর্কটক্রান্তিতে লম্ব রশ্মি; উত্তরে দীর্ঘতম দিন।
• ২৩ সেপ্টেম্বর: শারদ বিষুব।
• ২২ ডিসেম্বর: মকরক্রান্তিতে লম্ব রশ্মি; উত্তরে ক্ষুদ্রতম দিন।
• বার্ষিক গতির প্রমাণ: তারার অবস্থান বদল, সূর্যোদয়ের স্থান সরা, অন্য গ্রহের পরিক্রমণ, মহাকাশ থেকে পর্যবেক্ষণ, মহাকর্ষ সূত্র।
• ঋতু জীবনযাত্রা, পেশা, জীবজগৎ ও দুর্যোগকে প্রভাবিত করে।`];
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
function init(){box=el('div','position:fixed;inset:0;z-index:100;background:#06182b;color:#fff;display:flex;flex-direction:column;padding:8px',null,document.body);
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
const b=el('button','','🌐',document.getElementById('side'));b.setAttribute('aria-label',TITLE);b.title=TITLE;
b.onclick=()=>{if(window.endQuiz)endQuiz();if(!box)init();else box.style.display='flex';cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(frame)};
})();
