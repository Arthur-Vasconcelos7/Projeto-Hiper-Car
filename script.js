/* =============================================
   HYPERCORE — SCRIPT.JS
   Dados, renderização e interatividade completa
   ============================================= */

const CARS = [
  {
    id: "bugatti-chiron",
    brand: "Bugatti",
    name: "Chiron Super Sport",
    tagline: "O último absoluto da engenharia francesa.",
    emoji: "🏎️",
    color: "#0a2a6e",
    topSpeed: 440,
    acceleration: 2.4,
    power: 1600,
    price: "R$ 20.000.000",
    description:
      "O Bugatti Chiron Super Sport é a culminação de décadas de obsessão pela perfeição. Com motor W16 de 8 litros turboalimentado por quatro turbos, este carro representa o pico da engenharia automotiva europeia. Cada componente foi projetado para operar nos limites absolutos da física — da aerodinâmica ativa ao sistema de refrigeração de titânio.",
    specs: [
      ["Motor",        "W16 8.0L Quad-Turbo"],
      ["Potência",     "1.600 cv"],
      ["Torque",       "1.600 Nm"],
      ["0–100 km/h",   "2,4 s"],
      ["Velocidade máx.", "440 km/h"],
      ["Peso",         "1.978 kg"],
      ["Tração",       "4WD"],
      ["Câmbio",       "DSG 7 marchas"],
      ["Preço estimado", "€ 3,5 milhões"],
    ],
    history:
      "Lançado em 2021 como evolução do Chiron original, o Super Sport foi desenvolvido especificamente para quebrar recordes de velocidade de ponta. A Bugatti passou dois anos refinando a aerodinâmica — o carro possui uma cauda alongada em 25 cm em relação ao modelo padrão, que reduz turbulência a velocidades supersônicas. Em testes privados em Ehra-Lessien, chegou a 440 km/h com o limitador eletrônico desativado.",
    colors: [
      { name: "Bleu Royal",     hex: "#0a2a6e" },
      { name: "Noir Absolu",    hex: "#111111" },
      { name: "Blanc Glacier",  hex: "#e8e8ec" },
      { name: "Rouge Infernal", hex: "#8b0000" },
      { name: "Or Impérial",    hex: "#c9a84c" },
    ],
    facts: [
      "Cada Chiron leva mais de 6 meses para ser montado à mão na fábrica de Molsheim, França.",
      "O motor W16 possui 64 válvulas, 4 turbocompressores e consome 125 litros de combustível por hora na potência máxima.",
      "A pintura padrão tem 13 camadas, incluindo uma camada de ouro em alguns tons especiais.",
      "Os pneus Michelin Pilot Sport Cup 2 foram desenvolvidos exclusivamente para este carro e custam R$ 40.000 o jogo.",
      "A produção foi limitada a apenas 500 unidades no mundo; todos já foram vendidos.",
      "O painel de instrumentos inclui um relógio Parmigiani Fleurier artesanal avaliado em R$ 250.000.",
    ],
    competitors: [
      { name: "Bugatti Chiron Super Sport", speed: 440, pct: 100, highlight: true },
      { name: "Koenigsegg Jesko Absolut",   speed: 330, pct: 75 },
      { name: "Rimac Nevera",               speed: 258, pct: 59 },
      { name: "SSC Tuatara",                speed: 455, pct: 100 },
    ],
  },
  {
    id: "koenigsegg-jesko",
    brand: "Koenigsegg",
    name: "Jesko Absolut",
    tagline: "Projetado matematicamente para 330 km/h — no mínimo.",
    emoji: "⚡",
    color: "#1a0a2e",
    topSpeed: 500,
    acceleration: 2.5,
    power: 1600,
    price: "R$ 25.000.000",
    description:
      "O Koenigsegg Jesko Absolut é possivelmente o carro de estrada mais rápido que será produzido na geração atual. Com sua aerodinâmica radicalmente reduzida em relação ao Jesko Attack e um motor de 1.600 cv desenvolvido para girar até 8.500 rpm, o Jesko Absolut foi concebido com um único propósito: velocidade máxima absoluta. A empresa sueca afirma que a matemática por trás do carro aponta para uma velocidade teórica superior a 500 km/h.",
    specs: [
      ["Motor",          "V8 5.0L biturbo"],
      ["Potência",       "1.600 cv (E85)"],
      ["Torque",         "1.500 Nm"],
      ["0–100 km/h",     "2,5 s"],
      ["Velocidade teórica", "> 500 km/h"],
      ["Peso",           "1.320 kg"],
      ["Câmbio",         "LST 9 velocidades"],
      ["Tração",         "RWD"],
      ["Preço estimado", "€ 2,8 milhões"],
    ],
    history:
      "O Jesko Absolut foi revelado no Salão de Genebra 2020. Christian von Koenigsegg nomeou o carro em homenagem ao seu pai, Jesko von Koenigsegg. O câmbio LST (Light Speed Transmission) é uma inovação revolucionária que pode mudar de qualquer marcha para qualquer outra em milissegundos — tecnologia jamais vista antes. Apenas 125 unidades serão produzidas.",
    colors: [
      { name: "Ghost White",    hex: "#f0f0f0" },
      { name: "Carbon Black",   hex: "#1a1a1a" },
      { name: "Swedish Blue",   hex: "#005b99" },
      { name: "Liquid Silver",  hex: "#b0b0b8" },
      { name: "Racing Yellow",  hex: "#f0c000" },
    ],
    facts: [
      "O câmbio LST (Light Speed Transmission) não possui embreagem convencional — usa múltiplos conjuntos de embreagens em paralelo para mudanças instantâneas.",
      "O motor V8 pode operar com gasolina comum ou E85 (etanol), gerando 1.280 cv e 1.600 cv respectivamente.",
      "O chassi é fabricado em fibra de carbono com estrutura de nido de abelha (honeycomb) para rigidez máxima com peso mínimo.",
      "Christian von Koenigsegg possui 90 patentes registradas em seu nome — mais do que a maioria das montadoras.",
      "A empresa toda emprega apenas 350 pessoas e produz menos de 30 carros por ano.",
    ],
    competitors: [
      { name: "Bugatti Chiron Super Sport", speed: 440, pct: 88 },
      { name: "Koenigsegg Jesko Absolut",   speed: 500, pct: 100, highlight: true },
      { name: "Rimac Nevera",               speed: 258, pct: 52 },
      { name: "SSC Tuatara",                speed: 455, pct: 91 },
    ],
  },
  {
    id: "rimac-nevera",
    brand: "Rimac",
    name: "Nevera",
    tagline: "O elétrico mais rápido de todos os tempos.",
    emoji: "🔋",
    color: "#0e1a2e",
    topSpeed: 412,
    acceleration: 1.85,
    power: 1914,
    price: "R$ 15.000.000",
    description:
      "O Rimac Nevera prova definitivamente que elétrico pode ser sinônimo de extremo. Com 1.914 cv provenientes de quatro motores elétricos independentes — um em cada roda — o Nevera possui torque vetorial preciso ao milímetro. Seu sistema de gerenciamento de tração é tão avançado que pode aplicar torque diferente em cada roda em frações de milissegundo, tornando-o o hypercar de maior controle dinâmico já produzido.",
    specs: [
      ["Arquitetura",    "BEV (100% elétrico)"],
      ["Potência",       "1.914 cv"],
      ["Torque",         "2.360 Nm"],
      ["0–100 km/h",     "1,85 s"],
      ["Velocidade máx.", "412 km/h"],
      ["Bateria",        "120 kWh"],
      ["Autonomia",      "~550 km (WLTP)"],
      ["Carga rápida",   "500 kW DC"],
      ["Preço estimado", "€ 2,1 milhões"],
    ],
    history:
      "Fundado por Mate Rimac, um jovem engenheiro croata que construiu seu primeiro carro elétrico na garagem de casa, a Rimac Automobili cresceu para se tornar a principal fornecedora de tecnologia elétrica de alto desempenho para montadoras como Porsche, Hyundai e Aston Martin. O Nevera é a expressão máxima dessa tecnologia em um produto próprio. 'Nevera' é o nome de uma tempestade elétrica mediterrânea.",
    colors: [
      { name: "Adriatic Blue",   hex: "#003d6b" },
      { name: "Granite Gray",    hex: "#3d3d3d" },
      { name: "Nacreous White",  hex: "#f5f5f0" },
      { name: "Copper Gold",     hex: "#b87333" },
      { name: "Storm Teal",      hex: "#007070" },
    ],
    facts: [
      "O Nevera quebrou 23 recordes mundiais oficiais em agosto de 2023, incluindo o 0–400–0 km/h mais rápido já registrado.",
      "Cada motor individual pesa apenas 5 kg mas produz quase 500 cv — uma densidade de potência impressionante.",
      "O sistema de torque vetorial realiza até 100 ajustes por segundo para otimizar tração e estabilidade.",
      "A bateria de 120 kWh pode carregar de 0 a 80% em apenas 19 minutos com carregador de 500 kW.",
      "O Nevera possui 6 modos de condução, incluindo um modo de deriva totalmente controlado eletronicamente.",
      "O carro é produzido em Zagreb, Croácia, onde a empresa tem sede.",
    ],
    competitors: [
      { name: "Rimac Nevera",               speed: 412, pct: 100, highlight: true },
      { name: "Bugatti Chiron Super Sport",  speed: 440, pct: 107 },
      { name: "Koenigsegg Jesko Absolut",   speed: 500, pct: 122 },
      { name: "Lucid Air Sapphire",         speed: 320, pct: 78 },
    ],
  },
  {
    id: "ssc-tuatara",
    brand: "SSC North America",
    name: "Tuatara",
    tagline: "O mais veloz em linha reta do planeta.",
    emoji: "🚀",
    color: "#1a0808",
    topSpeed: 455,
    acceleration: 2.5,
    power: 1750,
    price: "R$ 18.000.000",
    description:
      "O SSC Tuatara é o candidato mais sério ao título de carro de estrada mais rápido do mundo. Com carroceria desenvolvida com coeficiente de arrasto de apenas 0,279 Cd — extraordinariamente baixo para um hypercar —  e motor V8 biturbo de 1.750 cv, este americano é puro foco em velocidade de ponta. Em 2020, atingiu 455 km/h numa rodovia em Nevada, número que aguarda confirmação oficial.",
    specs: [
      ["Motor",          "V8 5.9L Biturbo"],
      ["Potência",       "1.750 cv (E85)"],
      ["Torque",         "1.735 Nm"],
      ["0–100 km/h",     "2,5 s"],
      ["Velocidade máx.", "455 km/h+"],
      ["Coef. arrasto",  "0.279 Cd"],
      ["Peso",           "1.247 kg"],
      ["Câmbio",         "CIMA 7 marchas"],
      ["Produção",       "100 unidades"],
    ],
    history:
      "A SSC North America foi fundada por Jerod Shelby (sem relação com Carroll Shelby) com o objetivo de construir o carro mais rápido do mundo. A jornada começou com o Ultimate Aero em 2007, que brevemente deteve o recorde do Guinness. O Tuatara, nomeado após um réptil neozelandês de escamas escuras, é o sucessor e a última palavra da empresa em performance pura. O desenvolvimento levou quase uma década.",
    colors: [
      { name: "Obsidian Black", hex: "#0a0a0a" },
      { name: "Desert Silver",  hex: "#c0c0b0" },
      { name: "Nevada Red",     hex: "#8b1a1a" },
      { name: "Titanium Gray",  hex: "#5a5a5a" },
    ],
    facts: [
      "O nome 'Tuatara' vem de um réptil da Nova Zelândia que possui escamas únicas em forma de espinhos — referência ao design do carro.",
      "O coeficiente de arrasto de 0,279 Cd foi alcançado sem comprometer o downforce necessário para estabilidade.",
      "A empresa SSC fica em Richland, Washington, e emprega uma equipe de menos de 50 pessoas.",
      "O câmbio CIMA de 7 marchas foi desenvolvido especificamente para o Tuatara e é único no mundo.",
      "Em E85 (etanol), o motor produz 1.750 cv; em gasolina premium, 'apenas' 1.350 cv.",
    ],
    competitors: [
      { name: "SSC Tuatara",                speed: 455, pct: 100, highlight: true },
      { name: "Bugatti Chiron Super Sport",  speed: 440, pct: 97 },
      { name: "Koenigsegg Jesko Absolut",    speed: 500, pct: 110 },
      { name: "Hennessey Venom F5",          speed: 484, pct: 106 },
    ],
  },
  {
    id: "hennessey-venom-f5",
    brand: "Hennessey",
    name: "Venom F5",
    tagline: "Feito no Texas para dominar o mundo.",
    emoji: "💨",
    color: "#0a1a08",
    topSpeed: 484,
    acceleration: 2.6,
    power: 1817,
    price: "R$ 22.000.000",
    description:
      "O Hennessey Venom F5 carrega o nome da categoria mais destrutiva de tornado na escala Fujita — e aspira à mesma brutalidade. Com motor V8 biturbo de 6,6 litros chamado 'Fury', produzindo 1.817 cv, o Venom F5 é o carro mais potente já desenvolvido nos EUA. John Hennessey, conhecido por suas modificações extremas em carros convencionais, colocou toda sua expertise em um hypercar criado do zero.",
    specs: [
      ["Motor",          "V8 6.6L Biturbo 'Fury'"],
      ["Potência",       "1.817 cv"],
      ["Torque",         "1.617 Nm"],
      ["0–100 km/h",     "2,6 s"],
      ["Velocidade teórica", "484 km/h"],
      ["Peso",           "1.360 kg"],
      ["Relação pw",     "1.336 cv/ton"],
      ["Câmbio",         "Tremec 7 marchas"],
      ["Produção",       "24 unidades"],
    ],
    history:
      "John Hennessey passou décadas modificando carros de outras marcas — Corvettes, Vipers, Mustangs — antes de decidir criar o seu próprio hypercar do zero. O projeto Venom F5 levou 6 anos de desenvolvimento na sede da empresa em Sealy, Texas. Cada unidade é montada manualmente, e apenas 24 serão produzidas. O 'F5' é uma referência à escala Fujita de tornados, onde F5 é a categoria mais destrutiva.",
    colors: [
      { name: "Lone Star White",  hex: "#f0ede8" },
      { name: "Texas Black",      hex: "#0f0f0f" },
      { name: "Viper Green",      hex: "#1a3a0a" },
      { name: "Fire Red",         hex: "#cc0000" },
      { name: "Carbon Raw",       hex: "#2a2a2a" },
    ],
    facts: [
      "O motor 'Fury' foi desenvolvido internamente pela Hennessey — a empresa não utilizou nenhum motor existente como base.",
      "O chassi monocoque de fibra de carbono pesa apenas 86 kg — quase 40% menos que concorrentes.",
      "O Venom F5 é o carro mais potente já produzido em solo americano, superando o anterior recordista (Venom GT) da própria empresa.",
      "Cada um dos 24 compradores recebe um programa de treinamento em pista com pilotos profissionais.",
      "O carro passa por mais de 5.000 horas de testes antes da entrega ao cliente.",
    ],
    competitors: [
      { name: "Hennessey Venom F5",         speed: 484, pct: 100, highlight: true },
      { name: "Bugatti Chiron Super Sport",  speed: 440, pct: 91 },
      { name: "Koenigsegg Jesko Absolut",    speed: 500, pct: 103 },
      { name: "SSC Tuatara",                 speed: 455, pct: 94 },
    ],
  },
  {
    id: "pagani-huayra-r",
    brand: "Pagani",
    name: "Huayra R",
    tagline: "Arte italiana esculpida para o asfalto.",
    emoji: "🎨",
    color: "#1a1208",
    topSpeed: 370,
    acceleration: 2.3,
    power: 850,
    price: "R$ 28.000.000",
    description:
      "O Pagani Huayra R é único entre os hipercars por ser tanto uma obra de arte quanto uma máquina de pista. Horacio Pagani, ex-funcionário da Lamborghini, fundou sua empresa com a filosofia de que um carro deve ser belo e emocionante ao mesmo tempo. O Huayra R foi desenvolvido exclusivamente para pistas — sem homologação para ruas — e possui um motor V12 atmosférico da Mercedes-AMG que gira livremente até 9.000 rpm, produzindo um som que nenhum outro hypercar consegue igualar.",
    specs: [
      ["Motor",          "V12 6.0L AMG N/A"],
      ["Potência",       "850 cv a 9.000 rpm"],
      ["Torque",         "750 Nm"],
      ["0–100 km/h",     "~2,3 s (pista)"],
      ["Velocidade máx.", "370 km/h"],
      ["Peso",           "1.050 kg"],
      ["Downforce",      "+ 1.200 kg"],
      ["Chassi",         "Carbocromo exclusivo"],
      ["Produção",       "30 unidades"],
    ],
    history:
      "Pagani foi fundada em 1992 em San Cesario sul Panaro, Itália. Horacio Pagani cresceu na Argentina sonhando em trabalhar com carros. Após anos na Lamborghini, onde contribuiu para a introdução da fibra de carbono, fundou sua própria empresa. O Huayra R representa o projeto mais extremo já saído de sua fábrica — nomeado 'R' de Racing, é dedicado inteiramente ao prazer de dirigir em pista sem restrições eletrônicas ou de homologação.",
    colors: [
      { name: "Oro Colosseo",   hex: "#c9a84c" },
      { name: "Nero Assoluto",  hex: "#0a0a08" },
      { name: "Rosso Corsa",    hex: "#cc0000" },
      { name: "Bianco Perla",   hex: "#f0ede8" },
      { name: "Blu Glauco",     hex: "#2a4a6e" },
      { name: "Carbon Nudo",    hex: "#2a2a22" },
    ],
    facts: [
      "O material 'Carbocromo' é exclusivo da Pagani — uma mistura proprietária de fibra de carbono e cromo que é mais resistente e mais leve que carbono puro.",
      "Cada parafuso do Huayra R é torqueado manualmente e marcado com a data e o nome do mecânico responsável.",
      "O V12 atmosférico produz menos downforce eletrônica que concorrentes, mas o som a 9.000 rpm é descrito por pilotos como 'uma experiência espiritual'.",
      "Horacio Pagani supervisiona pessoalmente a montagem de cada carro — todos os 30 compradores visitam a fábrica durante o processo.",
      "O Huayra R não possui ABS nem controle de tração — é para pilotos que querem 100% de controle.",
      "A fábrica da Pagani em San Cesario é chamada de 'Templo do Arte' — cada espaço é decorado como uma galeria.",
    ],
    competitors: [
      { name: "Pagani Huayra R",            speed: 370, pct: 100, highlight: true },
      { name: "Ferrari FXX-K",              speed: 350, pct: 95 },
      { name: "Lamborghini SC63",           speed: 340, pct: 92 },
      { name: "McLaren Senna GTR",          speed: 340, pct: 92 },
    ],
  },
];

/* ============================================
   PÁGINA PRINCIPAL — Renderizar cards
   ============================================ */
function renderCards() {
  const grid = document.getElementById("cars-grid");
  if (!grid) return;

  CARS.forEach((car, idx) => {
    const card = document.createElement("div");
    card.className = "car-card animate-up";
    card.style.animationDelay = `${idx * 0.08}s`;
    card.innerHTML = `
      <div class="car-card-visual" style="background: radial-gradient(ellipse at center, ${car.color}80 0%, transparent 70%)">
        <div class="car-card-glow"></div>
        <div class="car-card-emoji">${car.emoji}</div>
      </div>
      <div class="car-card-arrow">→</div>
      <div class="car-card-body">
        <p class="car-card-brand">${car.brand}</p>
        <h3 class="car-card-name">${car.name}</h3>
        <div class="car-card-stat">
          <div class="mini-stat">
            <div class="val">${car.power}<small style="font-size:0.6rem;color:var(--accent)"> cv</small></div>
            <div class="lbl">Potência</div>
          </div>
          <div class="mini-stat">
            <div class="val">${car.topSpeed}<small style="font-size:0.6rem;color:var(--accent)"> km/h</small></div>
            <div class="lbl">Vel. máx.</div>
          </div>
          <div class="mini-stat">
            <div class="val">${car.acceleration}<small style="font-size:0.6rem;color:var(--accent)"> s</small></div>
            <div class="lbl">0–100</div>
          </div>
        </div>
      </div>
    `;
    card.addEventListener("click", () => {
      window.location.href = `detalhes.html?car=${car.id}`;
    });
    grid.appendChild(card);
  });
}

/* ============================================
   SPEEDÔMETRO ANIMADO
   ============================================ */
function startSpeedometer() {
  const needle = document.getElementById("needle");
  const display = document.getElementById("speed-display");
  if (!needle || !display) return;

  let speed = 0;
  let direction = 1;
  const maxSpeed = 440;

  setInterval(() => {
    speed += direction * (Math.random() * 8 + 2);
    if (speed >= maxSpeed) { speed = maxSpeed; direction = -1; }
    if (speed <= 0)        { speed = 0;        direction = 1;  }

    const angle = -135 + (speed / maxSpeed) * 270;
    needle.style.transform = `translateX(-50%) rotate(${angle}deg)`;
    display.textContent = Math.round(speed);
  }, 80);
}

/* ============================================
   FORMULÁRIO
   ============================================ */
function handleForm(e) {
  e.preventDefault();
  const success = document.getElementById("form-success");
  if (success) {
    success.style.display = "block";
    e.target.reset();
    setTimeout(() => { success.style.display = "none"; }, 4000);
  }
}

/* ============================================
   PÁGINA DE DETALHES — Carregar dados
   ============================================ */
function loadCarDetails() {
  const params = new URLSearchParams(window.location.search);
  const carId  = params.get("car");
  const car    = CARS.find(c => c.id === carId);

  if (!car) {
    document.getElementById("car-name").textContent = "Carro não encontrado";
    return;
  }

  // Hero
  document.title = `HYPERCORE — ${car.name}`;
  document.getElementById("car-brand").textContent  = car.brand;
  document.getElementById("car-name").textContent   = car.name;
  document.getElementById("car-tagline").textContent = car.tagline;

  // Cor de fundo hero
  const hero = document.getElementById("car-hero");
  if (hero) {
    hero.style.background = `
      radial-gradient(ellipse 80% 60% at 50% 30%, ${car.color}60 0%, transparent 60%),
      radial-gradient(ellipse 120% 80% at 20% 80%, rgba(232,57,14,0.06) 0%, transparent 60%),
      #0a0a0b
    `;
  }

  // Hero stats
  const heroStats = document.getElementById("car-hero-stats");
  if (heroStats) {
    heroStats.innerHTML = `
      <div class="stat"><span class="stat-num">${car.power}<small>cv</small></span><span class="stat-label">Potência</span></div>
      <div class="stat"><span class="stat-num">${car.topSpeed}<small>km/h</small></span><span class="stat-label">Vel. Máxima</span></div>
      <div class="stat"><span class="stat-num">${car.acceleration}<small>s</small></span><span class="stat-label">0–100 km/h</span></div>
      <div class="stat"><span class="stat-num" style="font-size:1.2rem">${car.price}</span><span class="stat-label">Preço estimado</span></div>
    `;
  }

  // Descrição
  document.getElementById("car-description").textContent = car.description;

  // Ficha técnica
  const specsTable = document.getElementById("specs-table");
  if (specsTable) {
    specsTable.innerHTML = car.specs.map(([key, val]) => `
      <div class="spec-row">
        <span class="spec-key">${key}</span>
        <span class="spec-val">${val}</span>
      </div>
    `).join("");
  }

  // História
  document.getElementById("car-history").textContent = car.history;

  // Cores
  const colorGallery = document.getElementById("color-gallery");
  if (colorGallery) {
    colorGallery.innerHTML = car.colors.map(c => `
      <div class="color-swatch">
        <div class="swatch-circle" style="background:${c.hex}" title="${c.name}"></div>
        <span class="swatch-name">${c.name}</span>
      </div>
    `).join("");
  }

  // Performance bars (animadas ao entrar na viewport)
  const perfBars = document.getElementById("perf-bars");
  if (perfBars && car.competitors) {
    perfBars.innerHTML = car.competitors.map(c => `
      <div class="perf-item">
        <div class="perf-header">
          <span class="perf-car-name">${c.name}</span>
          <span class="perf-val">${c.speed} km/h</span>
        </div>
        <div class="perf-track">
          <div class="perf-fill ${c.highlight ? 'highlighted' : ''}" data-pct="${Math.min(c.pct, 100)}"></div>
        </div>
      </div>
    `).join("");

    // Animar barras quando visíveis
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fills = perfBars.querySelectorAll(".perf-fill");
          fills.forEach(fill => {
            fill.style.width = fill.dataset.pct + "%";
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });
    observer.observe(perfBars);
  }

  // Curiosidades
  const factsList = document.getElementById("facts-list");
  if (factsList) {
    factsList.innerHTML = car.facts.map(f => `<li>${f}</li>`).join("");
  }

  // Próximo carro
  const currentIdx = CARS.findIndex(c => c.id === carId);
  const nextCar    = CARS[(currentIdx + 1) % CARS.length];
  const nextName   = document.getElementById("next-car-name");
  const nextLink   = document.getElementById("next-car-link");
  if (nextName) nextName.textContent = `${nextCar.brand} ${nextCar.name}`;
  if (nextLink) nextLink.href = `detalhes.html?car=${nextCar.id}`;
}

/* ============================================
   SCROLL REVEAL SUAVE
   ============================================ */
function initScrollReveal() {
  const items = document.querySelectorAll(".detail-block, .car-card");
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  items.forEach(item => {
    if (!item.classList.contains("car-card")) {
      item.style.opacity = "0";
      item.style.transform = "translateY(20px)";
      item.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    }
    observer.observe(item);
  });
}

/* ============================================
   INIT
   ============================================ */
window.addEventListener("DOMContentLoaded", () => {
  renderCards();
  startSpeedometer();
  initScrollReveal();
});
