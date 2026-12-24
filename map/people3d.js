/* জনসংখ্যা ও উপজাতি (3D) */
(function(){
const T3=THREE,D=window.PEOPLE;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const el=(t,c,x,p)=>{const e=document.createElement(t);if(c)e.style.cssText=c;if(x)e.textContent=x;if(p)p.append(e);return e};
const K=Math.cos(23.7*Math.PI/180),S=1.6,V=(p,y=0)=>new T3.Vector3((p[0]-90.3)*K*S,y,-(p[1]-23.8)*S);
const BTN='padding:6px 10px;margin:0;font:inherit;font-size:13px;border-radius:14px;border:1px solid #4a7fa8;background:#0d3150;color:#fff;white-space:nowrap;min-height:0';
const btn=(x,p,f)=>{const b=el('button',BTN,x,p);b.onclick=f;return b};
const on=(b,v)=>{b.style.background=v?'#1f8fd6':'#0d3150'};
const hex=c=>'#'+c.toString(16).padStart(6,'0');
const BASE=0x56705f;
let box,cv,R,scene,cam,ctl,raf,labels,info,qz=null,last=0,time=0,mode='all',cur=null,fly=null,chips={};
const dist={},people=[],tags=[];
const of=d=>D.T.filter(t=>t.d.includes(d));

function land(){window.BDGEO.features.forEach(f=>{const id=f.properties.ADM2_EN,g=f.geometry,m=g.type==='Polygon'?[g.coordinates]:g.coordinates;
  const group=new T3.Group(),mat=new T3.MeshLambertMaterial({color:BASE});let best=null,area=0;
  m.forEach(p=>{const r=p[0];if(r.length<4)return;const sh=new T3.Shape(r.map(a=>{const v=V(a);return new T3.Vector2(v.x,-v.z)}));
    const geo=new T3.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:false});geo.rotateX(-Math.PI/2);const mesh=new T3.Mesh(geo,mat);mesh.userData.id=id;group.add(mesh);
    const line=new T3.Line(new T3.BufferGeometry().setFromPoints(r.map(a=>V(a,.101))),new T3.LineBasicMaterial({color:0xe8f5e9,transparent:true,opacity:.45}));group.add(line);
    let s=0,x=0,y=0;for(let i=0;i<r.length-1;i++){const c=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];s+=c;x+=(r[i][0]+r[i+1][0])*c;y+=(r[i][1]+r[i+1][1])*c}
    if(Math.abs(s)>area){area=Math.abs(s);best=[x/(3*s),y/(3*s)]}});
  scene.add(group);dist[id]={id,group,mat,c:best,h:1,goal:1}});
  const sea=new T3.Mesh(new T3.PlaneGeometry(80,60),new T3.MeshBasicMaterial({color:0x0a2b47}));sea.rotation.x=-Math.PI/2;sea.position.y=-.02;scene.add(sea)}

/* ছোট 3D মানুষ */
function person(color){const g=new T3.Group(),m=new T3.MeshLambertMaterial({color});const body=new T3.Mesh(new T3.ConeGeometry(.045,.13,12),m);body.position.y=.065;
  const head=new T3.Mesh(new T3.SphereGeometry(.03,12,10),new T3.MeshLambertMaterial({color:0xf1c7a0}));head.position.y=.15;const cap=new T3.Mesh(new T3.SphereGeometry(.032,12,6,0,Math.PI*2,0,Math.PI/2),m);cap.position.y=.158;g.add(body,head,cap);return g}
function clearPeople(){people.splice(0).forEach(p=>{scene.remove(p.o);p.o.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&o.material.dispose()})})}
function stand(id,list){list.forEach((t,i)=>{const d=dist[id],o=person(t.color),n=list.length,x=(i%3-(Math.min(n,3)-1)/2)*.085,z=Math.floor(i/3)*.09;o.scale.setScalar(1.6);const v=V(d.c);o.position.set(v.x+x*1.6,0,v.z+z*1.6);scene.add(o);people.push({o,d,ph:people.length*.6})})}

function paint(){clearPeople();Object.values(dist).forEach(d=>{let c=BASE,h=1;const l=of(d.id);
  if(mode==='all'){if(l.length){c=l[0].color;h=2}}
  else if(mode==='tribe'){if(cur.d.includes(d.id)){c=cur.color;h=3.2}}
  else if(mode==='census'){if(d.id==='Dhaka'){c=0xe53935;h=14}else if(d.id==='Bandarban'){c=0x42a5f5;h=2.5}else if(d.mat&&window.BDGEO.features.some(f=>f.properties.ADM2_EN===d.id&&f.properties.ADM1_EN==='Barisal')){c=0x7e9ccf;h=1.8}}
  d.mat.color.setHex(c);d.goal=h});
  if(mode==='all')Object.keys(dist).forEach(id=>{const l=of(id);if(l.length)stand(id,l.slice(0,6))});
  if(mode==='tribe')cur.d.forEach(id=>stand(id,[cur]));
  Object.entries(chips).forEach(([k,b])=>on(b,k===(mode==='tribe'?cur.n:mode)))}
function flyTo(c,d){fly={t:c.clone(),p:c.clone().add(new T3.Vector3(0,d*.78,d*.63))}}
function home(){flyTo(new T3.Vector3(.4,0,0),Math.max(12,10.2/cam.aspect))}
function frameTribe(t){const b=new T3.Box3();t.d.forEach(id=>b.expandByObject(dist[id].group));const c=b.getCenter(new T3.Vector3()),s=b.getSize(new T3.Vector3());c.y=0;flyTo(c,Math.max(3.5,Math.max(s.x/Math.min(1,cam.aspect),s.z)*1.7))}

function show(title,text,actions){info.textContent='';info.style.display='block';const h=el('div','display:flex;gap:8px;align-items:start',null,info);el('b','flex:1;font-size:15px;color:#7fd8ff',title,h);btn('✕',h,()=>{info.style.display='none'});
  if(actions){const a=el('div','display:flex;gap:6px;flex-wrap:wrap;margin:6px 0',null,info);actions.forEach(([x,f,v])=>{const b=btn(x,a,f);if(v)on(b,true)})}
  if(text)el('div','white-space:pre-line;margin-top:4px',text,info);info.scrollTop=0}
function tribe(t){qz=null;mode='tribe';cur=t;paint();show(t.n,'বসবাস: '+t.d.map(d=>D.BN[d]).join(', ')+'\n\n'+t.info);frameTribe(t)}
function district(id){const l=of(id);show(D.BN[id]+' জেলা',l.length?'বইয়ের তালিকা অনুযায়ী উপজাতি (নামে চাপুন):':'বইয়ের বসবাস তালিকায় এই জেলার নাম নেই। এর মানে এখানে কোনো উপজাতি নেই, তা নয়।',l.map(t=>[t.n,()=>tribe(t)]))}
function all(){qz=null;mode='all';cur=null;paint();info.style.display='none';home()}
function census(){qz=null;mode='census';paint();home();show('📊 জনশুমারি ২০২২',D.CARDS['জনশুমারি ২০২২']+'\n\n3D: লাল উঁচু = সবচেয়ে জনবহুল (ঢাকা), নীল = সবচেয়ে কম (বান্দরবান), হালকা নীল = বরিশাল বিভাগ। উচ্চতা প্রতীকী, অনুপাত অনুযায়ী নয়।')}
function cards(k){show(k||'তথ্য',k?D.CARDS[k]:'',Object.keys(D.CARDS).map(x=>[x,()=>cards(x),x===k]))}
const mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
function quiz(){mode='quiz';paint();qz={list:mix(D.Q).slice(0,10),n:0,score:0};ask()}
function ask(){const[q,a,...w]=qz.list[qz.n];show('কুইজ '+bn(qz.n+1)+'/'+bn(qz.list.length),q);const bx=el('div','display:flex;flex-direction:column;gap:5px;margin-top:6px',null,info);let done=false;
  mix([a,...w]).forEach(o=>{const b=btn(o,bx,()=>{if(done)return;done=true;if(o===a)qz.score++;else b.style.background='#b23c17';[...bx.children].forEach(c=>{if(c.textContent===a)c.style.background='#2e7d32'});
    const end=qz.n+1>=qz.list.length;if(end)el('div','margin-top:6px;font-weight:700','ফলাফল: '+bn(qz.score)+'/'+bn(qz.list.length),info);
    btn(end?'আবার খেলুন':'পরের প্রশ্ন ›',info,()=>{if(end)quiz();else{qz.n++;ask()}}).style.marginTop='6px';info.scrollTop=info.scrollHeight})})}

function drawTags(){const w=cv.clientWidth,h=cv.clientHeight,used=[],near=cam.position.distanceTo(ctl.target);let n=0;
  let ids=Object.keys(dist);if(mode==='tribe')ids=cur.d;else if(mode==='census')ids=['Dhaka','Bandarban','Barisal'];else if(mode==='quiz')ids=[];else ids=ids.filter(id=>of(id).length||near<6);
  ids.forEach(id=>{const d=dist[id],q=V(d.c,.1*d.h+.4).project(cam);if(q.z>1||Math.abs(q.x)>1||Math.abs(q.y)>1)return;const x=(q.x+1)*w/2,y=(1-q.y)*h/2,s=D.BN[id],W=s.length*7+10;
    if(used.some(u=>Math.abs(u[0]-x)<(u[2]+W)/2&&Math.abs(u[1]-y)<17))return;used.push([x,y,W]);
    const e=tags[n]||(tags[n]=el('div','position:absolute;transform:translate(-50%,-50%);font-size:12px;font-weight:700;white-space:nowrap;pointer-events:none;color:#fff;text-shadow:0 0 3px #000,0 0 3px #000,0 0 3px #000',null,labels));n++;e.style.display='block';e.style.left=x+'px';e.style.top=y+'px';if(e.textContent!==s)e.textContent=s});
  for(;n<tags.length;n++)tags[n].style.display='none'}

function loop(now){raf=requestAnimationFrame(loop);const dt=Math.max(0,Math.min(.05,(now-last)/1000||0));last=now;time+=dt;
  const w=cv.clientWidth,h=cv.clientHeight,pr=R.getPixelRatio();if(cv.width!==Math.floor(w*pr)||cv.height!==Math.floor(h*pr)){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  Object.values(dist).forEach(d=>{d.h+=(d.goal-d.h)*Math.min(1,dt*6);d.group.scale.y=d.h});
  people.forEach(p=>{p.o.position.y=.1*p.d.h+Math.abs(Math.sin(time*2.5+p.ph))*.025;p.o.rotation.y=Math.sin(time+p.ph)*.5});
  if(fly){ctl.target.lerp(fly.t,.12);cam.position.lerp(fly.p,.12);if(cam.position.distanceTo(fly.p)<.02)fly=null}
  ctl.update();R.render(scene,cam);drawTags()}

function init(){
  box=el('div','position:fixed;left:0;right:0;top:env(safe-area-inset-top,0px);bottom:env(safe-area-inset-bottom,0px);z-index:100;background:#06182b;color:#fff;display:flex;flex-direction:column',null,document.body);
  const top=el('div','display:flex;gap:6px;align-items:center;padding:8px 8px 4px',null,box);el('b','flex:1;font-size:16px','👥 জনসংখ্যা ও উপজাতি',top);btn('✕',top,close);
  const row=()=>el('div','display:flex;gap:6px;overflow-x:auto;padding:3px 8px;flex:none',null,box);
  const r1=row();chips.all=btn('সব উপজাতি',r1,all);chips.census=btn('📊 জনশুমারি',r1,census);btn('📚 তথ্য',r1,()=>cards());btn('❓ কুইজ',r1,quiz);
  const r2=row();D.T.forEach(t=>{const b=chips[t.n]=btn(t.n,r2,()=>tribe(t));b.style.borderColor=hex(t.color);b.style.borderWidth='2px'});
  const stage=el('div','position:relative;flex:1;min-height:0;overflow:hidden',null,box);
  cv=el('canvas','position:absolute;inset:0;width:100%;height:100%;touch-action:none',null,stage);labels=el('div','position:absolute;inset:0;pointer-events:none;overflow:hidden',null,stage);
  info=el('div','display:none;max-height:38%;overflow:auto;padding:8px 10px;background:#08233a;font-size:13.5px;line-height:1.55;border-top:1px solid #2c5c80;flex:none',null,box);
  R=new T3.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio));
  scene=new T3.Scene();scene.background=new T3.Color(0x0a2b47);scene.add(new T3.AmbientLight(0xffffff,.7));const l=new T3.DirectionalLight(0xffffff,.5);l.position.set(-3,6,3);scene.add(l);
  cam=new T3.PerspectiveCamera(40,(cv.clientWidth||1)/(cv.clientHeight||1),.05,200);
  ctl=new T3.MapControls(cam,cv);ctl.minDistance=1;ctl.maxDistance=40;ctl.maxPolarAngle=1.2;
  const ray=new T3.Raycaster();let down=null;
  cv.addEventListener('pointerdown',e=>{fly=null;down=e.isPrimary?[e.clientX,e.clientY]:null});
  cv.addEventListener('pointerup',e=>{if(!down||mode==='quiz'||Math.hypot(e.clientX-down[0],e.clientY-down[1])>8)return;const b=cv.getBoundingClientRect();
    ray.setFromCamera(new T3.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);const hit=ray.intersectObjects(scene.children,true).find(h=>h.object.userData.id);if(hit)district(hit.object.userData.id)});
  land();paint();home();cam.position.copy(fly.p);ctl.target.copy(fly.t);fly=null}
function open(){if(window.endQuiz)window.endQuiz();if(!box)init();else box.style.display='flex';cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop)}
function close(){cancelAnimationFrame(raf);box.style.display='none'}
const b=el('button','','👥',document.getElementById('side'));b.setAttribute('aria-label','জনসংখ্যা ও উপজাতি');b.title='জনসংখ্যা ও উপজাতি';b.onclick=open;
})();
