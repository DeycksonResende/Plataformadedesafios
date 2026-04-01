// ==========================================
// MÓDULOS AVANÇADOS — CodeHospital Pro
// Níveis 1-4 + IA Pair Programming + Handover Digital
// ==========================================

// ── NÍVEL 2: LÓGICA ESTRUTURAL (write-function) ──
// (adicionados ANTES dos módulos NV1 no array para não quebrar ordenação visual)
// Essa seção é inserida via MODULES.push() — a ordem de push define a ordem na sidebar.

// NV2 inserido como variável para ser empurrado após o NV1
const MODULES_NV2 = [
  {
    id: 'mod-nv2-1', nivel: 2,
    title: 'filter() e find()', icon: '🔎', color: '#fb923c',
    lesson: {
      title: 'Buscando em Listas de Pacientes',
      analogy: { label: '🩺 Analogia', text: 'Você tem 50 pacientes e precisa dos de prioridade vermelha. <code>.filter()</code> retorna todos que passam no critério; <code>.find()</code> retorna apenas o primeiro. Neste nível você escreve funções completas — o sistema testa sua lógica com casos reais.' },
      theory: `<h4>⚡ Arrow Functions — Revisão Rápida</h4>
<p>Antes de usar <code>filter()</code>, precisamos da sintaxe de <strong>arrow function</strong>.
É uma forma concisa de escrever funções anônimas (sem nome):</p>
<ul>
  <li>Forma clássica: <code>function(p) { return p.prioridade === 1; }</code></li>
  <li>Arrow function: <code>p => p.prioridade === 1</code></li>
</ul>
<p>O <code>=></code> significa "mapeia". Quando há um parâmetro e uma expressão simples, os parênteses e o <code>return</code> são opcionais. É como o carimbo de triagem rápida em vez de preencher o formulário completo.</p>
<h4>🔎 filter() e find()</h4>
<ul><li><code>arr.filter(item => condição)</code>: novo array com TODOS que passam</li>
<li><code>arr.find(item => condição)</code>: PRIMEIRO que passa (ou undefined)</li></ul>
<p>A arrow function retorna <code>true</code> para incluir, <code>false</code> para excluir.</p>`,
      example: { filename: 'filtro.js', code: [
        { text: '<span class="kw">const</span> criticos = pacientes.<span class="fn">filter</span>(p => p.prioridade === <span class="num">1</span>);', comment: '' },
        { text: '<span class="kw">const</span> ana = pacientes.<span class="fn">find</span>(p => p.nome === <span class="str">"Ana"</span>);', comment: '' }
      ]}
    },
    challenges: [
      {
        id: 'c-nv2-1-1', type: 'write-function',
        title: 'Filtrar Pacientes Críticos', difficulty: 'hard', diffLabel: 'Escrever Código', xpReward: 200,
        scenario: '🚨 Implemente <code>filtrarCriticos(pacientes)</code> que retorna apenas pacientes com <code>prioridade === 1</code>.',
        startingCode: 'function filtrarCriticos(pacientes) {\n  // Retorne apenas os com prioridade 1\n}',
        functionName: 'filtrarCriticos',
        testCases: [
          { args: [[{nome:'João',prioridade:1},{nome:'Maria',prioridade:3},{nome:'Carlos',prioridade:1}]], expected: [{nome:'João',prioridade:1},{nome:'Carlos',prioridade:1}] },
          { args: [[{nome:'Ana',prioridade:2}]], expected: [] },
          { args: [[]], expected: [] }
        ],
        hint: { question: '🤔 Qual método de array retorna um novo array com elementos que satisfazem uma condição?', docs: 'MDN: <a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/filter" target="_blank">Array.filter()</a>', think: 'A arrow function dentro do filter deve retornar true para manter o elemento.' },
        success: { emoji: '🚨', title: 'Triagem Automatizada!', msg: 'Função de filtro criada com sucesso.', explanation: '<code>return pacientes.filter(p => p.prioridade === 1);</code> — o <code>===</code> compara tipo e valor (boa prática).' }
      },
      {
        id: 'c-nv2-1-2', type: 'write-function',
        title: 'Buscar Paciente por Nome', difficulty: 'hard', diffLabel: 'Escrever Código', xpReward: 180,
        scenario: '🔍 Implemente <code>buscarPaciente(lista, nome)</code> que retorna o objeto do paciente com aquele nome, ou <code>null</code> se não encontrado.',
        startingCode: 'function buscarPaciente(lista, nome) {\n  // Retorne o objeto ou null\n}',
        functionName: 'buscarPaciente',
        testCases: [
          { args: [[{nome:'João',leito:3},{nome:'Maria',leito:7}], 'Maria'], expected: {nome:'Maria',leito:7} },
          { args: [[{nome:'Ana',leito:1}], 'Carlos'], expected: null }
        ],
        hint: { question: '🤔 Qual método retorna o PRIMEIRO elemento que satisfaz a condição, ou undefined? Como converter undefined em null?', docs: 'MDN: <a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/find" target="_blank">Array.find()</a>', think: '<code>find()</code> retorna <code>undefined</code> se não encontrar nada. O operador <code>??</code> (nullish coalescing) funciona assim: <code>valor ?? alternativa</code> — se o valor for <code>null</code> ou <code>undefined</code>, usa a alternativa. Diferente do <code>||</code>, que reage a qualquer valor falsy (0, "", false). Ex: <code>find(...) ?? null</code> transforma undefined em null explicitamente.' },
        success: { emoji: '🔎', title: 'Busca Implementada!', msg: 'Ótimo uso do find()!', explanation: '<code>return lista.find(p => p.nome === nome) ?? null;</code> — o operador <code>??</code> (nullish coalescing) converte undefined em null explicitamente.' }
      }
    ]
  },
  {
    id: 'mod-nv2-2', nivel: 2,
    title: 'reduce() e Cálculos', icon: '🧮', color: '#f0c040',
    lesson: {
      title: 'Calculando KPIs Hospitalares',
      analogy: { label: '🩺 Analogia', text: 'Calcular o tempo médio de atendimento: soma todos os tempos e divide pela quantidade. <code>.reduce()</code> "reduz" um array a um único valor. <code>.map()</code> transforma cada elemento sem mudar o tamanho.' },
      theory: `<h4>🧮 reduce() e map()</h4>
<p><code>arr.reduce((acum, item) => novoAcum, valorInicial)</code></p>
<p><code>arr.map(item => itemTransformado)</code></p>
<p><strong>Regra:</strong> map transforma (mesmo tamanho). filter seleciona (menor). reduce agrega (um valor).</p>`,
      example: { filename: 'kpis.js', code: [
        { text: '<span class="kw">const</span> soma = tempos.<span class="fn">reduce</span>((acc, t) => acc + t, <span class="num">0</span>);', comment: '' },
        { text: '<span class="kw">const</span> media = soma / tempos.length;', comment: '' }
      ]}
    },
    challenges: [
      {
        id: 'c-nv2-2-1', type: 'write-function',
        title: 'Média de Atendimento', difficulty: 'hard', diffLabel: 'Escrever Código', xpReward: 220,
        scenario: '⏱️ Implemente <code>calcularMedia(atendimentos)</code>: recebe objetos com campo <code>tempoMinutos</code>, retorna a média. Se vazio, retorne <code>0</code>.',
        startingCode: 'function calcularMedia(atendimentos) {\n  // Calcule a média de tempoMinutos\n  // Array vazio retorna 0!\n}',
        functionName: 'calcularMedia',
        testCases: [
          { args: [[{tempoMinutos:30},{tempoMinutos:60},{tempoMinutos:45}]], expected: 45 },
          { args: [[{tempoMinutos:20}]], expected: 20 },
          { args: [[]], expected: 0 }
        ],
        hint: { question: '🤔 Use reduce() para somar todos os tempoMinutos. Depois divida pelo total. O que acontece se você dividir por 0?', docs: 'MDN: <a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce" target="_blank">Array.reduce()</a>', think: 'Verifique se o array está vazio antes de dividir. Divisão por zero retorna Infinity, não erro!' },
        success: { emoji: '⏱️', title: 'KPI Calculado!', msg: 'Métrica real de gestão hospitalar implementada!', explanation: '<code>const soma = atendimentos.reduce((acc, a) => acc + a.tempoMinutos, 0);</code> e depois <code>return atendimentos.length ? soma / atendimentos.length : 0;</code>' }
      }
    ]
  },
  {
    id: 'mod-nv2-3', nivel: 2,
    title: 'sort() Imutável', icon: '📊', color: '#34d399',
    lesson: {
      title: 'Ordenando a Fila de Triagem',
      analogy: { label: '🩺 Analogia', text: 'Na triagem, o mais crítico (prioridade 1) é atendido primeiro. <code>.sort()</code> ordena o array, mas MUTA o original. Em código profissional, crie uma cópia antes de ordenar — princípio de imutabilidade, fundamental em React e Redux.' },
      theory: `<h4>📋 Spread Operator [...] — Criando Cópias</h4>
<p>O <strong>spread operator</strong> (<code>...</code>) "espalha" os itens de um array em um novo contexto. Quando escrevemos <code>[...arr]</code>, criamos uma <strong>cópia rasa</strong> — um novo array sem ligação com o original:</p>
<ul>
  <li><code>[...arr]</code> → cópia rasa (como tirar xerox da prancheta sem alterar o original)</li>
  <li>⚠️ <strong>Cópia rasa:</strong> para arrays de objetos, os objetos internos são compartilhados por referência. Para cópia profunda use <code>structuredClone(arr)</code>.</li>
</ul>
<h4>📊 sort() Imutável</h4>
<p><code>[...arr].sort((a,b) => a.campo - b.campo)</code>: crescente, sem mutar o original.</p>
<p><strong>Imutabilidade:</strong> nunca altere o parâmetro recebido. Retorne sempre novos arrays/objetos.</p>`,
      example: { filename: 'sort.js', code: [
        { text: '<span class="cmt">// ✅ Imutável (cópia com spread)</span>', comment: '' },
        { text: '<span class="kw">const</span> ordenada = [...fila].<span class="fn">sort</span>((a,b) => a.prio - b.prio);', comment: '' }
      ]}
    },
    challenges: [
      {
        id: 'c-nv2-3-1', type: 'write-function',
        title: 'Ordenar Fila (Imutável)', difficulty: 'hard', diffLabel: 'Escrever Código', xpReward: 210,
        scenario: '🚦 Implemente <code>ordenarFila(pacientes)</code>: retorne um <strong>novo array</strong> ordenado por <code>prioridade</code> crescente. Não altere o original!',
        startingCode: 'function ordenarFila(pacientes) {\n  // Ordene por prioridade crescente\n  // NÃO mute o array original!\n}',
        functionName: 'ordenarFila',
        testCases: [
          { args: [[{nome:'Ana',prioridade:3},{nome:'Bob',prioridade:1},{nome:'Carlos',prioridade:2}]], expected: [{nome:'Bob',prioridade:1},{nome:'Carlos',prioridade:2},{nome:'Ana',prioridade:3}] },
          { args: [[{nome:'X',prioridade:2},{nome:'Y',prioridade:1}]], expected: [{nome:'Y',prioridade:1},{nome:'X',prioridade:2}] }
        ],
        hint: { question: '🤔 Como criar uma cópia do array antes de chamar sort? Pesquise o spread operator <code>[...array]</code>. Como o comparador de sort funciona para ordenação crescente?', docs: 'MDN: <a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array/sort" target="_blank">Array.sort()</a>', think: '<code>[...pacientes].sort((a,b) => a.prioridade - b.prioridade)</code> — spread cria cópia rasa.' },
        success: { emoji: '🚦', title: 'Triagem Ordenada e Imutável!', msg: 'Princípio de imutabilidade aplicado — diferencial de dev sênior.', explanation: '<code>return [...pacientes].sort((a,b) => a.prioridade - b.prioridade);</code> — o spread garante que o array original não é modificado.' }
      }
    ]
  }
];
MODULES_NV2.forEach(m => MODULES.push(m));

// ── NÍVEL 1: FUNDAMENTOS APLICADOS (find-the-bug) ──

MODULES.push({
  id: 'mod-nv1-1', nivel: 1,
  title: 'Diagnóstico de Tipos', icon: '🔍', color: '#00d084',
  lesson: {
    title: 'Encontrando Bugs de Tipo de Dado',
    analogy: { label: '🩺 Analogia', text: 'Registrar "Temperatura: trinta e oito" em vez de 38.0 quebra o sistema de alertas. Usar String onde deveria ser Number cria bugs silenciosos. Neste nível você <strong>clica na linha com bug</strong> em vez de preencher lacunas.' },
    theory: `<h4>🔍 Bugs de Tipo</h4><p>Em JS: <code>"68"</code> (String) ÷ Number = <code>NaN</code>. <code>"true"</code> ≠ <code>true</code>. Use <code>typeof x</code> no console (F12) para diagnosticar.</p><p><strong>Erros comuns:</strong> numero entre aspas, <code>=</code> em vez de <code>===</code> no if, <code>"false"</code> em vez de <code>false</code>.</p>`,
    example: { filename: 'tipos.js', code: [
      { text: '<span class="kw">let</span> peso = <span class="str">"68"</span>;', comment: '// ❌ String — NaN em cálculos' },
      { text: '<span class="kw">let</span> peso = <span class="num">68</span>;', comment: '// ✅ Number' },
      { text: '<span class="fn">console</span>.log(<span class="kw">typeof</span> peso);', comment: '// "number"' }
    ]}
  },
  challenges: [
    {
      id: 'c-nv1-1-1', type: 'find-the-bug',
      title: 'IMC Retorna NaN', difficulty: 'medium', diffLabel: 'Detectar Bug', xpReward: 130,
      scenario: '🩺 O cálculo de IMC retorna <code>NaN</code>. Clique na linha com o bug:',
      lines: [
        { text: 'let nome = "Ana Lima";', hasBug: false },
        { text: 'let peso = "68";', hasBug: true, bugExplanation: '⚠️ <code>"68"</code> é String. String ÷ Number = NaN. Corrija: <code>let peso = 68;</code>' },
        { text: 'let altura = 1.65;', hasBug: false },
        { text: 'let imc = peso / (altura * altura);', hasBug: false },
        { text: 'console.log("IMC: " + imc);', hasBug: false }
      ],
      hint: { question: '🤔 Abra o console (F12) e teste: <code>"68" / (1.65 * 1.65)</code>. O que retorna?', docs: 'MDN: <a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Data_structures" target="_blank">Tipos de Dado em JS</a>', think: 'Toda variável usada em cálculo matemático deve ser Number, sem aspas.' },
      success: { emoji: '🎯', title: 'Bug Diagnosticado!', msg: 'String em cálculo = NaN.', explanation: 'JS não gera erro ao dividir String por Number — retorna <code>NaN</code> silenciosamente. Remova as aspas: <code>let peso = 68;</code>.' }
    },
    {
      id: 'c-nv1-1-2', type: 'find-the-bug',
      title: 'Alerta que Nunca Dispara', difficulty: 'hard', diffLabel: 'Detectar Bug', xpReward: 160,
      scenario: '🔴 BPM=110 mas o alerta de taquicardia nunca ativa. Encontre o bug:',
      lines: [
        { text: 'let bpm = 110;', hasBug: false },
        { text: 'let alerta = false;', hasBug: false },
        { text: 'if (bpm = 100) {', hasBug: true, bugExplanation: '⚠️ <code>bpm = 100</code> é atribuição, não comparação! Define bpm como 100 e é sempre truthy. Use <code>bpm > 100</code>.' },
        { text: '  alerta = true;', hasBug: false },
        { text: '  console.log("⚠️ Taquicardia!");', hasBug: false },
        { text: '}', hasBug: false }
      ],
      hint: { question: '🤔 Qual a diferença entre <code>=</code>, <code>==</code> e <code>===</code>? Qual deles compara valores?', docs: 'MDN: <a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators" target="_blank">Operadores JS</a>', think: '<code>=</code> atribui. <code>===</code> compara. Nunca use = dentro de if.' },
      success: { emoji: '🎯', title: 'Bug Crítico Encontrado!', msg: 'Um caractere fez toda a diferença.', explanation: '<code>=</code> dentro de if é atribuição — define bpm=100 e avalia como truthy. Correto: <code>bpm > 100</code>. ESLint detecta isso automaticamente.' }
    }
  ]
});

MODULES.push({
  id: 'mod-nv1-2', nivel: 1,
  title: 'Bugs em Condicionais', icon: '🐛', color: '#58a6ff',
  lesson: {
    title: 'Operadores Lógicos Trocados',
    analogy: { label: '🩺 Analogia', text: 'Protocolo incorreto: "Isolar SE febre OU saturação < 95". Com OU, qualquer condição ativa o isolamento — gerando falsos positivos. Na programação, trocar <code>&&</code> por <code>||</code> quebra a lógica silenciosamente.' },
    theory: `<h4>🐛 && vs ||</h4><ul><li><code>&&</code> (E): <strong>ambas</strong> verdadeiras</li><li><code>||</code> (OU): <strong>pelo menos uma</strong> verdadeira</li><li><code>!</code>: inverte o booleano</li></ul><p>Técnica: teste com valores concretos. Se a condição "sempre passa" ou "nunca passa", suspeite do operador.</p>`,
    example: { filename: 'logica.js', code: [
      { text: '<span class="cmt">// Queremos: febre E saturação baixa</span>', comment: '' },
      { text: '<span class="kw">if</span> (temp > <span class="num">38</span> || sat < <span class="num">95</span>) {', comment: '// ❌ OU = falso-positivo' },
      { text: '<span class="kw">if</span> (temp > <span class="num">38</span> && sat < <span class="num">95</span>) {', comment: '// ✅ E = ambas' }
    ]}
  },
  challenges: [
    {
      id: 'c-nv1-2-1', type: 'find-the-bug',
      title: 'Isolamento com Falso-Positivo', difficulty: 'medium', diffLabel: 'Detectar Bug', xpReward: 140,
      scenario: '😷 Pacientes saudáveis estão sendo isolados. O protocolo exige temperatura > 38 <strong>E</strong> saturação < 95 simultaneamente. Encontre o bug:',
      lines: [
        { text: 'let temperatura = 36.5;', hasBug: false },
        { text: 'let saturacao = 93;', hasBug: false },
        { text: 'if (temperatura > 38 || saturacao < 95) {', hasBug: true, bugExplanation: '⚠️ <code>||</code> ativa com QUALQUER condição verdadeira. Saturação=93 < 95 é true, então isola mesmo sem febre. Use <code>&&</code>.' },
        { text: '  console.log("🚨 Isolar!");', hasBug: false },
        { text: '}', hasBug: false }
      ],
      hint: { question: '🤔 Com temperatura=36.5 e saturacao=93, avalie cada parte: <code>36.5 > 38</code> e <code>93 < 95</code>. O que || faz com esses dois resultados?', docs: 'MDN: <a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Logical_AND" target="_blank">Operadores Lógicos</a>', think: 'E (&&) = precisa de tudo. OU (||) = basta um.' },
      success: { emoji: '😷', title: 'Falso-Positivo Eliminado!', msg: 'Operador lógico errado causava isolamentos indevidos.', explanation: '<code>||</code> retorna true se UMA condição for verdadeira. Saturação 93 < 95 bastava para ativar o protocolo. Com <code>&&</code>, exige febre E saturação baixa simultaneamente.' }
    }
  ]
});

MODULES.push({
  id: 'mod-nv1-3', nivel: 1,
  title: 'Off-by-One em Loops', icon: '🔁', color: '#a78bfa',
  lesson: {
    title: 'O Leito Esquecido — Erro de Índice',
    analogy: { label: '🩺 Analogia', text: 'Fazer ronda do leito 1 ao 10 mas parar no 9 — um paciente fica sem verificação. Arrays JS começam no índice <code>0</code>. Um array de 6 itens tem índices 0 a 5. "Off-by-one" (um a mais ou menos no limite) é o bug mais clássico em loops.' },
    theory: `<h4>🔁 Off-by-One</h4><ul><li><code>i < arr.length</code> → percorre índices 0 a N-1 ✅</li><li><code>i < arr.length - 1</code> → pula o último ❌</li><li><code>i <= arr.length</code> → acessa índice inexistente ❌</li></ul>`,
    example: { filename: 'loop.js', code: [
      { text: '<span class="kw">let</span> leitos = [<span class="str">"A"</span>,<span class="str">"B"</span>,<span class="str">"C"</span>];', comment: '// índices 0,1,2' },
      { text: '<span class="kw">for</span>(<span class="kw">let</span> i=<span class="num">0</span>; i < leitos.length; i++) {', comment: '// ✅ percorre 0,1,2' }
    ]}
  },
  challenges: [
    {
      id: 'c-nv1-3-1', type: 'find-the-bug',
      title: 'Ronda com Leito Esquecido', difficulty: 'hard', diffLabel: 'Detectar Bug', xpReward: 150,
      scenario: '🌙 A ronda deveria verificar 6 leitos mas o último nunca aparece no log. Encontre o bug:',
      lines: [
        { text: 'let leitos = ["101","102","103","104","105","106"];', hasBug: false },
        { text: 'for (let i = 0; i < leitos.length - 1; i++) {', hasBug: true, bugExplanation: '⚠️ <code>length - 1</code> = 5, loop vai até i=4. O leito "106" (índice 5) nunca é visitado. Corrija: <code>i < leitos.length</code>.' },
        { text: '  console.log("✅ Leito: " + leitos[i]);', hasBug: false },
        { text: '}', hasBug: false }
      ],
      hint: { question: '🤔 Com length=6, quais valores de i o loop percorre? Trace manualmente: i=0,1,2... até que valor?', docs: 'MDN: <a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/for" target="_blank">Loop for</a>', think: 'i < 6-1 → i < 5 → i percorre 0,1,2,3,4. Índice 5 ("106") é ignorado.' },
      success: { emoji: '🌙', title: 'Off-by-One Encontrado!', msg: 'Um único -= 1 deixava leito sem verificação.', explanation: 'Com <code>i < length - 1</code> o loop para em i=4. O índice 5 existe mas nunca é acessado. Correto: <code>i < leitos.length</code> (percorre 0 a 5).' }
    },
    {
      id: 'c-nv1-3-2', type: 'fill-blank',
      title: '🔧 Corrigir o Loop (Síntese)',
      difficulty: 'hard', diffLabel: 'Refatorar', xpReward: 170,
      scenario: '🔧 Você identificou o bug. Agora escreva a versão <strong>correta e completa</strong> do loop que percorre todos os 6 leitos sem pular nenhum:',
      lines: [
        { pre: 'let leitos = ["101","102","103","104","105","106"];', blank: null, post: '', comment: '' },
        { pre: 'for (let i = ', blank: '0', post: '; i < leitos.length; i++) {', comment: '// índice inicial correto' },
        { pre: '  console.log("Leito: " + ', blank: 'leitos[i]', post: ');', comment: '// acessa cada leito pelo índice' },
        { pre: '}', blank: null, post: '', comment: '' },
      ],
      hint: { question: '🤔 O índice inicial de um array é sempre 0. Como você acessa um elemento pelo índice em JS?', docs: 'MDN: <a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Statements/for" target="_blank">Loop for</a>', think: '<code>array[i]</code> usa a variável <code>i</code> como índice. A condição <code>i < leitos.length</code> garante que todos os índices (0 a 5) sejam visitados.' },
      success: { emoji: '🔧', title: 'Debug + Síntese Concluídos!', msg: 'Você passou de detectar o problema para implementá-lo corretamente!', explanation: 'Perceba a progressão: primeiro você identificou o bug (modo find-the-bug), agora escreveu a solução (modo fill-blank). No próximo nível, você vai escrever funções completas — o modo write-function.' },
      errors: {}
    }
  ]
});

// ══════════════════════════════════════════
// NÍVEL 3 — OOP E CLEAN CODE
// ══════════════════════════════════════════
MODULES.push({
  id: 'mod-nv3-1', nivel: 3, title: 'Classes e OOP', icon: '🏗️', color: '#8b5cf6',
  lesson: {
    title: 'Modelando o Hospital com Objetos',
    analogy: { label: '🩺 Analogia', text: 'Um <strong>paciente</strong> tem atributos (nome, leito, diagnóstico) e comportamentos (receber medicação, receber alta). Em OOP, a <strong>Classe</strong> é o modelo. Cada paciente real é uma <strong>instância</strong>. Um <strong>PacienteCirurgico</strong> <em>herda</em> de Paciente e adiciona o que é específico (ex: sala cirúrgica).' },
    theory: `<h4>📝 Template Literals (Strings Modernas)</h4>
<p>Em vez de concatenar strings com <code>+</code>, use crase (<code>\`\`</code>) e <code>\${}</code>:</p>
<ul>
  <li><code>"Olá, " + nome + "!"</code> → <code>\`Olá, \${nome}!\`</code></li>
  <li>Dentro de <code>\${}</code> você pode colocar qualquer expressão JS</li>
  <li>Suporta múltiplas linhas sem caracteres especiais</li>
</ul>
<h4>🏗️ Classes em JavaScript</h4><pre><code>class Paciente {
  constructor(nome, leito) {
    this.nome = nome; this.leito = leito; this.ativo = true;
  }
  receberAlta() { this.ativo = false; return "Alta concedida"; }
}
const p = new Paciente("Ana", 7);
p.receberAlta(); // this.ativo = false
</code></pre><p><strong>SOLID — Single Responsibility:</strong> a classe Paciente gerencia dados do paciente, não o estoque de medicamentos. Cada classe tem uma única responsabilidade.</p>`,
    example: { filename: 'oop.js', code: [
      { text: '<span class="kw">class</span> <span class="fn">Paciente</span> {', comment: '' },
      { text: '  <span class="fn">constructor</span>(nome, leito) { <span class="kw">this</span>.nome = nome; }', comment: '' },
      { text: '  <span class="fn">resumo</span>() { <span class="kw">return</span> <span class="str">`Leito: ${this.leito}`</span>; }', comment: '' },
      { text: '}', comment: '' },
      { text: '<span class="kw">class</span> <span class="fn">PacienteCirurgico</span> <span class="kw">extends</span> <span class="fn">Paciente</span> {', comment: '// herança' },
      { text: '  <span class="fn">constructor</span>(nome, leito, sala) {', comment: '' },
      { text: '    <span class="kw">super</span>(nome, leito);', comment: '// chama constructor pai' },
      { text: '    <span class="kw">this</span>.sala = sala; }', comment: '' },
      { text: '}', comment: '' }
    ]}
  },
  challenges: [
    {
      id: 'c-nv3-1-1', type: 'fill-blank', title: 'Criando a Classe Paciente',
      difficulty: 'hard', diffLabel: 'OOP', xpReward: 250,
      scenario: '🏗️ Complete a classe <code>Paciente</code> com atributos e o método <code>resumo()</code>:',
      lines: [
        { pre: '', blank: 'class', post: ' Paciente {', comment: '' },
        { pre: '  constructor(nome, leito, diagnostico) {', blank: null, post: '', comment: '' },
        { pre: '    this.nome = ', blank: 'nome', post: ';', comment: '// atributo de instância' },
        { pre: '    this.leito = leito; this.diagnostico = diagnostico;', blank: null, post: '', comment: '' },
        { pre: '    this.ativo = ', blank: 'true', post: ';', comment: '// começa internado' },
        { pre: '  }', blank: null, post: '', comment: '' },
        { pre: '  ', blank: 'resumo', post: '() {', comment: '// método da classe' },
        { pre: '    return `${this.nome} — Leito ${this.leito}`;', blank: null, post: '', comment: '' },
        { pre: '  }', blank: null, post: '', comment: '' },
        { pre: '}', blank: null, post: '', comment: '' },
        { pre: 'const p = new ', blank: 'Paciente', post: '("Ana", 5, "Pneumonia");', comment: '' }
      ],
      hint: { question: '🤔 O que <code>class</code> define? O que <code>constructor</code> faz quando você usa <code>new</code>? O que <code>this</code> referencia dentro de um método?', docs: 'MDN: <a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Classes" target="_blank">Classes em JS</a>', think: '<code>this</code> = a instância atual. <code>this.nome = nome</code> salva o parâmetro como atributo permanente.' },
      success: { emoji: '🏗️', title: 'Classe Criada!', msg: 'Você modelou seu primeiro objeto!', explanation: '<code>class</code> define o modelo. <code>constructor</code> roda ao chamar <code>new</code>. <code>this</code> é a instância. Métodos são funções da classe que operam sobre <code>this</code>.' },
      errors: {}
    }
  ]
});

MODULES.push({
  id: 'mod-nv3-2', nivel: 3, title: 'Code Review: Clean Code', icon: '🧹', color: '#ec4899',
  lesson: {
    title: 'Revisando Código de um Dev Júnior',
    analogy: { label: '🩺 Analogia', text: 'Um supervisor revisa prontuários buscando registros imprecisos ou incompletos. No desenvolvimento, o <strong>Code Review</strong> é isso: você analisa o código de um colega buscando problemas de boas práticas — não apenas bugs que quebram o sistema, mas código que dificulta manutenção.' },
    theory: `<h4>🧹 Clean Code — Boas Práticas</h4><ul>
<li><strong>Nomes significativos:</strong> <code>x</code> → <code>tempoPaciente</code></li>
<li><strong>Funções pequenas:</strong> uma função = uma responsabilidade</li>
<li><strong>Sem magic numbers:</strong> <code>const BPM_MAX = 100;</code></li>
<li><strong>DRY:</strong> Don't Repeat Yourself — extrai código duplicado</li>
<li><code>const</code> para valores que não mudam, <code>let</code> para variáveis</li>
<li>Sempre <code>===</code>, nunca <code>==</code></li>
</ul>`,
    example: { filename: 'review.js', code: [
      { text: '<span class="cmt">// ❌ Ruim: nome genérico, magic number, var</span>', comment: '' },
      { text: '<span class="kw">var</span> x = <span class="num">0</span>; <span class="kw">if</span>(x > <span class="num">100</span>) { ... }', comment: '' },
      { text: '<span class="cmt">// ✅ Bom: nomes claros, constante nomeada, const/let</span>', comment: '' },
      { text: '<span class="kw">const</span> BPM_MAX = <span class="num">100</span>; <span class="kw">let</span> bpm = <span class="num">0</span>;', comment: '' }
    ]}
  },
  challenges: [
    {
      id: 'c-nv3-2-1', type: 'code-review', title: 'Review: Código do Dev Júnior',
      difficulty: 'hard', diffLabel: 'Code Review', xpReward: 280,
      scenario: '🧹 Identifique TODOS os problemas de boas práticas neste código de dev júnior:',
      juniorCode: `function f(a, b, c) {
  // verifica paciente
  var x = a + b;
  if (x > 180) {
    console.log("pressao alta");
    console.log("pressao alta");
    console.log("pressao alta");
  }
  if (c == true) { return 1; } else { return 0; }
}`,
      problems: [
        { id: 'p1', text: 'Nome "f" não é descritivo', isActualProblem: true, explanation: 'Use nomes que descrevem a ação: <code>verificarPressao</code>. (Clean Code, Cap. 2)' },
        { id: 'p2', text: 'Parâmetros "a", "b", "c" sem significado', isActualProblem: true, explanation: 'Use nomes que revelam intenção: <code>sistolica, diastolica, consciente</code>.' },
        { id: 'p3', text: 'Uso de "var" em vez de "let"/"const"', isActualProblem: true, explanation: '<code>var</code> tem escopo função e sofre hoisting. Use <code>const</code> quando o valor não muda.' },
        { id: 'p4', text: 'Magic number "180" sem constante nomeada', isActualProblem: true, explanation: 'Use: <code>const PRESSAO_MAXIMA = 180;</code>' },
        { id: 'p5', text: 'console.log repetido 3 vezes (viola DRY)', isActualProblem: true, explanation: 'Código duplicado = dificuldade de manutenção. Um único console.log basta.' },
        { id: 'p6', text: 'Uso de "==" em vez de "==="', isActualProblem: true, explanation: '<code>==</code> aplica coerção de tipo. Use sempre <code>===</code>.' },
        { id: 'p7', text: 'if/else desnecessário — return direto possível', isActualProblem: true, explanation: '<code>return c === true ? 1 : 0;</code> ou simplesmente <code>return c ? 1 : 0;</code>' },
        { id: 'p8', text: 'Falta comentário JSDoc', isActualProblem: false, explanation: 'JSDoc é bom mas opcional. Código com nomes claros se auto-documenta.' }
      ],
      hint: { question: '🤔 Para cada linha: "Se eu sair de férias e outro dev ler isso, vai entender imediatamente?" O que causa confusão ou dificulta manutenção?', docs: '<a href="https://refactoring.guru/pt-br/refactoring/smells" target="_blank">Code Smells — refactoring.guru</a>', think: 'Há 7 problemas reais. Revise: nomes, tipo de variável, magic numbers, DRY, operador de comparação.' },
      success: { emoji: '🧹', title: 'Code Review Aprovado!', msg: 'Você identificou os problemas como dev sênior!', explanation: 'Problemas encontrados: nomes ruins (f, a, b, c), var, magic number 180, DRY violation, == em vez de ===, if/else desnecessário. Ferramentas como ESLint detectam muitos automaticamente.' }
    }
  ]
});

// ══════════════════════════════════════════
// NÍVEL 4 — ARQUITETURA E INTEGRAÇÕES
// ══════════════════════════════════════════
MODULES.push({
  id: 'mod-nv4-1', nivel: 4, title: 'Promises e fetch()', icon: '🌐', color: '#0ea5e9',
  lesson: {
    title: 'Consumindo uma API de Exames',
    analogy: { label: '🩺 Analogia', text: 'Você solicita um exame urgente mas o resultado chega em 30 min. Você não fica parado — continua o plantão e age quando o resultado chegar. Uma <strong>Promise</strong> em JS representa um valor futuro. <code>fetch()</code> retorna uma Promise que se resolve com a resposta da API.' },
    theory: `<h4>🌐 fetch() e encadeamento de Promises</h4><pre><code>fetch('/api/exames/12')
  .then(res => res.json())      // converte para objeto JS
  .then(exame => exibir(exame)) // usa os dados
  .catch(erro => tratar(erro)); // captura falhas
</code></pre><p>Estados: <strong>pending</strong> (aguardando) → <strong>fulfilled</strong> (.then) ou <strong>rejected</strong> (.catch)</p>`,
    example: { filename: 'api.js', code: [
      { text: '<span class="fn">fetch</span>(<span class="str">"/api/exames/12"</span>)', comment: '' },
      { text: '  .<span class="fn">then</span>(res => res.<span class="fn">json</span>())', comment: '// ✅ .json() não .text()' },
      { text: '  .<span class="fn">then</span>(dados => <span class="fn">exibir</span>(dados))', comment: '' },
      { text: '  .<span class="fn">catch</span>(e => <span class="fn">tratarErro</span>(e));', comment: '// lógica real de erro' }
    ]}
  },
  challenges: [
    {
      id: 'c-nv4-1-1', type: 'find-the-bug', title: 'API de Exames com Dois Bugs',
      difficulty: 'hard', diffLabel: 'Detectar Bug', xpReward: 300,
      scenario: '🌐 O fetch de exames retorna dados como texto bruto. E erros de rede são "engolidos". Encontre as duas linhas com problema:',
      lines: [
        { text: 'function buscarExames(id) {', hasBug: false },
        { text: '  fetch(`/api/exames/${id}`)', hasBug: false },
        { text: '    .then(response => response.text())', hasBug: true, bugExplanation: '⚠️ <code>.text()</code> retorna o JSON como string bruta. Use <code>.json()</code> para parsear como objeto JS.' },
        { text: '    .then(dados => exibirExames(dados))', hasBug: false },
        { text: '    .catch(console.log);', hasBug: true, bugExplanation: '⚠️ <code>console.log</code> como catch "engole" o erro sem tratamento real. Use <code>e => tratarErro(e)</code> com lógica de recuperação visível ao usuário.' },
        { text: '}', hasBug: false }
      ],
      hint: { question: '🤔 Qual método da Response converte o corpo em objeto JS? E como um catch deve tratar erros em produção (vs apenas logar)?', docs: 'MDN: <a href="https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch" target="_blank">Fetch API</a>', think: 'Duas linhas com problemas: uma no método de conversão, outra no tratamento de erro.' },
      success: { emoji: '🌐', title: 'API Corrigida!', msg: 'Dois bugs clássicos de integração corrigidos!', explanation: '<code>.json()</code> parseia JSON automaticamente. No catch, forneça feedback real ao usuário e registre o erro em um sistema de monitoramento (ex: Sentry) — não apenas console.log.' }
    }
  ]
});

MODULES.push({
  id: 'mod-nv4-2', nivel: 4, title: 'async/await', icon: '⏳', color: '#14b8a6',
  lesson: {
    title: 'Código Assíncrono Legível',
    analogy: { label: '🩺 Analogia', text: '<code>async/await</code> é açúcar sintático sobre Promises — torna código assíncrono parecido com síncrono. Em vez de encadear .then().then(), você usa <code>await</code> para "aguardar" o resultado, como se a execução pausasse naquela linha (mas sem bloquear o restante do programa).' },
    theory: `<h4>⏳ async/await + try/catch</h4><pre><code>async function carregarPlantao() {
  try {
    const res = await fetch('/api/plantao');
    const dados = await res.json();
    return dados;
  } catch (erro) {
    console.error('Falha:', erro);
    return null;
  }
}
</code></pre><p><code>await</code> só pode ser usado dentro de <code>async function</code>. O <code>try/catch</code> captura erros de qualquer await no bloco.</p>`,
    example: { filename: 'async.js', code: [
      { text: '<span class="kw">async function</span> <span class="fn">buscar</span>() {', comment: '' },
      { text: '  <span class="kw">try</span> {', comment: '' },
      { text: '    <span class="kw">const</span> res = <span class="kw">await</span> <span class="fn">fetch</span>(<span class="str">"/api/dados"</span>);', comment: '' },
      { text: '    <span class="kw">const</span> dados = <span class="kw">await</span> res.<span class="fn">json</span>();', comment: '' },
      { text: '    <span class="kw">return</span> dados;', comment: '' },
      { text: '  } <span class="kw">catch</span>(e) { <span class="kw">return</span> <span class="bool">null</span>; }', comment: '' },
      { text: '}', comment: '' }
    ]}
  },
  challenges: [
    {
      id: 'c-nv4-2-1', type: 'write-function', title: 'Buscar Exames Críticos (async)',
      difficulty: 'hard', diffLabel: 'Escrever Código', xpReward: 320,
      scenario: '⏳ Implemente <code>buscarExamesCriticos(idPaciente)</code>: busque <code>/api/exames/{id}</code> com async/await, retorne apenas os com <code>critico === true</code>. Em qualquer erro, retorne <code>[]</code>.',
      startingCode: 'async function buscarExamesCriticos(idPaciente) {\n  // Use try/catch + await fetch()\n  // Filtre os com critico === true\n  // Em qualquer erro, retorne []\n}',
      functionName: 'buscarExamesCriticos',
      testCases: [], isAsync: true, mockFetch: true,
      hint: { question: '🤔 Como marcar uma função como assíncrona? Como aguardar o fetch e o .json()? Como retornar [] em caso de erro sem que a exceção se propague?', docs: 'MDN: <a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/async_function" target="_blank">async function</a>', think: 'Estrutura: async → try { await fetch → await .json() → .filter(critico) } catch { return [] }' },
      success: { emoji: '⏳', title: 'Async Dominado!', msg: 'Código assíncrono profissional implementado!', explanation: 'async/await com try/catch é o padrão de mercado. Sempre retorne um valor seguro no catch ([], null, {}) em vez de deixar a aplicação quebrar.' }
    }
  ]
});

// ══════════════════════════════════════════
// MÓDULO ESPECIAL — IA PAIR PROGRAMMING
// ══════════════════════════════════════════
MODULES.push({
  id: 'mod-ia', nivel: 5, title: 'IA Pair Programming', icon: '🤖', color: '#f59e0b',
  lesson: {
    title: 'Usando IA como Dev Profissional',
    analogy: { label: '🩺 Analogia', text: 'Um residente consulta um especialista para entender o raciocínio clínico — não para que o especialista escreva o laudo. Com IA é igual: use-a para entender conceitos, explorar alternativas e revisar raciocínio — não para gerar o código por você.' },
    theory: `<h4>🤖 Prompts Eficazes para Devs</h4>
<table class="type-table">
<tr><th>❌ Passivo (não aprender)</th><th>✅ Ativo (aprender)</th></tr>
<tr><td>"Escreva a função de filtro"</td><td>"Explique filter() sem escrever código"</td></tr>
<tr><td>"Corrija meu código"</td><td>"O que está errado? Me faça perguntas socráticamente"</td></tr>
<tr><td>"Crie meu sistema"</td><td>"Quais trade-offs entre abordagem A e B?"</td></tr>
</table>
<h4>🎯 Padrões de Prompt para Aprendizado</h4>
<ul>
<li><strong>Analogia:</strong> "Explique X como se eu fosse técnico de enfermagem"</li>
<li><strong>Socrático:</strong> "Me faça perguntas para eu descobrir o bug sozinho"</li>
<li><strong>Trade-offs:</strong> "Vantagens e desvantagens de usar X vs Y?"</li>
<li><strong>Documentação:</strong> "Onde na MDN posso ler sobre Promises?"</li>
<li><strong>Revisão:</strong> "Revise meu código em termos de SOLID, sem reescrever"</li>
</ul>`,
    example: { filename: 'prompt-engineering.txt', code: [
      { text: '// ❌ PROMPT PASSIVO:', comment: '' },
      { text: '// "Crie uma classe Paciente para meu sistema hospitalar"', comment: '' },
      { text: '', comment: '' },
      { text: '// ✅ PROMPT ATIVO:', comment: '' },
      { text: '// "Quero modelar Paciente em OOP. Que perguntas devo fazer', comment: '' },
      { text: '//  antes de criar a classe? Riscos de modelo genérico vs específico?"', comment: '' }
    ]}
  },
  challenges: [
    {
      id: 'c-ia-1', type: 'code-review', title: 'Avalie Estes Prompts',
      difficulty: 'medium', diffLabel: 'IA Pair Prog.', xpReward: 200,
      scenario: '🤖 Marque apenas os prompts que representam abordagem ATIVA de aprendizado:',
      juniorCode: `A: "Escreva o código completo do meu sistema de plantão"

B: "Explique async/await com analogia hospitalar — sem escrever código"

C: "Corrija todos os erros deste arquivo"

D: "Aqui está minha implementação. Não corrija — me faça perguntas
   para eu encontrar o problema"

E: "Melhores práticas de segurança para APIs que armazenam dados de pacientes"

F: "Qual documentação oficial devo ler sobre Promises e event loop?"`,
      problems: [
        { id: 'pa', text: 'PROMPT A — pede código pronto (passivo ❌)', isActualProblem: false, explanation: 'Você recebe código sem entender. Não gera aprendizado real.' },
        { id: 'pb', text: 'PROMPT B — pede explicação com analogia, sem código (ativo ✅)', isActualProblem: true, explanation: 'Força a IA a explicar o conceito de forma contextualizada para você.' },
        { id: 'pc', text: 'PROMPT C — pede correção automática (passivo ❌)', isActualProblem: false, explanation: 'Elimina o aprendizado do processo de depuração.' },
        { id: 'pd', text: 'PROMPT D — orientação socrática (ativo ✅)', isActualProblem: true, explanation: 'Compartilha contexto, pede orientação sem solução pronta.' },
        { id: 'pe', text: 'PROMPT E — conhecimento de boas práticas (ativo ✅)', isActualProblem: true, explanation: 'Entender riscos antes de implementar é a abordagem de dev sênior.' },
        { id: 'pf', text: 'PROMPT F — direciona à documentação oficial (ativo ✅)', isActualProblem: true, explanation: 'Ensina onde buscar a fonte primária de conhecimento.' }
      ],
      hint: { question: '🤔 Qual a diferença entre receber uma resposta pronta e receber orientação para chegar à resposta sozinho?', docs: '<a href="https://martinfowler.com/articles/exploring-gen-ai.html" target="_blank">Exploring Gen AI — Martin Fowler</a>', think: 'Prompts ativos: pedem explicação, orientação socrática, trade-offs, boas práticas, documentação. Passivos: código pronto, correção automática.' },
      success: { emoji: '🤖', title: 'Engenharia de Prompt Dominada!', msg: 'Você sabe usar IA de forma profissional!', explanation: 'IA é mais valiosa como mentor socrático do que gerador de código. Devs seniores usam IA para explorar trade-offs, revisar raciocínio e encontrar documentação — não para substituir o pensamento crítico.' }
    }
  ]
});

// ══════════════════════════════════════════
// PROJETO INTEGRADOR — HANDOVER DIGITAL
// ══════════════════════════════════════════
MODULES.push({
  id: 'mod-handover', nivel: 6, title: '🏆 Handover Digital', icon: '🚀', color: '#dc2626',
  lesson: {
    title: 'Projeto Final: Sistema de Passagem de Plantão',
    analogy: { label: '🩺 Analogia', text: 'A passagem de plantão é o momento mais crítico: informações imprecisas colocam vidas em risco. O Handover Digital estrutura, valida e transmite essas informações com segurança. Você vai arquitetar a lógica aplicando classes, validação, filtros, async/await e Clean Code.' },
    theory: `<h4>🚀 Projeto Integrador</h4>
<p>Você vai construir a <strong>lógica de negócio</strong> de um sistema real de passagem de plantão. Os desafios combinam tudo que foi aprendido.</p>
<h4>Requisitos do Sistema</h4>
<ul>
<li>Cada passagem: plantonista, lista de pacientes com leito e diagnóstico</li>
<li><strong>Validação:</strong> nenhum campo crítico pode estar vazio antes de salvar</li>
<li><strong>Filtro:</strong> listar pacientes com pendências críticas</li>
<li><strong>Segurança:</strong> API enviada corretamente (JSON, tratamento de erro, sem XSS)</li>
</ul>`,
    example: { filename: 'handover.js', code: [
      { text: '<span class="kw">class</span> <span class="fn">PassagemPlantao</span> {', comment: '' },
      { text: '  <span class="fn">validar</span>() { <span class="cmt">/* retorna erros */</span> }', comment: '' },
      { text: '  <span class="fn">getPendencias</span>() { <span class="cmt">/* filtra críticos */</span> }', comment: '' },
      { text: '}', comment: '' }
    ]}
  },
  challenges: [
    {
      id: 'c-hw-1', type: 'write-function', title: 'Validador de Passagem',
      difficulty: 'hard', diffLabel: 'Projeto Final', xpReward: 400,
      scenario: '🚀 Implemente <code>validarPassagem(passagem)</code>: recebe <code>{plantonista, pacientes}</code>, retorna array de strings com erros. Regras: plantonista não vazio, pelo menos 1 paciente, cada paciente com leito e diagnóstico preenchidos.',
      startingCode: 'function validarPassagem(passagem) {\n  const erros = [];\n  // Cheque: plantonista, pacientes.length, leito/diagnostico de cada um\n  // Retorne o array de erros (vazio = sem erros)\n  return erros;\n}',
      functionName: 'validarPassagem',
      testCases: [
        { args: [{ plantonista: '', pacientes: [{leito:'5', diagnostico:'Pneumonia'}] }], expected: ['Plantonista é obrigatório'] },
        { args: [{ plantonista: 'Ana', pacientes: [] }], expected: ['Deve haver pelo menos 1 paciente'] },
        { args: [{ plantonista: 'Ana', pacientes: [{leito:'', diagnostico:'Gripe'},{leito:'3', diagnostico:''}] }], expected: ['Paciente 1: leito é obrigatório', 'Paciente 2: diagnóstico é obrigatório'] },
        { args: [{ plantonista: 'Ana', pacientes: [{leito:'5', diagnostico:'Pneumonia'}] }], expected: [] }
      ],
      hint: { question: '🤔 Como verificar se uma string está vazia (ou só espaços)? Como percorrer o array de pacientes usando o índice para gerar "Paciente 1:", "Paciente 2:"?', docs: 'MDN: <a href="https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/String/trim" target="_blank">String.trim()</a>', think: 'Use !passagem.plantonista.trim() para checar vazio. Use forEach((p, i) => ...) para checar cada paciente com índice i+1.' },
      success: { emoji: '🚀', title: 'Validador Implementado!', msg: 'Camada de validação do Handover Digital operacional!', explanation: 'Validação é a primeira linha de defesa. Em sistemas de saúde, dados incompletos têm consequências graves. Boa prática: retornar TODOS os erros de uma vez (não apenas o primeiro), para que o usuário corrija tudo de uma vez.' }
    },
    {
      id: 'c-hw-2', type: 'code-review', title: 'Code Review Final: API do Handover',
      difficulty: 'hard', diffLabel: 'Projeto Final', xpReward: 450,
      scenario: '🚀 Faça o code review desta função de salvar o plantão antes de ir para produção:',
      juniorCode: `async function salvarPlantao(dados) {
  // Salva sem validar
  const resposta = await fetch('/api/plantao', {
    method: 'POST',
    body: dados
  });
  console.log(resposta);
  document.getElementById('status').innerHTML = dados.plantonista;
}`,
      problems: [
        { id: 'hr1', text: 'Não valida antes de enviar para a API', isActualProblem: true, explanation: 'La função validarPassagem() deveria ser chamada. API nunca deve receber dados inválidos.' },
        { id: 'hr2', text: 'body recebe objeto JS (deveria ser JSON.stringify)', isActualProblem: true, explanation: 'fetch() com body de objeto envia "[object Object]". Use JSON.stringify(dados) e header Content-Type: application/json.' },
        { id: 'hr3', text: 'Sem try/catch — erros de rede são ignorados', isActualProblem: true, explanation: 'Sem try/catch, erros de rede causam exceção não tratada que pode parar a aplicação.' },
        { id: 'hr4', text: 'console.log da resposta bruta (não o .json())', isActualProblem: true, explanation: 'resposta é um objeto Response, não os dados. Use await resposta.json().' },
        { id: 'hr5', text: 'innerHTML com dados externos — vulnerabilidade XSS', isActualProblem: true, explanation: 'CRÍTICO: innerHTML com dados do usuário abre vulnerabilidade XSS. Use textContent.' },
        { id: 'hr6', text: 'Falta comentário explicando o método POST', isActualProblem: false, explanation: 'POST para criação é semanticamente correto e auto-explicativo no contexto.' }
      ],
      hint: { question: '🤔 Pense em 3 categorias: (1) dados enviados corretamente para a API? (2) erros de rede tratados? (3) existe alguma vulnerabilidade de segurança?', docs: 'OWASP: <a href="https://owasp.org/www-community/attacks/xss/" target="_blank">XSS — Cross Site Scripting</a>', think: 'Há 5 problemas reais. Um é crítico de segurança (XSS). Revise cada linha.' },
      success: { emoji: '🏆', title: 'Handover Digital Concluído!', msg: 'Você completou o projeto integrador como dev profissional!', explanation: 'Você identificou: ausência de validação, JSON.stringify faltando, sem try/catch, Response não parseada, e vulnerabilidade XSS. Em sistemas de saúde, segurança é regulamentada pela LGPD — esses erros teriam consequências legais.' }
    }
  ]
});


// ══════════════════════════════════════════
// MÓDULO ESPECIAL — FLUÊNCIA TÉCNICA & MERCADO
// ══════════════════════════════════════════
MODULES.push({
  id: 'mod-tech', nivel: 5, title: 'Fluência Técnica', icon: '🎓', color: '#8b5cf6',
  lesson: {
    title: 'O Vocabulário do Desenvolvedor',
    analogy: { label: '🩺 Analogia', text: 'Um enfermeiro recém-chegado conhece a teoria dos cuidados, mas precisa dominar o vocabulário clínico (CID-10, BH, Balanço Hídrico, SSVV) para se comunicar com a equipe. Na TI, é igual: você pode saber programar, mas sem o vocabulário correto — Git, API REST, SQL vs NoSQL, front/back-end — você fica de fora das discussões estratégicas.' },
    theory: `<h4>🎓 Por que Fluência Técnica?</h4>
<p>Saber programar é necessário mas não suficiente. Desenvolvedores profissionais precisam:</p>
<ul>
  <li>Colaborar via <strong>controle de versão</strong> (Git/GitHub)</li>
  <li>Entender a <strong>arquitetura</strong> dos sistemas (Cliente-Servidor, APIs)</li>
  <li>Conhecer as <strong>opções de persistência</strong> (SQL vs NoSQL)</li>
  <li>Comunicar decisões técnicas para <strong>não-técnicos</strong> com clareza</li>
</ul>
<p>Este módulo vai preparar você para <strong>reuniões de TI</strong>, apresentações do <em>Handover Digital</em> e para a sua jornada na faculdade de ADS.</p>`,
    example: { filename: 'vocabulario_dev.txt', code: [
      { text: '// ✅ ANTES: "O sistema guarda no banco"', comment: '' },
      { text: '// ✅ DEPOIS: "O back-end expõe uma API REST', comment: '' },
      { text: '//            que persiste no PostgreSQL via ORM"', comment: '' },
      { text: '', comment: '' },
      { text: '// Isso é fluência técnica.', comment: '' },
    ]}
  },
  challenges: [
    // ── TRILHA 1: GIT E GITHUB ──
    {
      id: 'c-tech-1', type: 'code-review',
      title: '🔀 Git: Histórico do Prontuário Digital',
      difficulty: 'hard', diffLabel: 'Fluência Técnica', xpReward: 280,
      scenario: '🔀 Um dev júnior descreve seu uso do Git para o time. Identifique os erros conceituais e de fluxo no relato abaixo:',
      juniorCode: `"No projeto, quando termino o código eu commito direto
na branch main. Como todos trabalhamos juntos, eu faço
o merge direto localmente e dou um push. Se der conflito,
eu apago os arquivos e copio do colega. Para commitar,
uso mensagens como: 'arrumei as coisas' ou 'teste123'.
Nunca usei pull request — é mais rápido assim."`,
      problems: [
        { id: 'g1', text: 'Fazer commit diretamente na main sem feature branch', isActualProblem: true, explanation: 'A <strong>main</strong> é a linha principal estável. Cada feature deve ter sua própria branch (ex: <code>feature/handover-validacao</code>). Isso permite revisão via Pull Request antes de integrar.' },
        { id: 'g2', text: 'Resolver conflito apagando arquivos do colega', isActualProblem: true, explanation: 'Conflitos de merge são resolvidos <strong>editando</strong> o arquivo para combinar ambas as mudanças. Apagar o trabalho do colega destrói código e gera perda de dados.' },
        { id: 'g3', text: 'Mensagens de commit como "arrumei as coisas"', isActualProblem: true, explanation: 'Mensagens devem ser descritivas: <code>fix: corrige validação de plantonista vazio</code>. Padrão: <strong>Conventional Commits</strong> (<code>feat:</code>, <code>fix:</code>, <code>refactor:</code>). O histórico é o "prontuário" do código.' },
        { id: 'g4', text: 'Nunca usar Pull Request', isActualProblem: true, explanation: 'PR é onde o código é <strong>revisado por um par</strong> antes de ir para produção. É o equivalente ao checklist de segurança antes de uma cirurgia. Nenhum time sério faz merge direto na main.' },
        { id: 'g5', text: 'Usar "git push" sem "git pull" antes', isActualProblem: true, explanation: 'Sempre faça <code>git pull --rebase</code> antes de push para sincronizar com o remoto e evitar conflitos desnecessários.' },
        { id: 'g6', text: 'Não usar o GitHub Desktop (interface gráfica)', isActualProblem: false, explanation: 'Usar CLI ou GUI é preferência pessoal. O que importa é entender o fluxo conceitual.' },
      ],
      hint: { question: '🤔 Pense no Git como o histórico evolutivo de um prontuário. Que práticas garantem rastreabilidade, segurança e colaboração? O que aconteceria se dois profissionais sobrescrevessem as anotações um do outro sem conferir?', docs: '<a href="https://www.conventionalcommits.org/pt-br/" target="_blank">Conventional Commits</a> · <a href="https://docs.github.com/pt/get-started/using-git/about-git" target="_blank">GitHub Docs: Sobre Git</a>', think: 'Há 5 erros reais. Pense em cada etapa do fluxo: branch → commit → push → revisão → merge.' },
      success: { emoji: '🔀', title: 'Git Flow Dominado!', msg: 'Você conhece o fluxo profissional de colaboração!', explanation: 'O fluxo correto: criar <code>feature branch</code> → commits com mensagens claras → <code>git pull --rebase</code> → <code>git push</code> → <strong>Pull Request</strong> para revisão → merge aprovado na main. Cada commit é uma "anotação assinada no prontuário" — rastreável, revertível e responsável.' }
    },

    // ── TRILHA 2: APIS REST ──
    {
      id: 'c-tech-2', type: 'code-review',
      title: '🌐 APIs REST: O Mensageiro do Hospital',
      difficulty: 'hard', diffLabel: 'Fluência Técnica', xpReward: 320,
      scenario: '🌐 Um dev júnior desenvolveu os endpoints da API do Handover Digital. Identifique os erros nos verbos HTTP e na estrutura:',
      juniorCode: `// API do Handover Digital — Versão Júnior

// Buscar todos os plantões do dia
GET    /api/salvarPlantao

// Criar novo repasse de plantão
GET    /api/novoPlantao

// Atualizar os dados de um paciente
POST   /api/paciente/5

// Apagar um registro de erro de digitação
GET    /api/deletar?id=9

// Buscar dados sem enviar token de autenticação
GET    /api/plantao/hoje
// → sem header Authorization`,
      problems: [
        { id: 'r1', text: 'GET /salvarPlantao — GET não deve causar efeito colateral (salvar)', isActualProblem: true, explanation: '<strong>GET</strong> é para buscar dados sem alterar estado. Para salvar/criar use <strong>POST</strong>. Convenção REST: verbo define a ação, não a URL.' },
        { id: 'r2', text: 'GET /novoPlantao para criar um recurso', isActualProblem: true, explanation: 'Criação de recurso = <strong>POST /api/plantoes</strong>. URLs devem representar recursos (substantivos), não ações.' },
        { id: 'r3', text: 'POST /paciente/5 para atualizar (deveria ser PUT ou PATCH)', isActualProblem: true, explanation: '<strong>PUT</strong> = substituição total do recurso. <strong>PATCH</strong> = atualização parcial. POST é para criação. Use: <code>PATCH /api/pacientes/5</code>' },
        { id: 'r4', text: 'GET /deletar?id=9 para deletar um recurso', isActualProblem: true, explanation: 'Exclusão = verbo <strong>DELETE</strong>. URL correta: <code>DELETE /api/plantoes/9</code>. Nunca use GET para ações destrutivas — o browser pode pré-carregar links GET!' },
        { id: 'r5', text: 'Endpoint GET sem header Authorization', isActualProblem: true, explanation: 'APIs de sistemas de saúde NUNCA devem expor dados sem autenticação. Use <strong>JWT Token</strong> no header: <code>Authorization: Bearer &lt;token&gt;</code>. LGPD exige.' },
        { id: 'r6', text: 'Não usar paginação na listagem de plantões', isActualProblem: false, explanation: 'Paginação é boa prática mas não é erro crítico para um CRUD inicial.' },
      ],
      hint: { question: '🤔 Pense nos verbos HTTP como os "papéis" da equipe: GET (busca), POST (cria), PUT/PATCH (atualiza), DELETE (remove). A URL é o "local" (recurso), o verbo é a "ação". Qual equivalente hospitalar seria "pedir um exame" vs "pagar a conta" vs "cancelar a internação"?', docs: '<a href="https://restfulapi.net/" target="_blank">RESTful API.net</a> · <a href="https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Methods" target="_blank">MDN: Métodos HTTP</a>', think: 'Há 5 erros reais. Revise: semântica dos verbos, estrutura de URL, autenticação.' },
      success: { emoji: '🌐', title: 'REST API Correta!', msg: 'Você esquematiza APIs como arquiteto de software!', explanation: 'Handover Digital correto: <code>GET /api/plantoes</code> (listar), <code>POST /api/plantoes</code> (criar), <code>PATCH /api/plantoes/:id</code> (editar), <code>DELETE /api/plantoes/:id</code> (remover). Todos com <code>Authorization: Bearer &lt;token&gt;</code>.' }
    },

    // ── TRILHA 3: BANCOS DE DADOS ──
    {
      id: 'c-tech-3', type: 'find-the-bug',
      title: '🗄️ SQL vs NoSQL: Escalas vs Evoluções',
      difficulty: 'hard', diffLabel: 'Fluência Técnica', xpReward: 300,
      scenario: '🗄️ Um arquiteto está explicando a estrutura de dados do Handover Digital. Encontre as afirmações incorretas sobre bancos de dados:',
      lines: [
        { text: '"Usaremos Firebase (NoSQL) para armazenar', hasBug: false },
        { text: ' a evolução diária dos pacientes, pois o schema', hasBug: false },
        { text: ' flexível permite campos variáveis por paciente."', hasBug: false },
        { text: '"Para relatórios financeiros e escalas fixas,', hasBug: false },
        { text: ' usaremos PostgreSQL, pois JOINs e transações', hasBug: false },
        { text: ' ACID garantem consistência dos dados relacionais."', hasBug: false },
        { text: '"NoSQL escala infinitamente sem qualquer trade-off.', hasBug: true, bugExplanation: '⚠️ FALSO: NoSQL sacrifica consistência por disponibilidade (Teorema CAP). Trade-offs: consultas complexas são mais difíceis, sem JOINs nativos, eventual consistency pode causar dados desatualizados temporariamente.' },
        { text: '"O ORM (ex: Hibernate/JPA) nos permite escrever', hasBug: false },
        { text: ' código Java para manipular o banco relacional', hasBug: false },
        { text: ' sem digitar SQL puro na maioria dos casos."', hasBug: false },
        { text: '"Para o Handover Digital, podemos usar o mesmo', hasBug: true, bugExplanation: '⚠️ DECISÃO EQUIVOCADA: Misturar SQL e NoSQL sem arquitetura clara gera inconsistências. A decisão deve ser baseada nos requisitos: transações críticas → SQL (ACID); dados semi-estruturados/escala horizontal → NoSQL. Não "ambos" sem estratégia.' },
        { text: ' banco SQL e NoSQL de forma intercambiável."', hasBug: false },
      ],
      hint: { question: '🤔 SQL é como a planilha de escala do hospital: rígida, relacional, transacional. NoSQL é como a evolução de enfermagem: flexível, semi-estruturada, boa para volume. Existe banco "perfeito para tudo"? Quais são os trade-offs do teorema CAP?', docs: '<a href="https://www.ibm.com/br-pt/topics/sql-vs-nosql" target="_blank">IBM: SQL vs NoSQL</a> · <a href="https://en.wikipedia.org/wiki/CAP_theorem" target="_blank">Teorema CAP</a>', think: 'Há 2 afirmações incorretas. Uma trata de trade-offs do NoSQL, outra de decisão de arquitetura.' },
      success: { emoji: '🗄️', title: 'Arquitetura de Dados Dominada!', msg: 'Você pensa em bancos de dados como arquiteto!', explanation: 'Para o Handover Digital: <strong>PostgreSQL</strong> (relacional, ACID) para dados críticos como passagens e escalas, e possivelmente <strong>Firebase/Firestore</strong> para notificações em tempo real. Nunca "qualquer banco serve" — a escolha tem impacto em performance, custo e segurança.' }
    },

    // ── TRILHA 4: PITCH TÉCNICO ──
    {
      id: 'c-tech-4', type: 'code-review',
      title: '🎤 Pitch Técnico: Apresentando o Handover Digital',
      difficulty: 'hard', diffLabel: 'Pitch para TI', xpReward: 350,
      scenario: '🎤 Um desenvolvedor júnior está apresentando o Handover Digital para o Diretor de TI do hospital. Identifique as explicações vagas ou incorretas e marque a alternativa que reflete comunicação técnica profissional:',
      juniorCode: `APRESENTAÇÃO — Handover Digital

1. "O site guarda as informações numa nuvem e a tela
   puxa os dados quando quiser."

2. "A gente fez em Java porque Java é mais rápido
   que outras linguagens."

3. "Os dados ficam seguros porque usamos internet segura."

4. "Qualquer computador consegue rodar porque tem
   o banco de dados em memória."

5. "Está no GitHub mas ninguém mais pode ver porque
   é privado."

6. "Testamos e funcionou no nosso computador,
   então está pronto para produção."`,
      problems: [
        { id: 't1', text: '"guarda numa nuvem e a tela puxa os dados" — impreciso', isActualProblem: true, explanation: 'Correto: <em>"O front-end em JavaScript consome uma API RESTful em Java (Spring Boot), que persiste os dados no PostgreSQL hospedado na AWS RDS."</em> Descreva o stack com precisão.' },
        { id: 't2', text: '"Java é mais rápido que outras linguagens" — afirmação incorreta sem contexto', isActualProblem: true, explanation: 'Performance depende do contexto, carga e implementação. Correto: <em>"Escolhemos Java com Spring Boot pela tipagem estática, maturidade do ecossistema, integração com sistemas hospitalares legados e suporte corporativo."</em>' },
        { id: 't3', text: '"internet segura" — não descreve o mecanismo de segurança', isActualProblem: true, explanation: 'Correto: <em>"Utilizamos HTTPS/TLS 1.3, autenticação JWT, dados sensíveis criptografados em repouso (AES-256), em conformidade com a LGPD."</em>' },
        { id: 't4', text: '"banco de dados em memória" para produção — risco de perda de dados', isActualProblem: true, explanation: 'Banco em memória (H2, Redis sem persistência) perde dados ao reiniciar. Para produção use banco persistente (PostgreSQL, MySQL). Correto: <em>"Utilizamos PostgreSQL com backup automático diário e replicação."</em>' },
        { id: 't5', text: '"privado no GitHub" não é estratégia de segurança de acesso', isActualProblem: true, explanation: 'Repositório privado controla quem vê o código-fonte, não o acesso à aplicação. Correto: <em>"O acesso à aplicação é controlado por autenticação com roles (Admin, Enfermeiro, Médico) e o código-fonte está em repositório privado com CI/CD automatizado."</em>' },
        { id: 't6', text: '"funcionou no nosso computador" — sem critérios de produção', isActualProblem: true, explanation: 'Ambiente dev ≠ produção. Correto: <em>"Realizamos testes unitários (JUnit), integração e testes de carga. A pipeline de CI/CD valida antes de qualquer deploy em produção."</em>' },
      ],
      hint: { question: '🤔 Um Diretor de TI quer saber: qual stack? quais escolhas arquiteturais? como a segurança é garantida? os dados estão protegidos conforme a LGPD? como é o processo de deploy? Cada afirmação vaga esconde uma decisão técnica real — qual é ela?', docs: '<a href="https://www.gov.br/anpd/pt-br" target="_blank">ANPD — LGPD</a> · <a href="https://owasp.org/www-project-top-ten/" target="_blank">OWASP Top 10</a>', think: 'Há 6 problemas — todos reais. Cada afirmação vaga deve ser substituída por linguagem técnica precisa com justificativa.' },
      success: { emoji: '🎤', title: 'Pitch Aprovado pelo CTO!', msg: 'Você fala a língua do mercado de tecnologia!', explanation: 'Versão profissional completa: <em>"O Handover Digital é uma SPA em JavaScript que consome uma API RESTful em Java/Spring Boot, persistindo dados críticos em PostgreSQL (ACID) com criptografia AES-256, em conformidade com a LGPD. Autenticação via JWT, deploy em container Docker na AWS, com pipeline CI/CD no GitHub Actions e cobertura de testes unitários acima de 80%."</em>' }
    }
  ]
});

// ══════════════════════════════════════════
// CONQUISTAS AVANÇADAS
// ══════════════════════════════════════════
[
  { id: 'nv1', icon: '🔍', name: 'Detetive de Bugs', desc: 'Completou o Nível 1!', condition: s => s.completedModules.includes('mod-nv1-3') },
  { id: 'nv2', icon: '⚡', name: 'Engenheiro de Algoritmos', desc: 'Completou o Nível 2!', condition: s => s.completedModules.includes('mod-nv2-3') },
  { id: 'nv3', icon: '🏗️', name: 'Arquiteto de Classes', desc: 'Completou o Nível 3!', condition: s => s.completedModules.includes('mod-nv3-2') },
  { id: 'nv4', icon: '🌐', name: 'Integrador de APIs', desc: 'Completou o Nível 4!', condition: s => s.completedModules.includes('mod-nv4-2') },
  { id: 'ia_master', icon: '🤖', name: 'Prompt Engineer', desc: 'Completou o módulo de IA!', condition: s => s.completedModules.includes('mod-ia') },
  { id: 'tech_fluent', icon: '🎓', name: 'Dev Fluente', desc: 'Completou Fluência Técnica!', condition: s => s.completedModules.includes('mod-tech') },
  { id: 'handover', icon: '🚀', name: 'Dev Full Stack', desc: 'Concluiu o Handover Digital!', condition: s => s.completedModules.includes('mod-handover') },
  { id: 'xp500', icon: '💎', name: 'Residente Dedicado', desc: 'Acumulou 500 XP!', condition: s => s.xp >= 500 },
  { id: 'xp1000', icon: '👑', name: 'Médico do Código', desc: 'Acumulou 1000 XP!', condition: s => s.xp >= 1000 }
].forEach(a => ACHIEVEMENTS.push(a));
