(()=>{
const T=THREE,V=(a,b,c=0)=>new T.Vector3(a,b,c);
const mat=(c,o=1)=>new T.MeshStandardMaterial({color:c,side:2,roughness:.5,transparent:o<1,opacity:o,depthWrite:o==1});
const grp=p=>{const g=new T.Group();p.add(g);return g};
const add=(p,geo,c,pos=[0,0,0],o=1)=>{const m=new T.Mesh(geo,mat(c,o));m.position.set(...pos);p.add(m);return m};
const curve=a=>new T.CatmullRomCurve3(a.map(v=>V(...v)));
const tube=(p,a,r,c,o=1)=>add(p,new T.TubeGeometry(curve(a),90,r,10),c,[0,0,0],o);
const balls=(p,n,c,r=.09)=>Array.from({length:n},()=>add(p,new T.SphereGeometry(r,8,8),c));
const set=(name,build)=>{M.find(m=>m[1]==name).build=build};

set('ট্রান্সফর্মার',(G,x)=>{
const core=grp(G),pri=grp(G),sec=grp(G),flux=grp(G);
[[4.4,.7,0,1.9],[4.4,.7,0,-1.9],[.7,3.1,-1.85,0],[.7,3.1,1.85,0]].forEach(a=>add(core,new T.BoxGeometry(a[0],a[1],.7),0xb8c2d1,[a[2],a[3],0],.6));
const wind=(g,cx,n,c)=>{while(g.children.length){const o=g.children[0];o.geometry.dispose();o.material.dispose();g.remove(o)}
for(let i=0;i<n;i++)add(g,new T.TorusGeometry(.62,.045,8,28),c,[cx,-1.25+2.5*i/(n-1),0]).rotation.x=Math.PI/2;
return balls(g,6,0xffffff)};
let ns=5,dc=false,t=0,pd=wind(pri,-1.85,10,0xea8a3a),sd=wind(sec,1.85,ns,0x22a55a);
const fl=balls(flux,10,0x67c7e8,.12),loop=curve([[-1.85,0],[-1.7,1.7],[0,1.9],[1.7,1.7],[1.85,0],[1.7,-1.7],[0,-1.9],[-1.7,-1.7]]);loop.closed=true;
x.innerHTML='<p><label>সেকেন্ডারির পাক <input id="ns" type="range" min="3" max="20" step="1" value="5"></label></p><p><button id="dc">এসি / ডিসি বদলান</button></p><p id="vt" aria-live="polite"></p><p>Vs/Vp = Ns/Np। পাক বেশি হলে আরোহী (স্টেপ-আপ), কম হলে অবরোহী (স্টেপ-ডাউন) ট্রান্সফর্মার।</p>';
const say=()=>x.querySelector('#vt').textContent=dc?'স্থির ডিসি: চৌম্বক ফ্লাক্স বদলায় না, তাই সেকেন্ডারিতে ভোল্টেজ ০।':'Np = 10, Ns = '+ns+'। ইনপুট 220 V হলে আউটপুট '+22*ns+' V ('+(ns>10?'স্টেপ-আপ':ns<10?'স্টেপ-ডাউন':'সমান')+')।';
x.querySelector('#ns').oninput=e=>{ns=+e.target.value;sd=wind(sec,1.85,ns,0x22a55a);say()};
x.querySelector('#dc').onclick=()=>{dc=!dc;say()};say();
return{parts:[['প্রাইমারি কুণ্ডলী',pri,V(-2.7,1.3)],['সেকেন্ডারি কুণ্ডলী',sec,V(2.7,1.3)],['লোহার মজ্জা (কোর)',core,V(0,2.6)],['চৌম্বক ফ্লাক্স',flux,V(0,-2.6)]],
tick(run){if(run)t+=.03;const a=dc?t*.3:Math.sin(t)*.25;
fl.forEach((d,i)=>d.position.copy(loop.getPointAt((((a+i/10)%1)+1)%1)));
const ring=(d,i,cx,o)=>{const q=o+i*Math.PI/3;d.position.set(cx+.62*Math.cos(q),(i-2.5)*.45,.62*Math.sin(q))};
pd.forEach((d,i)=>ring(d,i,-1.85,dc?t*2:Math.sin(t)*2));
sd.forEach((d,i)=>{d.visible=!dc;ring(d,i,1.85,Math.cos(t)*2)})}}});

set('প্রিজমে বিচ্ছুরণ',(G,x)=>{
const pr=grp(G),white=grp(G),spec=grp(G);
const sh=new T.Shape([[-2,-1.3],[2,-1.3],[0,2.2]].map(p=>new T.Vector2(...p)));
add(pr,new T.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false}),0x67c7e8,[0,0,-.5],.22);
const inP=[V(-4.3,-1.1),V(-1.26,0)];tube(white,[[-4.3,-1.1,0],[-1.26,0,0]],.05,0xffffff);
const names=['লাল','কমলা','হলুদ','সবুজ','আসমানি','নীল','বেগুনি'],cols=[0xff2020,0xff8c00,0xffe000,0x20c040,0x30c0ff,0x2050ff,0x9030e0];
const rays=cols.map((c,i)=>{const g=grp(spec),y=.2-i*.1,e=V(2-(y+1.3)*2/3.5,y),end=V(4.3,y-.4-i*.27),path=[inP[1],e,end];
for(let j=0;j<2;j++)tube(g,[[path[j].x,path[j].y,0],[path[j+1].x,path[j+1].y,0]],.028,c);
return{g,path:[inP[0]].concat(path),d:balls(g,3,c,.07)}});
let t=0,one=-1;
x.innerHTML='<p><button id="nc">একটি করে রং দেখুন</button></p><p id="pt" aria-live="polite"></p>';
const say=()=>x.querySelector('#pt').textContent=one<0?'সাদা আলো সাত রঙে ভাগ হচ্ছে। লাল সবচেয়ে কম, বেগুনি সবচেয়ে বেশি বাঁকে।':names[one]+(one==0?': তরঙ্গদৈর্ঘ্য সবচেয়ে বেশি, বিচ্যুতি সবচেয়ে কম।':one==6?': তরঙ্গদৈর্ঘ্য সবচেয়ে কম, বিচ্যুতি সবচেয়ে বেশি।':'');
x.querySelector('#nc').onclick=()=>{one=one==6?-1:one+1;rays.forEach((r,i)=>r.g.visible=one<0||one==i);say()};say();
return{parts:[['সাদা আলো',white,V(-3.6,-.3)],['কাচের প্রিজম',pr,V(0,2.6)],['লাল',rays[0].g,V(4.3,.1)],['বেগুনি',rays[6].g,V(4.3,-2.4)]],
tick(run){if(run)t+=.008;rays.forEach(r=>r.d.forEach((d,i)=>{const u=(t+i/3)%1*3,j=Math.floor(u);d.position.copy(r.path[j]).lerp(r.path[j+1],u-j)}))}}});

set('নিউরন',(G,x)=>{
const den=grp(G),soma=grp(G),nuc=grp(G),ax=grp(G),my=grp(G),end=grp(G);
add(soma,new T.SphereGeometry(.8,28,18),0xea8a3a,[-2.4,0,0],.5);add(nuc,new T.SphereGeometry(.3,18,12),0x8b5cf6,[-2.4,0,0]);
const ds=[[-4.2,1.8],[-4.4,0],[-4,-1.8],[-2.6,2.2],[-2.4,-2.2]].map(p=>{const a=[[p[0],p[1],0],[(p[0]-2.4)/2+.2,p[1]/2,0],[-2.4,0,0]];tube(den,a,.09,0xea8a3a);return curve(a)});
tube(ax,[[-1.7,0,0],[3.2,0,0]],.08,0xfacc15);
for(let i=0;i<4;i++)add(my,new T.CylinderGeometry(.3,.3,.85,20),0xb8c2d1,[-.9+i*1.1,0,0],.6).rotation.z=Math.PI/2;
[1,0,-1].forEach(k=>{tube(end,[[3.2,0,0],[3.7,k*.5,0],[4.1,k,0]],.06,0xfacc15);add(end,new T.SphereGeometry(.18,14,10),0x22a55a,[4.1,k,0])});
const inD=balls(den,5,0x67c7e8,.14),imp=add(ax,new T.SphereGeometry(.22,14,10),0x2563eb),nt=balls(end,9,0xe879a9,.07);let t=0;
x.innerHTML='<p id="st" aria-live="polite"></p><p>মায়েলিন আবরণের ফাঁকে (র‍্যানভিয়ারের পর্ব) সংকেত লাফিয়ে চলে, তাই দ্রুত পৌঁছায়। দুই নিউরনের সংযোগস্থল সিন্যাপস।</p>';
const nodes=[-1.7,-.35,.75,1.85,2.95,3.2];
return{parts:[['ডেনড্রাইট',den,V(-4.3,2.3)],['কোষদেহ',soma,V(-2.4,1.1)],['নিউক্লিয়াস',nuc,V(-2.4,-1)],['অ্যাক্সন',ax,V(.2,-.8)],['মায়েলিন আবরণ',my,V(1.3,.8)],['অ্যাক্সন প্রান্ত',end,V(4.1,1.6)]],
tick(run){if(run)t=(t+.004)%1;
inD.forEach((d,i)=>{d.visible=t<.3;d.position.copy(ds[i].getPointAt(Math.min(1,t/.3)))});
imp.visible=t>=.3&&t<.75;const j=Math.min(5,Math.floor(Math.max(0,t-.3)/.45*6));imp.position.set(nodes[j],0,0);
nt.forEach((d,i)=>{d.visible=t>=.75;const u=(t-.75)/.25;d.position.set(4.25+u*.7,(Math.floor(i/3)-1)+(i%3-1)*.25*u,0)});
x.querySelector('#st').textContent=t<.3?'১. ডেনড্রাইট সংকেত গ্রহণ করে কোষদেহে পাঠায়':t<.75?'২. সংকেত অ্যাক্সন বেয়ে পর্ব থেকে পর্বে লাফিয়ে যায়':'৩. প্রান্ত থেকে নিউরোট্রান্সমিটার বের হয়'}}});

set('কার্বন পরমাণু',(G,x)=>{
const nuc=grp(G),k=grp(G),l=grp(G);
for(let i=0;i<12;i++){const y=1-(i+.5)/6,r=Math.sqrt(1-y*y),a=i*2.4;add(nuc,new T.SphereGeometry(.27,16,12),i%2?0x9ca3af:0xdc2626,[.45*r*Math.cos(a),.45*y,.45*r*Math.sin(a)])}
const shell=(g,R,n)=>{add(g,new T.TorusGeometry(R,.02,8,80),0xb8c2d1);return balls(g,n,0x2563eb,.17)};
const a=shell(k,1.5,2),b=shell(l,3,4);let t=0;
x.innerHTML='<p>লাল = প্রোটন (৬টি), ধূসর = নিউট্রন (৬টি), নীল = ইলেকট্রন (৬টি)। প্রথম কক্ষে ২টি, দ্বিতীয় কক্ষে ৪টি। <b>সরলীকৃত (বোর) মডেল।</b></p>';
const move=(d,R,w)=>d.forEach((e,i)=>{const q=t*w+i*2*Math.PI/d.length;e.position.set(R*Math.cos(q),R*Math.sin(q),0)});
return{parts:[['নিউক্লিয়াস (৬ প্রোটন + ৬ নিউট্রন)',nuc,V(0,-.9)],['১ম কক্ষ: ২টি ইলেকট্রন',k,V(0,1.8)],['২য় কক্ষ: ৪টি ইলেকট্রন',l,V(0,3.3)]],
tick(run){if(run)t+=.016;move(a,1.5,1.4);move(b,3,.8)}}});
})();
