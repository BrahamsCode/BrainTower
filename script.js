// ===== QUESTION DATABASE =====
const CATEGORIES = [
  {id:'ciencia',name:'Ciencia',emoji:'🔬'},
  {id:'historia',name:'Historia',emoji:'🏛️'},
  {id:'geo',name:'Geografía',emoji:'🌍'},
  {id:'deporte',name:'Deportes',emoji:'⚽'},
  {id:'cultura',name:'Cultura Pop',emoji:'🎬'},
  {id:'tech',name:'Tecnología',emoji:'💻'},
];

const QUESTIONS = {
  ciencia: [
    {q:"¿Cuál es el hueso más largo del cuerpo humano?",a:["Fémur","Tibia","Húmero","Peroné"],c:0,h:"Está en la pierna"},
    {q:"¿Qué planeta es conocido como el 'Planeta Rojo'?",a:["Venus","Marte","Júpiter","Saturno"],c:1,h:"Cuarto desde el Sol"},
    {q:"¿Cuántos elementos tiene la tabla periódica actualmente?",a:["108","112","118","124"],c:2,h:"Más de 115"},
    {q:"¿Qué gas es el más abundante en la atmósfera terrestre?",a:["Oxígeno","Nitrógeno","CO2","Argón"],c:1,h:"No es el que respiramos"},
    {q:"¿Cuál es la velocidad de la luz en km/s?",a:["150,000","300,000","450,000","200,000"],c:1,h:"Tres con cinco ceros"},
    {q:"¿Qué vitamina produce el cuerpo con la luz solar?",a:["Vitamina A","Vitamina C","Vitamina D","Vitamina K"],c:2,h:"La letra después de C"},
    {q:"¿Cuántos huesos tiene el cuerpo humano adulto?",a:["186","206","226","256"],c:1,h:"Entre 200 y 210"},
    {q:"¿Qué órgano produce la insulina?",a:["Hígado","Páncreas","Riñón","Corazón"],c:1,h:"Empieza con P"},
    {q:"¿Cuál es el metal más abundante en la corteza terrestre?",a:["Hierro","Cobre","Aluminio","Oro"],c:2,h:"Se usa en latas y aviones"},
    {q:"¿Qué tipo de animal es una orca?",a:["Pez","Mamífero","Reptil","Anfibio"],c:1,h:"Amamanta a sus crías"},
  ],
  historia: [
    {q:"¿En qué año cayó el Muro de Berlín?",a:["1987","1989","1991","1985"],c:1,h:"Finales de los 80"},
    {q:"¿Quién fue el primer emperador romano?",a:["Julio César","Augusto","Nerón","Calígula"],c:1,h:"Sobrino de César"},
    {q:"¿En qué año llegó Colón a América?",a:["1490","1492","1494","1498"],c:1,h:"Cuatro-nueve-dos"},
    {q:"¿Cuánto duró la Guerra de los 100 Años?",a:["100 años","116 años","98 años","105 años"],c:1,h:"Más de un siglo"},
    {q:"¿Dónde se firmó la Declaración de Independencia de EEUU?",a:["Washington","Nueva York","Filadelfia","Boston"],c:2,h:"Ciudad de Pensilvania"},
    {q:"¿Quién pintó la Capilla Sixtina?",a:["Da Vinci","Rafael","Miguel Ángel","Botticelli"],c:2,h:"Comparte nombre con una tortuga ninja"},
    {q:"¿En qué año empezó la Primera Guerra Mundial?",a:["1912","1914","1916","1918"],c:1,h:"Catorce"},
    {q:"¿Qué civilización construyó Machu Picchu?",a:["Maya","Azteca","Inca","Moche"],c:2,h:"Imperio andino peruano"},
    {q:"¿Quién escribió 'El Arte de la Guerra'?",a:["Confucio","Sun Tzu","Lao Tse","Maquiavelo"],c:1,h:"Estratega chino antiguo"},
    {q:"¿En qué país se originó la Revolución Industrial?",a:["Francia","Alemania","Inglaterra","EEUU"],c:2,h:"Isla europea"},
  ],
  geo: [
    {q:"¿Cuál es el país más grande del mundo por área?",a:["China","Canadá","Rusia","EEUU"],c:2,h:"Abarca dos continentes"},
    {q:"¿Cuál es el río más largo del mundo?",a:["Nilo","Amazonas","Misisipi","Yangtsé"],c:1,h:"Está en Sudamérica"},
    {q:"¿En qué continente está Egipto?",a:["Asia","Europa","África","Oceanía"],c:2,h:"El continente más cálido"},
    {q:"¿Cuál es la capital de Australia?",a:["Sídney","Melbourne","Canberra","Brisbane"],c:2,h:"No es la más famosa"},
    {q:"¿Cuántos océanos hay en la Tierra?",a:["3","4","5","6"],c:2,h:"Entre cuatro y seis"},
    {q:"¿Qué país tiene forma de bota?",a:["España","Grecia","Italia","Portugal"],c:2,h:"Pizza y pasta"},
    {q:"¿Cuál es el desierto más grande del mundo?",a:["Sahara","Gobi","Antártida","Atacama"],c:2,h:"No es de arena"},
    {q:"¿Cuál es la montaña más alta del mundo?",a:["K2","Kangchenjunga","Everest","Lhotse"],c:2,h:"Está en Nepal"},
    {q:"¿Qué país tiene más islas en el mundo?",a:["Indonesia","Filipinas","Suecia","Japón"],c:2,h:"País nórdico"},
    {q:"¿Lima es la capital de qué país?",a:["Colombia","Ecuador","Perú","Bolivia"],c:2,h:"País con Machu Picchu"},
  ],
  deporte: [
    {q:"¿Cuántos jugadores tiene un equipo de fútbol en cancha?",a:["9","10","11","12"],c:2,h:"Diez más el portero"},
    {q:"¿En qué país se inventó el basketball?",a:["EEUU","Canadá","Inglaterra","Francia"],c:0,h:"Springfield, Massachusetts"},
    {q:"¿Cuántos sets necesitas para ganar un partido de tenis (Grand Slam hombres)?",a:["2","3","4","5"],c:1,h:"Mayoría de cinco"},
    {q:"¿Quién tiene más Balones de Oro en la historia?",a:["Cristiano Ronaldo","Messi","Pelé","Maradona"],c:1,h:"Argentino"},
    {q:"¿Cada cuántos años se celebran los Juegos Olímpicos?",a:["2","3","4","5"],c:2,h:"Bisiesto"},
    {q:"¿En qué deporte se usa un shuttlecock?",a:["Tenis","Bádminton","Squash","Ping Pong"],c:1,h:"La 'plumilla'"},
    {q:"¿Qué país ha ganado más Copas del Mundo de fútbol?",a:["Alemania","Argentina","Italia","Brasil"],c:3,h:"Pentacampeón"},
    {q:"¿Cuánto dura un partido de basketball NBA?",a:["40 min","48 min","50 min","60 min"],c:1,h:"4 cuartos de 12"},
    {q:"¿En qué ciudad se celebraron los JJOO de 2020?",a:["Pekín","Tokio","París","Londres"],c:1,h:"Se jugaron en 2021"},
    {q:"¿Qué deporte se practica en el Tour de France?",a:["Atletismo","Ciclismo","Natación","Esquí"],c:1,h:"Sobre dos ruedas"},
  ],
  cultura: [
    {q:"¿Quién interpretó a Jack en Titanic?",a:["Brad Pitt","Tom Cruise","Leonardo DiCaprio","Johnny Depp"],c:2,h:"Leo..."},
    {q:"¿Qué banda cantó 'Bohemian Rhapsody'?",a:["The Beatles","Queen","Led Zeppelin","Pink Floyd"],c:1,h:"Freddie Mercury"},
    {q:"¿En qué año se estrenó el primer iPhone?",a:["2005","2006","2007","2008"],c:2,h:"Dos mil siete"},
    {q:"¿Cómo se llama el mago protagonista creado por J.K. Rowling?",a:["Gandalf","Harry Potter","Merlín","Dr. Strange"],c:1,h:"El niño que vivió"},
    {q:"¿Qué red social tiene el logo de un pájaro?",a:["Facebook","Instagram","Twitter/X","TikTok"],c:2,h:"Ahora es una X"},
    {q:"¿Cuántas películas hay en la saga original de Star Wars?",a:["3","6","9","12"],c:2,h:"Tres trilogías"},
    {q:"¿Qué videojuego popularizó el Battle Royale?",a:["Minecraft","Fortnite","Call of Duty","Apex Legends"],c:1,h:"Bailes y construcciones"},
    {q:"¿En qué país se creó el anime?",a:["China","Corea","Japón","Tailandia"],c:2,h:"País del sol naciente"},
    {q:"¿Quién es el creador de Facebook?",a:["Bill Gates","Steve Jobs","Mark Zuckerberg","Jeff Bezos"],c:2,h:"Mark Z."},
    {q:"¿Qué superhéroe es conocido como 'El Hombre de Acero'?",a:["Batman","Superman","Iron Man","Thor"],c:1,h:"Krypton"},
  ],
  tech: [
    {q:"¿Qué significa 'HTML'?",a:["HyperText Markup Language","High Tech Modern Language","Hyper Transfer Mode Link","Home Tool Markup Language"],c:0,h:"Lenguaje de marcado"},
    {q:"¿Quién fundó Microsoft?",a:["Steve Jobs","Bill Gates","Elon Musk","Jeff Bezos"],c:1,h:"Bill..."},
    {q:"¿Cuántos bits hay en un byte?",a:["4","6","8","16"],c:2,h:"Dos elevado a tres"},
    {q:"¿Qué empresa creó el sistema Android?",a:["Apple","Google","Microsoft","Samsung"],c:1,h:"Buscador más popular"},
    {q:"¿Qué significa 'CPU'?",a:["Central Program Unit","Computer Personal Use","Central Processing Unit","Core Power Unit"],c:2,h:"Unidad de procesamiento"},
    {q:"¿En qué lenguaje se programa principalmente iOS?",a:["Java","Python","Swift","Ruby"],c:2,h:"Rápido en inglés"},
    {q:"¿Qué empresa creó ChatGPT?",a:["Google","Meta","OpenAI","Microsoft"],c:2,h:"AI abierta"},
    {q:"¿Qué significa 'URL'?",a:["Uniform Resource Locator","Universal Reference Link","Unique Resource Language","United Response Line"],c:0,h:"Localizador de recursos"},
    {q:"¿Cuál fue el primer navegador web popular?",a:["Chrome","Firefox","Netscape","Safari"],c:2,h:"De los 90s"},
    {q:"¿Qué tipo de memoria pierde datos al apagar el PC?",a:["HDD","SSD","RAM","ROM"],c:2,h:"Memoria de acceso aleatorio"},
  ]
};

// ===== GAME STATE =====
const ENTRY_COST = 50;
const TOTAL_LEVELS = 10;
const BASE_TIME = 20; // seconds per question
const PRIZES = [20, 35, 55, 80, 110, 150, 200, 280, 400, 600]; // per level

let balance = 1000;
let selectedCat = 'ciencia';
let lifelines = {fifty:1, skip:1, time:1, hint:1};
let gameState = null; // {level, questions, correct, startTime, totalTime, streak}
let timerInterval = null;
let timeLeft = 0;
let answered = false;
let globalStats = {played:0, won:0, earned:0, streak:0, bestStreak:0};

// ===== INIT =====
function init() {
  renderCategories();
  updateBalance();
  updateHomeStats();
}

function renderCategories() {
  const grid = document.getElementById('catGrid');
  grid.innerHTML = CATEGORIES.map(c => `
    <div class="cat-card ${c.id===selectedCat?'selected':''}" onclick="selectCat('${c.id}')">
      <div class="check">✅</div>
      <div class="cat-emoji">${c.emoji}</div>
      <div class="cat-name">${c.name}</div>
    </div>
  `).join('');
}

function selectCat(id) {
  selectedCat = id;
  renderCategories();
}

// ===== SCREENS =====
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goHome() { showScreen('screenHome'); updateHomeStats(); }

// ===== GAME =====
function startGame() {
  if (balance < ENTRY_COST) { openShop(); return; }
  balance -= ENTRY_COST;
  updateBalance();

  // Shuffle questions for selected category
  const pool = [...QUESTIONS[selectedCat]];
  shuffleArray(pool);
  const questions = pool.slice(0, TOTAL_LEVELS);

  gameState = {
    level: 0,
    questions,
    correct: 0,
    startTime: Date.now(),
    totalTime: 0,
    prizeAccum: 0
  };

  globalStats.played++;
  showScreen('screenGame');
  renderLifelines();
  renderLadder();
  loadQuestion();
}

function loadQuestion() {
  if (gameState.level >= TOTAL_LEVELS) { endGame(true); return; }

  answered = false;
  const q = gameState.questions[gameState.level];
  const cat = CATEGORIES.find(c => c.id === selectedCat);

  document.getElementById('gameCat').innerHTML = `${cat.emoji} ${cat.name}`;
  document.getElementById('gameLevel').textContent = `NIVEL ${gameState.level+1} / ${TOTAL_LEVELS}`;
  document.getElementById('qNum').textContent = `PREGUNTA ${gameState.level+1} DE ${TOTAL_LEVELS}`;
  document.getElementById('qText').textContent = q.q;
  document.getElementById('qPrize').textContent = `Premio: ${PRIZES[gameState.level]} 🪙`;

  const letters = ['A','B','C','D'];
  const ansDiv = document.getElementById('answers');
  ansDiv.innerHTML = q.a.map((a, i) => `
    <div class="ans" id="ans-${i}" onclick="answer(${i})">
      <span class="letter">${letters[i]}</span>${a}
    </div>
  `).join('');

  renderLadder();
  startTimer();
}

function answer(idx) {
  if (answered) return;
  answered = true;
  stopTimer();

  const q = gameState.questions[gameState.level];
  const selected = document.getElementById('ans-' + idx);
  const correct = document.getElementById('ans-' + q.c);

  // Lock all
  document.querySelectorAll('.ans').forEach(a => a.classList.add('locked'));

  if (idx === q.c) {
    // CORRECT
    selected.classList.add('correct');
    gameState.correct++;
    gameState.prizeAccum += PRIZES[gameState.level];
    globalStats.streak++;
    if (globalStats.streak > globalStats.bestStreak) globalStats.bestStreak = globalStats.streak;
    updateStreakPill();

    setTimeout(() => {
      gameState.level++;
      loadQuestion();
    }, 1200);
  } else {
    // WRONG
    selected.classList.add('wrong');
    setTimeout(() => correct.classList.add('correct'), 400);
    globalStats.streak = 0;
    updateStreakPill();

    // Mark ladder step as failed
    const steps = document.querySelectorAll('.ladder-step');
    if (steps[gameState.level]) steps[gameState.level].classList.add('failed');

    setTimeout(() => endGame(false), 1800);
  }
}

function endGame(won) {
  stopTimer();
  gameState.totalTime = Math.floor((Date.now() - gameState.startTime) / 1000);

  let prize = 0;
  if (won) {
    prize = gameState.prizeAccum;
    globalStats.won++;
  } else {
    // Keep half of accumulated prize
    prize = Math.floor(gameState.prizeAccum * 0.5);
  }

  balance += prize;
  globalStats.earned += prize;
  updateBalance();

  // Result screen
  document.getElementById('resIcon').textContent = won ? '🏆' : '😵';
  document.getElementById('resIcon').className = 'result-icon' + (won ? ' win' : '');
  document.getElementById('resTitle').textContent = won ? '¡TORRE COMPLETADA!' : '¡GAME OVER!';
  document.getElementById('resTitle').className = 'result-title ' + (won ? 'win' : 'lose');
  document.getElementById('resSub').textContent = won
    ? `¡Respondiste ${gameState.correct} de ${TOTAL_LEVELS} correctamente!`
    : `Llegaste al nivel ${gameState.level + 1}. ${gameState.correct} respuestas correctas.`;
  document.getElementById('resPrize').textContent = `+${prize} 🪙`;
  document.getElementById('resCorrect').textContent = gameState.correct;
  document.getElementById('resTime').textContent = gameState.totalTime + 's';
  document.getElementById('resStreak').textContent = globalStats.bestStreak;

  showScreen('screenResult');

  if (won) spawnConfetti();
}

// ===== TIMER =====
function startTimer() {
  timeLeft = BASE_TIME * 10; // in tenths
  const fill = document.getElementById('timerFill');
  fill.style.width = '100%';
  fill.className = 'timer-fill';

  timerInterval = setInterval(() => {
    timeLeft--;
    const pct = (timeLeft / (BASE_TIME * 10)) * 100;
    fill.style.width = pct + '%';

    if (pct < 20) fill.className = 'timer-fill danger';
    else if (pct < 40) fill.className = 'timer-fill warning';
    else fill.className = 'timer-fill';

    if (timeLeft <= 0) {
      stopTimer();
      if (!answered) {
        answered = true;
        const q = gameState.questions[gameState.level];
        document.getElementById('ans-' + q.c).classList.add('correct');
        document.querySelectorAll('.ans').forEach(a => a.classList.add('locked'));
        globalStats.streak = 0;
        updateStreakPill();
        const steps = document.querySelectorAll('.ladder-step');
        if (steps[gameState.level]) steps[gameState.level].classList.add('failed');
        setTimeout(() => endGame(false), 1500);
      }
    }
  }, 100);
}

function stopTimer() {
  clearInterval(timerInterval);
}

// ===== LADDER =====
function renderLadder() {
  const el = document.getElementById('ladder');
  el.innerHTML = '';
  for (let i = 0; i < TOTAL_LEVELS; i++) {
    const step = document.createElement('div');
    step.className = 'ladder-step';
    if (i < gameState.level) step.classList.add('done');
    else if (i === gameState.level) step.classList.add('current');
    el.appendChild(step);
  }
}

// ===== LIFELINES =====
function renderLifelines() {
  document.getElementById('lfFifty').textContent = lifelines.fifty;
  document.getElementById('lfSkip').textContent = lifelines.skip;
  document.getElementById('lfTime').textContent = lifelines.time;
  document.getElementById('lfHint').textContent = lifelines.hint;

  document.querySelectorAll('.lifeline').forEach(el => el.classList.remove('used'));
  if (lifelines.fifty <= 0) document.querySelectorAll('.lifeline')[0].classList.add('used');
  if (lifelines.skip <= 0) document.querySelectorAll('.lifeline')[1].classList.add('used');
  if (lifelines.time <= 0) document.querySelectorAll('.lifeline')[2].classList.add('used');
  if (lifelines.hint <= 0) document.querySelectorAll('.lifeline')[3].classList.add('used');
}

function useLifeline(type) {
  if (answered || !gameState) return;
  if (lifelines[type] <= 0) return;

  const q = gameState.questions[gameState.level];

  switch(type) {
    case 'fifty': {
      lifelines.fifty--;
      // Remove 2 wrong answers
      const wrong = [0,1,2,3].filter(i => i !== q.c);
      shuffleArray(wrong);
      const toRemove = wrong.slice(0, 2);
      toRemove.forEach(i => document.getElementById('ans-'+i).classList.add('eliminated'));
      break;
    }
    case 'skip': {
      lifelines.skip--;
      gameState.correct++;
      gameState.prizeAccum += PRIZES[gameState.level];
      answered = true;
      stopTimer();
      document.getElementById('ans-'+q.c).classList.add('correct');
      setTimeout(() => { gameState.level++; loadQuestion(); }, 800);
      break;
    }
    case 'time': {
      lifelines.time--;
      timeLeft += 100; // +10 seconds
      break;
    }
    case 'hint': {
      lifelines.hint--;
      const qText = document.getElementById('qText');
      qText.innerHTML = q.q + `<br><span style="font-size:13px;color:var(--amber);font-weight:400;margin-top:6px;display:inline-block;">💡 ${q.h}</span>`;
      break;
    }
  }
  renderLifelines();
}

// ===== UI HELPERS =====
function updateBalance() {
  document.getElementById('balance').textContent = balance.toLocaleString();
}

function updateHomeStats() {
  document.getElementById('hPlayed').textContent = globalStats.played;
  document.getElementById('hWon').textContent = globalStats.won;
  document.getElementById('hEarned').textContent = globalStats.earned.toLocaleString();
}

function updateStreakPill() {
  const pill = document.getElementById('streakPill');
  const val = document.getElementById('streakV');
  if (globalStats.streak >= 2) {
    pill.style.display = 'flex';
    val.textContent = globalStats.streak;
  } else {
    pill.style.display = 'none';
  }
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function spawnConfetti() {
  const emojis = ['🎉','🏆','⭐','✨','💎','🪙','🎊','👑'];
  for (let i = 0; i < 30; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    c.style.left = Math.random()*100 + 'vw';
    c.style.animationDelay = Math.random()*1.5 + 's';
    c.style.animationDuration = (2 + Math.random()*2) + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4000);
  }
}

// ===== SHOP =====
function openShop() { document.getElementById('shopOverlay').classList.add('open'); }
function closeShop() { document.getElementById('shopOverlay').classList.remove('open'); }

function buyCoins(amount, price) {
  balance += amount;
  updateBalance();
  closeShop();
  flashBalance();
}

function buyLifeline(type, cost) {
  if (balance < cost) return;
  balance -= cost;
  lifelines[type]++;
  updateBalance();
  if (gameState) renderLifelines();
  closeShop();
}

function flashBalance() {
  const el = document.querySelector('.bal-pill');
  el.style.boxShadow = '0 0 25px rgba(255,215,64,0.4)';
  setTimeout(() => el.style.boxShadow = '', 1000);
}

// Keyboard shortcuts
document.addEventListener('keydown', e => {
  if (!gameState || answered) return;
  const map = {1:0, 2:1, 3:2, 4:3, a:0, b:1, c:2, d:3};
  if (e.key in map) answer(map[e.key]);
});

init();
