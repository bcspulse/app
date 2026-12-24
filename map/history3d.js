/* প্রাচীন বাংলা (3D) */
(function(){
const T3=THREE,D=window.HISTORY,BNAME=window.PEOPLE.BN;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const el=(t,c,x,p)=>{const e=document.createElement(t);if(c)e.style.cssText=c;if(x)e.textContent=x;if(p)p.append(e);return e};
const K=Math.cos(23.7*Math.PI/180),S=1.6,V=(p,y=0)=>new T3.Vector3((p[0]-90.3)*K*S,y,-(p[1]-23.8)*S);
const BTN='padding:6px 10px;margin:0;font:inherit;font-size:13px;border-radius:14px;border:1px solid #4a7fa8;background:#0d3150;color:#fff;white-space:nowrap;min-height:0';
const btn=(x,p,f)=>{const b=el('button',BTN,x,p);b.onclick=f;return b};
const on=(b,v)=>{b.style.background=v?'#1f8fd6':'#0d3150'};
const hex=c=>'#'+c.toString(16).padStart(6,'0');
const BASE=0x56705f;
let box,cv,R,scene,cam,ctl,raf,labels,info,qz=null,last=0,time=0,mode='all',cur=null,fly=null,chips={},trip=null;
const dist={},extra=[],tags=[],models={};
const of=d=>D.J.filter(t=>t.d.includes(d));

function land(){window.BDGEO.features.forEach(f=>{const id=f.properties.ADM2_EN,g=f.geometry,m=g.type==='Polygon'?[g.coordinates]:g.coordinates;
  const group=new T3.Group(),mat=new T3.MeshLambertMaterial({color:BASE});let best=null,area=0;
  m.forEach(p=>{const r=p[0];if(r.length<4)return;const sh=new T3.Shape(r.map(a=>{const v=V(a);return new T3.Vector2(v.x,-v.z)}));
    const geo=new T3.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:false});geo.rotateX(-Math.PI/2);const mesh=new T3.Mesh(geo,mat);mesh.userData.id=id;group.add(mesh);
    const line=new T3.Line(new T3.BufferGeometry().setFromPoints(r.map(a=>V(a,.101))),new T3.LineBasicMaterial({color:0xe8f5e9,transparent:true,opacity:.45}));group.add(line);
    let s=0,x=0,y=0;for(let i=0;i<r.length-1;i++){const c=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];s+=c;x+=(r[i][0]+r[i+1][0])*c;y+=(r[i][1]+r[i+1][1])*c}
    if(Math.abs(s)>area){area=Math.abs(s);best=[x/(3*s),y/(3*s)]}});
  scene.add(group);dist[id]={id,group,mat,c:best,h:1,goal:1}});
  const sea=new T3.Mesh(new T3.PlaneGeometry(80,60),new T3.MeshBasicMaterial({color:0x0a2b47}));sea.rotation.x=-Math.PI/2;sea.position.y=-.02;scene.add(sea)}

/* পশ্চিমবঙ্গের অংশ ও স্থাপনা */
function west(){Object.entries(D.WEST).forEach(([n,s])=>{const r=s.split(' ').map(p=>p.split(',').map(Number)),sh=new T3.Shape(r.map(a=>{const v=V(a);return new T3.Vector2(v.x,-v.z)}));
  const geo=new T3.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:false});geo.rotateX(-Math.PI/2);const mat=new T3.MeshLambertMaterial({color:BASE,transparent:true,opacity:.5}),m=new T3.Mesh(geo,mat);scene.add(m);
  const c=r.reduce((a,p)=>[a[0]+p[0]/r.length,a[1]+p[1]/r.length],[0,0]);dist['w:'+n]={id:'w:'+n,group:m,mat,c,h:1,goal:1,name:n+' (ভারত)'}})}
function model(kind){const g=new T3.Group(),L=c=>new T3.MeshLambertMaterial({color:c}),add=(geo,c,y)=>{const m=new T3.Mesh(geo,L(c));m.position.y=y;g.add(m);return m};
  if(kind==='lake'){add(new T3.BoxGeometry(.18,.02,.12),0x29b6f6,.01)}
  else if(kind==='stupa'){[[.2,0x9c5a3c],[.14,0xb06a45],[.09,0xc47b52]].forEach(([w,c],i)=>add(new T3.BoxGeometry(w,.04,w),c,.02+i*.04));add(new T3.SphereGeometry(.035,12,8),0xf3e0b5,.15);add(new T3.ConeGeometry(.012,.06,8),0xffc107,.21)}
  else if(kind==='temple'){add(new T3.BoxGeometry(.11,.07,.09),0xd1603d,.035);add(new T3.ConeGeometry(.085,.08,4),0x8e2f1c,.11).rotation.y=Math.PI/4;add(new T3.SphereGeometry(.014,8,6),0xffc107,.16)}
  else{[-.07,0,.07].forEach(x=>{add(new T3.BoxGeometry(.05,.08,.05),0xc9a26b,.04).position.x=x});add(new T3.BoxGeometry(.2,.03,.07),0xa9834f,.015)}
  return g}
function sites(){D.SITES.forEach(s=>{const o=model(s.kind);o.scale.setScalar(1.4);scene.add(o);scene.updateMatrixWorld(true);const hit=new T3.Raycaster(V(s.p,5),new T3.Vector3(0,-1,0)).intersectObjects(scene.children,true).find(h=>h.object.userData.id);models[s.n]={o,s,on:hit&&hit.object.userData.id}})}
function clearExtra(){extra.splice(0).forEach(o=>{scene.remove(o);o.traverse(x=>{x.geometry&&x.geometry.dispose();x.material&&x.material.dispose()})});trip=null}
const has=(j,d)=>d.id.startsWith('w:')?j.west.includes(d.id.slice(2)):j.d.includes(d.id);
function paint(){clearExtra();const order=['তাম্রলিপ্ত','চন্দ্রদ্বীপ','পুণ্ড্র','বঙ্গ','সমতট','হরিকেল','গৌড়','রাঢ়','বরেন্দ্র'];
  Object.values(dist).forEach(d=>{let c=BASE,h=1;
    if(mode==='all'){const j=order.map(n=>D.J.find(x=>x.n===n)).find(x=>has(x,d));if(j&&!(d.id==='w:বর্ধমান'&&j.n==='গৌড়'&&false)){c=j.color;h=1.7}}
    else if(mode==='janapad'&&has(cur,d)){c=cur.color;h=3}
    d.mat.color.setHex(c);d.goal=h});
  Object.entries(chips).forEach(([k,b])=>on(b,k===(mode==='era'?'e:'+cur.n:mode==='janapad'||mode==='route'?cur.n:mode)))}
function flyTo(c,d){fly={t:c.clone(),p:c.clone().add(new T3.Vector3(0,d*.78,d*.63))}}
function frame(pts,min){const b=new T3.Box3().setFromPoints(pts),c=b.getCenter(new T3.Vector3()),s=b.getSize(new T3.Vector3());c.y=0;flyTo(c,Math.max(min,Math.max(s.x/Math.min(1,cam.aspect),s.z)*1.8))}
function home(){flyTo(new T3.Vector3(-.4,0,0),Math.max(13,12.5/cam.aspect))}
function show(title,text,actions){info.textContent='';info.style.display='block';const h=el('div','display:flex;gap:8px;align-items:start',null,info);el('b','flex:1;font-size:15px;color:#7fd8ff',title,h);btn('✕',h,()=>{info.style.display='none'});
  if(actions){const a=el('div','display:flex;gap:6px;flex-wrap:wrap;margin:6px 0',null,info);actions.forEach(([x,f,v])=>{const b=btn(x,a,f);if(v)on(b,true)})}
  if(text)el('div','white-space:pre-line;margin-top:4px',text,info);info.scrollTop=0}
function janapad(j){qz=null;mode='janapad';cur=j;paint();show(j.n+' জনপদ','রাজধানী: '+j.cap+'\nঅবস্থান: '+j.where+(j.extra?'\n\n'+j.extra:'')+'\n\nসীমানা আনুমানিক।');
  const pts=Object.values(dist).filter(d=>has(j,d)).map(d=>V(d.c));frame(pts,4.5)}
function era(e){qz=null;mode='era';cur=e;paint();const i=D.ERA.indexOf(e);
  const nav=[];if(i>0)nav.push(['‹ '+D.ERA[i-1].n,()=>era(D.ERA[i-1])]);if(i<D.ERA.length-1)nav.push([D.ERA[i+1].n+' ›',()=>era(D.ERA[i+1])]);
  show(e.n+(e.n==='মাৎস্যন্যায়'?'':' যুগ'),e.info,nav);if(e.sites.length)frame(e.sites.map(n=>V(models[n].s.p)),6);else home()}
function route(r){qz=null;mode='route';cur=r;paint();const curve=new T3.CatmullRomCurve3(r.path.map(p=>V(p,.3)),false,'centripetal'),len=curve.getLength(),n=Math.max(12,Math.round(len*7));
  for(let i=0;i<=n;i++){const m=new T3.Mesh(new T3.SphereGeometry(.035,8,6),new T3.MeshBasicMaterial({color:r.color}));m.position.copy(curve.getPointAt(i/n));scene.add(m);extra.push(m)}
  const o=new T3.Group(),mat=new T3.MeshLambertMaterial({color:r.color}),body=new T3.Mesh(new T3.ConeGeometry(.08,.22,12),mat),head=new T3.Mesh(new T3.SphereGeometry(.05,12,10),new T3.MeshLambertMaterial({color:0xf1c7a0}));body.position.y=.11;head.position.y=.25;o.add(body,head);scene.add(o);extra.push(o);
  trip={curve,o,u:0,dur:Math.min(14,5+len*.5)};show(r.n+'-এর যাত্রা',r.info,[['↻ আবার দেখাও',()=>route(r)]]);frame(curve.getPoints(30),4.5)}
function site(s){show(s.n,s.info);flyTo(V(s.p),3.5)}
function district(id){const d=dist[id],l=D.J.filter(j=>has(j,d));show(d.name||BNAME[id]+' জেলা',l.length?'যে প্রাচীন জনপদের অংশ (নামে চাপুন):':'বইয়ের জনপদ ছকে এই জেলার নাম নেই।',l.map(j=>[j.n,()=>janapad(j)]))}
function all(){qz=null;mode='all';cur=null;paint();info.style.display='none';home()}
function cards(k){show(k||'তথ্য',k?D.CARDS[k]:'',Object.keys(D.CARDS).map(x=>[x,()=>cards(x),x===k]))}
const mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
function quiz(){mode='quiz';paint();qz={list:mix(D.Q).slice(0,10),n:0,score:0};ask()}
function ask(){const[q,a,...w]=qz.list[qz.n];show('কুইজ '+bn(qz.n+1)+'/'+bn(qz.list.length),q);const bx=el('div','display:flex;flex-direction:column;gap:5px;margin-top:6px',null,info);let done=false;
  mix([a,...w]).forEach(o=>{const b=btn(o,bx,()=>{if(done)return;done=true;if(o===a)qz.score++;else b.style.background='#b23c17';[...bx.children].forEach(c=>{if(c.textContent===a)c.style.background='#2e7d32'});
    const end=qz.n+1>=qz.list.length;if(end)el('div','margin-top:6px;font-weight:700','ফলাফল: '+bn(qz.score)+'/'+bn(qz.list.length),info);
    btn(end?'আবার খেলুন':'পরের প্রশ্ন ›',info,()=>{if(end)quiz();else{qz.n++;ask()}}).style.marginTop='6px';info.scrollTop=info.scrollHeight})})}

function drawTags(){const w=cv.clientWidth,h=cv.clientHeight,used=[];let n=0;const list=[],near=cam.position.distanceTo(ctl.target);
  const put=(x,v,c,f)=>list.push({x,v,c,f});
  if(mode!=='quiz'){
    if(mode==='route'){const r=cur;if(r.n==='আলেকজান্ডার'){put('ঝিলাম',V(r.path[1],.4),'#fff');put('বিপাশা নদী',V(r.path[2],.4),'#fff');put('বাংলা',V([90,24],.4),'#ffd54f')}
      else put(r.n,trip.o.position.clone().setY(.55),'#fff')}
    D.SITES.forEach(s=>{const show_=mode==='all'?near<9||['মহাস্থানগড়'].includes(s.n):mode==='era'?cur.sites.includes(s.n):mode==='janapad'?near<5:false;if(show_)put(s.n,V(s.p,.45),'#ffd54f',()=>site(s))});
    if(mode==='all'||mode==='janapad')D.J.forEach(j=>{if(mode==='janapad'&&j!==cur)return;const at={'পুণ্ড্র':[89.2,25.65],'বঙ্গ':[90.2,23.2],'গৌড়':[88.15,24.55],'সমতট':[91.0,23.25],'রাঢ়':[87.5,23.35],'হরিকেল':[92.15,22.7],'বরেন্দ্র':[88.75,24.75],'চন্দ্রদ্বীপ':[90.25,22.6],'তাম্রলিপ্ত':[87.85,22.2]}[j.n];put(j.n,V(at,.45),'#fff',()=>janapad(j))})}
  list.forEach(o=>{const q=o.v.clone().project(cam);if(q.z>1||Math.abs(q.x)>1||Math.abs(q.y)>1)return;const x=(q.x+1)*w/2,y=(1-q.y)*h/2,W=o.x.length*7+14;
    if(used.some(u=>Math.abs(u[0]-x)<(u[2]+W)/2&&Math.abs(u[1]-y)<18))return;used.push([x,y,W]);
    const e=tags[n]||(tags[n]=el('div','position:absolute;transform:translate(-50%,-50%);font-size:13px;font-weight:700;white-space:nowrap;padding:2px;text-shadow:0 0 3px #000,0 0 3px #000,0 0 3px #000',null,labels));n++;e.style.display='block';e.style.left=x+'px';e.style.top=y+'px';e.style.color=o.c;e.style.pointerEvents=o.f?'auto':'none';if(e.textContent!==o.x)e.textContent=o.x;e.onclick=o.f||null});
  for(;n<tags.length;n++)tags[n].style.display='none'}
function loop(now){raf=requestAnimationFrame(loop);const dt=Math.max(0,Math.min(.05,(now-last)/1000||0));last=now;time+=dt;
  const w=cv.clientWidth,h=cv.clientHeight,pr=R.getPixelRatio();if(cv.width!==Math.floor(w*pr)||cv.height!==Math.floor(h*pr)){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  Object.values(dist).forEach(d=>{d.h+=(d.goal-d.h)*Math.min(1,dt*6);d.group.scale.y=d.h});
  Object.values(models).forEach(m=>{const d=dist[m.on];m.o.position.copy(V(m.s.p,.1*(d?d.h:1)));m.o.visible=mode!=='route'&&(mode!=='era'||cur.sites.includes(m.s.n))});
  if(trip){trip.u=Math.min(1,trip.u+dt/trip.dur);const p=trip.curve.getPointAt(trip.u);trip.o.position.set(p.x,.3+Math.abs(Math.sin(time*6))*.04,p.z)}
  if(fly){ctl.target.lerp(fly.t,.12);cam.position.lerp(fly.p,.12);if(cam.position.distanceTo(fly.p)<.02)fly=null}
  ctl.update();R.render(scene,cam);drawTags()}

function init(){
  box=el('div','position:fixed;left:0;right:0;top:env(safe-area-inset-top,0px);bottom:env(safe-area-inset-bottom,0px);z-index:100;background:#06182b;color:#fff;display:flex;flex-direction:column',null,document.body);
  const top=el('div','display:flex;gap:6px;align-items:center;padding:8px 8px 4px',null,box);el('b','flex:1;font-size:16px','🏛️ প্রাচীন বাংলা',top);btn('✕',top,close);
  const row=()=>el('div','display:flex;gap:6px;overflow-x:auto;padding:3px 8px;flex:none',null,box);
  const r1=row();chips.all=btn('সব জনপদ',r1,all);btn('📚 তথ্য',r1,()=>cards());btn('❓ কুইজ',r1,quiz);
  const r2=row();el('span','align-self:center;font-size:12px','জনপদ:',r2);D.J.forEach(j=>{const b=chips[j.n]=btn(j.n,r2,()=>janapad(j));b.style.borderColor=hex(j.color);b.style.borderWidth='2px'});
  const r3=row();el('span','align-self:center;font-size:12px','যুগ:',r3);D.ERA.forEach(e=>{chips['e:'+e.n]=btn(e.n,r3,()=>era(e))});
  const r4=row();el('span','align-self:center;font-size:12px','যাত্রা:',r4);D.ROUTES.forEach(r=>{chips[r.n]=btn(r.n,r4,()=>route(r))});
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
  land();west();sites();paint();home();cam.position.copy(fly.p);ctl.target.copy(fly.t);fly=null}
function open(){if(window.endQuiz)window.endQuiz();if(!box)init();else box.style.display='flex';cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop)}
function close(){cancelAnimationFrame(raf);box.style.display='none'}
const b=el('button','','🏛️',document.getElementById('side'));b.setAttribute('aria-label','প্রাচীন বাংলা');b.title='প্রাচীন বাংলা';b.onclick=open;
})();
