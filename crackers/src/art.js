export const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const B=[
['Sprout','<circle cx="50" cy="58" r="36" fill="#6cb33f"/><path d="M50 22C28 34 22 62 34 88M50 22C72 34 78 62 66 88M18 48C30 50 40 40 50 22C60 40 70 50 82 48" fill="none" stroke="#3f7d22" stroke-width="4"/>'],
['Pudding','<circle cx="50" cy="58" r="36" fill="#6b3a22"/><path d="M15 50C18 30 34 22 50 22S82 30 85 50C80 60 74 46 68 52S58 64 50 54 38 60 32 52 20 60 15 50Z" fill="#fff6e6"/>'],
['Mince Pie','<path d="M12 46H88L78 90H22Z" fill="#d18b3c"/><path d="M8 46C12 24 88 24 92 46C86 54 80 46 74 52S62 46 56 52 44 46 38 52 26 46 20 52 10 52 8 46Z" fill="#f0b968"/>'],
['Satsuma','<ellipse cx="50" cy="60" rx="39" ry="33" fill="#ff8c1a"/><path d="M50 28C58 14 74 16 78 20C72 30 60 32 50 28Z" fill="#3f8f3a"/>'],
['Ginger','<rect x="16" y="24" width="68" height="68" rx="26" fill="#b86b2b"/><path d="M24 36q6-8 13 0t13 0 13 0 13 0M26 84q6-7 12 0t12 0 12 0 12 0" fill="none" stroke="#fff" stroke-width="4"/>'],
['Parsnip','<path d="M22 34C22 20 78 20 78 34C78 60 60 78 50 97C40 78 22 60 22 34Z" fill="#f3dfa4"/><path d="M26 44h14M62 72h-12M74 48H64" stroke="#cfae5e" stroke-width="3"/>'],
['Bauble','<rect x="42" y="14" width="16" height="14" fill="#e0a800"/><circle cx="50" cy="59" r="35" fill="#1f7ae0"/><path d="M16 68Q50 88 84 68L80 78Q50 98 20 78Z" fill="#9fd0ff"/>'],
['Snowball','<circle cx="50" cy="58" r="36" fill="#f4fbff" stroke="#a9d3e8" stroke-width="4"/>'],
['Cheese','<path d="M8 54L74 22Q92 34 92 54V90H8Z" fill="#ffd23f"/><circle cx="24" cy="80" r="6" fill="#e0a800"/><circle cx="80" cy="46" r="5" fill="#e0a800"/><circle cx="78" cy="80" r="8" fill="#e0a800"/>'],
['Pig in Blanket','<rect x="24" y="18" width="52" height="78" rx="26" fill="#e88b72"/><path d="M24 74L76 60V76L24 90ZM24 40L76 26V36L24 50Z" fill="#b83a3a"/><path d="M24 82L76 68" stroke="#ffd0c2" stroke-width="4"/>'],
['Cranberry','<circle cx="50" cy="58" r="35" fill="#c4122f"/><path d="M28 44Q34 32 46 30" stroke="#ff9db0" stroke-width="6" fill="none" stroke-linecap="round"/>'],
['Cracker','<path d="M2 34L24 42V78L2 86L10 60ZM98 34L76 42V78L98 86L90 60Z" fill="#ffd23f"/><rect x="20" y="34" width="60" height="52" rx="8" fill="#8b3fd1"/>']
];
const CR=['#ff5fa2','#28c7c0','#ffd23f','#a066ff','#ff7a3d'];
const M=['<path d="M40 70Q50 82 60 70" fill="none" stroke="#2b0a1a" stroke-width="4" stroke-linecap="round"/>','<ellipse cx="50" cy="73" rx="7" ry="8" fill="#2b0a1a"/>','<path d="M38 68H62Q60 82 50 82T38 68Z" fill="#2b0a1a"/><path d="M41 68H59V72H41Z" fill="#fff"/>'];
export const AVN=B.length,avName=i=>B[i][0];
export function av(i,s){i=B[i]?i:0;
 return `<svg class="av" width="${s}" height="${s}" viewBox="0 -6 100 106" aria-hidden="true">${B[i][1]}<path d="M27 26L24 2L37 13L50-4L63 13L76 2L73 26Q50 18 27 26Z" fill="${CR[i%5]}" stroke="#2b0a1a" stroke-opacity=".25" stroke-width="2"/><circle cx="38" cy="54" r="9" fill="#fff"/><circle cx="62" cy="54" r="9" fill="#fff"/><circle cx="${i%2?40:36}" cy="55" r="4.5" fill="#2b0a1a"/><circle cx="${i%2?64:60}" cy="55" r="4.5" fill="#2b0a1a"/>${M[i%3]}</svg>`}
export const COL=['#2b0a1a','#e0218a','#1f7ae0','#2f9e44'];
export function pic(st,s){
 const ok=Array.isArray(st)?st.slice(0,300):[];
 return `<svg class="pic" width="${s}" height="${s}" viewBox="0 0 256 256">${ok.map(k=>{const p=(Array.isArray(k.p)?k.p:[]).map(n=>n|0);if(p.length<2)return'';if(p.length<4)p.push(p[0]+1,p[1]);
 let d='';for(let i=0;i+1<p.length;i+=2)d+=p[i]+','+p[i+1]+' ';return`<polyline points="${d}" fill="none" stroke="${COL[k.c]||COL[0]}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`}).join('')}</svg>`}

export const potato=s=>`<svg class="av" width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true"><path d="M30 26Q22 14 32 4M50 22Q42 10 52 0M70 26Q62 14 72 4" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M10 62C8 38 34 30 54 32S94 44 91 66 66 96 44 94 12 84 10 62Z" fill="#c98a3c" stroke="#7a4a14" stroke-width="4"/><path d="M28 48q5-5 10-2M72 82q6-2 8-7M24 76q4 5 9 5" stroke="#7a4a14" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M36 56l12 6M68 56l-12 6" stroke="#2b0a1a" stroke-width="5" stroke-linecap="round"/><circle cx="43" cy="66" r="4.5" fill="#2b0a1a"/><circle cx="61" cy="66" r="4.5" fill="#2b0a1a"/><path d="M42 82Q52 72 62 82" stroke="#2b0a1a" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
