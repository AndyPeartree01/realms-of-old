// NEAR: [question EN, question PT, answer]. SPY: topic then words, EN|PT.
export const NEAR=[
["How many bones does an adult human have?","Quantos ossos tem um adulto?",206],
["How many metres tall is the Eiffel Tower, including the antenna?","Quantos metros tem a Torre Eiffel, com a antena?",330],
["How many keys are on a standard piano?","Quantas teclas tem um piano normal?",88],
["In what year did the first iPhone go on sale?","Em que ano foi posto à venda o primeiro iPhone?",2007],
["How many dots are there on a pair of dice?","Quantas pintas têm dois dados ao todo?",42],
["How many gifts are given in total in the song The Twelve Days of Christmas?","Quantos presentes são dados ao todo na canção inglesa dos Doze Dias de Natal?",364],
["How many African countries are members of the United Nations?","Quantos países africanos são membros das Nações Unidas?",54],
["In what year did the Titanic sink?","Em que ano se afundou o Titanic?",1912],
["How many Earth days does Mars take to go round the Sun?","Quantos dias da Terra demora Marte a dar a volta ao Sol?",687],
["How many kilometres is a marathon, to the nearest kilometre?","Quantos quilómetros tem uma maratona, arredondando?",42],
["How many minutes are there in a day?","Quantos minutos tem um dia?",1440],
["How many metres high is Mount Everest?","Quantos metros de altura tem o Evereste?",8849],
["In what year was the first printed Christmas card made?","Em que ano foi feito o primeiro postal de Natal impresso?",1843],
["In what year did Portugal first win the men's football Euros?","Em que ano ganhou Portugal o seu primeiro Europeu de futebol masculino?",2016],
["At what temperature does water boil, in Fahrenheit?","A quantos graus Fahrenheit ferve a água?",212],
["How many capsules does the London Eye have?","Quantas cabines tem a roda London Eye, em Londres?",32],
["In what year was the first Harry Potter book published?","Em que ano saiu o primeiro livro do Harry Potter?",1997],
["In what year did a person first walk on the Moon?","Em que ano alguém andou na Lua pela primeira vez?",1969],
["About how many months is an elephant pregnant?","Cerca de quantos meses dura a gravidez de uma elefanta?",22],
["How many elements are in the periodic table?","Quantos elementos tem a tabela periódica?",118],
["In what year did the Berlin Wall fall?","Em que ano caiu o Muro de Berlim?",1989],
["How many tiles are in a standard double-six domino set?","Quantas peças tem um jogo de dominó normal?",28],
["How many squares are on a chessboard?","Quantas casas tem um tabuleiro de xadrez?",64],
["How many metres tall is the Statue of Liberty, from the ground to the torch?","Quantos metros tem a Estátua da Liberdade, do chão à tocha?",93]
];
const S=[
"Christmas|Natal;Snowman|Boneco de neve;Reindeer|Rena;Christmas tree|Árvore de Natal;Stocking|Meia de Natal;Turkey|Peru;Chimney|Chaminé;Star|Estrela;Elf|Duende",
"Animals|Animais;Penguin|Pinguim;Elephant|Elefante;Giraffe|Girafa;Shark|Tubarão;Hedgehog|Ouriço;Kangaroo|Canguru;Octopus|Polvo;Owl|Coruja",
"Food|Comida;Pizza|Pizza;Sushi|Sushi;Pancakes|Panquecas;Soup|Sopa;Cheese|Queijo;Hot dog|Cachorro-quente;Spaghetti|Esparguete;Popcorn|Pipocas",
"Places|Lugares;Beach|Praia;Hospital|Hospital;Airport|Aeroporto;Cinema|Cinema;Zoo|Jardim zoológico;School|Escola;Castle|Castelo;Supermarket|Supermercado",
"Jobs|Profissões;Firefighter|Bombeiro;Dentist|Dentista;Baker|Padeiro;Pilot|Piloto;Hairdresser|Cabeleireiro;Farmer|Agricultor;Astronaut|Astronauta;Plumber|Canalizador",
"In the house|Em casa;Sofa|Sofá;Toilet|Sanita;Fridge|Frigorífico;Mirror|Espelho;Shower|Chuveiro;Washing machine|Máquina de lavar;Pillow|Almofada;Stairs|Escadas",
"Getting around|Transportes;Bicycle|Bicicleta;Submarine|Submarino;Helicopter|Helicóptero;Train|Comboio;Tractor|Trator;Hot air balloon|Balão de ar quente;Skateboard|Skate;Ambulance|Ambulância",
"Sports|Desportos;Swimming|Natação;Football|Futebol;Skiing|Esqui;Boxing|Boxe;Tennis|Ténis;Golf|Golfe;Surfing|Surf;Darts|Dardos",
"Things you wear|Coisas para vestir;Scarf|Cachecol;Glasses|Óculos;Wedding dress|Vestido de noiva;Pyjamas|Pijama;Hat|Chapéu;Gloves|Luvas;Trainers|Ténis;Swimsuit|Fato de banho",
"Weather and nature|Tempo e natureza;Rainbow|Arco-íris;Volcano|Vulcão;Snow|Neve;Thunder|Trovão;Waterfall|Cascata;Desert|Deserto;Moon|Lua;Forest|Floresta"
];
export const SPY=S.map(l=>l.split(';').map(w=>w.split('|')));
