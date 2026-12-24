/* মুক্তিযুদ্ধ ১৯৭১ (3D) */
(function(){
const T=THREE,K=Math.cos(23.7*Math.PI/180),S=1.6,V=(p,y=0)=>new T.Vector3((p[0]-90.3)*K*S,y,-(p[1]-23.8)*S);
const SEC=[[1,0xe74c3c,5,'Chittagong,Cox\'s Bazar,Rangamati,Khagrachhari,Bandarban,Feni','মেজর জিয়াউর রহমান (এপ্রিল–জুন), মেজর রফিকুল ইসলাম (জুন–ডিসেম্বর)'],
[2,0xe67e22,6,'Noakhali,Lakshmipur,Comilla,Chandpur,Dhaka,Narayanganj,Munshiganj,Faridpur,Madaripur,Shariatpur,Rajbari,Manikganj','খালেদ মোশাররফ (এপ্রিল–সেপ্টেম্বর), এ টি এম হায়দার (সেপ্টেম্বর–ডিসেম্বর)'],
[3,0xf1c40f,10,'Habiganj,Brahamanbaria,Narsingdi,Gazipur','কে এম শফিউল্লাহ (এপ্রিল–সেপ্টেম্বর), এ এন এম নূরুজ্জামান (সেপ্টেম্বর–ডিসেম্বর)'],
[4,0x2ecc71,6,'Sylhet,Maulvibazar','চিত্তরঞ্জন দত্ত'],[5,0x1abc9c,6,'Sunamganj','মীর শওকত আলী'],
[6,0x3498db,5,'Rangpur,Gaibandha,Kurigram,Lalmonirhat,Nilphamari,Thakurgaon,Panchagarh,Dinajpur','এম কে বাশার'],
[7,0x9b59b6,8,'Bogra,Rajshahi,Pabna,Nawabganj,Naogaon,Natore,Joypurhat,Sirajganj','নাজমুল হক, কাজী নূরুজ্জামান'],
[8,0xfd79a8,7,'Kushtia,Chuadanga,Meherpur,Jessore,Jhenaidah,Magura,Narail,Gopalganj','আবু ওসমান চৌধুরী (আগস্ট পর্যন্ত), এম এ মঞ্জুর (আগস্ট–ডিসেম্বর)'],
[9,0xa1887f,3,'Khulna,Bagerhat,Satkhira,Barisal,Bhola,Jhalokati,Pirojpur,Barguna,Patuakhali','এম এ জলিল'],
[11,0x95a5a6,8,'Mymensingh,Netrakona,Jamalpur,Sherpur,Tangail,Kishoreganj','আবু তাহের, এম হামিদুল্লাহ খান']];
const EV=[['২ মার্চ','ঢাবির বটতলায় পতাকা উত্তোলন',[90.39,23.73]],['৭ মার্চ','রেসকোর্স ময়দানে শেখ মুজিবুর রহমানের ভাষণ',[90.40,23.73]],['২৫ মার্চ','অপারেশন সার্চলাইট',[90.41,23.74],1],['২৬ মার্চ','স্বাধীনতার ঘোষণা; কালুরঘাট বেতার থেকে প্রচার',[91.86,22.38]],['৪ এপ্রিল','তেলিয়াপাড়ায় মুক্তিফৌজ গঠন',[91.32,24.12]],['১৭ এপ্রিল','মুজিবনগরে অস্থায়ী সরকারের শপথ',[88.6,23.65]],['১৫ আগস্ট','অপারেশন জ্যাকপট (নৌ-কমান্ডো)',[89.6,22.47],1],['৬ ডিসেম্বর','যশোর শত্রুমুক্ত; ভুটান ও ভারতের স্বীকৃতি',[89.21,23.17]],['১৪ ডিসেম্বর','বুদ্ধিজীবী হত্যা দিবস',[90.36,23.76],1],['১৬ ডিসেম্বর','রেসকোর্সে পাকিস্তানি বাহিনীর আত্মসমর্পণ। বিজয়!',[90.40,23.73],2]];
const BIR=[['মুন্সী আব্দুর রউফ','রাঙামাটি',[92.19,22.83]],['মোস্তফা কামাল','আখাউড়া',[91.2,23.87]],['মতিউর রহমান','মিরপুর',[90.34,23.81]],['নূর মোহাম্মদ শেখ','যশোর',[88.98,23.07]],['হামিদুর রহমান','মিরপুর',[90.35,23.8]],['রুহুল আমিন','রূপসা, খুলনা',[89.58,22.8]],['মহিউদ্দিন জাহাঙ্গীর','চাঁপাইনবাবগঞ্জ',[88.14,24.82]]];
let box,cv,R,scene,cam,ctl,info,raf,fly,tour=0,step=0,wait=0,flag,t=0;const dist={},men=[],boats=[],fx=[],stars=[];
const mat=c=>new T.MeshLambertMaterial({color:c});
const mesh=(g,c,p,x=0,y=0,z=0)=>{const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);p.add(m);return m};
const btn=(x,p,f)=>{const b=document.createElement('button');b.textContent=x;b.style.cssText='flex:none;min-height:0;margin:0;padding:8px 12px;border:1px solid #4a7fa8;border-radius:14px;background:#0d3150;color:#fff;font:inherit;font-size:13px';b.onclick=f;p.append(b);return b};
const say=(h,x)=>{info.textContent=h+'\n'+x};
const go=(v,d)=>{fly={t:v.clone(),p:v.clone().add(new T.Vector3(0,d*.75,d*.65))}};
const home=()=>go(new T.Vector3(-.3,0,0),Math.max(13,12.5/cam.aspect));
/* extras */
const FORCE=[['কাদেরিয়া — কাদের সিদ্দিকী',[89.92,24.25]],['হেমায়েত — হেমায়েত উদ্দিন',[89.83,23.0]],['আফসার — আফসার উদ্দিন আহমেদ',[90.38,24.38]],['লতিফ মির্জা বাহিনী',[89.7,24.45]],['আকবর হোসেন বাহিনী',[89.42,23.49]],['হালিম — আবদুল হালিম চৌধুরী',[90.0,23.86]],['কুদ্দুস মোল্লা ও গফুর বাহিনী',[90.37,22.7]]];
const ART=[['জাগ্রত চৌরঙ্গী, গাজীপুর — আব্দুর রাজ্জাক',[90.42,24.0]],['অপরাজেয় বাংলা, ঢাবি — সৈয়দ আবদুল্লাহ খালিদ',[90.39,23.73]],['সাবাশ বাংলাদেশ, রাবি — নিতুন কুণ্ডু',[88.63,24.37]],['সংশপ্তক, জাবি — হামিদুজ্জামান খান',[90.27,23.88]],['মুক্ত বাংলা, ইবি — রশিদ আহমেদ',[89.15,23.72]],['বিজয়গাঁথা, রংপুর — নিতাই চন্দ্র ঘোষ',[89.25,25.75]]];
const WORLD=[['ভুটান','৬ ডিসেম্বর ১৯৭১',89.6,27.5],['ভারত (মিশন: কলকাতা, দিল্লি)','৬ ডিসেম্বর ১৯৭১',77.2,28.6],['পূর্ব জার্মানি','১১ জানুয়ারি ১৯৭২',13.4,52.5],['সোভিয়েত ইউনিয়ন','২৪ জানুয়ারি ১৯৭২',37.6,55.8],['সেনেগাল','১ ফেব্রুয়ারি ১৯৭২',-17.4,14.7],['যুক্তরাজ্য (মিশন: লন্ডন)','৪ ফেব্রুয়ারি ১৯৭২',-.1,51.5],['জাপান','১০ ফেব্রুয়ারি ১৯৭২',139.7,35.7],['ফ্রান্স','১৪ ফেব্রুয়ারি ১৯৭২',2.3,48.9],['যুক্তরাষ্ট্র (মিশন; কনসার্ট ফর বাংলাদেশ, ১ আগস্ট ১৯৭১)','৪ এপ্রিল ১৯৭২',-74,40.7],['ইরাক','৮ জুলাই ১৯৭২',44.4,33.3],['পাকিস্তান','২২ ফেব্রুয়ারি ১৯৭৪',73,33.7],['সৌদি আরব','১৬ আগস্ট ১৯৭৫',46.7,24.7],['চীন','৩১ আগস্ট ১৯৭৫',116.4,39.9]];
const CARDS=[['খেতাব','বীরশ্রেষ্ঠ ৭, বীর উত্তম ৬৭, বীর বিক্রম ১৭৪, বীর প্রতীক ৪২৪।\nবীর প্রতীক নারী: সেতারা বেগম, তারামন বিবি।'],['বুদ্ধিজীবী','১৪ ডিসেম্বর স্মরণ দিবস।\nগোবিন্দ চন্দ্র দেব, জ্যোতির্ময় গুহঠাকুরতা, মুনীর চৌধুরী, আনোয়ার পাশা, ডা. ফজলে রাব্বি, ডা. আলীম চৌধুরী, শহীদুল্লাহ কায়সার, সেলিনা পারভীন।'],['বিদেশি বন্ধু','সায়মন ড্রিং: গণহত্যার খবর বিশ্বে প্রচার।\nওডারল্যান্ড: একমাত্র বিদেশি বীর প্রতীক।\nজর্জ হ্যারিসন ও রবিশঙ্কর: কনসার্ট ফর বাংলাদেশ।\nঅ্যালেন গিনসবার্গ: September on Jessore Road।'],['চলচ্চিত্র','Stop Genocide — জহির রায়হান\nওরা ১১ জন — চাষী নজরুল ইসলাম\nআগামী — মোরশেদুল ইসলাম\nআগুনের পরশমণি — হুমায়ূন আহমেদ\nমুক্তির গান — তারেক মাসুদ'],['বই','রাইফেল রোটি আওরাত — আনোয়ার পাশা\nএকাত্তরের দিনগুলি — জাহানারা ইমাম\nআমি বিজয় দেখেছি — এম আর আখতার মুকুল\nআমি বীরাঙ্গনা বলছি — নীলিমা ইব্রাহিম'],['গান','গানের গীতিকার:\nগোবিন্দ হালদার, গাজী মাজহারুল আনোয়ার, গৌরীপ্রসন্ন মজুমদার, নজরুল ইসলাম বাবু।']];
const QZ=[['সেক্টর কয়টি ছিল?','১১','৯','৭'],['মুজিবনগর সরকার কবে শপথ নেয়?','১৭ এপ্রিল','১০ এপ্রিল','২৬ মার্চ'],['নৌ সেক্টর কোনটি?','১০','৯','১১'],['বীরশ্রেষ্ঠ কতজন?','৭','৬৭','২'],['প্রথম স্বীকৃতিদাতা দেশ (বই অনুযায়ী)?','ভুটান','নেপাল','ইরাক'],['অপারেশন জ্যাকপট কবে?','১৫ আগস্ট','২৫ মার্চ','১৪ ডিসেম্বর'],['ওরা ১১ জন কার ছবি?','চাষী নজরুল ইসলাম','জহির রায়হান','তারেক মাসুদ'],['অপরাজেয় বাংলার ভাস্কর?','সৈয়দ আবদুল্লাহ খালিদ','নিতুন কুণ্ডু','আব্দুর রাজ্জাক']];
let pins,globe,qi=0,score=0;const marks=[];
function clear(){pins.clear();tour=0;fly=null;info.textContent='';info.style.maxHeight='30%';marks.splice(0).forEach(m=>scene.remove(m));Object.values(dist).forEach(d=>d.goal=1);if(globe){scene.remove(globe);globe=null}ctl.enabled=true}
function places(title,list,color){clear();home();list.forEach(x=>{const v=V(x[1]);marks.push(mesh(new T.ConeGeometry(.08,.3,8),color,scene,v.x,.45,v.z))});info.style.maxHeight='40%';info.textContent=title+'\n';list.forEach(x=>pins.add(V(x[1],.2),x[0],btn(x[0],info),v=>go(v,4)))}
function G(lon,lat,r){const a=lat*Math.PI/180,o=(lon-90)*Math.PI/180;return new T.Vector3(r*Math.cos(a)*Math.sin(o),r*Math.sin(a),r*Math.cos(a)*Math.cos(o))}
function world(){clear();globe=new T.Group();globe.position.set(100,0,0);scene.add(globe);mesh(new T.SphereGeometry(2,48,32),0x145a86,globe);
 const gm=new T.MeshBasicMaterial({color:0x5aa9d6,wireframe:true,transparent:true,opacity:.2});globe.add(new T.Mesh(new T.SphereGeometry(2.01,24,16),gm));
 const bp=[],W=window.am4geodata_worldHigh||window.am5geodata_worldLow;W&&W.features.forEach(c=>{const g=c.geometry;(g.type==='Polygon'?[g.coordinates]:g.coordinates).forEach(pl=>pl[0].forEach((q,i,r)=>{if(i)bp.push(G(r[i-1][0],r[i-1][1],2.02),G(q[0],q[1],2.02))}))});
 globe.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(bp),new T.LineBasicMaterial({color:0xcfeaff})));
 const home0=G(90.4,23.7,2.05);mesh(new T.SphereGeometry(.07,12,8),0xf42a41,globe).position.copy(home0);
 info.style.maxHeight='40%';info.textContent='স্বীকৃতি ও মিশন — দেশের নাম চাপুন, গ্লোব ঘুরবে\n';
 WORLD.forEach(w=>{const p=G(w[2],w[3],2.05);mesh(new T.SphereGeometry(.05,10,8),0xffd700,globe).position.copy(p);
  const mid=home0.clone().add(p).normalize().multiplyScalar(2.7);globe.add(new T.Line(new T.BufferGeometry().setFromPoints(new T.QuadraticBezierCurve3(home0,mid,p).getPoints(30)),new T.LineBasicMaterial({color:0x4fd18b})));
  const gl=globe,nm=w[0],face=()=>{const n=p.clone().normalize(),lat=Math.asin(n.y),lon=Math.atan2(n.x,n.z);gl.userData.q=new T.Quaternion().setFromEuler(new T.Euler(lat-Math.asin(cam.position.clone().sub(gl.position).normalize().y),-lon,0,'XYZ'))};
  pins.add(()=>{const v=gl.localToWorld(p.clone());return v.clone().sub(gl.position).dot(cam.position.clone().sub(v))>0?v:null},nm,btn(w[0],info),face);info.lastChild.textContent+=' — '+w[1];info.lastChild.style.margin='3px'});
 cam.position.set(100,1,Math.max(7,5.5/cam.aspect));ctl.target.set(100,0,0);ctl.enabled=false}
function cards(){clear();info.style.maxHeight='55%';CARDS.forEach(c=>{const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('div');s.textContent=c[0];s.style.padding='8px';p.textContent=c[1];d.append(s,p);info.append(d)})}
function quiz(){clear();qi=score=0;ask()}
function ask(){info.style.maxHeight='55%';const q=QZ[qi];if(!q){say('ফলাফল','স্কোর: '+score+'/'+QZ.length);return}
 info.textContent=(qi+1)+'. '+q[0]+'\n';let done=0;q.slice(1).map((a,i)=>[a,i,Math.random()]).sort((a,b)=>a[2]-b[2]).forEach(([a,i])=>{const b=btn(a,info,()=>{if(done++)return;if(i===0){score++;b.style.background='#1f9d55'}else{b.style.background='#c0392b';info.append('সঠিক: '+q[1])}setTimeout(()=>{qi++;ask()},1300)});b.style.cssText+=';display:block;width:100%;margin:6px 0'})}
function sector(s){clear();Object.values(dist).forEach(d=>d.goal=d.s===s?3.5:1);const l=Object.values(dist).filter(d=>d.s===s),c=new T.Vector3();l.forEach(d=>c.add(d.c));go(c.divideScalar(l.length),6);
 say('সেক্টর '+s[0].toLocaleString('bn')+' · সাব-সেক্টর '+s[2].toLocaleString('bn')+'টি','কমান্ডার: '+s[4]+'\n(সীমানা আনুমানিক)')}
function event(i){const tr=tour;clear();tour=tr;step=i;wait=0;const e=EV[i],v=V(e[2]);Object.values(dist).forEach(d=>d.goal=1);go(v,4.5);say(e[0]+', ১৯৭১',e[1]);
 for(let k=0;k<(e[3]?60:20);k++){const win=e[3]===2,m=mesh(new T.SphereGeometry(.03,6,4),win?[0x006a4e,0xf42a41,0xffd700][k%3]:e[3]?0xff6b1a:0x7fd8ff,scene,v.x,.3,v.z);fx.push({m,life:2.5,v:new T.Vector3(Math.random()-.5,Math.random()*(win?2.2:1.2),Math.random()-.5)})}}
function birs(){clear();Object.values(dist).forEach(d=>d.goal=1);home();info.style.maxHeight='40%';info.textContent='৭ বীরশ্রেষ্ঠের সমাধি\n';BIR.forEach(b=>pins.add(V(b[2],.5),b[0]+' — '+b[1],btn(b[0]+' — '+b[1],info),v=>go(v,4)))}
function init(){
 box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:100;background:#06182b;color:#fff;display:flex;flex-direction:column;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)';document.body.append(box);
 const row=()=>{const r=document.createElement('div');r.style.cssText='display:flex;gap:6px;overflow-x:auto;padding:5px 8px;flex:none';box.append(r);return r};
 const a=row();btn('✕',a,close);btn('▶ যুদ্ধযাত্রা',a,()=>{tour=1;event(0)});btn('‹',a,()=>{tour=0;event(Math.max(0,step-1))});btn('›',a,()=>{tour=0;event(Math.min(EV.length-1,step+1))});btn('★ বীরশ্রেষ্ঠ',a,birs);
 const e=row();btn('🌍 বিশ্ব',e,world);btn('⚔ বাহিনী',e,()=>places('আঞ্চলিক বাহিনী',FORCE,0xff7043));btn('🗿 ভাস্কর্য',e,()=>places('ভাস্কর্য',ART,0xffffff));btn('📚 তথ্য',e,cards);btn('❓ কুইজ',e,quiz);
 const b=row(),sl=document.createElement('select');sl.setAttribute('aria-label','সেক্টর');sl.style.cssText='flex:1;padding:8px 12px;border:1px solid #4a7fa8;border-radius:14px;background:#0d3150;color:#fff;font:inherit';b.append(sl);
 sl.add(new Option('সেক্টর বেছে নিন',''));[...SEC.map(s=>s[0]),10].sort((x,y)=>x-y).forEach(n=>sl.add(new Option('সেক্টর '+n.toLocaleString('bn'),n)));
 sl.onchange=()=>{const n=+sl.value,s=SEC.find(x=>x[0]===n);if(s)sector(s);else if(n){clear();home();say('সেক্টর ১০ (নৌ সেক্টর)','নৌপথ ও উপকূল। প্রধান সেনাপতির নিয়ন্ত্রণাধীন বিশেষ বাহিনী।')}};
 cv=document.createElement('canvas');cv.style.cssText='flex:1;min-height:0;width:100%;touch-action:none';box.append(cv);pins=window.Pins(box,cv);
 info=document.createElement('div');info.style.cssText='flex:none;max-height:30%;overflow:auto;white-space:pre-line;padding:10px;background:#08233a;line-height:1.5;font-size:14px';box.append(info);
 R=new T.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio));scene=new T.Scene();
 scene.add(new T.AmbientLight(0xffffff,.7));const l=new T.DirectionalLight(0xffffff,.5);l.position.set(-3,6,3);scene.add(l);
 cam=new T.PerspectiveCamera(40,1,.05,200);ctl=new T.MapControls(cam,cv);ctl.minDistance=1;ctl.maxDistance=40;ctl.maxPolarAngle=1.2;
 const water=mesh(new T.PlaneGeometry(40,40),0x0f4c75,scene,0,-.05);water.rotation.x=-Math.PI/2;
 window.BDGEO.features.forEach(f=>{const g=f.geometry,id=f.properties.ADM2_EN,s=SEC.find(x=>x[3].split(',').includes(id)),group=new T.Group(),pts=[];
  (g.type==='Polygon'?[g.coordinates]:g.coordinates).forEach(p=>{if(p[0].length<4)return;const sh=new T.Shape(p[0].map(q=>{const v=V(q);pts.push(v);return new T.Vector2(v.x,-v.z)}));const geo=new T.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:false});geo.rotateX(-Math.PI/2);mesh(geo,s?s[1]:0x56705f,group).userData.s=s});
  scene.add(group);group.scale.y=.01;dist[id]={group,s,goal:1,c:new T.Box3().setFromPoints(pts).getCenter(new T.Vector3())}});
 Object.values(dist).forEach((d,i)=>{if(i%3)return;const o=new T.Group();mesh(new T.CylinderGeometry(.025,.04,.13,8),0x2f5d34,o,0,.07);mesh(new T.SphereGeometry(.03,8,6),0xe0ac69,o,0,.17);mesh(new T.BoxGeometry(.015,.015,.14),0x222222,o,.035,.1,.04);scene.add(o);men.push({o,d,a:i})});
 [[90.6,22.3],[91.5,22.1],[89.6,22.2]].forEach((p,i)=>{const o=new T.Group();mesh(new T.BoxGeometry(.25,.06,.09),0x8d5524,o);mesh(new T.ConeGeometry(.06,.14,3),0xffffff,o,0,.1);scene.add(o);boats.push({o,p:V(p,.03),a:i*2})});
 BIR.forEach(x=>stars.push(mesh(new T.OctahedronGeometry(.07),0xffd700,scene,V(x[2]).x,.7,V(x[2]).z)));
 const f=new T.Group();mesh(new T.CylinderGeometry(.015,.015,1.5,8),0xdddddd,f,0,.75);const g=new T.PlaneGeometry(.7,.42,16,6);g.translate(.35,1.28,0);
 const c=document.createElement('canvas');c.width=200;c.height=120;const x=c.getContext('2d');x.fillStyle='#006a4e';x.fillRect(0,0,200,120);x.fillStyle='#f42a41';x.beginPath();x.arc(90,60,40,0,7);x.fill();
 flag=new T.Mesh(g,new T.MeshBasicMaterial({map:new T.CanvasTexture(c),side:T.DoubleSide}));f.add(flag);f.position.copy(V([89.7,24.9],.1));scene.add(f);
 let down;cv.addEventListener('pointerdown',e=>{fly=null;down=[e.clientX,e.clientY]});cv.addEventListener('pointerup',e=>{if(Math.hypot(e.clientX-down[0],e.clientY-down[1])>8)return;const r=cv.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),cam);const h=ray.intersectObjects(scene.children,true).find(h=>h.object.userData.s);if(h)sector(h.object.userData.s)});
 say('মুক্তিযুদ্ধ ১৯৭১','“যুদ্ধযাত্রা” চাপুন, অথবা সেক্টর বেছে নিন।');size();home();cam.position.copy(fly.p);ctl.target.copy(fly.t)}
function size(){const w=cv.clientWidth,h=cv.clientHeight;if(cv.width!==Math.floor(w*R.getPixelRatio())||cv.height!==Math.floor(h*R.getPixelRatio())){R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}}
let last=0;function loop(n){raf=requestAnimationFrame(loop);const dt=Math.max(0,Math.min(.05,(n-last)/1000||0));last=n;t+=dt;size();
 Object.values(dist).forEach(d=>d.group.scale.y+=(d.goal-d.group.scale.y)*dt*3);
 men.forEach(m=>{const a=t*.6+m.a;m.o.position.set(m.d.c.x+Math.cos(a)*.12,.1*m.d.group.scale.y+Math.abs(Math.sin(t*7+m.a))*.025,m.d.c.z+Math.sin(a)*.12);m.o.rotation.y=-a});
 boats.forEach(b=>{const a=t*.3+b.a;b.o.position.set(b.p.x+Math.cos(a)*.4,b.p.y+Math.sin(t*3+b.a)*.02,b.p.z+Math.sin(a)*.25);b.o.rotation.y=-a-Math.PI/2});
 stars.forEach((s,i)=>{s.rotation.y=t*2;s.position.y=.7+Math.sin(t*2+i)*.08});
 const p=flag.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,Math.sin(x*9-t*6)*.08*x)}p.needsUpdate=true;
 for(let i=fx.length-1;i>=0;i--){const q=fx[i];q.life-=dt;q.v.y-=dt*.8;q.m.position.addScaledVector(q.v,dt);if(q.life<0){scene.remove(q.m);q.m.geometry.dispose();q.m.material.dispose();fx.splice(i,1)}}
 if(tour&&(wait+=dt)>4){if(step<EV.length-1)event(step+1);else tour=0}
 if(globe){if(globe.userData.q)globe.quaternion.slerp(globe.userData.q,dt*3);else globe.rotation.y+=dt*.2}
 if(fly){cam.position.lerp(fly.p,dt*2.5);ctl.target.lerp(fly.t,dt*2.5);if(cam.position.distanceTo(fly.p)<.02)fly=null}ctl.update();pins.update(cam);R.render(scene,cam)}
function open(){if(window.endQuiz)window.endQuiz();if(!box)init();else box.style.display='flex';cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(loop)}
function close(){tour=0;cancelAnimationFrame(raf);box.style.display='none'}
const o=btn('🇧🇩 ১৯৭১',document.body,open);o.style.cssText='';o.textContent='৭১';o.title='মুক্তিযুদ্ধ ১৯৭১';o.setAttribute('aria-label','মুক্তিযুদ্ধ ১৯৭১');document.getElementById('side').append(o);
})();
