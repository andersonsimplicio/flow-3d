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

 var DIAGRAM_STEPS = [
    {
      num: '1',
      label: 'Ambientação\nprofissional',
      title: '1 · Ambientação profissional',
      tag: 'Etapa 01 de 05',
      desc: 'Implementação gradual aproveitando os laboratórios, o conhecimento dos instrutores e as atividades curriculares já existentes.',
      nx: '50%',
      ny: '13%'
    },
    {
      num: '2',
      label: 'Mapeamento\nde demandas',
      title: '2 · Mapeamento de demandas',
      tag: 'Etapa 02 de 05',
      desc: 'Identificação conjunta das necessidades operacionais e técnicas entre os cursos envolvidos antes do dimensionamento.',
      nx: '80%',
      ny: '36%'
    },
    {
      num: '3',
      label: 'Ordem de\nserviço',
      title: '3 · Ordem de serviço',
      tag: 'Etapa 03 de 05',
      desc: 'Formalização do escopo, requisitos técnicos, normas de segurança e entregas esperadas entre as equipes.',
      nx: '69%',
      ny: '82%'
    },
    {
      num: '4',
      label: 'Execução\nintegrada',
      title: '4 · Execução integrada',
      tag: 'Etapa 04 de 05',
      desc: 'Desenvolvimento colaborativo de levantamentos, quadros de cargas, plantas CAD e soluções técnicas em conjunto.',
      nx: '31%',
      ny: '82%'
    },
    {
      num: '5',
      label: 'Avaliação e\nindicadores',
      title: '5 · Avaliação e indicadores',
      tag: 'Etapa 05 de 05',
      desc: 'Acompanhamento de participação, satisfação, percepção profissional e permanência escolar ao longo do ciclo.',
      nx: '20%',
      ny: '36%'
    }
  ];

  var nodesLayer = document.getElementById('colab-nodes-layer');
  var detailTitle = document.getElementById('colab-detail-title');
  var detailDesc = document.getElementById('colab-detail-desc');
  var detailTag = document.getElementById('colab-detail-tag');
  var centerBtn = document.getElementById('colab-center-btn');

  function selectNode(idx) {
    var item = DIAGRAM_STEPS[idx] || DIAGRAM_STEPS[0];
    document.querySelectorAll('.colab-orbit-node').forEach(function (btn, bIdx) {
      var active = bIdx === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (detailTitle) detailTitle.textContent = item.title;
    if (detailDesc) detailDesc.textContent = item.desc;
    if (detailTag) detailTag.textContent = item.tag;
  }

  function renderDiagramNodes() {
    if (!nodesLayer) return;
    nodesLayer.innerHTML = '';

    DIAGRAM_STEPS.forEach(function (step, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'colab-orbit-node' + (idx === 0 ? ' is-active' : '');
      btn.style.setProperty('--nx', step.nx);
      btn.style.setProperty('--ny', step.ny);
      btn.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');

      var lines = step.label.split('\n').map(function (line) {
        return '<span class="node-title">' + line + '</span>';
      }).join('');

      btn.innerHTML = '<span class="node-num">' + step.num + '</span>' + lines;
      btn.addEventListener('click', function () {
        selectNode(idx);
      });

      nodesLayer.appendChild(btn);
    });
  }

  if (centerBtn) {
    centerBtn.addEventListener('click', function () {
      if (detailTitle) detailTitle.textContent = 'ESCOLA TÉCNICA INTEGRADORA';
      if (detailDesc) detailDesc.textContent = 'Implementação gradual aproveitando os laboratórios, o conhecimento dos instrutores e as atividades curriculares já existentes.';
      if (detailTag) detailTag.textContent = 'Visão Central';
      document.querySelectorAll('.colab-orbit-node').forEach(function (btn) {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-pressed', 'false');
      });
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      window.location.href = '../index.html';
    }
  });

  renderDiagramNodes();
  selectNode(0);
})();