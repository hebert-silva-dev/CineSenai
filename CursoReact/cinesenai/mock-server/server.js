// Mock da API do CineSenai, só para testar o front. Sem dependências.
// Uso: npm run mock  (porta 8080)  +  npm run dev:mock (front apontando pra ele)
// Os dados ficam em memória: reiniciar o servidor volta ao estado inicial.
import http from 'node:http';
import { randomUUID } from 'node:crypto';

const PORT = 8080;

// ---------- Dados iniciais ----------
const usuarios = [
  { id: randomUUID(), nome: 'Admin', email: 'admin@cine.com', senha: '123456', cargo: 'ADMIN' },
  { id: randomUUID(), nome: 'Usuário', email: 'user@cine.com', senha: '123456', cargo: 'USUARIO' },
];

let nextId = 100;
const id = () => ++nextId;

const poster = (n) => `https://picsum.photos/seed/cine${n}/400/600`; // usado no upload fake
const tmdb = (p) => `https://image.tmdb.org/t/p/w500/${p}.jpg`;
const filmes = [
  { id: 1, titulo: 'Duna: Parte Dois', genero: 'FICCAO_CIENTIFICA', duracaoMinutos: 166, urlPoster: tmdb('1pdfLvkbY9ohJlCjQH2CZjjYVvJ'), descricao: 'Paul Atreides une-se aos Fremen em busca de vingança.' },
  { id: 2, titulo: 'Divertida Mente 2', genero: 'ANIMACAO', duracaoMinutos: 96, urlPoster: tmdb('vpnVM9B6NMmQpWeZvzLvDESb2QY'), descricao: 'Riley entra na adolescência e novas emoções chegam.' },
  { id: 3, titulo: 'Oppenheimer', genero: 'DRAMA', duracaoMinutos: 180, urlPoster: tmdb('8Gxv8gSFCU0XGDykEGv7zR1n2ua'), descricao: 'A história do pai da bomba atômica.' },
  { id: 4, titulo: 'Interestelar', genero: 'FICCAO_CIENTIFICA', duracaoMinutos: 169, urlPoster: tmdb('gEU2QniE6E77NI6lCU6MxlNBvIx'), descricao: 'Exploradores viajam através de um buraco de minhoca para salvar a humanidade.' },
  { id: 5, titulo: 'Parasita', genero: 'SUSPENSE', duracaoMinutos: 132, urlPoster: tmdb('7IiTTgloJzvGI1TAYymCfbfl3vT'), descricao: 'Uma família pobre se infiltra na casa de uma família rica.' },
  { id: 6, titulo: 'Batman: O Cavaleiro das Trevas', genero: 'ACAO', duracaoMinutos: 152, urlPoster: tmdb('qJ2tW6WMUDux911r6m7haRef0WH'), descricao: 'Batman enfrenta o Coringa, que mergulha Gotham no caos.' },
  { id: 7, titulo: 'Barbie', genero: 'COMEDIA', duracaoMinutos: 114, urlPoster: tmdb('iuFNMS8U5cb6xfzi51Dbkovj7vM'), descricao: 'Barbie deixa a Barbieland e descobre o mundo real.' },
  { id: 8, titulo: 'Vingadores: Ultimato', genero: 'ACAO', duracaoMinutos: 181, urlPoster: tmdb('or06FN3Dka5tukK1e9sl16pB3iy'), descricao: 'Os heróis restantes se unem para reverter as ações de Thanos.' },
  { id: 9, titulo: 'A Origem', genero: 'FICCAO_CIENTIFICA', duracaoMinutos: 148, urlPoster: tmdb('9gk7adHYeDvHkCSEqAvQNLV5Uge'), descricao: 'Um ladrão que invade sonhos recebe a tarefa de plantar uma ideia.' },
  { id: 10, titulo: 'O Poderoso Chefão', genero: 'DRAMA', duracaoMinutos: 175, urlPoster: tmdb('3bhkrj58Vtu7enYsRolD1fZdja1'), descricao: 'O patriarca de uma dinastia do crime transfere o controle ao filho relutante.' },
  { id: 11, titulo: 'Homem-Aranha: Através do Aranhaverso', genero: 'ANIMACAO', duracaoMinutos: 140, urlPoster: tmdb('8Vt6mWEReuy4Of61Lnj5Xj704m8'), descricao: 'Miles Morales viaja pelo multiverso e enfrenta uma nova ameaça.' },
  { id: 12, titulo: 'Coringa', genero: 'DRAMA', duracaoMinutos: 122, urlPoster: tmdb('udDclJoHjfjb8Ekgsd4FDteOkCU'), descricao: 'Um comediante fracassado enlouquece e se torna um ícone do crime em Gotham.' },
  { id: 13, titulo: 'Matrix', genero: 'FICCAO_CIENTIFICA', duracaoMinutos: 136, urlPoster: tmdb('f89U3ADr1oiB1s9GkdPOEpXUk5H'), descricao: 'Um hacker descobre a verdadeira natureza da realidade e sua luta contra máquinas.' },
  { id: 14, titulo: 'Clube da Luta', genero: 'SUSPENSE', duracaoMinutos: 139, urlPoster: tmdb('pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK'), descricao: 'Um trabalhador insone e um vendedor de sabonetes criam um clube clandestino.' },
  { id: 15, titulo: 'Pulp Fiction: Tempo de Violência', genero: 'DRAMA', duracaoMinutos: 154, urlPoster: tmdb('d5iIlFn5s0ImszYzBPb8JPIfbXD'), descricao: 'As vidas de dois assassinos, um boxeador e gângsteres se entrelaçam.' },
  { id: 16, titulo: 'O Senhor dos Anéis: O Retorno do Rei', genero: 'ACAO', duracaoMinutos: 201, urlPoster: tmdb('rCzpDGLbOoPwLjy3OAm5NUPOTrC'), descricao: 'Gandalf e Aragorn lideram o mundo dos homens contra o exército de Sauron.' },
  { id: 17, titulo: 'Forrest Gump: O Contador de Histórias', genero: 'DRAMA', duracaoMinutos: 142, urlPoster: tmdb('arw2vcBveWOVZr6pxd9XTd1TdQa'), descricao: 'Um homem simples testemunha e influencia grandes momentos da história.' },
  { id: 18, titulo: 'Toy Story', genero: 'ANIMACAO', duracaoMinutos: 81, urlPoster: tmdb('uXDfjJbdP4ijW5hWSBrPrlKpxab'), descricao: 'Um boneco caubói sente ciúmes quando um novo patrulheiro espacial chega.' },
  { id: 19, titulo: 'A Viagem de Chihiro', genero: 'ANIMACAO', duracaoMinutos: 125, urlPoster: tmdb('39wmItIWsg5sZMyRUHLkWBcuVCM'), descricao: 'Uma garota entra em um mundo mágico de espíritos para salvar seus pais.' },
  { id: 20, titulo: 'Seven: Os Sete Crimes Capitais', genero: 'SUSPENSE', duracaoMinutos: 127, urlPoster: tmdb('6yoghtyTpznpBik8EngEmJskVUO'), descricao: 'Dois detetives caçam um serial killer que usa os sete pecados capitais.' },
  { id: 21, titulo: 'O Silêncio dos Inocentes', genero: 'SUSPENSE', duracaoMinutos: 118, urlPoster: tmdb('uS9m8OBk1A8eM9I042bx8XXpqAq'), descricao: 'Uma agente do FBI busca ajuda de um canibal preso para capturar outro assassino.' },
  { id: 22, titulo: 'Gladiador', genero: 'ACAO', duracaoMinutos: 155, urlPoster: tmdb('ty8TGRuvJLPUmAR1H1nRIsgwvim'), descricao: 'Um ex-general romano busca vingança contra o imperador corrupto que matou sua família.' },
  { id: 23, titulo: 'Blade Runner 2049', genero: 'FICCAO_CIENTIFICA', duracaoMinutos: 164, urlPoster: tmdb('gajva2L0rPYkEWjzgFlBXCAVBE5'), descricao: 'Um novo blade runner descobre um segredo enterrado há muito tempo.' },
  { id: 24, titulo: 'Mad Max: Estrada da Fúria', genero: 'ACAO', duracaoMinutos: 120, urlPoster: tmdb('hA2ple9q4qnwxp3hKVNhroipsir'), descricao: 'Em um deserto pós-apocalíptico, uma mulher se rebela contra um tirano.' },
  { id: 25, titulo: 'Whiplash: Em Busca da Perfeição', genero: 'DRAMA', duracaoMinutos: 107, urlPoster: tmdb('7fn624j5lj3xTme2SgiLCeuedmO'), descricao: 'Um jovem baterista enfrenta os métodos abusivos de um maestro implacável.' },
  { id: 26, titulo: 'Corra!', genero: 'SUSPENSE', duracaoMinutos: 104, urlPoster: tmdb('tFXcEccSQMf3lfhfXKSU9iRBpa3'), descricao: 'Um jovem negro descobre um segredo perturbador ao conhecer a família da namorada.' },
  { id: 27, titulo: 'Superbad: É Hoje', genero: 'COMEDIA', duracaoMinutos: 113, urlPoster: tmdb('ek8e8txUyUwd2BNqj6lFEerJfbq'), descricao: 'Dois amigos inseparáveis tentam aproveitar uma festa antes de irem para a faculdade.' },
  { id: 28, titulo: 'Se Beber, Não Case!', genero: 'COMEDIA', duracaoMinutos: 100, urlPoster: tmdb('uluhlXubGu1VxU63X9VHCLWDAYP'), descricao: 'Três amigos acordam em Las Vegas sem memória da noite anterior e sem o noivo.' },
  { id: 29, titulo: 'De Volta para o Futuro', genero: 'FICCAO_CIENTIFICA', duracaoMinutos: 116, urlPoster: tmdb('fNOH9f1aA7XRTzl1sAOx9iF553Q'), descricao: 'Um adolescente viaja acidentalmente para 1955 em um DeLorean modificado.' },
  { id: 30, titulo: 'Jurassic Park: O Parque dos Dinossauros', genero: 'FICCAO_CIENTIFICA', duracaoMinutos: 127, urlPoster: tmdb('b1xCNnyrPebIc7EWNZIa6jhb1Ww'), descricao: 'Dinossauros clonados escapam e causam caos em um parque temático.' },
  { id: 31, titulo: 'O Rei Leão', genero: 'ANIMACAO', duracaoMinutos: 88, urlPoster: tmdb('sKCr78MXSLixwmZ8DyJLrpMsd15'), descricao: 'Um jovem príncipe leão foge após a morte do pai e precisa assumir seu destino.' },
  { id: 32, titulo: 'WALL-E', genero: 'ANIMACAO', duracaoMinutos: 98, urlPoster: tmdb('hbhFnRzzg6ZDmm8YAmxBnQpQIPh'), descricao: 'Um robô solitário de limpeza embarca em uma jornada espacial pelo futuro da Terra.' },
  { id: 33, titulo: 'Viva: A Vida é uma Festa', genero: 'ANIMACAO', duracaoMinutos: 105, urlPoster: tmdb('gGEsBPAijhVUFoiNpgZXqRVWJt2'), descricao: 'Um aspirante a músico entra na Terra dos Mortos para encontrar seu tataravô.' },
  { id: 34, titulo: 'John Wick: De Volta ao Jogo', genero: 'ACAO', duracaoMinutos: 101, urlPoster: tmdb('fZPSd91yGE9fCcCe6OoQr6E3Bev'), descricao: 'Um ex-assassino de aluguel sai da aposentadoria para vingar o roubo de seu carro e seu cão.' },
  { id: 35, titulo: 'Top Gun: Maverick', genero: 'ACAO', duracaoMinutos: 130, urlPoster: tmdb('62HCnUTziyWcpDaBO2i1DX17ljH'), descricao: 'Após décadas de serviço, Maverick treina uma nova geração de pilotos de elite.' },
  { id: 36, titulo: 'O Lobo de Wall Street', genero: 'COMEDIA', duracaoMinutos: 180, urlPoster: tmdb('34m2tygAYBGqA9MXKhRDtzYd4MR'), descricao: 'A ascensão e queda de um corretor da bolsa envolvido em fraudes e excessos.' },
  { id: 37, titulo: 'Entre Facas e Segredos', genero: 'SUSPENSE', duracaoMinutos: 130, urlPoster: tmdb('pThyQovXQrw2m0s9x82twj48Jq4'), descricao: 'Um detetive investiga a morte suspeita do patriarca de uma família excêntrica.' },
  { id: 38, titulo: 'Ilha do Medo', genero: 'SUSPENSE', duracaoMinutos: 138, urlPoster: tmdb('4GDy0PHYX3VRXUtwK5ysFbg3kEx'), descricao: 'Um agente federal investiga o desaparecimento de uma paciente em um hospital psiquiátrico.' },
  { id: 39, titulo: 'A Chegada', genero: 'FICCAO_CIENTIFICA', duracaoMinutos: 116, urlPoster: tmdb('x2FJsf1ElAgr63Y3PNPtJrcmpoe'), descricao: 'Uma linguista é recrutada para se comunicar com naves alienígenas que pousaram na Terra.' },
  { id: 40, titulo: 'Perdido em Marte', genero: 'FICCAO_CIENTIFICA', duracaoMinutos: 144, urlPoster: tmdb('5BHuvQ6p9kfc091Z8RiFNhCwL4b'), descricao: 'Um astronauta dado como morto precisa sobreviver sozinho no planeta vermelho.' },
  { id: 41, titulo: 'Logan', genero: 'ACAO', duracaoMinutos: 137, urlPoster: tmdb('fnbjcRDYn6YviCcePDnGdyAkYsB'), descricao: 'Um Wolverine envelhecido protege uma jovem mutante perseguida por forças sombrias.' },
  { id: 42, titulo: 'Deadpool', genero: 'COMEDIA', duracaoMinutos: 108, urlPoster: tmdb('3E53WEZJqP6aM84D8CckXx4pIHw'), descricao: 'Um mercenário ganha poderes de cura acelerada e busca vingança com muito humor ácido.' },
  { id: 43, titulo: 'Shrek', genero: 'ANIMACAO', duracaoMinutos: 90, urlPoster: tmdb('iB64vpL3dIObOtMZgX3RqdVdQDc'), descricao: 'Um ogro rabugento faz um acordo com um lorde para recuperar a paz de seu pântano.' },
  { id: 44, titulo: 'Ratatouille', genero: 'ANIMACAO', duracaoMinutos: 111, urlPoster: tmdb('t3vaWRPSf6WjDSamIkKDs1iQWna'), descricao: 'Um rato com olfato apurado sonha em se tornar um grande chef em Paris.' },
  { id: 45, titulo: 'Os Incríveis', genero: 'ANIMACAO', duracaoMinutos: 115, urlPoster: tmdb('2LqaLgk4Z226KkgPJuiOQ58wvrm'), descricao: 'Uma família de super-heróis aposentados volta à ativa para salvar o mundo.' },
  { id: 46, titulo: 'O Grande Hotel Budapeste', genero: 'COMEDIA', duracaoMinutos: 99, urlPoster: tmdb('eWdyYQreja6JGCzqHWXpWHDrrPo'), descricao: 'Um lendário concierge e seu jovem aprendiz se envolvem no roubo de uma pintura valiosa.' },
  { id: 47, titulo: 'As Branquelas', genero: 'COMEDIA', duracaoMinutos: 109, urlPoster: poster(47), descricao: 'Dois agentes do FBI se disfarçam de socialites loiras para impedir um sequestro.' },
  { id: 48, titulo: 'Cidade de Deus', genero: 'DRAMA', duracaoMinutos: 130, urlPoster: tmdb('k7eYdWvhYQyRQoU2TB2A2Xu2TfD'), descricao: 'Dois jovens seguem caminhos diferentes em meio ao crescimento do crime no Rio.' },
  { id: 49, titulo: 'O Show de Truman', genero: 'DRAMA', duracaoMinutos: 103, urlPoster: tmdb('vuza0WqY239yBXOadKlGwJsZJFE'), descricao: 'Um homem descobre que toda a sua vida é um programa de televisão transmitido ao vivo.' },
  { id: 50, titulo: 'Brilho Eterno de uma Mente sem Lembranças', genero: 'DRAMA', duracaoMinutos: 108, urlPoster: tmdb('5MwkWH9tYHv3mV9OdYTMR5qreIz'), descricao: 'Após um término, um casal passa por um procedimento para apagar um ao outro da memória.' },
  { id: 51, titulo: 'Garota Exemplar', genero: 'SUSPENSE', duracaoMinutos: 149, urlPoster: tmdb('lv5xShBIDPe7m4ufdlV0IAc7Avk'), descricao: 'O desaparecimento de uma mulher transforma seu marido no principal suspeito da mídia.' },
  { id: 52, titulo: 'Os Suspeitos', genero: 'SUSPENSE', duracaoMinutos: 153, urlPoster: tmdb('tuZhZ6biFMr5n9YSVuHOJnNL1uU'), descricao: 'Um pai desesperado toma medidas extremas quando sua filha pequena desaparece.' },
  { id: 53, titulo: 'Ex_Machina: Instinto Artificial', genero: 'FICCAO_CIENTIFICA', duracaoMinutos: 108, urlPoster: poster(53), descricao: 'Um programador avalia as qualidades humanas de uma inteligência artificial avançada.' },
  { id: 54, titulo: 'Distrito 9', genero: 'FICCAO_CIENTIFICA', duracaoMinutos: 112, urlPoster: poster(54), descricao: 'Alienígenas refugiados na África do Sul sofrem segregação e um agente sofre mutação.' },
  { id: 55, titulo: 'Kill Bill: Volume 1', genero: 'ACAO', duracaoMinutos: 111, urlPoster: tmdb('v7TaX8kXMXs5yFFGR41guUDNcnB'), descricao: 'Uma ex-assassina acorda de um coma e busca vingança contra sua antiga equipe.' },
  { id: 56, titulo: 'Batman', genero: 'ACAO', duracaoMinutos: 176, urlPoster: tmdb('74xTEgt7R36Fpooo50r9T25onhq'), descricao: 'Em seu segundo ano combatendo o crime, Batman investiga um serial killer em Gotham.' },
  { id: 57, titulo: 'Tudo em Todo o Lugar ao Mesmo Tempo', genero: 'COMEDIA', duracaoMinutos: 139, urlPoster: tmdb('w3LxiVYdWWRvEVdn5RYq6jIqkb1'), descricao: 'Uma imigrante chinesa precisa conectar-se com versões paralelas de si mesma para salvar o multiverso.' },
];

const gerarAssentos = (fileiras, porFileira) => {
  const out = [];
  for (let f = 0; f < fileiras; f++)
    for (let n = 1; n <= porFileira; n++)
      out.push({ id: id(), fileira: String.fromCharCode(65 + f), numero: n });
  return out;
};
const salas = [
  { id: 1, nome: 'Sala 1', fileiras: 5, assentosPorFileira: 8, totalAssentos: 40 },
  { id: 2, nome: 'Sala 2 (VIP)', fileiras: 3, assentosPorFileira: 6, totalAssentos: 18 },
];
const assentosPorSala = { 1: gerarAssentos(5, 8), 2: gerarAssentos(3, 6) };

// Horário de parede com Z no final, como o back-end de verdade devolve (o front mostra com timeZone: 'UTC').
const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().split('.')[0] + 'Z';
const comZ = (t) => (typeof t === 'string' && !t.endsWith('Z') ? t + 'Z' : t);
const hoje = (h, m = 0, addDias = 0) => {
  const d = new Date(); d.setDate(d.getDate() + addDias); d.setHours(h, m, 0, 0); return d;
};
const sessoes = [];
const addSessao = (filmeId, salaId, inicio, preco) => {
  const filme = filmes.find((f) => f.id === filmeId);
  sessoes.push({
    id: id(), filmeId, salaId, preco,
    inicio: iso(inicio),
    fim: iso(new Date(inicio.getTime() + filme.duracaoMinutos * 60000)),
  });
};
addSessao(1, 1, hoje(14), 30); addSessao(1, 2, hoje(19, 30), 45);
addSessao(2, 1, hoje(16), 25); addSessao(3, 2, hoje(21), 40);
addSessao(1, 1, hoje(15, 0, 1), 30); addSessao(3, 1, hoje(20, 0, 1), 35);
addSessao(4, 1, hoje(18), 32); addSessao(5, 2, hoje(17), 38);
addSessao(6, 1, hoje(21), 30); addSessao(7, 2, hoje(15), 28);
addSessao(4, 2, hoje(19, 0, 1), 35); addSessao(7, 1, hoje(16, 0, 1), 28);

const reservas = []; // { id, usuarioId, sessaoId, assentoIds, status, criadoEm }
const avaliacoes = {}; // filmeId -> []

// ---------- Helpers ----------
const sessaoCompleta = (s) => ({
  id: s.id, inicio: s.inicio, fim: s.fim, preco: s.preco,
  filme: filmes.find((f) => f.id === s.filmeId),
  sala: salas.find((x) => x.id === s.salaId),
});
const ocupados = (sessaoId) =>
  new Set(reservas.filter((r) => r.sessaoId === sessaoId && r.status === 'ATIVA').flatMap((r) => r.assentoIds));
const reservaCompleta = (r) => {
  const s = sessoes.find((x) => x.id === r.sessaoId);
  const todos = s ? assentosPorSala[s.salaId] || [] : [];
  return {
    id: r.id, status: r.status, criadoEm: r.criadoEm,
    usuarioNome: usuarios.find((u) => u.id === r.usuarioId)?.nome,
    sessao: s ? sessaoCompleta(s) : null,
    assentos: todos.filter((a) => r.assentoIds.includes(a.id)),
  };
};

// Token fake: base64 de "uuid|cargo"
const gerarToken = (u) => Buffer.from(`${u.id}|${u.cargo}`).toString('base64');
const usuarioDoToken = (req) => {
  const h = req.headers.authorization || '';
  if (!h.startsWith('Bearer ')) return null;
  const [uid] = Buffer.from(h.slice(7), 'base64').toString().split('|');
  return usuarios.find((u) => u.id === uid) || null;
};

class HttpError extends Error {
  constructor(status, mensagem) { super(mensagem); this.status = status; }
}
const exigeLogin = (req) => usuarioDoToken(req) || (() => { throw new HttpError(401, 'Não autenticado.'); })();
const exigeAdmin = (req) => {
  const u = exigeLogin(req);
  if (u.cargo !== 'ADMIN') throw new HttpError(403, 'Acesso negado.');
  return u;
};
const achar = (lista, i, nome) => lista.find((x) => x.id === Number(i)) || (() => { throw new HttpError(404, `${nome} não encontrado(a).`); })();

// ---------- Rotas ----------
// Cada rota: [método, regex, handler(req, match, body, query)] → retorna [status, corpo]
const rotas = [
  ['POST', /^\/api\/auth\/login$/, (req, m, b) => {
    const u = usuarios.find((x) => x.email === b.email && x.senha === b.senha);
    if (!u) throw new HttpError(401, 'E-mail ou senha inválidos.');
    return [200, { token: gerarToken(u), nome: u.nome, cargo: u.cargo }];
  }],
  ['POST', /^\/api\/auth\/cadastro$/, (req, m, b) => {
    if (!b.nome || !b.email || !b.senha) throw new HttpError(400, 'Preencha todos os campos.');
    if (usuarios.some((x) => x.email === b.email)) throw new HttpError(409, 'E-mail já cadastrado.');
    const u = { id: randomUUID(), nome: b.nome, email: b.email, senha: b.senha, cargo: 'USUARIO' };
    usuarios.push(u);
    console.log(`  → novo usuário ${u.email} (id ${u.id})`);
    return [201, { token: gerarToken(u), nome: u.nome, cargo: u.cargo }];
  }],

  // Filmes
  ['GET', /^\/api\/filmes$/, () => [200, filmes]],
  ['GET', /^\/api\/filmes\/(\d+)$/, (req, m) => [200, achar(filmes, m[1], 'Filme')]],
  ['POST', /^\/api\/filmes$/, (req, m, b) => { exigeAdmin(req); const f = { id: id(), ...b }; filmes.push(f); return [201, f]; }],
  ['PUT', /^\/api\/filmes\/(\d+)$/, (req, m, b) => { exigeAdmin(req); const f = achar(filmes, m[1], 'Filme'); Object.assign(f, b, { id: f.id }); return [200, f]; }],
  ['DELETE', /^\/api\/filmes\/(\d+)$/, (req, m) => { exigeAdmin(req); filmes.splice(filmes.indexOf(achar(filmes, m[1], 'Filme')), 1); return [204, null]; }],
  ['POST', /^\/api\/filmes\/(\d+)\/imagem$/, (req, m) => {
    exigeAdmin(req); const f = achar(filmes, m[1], 'Filme');
    f.urlPoster = poster(`up${Date.now()}`); // não grava o arquivo: só troca por uma imagem aleatória
    return [200, f];
  }],
  ['DELETE', /^\/api\/filmes\/(\d+)\/imagem$/, (req, m) => { exigeAdmin(req); const f = achar(filmes, m[1], 'Filme'); f.urlPoster = null; return [200, f]; }],

  // Avaliações
  ['GET', /^\/api\/filmes\/(\d+)\/avaliacoes$/, (req, m) => [200, avaliacoes[m[1]] || []]],
  ['POST', /^\/api\/filmes\/(\d+)\/avaliacoes$/, (req, m, b) => {
    const u = exigeLogin(req); achar(filmes, m[1], 'Filme');
    if (!(b.nota >= 1 && b.nota <= 5)) throw new HttpError(400, 'A nota deve ser de 1 a 5.');
    const a = { id: id(), nota: b.nota, comentario: b.comentario, usuarioNome: u.nome, criadoEm: iso(new Date()) };
    (avaliacoes[m[1]] ||= []).unshift(a);
    return [201, a];
  }],

  // Salas
  ['GET', /^\/api\/salas$/, () => [200, salas]],
  ['GET', /^\/api\/salas\/(\d+)$/, (req, m) => [200, achar(salas, m[1], 'Sala')]],
  ['POST', /^\/api\/salas$/, (req, m, b) => {
    exigeAdmin(req);
    const s = { id: id(), nome: b.nome, fileiras: b.fileiras, assentosPorFileira: b.assentosPorFileira, totalAssentos: b.fileiras * b.assentosPorFileira };
    salas.push(s); assentosPorSala[s.id] = gerarAssentos(b.fileiras, b.assentosPorFileira);
    return [201, s];
  }],
  ['DELETE', /^\/api\/salas\/(\d+)$/, (req, m) => {
    exigeAdmin(req); const s = achar(salas, m[1], 'Sala');
    if (sessoes.some((x) => x.salaId === s.id)) throw new HttpError(409, 'Sala possui sessões vinculadas.');
    salas.splice(salas.indexOf(s), 1); return [204, null];
  }],

  // Sessões
  ['GET', /^\/api\/sessoes$/, (req, m, b, q) => {
    let l = sessoes;
    if (q.get('data')) l = l.filter((s) => s.inicio.startsWith(q.get('data')));
    if (q.get('filmeId')) l = l.filter((s) => s.filmeId === Number(q.get('filmeId')));
    return [200, l.map(sessaoCompleta)];
  }],
  ['GET', /^\/api\/sessoes\/(\d+)\/assentos$/, (req, m) => {
    const s = achar(sessoes, m[1], 'Sessão'); const oc = ocupados(s.id);
    return [200, (assentosPorSala[s.salaId] || []).map((a) => ({ ...a, disponivel: !oc.has(a.id) }))];
  }],
  ['GET', /^\/api\/sessoes\/(\d+)$/, (req, m) => [200, sessaoCompleta(achar(sessoes, m[1], 'Sessão'))]],
  ['POST', /^\/api\/sessoes$/, (req, m, b) => {
    exigeAdmin(req); achar(filmes, b.filmeId, 'Filme'); achar(salas, b.salaId, 'Sala');
    const s = { id: id(), filmeId: Number(b.filmeId), salaId: Number(b.salaId), inicio: comZ(b.inicio), fim: comZ(b.fim), preco: b.preco };
    sessoes.push(s); return [201, sessaoCompleta(s)];
  }],
  ['DELETE', /^\/api\/sessoes\/(\d+)$/, (req, m) => { exigeAdmin(req); sessoes.splice(sessoes.indexOf(achar(sessoes, m[1], 'Sessão')), 1); return [204, null]; }],

  // Reservas
  ['POST', /^\/api\/reservas$/, (req, m, b) => {
    const u = exigeLogin(req); const s = achar(sessoes, b.sessaoId, 'Sessão');
    if (!b.assentoIds?.length) throw new HttpError(400, 'Selecione ao menos um assento.');
    const oc = ocupados(s.id);
    if (b.assentoIds.some((a) => oc.has(a))) throw new HttpError(409, 'Algum assento já foi reservado.');
    const r = { id: id(), usuarioId: u.id, sessaoId: s.id, assentoIds: b.assentoIds, status: 'ATIVA', criadoEm: iso(new Date()) };
    reservas.push(r); return [201, reservaCompleta(r)];
  }],
  ['GET', /^\/api\/reservas\/minhas$/, (req) => { const u = exigeLogin(req); return [200, reservas.filter((r) => r.usuarioId === u.id).map(reservaCompleta)]; }],
  ['DELETE', /^\/api\/reservas\/(\d+)$/, (req, m) => {
    const u = exigeLogin(req); const r = achar(reservas, m[1], 'Reserva');
    if (r.usuarioId !== u.id && u.cargo !== 'ADMIN') throw new HttpError(403, 'Acesso negado.');
    r.status = 'CANCELADA'; return [204, null];
  }],

  // Admin
  ['GET', /^\/api\/admin\/reservas$/, (req) => { exigeAdmin(req); return [200, reservas.map(reservaCompleta)]; }],
  ['GET', /^\/api\/admin\/relatorios$/, (req) => {
    exigeAdmin(req);
    const ativas = reservas.filter((r) => r.status === 'ATIVA');
    const totalReceita = ativas.reduce((t, r) => t + (sessoes.find((s) => s.id === r.sessaoId)?.preco || 0) * r.assentoIds.length, 0);
    return [200, {
      totalReservas: ativas.length, totalReceita,
      filmes: filmes.map((f) => ({
        nomeFilme: f.titulo,
        totalReservas: ativas.filter((r) => sessoes.find((s) => s.id === r.sessaoId)?.filmeId === f.id).length,
      })),
    }];
  }],
  ['PATCH', /^\/api\/admin\/usuarios\/([\w-]+)\/promover$/, (req, m) => {
    exigeAdmin(req); const u = usuarios.find((x) => x.id === m[1]);
    if (!u) throw new HttpError(404, 'Usuário não encontrado.');
    u.cargo = 'ADMIN'; return [200, { id: u.id, nome: u.nome, cargo: u.cargo }];
  }],
];

// ---------- Servidor ----------
const lerBody = (req) => new Promise((resolve) => {
  const chunks = [];
  req.on('data', (c) => chunks.push(c));
  req.on('end', () => {
    if ((req.headers['content-type'] || '').includes('application/json')) {
      try { return resolve(JSON.parse(Buffer.concat(chunks).toString() || '{}')); } catch { /* cai no {} */ }
    }
    resolve({});
  });
});

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const enviar = (status, corpo) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(corpo === null ? undefined : JSON.stringify(corpo));
  };
  try {
    const body = await lerBody(req);
    for (const [metodo, re, handler] of rotas) {
      const m = req.method === metodo && url.pathname.match(re);
      if (m) {
        const [status, corpo] = handler(req, m, body, url.searchParams);
        console.log(`${req.method} ${req.url} → ${status}`);
        return enviar(status, corpo);
      }
    }
    console.log(`${req.method} ${req.url} → 404 (rota não existe)`);
    enviar(404, { mensagem: 'Rota não encontrada.' });
  } catch (e) {
    const status = e.status || 500;
    console.log(`${req.method} ${req.url} → ${status} ${e.message}`);
    enviar(status, { mensagem: e.message });
  }
}).listen(PORT, () => {
  console.log(`Mock da API em http://localhost:${PORT}`);
  console.log('  ADMIN: admin@cine.com / 123456');
  console.log('  USER : user@cine.com  / 123456');
});