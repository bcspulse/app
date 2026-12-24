/* যোগাযোগ ব্যবস্থা (3D) */
(function(){
const T=THREE,K=Math.cos(23.7*Math.PI/180),V=(p,y=.12)=>new T.Vector3((p[0]-90.3)*K*1.6,y,-(p[1]-23.8)*1.6);
const DHK=[90.4,23.8],NORAIL="Barisal,Patuakhali,Barguna,Jhalokati,Pirojpur,Bhola,Lakshmipur,Rangamati,Khagrachhari,Bandarban,Magura,Satkhira,Meherpur,Manikganj,Sherpur".split(',');
const M={
land:['🚚 স্থলবন্দর',0xffa726,[['বেনাপোল (বৃহত্তম) ↔ পেট্রাপোল',[88.9,23.04]],['বুড়িমারী ↔ চ্যাংড়াবান্ধা',[89.0,26.38]],['সোনামসজিদ ↔ মহদিপুর',[88.15,24.82]],['হিলি ↔ হিলি',[89.0,25.28]],['তামাবিল ↔ ডাউকি',[92.02,25.18]],['ভোলাগঞ্জ ↔ চেরাপুঞ্জি (মেঘালয়)',[91.75,25.17]],['আখাউড়া ↔ আগরতলা',[91.22,23.87]],['বাংলাবান্ধা ↔ ফুলবাড়ি',[88.4,26.63]],['টেকনাফ (মিয়ানমার)',[92.3,20.87]]],'বই: ২১টি বন্দর, চালু ১৬টি। অন্য সূত্রে সংখ্যা ভিন্ন; সর্বশেষ তালিকা মিলিয়ে নিন।'],
br:['🌉 সেতু ও টানেল',0xeceff1,[['পদ্মা সেতু ৬.১৫ কিমি — ২৫ জুন ২০২২',[90.261,23.4443]],['যমুনা সেতু ৪.৮ কিমি — ২৩ জুন ১৯৯৮',[89.7783,24.3986]],['যমুনা রেল সেতু ৪.৮ কিমি — ১৮ মার্চ ২০২৫',[89.7819,24.4024]],['হার্ডিঞ্জ ও লালন শাহ (১.৮ কিমি)',[89.0292,24.065]],['খান জাহান আলী, রূপসা ১.৩৬ কিমি',[89.5838,22.7778]],['ভৈরব রেল সেতু',[90.9958,24.0448]],['কর্ণফুলী টানেল ৩.৩২ কিমি — ২৮ অক্টোবর ২০২৩',[91.8,22.23]],['মৈত্রী সেতু, ফেনী নদী — ৯ মার্চ ২০২১',[91.69,22.98]]],'ফ্লাইওভার: মহাখালী (১ম), মেয়র হানিফ ১১.৮ কিমি (বৃহত্তম)।\nমেট্রোরেল: উত্তরা–আগারগাঁও ২৮ ডিসেম্বর ২০২২; মতিঝিল পর্যন্ত ৪ নভেম্বর ২০২৩।'],
air:['✈ বিমানবন্দর',0x81d4fa,[['শাহজালাল, ঢাকা (আন্তর্জাতিক)',[90.4,23.85]],['শাহ আমানত, চট্টগ্রাম (আন্তর্জাতিক)',[91.81,22.25]],['ওসমানী, সিলেট (আন্তর্জাতিক)',[91.867,24.9633]],['কক্সবাজার*',[91.9639,21.4519]],['যশোর',[89.1608,23.1836]],['রাজশাহী',[88.6164,24.4369]],['সৈয়দপুর',[88.9086,25.7592]],['বরিশাল',[90.3012,22.801]]],'*২০২৫-এর অক্টোবরে আন্তর্জাতিক ঘোষণার ১১ দিন পর তা স্থগিত হয়। বর্তমান অবস্থা যাচাই করুন।\nবিমান বাংলাদেশ: যাত্রা ৪ জানুয়ারি ১৯৭২।'],
sea:['🚢 নৌ ও সমুদ্রবন্দর',0x26c6da,[['চট্টগ্রাম সমুদ্রবন্দর (১৮৮৭)',[91.8,22.3]],['মোংলা (১৯৫০)',[89.6,22.48]],['পায়রা (২০১৬)',[90.28,21.98]],['মাতারবাড়ী গভীর সমুদ্রবন্দর',[91.89,21.71]],['সদরঘাট, বুড়িগঙ্গা',[90.41,23.7]],['নারায়ণগঞ্জ, শীতলক্ষ্যা',[90.5,23.62]],['দৌলতদিয়া',[89.75,23.77]]],'নৌপথ: BIWTA ও BIWTC।'],
net:['🛰 কেবল ও ভূ-উপগ্রহ',0xb388ff,[['SEA-ME-WE 4: কক্সবাজার (২০০৫)',[91.98,21.43]],['SEA-ME-WE 5: কুয়াকাটা, কলাপাড়া (২০১৭)',[90.12,21.82]],['বেতবুনিয়া ভূ-উপগ্রহ (১৯৭৫)',[92.0,22.55]],['তালিবাবাদ (১৯৮২)',[90.27,24.0]],['মহাখালী (১৯৯৫)',[90.4,23.78]],['সিলেট (১৯৯৭)',[91.87,24.9]]],'SEA-ME-WE 6: কক্সবাজারে ল্যান্ডিং স্টেশন হবে (বই অনুযায়ী)।']};
const RAIL=[[DHK,[90.99,24.05],[91.18,23.46],[91.8,22.35],[92.0,21.43]],[DHK,[89.92,24.25],[89.7,24.45],[88.6,24.37]],[[88.8,23.53],[89.05,24.07],[89.0,24.8],[88.9,25.78]],[DHK,[90.99,24.05],[91.87,24.9]]];
const CARDS=[['রেলপথ','বাংলাদেশে প্রথম রেল: ১৮৬২, দর্শনা–জগতী।\nবৃহত্তম স্টেশন: কমলাপুর। বৃহত্তম কারখানা: সৈয়দপুর।\nরেলপথ আছে ৪৯ জেলায়, নেই ১৫টিতে।'],['ডাক','প্রথম ডাকটিকেট: ২৯ জুলাই ১৯৭১, ৮টি; নকশা বিমান মল্লিক।\nপোস্ট কোড: ১৯৮৬। নগদ: ২০১৯।\nপোস্টাল একাডেমি: রাজশাহী।'],['টেলিযোগাযোগ','ডিজিটাল টেলিফোন: ১৯৯০। সেলুলার: ১৯৯৩ (সিটিসেল)। BTRC: ২০০২।\n2G ১৯৯৭, 3G ২০১২, 4G ২০১৮, 5G ২০২১।\nঅপারেটর: গ্রামীণফোন, রবি, বাংলালিংক, টেলিটক।'],['সংস্থা','BRTA: লাইসেন্স ও সড়ক শৃঙ্খলা\nBRTC: রাষ্ট্রীয় সড়ক পরিবহন\nDMTCL: মেট্রোরেল\nDTCA: র‍্যাপিড পাস']];
const QZ=[['বৃহত্তম স্থলবন্দর?','বেনাপোল','হিলি','তামাবিল'],['চতুর্দেশীয় স্থলবন্দর?','বাংলাবান্ধা','বুড়িমারী','আখাউড়া'],['পদ্মা সেতুর দৈর্ঘ্য?','৬.১৫ কিমি','৪.৮ কিমি','৯.৮৩ মিটার'],['প্রথম রেলপথ চালু?','১৮৬২','১৮৫৩','১৯৭২'],['পায়রা বন্দর কোন জেলায়?','পটুয়াখালী','বাগেরহাট','বরগুনা'],['বৃহত্তম রেল কারখানা?','সৈয়দপুর','পাহাড়তলী','ঈশ্বরদী']];
let box,cv,R,scene,cam,ctl,info,raf,fly,live,land=[],moving=[],pulses=[],t=0,last=0,qi,score,pins;
const mesh=(g,c,p)=>{const m=new T.Mesh(g,new T.MeshLambertMaterial({color:c}));p.add(m);return m};
const B=(w,h,d,c,p,x=0,y=0,z=0)=>{const m=mesh(new T.BoxGeometry(w,h,d),c,p);m.position.set(x,y,z);return m};
const btn=(x,p,f)=>{const b=document.createElement('button');b.textContent=x;b.style.cssText='flex:none;min-height:0;margin:3px;padding:8px 12px;border:1px solid #4a7fa8;border-radius:14px;background:#0d3150;color:#fff;font:inherit;font-size:13px';b.onclick=f;p.append(b);return b};
const go=(v,d)=>{fly={t:v.clone(),p:v.clone().add(new T.Vector3(0,d*.75,d*.65))}};
const home=()=>go(new T.Vector3(),Math.max(13,12.5/cam.aspect));
function clear(h){pins.clear();scene.remove(live);live=new T.Group();scene.add(live);moving=[];pulses=[];info.textContent=h||'';land.forEach(m=>m.material.color.setHex(0x56705f));home()}
function mover(o,pts,speed,arc){const c=new T.CatmullRomCurve3(pts);live.add(o);moving.push({o,c,speed,arc,u:Math.random()})}
function model(k){const g=new T.Group();
 if(k==='land'){B(.09,.08,.14,0xffa726,g);B(.08,.07,.06,0xc62828,g,0,0,.1)}
 else if(k==='air'){B(.04,.04,.24,0xffffff,g);B(.28,.01,.06,0x90caf9,g);B(.1,.07,.02,0xf42a41,g,0,.03,-.11)}
 else if(k==='sea'){B(.11,.06,.26,0x8d5524,g);B(.08,.07,.08,0xffffff,g,0,.06,-.05)}
 else if(k==='rail')for(let i=0;i<3;i++)B(.06,.06,.1,i?0x2e7d32:0xf42a41,g,0,0,-i*.12);
 return g}
function show(k){const [name,col,list,note]=M[k];clear(name+' (স্থান ও পথ আনুমানিক)\n');
 list.forEach(([n,p])=>{const v=V(p);let o;
  if(k==='br'){o=new T.Group();B(.5,.04,.09,col,o,0,.14);[-.18,0,.18].forEach(x=>{B(.03,.14,.06,0x90a4ae,o,x,.07);B(.02,.12,.02,0xf42a41,o,x,.22)});B(.07,.05,.05,0xffd700,o,0,.19).userData.slide=1}
  else{o=new T.Group();mesh(new T.ConeGeometry(.07,.22,8),col,o).position.y=.2;if(k==='net'){const d=mesh(new T.SphereGeometry(.12,12,8,0,7,0,1.1),0xffffff,o);d.position.y=.42;d.rotation.x=2.4}}
  o.position.copy(v);live.add(o);
  pins.add(v,n,btn(n,info),x=>go(x,4));
  if(k==='net'){const r=mesh(new T.TorusGeometry(.15,.012,6,32),col,live);r.position.copy(v);r.rotation.x=Math.PI/2;pulses.push(r)}
  if(k==='land'){const d=v.clone().lerp(V(DHK),.25);mover(model(k),[v,d],.25)}
  if(k==='air'&&p!==list[0][1])mover(model(k),[V(list[0][1],.2),V(p,.2)],.2,.9);
  if(k==='sea'){const s=p[1]<22.6?V([p[0]-.2,p[1]-.9],.05):V([p[0]+.25,p[1]-.15],.1);mover(model(k),[s,v],.12)}});
 if(k==='net')[[91.98,21.43],[90.12,21.82]].forEach(p=>{const pts=[V(p,.05),V([p[0]-.5,20.6],.05),V([88.2,20.3],.05)],c=new T.CatmullRomCurve3(pts);live.add(new T.Line(new T.BufferGeometry().setFromPoints(c.getPoints(40)),new T.LineBasicMaterial({color:col})));for(let i=0;i<4;i++){const s=mesh(new T.SphereGeometry(.05,8,6),0xffffff,live);moving.push({o:s,c,speed:.3,u:i/4})}});
 const n=document.createElement('div');n.textContent=note+(k==='air'?'\n১২ ডিসেম্বর ২০২৬-এর খবর: কক্সবাজারে আন্তর্জাতিক কার্যক্রম তখনও চালু হয়নি।':'\nবদলাতে পারে, সর্বশেষ তথ্য মিলিয়ে নিন।');info.append(n)}
function rail(){clear('🚆 রেলপথ (পথ আনুমানিক)\nলাল জেলাগুলোতে রেলপথ নেই:\nবরিশাল বিভাগের ৬টি, লক্ষ্মীপুর, রাঙামাটি, খাগড়াছড়ি, বান্দরবান, মাগুরা, সাতক্ষীরা, মেহেরপুর, মানিকগঞ্জ, শেরপুর।');
 land.forEach(m=>{if(NORAIL.includes(m.userData.id))m.material.color.setHex(0xb03a2e)});
 RAIL.forEach(r=>{const pts=r.map(p=>V(p,.15)),c=new T.CatmullRomCurve3(pts);live.add(new T.Line(new T.BufferGeometry().setFromPoints(c.getPoints(80)),new T.LineBasicMaterial({color:0xffffff})));mover(model('rail'),pts,.07)})}
function cards(){clear();CARDS.forEach(([a,b])=>{const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('div');s.textContent=a;s.style.padding='8px';p.textContent=b;d.append(s,p);info.append(d)})}
function ask(){const q=QZ[qi];if(!q){info.textContent='স্কোর: '+score+'/'+QZ.length;return}info.textContent=q[0]+'\n';let done=0;
 q.slice(1).map((a,i)=>[a,i,Math.random()]).sort((a,b)=>a[2]-b[2]).forEach(([a,i])=>{const b=btn(a,info,()=>{if(done++)return;if(!i)score++;else info.append('\nসঠিক: '+q[1]);b.style.background=i?'#c0392b':'#1f9d55';const n=qi;setTimeout(()=>{if(qi===n&&b.isConnected){qi++;ask()}},1300)});b.style.display='block'})}
function init(){box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:100;background:#06182b;color:#fff;display:flex;flex-direction:column;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)';document.body.append(box);
 const a=document.createElement('div');a.style.cssText='display:flex;overflow-x:auto;flex:none;padding:4px';box.append(a);
 cv=document.createElement('canvas');cv.style.cssText='flex:1;min-height:0;width:100%;touch-action:none';box.append(cv);pins=window.Pins(box,cv);
 info=document.createElement('div');info.style.cssText='flex:none;max-height:36%;overflow:auto;white-space:pre-line;padding:10px;background:#08233a;font-size:14px;line-height:1.5';box.append(info);
 btn('✕',a,()=>{cancelAnimationFrame(raf);box.style.display='none'});Object.keys(M).forEach(k=>btn(M[k][0],a,()=>show(k)));btn('🚆 রেল',a,rail);btn('📚 তথ্য',a,cards);btn('❓ কুইজ',a,()=>{clear();qi=score=0;ask()});
 R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio));scene=new T.Scene();live=new T.Group();
 scene.add(new T.AmbientLight(0xffffff,.7));const l=new T.DirectionalLight(0xffffff,.5);l.position.set(-3,6,3);scene.add(l);
 cam=new T.PerspectiveCamera(40,1,.05,200);ctl=new T.MapControls(cam,cv);ctl.maxDistance=40;ctl.minDistance=1;ctl.maxPolarAngle=1.2;cv.addEventListener('pointerdown',()=>fly=null);
 B(40,.02,40,0x0f4c75,scene,0,-.05);
 window.BDGEO.features.forEach(f=>{const g=f.geometry;(g.type==='Polygon'?[g.coordinates]:g.coordinates).forEach(p=>{if(p[0].length<4)return;const geo=new T.ExtrudeGeometry(new T.Shape(p[0].map(q=>{const v=V(q);return new T.Vector2(v.x,-v.z)})),{depth:.1,bevelEnabled:false});geo.rotateX(-Math.PI/2);const m=mesh(geo,0x56705f,scene);m.userData.id=f.properties.ADM2_EN;land.push(m)})});
 size();show('land');cam.position.copy(fly.p);ctl.target.copy(fly.t)}
function size(){const w=cv.clientWidth,h=cv.clientHeight,r=R.getPixelRatio();if(cv.width!==Math.floor(w*r)||cv.height!==Math.floor(h*r)){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}}
function loop(n){raf=requestAnimationFrame(loop);const dt=Math.max(0,Math.min(.05,(n-last)/1000||0));last=n;t+=dt;size();
 moving.forEach(m=>{m.u=(m.u+dt*m.speed)%1;m.c.getPoint(m.u,m.o.position);m.o.lookAt(m.c.getPoint(Math.min(1,m.u+.01)));if(m.arc)m.o.position.y+=Math.sin(m.u*Math.PI)*m.arc});
 pulses.forEach((p,i)=>p.scale.setScalar(.5+(t+i*.2)%1.5));
 live.traverse(o=>{if(o.userData.slide)o.position.x=Math.sin(t*1.5)*.22});
 if(fly){cam.position.lerp(fly.p,dt*3);ctl.target.lerp(fly.t,dt*3);if(cam.position.distanceTo(fly.p)<.02)fly=null}ctl.update();pins.update(cam);R.render(scene,cam)}
const o=btn('🚆 যোগাযোগ',document.body,()=>{if(window.endQuiz)window.endQuiz();if(!box)init();else box.style.display='flex';cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop)});
o.style.cssText='';o.textContent='🚆';o.title='যোগাযোগ ব্যবস্থা';o.setAttribute('aria-label','যোগাযোগ ব্যবস্থা');document.getElementById('side').append(o);
})();
