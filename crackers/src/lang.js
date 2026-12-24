import * as en from './content.js';import * as pt from './content-pt.js';
export const CONTENT={en,pt};
export const T={en:{
 party:'The full party',fibs:'Porky Pies',snap:'Same Brain',who:"Who'd Do It?",doodle:'Dodgy Doodles',dash:'Sprout Dash',
 h_fibs:'Make up a fake answer. Fool the others. Spot the truth.',h_snap:'Think like everyone else. Match answers to score.',h_who:'Vote for the most likely person.',h_doodle:"Draw it badly. Everyone guesses what it is.",h_dash:'Tap as fast as you can!',
 partySub:'all five games, about 25 minutes',turn:'Turn your phone sideways',turn2:'This screen is the one to show on the TV.',captain:'captain',and:' and ',
 conn:n=>n===1?'1 player connected':n+' players connected',typeFake:'Type a fake answer on your phone',yourFake:'Your fake answer',which:'Which one is true?',truth:'The truth!',byTV:'Made up by the TV',by:'Written by ',
 most:'Write what you think most people will write',your:'Your answer',great:'Great minds! 500 points each',nomatch:'Nobody matched. No points for anyone!',whoq:w=>`Who is most likely to ${w}?`,vote:n=>n===1?'1 vote':n+' votes',novote:'Nobody voted!',
 drawAll:'Everyone draw your secret picture',drawSub:"Look at your phone. Don't show anyone! No writing allowed.",drawThis:'Draw this:',whatdraw:n=>`What did ${n} draw?`,tap:'TAP!',windash:n=>n+' wins the dash!',final:'Final scores',sofar:'Scores so far',winx:n=>n+' wins Christmas!',wash:'Washing-up duty: ',
 connecting:'Connecting...',scan:'Scan to join',point:'Point your phone camera at the square.',goto:'or go to ',need2:'Waiting for at least 2 players (3 or more is best)',capch:'Captain: choose a game on your phone',noconn:"Can't connect. Check the internet",
 name:'Your name on screen',face:'Pick your festive self',join:'Join the party',youcap:"You're the captain",finding:'Finding the party...',sure:'Make sure the TV shows code ',in:"You're in!",one:'Waiting for one more player.',pick:'Everyone here? Pick a game.',waitcap:'Waiting for the captain to pick a game.',reset:'Reset scores',change:'Change name or face',
 sent:'Sent!',yours:'Shh! This one is yours',nextone:"You're in the next one",look:'Look at the TV',waiting:'Waiting for ',skip:'Skip the wait',next:'Next',more:'+30 seconds',end:'End game',real:'That is the real answer! Write a fake one.',send:'Send',undo:'Undo',done:'Done',lost:'Lost the TV. Reconnecting...',
 tag:"A daft party game for one TV and everyone's phones.",isTV:'This is the TV screen',joining:'Joining? Type the code on the TV',joinb:'Join'
},pt:{
 party:'A festa completa',fibs:'Grandes Petas',snap:'Telepatia',who:'Quem Seria?',doodle:'Gatafunhos',dash:'Corrida das Couves',
 h_fibs:'Inventa uma resposta falsa. Engana os outros. Descobre a verdade.',h_snap:'Pensa como toda a gente. Respostas iguais dão pontos.',h_who:'Vota na pessoa mais provável.',h_doodle:'Desenha mal. Os outros adivinham o que é.',h_dash:'Toca no ecrã o mais depressa que puderes!',
 partySub:'os cinco jogos, cerca de 25 minutos',turn:'Vira o telemóvel de lado',turn2:'Este é o ecrã para mostrar na televisão.',captain:'capitão',and:' e ',
 conn:n=>n===1?'1 jogador ligado':n+' jogadores ligados',typeFake:'Escreve uma resposta falsa no telemóvel',yourFake:'A tua resposta falsa',which:'Qual é a verdadeira?',truth:'A verdade!',byTV:'Inventada pela televisão',by:'Escrita por ',
 most:'Escreve o que achas que a maioria vai escrever',your:'A tua resposta',great:'Telepatia! 500 pontos para cada um',nomatch:'Ninguém acertou. Zero pontos para todos!',whoq:w=>`Quem é mais capaz de ${w}?`,vote:n=>n===1?'1 voto':n+' votos',novote:'Ninguém votou!',
 drawAll:'Cada um faz o seu desenho secreto',drawSub:'Olha para o telemóvel. Não mostres a ninguém! Não vale escrever.',drawThis:'Desenha isto:',whatdraw:n=>`O que é que ${n} desenhou?`,tap:'TOCA!',windash:n=>n+' ganha a corrida!',final:'Resultado final',sofar:'Pontos até agora',winx:n=>n+' ganha o Natal!',wash:'Quem lava a loiça: ',
 connecting:'A ligar...',scan:'Lê o código para entrar',point:'Aponta a câmara do telemóvel ao quadrado.',goto:'ou vai a ',need2:'À espera de pelo menos 2 jogadores (com 3 ou mais é melhor)',capch:'Capitão: escolhe um jogo no telemóvel',noconn:'Sem ligação. Verifica a internet',
 name:'O teu nome no ecrã',face:'Escolhe a tua personagem',join:'Entrar na festa',youcap:'És o capitão',finding:'À procura da festa...',sure:'Confirma que a televisão mostra o código ',in:'Já estás dentro!',one:'À espera de mais um jogador.',pick:'Estão todos? Escolhe um jogo.',waitcap:'À espera que o capitão escolha um jogo.',reset:'Pôr os pontos a zero',change:'Mudar o nome ou a personagem',
 sent:'Enviado!',yours:'Chiu! Este é o teu',nextone:'Entras no próximo',look:'Olha para a televisão',waiting:'À espera de ',skip:'Não esperar mais',next:'Seguinte',more:'+30 segundos',end:'Acabar o jogo',real:'Essa é a resposta verdadeira! Escreve uma falsa.',send:'Enviar',undo:'Desfazer',done:'Pronto',lost:'Sem ligação à televisão. A ligar de novo...',
 tag:'Um jogo maluco para uma televisão e os telemóveis de todos.',isTV:'Este é o ecrã da televisão',joining:'Vais entrar? Escreve o código da televisão',joinb:'Entrar'
}};
export const GAMES=['party','fibs','snap','who','doodle','dash'];
let L='en';try{L=localStorage.getItem('ck_lang')||(/^pt/i.test(navigator.language)?'pt':'en')}catch(e){}
if(!T[L])L='en';
export const lang=()=>L,t=k=>T[L][k];
export const setLang=l=>{if(!T[l])return;L=l;document.documentElement.lang=l==='pt'?'pt-PT':'en';try{localStorage.setItem('ck_lang',l)}catch(e){}};
export const langBar=()=>`<div class="langs"><button type="button" data-l="en" class="${L==='en'?'on':''}">English</button><button type="button" data-l="pt" class="${L==='pt'?'on':''}">Português</button></div>`;
