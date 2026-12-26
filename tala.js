(function(){
var URL_='https://script.google.com/macros/s/AKfycbzTSkwFOuuTPN-xpbdIb8bgmg3fQtYy3uk_1L6-USREW1iLhJ_8-baKeyBaqVy9VOlGCw/exec';
var S=localStorage,base=document.currentScript.src.replace(/tala\.js.*$/,''),box,busy;
function api(o){return fetch(URL_,{method:'POST',body:JSON.stringify(o)}).then(function(r){return r.json()})}
function me(a,x){var o={a:a,e:S.getItem('tala-e'),t:S.getItem('tala-t')};for(var k in x)o[k]=x[k];return api(o)}
function say(t){if(box)box.querySelector('#tl-m').textContent=t}
function show(msg){
 if(!box){box=document.createElement('div');
  box.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#0f172a;color:#fff;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:24px;font:16px sans-serif';
  var f=' style="padding:12px;border-radius:8px;border:0;font-size:16px"';
  box.innerHTML='<b>🔒 BCS Pulse</b><input id="tl-n" placeholder="নাম (শুধু সাইন আপে)"'+f+'><input id="tl-e" type="email" placeholder="ইমেইল"'+f+'><input id="tl-p" type="password" placeholder="পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)"'+f+'><button id="tl-l"'+f+'>লগইন</button><button id="tl-s"'+f+'>সাইন আপ</button><div id="tl-m"></div>';
  document.documentElement.appendChild(box);
  var go=function(a){var v=function(i){return box.querySelector(i).value.trim()},e=v('#tl-e').toLowerCase(),p=box.querySelector('#tl-p').value,n=v('#tl-n');
   if(!e||p.length<8||(a==='signup'&&!n))return say('সব ঘর ঠিকভাবে পূরণ করুন।');
   say('যাচাই হচ্ছে…');
   api({a:a,e:e,p:p,n:n}).then(function(j){
    if(j.s!=='yes')return say({wait:'⏳ অনুরোধ জমা আছে। অনুমোদনের পরে লগইন করুন।',bad:'ইমেইল বা পাসওয়ার্ড ভুল।',off:'এই অ্যাকাউন্ট বন্ধ আছে।',exists:'এই ইমেইলে অ্যাকাউন্ট আছে, লগইন করুন।',slow:'অনেকবার ভুল হয়েছে। ১৫ মিনিট পরে চেষ্টা করুন।'}[j.s]||'সমস্যা হয়েছে, আবার চেষ্টা করুন।');
    S.setItem('tala-e',e);S.setItem('tala-t',j.t);S.removeItem('tala-ready');S.setItem('tala-ok','2');
    box.remove();box=null;start();
   }).catch(function(){say('ইন্টারনেট সংযোগ দেখুন।')});
  };
  box.querySelector('#tl-l').onclick=function(){go('login')};
  box.querySelector('#tl-s').onclick=function(){go('signup')};
 }
 if(msg)say(msg);
}
function lib(){return window.BK?Promise.resolve():new Promise(function(ok,no){var s=document.createElement('script');s.src=base+'bk.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function backup(){
 if(busy||!S.getItem('tala-ready')||S.getItem('tala-owner')!==S.getItem('tala-e'))return;busy=1;
 lib().then(function(){return BK.dump()}).then(function(d){
  var h=0,i;for(i=0;i<d.length;i++)h=(h*31+d.charCodeAt(i))|0;
  if(String(h)===S.getItem('tala-h')||d.length>8e6)return;
  return me('save',{data:d}).then(function(j){if(j.s==='yes')S.setItem('tala-h',h)});
 }).catch(function(){}).then(function(){busy=0});
}
function ready(){S.setItem('tala-ready','1');S.setItem('tala-owner',S.getItem('tala-e'));S.removeItem('tala-h');backup()}
function start(){
 if(S.getItem('tala-ready'))return backup();
 var o=S.getItem('tala-owner');
 if(o&&o!==S.getItem('tala-e'))return alert('এই ফোনে অন্য অ্যাকাউন্টের ডেটা আছে, তাই ব্যাকআপ বন্ধ থাকবে।');
 me('load').then(function(j){
  if(j.s!=='yes')return;
  if(!j.data||!confirm('আগের ফলাফল ফিরিয়ে আনবেন?'))return ready();
  return lib().then(function(){return BK.restore(j.data)}).then(function(){S.setItem('tala-ready','1');S.setItem('tala-owner',S.getItem('tala-e'));location.reload()});
 }).catch(function(){alert('ব্যাকআপ ফেরানো যায়নি। নেট দেখে অ্যাপ আবার খুলুন।')});
}
if(S.getItem('tala-ok')!=='2'){show();return}
me('check').then(function(j){
 if(j.s==='yes')return document.body?start():addEventListener('DOMContentLoaded',start);
 if(j.s==='off'||j.s==='wait'||j.s==='bad'){S.removeItem('tala-ok');show('আবার লগইন করুন।')}
}).catch(function(){});
document.addEventListener('visibilitychange',function(){if(document.hidden)backup()});
setInterval(backup,300000);
})();
