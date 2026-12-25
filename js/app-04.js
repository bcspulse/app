/* ===== BCS Pulse Analysis Hub ===== */
(function(){
var AN={p:'all',s:''};
var DN=['রবি','সোম','মঙ্গল','বুধ','বৃহঃ','শুক্র','শনি'];
function mean(a){return a.length?a.reduce(function(s,x){return s+x},0)/a.length:0}
function sd(a){if(a.length<2)return 0;var m=mean(a);return Math.sqrt(a.reduce(function(s,x){return s+(x-m)*(x-m)},0)/(a.length-1))}
function cl(v,lo,hi){return Math.max(lo,Math.min(hi,v))}
function reg(y){var n=y.length;if(n<2)return null;var sx=0,sy=0,sxy=0,sxx=0,syy=0;y.forEach(function(v,i){sx+=i;sy+=v;sxy+=i*v;sxx+=i*i;syy+=v*v});var d=n*sxx-sx*sx;if(!d)return null;var b=(n*sxy-sx*sy)/d,a=(sy-b*sx)/n,den=Math.sqrt(d*(n*syy-sy*sy));var r=den?(n*sxy-sx*sy)/den:0;return{a:a,b:b,r2:r*r}}
function corr(x,y){var n=x.length;if(n<3)return 0;var mx=mean(x),my=mean(y),sxy=0,sxx=0,syy=0;for(var i=0;i<n;i++){sxy+=(x[i]-mx)*(y[i]-my);sxx+=(x[i]-mx)*(x[i]-mx);syy+=(y[i]-my)*(y[i]-my)}return sxx&&syy?sxy/Math.sqrt(sxx*syy):0}
function srt(E){return E.slice().sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:a.i-b.i})}
function hint(t){return '<div class="card" style="margin-top:12px"><small style="color:var(--mut)">'+t+'</small></div>'}
function pc(v,d){return f(v,d===undefined?1:d)+'%'}
function M(a){var t=sum(a,'t'),c=sum(a,'c'),w=sum(a,'w'),sk=sum(a,'sk'),neg=sum(a,'neg'),sc=sum(a,'sc'),n=a.length;
 return{n:n,t:t,c:c,w:w,sk:sk,neg:neg,sc:sc,avg:n?mean(a.map(function(e){return e.pct})):0,net:t?sc/t*100:0,
 pass:n?a.filter(function(e){return e.pass}).length/n*100:0,acc:c+w?c/(c+w)*100:0,att:t?(c+w)/t*100:0}}
function pen(a){var w=sum(a,'w');if(w)return sum(a.map(function(e){return{x:e.w*e.p}}),'x')/w;var p=a.filter(function(e){return e.p>0});return p.length?mean(p.map(function(e){return e.p})):0.25}
function split(){var E=all(),now=new Date(),cur,prev=[];
 if(AN.s)E=E.filter(function(e){return e.s===AN.s});
 if(AN.p==='all')cur=E;else{var N=+AN.p,a=iso(new Date(now.getTime()-N*864e5)),b=iso(new Date(now.getTime()-2*N*864e5));
  cur=E.filter(function(e){return e.d>a});prev=E.filter(function(e){return e.d>b&&e.d<=a})}
 return{cur:cur,prev:prev,E:E}}
function sdl(a,b,u){if(b===null)return '';var d=a-b;return(d>=0?'▲ ':'▼ ')+f(Math.abs(d),1)+u}

/* ---- filters ---- */
function anFilter(){var S={};all().forEach(function(e){S[e.s]=1});
 return '<h2>📊 Result Analysis</h2><div class="card"><div class="two"><div><label>সময়</label><select id="anp"><option value="all">সব সময়</option><option value="7">শেষ ৭ দিন</option><option value="30">শেষ ৩০ দিন</option><option value="90">শেষ ৯০ দিন</option></select></div><div><label>বিষয়</label><select id="ans"><option value="">সব বিষয়</option>'+Object.keys(S).map(function(s){return'<option value="'+esc(s)+'">'+esc(s)+'</option>'}).join('')+'</select></div></div></div>'}

/* ---- overview ---- */
function anOv(m,p){var lab=p?' · আগের '+AN.p+' দিনের তুলনায়':'';
 function d(k){return p?sdl(m[k],p[k],'%')+lab:m.n+' exam'}
 return '<div class="grid" style="margin-top:12px">'+kpi('#2563eb','AVG SCORE',pc(m.avg),d('avg'))+kpi('#16a34a','PASS RATE',pc(m.pass),d('pass'))+kpi('#2563eb','ACCURACY',pc(m.acc),d('acc'))+kpi('#d97706','ATTEMPT RATE',pc(m.att),d('att'))+'</div>'}

/* ---- trend ---- */
function anTrend(C,x){var L=srt(C).slice(-30);if(L.length<3)return hint('Trend দেখতে অন্তত ৩টি exam লাগবে।');
 var y=L.map(function(e){return e.pct}),n=y.length,R=reg(y),ma=y.map(function(_,i){return mean(y.slice(Math.max(0,i-4),i+1))});
 var W=320,H=176,l0=28,r0=10,t0=10,b0=24,pw=W-l0-r0,ph=H-t0-b0,X=function(i){return l0+i*pw/n},Y=function(v){return t0+ph*(1-cl(v,0,100)/100)};
 var g='',k;for(k=0;k<=4;k++){g+='<line x1="'+l0+'" x2="'+(W-r0)+'" y1="'+Y(k*25)+'" y2="'+Y(k*25)+'" stroke="var(--line)" stroke-width=".7"/><text x="'+(l0-4)+'" y="'+(Y(k*25)+3)+'" text-anchor="end">'+(k*25)+'</text>'}
 g+='<line x1="'+l0+'" x2="'+(W-r0)+'" y1="'+Y(CFG.tgt)+'" y2="'+Y(CFG.tgt)+'" stroke="#d97706" stroke-dasharray="4" stroke-width="1"/><text x="'+(W-r0)+'" y="'+(Y(CFG.tgt)-3)+'" text-anchor="end" style="fill:#d97706">target '+CFG.tgt+'</text>';
 g+='<polyline fill="none" stroke="#94a3b8" stroke-width="1" points="'+y.map(function(v,i){return X(i)+','+Y(v)}).join(' ')+'"/>';
 g+='<polyline fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linejoin="round" points="'+ma.map(function(v,i){return X(i)+','+Y(v)}).join(' ')+'"/>';
 var pred=null;if(R){pred=cl(R.a+R.b*n,0,100);g+='<line x1="'+X(0)+'" y1="'+Y(R.a)+'" x2="'+X(n)+'" y2="'+Y(R.a+R.b*n)+'" stroke="#7c3aed" stroke-dasharray="5 3" stroke-width="1.4"/><circle cx="'+X(n)+'" cy="'+Y(pred)+'" r="5" fill="none" stroke="#7c3aed" stroke-width="2"/>'}
 L.forEach(function(e,i){g+='<circle data-tip="'+esc(e.n+' · '+e.d.slice(5)+' · '+f(e.pct)+'%')+'" cx="'+X(i)+'" cy="'+Y(e.pct)+'" r="3.2" stroke="transparent" stroke-width="12" fill="'+lv(e.pct)[2]+'"/>'});
 g+='<text x="'+l0+'" y="'+(H-8)+'">'+L[0].d.slice(5)+'</text><text x="'+X(n-1)+'" y="'+(H-8)+'" text-anchor="middle">'+L[n-1].d.slice(5)+'</text><text x="'+X(n)+'" y="'+(H-8)+'" text-anchor="middle" style="fill:#7c3aed">পরেরটি</text>';
 var s=sd(y),b=R?R.b:0,mx=Math.max.apply(null,y),mn=Math.min.apply(null,y),cons=s<8?'খুব স্থির':s<15?'মোটামুটি স্থির':'ওঠানামা বেশি';
 x.slope=b;x.pred=pred;x.sd=s;
 var h='<h2>📈 Score trend ও পূর্বাভাস</h2><div class="card"><svg viewBox="0 0 '+W+' '+H+'">'+g+'</svg><small style="color:var(--mut);display:block;margin-top:6px">নীল = ৫-exam moving average · ধূসর = প্রতিটি exam · বেগুনি = trend line</small></div>';
 h+='<div class="grid" style="margin-top:12px">'+kpi(b>=0?'#16a34a':'#dc2626','TREND',(b>=0?'+':'')+f(b,1)+'%','প্রতি exam-এ')+kpi('#7c3aed','NEXT EXAM',pred===null?'—':pc(pred,0),'সম্ভাব্য · R² '+f(R?R.r2*100:0,0)+'%')+kpi('#2563eb','CONSISTENCY',cons,'σ = '+f(s,1)+'%')+kpi('#d97706','BEST / WORST',f(mx,0)+' / '+f(mn,0)+'%','ব্যবধান '+f(mx-mn,0)+'%')+'</div>';
 var last=ma[n-1];
 if(last<CFG.tgt){h+=b>0.2?'<div class="ins g">🎯 এই গতিতে চললে আনুমানিক '+Math.ceil((CFG.tgt-last)/b)+'টি exam পরে target ('+CFG.tgt+'%) ছোঁবে।</div>':'<div class="ins r">⚠ Moving average '+pc(last,0)+' — target ('+CFG.tgt+'%) থেকে '+f(CFG.tgt-last,0)+'% পিছিয়ে, trend উপরে উঠছে না।</div>'}
 else h+='<div class="ins g">✅ Moving average '+pc(last,0)+' — target-এর উপরে আছো। এখন ধারাবাহিকতা ধরে রাখাই লক্ষ্য।</div>';
 return h}

/* ---- marks loss ---- */
function anLoss(C,m,x){if(!m.t)return '';
 var P=[['Net score',Math.max(0,m.sc),'#16a34a'],['Penalty (negative)',m.neg,'#991b1b'],['ভুল উত্তরে হারানো',m.w,'#ef4444'],['Skip-এ হারানো',m.sk,'#94a3b8']],tot=P.reduce(function(s,p){return s+p[1]},0)||1;
 var h='<h2>🧮 নম্বর কোথায় গেল?</h2><div class="card"><div style="display:flex;height:20px;border-radius:10px;overflow:hidden;background:var(--line)">'+P.map(function(p){return'<i style="width:'+(p[1]/tot*100)+'%;background:'+p[2]+'"></i>'}).join('')+'</div>';
 P.forEach(function(p){h+='<div class="row" style="padding:8px 0"><span class="sw" style="background:'+p[2]+';width:10px;height:10px;border-radius:3px;flex:none"></span><div class="t"><div>'+p[0]+'</div></div><div class="pct" style="min-width:90px">'+f(p[1],1)+' <small style="color:var(--mut);font-weight:500">('+f(p[1]/tot*100,0)+'%)</small></div></div>'});
 h+='</div>';
 var ev=m.acc/100-(1-m.acc/100)*x.p;x.ev=ev;x.be=x.p/(1+x.p)*100;
 if(m.neg>0)h+='<div class="ins r">➖ Negative marking-এ মোট '+f(m.neg,1)+' নম্বর গেছে — প্রতি ১০০ নম্বরে '+f(m.neg/m.t*100,1)+'।</div>';
 if(m.sk>0&&x.ev>0){var gain=0.5*m.sk/m.t*100*x.ev;x.gain=gain;h+='<div class="ins g">💡 Skip করা প্রশ্নের অর্ধেকও attempt করলে (বর্তমান accuracy '+pc(m.acc,0)+') প্রতি ১০০ নম্বরে প্রায় +'+f(gain,1)+' নম্বর বাড়ত।</div>'}
 else if(x.ev<=0&&m.w>0)h+='<div class="ins r">⛔ তোমার accuracy ('+pc(m.acc,0)+') break-even ('+pc(x.be,0)+')-এর নিচে — অনুমানে উত্তর দেওয়া এখন নম্বর কমাচ্ছে।</div>';
 /* per subject leak */
 var G={};C.forEach(function(e){(G[e.s]=G[e.s]||[]).push(e)});
 var A=Object.keys(G).map(function(s){var q=M(G[s]);return{s:s,m:q,loss:q.t?(q.w+q.neg+q.sk)/q.t*100:0}}).sort(function(a,b){return b.loss-a.loss}).slice(0,6);
 if(A.length>1){h+='<h2>বিষয়ভিত্তিক loss (প্রতি ১০০ নম্বরে)</h2><div class="card">'+A.map(function(a){var q=a.m,T=q.t||1;return'<div class="row"><div class="t"><div><span class="sw" style="background:'+scol(a.s)+'"></span>'+esc(a.s)+'</div><div style="display:flex;height:8px;border-radius:4px;overflow:hidden;background:var(--line);margin-top:7px"><i style="width:'+q.neg/T*100+'%;background:#991b1b"></i><i style="width:'+q.w/T*100+'%;background:#ef4444"></i><i style="width:'+q.sk/T*100+'%;background:#94a3b8"></i></div><small>penalty '+f(q.neg/T*100,0)+' · ভুল '+f(q.w/T*100,0)+' · skip '+f(q.sk/T*100,0)+'</small></div><div class="pct" style="color:#dc2626">−'+f(a.loss,0)+'</div></div>'}).join('')+'</div>'}
 return h}

/* ---- attempt strategy ---- */
function anStrat(C,x){var G={};C.forEach(function(e){(G[e.s]=G[e.s]||[]).push(e)});
 var A=Object.keys(G).map(function(s){var a=G[s],m=M(a),p=pen(a),be=p/(1+p)*100,ev=m.acc/100-(1-m.acc/100)*p,q=m.att>=85?(m.acc>=75?'S':'R'):(m.acc>=75?'C':'W');return{s:s,a:a,m:m,p:p,be:be,ev:ev,q:q}});
 x.A=A;if(!A.length)return '';
 var QL={S:['💪 Strong','#16a34a','ধরে রাখো'],R:['⚠ Guess-heavy','#dc2626','অনিশ্চিত হলে skip করো'],C:['🐢 Too cautious','#d97706','জানা প্রশ্নে আরও attempt করো'],W:['📕 Weak','#7c3aed','Concept পড়ে তারপর timed practice']};
 var xs=A.map(function(a){return a.m.att}),ys=A.map(function(a){return a.m.acc}),xl=Math.max(0,Math.floor((Math.min.apply(null,xs)-8)/5)*5),yl=Math.max(0,Math.floor((Math.min.apply(null,ys.concat([x.be||0]))-8)/5)*5);
 var W=320,H=220,l0=30,r0=10,t0=10,b0=28,pw=W-l0-r0,ph=H-t0-b0,X=function(v){return l0+(v-xl)/(100-xl)*pw},Y=function(v){return t0+ph*(1-(v-yl)/(100-yl))};
 var g='<rect x="'+l0+'" y="'+t0+'" width="'+pw+'" height="'+ph+'" fill="none" stroke="var(--line)"/>';
 if(85>xl)g+='<line x1="'+X(85)+'" x2="'+X(85)+'" y1="'+t0+'" y2="'+(t0+ph)+'" stroke="#94a3b8" stroke-dasharray="3"/>';
 if(75>yl)g+='<line y1="'+Y(75)+'" y2="'+Y(75)+'" x1="'+l0+'" x2="'+(W-r0)+'" stroke="#94a3b8" stroke-dasharray="3"/>';
 if(x.be>yl)g+='<line y1="'+Y(x.be)+'" y2="'+Y(x.be)+'" x1="'+l0+'" x2="'+(W-r0)+'" stroke="#dc2626" stroke-width="1.2"/><text x="'+(l0+3)+'" y="'+(Y(x.be)-3)+'" style="fill:#dc2626">break-even '+f(x.be,0)+'%</text>';
 g+='<text x="'+(W/2)+'" y="'+(H-6)+'" text-anchor="middle">Attempt rate % →</text><text x="8" y="'+(t0+ph/2)+'" transform="rotate(-90 8 '+(t0+ph/2)+')" text-anchor="middle">Accuracy %</text><text x="'+l0+'" y="'+(H-16)+'">'+xl+'</text><text x="'+(W-r0)+'" y="'+(H-16)+'" text-anchor="end">100</text>';
 A.forEach(function(a,i){g+='<g data-tip="'+esc(a.s+' · attempt '+f(a.m.att,0)+'% · accuracy '+f(a.m.acc,0)+'%')+'"><circle cx="'+X(a.m.att)+'" cy="'+Y(a.m.acc)+'" r="9" fill="'+scol(a.s)+'" fill-opacity=".9"/><text x="'+X(a.m.att)+'" y="'+(Y(a.m.acc)+3.5)+'" text-anchor="middle" style="fill:#fff;font-weight:700">'+(i+1)+'</text></g>'});
 var h='<h2>🎯 Attempt strategy map</h2><div class="card"><svg viewBox="0 0 '+W+' '+H+'">'+g+'</svg><small style="color:var(--mut);display:block;margin-top:6px">ডানে-উপরে = আদর্শ (attempt ≥ ৮৫%, accuracy ≥ ৭৫%) · লাল রেখার নিচে মানে অনুমানে উত্তর দিলে নম্বর কমে</small></div><div class="card" style="margin-top:12px">';
 h+=A.map(function(a,i){var Q=QL[a.q],bad=a.m.acc<a.be&&a.m.w>0;return'<div class="row"><span class="chip" style="background:'+scol(a.s)+';flex:none">'+(i+1)+'</span><div class="t"><div>'+esc(a.s)+'</div><small>attempt '+f(a.m.att,0)+'% · accuracy '+f(a.m.acc,0)+'% · প্রতি attempt-এ '+(a.ev>=0?'+':'')+f(a.ev,2)+' নম্বর</small><small style="display:block;color:'+(bad?'#dc2626':'var(--mut)')+'">'+(bad?'⛔ Negative EV — guess বন্ধ করো':Q[2])+'</small></div><span class="chip" style="background:'+Q[1]+'">'+Q[0]+'</span></div>'}).join('')+'</div>';
 return h}

/* ---- priority ---- */
function anPrio(x){var now=new Date(),A=x.A||[];if(!A.length)return '';
 var R=A.map(function(a){var tg=CFG.sg[a.s]||CFG.tgt,gap=Math.max(0,tg-a.m.avg),mom=trd(srt(a.a)),last=srt(a.a).slice(-1)[0],dsl=days(new Date(last.d+'T00:00'),now),lp=a.m.neg/(a.m.t||1)*100,sc=gap+(mom!==null&&mom<0?-mom*0.8:0)+lp*0.6+Math.min(10,Math.max(0,dsl-10)*0.5),why=[];
  if(gap>0)why.push('target-এর '+f(gap,0)+'% নিচে');if(mom!==null&&mom<-2)why.push('▼'+f(-mom,0)+'% নামছে');if(lp>=3)why.push('penalty '+f(lp,0)+'%');if(dsl>14)why.push(dsl+' দিন exam নেই');
  return{s:a.s,sc:sc,why:why,tg:tg,avg:a.m.avg}}).sort(function(a,b){return b.sc-a.sc});
 x.R=R;var mx=R[0].sc||1;
 return '<h2>🧭 Focus priority</h2><div class="card">'+R.slice(0,6).map(function(r,i){return'<div class="row"><div class="pct" style="min-width:26px;text-align:left;color:var(--mut)">'+(i+1)+'</div><div class="t"><div><span class="sw" style="background:'+scol(r.s)+'"></span>'+esc(r.s)+'</div><small>'+(r.why.length?r.why.join(' · '):'✔ ঠিক পথে আছো')+'</small><div class="bar"><i style="width:'+Math.max(4,r.sc/mx*100)+'%;background:'+(r.sc>10?'#dc2626':r.sc>4?'#d97706':'#16a34a')+'"></i></div></div><div class="pct">'+f(r.avg,0)+'%</div></div>'}).join('')+'</div><small style="color:var(--mut);display:block;margin:6px 4px 0">Priority = target gap + নিচে নামা + penalty + অনেকদিন exam না দেওয়া</small>'}

/* ---- pass margin ---- */
function anMargin(C){var R=srt(C).filter(function(e){return e.cut>0});if(R.length<2)return '';
 var mg=R.map(function(e){return{e:e,m:e.sc-e.cut,p:(e.sc-e.cut)/e.t*100}}),pass=mg.filter(function(q){return q.m>=0}).length,tight=mg.filter(function(q){return Math.abs(q.p)<=5}).length,safe=mg.filter(function(q){return q.p>10}).length;
 var h='<h2>🛡 Pass margin (cut mark থেকে দূরত্ব)</h2><div class="grid">'+kpi('#16a34a','PASSED',pass+' / '+mg.length,'cut mark অতিক্রম')+kpi('#d97706','TIGHT (±5%)',tight,'ঝুঁকিপূর্ণ exam')+'</div><div class="card" style="margin-top:12px">';
 h+=mg.slice(-10).map(function(q){var w=cl(Math.abs(q.p)/30*50,2,50);return'<div class="row" style="padding:7px 0"><div class="t"><div style="font-size:12px">'+esc(q.e.n)+'</div><small>'+(q.m>=0?'+':'')+f(q.m,1)+' নম্বর ('+f(q.p,0)+'%)</small></div><div style="position:relative;width:46%;height:10px;background:var(--line);border-radius:5px;flex:none"><i style="position:absolute;top:0;bottom:0;'+(q.m>=0?'left:50%':'right:50%')+';width:'+w+'%;background:'+(q.m>=0?'#16a34a':'#dc2626')+';border-radius:5px"></i><b style="position:absolute;left:50%;top:-2px;bottom:-2px;width:1px;background:var(--mut)"></b></div></div>'}).join('')+'</div>';
 h+='<div class="ins '+(safe/mg.length>=0.6?'g':'r')+'">'+(safe/mg.length>=0.6?'✅ '+safe+'টি exam-এ ১০%+ নিরাপদ margin আছে।':'⚠ মাত্র '+safe+'/'+mg.length+'টি exam-এ নিরাপদ margin — সামান্য ভুলেই fail হতে পারে।')+'</div>';
 return h}

/* ---- time ---- */
function anTime(C){var T=C.filter(function(e){return e.tm>0&&e.t>0});if(T.length<4)return '';
 var sp=T.map(function(e){return e.tm/e.t*100}),pc2=T.map(function(e){return e.pct}),med=srt(T.map(function(e,i){return{d:'',i:i,v:sp[i]}})).map(function(o){return o.v}).sort(function(a,b){return a-b})[Math.floor(T.length/2)];
 var F=T.filter(function(e,i){return sp[i]<=med}),S=T.filter(function(e,i){return sp[i]>med}),fa=mean(F.map(function(e){return e.pct})),sa=mean(S.map(function(e){return e.pct})),r=corr(sp,pc2);
 var v=Math.abs(fa-sa)<4?'সময় ও score-এর মধ্যে স্পষ্ট সম্পর্ক নেই।':fa>sa?'দ্রুত শেষ করা exam-এ score বেশি — প্রশ্নে বেশি আটকে না থেকে এগিয়ে যাও।':'বেশি সময় নেওয়া exam-এ score ভাল — তাড়াহুড়ো করলে ভুল বাড়ছে।';
 return '<h2>⏱ সময় বনাম ফলাফল</h2><div class="grid">'+kpi('#2563eb','AVG TIME',f(mean(T.map(function(e){return e.tm})),0)+' min','প্রতি exam')+kpi('#7c3aed','PER 100 MARKS',f(mean(sp),0)+' min','গড় গতি')+kpi('#16a34a','দ্রুত অর্ধেক',pc(fa,0),'avg score')+kpi('#d97706','ধীর অর্ধেক',pc(sa,0),'avg score')+'</div><div class="ins '+(Math.abs(fa-sa)<4?'g':fa>sa?'g':'r')+'">⏱ '+v+' (correlation '+f(r,2)+')</div>'}

/* ---- rank ---- */
function anRank(C){var seen={},R=[];srt(C).forEach(function(e){if(!(e.rk>0&&e.pt>0))return;var k=e.d+'|'+e.n;if(seen[k])return;seen[k]=1;R.push({e:e,p:(1-(e.rk-1)/e.pt)*100})});if(R.length<2)return '';
 var P=R.map(function(r){return r.p}),best=R.reduce(function(m,r){return r.e.rk/r.e.pt<m.e.rk/m.e.pt?r:m},R[0]),last=R[R.length-1],d=last.p-mean(P.slice(0,-1));
 return '<h2>🏅 Rank ও percentile</h2><div class="card"><div class="row" style="border:0;padding:0"><div class="t"><div>সর্বশেষ: '+last.e.rk+' / '+last.e.pt+' (top '+f(100-last.p,0)+'%)</div><small>গড় percentile '+f(mean(P),0)+' · সেরা rank '+best.e.rk+'/'+best.e.pt+'</small></div><span class="chip" style="background:'+(d>=0?'#16a34a':'#dc2626')+'">'+(d>=0?'▲':'▼')+f(Math.abs(d),0)+'</span></div>'+spark(P,300,50,'#7c3aed')+'</div>'}

/* ---- weekday & weekly ---- */
function anWeek(C){if(C.length<4)return '';
 var D=[[],[],[],[],[],[],[]];C.forEach(function(e){D[new Date(e.d+'T00:00').getDay()].push(e.pct)});
 var W=320,H=110,bw=36,g='',best=-1,worst=-1,bv=-1,wv=101;
 D.forEach(function(a,i){if(a.length>=2){var m=mean(a);if(m>bv){bv=m;best=i}if(m<wv){wv=m;worst=i}}});
 D.forEach(function(a,i){var m=a.length?mean(a):0,hh=m*0.7,x=8+i*44;g+='<rect data-tip="'+DN[i]+' · '+a.length+'টি exam · '+f(m,0)+'%" x="'+x+'" y="'+(80-hh)+'" width="'+bw+'" height="'+hh+'" rx="4" fill="'+(a.length?(i===best?'#16a34a':i===worst?'#dc2626':'#2563eb'):'var(--line)')+'"/><text x="'+(x+bw/2)+'" y="'+(74-hh)+'" text-anchor="middle">'+(a.length?f(m,0):'')+'</text><text x="'+(x+bw/2)+'" y="95" text-anchor="middle">'+DN[i]+'</text><text x="'+(x+bw/2)+'" y="107" text-anchor="middle" style="font-size:8px">'+a.length+'টি</text>'});
 var h='<h2>📅 সপ্তাহের কোন দিন ভাল?</h2><div class="card"><svg viewBox="0 0 '+W+' '+H+'">'+g+'</svg></div>';
 if(best>=0&&worst>=0&&best!==worst)h+='<div class="ins g">🌟 সেরা দিন: '+DN[best]+'বার ('+f(bv,0)+'%) · দুর্বল দিন: '+DN[worst]+'বার ('+f(wv,0)+'%)</div>';
 var wk={};C.forEach(function(e){var d=new Date(e.d+'T00:00'),k=iso(new Date(d.getTime()-((d.getDay()+6)%7)*864e5));(wk[k]=wk[k]||[]).push(e)});
 var K=Object.keys(wk).sort().slice(-8);
 h+='<h2>🗓 সাপ্তাহিক সারাংশ</h2><div class="card">'+K.map(function(k,i){var m=M(wk[k]),pm=i?M(wk[K[i-1]]):null,d=pm?m.avg-pm.avg:null;return'<div class="row"><div class="t"><div>'+k.slice(5)+' থেকে</div><small>'+m.n+'টি exam · accuracy '+f(m.acc,0)+'% · pass '+f(m.pass,0)+'%</small></div><div class="pct">'+f(m.avg,0)+'%</div>'+(d===null?'':'<span class="chip" style="background:'+(d>=0?'#16a34a':'#dc2626')+'">'+(d>=0?'▲':'▼')+f(Math.abs(d),0)+'</span>')+'</div>'}).join('')+'</div>';
 return h}

/* ---- outliers ---- */
function anOut(C){if(C.length<6)return '';var y=C.map(function(e){return e.pct}),m=mean(y),s=sd(y);if(!s)return '';
 var O=srt(C).map(function(e){return{e:e,z:(e.pct-m)/s}}).filter(function(o){return Math.abs(o.z)>=1.5}).slice(-6);if(!O.length)return '';
 return '<h2>🔍 অস্বাভাবিক ফল (outlier)</h2><div class="card">'+O.map(function(o){var up=o.z>0;return'<div class="row"><div class="t"><div>'+(up?'🚀':'📉')+' '+esc(o.e.n)+'</div><small>'+esc(o.e.s)+' · '+o.e.d+' · '+(o.e.pr?'প্রস্তুতি: '+esc(o.e.pr):'')+'</small>'+(o.e.nt?'<small style="display:block">📝 '+esc(String(o.e.nt).slice(0,70))+'</small>':'')+'</div><div class="pct" style="color:'+(up?'#16a34a':'#dc2626')+'">'+f(o.e.pct,0)+'%<br><small style="font-weight:500">z '+(up?'+':'')+f(o.z,1)+'</small></div></div>'}).join('')+'</div>'}

/* ---- takeaways + report ---- */
function anTake(m,x){var L=[];
 if(x.slope!==undefined)L.push(x.slope>=0.5?['g','📈 Score প্রতি exam-এ গড়ে +'+f(x.slope,1)+'% করে বাড়ছে।']:x.slope<=-0.5?['r','📉 Score প্রতি exam-এ গড়ে '+f(x.slope,1)+'% করে কমছে — কারণ খুঁজে বের করো।']:['g','➡ Score মোটামুটি স্থির আছে।']);
 var lk=[['penalty',m.neg],['ভুল উত্তর',m.w],['skip',m.sk]].sort(function(a,b){return b[1]-a[1]})[0];
 if(m.t&&lk[1]>0)L.push(['r','🕳 সবচেয়ে বড় leak: '+lk[0]+' ('+f(lk[1],1)+' নম্বর)।']);
 if(x.gain>0.5)L.push(['g','💡 Quick win: skip কমালে প্রতি ১০০ নম্বরে ~+'+f(x.gain,1)+' নম্বর।']);
 if(x.R&&x.R.length&&x.R[0].why.length)L.push(['r','🧭 প্রথমে মনোযোগ: '+x.R[0].s+' ('+x.R[0].why[0]+')']);
 return L.length?'<h2>🧠 Key takeaways</h2>'+L.map(function(l){return'<div class="ins '+l[0]+'" style="margin-top:8px">'+esc(l[1])+'</div>'}).join(''):''}
function anText(m,x){var t=['📊 BCS Pulse Analysis — '+PROFILE.name,(AN.p==='all'?'সব সময়':'শেষ '+AN.p+' দিন')+(AN.s?' · '+AN.s:''),'',
 'KPI target পূরণ: '+['avg','pass','acc','att'].filter(function(n){return m[n]>=kt()[n]}).length+'/4 (target avg '+kt().avg+'%, pass '+kt().pass+'%, acc '+kt().acc+'%, att '+kt().att+'%)','Exams: '+m.n+' | Avg: '+f(m.avg)+'% | Pass: '+f(m.pass)+'% | Accuracy: '+f(m.acc)+'% | Attempt: '+f(m.att)+'%',
 'Net marks: '+f(m.sc,1)+' / '+m.t+' | Penalty: '+f(m.neg,1)+' | Wrong: '+m.w+' | Skipped: '+m.sk];
 if(x.slope!==undefined)t.push('Trend: '+(x.slope>=0?'+':'')+f(x.slope,1)+'% per exam'+(x.pred!==null&&x.pred!==undefined?' | Next predicted: '+f(x.pred,0)+'%':'')+' | σ '+f(x.sd,1)+'%');
 if(x.R&&x.R.length){t.push('','Focus:');x.R.slice(0,3).forEach(function(r,i){t.push((i+1)+'. '+r.s+' — '+(r.why.join(', ')||'ok'))})}
 if(x.planTxt)t.push('',x.planTxt);return t.join('\n')}
function copyTxt(s){try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(function(){cele('📋','Analysis copied')},function(){cele('⚠','Copy হয়নি')});return}}catch(e){}
 var a=document.createElement('textarea');a.value=s;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');cele('📋','Analysis copied')}catch(e){cele('⚠','Copy হয়নি')}a.remove()}

/* ---- KPI scorecard (editable targets) ---- */
var KD={avg:70,pass:80,acc:85,att:90,neg:5};
function kt(){var k=CFG.kpi||{};return{avg:+k.avg||KD.avg,pass:+k.pass||KD.pass,acc:+k.acc||KD.acc,att:+k.att||KD.att,neg:k.neg===undefined||k.neg===''?KD.neg:+k.neg}}
function rag(v,t,low){if(low)return v<=t?'#16a34a':v<=t*1.5?'#d97706':'#dc2626';return v>=t?'#16a34a':v>=t*0.9?'#d97706':'#dc2626'}
function anKpi(m,p){var T=kt(),negp=m.t?m.neg/m.t*100:0,pn=p&&p.t?p.neg/p.t*100:null;
 var R=[['📊 Avg score','avg',m.avg,T.avg,p?p.avg:null,0],['✅ Pass rate','pass',m.pass,T.pass,p?p.pass:null,0],['🎯 Accuracy','acc',m.acc,T.acc,p?p.acc:null,0],['📝 Attempt rate','att',m.att,T.att,p?p.att:null,0],['➖ Penalty loss','neg',negp,T.neg,pn,1]];
 var hit=R.filter(function(r){return r[5]?r[2]<=r[3]:r[2]>=r[3]}).length;
 var h='<h2>🏁 KPI Scorecard</h2><div class="card"><div class="row" style="border:0;padding:0 0 6px"><div class="t"><div>'+hit+' / 5 KPI target পূরণ</div><small>'+m.n+'টি exam'+(p?' · আগের '+AN.p+' দিনের সাথে তুলনা':'')+'</small></div><button class="del" style="color:var(--blue);font-size:13px;font-weight:700" id="kped">✎ Target</button></div>';
 h+=R.map(function(r){var c=rag(r[2],r[3],r[5]),d=r[4]===null?'':sdl(r[2],r[4],'%'),w=r[5]?cl(100-r[2]/(r[3]*2||1)*100+50,0,100):cl(r[2]/(r[3]||1)*100,0,100);
  return'<div class="row"><div class="t"><div>'+r[0]+'</div><small>target '+(r[5]?'≤ ':'≥ ')+f(r[3],0)+'%'+(d?' · '+d:'')+'</small><div class="bar"><i style="width:'+cl(r[5]?(r[2]<=r[3]?100:r[3]/(r[2]||1)*100):w,3,100)+'%;background:'+c+'"></i></div></div><div class="pct" style="color:'+c+'">'+f(r[2],1)+'%</div></div>'}).join('');
 h+='</div>';
 if(AN.ke){h+='<div class="card" style="margin-top:12px"><label>Avg score target %</label><input id="k_avg" type="number" inputmode="decimal" value="'+T.avg+'"><div class="two"><div><label>Pass rate %</label><input id="k_pass" type="number" inputmode="decimal" value="'+T.pass+'"></div><div><label>Accuracy %</label><input id="k_acc" type="number" inputmode="decimal" value="'+T.acc+'"></div><div><label>Attempt rate %</label><input id="k_att" type="number" inputmode="decimal" value="'+T.att+'"></div><div><label>Max penalty loss %</label><input id="k_neg" type="number" inputmode="decimal" value="'+T.neg+'"></div></div><button class="btn" id="kpsv">Save KPI targets</button></div>'}
 return h}
/* ---- subject scorecard table ---- */
function anTable(C){var G={};C.forEach(function(e){(G[e.s]=G[e.s]||[]).push(e)});var T=kt();
 var A=Object.keys(G).map(function(s){var a=G[s],q=M(a);return{s:s,n:q.n,avg:q.avg,pass:q.pass,acc:q.acc,att:q.att,tr:trd(srt(a))}});
 if(A.length<2)return '';var k=AN.so||'avg',dir=AN.sd===undefined?-1:AN.sd;
 A.sort(function(a,b){var x=a[k],y=b[k];if(k==='s')return dir*(x<y?-1:x>y?1:0);if(x===null)x=-1e9;if(y===null)y=-1e9;return dir*(x-y)});
 var th=function(key,l){return'<th data-k="'+key+'" style="padding:6px 4px;text-align:'+(key==='s'?'left':'right')+';font-size:11px;color:var(--mut);cursor:pointer;white-space:nowrap">'+l+(k===key?(dir>0?' ▲':' ▼'):'')+'</th>'};
 var td=function(v,t){return'<td style="padding:8px 4px;text-align:right;font-weight:700;font-size:12px;color:'+rag(v,t)+'">'+f(v,0)+'</td>'};
 return'<h2>📋 Subject scorecard</h2><div class="card" style="padding:8px;overflow-x:auto"><table style="width:100%;border-collapse:collapse;min-width:300px"><thead><tr style="border-bottom:1px solid var(--line)">'+th('s','Subject')+th('avg','Avg')+th('pass','Pass')+th('acc','Acc')+th('att','Att')+th('tr','Δ')+'</tr></thead><tbody>'+A.map(function(a){return'<tr style="border-bottom:1px solid var(--line)"><td style="padding:8px 4px;font-size:12px;max-width:120px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><span class="sw" style="background:'+scol(a.s)+'"></span>'+esc(a.s)+'</td>'+td(a.avg,T.avg)+td(a.pass,T.pass)+td(a.acc,T.acc)+td(a.att,T.att)+'<td style="padding:8px 4px;text-align:right;font-size:12px;color:'+(a.tr===null?'var(--mut)':a.tr>=0?'#16a34a':'#dc2626')+'">'+(a.tr===null?'–':(a.tr>=0?'▲':'▼')+f(Math.abs(a.tr),0))+'</td></tr>'}).join('')+'</tbody></table></div><small style="color:var(--mut);display:block;margin:6px 4px 0">রং = KPI target-এর তুলনায় (সবুজ পূরণ · হলুদ কাছাকাছি · লাল পিছিয়ে) · header চাপলে sort হয়</small>'}
function anBackup(){var E=all();if(E.length<3)return '';var last=CFG.lbk,d=last?days(new Date(last+'T00:00'),new Date()):999;if(d<14)return '';
 return'<div class="ins r" style="margin-top:12px">💾 '+(last?d+' দিন ধরে':'এখনো')+' full backup নেওয়া হয়নি — ডেটা হারানোর ঝুঁকি এড়াতে এখনই নাও।<button class="btn" style="margin-top:10px;padding:10px" data-a="y:fb">💾 Full backup নাও</button></div>'}
if(typeof fbk==='function'){var _fbk=fbk;fbk=function(){var r=_fbk.apply(this,arguments);CFG.lbk=iso(new Date());saveCfg();return r}}
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
/* ===== Module 2: topics, question log, planner, revision plan, share, cloud sync ===== */
(function(){var st=document.createElement('style');st.textContent='.qc{width:34px;height:34px;margin:2px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--mut);font:700 11px inherit;font-family:inherit;padding:0}.qc.a{background:#16a34a;color:#fff;border-color:#16a34a}.qc.b{background:#dc2626;color:#fff;border-color:#dc2626}.qc.c{background:#d97706;color:#fff;border-color:#d97706}.pronly{display:none}.rvt{display:flex;gap:9px;align-items:flex-start;padding:7px 0;cursor:pointer}.rvt i{flex:none;width:18px;height:18px;border-radius:6px;border:2px solid var(--line);margin-top:1px;text-align:center;font-style:normal;font-size:12px;line-height:14px;color:#fff}.rvt.on i{background:#16a34a;border-color:#16a34a}.rvt.on span{text-decoration:line-through;opacity:.6}@media print{.hero,nav,#sp,body.eh-page #rp,button,select,label,#upb,.no-print{display:none!important}body{background:#fff!important;color:#000!important;padding:0!important}main{margin:0!important;padding:0 6px!important}.card{box-shadow:none!important;break-inside:avoid}.pronly{display:block!important}}';document.head.appendChild(st)})();

function bn2en(s){return String(s).replace(/[০-৯]/g,function(d){return '০১২৩৪৫৬৭৮৯'.indexOf(d)})}
function parseTp(str){var out=[];String(str||'').split(/\n|;/).forEach(function(l){l=l.trim();if(!l)return;var N='([\\d০-৯]+(?:\\.[\\d০-৯]+)?)',m=l.match(new RegExp('^(.+?)\\s*[:：=]\\s*'+N+'\\s*/\\s*'+N+'\\s*$'))||l.match(new RegExp('^(.+?)\\s+'+N+'\\s*/\\s*'+N+'\\s*$'));if(m){var c=+bn2en(m[2]),t=+bn2en(m[3]);if(t>0&&c>=0&&c<=t)out.push({n:m[1].trim(),c:c,t:t})}});return out}

/* ---- topic analysis ---- */
function anTopic(C,x){var G={},any=0;
 C.forEach(function(e){parseTp(e.tp).forEach(function(q){any=1;var k=e.s+'›'+q.n.toLowerCase(),g=G[k]=G[k]||{s:e.s,n:q.n,c:0,t:0,k:0,h:[]};g.c+=q.c;g.t+=q.t;g.k++;g.h.push({d:e.d,a:q.c/q.t*100})})});
 var H='<h2>🧩 Topic-wise analysis</h2>';
 if(!any)return H+'<div class="card"><small style="color:var(--mut)">Exam add করার সময় <b>Topic-wise result</b> ঘরে প্রতি লাইনে একটি করে লেখো:<br><b>সন্ধি: 3/5</b><br><b>কারক: 2/4</b><br>তাহলে কোন topic-এ সবচেয়ে বেশি ভুল হচ্ছে এখানে hit-list আকারে দেখা যাবে।</small></div>';
 var A=Object.keys(G).map(function(k){var g=G[k];g.a=g.c/g.t*100;var h=g.h.slice().sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:0});g.tr=h.length>=2?h[h.length-1].a-h[0].a:null;return g}).filter(function(g){return g.t>=4}).sort(function(a,b){return a.a-b.a});
 if(!A.length)return H+hint('Topic data আছে, কিন্তু প্রতি topic-এ অন্তত ৪টি প্রশ্নের data দরকার।');
 x.T=A.filter(function(g){return g.a<80}).slice(0,6);
 H+='<div class="card">'+A.slice(0,8).map(function(g){var c=g.a>=80?'#16a34a':g.a>=60?'#d97706':'#dc2626';return'<div class="row"><div class="t"><div>'+esc(g.n)+'</div><small>'+esc(g.s)+' · '+f(g.c,0)+'/'+f(g.t,0)+' সঠিক · '+g.k+'টি exam</small><div class="bar"><i style="width:'+Math.max(3,g.a)+'%;background:'+c+'"></i></div></div><div class="pct" style="color:'+c+'">'+f(g.a,0)+'%</div>'+(g.tr===null?'':'<span class="chip" style="background:'+(g.tr>=0?'#16a34a':'#dc2626')+'">'+(g.tr>=0?'▲':'▼')+f(Math.abs(g.tr),0)+'</span>')+'</div>'}).join('')+'</div>';
 var S=A.filter(function(g){return g.a>=85&&g.t>=8}).slice(-3).reverse();
 if(x.T&&x.T.length)H+='<div class="ins r">🎯 আগে ঠিক করো: '+x.T.slice(0,3).map(function(g){return esc(g.n)+' ('+f(g.a,0)+'%)'}).join(', ')+'</div>';
 if(S.length)H+='<div class="ins g">💪 শক্ত topic: '+S.map(function(g){return esc(g.n)+' ('+f(g.a,0)+'%)'}).join(', ')+'</div>';
 return H}

/* ---- question log analysis ---- */
function qlSeg(s){var n=s.length,B=[0,1,2,3,4].map(function(){return{c:0,w:0,s:0}});for(var i=0;i<n;i++){var b=Math.min(4,Math.floor(i*5/n)),ch=s.charAt(i);if(ch==='1')B[b].c++;else if(ch==='0')B[b].w++;else if(ch==='s')B[b].s++}return B}
function anQL(C){var H='<h2>🔢 Question-level analysis</h2>',L=C.filter(function(e){return e.ql&&String(e.ql).length>=10});
 if(!L.length)return H+'<div class="card"><small style="color:var(--mut)">Exam add করার সময় <b>Question grid</b> খুলে প্রতিটি প্রশ্নে ট্যাপ করো (সবুজ ✓ সঠিক · লাল ✗ ভুল · হলুদ skip)। তাহলে exam-এর শুরু বনাম শেষে accuracy কেমন, কোথায় skip বেশি, ধারাবাহিক ভুল কতটা — সব বিশ্লেষণ হবে।</small></div>';
 var T=[0,1,2,3,4].map(function(){return{c:0,w:0,s:0}}),ws=[];
 L.forEach(function(e){var B=qlSeg(String(e.ql));B.forEach(function(b,i){T[i].c+=b.c;T[i].w+=b.w;T[i].s+=b.s});var m=String(e.ql).match(/0+/g);ws.push(m?Math.max.apply(null,m.map(function(z){return z.length})):0)});
 var ac=T.map(function(b){return b.c+b.w?b.c/(b.c+b.w)*100:0}),sk=T.map(function(b){var n=b.c+b.w+b.s;return n?b.s/n*100:0});
 var svg='<svg viewBox="0 0 320 130">',nm=['১ম ২০%','২য়','৩য়','৪র্থ','শেষ ২০%'];
 ac.forEach(function(a,i){var x0=14+i*60,h=a*0.8,c=a>=75?'#16a34a':a>=55?'#d97706':'#dc2626';svg+='<rect data-tip="'+nm[i]+' · accuracy '+f(a,0)+'% · skip '+f(sk[i],0)+'%" x="'+x0+'" y="'+(92-h)+'" width="46" height="'+h+'" rx="5" fill="'+c+'"/><text x="'+(x0+23)+'" y="'+(86-h)+'" text-anchor="middle">'+f(a,0)+'%</text><text x="'+(x0+23)+'" y="106" text-anchor="middle">'+nm[i]+'</text><text x="'+(x0+23)+'" y="120" text-anchor="middle" style="font-size:8px">skip '+f(sk[i],0)+'%</text>'});
 svg+='</svg>';
 var fa=(ac[0]+ac[1])/2,la=(ac[3]+ac[4])/2,fs=(sk[0]+sk[1])/2,ls=(sk[3]+sk[4])/2,v;
 if(la<fa-10)v=['r','📉 শেষ দিকে accuracy '+f(fa-la,0)+'% কমে যাচ্ছে — stamina বা সময়ের চাপ। শেষের প্রশ্নগুলোর জন্য সময় আলাদা রাখো।'];
 else if(ls>fs+10)v=['r','⏳ শেষ দিকে skip '+f(ls-fs,0)+'% বেশি — সম্ভবত সময় ফুরিয়ে যাচ্ছে। শুরুতে কঠিন প্রশ্নে আটকে থেকো না।'];
 else if(fa<la-10)v=['g','🚀 শুরুতে accuracy কম, পরে ভাল — warm-up দরকার। প্রথম ১০টি সহজ প্রশ্ন দিয়ে শুরু করো।'];
 else v=['g','✅ পুরো exam জুড়ে accuracy মোটামুটি স্থির।'];
 var last=String(L[L.length-1].ql),n=last.length,cols=25,cs=320/cols,rows=Math.ceil(n/cols),sv2='<svg viewBox="0 0 320 '+(rows*cs+2)+'">';
 for(var i=0;i<n;i++){var ch=last.charAt(i),c=ch==='1'?'#16a34a':ch==='0'?'#dc2626':ch==='s'?'#d97706':'var(--line)';sv2+='<rect data-tip="Q'+(i+1)+'" x="'+((i%cols)*cs+1)+'" y="'+(Math.floor(i/cols)*cs+1)+'" width="'+(cs-2)+'" height="'+(cs-2)+'" rx="3" fill="'+c+'"/>'}sv2+='</svg>';
 return H+'<div class="card">'+svg+'<small style="color:var(--mut);display:block;margin-top:6px">'+L.length+'টি exam-এর question log থেকে · গড় সর্বোচ্চ ধারাবাহিক ভুল: '+f(mean(ws),1)+'টি</small></div><div class="ins '+v[0]+'">'+v[1]+'</div><div class="card" style="margin-top:12px"><small style="color:var(--mut)">সর্বশেষ exam: '+esc(L[L.length-1].n)+'</small>'+sv2+'</div>'}

/* ---- target planner ---- */
function anPlan(x){var E=srt(all()),H='<h2>🎯 Target planner</h2>';if(E.length<3)return H+hint('Planner-এর জন্য অন্তত ৩টি exam দরকার।');
 var now=new Date(),d=days(now,new Date((CFG.exd||'2027-04-12')+'T00:00')),tg=+CFG.pgt||75,L=E.slice(-5),cur=mean(L.map(function(e){return e.pct})),R=E.slice(-15),t0=new Date(R[0].d+'T00:00').getTime(),ry=R.map(function(e){return e.pct}),rx=R.map(function(e){return(new Date(e.d+'T00:00').getTime()-t0)/864e5}),sl=0;
 var n=R.length,mx=mean(rx),my=mean(ry),sxx=0,sxy=0;for(var i=0;i<n;i++){sxx+=(rx[i]-mx)*(rx[i]-mx);sxy+=(rx[i]-mx)*(ry[i]-my)}sl=sxx?sxy/sxx:0;
 var form='';
 if(AN.pe)form='<div class="card" style="margin-top:12px"><div class="two"><div><label>Exam তারিখ</label><input id="pl_d" type="date" value="'+esc(CFG.exd||'')+'"></div><div><label>Target score %</label><input id="pl_t" type="number" inputmode="decimal" value="'+tg+'"></div></div><label>Exam-এর নাম</label><input id="pl_n" value="'+esc(CFG.exl||'')+'" placeholder="যেমন: ৫২তম BCS Preli"><button class="btn" id="plsv">Save</button></div>';
 var top='<div class="card"><div class="row" style="border:0;padding:0"><div class="t"><div>'+esc(CFG.exl||'Exam')+' · target '+tg+'%</div><small>'+(d>0?d+' দিন ('+f(d/7,1)+' সপ্তাহ) বাকি':'তারিখ পার হয়ে গেছে')+' · বর্তমান লেভেল '+f(cur,0)+'%</small></div><button class="del" style="color:var(--blue);font-size:13px;font-weight:700" id="pled">✎ Edit</button></div></div>'+form;
 if(d<=0){return H+top+'<div class="ins r">⚠ Exam তারিখ পার হয়ে গেছে — ✎ Edit থেকে নতুন তারিখ দাও।</div>'}
 var wk=d/7,gain=tg-cur,need=gain/wk,proj=cl(cur+cl(sl*d,-30,30),0,100),msg,cls;
 if(gain<=0){msg='✅ বর্তমান লেভেল ('+f(cur,0)+'%) target-এর উপরে — ধরে রাখাই কাজ।';cls='g'}
 else if(proj>=tg){msg='📈 বর্তমান গতিতে exam-এর দিন আনুমানিক '+f(proj,0)+'% — target ছুঁতে পারবে। গতি ধরে রাখো।';cls='g'}
 else if(need<=1.5){msg='🟡 প্রতি সপ্তাহে +'+f(need,1)+'% উন্নতি দরকার — সম্ভব, কিন্তু নিয়মিত থাকতে হবে। বর্তমান গতিতে '+f(proj,0)+'%।';cls='g'}
 else if(need<=3){msg='🟠 প্রতি সপ্তাহে +'+f(need,1)+'% দরকার — কঠিন। অনুমান '+f(proj,0)+'%। প্রতিদিন exam ও ভুল-সংশোধন বাড়াও।';cls='r'}
 else{msg='🔴 প্রতি সপ্তাহে +'+f(need,1)+'% দরকার — বাস্তবসম্মত নয়। অনুমান '+f(proj,0)+'%। target কমাও অথবা পড়ার সময় বাড়াও।';cls='r'}
 var all_=M(E),att=Math.max(0.3,all_.att/100),p=pen(E),a=(tg/100/att+p)/(1+p)*100,ms='';
 for(var k=1;k<=Math.min(4,Math.ceil(wk));k++){var dt=iso(new Date(now.getTime()+k*7*864e5)),lv_=cur+gain*Math.min(1,k/wk);ms+='<div class="row" style="padding:7px 0"><div class="t"><div>সপ্তাহ '+k+' · '+dt.slice(5)+'</div></div><div class="pct">'+f(lv_,0)+'%</div></div>'}
 x.planTxt='Target planner: '+(CFG.exl||'Exam')+' '+d+' দিন বাকি, target '+tg+'%, বর্তমান '+f(cur,0)+'%, অনুমান '+f(proj,0)+'%';
 return H+top+'<div class="ins '+cls+'">'+msg+'</div><div class="grid" style="margin-top:12px">'+kpi('#2563eb','NEEDED / WEEK',(need>0?'+':'')+f(need,1)+'%','লেভেল বাড়ানো')+kpi('#7c3aed','PROJECTED',f(proj,0)+'%','exam-এর দিন')+kpi(a<=100?'#16a34a':'#dc2626','ACCURACY NEEDED',a<=100?f(a,0)+'%':'১০০%+','attempt '+f(att*100,0)+'% ধরলে')+kpi('#d97706','EXAM PACE',f(CFG.goal||5,0)+'/সপ্তাহ','বর্তমান লক্ষ্য')+'</div>'+(ms?'<div class="card" style="margin-top:12px"><small style="color:var(--mut)">সাপ্তাহিক checkpoint (লেভেল)</small>'+ms+'</div>':'')}

/* ---- smart revision plan ---- */
function anRev(x){var H='<h2>🗓 Smart weekly revision plan</h2>',R=x.R||[];if(!R.length)return '';
 var min=+CFG.rvm||120,now=new Date(),dueN=0;try{dueN=due().length}catch(e){}
 var E=all(),T=E.filter(function(e){return e.tm>0}),mt=T.length?Math.round(mean(T.map(function(e){return e.tm}))):60,tp=x.T||[];
 var top=R.slice(0,3),tw=top.reduce(function(s,r){return s+Math.max(r.sc,1)},0),al=top.map(function(r){return Math.max(1,Math.round(5*Math.max(r.sc,1)/tw))}),tot=al.reduce(function(a,b){return a+b},0);
 while(tot>5){var im=al.indexOf(Math.max.apply(null,al));al[im]--;tot--}while(tot<5){al[0]++;tot++}
 var seq=[],rem=al.slice();while(seq.length<5){for(var i=0;i<top.length&&seq.length<5;i++){if(rem[i]>0){seq.push(i);rem[i]--}}}
 var P=[],ti=0;
 for(var d=0;d<7;d++){var dt=iso(new Date(now.getTime()+d*864e5)),tasks=[];
  if(d<5){var s=top[seq[d]],tpc=tp.length?tp[ti++%tp.length]:null;
   tasks.push(['a','📘 '+s.s+' — concept + practice',Math.round(min*0.5)]);
   tasks.push(['b',tpc?'🎯 Drill: '+tpc.s+' › '+tpc.n+' ('+f(tpc.a,0)+'%)':'📝 '+s.s+' — আগের ভুলগুলো আবার করো',Math.round(min*0.3)]);
   tasks.push(['c',dueN?'🔁 Mistake notebook revision ('+dueN+'টি due)':'🧠 Vocabulary / GK দ্রুত revision',Math.round(min*0.2)])}
  else if(d===5){tasks.push(['a','⏱ Full mock test (~'+mt+' মিনিট)',mt]);tasks.push(['b','📊 Result analysis দেখো ও ভুল নোট করো',Math.max(20,Math.round(min*0.4))])}
  else{tasks.push(['a','📈 Weekly review — Analysis tab, KPI scorecard',30]);tasks.push(['b','🔁 সপ্তাহের সব ভুল একবার revision',Math.round(min*0.5)]);tasks.push(['c','😴 হালকা পড়া ও বিশ্রাম',Math.round(min*0.3)])}
  P.push({d:dt,t:tasks})}
 var D=CFG.rvp||{},done=0,all_=0;P.forEach(function(p){p.t.forEach(function(t){all_++;if(D[p.d+'|'+t[0]])done++})});
 x.revTxt=P.map(function(p){return p.d+'\n'+p.t.map(function(t){return ' - '+t[1]+' ('+t[2]+' মি)'}).join('\n')}).join('\n');
 var ed=AN.re?'<div class="card" style="margin-top:12px"><label>প্রতিদিন পড়ার সময় (মিনিট)</label><input id="rv_m" type="number" inputmode="numeric" value="'+min+'"><button class="btn" id="rvsv">Save</button></div>':'';
 var h=H+'<div class="card"><div class="row" style="border:0;padding:0 0 6px"><div class="t"><div>'+done+' / '+all_+' কাজ সম্পন্ন</div><small>দৈনিক '+min+' মিনিট · priority + weak topic + due revision থেকে তৈরি</small><div class="bar"><i style="width:'+(all_?done/all_*100:0)+'%;background:var(--green)"></i></div></div><button class="del" style="color:var(--blue);font-size:13px;font-weight:700" id="rved">✎ সময়</button></div></div>'+ed;
 h+=P.map(function(p,i){return'<div class="card" style="margin-top:10px"><div style="font-size:12px;font-weight:700;color:var(--mut)">'+(i===0?'আজ':'+'+i+' দিন')+' · '+p.d.slice(5)+'</div>'+p.t.map(function(t){var k=p.d+'|'+t[0];return'<div class="rvt'+(D[k]?' on':'')+'" data-pk="'+k+'"><i>'+(D[k]?'✓':'')+'</i><span style="flex:1;font-size:13px">'+esc(t[1])+'</span><small style="color:var(--mut);flex:none">'+t[2]+'m</small></div>'}).join('')+'</div>'}).join('');
 return h+'<button class="btn" id="rvcp" style="margin-top:12px">📋 Plan copy করো</button>'}

/* ---- add-form: topic + question grid ---- */
var _add4=add;add=function(){var h=_add4(),r=editIdx>=0?X[editIdx]:[];
 var blk='<label>Topic-wise result (ঐচ্ছিক) — প্রতি লাইনে: টপিক: সঠিক/মোট</label><textarea id="tpx" rows="3" placeholder="সন্ধি: 3/5&#10;কারক: 2/4">'+esc(r[16]||'')+'</textarea><label>Question log (ঐচ্ছিক)</label><input type="hidden" id="qlv" value="'+esc(r[17]||'')+'"><button class="btn" type="button" id="qlb" style="margin-top:0;background:linear-gradient(135deg,#0d9488,#2dd4bf)">🔢 Question grid খোলো</button><div id="qlg"></div>';
 return h.replace('<div class="pv" id="pv">',blk+'<div class="pv" id="pv">')};
function qlDraw(){var hid=document.getElementById('qlv'),g=document.getElementById('qlg');if(!hid||!g)return;var n=Math.min(200,Math.floor(val('t'))||0);if(n<1){g.innerHTML='<small style="color:var(--mut)">আগে Total marks দাও</small>';return}
 var s=hid.value;while(s.length<n)s+='-';s=s.slice(0,n);hid.value=s;var c=0,w=0,k=0,h='';
 for(var i=0;i<n;i++){var ch=s.charAt(i);if(ch==='1')c++;else if(ch==='0')w++;else if(ch==='s')k++;h+='<button type="button" class="qc'+(ch==='1'?' a':ch==='0'?' b':ch==='s'?' c':'')+'" data-q="'+i+'">'+(i+1)+'</button>'}
 g.innerHTML='<div class="pv" style="text-align:left;margin:8px 0">✓ '+c+' · ✗ '+w+' · skip '+k+' · বাকি '+(n-c-w-k)+'<br><small>ট্যাপ: ধূসর → সঠিক → ভুল → skip</small></div>'+h+'<button class="btn" type="button" id="qla" style="margin-top:10px">⬆ Correct/Wrong ঘরে বসাও</button>'}
function qlBind(){var b=document.getElementById('qlb');if(!b)return;if((document.getElementById('qlv').value||'').length)qlDraw();
 b.onclick=function(){qlDraw()};
 document.getElementById('qlg').onclick=function(ev){var q=ev.target.closest('button');if(!q)return;var hid=document.getElementById('qlv');if(q.id==='qla'){var s=hid.value,c=0,w=0;for(var i=0;i<s.length;i++){if(s[i]==='1')c++;else if(s[i]==='0')w++}document.getElementById('c').value=c;document.getElementById('w').value=w;pv();return}
  if(q.dataset.q===undefined)return;var i2=+q.dataset.q,s2=hid.value.split(''),nx={'-':'1','1':'0','0':'s','s':'-'};s2[i2]=nx[s2[i2]]||'1';hid.value=s2.join('');qlDraw()}}
var _sv2=save;save=function(){var ei=editIdx,old=ei>=0?X[ei]:null,tpe=document.getElementById('tpx'),qle=document.getElementById('qlv'),tpv=tpe?tpe.value.trim():'',qlv=qle?qle.value:'',n=X.length;_sv2();
 if(tab==='add')return;var rec=ei>=0?X[ei]:(X.length>n?X[X.length-1]:null);if(rec){if(old&&old[15]!==undefined&&rec[15]===undefined)rec[15]=old[15];rec[16]=tpv;rec[17]=/[01s]/.test(qlv)?qlv:'';persist()}};

/* ---- cloud sync (GitHub Gist) ---- */
function gG(k){try{return localStorage.getItem(k)||''}catch(e){return ''}}
function gS(k,v){try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}
function gApi(m,p,b){return fetch('https://api.github.com'+p,{method:m,headers:{'Authorization':'Bearer '+gG('ep_gtok'),'Accept':'application/vnd.github+json','Content-Type':'application/json'},body:b?JSON.stringify(b):undefined}).then(function(r){if(!r.ok)return r.text().then(function(t){var e=new Error(r.status+'');e.st=r.status;e.m=t.slice(0,100);throw e});return r.json()})}
function gPay(){var d={};try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k.indexOf('ep_g')===0||k.indexOf('gd_')===0)continue;d[k]=k==='cfg'?cfgOut(localStorage.getItem(k)):localStorage.getItem(k)}}catch(e){}return JSON.stringify({app:'exampulse',v:1,t:new Date().toISOString(),data:d})}
function gSync(silent){if(!gG('ep_gtok'))return Promise.resolve();var body={description:'ExamPulse backup',public:false,files:{'exampulse-backup.json':{content:gPay()}}},id=gG('ep_gid');
 var mk=function(){return gApi('POST','/gists',body).then(function(r){gS('ep_gid',r.id);return r})};
 return(id?gApi('PATCH','/gists/'+id,{files:body.files}).catch(function(e){if(e.st===404)return mk();throw e}):mk()).then(function(){gS('ep_glast',new Date().toISOString());CFG.lb=Date.now();CFG.lbk=iso(new Date());try{localStorage.setItem('cfg',JSON.stringify(CFG))}catch(e){}if(!silent)cele('☁','Cloud sync হয়েছে');if(tab==='pf')render()}).catch(function(e){gS('ep_gerr',(e.st||'')+' '+(e.m||e.message||'')) ;if(!silent)cele('⚠','Sync হয়নি: '+(e.st===401?'token ঠিক নেই':e.st===403||e.st===404?'permission নেই':'network সমস্যা'))})}
function gRestore(){var id=gG('ep_gid');if(!id)return cele('⚠','Gist ID নেই');gApi('GET','/gists/'+id).then(function(r){var fl=r.files['exampulse-backup.json'];if(!fl)throw new Error('file নেই');return fl.truncated?fetch(fl.raw_url).then(function(x){return x.text()}):fl.content}).then(function(t){var j=JSON.parse(t);if(j.app!=='exampulse'||!j.data)throw new Error('ভুল backup');cfm('Cloud backup ('+(j.t||'').slice(0,16).replace('T',' ')+') থেকে restore করলে এই device-এর বর্তমান data বদলে যাবে। চালাবে?',function(){Object.keys(j.data).forEach(function(k){if(k.indexOf('ep_g')!==0&&k.indexOf('gd_')!==0)gS(k,k==='cfg'?cfgIn(j.data[k]):j.data[k])});location.reload()},'Restore')}).catch(function(e){cele('⚠','Restore হয়নি')})}
var gT=0;function gAuto(){if(!gG('ep_gtok')||gG('ep_gauto')!=='1')return;clearTimeout(gT);gT=setTimeout(function(){gSync(true)},5000)}
var _per=persist;persist=function(){_per();gAuto();gdSched()};var _scf=saveCfg;saveCfg=function(){_scf();gAuto()};
function syncui(){var t=gG('ep_gtok'),h='<h2>☁ Cloud sync (GitHub Gist)</h2><div class="card">';
 if(!t)return h+'<small style="color:var(--mut);line-height:1.6">তোমার সব result ও settings একটি <b>secret GitHub Gist</b>-এ backup হবে (লিংক জানলে যে কেউ দেখতে পারে, তাই লিংক শেয়ার করবে না)। ফোন হারালেও data ফেরত পাবে, নতুন ফোনেও restore করা যাবে।<br><br>১) github.com → Settings → Developer settings → Fine-grained token → শুধু <b>Gists (read & write)</b> permission দাও।<br>২) নিচে Connect চেপে token paste করো।<br><span style="color:#d97706">⚠ Token এই device-এর browser-এই থাকে — শুধু Gist permission-এর token দিও।</span></small><button class="btn" id="gsc">🔗 Connect</button></div>';
 var l=gG('ep_glast'),er=gG('ep_gerr');
 return h+'<div class="row" style="border:0;padding:0"><div class="t"><div>✅ Connected</div><small>শেষ sync: '+(l?l.slice(0,16).replace('T',' '):'এখনো হয়নি')+'<br>Gist ID: '+esc(gG('ep_gid')||'—')+'</small>'+(er?'<small style="display:block;color:#dc2626">শেষ error: '+esc(er)+'</small>':'')+'</div></div><button class="btn" id="gss">☁ এখনই Sync</button><button class="btn" id="gsr" style="background:linear-gradient(135deg,#7c3aed,#a78bfa)">♻ Cloud থেকে Restore</button><label style="margin-top:14px">Auto sync (প্রতিবার save-এর পর)</label><select id="gsa"><option value="0">বন্ধ</option><option value="1">চালু</option></select><button class="btn" id="gsd" style="background:#dc2626">Disconnect</button><small style="display:block;color:var(--mut);margin-top:8px">ছবি/voice (IndexedDB) এই backup-এ থাকে না — সেগুলোর জন্য Extras-এর Full backup ব্যবহার করো।</small></div>'}
function syncBind(){var c=document.getElementById('gsc'),s=document.getElementById('gss'),r=document.getElementById('gsr'),d=document.getElementById('gsd'),a=document.getElementById('gsa');
 if(c)c.onclick=function(){ask('GitHub token paste করো (শুধু Gists permission):','',function(t){if(!t)return;gS('ep_gtok',t.trim());ask('আগে থেকে Gist ID আছে? (নতুন ফোন হলে paste করো; না থাকলে খালি রাখো)','',function(id){if(id&&id.trim())gS('ep_gid',id.trim());gS('ep_gerr',null);render();gSync(false)})},{type:'password'})};
 if(s)s.onclick=function(){gSync(false)};if(r)r.onclick=gRestore;
 if(d)d.onclick=function(){cfm('Disconnect করবে? (Cloud-এর backup মুছবে না)',function(){['ep_gtok','ep_gid','ep_glast','ep_gerr','ep_gauto'].forEach(function(k){gS(k,null)});render()},'Disconnect')};
 if(a){a.value=gG('ep_gauto')==='1'?'1':'0';a.onchange=function(){gS('ep_gauto',a.value);if(a.value==='1')gSync(true)}}}
profileStep('cloud-sync',function(inner){return inner()+syncui()});
var _rend4=render;render=function(){_rend4();if(tab==='add')qlBind();if(tab==='pf')syncBind()};

var LAST='',REV='';
window.anui=function(E){
 if(!E.length)return empty('Analysis ফাঁকা');
 var S=split(),C=S.cur,h='<div class="an"><div class="pronly"><h2 style="margin:0">BCS Pulse Analysis — '+esc(PROFILE.name)+'</h2><small>'+iso(new Date())+' · '+(AN.p==='all'?'সব সময়':'শেষ '+AN.p+' দিন')+(AN.s?' · '+esc(AN.s):'')+'</small></div>'+anFilter();
 if(!C.length){return h+hint('এই সময়/বিষয়ে কোনো exam নেই। filter বদলাও।')+'</div>'}
 var m=M(C),p=S.prev.length?M(S.prev):null,x={p:pen(C)};
 var tr_=anTrend(C,x),loss=anLoss(C,m,x),st=anStrat(C,x),pr=anPrio(x);
 h+=anBackup()+anKpi(m,p)+anTake(m,x)+tr_+loss+st+pr+anTopic(C,x)+anTable(C)+anPlan(x)+anRev(x)+anQL(C)+anMargin(C)+anTime(C)+anRank(C)+anWeek(C)+anOut(C);
 LAST=anText(m,x);REV=x.revTxt||'';
 h+='<div class="no-print"><button class="btn" id="ancp">📋 Analysis report copy করো</button><div class="two"><button class="btn" id="ansh" style="background:linear-gradient(135deg,#0d9488,#2dd4bf)">📤 Share</button><button class="btn" id="anpr" style="background:linear-gradient(135deg,#7c3aed,#a78bfa)">📄 PDF / Print</button></div></div></div>';
 return h};
window.anbind=function(){var p=document.getElementById('anp'),s=document.getElementById('ans'),c=document.getElementById('ancp');
 if(p){p.value=AN.p;p.onchange=function(){AN.p=p.value;render()}}
 if(s){s.value=AN.s;if(s.value!==AN.s){AN.s='';s.value=''}s.onchange=function(){AN.s=s.value;render()}}
 if(c)c.onclick=function(){copyTxt(LAST)};
 var ke=document.getElementById('kped');if(ke)ke.onclick=function(){AN.ke=!AN.ke;render()};
 var sv=document.getElementById('kpsv');if(sv)sv.onclick=function(){var o={};['avg','pass','acc','att','neg'].forEach(function(n){var v=parseFloat(document.getElementById('k_'+n).value);if(!isNaN(v)&&v>=0&&v<=100)o[n]=v});CFG.kpi=o;saveCfg();AN.ke=false;cele('🏁','KPI target saved');render()};
 Array.prototype.forEach.call(document.querySelectorAll('th[data-k]'),function(th){th.onclick=function(){var k=th.getAttribute('data-k');if(AN.so===k)AN.sd=-(AN.sd===undefined?-1:AN.sd);else{AN.so=k;AN.sd=k==='s'?1:-1}render()}})};
var _ab=window.anbind;window.anbind=function(){_ab();var g=function(i){return document.getElementById(i)};
 if(g('pled'))g('pled').onclick=function(){AN.pe=!AN.pe;render()};
 if(g('plsv'))g('plsv').onclick=function(){var d=g('pl_d').value,t=parseFloat(g('pl_t').value);if(d)CFG.exd=d;if(t>0&&t<=100)CFG.pgt=t;CFG.exl=g('pl_n').value.trim();saveCfg();AN.pe=false;cele('🎯','Target saved');render()};
 if(g('rved'))g('rved').onclick=function(){AN.re=!AN.re;render()};
 if(g('rvsv'))g('rvsv').onclick=function(){var m=parseInt(g('rv_m').value);if(m>=15&&m<=720)CFG.rvm=m;saveCfg();AN.re=false;render()};
 Array.prototype.forEach.call(document.querySelectorAll('.rvt'),function(el){el.onclick=function(){var k=el.getAttribute('data-pk'),D=CFG.rvp=CFG.rvp||{};if(D[k])delete D[k];else D[k]=1;var cut=iso(new Date(Date.now()-21*864e5));Object.keys(D).forEach(function(q){if(q.slice(0,10)<cut)delete D[q]});saveCfg();var y=window.pageYOffset;render();window.scrollTo(0,y)}});
 if(g('rvcp'))g('rvcp').onclick=function(){copyTxt(REV)};
 if(g('ansh'))g('ansh').onclick=function(){if(navigator.share)navigator.share({title:'BCS Pulse Analysis',text:LAST}).catch(function(){});else copyTxt(LAST)};
 if(g('anpr'))g('anpr').onclick=function(){document.body.classList.add('eh-page');window.print()}};
})();
