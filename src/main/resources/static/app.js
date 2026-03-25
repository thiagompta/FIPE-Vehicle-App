const BASE_URL = 'https://parallelum.com.br/fipe/api/v1/';

const state = {
  tipo: '',
  tipoLabel: '',
  marcaCod: '',
  marcaNome: '',
  modeloCod: '',
  modeloNome: ''
};

let allMarcas = [];
let allModelos = [];

/* ── NAVEGAÇÃO ── */

function irPara(step) {
  document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
  document.getElementById('step' + step).classList.add('active');
  atualizarBreadcrumb(step);
}

function atualizarBreadcrumb(step) {
  const el = document.getElementById('breadcrumb');
  const crumbs = [];

  if (step > 1) {
    crumbs.push(`<span class="crumb" onclick="irPara(1)">${state.tipoLabel}</span>`);
  }
  if (step > 2) {
    crumbs.push(`<span class="sep">›</span>`);
    crumbs.push(`<span class="crumb" onclick="irPara(2)">${state.marcaNome}</span>`);
  }
  if (step > 3) {
    crumbs.push(`<span class="sep">›</span>`);
    crumbs.push(`<span class="current">${state.modeloNome}</span>`);
  }

  el.innerHTML = crumbs.join('');
}

/* ── STEP 1: TIPO ── */

async function selecionarTipo(tipo, label, btn) {
  document.querySelectorAll('.tipo-card').forEach(c => c.classList.remove('selected'));
  btn.classList.add('selected');

  state.tipo = tipo;
  state.tipoLabel = label;

  irPara(2);
  document.getElementById('search-marca').value = '';
  document.getElementById('count-marcas').textContent = '';
  setLoading('list-marcas', 'Carregando marcas...');

  try {
    const res = await fetch(BASE_URL + tipo + '/marcas');
    allMarcas = await res.json();
    renderLista('marcas', allMarcas);
  } catch (e) {
    setErro('list-marcas', 'Erro ao carregar marcas. Verifique sua conexão.');
  }
}

/* ── STEP 2: MARCA ── */

async function selecionarMarca(cod, nome) {
  state.marcaCod = cod;
  state.marcaNome = nome;

  irPara(3);
  document.getElementById('search-modelo').value = '';
  document.getElementById('count-modelos').textContent = '';
  setLoading('list-modelos', 'Carregando modelos...');

  try {
    const res = await fetch(BASE_URL + state.tipo + '/marcas/' + cod + '/modelos');
    const data = await res.json();
    allModelos = data.modelos || [];
    renderLista('modelos', allModelos);
  } catch (e) {
    setErro('list-modelos', 'Erro ao carregar modelos.');
  }
}

/* ── STEP 3: MODELO ── */

async function selecionarModelo(cod, nome) {
  state.modeloCod = cod;
  state.modeloNome = nome;

  document.getElementById('result-title').textContent = nome;
  irPara(4);
  setLoading('resultados', 'Buscando preços...');

  try {
    const resAnos = await fetch(
      BASE_URL + state.tipo + '/marcas/' + state.marcaCod + '/modelos/' + cod + '/anos'
    );
    const anos = await resAnos.json();

    const detalhes = await Promise.all(
      anos.map(a =>
        fetch(
          BASE_URL + state.tipo + '/marcas/' + state.marcaCod +
          '/modelos/' + cod + '/anos/' + a.codigo
        ).then(r => r.json())
      )
    );

    if (!detalhes.length) {
      document.getElementById('resultados').innerHTML =
        '<div class="state-box"><span class="state-ico">📭</span>Nenhum preço encontrado.</div>';
      return;
    }

    document.getElementById('resultados').innerHTML = detalhes.map(renderResultCard).join('');

  } catch (e) {
    setErro('resultados', 'Erro ao buscar preços. Tente novamente.');
  }
}

/* ── FILTRO ── */

function filtrar(tipo, busca) {
  const fonte = tipo === 'marcas' ? allMarcas : allModelos;
  const filtrado = fonte.filter(i =>
    (i.nome || i.descricao || '').toLowerCase().includes(busca.toLowerCase())
  );
  renderLista(tipo, filtrado);
}

/* ── RENDER ── */

function renderLista(tipo, items) {
  const el = document.getElementById('list-' + tipo);
  const countEl = document.getElementById('count-' + tipo);

  if (countEl) countEl.textContent = items.length + ' resultados';

  if (!items.length) {
    el.innerHTML = '<div class="state-box"><span class="state-ico">🔍</span>Nenhum resultado encontrado.</div>';
    return;
  }

  el.innerHTML = items.map(i => {
    const nome = i.nome || i.descricao || '';
    const escapedNome = nome.replace(/'/g, "\\'");
    const onclick = tipo === 'marcas'
      ? `selecionarMarca('${i.codigo}', '${escapedNome}')`
      : `selecionarModelo('${i.codigo}', '${escapedNome}')`;

    return `
      <div class="list-item" onclick="${onclick}">
        <span class="cod">${i.codigo}</span>
        <span class="nome">${nome}</span>
        <span class="arrow">›</span>
      </div>
    `;
  }).join('');
}

function renderResultCard(v) {
  return `
    <div class="result-card">
      <div class="result-top">
        <div class="result-badges">
          <span class="result-ano">${v.AnoModelo}</span>
          <span class="result-combustivel">${v.Combustivel}</span>
        </div>
        <div class="result-preco">${v.Valor}</div>
      </div>
      <div class="result-meta">
        <div class="meta-item">
          <div class="meta-label">Marca</div>
          <div class="meta-val">${v.Marca}</div>
        </div>
        <div class="meta-item">
          <div class="meta-label">Cód. FIPE</div>
          <div class="meta-val">${v.CodigoFipe}</div>
        </div>
        <div class="meta-item">
          <div class="meta-label">Referência</div>
          <div class="meta-val">${v.MesReferencia}</div>
        </div>
      </div>
    </div>
  `;
}

/* ── HELPERS ── */

function setLoading(elId, msg) {
  document.getElementById(elId).innerHTML =
    `<div class="state-box"><div class="spinner"></div>${msg}</div>`;
}

function setErro(elId, msg) {
  document.getElementById(elId).innerHTML =
    `<div class="error-box">${msg}</div>`;
}
