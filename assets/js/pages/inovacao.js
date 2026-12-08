(function () {
  var BG_PILLARS = [
    { title: 'Integração', index: '01', centerAngle: -90 },
    { title: 'Planejamento', index: '02', centerAngle: -18 },
    { title: 'Inovação', index: '03', centerAngle: 54 },
    { title: 'Colaboração', index: '04', centerAngle: 126 },
    { title: 'Resultados', index: '05', centerAngle: 198 }
  ];

  function drawBackdropDisc() {
    var layer = document.getElementById('bg-wedges-layer');
    if (!layer) return;
    var NS = 'http://www.w3.org/2000/svg';
    var cx = 320, cy = 320, rIn = 122, rOut = 292, half = 36;

    function pt(r, deg) {
      var rad = (deg * Math.PI) / 180;
      return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
    }

    BG_PILLARS.forEach(function (p) {
      var a1 = p.centerAngle - half;
      var a2 = p.centerAngle + half;
      var p1 = pt(rIn, a1), p2 = pt(rIn, a2), p3 = pt(rOut, a1), p4 = pt(rOut, a2);
      var d = [
        'M', p1.x.toFixed(2), p1.y.toFixed(2),
        'L', p3.x.toFixed(2), p3.y.toFixed(2),
        'A', rOut, rOut, 0, 0, 1, p4.x.toFixed(2), p4.y.toFixed(2),
        'L', p2.x.toFixed(2), p2.y.toFixed(2),
        'A', rIn, rIn, 0, 0, 0, p1.x.toFixed(2), p1.y.toFixed(2), 'Z'
      ].join(' ');

      var path = document.createElementNS(NS, 'path');
      path.setAttribute('d', d);
      path.setAttribute('fill', '#0F233B');
      path.setAttribute('stroke', '#487BA8');
      path.setAttribute('stroke-width', '2');
      layer.appendChild(path);
    });
  }

  drawBackdropDisc();

  var EVIDENCIAS = [
    { id: 'fig-01a', stage: 'DIAGNOSTICO', stageLabel: '01 · Diagnóstico em Campo', fig: 'Figura 01A', title: 'Integração e Reconhecimento do Laboratório', desc: 'Alinhamento inicial entre as equipes de Alimentos e Eletrotécnica nas bancadas.', src: '../assets/img/inovacao/fig01_reconhecimento_1.jpeg' },
    { id: 'fig-01b', stage: 'DIAGNOSTICO', stageLabel: '01 · Diagnóstico em Campo', fig: 'Figura 01B', title: 'Vistoria Conjunta do Ambiente Laboratorial', desc: 'Reconhecimento da distribuição espacial dos equipamentos e pontos de energia.', src: '../assets/img/inovacao/fig01_reconhecimento_2.jpeg' },
    { id: 'fig-02', stage: 'DIAGNOSTICO', stageLabel: '01 · Diagnóstico em Campo', fig: 'Figura 02', title: 'Apresentação da Proposta do Protótipo', desc: 'Apresentação estruturada do modelo interdisciplinar aos estudantes participantes.', src: '../assets/img/inovacao/fig02_apresentacao_prototipo.jpeg' },
    { id: 'fig-03', stage: 'DIAGNOSTICO', stageLabel: '01 · Diagnóstico em Campo', fig: 'Figura 03', title: 'Identificação e Contagem dos Equipamentos', desc: 'Leitura das placas de identificação e levantamento das potências nominais em campo.', src: '../assets/img/inovacao/fig03_identificacao_equip_1.png' },
    { id: 'fig-04', stage: 'DIAGNOSTICO', stageLabel: '01 · Diagnóstico em Campo', fig: 'Figura 04', title: 'Levantamento Técnico na Linha de Panificação', desc: 'Verificação dos equipamentos industriais e condições reais de operação.', src: '../assets/img/inovacao/fig04_identificacao_equip_2.jpeg' },
    { id: 'fig-05', stage: 'CARGAS', stageLabel: '02 · Quadro de Cargas', fig: 'Figura 05', title: 'Técnica de Desenvolvimento do Quadro de Cargas', desc: 'Orientação técnica para cálculo de potências, correntes nominais e fatores de demanda.', src: '../assets/img/inovacao/fig05_tecnica_quadro_cargas.png' },
    { id: 'fig-06', stage: 'CARGAS', stageLabel: '02 · Quadro de Cargas', fig: 'Figura 06', title: 'Esboço do Quadro de Cargas em Sala', desc: 'Estruturação inicial dos circuitos, tensões (127/220V), fases e disjuntores.', src: '../assets/img/inovacao/fig06_esboco_quadro_cargas.png' },
    { id: 'tab-02', stage: 'CARGAS', stageLabel: '02 · Quadro de Cargas', fig: 'Tabela 02', title: 'Quadro de Cargas Elétricas Consolidado (98,22 kVA)', desc: 'Planilha técnica completa com 19 linhas de cargas, correntes nominais e disjuntores.', src: '../assets/img/inovacao/anexo01_quadro_cargas_hd.jpeg' },
    { id: 'fig-07', stage: 'NECESSIDADES', stageLabel: '03 · Necessidades & OS', fig: 'Figura 07', title: 'Levantamento de Necessidades — Área de Alimentos', desc: 'Equipe de Alimentos especificando rotinas produtivas e demandas dos equipamentos.', src: '../assets/img/inovacao/fig07_levantamento_alimentos_1.jpeg' },
    { id: 'fig-08a', stage: 'NECESSIDADES', stageLabel: '03 · Necessidades & OS', fig: 'Figura 08A', title: 'Discussão Funcional nas Bancadas Inox', desc: 'Mapeamento colaborativo dos pontos de tomada e fluxo operacional do laboratório.', src: '../assets/img/inovacao/fig08_levantamento_alimentos_2.png' },
    { id: 'fig-08b', stage: 'NECESSIDADES', stageLabel: '03 · Necessidades & OS', fig: 'Figura 08B', title: 'Validação das Demandas junto aos Equipamentos', desc: 'Conferência presencial de dimensões, posicionamento e requisitos de segurança.', src: '../assets/img/inovacao/fig08_levantamento_alimentos_3.png' },
    { id: 'fig-09', stage: 'NECESSIDADES', stageLabel: '03 · Necessidades & OS', fig: 'Figura 09', title: 'Ordem de Serviço (OS) — Formalização Técnica', desc: 'Documento de requisitos com verificações de NR-10, NR-12, NR-17, NR-23, NR-24 e NR-6.', src: '../assets/img/inovacao/anexo02_ordem_servico_hd.png' },
    { id: 'fig-10', stage: 'CAD', stageLabel: '04 · Modelagem CAD', fig: 'Figura 10', title: 'Desenvolvimento dos Projetos em Laboratório CAD', desc: 'Transposição dos levantamentos e do quadro de cargas para plantas e diagramas elétricos.', src: '../assets/img/inovacao/fig10_desenvolvimento_cad.jpeg' },
    { id: 'fig-11', stage: 'CAD', stageLabel: '04 · Modelagem CAD', fig: 'Figura 11', title: 'Representação Gráfica do Protótipo Elétrico em CAD', desc: 'Planta baixa elétrica completa com eletrodutos, quadros, simbologia e legenda técnica.', src: '../assets/img/inovacao/fig11_planta_cad.jpeg' },
    { id: 'tab-02-b', stage: 'CAD', stageLabel: '04 · Modelagem CAD', fig: 'Anexo 01', title: 'Detalhamento Técnico de Proteções e Fases (A/B/C)', desc: 'Balanceamento de fases e dimensionamento de disjuntores gerais e parciais.', src: '../assets/img/inovacao/tabela02_quadro_cargas.jpeg' }
  ];

  var gridEl = document.getElementById('inovacao-cards-grid');
  var hintEl = document.getElementById('inova-hint-text');
  var flipToggleBtn = document.getElementById('btn-flip-toggle');
  var activeStage = 'DIAGNOSTICO';
  var filteredList = [];
  var isDeckRevealed = false;
  var activeModalIndex = -1;

  function applyGridColumns(count) {
    if (!gridEl) return;
    gridEl.className = 'inova-cards-grid flex-1 grid gap-3.5 2xl:gap-5 items-stretch min-w-0 grid-cols-1 sm:grid-cols-2';
    if (count === 3) gridEl.classList.add('lg:grid-cols-3');
    else if (count === 4) gridEl.classList.add('lg:grid-cols-4');
    else gridEl.classList.add('lg:grid-cols-5');
  }

  function updateFlipStateUI() {
    var cards = document.querySelectorAll('.magic-card');
    cards.forEach(function (card, idx) {
      card.style.setProperty('--flip-delay', isDeckRevealed ? (idx * 90) + 'ms' : (idx * 40) + 'ms');
      card.classList.toggle('is-flipped', isDeckRevealed);
    });
    if (hintEl) {
      hintEl.textContent = isDeckRevealed
        ? 'Evidências reveladas! Clique em qualquer carta para ampliar em tela cheia.'
        : 'Cartas ocultas — clique em qualquer carta para virar e revelar todas as evidências desta etapa.';
    }
    if (flipToggleBtn) flipToggleBtn.textContent = isDeckRevealed ? 'Ocultar Cartas' : 'Virar Cartas';
  }

  function revealAllCards() {
    if (isDeckRevealed) return;
    isDeckRevealed = true;
    updateFlipStateUI();
  }

  function renderStageCards(stageKey) {
    activeStage = stageKey || 'DIAGNOSTICO';
    isDeckRevealed = false;
    filteredList = EVIDENCIAS.filter(function (item) { return item.stage === activeStage; });
    if (!gridEl) return;

    applyGridColumns(filteredList.length);
    gridEl.innerHTML = '';

    filteredList.forEach(function (item, idx) {
      var card = document.createElement('article');
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', 'Carta ' + (idx + 1) + ': ' + item.title);
      card.className = 'magic-card';

      card.innerHTML =
        '<div class="magic-card-inner">' +
          '<div class="magic-card-face magic-card-back">' +
            '<div class="w-full flex items-center justify-between font-mono magic-card-back-sub text-dark-primary">' +
              '<span>SENAI · BARBACENA</span>' +
              '<span>#' + String(idx + 1).padStart(2, '0') + '</span>' +
            '</div>' +
            '<div class="flex flex-col items-center gap-2.5 my-auto min-w-0">' +
              '<div class="magic-card-back-emblem"><img src="../assets/img/logo.png" alt="Escuderia Full Tech" class="w-full h-full object-contain"></div>' +
              '<div class="text-center space-y-1 min-w-0">' +
                '<span class="block font-headline magic-card-back-title text-dark-on-surface tracking-wide truncate">ESCUDERIA FULL TECH</span>' +
                '<span class="block font-mono magic-card-back-sub uppercase tracking-wider text-dark-secondary truncate">' + item.stageLabel + '</span>' +
              '</div>' +
            '</div>' +
            '<span class="px-3 py-1 rounded-full bg-dark-primary/15 border border-dark-primary/40 font-mono magic-card-back-sub text-dark-primary">Clique para virar</span>' +
          '</div>' +
          '<div class="magic-card-face magic-card-front">' +
            '<div class="magic-card-media">' +
              '<img src="' + item.src + '" alt="' + item.title + '" loading="lazy" class="magic-card-thumb">' +
              '<span class="absolute top-2 left-2 px-2 py-0.5 rounded bg-dark-surface-dim/90 border border-dark-primary/50 font-mono text-xs text-dark-primary font-semibold">' + item.fig + '</span>' +
              '<span class="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-dark-surface-dim/90 border border-dark-outline-variant font-mono text-[11px] text-dark-on-surface">Clique p/ ampliar</span>' +
            '</div>' +
            '<div class="p-3 2xl:p-4 flex flex-col gap-1 shrink-0 min-w-0">' +
              '<span class="block font-mono text-[11px] 2xl:text-xs uppercase tracking-wider text-dark-secondary truncate">' + item.stageLabel + '</span>' +
              '<h2 class="font-headline magic-card-title text-dark-on-surface leading-snug line-clamp-2">' + item.title + '</h2>' +
              '<p class="font-body magic-card-desc text-dark-on-surface-variant line-clamp-2 mt-0.5">' + item.desc + '</p>' +
            '</div>' +
          '</div>' +
        '</div>';

      card.addEventListener('click', function () {
        if (!isDeckRevealed) revealAllCards();
        else openPhotoLightbox(idx);
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (!isDeckRevealed) revealAllCards();
          else openPhotoLightbox(idx);
        }
      });

      gridEl.appendChild(card);
    });

    updateFlipStateUI();
  }

  var modalEl = document.getElementById('photo-lightbox-modal');
  var panelEl = document.getElementById('lightbox-panel');
  var closeBtn = document.getElementById('lightbox-close-btn');
  var prevBtn = document.getElementById('lightbox-prev-btn');
  var nextBtn = document.getElementById('lightbox-next-btn');
  var imgEl = document.getElementById('lightbox-img');
  var badgeEl = document.getElementById('lightbox-badge');
  var counterEl = document.getElementById('lightbox-counter');
  var titleEl = document.getElementById('lightbox-title');
  var descEl = document.getElementById('lightbox-desc');

  function updateLightboxContent() {
    if (activeModalIndex < 0 || activeModalIndex >= filteredList.length) return;
    var item = filteredList[activeModalIndex];
    if (imgEl) { imgEl.src = item.src; imgEl.alt = item.title; }
    if (badgeEl) badgeEl.textContent = item.stageLabel + ' · ' + item.fig;
    if (counterEl) counterEl.textContent = (activeModalIndex + 1) + ' de ' + filteredList.length;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;
  }

  function openPhotoLightbox(index) {
    if (!modalEl || !filteredList.length) return;
    activeModalIndex = ((index % filteredList.length) + filteredList.length) % filteredList.length;
    updateLightboxContent();
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    if (panelEl) {
      panelEl.classList.remove('lightbox-card-anim');
      void panelEl.offsetWidth;
      panelEl.classList.add('lightbox-card-anim');
    }
  }

  function closePhotoLightbox() {
    if (!modalEl || activeModalIndex < 0) return;
    activeModalIndex = -1;
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
  }

  function stepPhoto(delta) {
    if (activeModalIndex < 0 || !filteredList.length) return;
    activeModalIndex = (activeModalIndex + delta + filteredList.length) % filteredList.length;
    updateLightboxContent();
  }

  if (closeBtn) closeBtn.addEventListener('click', closePhotoLightbox);
  if (prevBtn) prevBtn.addEventListener('click', function () { stepPhoto(-1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { stepPhoto(1); });
  if (modalEl) modalEl.addEventListener('click', function (e) { if (e.target === modalEl) closePhotoLightbox(); });
  if (flipToggleBtn) flipToggleBtn.addEventListener('click', function () { isDeckRevealed = !isDeckRevealed; updateFlipStateUI(); });

  document.querySelectorAll('.inova-filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      document.querySelectorAll('.inova-filter-btn').forEach(function (b) {
        var isMatch = b === btn;
        b.classList.toggle('is-active', isMatch);
        b.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });
      renderStageCards(filter);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (activeModalIndex >= 0) {
      if (e.key === 'Escape') { e.stopImmediatePropagation(); closePhotoLightbox(); }
      else if (e.key === 'ArrowRight') stepPhoto(1);
      else if (e.key === 'ArrowLeft') stepPhoto(-1);
    } else if (e.key === 'Escape') {
      window.location.href = '../index.html';
    }
  }, true);

  renderStageCards('DIAGNOSTICO');
})();