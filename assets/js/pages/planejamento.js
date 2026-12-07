(function () {
  var STEP_TITLES = {
    1: 'Plano Piloto',
    2: 'Levantamento & Quadro de Carga',
    3: 'CAD: Layout Equipamentos'
  };

  var BG_PILLARS = [
    { title: 'Planejamento', index: '01', centerAngle: 198 },
    { title: 'Colaboração', index: '02', centerAngle: -18 },
    { title: 'Integração', index: '03', centerAngle: 54 },
    { title: 'Inovação', index: '04', centerAngle: 126 },
    { title: 'Resultados', index: '05', centerAngle: -90 }
  ];

  // Desenha o disco de fundo para manter a identidade visual da transição Prezi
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

  drawBackdropDisc();

  var EQUIPMENT_LEGEND = [
    { id: 1, qty: 2, desc: 'AMASSADEIRA ESPIRAL DE 25 KG', zone: 'Preparo de Massa' },
    { id: 2, qty: 3, desc: 'BANCADA DE AÇO INOX 1900MM X 900MM', zone: 'Higienização & Apoio' },
    { id: 3, qty: 1, desc: 'CÂMARA DE FERMENTAÇÃO', zone: 'Fermentação' },
    { id: 4, qty: 2, desc: 'DIVISORA MANUAL PARA 30 DIVISÕES IGUAIS', zone: 'Modelagem' },
    { id: 5, qty: 1, desc: 'FATIADORA DE PÃES', zone: 'Acabamento' },
    { id: 6, qty: 1, desc: 'FOGÃO INDUSTRIAL 06 BOCAS', zone: 'Cocção' },
    { id: 7, qty: 1, desc: 'FORNO ELÉTRICO DE LASTRO COM 03 MÓDULOS', zone: 'Cocção' },
    { id: 8, qty: 1, desc: 'FORNO TURBO ELÉTRICO COM CAPACIDADE PARA 08 ASSADEIRAS DE 58 X 70 CM', zone: 'Cocção' },
    { id: 9, qty: 1, desc: 'FREEZER VERTICAL 262 L', zone: 'Refrigeração' },
    { id: 10, qty: 2, desc: 'MODELADORA DE PÃES PARA MASSA DE ATE 1KG', zone: 'Modelagem' },
    { id: 11, qty: 2, desc: 'PRATELEIRA EM AÇO INOX (ESTANTE PERFURADA EM AÇO INOX)', zone: 'Armazenamento' },
    { id: 12, qty: 1, desc: 'RESFRIADOR DE ÁGUA COM CAPACIDADE 100L', zone: 'Legenda / Apoio' },
    { id: 13, qty: 1, desc: 'REFRIGERADOR INDUSTRIAL VERTICAL 04 PORTAS INOX', zone: 'Refrigeração' },
    { id: 14, qty: 1, desc: 'ULTRACONGELADOR', zone: 'Refrigeração' },
    { id: 15, qty: 1, desc: 'Bancada com microondas, seladora a Vácuo e Desidratadora', zone: 'Embalagem & Processo' }
  ];

  var PLAN_BLOCKS = [
    { id: 2, x: 74, y: 245, w: 38, h: 155, label: '2', subRects: [
      { rx: 8, ry: 12, rw: 22, rh: 24 },
      { rx: 11, ry: 56, rw: 16, rh: 28 },
      { rx: 11, ry: 102, rw: 16, rh: 32 }
    ]},
    { id: 1, x: 185, y: 175, w: 24, h: 28, label: '1' },
    { id: 1, x: 185, y: 207, w: 24, h: 28, label: '1' },
    { id: 11, x: 185, y: 248, w: 28, h: 80, label: '11' },
    { id: 11, x: 256, y: 162, w: 28, h: 80, label: '11' },
    { id: 11, x: 256, y: 248, w: 28, h: 80, label: '11' },
    { id: 4, x: 186, y: 344, w: 19, h: 42, label: '4' },
    { id: 4, x: 207, y: 344, w: 19, h: 42, label: '4' },
    { id: 11, x: 182, y: 448, w: 72, h: 30, label: '11' },
    { id: 6, x: 74, y: 500, w: 70, h: 52, label: '6' },
    { id: 3, x: 178, y: 508, w: 54, h: 66, label: '3' },
    { id: 10, x: 254, y: 465, w: 18, h: 40, label: '10' },
    { id: 10, x: 274, y: 465, w: 18, h: 40, label: '10' },
    { id: 8, x: 306, y: 508, w: 54, h: 66, label: '8' },
    { id: 7, x: 378, y: 460, w: 80, h: 116, label: '7' },
    { id: 15, x: 300, y: 52, w: 74, h: 38, label: '15' },
    { id: 5, x: 438, y: 68, w: 18, h: 38, label: '5' },
    { id: 9,  x: 436, y: 142, w: 18, h: 42, label: '9' },
    { id: 13, x: 436, y: 186, w: 18, h: 42, label: '13' },
    { id: 14, x: 436, y: 230, w: 18, h: 42, label: '14' }
  ];

  var stepTabs = document.querySelectorAll('.step-tab');
  var stepPanels = document.querySelectorAll('.step-panel');
  var stepHeading = document.getElementById('step-heading');
  var cadReady = false;
  var stage = null, gridLayer = null, equipmentLayer = null, labelsLayer = null;
  var equipGroupsById = {}, selectedEquipId = null, hoveredEquipId = null;
  var LOGICAL_W = 540, LOGICAL_H = 620;

  var CAD_COLORS = {
    navy: '#63DCFF', primary: '#63DCFF', gold: '#FF8A1C',
    slateLine: '#325D84', gridLine: '#0F2239', wallFill: '#173556',
    wallStroke: '#A9BFD4', equipFill: '#0C1D34', equipHover: '#1E426B',
    equipActive: '#FF8A1C', equipStroke: '#63DCFF', textDark: '#EDF7FF'
  };

  function goToStep(stepNumber) {
    var num = Number(stepNumber);
    if (!STEP_TITLES[num]) return;
    if (stepHeading) stepHeading.textContent = STEP_TITLES[num];

    stepTabs.forEach(function (tab) {
      var isSelected = Number(tab.getAttribute('data-step')) === num;
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      tab.className = isSelected
        ? 'step-tab px-gutter-md py-gutter-sm rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg transition-colors duration-state-change'
        : 'step-tab px-gutter-md py-gutter-sm rounded-full bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface font-label text-label-lg transition-colors duration-state-change hover:border-dark-outline';
    });

    stepPanels.forEach(function (panel) {
      if (panel.id === 'step-' + num) {
        panel.classList.remove('hidden', 'animate-stage-in');
        void panel.offsetWidth;
        panel.classList.add('animate-stage-in');
      } else {
        panel.classList.add('hidden');
      }
    });

    if (window.triggerGlobalFx) window.triggerGlobalFx(null, null, '#F59E0B', false);

    if (num === 3) {
      if (!cadReady) initKonvaCad();
      else fitStageToContainer();
    }
  }

  stepTabs.forEach(function (tab) {
    tab.addEventListener('click', function () { goToStep(tab.getAttribute('data-step')); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === '1' || e.key === '2' || e.key === '3') goToStep(Number(e.key));
    else if (e.key === 'Escape') window.location.href = '../index.html';
  });

  function updateZoomReadout() {
    if (!stage) return;
    var el = document.getElementById('zoom-readout');
    if (!el) return;
    var baseScale = Math.min((stage.width() - 40) / LOGICAL_W, (stage.height() - 40) / LOGICAL_H);
    el.textContent = Math.round((stage.scaleX() / baseScale) * 100) + '%';
  }

  function fitStageToContainer() {
    var containerEl = document.getElementById('cad-stage-wrap');
    if (!containerEl || !stage) return;
    var w = containerEl.clientWidth || 640;
    var h = containerEl.clientHeight || 520;
    stage.width(w); stage.height(h);
    var scale = Math.min((w - 40) / LOGICAL_W, (h - 40) / LOGICAL_H);
    stage.scale({ x: scale, y: scale });
    stage.position({ x: (w - LOGICAL_W * scale) / 2, y: (h - LOGICAL_H * scale) / 2 });
    updateZoomReadout();
  }

  function zoomBy(factor) {
    if (!stage) return;
    var oldScale = stage.scaleX();
    var center = { x: stage.width() / 2, y: stage.height() / 2 };
    var pt = { x: (center.x - stage.x()) / oldScale, y: (center.y - stage.y()) / oldScale };
    var newScale = Math.max(0.4, Math.min(4.0, oldScale * factor));
    stage.scale({ x: newScale, y: newScale });
    stage.position({ x: center.x - pt.x * newScale, y: center.y - pt.y * newScale });
    updateZoomReadout();
  }

  function showInspector(id) {
    var item = EQUIPMENT_LEGEND.find(function (e) { return e.id === id; });
    var badge = document.getElementById('inspector-badge');
    if (!item || !badge) return;
    document.getElementById('insp-num').textContent = String(item.id).padStart(2, '0');
    document.getElementById('insp-title').textContent = item.desc;
    document.getElementById('insp-meta').textContent = 'Quantidade em legenda: ' + item.qty;
    document.getElementById('insp-zone').textContent = item.zone;
    badge.classList.remove('hidden'); badge.classList.add('flex');
  }

  function hideInspector() {
    var badge = document.getElementById('inspector-badge');
    if (badge) { badge.classList.add('hidden'); badge.classList.remove('flex'); }
  }

  function refreshHighlights() {
    var activeId = hoveredEquipId !== null ? hoveredEquipId : selectedEquipId;
    Object.keys(equipGroupsById).forEach(function (idStr) {
      var id = Number(idStr);
      var isSelected = id === selectedEquipId;
      var isHovered = id === hoveredEquipId;
      equipGroupsById[id].forEach(function (entry) {
        if (isSelected) {
          entry.rect.fill(CAD_COLORS.equipActive); entry.rect.stroke('#FFFFFF'); entry.rect.strokeWidth(2.2); entry.labelText.fill('#07111F');
        } else if (isHovered) {
          entry.rect.fill(CAD_COLORS.equipHover); entry.rect.stroke(CAD_COLORS.primary); entry.rect.strokeWidth(1.8); entry.labelText.fill('#FFFFFF');
        } else {
          entry.rect.fill(CAD_COLORS.equipFill); entry.rect.stroke(CAD_COLORS.equipStroke); entry.rect.strokeWidth(1.3); entry.labelText.fill(CAD_COLORS.textDark);
        }
      });
    });

    document.querySelectorAll('#legend-tbody tr').forEach(function (tr) {
      var rowId = Number(tr.dataset.equipId);
      tr.classList.remove('bg-dark-secondary', 'text-dark-on-secondary', 'bg-dark-primary-container', 'font-semibold');
      if (rowId === selectedEquipId) tr.classList.add('bg-dark-secondary', 'text-dark-on-secondary', 'font-semibold');
      else if (rowId === activeId) tr.classList.add('bg-dark-primary-container', 'font-semibold');
    });

    var clearBtn = document.getElementById('btn-clear-selection');
    if (clearBtn) clearBtn.classList.toggle('hidden', selectedEquipId === null);
    if (equipmentLayer) equipmentLayer.batchDraw();
    if (labelsLayer) labelsLayer.batchDraw();
  }

  function buildLegendTable() {
    var tbody = document.getElementById('legend-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    EQUIPMENT_LEGEND.forEach(function (item) {
      var tr = document.createElement('tr');
      tr.dataset.equipId = item.id;
      tr.className = 'border-b border-dark-outline-variant cursor-pointer transition-colors hover:bg-dark-surface-container';
      tr.innerHTML =
        '<td class="px-2 py-1 border-r border-dark-outline-variant text-center font-mono tabular-nums">' + item.id + '</td>' +
        '<td class="px-2 py-1 border-r border-dark-outline-variant text-center font-mono tabular-nums">' + item.qty + '</td>' +
        '<td class="px-2.5 py-1 leading-snug">' + item.desc + '</td>';

      tr.addEventListener('mouseenter', function () { hoveredEquipId = item.id; refreshHighlights(); showInspector(item.id); });
      tr.addEventListener('mouseleave', function () { hoveredEquipId = null; refreshHighlights(); if (selectedEquipId !== null) showInspector(selectedEquipId); else hideInspector(); });
      tr.addEventListener('click', function () { selectedEquipId = selectedEquipId === item.id ? null : item.id; refreshHighlights(); if (selectedEquipId !== null) showInspector(selectedEquipId); else hideInspector(); });
      tbody.appendChild(tr);
    });
  }

  function initKonvaCad() {
    var containerEl = document.getElementById('cad-stage-wrap');
    if (!containerEl || typeof Konva === 'undefined') return;
    cadReady = true;

    stage = new Konva.Stage({ container: 'cad-stage-wrap', width: containerEl.clientWidth || 640, height: containerEl.clientHeight || 520, draggable: true });
    gridLayer = new Konva.Layer();
    var wallsLayer = new Konva.Layer();
    equipmentLayer = new Konva.Layer();
    labelsLayer = new Konva.Layer();
    stage.add(gridLayer, wallsLayer, equipmentLayer, labelsLayer);

    for (var x = 0; x <= LOGICAL_W; x += 20) {
      gridLayer.add(new Konva.Line({ points: [x, 0, x, LOGICAL_H], stroke: x % 100 === 0 ? CAD_COLORS.slateLine : CAD_COLORS.gridLine, strokeWidth: x % 100 === 0 ? 0.8 : 0.4, listening: false }));
    }
    for (var y = 0; y <= LOGICAL_H; y += 20) {
      gridLayer.add(new Konva.Line({ points: [0, y, LOGICAL_W, y], stroke: y % 100 === 0 ? CAD_COLORS.slateLine : CAD_COLORS.gridLine, strokeWidth: y % 100 === 0 ? 0.8 : 0.4, listening: false }));
    }

    wallsLayer.add(new Konva.Rect({ x: 50, y: 36, width: 430, height: 564, stroke: CAD_COLORS.wallStroke, strokeWidth: 1.5, fill: '#050C17', listening: false }));
    wallsLayer.add(new Konva.Rect({ x: 62, y: 48, width: 406, height: 540, stroke: CAD_COLORS.wallStroke, strokeWidth: 1.2, fill: '#07111F', listening: false }));
    wallsLayer.add(new Konva.Rect({ x: 218, y: 34, width: 42, height: 16, fill: '#07111F', stroke: CAD_COLORS.wallStroke, strokeWidth: 0.8, listening: false }));
    wallsLayer.add(new Konva.Rect({ x: 204, y: 48, width: 8, height: 118, fill: CAD_COLORS.wallFill, stroke: CAD_COLORS.wallStroke, strokeWidth: 1.2, listening: false }));
    wallsLayer.add(new Konva.Rect({ x: 108, y: 158, width: 104, height: 8, fill: CAD_COLORS.wallFill, stroke: CAD_COLORS.wallStroke, strokeWidth: 1.2, listening: false }));
    wallsLayer.add(new Konva.Line({ points: [66, 158, 66, 118], stroke: CAD_COLORS.navy, strokeWidth: 2, listening: false }));
    wallsLayer.add(new Konva.Arc({ x: 66, y: 158, innerRadius: 40, outerRadius: 40, angle: 90, rotation: -90, stroke: CAD_COLORS.navy, strokeWidth: 1, dash: [4, 3], listening: false }));

    [292, 434].forEach(function (wy) {
      wallsLayer.add(new Konva.Rect({ x: 468, y: wy, width: 12, height: 96, fill: '#0C1D34', stroke: CAD_COLORS.wallStroke, strokeWidth: 1.1, listening: false }));
      wallsLayer.add(new Konva.Line({ points: [474, wy, 474, wy + 96], stroke: CAD_COLORS.navy, strokeWidth: 1.4, listening: false }));
    });

    PLAN_BLOCKS.forEach(function (item) {
      var group = new Konva.Group({ x: item.x, y: item.y });
      var rect = new Konva.Rect({ width: item.w, height: item.h, fill: CAD_COLORS.equipFill, stroke: CAD_COLORS.equipStroke, strokeWidth: 1.3, cornerRadius: 1 });
      group.add(rect);

      if (item.subRects) {
        item.subRects.forEach(function (sr) {
          group.add(new Konva.Rect({ x: sr.rx, y: sr.ry, width: sr.rw, height: sr.rh, stroke: CAD_COLORS.equipStroke, strokeWidth: 1, fill: '#173556', listening: false }));
        });
      }

      var labelText = new Konva.Text({ x: item.x, y: item.y, width: item.w, height: item.h, text: item.label, fontSize: item.w < 24 ? 10 : 12, fontFamily: 'monospace', fontStyle: 'bold', fill: CAD_COLORS.textDark, align: 'center', verticalAlign: 'middle', listening: false });
      labelsLayer.add(labelText);

      group.on('mouseenter', function () { containerEl.style.cursor = 'pointer'; hoveredEquipId = item.id; refreshHighlights(); showInspector(item.id); });
      group.on('mouseleave', function () { containerEl.style.cursor = 'grab'; hoveredEquipId = null; refreshHighlights(); if (selectedEquipId !== null) showInspector(selectedEquipId); else hideInspector(); });
      group.on('click tap', function (e) { e.cancelBubble = true; selectedEquipId = selectedEquipId === item.id ? null : item.id; refreshHighlights(); if (selectedEquipId !== null) showInspector(selectedEquipId); else hideInspector(); });

      if (!equipGroupsById[item.id]) equipGroupsById[item.id] = [];
      equipGroupsById[item.id].push({ group: group, rect: rect, labelText: labelText });
      equipmentLayer.add(group);
    });

    stage.on('wheel', function (e) {
      e.evt.preventDefault();
      var oldScale = stage.scaleX();
      var pointer = stage.getPointerPosition();
      var pt = { x: (pointer.x - stage.x()) / oldScale, y: (pointer.y - stage.y()) / oldScale };
      var factor = e.evt.deltaY > 0 ? 1 / 1.12 : 1.12;
      var newScale = Math.max(0.4, Math.min(4.0, oldScale * factor));
      stage.scale({ x: newScale, y: newScale });
      stage.position({ x: pointer.x - pt.x * newScale, y: pointer.y - pt.y * newScale });
      updateZoomReadout();
    });

    stage.on('click tap', function () { if (selectedEquipId !== null) { selectedEquipId = null; refreshHighlights(); hideInspector(); } });

    buildLegendTable();
    fitStageToContainer();
    window.addEventListener('resize', fitStageToContainer);

    var btnIn = document.getElementById('btn-zoom-in');
    var btnOut = document.getElementById('btn-zoom-out');
    var btnReset = document.getElementById('btn-zoom-reset');
    var btnClear = document.getElementById('btn-clear-selection');
    var btnGrid = document.getElementById('toggle-grid');
    var btnLabels = document.getElementById('toggle-labels');

    if (btnIn) btnIn.addEventListener('click', function () { zoomBy(1.2); });
    if (btnOut) btnOut.addEventListener('click', function () { zoomBy(1 / 1.2); });
    if (btnReset) btnReset.addEventListener('click', fitStageToContainer);
    if (btnClear) btnClear.addEventListener('click', function () { selectedEquipId = null; refreshHighlights(); hideInspector(); });
    if (btnGrid) btnGrid.addEventListener('click', function (e) { var v = !gridLayer.visible(); gridLayer.visible(v); gridLayer.batchDraw(); e.currentTarget.classList.toggle('opacity-50', !v); });
    if (btnLabels) btnLabels.addEventListener('click', function (e) { var v = !labelsLayer.visible(); labelsLayer.visible(v); labelsLayer.batchDraw(); e.currentTarget.classList.toggle('opacity-50', !v); });
  }
})();