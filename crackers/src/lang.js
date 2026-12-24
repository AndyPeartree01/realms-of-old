import * as en from './content.js';import * as pt from './content-pt.js';
export const CONTENT={en,pt};
export const T={en:{
 party:'The full party',fibs:'Porky Pies',snap:'Same Brain',who:"Who'd Do It?",doodle:'Dodgy Doodles',near:'Near Enough',spy:'The Impostor',hot:'Hot Potato',tune:'Name That Carol',dash:'Sprout Dash',
 h_fibs:'Make up a fake answer. Fool the others. Spot the truth.',h_snap:'Think like everyone else. Match answers to score.',h_who:'Vote for the most likely person.',h_doodle:"Draw it badly. Everyone guesses what it is.",h_hot:"Shout an answer, then tap to pass. Don't get caught holding it!",starts:n=>n+' starts!',pass:'PASS IT!',shout:'Shout one out loud, then tap',has:n=>n+' has the potato!',bang:n=>`BANG! ${n} got burnt!`,safe:'200 points for everyone else',
 h_tune:'Listen and pick the right carol. Be quick! TV sound up.',listen:'Which carol is this?',pickBrain:'Pick what you think most people will pick',tvLang:'Language on the TV',myLang:'Language on my phone',
 h_near:'Guess the number. The closest wins.',h_spy:"Everyone knows the secret word except one. Find the impostor!",
 nearSub:'Type your guess on your phone',num:'Whole number',answer:'The answer:',exact:'Spot on!',off:n=>n+' away',topic:n=>'Topic: '+n,clue1:'Write a one-word clue. Not too easy!',clueHint:'Your clue',secret:w=>'Secret word: '+w,isSpy:"You're the impostor! Blend in.",noWord:"You can't use the secret word!",whoSpy:'Who is the impostor?',talk:'Talk it over, then vote on your phone',was:n=>`The impostor was ${n}!`,caught:'Caught! One last chance to guess the word...',away:'Got away with it! 800 points',wordWas:w=>'The word was: '+w,guessWord:'What was the secret word?',stole:'Guessed it! 400 points.',notStole:'Wrong guess!',need3:'3+ players',
 h_dash:'Tap as fast as you can!',
 partySub:'all nine games, about 45 minutes',turn:'Turn your phone sideways',turn2:'This screen is the one to show on the TV.',captain:'captain',and:' and ',
 conn:n=>n===1?'1 player connected':n+' players connected',typeFake:'Type a fake answer on your phone',yourFake:'Your fake answer',which:'Which one is true?',truth:'The truth!',byTV:'Made up by the TV',by:'Written by ',
 most:'Write what you think most people will write',your:'Your answer',great:'Great minds! 500 points each',nomatch:'Nobody matched. No points for anyone!',whoq:w=>`Who is most likely to ${w}?`,vote:n=>n===1?'1 vote':n+' votes',novote:'Nobody voted!',
 drawAll:'Everyone draw your secret picture',drawSub:"Look at your phone. Don't show anyone! No writing allowed.",drawThis:'Draw this:',whatdraw:n=>`What did ${n} draw?`,tap:'TAP!',windash:n=>n+' wins the dash!',final:'Final scores',sofar:'Scores so far',winx:n=>n+' wins Christmas!',wash:n=>'Washing-up duty: '+n,
 connecting:'Connecting...',scan:'Scan to join',point:'Point your phone camera at the square.',goto:'or go to ',need2:'Waiting for at least 2 players (3 or more is best)',capch:'Captain: choose a game on your phone',noconn:"Can't connect. Check the internet",
 name:'Your name on screen',face:'Pick your festive self',join:'Join the party',youcap:"You're the captain",finding:'Finding the party...',sure:'Make sure the TV shows code ',in:"You're in!",one:'Waiting for one more player.',pick:'Everyone here? Pick a game.',waitcap:'Waiting for the captain to pick a game.',reset:'Reset scores',change:'Change name or face',
 sent:'Sent!',yours:'Shh! This one is yours',nextone:"You're in the next one",look:'Look at the TV',waiting:'Waiting for ',skip:'Skip the wait',next:'Next',more:'+30 seconds',end:'End game',real:'That is the real answer! Write a fake one.',send:'Send',undo:'Undo',done:'Done',lost:'Lost the TV. Reconnecting...',
 tag:"A daft party game for one TV and everyone's phones.",isTV:'This is the TV screen',joining:'Joining? Type the code on the TV',joinb:'Join'
},pt:{
 party:'A festa completa',fibs:'Grandes Petas',snap:'Telepatia',who:'Quem Seria?',doodle:'Gatafunhos',near:'Quase, Quase',spy:'O Impostor',hot:'Batata Quente',tune:'Que Música É Esta?',dash:'Corrida das Couves',
 h_fibs:'Inventa uma resposta falsa. Engana os outros. Descobre a verdade.',h_snap:'Pensa como toda a gente. Respostas iguais dão pontos.',h_who:'Vota na pessoa mais provável.',h_doodle:'Desenha mal. Os outros adivinham o que é.',h_hot:'Diz uma resposta em voz alta e toca para passar. Não fiques com ela na mão!',starts:n=>'Começa: '+n,pass:'PASSA!',shout:'Diz uma em voz alta e toca',has:n=>'A batata está com '+n+'!',bang:n=>`PUM! ${n} queimou-se!`,safe:'200 pontos para todos os outros',
 h_tune:'Ouve e escolhe a música certa. Sê rápido! Põe o som da TV alto.',listen:'Que música é esta?',pickBrain:'Escolhe o que achas que a maioria vai escolher',tvLang:'Língua da televisão',myLang:'Língua do meu telemóvel',
 h_near:'Adivinha o número. Ganha quem ficar mais perto.',h_spy:'Todos sabem a palavra secreta, menos um. Descobre o impostor!',
 nearSub:'Escreve o teu palpite no telemóvel',num:'Número inteiro',answer:'A resposta:',exact:'Em cheio!',off:n=>'Falhou por '+n,topic:n=>'Tema: '+n,clue1:'Escreve uma pista com uma só palavra. Não facilites!',clueHint:'A tua pista',secret:w=>'Palavra secreta: '+w,isSpy:'És o impostor! Disfarça.',noWord:'Não podes usar a palavra secreta!',whoSpy:'Quem é o impostor?',talk:'Conversem e depois votem no telemóvel',was:n=>`O impostor era ${n}!`,caught:'Apanhado! Última oportunidade para adivinhar a palavra...',away:'Escapou! 800 pontos',wordWas:w=>'A palavra era: '+w,guessWord:'Qual era a palavra secreta?',stole:'Adivinhou! 400 pontos.',notStole:'Falhou!',need3:'3+ jogadores',
 h_dash:'Toca no ecrã o mais depressa que puderes!',
 partySub:'os nove jogos, cerca de 45 minutos',turn:'Vira o telemóvel de lado',turn2:'Este é o ecrã para mostrar na televisão.',captain:'capitão',and:' e ',
 conn:n=>n===1?'1 jogador ligado':n+' jogadores ligados',typeFake:'Escreve uma resposta falsa no telemóvel',yourFake:'A tua resposta falsa',which:'Qual é a verdadeira?',truth:'A verdade!',byTV:'Inventada pela televisão',by:'Escrita por ',
 most:'Escreve o que achas que a maioria vai escrever',your:'A tua resposta',great:'Telepatia! 500 pontos para cada um',nomatch:'Ninguém acertou. Zero pontos para todos!',whoq:w=>`Quem é mais capaz de ${w}?`,vote:n=>n===1?'1 voto':n+' votos',novote:'Ninguém votou!',
 drawAll:'Cada um faz o seu desenho secreto',drawSub:'Olha para o telemóvel. Não mostres a ninguém! Não vale escrever.',drawThis:'Desenha isto:',whatdraw:n=>`O que é que ${n} desenhou?`,tap:'TOCA!',windash:n=>n+' ganha a corrida!',final:'Resultado final',sofar:'Pontos até agora',winx:n=>n+' ganha o Natal!',wash:n=>'Quem lava a loiça: '+n,
 connecting:'A ligar...',scan:'Lê o código para entrar',point:'Aponta a câmara do telemóvel ao quadrado.',goto:'ou vai a ',need2:'À espera de pelo menos 2 jogadores (com 3 ou mais é melhor)',capch:'Capitão: escolhe um jogo no telemóvel',noconn:'Sem ligação. Verifica a internet',
 name:'O teu nome no ecrã',face:'Escolhe a tua personagem',join:'Entrar na festa',youcap:'És o capitão',finding:'À procura da festa...',sure:'Confirma que a televisão mostra o código ',in:'Já estás dentro!',one:'À espera de mais um jogador.',pick:'Estão todos? Escolhe um jogo.',waitcap:'À espera que o capitão escolha um jogo.',reset:'Pôr os pontos a zero',change:'Mudar o nome ou a personagem',
 sent:'Enviado!',yours:'Chiu! Este é o teu',nextone:'Entras no próximo',look:'Olha para a televisão',waiting:'À espera de ',skip:'Não esperar mais',next:'Seguinte',more:'+30 segundos',end:'Acabar o jogo',real:'Essa é a resposta verdadeira! Escreve uma falsa.',send:'Enviar',undo:'Desfazer',done:'Pronto',lost:'Sem ligação à televisão. A ligar de novo...',
 tag:'Um jogo maluco para uma televisão e os telemóveis de todos.',isTV:'Este é o ecrã da televisão',joining:'Vais entrar? Escreve o código da televisão',joinb:'Entrar'
}};
export const GAMES=['party','fibs','snap','who','near','tune','spy','doodle','hot','dash'],MIN={spy:3};
// Text in both languages travels as one marked string: \x01 english \x02 portuguese \x03. The TV shows both halves, a phone keeps its own.
const RX=/\x01([^\x02]*)\x02([^\x03]*)\x03/g;
export const bi=(a,b)=>a===b?a:'\x01'+a+'\x02'+b+'\x03';
export const one=(s,l)=>typeof s==='string'?s.replace(RX,l==='pt'?'$2':'$1'):s;
export const show=h=>h.replace(RX,'<span class="bi"><span>$1</span><span class="sl"> / </span><span class="p2">$2</span></span>');
export const localize=(v,l)=>typeof v==='string'?one(v,l):Array.isArray(v)?v.map(x=>localize(x,l)):v&&typeof v==='object'?Object.keys(v).reduce((o,k)=>{o[k]=localize(v[k],l);return o},{}):v;
export const device=()=>/^pt/i.test(navigator.language)?'pt':'en';
let L='';try{L=localStorage.getItem('ck_lang')}catch(e){}
if(!T[L]&&L!=='both')L=device();
export const lang=()=>L;
export const both=(en,pt)=>L==='pt'?pt:L==='both'?bi(en,pt):en;
export const t=k=>{if(L!=='both')return T[L][k];const a=T.en[k],b=T.pt[k];return typeof a==='function'?(...x)=>bi(a(...x.map(v=>one(v,'en'))),b(...x.map(v=>one(v,'pt')))):bi(a,b)};
export const pool=n=>{if(L!=='both')return CONTENT[L][n];const mix=(a,b)=>Array.isArray(a)?a.map((x,i)=>mix(x,b[i])):bi(a,b);return CONTENT.en[n].map((x,i)=>mix(x,CONTENT.pt[n][i]))};
export const setLang=l=>{if(!T[l]&&l!=='both')return;L=l;document.documentElement.lang=l==='pt'?'pt-PT':'en';try{localStorage.setItem('ck_lang',l)}catch(e){}};
export const langBar=(three,cur,attr)=>`<div class="langs">${[['en','English'],['pt','Português']].concat(three?[['both','Both / As duas']]:[]).map(([k,n])=>`<button type="button" data-${attr||'l'}="${k}" class="${(cur||L)===k?'on':''}">${n}</button>`).join('')}</div>`;
