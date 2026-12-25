(function(){
var URL_='https://script.google.com/macros/s/AKfycbzTSkwFOuuTPN-xpbdIb8bgmg3fQtYy3uk_1L6-USREW1iLhJ_8-baKeyBaqVy9VOlGCw/exec'; /* Apps Script web app URL */
if(URL_.indexOf('https://')!==0)return;
var S=localStorage,d=S.getItem('tala-d');
if(!d){d=Date.now().toString(36)+Math.random().toString(36).slice(2,10);S.setItem('tala-d',d)}
var box;
function send(o){o.d=d;return fetch(URL_,{method:'POST',body:JSON.stringify(o)}).then(function(r){return r.json()})}
function show(msg){
 if(!box){box=document.createElement('div');
  box.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#0f172a;color:#fff;display:flex;flex-direction:column;justify-content:center;gap:10px;padding:24px;font:16px sans-serif';
  var f='style="padding:12px;border-radius:8px;border:0;font-size:16px"';
  box.innerHTML='<b>🔒 প্রবেশের অনুমতি</b><input id="tl-n" placeholder="আপনার নাম ও ইমেইল" '+f+'><input id="tl-p" type="password" placeholder="পাসওয়ার্ড" '+f+'><button id="tl-b" '+f+'>প্রবেশ / অনুরোধ পাঠান</button><div id="tl-m"></div>';
  document.documentElement.appendChild(box);
  box.querySelector('#tl-b').onclick=function(){
   var n=box.querySelector('#tl-n').value.trim(),p=box.querySelector('#tl-p').value;
   if(!n||!p)return say('নাম ও পাসওয়ার্ড দিন।');
   say('যাচাই হচ্ছে…');
   send({n:n,p:p}).then(done).catch(function(){say('ইন্টারনেট সংযোগ দেখুন।')});
  };
 }
 if(msg)say(msg);
}
function say(t){box.querySelector('#tl-m').textContent=t}
function done(j){
 if(j.s==='yes'){S.setItem('tala-ok','1');if(box){box.remove();box=null}}
 else{S.removeItem('tala-ok');show(j.s==='wait'?'⏳ অনুরোধ জমা আছে। অনুমোদনের পরে অ্যাপ আবার খুলুন।':j.s==='bad'?'পাসওয়ার্ড ভুল।':'')}
}
if(!S.getItem('tala-ok'))show();
send({}).then(done).catch(function(){});
})();
