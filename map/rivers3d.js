/* বাংলাদেশের নদ-নদী (3D, বহমান) */
(function(){
const T=THREE,D=window.RIVERS;
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
const el=(t,c,x,p)=>{const e=document.createElement(t);if(c)e.style.cssText=c;if(x)e.textContent=x;if(p)p.append(e);return e};
const K=Math.cos(23.7*Math.PI/180),S=1.6;
const V=(p,y=0)=>new T.Vector3((p[0]-90.3)*K*S,y,-(p[1]-23.8)*S);
const BTN='padding:6px 10px;margin:0;font:inherit;font-size:13px;border-radius:14px;border:1px solid #4a7fa8;background:#0d3150;color:#fff;white-space:nowrap;min-height:0';
const btn=(x,p,f)=>{const b=el('button',BTN,x,p);b.onclick=f;return b};
const on=(b,v)=>{b.style.background=v?'#1f8fd6':'#0d3150'};

let box,cv,R,scene,cam,ctl,raf,labels,info,qz=null,last=0,time=0,flow=true,sel=null,solo=false,filter='সব নদী',pinKey=null,trip=null,fly=null;
const rivers={},boats=[],jumpers=[],rings=[];

/* জেলার বহুভুজ দিয়ে বাংলাদেশ */
const polys=[];
function bounds(){window.BDGEO.features.forEach(f=>{const g=f.geometry,m=g.type==='Polygon'?[g.coordinates]:g.coordinates;m.forEach(p=>{const r=p[0],xs=r.map(a=>a[0]),ys=r.map(a=>a[1]);polys.push({r,div:f.properties.ADM1_EN,b:[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]})})})}
function inBD(x,y){return polys.some(({r,b})=>{if(x<b[0]||x>b[2]||y<b[1]||y>b[3])return false;let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const[a,d]=r[i],[e,f]=r[j];if((d>y)!==(f>y)&&x<(e-a)*(y-d)/(f-d)+a)c=!c}return c})}
function land(){const shades=[0x3f7d46,0x488a4c,0x539152,0x3a7443,0x5c9656,0x45804a,0x4f8d50,0x397045],divs=[...new Set(polys.map(p=>p.div))];
  polys.forEach(({r,div})=>{if(r.length<4)return;const sh=new T.Shape(r.map(a=>{const v=V(a);return new T.Vector2(v.x,-v.z)}));
    const g=new T.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,-.125,0);
    scene.add(new T.Mesh(g,new T.MeshLambertMaterial({color:shades[divs.indexOf(div)%8]})));
    scene.add(new T.Line(new T.BufferGeometry().setFromPoints(r.map(a=>V(a,.001))),new T.LineBasicMaterial({color:0x9cc99a,transparent:true,opacity:.35})))});
  const sea=new T.Mesh(new T.PlaneGeometry(80,60),new T.MeshBasicMaterial({color:0x0a2b47}));sea.rotation.x=-Math.PI/2;sea.position.y=-.14;scene.add(sea)}

/* বহমান পানি: উজান থেকে ভাটিতে ঢেউ ও ঝিলিক */
const VS='attribute vec2 st;attribute float out_;varying vec2 v;varying float o;void main(){v=st;o=out_;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const FS=`uniform float t,dim;uniform vec3 col;varying vec2 v;varying float o;
void main(){if(o>.5&&fract(v.x*4.)>.6)discard;
float e=abs(v.y);
float w=sin(v.x*22.-t*5.+sin(v.y*3.+v.x*5.)*1.4);
float g=pow(max(0.,sin(v.x*51.-t*11.+v.y*5.)),14.)*(1.-e);
vec3 c=mix(col*1.15,col*.6,e)+vec3(.16,.26,.3)*smoothstep(.45,1.,w)+vec3(.9)*g;
gl_FragColor=vec4(c,(o>.5?.6:1.)*dim);}`;
function ribbon(r){const curve=new T.CatmullRomCurve3(r.path.map(p=>V(p)),false,'centripetal'),len=curve.getLength(),n=Math.max(24,Math.ceil(len*26));
  const half=[0,.013,.024,.048][r.w],pos=[],st=[],out=[],idx=[];
  for(let i=0;i<=n;i++){const u=i/n,p=curve.getPointAt(u),d=curve.getTangentAt(u),s=new T.Vector3(-d.z,0,d.x).normalize(),h=half*(.55+.65*u);
    const lon=p.x/(K*S)+90.3,lat=-p.z/S+23.8,o=inBD(lon,lat)?0:1,y=.012+r.w*.002;
    [-1,1].forEach(k=>{pos.push(p.x+s.x*h*k,y,p.z+s.z*h*k);st.push(u*len,k);out.push(o)});
    if(i<n){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('st',new T.Float32BufferAttribute(st,2));g.setAttribute('out_',new T.Float32BufferAttribute(out,1));g.setIndex(idx);
  const m=new T.ShaderMaterial({uniforms:{t:{value:0},dim:{value:1},col:{value:new T.Color(0x22a7e8)}},vertexShader:VS,fragmentShader:FS,transparent:true,side:T.DoubleSide,depthWrite:false});
  const mesh=new T.Mesh(g,m);mesh.renderOrder=r.w;scene.add(mesh);
  const bd=r.path.filter(p=>inBD(p[0],p[1])),mid=(bd.length?bd:r.path)[Math.floor((bd.length||r.path.length)/2)];
  rivers[r.id]={...r,curve,len,mesh,m,at:V(mid,.04)}}

/* নৌকা, ডলফিন, মাছ */
function boat(){const g=new T.Group(),h=new T.Mesh(new T.SphereGeometry(.03,10,6),new T.MeshLambertMaterial({color:0x7a3f16}));h.scale.set(.65,.45,1.8);g.add(h);
  const sh=new T.Shape([new T.Vector2(0,0),new T.Vector2(.06,0),new T.Vector2(0,.09)]),s=new T.Mesh(new T.ShapeGeometry(sh),new T.MeshBasicMaterial({color:0xfff1d0,side:T.DoubleSide}));s.rotation.y=Math.PI/2;s.position.set(0,.01,.03);g.add(s);scene.add(g);return g}
function life(){[['padma',0],['padma',.55],['meghna',.3],['jamuna',.7],['karna',.45],['surma',.2],['pashur',.5]].forEach(([id,p])=>boats.push({id,p,o:boat()}));
  [['halda',.35,0x9aa7b5],['halda',.6,0xd9c38a],['halda',.8,0x9aa7b5],['meghna',.75,0x9aa7b5]].forEach(([id,u,c],i)=>{const o=new T.Mesh(new T.SphereGeometry(.018,8,6),new T.MeshLambertMaterial({color:c}));o.scale.set(.6,.7,2);scene.add(o);jumpers.push({id,u,o,ph:i*1.7})});
  D.PINS['মিলনস্থল'].forEach((p,i)=>{const o=new T.Mesh(new T.RingGeometry(.045,.06,24),new T.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false}));o.rotation.x=-Math.PI/2;o.position.copy(V(p.p,.03));scene.add(o);rings.push({o,ph:i*.37})})}
function animate(dt){time+=dt;Object.values(rivers).forEach(r=>r.m.uniforms.t.value=time);
  boats.forEach(b=>{const r=rivers[b.id];b.p=(b.p+dt*.09/r.len)%1;const p=r.curve.getPointAt(b.p),d=r.curve.getTangentAt(b.p);b.o.position.set(p.x,.035+Math.sin(time*3+b.p*40)*.004,p.z);b.o.lookAt(p.x+d.x,.035,p.z+d.z);b.o.visible=r.mesh.visible});
  jumpers.forEach(j=>{const r=rivers[j.id],c=(time*.45+j.ph)%3,up=c<1,p=r.curve.getPointAt(j.u),d=r.curve.getTangentAt(j.u);j.o.visible=up&&r.mesh.visible;if(up){const h=Math.sin(c*Math.PI)*.09;j.o.position.set(p.x+d.x*(c-.5)*.12,h,p.z+d.z*(c-.5)*.12);j.o.lookAt(j.o.position.x+d.x,h+Math.cos(c*Math.PI)*.8,j.o.position.z+d.z)}});
  rings.forEach(g=>{const k=(time*.7+g.ph)%1;g.o.scale.setScalar(.6+k*1.8);g.o.material.opacity=1-k})}

/* দেখানো ও রং */
const ids=s=>(s||'').split(' ').filter(Boolean);
function paint(){const g=D.G[filter]&&ids(D.G[filter]),tr=sel?ids(D.TRIB[sel]):[],br=sel?ids(D.BR[sel]):[];
  Object.values(rivers).forEach(r=>{let c=0x22a7e8,dim=1,vis=true;
    if(sel){if(r.id===sel)c=0x35e0ff;else if(tr.includes(r.id))c=0xffa23a;else if(br.includes(r.id))c=0xc58cff;else{dim=.22;if(solo)vis=false}}
    else if(g&&!g.includes(r.id))dim=.16;
    r.m.uniforms.col.value.setHex(c);r.m.uniforms.dim.value=dim;r.mesh.visible=vis})}
function frameRiver(r){const b=new T.Box3().setFromPoints(r.curve.getPoints(40));
  /* উজানের বিদেশি অংশ অনেক লম্বা হলে বাংলাদেশের আশেপাশে রাখা */
  b.min.max(V([87,27.6]));b.max.min(V([93.5,20.5]));const c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3());c.y=0;
  const d=Math.max(2.2,Math.max(s.x/Math.min(1,cam.aspect),s.z)*1.7);flyTo(c,d)}
function flyTo(c,d){fly={t:c.clone(),p:c.clone().add(new T.Vector3(0,d*.82,d*.57))}}
function home(){const d=Math.max(12,9.2/cam.aspect);flyTo(new T.Vector3(.15,0,0),d)}

function show(title,text,actions){info.textContent='';info.style.display='block';const h=el('div','display:flex;gap:8px;align-items:start',null,info);el('b','flex:1;font-size:15px;color:#7fd8ff',title,h);btn('✕',h,()=>{info.style.display='none';pick(null)});
  if(actions){const a=el('div','display:flex;gap:6px;flex-wrap:wrap;margin:6px 0',null,info);actions.forEach(([x,f,v])=>{const b=btn(x,a,f);if(v)on(b,true)})}
  if(text)el('div','white-space:pre-line;margin-top:4px',text,info);info.scrollTop=0}
function pick(id,keep){trip=null;sel=id;if(!id){solo=false;paint();return}if(qz)endQuiz();paint();const r=rivers[id];
  const rows=Object.entries(r.f).map(([k,v])=>k+': '+v),tr=ids(D.TRIB[id]),br=ids(D.BR[id]);
  if(tr.length||br.length)rows.push('\nমানচিত্রে রং: '+(tr.length?'কমলা = উপনদী  ':'')+(br.length?'বেগুনি = শাখা নদী':''));
  rows.push('\n⚠ গতিপথ আনুমানিক। ভাঙা (ড্যাশ) রেখা = বাংলাদেশের বাইরে।');
  show(r.n,rows.join('\n'),[[solo?'সব নদী দেখাও':'শুধু এই নদী',()=>{solo=!solo;pick(id,true)},solo],['⛵ নদীর যাত্রা',()=>journey(id)],['ম্যাপে আনো',()=>frameRiver(r)]]);
  if(!keep)frameRiver(r)}
function journey(id){const r=rivers[id];fly=null;sel=id;paint();trip={r,u:0,dur:Math.min(30,6+r.len*1.5),o:boat()};trip.o.scale.setScalar(1.6);
  if(!flow)setFlow(true);
  const f=r.f;show('⛵ '+r.n+'-এর যাত্রা','',[['থামাও',()=>pick(id)]]);el('div','margin-top:4px',null,info).id='rvTrip';
  trip.a=f['উৎপত্তি']||f['উৎস']||'উজান';trip.b=f['পতিতস্থল']||'ভাটি'}
function stepTrip(dt){const t=trip;t.u=Math.min(1,t.u+dt/t.dur);const p=t.r.curve.getPointAt(t.u),d=t.r.curve.getTangentAt(t.u);t.o.position.set(p.x,.05,p.z);t.o.lookAt(p.x+d.x,.05,p.z+d.z);
  const goal=new T.Vector3(p.x,0,p.z);ctl.target.lerp(goal,.08);cam.position.lerp(goal.clone().add(new T.Vector3(0,2.3,1.8)),.08);
  const s=document.getElementById('rvTrip');if(s)s.textContent=(t.u<.33?'উৎপত্তি: '+t.a:t.u<.75?'বয়ে চলছে… '+bn(Math.round(t.u*100))+'%':'পতিতস্থল: '+t.b)}

/* নাম ও পিন (HTML) */
const tags=[];
function tag(){const d=el('div','position:absolute;transform:translate(-50%,-50%);font-size:12px;font-weight:700;white-space:nowrap;pointer-events:auto;text-shadow:0 0 3px #000,0 0 3px #000,0 0 3px #000;display:none;padding:2px',null,labels);return d}
function drawTags(){const w=cv.clientWidth,h=cv.clientHeight,used=[],list=[];
  if(pinKey)D.PINS[pinKey].forEach(p=>list.push({x:p.n,v:V(p.p,.04),c:'#ffd54f',dot:true,f:()=>show(p.n,pinKey+'\n'+p.i),z:5}));
  const near=cam.position.distanceTo(ctl.target);
  Object.values(rivers).forEach(r=>{if(!r.mesh.visible||r.m.uniforms.dim.value<.5)return;const min=near>9?3:near>5?2:1;if(!sel&&filter==='সব নদী'&&r.w<min)return;list.push({x:r.n,v:r.at,c:'#dff6ff',f:()=>pick(r.id),z:r.id===sel?9:r.w})});
  list.sort((a,b)=>b.z-a.z);let n=0;
  list.forEach(o=>{const q=o.v.clone().project(cam);if(q.z>1||Math.abs(q.x)>1||Math.abs(q.y)>1)return;const x=(q.x+1)*w/2,y=(1-q.y)*h/2,W=o.x.length*7+14;
    const clash=used.some(u=>Math.abs(u[0]-x)<(u[2]+W)/2&&Math.abs(u[1]-y)<17);if(clash&&!o.dot)return;
    const d=tags[n]||(tags[n]=tag());n++;d.style.display='block';d.style.left=x+'px';d.style.top=y+'px';d.style.color=o.c;const s=(o.dot?'📍':'')+(clash?'':o.x);if(d.textContent!==s)d.textContent=s;d.onclick=o.f;d.setAttribute('aria-label',o.x);if(!clash)used.push([x,y,W])});
  for(;n<tags.length;n++)tags[n].style.display='none'}

/* তালিকা, তথ্য, কুইজ */
function list(){show('নদীর তালিকা ('+bn(D.R.length)+')','');const inp=el('input','width:100%;box-sizing:border-box;margin:6px 0;padding:8px;font:inherit;border-radius:8px;border:0',null,info);inp.placeholder='নদীর নাম লিখুন…';
  const w=el('div','display:flex;flex-wrap:wrap;gap:5px',null,info);const draw=()=>{w.textContent='';D.R.filter(r=>r.n.includes(inp.value.trim())).sort((a,b)=>a.n.localeCompare(b.n,'bn')).forEach(r=>btn(r.n,w,()=>pick(r.id)))};inp.oninput=draw;draw()}
function cards(k){show(k||'নদী সম্পর্কিত তথ্য',k?D.CARDS[k]:'',Object.keys(D.CARDS).map(x=>[x,()=>cards(x),x===k]))}
const mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
function quiz(){pick(null);qz={list:mix(D.Q).slice(0,10),n:0,score:0};ask()}
function endQuiz(){qz=null}
function ask(){const[q,a,...w]=qz.list[qz.n];show('কুইজ '+bn(qz.n+1)+'/'+bn(qz.list.length),q);const box2=el('div','display:flex;flex-direction:column;gap:5px;margin-top:6px',null,info);let done=false;
  mix([a,...w]).forEach(o=>{const b=btn(o,box2,()=>{if(done)return;done=true;const ok=o===a;if(ok)qz.score++;[...box2.children].forEach(c=>{if(c.textContent===a)c.style.background='#2e7d32'});if(!ok)b.style.background='#b23c17';
    const end=qz.n+1>=qz.list.length;if(end)el('div','margin-top:6px;font-weight:700','ফলাফল: '+bn(qz.score)+'/'+bn(qz.list.length),info);
    btn(end?'আবার খেলুন':'পরের প্রশ্ন ›',info,()=>{if(end)quiz();else{qz.n++;ask()}}).style.marginTop='6px';info.scrollTop=info.scrollHeight})})}
function setFlow(v){flow=v;flowBtn.textContent=v?'⏸ স্রোত':'▶ স্রোত'}
let flowBtn;

function loop(now){raf=requestAnimationFrame(loop);const dt=Math.max(0,Math.min(.05,(now-last)/1000||0));last=now;
  const w=cv.clientWidth,h=cv.clientHeight,pr=R.getPixelRatio();if(cv.width!==Math.floor(w*pr)||cv.height!==Math.floor(h*pr)){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
  if(flow){animate(dt);if(trip){stepTrip(dt)}}
  if(tripBoat&&(!trip||trip.o!==tripBoat)){scene.remove(tripBoat);tripBoat=null}
  if(trip)tripBoat=trip.o;
  if(fly){ctl.target.lerp(fly.t,.12);cam.position.lerp(fly.p,.12);if(cam.position.distanceTo(fly.p)<.02)fly=null}
  ctl.update();R.render(scene,cam);drawTags()}
let tripBoat=null;

function init(){bounds();
  box=el('div','position:fixed;left:0;right:0;top:env(safe-area-inset-top,0px);bottom:env(safe-area-inset-bottom,0px);z-index:100;background:#06182b;color:#fff;display:flex;flex-direction:column',null,document.body);
  const top=el('div','display:flex;gap:6px;align-items:center;padding:8px 8px 4px',null,box);el('b','flex:1;font-size:16px','🏞️ বাংলাদেশের নদ-নদী',top);btn('✕',top,close);
  const row=()=>el('div','display:flex;gap:6px;overflow-x:auto;padding:3px 8px;flex:none',null,box);
  const r1=row();btn('🔎 নদীর তালিকা',r1,list);btn('📚 তথ্য',r1,()=>{pick(null);cards()});btn('❓ কুইজ',r1,quiz);flowBtn=btn('',r1,()=>setFlow(!flow));btn('⌂ পুরো ম্যাপ',r1,()=>{pick(null);info.style.display='none';home()});
  const r2=row(),fb={};Object.keys(D.G).forEach(k=>{fb[k]=btn(k,r2,()=>{filter=k;pick(null);info.style.display='none';Object.entries(fb).forEach(([a,b])=>on(b,a===k))})});on(fb[filter],true);
  const r3=row(),pb={};Object.keys(D.PINS).forEach(k=>{pb[k]=btn('📍'+k,r3,()=>{pinKey=pinKey===k?null:k;Object.entries(pb).forEach(([a,b])=>on(b,a===pinKey))})});
  const stage=el('div','position:relative;flex:1;min-height:0;overflow:hidden',null,box);
  cv=el('canvas','position:absolute;inset:0;width:100%;height:100%;touch-action:none',null,stage);labels=el('div','position:absolute;inset:0;pointer-events:none;overflow:hidden',null,stage);
  info=el('div','display:none;max-height:36%;overflow:auto;padding:8px 10px;background:#08233a;font-size:13.5px;line-height:1.55;border-top:1px solid #2c5c80;flex:none',null,box);
  R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio));
  scene=new T.Scene();scene.background=new T.Color(0x0a2b47);scene.add(new T.AmbientLight(0xffffff,.75));const l=new T.DirectionalLight(0xffffff,.45);l.position.set(-3,6,3);scene.add(l);
  cam=new T.PerspectiveCamera(40,(cv.clientWidth||1)/(cv.clientHeight||1),.05,200);
  ctl=new T.MapControls(cam,cv);ctl.minDistance=1;ctl.maxDistance=40;ctl.maxPolarAngle=1.2;
  cv.addEventListener('pointerdown',()=>{fly=null;if(trip)pick(trip.r.id,true)});
  land();D.R.forEach(ribbon);life();paint();setFlow(!matchMedia('(prefers-reduced-motion:reduce)').matches);animate(0);
  home();cam.position.copy(fly.p);ctl.target.copy(fly.t);fly=null}
function open(){if(window.endQuiz)window.endQuiz();if(!box)init();else box.style.display='flex';cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop)}
function close(){cancelAnimationFrame(raf);box.style.display='none'}
const b=el('button','','🏞️',document.getElementById('side'));b.setAttribute('aria-label','বাংলাদেশের নদ-নদী');b.title='বাংলাদেশের নদ-নদী';b.onclick=open;
})();
