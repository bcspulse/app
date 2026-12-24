/* ম্যাপে নম্বর-পিন; তালিকা বা পিন চাপলে নাম ও হাইলাইট */
window.Pins=function(box,cv){
let list=[],sel=null,names=false;
const layer=[],BN=(window.PEOPLE||{}).BN||{};
const tg=document.createElement('button');tg.textContent='নাম দেখাও';tg.style.cssText='position:absolute;right:6px;z-index:4;margin:6px 0;padding:6px 10px;border-radius:12px;border:1px solid #fff8;background:#06182bd9;color:#fff;font:inherit;font-size:12px';box.append(tg);
const at=(lon,lat)=>new THREE.Vector3((lon-90.3)*Math.cos(23.7*Math.PI/180)*1.6,.15,-(lat-23.8)*1.6);
function tag(name,v,color){const e=document.createElement('span');e.textContent=name;e.style.cssText='position:absolute;transform:translate(-50%,-50%);font-size:10px;pointer-events:none;display:none;z-index:1;white-space:nowrap;text-shadow:0 0 3px #000,0 0 3px #000;color:'+color;box.append(e);layer.push({e,v})}
tg.onclick=()=>{names=!names;tg.textContent=names?'নাম লুকাও':'নাম দেখাও';if(layer.length)return;
 window.BDGEO.features.forEach(f=>{const g=f.geometry,r=(g.type==='Polygon'?[g.coordinates]:g.coordinates).map(p=>p[0]).sort((a,b)=>b.length-a.length)[0],xs=r.map(q=>q[0]),ys=r.map(q=>q[1]),id=f.properties.ADM2_EN;tag(BN[id]||id,at((Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2),'#fff')});
 const R=window.RIVERS;(Array.isArray(R)?R:(R&&R.R)||[]).filter(r=>r.w>=2).forEach(r=>{const p=r.path.filter(q=>q[0]>88&&q[0]<92.7&&q[1]>20.7&&q[1]<26.7),m=p[p.length>>1];if(m)tag(r.n+' নদী',at(m[0],m[1]),'#7fd8ff')})};

const st=document.createElement('style');
st.textContent='.pin{position:absolute;transform:translate(-50%,-50%);min-width:22px;height:22px;min-height:0!important;padding:0;margin:0;border-radius:11px;border:2px solid #fff;background:#06182b;color:#fff;font:700 11px/18px inherit;z-index:2;white-space:nowrap}.pin.sel{background:#ffd700;color:#111;z-index:3;padding:0 8px;font-size:13px}';
document.head.append(st);
function pick(p){sel=p;list.forEach(q=>{const on=q===p;q.el.classList.toggle('sel',on);q.el.textContent=on?q.n+'. '+q.name:q.n;if(q.btn){q.btn.style.background=on?'#8a6d00':'#0d3150'}});if(p.btn)p.btn.scrollIntoView({block:'nearest'})}
return{
 add(v,name,btn,go){const el=document.createElement('button'),p={v:typeof v==='function'?v:v.clone(),name,btn,el,n:(list.length+1).toLocaleString('bn')};el.className='pin';el.textContent=p.n;el.setAttribute('aria-label',name);box.append(el);list.push(p);
  const f=()=>{pick(p);if(go)go(p.v)};el.onclick=f;if(btn){btn.textContent=p.n+'. '+name;btn.onclick=f}},
 clear(){list.forEach(p=>p.el.remove());list=[];sel=null},
 update(cam){const w=cv.clientWidth,h=cv.clientHeight,used=[];cam.updateMatrixWorld();
  tg.style.top=cv.offsetTop+'px';const seen=[];[...layer].reverse().forEach(t=>{const q=t.v.clone().project(cam),x=(q.x+1)/2*w,y=(1-q.y)/2*h,ok=names&&q.z<1&&x>0&&x<w&&y>0&&y<h&&!seen.some(s=>Math.abs(s[0]-x)<42&&Math.abs(s[1]-y)<13);t.e.style.display=ok?'':'none';if(ok){seen.push([x,y]);t.e.style.left=cv.offsetLeft+x+'px';t.e.style.top=cv.offsetTop+y+'px'}});
  (sel?[sel,...list.filter(p=>p!==sel)]:list).forEach(p=>{const w3=typeof p.v==='function'?p.v():p.v;if(!w3){p.el.style.display='none';return}const q=w3.clone().project(cam);let x=(q.x+1)/2*w,y=(1-q.y)/2*h-22;
   const out=x<0||x>w||y<0||y>h;p.el.style.display=out?'none':'';if(out)return;
   for(let i=0;i<list.length&&used.some(u=>Math.hypot(u[0]-x,u[1]-y)<22);i++)x+=23;
   used.push([x,y]);
   const half=p.el.offsetWidth/2;x=Math.max(half,Math.min(w-half,x));
   p.el.style.left=cv.offsetLeft+x+'px';p.el.style.top=cv.offsetTop+y+'px'})}
}};
