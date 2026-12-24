(()=>{
const m=M.find(x=>x[1]=='ডিসি মোটর');
m.build=(G,x)=>{
const T=THREE,V=(a,b,c)=>new T.Vector3(a,b,c);
const mat=c=>new T.MeshStandardMaterial({color:c,side:2,roughness:.45,metalness:.25});
const add=(g,c,p,par=G)=>{const o=new T.Mesh(g,mat(c));if(p)o.position.set(...p);par.add(o);return o};
const box=(a,b,c,col,p,par)=>add(new T.BoxGeometry(a,b,c),col,p,par);
const grp=()=>{const g=new T.Group();G.add(g);return g};
const N=box(.9,2,3,0xdc2626,[-2.6,0,0]),So=box(.9,2,3,0x2563eb,[2.6,0,0]);
const coil=grp(),ring=grp(),brush=grp(),bat=grp(),field=grp();
const cu=0xf59e0b;
[[.13,.13,3,1.3,0],[.13,.13,3,-1.3,0],[2.7,.13,.13,0,-1.5],[1,.13,.13,.8,1.5],[1,.13,.13,-.8,1.5]].forEach(a=>box(a[0],a[1],a[2],cu,[a[3],0,a[4]],coil));
[0,Math.PI].forEach(a=>{const g=new T.CylinderGeometry(.36,.36,.45,24,1,true,Math.PI/2-1.45+a,2.9);g.rotateX(Math.PI/2);add(g,0xfbbf24,[0,0,1.8],ring)});
[-.52,.52].forEach(v=>box(.3,.4,.35,0x9ca3af,[v,0,1.8],brush));
box(.08,1.7,.08,0xdc2626,[-.7,-.85,1.8],bat);box(.08,1.7,.08,0x111827,[.7,-.85,1.8],bat);box(1.8,.55,.6,0x16a34a,[0,-1.95,1.8],bat);
for(let i=-1;i<2;i++)field.add(new T.ArrowHelper(V(1,0,0),V(-2.1,i*.6,-.4),4.2,0x67c7e8,.3,.18));
const path=[[-.36,0,1.5],[-1.3,0,1.5],[-1.3,0,-1.5],[1.3,0,-1.5],[1.3,0,1.5],[.36,0,1.5]].map(a=>V(...a));
const len=path.slice(1).map((v,i)=>v.distanceTo(path[i])),tot=len.reduce((a,b)=>a+b);
const at=(d,out)=>{let k=0;while(k<4&&d>len[k])d-=len[k++];out.copy(path[k]).lerp(path[k+1],d/len[k])};
const dots=Array.from({length:14},()=>add(new T.SphereGeometry(.1,10,10),0xffffff,null,coil));
const force=grp(),up=new T.ArrowHelper(V(0,1,0),V(0,0,0),1,0x22a55a,.3,.22),dn=up.clone();force.add(up,dn);
const fAt=V(1.3,1.3,0);
let th=.3,ph=0,dir=1,speed=1;
x.innerHTML='<p><button id="rev">বিদ্যুতের দিক উল্টান</button></p><p><label>গতি <input id="spd" type="range" min="0.2" max="2.5" step="0.1" value="1"></label></p><p id="dirn" aria-live="polite"></p><p>মোটর বৈদ্যুতিক শক্তিকে যান্ত্রিক শক্তিতে রূপান্তর করে। বলের দিক পাওয়া যায় ফ্লেমিং-এর বাম হস্ত নিয়মে।</p>';
const say=()=>x.querySelector('#dirn').textContent='কুণ্ডলী এখন সামনে থেকে '+(dir>0?'ঘড়ির কাঁটার উল্টো':'ঘড়ির কাঁটার')+' দিকে ঘুরছে।';
x.querySelector('#rev').onclick=()=>{dir=-dir;say()};
x.querySelector('#spd').oninput=e=>speed=+e.target.value;say();
return{parts:[
['N মেরু',N,V(-2.6,1.3,0)],['S মেরু',So,V(2.6,1.3,0)],['আর্মেচার কুণ্ডলী',coil,V(0,0,-1.7)],['কম্যুটেটর: প্রতি অর্ধ ঘূর্ণনে কুণ্ডলীর বিদ্যুৎ উল্টায়',ring,V(0,.75,1.8)],['ব্রাশ',brush,V(1.15,.1,1.9)],['ব্যাটারি (DC)',bat,V(0,-2.45,1.8)],['চৌম্বক ক্ষেত্র: N থেকে S',field,V(0,1.1,-.4)],['বল (F)',force,fAt]],
tick(run){if(run){th+=dir*speed*.026;ph+=speed*.03}
coil.rotation.z=ring.rotation.z=th;
const flip=Math.cos(th)>=0?1:-1;
dots.forEach((d,i)=>{const u=(ph+i*tot/14)%tot;at(flip*dir>0?u:tot-u,d.position)});
const px=1.3*Math.cos(th)*flip,py=1.3*Math.sin(th)*flip;
up.position.set(px,py,0);dn.position.set(-px,-py,0);up.setDirection(V(0,dir,0));dn.setDirection(V(0,-dir,0));
fAt.set(px,py+dir*1.25,0)}}};
})();
