let ac;export function unlock(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}}
function n(f,t,d,type,v){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v||.16,s+.015);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(ac.destination);o.start(s);o.stop(s+d+.05)}
export const sfx={join(){n(523,0,.15);n(784,.1,.25)},ding(){n(988,0,.15);n(1319,.08,.3)},tick(){n(880,0,.06,'square',.05)},ask(){n(392,0,.15);n(523,.12,.15);n(659,.24,.3)},
 boo(){n(220,0,.25,'sawtooth',.08);n(165,.2,.45,'sawtooth',.08)},yes(){[523,659,784,1047].forEach((f,i)=>n(f,i*.09,.3))},bang(){[90,70,55,120].forEach((f,i)=>n(f,i*.05,.9,'sawtooth',.2))},hop(){n(500,0,.08);n(750,.06,.12)},go(){n(1047,0,.5,'square',.08)},
 bells(){const e=659,g=784,c=523,d=587,f=698;let t=0;[[e,1],[e,1],[e,2],[e,1],[e,1],[e,2],[e,1],[g,1],[c,1.5],[d,.5],[e,4],[f,1],[f,1],[f,1.5],[f,.5],[f,1],[e,1],[e,1],[e,.5],[e,.5],[g,1],[g,1],[f,1],[d,1],[c,3]].forEach(([p,b])=>{n(p,t,b*.24+.15);n(p*2,t,.15,'sine',.05);t+=b*.24})}};

const SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const hz=k=>{const m=/^([A-G])([#b]?)(\d)$/.exec(k);return 440*Math.pow(2,(SEMI[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]+1)*12-69)/12)};
export function tune(mel,bass,beat){ // plays the melody round and round until the returned function is called
 if(!ac)return()=>{};const out=ac.createGain();out.gain.value=1;out.connect(ac.destination);let timer,dead=false;
 const v=(str,type,vol,at)=>{const p=str.split(' ');let q=at;for(let i=0;i+1<p.length;i+=2){const d=p[i+1]*beat,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=hz(p[i]);g.gain.setValueAtTime(0,q);g.gain.linearRampToValueAtTime(vol,q+.02);g.gain.exponentialRampToValueAtTime(vol*.45,q+d*.6);g.gain.linearRampToValueAtTime(0,q+d*.97);o.connect(g);g.connect(out);o.start(q);o.stop(q+d);q+=d}return q-at};
 const go=()=>{if(dead)return;const len=v(mel,'triangle',.28,ac.currentTime+.05);if(bass)v(bass,'sine',.16,ac.currentTime+.05);timer=setTimeout(go,len*1000+700)};go();
 return()=>{dead=true;clearTimeout(timer);try{out.gain.linearRampToValueAtTime(0,ac.currentTime+.1);setTimeout(()=>out.disconnect(),200)}catch(e){}}}
