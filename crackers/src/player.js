import {connect,rid} from './net.js';import {av,avName,AVN,esc,COL,potato} from './art.js';import {GAMES,MIN,t,lang,setLang,langBar,localize,device} from './lang.js';
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
export async function player(code,root){
 let id=ls('ck_id');if(!id){id=rid();ls('ck_id',id)}
 let raw=null,mine=ls('ck_mine')||(lang()==='both'?device():lang()),name=ls('ck_name')||'',face=ls('ck_av')===null?Math.random()*AVN|0:+ls('ck_av'),net,S=null,joined=false,sent=null,key='',last=0,links=0,taps=0,tapq='',endAt=0,helloAt=0,tries=0;
 const vibe=()=>{try{navigator.vibrate&&navigator.vibrate(20)}catch(e){}};
 setLang(mine);document.body.className='ph';
 const speak=l=>{mine=l;ls('ck_mine',l);const p=raw&&raw.lang;setLang(p&&p!=='both'&&joined?p:l);if(raw)S=localize(raw,lang())};
 function form(){
  root.innerHTML=`<form class="card" autocomplete="off"><h1>Crackers!</h1>${langBar()}<label for="nm">${t('name')}</label><input id="nm" maxlength="12" value="${esc(name)}" autocapitalize="words" enterkeyhint="go"><p>${t('face')}</p><div class="avs">${Array.from({length:AVN},(_,i)=>`<button type="button" data-i="${i}" class="${i===face?'on':''}" aria-label="${avName(i)}">${av(i,64)}</button>`).join('')}</div><button class="go">${t('join')}</button></form>`;
  root.querySelector('.avs').onclick=e=>{const b=e.target.closest('button');if(!b)return;face=+b.dataset.i;root.querySelectorAll('.avs button').forEach(x=>x.classList.toggle('on',x===b))};
  root.querySelector('.langs').onclick=e=>{const b=e.target.closest('[data-l]');if(b){name=root.querySelector('#nm').value;speak(b.dataset.l);form()}};
  root.querySelector('form').onsubmit=e=>{e.preventDefault();const v=root.querySelector('#nm').value.trim();if(!v){root.querySelector('#nm').focus();return}name=v;ls('ck_name',name);ls('ck_av',face);joined=true;key='';hello();draw()};
 }
 const tx=m=>net&&net.send({...m,id}),hello=()=>{helloAt=Date.now();tx({k:'hello',name,av:face})};
 const vip=(a,g)=>{vibe();tx({k:'vip',a,g,step:S.step})};
 const cap=()=>S.vip===id;
 const ctl=b=>cap()?`<div class="cap"><small>${t('youcap')}</small><div>${b}</div></div>`:'';
 const answer=v=>{vibe();sent={q:S.ask.id,v,t:++tries};tx({k:'ans',q:sent.q,v,t:sent.t});draw()};
 function draw(){
  if(!joined)return;
  const me=S&&S.players.find(p=>p.id===id);
  if(!S||!me){if(key!=='w'){key='w';root.innerHTML=`<div class="card mid">${av(face,140)}<h2>${t('finding')}</h2><p>${t('sure')}<b>${esc(code)}</b></p></div>`}return}
  const a=S.phase==='ask'?S.ask:null,inn=a&&a.who.includes(id),done=a&&S.done.includes(id);
  if(sent&&a&&sent.q===a.id&&S.rej[id]===sent.t){sent=null;key='';rejected=true}
  const wait=inn&&a.type!=='tap'&&(done||(sent&&sent.q===a.id));
  const k=[S.phase,S.step,inn,wait,cap(),S.lang+lang(),S.phase==='menu'?S.players.length+'/'+S.on:0,S.phase!=='ask'?me.score:0,wait?S.done.length:0,a&&a.type==='hot'?a.holder+a.pass:0].join();if(k===key)return;key=k;
  const top=`<div class="top">${av(me.av,44)}<b>${esc(me.name)}</b><span>${me.score}</span></div>`;
  if(S.phase==='menu'){root.innerHTML=top+`<div class="card mid">${av(me.av,150)}<h2>${t('in')}</h2><p class="cn">${t('conn')(+S.on||0)}</p><p>${cap()?(S.players.length<2?t('one'):t('pick')):t('waitcap')}</p>${cap()&&S.players.length>1?`<div class="menu">${GAMES.map(g=>`<button data-a="start" data-g="${g}" class="${g==='party'?'go':''}" ${+S.on<(MIN[g]||2)?'disabled':''}>${t(g)}${+S.on<(MIN[g]||2)?'<small>'+t('need3')+'</small>':''}${g==='party'?'<small>'+t('partySub')+'</small>':''}</button>`).join('')}<button data-a="reset" class="q">${t('reset')}</button></div>`:''}${cap()?`<p>${t('tvLang')}</p>`+langBar(1,S.lang):''}${S.lang==='both'?`<p>${t('myLang')}</p>`+langBar(0,lang(),'m'):''}<button class="q" id="chg">${t('change')}</button></div>`;root.querySelector('#chg').onclick=()=>{joined=false;form()};return}
  if(!inn||wait){const left=a?a.who.filter(i=>!S.done.includes(i)&&i!==id).map(i=>(S.players.find(p=>p.id===i)||{}).name).filter(Boolean):[];
   root.innerHTML=top+`<div class="card mid">${av(me.av,150)}<h2>${wait?t('sent'):a&&a.skip===id?t('yours'):a&&!a.only?t('nextone'):t('look')}</h2>${a&&left.length?`<p>${t('waiting')}${esc(left.join(', '))}</p>`:''}${ctl(`<button data-a="next">${a?t('skip'):t('next')}</button>${a?'<button data-a="more">'+t('more')+'</button>':''}<button data-a="quit" class="q">${t('end')}</button>`)}</div>`;return}
  if(a.type==='hot'){
   if(a.holder!==id){const h=S.players.find(p=>p.id===a.holder)||{name:'?',av:0};root.innerHTML=top+`<div class="card mid"><h2>${esc(a.q)}</h2>${av(h.av,150)}<h2>${esc(t('has')(h.name))}</h2>${ctl(`<button data-a="quit" class="q">${t('end')}</button>`)}</div>`;return}
   try{navigator.vibrate&&navigator.vibrate([60,40,60])}catch(e){}
   root.innerHTML=top+`<button class="tap hotb"><span>${esc(a.q)}</span>${potato(190)}<b>${t('pass')}</b><small>${t('shout')}</small></button>`;const b=root.querySelector('.tap'),born=Date.now();
   b.addEventListener('pointerdown',e=>{e.preventDefault();if(Date.now()-born<700)return;b.classList.add('gone');hotq=a.id+a.pass;tx({k:'ans',q:a.id,v:a.pass})});return}
  vibe();const H=top+`<div class="card"><div class="left" id="left"></div><h2>${esc(a.q).replace('___','_____')}</h2>`;
  if(a.type==='text'){root.innerHTML=H+`${a.per?`<p class="secret">${esc(a.per[id]||'')}</p>`:''}${a.note?`<p>${esc(a.note)}</p>`:''}${rejected?'<p class="warn">'+esc(a.rejMsg||t('real'))+'</p>':''}<form autocomplete="off"><input id="t" maxlength="40" placeholder="${esc(a.hint)}" enterkeyhint="send"><button class="go">${t('send')}</button></form></div>`;rejected=false;const i=root.querySelector('#t');i.focus();root.querySelector('form').onsubmit=e=>{e.preventDefault();const v=i.value.trim();if(v){i.blur();answer(v)}}}
  if(a.type==='num'){root.innerHTML=H+`<form autocomplete="off"><input id="t" inputmode="numeric" maxlength="9" placeholder="${t('num')}" enterkeyhint="send"><button class="go">${t('send')}</button></form></div>`;const i=root.querySelector('#t');i.focus();i.oninput=()=>{const c=i.value.replace(/\D/g,'');if(c!==i.value)i.value=c};root.querySelector('form').onsubmit=e=>{e.preventDefault();if(i.value){i.blur();answer(+i.value)}}}
  if(a.type==='pick'){root.innerHTML=H+`<div class="picks">${a.opts.map((o,i)=>(o.no||[]).includes(id)?'':`<button data-p="${i}">${'av' in o?av(o.av,48):''}<span>${esc(o.t)}</span></button>`).join('')}</div></div>`;root.querySelector('.picks').onclick=e=>{const b=e.target.closest('[data-p]');if(b)answer(a.opts[b.dataset.p].v)}}
  if(a.type==='draw')pad(H,a);
  if(a.type==='tap'){if(tapq!==a.id){tapq=a.id;taps=0}root.innerHTML=top+`<button class="tap">${av(me.av,190)}<b>${t('tap')}</b></button>`;const b=root.querySelector('.tap');let recent=[];b.addEventListener('pointerdown',e=>{e.preventDefault();const w=Date.now();recent=recent.filter(x=>w-x<1000);if(recent.length>=16)return;recent.push(w);taps++;b.querySelector('b').textContent=taps;b.classList.toggle('dn')})}
 }
 let rejected=false,hotq='';
 setInterval(()=>{const a=S&&S.phase==='ask'&&S.ask;if(a&&a.type==='hot'&&a.holder===id&&hotq===a.id+a.pass)tx({k:'ans',q:a.id,v:a.pass})},350);
 function pad(H,a){
  root.innerHTML=H+`<p class="secret">${esc(a.per[id]||'anything you like')}</p><canvas width="512" height="512"></canvas><div class="pens">${COL.map((c,i)=>`<button data-c="${i}" class="${i?'':'on'}" style="background:${c}" aria-label="Colour ${i+1}"></button>`).join('')}<button id="un">${t('undo')}</button></div><button class="go" id="ok">${t('done')}</button></div>`;
  const cv=root.querySelector('canvas'),g=cv.getContext('2d'),st=[];let c=0,k=null,pts=0;g.lineWidth=10;g.lineCap=g.lineJoin='round';
  const all=()=>{g.clearRect(0,0,512,512);st.forEach(s=>{g.strokeStyle=COL[s.c];g.beginPath();g.moveTo(s.p[0]*2,s.p[1]*2);for(let i=2;i<s.p.length;i+=2)g.lineTo(s.p[i]*2,s.p[i+1]*2);if(s.p.length<4)g.lineTo(s.p[0]*2+1,s.p[1]*2);g.stroke()})};
  const at=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*256|0,(e.clientY-r.top)/r.height*256|0]};
  cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}if(pts>6000)return;k={c,p:at(e)};st.push(k);all()});
  cv.addEventListener('pointermove',e=>{if(!k||pts>6000)return;const[x,y]=at(e),n=k.p.length;if(Math.hypot(x-k.p[n-2],y-k.p[n-1])<2)return;k.p.push(x,y);pts++;all()});
  ['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>{k=null}));
  root.querySelector('.pens').onclick=e=>{const b=e.target.closest('[data-c]');if(b){c=+b.dataset.c;root.querySelectorAll('[data-c]').forEach(x=>x.classList.toggle('on',x===b))}else if(e.target.id==='un'){st.pop();all()}};
  pad.now=()=>st;pad.q=a.id;root.querySelector('#ok').onclick=()=>{if(st.length)answer(st)};
 }
 root.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&S){b.disabled=true;setTimeout(()=>{b.disabled=false},1200);vip(b.dataset.a,b.dataset.g)}const l=e.target.closest('[data-l]');if(l&&joined&&S)vip('lang',l.dataset.l);const o=e.target.closest('[data-m]');if(o&&S){speak(o.dataset.m);draw()}});
 let sid='',max=0;
 function msg(m){if(!m||m.k!=='s')return;if(m.sid!==sid){sid=m.sid;max=0;key=''}if(m.n<=max)return;max=m.n;last=Date.now();raw=m;if(joined)setLang(m.lang==='both'?mine:m.lang);S=localize(m,lang());if(m.phase==='ask')endAt=Date.now()+m.left;draw()}
 setInterval(()=>{ // resend anything the TV has not confirmed yet
  if(!joined||!net)return;const t=Date.now();
  const me=S&&S.players.find(p=>p.id===id);
  if((!me||me.name!==name||me.av!==face)&&t-helloAt>2000)hello();
  const a=S&&S.phase==='ask'&&S.ask,l=root.querySelector('#left');
  if(a&&l){const s=Math.max(0,Math.ceil((endAt-t)/1000));l.textContent=s;
   if(a.type==='draw'&&s<=2&&!sent&&pad.q===a.id&&pad.now().length)answer(pad.now())}
 },250);
 setInterval(()=>{const a=S&&S.phase==='ask'&&S.ask;if(a&&a.type==='tap'&&tapq===a.id&&taps)tx({k:'ans',q:a.id,v:taps})},300);
 setInterval(()=>{const a=S&&S.phase==='ask'&&S.ask;if(a&&sent&&sent.q===a.id&&!S.done.includes(id))tx({k:'ans',q:sent.q,v:sent.v,t:sent.t})},2500);
 setInterval(()=>{if(joined&&!document.hidden)tx({k:'ping'});document.body.dataset.lost=t('lost');document.body.classList.toggle('lost',joined&&!!S&&Date.now()-last>9000)},4000);
 const lock=()=>{if(navigator.wakeLock)navigator.wakeLock.request('screen').catch(()=>{})};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&net){lock();net.wake();if(joined)tx({k:'ping'})}});root.addEventListener('click',lock,{once:true});
 form();net=await connect('player',code,msg,c=>{const f=!links;links=c;if(f&&c&&joined)hello()});if(joined)hello();
}
