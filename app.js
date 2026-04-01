// ==========================================
// LÓGICA PRINCIPAL — CodeHospital
// ==========================================

// ─── ESTADO DO JOGO ─────────────────────
let state = {
  playerName: '',
  xp: 0,
  level: 1,
  streak: 0,
  maxStreak: 0,
  totalChallenges: 0,
  noHintStreak: 0,
  usedHintThisChallenge: false,
  currentModuleIdx: 0,
  currentChallengeIdx: 0,
  completedModules: [],
  completedChallenges: [],
  unlockedAchievements: [],
  moduleStats: {}  // { modId: { correct, total } }
};

// ─── CONSTANTES ──────────────────────────
const XP_PER_LEVEL = 100;
const HINT_COST = 10;
const LEVELS = [
  { level: 1, title: 'Assistente de Enfermagem' },
  { level: 2, title: 'Técnico de Enfermagem' },
  { level: 3, title: 'Enfermeiro Júnior' },
  { level: 4, title: 'Desenvolvedor Pleno' },
  { level: 5, title: 'Engenheiro Sênior' },
];

// ─── SAVE / LOAD ─────────────────────────────
// Chave única por jogador — nunca sobrescreve outros perfis
function getSaveKey(playerName) {
  return 'codehospital_state_' + playerName.toLowerCase().trim();
}

function saveState() {
  if (!state.playerName) return;
  localStorage.setItem(getSaveKey(state.playerName), JSON.stringify(state));
}

// Carrega o perfil de um jogador específico.
// Retorna true se encontrou save, false se é novo jogador.
function loadState(playerName) {
  const saved = localStorage.getItem(getSaveKey(playerName));
  if (saved) {
    try {
      state = JSON.parse(saved);
      return true;
    } catch(e) {
      console.error('Erro ao carregar save de', playerName, e);
      return false;
    }
  }
  return false;
}

// ─── INÍCIO DO JOGO ──────────────────────
function startGame() {
  const nameInput = document.getElementById('player-name');
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.style.borderColor = 'var(--danger)';
    nameInput.placeholder = 'Por favor, insira seu nome!';
    nameInput.focus();
    setTimeout(() => { nameInput.style.borderColor = ''; }, 2000);
    return;
  }

  // Verifica se existe save específico para este nome
  const hasSave = loadState(name);
  if (hasSave && state.playerName.toLowerCase().trim() === name.toLowerCase().trim()) {
    // Retoma o progresso do jogador existente
  } else {
    // Novo jogador: cria estado zerado sem apagar outros perfis
    state = {
      playerName: name,
      xp: 0, level: 1, streak: 0, maxStreak: 0,
      totalChallenges: 0, noHintStreak: 0,
      usedHintThisChallenge: false,
      currentModuleIdx: 0, currentChallengeIdx: 0,
      completedModules: [], completedChallenges: [],
      unlockedAchievements: [], moduleStats: {}
    };
    saveState(); // Cria a chave 'codehospital_state_nome' no localStorage
  }

  document.getElementById('screen-welcome').classList.remove('active');
  document.getElementById('screen-game').style.display = 'flex';
  document.getElementById('screen-game').style.flexDirection = 'column';

  renderHeader();
  renderModuleNav();
  renderAchievements();
  showLesson();
}

// ─── HEADER ──────────────────────────────
function renderHeader() {
  document.getElementById('player-name-display').textContent = state.playerName;
  const xpInLevel = state.xp % XP_PER_LEVEL;
  const pct = (xpInLevel / XP_PER_LEVEL) * 100;
  document.getElementById('xp-bar').style.width = pct + '%';
  document.getElementById('xp-text').textContent = `${state.xp} XP total`;
  const levelInfo = LEVELS[Math.min(state.level - 1, LEVELS.length - 1)];
  document.getElementById('level-badge').textContent = `Nv ${state.level} · ${levelInfo.title}`;
  document.getElementById('streak-count').textContent = state.streak;
}

// ─── NAVEGAÇÃO DE MÓDULOS ────────────────
function renderModuleNav() {
  const nav = document.getElementById('module-nav');
  nav.innerHTML = '';
  MODULES.forEach((mod, idx) => {
    const isCompleted = state.completedModules.includes(mod.id);
    const isActive   = idx === state.currentModuleIdx;
    const isLocked   = idx > state.currentModuleIdx && !state.completedModules.includes(MODULES[idx - 1]?.id);

    const item = document.createElement('div');
    item.className = 'module-nav-item' +
      (isActive ? ' active' : '') +
      (isCompleted ? ' completed' : '') +
      (isLocked ? ' locked' : '');

    item.innerHTML = `
      <span>${mod.icon}</span>
      <span class="module-name">${mod.title}</span>
      <span class="module-status" title="${isCompleted ? 'Concluído' : isLocked ? 'Bloqueado' : 'Disponível'}">
        ${isCompleted ? '✅' : isLocked ? '🔒' : '▶️'}
      </span>
    `;

    if (!isLocked) {
      item.addEventListener('click', () => {
        state.currentModuleIdx = idx;
        state.currentChallengeIdx = 0;
        renderModuleNav();
        showLesson();
      });
    }
    nav.appendChild(item);
  });
}

// ─── CONQUISTAS ──────────────────────────
function renderAchievements() {
  const container = document.getElementById('achievements-list');
  container.innerHTML = '';
  ACHIEVEMENTS.forEach(ach => {
    const unlocked = state.unlockedAchievements.includes(ach.id);
    const badge = document.createElement('span');
    badge.className = 'achievement-badge ' + (unlocked ? 'unlocked' : 'locked');
    badge.textContent = ach.icon;
    badge.title = `${ach.name}: ${ach.desc}${unlocked ? ' ✅' : ' (bloqueado)'}`;
    container.appendChild(badge);
  });
}

function checkAchievements() {
  ACHIEVEMENTS.forEach(ach => {
    if (!state.unlockedAchievements.includes(ach.id) && ach.condition(state)) {
      state.unlockedAchievements.push(ach.id);
      showAchievementPopup(ach);
    }
  });
}

function showAchievementPopup(ach) {
  document.getElementById('ach-icon').textContent = ach.icon;
  document.getElementById('ach-name').textContent = ach.name;
  document.getElementById('ach-desc').textContent = ach.desc;
  document.getElementById('achievement-popup').classList.remove('hidden');
}

function closeAchievement() {
  document.getElementById('achievement-popup').classList.add('hidden');
  renderAchievements();
}

// ─── AULA (TEORIA) ───────────────────────
function showLesson() {
  const mod = MODULES[state.currentModuleIdx];
  if (!mod) return;

  const ls = mod.lesson;
  document.getElementById('lesson-module-badge').textContent = mod.icon + ' Módulo ' + (state.currentModuleIdx + 1);
  document.getElementById('lesson-title').textContent = ls.title;

  // Analogia
  document.getElementById('lesson-analogy').innerHTML = `
    <div class="lesson-analogy-label">${ls.analogy.label}</div>
    <div class="lesson-analogy-text">${ls.analogy.text}</div>
  `;

  // Teoria
  document.getElementById('lesson-theory').innerHTML = ls.theory;

  // Exemplo de código
  const ex = ls.example;
  let lines = ex.code.map((line, i) => {
    const hasComment = line.comment && line.comment.trim() !== '';
    return `<div class="code-line">
      <span class="ln">${i + 1}</span>
      <span class="code-fragment">${line.text}</span>
      ${hasComment ? `<span class="code-comment">&nbsp;&nbsp;${line.comment}</span>` : ''}
    </div>`;
  }).join('');
  document.getElementById('lesson-example').innerHTML = `
    <div class="lesson-example-header">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${ex.filename}</div>
    <pre><div class="code-lines">${lines}</div></pre>
  `;

  // Atualizar texto do botão
  const challengeIdx = state.currentChallengeIdx;
  const challenge = mod.challenges[challengeIdx];
  document.getElementById('btn-go-challenge').innerHTML = `
    <span>${challenge ? 'Ir para o Desafio ' + (challengeIdx + 1) + ' de ' + mod.challenges.length + '!' : 'Revisão Concluída'}</span>
    <span class="btn-icon">⚡</span>
  `;

  showCard('lesson');
}

// ─── DESAFIO ─────────────────────────────
function startChallenge() {
  const mod = MODULES[state.currentModuleIdx];
  const challenge = mod.challenges[state.currentChallengeIdx];
  if (!challenge) { checkModuleComplete(); return; }

  state.usedHintThisChallenge = false;

  document.getElementById('challenge-module-badge').textContent = mod.icon + ' Módulo ' + (state.currentModuleIdx + 1);
  const diffEl = document.getElementById('challenge-difficulty');
  diffEl.textContent = challenge.diffLabel;
  diffEl.className = 'challenge-difficulty diff-' + challenge.difficulty;
  document.getElementById('challenge-title').textContent = challenge.title;
  document.getElementById('challenge-scenario').innerHTML = challenge.scenario;

  // Hint
  document.getElementById('hint-box').classList.add('hidden');
  document.getElementById('hint-box').innerHTML = '';
  document.getElementById('btn-hint').style.display = challenge.hint ? 'flex' : 'none';

  // Roteador de tipos
  const type = challenge.type || 'fill-blank';
  if (type === 'find-the-bug') buildFindBugEditor(challenge);
  else if (type === 'write-function') buildWriteFunctionEditor(challenge);
  else if (type === 'code-review') buildCodeReviewEditor(challenge);
  else buildCodeEditor(challenge);

  showCard('challenge');
}

// ─── find-the-bug ────────────────────────
function buildFindBugEditor(challenge) {
  const editor = document.getElementById('code-editor');
  let html = `<div class="code-editor-header">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;debug.js</div><div class="code-lines find-bug-lines">`;
  challenge.lines.forEach((line, i) => {
    html += `<div class="code-line find-bug-line" data-idx="${i}" data-hasbug="${line.hasBug}" onclick="toggleBugLine(this)">
      <span class="ln">${i+1}</span>
      <span class="code-fragment">${escapeHtml(line.text)}</span>
    </div>`;
  });
  html += `</div><p class="find-bug-instructions">👆 Clique nas linha(s) com bug para marcá-las, depois clique em <strong>Verificar</strong>.</p>`;
  editor.innerHTML = html;
}

function toggleBugLine(el) {
  el.classList.toggle('selected-bug');
}

// ─── write-function ──────────────────────
function buildWriteFunctionEditor(challenge) {
  const editor = document.getElementById('code-editor');
  editor.innerHTML = `
    <div class="code-editor-header">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;solucao.js</div>
    <textarea id="write-function-area" class="write-function-area" spellcheck="false" autocorrect="off"
      rows="10">${escapeHtml(challenge.startingCode)}</textarea>
    <div id="write-function-tests" class="write-function-tests"></div>
  `;
}

// ─── code-review ─────────────────────────
function buildCodeReviewEditor(challenge) {
  const editor = document.getElementById('code-editor');
  let problemsHtml = challenge.problems.map(p => `
    <label class="review-problem-item">
      <input type="checkbox" class="review-checkbox" data-id="${p.id}" data-real="${p.isActualProblem}">
      <span>${p.text}</span>
    </label>
  `).join('');

  editor.innerHTML = `
    <div class="code-editor-header">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;junior-code.js</div>
    <pre class="code-review-pre">${escapeHtml(challenge.juniorCode)}</pre>
    <div class="code-review-problems">
      <p class="review-instructions">🔍 Marque todos os problemas reais de boas práticas:</p>
      ${problemsHtml}
    </div>
  `;
}



function buildCodeEditor(challenge) {
  const editor = document.getElementById('code-editor');
  let html = `<div class="code-editor-header">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;desafio.js</div><div class="code-lines">`;

  challenge.lines.forEach((line, i) => {
    html += `<div class="code-line"><span class="ln">${i + 1}</span>`;
    if (line.blank === null) {
      // Linha estática
      html += `<span class="code-fragment">${escapeHtml(line.pre)}</span>`;
      if (line.comment) html += `<span class="code-comment">&nbsp;&nbsp;${escapeHtml(line.comment)}</span>`;
    } else {
      // Linha com lacuna
      html += `<span class="code-fragment">${escapeHtml(line.pre)}</span>`;
      html += `<input class="blank-input" type="text" data-line="${i}" data-answer="${escapeAttr(line.blank)}" placeholder="?" spellcheck="false" autocorrect="off" autocomplete="off">`;
      html += `<span class="code-fragment">${escapeHtml(line.post)}</span>`;
      if (line.comment) html += `<span class="code-comment">&nbsp;&nbsp;${escapeHtml(line.comment)}</span>`;
    }
    html += `</div>`;
  });

  html += `</div>`;
  editor.innerHTML = html;

  // Enter para avançar campo
  const inputs = editor.querySelectorAll('.blank-input');
  inputs.forEach((inp, i) => {
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (i < inputs.length - 1) inputs[i + 1].focus();
        else checkAnswer();
      }
    });
  });
  if (inputs.length > 0) setTimeout(() => inputs[0].focus(), 100);
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escapeAttr(str) {
  if (!str) return '';
  return str.replace(/"/g, '&quot;');
}

// ─── DICA SOCRÁTICA ──────────────────────
function showHint() {
  const mod = MODULES[state.currentModuleIdx];
  const challenge = mod.challenges[state.currentChallengeIdx];
  const hintBox = document.getElementById('hint-box');
  const hint = challenge.hint;

  if (hintBox.classList.contains('hidden')) {
    if (!state.usedHintThisChallenge) {
      state.usedHintThisChallenge = true;
      state.noHintStreak = 0;
      state.xp = Math.max(0, state.xp - HINT_COST);
      renderHeader();
    }
    // Suporte a dica socrática (objeto) ou string simples
    if (hint && typeof hint === 'object') {
      hintBox.innerHTML = `
        <div class="hint-socratic">
          <div class="hint-question">❓ ${hint.question}</div>
          ${hint.docs ? `<div class="hint-docs">📚 ${hint.docs}</div>` : ''}
          ${hint.think ? `<div class="hint-think">💡 <strong>Pense em:</strong> ${hint.think}</div>` : ''}
        </div>`;
    } else {
      hintBox.innerHTML = hint;
    }
    hintBox.classList.remove('hidden');
    document.getElementById('btn-hint').innerHTML = '💡 Mentoria ativa <span class="hint-cost">(usada)</span>';
  }
}

// ─── VERIFICAR RESPOSTA ──────────────────
function checkAnswer() {
  const mod = MODULES[state.currentModuleIdx];
  const challenge = mod.challenges[state.currentChallengeIdx];
  const type = challenge.type || 'fill-blank';

  if (type === 'find-the-bug') checkFindBug(challenge);
  else if (type === 'write-function') checkWriteFunction(challenge);
  else if (type === 'code-review') checkCodeReview(challenge);
  else checkFillBlank(challenge);
}

// ── find-the-bug ──
function checkFindBug(challenge) {
  const selected = document.querySelectorAll('.find-bug-line.selected-bug');
  const bugLines = challenge.lines.map((l, i) => l.hasBug ? i : -1).filter(i => i >= 0);
  const selectedIdx = [...selected].map(el => parseInt(el.dataset.idx));

  const allBugsFound = bugLines.every(i => selectedIdx.includes(i));
  const noFalsePositive = selectedIdx.every(i => bugLines.includes(i));

  if (allBugsFound && noFalsePositive && selected.length > 0) {
    // Feedback das linhas certas
    selected.forEach(el => el.classList.add('correct-bug'));
    handleSuccess(challenge);
  } else {
    // Mostrar qual linha tem bug
    let explanation = '';
    if (selected.length === 0) {
      explanation = 'Você precisa clicar em pelo menos uma linha. Leia cada instrução com atenção.';
    } else if (!noFalsePositive) {
      explanation = 'Você marcou uma linha que não tem bug. Revise as linhas selecionadas.';
    } else {
      // Há bugs não marcados — revelar
      const bugInfo = challenge.lines
        .map((l, i) => l.hasBug ? l.bugExplanation : null)
        .filter(Boolean)
        .join('<br><br>');
      explanation = `Não foram todos os bugs encontrados. <br><br>${bugInfo}`;
    }
    const feedbackHtml = `<div class="feedback-emoji">🔍</div>
      <div class="feedback-title">Continue Investigando!</div>
      <div class="feedback-msg">${explanation}</div>`;
    showFeedback('error', feedbackHtml);
  }
}

// ── write-function ──
function checkWriteFunction(challenge) {
  const code = document.getElementById('write-function-area').value;
  const resultsEl = document.getElementById('write-function-tests');
  if (!code.trim() || code.trim() === challenge.startingCode.trim()) {
    resultsEl.innerHTML = '<div class="test-result fail">⚠️ Escreva sua implementação antes de verificar!</div>';
    return;
  }

  // Módulos async/mockFetch recebem feedback teórico
  if (challenge.isAsync) {
    handleSuccess(challenge);
    return;
  }

  let passed = 0, total = challenge.testCases.length, failMsg = '';
  for (const tc of challenge.testCases) {
    try {
      const fn = new Function(`${code}; return ${challenge.functionName}(...arguments);`);
      const args = tc.args;
      const result = fn(...args);
      const ok = JSON.stringify(result) === JSON.stringify(tc.expected);
      if (ok) { passed++; }
      else { failMsg = `<div class="test-result fail">❌ Entrada: <code>${JSON.stringify(args)}</code><br>Esperado: <code>${JSON.stringify(tc.expected)}</code><br>Obtido: <code>${JSON.stringify(result)}</code></div>`; break; }
    } catch(e) {
      failMsg = `<div class="test-result fail">❌ Erro de execução: <code>${e.message}</code></div>`;
      break;
    }
  }

  if (passed === total) {
    resultsEl.innerHTML = `<div class="test-result pass">✅ Todos os ${total} testes passaram!</div>`;
    handleSuccess(challenge);
  } else {
    resultsEl.innerHTML = `<div class="test-result fail">${passed}/${total} testes passaram.</div>${failMsg}`;
    const feedbackHtml = `<div class="feedback-emoji">🧪</div>
      <div class="feedback-title">Testes Falhando</div>
      <div class="feedback-msg">Sua implementação ainda não está correta. Verifique os resultados dos testes abaixo do editor e use a mentoria se precisar de orientação.</div>`;
    showFeedback('error', feedbackHtml);
  }
}

// ── code-review ──
function checkCodeReview(challenge) {
  const checkboxes = document.querySelectorAll('.review-checkbox');
  const realProblems = challenge.problems.filter(p => p.isActualProblem).map(p => p.id);
  const checked = [...checkboxes].filter(c => c.checked).map(c => c.dataset.id);
  const isReal = id => challenge.problems.find(p => p.id === id).isActualProblem;

  const truePositives = checked.filter(id => isReal(id));
  const falsePositives = checked.filter(id => !isReal(id));
  const falseNegatives = realProblems.filter(id => !checked.includes(id));

  if (falsePositives.length === 0 && falseNegatives.length === 0 && checked.length > 0) {
    handleSuccess(challenge);
  } else {
    let msg = `Acertou ${truePositives.length}/${realProblems.length} problemas reais.`;
    let details = '';
    if (falsePositives.length > 0) {
      details += `<br><strong>Marcou mas não é problema real:</strong> `;
      details += falsePositives.map(id => {
        const p = challenge.problems.find(x => x.id === id);
        return `<br>• ${p.text} — ${p.explanation}`;
      }).join('');
    }
    if (falseNegatives.length > 0) {
      details += `<br><strong>Perdeu estes problemas reais:</strong> `;
      details += falseNegatives.map(id => {
        const p = challenge.problems.find(x => x.id === id);
        return `<br>• ${p.text} — ${p.explanation}`;
      }).join('');
    }
    const feedbackHtml = `<div class="feedback-emoji">🧹</div>
      <div class="feedback-title">Review Incompleto</div>
      <div class="feedback-msg">${msg}${details}</div>`;
    showFeedback('error', feedbackHtml);
  }
}

// ── fill-blank (original) ──
function checkFillBlank(challenge) {
  const inputs = document.querySelectorAll('.blank-input');
  let allCorrect = true, wrongAnswers = [];

  inputs.forEach(inp => {
    const expected = inp.dataset.answer.trim().toLowerCase().replace(/\s+/g, ' ');
    const given    = inp.value.trim().toLowerCase().replace(/\s+/g, ' ');
    inp.classList.remove('correct', 'incorrect');
    if (given === expected) { inp.classList.add('correct'); }
    else { inp.classList.add('incorrect'); allCorrect = false; wrongAnswers.push({ given, expected, original: inp.dataset.answer }); }
  });

  if (allCorrect) handleSuccess(challenge);
  else {
    state.streak = 0;
    const modId = MODULES[state.currentModuleIdx].id;
    if (!state.moduleStats[modId]) state.moduleStats[modId] = { correct: 0, total: 0 };
    state.moduleStats[modId].total++;

    let errorExplanation = 'Confira as lacunas marcadas em vermelho e tente novamente.';
    if (challenge.errors && wrongAnswers.length > 0) {
      for (const [key, msg] of Object.entries(challenge.errors)) {
        const keyLow = key.toLowerCase().replace(/\s+/g, ' ');
        for (const wa of wrongAnswers) {
          if (wa.given.includes(keyLow)) { errorExplanation = msg; break; }
        }
      }
    }
    const correctAnswers = wrongAnswers.map(wa =>
      `<div>Esperado: <code>${wa.original}</code> &nbsp;|&nbsp; Você digitou: <code>${wa.given || '(em branco)'}</code></div>`
    ).join('');
    const feedbackHtml = `<div class="feedback-emoji">🤔</div>
      <div class="feedback-title">Quase! Vamos revisar?</div>
      <div class="feedback-msg">${errorExplanation}</div>
      <div class="feedback-correct-answer"><div class="feedback-correct-answer-label">Comparação:</div>${correctAnswers}</div>`;
    showFeedback('error', feedbackHtml);
  }
}



function handleSuccess(challenge) {
  const xpEarned = state.usedHintThisChallenge
    ? Math.floor(challenge.xpReward * 0.7)
    : challenge.xpReward;

  state.xp += xpEarned;
  state.streak++;
  state.maxStreak = Math.max(state.maxStreak, state.streak);
  state.totalChallenges++;
  if (!state.usedHintThisChallenge) state.noHintStreak++;
  if (!state.completedChallenges.includes(challenge.id)) {
    state.completedChallenges.push(challenge.id);
  }

  // Level up?
  const newLevel = Math.floor(state.xp / XP_PER_LEVEL) + 1;
  const didLevelUp = newLevel > state.level;
  state.level = newLevel;

  // Estatísticas do módulo
  const modId = MODULES[state.currentModuleIdx].id;
  if (!state.moduleStats[modId]) state.moduleStats[modId] = { correct: 0, total: 0 };
  state.moduleStats[modId].correct++;
  state.moduleStats[modId].total++;

  saveState();
  renderHeader();
  checkAchievements();

  const feedbackHtml = `
    <div class="feedback-emoji">${challenge.success.emoji}</div>
    <div class="feedback-title">${challenge.success.title}</div>
    <div class="feedback-msg">${challenge.success.msg}</div>
    <div class="feedback-explanation">${challenge.success.explanation}</div>
    <div class="xp-gained">+${xpEarned} XP ${didLevelUp ? '🎉 NÍVEL ' + state.level + '!' : ''} ${state.streak >= 3 ? '🔥 x' + state.streak : ''}</div>
  `;

  showFeedback('success', feedbackHtml);
}

function handleError(challenge, wrongAnswers) {
  state.streak = 0;

  // Estatísticas do módulo
  const modId = MODULES[state.currentModuleIdx].id;
  if (!state.moduleStats[modId]) state.moduleStats[modId] = { correct: 0, total: 0 };
  state.moduleStats[modId].total++;

  // Detectar mensagem de erro específica
  let errorExplanation = 'Confira as lacunas marcadas em vermelho e tente novamente.';
  if (challenge.errors && wrongAnswers.length > 0) {
    for (const [key, msg] of Object.entries(challenge.errors)) {
      const keyLow = key.toLowerCase().replace(/\s+/g, ' ');
      for (const wa of wrongAnswers) {
        if (wa.given.includes(keyLow)) {
          errorExplanation = msg;
          break;
        }
      }
    }
  }

  // Mostrar resposta correta quando erra
  const correctAnswers = wrongAnswers.map(wa =>
    `<div>Esperado: <code>${wa.original}</code> &nbsp;|&nbsp; Você digitou: <code>${wa.given || '(em branco)'}</code></div>`
  ).join('');

  const feedbackHtml = `
    <div class="feedback-emoji">🤔</div>
    <div class="feedback-title">Quase! Vamos revisar?</div>
    <div class="feedback-msg">${errorExplanation}</div>
    <div class="feedback-correct-answer">
      <div class="feedback-correct-answer-label">Comparação de respostas:</div>
      ${correctAnswers}
    </div>
    <div class="feedback-explanation">
      💡 <strong>Dica:</strong> Verifique as lacunas em vermelho com atenção. Use a dica se precisar!
    </div>
  `;

  showFeedback('error', feedbackHtml);
}

function showFeedback(type, html) {
  const panel = document.getElementById('feedback-panel');
  const content = document.getElementById('feedback-content');
  content.className = 'feedback-content ' + type;
  content.innerHTML = html;

  const mod = MODULES[state.currentModuleIdx];
  const isLast = state.currentChallengeIdx >= mod.challenges.length - 1;
  const btnText = document.getElementById('btn-next-text');

  if (type === 'error') {
    btnText.textContent = 'Tentar Novamente';
    document.getElementById('btn-next').onclick = () => retryChallenge();
  } else if (isLast) {
    btnText.textContent = 'Concluir Módulo!';
    document.getElementById('btn-next').onclick = () => checkModuleComplete();
  } else {
    btnText.textContent = 'Próximo Desafio →';
    document.getElementById('btn-next').onclick = () => nextChallenge();
  }

  showCard('feedback');
}

function retryChallenge() {
  startChallenge();
}

// ─── PRÓXIMOS PASSOS ─────────────────────
function nextChallenge() {
  state.currentChallengeIdx++;
  const mod = MODULES[state.currentModuleIdx];

  if (state.currentChallengeIdx >= mod.challenges.length) {
    checkModuleComplete();
  } else {
    showLesson();
  }
}

function checkModuleComplete() {
  const mod = MODULES[state.currentModuleIdx];
  const stats = state.moduleStats[mod.id] || { correct: 0, total: 0 };

  if (!state.completedModules.includes(mod.id)) {
    state.completedModules.push(mod.id);
    checkAchievements();
    saveState();
  }

  // Mostrar tela de módulo concluído
  document.getElementById('module-complete-text').textContent =
    `Você concluiu o módulo "${mod.title}"! Continue assim!`;
  document.getElementById('complete-stats').innerHTML = `
    <div class="complete-stat">
      <div class="complete-stat-num">${mod.challenges.length}</div>
      <div class="complete-stat-label">Desafios</div>
    </div>
    <div class="complete-stat">
      <div class="complete-stat-num">${state.xp}</div>
      <div class="complete-stat-label">XP Total</div>
    </div>
    <div class="complete-stat">
      <div class="complete-stat-num">Nv ${state.level}</div>
      <div class="complete-stat-label">Nível</div>
    </div>
  `;

  const hasNext = state.currentModuleIdx < MODULES.length - 1;
  const btnEl = document.querySelector('#module-complete .btn-primary');
  if (!hasNext) {
    btnEl.textContent = '🏆 Parabéns! Voltar ao Início';
    btnEl.onclick = () => {
      document.getElementById('module-complete').classList.add('hidden');
    };
  }

  document.getElementById('module-complete').classList.remove('hidden');
  renderModuleNav();
}

function goNextModule() {
  document.getElementById('module-complete').classList.add('hidden');
  if (state.currentModuleIdx < MODULES.length - 1) {
    state.currentModuleIdx++;
    state.currentChallengeIdx = 0;
    renderModuleNav();
    showLesson();
  }
}

// ─── HELPER: MOSTRAR CARD ────────────────
function showCard(which) {
  document.getElementById('lesson-card').classList.add('hidden');
  document.getElementById('challenge-card').classList.add('hidden');
  document.getElementById('feedback-panel').classList.add('hidden');

  if (which === 'lesson')    document.getElementById('lesson-card').classList.remove('hidden');
  if (which === 'challenge') document.getElementById('challenge-card').classList.remove('hidden');
  if (which === 'feedback')  document.getElementById('feedback-panel').classList.remove('hidden');

  // Scroll para o topo da área principal
  document.querySelector('.main-area').scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── INICIALIZAÇÃO ───────────────────────
window.addEventListener('DOMContentLoaded', () => {
  // Tenta carregar jogo salvo
  const saved = loadState();
  if (saved && state.playerName) {
    document.getElementById('player-name').value = state.playerName;
  }
});
