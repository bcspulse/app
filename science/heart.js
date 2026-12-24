(()=>{
const m=M.find(x=>x[1]=='হৃৎপিণ্ড');
m.build=(G,x)=>{
const T=THREE,V=(a,b,c=0)=>new T.Vector3(a,b,c);
const mat=(c,o=1)=>new T.MeshStandardMaterial({color:c,side:2,roughness:.5,transparent:o<1,opacity:o,depthWrite:o==1});
const grp=()=>{const g=new T.Group();G.add(g);return g};
const BLUE=0x2563eb,RED=0xdc2626;
const chamber=(p,s,c)=>{const g=grp(),o=new T.Mesh(new T.SphereGeometry(1,32,20),mat(c,.32));o.scale.set(...s);g.add(o);g.position.copy(p);return g};
const ra=chamber(V(-1,1),[.8,.7,.7],BLUE),la=chamber(V(1,1),[.8,.7,.7],RED),rv=chamber(V(-.9,-.8),[.85,1.05,.8],BLUE),lv=chamber(V(.95,-.9),[.95,1.2,.9],RED);
const flows=[];
const flow=(g,pts,color,when,tube=true)=>{const path=new T.CatmullRomCurve3(pts.map(p=>V(...p)));
if(tube)g.add(new T.Mesh(new T.TubeGeometry(path,50,.22,10),mat(color,.3)));
const dots=Array.from({length:5},()=>{const d=new T.Mesh(new T.SphereGeometry(.1,10,10),mat(color));g.add(d);return d});
flows.push({path,dots,when,u:0})};
const vc=grp(),pa=grp(),pv=grp(),ao=grp(),tri=grp(),bi=grp();
const always=()=>true,av=f=>f<.125||f>.5,out=f=>f>=.125&&f<=.5;
flow(vc,[[-1.7,3],[-1.5,2],[-1.2,1.2]],BLUE,always);
flow(vc,[[-1.7,-2.8],[-2.2,-1],[-2,.6],[-1.3,.9]],BLUE,always);
flow(tri,[[-1,1],[-.95,.2],[-.9,-.9]],BLUE,av,false);
flow(pa,[[-.8,-1],[-.35,0],[-.2,1.8],[-1,2.5],[-2.7,2.3]],BLUE,out);
flow(pv,[[3,1.6],[2,1.3],[1.2,1]],RED,always);
flow(pv,[[3,.5],[2,.7],[1.2,.9]],RED,always);
flow(bi,[[1,1],[.95,.2],[.95,-1]],RED,av,false);
flow(ao,[[.9,-1.1],[.35,0],[.2,2.2],[1,2.9],[2,2.5],[2.2,1.9]],RED,out);
const flap=(g,cx,y)=>[-1,1].map(side=>{const h=new T.Group();h.position.set(cx+side*.42,y,0);const o=new T.Mesh(new T.BoxGeometry(.42,.07,.6),mat(0xfacc15));o.position.x=-side*.21;h.add(o);g.add(h);return{h,side}});
const avf=[...flap(tri,-.95,.18),...flap(bi,.95,.18)];
const sl=[...flap(pa,-.33,.15),...flap(ao,.33,.15)];
let phase=0,speed=1,step=-1,open=1,semi=0;
x.innerHTML='<p id="ph" aria-live="polite"></p><p><label>স্পন্দনের গতি <input id="spd" type="range" min="0.3" max="2" step="0.1" value="1"></label></p><p><button id="bn">রক্তের পথ: পরের ধাপ →</button></p><p id="bt" aria-live="polite"></p><p>সুস্থ প্রাপ্তবয়স্কের বিশ্রামে হৃৎস্পন্দন সাধারণত মিনিটে ৬০–১০০ বার (অনেক বইয়ে ৬০–৮০)। নীল = অক্সিজেন-স্বল্প, লাল = অক্সিজেন-সমৃদ্ধ রক্ত। <b>সরলীকৃত মডেল:</b> আকার ও অবস্থান হুবহু নয়। পর্দার বাম পাশ হৃৎপিণ্ডের ডান পাশ।</p>';
x.querySelector('#spd').oninput=e=>speed=+e.target.value;
const parts=[
['মহাশিরা',vc,V(-1.8,3)],['ডান অলিন্দ',ra,V(-1.7,1.3)],['ত্রিপত্রী কপাটিকা',tri,V(-1.7,.15)],['ডান নিলয়',rv,V(-1.5,-1.4)],['পালমোনারি ধমনি',pa,V(-2.3,2.1)],['পালমোনারি শিরা',pv,V(2.5,1.7)],['বাম অলিন্দ',la,V(1.7,.9)],['দ্বিপত্রী কপাটিকা',bi,V(1.7,.15)],['বাম নিলয়',lv,V(1.6,-1.5)],['মহাধমনি',ao,V(1,3.2)]];
x.querySelector('#bn').onclick=()=>{step=(step+1)%PATH.length;const[key,text]=PATH[step];run=false;$('pl').textContent='চালান';
x.querySelector('#bt').textContent=(step+1)+'/'+PATH.length+'. '+text;
window.dispatchEvent(new CustomEvent('heartstep',{detail:key}))};
return{parts,tick(on){
if(on){phase=(phase+.004*speed)%1;
flows.forEach(q=>{if(q.when(phase))q.u=(q.u+.006*speed)%1})}
flows.forEach(q=>q.dots.forEach((d,i)=>{d.position.copy(q.path.getPointAt((q.u+i/5)%1))}));
const squeeze=(a,b)=>phase>a&&phase<b?1-.14*Math.sin(Math.PI*(phase-a)/(b-a)):1;
ra.scale.setScalar(squeeze(0,.125));la.scale.copy(ra.scale);rv.scale.setScalar(squeeze(.125,.5));lv.scale.copy(rv.scale);
open+=((av(phase)?1:0)-open)*.25;semi+=((out(phase)?1:0)-semi)*.25;
avf.forEach(f=>f.h.rotation.z=f.side*open*1.3);
sl.forEach(f=>f.h.rotation.z=-f.side*semi*1.3);
x.querySelector('#ph').textContent=phase<.125?'অলিন্দ সংকুচিত: রক্ত নিলয়ে যাচ্ছে':phase<=.5?'নিলয় সংকুচিত: ত্রিপত্রী ও দ্বিপত্রী বন্ধ, রক্ত ধমনিতে যাচ্ছে':'বিশ্রাম: অলিন্দ ও নিলয় রক্তে ভরছে'}}};
})();
(()=>{const N={
'টাপির':'দক্ষিণ-পূর্ব এশিয়া, মধ্য আমেরিকা ও দক্ষিণ আমেরিকায় দেখা যায়।',
'রেচনতন্ত্র':'বৃক্কে মূত্র তৈরি হয়ে ইউরেটার দিয়ে মূত্রথলিতে জমে, পরে মূত্রনালি দিয়ে বের হয়।',
'রিকম্বিন্যান্ট DNA':'রেস্ট্রিকশন এনজাইম দিয়ে DNA কেটে, লাইগেজ দিয়ে বাহকের DNA-র সাথে জোড়া হয়।',
'টিস্যু কালচার':'জীবাণুমুক্ত পুষ্টি মাধ্যমে উদ্ভিদের কোষ বা টিস্যু থেকে নতুন চারা তৈরি করা হয়।',
'ফুলের লম্বচ্ছেদ':'পুংকেশরে পরাগরেণু এবং গর্ভাশয়ের ডিম্বকে ডিম্বাণু তৈরি হয়।',
'পুং গ্যামিটোফাইট':'পরাগরেণু থেকে পুং গ্যামিটোফাইট গড়ে ওঠে এবং দুটি পুং গ্যামিট তৈরি করে।',
'HIV-র সংখ্যাবৃদ্ধি':'HIV রিভার্স ট্রান্সক্রিপটেজ দিয়ে RNA থেকে DNA বানায়, যা পোষক কোষের DNA-তে যুক্ত হয়।'};
M.forEach(m=>{if(N[m[1]])m[4]=N[m[1]]})})();
