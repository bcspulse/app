/* একটাই সার্চ: উপরের ঘরে বইয়ের স্থান ও MCQ প্রশ্নও */
(function(){
const q=document.getElementById('q'),res=document.getElementById('res');let t;
function add(){const s=q.value.trim().normalize('NFC');if(s.length<2)return;const X=window.MCQX,hit=x=>x.normalize('NFC').includes(s),list=[];
 Object.values(window.BOOK59||{}).forEach(c=>c.items.forEach(r=>{if(hit(r[0]))list.push(['📍 '+r[0],r[3]])}));
 const places=list.splice(0,6);if(X)X.uniq.filter(i=>hit(X.D.qs[i].q)).slice(0,6).forEach(i=>{const x=X.D.qs[i];places.push(['❓ '+x.q,'✔ '+x.o[x.a]])});
 res.querySelectorAll('.sx').forEach(e=>e.remove());if(!places.length)return;
 [...res.childNodes].forEach(n=>{if(n.nodeType===3&&n.textContent.startsWith('কিছু পাওয়া'))n.remove()});res.style.display='block';
 places.forEach(([name,detail])=>{const b=document.createElement('button');b.className='sx';b.textContent=name;b.onclick=()=>{b.textContent=name+'\n'+detail;b.style.whiteSpace='pre-line'};res.append(b)})}
q.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(add,200)});
})();
