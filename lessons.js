// ==========================================
// BANCO DE DADOS DE LIÇÕES E DESAFIOS
// CodeHospital — Aprenda a Programar
// ==========================================

const MODULES = [
  // ─────────────────────────────────────────
  // MÓDULO 1: Variáveis e Tipos de Dados
  // ─────────────────────────────────────────
  {
    id: 'mod1',
    title: 'Variáveis e Tipos de Dados',
    icon: '📋',
    color: '#00d084',
    lesson: {
      title: 'O Prontuário do Paciente',
      analogy: {
        label: '🩺 Analogia de Enfermagem',
        text: 'Pense numa variável como uma <strong>etiqueta</strong>. No hospital, temos dados que <strong>nunca mudam</strong> (como seu nome ou data de nascimento) e dados que <strong>mudam o tempo todo</strong> (como sua temperatura ou pressão). <br><br>• Para o que é fixo, usamos <code>const</code> (Constante). <br>• Para o que muda, usamos <code>let</code>.'
      },
      theory: `
        <h4>📦 const vs let</h4>
        <p>Em JavaScript moderno, quase não usamos mais <code>var</code>. Usamos:</p>
        <ul>
          <li><code>const</code>: Para valores que não serão reatribuídos (ex: CPF, Nome).</li>
          <li><code>let</code>: Para valores que podem mudar (ex: Temperatura, Peso).</li>
        </ul>
        <h4>🔍 Tipos Especiais: null e undefined</h4>
        <ul>
          <li><code>undefined</code>: A variável foi criada, mas está <strong>vazia por esquecimento</strong>.</li>
          <li><code>null</code>: A variável está <strong>vazia por escolha</strong> (ex: Paciente sem alergia conhecida).</li>
        </ul>
        <p><strong>Boas Práticas:</strong> Use nomes que expliquem o dado (semântica) e siga o padrão <code>camelCase</code>: a primeira palavra minúscula e as seguintes com a inicial Maiúscula.</p>
        <h4>🔬 Inspecionando Tipos: typeof</h4>
        <p>Para descobrir o tipo de uma variável, use o operador <code>typeof</code>. É como o exame laboratorial do dado — confirma o que ele realmente é:</p>
        <ul>
          <li><code>typeof 36.5</code> → <code>"number"</code></li>
          <li><code>typeof "Ana"</code> → <code>"string"</code></li>
          <li><code>typeof true</code> → <code>"boolean"</code></li>
          <li><code>typeof undefined</code> → <code>"undefined"</code></li>
          <li><code>typeof null</code> → <code>"object"</code> ⚠️ (comportamento histórico do JS)</li>
        </ul>
      `,
      example: {
        filename: 'admissao_moderna.js',
        code: [
          { text: '<span class="kw">const</span> nome = <span class="str">"Ana Silva"</span>;', comment: '// Fixo: const' },
          { text: '<span class="kw">let</span> temperatura = <span class="num">36.5</span>;', comment: '// Muda: let' },
          { text: '<span class="kw">let</span> alergia Conhecida = <span class="bool">null</span>;', comment: '// Vazio intencional' },
          { text: '<span class="kw">let</span> observacao;', comment: '// undefined (sem valor ainda)' },
        ]
      }
    },
    challenges: [
      {
        id: 'c1-1',
        title: 'Escolhendo const ou let',
        difficulty: 'easy',
        diffLabel: 'Fácil',
        scenario: '🏥 Na admissão, alguns dados são fixos e outros mudam. Escolha entre <code>const</code> ou <code>let</code> conforme a analogia:',
        xpReward: 50,
        hint: '<strong>Dica:</strong> Se o valor não deve mudar (como a data de nascimento), use <code>const</code>. Se pode mudar no próximo sinal vital, use <code>let</code>.',
        lines: [
          { pre: '', blank: 'const', post: ' dataNascimento = "15/05/1990";', comment: '// Nunca muda' },
          { pre: '', blank: 'let', post: ' temperatura = 37.2;', comment: '// Pode mudar' },
          { pre: '', blank: 'const', post: ' cpf = "123.456.789-00";', comment: '// Documento fixo' },
          { pre: '', blank: 'let', post: ' freqCardiaca = 80;', comment: '// Oscila com o tempo' },
        ],
        success: {
          emoji: '🎯',
          title: 'Arquitetura de Dados!',
          msg: 'Você diferenciou constantes de variáveis mutáveis.',
          explanation: 'Usar <code>const</code> por padrão é uma excelente prática. Só use <code>let</code> quando você sabe que o valor precisará ser alterado depois.'
        },
        errors: {}
      },
      {
        id: 'c1-2',
        title: 'Nomes Semânticos e camelCase',
        difficulty: 'easy',
        diffLabel: 'Fácil',
        scenario: '🧹 Limpeza de código! O dev anterior usou nomes de variáveis ruins. Corrija para nomes semânticos usando <code>camelCase</code>:',
        xpReward: 60,
        hint: '<strong>Dica:</strong> Em vez de <code>p</code> use <code>pesoPaciente</code>. Em vez de <code>t</code> use <code>temperaturaAtual</code>.',
        lines: [
          { pre: 'const ', blank: 'nomeCompleto', post: ' = "João Silva";', comment: '// Em vez de n' },
          { pre: 'let ', blank: 'pesoPaciente', post: ' = 75.3;', comment: '// Em vez de p' },
          { pre: 'let ', blank: 'estaConsciente', post: ' = true;', comment: '// Em vez de c' },
        ],
        success: {
          emoji: '🧹',
          title: 'Código Limpo!',
          msg: 'Nomes claros salvam vidas (e facilitam a leitura do código)!',
          explanation: 'Nomes semânticos descrevem exatamente o que o dado é. O padrão <code>camelCase</code> é a convenção mais usada em JavaScript.'
        },
        errors: {}
      },
      {
        id: 'c1-3',
        title: 'O Vazio: null vs undefined',
        difficulty: 'medium',
        diffLabel: 'Médio',
        scenario: '🔍 Diferencie o "vazio por escolha" (null) do "vazio por esquecimento" (undefined):',
        xpReward: 70,
        hint: '<strong>Dica:</strong> <code>null</code> é um valor que você atribui para dizer "não tem nada aqui". <code>undefined</code> é o que o JS coloca quando nada foi atribuído.',
        lines: [
          { pre: 'let alergiaConhecida = ', blank: 'null', post: ';', comment: '// Verificado: sem alergias' },
          { pre: 'let observacaoFinal;', blank: null, post: '', comment: '// O valor automático será undefined' },
          { pre: 'console.log(', blank: 'typeof', post: ' observacaoFinal);', comment: '// "undefined"' },
        ],
        success: {
          emoji: '🕳️',
          title: 'Dominando o Vazio!',
          msg: 'Você agora entende os dois tipos de "nada" do JavaScript.',
          explanation: '<code>null</code> é explícito (você define), <code>undefined</code> é implícito (o sistema define).'
        },
        errors: {}
      }
    ]
  },

  // ─────────────────────────────────────────
  // MÓDULO 2: Condicionais (if/else)
  // ─────────────────────────────────────────
  {
    id: 'mod2',
    title: 'Condicionais (if/else)',
    icon: '🔀',
    color: '#58a6ff',
    lesson: {
      title: 'O Protocolo de Triagem',
      analogy: {
        label: '🩺 Analogia de Enfermagem',
        text: 'Pense num <strong>protocolo de triagem Manchester</strong>. Se a temperatura do paciente for acima de 38°C, aciona o médico de plantão. <em>Caso contrário</em>, registra e monitora. Essa lógica de "SE ... FAÇA ... SENÃO FAÇA ..." é exatamente o que o <strong>if/else</strong> faz no código.'
      },
      theory: `
        <h4>🔀 O que é um if/else?</h4>
        <p>O <strong>if/else</strong> permite que o programa tome <strong>decisões</strong> com base em condições. Se a condição for verdadeira, um bloco de código é executado; caso contrário, outro bloco é executado.</p>
        <br>
        <p>Os operadores de comparação são:</p>
        <table class="type-table">
          <tr><th>Operador</th><th>Significado</th><th>Exemplo</th></tr>
          <tr><td><code>></code></td><td>Maior que</td><td><code>temp > 38</code></td></tr>
          <tr><td><code><</code></td><td>Menor que</td><td><code>temp < 36</code></td></tr>
          <tr><td><code>>=</code></td><td>Maior ou igual</td><td><code>bpm >= 100</code></td></tr>
          <tr><td><code>===</code></td><td>Igual a (exato)</td><td><code>nome === "Maria"</code></td></tr>
          <tr><td><code>!==</code></td><td>Diferente de</td><td><code>tipo !== "A"</code></td></tr>
        </table>
      `,
      example: {
        filename: 'triagem.js',
        code: [
          { text: '<span class="kw">let</span> temperatura = <span class="num">38.9</span>;', comment: '' },
          { text: '', comment: '' },
          { text: '<span class="kw">if</span> (temperatura > <span class="num">38</span>) {', comment: '// SE a febre for alta...' },
          { text: '  <span class="fn">alert</span>(<span class="str">"⚠️ Acionar médico!"</span>);', comment: '// ...faz isso' },
          { text: '} <span class="kw">else</span> {', comment: '// SENÃO...' },
          { text: '  <span class="fn">alert</span>(<span class="str">"✅ Monitorar de hora em hora"</span>);', comment: '// ...faz isso' },
          { text: '}', comment: '' },
        ]
      }
    },
    challenges: [
      {
        id: 'c2-1',
        title: 'Triagem de Febre',
        difficulty: 'easy',
        diffLabel: 'Fácil',
        scenario: '🌡️ No seu protocolo de triagem, se a temperatura for <strong>maior que 38°C</strong>, você deve exibir um alerta de febre. Caso contrário, tudo está normal. Complete a verificação:',
        xpReward: 70,
        hint: '<strong>Dica:</strong> A estrutura do if é: <code>if (CONDIÇÃO) { } else { }</code>. A condição fica dentro dos parênteses. "Maior que 38" em código é <code>temperatura > 38</code>.',
        lines: [
          { pre: 'let temperatura = 38.9;', blank: null, post: '', comment: '' },
          { pre: '', blank: 'if', post: ' (temperatura > 38) {', comment: '// SE temperatura for maior que 38' },
          { pre: '  alert("⚠️ Sinal de febre! Acionar médico.");', blank: null, post: '', comment: '' },
          { pre: '} ', blank: 'else', post: ' {', comment: '// SENÃO (temperatura normal)' },
          { pre: '  alert("✅ Temperatura normal. Monitorar.");', blank: null, post: '', comment: '' },
          { pre: '}', blank: null, post: '', comment: '' },
        ],
        success: {
          emoji: '🌡️',
          title: 'Protocolo Implementado!',
          msg: 'Você criou seu primeiro protocolo de decisão automatizado!',
          explanation: 'O <code>if</code> verifica a condição entre parênteses. Se for <code>true</code> (verdadeiro), executa o primeiro bloco. O <code>else</code> captura todos os outros casos, como um "protocolo padrão" quando nenhuma condição especial é ativada.'
        },
        errors: {}
      },
      {
        id: 'c2-2',
        title: 'Classificação de Pressão Arterial',
        difficulty: 'medium',
        diffLabel: 'Médio',
        scenario: '💉 Você precisa classificar a pressão arterial sistólica. Se for <strong>maior ou igual a 140</strong>, é hipertensão. Se for <strong>menor que 90</strong>, é hipotensão. Nos <strong>demais casos</strong> (entre 90 e 139), está normal. Use <code>if / else if / else</code>:',
        xpReward: 100,
        hint: '<strong>Dica:</strong> Para ter três opções, use <code>if</code>, depois <code>else if</code> (para a segunda condição) e por fim <code>else</code> (para o restante). É como ter 3 fluxos na triagem Manchester!',
        lines: [
          { pre: 'let pressaoSistolica = 145;', blank: null, post: '', comment: '' },
          { pre: 'if (pressaoSistolica ', blank: '>=', post: ' 140) {', comment: '// Maior ou igual a 140' },
          { pre: '  alert("🔴 Hipertensão!");', blank: null, post: '', comment: '' },
          { pre: '} ', blank: 'else if', post: ' (pressaoSistolica < 90) {', comment: '// Segunda condição' },
          { pre: '  alert("🔵 Hipotensão!");', blank: null, post: '', comment: '' },
          { pre: '} else {', blank: null, post: '', comment: '' },
          { pre: '  alert("', blank: '✅ Pressão normal!', post: '");', comment: '// Mensagem de normalidade' },
          { pre: '}', blank: null, post: '', comment: '' },
        ],
        success: {
          emoji: '💊',
          title: 'Triagem Multi-Nível Ativa!',
          msg: 'Você implementou um protocolo com 3 vias de decisão!',
          explanation: '<code>else if</code> permite adicionar outra condição ao seu protocolo. O JavaScript testa cada condição na ordem. Se a primeira for verdadeira, ignora as demais. É como na triagem: você classifica na primeira categoria que se encaixa.'
        },
        errors: {}
      },
      {
        id: 'c2-3',
        title: 'Verificação de Dosagem',
        difficulty: 'medium',
        diffLabel: 'Médio',
        scenario: '💊 Um medicamento só pode ser administrado se o peso do paciente for <strong>maior que 60 kg</strong> E a frequência cardíaca for <strong>menor que 100 bpm</strong>. Para combinar duas condições, use o operador <code>&&</code> (que significa "E"):',
        xpReward: 110,
        hint: '<strong>Dica:</strong> O operador <code>&&</code> significa "E" (as duas condições precisam ser verdadeiras). O operador <code>||</code> significa "OU" (basta uma ser verdadeira). Na enfermagem: é como dizer "aplicar medicamento SE o paciente pesar mais que 60kg E tiver FC < 100".',
        lines: [
          { pre: 'let peso = 72;', blank: null, post: '', comment: '' },
          { pre: 'let freqCardiaca = 88;', blank: null, post: '', comment: '' },
          { pre: 'if (peso > 60 ', blank: '&&', post: ' freqCardiaca < 100) {', comment: '// As duas condições' },
          { pre: '  alert("✅ Pode administrar o medicamento.");', blank: null, post: '', comment: '' },
          { pre: '} else {', blank: null, post: '', comment: '' },
          { pre: '  alert("', blank: '⛔ Contraindicado. Chamar médico.', post: '");', comment: '' },
          { pre: '}', blank: null, post: '', comment: '' },
        ],
        success: {
          emoji: '💉',
          title: 'Protocolo de Dosagem Seguro!',
          msg: 'Você criou uma verificação com múltiplos critérios de segurança!',
          explanation: '<code>&&</code> (E lógico) exige que <strong>ambas</strong> as condições sejam verdadeiras. Se qualquer uma for falsa, vai direto pro <code>else</code>. Isso garante segurança na administração!'
        },
        errors: {}
      }
    ]
  },

  // ─────────────────────────────────────────
  // MÓDULO 3: Loops (for/while)
  // ─────────────────────────────────────────
  {
    id: 'mod3',
    title: 'Repetições (Loops)',
    icon: '🔁',
    color: '#a78bfa',
    lesson: {
      title: 'A Ronda de Enfermagem',
      analogy: {
        label: '🩺 Analogia de Enfermagem',
        text: 'Imagine que você precisa verificar os sinais vitais de <strong>todos os 10 pacientes do corredor</strong>. Você não vai escrever o mesmo procedimento 10 vezes — você faz uma <strong>ronda</strong>: percorre do leito 1 ao 10, repetindo o mesmo protocolo em cada um. Um <strong>loop</strong> faz exatamente isso: repete um bloco de código um determinado número de vezes.'
      },
      theory: `
        <h4>🔁 O que é um Loop?</h4>
        <p>Um <strong>loop (laço)</strong> permite executar um bloco de código várias vezes. O tipo mais comum é o <strong>for</strong>, que tem 3 partes:</p>
        <br>
        <ul>
          <li><strong>Início:</strong> onde começa a contagem (<code>let i = 1</code>)</li>
          <li><strong>Condição:</strong> até quando repetir (<code>i <= 10</code>)</li>
          <li><strong>Incremento:</strong> como avança (<code>i++</code> = soma 1 a cada volta)</li>
        </ul>
        <br>
        <p>O <code>i++</code> é uma forma abreviada de <code>i = i + 1</code>.</p>
      `,
      example: {
        filename: 'ronda.js',
        code: [
          { text: '<span class="cmt">// Verificar os 5 pacientes do corredor</span>', comment: '' },
          { text: '<span class="kw">for</span> (<span class="kw">let</span> i = <span class="num">1</span>; i <= <span class="num">5</span>; i++) {', comment: '// Repete do 1 ao 5' },
          { text: '  <span class="fn">alert</span>(<span class="str">"Verificando leito "</span> + i);', comment: '// Exibe nº do leito' },
          { text: '}', comment: '' },
        ]
      }
    },
    challenges: [
      {
        id: 'c3-1',
        title: 'Ronda Noturna',
        difficulty: 'easy',
        diffLabel: 'Fácil',
        scenario: '🌙 Você está de plantão noturno e precisa fazer a ronda nos <strong>8 leitos</strong> do seu corredor (leitos de 1 a 8). Complete o loop para percorrer todos os leitos:',
        xpReward: 80,
        hint: '<strong>Dica:</strong> O loop <code>for</code> tem 3 partes separadas por <code>;</code> dentro dos parênteses: <em>início</em>, <em>condição de parada</em>, e <em>incremento</em>. Para ir do leito 1 ao 8, comece em 1 e repita enquanto for menor ou igual a 8.',
        lines: [
          { pre: 'for (let leito = ', blank: '1', post: '; leito <= 8; leito++) {', comment: '// Começa no leito 1' },
          { pre: '  alert("🔍 Verificando leito " + ', blank: 'leito', post: ');', comment: '// Usa a variável do loop' },
          { pre: '}', blank: null, post: '', comment: '' },
        ],
        success: {
          emoji: '🌙',
          title: 'Ronda Noturna Concluída!',
          msg: 'Você percorreu todos os 8 leitos com uma só estrutura de código!',
          explanation: 'O <code>for</code> criou a variável <code>leito</code>, começando em <code>1</code>. A cada volta, ele verifica se <code>leito <= 8</code>. Se sim, executa o bloco e aumenta <code>leito</code> em 1 (<code>leito++</code>). Quando chega em 9, a condição é falsa e o loop para.'
        },
        errors: {}
      },
      {
        id: 'c3-2',
        title: 'Contagem de Medicações',
        difficulty: 'medium',
        diffLabel: 'Médio',
        scenario: '💊 Você precisa preparar medicação para 5 pacientes e contar o total de comprimidos. Cada paciente recebe <strong>2 comprimidos</strong>. Use um loop para somar e exibir o total ao final:',
        xpReward: 100,
        hint: '<strong>Dica:</strong> Crie uma variável <code>totalComprimidos</code> antes do loop, começando em <code>0</code>. Dentro do loop, some 2 a ela a cada repetição: <code>totalComprimidos = totalComprimidos + 2;</code>. Depois do loop, exiba o total.',
        lines: [
          { pre: 'let totalComprimidos = ', blank: '0', post: ';', comment: '// Começa zerado' },
          { pre: 'for (let p = 1; p <= ', blank: '5', post: '; p++) {', comment: '// Para cada paciente' },
          { pre: '  totalComprimidos = totalComprimidos + ', blank: '2', post: ';', comment: '// Soma 2 comprimidos' },
          { pre: '}', blank: null, post: '', comment: '' },
          { pre: 'alert("Total de comprimidos: " + ', blank: 'totalComprimidos', post: ');', comment: '// Exibe resultado' },
        ],
        success: {
          emoji: '💊',
          title: '10 Comprimidos Contabilizados!',
          msg: 'Excelente! Você usou uma variável acumuladora dentro de um loop.',
          explanation: 'A técnica de começar uma variável em <code>0</code> e ir somando a cada repetição do loop é chamada de <strong>acumulador</strong>. É muito usada para calcular totais, médias e outros valores agregados.'
        },
        errors: {}
      },
      {
        id: 'c3-3',
        title: '🐛 Loop com Off-by-One (Introdução ao Debug)',
        difficulty: 'medium',
        diffLabel: 'Médio + Debug',
        xpReward: 110,
        scenario: '🔍 Este loop deveria percorrer todos os 4 pacientes, mas pula o último. Corrija o limite do loop — esta é a sua primeira experiência de <strong>debugging</strong>!',
        hint: '<strong>Dica de Debug:</strong> O array tem 4 itens. Índices: 0, 1, 2, 3. Quantas vezes o loop precisa rodar? O limite correto é <code>pacientes.length</code> (sem o <code>- 1</code>).',
        lines: [
          { pre: 'let pacientes = ["Ana","Bob","Carlos","Duda"];', blank: null, post: '', comment: '' },
          { pre: 'for (let i = 0; i < ', blank: 'pacientes.length', post: '; i++) {', comment: '// ← o que deve ir aqui?' },
          { pre: '  alert(pacientes[i]);', blank: null, post: '', comment: '' },
          { pre: '}', blank: null, post: '', comment: '' },
        ],
        success: {
          emoji: '🐛',
          title: 'Primeiro Debug Concluído!',
          msg: 'Você começou a pensar como debugger!',
          explanation: '<code>i < pacientes.length</code> garante percorrer todos os índices (0 a 3). No próximo nível, você vai identificar esses bugs em código sem a lacuna pré-marcada — é o modo "Diagnóstico de Tipos".'
        },
        errors: {}
      }
    ]
  },

  // ─────────────────────────────────────────
  // MÓDULO 4: Funções
  // ─────────────────────────────────────────
  {
    id: 'mod4',
    title: 'Funções',
    icon: '⚙️',
    color: '#f0c040',
    lesson: {
      title: 'O Protocolo Reutilizável',
      analogy: {
        label: '🩺 Analogia de Enfermagem',
        text: 'Pense num <strong>POP — Procedimento Operacional Padrão</strong> de coleta de sangue. Esse protocolo está escrito no manual. Quando você precisa coletar sangue de qualquer paciente, você não reescreve o procedimento — você <em>executa o POP</em>. Uma <strong>função</strong> é exatamente isso: você escreve um bloco de código uma única vez e pode "chamar" (executar) ele sempre que precisar, passando dados diferentes a cada vez.'
      },
      theory: `
        <h4>⚙️ O que é uma Função?</h4>
        <p>Uma função é um bloco de código com um nome. Para criar, usamos <code>function</code>. Para executar, chamamos pelo nome com <code>()</code>. Podemos <em>passar informações</em> (parâmetros) e receber um <em>resultado</em> de volta (<code>return</code>).</p>
        <br>
        <ul>
          <li><strong>Parâmetros:</strong> dados que você passa para a função (como o nome do paciente)</li>
          <li><strong>Return:</strong> o valor que a função devolve como resultado</li>
        </ul>
      `,
      example: {
        filename: 'protocolo.js',
        code: [
          { text: '<span class="cmt">// Definindo o "POP" (função)</span>', comment: '' },
          { text: '<span class="kw">function</span> <span class="fn">verificarFebre</span>(temperatura) {', comment: '' },
          { text: '  <span class="kw">if</span> (temperatura > <span class="num">38</span>) {', comment: '' },
          { text: '    <span class="kw">return</span> <span class="str">"⚠️ Febre detectada!"</span>;', comment: '' },
          { text: '  } <span class="kw">else</span> {', comment: '' },
          { text: '    <span class="kw">return</span> <span class="str">"✅ Temperatura normal"</span>;', comment: '' },
          { text: '  }', comment: '' },
          { text: '}', comment: '' },
          { text: '', comment: '' },
          { text: '<span class="cmt">// Chamando a função para diferentes pacientes</span>', comment: '' },
          { text: '<span class="fn">alert</span>(<span class="fn">verificarFebre</span>(<span class="num">38.9</span>));', comment: '// Febre!' },
          { text: '<span class="fn">alert</span>(<span class="fn">verificarFebre</span>(<span class="num">36.5</span>));', comment: '// Normal' },
        ]
      }
    },
    challenges: [
      {
        id: 'c4-1',
        title: 'Criando o POP de Febre',
        difficulty: 'easy',
        diffLabel: 'Fácil',
        scenario: '📋 Você precisa criar uma função chamada <code>avaliarFebre</code> que recebe a temperatura de um paciente e retorna o resultado da avaliação. Complete a função:',
        xpReward: 90,
        hint: '<strong>Dica:</strong> Para criar uma função, use: <code>function nomeDaFuncao(parametro) { ... }</code>. O <code>return</code> devolve um valor para quem chamou a função.',
        lines: [
          { pre: '', blank: 'function', post: ' avaliarFebre(temperatura) {', comment: '// Cria a função com parâmetro' },
          { pre: '  if (temperatura > 38) {', blank: null, post: '', comment: '' },
          { pre: '    ', blank: 'return', post: ' "⚠️ Febre! Acionar médico.";', comment: '// Retorna resultado' },
          { pre: '  } else {', blank: null, post: '', comment: '' },
          { pre: '    return "✅ Temperatura normal.";', blank: null, post: '', comment: '' },
          { pre: '  }', blank: null, post: '', comment: '' },
          { pre: '}', blank: null, post: '', comment: '' },
          { pre: 'alert(', blank: 'avaliarFebre', post: '(39.1));', comment: '// Chama a função' },
        ],
        success: {
          emoji: '⚙️',
          title: 'POP Digitalizado!',
          msg: 'Você criou e executou sua primeira função reutilizável!',
          explanation: 'A função <code>avaliarFebre</code> é definida uma vez mas pode ser chamada para qualquer paciente, passando a temperatura entre os parênteses. O <code>return</code> "devolve" o resultado para quem chamou.'
        },
        errors: {}
      },
      {
        id: 'c4-2',
        title: 'Calculando Dose por Peso',
        difficulty: 'medium',
        diffLabel: 'Médio',
        scenario: '🧮 Um medicamento tem dose de <strong>5mg por kg</strong> de peso. Crie uma função chamada <code>calcularDose</code> que receba o peso do paciente e retorne a dose em mg. Depois chame-a para um paciente de 70kg:',
        xpReward: 120,
        hint: '<strong>Dica:</strong> Para calcular a dose, multiplique o peso por 5 dentro da função e use <code>return</code> para devolver o resultado. Multiplicação em código é com o símbolo <code>*</code>.',
        lines: [
          { pre: 'function ', blank: 'calcularDose', post: '(peso) {', comment: '// Nome da função e parâmetro' },
          { pre: '  let dose = peso ', blank: '*', post: ' 5;', comment: '// 5mg por kg' },
          { pre: '  return ', blank: 'dose', post: ';', comment: '// Retorna o resultado' },
          { pre: '}', blank: null, post: '', comment: '' },
          { pre: 'let dosePaciente = calcularDose(', blank: '70', post: ');', comment: '// Paciente de 70kg' },
          { pre: 'alert("Dose: " + dosePaciente + "mg");', blank: null, post: '', comment: '' },
        ],
        success: {
          emoji: '🧮',
          title: 'Dose Calculada: 350mg!',
          msg: 'Você criou uma função que realiza cálculos e retorna resultados!',
          explanation: 'A função recebe o <code>peso</code> como parâmetro, calcula <code>peso * 5</code> e retorna o resultado. A variável <code>dosePaciente</code> recebe o retorno da função. Para 70kg, o resultado é 350mg.'
        },
        errors: {}
      }
    ]
  },

  // ─────────────────────────────────────────
  // MÓDULO 5: Arrays
  // ─────────────────────────────────────────
  {
    id: 'mod5',
    title: 'Arrays (Listas)',
    icon: '📝',
    color: '#ff7b72',
    lesson: {
      title: 'A Lista de Pacientes do Corredor',
      analogy: {
        label: '🩺 Analogia de Enfermagem',
        text: 'Um <strong>array</strong> é como a <strong>lista de pacientes do corredor</strong>. Em vez de ter uma prancheta para cada paciente, você tem uma <em>prancheta geral</em> com todos os nomes numerados. Você acessa cada paciente pelo número da posição na lista (chamado de índice) — e na programação, essa contagem sempre começa do <strong>zero</strong>, não do um!'
      },
      theory: `
        <h4>📝 O que é um Array?</h4>
        <p>Um <strong>array</strong> é uma lista que guarda múltiplos valores numa única variável. Os valores ficam entre <code>[</code> e <code>]</code>, separados por vírgulas.</p>
        <br>
        <ul>
          <li>O primeiro item é o índice <strong>0</strong></li>
          <li>O segundo item é o índice <strong>1</strong></li>
          <li><code>.length</code> retorna o tamanho da lista</li>
          <li><code>.push(valor)</code> adiciona um item ao final</li>
        </ul>
      `,
      example: {
        filename: 'alaPediatrica.js',
        code: [
          { text: '<span class="kw">let</span> pacientes = [<span class="str">"Ana"</span>, <span class="str">"Bia"</span>, <span class="str">"Carlos"</span>];', comment: '' },
          { text: '', comment: '' },
          { text: '<span class="fn">alert</span>(pacientes[<span class="num">0</span>]);', comment: '// "Ana" (1º da lista)' },
          { text: '<span class="fn">alert</span>(pacientes[<span class="num">2</span>]);', comment: '// "Carlos" (3º da lista)' },
          { text: '<span class="fn">alert</span>(pacientes.length);', comment: '// 3 (total)' },
          { text: 'pacientes.<span class="fn">push</span>(<span class="str">"David"</span>);', comment: '// Adiciona novo paciente' },
        ]
      }
    },
    challenges: [
      {
        id: 'c5-1',
        title: 'Ala Cirúrgica',
        difficulty: 'easy',
        diffLabel: 'Fácil',
        scenario: '🏥 Você está abrindo o plantão na ala cirúrgica com 4 pacientes: <strong>Roberto</strong>, <strong>Luisa</strong>, <strong>Antônio</strong> e <strong>Fernanda</strong>. Complete o código para acessar o primeiro e o último paciente da lista:',
        xpReward: 90,
        hint: '<strong>Dica:</strong> Lembre: a contagem começa do <strong>zero</strong>! O primeiro item é índice <code>[0]</code>. Com 4 itens, o último tem índice <code>[3]</code> (pois 0, 1, 2, 3).',
        lines: [
          { pre: 'let ala = ["Roberto", "Luisa", "Antônio", "Fernanda"];', blank: null, post: '', comment: '' },
          { pre: 'alert("1º paciente: " + ala[', blank: '0', post: ']);', comment: '// Primeiro item (índice 0)' },
          { pre: 'alert("Último: " + ala[', blank: '3', post: ']);', comment: '// Quarto item (índice 3)' },
          { pre: 'alert("Total de pacientes: " + ala.', blank: 'length', post: ');', comment: '// Tamanho da lista' },
        ],
        success: {
          emoji: '📋',
          title: 'Ala Registrada!',
          msg: 'Você acessou os pacientes corretamente usando os índices!',
          explanation: 'Arrays sempre começam no índice <code>0</code>. Com 4 pacientes, os índices são 0, 1, 2 e 3. A propriedade <code>.length</code> retorna a quantidade total de itens (4 neste caso).'
        },
        errors: {}
      },
      {
        id: 'c5-2',
        title: 'Admitindo Novo Paciente',
        difficulty: 'easy',
        diffLabel: 'Fácil',
        scenario: '🛏️ Durante o plantão, um novo paciente — <strong>Patrícia</strong> — é admitido na ala. Adicione-a ao final da lista e confirme o novo total:',
        xpReward: 80,
        hint: '<strong>Dica:</strong> O método <code>.push()</code> adiciona um item ao <em>final</em> do array. Use-o como: <code>nomeDaLista.push("NovoPaciente")</code>.',
        lines: [
          { pre: 'let ala = ["Roberto", "Luisa", "Antônio", "Fernanda"];', blank: null, post: '', comment: '' },
          { pre: 'ala.', blank: 'push', post: '("Patrícia");', comment: '// Adiciona ao final' },
          { pre: 'alert("Pacientes na ala: " + ', blank: 'ala.length', post: ');', comment: '// Agora são 5' },
        ],
        success: {
          emoji: '🛏️',
          title: 'Patrícia Admitida!',
          msg: 'Você adicionou um paciente à lista com sucesso!',
          explanation: '<code>.push()</code> adiciona um item ao final do array. Antes éramos 4 pacientes. Após o push, <code>ala.length</code> retorna 5.'
        },
        errors: {}
      }
    ]
  },

  // ─────────────────────────────────────────
  // MÓDULO 5.5: Objetos Literais
  // ─────────────────────────────────────────
  {
    id: 'modObj',
    title: 'Objetos (Ficha Médica)',
    icon: '📂',
    color: '#ff9e64',
    lesson: {
      title: 'A Ficha Médica Completa',
      analogy: {
        label: '🩺 Analogia de Enfermagem',
        text: 'Se uma variável é uma etiqueta e um array é uma lista numerada, um <strong>objeto</strong> é a <strong>Ficha Médica completa</strong>. Em uma única pasta (o objeto), você guarda várias informações relacionadas: nome, idade, diagnóstico e leito. Cada informação tem um nome (chave) e um valor.'
      },
      theory: `
        <h4>📁 Objetos Literais</h4>
        <p>Objetos agrupam dados relacionados usando o formato <code>{ chave: valor }</code>.</p>
        <ul>
          <li><strong>Criação:</strong> <code>const paciente = { nome: "Bia", idade: 25 };</code></li>
          <li><strong>Acesso:</strong> Usamos o ponto (<code>.</code>). Ex: <code>paciente.nome</code></li>
        </ul>
        <p>Isso facilita muito a organização, pois você passa a "ficha inteira" para uma função em vez de passar dado por dado.</p>
        <h4>📋 Arrays de Objetos — A Lista de Fichas</h4>
        <p>Assim como uma prancheta tem várias fichas, um array pode conter vários objetos. Esse padrão é a base de toda API:</p>
        <ul>
          <li><code>const ala = [{ nome: "Ana", leito: 1 }, { nome: "Bob", leito: 2 }];</code></li>
          <li>Acessar a primeira ficha: <code>ala[0].nome</code> → <code>"Ana"</code></li>
          <li>Acessar diagnóstico da segunda: <code>ala[1].leito</code> → <code>2</code></li>
        </ul>
        <p>Nos próximos módulos avançados, você vai filtrar e ordenar esses arrays de objetos — como selecionar todos os pacientes críticos de uma lista.</p>
      `,
      example: {
        filename: 'prontuario_objeto.js',
        code: [
          { text: '<span class="kw">const</span> paciente = {', comment: '' },
          { text: '  nome: <span class="str">"Marcos Luccas"</span>,', comment: '' },
          { text: '  idade: <span class="num">45</span>,', comment: '' },
          { text: '  diagnostico: <span class="str">"Pneumonia"</span>', comment: '' },
          { text: '};', comment: '' },
          { text: '', comment: '' },
          { text: '<span class="fn">console.log</span>(paciente.nome);', comment: '// "Marcos Luccas"' },
          { text: '<span class="fn">console.log</span>(paciente.diagnostico);', comment: '// "Pneumonia"' },
        ]
      }
    },
    challenges: [
      {
        id: 'c5-5-1',
        title: 'Montando o Prontuário',
        difficulty: 'easy',
        diffLabel: 'Fácil',
        scenario: '📂 Crie um objeto chamado <code>paciente</code> para a Sra. <strong>Dulce</strong>, 72 anos, com o diagnóstico de <strong>"Hipertensão"</strong>:',
        xpReward: 100,
        hint: '<strong>Dica:</strong> Use chaves <code>{ }</code> para envolver as propriedades. Separe cada par <code>chave: valor</code> com uma vírgula.',
        lines: [
          { pre: 'const paciente = ', blank: '{', post: '', comment: '// Início do objeto' },
          { pre: '  nome: "Dulce",', blank: null, post: '', comment: '' },
          { pre: '  idade: ', blank: '72', post: ',', comment: '// Propriedade idade' },
          { pre: '  diagnostico: ', blank: '"Hipertensão"', post: '', comment: '// Propriedade diagnóstico' },
          { pre: '', blank: '}', post: ';', comment: '// Fim do objeto' },
        ],
        success: {
          emoji: '📂',
          title: 'Ficha Criada!',
          msg: 'Você agrupou os dados em um objeto organizado!',
          explanation: 'Agora, em vez de 3 variáveis soltas, você tem um único objeto <code>paciente</code> com todas as informações centralizadas.'
        },
        errors: {}
      },
      {
        id: 'c5-5-2',
        title: 'Consultando a Ficha',
        difficulty: 'easy',
        diffLabel: 'Fácil',
        scenario: '🔍 O médico perguntou o diagnóstico do paciente no leito 4. Acesse a propriedade correta do objeto para exibir o alerta:',
        xpReward: 90,
        hint: '<strong>Dica:</strong> Para acessar um valor dentro do objeto, use <code>objeto.propriedade</code>. Ex: <code>paciente.idade</code>.',
        lines: [
          { pre: 'const paciente = { nome: "Raul", diagnostico: "Fratura" };', blank: null, post: '', comment: '' },
          { pre: 'alert("O diagnóstico é: " + ', blank: 'paciente.diagnostico', post: ');', comment: '// Acessando a propriedade' },
        ],
        success: {
          emoji: '🔍',
          title: 'Diagnóstico Recuperado!',
          msg: 'Acesso via notação de ponto dominado!',
          explanation: 'A notação de ponto (<code>paciente.diagnostico</code>) é a forma mais comum e limpa de ler dados de um objeto.'
        },
        errors: {}
      }
    ]
  }
];

// Conquistas do sistema
const ACHIEVEMENTS = [
  { id: 'first_blood', icon: '🩸', name: 'Primeira Coleta', desc: 'Completou seu primeiro desafio!', condition: (s) => s.totalChallenges >= 1 },
  { id: 'no_hints', icon: '🧠', name: 'Diagnóstico Preciso', desc: 'Completou um desafio sem usar dica!', condition: (s) => s.noHintStreak >= 1 },
  { id: 'streak3', icon: '🔥', name: 'Em Chamas', desc: 'Acertou 3 desafios seguidos!', condition: (s) => s.maxStreak >= 3 },
  { id: 'module1', icon: '📋', name: 'Especialista em Dados', desc: 'Concluiu o Módulo 1!', condition: (s) => s.completedModules.includes('mod1') },
  { id: 'module2', icon: '🔀', name: 'Mestre da Triagem', desc: 'Concluiu o Módulo 2!', condition: (s) => s.completedModules.includes('mod2') },
  { id: 'module3', icon: '🔁', name: 'Ronda Completa', desc: 'Concluiu o Módulo 3!', condition: (s) => s.completedModules.includes('mod3') },
  { id: 'moduleObj', icon: '📂', name: 'Arquivista Clínico', desc: 'Concluiu o Módulo de Objetos!', condition: (s) => s.completedModules.includes('modObj') },
  { id: 'levelup', icon: '⭐', name: 'Residência Médica', desc: 'Alcançou o Nível 3!', condition: (s) => s.level >= 3 },
  { id: 'allmodules', icon: '🏆', name: 'Médico Residente', desc: 'Completou todos os módulos base!', condition: (s) => s.completedModules.length >= 6 },
];
