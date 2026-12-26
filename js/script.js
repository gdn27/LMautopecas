// ============================================================
// ARQUIVO: js/script.js
// Aqui fica todo o FUNCIONAMENTO do site (dados, filtros, marcas, fotos).
// ============================================================

// ============================================================
// 1) DADOS DOS CARROS  (é aqui que você coloca as fotos!)
// ============================================================

const PRECO_TEXTO = "Entre em contato"; // texto mostrado no lugar do preço
const LOCAL_TEXTO = "SANTOS-SP"; // texto mostrado no lugar da localização
const WHATSAPP_NUMERO = "5513991187293"; // WhatsApp: +55 13 99118-7293 (só dígitos)

const carrosIniciais = [ // lista de carros do catálogo
  {
    id: 1,
    marca: "Fiat",
    modelo: "Palio",
    versao: "1.0 Fire",
    anoFab: 2004,
    anoMod: 2004,
    km: 20000,
    cidade: "SANTOS",
    uf: "SP",
    preco: "Entre em contato",
    abaixoFipe: false,
    fotos: ["fotos/palio-2004.jpeg"]
  },
  {
    id: 2,
    marca: "Fiat",
    modelo: "Cronos",
    versao: "1.3 manual",
    anoFab: 2022,
    anoMod: 2023,
    km: 41000,
    cidade: "SANTOS",
    uf: "SP",
    preco: "Entre em contato",
    abaixoFipe: true,
    fotos: ["fotos/cronos-2023.jpeg"]
  },
  {
    id: 4,
    marca: "Hyundai",
    modelo: "HB20",
    versao: "1.0 comfort plus flex manual",
    anoFab: 2022,
    anoMod: 2022,
    km: 52000,
    cidade: "SANTOS",
    uf: "SP",
    preco: "Entre em contato",
    abaixoFipe: true,
    fotos: []
  },
  {
    id: 5,
    marca: "Volkswagen",
    modelo: "Polo",
    versao: "1.0 200 tsi highline automático",
    anoFab: 2020,
    anoMod: 2021,
    km: 47800,
    cidade: "SANTOS",
    uf: "SP",
    preco: "Entre em contato",
    abaixoFipe: false,
    fotos: []
  },
  {
    id: 6,
    marca: "Toyota",
    modelo: "Corolla",
    versao: "2.0 xei flex direct shift",
    anoFab: 2019,
    anoMod: 2020,
    km: 68000,
    cidade: "SANTOS",
    uf: "SP",
    preco: "Entre em contato",
    abaixoFipe: false,
    fotos: []
  },
  {
    id: 7,
    marca: "Jeep",
    modelo: "Renegade",
    versao: "1.8 flex sport automático",
    anoFab: 2019,
    anoMod: 2019,
    km: 71000,
    cidade: "SANTOS",
    uf: "SP",
    preco: "Entre em contato",
    abaixoFipe: true,
    fotos: []
  },
  {
    id: 8,
    marca: "Honda",
    modelo: "Civic",
    versao: "2.0 exl 16v flex automático",
    anoFab: 2018,
    anoMod: 2018,
    km: 82000,
    cidade: "SANTOS",
    uf: "SP",
    preco: "Entre em contato",
    abaixoFipe: false,
    fotos: []
  },
  {
    id: 9,
    marca: "Peugeot",
    modelo: "208",
    versao: "1.5",
    anoFab: null,
    anoMod: null,
    km: null,
    cidade: "SANTOS",
    uf: "SP",
    preco: "Entre em contato",
    abaixoFipe: false,
    fotos: ["fotos/peugeot-208-1-5.jpeg"]
  },
  {
    id: 10,
    marca: "Volkswagen",
    modelo: "Polo",
    versao: "1.6",
    anoFab: 2003,
    anoMod: 2003,
    km: null,
    cidade: "SANTOS",
    uf: "SP",
    preco: "Entre em contato",
    abaixoFipe: false,
    fotos: ["fotos/polo-2003-1-6.jpeg"]
  },
  {
    id: 11,
    marca: "Chevrolet",
    modelo: "Prisma",
    versao: "Versão não informada",
    anoFab: 2010,
    anoMod: 2010,
    km: null,
    cidade: "SANTOS",
    uf: "SP",
    preco: "Entre em contato",
    abaixoFipe: false,
    fotos: ["fotos/prisma-2010.jpeg"]
  },
  {
    id: 12,
    marca: "Volkswagen",
    modelo: "Fox",
    versao: "1.0 flex",
    anoFab: 2006,
    anoMod: 2006,
    km: null,
    cidade: "SANTOS",
    uf: "SP",
    preco: "Entre em contato",
    abaixoFipe: false,
    fotos: ["fotos/fox-2006-azul.png"]
  }]; // fecha a lista de carros

function todosOsCarros() { // devolve a lista de carros do catálogo
  return carrosIniciais;
}

// ============================================================
// 2) ATALHOS PARA OS ELEMENTOS DA PÁGINA
// ============================================================

const grade = document.getElementById("grade");
const vazio = document.getElementById("vazio");
const contador = document.getElementById("contador");
const fBusca = document.getElementById("fBusca");
const fMarca = document.getElementById("fMarca");
const fCidade = document.getElementById("fCidade");
const fAno = document.getElementById("fAno");
const fKm = document.getElementById("fKm");
const fFipe = document.getElementById("fFipe");
const fOrdem = document.getElementById("fOrdem");
const marcasBox = document.getElementById("marcas");

// ============================================================
// 3) FUNÇÕES AUXILIARES
// ============================================================

const indiceFoto = {}; // guarda qual foto cada carro está mostrando

const ICONE_CARRO = '<svg width="64" height="32" viewBox="0 0 64 32" fill="currentColor" aria-hidden="true"><path d="M6 22l4-9a4 4 0 0 1 4-2h28a4 4 0 0 1 3 1.5L52 18l6 1.5a3 3 0 0 1 2 3V26H6z"/><circle cx="19" cy="26" r="4.5"/><circle cx="47" cy="26" r="4.5"/></svg>';

function esc(texto) { // "limpa" textos para ninguém injetar código malicioso na página
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function linkWhatsapp(c) { // monta o link do WhatsApp já com uma mensagem sobre o carro
  const anos = c.anoFab != null && c.anoMod != null ? " " + c.anoFab + "/" + c.anoMod : "";
  const mensagem = "Olá! Tenho interesse no " + c.marca + " " + c.modelo + anos + ". Podemos conversar?";
  return "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(mensagem);
}

// ============================================================
// 3B) SELETOR DE MARCAS (botões clicáveis)
// ============================================================

function slugMarca(marca) { // transforma o nome da marca no nome do arquivo do logo
  return marca.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function desenharMarcas() { // cria os botões de marca
  const carros = todosOsCarros();
  const contagem = {};
  carros.forEach(function (c) {
    contagem[c.marca] = (contagem[c.marca] || 0) + 1;
  });
  const nomes = Object.keys(contagem).sort();

  let h = "";
  h += '<button class="marca-btn" type="button" data-marca="" aria-pressed="false">';
  h += '<span class="marca-logo">' + ICONE_CARRO.replace('width="64" height="32"', 'width="28" height="14"') + '</span>';
  h += '<span class="marca-nome">Todas</span>';
  h += '<span class="marca-qtd">' + carros.length + ' anúncios</span>';
  h += '</button>';

  nomes.forEach(function (nome) {
    h += '<button class="marca-btn" type="button" data-marca="' + esc(nome) + '" aria-pressed="false">';
    h += '<span class="marca-logo">' + esc(nome.charAt(0).toUpperCase());
    h += '<img src="logos/' + slugMarca(nome) + '.png" alt="" loading="lazy" onerror="this.style.display=\'none\'">';
    h += '</span>';
    h += '<span class="marca-nome">' + esc(nome) + '</span>';
    h += '<span class="marca-qtd">' + contagem[nome] + (contagem[nome] === 1 ? ' anúncio' : ' anúncios') + '</span>';
    h += '</button>';
  });

  marcasBox.innerHTML = h;
  marcarMarcaAtiva();
}

function marcarMarcaAtiva() { // destaca o botão da marca escolhida no filtro
  marcasBox.querySelectorAll(".marca-btn").forEach(function (botao) {
    botao.setAttribute("aria-pressed", botao.dataset.marca === fMarca.value ? "true" : "false");
  });
}

// ============================================================
// 4) FILTROS E ORDENAÇÃO
// ============================================================

function preencherSelect(select, valores, rotulo) { // cria as opções de um <select>
  const atual = select.value;
  select.innerHTML = "";
  const primeira = document.createElement("option");
  primeira.value = "";
  primeira.textContent = rotulo;
  select.appendChild(primeira);
  valores.forEach(function (v) {
    const opcao = document.createElement("option");
    opcao.value = v;
    opcao.textContent = v;
    select.appendChild(opcao);
  });
  select.value = valores.indexOf(atual) >= 0 ? atual : "";
}

function atualizarOpcoes() { // recria as listas de marca e cidade
  const carros = todosOsCarros();
  const marcas = Array.from(new Set(carros.map(function (c) { return c.marca; }))).sort();
  const cidades = [LOCAL_TEXTO]; // só existe uma localização: SANTOS-SP
  preencherSelect(fMarca, marcas, "Todas as marcas");
  preencherSelect(fCidade, cidades, "Todas as cidades");
  desenharMarcas();
}

function filtrar() { // aplica os filtros e a ordenação e devolve a lista final
  const busca = fBusca.value.trim().toLowerCase();
  const ano = Number(fAno.value) || 0;
  const km = Number(fKm.value) || Infinity;

  const lista = todosOsCarros().filter(function (c) {
    const nomeCompleto = (c.marca + " " + c.modelo + " " + c.versao).toLowerCase();
    if (busca && nomeCompleto.indexOf(busca) === -1) return false;
    if (fMarca.value && c.marca !== fMarca.value) return false;
    if (fCidade.value && fCidade.value !== LOCAL_TEXTO) return false;
    if (ano && c.anoMod != null && c.anoMod < ano) return false;
    if (c.km != null && c.km > km) return false;
    if (fFipe.checked && !c.abaixoFipe) return false;
    return true;
  });

  const ordem = fOrdem.value;
  if (ordem === "mais-novo") lista.sort(function (a, b) {
    if (a.anoMod == null) return 1;
    if (b.anoMod == null) return -1;
    return b.anoMod - a.anoMod;
  });
  if (ordem === "menor-km") lista.sort(function (a, b) {
    if (a.km == null) return 1;
    if (b.km == null) return -1;
    return a.km - b.km;
  });
  return lista;
}

// ============================================================
// 5) DESENHAR OS CARTÕES NA TELA
// ============================================================

function montarCard(c) { // cria o HTML de UM cartão de carro
  const fotos = c.fotos || [];
  const i = indiceFoto[c.id] || 0;
  const foto = fotos[i];

  let h = "";
  h += '<article class="card">';
  h += '<div class="foto">';
  h += '<div class="sem-foto">' + ICONE_CARRO + '<span>Sem foto</span></div>';
  if (foto) {
    h += '<img src="' + esc(foto) + '" alt="' + esc(c.marca + " " + c.modelo) + '" loading="lazy" onerror="this.style.display=\'none\'">';
  }
  if (c.abaixoFipe) {
    h += '<span class="selo">Abaixo da Fipe</span>';
  }
  if (fotos.length > 1) {
    h += '<button class="seta ant" type="button" data-acao="ant" data-id="' + c.id + '" aria-label="Foto anterior">&#8249;</button>';
    h += '<button class="seta prox" type="button" data-acao="prox" data-id="' + c.id + '" aria-label="Próxima foto">&#8250;</button>';
    h += '<span class="contagem">' + (i + 1) + '/' + fotos.length + '</span>';
  }
  h += '</div>';

  h += '<div class="info">';
  h += '<div class="titulo">' + esc(c.marca + " " + c.modelo) + '</div>';
  h += '<div class="versao">' + esc(c.versao) + '</div>';
  h += '<div class="dado">' + (c.anoFab != null && c.anoMod != null ? c.anoFab + '/' + c.anoMod : 'Ano não informado') + '</div>';
  h += '<div class="dado">' + (c.km != null ? c.km.toLocaleString("pt-BR") + ' Km' : 'Quilometragem não informada') + '</div>';
  h += '<div class="dado">' + LOCAL_TEXTO + '</div>';
  h += '<div class="preco"><a href="' + linkWhatsapp(c) + '" target="_blank" rel="noopener noreferrer">' + PRECO_TEXTO + '</a></div>';
  h += '</div>';
  h += '</article>';
  return h;
}

function renderizar() { // atualiza a lista de carros na tela
  const lista = filtrar();
  contador.textContent = lista.length;
  grade.innerHTML = lista.map(montarCard).join("");
  vazio.hidden = lista.length > 0;
  marcarMarcaAtiva();
}

// ============================================================
// 6) EVENTOS (o que acontece quando o cliente clica ou digita)
// ============================================================

[fBusca, fMarca, fCidade, fAno, fKm, fFipe, fOrdem].forEach(function (campo) {
  campo.addEventListener("input", renderizar);
});

document.getElementById("btnLimpar").addEventListener("click", function () {
  fBusca.value = "";
  fMarca.value = "";
  fCidade.value = "";
  fAno.value = "";
  fKm.value = "";
  fFipe.checked = false;
  fOrdem.value = "padrao";
  renderizar();
});

grade.addEventListener("click", function (evento) {
  const alvo = evento.target.closest("[data-acao]");
  if (!alvo) return;
  const id = Number(alvo.dataset.id);
  const acao = alvo.dataset.acao;
  const carro = todosOsCarros().find(function (c) { return c.id === id; });
  if (!carro) return;
  const total = (carro.fotos || []).length;
  const atual = indiceFoto[id] || 0;

  if (acao === "prox") indiceFoto[id] = (atual + 1) % total;
  if (acao === "ant") indiceFoto[id] = (atual - 1 + total) % total;
  renderizar();
});

marcasBox.addEventListener("click", function (evento) {
  const botao = evento.target.closest(".marca-btn");
  if (!botao) return;
  const escolhida = botao.dataset.marca;
  fMarca.value = (fMarca.value === escolhida) ? "" : escolhida;
  renderizar();
});

// ============================================================
// 7) INÍCIO: o que roda assim que a página abre
// ============================================================

atualizarOpcoes();
renderizar();
