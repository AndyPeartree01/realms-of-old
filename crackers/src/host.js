import {connect,rid} from './net.js';import {av,avName,AVN,pic,esc,potato} from './art.js';import {GAMES,MIN,t,lang,both,bi,one,show,pool,setLang,langBar} from './lang.js';import {TUNES,SNAP2} from './content4.js';import {sfx,unlock,tune} from './sound.js';import {NEAR,SPY} from './content2.js';import {HOT} from './content3.js';import qrcode from 'qrcode-generator';
const BG={menu:'#d81e4f',fibs:'#d8457f',snap:'#1c63c9',who:'#6a34b8',doodle:'#0d8a7f',near:'#b8480e',spy:'#3a2a5c',hot:'#a3231c',tune:'#7a1f6b',dash:'#3f8a2a'};
const $=s=>document.querySelector(s),now=()=>Date.now(),wait=ms=>new Promise(r=>setTimeout(r,ms));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
export async function host(code,root){
 const sid=rid(),old=load('ck_host',{});let n=0,net,links=0,cur=null,qid=0,ans={},rej={},game='menu',running=false,lastTick=0;
 let P=old.code===code?old.players.map(p=>({...p,seen:0})):[],ask=null,phase='menu',end=0,secs=0,step=0;
 const online=()=>P.filter(p=>now()-p.seen<16000),vip=()=>(online()[0]||{}).id;
 document.body.classList.toggle('both',lang()==='both');root.innerHTML=show(`<div id="tv"><header><h1 id="gt"></h1><span id="cnt"></span><div id="clock"></div></header><main id="sc"></main><footer id="strip"></footer></div><div id="turn"><b>${t('turn')}</b><p>${t('turn2')}</p></div>`);
 const fit=()=>{const k=Math.min(innerWidth/1600,innerHeight/900);$('#tv').style.transform=`translate(${(innerWidth-1600*k)/2}px,${(innerHeight-900*k)/2}px) scale(${k})`};addEventListener('resize',fit);fit();
 const link=()=>location.origin+location.pathname+'#'+code+({pt:'-pt',both:'-2'}[lang()]||'');
 const strip=()=>{const v=vip();$('#cnt').innerHTML=show(t('conn')(online().length));$('#strip').innerHTML=show(P.map(p=>`<div class="pl ${now()-p.seen<16000?'':'off'} ${ask&&ask.who.includes(p.id)&&p.id in ans?'done':''}">${av(p.av,74)}<div><b>${esc(p.name)}${p.id===v?'<i>'+t('captain')+'</i>':''}</b><span>${p.score}</span></div></div>`).join(''))};
 const title=x=>{$('#gt').innerHTML=show(x);document.body.style.background=BG[game]||BG.menu};
 const scene=h=>{const e=$('#sc');e.style.zoom=1;e.innerHTML=show(h); // shrink to fit when there are many answers
  for(let z=1;z>.45;z-=.06){e.style.zoom=z;const c=e.children;if(!c.length)break;if(c[c.length-1].getBoundingClientRect().bottom-c[0].getBoundingClientRect().top<=632*$('#tv').getBoundingClientRect().height/900)break}};
 const push=()=>{if(!net)return;net.send({k:'s',sid,n:++n,phase,step,game,lang:lang(),on:online().length,vip:vip(),left:phase==='ask'&&!(ask&&ask.type==='hot')?Math.max(0,end-now()):0,rej,done:ask?Object.keys(ans):[],ask,players:P.map(p=>({id:p.id,name:p.name,av:p.av,score:p.score}))})};
 const keep=()=>save('ck_host',{code,players:P.map(({id,name,av,score})=>({id,name,av,score}))});
 const settle=()=>{const c=cur;cur=null;$('#clock').textContent='';c&&c.res()};
 const hold=()=>new Promise((res,no)=>{cur={res,no}});
 async function doAsk(o,s){const who=online().map(p=>p.id).filter(i=>i!==o.skip&&(!o.only||o.only.includes(i)));ask={id:sid.slice(0,4)+(++qid),who,...o};ans={};rej={};phase='ask';step++;secs=s;end=now()+s*1000;sfx.ask();strip();push();await hold();const a=ans;phase='look';step++;ask=null;strip();push();return a}
 async function look(h,s){if(h!=null)scene(h);phase='look';step++;ask=null;end=now()+s*1000;strip();push();await hold()}
 setInterval(()=>{
  if(!cur)return;const l=end-now();
  if(phase==='ask'&&ask.type==='hot'){$('#clock').textContent='';const h=P.find(p=>p.id===ask.holder);if(l<=0)settle();else if(!h||now()-h.seen>9000)toss()}
  else if(phase==='ask'){const c=Math.ceil(l/1000);$('#clock').textContent=Math.max(0,c);$('#clock').className=c<=5?'hot':'';if(c<=5&&c>0&&c!==lastTick){lastTick=c;sfx.tick()}
   const need=ask.who.filter(id=>online().some(p=>p.id===id));if(l<=0||(ask.type!=='tap'&&need.length&&need.every(id=>id in ans)))settle()}
  else if(l<=0)settle()},200);
 setInterval(()=>{push();strip()},2500);
 const add=(id,s)=>{const p=P.find(x=>x.id===id);if(p){p.score+=s;p.gain=(p.gain||0)+s}};
 const nm=id=>esc((P.find(p=>p.id===id)||{name:'?'}).name),face=(id,s)=>av((P.find(p=>p.id===id)||{av:0}).av,s);
 const chips=(ids,s)=>ids.map(i=>`<span class="chip">${face(i,s||48)}${nm(i)}</span>`).join('');
 const draw=(k,pool,c)=>{let used=load('ck_used_'+k,[]);let left=pool.map((_,i)=>i).filter(i=>!used.includes(i));if(left.length<c){used=[];left=pool.map((_,i)=>i)}const got=shuf(left).slice(0,c);save('ck_used_'+k,used.concat(got));return got.map(i=>pool[i])};
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/^\s*(a|an|the|my|some|their|your|o|os|as|um|uma|uns|umas|meu|minha|no|na|num|numa|de|do|da)\s+/,'').replace(/\s+/g,' ').trim().replace(/(\w{3,}?)(es|s)$/,'$1');
 const lev=(a,b)=>{let r=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let p=i-1;r[0]=i;for(let j=1;j<=b.length;j++){const o=r[j];r[j]=Math.min(r[j]+1,r[j-1]+1,p+(a[i-1]!==b[j-1]));p=o}}return r[b.length]};
 const same=(x,y)=>{const a=norm(x),b=norm(y);if(!a||!b)return x.trim().toLowerCase()===y.trim().toLowerCase();return a===b||a.replace(/ /g,'')===b.replace(/ /g,'')||(Math.min(a.length,b.length)>=5&&lev(a,b)<=1)};
 const same2=(v,s)=>same(v,one(s,'en'))||same(v,one(s,'pt'));
 const intro=async g=>{game=g;title(t(g));P.forEach(p=>p.gain=0);await look(`<div class="intro"><div class="big">${t(g)}</div><p>${t('h_'+g)}</p><div class="row">${shuf(online()).slice(0,6).map(p=>av(p.av,150)).join('')}</div></div>`,7)};
 async function fibs(c){
  await intro('fibs');
  for(const [q,truth,decoys] of draw('fibs',pool('FIBS'),c)){
   const Q=`<h2 class="q">${esc(q).replace(/___/g,'<u style="width:200px"></u>')}</h2>`;
   scene(Q+'<p class="sub">'+t('typeFake')+'</p>');
   const a=await doAsk({type:'text',q,hint:t('yourFake'),truth},75);
   const two=lang()==='both',L1=Math.random()<.5?'en':'pt',L2=L1==='en'?'pt':'en',op=[{t:one(truth,L1),full:truth,by:[],truth:1}];if(two)op.push({t:one(decoys[0],L2),full:decoys[0],by:[],house:1});
   for(const id in a){const o=op.find(o=>!o.truth&&same(o.t,a[id]));o?o.by.push(id):op.push({t:a[id].toLowerCase(),by:[id]})}
   for(const d of shuf(decoys))if(op.length<4&&!op.some(o=>same(o.t,d)||o.full===d))op.push({t:two?one(d,Math.random()<.5?L1:L2):d,full:d,by:[],house:1});
   const O=shuf(op);O.forEach((o,i)=>o.v=[]);
   const list=(shown)=>`<div class="opts n${O.length>(lang()==='both'?4:6)?'m':''}">${O.map((o,i)=>`<div class="opt ${shown.includes(i)?(o.truth?'truth':'fib'):''}"><b>${esc(shown.includes(i)&&o.full||o.t)}</b>${shown.includes(i)?`<div>${o.v.length?chips(o.v,40):''}</div><small>${o.truth?t('truth'):o.house?t('byTV'):t('by')+o.by.map(nm).join(', ')}</small>`:''}</div>`).join('')}</div>`;
   scene(Q+list([]));
   const v=await doAsk({type:'pick',q:t('which'),opts:O.map((o,i)=>({v:i,t:o.t,no:o.by}))},45);
   for(const id in v)O[v[id]].v.push(id);
   const sh=[];
   for(const i of O.map((_,i)=>i).filter(i=>!O[i].truth).sort((x,y)=>O[x].v.length-O[y].v.length)){if(!O[i].v.length){sh.push(i);continue}sh.push(i);O[i].by.forEach(b=>add(b,250*O[i].v.length));sfx.boo();await look(Q+list(sh),3)}
   const T=O.findIndex(o=>o.truth);sh.push(T);O[T].v.forEach(i=>add(i,500));sfx.yes();await look(Q+list(sh),9);
  }}
 async function snap(c){
  await intro('snap');
  if(lang()==='both'){for(const [Qx,opt] of draw('snap2',SNAP2,c)){
   const q=bi(Qx[0],Qx[1]),O=shuf(opt.map(o=>bi(o[0],o[1]))),H=`<h2 class="q">${esc(q)}</h2>`,cards=v=>{const m=v?Math.max(...O.map((_,i)=>Object.keys(v).filter(k=>v[k]===i).length)):0;return`<div class="opts m">${O.map((o,i)=>{const w=v?Object.keys(v).filter(k=>v[k]===i):[];return`<div class="opt ${v&&m>1&&w.length===m?'truth':''}"><b>${esc(o)}</b><div>${chips(w,40)}</div></div>`}).join('')}</div>`};
   scene(H+cards()+`<p class="sub">${t('pickBrain')}</p>`);
   const v=await doAsk({type:'pick',q,opts:O.map((x,i)=>({v:i,t:x}))},40),n=O.map((_,i)=>Object.keys(v).filter(k=>v[k]===i)),top=Math.max(...n.map(x=>x.length));
   if(top>1)n.filter(x=>x.length===top).forEach(x=>x.forEach(i=>add(i,500)));top>1?sfx.yes():sfx.boo();
   await look(H+cards(v)+`<p class="sub">${top>1?t('great'):t('nomatch')}</p>`,9)}return}
  for(const q of draw('snap',pool('SNAP'),c)){
   scene(`<h2 class="q">${esc(q)}</h2><p class="sub">${t('most')}</p>`);
   const a=await doAsk({type:'text',q,hint:t('your')},45),G=[];
   for(const id in a){const g=G.find(g=>same(g.t,a[id]));g?g.by.push(id):G.push({t:a[id],by:[id]})}
   G.sort((x,y)=>y.by.length-x.by.length);const top=G.length?G[0].by.length:0;
   if(top>1)G.filter(g=>g.by.length===top).forEach(g=>{g.win=1;g.by.forEach(i=>add(i,500))});top>1?sfx.yes():sfx.boo();
   await look(`<h2 class="q">${esc(q)}</h2><p class="sub">${top>1?t('great'):t('nomatch')}</p><div class="opts m">${G.map(g=>`<div class="opt ${g.win?'truth':''}"><b>${esc(g.t)}</b><div>${chips(g.by,40)}</div></div>`).join('')}</div>`,10);
  }}
 async function who(c){
  await intro('who');
  for(const w of draw('who',pool('WHO'),c)){
   const q=t('whoq')(w);
   scene(`<h2 class="q">${esc(q)}</h2><div class="row">${online().map(p=>av(p.av,120)).join('')}</div>`);
   const a=await doAsk({type:'pick',q,opts:P.map(p=>({v:p.id,t:p.name,av:p.av}))},35),T={};
   for(const id in a)(T[a[id]]=T[a[id]]||[]).push(id);
   const R=Object.keys(T).sort((x,y)=>T[y].length-T[x].length),top=R.length?T[R[0]].length:0;
   const W=R.filter(i=>T[i].length===top);W.forEach(i=>{add(i,200);T[i].forEach(v=>add(v,300))});sfx.yes();
   await look(`<h2 class="q">${esc(q)}</h2><div class="row votes">${R.map(i=>`<div class="${W.includes(i)?'win':''}">${face(i,W.includes(i)?210:120)}<b>${nm(i)}</b><span>${t('vote')(T[i].length)}</span></div>`).join('')||'<p class="sub">'+t('novote')+'</p>'}</div>`,9);
  }}
 async function doodle(){
  await intro('doodle');const DOODLES=pool('DOODLES'),on=online(),pr=draw('doodle',DOODLES,on.length),per={};on.forEach((p,i)=>per[p.id]=pr[i]);
  scene(`<h2 class="q">${t('drawAll')}</h2><p class="sub">${t('drawSub')}</p>`);
  const a=await doAsk({type:'draw',q:t('drawThis'),per},90);
  for(const id of shuf(Object.keys(a))){
   const truth=per[id],O=shuf([truth,...shuf(DOODLES.filter(d=>d!==truth)).slice(0,3)]);
   const S=(r,v)=>`<div class="dd"><div class="paper">${pic(a[id],560)}</div><div><h2>${t('whatdraw')(nm(id))}</h2>${O.map((o,i)=>`<div class="opt ${r?(o===truth?'truth':'fib'):''}"><b>${esc(o)}</b>${r?`<div>${chips(Object.keys(v).filter(k=>v[k]===i),36)}</div>`:''}</div>`).join('')}</div></div>`;
   scene(S());const v=await doAsk({type:'pick',q:t('whatdraw')((P.find(p=>p.id===id)||{}).name),opts:O.map((x,i)=>({v:i,t:x})),skip:id},30);
   const ok=Object.keys(v).filter(k=>O[v[k]]===truth);ok.forEach(k=>{add(k,400);add(id,200)});ok.length?sfx.yes():sfx.boo();await look(S(1,v),7);
  }}
 async function near(c){
  await intro('near');
  for(const [en,pt,n] of draw('near',NEAR,c)){
   const q=both(en,pt),Q=`<h2 class="q">${esc(q)}</h2>`;
   scene(Q+`<p class="sub">${t('nearSub')}</p>`);
   const a=await doAsk({type:'num',q},45),R=Object.keys(a).map(id=>({id,d:Math.abs(a[id]-n)})).sort((x,y)=>x.d-y.d),ds=[...new Set(R.map(r=>r.d))];
   sfx.tick();await look(Q+`<div class="count num">...</div>`,2);
   R.forEach(r=>{r.k=ds.indexOf(r.d);r.p=([500,300,100][r.k]||0)+(r.d?0:500);if(r.p)add(r.id,r.p)});sfx.yes();
   await look(Q+`<div class="ans">${t('answer')}<b>${n}</b></div><div class="opts m">${R.map(r=>`<div class="opt ${r.k?'':'truth'}"><b>${a[r.id]}</b><div>${chips([r.id],40)}</div><small>${r.d?t('off')(r.d):t('exact')}${r.p?' +'+r.p:''}</small></div>`).join('')}</div>`,10);
  }}
 async function spy(c){
  await intro('spy');const order=shuf(online().map(p=>p.id));
  for(const top of draw('spy',SPY,c)){
   const on=online().map(p=>p.id);if(on.length<3)return;
   let imp=order.find(i=>on.includes(i));if(!imp)imp=shuf(on)[0];order.splice(order.indexOf(imp),1);
   const words=top.slice(1).map(w=>both(w[0],w[1])),word=shuf(words)[0],per={},H=`<h2 class="q">${t('topic')(esc(both(top[0][0],top[0][1])))}</h2>`;
   on.forEach(i=>per[i]=i===imp?t('isSpy'):t('secret')(word));
   scene(H+`<p class="sub">${t('clue1')}</p>`);
   const a=await doAsk({type:'text',q:t('topic')(both(top[0][0],top[0][1])),hint:t('clueHint'),note:t('clue1'),per,ban:word,spy:imp,rejMsg:t('noWord')},60);
   const L=v=>`<div class="opts m">${on.map(i=>`<div class="opt ${v&&i===imp?'truth':''}"><b>${a[i]?esc(a[i]):'...'}</b><div>${chips([i],44)}</div>${v?`<small>${t('vote')(Object.keys(v).filter(k=>v[k]===i).length)}</small>`:''}</div>`).join('')}</div>`;
   scene(H+L()+`<p class="sub">${t('whoSpy')} ${t('talk')}</p>`);
   const v=await doAsk({type:'pick',q:t('whoSpy'),opts:on.map(i=>{const p=P.find(x=>x.id===i)||{name:'?',av:0};return{v:i,t:p.name+(a[i]?': '+a[i]:''),av:p.av,no:[i]}})},90);
   const cnt=i=>Object.keys(v).filter(k=>v[k]===i).length,mine=cnt(imp),got=mine>0&&on.every(i=>i===imp||cnt(i)<mine);
   Object.keys(v).forEach(k=>{if(v[k]===imp)add(k,400)});const W=`<h2 class="q">${t('was')(nm(imp))}</h2>`;
   if(!got){add(imp,800);sfx.boo();await look(W+L(v)+`<p class="sub">${t('away')} ${esc(t('wordWas')(word))}</p>`,10);continue}
   sfx.yes();scene(W+L(v)+`<p class="sub">${t('caught')}</p>`);
   const O=shuf([word,...shuf(words.filter(w=>w!==word)).slice(0,3)]),g=await doAsk({type:'pick',q:t('guessWord'),only:[imp],opts:O.map((x,i)=>({v:i,t:x}))},25);
   const ok=O[g[imp]]===word;if(ok)add(imp,400);ok?sfx.yes():sfx.boo();
   await look(W+`<div class="row">${face(imp,260)}</div><p class="sub">${ok?t('stole'):t('notStole')} ${esc(t('wordWas')(word))}</p>`,8);
  }}
 const ring={R:[],at:0};
 function toss(){ // hand the potato to the next person who is still connected
  const R=ring.R,i=R.indexOf(ask.holder);for(let k=1;k<=R.length;k++){const id=R[(i+k)%R.length],p=P.find(x=>x.id===id);if(id!==ask.holder&&p&&now()-p.seen<9000){ask.holder=id;break}}
  ask.pass++;ring.at=now();sfx.hop();spud();push()}
 const spot=i=>{const a=i/ring.R.length*2*Math.PI-Math.PI/2;return[750+Math.cos(a)*620,300+Math.sin(a)*215]};
 function spud(){const e=$('#spud');if(!e)return;const[x,y]=spot(ring.R.indexOf(ask.holder));e.style.left=x+38+'px';e.style.top=y-62+'px';ring.R.forEach(i=>{const d=document.getElementById('h'+i);if(d)d.className='seat'+(i===ask.holder?' on':'')})}
 async function hot(c){
  await intro('hot');ring.R=shuf(online().map(p=>p.id));let first=ring.R[0];
  for(const w of draw('hot',HOT,c)){
   const cat=both(w[0],w[1]);ring.R=ring.R.filter(i=>online().some(p=>p.id===i)).concat(online().map(p=>p.id).filter(i=>!ring.R.includes(i)));if(ring.R.length<2)return;if(!ring.R.includes(first))first=ring.R[0];
   await look(`<div class="intro"><div class="big">${esc(cat)}</div><p>${t('starts')(nm(first))}</p>${face(first,200)}</div>`,5);
   scene(`<div class="ring"><h2>${esc(cat)}</h2>${ring.R.map((i,k)=>{const[x,y]=spot(k);return`<div class="seat" id="h${i}" style="left:${x}px;top:${y}px">${face(i,96)}<b>${nm(i)}</b></div>`}).join('')}<div id="spud">${potato(120)}</div></div>`);
   const s=18+Math.random()*26,t0=now();ring.at=t0;let last=t0;
   const run=doAsk({type:'hot',q:cat,holder:first,pass:0},s);spud();
   const tm=setInterval(()=>{const f=Math.min(1,(now()-t0)/(s*1000));if(now()-last>750-560*f){last=now();sfx.tick()}const e=$('#spud');if(e)e.style.animationDuration=(.7-.55*f)+'s'},60);
   const A=ask;try{await run}finally{clearInterval(tm)}
   const out=A.holder;first=out;ring.R.forEach(i=>{if(i!==out)add(i,200)});sfx.bang();
   await look(`<div class="intro"><div class="big">${t('bang')(nm(out))}</div><div class="burnt">${face(out,300)}</div><p>${t('safe')}</p></div>`,6);
  }}
 async function carols(c){
  await intro('tune');
  for(const T of draw('tune',TUNES,c)){
   const nmT=x=>both(x[0],x[1]),O=shuf([T,...shuf(TUNES.filter(x=>x!==T)).slice(0,3)]),H=`<h2 class="q">${t('listen')}</h2>`;
   const L=v=>`<div class="opts">${O.map((o,i)=>`<div class="opt ${v?(o===T?'truth':'fib'):''}"><b>${esc(nmT(o))}</b>${v?`<div>${chips(Object.keys(v).filter(k=>v[k]===i),40)}</div>`:''}</div>`).join('')}</div>`;
   scene(H+`<div class="notes">${[0,1,2,3,4].map(i=>`<i style="animation-delay:${i*.13}s"></i>`).join('')}</div>`+L());
   let stop=()=>{};const go=setTimeout(()=>{stop=tune(T[3],T[4],T[2])},700);let v;
   try{v=await doAsk({type:'pick',q:t('listen'),opts:O.map((x,i)=>({v:i,t:nmT(x)}))},30)}finally{clearTimeout(go);stop()}
   const ok=Object.keys(v).filter(k=>O[v[k]]===T);ok.forEach((k,i)=>add(k,Math.max(200,500-i*100)));ok.length?sfx.yes():sfx.boo();
   await look(`<h2 class="q">${esc(nmT(T))}</h2>`+L(v),6);
  }}
 async function dash(){
  await intro('dash');const goal=90,R=online();let fin=[];
  const lanes=()=>`<div class="track">${R.map(p=>`<div class="lane"><b>${esc(p.name)}</b><div class="run"><span id="r${p.id}">${av(p.av,Math.min(90,520/R.length))}</span></div></div>`).join('')}</div>`;
  for(const c of ['3','2','1']){sfx.tick();await look(`<div class="count">${c}</div>`,1)}
  scene(lanes());sfx.go();
  const tm=setInterval(()=>{R.forEach(p=>{const c=Math.min(goal,ans[p.id]||0),e=document.getElementById('r'+p.id);if(e)e.style.left=c/goal*88+'%';if(c>=goal&&!fin.includes(p.id)){fin.push(p.id);sfx.ding()}});if(phase==='ask'&&(fin.length>=Math.max(1,R.filter(p=>now()-p.seen<9000).length-1)))end=Math.min(end,now()+1200)},120);
  let a;try{a=await doAsk({type:'tap',q:t('tap'),goal},25)}finally{clearInterval(tm)}
  const ord=fin.concat(R.map(p=>p.id).filter(i=>!fin.includes(i)).sort((x,y)=>(a[y]||0)-(a[x]||0))),pts=[1000,700,500,300,200];
  ord.forEach((id,i)=>add(id,(a[id]||0)>0?(pts[i]||100):0));sfx.yes();
  await look(`<div class="intro"><div class="big">${t('windash')(nm(ord[0]))}</div><div class="row votes">${ord.slice(0,5).map((i,k)=>`<div>${face(i,200-k*25)}<b>${nm(i)}</b><span>+${(a[i]||0)>0?(pts[k]||100):0}</span></div>`).join('')}</div></div>`,9);
 }
 async function board(final){
  game='menu';title(final?t('final'):t('sofar'));const R=P.slice().sort((a,b)=>b.score-a.score),mx=Math.max(1,R.length?R[0].score:1);
  $('#tv').classList.toggle('final',!!final);if(final){sfx.bells();await look(`<div class="intro"><div class="big">${t('winx')(R[0]?esc(R[0].name):'')}</div><div class="row votes">${R.slice(0,3).map((p,i)=>`<div>${av(p.av,300-i*70)}<b>${esc(p.name)}</b><span>${p.score}</span></div>`).join('')}</div>${R.length>1?`<p class="sub">${t('wash')(esc(R[R.length-1].name))}</p>`:''}</div>`,60)}
  else await look(`<div class="board">${R.slice(0,10).map(p=>`<div>${av(p.av,54)}<b>${esc(p.name)}</b><div class="bar"><i style="width:${p.score/mx*100}%"></i></div><span>${p.score}${p.gain?` <em>+${p.gain}</em>`:''}</span></div>`).join('')}</div>`,9);
 }
 const RUN={fibs:()=>fibs(3),snap:()=>snap(4),who:()=>who(4),near:()=>near(4),spy:()=>spy(2),hot:()=>hot(4),tune:()=>carols(6),doodle,dash};
 async function start(g){
  if(running||!GAMES.includes(g)||online().length<(MIN[g]||2))return;running=true;unlock();
  try{if(g==='party'){P.forEach(p=>p.score=0);const L=['who','fibs','near','snap','tune','spy','doodle','hot','dash'].filter(x=>online().length>=(MIN[x]||2));for(let i=0;i<L.length;i++){await RUN[L[i]]();if(i<L.length-1)await board()}await board(true)}
   else{await RUN[g]();await board()}}catch(e){if(e!=='quit')console.error(e)}
  running=false;keep();menu()}
 function menu(){$('#tv').classList.remove('final');cur=null;$('#clock').textContent='';ask=null;ans={};phase='menu';step++;game='menu';title('Crackers!');lobby();strip();push()}
 function tongue(l){if(phase!=='menu'||running)return;setLang(l);document.body.classList.toggle('both',l==='both');step++;lobby();strip();push()}
 function lobby(){if(phase!=='menu')return;const q=qrcode(0,'M');q.addData(link());q.make();const c=online().length;
  scene(`<div class="lobby"><div class="qr">${q.createSvgTag({cellSize:8,margin:3,scalable:true})}</div><div><h2>${links?t('scan'):t('connecting')}</h2><p>${t('point')}</p><p class="code">${code}</p><p class="wee">${t('goto')}${esc(link().split('#')[0].replace(/^https?:\/\//,''))}</p><div class="games">${GAMES.map(g=>`<button data-g="${g}" ${c<(MIN[g]||2)?'disabled':''}>${t(g)}</button>`).join('')}</div><p class="wee">${c<2?t('need2'):t('capch')}</p>${langBar(1)}</div></div>`)}
 $('#sc').addEventListener('click',e=>{const b=e.target.closest('[data-g]');unlock();if(b)start(b.dataset.g);const l=e.target.closest('[data-l]');if(l)tongue(l.dataset.l)});
 function msg(m){
  if(!m||typeof m.id!=='string'||!/^[a-f0-9]{16}$/.test(m.id))return;let p=P.find(x=>x.id===m.id);
  if(m.k==='hello'){const name=String(m.name||'').trim().slice(0,12)||'Mystery',a=Math.max(0,Math.min(AVN-1,m.av|0));
   if(!p){if(P.length>=12){const o=P.findIndex(x=>now()-x.seen>16000);if(o<0)return;P.splice(o,1)}p={id:m.id,name,av:a,score:0,seen:now()};P.push(p);sfx.join()}
   p.name=name;p.av=a;p.seen=now();keep();strip();lobby();push();return}
  if(!p)return;const was=now()-p.seen<16000;p.seen=now();if(!was){strip();lobby();push()}
  if(m.k==='bye'){p.seen=0;strip();lobby();push();return}
  if(m.k==='ans'&&ask&&phase==='ask'&&m.q===ask.id&&ask.who.includes(m.id)){
   if(ask.type==='tap'){ans[m.id]=Math.max(ans[m.id]||0,Math.min(m.v|0,ask.goal));return}
   if(ask.type==='hot'){if(m.id===ask.holder&&m.v===ask.pass&&now()-ring.at>600)toss();return}
   if(m.id in ans)return;let v=m.v;
   if(ask.type==='text'){v=String(v||'').replace(/\s+/g,' ').trim().slice(0,40);if(!v)return;if(ask.ban&&m.id!==ask.spy&&same2(v,ask.ban)){rej[m.id]=(m.t|0);push();return}if(ask.truth&&same2(v,ask.truth)){rej[m.id]=(m.t|0);push();return}}
   if(ask.type==='pick'){const o=ask.opts.find(o=>o.v===v);if(!o||(o.no||[]).includes(m.id))return}
   if(ask.type==='num'){v=Math.floor(Number(v));if(!(v>=0&&v<=999999999))return}
   if(ask.type==='draw'&&!Array.isArray(v))return;
   ans[m.id]=v;sfx.ding();strip();push()}
  if(m.k==='vip'&&m.id===vip()&&m.step===step){
   if(m.a==='start')start(m.g);else if(m.a==='lang')tongue(m.g);else if(m.a==='next'&&cur)settle();else if(m.a==='more'&&phase==='ask'){end+=30000;push()}
   else if(m.a==='quit'&&cur){const c=cur;cur=null;c.no('quit')}else if(m.a==='reset'&&phase==='menu'){P=online();P.forEach(p=>p.score=0);keep();strip();push()}}
 }
 menu();
 const lock=()=>{if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(()=>{})};lock();document.addEventListener('visibilitychange',()=>{if(!document.hidden){lock();net&&net.wake()}});
 net=await connect('host',code,msg,c=>{const f=!links;links=c;if(f||!c)lobby();push()});
 setTimeout(()=>{if(!links&&phase==='menu')$('.lobby h2').innerHTML=show(t('noconn'))},15000);
}
