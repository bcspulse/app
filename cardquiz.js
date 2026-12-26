/* কার্ডের প্রশ্ন থেকে পরীক্ষা। pairs: [[প্রশ্ন, উত্তর]], pool: বাড়তি ভুল অপশনের তালিকা */
function cardQuiz(box,name,pairs,pool){
 if(!pairs.length)return;
 var N=function(s){return String(s).normalize('NFC').trim()};
 function add(p,t,s){var e=document.createElement(t);if(s!=null)e.textContent=s;p.appendChild(e);return e}
 function mix(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
 var bank={};((window.MCQ||{}).qs||[]).forEach(function(x){bank[N(x.q)]=x});
 var start=add(box,'button','📝 এই জায়গার পরীক্ষা ('+Math.min(20,pairs.length)+'টি প্রশ্ন)'),area=add(box,'div');
 start.onclick=function(){
  var qs=mix(pairs.slice()).slice(0,20).map(function(p){
   var m=bank[N(p[0])],o,right;
   if(m){o=m.o.slice();right=m.o[m.a]}
   else{right=p[1];o=[right].concat(mix(pool.filter(function(v,i){return N(v)!==N(right)&&pool.indexOf(v)===i})).slice(0,3))}
   return{q:p[0],o:mix(o),r:right}});
  var i=0,c=0,t0=Date.now();start.style.display='none';
  function show(){
   area.innerHTML='';var q=qs[i];add(area,'p',(i+1)+'/'+qs.length+'. '+q.q);
   var done=false,bs=q.o.map(function(v){var b=add(area,'button',v);b.style.cssText='display:block;width:100%;margin:6px 0;text-align:left';
    b.onclick=function(){if(done)return;done=true;
     if(v===q.r)c++;else{b.style.background='#dc2626';b.style.color='#fff'}
     bs.forEach(function(x){if(x.textContent===q.r){x.style.background='#16a34a';x.style.color='#fff'}});
     var n=add(area,'button',i<qs.length-1?'পরের প্রশ্ন ▶':'🏁 শেষ করুন');n.onclick=function(){i++;i<qs.length?show():finish()}};return b})}
  function finish(){
   area.innerHTML='';add(area,'h3','ফল: '+c+'/'+qs.length+' সঠিক');
   var d=new Date(),td=new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),nm='যাত্রা: '+name,saved=false;
   try{var X=JSON.parse(localStorage.getItem('exams')||'[]');
    if(X.some(function(e){return e[1]===nm&&e[2]===td}))add(area,'p','আজ এই জায়গার ফল আগেই গোনা হয়েছে, তাই এটি শুধু অনুশীলন।');
    else{X.push(['MCQ Bank',nm,td,qs.length,c,qs.length-c,0.5,qs.length*.4,Math.max(1,Math.round((Date.now()-t0)/6e4)),'']);localStorage.setItem('exams',JSON.stringify(X));saved=true;add(area,'p','ফল সেভ হয়েছে, যাত্রায় গোনা হবে।')}
   }catch(e){add(area,'p','ফল সেভ করা যায়নি।')}
   var k=add(area,'button',saved?'যাত্রা আপডেট করুন':'বন্ধ করুন');k.onclick=function(){if(saved)location.reload();else{area.innerHTML='';start.style.display=''}}}
  show()}}
