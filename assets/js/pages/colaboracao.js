(function () {

  var BG_PILLARS = [
    { title: 'Planejamento', index: '01', centerAngle: 198 },
    { title: 'Colaboração', index: '02', centerAngle: -18 },
    { title: 'Integração', index: '03', centerAngle: 54 },
    { title: 'Inovação', index: '04', centerAngle: 126 },
    { title: 'Resultados', index: '05', centerAngle: -90 }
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
      path.setAttribute('fill', 'url(#bg-wedge-grad)');
      path.setAttribute('stroke', '#487BA8');
      path.setAttribute('stroke-width', '2');
      layer.appendChild(path);

      var lbl = pt(218, p.centerAngle);
      var idx = pt(162, p.centerAngle);
      var rot = p.centerAngle + 90;
      if (rot > 90 && rot < 270) rot += 180;

      var idxEl = document.createElementNS(NS, 'text');
      idxEl.setAttribute('x', idx.x.toFixed(2));
      idxEl.setAttribute('y', idx.y.toFixed(2));
      idxEl.setAttribute('text-anchor', 'middle');
      idxEl.setAttribute('dominant-baseline', 'central');
      idxEl.setAttribute('transform', 'rotate(' + rot + ' ' + idx.x.toFixed(2) + ' ' + idx.y.toFixed(2) + ')');
      idxEl.setAttribute('fill', '#FF9F38');
      idxEl.setAttribute('font-family', 'monospace');
      idxEl.setAttribute('font-size', '15');
      idxEl.setAttribute('font-weight', '700');
      idxEl.setAttribute('class', 'bg-disc-wedge-index');
      idxEl.textContent = p.index;
      layer.appendChild(idxEl);

      var txtEl = document.createElementNS(NS, 'text');
      txtEl.setAttribute('x', lbl.x.toFixed(2));
      txtEl.setAttribute('y', lbl.y.toFixed(2));
      txtEl.setAttribute('text-anchor', 'middle');
      txtEl.setAttribute('dominant-baseline', 'central');
      txtEl.setAttribute('transform', 'rotate(' + rot + ' ' + lbl.x.toFixed(2) + ' ' + lbl.y.toFixed(2) + ')');
      txtEl.setAttribute('fill', '#FFFFFF');
      txtEl.setAttribute('font-family', 'sans-serif');
      txtEl.setAttribute('font-size', '26');
      txtEl.setAttribute('font-weight', '800');
      txtEl.setAttribute('class', 'bg-disc-wedge-label');
      txtEl.textContent = p.title;
      layer.appendChild(txtEl);
    });
  }




  var CYCLE_STEPS = [
    {
      num: '1',
      title: 'Ambientação profissional',
      shortLines: ['1', 'Ambientação', 'profissional'],
      tag: 'Etapa 01 · Início Gradual',
      summary: 'Acolhimento e ambientação profissional dos novos alunos no ambiente da unidade, utilizando os laboratórios e atividades curriculares já existentes.',
      detail: 'Os estudantes conhecem as rotinas técnicas, normas de segurança e a dinâmica de cooperação entre cursos desde o início da formação.'
    },
    {
      num: '2',
      title: 'Mapeamento de demandas',
      shortLines: ['2', 'Mapeamento', 'de demandas'],
      tag: 'Etapa 02 · Competências & Calendário',
      summary: 'Levantamento das competências de cada curso técnico e criação de um calendário de demandas integradas.',
      detail: 'Conecta necessidades reais de um curso às competências técnicas de outro, aproveitando o conhecimento dos instrutores sem exigir nova estrutura física.'
    },
    {
      num: '3',
      title: 'Ordem de serviço',
      shortLines: ['3', 'Ordem de', 'serviço'],
      tag: 'Etapa 03 · Formalização Técnica',
      summary: 'Definição clara de escopo, prazos, requisitos técnicos e responsabilidades entre a área demandante e a área solucionadora.',
      detail: 'Organiza o trabalho em equipe com objetivos mensuráveis e alinhamento prévio com os docentes responsáveis.'
    },
    {
      num: '4',
      title: 'Execução integrada',
      shortLines: ['4', 'Execução', 'integrada'],
      tag: 'Etapa 04 · Prática nos Laboratórios',
      summary: 'Desenvolvimento conjunto das entregas técnicas nos laboratórios existentes, unindo teoria, prática e troca entre turmas.',
      detail: 'Estudantes aplicam competências da sua área em cenários reais, desenvolvendo visão sistêmica de como diferentes frentes se complementam.'
    },
    {
      num: '5',
      title: 'Avaliação e indicadores',
      shortLines: ['5', 'Avaliação e', 'indicadores'],
      tag: 'Etapa 05 · Acompanhamento Contínuo',
      summary: 'Monitoramento contínuo das atividades por meio dos quatro indicadores: participação, satisfação, percepção profissional e permanência escolar.',
      detail: 'Permite ajustar o calendário de demandas e comprovar o impacto pedagógico e técnico do modelo de Escola Técnica Integradora.'
    }
  ];

  // Posições dos 5 blocos ao redor do círculo (viewBox 560 x 440)
  var NODE_POSITIONS = [
    { x: 215, y: 12,  w: 130, h: 74 }, // 1 - Topo (Ambientação profissional)
    { x: 405, y: 120, w: 140, h: 74 }, // 2 - Direita superior (Mapeamento de demandas)
    { x: 340, y: 318, w: 140, h: 74 }, // 3 - Direita inferior (Ordem de serviço)
    { x: 80,  y: 318, w: 140, h: 74 }, // 4 - Esquerda inferior (Execução integrada)
    { x: 15,  y: 120, w: 140, h: 74 }  // 5 - Esquerda superior (Avaliação e indicadores)
  ];

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var nodesLayer = document.getElementById('cycle-nodes-layer');
  var activeIdx = 0;

  var activeTagEl = document.getElementById('cycle-active-tag');
  var activeTitleEl = document.getElementById('cycle-active-title');
  var activeSummaryEl = document.getElementById('cycle-active-summary');
  var activeDetailEl = document.getElementById('cycle-active-detail');
  var quickButtons = document.querySelectorAll('.cycle-quick-btn');

  function selectCycleStep(index, clickX, clickY) {
    if (index < 0 || index >= CYCLE_STEPS.length) return;
    activeIdx = index;
    var step = CYCLE_STEPS[index];

    if (activeTagEl) activeTagEl.textContent = step.tag;
    if (activeTitleEl) activeTitleEl.textContent = step.num + ' · ' + step.title;
    if (activeSummaryEl) activeSummaryEl.textContent = step.summary;
    if (activeDetailEl) activeDetailEl.textContent = step.detail;

    if (nodesLayer) {
      nodesLayer.querySelectorAll('.cycle-node-group').forEach(function (grp, idx) {
        grp.classList.toggle('is-active', idx === index);
      });
    }

    quickButtons.forEach(function (btn, idx) {
      var selected = idx === index;
      btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
      btn.className = selected
        ? 'cycle-quick-btn px-3 py-1.5 rounded-full bg-dark-primary text-dark-on-primary font-label text-label-sm font-semibold transition-colors'
        : 'cycle-quick-btn px-3 py-1.5 rounded-full bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface font-label text-label-sm hover:border-dark-outline transition-colors';
    });

    if (window.triggerGlobalFx) {
      window.triggerGlobalFx(clickX, clickY, '#63DCFF', false);
    }
  }

  function renderCycleNodes() {
    if (!nodesLayer) return;
    nodesLayer.innerHTML = '';

    CYCLE_STEPS.forEach(function (step, idx) {
      var pos = NODE_POSITIONS[idx];
      var g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', 'cycle-node-group' + (idx === activeIdx ? ' is-active' : ''));
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      g.setAttribute('aria-label', 'Etapa ' + step.num + ': ' + step.title);

      var rect = document.createElementNS(SVG_NS, 'rect');
      rect.setAttribute('x', pos.x);
      rect.setAttribute('y', pos.y);
      rect.setAttribute('width', pos.w);
      rect.setAttribute('height', pos.h);
      rect.setAttribute('rx', '10');
      rect.setAttribute('fill', '#0F2239');
      rect.setAttribute('stroke', '#63DCFF');
      rect.setAttribute('stroke-width', '1.8');
      rect.setAttribute('class', 'cycle-node-box');
      g.appendChild(rect);

      var cx = pos.x + pos.w / 2;

      // Número da etapa em destaque
      var numText = document.createElementNS(SVG_NS, 'text');
      numText.setAttribute('x', cx);
      numText.setAttribute('y', pos.y + 18);
      numText.setAttribute('text-anchor', 'middle');
      numText.setAttribute('fill', '#FF9F38');
      numText.setAttribute('font-family', 'monospace');
      numText.setAttribute('font-size', '14');
      numText.setAttribute('font-weight', '700');
      numText.setAttribute('class', 'cycle-node-num');
      numText.textContent = step.num;
      g.appendChild(numText);

      // Linhas do título centralizadas dentro do bloco
      var labelLines = step.shortLines.slice(1);
      labelLines.forEach(function (line, lIdx) {
        var t = document.createElementNS(SVG_NS, 'text');
        t.setAttribute('x', cx);
        t.setAttribute('y', pos.y + 39 + lIdx * 17);
        t.setAttribute('text-anchor', 'middle');
        t.setAttribute('fill', '#EDF7FF');
        t.setAttribute('font-family', 'sans-serif');
        t.setAttribute('font-size', '12.5');
        t.setAttribute('font-weight', '600');
        t.textContent = line;
        g.appendChild(t);
      });

      g.addEventListener('click', function (e) {
        selectCycleStep(idx, e.clientX, e.clientY);
      });

      g.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectCycleStep(idx);
        }
      });

      nodesLayer.appendChild(g);
    });
  }

  quickButtons.forEach(function (btn, idx) {
    btn.addEventListener('click', function (e) {
      selectCycleStep(idx, e.clientX, e.clientY);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key >= '1' && e.key <= '5') {
      selectCycleStep(Number(e.key) - 1);
    } else if (e.key === 'Escape') {
      window.location.href = '../index.html';
    }
  });

  renderCycleNodes();
  selectCycleStep(0);
  drawBackdropDisc();
})();



 