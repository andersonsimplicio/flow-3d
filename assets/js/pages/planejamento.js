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

  var EQUIPAMENTOS_DATA = [
    { num: 1, qtd: 2, nome: 'Amassadeira Espiral de 25 kg', area: 'Preparo de Massas', boxes: [{ x: 525, y: 158, w: 40, h: 28 }, { x: 572, y: 158, w: 40, h: 28 }] },
    { num: 2, qtd: 1, nome: 'Bancada de Aço Inox 1900mm x 900mm (Apoio)', area: 'Preparo Superior', boxes: [{ x: 300, y: 36, w: 215, h: 52 }] },
    { num: 3, qtd: 1, nome: 'Câmara de Fermentação', area: 'Panificação', boxes: [{ x: 44, y: 156, w: 102, h: 72 }] },
    { num: 4, qtd: 2, nome: 'Divisora Manual para 30 Divisões Iguais', area: 'Modelagem Central', boxes: [{ x: 314, y: 162, w: 62, h: 28 }, { x: 314, y: 192, w: 62, h: 28 }] },
    { num: 5, qtd: 1, nome: 'Fatiadora de Pães', area: 'Acabamento / Expedição', boxes: [{ x: 725, y: 408, w: 58, h: 32 }] },
    { num: 6, qtd: 1, nome: 'Fogão Industrial 06 Bocas', area: 'Cocção', boxes: [{ x: 78, y: 36, w: 82, h: 86 }] },
    { num: 7, qtd: 1, nome: 'Forno Elétrico de Lastro com 03 Módulos', area: 'Cocção Pesada', boxes: [{ x: 44, y: 348, w: 174, h: 92 }] },
    { num: 8, qtd: 1, nome: 'Forno Turbo Elétrico (08 Assadeiras 58x70cm)', area: 'Cocção Pesada', boxes: [{ x: 44, y: 266, w: 102, h: 66 }] },
    { num: 9, qtd: 1, nome: 'Freezer Vertical 262 L', area: 'Cadeia de Frio', boxes: [{ x: 616, y: 408, w: 58, h: 32 }] },
    { num: 10, qtd: 2, nome: 'Modeladora de Pães para Massa até 1 kg', area: 'Modelagem', boxes: [{ x: 150, y: 234, w: 30, h: 42 }, { x: 182, y: 234, w: 30, h: 42 }] },
    { num: 11, qtd: 4, nome: 'Prateleira / Bancada em Aço Inox (B1 a B4)', area: 'Apoio e Bancadas', boxes: [{ x: 192, y: 156, w: 46, h: 78 }, { x: 396, y: 156, w: 118, h: 38 }, { x: 398, y: 232, w: 118, h: 38 }, { x: 518, y: 232, w: 118, h: 38 }] },
    { num: 12, qtd: 1, nome: 'Resfriador de Água com Capacidade 100 L', area: 'Apoio Superior', boxes: [{ x: 245, y: 38, w: 38, h: 32 }] },
    { num: 13, qtd: 1, nome: 'Refrigerador Industrial Vertical 04 Portas Inox', area: 'Cadeia de Frio', boxes: [{ x: 556, y: 408, w: 58, h: 32 }] },
    { num: 14, qtd: 1, nome: 'Ultracongelador', area: 'Cadeia de Frio', boxes: [{ x: 496, y: 408, w: 58, h: 32 }] },
    { num: 15, qtd: 1, nome: 'Bancada com Micro-ondas, Seladora a Vácuo e Desidratadora', area: 'Processamento', boxes: [{ x: 744, y: 266, w: 66, h: 98 }] }
  ];

  var QUADRO_CARGAS_DATA = [
    { item: '01', desc: 'Forno de Panificação 1', cat: 'FORNOS', qtd: 1, tensao: '220V', fases: '3F', potTotal: '16,40', potCorr: '16,40', corr: '43,09 A', disj: '50A Tripolar' },
    { item: '02', desc: 'Forno de Panificação 2', cat: 'FORNOS', qtd: 1, tensao: '220V', fases: '3F', potTotal: '16,40', potCorr: '16,40', corr: '43,09 A', disj: '50A Tripolar' },
    { item: '03', desc: 'Forno de Panificação 3', cat: 'FORNOS', qtd: 1, tensao: '220V', fases: '3F', potTotal: '16,40', potCorr: '16,40', corr: '43,09 A', disj: '50A Tripolar' },
    { item: '04', desc: 'Forno de Panificação 4', cat: 'FORNOS', qtd: 1, tensao: '220V', fases: '3F', potTotal: '15,00', potCorr: '15,00', corr: '39,41 A', disj: '40A Tripolar' },
    { item: '05', desc: 'Batedeira Industrial 1', cat: 'MOTORES', qtd: 1, tensao: '220V', fases: '2F', potTotal: '2,40', potCorr: '1,90', corr: '10,91 A', disj: '16A Bipolar' },
    { item: '06', desc: 'Batedeira Industrial 2', cat: 'MOTORES', qtd: 1, tensao: '220V', fases: '2F', potTotal: '2,40', potCorr: '1,80', corr: '10,91 A', disj: '16A Bipolar' },
    { item: '07', desc: 'Ultracongelador', cat: 'MOTORES', qtd: 1, tensao: '220V', fases: '2F', potTotal: '1,70', potCorr: '1,70', corr: '7,73 A', disj: '10A Bipolar' },
    { item: '08', desc: 'Freezer Vertical', cat: 'MOTORES', qtd: 1, tensao: '220V', fases: '2F', potTotal: '0,42', potCorr: '0,42', corr: '1,90 A', disj: '10A Bipolar' },
    { item: '09', desc: 'Câmara de Fermentação', cat: 'MOTORES', qtd: 1, tensao: '220V', fases: '2F', potTotal: '1,10', potCorr: '1,10', corr: '5,00 A', disj: '10A Bipolar' },
    { item: '10', desc: 'Desidratadora', cat: 'MOTORES', qtd: 1, tensao: '127V', fases: '1F', potTotal: '0,70', potCorr: '0,49', corr: '5,51 A', disj: '10A Monopolar' },
    { item: '11', desc: 'Seladora a Vácuo', cat: 'MOTORES', qtd: 2, tensao: '220V', fases: '2F', potTotal: '0,50', potCorr: '0,10', corr: '2,27 A', disj: '10A Bipolar' },
    { item: '12', desc: 'Despolpadeira', cat: 'MOTORES', qtd: 1, tensao: '220V', fases: '2F', potTotal: '1,70', potCorr: '0,34', corr: '7,73 A', disj: '10A Bipolar' },
    { item: '13', desc: 'Cilindro para Massa', cat: 'MOTORES', qtd: 2, tensao: '220V', fases: '2F', potTotal: '1,50', potCorr: '0,30', corr: '6,82 A', disj: '10A Bipolar' },
    { item: '14', desc: 'Ar-Condicionado (2 unid.)', cat: 'CLIMA_TUG', qtd: 2, tensao: '220V', fases: '2F', potTotal: '17,60', potCorr: '12,67', corr: '80,00 A', disj: '40A Bipolar (Geral 80A)' },
    { item: '15', desc: 'Coifa Exaustora', cat: 'CLIMA_TUG', qtd: 2, tensao: '220V', fases: '2F', potTotal: '0,40', potCorr: '0,40', corr: '1,82 A', disj: '10A Bipolar' },
    { item: '16', desc: 'Iluminação 1', cat: 'CLIMA_TUG', qtd: 1, tensao: '127V', fases: '1F', potTotal: '1,00', potCorr: '1,00', corr: '7,87 A', disj: '10A Monopolar' },
    { item: '17', desc: 'Iluminação 2', cat: 'CLIMA_TUG', qtd: 1, tensao: '127V', fases: '1F', potTotal: '1,00', potCorr: '0,30', corr: '7,87 A', disj: '10A Monopolar' },
    { item: '18', desc: 'Tomadas de Uso Geral 1 (TUG 1)', cat: 'CLIMA_TUG', qtd: 9, tensao: '127V', fases: '1F', potTotal: '0,90', potCorr: '0,45', corr: '7,09 A', disj: '10A Monopolar' },
    { item: '19', desc: 'Tomadas de Uso Geral 2 (TUG 2)', cat: 'CLIMA_TUG', qtd: 9, tensao: '127V', fases: '1F', potTotal: '0,90', potCorr: '0,45', corr: '7,09 A', disj: '10A Monopolar' }
  ];

  var eletricoStage = null;
  var circuitosStage = null;

  var eletricoZoom = 1;
  var circuitosZoom = 1;

  var PRANCHA_ELETRICO_SRC = '../assets/img/planejamento/layout-eletrico-laboratorio-alimentos.png';
  var PRANCHA_CIRCUITOS_SRC = '../assets/img/planejamento/distribuicao-divisao-circuitos.png';

  function applyImageZoom(imgId, labelId, nextVal, setter) {
    var clamped = Math.max(0.75, Math.min(2.25, Number(nextVal.toFixed(2))));
    setter(clamped);

    var img = document.getElementById(imgId);
    var lbl = document.getElementById(labelId);

    if (img) {
      if (clamped === 1) {
        img.style.transform = '';
        img.classList.add('w-full', 'h-full');
      } else {
        img.classList.remove('w-full', 'h-full');
        img.style.transform = 'scale(' + clamped + ')';
      }
    }
    if (lbl) {
      lbl.textContent = Math.round(clamped * 100) + '%';
    }
  }

  function openPranchaModal(src, titleText) {
    var modal = document.getElementById('layout-modal');
    var modalImg = modal ? modal.querySelector('img') : null;
    var modalTitle = modal ? modal.querySelector('h2') : null;

    if (modalImg) modalImg.src = src;
    if (modalTitle && titleText) modalTitle.textContent = titleText;
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
  }

  function closePranchaModal() {
    var modal = document.getElementById('layout-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  }

  function bindPranchaControls() {
    var btnOut = document.getElementById('prancha-zoom-out');
    var btnIn = document.getElementById('prancha-zoom-in');
    var btnReset = document.getElementById('prancha-zoom-reset');
    var btnOpen = document.getElementById('prancha-open-modal');
    var imgEletrico = document.getElementById('prancha-eletrica-img');

    if (btnOut && !btnOut.dataset.bound) {
      btnOut.dataset.bound = '1';
      btnOut.addEventListener('click', function () {
        applyImageZoom('prancha-eletrica-img', 'prancha-zoom-label', eletricoZoom - 0.25, function (v) { eletricoZoom = v; });
      });
    }
    if (btnIn && !btnIn.dataset.bound) {
      btnIn.dataset.bound = '1';
      btnIn.addEventListener('click', function () {
        applyImageZoom('prancha-eletrica-img', 'prancha-zoom-label', eletricoZoom + 0.25, function (v) { eletricoZoom = v; });
      });
    }
    if (btnReset && !btnReset.dataset.bound) {
      btnReset.dataset.bound = '1';
      btnReset.addEventListener('click', function () {
        applyImageZoom('prancha-eletrica-img', 'prancha-zoom-label', 1, function (v) { eletricoZoom = v; });
      });
    }
    if (btnOpen && !btnOpen.dataset.bound) {
      btnOpen.dataset.bound = '1';
      btnOpen.addEventListener('click', function () {
        openPranchaModal(PRANCHA_ELETRICO_SRC, 'Layout Elétrico — Laboratório de Alimentos (A3)');
      });
    }
    if (imgEletrico && !imgEletrico.dataset.bound) {
      imgEletrico.dataset.bound = '1';
      imgEletrico.addEventListener('click', function () {
        openPranchaModal(PRANCHA_ELETRICO_SRC, 'Layout Elétrico — Laboratório de Alimentos (A3)');
      });
    }

    var cktOut = document.getElementById('ckt-prancha-zoom-out');
    var cktIn = document.getElementById('ckt-prancha-zoom-in');
    var cktReset = document.getElementById('ckt-prancha-zoom-reset');
    var cktOpen = document.getElementById('ckt-prancha-open-modal');
    var imgCircuitos = document.getElementById('prancha-circuitos-img');

    if (cktOut && !cktOut.dataset.bound) {
      cktOut.dataset.bound = '1';
      cktOut.addEventListener('click', function () {
        applyImageZoom('prancha-circuitos-img', 'ckt-prancha-zoom-label', circuitosZoom - 0.25, function (v) { circuitosZoom = v; });
      });
    }
    if (cktIn && !cktIn.dataset.bound) {
      cktIn.dataset.bound = '1';
      cktIn.addEventListener('click', function () {
        applyImageZoom('prancha-circuitos-img', 'ckt-prancha-zoom-label', circuitosZoom + 0.25, function (v) { circuitosZoom = v; });
      });
    }
    if (cktReset && !cktReset.dataset.bound) {
      cktReset.dataset.bound = '1';
      cktReset.addEventListener('click', function () {
        applyImageZoom('prancha-circuitos-img', 'ckt-prancha-zoom-label', 1, function (v) { circuitosZoom = v; });
      });
    }
    if (cktOpen && !cktOpen.dataset.bound) {
      cktOpen.dataset.bound = '1';
      cktOpen.addEventListener('click', function () {
        openPranchaModal(PRANCHA_CIRCUITOS_SRC, 'Quadro de Distribuição e Divisão de Circuitos (A3)');
      });
    }
    if (imgCircuitos && !imgCircuitos.dataset.bound) {
      imgCircuitos.dataset.bound = '1';
      imgCircuitos.addEventListener('click', function () {
        openPranchaModal(PRANCHA_CIRCUITOS_SRC, 'Quadro de Distribuição e Divisão de Circuitos (A3)');
      });
    }

    var btnClose = document.getElementById('layout-close-modal');
    var modalEl = document.getElementById('layout-modal');
    if (btnClose && !btnClose.dataset.bound) {
      btnClose.dataset.bound = '1';
      btnClose.addEventListener('click', closePranchaModal);
    }
    if (modalEl && !modalEl.dataset.bound) {
      modalEl.dataset.bound = '1';
      modalEl.addEventListener('click', function (e) {
        if (e.target === modalEl) closePranchaModal();
      });
    }
  }

  function buildEletricoKonva() {
    if (eletricoStage) {
      eletricoStage.destroy();
      eletricoStage = null;
    }
    bindPranchaControls();
    applyImageZoom('prancha-eletrica-img', 'prancha-zoom-label', eletricoZoom, function (v) { eletricoZoom = v; });
  }

  function buildCircuitosKonva() {
    if (circuitosStage) {
      circuitosStage.destroy();
      circuitosStage = null;
    }
    bindPranchaControls();
    applyImageZoom('prancha-circuitos-img', 'ckt-prancha-zoom-label', circuitosZoom, function (v) { circuitosZoom = v; });
  }

  var equipStage = null, equipShapesByNum = {}, selectedEquipNum = null;

  function renderEquipLegend() {
    var listEl = document.getElementById('equip-legend-list');
    if (!listEl) return;
    listEl.innerHTML = '';

    EQUIPAMENTOS_DATA.forEach(function (eq) {
      var item = document.createElement('button');
      item.type = 'button';
      item.setAttribute('data-eq-num', eq.num);
      item.className = 'equip-legend-item w-full text-left px-3 py-2 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant flex items-center justify-between gap-2';
      item.innerHTML =
        '<div class="flex items-center gap-2.5 min-w-0">' +
        '<span class="inline-flex items-center justify-center w-6 h-6 rounded bg-dark-primary/20 border border-dark-primary/50 font-mono text-xs text-dark-primary font-bold shrink-0">' +
        String(eq.num).padStart(2, '0') +
        '</span>' +
        '<span class="font-body text-label-sm text-dark-on-surface truncate">' + eq.nome + '</span>' +
        '</div>' +
        '<span class="font-mono text-[11px] text-dark-on-surface-variant shrink-0">x' + eq.qtd + '</span>';

      item.addEventListener('click', function () { selectEquipamento(eq.num); });
      listEl.appendChild(item);
    });
  }

  function selectEquipamento(num) {
    selectedEquipNum = num;
    var found = EQUIPAMENTOS_DATA.find(function (e) { return e.num === num; });
    var titleEl = document.getElementById('equip-selected-title');
    var metaEl = document.getElementById('equip-selected-meta');

    if (found && titleEl && metaEl) {
      titleEl.textContent = String(found.num).padStart(2, '0') + ' · ' + found.nome + ' (Qtd: ' + found.qtd + ')';
      metaEl.textContent = 'Setor: ' + found.area + ' · Levantamento Edificações';
    }

    document.querySelectorAll('.equip-legend-item').forEach(function (btn) {
      var isMatch = Number(btn.getAttribute('data-eq-num')) === num;
      btn.classList.toggle('is-selected', isMatch);
    });

    Object.keys(equipShapesByNum).forEach(function (k) {
      var isMatch = Number(k) === num;
      equipShapesByNum[k].forEach(function (rect) {
        rect.fill(isMatch ? 'rgba(99, 220, 255, 0.34)' : 'rgba(15, 35, 59, 0.92)');
        rect.stroke(isMatch ? '#FF8A1C' : '#63DCFF');
        rect.strokeWidth(isMatch ? 2.5 : 1.5);
      });
    });

    if (equipStage) equipStage.batchDraw();
  }

  function buildEquipKonva() {
    var wrap = document.getElementById('konva-equip-wrap');
    if (!wrap || typeof Konva === 'undefined') return;
    var w = wrap.clientWidth || 840;
    var h = wrap.clientHeight || 460;
    if (equipStage) equipStage.destroy();

    equipStage = new Konva.Stage({ container: 'konva-equip-wrap', width: w, height: h });
    var layer = new Konva.Layer();
    equipStage.add(layer);

    var scale = Math.min(w / 860, h / 480);
    var rootGroup = new Konva.Group({
      x: (w - 860 * scale) / 2,
      y: (h - 480 * scale) / 2,
      scaleX: scale,
      scaleY: scale
    });
    layer.add(rootGroup);

    rootGroup.add(new Konva.Rect({
      x: 24, y: 20, width: 812, height: 440,
      stroke: '#63DCFF', strokeWidth: 3, fill: 'rgba(11, 28, 51, 0.55)'
    }));
    rootGroup.add(new Konva.Rect({
      x: 636, y: 20, width: 200, height: 185,
      stroke: '#487BA8', strokeWidth: 2, fill: 'rgba(9, 24, 43, 0.7)'
    }));
    rootGroup.add(new Konva.Arc({
      x: 636, y: 20, innerRadius: 0, outerRadius: 56, angle: 90, rotation: 0,
      stroke: '#2DD4BF', strokeWidth: 1.5, dash: [4, 4]
    }));

    equipShapesByNum = {};
    EQUIPAMENTOS_DATA.forEach(function (eq) {
      equipShapesByNum[eq.num] = [];
      eq.boxes.forEach(function (b) {
        var rect = new Konva.Rect({
          x: b.x, y: b.y, width: b.w, height: b.h,
          fill: 'rgba(15, 35, 59, 0.92)', stroke: '#63DCFF', strokeWidth: 1.5, cornerRadius: 4
        });
        var label = new Konva.Text({
          x: b.x, y: b.y + b.h / 2 - 7, width: b.w,
          text: String(eq.num), fontSize: 13, fontFamily: 'monospace',
          fontStyle: 'bold', fill: '#EDF7FF', align: 'center', listening: false
        });
        rect.on('click tap', function () { selectEquipamento(eq.num); });
        rect.on('mouseenter', function () { document.body.style.cursor = 'pointer'; });
        rect.on('mouseleave', function () { document.body.style.cursor = 'default'; });
        equipShapesByNum[eq.num].push(rect);
        rootGroup.add(rect);
        rootGroup.add(label);
      });
    });

    layer.draw();
    if (selectedEquipNum) selectEquipamento(selectedEquipNum);
  }

  function renderQuadroCargas(filterCat) {
    var tbody = document.getElementById('quadro-cargas-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    QUADRO_CARGAS_DATA.filter(function (r) {
      return !filterCat || filterCat === 'ALL' || r.cat === filterCat;
    }).forEach(function (r) {
      var tr = document.createElement('tr');
      tr.className = 'hover:bg-dark-primary/10 transition-colors';
      tr.innerHTML =
        '<td class="py-2 px-3 font-mono text-dark-primary font-semibold">' + r.item + '</td>' +
        '<td class="py-2 px-3 text-dark-on-surface font-medium">' + r.desc + '</td>' +
        '<td class="py-2 px-3 font-mono text-dark-on-surface-variant">' + r.qtd + '</td>' +
        '<td class="py-2 px-3 font-mono text-dark-tertiary">' + r.tensao + '</td>' +
        '<td class="py-2 px-3 font-mono text-dark-on-surface-variant">' + r.fases + '</td>' +
        '<td class="py-2 px-3 font-mono text-dark-on-surface">' + r.potTotal + '</td>' +
        '<td class="py-2 px-3 font-mono text-dark-secondary font-semibold">' + r.potCorr + '</td>' +
        '<td class="py-2 px-3 font-mono text-dark-on-surface-variant">' + r.corr + '</td>' +
        '<td class="py-2 px-3 font-mono text-dark-primary">' + r.disj + '</td>';
      tbody.appendChild(tr);
    });
  }

  document.querySelectorAll('.carga-filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-carga-filter');
      document.querySelectorAll('.carga-filter-btn').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      renderQuadroCargas(cat);
    });
  });

  var STAGE_META = [
    { kicker: '01 · PLANEJAMENTO · PROJETO INTEGRADO LABORATÓRIO DE ALIMENTOS', title: '1. Layout dos Equipamentos (Construção Civil)', progress: 'Quadro 1 de 4 · Base Arquitetônica & Demanda' },
    { kicker: '01 · PLANEJAMENTO · DIMENSIONAMENTO ELÉTRICO (PAG. 01/03)', title: '2. Quadro de Cargas (Eletrotécnica)', progress: 'Quadro 2 de 4 · Potências, Correntes e Proteções' },
    { kicker: '01 · PLANEJAMENTO · INFRAESTRUTURA EM PLANTA (PAG. 02/03)', title: '3. Layout Elétrico', progress: 'Quadro 3 de 4 · Prancha Original Laboratório de Alimentos' },
    { kicker: '01 · PLANEJAMENTO · QUADRO DE DISTRIBUIÇÃO (PAG. 03/03)', title: '4. Distribuição & Divisão de Circuitos', progress: 'Quadro 4 de 4 · Quadro de Distribuição — Laboratório de Alimentos' }
  ];

  var activeStageIndex = 0;

  function refreshActiveKonva() {
    if (activeStageIndex === 0) buildEquipKonva();
    if (activeStageIndex === 2) buildEletricoKonva();
    if (activeStageIndex === 3) buildCircuitosKonva();
  }

  function setPlanStage(index) {
    var idx = Math.max(0, Math.min(STAGE_META.length - 1, Number(index) || 0));
    activeStageIndex = idx;
    var meta = STAGE_META[idx];

    var kickerEl = document.getElementById('stage-kicker');
    var titleEl = document.getElementById('stage-main-title');
    var progEl = document.getElementById('stage-progress-label');
    var prevBtn = document.getElementById('btn-prev-stage');
    var nextBtn = document.getElementById('btn-next-stage');

    if (kickerEl) kickerEl.textContent = meta.kicker;
    if (titleEl) titleEl.textContent = meta.title;
    if (progEl) progEl.textContent = meta.progress;
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx === STAGE_META.length - 1;

    document.querySelectorAll('.plan-tab').forEach(function (tab) {
      var isMatch = Number(tab.getAttribute('data-stage')) === idx;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    document.querySelectorAll('.plan-stage-panel').forEach(function (panel, pIdx) {
      if (pIdx === idx) {
        panel.classList.remove('hidden');
        panel.classList.add(pIdx === 1 ? 'flex' : 'grid');
      } else {
        panel.classList.add('hidden');
        panel.classList.remove('flex', 'grid');
      }
    });

    requestAnimationFrame(refreshActiveKonva);
  }

  document.querySelectorAll('.plan-tab').forEach(function (tab) {
    tab.addEventListener('click', function () { setPlanStage(tab.getAttribute('data-stage')); });
  });

  var prevStageBtn = document.getElementById('btn-prev-stage');
  var nextStageBtn = document.getElementById('btn-next-stage');
  if (prevStageBtn) prevStageBtn.addEventListener('click', function () { setPlanStage(activeStageIndex - 1); });
  if (nextStageBtn) nextStageBtn.addEventListener('click', function () { setPlanStage(activeStageIndex + 1); });

  window.addEventListener('resize', refreshActiveKonva);
  window.addEventListener('escuderia:viewport-adjusted', refreshActiveKonva);

  document.addEventListener('keydown', function (e) {
    var modalEl = document.getElementById('layout-modal');
    var modalOpen = modalEl && !modalEl.classList.contains('hidden');
    if (e.key === 'Escape') {
      if (modalOpen) closePranchaModal();
      else window.location.href = '../index.html';
    } else if (!modalOpen && e.key === 'ArrowRight') {
      setPlanStage(activeStageIndex + 1);
    } else if (!modalOpen && e.key === 'ArrowLeft') {
      setPlanStage(activeStageIndex - 1);
    }
  });

  bindPranchaControls();
  renderEquipLegend();
  renderQuadroCargas('ALL');
  setPlanStage(0);
})();