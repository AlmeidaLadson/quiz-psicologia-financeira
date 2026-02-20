// ══════════════════════════════════════
//   DATA — PROFILES
// ══════════════════════════════════════
const profiles = {
  A: {
    name: "Poupador Silencioso",
    icon: "🔇",
    color: "#4C9A84",
    subtitle: "Fortuna invisível · Longo prazo",
    headline: "Você é o\nPoupador Silencioso",
    description: "Você valoriza a 'fortuna invisível' e entende que a riqueza real é o dinheiro que não foi gasto. Foca na constância e no longo prazo, sabendo que o tempo é a força mais poderosa para o crescimento do patrimônio.",
    biases: [
      {
        name: "Viés do Longo Prazo",
        desc: "Tendência a priorizar a acumulação contínua, às vezes ignorando necessidades e oportunidades do presente."
      },
      {
        name: "Subestimação da Sorte",
        desc: "Pode acreditar que o sucesso vem apenas da disciplina, esquecendo o papel que o acaso e o contexto exercem nos resultados."
      }
    ],
    tips: [
      "Continue poupando mesmo sem um objetivo específico — isso garante a flexibilidade necessária para os imprevistos que ainda não consegue prever.",
      "Lembre-se que o maior dividendo do dinheiro é o controle sobre o seu próprio tempo, não o saldo na conta.",
      "Não interrompa o ciclo da capitalização desnecessariamente; paciência e constância vencem genialidade."
    ],
    chapters: "Cap. 4, 9 e 10"
  },
  B: {
    name: "Caçador de Status",
    icon: "✨",
    color: "#9A4C6C",
    subtitle: "Validação social · Comparação",
    headline: "Você é o\nCaçador de Status",
    description: "Você usa o dinheiro como ferramenta de validação social, confundindo consumo com sucesso. Frequentemente arrisca o que tem e precisa para obter o que não tem e não precisa — um ciclo alimentado pela comparação constante.",
    biases: [
      {
        name: "Paradoxo do Dono do Carro",
        desc: "Acreditar que os outros admiram quem possui o objeto luxuoso, quando na verdade eles admiram apenas o objeto — e já pensam em si mesmos."
      },
      {
        name: "Efeito da Comparação Social",
        desc: "Tendência a tomar decisões financeiras baseadas na inveja ou no desejo de superar financeiramente as pessoas ao redor."
      }
    ],
    tips: [
      "Entenda que ninguém liga tanto para suas posses quanto você mesmo — a plateia está ocupada demais pensando em si.",
      "Aprenda a estabelecer o limite do 'suficiente' para evitar grandes ruínas; a ganância pode destruir conquistas reais.",
      "Cultive humildade e gentileza — elas geram mais respeito genuíno do que qualquer bem de luxo."
    ],
    chapters: "Cap. 3 e 8"
  },
  C: {
    name: "Estrategista Razoável",
    icon: "⚖️",
    color: "#4C6C9A",
    subtitle: "Equilíbrio emocional · Sustentabilidade",
    headline: "Você é o\nEstrategista Razoável",
    description: "Você prioriza planos que permitem 'dormir em paz', mesmo que não sejam os mais rentáveis no papel. Reconhece que não é uma planilha — que emoções fazem parte da equação — e busca estratégias que consegue realmente seguir.",
    biases: [
      {
        name: "Viés da Familiaridade",
        desc: "Preferência por investimentos ou estratégias conhecidas que tragam conforto emocional, mesmo quando outras opções poderiam ser mais adequadas."
      },
      {
        name: "Aversão ao Arrependimento",
        desc: "Escolha de caminhos que minimizem a chance de decepcionar a família ou a si mesmo, mesmo que isso limite possíveis ganhos."
      }
    ],
    tips: [
      "Escolha a estratégia financeira que você consegue manter com consistência — especialmente nos dias ruins e de exaustão emocional.",
      "Não se compare a investidores que estão jogando um jogo diferente do seu; cada um tem objetivos, prazos e tolerâncias únicas.",
      "Use a simplicidade a seu favor — planos complexos falham mais facilmente do que planos medianos executados com disciplina."
    ],
    chapters: "Cap. 11 e 20"
  },
  D: {
    name: "Sobrevivente Precavido",
    icon: "🛡️",
    color: "#7A9A4C",
    subtitle: "Preservação · Margem de segurança",
    headline: "Você é o\nSobrevivente Precavido",
    description: "Você é focado na preservação e na margem de segurança. Acredita que sobreviver a crises é mais importante do que maximizar ganhos de curto prazo — e essa postura, embora conservadora, é um dos maiores ativos de longo prazo.",
    biases: [
      {
        name: "Sedução do Pessimismo",
        desc: "Tendência a dar mais atenção a ameaças e más notícias por parecerem mais 'inteligentes', mesmo quando o progresso acontece silenciosamente ao fundo."
      },
      {
        name: "Aversão à Perda",
        desc: "O medo de perder o que foi construído supera o desejo de ganhar mais — o que protege, mas pode também paralisar em momentos de oportunidade."
      }
    ],
    tips: [
      "Mantenha uma margem para imprevistos sagrada no seu planejamento — ela é o que te mantém no jogo quando o inesperado acontece.",
      "Aceite que muitas coisas darão errado e que isso faz parte do processo; o erro não é sair do jogo, é se expor de forma que um erro te tire dele definitivamente.",
      "Lembre-se que o verdadeiro otimismo não ignora as dificuldades — ele sobrevive a elas."
    ],
    chapters: "Cap. 5 e 17"
  }
};

// ══════════════════════════════════════
//   DATA — QUESTIONS
// ══════════════════════════════════════
const questions = [
  {
    text: "Você recebe um bônus inesperado no trabalho. O que faz primeiro?",
    options: [
      { letter: "A", text: "Coloca tudo no investimento de longo prazo para aproveitar os juros compostos.", profile: "A" },
      { letter: "B", text: "Compra aquele item de marca que seus colegas tanto comentam.", profile: "B" },
      { letter: "C", text: "Divide o valor: uma parte para o futuro e outra para um jantar especial em família.", profile: "C" },
      { letter: "D", text: "Reforça seu fundo de reserva para o caso de uma demissão futura.", profile: "D" }
    ]
  },
  {
    text: "O mercado financeiro está em queda livre e as notícias são péssimas. Sua reação é:",
    options: [
      { letter: "A", text: "Ignorar as notícias; seu plano foi feito para décadas, não para meses.", profile: "A" },
      { letter: "B", text: "Sentir-se ansioso porque seu patrimônio 'visível' está diminuindo.", profile: "B" },
      { letter: "C", text: "Manter o plano, pois ele foi desenhado para ser suportável mesmo em crises.", profile: "C" },
      { letter: "D", text: "Reavaliar tudo com cautela, pois o pessimismo parece o caminho mais lógico agora.", profile: "D" }
    ]
  },
  {
    text: "Qual é a sua definição de \"ser rico\"?",
    options: [
      { letter: "A", text: "Ter ativos que crescem silenciosamente sem que ninguém perceba.", profile: "A" },
      { letter: "B", text: "Ter um estilo de vida que desperte a admiração e o respeito das pessoas.", profile: "B" },
      { letter: "C", text: "Ter o conforto necessário para tomar decisões sem estresse financeiro.", profile: "C" },
      { letter: "D", text: "Ter uma segurança financeira que garanta que você nunca ficará desamparado.", profile: "D" }
    ]
  },
  {
    text: "Ao planejar uma grande compra, como um carro, o que mais pesa na sua decisão?",
    options: [
      { letter: "A", text: "O custo de manutenção e quanto esse dinheiro renderia se ficasse guardado.", profile: "A" },
      { letter: "B", text: "O impacto que o modelo terá na sua imagem social e status.", profile: "B" },
      { letter: "C", text: "Se a parcela cabe no orçamento sem tirar o sono da sua família.", profile: "C" },
      { letter: "D", text: "A confiabilidade do bem e se ele não trará riscos financeiros futuros.", profile: "D" }
    ]
  },
  {
    text: "Como você lida com a poupança mensal?",
    options: [
      { letter: "A", text: "É uma prioridade absoluta; você poupa mesmo sem um motivo específico.", profile: "A" },
      { letter: "B", text: "É difícil poupar quando há tantas experiências e produtos novos para consumir.", profile: "B" },
      { letter: "C", text: "Você poupa o que é razoável para manter o equilíbrio entre o presente e o futuro.", profile: "C" },
      { letter: "D", text: "Você poupa por medo de que algo dê errado no futuro e você precise de proteção.", profile: "D" }
    ]
  },
  {
    text: "Você vê um vizinho com um carro de luxo novo. O que passa pela sua cabeça?",
    options: [
      { letter: "A", text: '"Imagino quanto esse dinheiro renderia em fundos de índice."', profile: "A" },
      { letter: "B", text: '"Ele deve ter muito sucesso; eu gostaria de alcançar esse nível."', profile: "B" },
      { letter: "C", text: '"Cada um joga seu jogo; o meu foco é o que funciona para mim."', profile: "C" },
      { letter: "D", text: '"Gastar tanto assim parece arriscado; e se a economia piorar?"', profile: "D" }
    ]
  },
  {
    text: "Sobre o seu futuro financeiro, qual afirmação te representa mais?",
    options: [
      { letter: "A", text: "A constância e o tempo curam quase todos os erros de investimento.", profile: "A" },
      { letter: "B", text: "O sucesso depende de estar atento às melhores oportunidades de ganho e consumo.", profile: "B" },
      { letter: "C", text: "O melhor plano é aquele que consigo seguir mesmo nos dias de exaustão.", profile: "C" },
      { letter: "D", text: "A única certeza é que imprevistos vão acontecer, então é melhor estar preparado.", profile: "D" }
    ]
  },
  {
    text: "Qual é o seu maior medo em relação ao dinheiro?",
    options: [
      { letter: "A", text: "Interromper o processo de crescimento dos ativos antes da hora.", profile: "A" },
      { letter: "B", text: "Não ser reconhecido como uma pessoa bem-sucedida pelo que possui.", profile: "B" },
      { letter: "C", text: "Ter que abandonar minha estratégia por ela ser difícil demais de seguir.", profile: "C" },
      { letter: "D", text: "Sofrer uma perda catastrófica que anule tudo o que construí.", profile: "D" }
    ]
  },
  {
    text: "Você prefere um investimento que:",
    options: [
      { letter: "A", text: "Tenha retornos médios, mas que nunca precise ser interrompido.", profile: "A" },
      { letter: "B", text: "Seja popular e mostre que você está por dentro das tendências.", profile: "B" },
      { letter: "C", text: "Seja simples de entender e não exija cálculos complexos todo dia.", profile: "C" },
      { letter: "D", text: "Tenha o menor risco possível, priorizando a sobrevivência do patrimônio.", profile: "D" }
    ]
  },
  {
    text: "Para você, liberdade financeira significa:",
    options: [
      { letter: "A", text: "Ter uma fortuna invisível que compra o controle total do seu tempo.", profile: "A" },
      { letter: "B", text: "Ter poder de compra para adquirir o que desejar no momento.", profile: "B" },
      { letter: "C", text: "Poder fazer escolhas razoáveis sem ser escravo de planilhas frias.", profile: "C" },
      { letter: "D", text: "Não ter que se preocupar com o amanhã, aconteça o que acontecer.", profile: "D" }
    ]
  }
];

// ══════════════════════════════════════
//   STATE
// ══════════════════════════════════════
let currentQ = 0;
let answers = new Array(10).fill(null);
let scores = { A: 0, B: 0, C: 0, D: 0 };

// ══════════════════════════════════════
//   NAVIGATION
// ══════════════════════════════════════
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

function startQuiz() {
  currentQ = 0;
  answers = new Array(10).fill(null);
  scores = { A: 0, B: 0, C: 0, D: 0 };
  renderQuestion();
  showScreen('screen-quiz');
}

function restart() {
  startQuiz();
}

// ══════════════════════════════════════
//   QUIZ LOGIC
// ══════════════════════════════════════
function renderQuestion() {
  const q = questions[currentQ];
  const qNum = currentQ + 1;

  document.getElementById('progress-count').textContent = `${qNum} / 10`;
  document.getElementById('progress-fill').style.width = `${qNum * 10}%`;
  document.getElementById('q-number').textContent = `Questão ${String(qNum).padStart(2, '0')}`;
  document.getElementById('q-text').textContent = q.text;

  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';

  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'option-btn' + (answers[currentQ] === opt.profile ? ' selected' : '');
    btn.innerHTML = `<span class="option-letter">${opt.letter}</span><span>${opt.text}</span>`;
    btn.onclick = () => selectOption(opt.profile, btn);
    grid.appendChild(btn);
  });

  const card = document.getElementById('question-card');
  card.style.animation = 'none';
  card.offsetHeight; // reflow trigger
  card.style.animation = 'cardIn 0.4s ease forwards';

  updateNav();
}

function selectOption(profile, btn) {
  answers[currentQ] = profile;
  document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  updateNav();
}

function updateNav() {
  const nextBtn = document.getElementById('btn-next');
  const backBtn = document.getElementById('btn-back');
  const hasAnswer = answers[currentQ] !== null;

  nextBtn.classList.toggle('enabled', hasAnswer);
  nextBtn.textContent = currentQ === 9 ? 'Ver resultado →' : 'Próxima →';
  backBtn.style.visibility = currentQ === 0 ? 'hidden' : 'visible';
}

function nextQuestion() {
  if (answers[currentQ] === null) return;
  if (currentQ < 9) {
    currentQ++;
    renderQuestion();
  } else {
    computeResult();
  }
}

function prevQuestion() {
  if (currentQ > 0) {
    currentQ--;
    renderQuestion();
  }
}

// ══════════════════════════════════════
//   RESULT
// ══════════════════════════════════════
function computeResult() {
  scores = { A: 0, B: 0, C: 0, D: 0 };
  answers.forEach(a => { if (a) scores[a]++; });

  const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  const profile = profiles[winner];

  document.getElementById('result-headline').innerHTML =
    profile.headline.replace('\n', '<br>');

  document.getElementById('result-card').style.setProperty('--profile-color', profile.color);
  document.getElementById('result-icon').textContent = profile.icon;
  document.getElementById('result-name').textContent = profile.name;
  document.getElementById('result-subtitle').textContent = profile.subtitle + ' · ' + profile.chapters;
  document.getElementById('result-desc').textContent = profile.description;

  const biasesEl = document.getElementById('result-biases');
  biasesEl.innerHTML = profile.biases.map(b => `
    <div class="bias-item">
      <p class="bias-name">${b.name}</p>
      <p class="bias-desc">${b.desc}</p>
    </div>`).join('');

  const tipsEl = document.getElementById('result-tips');
  tipsEl.innerHTML = profile.tips.map((t, i) => `
    <div class="tip-item">
      <span class="tip-number">${i + 1}</span>
      <p class="tip-text">${t}</p>
    </div>`).join('');

  const profileNames = {
    A: 'Poupador Silencioso',
    B: 'Caçador de Status',
    C: 'Estrategista Razoável',
    D: 'Sobrevivente Precavido'
  };
  const profileColors = {
    A: '#4C9A84',
    B: '#9A4C6C',
    C: '#4C6C9A',
    D: '#7A9A4C'
  };

  const barsEl = document.getElementById('score-bars');
  barsEl.innerHTML = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .map(([key, val]) => `
      <div class="score-row">
        <span class="score-label">${profileNames[key]}</span>
        <div class="score-track">
          <div class="score-fill" style="width:0%; background:${profileColors[key]}" data-w="${val * 10}%"></div>
        </div>
        <span class="score-val">${val}</span>
      </div>`).join('');

  showScreen('screen-result');

  // Animate bars after paint
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.querySelectorAll('.score-fill').forEach(el => {
        el.style.width = el.dataset.w;
      });
    });
  });
}

// ══════════════════════════════════════
//   SHARE
// ══════════════════════════════════════
function shareResult() {
  const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  const msg = `Meu perfil financeiro é: ${profiles[winner].name} — Baseado em A Psicologia Financeira, de Morgan Housel.`;
  if (navigator.share) {
    navigator.share({ title: 'Meu Perfil Financeiro', text: msg });
  } else {
    navigator.clipboard.writeText(msg).then(() => alert('Texto copiado! Cole onde quiser compartilhar.'));
  }
}

// ══════════════════════════════════════
//   INIT
// ══════════════════════════════════════
document.getElementById('btn-back').style.visibility = 'hidden';
