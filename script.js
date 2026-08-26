// ============================================
// AMETHYST STUDIO - INTERATIVIDADE COMPLETA
// ============================================

// ============================================
// 1. CONTROLE DE FONTE (ZOOM)
// ============================================
let tamanhoFonte = 16;

document.getElementById('btnAumentarFonte').addEventListener('click', function() {
  if (tamanhoFonte < 30) {
    tamanhoFonte += 2;
    document.documentElement.style.fontSize = tamanhoFonte + 'px';
    localStorage.setItem('amethyst-font-size', tamanhoFonte);
  }
});

document.getElementById('btnDiminuirFonte').addEventListener('click', function() {
  if (tamanhoFonte > 10) {
    tamanhoFonte -= 2;
    document.documentElement.style.fontSize = tamanhoFonte + 'px';
    localStorage.setItem('amethyst-font-size', tamanhoFonte);
  }
});

function carregarFonteSalva() {
  const fonteSalva = localStorage.getItem('amethyst-font-size');
  if (fonteSalva) {
    tamanhoFonte = parseInt(fonteSalva);
    document.documentElement.style.fontSize = tamanhoFonte + 'px';
  }
}

// ============================================
// 2. ALTERNAR TEMA (Modo Claro/Escuro)
// ============================================
let temaEscuro = false;

function alternarTema() {
  temaEscuro = !temaEscuro;
  document.body.classList.toggle('dark-mode', temaEscuro);
  
  const btnTema = document.getElementById('btnTema');
  if (temaEscuro) {
    btnTema.textContent = '☀️ Modo Claro';
    btnTema.style.background = 'rgba(139, 92, 246, 0.3)';
    btnTema.style.borderColor = 'rgba(139, 92, 246, 0.3)';
  } else {
    btnTema.textContent = '🌙 Modo Escuro';
    btnTema.style.background = 'rgba(255,255,255,0.08)';
    btnTema.style.borderColor = 'rgba(255,255,255,0.15)';
  }
  
  localStorage.setItem('amethyst-theme', temaEscuro ? 'dark' : 'light');
}

document.getElementById('btnTema').addEventListener('click', alternarTema);

function carregarTemaSalvo() {
  const temaSalvo = localStorage.getItem('amethyst-theme');
  const btnTema = document.getElementById('btnTema');
  
  if (temaSalvo === 'dark') {
    temaEscuro = true;
    document.body.classList.add('dark-mode');
    btnTema.textContent = '☀️ Modo Claro';
    btnTema.style.background = 'rgba(139, 92, 246, 0.3)';
    btnTema.style.borderColor = 'rgba(139, 92, 246, 0.3)';
  } else if (temaSalvo === 'light') {
    temaEscuro = false;
    document.body.classList.remove('dark-mode');
    btnTema.textContent = '🌙 Modo Escuro';
    btnTema.style.background = 'rgba(255,255,255,0.08)';
    btnTema.style.borderColor = 'rgba(255,255,255,0.15)';
  } else {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      temaEscuro = true;
      document.body.classList.add('dark-mode');
      btnTema.textContent = '☀️ Modo Claro';
      btnTema.style.background = 'rgba(139, 92, 246, 0.3)';
      btnTema.style.borderColor = 'rgba(139, 92, 246, 0.3)';
      localStorage.setItem('amethyst-theme', 'dark');
    }
  }
}

// ============================================
// 3. DADOS DOS ESTILOS COM IMAGENS CORRETAS
// ============================================
const dadosEstilos = {
  moderno: {
    nome: '🏙️ MODERNO CONTEMPORÂNEO',
    descricao: 'Linhas retas, espaços abertos e integração com a tecnologia.',
    cores: 'Branco, preto, cinza e tons neutros',
    materiais: 'Vidro, aço, concreto e superfícies lisas',
    recomendacao: 'Projetos com iluminação planejada, mobiliário funcional e design minimalista.',
    icone: '🏙️',
    imagem: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
  },
  rustico: {
    nome: '🌿 RÚSTICO ORGÂNICO',
    descricao: 'Conexão com a natureza, materiais naturais e aconchego.',
    cores: 'Terrosos, verdes, marrons e tons quentes',
    materiais: 'Madeira, pedra, fibras naturais e cerâmica',
    recomendacao: 'Projetos com lareira, jardins internos e integração com a paisagem.',
    icone: '🌿',
    imagem: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'
  },
  classico: {
    nome: '🏛️ CLÁSSICO ELEGANTE',
    descricao: 'Sofisticação, história e detalhes refinados.',
    cores: 'Azul marinho, dourado, branco e tons nobres',
    materiais: 'Mármore, madeira nobre, tecidos finos e metais dourados',
    recomendacao: 'Projetos com molduras, colunas, lustres e mobiliário atemporal.',
    icone: '🏛️',
    imagem: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80'  // IMAGEM CORRIGIDA
  },
  industrial: {
    nome: '🏗️ INDUSTRIAL CRIATIVO',
    descricao: 'Autenticidade, originalidade e personalidade marcante.',
    cores: 'Tijolo aparente, metais, concreto e tons escuros',
    materiais: 'Tijolo, ferro, cobre, madeira de demolição e vidro',
    recomendacao: 'Projetos com pé-direito alto, estruturas expostas e iluminação pendente.',
    icone: '🏗️',
    imagem: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80'
  },
  sustentavel: {
    nome: '🌱 SUSTENTÁVEL ECOLÓGICO',
    descricao: 'Respeito ao meio ambiente, eficiência energética e materiais renováveis.',
    cores: 'Verde, marrom, branco e cores da natureza',
    materiais: 'Madeira certificada, bambu, materiais reciclados e sistemas ecológicos',
    recomendacao: 'Projetos com captação de água, energia solar e ventilação natural.',
    icone: '🌱',
    imagem: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=800&q=80'
  },
  contemporaneo: {
    nome: '🎨 CONTEMPORÂNEO ECLÉTICO',
    descricao: 'Mistura de estilos, cores ousadas e elementos de destaque.',
    cores: 'Cores vibrantes, contrastes e tons neutros como base',
    materiais: 'Mistura de texturas, metais, vidro e elementos artísticos',
    recomendacao: 'Projetos com peças de destaque, arte e personalidade marcante.',
    icone: '🎨',
    imagem: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80'
  }
};

// ============================================
// 4. QUESTIONÁRIO DE PRÉ-PROJETO
// ============================================
document.getElementById('formQuestionario').addEventListener('submit', function(e) {
  e.preventDefault();

  // COLETAR RESPOSTAS
  const nome = document.getElementById('nomeCliente').value.trim();
  const pessoas = document.querySelector('input[name="pessoas"]:checked');
  const criancas = document.querySelector('input[name="criancas"]:checked');
  const animais = document.querySelector('input[name="animais"]:checked');
  const area = document.getElementById('areaProjeto').value.trim();
  
  const quartos = document.getElementById('quartos').value.trim();
  const salas = document.getElementById('salas').value.trim();
  const banheiros = document.getElementById('banheiros').value.trim();
  const cozinha = document.getElementById('cozinha').value.trim();
  const lavanderia = document.getElementById('lavanderia').value.trim();
  const garagem = document.getElementById('garagem').value.trim();
  const outrosComodos = document.getElementById('outrosComodos').value.trim();
  
  const andares = document.querySelector('input[name="andares"]:checked');
  const estilo = document.querySelector('input[name="estilo"]:checked');
  const orcamento = document.querySelector('input[name="orcamento"]:checked');

  // VALIDAÇÕES
  if (nome === '') {
    alert('⚠️ Por favor, digite seu nome!');
    document.getElementById('nomeCliente').focus();
    return;
  }

  if (area === '' || isNaN(area) || parseFloat(area) <= 0) {
    alert('⚠️ Por favor, digite uma área válida (em m²)!');
    document.getElementById('areaProjeto').focus();
    return;
  }

  const perguntas = [pessoas, criancas, animais, andares, estilo, orcamento];
  const nomesPerguntas = [
    'Quantas pessoas moram na casa?',
    'Há crianças na família?',
    'Animais de estimação?',
    'Quantos andares?',
    'Qual estilo arquitetônico?',
    'Qual orçamento estimado?'
  ];
  
  for (let i = 0; i < perguntas.length; i++) {
    if (!perguntas[i]) {
      alert('⚠️ Por favor, responda a pergunta: ' + nomesPerguntas[i]);
      return;
    }
  }

  // CÁLCULO DA ESTIMATIVA
  const areaNum = parseFloat(area);
  
  const valoresBase = {
    moderno: 180,
    rustico: 160,
    classico: 200,
    industrial: 170,
    sustentavel: 190,
    contemporaneo: 185
  };

  const multiplicadorAndares = {
    '1': 1,
    '2': 1.3,
    '3': 1.5
  };

  let totalComodos = 0;
  if (quartos !== '') totalComodos += parseInt(quartos);
  if (salas !== '') totalComodos += parseInt(salas);
  if (banheiros !== '') totalComodos += parseInt(banheiros);
  if (cozinha !== '') totalComodos += parseInt(cozinha);
  if (lavanderia !== '') totalComodos += parseInt(lavanderia);
  if (garagem !== '') totalComodos += parseInt(garagem);
  
  if (totalComodos === 0) totalComodos = 3;

  const multiplicadorComodos = Math.max(0.8, Math.min(1.5, 0.7 + (totalComodos * 0.08)));
  const multiplicadorAnimais = (animais && animais.value === 'sim') ? 1.05 : 1;
  const multiplicadorCriancas = (criancas && criancas.value === 'sim') ? 1.08 : 1;

  const multiplicadorPessoas = {
    '1': 0.9,
    '2': 1,
    '3': 1.1,
    '5': 1.2
  };

  const valorBase = areaNum * (valoresBase[estilo.value] || 170);
  const valorComPessoas = valorBase * (multiplicadorPessoas[pessoas.value] || 1);
  const valorComCriancas = valorComPessoas * multiplicadorCriancas;
  const valorComAnimais = valorComCriancas * multiplicadorAnimais;
  const valorComAndares = valorComAnimais * (multiplicadorAndares[andares.value] || 1);
  const valorComComodos = valorComAndares * multiplicadorComodos;

  const estimativaFinal = Math.round(valorComComodos / 100) * 100;
  const estimativaMin = Math.round(estimativaFinal * 0.85 / 100) * 100;
  const estimativaMax = Math.round(estimativaFinal * 1.15 / 100) * 100;

  const orcamentoMap = {
    'baixo': 20000,
    'medio': 50000,
    'alto': 100000,
    'luxo': 200000,
    'premium': 300000
  };
  const orcamentoCliente = orcamentoMap[orcamento.value] || 0;

  let estimativaFinalAjustada = estimativaFinal;
  let observacaoOrcamento = '';

  if (orcamentoCliente > estimativaFinal * 1.3) {
    estimativaFinalAjustada = Math.round(estimativaFinal * 1.15 / 100) * 100;
    observacaoOrcamento = '💡 Seu orçamento está acima da média para este tipo de projeto. Podemos incluir acabamentos premium e soluções exclusivas!';
  } else if (orcamentoCliente < estimativaFinal * 0.7) {
    observacaoOrcamento = '💡 Seu orçamento está abaixo da média. Podemos criar um projeto enxuto com opções mais econômicas sem perder a qualidade!';
  } else {
    observacaoOrcamento = '✅ Seu orçamento está alinhado com a estimativa do projeto!';
  }

  // Verificar se é estilo "outro"
  let estiloNome = '';
  let estiloDescricao = '';
  let estiloCores = '';
  let estiloMateriais = '';
  let estiloRecomendacao = '';
  let estiloImagem = '';
  let estiloIcone = '';

  if (estilo.value === 'outro') {
    const descricaoEstilo = document.getElementById('descricaoEstilo').value.trim();
    estiloNome = '📝 ' + (descricaoEstilo || 'Estilo Personalizado');
    estiloDescricao = 'Estilo único e personalizado de acordo com suas preferências.';
    estiloCores = 'A definir com o cliente';
    estiloMateriais = 'A definir com o cliente';
    estiloRecomendacao = 'Projetos totalmente personalizados, criados sob medida para você.';
    estiloIcone = '📝';
    estiloImagem = 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80';
  } else {
    const estiloDados = dadosEstilos[estilo.value];
    estiloNome = estiloDados.nome;
    estiloDescricao = estiloDados.descricao;
    estiloCores = estiloDados.cores;
    estiloMateriais = estiloDados.materiais;
    estiloRecomendacao = estiloDados.recomendacao;
    estiloIcone = estiloDados.icone;
    estiloImagem = estiloDados.imagem;
  }

  // EXIBIR RESULTADO
  document.getElementById('formQuestionario').style.display = 'none';
  const resultadoDiv = document.getElementById('resultadoQuestionario');
  resultadoDiv.classList.remove('hidden');

  // 1. ESTILO COM IMAGEM
  document.getElementById('estiloResultado').innerHTML = `
    <div style="text-align: center; padding: 20px 0;">
      <div style="font-size: 4rem;">${estiloIcone}</div>
      <h2 style="color: #6C2BD9; font-family: var(--font-serif); font-size: 2.2rem; margin: 10px 0;">${estiloNome}</h2>
      <p style="color: var(--text-muted); font-size: 1.1rem;">${estiloDescricao}</p>
      
      <div style="margin: 20px auto; max-width: 600px; border-radius: 12px; overflow: hidden; box-shadow: var(--shadow-hover); border: 3px solid var(--amethyst-soft);">
        <img src="${estiloImagem}" alt="${estiloNome}" style="width: 100%; height: auto; display: block; transition: var(--transition);">
      </div>
      <p style="font-size: 0.8rem; color: var(--gray); margin-top: 5px;">📷 Exemplo de referência para ${estiloNome}</p>
    </div>
  `;

  // 2. DETALHES DO PROJETO
  const pessoasTexto = {
    '1': '1 pessoa (Sozinho)',
    '2': '2 pessoas (Casal)',
    '3': '3 a 4 pessoas',
    '5': '5 ou mais pessoas'
  };

  const criancasTexto = {
    'nao': '❌ Não',
    'sim': '✅ Sim'
  };

  const animaisTexto = {
    'nao': '❌ Não',
    'sim': '✅ Sim'
  };

  const andaresTexto = {
    '1': '📐 1 andar',
    '2': '📐 2 andares',
    '3': '📐 3 ou mais andares'
  };

  let listaComodos = [];
  if (quartos !== '' && parseInt(quartos) > 0) listaComodos.push(quartos + ' 🛏️ quarto(s)');
  if (salas !== '' && parseInt(salas) > 0) listaComodos.push(salas + ' 🛋️ sala(s)');
  if (banheiros !== '' && parseInt(banheiros) > 0) listaComodos.push(banheiros + ' 🚽 banheiro(s)');
  if (cozinha !== '' && parseInt(cozinha) > 0) listaComodos.push(cozinha + ' 🍽️ cozinha(s)');
  if (lavanderia !== '' && parseInt(lavanderia) > 0) listaComodos.push(lavanderia + ' 🔄 lavanderia(s)');
  if (garagem !== '' && parseInt(garagem) > 0) listaComodos.push(garagem + ' 🚗 garagem(ns)');
  if (outrosComodos !== '') listaComodos.push('📝 ' + outrosComodos);

  const comodosTexto = listaComodos.length > 0 ? listaComodos.join(', ') : 'Não especificado';

  let numCriancas = '';
  if (criancas && criancas.value === 'sim') {
    numCriancas = document.getElementById('numeroCriancas').value.trim() || 'Não informado';
  }

  let descAnimais = '';
  if (animais && animais.value === 'sim') {
    descAnimais = document.getElementById('descricaoAnimais').value.trim() || 'Não informado';
  }

  document.getElementById('detalhesResultado').innerHTML = `
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 20px 0;">
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">👤 Cliente</p>
        <p style="font-weight: 600; color: var(--text-color);">${nome}</p>
      </div>
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">👨‍👩‍👧‍👦 Pessoas</p>
        <p style="font-weight: 600; color: var(--text-color);">${pessoasTexto[pessoas.value]}</p>
      </div>
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">👶 Crianças</p>
        <p style="font-weight: 600; color: var(--text-color);">${criancasTexto[criancas.value]}${criancas.value === 'sim' ? ' (' + numCriancas + ')' : ''}</p>
      </div>
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">🐕 Animais</p>
        <p style="font-weight: 600; color: var(--text-color);">${animaisTexto[animais.value]}${animais.value === 'sim' ? ' (' + descAnimais + ')' : ''}</p>
      </div>
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">📐 Área</p>
        <p style="font-weight: 600; color: var(--text-color);">${areaNum} m²</p>
      </div>
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">🏠 Cômodos</p>
        <p style="font-weight: 600; color: var(--text-color); font-size: 0.85rem;">${comodosTexto}</p>
      </div>
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">📐 Andares</p>
        <p style="font-weight: 600; color: var(--text-color);">${andaresTexto[andares.value]}</p>
      </div>
      <div style="background: var(--bg-color); padding: 14px; border-radius: 10px; border-left: 3px solid var(--amethyst);">
        <p style="font-weight: 300; font-size: 0.85rem; color: var(--gray);">🎨 Estilo</p>
        <p style="font-weight: 600; color: var(--text-color);">${estiloNome}</p>
      </div>
    </div>
  `;

  // 3. ESTIMATIVA DE INVESTIMENTO
  document.getElementById('estimativaResultado').innerHTML = `
    <div style="background: var(--panel-bg); border-radius: 12px; padding: 20px; margin: 15px 0; border: 2px solid var(--amethyst-soft);">
      <h3 style="font-family: var(--font-serif); color: var(--amethyst); text-align: center; margin-bottom: 15px;">
        💰 Estimativa de Investimento
      </h3>
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; text-align: center;">
        <div style="padding: 12px; background: var(--bg-color); border-radius: 10px;">
          <p style="font-size: 0.8rem; color: var(--gray);">Mínimo</p>
          <p style="font-size: 1.4rem; font-weight: 700; color: var(--text-color);">R$ ${estimativaMin.toLocaleString()}</p>
        </div>
        <div style="padding: 12px; background: var(--amethyst-soft); border-radius: 10px; border: 2px solid var(--amethyst);">
          <p style="font-size: 0.8rem; color: var(--gray);">Estimado</p>
          <p style="font-size: 1.8rem; font-weight: 700; color: var(--amethyst);">R$ ${estimativaFinalAjustada.toLocaleString()}</p>
        </div>
        <div style="padding: 12px; background: var(--bg-color); border-radius: 10px;">
          <p style="font-size: 0.8rem; color: var(--gray);">Máximo</p>
          <p style="font-size: 1.4rem; font-weight: 700; color: var(--text-color);">R$ ${estimativaMax.toLocaleString()}</p>
        </div>
      </div>
      <p style="text-align: center; margin-top: 12px; font-size: 0.9rem; color: var(--gray);">
        ${observacaoOrcamento}
      </p>
      <p style="text-align: center; margin-top: 8px; font-size: 0.8rem; color: var(--gray);">
        * Estimativa baseada em ${areaNum}m² • ${pessoasTexto[pessoas.value]} • ${totalComodos} cômodos
      </p>
    </div>
  `;

  // 4. RECOMENDAÇÕES
  document.getElementById('recomendacoesResultado').innerHTML = `
    <div style="background: var(--amethyst-soft); border-radius: 12px; padding: 20px; margin-top: 15px; border-left: 5px solid var(--amethyst);">
      <h4 style="color: var(--amethyst-dark); margin-bottom: 8px; font-family: var(--font-serif);">💎 Recomendações para seu Projeto</h4>
      <p style="color: var(--text-color);">${estiloRecomendacao}</p>
      
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 12px;">
        <div style="background: var(--panel-bg); padding: 10px 14px; border-radius: 8px;">
          <p style="font-size: 0.8rem; color: var(--gray);">🎨 Paleta de Cores</p>
          <p style="font-weight: 600; color: var(--text-color); font-size: 0.9rem;">${estiloCores}</p>
        </div>
        <div style="background: var(--panel-bg); padding: 10px 14px; border-radius: 8px;">
          <p style="font-size: 0.8rem; color: var(--gray);">🧱 Materiais Sugeridos</p>
          <p style="font-weight: 600; color: var(--text-color); font-size: 0.9rem;">${estiloMateriais}</p>
        </div>
      </div>
      
      <div style="margin-top: 15px; padding: 12px; background: var(--panel-bg); border-radius: 8px; text-align: center;">
        <p style="font-size: 0.9rem; color: var(--text-muted);">
          📞 Agende uma consulta para transformarmos esse estilo em realidade! 
          <a href="#contato" style="color: var(--amethyst); font-weight: 600; text-decoration: none;">Clique aqui</a>
        </p>
      </div>
    </div>
  `;

  resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// ============================================
// 5. REINICIAR QUESTIONÁRIO
// ============================================
document.getElementById('btnReiniciar').addEventListener('click', function() {
  document.getElementById('formQuestionario').style.display = 'block';
  document.getElementById('resultadoQuestionario').classList.add('hidden');
  
  document.getElementById('nomeCliente').value = '';
  document.getElementById('areaProjeto').value = '';
  document.getElementById('quartos').value = '';
  document.getElementById('salas').value = '';
  document.getElementById('banheiros').value = '';
  document.getElementById('cozinha').value = '';
  document.getElementById('lavanderia').value = '';
  document.getElementById('garagem').value = '';
  document.getElementById('outrosComodos').value = '';
  document.getElementById('numeroCriancas').value = '';
  document.getElementById('descricaoAnimais').value = '';
  document.getElementById('descricaoEstilo').value = '';
  
  document.getElementById('qtdCriancas').style.display = 'none';
  document.getElementById('detalhesAnimais').style.display = 'none';
  document.getElementById('outroEstilo').style.display = 'none';
  
  document.querySelectorAll('input[type="radio"]').forEach(function(input) {
    input.checked = false;
  });
  
  document.getElementById('questionario').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ============================================
// 6. ANIMAÇÃO DE ENTRADA DOS CARDS
// ============================================
function animarCards() {
  var cards = document.querySelectorAll('.card, .game-card');
  
  var observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry, index) {
      if (entry.isIntersecting) {
        setTimeout(function() {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, 150 * index);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  cards.forEach(function(card, index) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = 'all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    setTimeout(function() {
      observer.observe(card);
    }, 100 * index);
  });
}

// ============================================
// 7. BOTÃO DE VOLTA AO TOPO
// ============================================
function criarBotaoTopo() {
  var btnTopo = document.createElement('button');
  btnTopo.innerHTML = '↑';
  btnTopo.setAttribute('aria-label', 'Voltar ao topo');
  btnTopo.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: #6C2BD9;
    color: white;
    border: none;
    border-radius: 50%;
    width: 54px;
    height: 54px;
    font-size: 26px;
    cursor: pointer;
    box-shadow: 0 4px 24px rgba(108, 43, 217, 0.4);
    transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    opacity: 0;
    transform: scale(0.8);
    z-index: 999;
    font-weight: bold;
  `;

  btnTopo.addEventListener('mouseenter', function() {
    btnTopo.style.transform = 'scale(1.12)';
    btnTopo.style.boxShadow = '0 6px 32px rgba(108, 43, 217, 0.6)';
  });

  btnTopo.addEventListener('mouseleave', function() {
    btnTopo.style.transform = 'scale(1)';
    btnTopo.style.boxShadow = '0 4px 24px rgba(108, 43, 217, 0.4)';
  });

  btnTopo.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.body.appendChild(btnTopo);

  window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
      btnTopo.style.opacity = '1';
      btnTopo.style.transform = 'scale(1)';
    } else {
      btnTopo.style.opacity = '0';
      btnTopo.style.transform = 'scale(0.8)';
    }
  });

  return btnTopo;
}

// ============================================
// 8. ATUALIZAR ESTILO DO BOTÃO DE TEMA
// ============================================
function atualizarEstiloBotaoTema() {
  var btnTema = document.getElementById('btnTema');
  if (document.body.classList.contains('dark-mode')) {
    btnTema.style.background = 'rgba(139, 92, 246, 0.3)';
    btnTema.style.borderColor = 'rgba(139, 92, 246, 0.3)';
  } else {
    btnTema.style.background = 'rgba(255,255,255,0.08)';
    btnTema.style.borderColor = 'rgba(255,255,255,0.15)';
  }
}

// ============================================
// 9. SISTEMA DE ABAS - NOSSOS PROJETOS
// ============================================
function initTabs() {
  var tabButtons = document.querySelectorAll('.tab-btn');
  var tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(function(button) {
    button.addEventListener('click', function() {
      tabButtons.forEach(function(btn) {
        btn.classList.remove('active');
      });
      this.classList.add('active');
      
      tabPanels.forEach(function(panel) {
        panel.classList.remove('active');
      });
      
      var tabId = this.getAttribute('data-tab');
      var targetPanel = document.getElementById(tabId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });
}

// ============================================
// 10. INICIALIZAÇÃO
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  carregarFonteSalva();
  carregarTemaSalvo();
  animarCards();
  criarBotaoTopo();
  atualizarEstiloBotaoTema();
  initTabs();
  
  var observerTema = new MutationObserver(function() {
    atualizarEstiloBotaoTema();
  });
  observerTema.observe(document.body, {
    attributes: true,
    attributeFilter: ['class']
  });

  console.log('💎 AMETHYST STUDIO');
  console.log('✦ Transformando espaços, criando almas');
  console.log('📍 Serra Gaúcha - RS');
  console.log('🏛️ Questionário de Pré-Projeto ativo!');
  console.log('📋 Sistema de abas ativo!');
});

// ============================================
// 11. PREVENIR ERROS (Fallback)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  var elementos = ['btnAumentarFonte', 'btnDiminuirFonte', 'btnTema', 'formQuestionario', 'btnReiniciar'];
  elementos.forEach(function(id) {
    if (!document.getElementById(id)) {
      console.warn('⚠️ Elemento "' + id + '" não encontrado no DOM');
    }
  });
});

// ============================================
// 12. ADAPTAR PARA TELAS PEQUENAS
// ============================================
window.addEventListener('resize', function() {
  var btnTopo = document.querySelector('button[aria-label="Voltar ao topo"]');
  if (window.innerWidth < 480 && btnTopo) {
    btnTopo.style.width = '44px';
    btnTopo.style.height = '44px';
    btnTopo.style.fontSize = '20px';
    btnTopo.style.bottom = '20px';
    btnTopo.style.right = '20px';
  } else if (btnTopo) {
    btnTopo.style.width = '54px';
    btnTopo.style.height = '54px';
    btnTopo.style.fontSize = '26px';
    btnTopo.style.bottom = '30px';
    btnTopo.style.right = '30px';
  }
});

console.log('✅ Amethyst Studio carregado com sucesso!');