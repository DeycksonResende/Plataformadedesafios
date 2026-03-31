// ============================================================
// LESSONS EXPERT — CodeHospital Especialização
// Nível: Pleno / Sênior — Arquitetura de Software Real
// Módulos 1 e 2: Node.js + Backend / Segurança e LGPD
// ============================================================
// Requisito: carregar APÓS lessons.js e lessons-advanced.js

// ── MÓDULO EXPERT 1: NODE.JS E BACKEND ──────────────────────

MODULES.push({
  id: 'exp-node',
  nivel: 7,
  title: 'Node.js e Backend',
  icon: '⚙️',
  color: '#22c55e',
  lesson: {
    title: 'A Administração do Hospital Digital',
    analogy: {
      label: '🏥 Analogia Clínica',
      text: 'Pense no back-end como a <strong>Central de Administração do Hospital</strong>: invisível ao paciente, mas responsável por toda a lógica que torna o atendimento possível — escalar profissionais, processar pedidos de exame, distribuir medicamentos, aplicar regras de protocolo. O <strong>Node.js</strong> é essa central: um motor JavaScript que roda <em>fora do navegador</em>, no servidor, processando as regras de negócio. O <strong>Express</strong> é o sistema de triagem que direciona cada requisição para o setor correto.'
    },
    theory: `<h4>⚙️ Node.js: O Motor do Servidor</h4>
<p>Node.js é um <strong>runtime JavaScript</strong> — ele executa JS fora do navegador, no servidor. Baseado no V8 (motor do Chrome), usa um <strong>event loop single-thread</strong> com I/O não-bloqueante.</p>
<ul>
  <li><strong>Event Loop:</strong> registra callbacks e continua processando. Quando dados chegam (banco, API), o callback é chamado. Nunca fica parado esperando.</li>
  <li><strong>Express.js:</strong> framework minimalista para APIs HTTP em Node. Cria rotas, middlewares e responde requisições.</li>
</ul>
<h4>🏗️ Arquitetura em Camadas (Layers)</h4>
<table class="type-table">
  <tr><th>Camada</th><th>Responsabilidade</th><th>Analogia</th></tr>
  <tr><td><strong>Routes</strong></td><td>Recebe a requisição HTTP e delega</td><td>Recepção do hospital</td></tr>
  <tr><td><strong>Controllers</strong></td><td>Orquestra a resposta (mas sem lógica de negócio)</td><td>Enfermeiro coordenador</td></tr>
  <tr><td><strong>Services</strong></td><td>Lógica de negócio pura</td><td>Médico especialista</td></tr>
  <tr><td><strong>Repositories</strong></td><td>Acesso ao banco de dados</td><td>Arquivo de prontuários</td></tr>
</table>
<h4>🧩 Middlewares</h4>
<p>São funções que intercetam a requisição <em>antes</em> de chegar ao controller. Podem autenticar, logar, validar, ou transformar dados. Como um checklist de admissão: antes de o médico atender, já foi verificado CPF, convênio e alergias.</p>`,
    example: {
      filename: 'handover-api.js',
      code: [
        { text: '<span class="kw">const</span> express = <span class="fn">require</span>(<span class="str">\'express\'</span>);', comment: '' },
        { text: '<span class="kw">const</span> app = <span class="fn">express</span>();', comment: '' },
        { text: 'app.<span class="fn">use</span>(express.<span class="fn">json</span>());', comment: '// middleware: parseia body JSON' },
        { text: '', comment: '' },
        { text: '<span class="cmt">// Rota: buscar plantão por ID</span>', comment: '' },
        { text: 'app.<span class="fn">get</span>(<span class="str">\'/api/plantoes/:id\'</span>, autenticar, <span class="kw">async</span> (req, res) => {', comment: '' },
        { text: '  <span class="kw">const</span> plantao = <span class="kw">await</span> PlantaoService.<span class="fn">buscar</span>(req.params.id);', comment: '' },
        { text: '  <span class="fn">res</span>.<span class="fn">json</span>(plantao);', comment: '' },
        { text: '});', comment: '' },
      ]
    }
  },
  challenges: [
    {
      id: 'exp-node-1',
      type: 'find-the-bug',
      title: '🔍 Anatomia de uma API Express com 3 Falhas',
      difficulty: 'hard',
      diffLabel: 'Nível Pleno',
      xpReward: 400,
      scenario: '⚙️ Você assumiu a manutenção de uma API Express do Handover Digital. O código abaixo tem <strong>3 problemas reais</strong> que causam bugs em produção. Encontre-os:',
      lines: [
        { text: 'const express = require(\'express\');', hasBug: false },
        { text: 'const app = express();', hasBug: false },
        { text: '', hasBug: false },
        { text: 'app.get(\'/api/plantoes\', async (req, res) => {', hasBug: false },
        { text: '  const plantoes = await db.query(\'SELECT * FROM plantoes\');', hasBug: false },
        { text: '  res.send(plantoes);', hasBug: true, bugExplanation: '⚠️ Para retornar JSON de uma API REST, use <code>res.json()</code>, não <code>res.send()</code>. O <code>send()</code> não define o <code>Content-Type: application/json</code> automaticamente quando recebe um objeto, podendo causar parsing incorreto no cliente.' },
        { text: '});', hasBug: false },
        { text: '', hasBug: false },
        { text: 'app.post(\'/api/plantoes\', async (req, res) => {', hasBug: false },
        { text: '  const dados = req.body;', hasBug: false },
        { text: '  await db.insert(\'plantoes\', dados);', hasBug: false },
        { text: '  res.status(200).json({ ok: true });', hasBug: true, bugExplanation: '⚠️ Para criação de recurso (POST bem-sucedido), o status correto é <strong>201 Created</strong>, não 200 OK. Semântica HTTP importa: clientes e gateways olham os status codes para diagnosticar e cachear respostas.' },
        { text: '});', hasBug: false },
        { text: '', hasBug: false },
        { text: 'app.delete(\'/api/plantoes/:id\', async (req, res) => {', hasBug: false },
        { text: '  await db.delete(\'plantoes\', req.params.id);', hasBug: false },
        { text: '  res.json({ deletado: true });', hasBug: false },
        { text: '});', hasBug: false },
        { text: '', hasBug: false },
        { text: 'app.listen(3000);', hasBug: true, bugExplanation: '⚠️ Porta hardcoded em código-fonte é má prática. Em produção, use <code>process.env.PORT || 3000</code>. Portas devem ser configuráveis via variáveis de ambiente para que o mesmo artefato rode em dev, staging e produção sem modificação.' },
      ],
      hint: {
        question: '🤔 Revise 3 aspectos: (1) O tipo de resposta HTTP está correto para uma API REST? (2) O status code reflete semanticamente a ação executada? (3) Há valores hardcoded que deveriam ser configurados via ambiente?',
        docs: '<a href="https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Status" target="_blank">Códigos HTTP — MDN</a> · <a href="https://12factor.net/pt_br/config" target="_blank">12-Factor App: Config via Env</a>',
        think: 'Procure: método de resposta JSON, status code de criação, configuração de porta.'
      },
      success: {
        emoji: '⚙️',
        title: 'API Express Corrigida!',
        msg: 'Três bugs de produção identificados como dev pleno!',
        explanation: 'Correto: <code>res.json()</code> para APIs REST, <code>status(201)</code> para recursos criados, e <code>process.env.PORT</code> para configuração por ambiente. Esses erros parecem pequenos mas causam problemas reais: clientes JavaScript podem não parsear respostas corretamente, ferramentas de monitoramento relatam falsos positivos, e o build não roda em containers como Docker.'
      }
    },
    {
      id: 'exp-node-2',
      type: 'code-review',
      title: '🏗️ Code Review: Arquitetura em Camadas',
      difficulty: 'hard',
      diffLabel: 'Nível Pleno',
      xpReward: 430,
      scenario: '🏗️ Um dev júnior submeteu o PR abaixo para a API do Handover Digital. Identifique as violações de arquitetura e boas práticas:',
      juniorCode: `// handoverRouter.js — PR do Dev Júnior
const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');

// Rota: criar nova passagem de plantão
router.post('/plantoes', async (req, res) => {
  // Validação inline na rota
  if (!req.body.plantonista || req.body.pacientes.length === 0) {
    return res.status(400).json({ erro: 'Dados inválidos' });
  }

  // Lógica de negócio inline na rota
  const pacientesCriticos = req.body.pacientes
    .filter(p => p.prioridade === 'critica');

  // Acesso direto ao banco na rota
  const result = await db.query(
    'INSERT INTO plantoes VALUES (?, ?)',
    [req.body.plantonista, JSON.stringify(req.body.pacientes)]
  );

  // Senha logada no console
  console.log('Senha do plantonista:', req.body.senha);

  res.status(201).json({ id: result.insertId });
});`,
      problems: [
        {
          id: 'n1',
          text: 'Validação de negócio dentro da rota (responsabilidade errada)',
          isActualProblem: true,
          explanation: 'Rotas devem apenas <strong>receber e delegar</strong>. Validação pertence a um <strong>ValidationMiddleware</strong> ou ao <strong>Service</strong>. Misturar responsabilidades cria código que não pode ser testado unitariamente nem reutilizado.'
        },
        {
          id: 'n2',
          text: 'Lógica de negócio (filtro de críticos) dentro da rota',
          isActualProblem: true,
          explanation: 'Lógica como <code>filter(p => p.prioridade === "critica")</code> pertence ao <strong>PlantaoService</strong>. A rota não deve saber o que é um paciente crítico. Violação do <strong>Single Responsibility Principle</strong>.'
        },
        {
          id: 'n3',
          text: 'Acesso direto ao banco na camada de rota',
          isActualProblem: true,
          explanation: 'SQL direto no router acopla a camada de transporte ao banco de dados. Use um <strong>PlantaoRepository</strong>. Isso permite trocar o banco (PostgreSQL → MongoDB) sem tocar nas rotas.'
        },
        {
          id: 'n4',
          text: '<code>console.log</code> exibindo senha do plantonista',
          isActualProblem: true,
          explanation: '🚨 <strong>CRÍTICO</strong>: Logar senhas é uma violação gravíssima de segurança. Senhas jamais devem aparecer em logs — nem em dev. Sistemas de observabilidade como Datadog, Elastic Stack ou CloudWatch guardam logs. LGPD Art. 46: medidas técnicas para proteção de dados.'
        },
        {
          id: 'n5',
          text: 'Falta de middleware de autenticação na rota',
          isActualProblem: true,
          explanation: 'Qualquer rota que escreva dados críticos de saúde deve verificar o JWT <em>antes</em> de processar. Adicione o middleware <code>autenticar</code>: <code>router.post(\'/plantoes\', autenticar, ...)</code>.'
        },
        {
          id: 'n6',
          text: 'Usar <code>JSON.stringify</code> ao inserir no banco',
          isActualProblem: false,
          explanation: 'Depende do banco: em PostgreSQL com coluna JSONB, o driver lida com a serialização. Porém usar um ORM (Prisma/TypeORM) é mais robusto e evita SQL direto. Não é um bug imediato, mas um debt técnico.'
        }
      ],
      hint: {
        question: '🤔 Revise o Princípio da Responsabilidade Única (SRP): cada camada deve ter uma única razão para mudar. O que cada linha está fazendo? Onde ela deveria estar? Há algum dado sensível exposto?',
        docs: '<a href="https://refactoring.guru/pt-br/design-patterns" target="_blank">Design Patterns — refactoring.guru</a> · <a href="https://www.gov.br/anpd/pt-br" target="_blank">LGPD — ANPD</a>',
        think: 'Há 5 problemas reais. Categorias: responsabilidade das camadas (3), segurança crítica (1), autenticação (1).'
      },
      success: {
        emoji: '🏗️',
        title: 'Arquitetura Sênior!',
        msg: 'PR reprovado corretamente — como um dev sênior faria!',
        explanation: 'Arquitetura correta: Route → Controller (delega) → Service (lógica) → Repository (banco). Cada camada testável isoladamente. Nunca logar dados sensíveis. Sempre autenticar rotas críticas. Esse padrão é usado por empresas como iFood, Nubank e todos os sistemas FHIR de saúde digital.'
      }
    }
  ]
});

// ── MÓDULO EXPERT 2: SEGURANÇA E LGPD ───────────────────────

MODULES.push({
  id: 'exp-sec',
  nivel: 7,
  title: 'Segurança & LGPD',
  icon: '🔐',
  color: '#ef4444',
  lesson: {
    title: 'A CCIH Digital: Controle de Infecção no Código',
    analogy: {
      label: '🏥 Analogia Clínica',
      text: 'A <strong>CCIH</strong> (Comissão de Controle de Infecção Hospitalar) define protocolos para evitar que agentes patogênicos se espalhem dentro do hospital. Em software, "infecções" chegam por <strong>SQL Injection</strong> (agente externo que corrupta dados internos), <strong>XSS</strong> (contaminação que afeta outros usuários), e <strong>dados expostos sem proteção</strong> (como um prontuário deixado aberto no corredor).<br><br>O <strong>JWT</strong> é o <em>crachá de acesso restrito</em>: identifica quem você é, quais setores pode acessar, e expira automaticamente. A <strong>criptografia</strong> é como o envelopamento estéril: mesmo que alguém intercepte o pacote, não consegue acessar seu conteúdo.'
    },
    theory: `<h4>🔐 Os 5 Pilares de Segurança para o Handover Digital</h4>
<table class="type-table">
  <tr><th>Vetor</th><th>Ataque</th><th>Defesa</th><th>Analogia Clínica</th></tr>
  <tr><td><strong>Autenticação</strong></td><td>Acesso sem identidade</td><td>JWT com expiração curta</td><td>Crachá de acesso por setor</td></tr>
  <tr><td><strong>SQL Injection</strong></td><td>Código malicioso no input</td><td>Prepared Statements / ORM</td><td>Injeção de agente infeccioso via IV</td></tr>
  <tr><td><strong>XSS</strong></td><td>Script no output HTML</td><td>Sanitização / CSP Header</td><td>Contaminação que se espalha por contato</td></tr>
  <tr><td><strong>Criptografia</strong></td><td>Dados expostos em repouso</td><td>AES-256, bcrypt para senhas</td><td>Embalagem estéril selada</td></tr>
  <tr><td><strong>LGPD</strong></td><td>Dado de saúde sem consentimento</td><td>Minimização + logs de acesso</td><td>Sigilo do prontuário médico</td></tr>
</table>
<h4>🔑 JWT — JSON Web Token</h4>
<p>Um JWT tem 3 partes separadas por ponto: <code>HEADER.PAYLOAD.SIGNATURE</code>.</p>
<ul>
  <li><strong>Header:</strong> algoritmo (ex: HS256)</li>
  <li><strong>Payload:</strong> dados (userId, role, exp) — <em>não é criptografado, apenas encoded</em></li>
  <li><strong>Signature:</strong> HMAC do header+payload com a chave secreta do servidor</li>
</ul>
<p>⚠️ <strong>Nunca coloque senha ou dado sensível no payload do JWT</strong> — ele é apenas Base64, legível por qualquer um.</p>`,
    example: {
      filename: 'seguranca.js',
      code: [
        { text: '<span class="cmt">// ❌ VULNERÁVEL — SQL Injection</span>', comment: '' },
        { text: 'db.query(`SELECT * FROM users WHERE id = ${req.params.id}`);', comment: '' },
        { text: '', comment: '' },
        { text: '<span class="cmt">// ✅ SEGURO — Prepared Statement</span>', comment: '' },
        { text: 'db.query(<span class="str">\'SELECT * FROM users WHERE id = ?\'</span>, [req.params.id]);', comment: '' },
        { text: '', comment: '' },
        { text: '<span class="cmt">// ✅ Senha com bcrypt (hash + salt)</span>', comment: '' },
        { text: '<span class="kw">const</span> hash = <span class="kw">await</span> bcrypt.<span class="fn">hash</span>(senha, <span class="num">12</span>);', comment: '// salt rounds' },
      ]
    }
  },
  challenges: [
    {
      id: 'exp-sec-1',
      type: 'find-the-bug',
      title: '🦠 Auditoria de Segurança: 4 Vulnerabilidades Críticas',
      difficulty: 'hard',
      diffLabel: 'OWASP Top 10',
      xpReward: 500,
      scenario: '🔐 Você é o responsável pela segurança do Handover Digital. O código do endpoint de login abaixo foi enviado para auditoria. Encontre as <strong>4 vulnerabilidades críticas</strong> antes que vá para produção:',
      lines: [
        { text: 'app.post(\'/login\', async (req, res) => {', hasBug: false },
        { text: '  const { usuario, senha } = req.body;', hasBug: false },
        { text: '', hasBug: false },
        { text: '  // Busca usuário no banco', hasBug: false },
        { text: '  const sql = `SELECT * FROM usuarios WHERE login = \'${usuario}\'`;', hasBug: true, bugExplanation: '🚨 <strong>SQL INJECTION</strong>: Template literal com input direto do usuário. Um atacante pode enviar <code>usuario = "\' OR \'1\'=\'1"</code> e obter todos os registros. Use Prepared Statement: <code>db.query("SELECT * FROM usuarios WHERE login = ?", [usuario])</code>.' },
        { text: '  const [user] = await db.query(sql);', hasBug: false },
        { text: '', hasBug: false },
        { text: '  if (user && user.senha === senha) {', hasBug: true, bugExplanation: '🚨 <strong>SENHA EM TEXTO PURO</strong>: Nunca compare senhas diretamente. A senha deve estar armazenada como hash bcrypt. Use: <code>await bcrypt.compare(senha, user.senhaHash)</code>. Se o banco vazar, todas as senhas estarão expostas.' },
        { text: '    const token = jwt.sign(', hasBug: false },
        { text: '      { userId: user.id, senha: user.senha, role: user.role },', hasBug: true, bugExplanation: '🚨 <strong>DADO SENSÍVEL NO JWT</strong>: O payload do JWT é apenas Base64-encoded — qualquer pessoa pode decodificá-lo em jwt.io. NUNCA inclua senhas, dados de saúde ou informações pessoais sensíveis. Inclua apenas: userId, role e exp.' },
        { text: '      \'minha_chave_secreta\'', hasBug: true, bugExplanation: '🚨 <strong>SECRET HARDCODED</strong>: Chave secreta do JWT no código-fonte. Qualquer dev com acesso ao repositório pode forjar tokens. Use: <code>process.env.JWT_SECRET</code>. A chave deve ser gerada aleatoriamente (256 bits) e rotacionada periodicamente.' },
        { text: '      { expiresIn: \'100d\' }', hasBug: false },
        { text: '    );', hasBug: false },
        { text: '    res.json({ token });', hasBug: false },
        { text: '  } else {', hasBug: false },
        { text: '    res.status(401).json({ erro: \'Inválido\' });', hasBug: false },
        { text: '  }', hasBug: false },
        { text: '});', hasBug: false },
      ],
      hint: {
        question: '🤔 Revise com o framework OWASP Top 10: (A03) Injection, (A02) Falhas Criptográficas, (A07) Falhas de Identificação. Para cada linha que lida com input externo ou credenciais: como um atacante poderia explorar isso?',
        docs: '<a href="https://owasp.org/www-project-top-ten/" target="_blank">OWASP Top 10</a> · <a href="https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html" target="_blank">OWASP Authentication Cheat Sheet</a>',
        think: 'Há 4 vulnerabilidades: foco em SQL, armazenamento de senha, conteúdo do JWT e configuração de segredo.'
      },
      success: {
        emoji: '🔐',
        title: 'Auditoria Aprovada pela CCIH Digital!',
        msg: 'Você identificou as 4 vulnerabilidades críticas como Security Engineer!',
        explanation: 'Correto: (1) Prepared Statements contra SQL Injection, (2) <code>bcrypt.compare()</code> para senhas hasheadas, (3) JWT sem dados sensíveis no payload, (4) <code>process.env.JWT_SECRET</code>. Em sistemas de saúde com dados LGPD, essas falhas não são apenas bugs — são infrações com multas de até 2% do faturamento (Art. 52 da LGPD).'
      }
    },
    {
      id: 'exp-sec-2',
      type: 'code-review',
      title: '📋 Compliance LGPD: Revisão do Prontuário Digital',
      difficulty: 'hard',
      diffLabel: 'LGPD / Compliance',
      xpReward: 480,
      scenario: '📋 A equipe jurídica solicitou um review do código do Handover Digital antes do lançamento, verificando conformidade com a LGPD (Lei 13.709/2018). Identifique as violações:',
      juniorCode: `// API de consulta de histórico de pacientes
// Usada pelo front-end para exibir dados no dashboard

app.get('/api/historico/:cpf', async (req, res) => {
  // Retorna TODO o histórico sem filtro
  const historico = await db.query(
    'SELECT * FROM historico_pacientes WHERE cpf = ?',
    [req.params.cpf]
  );
  res.json(historico);
});

app.get('/api/relatorio-geral', async (req, res) => {
  // Relatório para análise interna — sem autenticação
  const todos = await db.query('SELECT * FROM pacientes');
  res.json(todos);
});

// Ao deletar conta do usuário
app.delete('/api/usuarios/:id', async (req, res) => {
  // Apenas desativa, não apaga os dados
  await db.query('UPDATE usuarios SET ativo = false WHERE id = ?',
    [req.params.id]);
  res.json({ ok: true });
});

// Log de auditoria
console.log('Consulta realizada:', JSON.stringify(historico));`,
      problems: [
        {
          id: 's1',
          text: 'SELECT * retorna todos os dados sem minimização',
          isActualProblem: true,
          explanation: 'LGPD Art. 6°: <strong>princípio da necessidade</strong> — coletar/expor apenas os dados estritamente necessários. Nunca <code>SELECT *</code> em dados de saúde. Especifique apenas os campos que o front-end precisa exibir.'
        },
        {
          id: 's2',
          text: 'Endpoint /relatorio-geral sem autenticação',
          isActualProblem: true,
          explanation: 'Dados de todos os pacientes expostos sem autenticação ou autorização por papel (role). LGPD Art. 46: <strong>medidas de segurança técnicas</strong>. Qualquer endpoint com dados pessoais exige: autenticação JWT + verificação de role (ex: apenas ADMIN pode acessar relatórios gerais).'
        },
        {
          id: 's3',
          text: 'Delete que apenas desativa (não apaga) dados pessoais',
          isActualProblem: true,
          explanation: 'LGPD Art. 18, VI: o titular tem o <strong>direito de eliminação</strong> dos dados pessoais. Desativar não é eliminar. Para dados de saúde, a lei exige retenção mínima mas ao final do prazo legal, os dados devem ser anonimizados ou deletados definitivamente.'
        },
        {
          id: 's4',
          text: 'console.log com dados do histórico do paciente (dado de saúde)',
          isActualProblem: true,
          explanation: '🚨 Dado de saúde é <strong>dado sensível</strong> (LGPD Art. 11). Logs de aplicação geralmente ficam em sistemas de observabilidade de terceiros (Datadog, Elastic). Logar prontuários aí seria transferência de dado sensível sem consentimento. Use logs de auditoria anonimizados: <code>logger.audit("Consulta realizada", { userId, timestamp })</code>'
        },
        {
          id: 's5',
          text: 'Expor CPF diretamente na URL como parâmetro',
          isActualProblem: true,
          explanation: 'CPF na URL é um dado pessoal exposto em: logs de servidor, histórico do navegador, headers de Referer. Use identificadores internos (UUID) nas URLs e faça a resolução do CPF internamente. <code>GET /api/historico/{uuid-interno}</code>.'
        },
        {
          id: 's6',
          text: 'Não usar HTTPS no ambiente de desenvolvimento',
          isActualProblem: false,
          explanation: 'HTTPS é obrigatório em produção, mas em dev local é aceitável usar HTTP. O que importa é garantir TLS no ambiente de produção e staging.'
        }
      ],
      hint: {
        question: '🤔 Pense como o DPO (Data Protection Officer) do hospital: quais dados de saúde estão sendo expostos sem necessidade? Quem tem acesso a eles? Quando um paciente pede para apagar seus dados, o sistema cumpre a lei? Os dados aparecem em logs?',
        docs: '<a href="https://www.lgpd.net.br/" target="_blank">LGPD — Referência Completa</a> · <a href="https://www.gov.br/anpd/pt-br" target="_blank">ANPD: Autoridade Nacional</a>',
        think: 'Há 5 violações reais. Categorias: minimização de dados, controle de acesso, direito de eliminação, logs com dados sensíveis, exposição de identificador pessoal.'
      },
      success: {
        emoji: '📋',
        title: 'Compliance LGPD Aprovado!',
        msg: 'Você revisou o código com olhar de Security Engineer e DPO!',
        explanation: 'Checklist LGPD para o Handover Digital: (1) SELECT apenas campos necessários, (2) todos endpoints com dados pessoais autenticados e com role, (3) endpoint de exclusão que anonimiza ou apaga definitivamente, (4) logs de auditoria sem dados sensíveis, (5) identifique pacientes por UUID interno, nunca CPF em URL. Em produção, esse review deve ser documentado num Registro de Operações de Tratamento (Art. 37 da LGPD).'
      }
    }
  ]
});

// ── CONQUISTAS DOS MÓDULOS EXPERT ──
[
  {
    id: 'exp_node',
    icon: '⚙️',
    name: 'Arquiteto de APIs',
    desc: 'Completou o módulo Node.js e Backend!',
    condition: s => s.completedModules.includes('exp-node')
  },
  {
    id: 'exp_sec',
    icon: '🔐',
    name: 'CCIH Digital',
    desc: 'Completou o módulo de Segurança e LGPD!',
    condition: s => s.completedModules.includes('exp-sec')
  }
].forEach(a => ACHIEVEMENTS.push(a));
