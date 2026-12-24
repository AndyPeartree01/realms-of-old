// TUNES: traditional melodies, all long out of copyright. title EN, title PT, seconds per beat, melody, bass
export const TUNES=[
["Silent Night","Noite Feliz",.42,"G4 1.5 A4 .5 G4 1 E4 3 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 B4 3 C5 2 C5 1 G4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3","C3 3 G3 3 C3 3 G3 3 G3 3 G3 3 C3 3 C3 3 F3 3 F3 3 C3 3 C3 3"],
["Jingle Bells","Jingle Bells",.27,"E4 1 E4 1 E4 2 E4 1 E4 1 E4 2 E4 1 G4 1 C4 1.5 D4 .5 E4 4 F4 1 F4 1 F4 1.5 F4 .5 F4 1 E4 1 E4 1 E4 .5 E4 .5 E4 1 D4 1 D4 1 E4 1 D4 2 G4 2",""],
["O Come All Ye Faithful","Adeste Fideles",.42,"G4 1 G4 2 D4 1 G4 1 A4 2 D4 2 B4 1 A4 1 B4 1 C5 1 B4 2 A4 1 G4 1 G4 2 F#4 1 E4 1 F#4 1 G4 1 A4 1 B4 1 F#4 2 E4 1.5 D4 .5 D4 3",""],
["Joy to the World","Alegria ao Mundo",.3,"C5 2 B4 1.5 A4 .5 G4 3 F4 1 E4 2 D4 2 C4 3 G4 1 A4 3 A4 1 B4 3 B4 1 C5 4","C3 4 C3 4 G3 4 C3 4 F3 4 G3 4 C3 4"],
["We Wish You a Merry Christmas","We Wish You a Merry Christmas",.36,"D4 1 G4 1 G4 .5 A4 .5 G4 .5 F#4 .5 E4 1 E4 1 E4 1 A4 1 A4 .5 B4 .5 A4 .5 G4 .5 F#4 1 D4 1 D4 1 B4 1 B4 .5 C5 .5 B4 .5 A4 .5 G4 1 E4 1 D4 .5 D4 .5 E4 1 A4 1 F#4 1 G4 2",""],
["Deck the Halls","Deck the Halls",.33,"G4 1.5 F4 .5 E4 1 D4 1 C4 1 D4 1 E4 1 C4 1 D4 .5 E4 .5 F4 .5 D4 .5 E4 1.5 D4 .5 C4 1 B3 1 C4 2","C3 2 C3 2 C3 2 C3 2 G3 2 C3 2 G3 2 C3 2"],
["O Christmas Tree","Ó Árvore de Natal",.5,"C4 .5 F4 .75 F4 .25 F4 1.5 G4 .5 A4 .75 A4 .25 A4 1.5 A4 .5 G4 .5 A4 .5 Bb4 1 E4 1 G4 1 F4 1",""],
["Angels We Have Heard on High (Gloria)","Gloria in Excelsis Deo",.4,"C5 2 D5 .5 C5 .5 Bb4 .5 A4 .5 Bb4 2 C5 .5 Bb4 .5 A4 .5 G4 .5 A4 2 Bb4 .5 A4 .5 G4 .5 F4 .5 G4 1.5 C4 .5 C4 2 F4 1 G4 1 A4 1 Bb4 1 A4 2 G4 2","F3 4 G3 4 F3 4 C3 4 F3 4 C3 4"],
["The First Noel","O Primeiro Natal",.42,"F#4 .5 E4 .5 D4 1.5 E4 .5 F#4 .5 G4 .5 A4 2 B4 .5 C#5 .5 D5 1 C#5 1 B4 1 A4 2 B4 .5 C#5 .5 D5 1 C#5 1 B4 1 A4 1 B4 1 C#5 1 D5 1 A4 1 G4 1 F#4 2",""],
["Carol of the Bells","Carol of the Bells",.34,"Bb4 1 A4 .5 Bb4 .5 G4 1 Bb4 1 A4 .5 Bb4 .5 G4 1 Bb4 1 A4 .5 Bb4 .5 G4 1 Bb4 1 A4 .5 Bb4 .5 G4 1","G3 3 F3 3 Eb3 3 D3 3"],
["Hark! The Herald Angels Sing","Eis dos Anjos a Harmonia",.4,"C4 1 F4 1 F4 1.5 E4 .5 F4 1 A4 1 A4 1 G4 1 C5 1 C5 1 C5 1.5 Bb4 .5 A4 1 G4 1 A4 2",""]
];
// SNAP2: Same Brain when both languages are playing. Choices, because typed answers would not match across languages.
const S=`Name something in a Christmas cracker|Diz uma coisa boa para pôr numa meia de Natal;Sweets|Doces;A toy|Um brinquedo;Socks|Meias;Chocolate|Chocolate;Money|Dinheiro;A joke|Uma piada
The worst present to unwrap|O pior presente para desembrulhar;Socks|Meias;A calculator|Uma calculadora;Soap|Sabonete;An iron|Um ferro de engomar;A diet book|Um livro de dietas;An empty box|Uma caixa vazia
The best Christmas food|A melhor comida de Natal;Turkey|Peru;Cod|Bacalhau;Roast potatoes|Batatas assadas;Chocolate|Chocolate;Christmas cake|Bolo-rei;Cheese|Queijo
A terrible pet|Um péssimo animal de estimação;Crocodile|Crocodilo;Elephant|Elefante;Snake|Cobra;Skunk|Doninha fedorenta;Shark|Tubarão;Mosquito|Mosquito
The best pizza topping|O melhor ingrediente de pizza;Extra cheese|Mais queijo;Pepperoni|Pepperoni;Ham|Fiambre;Pineapple|Ananás;Mushrooms|Cogumelos;Tuna|Atum
What would you take to a desert island?|O que levarias para uma ilha deserta?;A phone|Um telemóvel;A knife|Uma faca;A boat|Um barco;Water|Água;A friend|Um amigo;A pillow|Uma almofada
What is a snowman most scared of?|De que tem mais medo um boneco de neve?;The sun|O sol;A dog|Um cão;A rabbit|Um coelho;A hairdryer|Um secador de cabelo;Children|Crianças;Summer|O verão
What do you lose most often?|O que perdes mais vezes?;Keys|As chaves;Phone|O telemóvel;Remote control|O comando da TV;Socks|As meias;Glasses|Os óculos;Patience|A paciência
The best superpower|O melhor superpoder;Flying|Voar;Being invisible|Ser invisível;Stopping time|Parar o tempo;Reading minds|Ler pensamentos;Super strength|Superforça;Eating without getting full|Comer sem ficar cheio
The best holiday|As melhores férias;Beach|Praia;Snow|Neve;Theme park|Parque de diversões;Camping|Campismo;Big city|Cidade grande;My own sofa|O meu sofá
The most annoying sound|O som mais irritante;Alarm clock|Despertador;Snoring|Ressonar;Loud chewing|Mastigar alto;A mosquito|Um mosquito;A crying baby|Um bebé a chorar;Fork on a plate|Garfo no prato
The worst job|O pior trabalho;Cleaning toilets|Limpar sanitas;Dentist|Dentista;Tax collector|Cobrador de impostos;Lion tamer|Domador de leões;Santa's reindeer|Rena do Pai Natal;Cooking at Christmas|Cozinhar no Natal
The first thing you do on Christmas morning|A primeira coisa na manhã de Natal;Open presents|Abrir presentes;Coffee|Café;Eat chocolate|Comer chocolate;Go back to sleep|Voltar a dormir;Hug someone|Abraçar alguém;Look at the phone|Ver o telemóvel
Where is the best place to hide presents?|Onde se escondem melhor os presentes?;Wardrobe|Guarda-fatos;Under the bed|Debaixo da cama;The car|No carro;The attic|No sótão;The washing machine|Na máquina de lavar;At a friend's house|Em casa de um amigo
The best name for a goose|O melhor nome para um ganso;Gary|Gary;Maria|Maria;Napoleon|Napoleão;Princess|Princesa;Dinner|Jantar;Cristiano|Cristiano
A good excuse for being late|Uma boa desculpa para o atraso;Traffic|O trânsito;I overslept|Adormeci;The dog|O cão;I got lost|Perdi-me;Wrong day|Enganei-me no dia;Aliens|Extraterrestres
The smelliest thing|A coisa mais malcheirosa;Old cheese|Queijo velho;Feet|Pés;Nappies|Fraldas;Fish|Peixe;Rubbish bin|Caixote do lixo;Brussels sprouts|Couves-de-bruxelas
What does Santa do on 26 December?|O que faz o Pai Natal a 26 de dezembro?;Sleeps|Dorme;Goes to the beach|Vai à praia;Eats leftovers|Come os restos;Goes on a diet|Começa a dieta;Watches films|Vê filmes;Starts again|Começa tudo outra vez`;
export const SNAP2=S.split('\n').map(l=>{const p=l.split(';').map(x=>x.split('|'));return[p[0],p.slice(1)]});
