let locais = JSON.parse(localStorage.getItem('locais')) || [
  { nome: 'Casa', bairro: 'Boa Viagem', status: 'on' },
  { nome: 'Trabalho', bairro: 'Boa Vista', status: 'off' }
];

let historico = JSON.parse(localStorage.getItem('historico')) || [
  { local: 'Casa', data: '10/08/2023 14:30', duracao: '2h15min', status: 'Resolvido' },
  { local: 'Trabalho', data: '08/08/2023 09:45', duracao: '4h30min', status: 'Resolvido' }
];

function salvarDados() {
  localStorage.setItem('locais', JSON.stringify(locais));
  localStorage.setItem('historico', JSON.stringify(historico));
}

function renderizarLocais() {
  const lista = document.getElementById('locationList');
  lista.innerHTML = '';
  locais.forEach((local, i) => {
    const el = document.createElement('div');
    el.className = 'location';
    el.innerHTML = `
      <span>🏠 ${local.nome}</span>
      <p>${local.bairro}</p>
      <span class="status ${local.status}" data-index="${i}">⚡ ${local.status === 'on' ? 'Com energia' : 'Sem energia'}</span>
    `;
    lista.appendChild(el);
  });

  document.querySelectorAll('.status').forEach(span => {
    span.addEventListener('click', () => {
      const index = span.getAttribute('data-index');
      locais[index].status = locais[index].status === 'on' ? 'off' : 'on';
      salvarDados();
      renderizarLocais();
      atualizarEstatisticas();
    });
  });
}

function adicionarLocal() {
  const novo = {
    nome: `Local ${locais.length + 1}`,
    bairro: 'Bairro Exemplo',
    status: 'on'
  };
  locais.push(novo);
  salvarDados();
  renderizarLocais();
  atualizarEstatisticas();
}

function atualizarEstatisticas() {
  const totalQuedas = locais.filter(l => l.status === 'off').length + 5;
  const tempoSem = `${14 + totalQuedas}h${30 + totalQuedas}min`;
  const tempoMedio = `${2 + totalQuedas}h${54 - totalQuedas}min`;

  document.querySelector('.stat-boxes').innerHTML = `
    <div class="stat"><h4>Tempo sem energia</h4><p>${tempoSem}</p></div>
    <div class="stat"><h4>Quedas registradas</h4><p>${totalQuedas}</p></div>
    <div class="stat"><h4>Tempo médio</h4><p>${tempoMedio}</p></div>
    <div class="stat"><h4>Local mais afetado</h4><p>${locais[0]?.bairro || 'N/A'}</p></div>
  `;
}

function renderizarHistorico() {
  const tabela = document.getElementById('historyTable');
  tabela.innerHTML = '';
  historico.forEach(row => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${row.local}</td>
      <td>${row.data}</td>
      <td>${row.duracao}</td>
      <td><span class="resolved">${row.status}</span></td>
    `;
    tabela.appendChild(tr);
  });
}

// Eventos
document.querySelector('.add-location').addEventListener('click', adicionarLocal);

// Inicialização
renderizarLocais();
renderizarHistorico();
atualizarEstatisticas();

// Dados do usuário (simulação de cadastro inicial)
let usuario = JSON.parse(localStorage.getItem('usuario')) || {
  nome: 'TESTE',
  cidade: 'Recife',
  estado: 'PE',
  dataCadastro: '2023-01-15', // formato ISO (ano-mês-dia)
  foto: 'https://via.placeholder.com/90' // imagem padrão
};

// Salvar usuário no LocalStorage caso não exista
localStorage.setItem('usuario', JSON.stringify(usuario));

function renderizarUsuario() {
  document.getElementById('nomeUsuario').textContent = usuario.nome;
  document.getElementById('localUsuario').textContent = usuario.cidade + ", " + usuario.estado;

  // formatar data (Mês/Ano)
  const data = new Date(usuario.dataCadastro);
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const ano = data.getFullYear();
  document.getElementById('membroDesde').textContent = `${mes}/${ano}`;

  document.getElementById('fotoPerfil').src = usuario.foto;
}

// 🔥 Chamar essa função junto da inicialização
renderizarUsuario();

