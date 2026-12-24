import {host} from './host.js';import {player} from './player.js';import {unlock} from './sound.js';import {av} from './art.js';import {t,setLang,langBar,lang,show,device} from './lang.js';
const root=document.getElementById('app'),AB='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const clean=s=>s.toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);
const read=()=>clean(location.hash.slice(1).split('-')[0]),code=read();if(code)setLang(/-pt$/.test(location.hash)?'pt':/-2$/.test(location.hash)?device():'en');
if(code.length===5)player(code,root);
else{
 document.body.className='ph home';const home=()=>{
 root.innerHTML=show(`<div class="card"><div class="hero">${[0,1,11,9,3].map(i=>av(i,84)).join('')}</div><h1>Crackers!</h1>${langBar(1)}<p>${t('tag')}</p><button class="go" id="tvb">${t('isTV')}</button><form autocomplete="off"><label for="cd">${t('joining')}</label><input id="cd" maxlength="5" autocapitalize="characters" class="codein"><button>${t('joinb')}</button></form></div>`);
 document.getElementById('tvb').onclick=()=>{unlock();let c='';try{const o=JSON.parse(localStorage.getItem('ck_host'));if(o&&Date.now()-(+localStorage.getItem('ck_when')||0)<432e5)c=o.code}catch(e){}
  if(!c)c=Array.from(crypto.getRandomValues(new Uint8Array(5)),b=>AB[b%AB.length]).join('');try{localStorage.setItem('ck_when',Date.now())}catch(e){}
  const d=document.documentElement;try{const f=d.requestFullscreen?d.requestFullscreen():d.webkitRequestFullscreen&&d.webkitRequestFullscreen();if(f&&f.then)f.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}
  document.body.className='tv';host(c,root)};
 root.querySelector('form').onsubmit=e=>{e.preventDefault();const c=clean(document.getElementById('cd').value);if(c.length===5){location.hash=c+({pt:'-pt',both:'-2'}[lang()]||'');location.reload()}};
 root.querySelector('.langs').onclick=e=>{const b=e.target.closest('[data-l]');if(b){setLang(b.dataset.l);home()}}};home();
}
addEventListener('hashchange',()=>{if(read()!==code)location.reload()});
