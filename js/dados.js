/* =========================================================
   CONTEÚDO — notícias reais (set/out 2026), resumidas, com fonte.
   Imagens: fotos temáticas do Unsplash (ilustrativas).
   ========================================================= */
const U = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fm=webp&fit=crop&w=${w}&q=62`;
const IMG = {
  esports: '1542751371-adc38448a05e', neon: '1538481199705-c710c4e965fc', retro: '1550745165-9bc0b252726f',
  pad: '1493711662062-fa541adb3fc8', setup: '1552820728-8b83bb6b773f', ps: '1605901309584-818e25960a8f',
  arena: '1560253023-3ec5d502959f', console: '1612287230202-1ff1d85d1bdf', vr: '1622979135225-d2ba269cf1ac',
  city: '1478760329108-5c3ed9d495a0', dark: '1518709268805-4e9042af9f23', seats: '1489599849927-2ee91cede3ba',
  theater: '1536440136628-849c177e76a1', camera: '1485846234645-a62644f84728', projector: '1478720568477-152d9b164e26',
  rows: '1517604931442-7e0c8ed2963c', reel: '1535016120720-40c646be5580', space: '1446776811953-b23d57bd21aa',
  stars: '1534447677768-be436bb09401', tokyo: '1540959733332-eab4deabeeaf', stream: '1574375927938-d5a98e8ffe85',
  office: '1497366216548-37526070297c', chip: '1518770660439-4636190af475', cinema: '1440404653325-ab127d49abc1',
};
const SRC = {
  deadline: ['Deadline', 'https://deadline.com/2026/09/box-office-resident-evil-1237107316/'],
  boxUS: ['Wikipedia', 'https://en.wikipedia.org/wiki/List_of_2026_box_office_number-one_films_in_the_United_States'],
  gta: ['TechRadar', 'https://www.techradar.com/gaming/gta-6-is-locked-in-for-november-19-2026-according-to-take-two-interactive-despite-delay-rumors-and-marketing-starts-soon'],
  wolv: ['Wikipedia', "https://en.wikipedia.org/wiki/Marvel's_Wolverine"],
  semana: ['Game Overdrive', 'https://gameoverdrive.com.br/lancamentos-games-semana-28-setembro-3-outubro-2026/'],
  g2026: ['Wikipedia', 'https://en.wikipedia.org/wiki/2026_in_video_games'],
  outubro: ['Showmetech', 'https://www.showmetech.com.br/lancamentos-do-cinema-em-outubro-de-2026/'],
  outG: ['Jornal dos Jogos', 'https://newsletter.jornaldosjogos.com.br/p/lancamentos-de-outubro-de-2026-nos'],
  setG: ['Showmetech', 'https://www.showmetech.com.br/jogos-que-chegam-em-setembro-de-2026/'],
  boxBR: ['Wikipedia', 'https://en.wikipedia.org/wiki/List_of_2026_box_office_number-one_films_in_Brazil'],
  numbers: ['The Numbers', 'https://www.the-numbers.com/weekend-box-office-chart'],
};
const N = (cat, id, date, author, img, src, title, sum) => ({ cat, id, date, author, img: U(IMG[img], 800), big: U(IMG[img], 1400), src: SRC[src], title, sum });

const NEWS = [
  // --- hero ---
  N('Cinema', 're', '21 set 2026', 'Rafael Cunha', 'dark', 'deadline', 'Resident Evil de Zach Cregger estreia com US$ 60 milhões e bate recorde da franquia', 'O reboot somou US$ 108 milhões no mundo no fim de semana de estreia, bem acima da projeção de US$ 40 milhões nos EUA. Tem 96% no Rotten Tomatoes.'),
  N('Games', 'gta', '26 set 2026', 'Marina Toledo', 'city', 'gta', 'GTA 6 mantido para 19 de novembro, com pré-download a partir do dia 12', 'A Take-Two reafirmou a data para PS5 e Xbox Series X|S.'),
  N('Cinema', 'spidey', '21 set 2026', 'Helena Prado', 'theater', 'boxUS', 'Homem-Aranha: Um Novo Dia vira a maior bilheteria da história nos EUA', 'O filme passou Star Wars: O Despertar da Força no ranking doméstico.'),
  // --- Games (seção A) ---
  N('Games', 'wolv', '16 set 2026', 'Marina Toledo', 'ps', 'wolv', "Marvel's Wolverine chega ao PS5 com críticas favoráveis", 'A aventura da Insomniac saiu em 15 de setembro, exclusiva de PS5, sem versão de PS4 e sem Xbox confirmado.'),
  N('Games', 'witcher', '29 set 2026', 'Thiago Lins', 'stars', 'semana', 'The Witcher 3 Remastered sai como upgrade gratuito, e as DLCs também ficam grátis', 'Quem tem o jogo base recebe a nova versão e as expansões Hearts of Stone e Blood and Wine sem pagar nada.'),
  N('Games', 'gears', '28 set 2026', 'Diego Araújo', 'arena', 'semana', 'Gears of War: E-Day abre acesso antecipado em 1º de outubro', 'O lançamento completo é no dia 6. A história se passa 14 anos antes do primeiro Gears, no início da invasão Locust.'),
  N('Games', 'ace', '28 set 2026', 'Diego Araújo', 'space', 'semana', 'Ace Combat 8: Wings of Theve decola em 2 de outubro', 'O combate aéreo arcade chega a PS5, Xbox Series X|S e PC, com campanha solo e multiplayer.'),
  N('Games', 'pbz', '27 set 2026', 'Thiago Lins', 'neon', 'outG', 'Phantom Blade Zero chega em 29 de outubro com duelos em alta velocidade', 'O assassino Soul busca vingança em combates rápidos de lâmina e esquiva. Lançamento para PS5 e PC.'),
  N('Games', 'tgs', '21 set 2026', 'Camila Reis', 'tokyo', 'g2026', 'Tufão Dujuan encurta a Tokyo Game Show 2026', 'A feira aconteceu de 17 a 20 de setembro em Chiba. A programação do dia 21 foi cancelada.'),
  N('Games', 'control', '24 set 2026', 'Thiago Lins', 'esports', 'setG', 'CONTROL Resonant chega com Dylan Faden e combate corpo a corpo', 'A Remedy leva a série para o RPG de ação: Dylan enfrenta uma crise paranatural que engole Manhattan. Saiu para PS5, Xbox Series X|S e PC.'),
  N('Games', 'shtown', '24 set 2026', 'Camila Reis', 'dark', 'setG', 'Silent Hill: Townfall troca a névoa da cidade pela da ilha de St. Amelia', 'Terror psicológico em primeira pessoa ambientado em 1996, com Simon Ordell em busca de respostas. Disponível para PS5 e PC.'),
  N('Games', 'sonic', '22 set 2026', 'Diego Araújo', 'retro', 'g2026', 'Sega quase encerrou Sonic, e o primeiro filme salvou a franquia', 'Takashi Iizuka, chefe do Sonic Team, contou que a Sega planejava parar a série, mas voltou atrás após o sucesso do filme da Paramount.'),
  N('Games', 'fe', '17 set 2026', 'Marina Toledo', 'pad', 'setG', 'Fire Emblem: Fortune’s Weave estreia como exclusivo do Switch 2', 'Quatro protagonistas se cruzam nos Jogos Heroicos do Império de Dagda, no meio de uma conspiração com viagem no tempo.'),
  N('Games', 'onimusha', '4 set 2026', 'Diego Araújo', 'tokyo', 'setG', 'Onimusha: Way of the Sword coloca Miyamoto Musashi contra demônios em Kyoto', 'A Capcom revive a série em uma Kyoto da era Edo tomada pelo Miasma. Saiu para PS5, Xbox Series X|S, Switch 2 e PC.'),
  N('Games', 'moon', '2 set 2026', 'Thiago Lins', 'stream', 'setG', 'Moonlighter 2: The Endless Vault mistura masmorra e gestão de loja', 'Will reabre o negócio e explora mundos interdimensionais atrás de relíquias. Disponível em PS5, Xbox Series X|S, Switch 2 e PC.'),
  // --- Cinema (seção B) ---
  N('Cinema', 'sf', '25 set 2026', 'Helena Prado', 'rows', 'outubro', 'Filme de Street Fighter estreia nos cinemas brasileiros em 15 de outubro', 'Andrew Koji, Noah Centineo e Callina Liang lideram a adaptação da franquia da Capcom.'),
  N('Cinema', 'encore', '28 set 2026', 'Rafael Cunha', 'seats', 'boxUS', 'Relançamento de Vingadores: Ultimato lidera a bilheteria americana', 'Com US$ 26,1 milhões, foi o primeiro relançamento a chegar ao topo desde O Rei Leão em 3D, em 2011.'),
  N('Cinema', 'sorkin', '25 set 2026', 'Helena Prado', 'camera', 'outubro', 'Aaron Sorkin volta ao Facebook em O Outro Lado das Redes', 'Baseado em fatos reais, o filme complementa A Rede Social e estreia em 15 de outubro.'),
  N('Cinema', 'magic', '14 set 2026', 'Rafael Cunha', 'cinema', 'boxUS', 'Da Magia à Sedução 2 abre a temporada de outono no topo', 'A continuação com Sandra Bullock e Nicole Kidman estreou em 1º lugar nos EUA, com US$ 30 milhões.'),
  N('Cinema', 'klara', '25 set 2026', 'Bia Nogueira', 'projector', 'outubro', 'Klara e o Sol, de Taika Waititi, fecha outubro nos cinemas', 'O drama sobre uma garota robô criada para combater a solidão estreia em 29 de outubro.'),
  N('Cinema', 'clayface', '25 set 2026', 'Bia Nogueira', 'reel', 'outubro', 'Cara-de-Barro leva o terror a Gotham em 22 de outubro', 'O filme acompanha a criatura de argila que ronda Gotham como inimiga, ou aliada, do Batman.'),
  N('Cinema', 'rebox', '28 set 2026', 'Rafael Cunha', 'stars', 'numbers', 'Resident Evil passa de US$ 100 milhões nos EUA em dez dias', 'No segundo fim de semana, o terror de Zach Cregger faturou US$ 23 milhões e ficou em 2º lugar, atrás apenas do relançamento de Ultimato.'),
  N('Cinema', 'amiga', '22 set 2026', 'Bia Nogueira', 'seats', 'boxBR', 'Minha Melhor Amiga emplaca três fins de semana no topo da bilheteria brasileira', 'O filme tirou a liderança do Homem-Aranha no início de setembro e segurou o 1º lugar até o dia 20.'),
  N('Cinema', 'aranhabr', '1 set 2026', 'Helena Prado', 'rows', 'boxBR', 'Homem-Aranha: Um Novo Dia domina agosto nos cinemas do Brasil', 'O filme liderou cinco fins de semana seguidos no país, com US$ 23,8 milhões só na estreia.'),
  // --- Tecnologia (seção C) ---
  N('Tecnologia', 'frame', '18 set 2026', 'Lucas Mendes', 'vr', 'g2026', 'Valve lança o Steam Frame, seu novo headset de realidade virtual', 'O headset chegou às lojas em 18 de setembro, menos de três meses depois da Steam Machine, e amplia a aposta da Valve em hardware próprio.'),
  N('Tecnologia', 'machine', '29 jun 2026', 'Lucas Mendes', 'setup', 'g2026', 'Steam Machine chega às lojas e a Valve volta ao hardware de sala', 'O PC em formato de console foi lançado em 29 de junho e leva a biblioteca da Steam direto para a TV.'),
  N('Tecnologia', 'disc', '1 jul 2026', 'Camila Reis', 'console', 'g2026', 'Sony vai parar de fabricar discos de PlayStation até 2028', 'Novos jogos deixam de sair em mídia física até janeiro de 2028. As lojas digitais do PS3 e do PS Vita fecham até julho de 2027.'),
  N('Tecnologia', 'ea', '4 ago 2026', 'Camila Reis', 'office', 'g2026', 'Concluída a compra bilionária da Electronic Arts por US$ 55 bilhões', 'A aquisição alavancada foi liderada por um grupo de investidores encabeçado pelo PIF, o fundo soberano da Arábia Saudita.'),
  N('Tecnologia', 'xbox', '6 jul 2026', 'Lucas Mendes', 'chip', 'g2026', 'Microsoft anuncia 3.200 demissões no Xbox, e Double Fine volta a ser independente', 'São 1.600 cortes imediatos e outros 1.600 ao longo de um ano. Double Fine e Compulsion ficam independentes; Undead Labs e Ninja Theory foram vendidas.'),
  N('Tecnologia', 'switch', '6 jul 2026', 'Camila Reis', 'pad', 'g2026', 'Nintendo tira o Switch original de linha na Europa', 'A decisão acompanha as regras europeias de direito ao reparo: o Switch 2 ganha revisões com bateria substituível pelo usuário.'),
  N('Tecnologia', 'skg', '16 jun 2026', 'Lucas Mendes', 'office', 'g2026', 'Comissão Europeia não vai legislar sobre o Stop Killing Games', 'Em vez de lei, o órgão recomendou que as publicadoras adotem boas práticas voluntárias para jogos que perdem os servidores.'),
  N('Tecnologia', 'spencer', '20 fev 2026', 'Lucas Mendes', 'chip', 'g2026', 'Phil Spencer se aposenta, e Asha Sharma assume o comando do Xbox', 'A executiva vem da área de IA da Microsoft. Matt Booty foi promovido a diretor de conteúdo, e Sarah Bond deixou a empresa.'),
];
const byId = Object.fromEntries(NEWS.map(n => [n.id, n]));
const HERO = ['re', 'gta', 'spidey'].map(id => byId[id]);
// as 6 primeiras aparecem direto; o resto abre no botão "Ver mais"
const LISTS = {
  games: ['witcher', 'gears', 'ace', 'sonic', 'pbz', 'tgs', 'shtown', 'fe', 'onimusha', 'moon'].map(id => byId[id]),
  cinema: ['rebox', 'encore', 'sf', 'sorkin', 'amiga', 'clayface', 'klara', 'magic', 'aranhabr'].map(id => byId[id]),
  tec: ['frame', 'xbox', 'ea', 'disc', 'machine', 'switch', 'skg', 'spencer'].map(id => byId[id]),
};
const DUO = [byId.control, byId.wolv];
const TICKER = ['re', 'gta', 'witcher', 'rebox', 'gears', 'spidey', 'sonic', 'sf', 'ace', 'encore', 'control'].map(id => byId[id]);

// Agenda de lançamentos (datas de estreia no Brasil)
const AGENDA = [
  { date: '2026-10-01', cat: 'Games', title: 'Gears of War: E-Day', note: 'Acesso antecipado · lançamento em 6/10', src: 'semana' },
  { date: '2026-10-02', cat: 'Games', title: 'Ace Combat 8: Wings of Theve', note: 'PS5, Xbox Series X|S e PC', src: 'semana' },
  { date: '2026-10-15', cat: 'Cinema', title: 'Street Fighter', note: 'Estreia nos cinemas', src: 'outubro' },
  { date: '2026-10-15', cat: 'Cinema', title: 'O Outro Lado das Redes', note: 'Estreia nos cinemas', src: 'outubro' },
  { date: '2026-10-20', cat: 'Cinema', title: 'Cyberpunk: Edgerunners 2', note: 'Série anime na Netflix', src: 'g2026' },
  { date: '2026-10-22', cat: 'Cinema', title: 'Cara-de-Barro', note: 'Estreia nos cinemas', src: 'outubro' },
  { date: '2026-10-29', cat: 'Games', title: 'Phantom Blade Zero', note: 'PS5 e PC', src: 'outG' },
  { date: '2026-10-29', cat: 'Cinema', title: 'Klara e o Sol', note: 'Estreia nos cinemas', src: 'outubro' },
  { date: '2026-11-12', cat: 'Games', title: 'GTA 6: pré-download', note: 'PS5 e Xbox Series X|S', src: 'gta' },
  { date: '2026-11-19', cat: 'Games', title: 'Grand Theft Auto VI', note: 'PS5 e Xbox Series X|S', src: 'gta' },
];
