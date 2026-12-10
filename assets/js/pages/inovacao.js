(function () {
  var BG_PILLARS = [
    { title: 'Colaboração', index: '01', centerAngle: -90 },
    { title: 'Inovação', index: '02', centerAngle: -18 },
    { title: 'Integração', index: '03', centerAngle: 54 },
    { title: 'Planejamento', index: '04', centerAngle: 126 },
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
    { id: 'fig-01', stage: 'DIAGNOSTICO', stageLabel: '01 · Diagnóstico em Campo', fig: 'Figura 01A', title: 'Integração e Reconhecimento do Laboratório', desc: 'Alinhamento inicial entre as equipes de Alimentos e Eletrotécnica nas bancadas.', src: '../assets/img/inovacao/fig01_reconhecimento_1.jpeg' },
    { id: 'fig-01', stage: 'DIAGNOSTICO', stageLabel: '01 · Diagnóstico em Campo', fig: 'Figura 01B', title: 'Vistoria Conjunta do Ambiente Laboratorial', desc: 'Reconhecimento da distribuição espacial dos equipamentos e pontos de energia.', src: '../assets/img/inovacao/fig01_reconhecimento_2.jpeg' },
    { id: 'fig-02', stage: 'DIAGNOSTICO', stageLabel: '01 · Diagnóstico em Campo', fig: 'Figura 02', title: 'Desenvolvimento dos Projetos em Laboratório CAD', desc: 'Transposição dos levantamentos e do quadro de cargas para plantas e diagramas no laboratório.', src: '../assets/img/inovacao/fig10_desenvolvimento_cad.jpeg' },
    { id: 'fig-03', stage: 'DIAGNOSTICO', stageLabel: '01 · Diagnóstico em Campo', fig: 'Figura 03', title: 'Identificação e Contagem dos Equipamentos', desc: 'Leitura das placas de identificação e levantamento das potências nominais em campo.', src: '../assets/img/inovacao/fig03_identificacao_equip_1.png' },
    { id: 'fig-04', stage: 'DIAGNOSTICO', stageLabel: '01 · Diagnóstico em Campo', fig: 'Figura 04', title: 'Levantamento Técnico na Linha de Panificação', desc: 'Verificação dos equipamentos industriais e condições reais de operação.', src: '../assets/img/inovacao/fig04_identificacao_equip_2.jpeg' },
    { id: 'fig-05', stage: 'CARGAS', stageLabel: '02 · Quadro de Cargas', fig: 'Figura 05', title: 'Técnica de Desenvolvimento do Quadro de Cargas', desc: 'Orientação técnica para cálculo de potências, correntes nominais e fatores de demanda.', src: '../assets/img/inovacao/fig05_tecnica_quadro_cargas.png' },
    { id: 'fig-06', stage: 'CARGAS', stageLabel: '02 · Quadro de Cargas', fig: 'Figura 06', title: 'Esboço do Quadro de Cargas em Sala', desc: 'Estruturação inicial dos circuitos, tensões (127/220V), fases e disjuntores.', src: '../assets/img/inovacao/fig06_esboco_quadro_cargas.png' },
    { id: 'tab-02', stage: 'CARGAS', stageLabel: '02 · Quadro de Cargas', fig: 'Tabela 02', title: 'Quadro de Cargas Elétricas Consolidado (98,22 kVA)', desc: 'Planilha técnica completa com 19 linhas de cargas, correntes nominais e disjuntores.', src: '../assets/img/inovacao/anexo01_quadro_cargas_hd.jpeg' },
    { id: 'fig-07', stage: 'NECESSIDADES', stageLabel: '03 · Necessidades & OS', fig: 'Figura 07', title: 'Levantamento de Necessidades — Área de Alimentos', desc: 'Equipe de Alimentos especificando rotinas produtivas e demandas dos equipamentos.', src: '../assets/img/inovacao/fig07_levantamento_alimentos_1.jpeg' },
    { id: 'fig-08', stage: 'NECESSIDADES', stageLabel: '03 · Necessidades & OS', fig: 'Figura 08A', title: 'Discussão Funcional nas Bancadas Inox', desc: 'Mapeamento colaborativo dos pontos de tomada e fluxo operacional do laboratório.', src: '../assets/img/inovacao/fig08_levantamento_alimentos_2.png' },
    { id: 'fig-08', stage: 'NECESSIDADES', stageLabel: '03 · Necessidades & OS', fig: 'Figura 08B', title: 'Validação das Demandas junto aos Equipamentos', desc: 'Conferência presencial de dimensões, posicionamento e requisitos de segurança.', src: '../assets/img/inovacao/fig08_levantamento_alimentos_3.png' },
    { id: 'fig-09', stage: 'NECESSIDADES', stageLabel: '03 · Necessidades & OS', fig: 'Figura 09', title: 'Ordem de Serviço (OS) — Formalização Técnica', desc: 'Documento de requisitos com verificações de NR-10, NR-12, NR-17, NR-23, NR-24 e NR-6.', src: '../assets/img/inovacao/anexo02_ordem_servico_hd.png' }
  ];

  var activeStage = 'DIAGNOSTICO';
  var flippedMap = {};
  var lightboxIdx = 0;

  var gridEl = document.getElementById('evidencias-grid');
  var lightboxEl = document.getElementById('ev-lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbMeta = document.getElementById('lb-meta');
  var lbTitle = document.getElementById('lb-title');
  var lbDesc = document.getElementById('lb-desc');

  function currentItems() {
    return EVIDENCIAS.filter(function (ev) {
      return ev.stage === activeStage;
    });
  }

  function revealAllInStage(clickedIdx) {
    var items = currentItems();
    var wraps = document.querySelectorAll('.ev-card-wrap');

    items.forEach(function (ev, idx) {
      flippedMap[ev.id] = true;
      var cardEl = wraps[idx];
      if (!cardEl) return;

      // Calcula atraso em onda a partir da carta clicada
      var dist = typeof clickedIdx === 'number' ? Math.abs(idx - clickedIdx) : idx;
      setTimeout(function () {
        cardEl.classList.add('is-flipped');
      }, dist * 95);
    });
  }

  function hideAllInStage() {
    var items = currentItems();
    var wraps = document.querySelectorAll('.ev-card-wrap');

    items.forEach(function (ev, idx) {
      flippedMap[ev.id] = false;
      var cardEl = wraps[idx];
      if (!cardEl) return;

      setTimeout(function () {
        cardEl.classList.remove('is-flipped');
      }, idx * 70);
    });
  }

  function openLightbox(index) {
    var items = currentItems();
    if (!items.length || !lightboxEl) return;
    lightboxIdx = (index + items.length) % items.length;
    var item = items[lightboxIdx];

    if (lbMeta) lbMeta.textContent = item.stageLabel + ' · ' + item.fig + ' (' + (lightboxIdx + 1) + ' de ' + items.length + ')';
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbDesc) lbDesc.textContent = item.desc;
    if (lbImg) {
      lbImg.src = item.src;
      lbImg.alt = item.title;
    }

    lightboxEl.classList.remove('hidden');
    lightboxEl.classList.add('flex');
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.add('hidden');
    lightboxEl.classList.remove('flex');
  }

  function renderCards() {
    if (!gridEl) return;
    var items = currentItems();
    var cols = items.length <= 3 ? 3 : (items.length === 4 ? 4 : 5);
    gridEl.style.setProperty('--deck-cols', String(cols));
    gridEl.innerHTML = '';

    items.forEach(function (item, idx) {
      var isFlipped = !!flippedMap[item.id];
      var wrap = document.createElement('div');
      wrap.className = 'ev-card-wrap' + (isFlipped ? ' is-flipped' : '');
      wrap.setAttribute('data-id', item.id);

      wrap.innerHTML =
        '<div class="ev-card-box">' +
          '<div class="ev-card-side ev-card-front">' +
            '<div class="px-5 pt-4 flex items-center justify-between text-xs font-mono text-dark-primary/80 tracking-wider">' +
              '<span>SENAI · BARBACENA</span>' +
              '<span>#' + String(idx + 1).padStart(2, '0') + '</span>' +
            '</div>' +

            '<div class="px-5 flex flex-col items-center justify-center text-center gap-4 my-auto">' +
              '<div class="ev-medallion">' +
                '<img src="../assets/img/logo.png" alt="Escuderia Full Tech" class="w-full h-full object-contain">' +
              '</div>' +
              '<div class="space-y-1">' +
                '<span class="block font-headline text-base md:text-lg font-bold text-dark-on-surface tracking-wide">ESCUDEIRA FULL TECH</span>' +
                '<span class="block font-mono text-xs uppercase tracking-widest text-dark-secondary">' + item.stageLabel + '</span>' +
              '</div>' +
            '</div>' +

            '<div class="pb-5 pt-2 flex justify-center">' +
              '<span class="ev-flip-pill">Clique para virar</span>' +
            '</div>' +
          '</div>' +

          '<div class="ev-card-side ev-card-back">' +
            '<div class="relative flex-1 min-h-[220px] w-full overflow-hidden bg-[#040C17]">' +
              '<img src="' + item.src + '" alt="' + item.title + '" class="w-full h-full object-cover">' +
              '<span class="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#071526]/90 border border-dark-primary/50 font-mono text-xs text-dark-primary">' + item.fig + '</span>' +
              '<span class="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-black/80 font-mono text-xs text-dark-on-surface">Clique p/ ampliar</span>' +
            '</div>' +
            '<div class="p-4 space-y-1.5 bg-[#071526] border-t border-dark-outline-variant/60 shrink-0">' +
              '<span class="block font-mono text-[11px] text-dark-secondary uppercase tracking-wider">' + item.stageLabel + '</span>' +
              '<h3 class="font-headline text-base font-bold text-dark-on-surface leading-snug">' + item.title + '</h3>' +
              '<p class="font-body text-xs text-dark-on-surface-variant leading-relaxed line-clamp-3">' + item.desc + '</p>' +
            '</div>' +
          '</div>' +
        '</div>';

      wrap.addEventListener('click', function () {
        if (!flippedMap[item.id]) {
          // 1º clique em qualquer carta oculta: vira todas em onda a partir dela
          revealAllInStage(idx);
        } else {
          // 2º clique em uma carta já revelada: abre ampliada
          openLightbox(idx);
        }
      });

      gridEl.appendChild(wrap);
    });
  }

  document.querySelectorAll('.ev-stage-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      activeStage = tab.getAttribute('data-ev-stage') || 'DIAGNOSTICO';
      document.querySelectorAll('.ev-stage-tab').forEach(function (t) {
        var active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      renderCards();
    });
  });

  var flipAllBtn = document.getElementById('btn-flip-all');
  if (flipAllBtn) {
    flipAllBtn.addEventListener('click', function () {
      var items = currentItems();
      var allFlipped = items.every(function (ev) { return !!flippedMap[ev.id]; });
      if (allFlipped) {
        hideAllInStage();
      } else {
        revealAllInStage(0);
      }
    });
  }

  var lbClose = document.getElementById('lb-close');
  var lbPrev = document.getElementById('lb-prev');
  var lbNext = document.getElementById('lb-next');

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', function () { openLightbox(lightboxIdx - 1); });
  if (lbNext) lbNext.addEventListener('click', function () { openLightbox(lightboxIdx + 1); });

  if (lightboxEl) {
    lightboxEl.addEventListener('click', function (e) {
      if (e.target === lightboxEl) closeLightbox();
    });
  }

  document.addEventListener('keydown', function (e) {
    var open = lightboxEl && !lightboxEl.classList.contains('hidden');
    if (e.key === 'Escape') {
      if (open) closeLightbox();
      else window.location.href = '../index.html';
    } else if (open && e.key === 'ArrowRight') {
      openLightbox(lightboxIdx + 1);
    } else if (open && e.key === 'ArrowLeft') {
      openLightbox(lightboxIdx - 1);
    }
  });

  renderCards();
})();