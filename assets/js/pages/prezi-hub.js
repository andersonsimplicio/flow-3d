(function () {
var PILLARS = [
    {
      id: 'colaboracao', index: '01', title: 'Colaboração',
      centerAngle: -90, zoomX: 0, zoomY: 220, accent: '#1D4ED8',
      lead: 'Sinergia entre frentes técnicas para resolver demandas reais em equipe.',
      cards: [
        { title: 'Células Multidisciplinares', subtitle: 'Estrutura da Escuderia', body: 'Integração diária entre estudantes, instrutores e mentores técnicos em torno de entregas compartilhadas.' },
        { title: 'Comunicação Técnica', subtitle: 'Alinhamento de Projeto', body: 'Protocolos claros de levantamento de requisitos entre áreas demandantes e solucionadoras.' },
        { title: 'Documentação Aberta', subtitle: 'Base de Conhecimento', body: 'Registro padronizado de desenhos CAD, esquemas elétricos e lições aprendidas.' },
        { title: 'Cultura de Apoio', subtitle: 'Responsabilidade Coletiva', body: 'Cada curso domina sua especialidade e apoia as demais frentes nos momentos críticos.' }
      ]
    },
    {
      id: 'inovacao', index: '02', title: 'Inovação',
      centerAngle: -18, zoomX: -210, zoomY: 68, accent: '#DC2626',
      lead: 'Prototipagem técnica, simulações digitais e soluções aplicadas às demandas reais da indústria.',
      cards: [
        { title: 'Prototipagem Documental', subtitle: 'CAD & Engenharia', body: 'Representação técnica completa pronta para análise, validação e implantação.' },
        { title: 'Simuladores de Treino', subtitle: 'Capacitação Digital', body: 'Ambientes virtuais interativos para preparar equipes antes da operação em linha.' },
        { title: 'Eficiência Operacional', subtitle: 'Otimização de Recursos', body: 'Dimensionamento elétrico preciso e redução de gargalos na linha de produção.' },
        { title: 'Experimentação Guiada', subtitle: 'Validação Prática', body: 'Testes e revisões técnicas conjuntas entre estudantes e docentes.' }
      ]
    },
    {
      id: 'integracao', index: '03', title: 'Integração',
      centerAngle: 54, zoomX: -130, zoomY: -178, accent: '#16A34A',
      lead: 'Conexão planejada entre cursos técnicos que compartilham objetivos, demandas e resultados.',
      cards: [
        { title: 'Alimentos + Eletrotécnica', subtitle: 'Piloto Validado', body: 'Levantamento de cargas e projeto elétrico desenvolvido sob medida para o laboratório de produção.' },
        { title: 'Eletromecânica & Química', subtitle: 'Expansão de Setores', body: 'Estudos de manutenção industrial e controle analítico de processos integrados à planta.' },
        { title: 'Jogos Digitais', subtitle: 'Simulação & Capacitação', body: 'Desenvolvimento de simuladores digitais para treinamento operacional de novos colaboradores.' },
        { title: 'Escola Integradora', subtitle: 'Metodologia SENAI', body: 'Transformar cursos que compartilham uma instituição em setores que entregam resultados juntos.' }
      ]
    },
    {
      id: 'planejamento', index: '04', title: 'Planejamento',
      centerAngle: 126, zoomX: 130, zoomY: -178, accent: '#F59E0B',
      lead: 'Plano piloto integrando Alimentos e Eletrotécnica com levantamento técnico e projeto CAD.',
      cards: []
    },
    {
      id: 'resultado', index: '05', title: 'Resultados',
      centerAngle: 198, zoomX: 210, zoomY: 68, accent: '#0B2D6B',
      lead: 'Entregas técnicas concretas, visão sistêmica dos estudantes e metodologia validada.',
      cards: [
        { title: 'Entrega Técnica Concreta', subtitle: 'Entrega 05', body: 'Levantamento técnico, quadro de cargas e planta CAD originados de uma demanda real.' },
        { title: 'Visão Sistêmica', subtitle: 'Formação Profissional', body: 'Estudantes compreendem na prática a interdependência entre diferentes áreas técnicas.' },
        { title: 'Modelo Escalável', subtitle: 'Toda a Unidade', body: 'Estrutura pronta para conectar novos cursos sem criar nova estrutura física.' },
        { title: 'Impacto Institucional', subtitle: 'Representação SENAI', body: 'Aplicação prática das competências industriais com foco em inovação educacional.' }
      ]
    }
  ];
  // Rotas das páginas dedicadas (adicione as próximas conforme for criando em pages/)
  var ROUTES = {
    planejamento: 'pages/planejamento.html',
    colaboracao: 'pages/colaboracao.html',
    resultado: 'pages/resultados.html',
    integracao:'pages/integracao.html',
    inovacao: 'pages/inovacao.html'
  };

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var CX = 320, CY = 320, R_INNER = 122, R_OUTER = 292, HALF_SPAN = 36;

  function polarToCartesian(cx, cy, r, angleDeg) {
    var rad = (angleDeg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function createPuzzleWedgePath(startAngle, endAngle) {
    var rMid = (R_INNER + R_OUTER) / 2;
    var tabRadius = 18;
    var tabStartR = rMid - tabRadius;
    var tabEndR = rMid + tabRadius;

    var pInnerStart = polarToCartesian(CX, CY, R_INNER, startAngle);
    var pInnerEnd = polarToCartesian(CX, CY, R_INNER, endAngle);
    var pOuterStart = polarToCartesian(CX, CY, R_OUTER, startAngle);
    var pOuterEnd = polarToCartesian(CX, CY, R_OUTER, endAngle);

    var sTab1 = polarToCartesian(CX, CY, tabStartR, startAngle);
    var sTab2 = polarToCartesian(CX, CY, tabEndR, startAngle);
    var sBulb = polarToCartesian(CX, CY, rMid, startAngle + 8);

    var eTab1 = polarToCartesian(CX, CY, tabEndR, endAngle);
    var eTab2 = polarToCartesian(CX, CY, tabStartR, endAngle);
    var eBulb = polarToCartesian(CX, CY, rMid, endAngle + 8);

    return [
      'M', pInnerStart.x.toFixed(2), pInnerStart.y.toFixed(2),
      'L', sTab1.x.toFixed(2), sTab1.y.toFixed(2),
      'Q', sBulb.x.toFixed(2), sBulb.y.toFixed(2), sTab2.x.toFixed(2), sTab2.y.toFixed(2),
      'L', pOuterStart.x.toFixed(2), pOuterStart.y.toFixed(2),
      'A', R_OUTER, R_OUTER, 0, 0, 1, pOuterEnd.x.toFixed(2), pOuterEnd.y.toFixed(2),
      'L', eTab1.x.toFixed(2), eTab1.y.toFixed(2),
      'Q', eBulb.x.toFixed(2), eBulb.y.toFixed(2), eTab2.x.toFixed(2), eTab2.y.toFixed(2),
      'L', pInnerEnd.x.toFixed(2), pInnerEnd.y.toFixed(2),
      'A', R_INNER, R_INNER, 0, 0, 0, pInnerStart.x.toFixed(2), pInnerStart.y.toFixed(2),
      'Z'
    ].join(' ');
  }

  var wedgesLayer = document.getElementById('wedges-layer');
  if (wedgesLayer) {
    PILLARS.forEach(function (pillar) {
      var startAngle = pillar.centerAngle - HALF_SPAN;
      var endAngle = pillar.centerAngle + HALF_SPAN;

      var g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', 'puzzle-wedge');
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      g.setAttribute('aria-label', 'Explorar pilar ' + pillar.title);
      g.setAttribute('data-pillar-id', pillar.id);

      var path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('d', createPuzzleWedgePath(startAngle, endAngle));
      path.setAttribute('fill', 'url(#wedge-3d-grad)');
      path.setAttribute('stroke', '#487BA8');
      path.setAttribute('stroke-width', '2.5');
      path.setAttribute('class', 'wedge-fill');
      g.appendChild(path);

      var pinPos = polarToCartesian(CX, CY, R_OUTER - 18, endAngle - 6);
      var pinShadow = document.createElementNS(SVG_NS, 'circle');
      pinShadow.setAttribute('cx', pinPos.x.toFixed(2));
      pinShadow.setAttribute('cy', (pinPos.y + 1.5).toFixed(2));
      pinShadow.setAttribute('r', '5.5');
      pinShadow.setAttribute('fill', '#487BA8');
      pinShadow.setAttribute('fill-opacity', '0.45');
      g.appendChild(pinShadow);

      var pin = document.createElementNS(SVG_NS, 'circle');
      pin.setAttribute('cx', pinPos.x.toFixed(2));
      pin.setAttribute('cy', pinPos.y.toFixed(2));
      pin.setAttribute('r', '5');
      pin.setAttribute('fill', '#050C17');
      pin.setAttribute('stroke', '#325D84');
      pin.setAttribute('stroke-width', '1');
      pin.setAttribute('class', 'wedge-pin');
      g.appendChild(pin);

      var labelPos = polarToCartesian(CX, CY, 218, pillar.centerAngle);
      var indexPos = polarToCartesian(CX, CY, 162, pillar.centerAngle);
      var rot = pillar.centerAngle + 90;
      if (rot > 90 && rot < 270) rot += 180;

      var indexText = document.createElementNS(SVG_NS, 'text');
      indexText.setAttribute('x', indexPos.x.toFixed(2));
      indexText.setAttribute('y', indexPos.y.toFixed(2));
      indexText.setAttribute('text-anchor', 'middle');
      indexText.setAttribute('dominant-baseline', 'central');
      indexText.setAttribute('transform', 'rotate(' + rot + ' ' + indexPos.x.toFixed(2) + ' ' + indexPos.y.toFixed(2) + ')');
      indexText.setAttribute('fill', '#FF9F38');
      indexText.setAttribute('font-family', '"Red Hat Mono", monospace');
      indexText.setAttribute('font-size', '15');
      indexText.setAttribute('font-weight', '700');
      indexText.setAttribute('class', 'wedge-index');
      indexText.textContent = pillar.index;
      g.appendChild(indexText);

      var titleText = document.createElementNS(SVG_NS, 'text');
      titleText.setAttribute('x', labelPos.x.toFixed(2));
      titleText.setAttribute('y', labelPos.y.toFixed(2));
      titleText.setAttribute('text-anchor', 'middle');
      titleText.setAttribute('dominant-baseline', 'central');
      titleText.setAttribute('transform', 'rotate(' + rot + ' ' + labelPos.x.toFixed(2) + ' ' + labelPos.y.toFixed(2) + ')');
      titleText.setAttribute('fill', '#FFFFFF');
      titleText.setAttribute('font-family', '"Red Hat Display", sans-serif');
      titleText.setAttribute('font-size', '26');
      titleText.setAttribute('font-weight', '800');
      titleText.setAttribute('letter-spacing', '0.02em');
      titleText.setAttribute('class', 'wedge-label');
      titleText.textContent = pillar.title;
      g.appendChild(titleText);

      g.addEventListener('click', function (e) { focusPillar(pillar.id, e.clientX, e.clientY); });
      g.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          focusPillar(pillar.id);
        }
      });

      wedgesLayer.appendChild(g);
    });
  }

  var preziWorld = document.getElementById('prezi-world');
  var detailStage = document.getElementById('detail-stage');
  var detailSummary = document.getElementById('detail-summary');
  var breadcrumbCurrent = document.getElementById('breadcrumb-current');
  var btnResetHub = document.getElementById('btn-reset-hub');
  var detailIndex = document.getElementById('detail-index');
  var detailTitle = document.getElementById('detail-title');
  var detailLead = document.getElementById('detail-lead');
  var detailCards = document.getElementById('detail-cards');
  var detailBackBtn = document.getElementById('detail-back-btn');
  var centerLogoBtn = document.getElementById('center-logo-btn');
  var footerHint = document.getElementById('footer-hint');
  var bgAura = document.getElementById('bg-aura');
  var disc3dRig = document.getElementById('disc-3d-rig');

  var activePillarId = null;
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.addEventListener('pointermove', function (e) {
    if (disc3dRig && !activePillarId && !prefersReducedMotion) {
      var mx = (e.clientX / window.innerWidth - 0.5) * 2;
      var my = (e.clientY / window.innerHeight - 0.5) * 2;
      disc3dRig.style.transform = 'perspective(1100px) rotateX(' + (-my * 7.5).toFixed(2) + 'deg) rotateY(' + (mx * 7.5).toFixed(2) + 'deg)';
    }
  });

  function focusPillar(id, clickX, clickY) {
    var pillar = PILLARS.find(function (p) { return p.id === id; });
    if (!pillar) return;
    activePillarId = id;

    if (window.triggerGlobalFx) window.triggerGlobalFx(clickX, clickY, pillar.accent, true);

    var tiltZ = (-(pillar.centerAngle + 90) * 0.12).toFixed(1);
    var tiltX = (pillar.zoomY * 0.03).toFixed(1);
    var tiltY = (-pillar.zoomX * 0.03).toFixed(1);
    preziWorld.style.transform =
      'perspective(1200px) translate3d(' + pillar.zoomX + 'px, ' + pillar.zoomY + 'px, 140px) ' +
      'rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg) rotateZ(' + tiltZ + 'deg) scale(2.25)';
    preziWorld.style.opacity = '0.12';

    // Se existe página dedicada, redireciona após o zoom 3D
    if (ROUTES[id]) {
      setTimeout(function () {
        window.location.href = ROUTES[id];
      }, 650);
      return;
    }

    // Caso contrário, exibe os cards internos
    if (bgAura) bgAura.style.background = 'radial-gradient(circle at 65% 32%, ' + pillar.accent + '33, transparent 58%)';
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = pillar.index + ' · ' + pillar.title;
    setClass(btnResetHub, 'remove', 'hidden');
    setClass(btnResetHub, 'add', 'inline-flex');
    if (footerHint) footerHint.textContent = 'Volte ao disco para ir para outras etapas · Tecla Esc';

    if (detailIndex) detailIndex.textContent = pillar.index;
    if (detailTitle) detailTitle.textContent = pillar.title;
    if (detailLead) detailLead.textContent = pillar.lead;

    if (detailSummary) {
      detailSummary.classList.remove('animate-summary-in');
      void detailSummary.offsetWidth;
      detailSummary.classList.add('animate-summary-in');
    }

    if (detailCards) {
      detailCards.innerHTML = '';
      pillar.cards.forEach(function (card, idx) {
        var article = document.createElement('article');
        article.className = 'animate-card-in bg-dark-surface-container border border-dark-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm h-full transition-colors duration-state-change hover:border-dark-outline';
        article.style.animationDelay = (idx * 85) + 'ms';
        article.innerHTML =
          '<header class="flex flex-col gap-gutter-xs">' +
            '<span class="font-label text-label-sm text-dark-primary uppercase tracking-wider">' + card.subtitle + '</span>' +
            '<h2 class="font-headline text-title-lg text-dark-on-surface">' + card.title + '</h2>' +
          '</header>' +
          '<p class="font-body text-body-md text-dark-on-surface-variant text-pretty">' + card.body + '</p>';
        detailCards.appendChild(article);
      });
    }

    setClass(detailStage, 'remove', 'hidden');
  }

  function setClass(el, action, className) {
    if (!el || !el.classList || !className) return;
    if (action === 'add') el.classList.add(className);
    else if (action === 'remove') el.classList.remove(className);
    else if (action === 'toggle') el.classList.toggle(className);
  }

  function resetToHub(clickX, clickY) {
    try {
      if (activePillarId && window.triggerGlobalFx) {
        window.triggerGlobalFx(clickX, clickY, '#63DCFF', false);
      }
      activePillarId = null;
      if (preziWorld) {
        preziWorld.style.transform = 'perspective(1200px) translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1)';
        preziWorld.style.opacity = '1';
      }
      if (bgAura) {
        bgAura.style.background = 'radial-gradient(circle at 50% 22%, rgba(47, 192, 255, 0.16), transparent 52%)';
      }
      setClass(detailStage, 'add', 'hidden');
      if (breadcrumbCurrent) breadcrumbCurrent.textContent = 'Disco Central';
      setClass(btnResetHub, 'add', 'hidden');
      setClass(btnResetHub, 'remove', 'inline-flex');
      if (footerHint) footerHint.textContent = 'Clique em um setor do disco · Teclas 1–5';
    } catch (err) {
      console.warn('Aviso ao regressar ao hub:', err);
    }
  }

  document.querySelectorAll('.pillar-pill').forEach(function (pill) {
    pill.addEventListener('click', function (e) {
      if (!activePillarId) focusPillar(pill.getAttribute('data-pillar-nav'), e.clientX, e.clientY);
    });
  });

  if (btnResetHub) btnResetHub.addEventListener('click', function (e) { resetToHub(e.clientX, e.clientY); });
  if (detailBackBtn) detailBackBtn.addEventListener('click', function (e) { resetToHub(e.clientX, e.clientY); });
  if (centerLogoBtn) {
    centerLogoBtn.addEventListener('click', function (e) {
      if (window.triggerGlobalFx) window.triggerGlobalFx(e.clientX, e.clientY, '#FF8A1C', true);
      resetToHub(e.clientX, e.clientY);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' || (e.key === 'Backspace' && activePillarId)) {
      resetToHub();
    } else if (!activePillarId && e.key >= '1' && e.key <= '5') {
      focusPillar(PILLARS[Number(e.key) - 1].id);
    }
  });
})();