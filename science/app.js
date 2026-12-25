const $=i=>document.getElementById(i),s=$('s'),V=a=>new THREE.Vector3(...a.split(',').map(Number));
const col={R:0xdc2626,r:0xf87171,o:0xea8a3a,y:0xfacc15,g:0x22a55a,B:0x2563eb,c:0x67c7e8,v:0x8b5cf6,m:0xe879a9,w:0xb8c2d1,k:0x39404d};
const fail=m=>{s.innerHTML='<p style="padding:16px">'+m+'</p>';throw new Error(m)};
if(!window.THREE)fail('3D ফাইল লোড হয়নি। ইন্টারনেট চালু করে পেজটি আবার খুলুন।');
let R;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){fail('এই ফোন বা ব্রাউজারে 3D (WebGL) চলছে না।')}
R.setPixelRatio(Math.min(devicePixelRatio,2));s.appendChild(R.domElement);
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,1,.1,100);S.add(new THREE.AmbientLight(0xffffff,.65));
const L=new THREE.DirectionalLight(0xffffff,.7);L.position.set(3,5,8);S.add(L);
let custom=null,G,parts=[],flows=[],cur=0,run=true,t=0,rx=.15,ry=0,down=null;
var size=()=>{const w=s.clientWidth;R.setSize(w,380);C.aspect=w/380;const F={'প্রিজমে বিচ্ছুরণ':5,'নিউরন':5,'নেফ্রন':4.4,'চোখের ত্রুটি':4.9,'এসি জেনারেটর':4.4}[M[cur]&&M[cur][1]]||0;C.position.z=Math.max(11,10.5/C.aspect,F/(.364*C.aspect));C.updateProjectionMatrix()};
function mesh(geo,c,op){return new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:c,side:2,transparent:op<1,opacity:op,depthWrite:op==1}))}
const pts=q=>q.split(' ').map(V);
function make(type,z,c,raw){if(type=='u'){const[r,q]=raw.split(';');return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts(q)),80,+r,10),col[c],1)}
if(type=='e'){const[d,q]=raw.split(';'),p=q.split(' ').map(v=>new THREE.Vector2(...v.split(',').map(Number))),sh=new THREE.Shape();sh.moveTo(p[0].x,p[0].y);sh.splineThru(p.slice(1).concat(p[0]));return mesh(new THREE.ExtrudeGeometry(sh,{depth:+d,bevelEnabled:false}),col[c],1)}
if(type=='d'){const a=z[0],m=mesh(new THREE.LatheGeometry([[0,-1.3],[1.3,.2],[1.3,.35],[.75,.9],[0,.9]].map(p=>new THREE.Vector2(p[0]*a,p[1]*a)),8),col[c],.4);m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),new THREE.LineBasicMaterial({color:0x2563eb})));return m}
const[a,b=a,d=a]=z,o=c=='c'||c=='w'?.4:c=='m'||c=='v'?.7:1,k=col[c];let m;
if(type=='s'){m=mesh(new THREE.SphereGeometry(1,32,20),k,o);m.scale.set(a,b,d)}
else if(type=='b')m=mesh(new THREE.BoxGeometry(a,b,d),k,o);
else if(type=='c'||type=='x'){m=mesh(new THREE.CylinderGeometry(a,a,b,32),k,o);if(type=='x')m.rotation.z=Math.PI/2}
else if(type=='n')m=mesh(new THREE.ConeGeometry(a,b,type=='n'&&a>1?6:24),k,o);
else if(type=='t'||type=='a')m=mesh(new THREE.TorusGeometry(a,b,12,64,type=='a'?Math.PI:Math.PI*2),k,o);
else{m=new THREE.Group();for(let i=0;i<40;i++){const y=(i/39-.5)*b,q=y*2.8,p=[0,Math.PI].map(f=>new THREE.Vector3(a*Math.cos(q+f),y,a*Math.sin(q+f)));
p.forEach(v=>{const e=mesh(new THREE.SphereGeometry(.12,8,8),k,1);e.position.copy(v);m.add(e)});
if(i%3==0)m.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(p),new THREE.LineBasicMaterial({color:col.g})))}}
return m}
function show(i){window.hold=null;cur=(i+M.length)%M.length;let[,,ps,fl,note]=M[cur];const build=M[cur].build;custom=null;if(build){ps=[];fl=[]}if(G){S.remove(G);G.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&o.material.dispose()})}
G=new THREE.Group();S.add(G);s.querySelectorAll('span').forEach(e=>e.remove());$('l').innerHTML='';ry=0;rx=.15;t=0;
let group=-1;parts=ps.map((p,n)=>{const[name,type,pos,z,c,an]=p.split('|'),m=make(type,z.split(',').map(Number),c,z);m.position.copy(V(pos));G.add(m);
const tag=document.createElement('span'),li=document.createElement('li');if(name)group++;const g=group;if(name){tag.textContent=M[cur][5]?($('l').children.length+1)+'. '+name.split(/[:(]/)[0]:$('l').children.length+1;if(M[cur][5])tag.className='t';s.appendChild(tag);li.textContent=name;$('l').appendChild(li)}
const size0=z.split(',').map(Number),at=V(pos);if(type=='e'){const q=z.split(';')[1].split(' ').map(v=>v.split(',').map(Number));at.set(q.reduce((a,v)=>a+v[0],0)/q.length,q.reduce((a,v)=>a+v[1],0)/q.length,at.z+.35)}if(an=='a'||an=='b')m.rotation.z=Math.atan2(at.y,at.x+.35)+Math.PI/2;if(type=='t'||type=='a')at.y+=size0[0];if(type=='u'){const q=pts(z.split(';')[1]);at.copy(new THREE.CatmullRomCurve3(q).getPointAt(.5))}
li.onclick=()=>{if(M[cur][5]){run=false;$('pl').textContent='চালান'}parts.forEach(q=>{const on=q.g===g;q.li.classList.toggle('on',on);q.m.traverse(o=>o.material&&o.material.emissive&&o.material.emissive.set(on?0x555500:0))})};
return{m,g,name,tag,li,at,an,base:m.scale.clone()}});
flows=fl.map(f=>{const path=new THREE.CurvePath(),v=f.split(' ').map(V);v.slice(1).forEach((b,j)=>path.add(new THREE.LineCurve3(v[j],b)));
if(!M[cur][6])G.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(v),new THREE.LineBasicMaterial({color:0xd97706})));
return{path,dots:[0,1,2,3,4].map(()=>{const d=mesh(new THREE.SphereGeometry(.11,10,10),0xf59e0b,1);G.add(d);return d})}});
size();$('n').textContent=note+(M[cur][1]=='জিহ্বার স্বাদ'?' (টীকা: বাস্তবে জিহ্বার প্রায় সব অংশই সব স্বাদ বুঝতে পারে।)':'');$('q').value=cur;extra();
if(build){custom=build(G,$('x'));parts=custom.parts.map(([name,m,at],g)=>{const tag=document.createElement('span'),li=document.createElement('li');tag.className='t';tag.textContent=name.split(':')[0];li.textContent=name;s.appendChild(tag);$('l').appendChild(li);
li.onclick=()=>{parts.forEach(q=>{const on=q.g===g;q.li.classList.toggle('on',on);q.m.traverse(o=>o.material&&o.material.emissive&&o.material.emissive.set(on?0x555500:0))})};
return{m,g,name,tag,li,at,an:'',base:m.scale.clone()}})}history.replaceState(null,'','#'+cur)}
const PATH=[['মহাশিরা','শরীর থেকে অক্সিজেন-স্বল্প রক্ত ঊর্ধ্ব ও নিম্ন মহাশিরা দিয়ে আসে।'],
['ডান অলিন্দ','রক্ত ডান অলিন্দে জমা হয়।'],
['ত্রিপত্রী','ত্রিপত্রী কপাটিকা খুলে রক্ত ডান নিলয়ে যায়।'],
['ডান নিলয়','ডান নিলয় সংকুচিত হয়। ত্রিপত্রী কপাটিকা বন্ধ হয়, তাই রক্ত পেছনে ফেরে না।'],
['পালমোনারি ধমনি','পালমোনারি কপাটিকা খুলে রক্ত পালমোনারি ধমনি দিয়ে ফুসফুসে যায়। ফুসফুসে অক্সিজেন নেয়, কার্বন ডাই-অক্সাইড ছাড়ে।'],
['পালমোনারি শিরা','অক্সিজেন-সমৃদ্ধ রক্ত পালমোনারি শিরা দিয়ে ফেরে।'],
['বাম অলিন্দ','রক্ত বাম অলিন্দে জমা হয়।'],
['দ্বিপত্রী','দ্বিপত্রী (মাইট্রাল) কপাটিকা খুলে রক্ত বাম নিলয়ে যায়।'],
['বাম নিলয়','বাম নিলয় সংকুচিত হয়। দ্বিপত্রী কপাটিকা বন্ধ হয়।'],
['মহাধমনি','অ্যাওর্টিক কপাটিকা খুলে রক্ত মহাধমনি দিয়ে সারা শরীরে যায়।']];
const REAL={'রক্তের গ্রুপ':'বইয়ে O সর্বজনীন দাতা, AB সর্বজনীন গ্রহীতা। বাস্তবে লোহিত কণিকার ক্ষেত্রে তা O− ও AB+, এবং রক্ত দেওয়ার আগে ক্রস-ম্যাচিং লাগে।',
'জিহ্বার স্বাদ':'স্বাদ অনুযায়ী জিহ্বার ভাগ বইয়ের প্রচলিত উত্তর। বাস্তবে প্রায় সব অংশই সব স্বাদ টের পায়।'};
let step=-1;
function extra(){const m=M[cur],x=$('x');step=-1;let h='';
if(m[0]=='মানবদেহ')h+='<p><b>সরলীকৃত মডেল:</b> আকার, অনুপাত ও অবস্থান হুবহু নয়। বইয়ের ছবির সাথে মিলিয়ে পড়ুন।</p>';
if(REAL[m[1]])h+='<p><b>বই ও বাস্তব:</b> '+REAL[m[1]]+'</p>';
if(m[1]=='হৃৎপিণ্ড')h+='<button id="bn">রক্তের পথ: পরের ধাপ →</button><p id="bt" aria-live="polite">ডান ও বাম পাশ আসলে একই সাথে কাজ করে। বোঝার জন্য এক ফোঁটা রক্তের পথ ধাপে ধাপে দেখানো হয়েছে।</p>';
x.innerHTML=h;
if(m[1]=='হৃৎপিণ্ড')$('bn').onclick=()=>{step=(step+1)%PATH.length;const[key,text]=PATH[step];run=false;$('pl').textContent='চালান';
$('bt').textContent=(step+1)+'/'+PATH.length+'. '+text;
parts.forEach(p=>{const label=p.li.textContent||'';const on=label.includes(key);p.li.classList.toggle('on',on)});
const groups=parts.filter(p=>p.name.includes(key)).map(p=>p.g);
parts.forEach(p=>{p.m.scale.copy(p.base);p.m.traverse(o=>o.material&&o.material.emissive&&o.material.emissive.set(groups.includes(p.g)?0x777700:0))})}}
const groups={};M.forEach((m,i)=>{let g=groups[m[0]];if(!g){g=groups[m[0]]=document.createElement('optgroup');g.label=m[0];$('q').appendChild(g)}g.appendChild(new Option(m[1],i))});
$('q').onchange=e=>show(+e.target.value);$('pv').onclick=()=>show(cur-1);$('nx').onclick=()=>show(cur+1);
$('pl').onclick=()=>{run=!run;$('pl').textContent=run?'থামান':'চালান';if(run)parts.forEach(q=>{q.li.classList.toggle('on',false);q.m.traverse(o=>o.material&&o.material.emissive&&o.material.emissive.set(0))})};
s.onpointerdown=e=>down=[e.clientX,e.clientY];onpointerup=onpointercancel=()=>down=null;
onpointermove=e=>{if(down){ry+=(e.clientX-down[0])*.01;rx+=(e.clientY-down[1])*.005;down=[e.clientX,e.clientY]}};
onresize=size;size();const h=Number(location.hash.slice(1));show(Number.isInteger(h)?h:0);
// ধাপভিত্তিক প্রক্রিয়া ও হৃৎস্পন্দন
function live(){const m=M[cur];
if(m[5]){const k=$('l').children.length,step=Math.floor(t/2.5)%(k+1);
parts.forEach(p=>{const seen=!run||step==k||p.g<=step,now=run&&p.g==step;p.m.visible=seen;p.tag.style.display=seen?'':'none';
if(run)p.li.classList.toggle('on',now);p.m.scale.copy(p.base).multiplyScalar(now?1.08+.05*Math.sin(t*6):1)})}
if(m[1]=='হৃৎপিণ্ড'&&run&&!custom){const f=(t/1.2)%1,beat=(a,b)=>f>a&&f<b?1-.12*Math.sin(Math.PI*(f-a)/(b-a)):1;
parts.forEach(p=>{if(p.name.includes('অলিন্দ'))p.m.scale.copy(p.base).multiplyScalar(beat(0,.2));else if(p.name.includes('নিলয়'))p.m.scale.copy(p.base).multiplyScalar(beat(.22,.6))})}}
addEventListener('heartstep',e=>parts.forEach(q=>{const on=q.name.includes(e.detail);q.li.classList.toggle('on',on);q.m.traverse(o=>o.material&&o.material.emissive&&o.material.emissive.set(on?0x777700:0))}));
$('l').addEventListener('click',e=>{const li=e.target.closest('li'),p=li&&parts.find(q=>q.li===li);if(p)window.hold=[p.g,Date.now()+6000]});
$('q').addEventListener('change',()=>window.hold=null);
(function f(){requestAnimationFrame(f);if(run)t+=.016;G.rotation.set(rx,ry+Math.sin(t*.4)*.3,0);
if(!custom&&parts.length){const N=Math.max(...parts.map(p=>p.g))+1,now=(window.hold&&Date.now()<window.hold[1])?window.hold[0]:Math.floor(t/1.3)%N;parts.forEach(p=>{const on=p.g===now;p.m.traverse(o=>o.material&&o.material.emissive&&o.material.emissive.setScalar(on?.22+.18*Math.sin(t*9):0));if(p.base&&p.an!='p'&&p.m.geometry&&p.m.geometry.type!='TubeGeometry')p.m.scale.copy(p.base).multiplyScalar(on?1.12+.06*Math.sin(t*9):1);if(p.li)p.li.classList.toggle('on',on);if(p.li&&p.tag){const all=$('l').children,no=[...all].indexOf(p.li)+1,full=M[cur][1]!=='হীরকের ক্রান্তি কোণ'&&(all.length<=5||on),txt=full?no+'. '+p.li.textContent.replace(/^\d+\.\s*/,'').split(/[:(]/)[0].trim():String(no);if(p.tag.textContent!==txt){p.tag.textContent=txt;p.tag.className=full?'t':''}p.tag.style.zIndex=on?2:1}})}
parts.forEach(p=>{if(run&&p.an=='p')p.m.scale.copy(p.base).multiplyScalar(1+.08*Math.sin(t*5));if(run&&p.an=='y')p.m.rotation.y+=.025;if(run&&p.an=='r'){if(p.m.isGroup||p.m.geometry.type=='TorusGeometry')p.m.rotation.y+=.03;else p.m.rotation.z-=.02}});
parts.forEach(p=>{if(p.an=='q'){if(p.x0===undefined)p.x0=p.m.position.x;p.m.position.x=p.x0+(run?.14*Math.sin(t*14)*Math.abs(Math.sin(t*1.3)):0)}});
if(custom)custom.tick(run);
live();flows.forEach(q=>q.dots.forEach((d,i)=>d.position.copy(q.path.getPointAt((t*.15+i/5)%1))));
if(M[cur][1]=='স্ট্রোক'&&flows.length){const c=t%10,k=Math.min(1,Math.max(0,(c-3)/1.5)),dead=Math.min(1,Math.max(0,(c-4.5)/3));const pts=[[0,-3.2,1.2],[0,-1.4,1.2],[-.4,-.6,1.25],[-.9,.6,1.2]].map(a=>new THREE.Vector3(...a));const path=new THREE.CatmullRomCurve3(pts);
flows[0].dots.forEach((d,i)=>{let u=(t*.3+i/5)%1;if(k>.5)u=Math.min(u,.56-i*.035);d.position.copy(path.getPointAt(u))});
const by=n=>parts.find(p=>p.li&&p.li.textContent.includes(n));const clot=by('জমাট'),area=by('না পাওয়া');
if(clot)clot.m.scale.copy(clot.base).multiplyScalar(.01+k*(1+.08*Math.sin(t*8)));
if(area)area.m.traverse(o=>{if(o.material){o.material.color.set(0xffc1d9).lerp(new THREE.Color(0x3f3f55),dead);o.material.opacity=.45+.5*dead;o.material.transparent=true}});
let cap=document.getElementById('cap');if(!cap){cap=document.createElement('span');cap.id='cap';cap.className='t';cap.style.cssText='left:50%;top:356px;max-width:96%;font-size:13px;line-height:24px';s.appendChild(cap)}const br=by('মস্তিষ্ক');if(br&&br.tag)br.tag.style.marginTop='24px';cap.textContent=c<3?'① স্বাভাবিক রক্তপ্রবাহ':c<4.5?'② ধমনীতে রক্ত জমাট বাঁধছে':c<7.5?'③ রক্ত আটকে গেছে, অক্সিজেন যাচ্ছে না':'④ মস্তিষ্কের কোষ ক্ষতিগ্রস্ত: এটাই স্ট্রোক'}
G.updateMatrixWorld();parts.forEach(p=>{const v=p.at.clone().applyMatrix4(G.matrixWorld).project(C);const half=p.tag.offsetWidth/2+2;p.tag.style.left=Math.max(half,Math.min(s.clientWidth-half,(v.x+1)*s.clientWidth/2))+'px';p.tag.style.top=(1-v.y)*190+'px'});R.render(S,C)})();
