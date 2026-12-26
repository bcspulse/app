(function(){
var U='https://script.google.com/macros/s/AKfycbyzjJd_Rxgk_djtQooisdEUpWjUXCbQnQPYgbeLGvp_Thg1nPkjMVkWvPYq6n9zczAO/exec';
function show(n){
  var old=document.getElementById('bpnotice');if(old)old.remove();
  var seen='';try{seen=localStorage.getItem('noticeSeen')}catch(e){}
  if(!n||!n.t||seen===String(n.at))return;
  var d=document.createElement('div');d.id='bpnotice';
  d.style.cssText='position:fixed;left:10px;right:10px;top:calc(8px + env(safe-area-inset-top,0px));z-index:100001;background:#fff7d6;color:#222;border:2px solid #f59e0b;border-radius:14px;padding:12px;font:16px sans-serif;box-shadow:0 6px 20px #0004;max-height:50vh;overflow:auto;white-space:pre-wrap';
  var x=document.createElement('button');x.textContent='✕';
  x.style.cssText='float:right;border:0;background:none;font-size:20px;padding:0 0 8px 12px;color:#222';
  x.onclick=function(){try{localStorage.setItem('noticeSeen',String(n.at))}catch(e){}d.remove()};
  d.appendChild(x);d.appendChild(document.createTextNode('📢 '+n.t));document.body.appendChild(d);
}
try{show(JSON.parse(localStorage.getItem('notice')))}catch(e){}
fetch(U+'?notice=1&_='+Date.now()).then(function(r){return r.json()}).then(function(n){
  if(!n||typeof n.t!=='string')return;
  try{localStorage.setItem('notice',JSON.stringify(n))}catch(e){}show(n);
}).catch(function(){});
})();
