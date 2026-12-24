(()=>{
const T=THREE,V=(a,b,c=0)=>new T.Vector3(a,b,c);
const mat=(c,o=1)=>new T.MeshStandardMaterial({color:c,side:2,roughness:.5,transparent:o<1,opacity:o,depthWrite:o==1});
const grp=p=>{const g=new T.Group();p.add(g);return g};
const add=(p,geo,c,pos=[0,0,0],o=1)=>{const m=new T.Mesh(geo,mat(c,o));m.position.set(...pos);p.add(m);return m};
const curve=a=>new T.CatmullRomCurve3(a.map(v=>V(...v)));
const tube=(p,a,r,c,o=1)=>add(p,new T.TubeGeometry(curve(a),90,r,10),c,[0,0,0],o);
const balls=(p,n,c,r=.09)=>Array.from({length:n},()=>add(p,new T.SphereGeometry(r,8,8),c));
const set=(name,build)=>{M.find(m=>m[1]==name).build=build};

set('অল্টিমিটার',(G,x)=>{
const dial=grp(G),big=grp(G),small=grp(G),knob=grp(G);
add(dial,new T.CylinderGeometry(3.1,3.1,.4,64),0x39404d,[0,0,-.3]).rotation.x=Math.PI/2;
add(dial,new T.TorusGeometry(3.1,.18,12,64),0xb8c2d1);
const cv=document.createElement('canvas');cv.width=cv.height=512;const c=cv.getContext('2d');
c.fillStyle='#111827';c.beginPath();c.arc(256,256,256,0,7);c.fill();c.strokeStyle=c.fillStyle='#fff';c.font='bold 46px sans-serif';c.textAlign='center';c.textBaseline='middle';
for(let i=0;i<50;i++){const q=i*Math.PI/25,a=i%5?232:218;c.lineWidth=i%5?3:7;c.beginPath();c.moveTo(256+a*Math.sin(q),256-a*Math.cos(q));c.lineTo(256+248*Math.sin(q),256-248*Math.cos(q));c.stroke();if(!(i%5))c.fillText(i/5,256+180*Math.sin(q),256-180*Math.cos(q))}
c.font='30px sans-serif';c.fillText('ALT  ft',256,340);
const face=new T.Mesh(new T.CircleGeometry(2.95,64),new T.MeshBasicMaterial({map:new T.CanvasTexture(cv)}));face.position.z=-.05;dial.add(face);
const hand=(g,len,w,z,col)=>add(g,new T.BoxGeometry(w,len,.08),col,[0,len/2-.3,z]);
hand(big,2.9,.1,.2,0xffffff);hand(small,1.8,.26,.1,0xfacc15);
add(knob,new T.CylinderGeometry(.25,.25,.5,24),0x9ca3af,[-2.4,-2.4,.1]).rotation.x=Math.PI/2;
let h=1500,dir=1;
x.innerHTML='<p><label>উচ্চতা (ফুট) <input id="al" type="range" min="0" max="9900" step="100" value="1500" style="width:100%"></label></p><p id="av" aria-live="polite"></p><p>বড় কাঁটার ১ ঘর = ১০০ ফুট, ছোট কাঁটার ১ ঘর = ১০০০ ফুট। উচ্চতা বাড়লে বায়ুচাপ কমে, অল্টিমিটার সেই চাপ থেকেই উচ্চতা হিসাব করে।</p>';
const sl=x.querySelector('#al');sl.oninput=()=>{h=+sl.value;run=false;$('pl').textContent='চালান'};
return{parts:[['সাদা বড় কাঁটা (শত ফুট)',big,V(0,3.6)],['হলুদ ছোট কাঁটা (হাজার ফুট)',small,V(0,-3.6)],['চাপ ঠিক করার নব',knob,V(-2.6,-3)]],
tick(on){if(on){h+=dir*12;if(h>9900||h<0){dir=-dir;h=Math.max(0,Math.min(9900,h))}sl.value=h}
big.rotation.z=-(h%1000)/1000*2*Math.PI;small.rotation.z=-h/10000*2*Math.PI;
x.querySelector('#av').textContent='উচ্চতা '+Math.round(h)+' ফুট, বায়ুচাপ প্রায় '+Math.round(1013.25*Math.pow(1-6.8756e-6*h,5.2559))+' hPa'}}});

set('পরিপাকতন্ত্র',(G,x)=>{
const P={};['mouth','eso','liver','gall','sto','pan','small','large','rec'].forEach(k=>P[k]=grp(G));
add(P.mouth,new T.SphereGeometry(.45,24,16),0xf87171,[0,3.4,0],.7);
const eso=[[0,3.1,0],[0,2,0],[.2,1.3,0],[.55,1,0]];tube(P.eso,eso,.14,0xea8a3a);
const stom=[[.55,1,0],[1.35,1.05,0],[1.6,.4,0],[1.1,-.05,0],[.35,.05,0]];tube(P.sto,stom,.42,0xe879a9,.75);
add(P.liver,new T.SphereGeometry(1,28,18),0x9a3412,[-.85,.85,-.3],.9).scale.set(1.35,.65,.5);
add(P.gall,new T.SphereGeometry(.22,16,12),0x22a55a,[-.8,.2,.3]).scale.y=1.5;
tube(P.pan,[[-.1,-.3,-.2],[.6,-.35,-.2],[1.5,0,-.2]],.16,0xfacc15);
const sm=[[.35,.05,0],[-.3,-.25,0],[-.4,-.75,.2]];for(let i=0;i<5;i++){const y=-.8-i*.34,s=i%2?-1:1;sm.push([s*.95,y,.2],[s*.95,y-.3,.2])}sm.push([-1,-2.5,.1],[-1.65,-2.4,0]);tube(P.small,sm,.14,0xf87171);
const lg=[[-1.65,-2.4,0],[-1.7,-.6,0],[0,-.45,.1],[1.7,-.6,0],[1.65,-2.4,0],[.4,-2.95,0]];tube(P.large,lg,.27,0x8b5cf6,.6);
tube(P.large,[[-1.65,-2.4,0],[-1.6,-2.9,0],[-1.35,-3.15,0]],.07,0x8b5cf6);
const rc=[[.4,-2.95,0],[0,-3.2,0],[0,-3.8,0]];tube(P.rec,rc,.2,0xb8c2d1);
const paths=[eso,stom,sm,lg,rc].map(curve),food=add(G,new T.SphereGeometry(.2,16,12),0x22a55a);
const txt=['মুখ ও অন্ননালি: চিবানো খাবার লালার সাথে মিশে পাকস্থলীতে যায়। লালার অ্যামাইলেজ শ্বেতসার ভাঙতে শুরু করে।','পাকস্থলী: HCl ও পেপসিন আমিষ ভাঙতে শুরু করে।','ক্ষুদ্রান্ত্র: পিত্তরস ও অগ্ন্যাশয় রসের সাহায্যে পরিপাক শেষ হয়, পুষ্টি শোষিত হয়।','বৃহদন্ত্র: প্রধানত পানি ও লবণ শোষিত হয়।','মলাশয়: অপাচ্য অংশ জমা হয়ে পায়ু দিয়ে বের হয়।'];
x.innerHTML='<p id="dt" aria-live="polite"></p><p>পিত্ত তৈরি হয় যকৃতে, জমা থাকে পিত্তথলিতে। <b>সরলীকৃত মডেল।</b> পর্দার বাম পাশ শরীরের ডান পাশ।</p>';
let t=0;
return{parts:[['মুখ',P.mouth,V(-.9,3.5)],['অন্ননালি',P.eso,V(.9,2.3)],['যকৃত',P.liver,V(-2.1,1.5)],['পিত্তথলি',P.gall,V(-2.4,.2)],['পাকস্থলী',P.sto,V(2.2,1.2)],['অগ্ন্যাশয়',P.pan,V(2.5,0)],['ক্ষুদ্রান্ত্র',P.small,V(0,-1.6)],['বৃহদন্ত্র',P.large,V(2.5,-1.5)],['মলাশয়',P.rec,V(1,-3.6)]],
tick(on){if(on)t=(t+.0016)%1;const u=t*5,i=Math.floor(u);food.position.copy(paths[i].getPointAt(u-i));food.position.z+=.35;
x.querySelector('#dt').textContent=txt[i]}}});

set('ফুলের লম্বচ্ছেদ',(G,x)=>{
const P={};['stalk','sep','pet','sta','ova','ovu','sty','stig','tube'].forEach(k=>P[k]=grp(G));
const leaf=(g,pts,c,z=0)=>{const s=new T.Shape(),p=pts.map(a=>new T.Vector2(...a));s.moveTo(p[0].x,p[0].y);s.splineThru(p.slice(1).concat(p[0]));add(g,new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:false}),c,[0,0,z])};
[-1,1].forEach(k=>{const m=a=>a.map(p=>[p[0]*k,p[1]]);
leaf(P.pet,m([[.5,-1.6],[2,-.8],[3.2,1],[3,2.2],[2.1,1.5],[1.1,0]]),0xe879a9,-.4);
leaf(P.sep,m([[.4,-2],[1.6,-1.9],[2.7,-1],[1.5,-1.3]]),0x22a55a,-.2);
tube(P.sta,[[.5*k,-1.6,0],[1.1*k,0,.1],[1.25*k,1.5,.1]],.06,0xf1f5f9);
add(P.sta,new T.SphereGeometry(.22,16,12),0xfacc15,[1.27*k,1.75,.1]).scale.y=1.6});
tube(P.stalk,[[0,-3.6,0],[0,-2,0]],.2,0x22a55a);add(P.stalk,new T.SphereGeometry(.6,20,14),0x22a55a,[0,-1.8,0]).scale.y=.6;
add(P.ova,new T.SphereGeometry(1,28,18),0x22a55a,[0,-.85,0],.35).scale.set(.62,.85,.6);
[[-.22,-.75],[.22,-.95],[0,-1.3]].forEach(p=>add(P.ovu,new T.SphereGeometry(.17,14,10),0xf1f5f9,[p[0],p[1],0]));
tube(P.sty,[[0,-.05,0],[0,2,0]],.15,0x22a55a,.45);add(P.stig,new T.SphereGeometry(.34,20,14),0xea8a3a,[0,2.15,0],.85).scale.y=.6;
const route=curve([[0,2.3,.2],[0,1,.2],[0,-.3,.2],[-.22,-.75,.15]]),pol=balls(G,5,0xfacc15,.1),tip=balls(P.tube,30,0xdc2626,.055);let t=0;
x.innerHTML='<p id="ft" aria-live="polite"></p>';
return{parts:[['দলমণ্ডল (পাপড়ি)',P.pet,V(-2.8,2.5)],['বৃতি',P.sep,V(-2.7,-1.4)],['পুংকেশর: পরাগধানী ও পুংদণ্ড',P.sta,V(2,2.2)],['গর্ভমুণ্ড',P.stig,V(0,2.9)],['গর্ভদণ্ড',P.sty,V(-.8,.8)],['গর্ভাশয়',P.ova,V(1.4,-.6)],['ডিম্বক',P.ovu,V(1.4,-1.4)],['পুষ্পাক্ষ ও বৃন্ত',P.stalk,V(1,-2.8)]],
tick(on){if(on)t=(t+.0018)%1;
pol.forEach((d,i)=>{const u=Math.min(1,Math.max(0,t/.35-i*.08)),k=i%2?1:-1;d.visible=t<.45;d.position.set(1.27*k*(1-u),1.9+.4*u+Math.sin(u*Math.PI)*.8,.2)});
const g=Math.min(1,Math.max(0,(t-.4)/.4));tip.forEach((d,i)=>{d.visible=i/29<g;d.position.copy(route.getPointAt(i/29))});
x.querySelector('#ft').textContent=t<.4?'১. পরাগায়ন: পরাগধানী থেকে পরাগরেণু গর্ভমুণ্ডে পড়ে':t<.8?'২. পরাগনালি গর্ভদণ্ড বেয়ে ডিম্বকের দিকে বাড়ে':'৩. নিষেক: ডিম্বক বীজে ও গর্ভাশয় ফলে পরিণত হবে'}}});
})();
