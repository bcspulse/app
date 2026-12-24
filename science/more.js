(()=>{
const T=THREE,V=(a,b,c=0)=>new T.Vector3(a,b,c);
const mat=(c,o=1)=>new T.MeshStandardMaterial({color:c,side:2,roughness:.5,transparent:o<1,opacity:o,depthWrite:o==1});
const grp=p=>{const g=new T.Group();p.add(g);return g};
const add=(p,geo,c,pos=[0,0,0],o=1)=>{const m=new T.Mesh(geo,mat(c,o));m.position.set(...pos);p.add(m);return m};
const curve=a=>new T.CatmullRomCurve3(a.map(v=>V(...v)));
const tube=(p,a,r,c,o=1)=>add(p,new T.TubeGeometry(curve(a),90,r,10),c,[0,0,0],o);
const balls=(p,n,c,r=.09)=>Array.from({length:n},()=>add(p,new T.SphereGeometry(r,8,8),c));
const set=(name,build)=>{M.find(m=>m[1]==name).build=build};

set('চোখের ত্রুটি',(G,x)=>{
const eye=grp(G),lens=grp(G),ret=grp(G),glass=grp(G),rays=grp(G);
add(eye,new T.SphereGeometry(2,32,24),0x67c7e8,[.5,0,0],.18);
add(lens,new T.SphereGeometry(1,24,16),0xfacc15,[-1.2,0,0],.55).scale.set(.3,1.15,1.15);
add(ret,new T.TorusGeometry(2,.09,8,32,1.6),0xdc2626,[.5,0,0]).rotation.z=-.8;
let type=1,on=false,t=0,paths=[];const dots=balls(G,9,0xea8a3a);
const draw=()=>{[rays,glass].forEach(g=>{while(g.children.length){const o=g.children[0];o.geometry.dispose();o.material.dispose();g.remove(o)}});
const fx=on?2.5:[2.5,1.2,3.8][type],k=on?(type==1?1.18:type==2?.82:1):1;
paths=[-.75,0,.75].map(h=>{const y=h*k,a=[V(-4.2,h),V(-2.6,h),V(-1.2,y),V(2.5,y*(1-3.7/(fx+1.2)))];rays.add(new T.Line(new T.BufferGeometry().setFromPoints(a),new T.LineBasicMaterial({color:0xea8a3a})));return a});
if(on&&type){const pr=[[0,0],[1.1,0]];for(let i=0;i<=10;i++){const r=1.1-i*.11,w=type==1?.04+.2*(r/1.1)**2:.24*(1-(r/1.1)**2)+.02;pr.push([r,w])}
const half=pr.slice(2),shape=half.concat(half.slice().reverse().map(p=>[p[0],-p[1]]));
add(glass,new T.LatheGeometry(shape.map(p=>new T.Vector2(...p)),32),0x2563eb,[-2.6,0,0],.45).rotation.z=Math.PI/2}
x.querySelector('#et').textContent=['স্বাভাবিক চোখ: প্রতিবিম্ব রেটিনার উপরে পড়ে।','হ্রস্বদৃষ্টি: প্রতিবিম্ব রেটিনার সামনে পড়ে। প্রতিকার অবতল লেন্স।','দীর্ঘদৃষ্টি: ফোকাস রেটিনার পেছনে পড়ে। প্রতিকার উত্তল লেন্স।'][type]+(on&&type?' চশমা পরায় ফোকাস এখন রেটিনায়।':'')};
x.innerHTML='<p><button data-e="0">স্বাভাবিক</button> <button data-e="1">হ্রস্বদৃষ্টি</button> <button data-e="2">দীর্ঘদৃষ্টি</button> <button id="gl">চশমা পরান / খুলুন</button></p><p id="et" aria-live="polite"></p>';
x.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{type=+b.dataset.e;draw()});
x.querySelector('#gl').onclick=()=>{on=!on;draw()};draw();
return{parts:[['চোখের লেন্স',lens,V(-1.2,1.5)],['রেটিনা',ret,V(2.9,-1)],['অক্ষিগোলক',eye,V(.5,2.3)],['চশমার লেন্স',glass,V(-2.8,-1.5)],['আলোকরশ্মি',rays,V(-4,1.1)]],
tick(run){if(run)t+=.006;dots.forEach((d,i)=>{const a=paths[i%3],u=(t+Math.floor(i/3)/3)%1*3,j=Math.floor(u);d.position.copy(a[j]).lerp(a[j+1],u-j)})}}});

set('নেফ্রন',(G,x)=>{
const cap=grp(G),glo=grp(G),pct=grp(G),loop=grp(G),dct=grp(G),duct=grp(G);
add(cap,new T.SphereGeometry(.85,24,16,0,Math.PI*2,0,2.2),0xb8c2d1,[-2.6,1.6,0],.35).rotation.z=Math.PI/2;
const knot=[[-3.6,2.5,0],[-2.9,1.9,.2],[-2.3,2,-.2],[-2.4,1.4,.3],[-2.9,1.5,-.3],[-2.6,1.2,0],[-3.6,.7,0]];tube(glo,knot,.11,0xdc2626);
const A=[[-2,1.5,0],[-1.3,2.4,0],[-.8,1.2,.4],[-.2,2.2,-.3],[0,1,0]],B=[[0,1,0],[-.3,-1,0],[-.1,-2.8,0],[.4,-3,0],[.8,-2.6,0],[.8,0,0],[.7,1.4,0]],C=[[.7,1.4,0],[1.2,2.4,.3],[1.7,1.3,-.3],[2.2,2.3,0],[2.8,1.8,0]];
tube(pct,A,.2,0xea8a3a,.55);tube(loop,B,.16,0xfacc15,.55);tube(dct,C,.2,0x22a55a,.55);tube(duct,[[2.8,2.6,0],[2.8,0,0],[2.8,-3,0]],.3,0x8b5cf6,.5);
const all=curve(A.concat(B.slice(1),C.slice(1),[[2.8,0,0],[2.8,-3,0]])),f=balls(G,18,0xfacc15),bl=balls(glo,8,0xdc2626),kc=curve(knot);
const re=balls(G,8,0x67c7e8),se=balls(G,4,0xe879a9);let t=0,mode=0;
x.innerHTML='<p><button data-n="0">সব একসাথে</button> <button data-n="1">ছাঁকন</button> <button data-n="2">পুনঃশোষণ</button> <button data-n="3">ক্ষরণ</button></p><p id="nt" aria-live="polite"></p><p><b>সরলীকৃত মডেল।</b></p>';
const text=['হলুদ = পরিস্রুত তরল, হালকা নীল = রক্তে ফেরা পদার্থ, গোলাপি = নালিকায় ক্ষরিত পদার্থ।','গ্লোমেরুলাসের উচ্চ চাপে রক্ত ছেঁকে তরল বোম্যান্স ক্যাপসুলে যায়।','পানি, গ্লুকোজ, লবণ ইত্যাদি নালিকা থেকে রক্তে ফিরে যায়।','H⁺, K⁺ ও কিছু বর্জ্য রক্ত থেকে নালিকায় যোগ হয়।'];
const say=()=>x.querySelector('#nt').textContent=text[mode];
x.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{mode=+b.dataset.n;say()});say();
return{parts:[['বোম্যান্স ক্যাপসুল',cap,V(-2.4,.5)],['গ্লোমেরুলাস',glo,V(-3.3,2.9)],['নিকটবর্তী প্যাঁচানো নালিকা',pct,V(-.9,2.8)],['হেনলির লুপ',loop,V(-.7,-2.6)],['দূরবর্তী প্যাঁচানো নালিকা',dct,V(1.7,2.9)],['সংগ্রাহী নালি',duct,V(2.7,-3.3)]],
tick(run){if(run)t+=.0025;
f.forEach((d,i)=>d.position.copy(all.getPointAt((t+i/18)%1)));
bl.forEach((d,i)=>d.position.copy(kc.getPointAt((t*3+i/8)%1)));
re.forEach((d,i)=>{const u=(t*6+i*.37)%1;d.visible=mode==0||mode==2;d.position.copy(all.getPointAt(.05+i*.07));d.position.x-=u*.6;d.position.z+=u*.8});
se.forEach((d,i)=>{const u=(t*6+i*.25)%1;d.visible=mode==0||mode==3;d.position.copy(curve(C).getPointAt(.15+i*.22));d.position.y-=(1-u)*.9});
f.forEach(d=>d.visible=mode!=1);bl.forEach(d=>d.visible=mode<2)}}});

set('এসি জেনারেটর',(G,x)=>{
const mn=grp(G),ms=grp(G),coil=grp(G),rings=grp(G),br=grp(G),gal=grp(G);
add(mn,new T.BoxGeometry(.9,2,3),0xdc2626,[-2.6,0,0]);add(ms,new T.BoxGeometry(.9,2,3),0x2563eb,[2.6,0,0]);
[[.13,.13,3,1.3,0],[.13,.13,3,-1.3,0],[2.7,.13,.13,0,-1.5],[2.6,.13,.13,0,1.5]].forEach(a=>add(coil,new T.BoxGeometry(a[0],a[1],a[2]),0xf59e0b,[a[3],0,a[4]]));
[1.8,2.2].forEach((z,i)=>{add(rings,new T.TorusGeometry(.3,.09,10,32),0xfacc15,[0,0,z]);add(br,new T.BoxGeometry(.25,.3,.2),0x9ca3af,[i?.45:-.45,0,z]);tube(br,[[i?.45:-.45,0,z],[i?.7:-.7,-1,z],[i?.4:-.4,-2,2]],.04,i?0x111827:0xdc2626)});
add(gal,new T.BoxGeometry(1.6,1,.3),0xb8c2d1,[0,-2.3,2]);const pivot=grp(gal);pivot.position.set(0,-2.65,2.2);add(pivot,new T.BoxGeometry(.05,.65,.05),0x111827,[0,.33,0]);
const dots=balls(coil,6,0xffffff);let th=0,q=0,speed=1,hist=[];
x.innerHTML='<canvas id="gr" width="300" height="100" style="width:100%" aria-label="সময়ের সাথে বিদ্যুতের গ্রাফ"></canvas><p><label>ঘোরানোর গতি <input id="spd" type="range" min="0.3" max="2.5" step="0.1" value="1"></label></p><p>কুণ্ডলী চৌম্বক ক্ষেত্রের সমান্তরাল হলে বিদ্যুৎ সর্বোচ্চ, লম্ব হলে শূন্য। প্রতি অর্ধ ঘূর্ণনে দিক উল্টায়, তাই এটি এসি। বেশি জোরে ঘোরালে ভোল্টেজ ও কম্পাঙ্ক দুটোই বাড়ে।</p>';
x.querySelector('#spd').oninput=e=>speed=+e.target.value;
const c=x.querySelector('#gr').getContext('2d');
return{parts:[['N মেরু',mn,V(-2.6,1.3)],['S মেরু',ms,V(2.6,1.3)],['কুণ্ডলী',coil,V(0,0,-1.7)],['স্লিপ রিং (২টি)',rings,V(0,.75,2)],['ব্রাশ',br,V(1.2,0,2.2)],['গ্যালভানোমিটার',gal,V(0,-3.2,2)]],
tick(run){if(!run)return;th+=speed*.025;const e=Math.cos(th);coil.rotation.z=th;q+=e*speed*.012;
pivot.rotation.z=-e*Math.min(1.1,speed*.6);
dots.forEach((d,i)=>{const u=(((q+i/6)%1)+1)%1*2;d.position.set(u<1?1.3:-1.3,0,u<1?-1.5+u*3:1.5-(u-1)*3)});
hist.push(e*speed);if(hist.length>300)hist.shift();
c.clearRect(0,0,300,100);c.strokeStyle='#888';c.beginPath();c.moveTo(0,50);c.lineTo(300,50);c.stroke();c.strokeStyle='#ea8a3a';c.beginPath();hist.forEach((v,i)=>c.lineTo(i,50-v*19));c.stroke()}}});
})();
