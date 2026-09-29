/* =========================================================
   JANVERSE — conteúdo
   Notícias: fatos reais (set/out 2026), resumidos com fonte.
   Imagens: fotos temáticas do Unsplash (não são imagens oficiais).
   ========================================================= */
(() => {
  const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fm=webp&fit=crop&w=${w}&q=72`;
  const P = {
    esports: '1542751371-adc38448a05e', controller: '1511512578047-dfb367046420', neon: '1538481199705-c710c4e965fc',
    retro: '1550745165-9bc0b252726f', pad: '1493711662062-fa541adb3fc8', setup: '1552820728-8b83bb6b773f',
    ps: '1605901309584-818e25960a8f', arena: '1560253023-3ec5d502959f', console: '1612287230202-1ff1d85d1bdf',
    vr: '1622979135225-d2ba269cf1ac', city: '1478760329108-5c3ed9d495a0', dark: '1518709268805-4e9042af9f23',
    seats: '1489599849927-2ee91cede3ba', theater: '1536440136628-849c177e76a1', camera: '1485846234645-a62644f84728',
    projector: '1478720568477-152d9b164e26', cinema: '1440404653325-ab127d49abc1', rows: '1517604931442-7e0c8ed2963c',
    reel: '1535016120720-40c646be5580', tv: '1593784991095-a205069470b6', stream: '1574375927938-d5a98e8ffe85',
    remote: '1522869635100-9f4c5e86aa37', space: '1446776811953-b23d57bd21aa', stars: '1534447677768-be436bb09401',
    tokyo: '1540959733332-eab4deabeeaf', studio: '1598488035139-bdbb2231ce04', mic: '1590602847861-f357a9332bbc',
  };
  const img = (k, w) => U(P[k], w);

  const S = {
    deadline: { name: 'Deadline', url: 'https://deadline.com/2026/09/box-office-resident-evil-1237107316/' },
    variety: { name: 'Variety', url: 'https://variety.com/2026/film/box-office/resident-evil-box-office-zach-cregger-reboot-opening-weekend-record-breaking-1236867659/' },
    boxUS: { name: 'Wikipedia — Bilheteria EUA 2026', url: 'https://en.wikipedia.org/wiki/List_of_2026_box_office_number-one_films_in_the_United_States' },
    gta: { name: 'TechRadar', url: 'https://www.techradar.com/gaming/gta-6-is-locked-in-for-november-19-2026-according-to-take-two-interactive-despite-delay-rumors-and-marketing-starts-soon' },
    wolverine: { name: 'Wikipedia', url: "https://en.wikipedia.org/wiki/Marvel's_Wolverine" },
    semana: { name: 'Game Overdrive', url: 'https://gameoverdrive.com.br/lancamentos-games-semana-28-setembro-3-outubro-2026/' },
    games2026: { name: 'Wikipedia — 2026 nos games', url: 'https://en.wikipedia.org/wiki/2026_in_video_games' },
    outubro: { name: 'Showmetech', url: 'https://www.showmetech.com.br/lancamentos-do-cinema-em-outubro-de-2026/' },
    outGames: { name: 'Jornal dos Jogos', url: 'https://newsletter.jornaldosjogos.com.br/p/lancamentos-de-outubro-de-2026-nos' },
  };

  const news = [
    {
      id: 're', cat: 'Cinema', date: '21 set 2026', read: 4, img: img('dark'), src: [S.deadline, S.variety],
      title: 'Resident Evil de Zach Cregger estreia com US$ 60 milhões e bate recorde da franquia',
      excerpt: 'O reboot da Sony superou a projeção inicial de US$ 40 milhões nos EUA e somou US$ 108 milhões no mundo no fim de semana de estreia. O melhor começo anterior da série era de Resident Evil 4: Recomeço (2010), com US$ 26 milhões. A crítica também aprovou: 96% no Rotten Tomatoes e nota B+ no CinemaScore.',
    },
    {
      id: 'gta', cat: 'Games', date: '26 set 2026', read: 3, img: img('city'), src: [S.gta],
      title: 'GTA 6 mantido para 19 de novembro, com pré-download a partir do dia 12',
      excerpt: 'A Take-Two reafirmou a data de GTA 6 para PS5 e Xbox Series X|S. A pré-venda abriu em 25 de junho, e quem comprar a versão digital poderá baixar o jogo com uma semana de antecedência.',
    },
    {
      id: 'wolv', cat: 'Games', date: '16 set 2026', read: 5, img: img('ps'), src: [S.wolverine],
      title: "Marvel's Wolverine chega ao PS5 com críticas favoráveis",
      excerpt: 'A aventura da Insomniac saiu em 15 de setembro, exclusiva de PlayStation 5, sem versão de PS4 e sem Xbox confirmado. A recepção da crítica foi, no geral, positiva.',
    },
    {
      id: 'spidey', cat: 'Cinema', date: '21 set 2026', read: 3, img: img('theater'), src: [S.boxUS],
      title: 'Homem-Aranha: Um Novo Dia passa O Despertar da Força e vira a maior bilheteria da história nos EUA',
      excerpt: 'O filme estreou com US$ 360 milhões, a maior abertura de 2026, e liderou por semanas. Agora ultrapassou Star Wars: O Despertar da Força no ranking doméstico de todos os tempos.',
    },
    {
      id: 'witcher', cat: 'Games', date: '29 set 2026', read: 3, img: img('stars'), src: [S.semana],
      title: 'The Witcher 3 Remastered sai hoje como upgrade gratuito, e as DLCs também ficam grátis',
      excerpt: 'A nova versão chega a PS5, Xbox Series X|S, PC e Switch 2 com melhorias visuais e de jogabilidade. Quem tem o jogo base também recebe as expansões Hearts of Stone e Blood and Wine.',
    },
    {
      id: 'gears', cat: 'Games', date: '28 set 2026', read: 4, img: img('arena'), src: [S.semana, S.outGames],
      title: 'Gears of War: E-Day abre acesso antecipado em 1º de outubro; lançamento completo é dia 6',
      excerpt: 'O novo Gears volta 14 anos antes do primeiro jogo e acompanha Marcus Fenix e Dom Santiago no início da invasão Locust. Sai para Xbox Series X|S e PC.',
    },
    {
      id: 'tgs', cat: 'Games', date: '21 set 2026', read: 2, img: img('tokyo'), src: [S.games2026],
      title: 'Tufão Dujuan encurta a Tokyo Game Show 2026',
      excerpt: 'A feira aconteceu de 17 a 20 de setembro no Makuhari Messe, em Chiba. A programação do dia 21 foi cancelada por causa da chegada prevista do tufão.',
    },
    {
      id: 'frame', cat: 'Tecnologia', date: '18 set 2026', read: 3, img: img('vr'), src: [S.games2026],
      title: 'Valve lança o Steam Frame e amplia sua família de hardware',
      excerpt: 'O Steam Frame chegou em 18 de setembro, poucos meses depois do Steam Machine, lançado em 29 de junho.',
    },
    {
      id: 'sf', cat: 'Cinema', date: '25 set 2026', read: 3, img: img('rows'), src: [S.outubro],
      title: 'Filme de Street Fighter estreia nos cinemas brasileiros em 15 de outubro',
      excerpt: 'A adaptação da franquia da Capcom traz Andrew Koji, Noah Centineo e Callina Liang num torneio de luta com uma conspiração ligada ao passado dos lutadores.',
    },
    {
      id: 'encore', cat: 'Cinema', date: '28 set 2026', read: 2, img: img('seats'), src: [S.boxUS],
      title: 'Relançamento de Vingadores: Ultimato lidera a bilheteria americana',
      excerpt: 'Com US$ 26,1 milhões, Avengers: Endgame Encore foi o primeiro relançamento a chegar ao topo desde O Rei Leão em 3D, em 2011.',
    },
    {
      id: 'ace', cat: 'Games', date: '28 set 2026', read: 2, img: img('space'), src: [S.semana],
      title: 'Ace Combat 8: Wings of Theve decola em 2 de outubro',
      excerpt: 'O combate aéreo arcade da Bandai Namco chega a PS5, Xbox Series X|S e PC, com campanha solo e multiplayer. A edição Deluxe libera o jogo três dias antes.',
    },
    {
      id: 'sorkin', cat: 'Cinema', date: '25 set 2026', read: 3, img: img('camera'), src: [S.outubro],
      title: 'Aaron Sorkin volta ao Facebook em O Outro Lado das Redes',
      excerpt: 'O filme, que estreia em 15 de outubro no Brasil, é baseado em fatos reais e funciona como história complementar a A Rede Social.',
    },
    {
      id: 'disc', cat: 'Games', date: '1 jul 2026', read: 4, img: img('console'), src: [S.games2026],
      title: 'Sony vai parar de fabricar discos de PlayStation até 2028',
      excerpt: 'A empresa também anunciou que as lojas digitais de PS3 e PS Vita saem do ar em julho de 2027. É um marco na transição para o digital.',
    },
    {
      id: 'pbz', cat: 'Games', date: '27 set 2026', read: 2, img: img('neon'), src: [S.outGames],
      title: 'Phantom Blade Zero chega em 29 de outubro com duelos em alta velocidade',
      excerpt: 'No jogo, o assassino Soul busca vingança em combates rápidos de lâmina e esquiva. Lançamento para PS5 e PC.',
    },
  ];

  const byId = Object.fromEntries(news.map(n => [n.id, n]));

  window.JV = {
    news,
    ticker: ['re', 'gta', 'witcher', 'gears', 'spidey', 'tgs', 'sf', 'ace'].map(id => byId[id]),
    featured: { big: byId.re, mid: [byId.gta, byId.wolv], strip: byId.spidey },
    latest: ['witcher', 'gears', 'encore', 'ace', 'sf', 'tgs', 'frame', 'sorkin', 'pbz', 'disc'].map(id => byId[id]),

    icons: [
      { name: 'Mario', origin: 'Donkey Kong', year: 1981, medium: 'Games', img: img('retro', 700), line: 'O encanador que virou o rosto de um meio inteiro.' },
      { name: 'Darth Vader', origin: 'Star Wars', year: 1977, medium: 'Cinema', img: img('space', 700), line: 'A respiração mais famosa da história do cinema.' },
      { name: 'Lara Croft', origin: 'Tomb Raider', year: 1996, medium: 'Games', img: img('dark', 700), line: 'Arqueóloga, aventureira e pioneira do protagonismo feminino nos jogos.' },
      { name: 'Ellen Ripley', origin: 'Alien, o 8º Passageiro', year: 1979, medium: 'Cinema', img: img('city', 700), line: 'Redefiniu a heroína de ação no espaço profundo.' },
      { name: 'Master Chief', origin: 'Halo: Combat Evolved', year: 2001, medium: 'Games', img: img('arena', 700), line: 'O supersoldado que definiu o tiro em primeira pessoa no console.' },
      { name: 'Indiana Jones', origin: 'Os Caçadores da Arca Perdida', year: 1981, medium: 'Cinema', img: img('projector', 700), line: 'Chapéu, chicote e a aventura em estado puro.' },
      { name: 'Link', origin: 'The Legend of Zelda', year: 1986, medium: 'Games', img: img('stars', 700), line: 'Heroísmo silencioso e o nascimento do mundo aberto.' },
      { name: 'Sonic', origin: 'Sonic the Hedgehog', year: 1991, medium: 'Games', img: img('neon', 700), line: 'Velocidade e atitude, o mascote que desafiou a Nintendo.' },
    ],

    memories: [
      { decade: '1890', year: 1895, cat: 'Cinema', img: img('projector', 800), title: 'Os Lumière e a primeira sessão paga', text: 'Em 28 de dezembro de 1895, em Paris, os irmãos Lumière exibem filmes para um público pagante. É o marco de nascimento do cinema como espetáculo.' },
      { decade: '1900', year: 1902, cat: 'Cinema', img: img('stars', 800), title: 'Viagem à Lua', text: 'Georges Méliès leva truques de mágica para a tela e cria o primeiro grande filme de ficção científica.' },
      { decade: '1920', year: 1927, cat: 'Cinema', img: img('theater', 800), title: 'O cinema aprende a falar', text: 'O Cantor de Jazz populariza o som sincronizado, e em poucos anos o cinema mudo sai de cena.' },
      { decade: '1930', year: 1939, cat: 'Cinema', img: img('seats', 800), title: 'A explosão do Technicolor', text: 'O Mágico de Oz faz da cor um espetáculo narrativo: o sépia do Kansas dá lugar ao mundo colorido de Oz.' },
      { decade: '1950', year: 1958, cat: 'Games', img: img('retro', 800), title: 'Tennis for Two', text: 'Num laboratório americano, William Higinbotham cria num osciloscópio um dos primeiros jogos eletrônicos interativos.' },
      { decade: '1960', year: 1962, cat: 'Games', img: img('space', 800), title: 'Spacewar!', text: 'Estudantes do MIT programam um duelo de naves no computador PDP-1, a semente dos jogos de computador.' },
      { decade: '1970', year: 1972, cat: 'Games', img: img('pad', 800), title: 'Pong e Star Wars', text: 'Pong leva o videogame aos bares e às salas de estar. Em 1977, Star Wars inaugura a era dos blockbusters de efeitos especiais.' },
      { decade: '1980', year: 1985, cat: 'Games', img: img('controller', 800), title: 'Super Mario Bros.', text: 'Depois do crash de 1983, o NES e Super Mario Bros. reerguem a indústria de consoles.' },
      { decade: '1990', year: 1995, cat: 'Cinema', img: img('camera', 800), title: 'Toy Story e PlayStation', text: 'Toy Story é o primeiro longa totalmente feito em computação gráfica. No mesmo ano, o PlayStation chega ao Ocidente e populariza o 3D nos games.' },
      { decade: '2000', year: 2009, cat: 'Cinema', img: img('reel', 800), title: 'Avatar e o 3D digital', text: 'James Cameron une captura de performance e projeção 3D digital, e Avatar se torna a maior bilheteria da história.' },
      { decade: '2010', year: 2013, cat: 'Tecnologia', img: img('stream', 800), title: 'A era do streaming', text: 'Com as séries originais do streaming, a forma de lançar e consumir histórias muda de vez, enquanto games como serviço dominam o mercado.' },
      { decade: 'Hoje', year: 2026, cat: 'Games', img: img('vr', 800), title: 'Nuvem, digital e novas máquinas', text: 'A Sony anuncia o fim dos discos, a Valve lança Steam Machine e Steam Frame, e adaptações de games lotam os cinemas.' },
    ],

    tech: [
      { key: 'ray', size: 'big', title: 'Ray tracing: a luz que se comporta como luz', text: 'Em vez de simular reflexos e sombras com truques, a GPU traça o caminho dos raios de luz. Por isso reflexos em poças e vidros parecem de cinema, a um custo alto de processamento.', read: 6, img: img('neon', 1100) },
      { key: 'mocap', title: 'Captura de performance', text: 'Marcadores e câmeras registram corpo e rosto dos atores para dar vida a personagens digitais.', read: 4 },
      { key: 'fps', title: '24 fps × 60 fps', text: 'Por que o cinema mantém 24 quadros por segundo e os games buscam 60 ou mais.', read: 5 },
      { key: 'hdr', title: 'HDR de verdade', text: 'Brilho, contraste e cor: o que muda com HDR10 e Dolby Vision.', read: 4 },
      { key: 'engine', title: 'Motores gráficos no set', text: 'Motores de jogos já renderizam cenários em telões de LED durante as filmagens, a chamada produção virtual.', read: 5 },
      { key: 'imax', title: 'IMAX 70 mm', text: 'O formato gigante que diretores disputam para filmar seus épicos.', read: 4 },
    ],

    guide: [
      { title: 'Ative o Modo Jogo da sua TV', text: 'Ele desliga o processamento de imagem que causa atraso nos comandos. Em muitas TVs, a latência cai pela metade.', read: 3 },
      { title: 'Calibre o HDR do console uma vez, do jeito certo', text: 'Use a ferramenta de calibração do sistema e ajuste o brilho máximo até o símbolo quase sumir.', read: 4 },
      { title: 'Ventilação e poeira: o inimigo silencioso', text: 'Deixe espaço atrás do console e limpe as entradas de ar a cada poucos meses para evitar superaquecimento.', read: 3 },
      { title: 'SSD extra: como escolher e instalar', text: 'Veja velocidade mínima, dissipador e capacidade para não ficar apagando jogos.', read: 5 },
      { title: 'Som que imerge: fone ou soundbar?', text: 'Áudio espacial, 5.1 e quando vale mais a pena investir no som do que na tela.', read: 4 },
      { title: 'Cinema em casa: distância e posição da tela', text: 'Uma regra simples para escolher o tamanho da TV ou do projetor para a sua sala.', read: 3 },
    ],

    videos: [
      { title: 'Resident Evil (2026): trailer oficial', meta: 'Cinema · Trailer', dur: '2:34', img: img('dark', 900), q: 'Resident Evil 2026 trailer oficial' },
      { title: 'GTA 6: todos os trailers', meta: 'Games · Trailer', dur: '3:12', img: img('city', 900), q: 'GTA 6 trailer' },
      { title: "Marvel's Wolverine: gameplay", meta: 'Games · Gameplay', dur: '8:45', img: img('ps', 900), q: "Marvel's Wolverine gameplay" },
      { title: 'Street Fighter: o filme, trailer', meta: 'Cinema · Trailer', dur: '2:10', img: img('rows', 900), q: 'Street Fighter filme 2026 trailer' },
      { title: 'Gears of War: E-Day, trailer de lançamento', meta: 'Games · Trailer', dur: '2:48', img: img('arena', 900), q: 'Gears of War E-Day trailer' },
    ],

    heroFallback: img('setup', 1600),
    newsletterBg: img('city', 2000),
  };
})();
