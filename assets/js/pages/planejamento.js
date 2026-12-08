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

  var SIMBOLOGIA_ELETRICA = [
    {
      code: 'POSTE',
      name: 'Poste da Concessionária',
      detail: 'Rede externa de alimentação',
      fullInfo: 'Origem externa da alimentação elétrica que abastece o ramal de ligação do laboratório.',
      color: '#63DCFF',
      shape: 'pole',
      highlightGroup: 'entrada'
    },
    {
      code: 'ENTRADA',
      name: 'Padrão de Entrada',
      detail: 'Ramal alimentador principal',
      fullInfo: 'Ponto de entrega e medição/proteção de entrada conectado ao ramal alimentador do laboratório.',
      color: '#2DD4BF',
      shape: 'entry',
      highlightGroup: 'entrada'
    },
    {
      code: 'QPG',
      name: 'Quadro de Proteção Geral',
      detail: 'Proteção geral 127/220V',
      fullInfo: 'Concentra a proteção geral (127/220V) e deriva a alimentação para os quadros setoriais.',
      color: '#FF8A1C',
      shape: 'qpg',
      highlightGroup: 'qpg'
    },
    {
      code: 'QDC',
      name: 'Quadro de Distribuição',
      detail: 'Quadros setoriais de circuitos',
      fullInfo: 'Distribui os circuitos terminais de fornos (Ckt 06–09), climatização (Ckt 10–11), amassadeiras (Ckt 12–13) e tomadas/iluminação (Ckt 14–24).',
      color: '#FBBF24',
      shape: 'qdc',
      highlightGroup: 'qdc'
    },
    {
      code: 'LUZ',
      name: 'Ponto de Iluminação',
      detail: 'Luminária no teto (Ckt 24)',
      fullInfo: 'Ponto luminoso de teto interligado às caixas de passagem e comandado por interruptor simples.',
      color: '#63DCFF',
      shape: 'light',
      highlightGroup: 'luz'
    },
    {
      code: 'DJ-1P',
      name: 'Disjuntor Monopolar',
      detail: 'Proteção circuito 127V',
      fullInfo: 'Atua em 1 polo para circuitos de 127V, como iluminação (Ckt 24) e tomadas de uso geral 127V.',
      color: '#38BDF8',
      shape: 'dj1',
      highlightGroup: 'qdc'
    },
    {
      code: 'DJ-2P',
      name: 'Disjuntor Bipolar',
      detail: 'Proteção circuito 220V',
      fullInfo: 'Atua em 2 polos para cargas em 220V, como ar-condicionado, amassadeiras e equipamentos de bancada.',
      color: '#2DD4BF',
      shape: 'dj2',
      highlightGroup: 'qdc'
    },
    {
      code: 'DJ-3P',
      name: 'Disjuntor Tripolar',
      detail: 'Fornos e cargas trifásicas',
      fullInfo: 'Atua nas 3 fases para cargas trifásicas de maior demanda, como os fornos de panificação (50A / 40A).',
      color: '#FF8A1C',
      shape: 'dj3',
      highlightGroup: 'qdc'
    },
    {
      code: 'TA',
      name: 'Tomada Alta (2,1 m)',
      detail: 'Altura 2,10 m do piso',
      fullInfo: 'Posicionada a 2,10 m de altura para pontos elevados de parede e equipamentos específicos.',
      color: '#63DCFF',
      shape: 'tom-alta',
      highlightGroup: 'tom-alta'
    },
    {
      code: 'TM',
      name: 'Tomada Média (1,2 m)',
      detail: 'Altura 1,20 m do piso',
      fullInfo: 'Posicionada a 1,20 m de altura para atendimento às bancadas inox (B1 a B4) e apoio operacional.',
      color: '#2DD4BF',
      shape: 'tom-med',
      highlightGroup: 'tom-med'
    },
    {
      code: 'TB',
      name: 'Tomada Baixa (0,3 m)',
      detail: 'Altura 0,30 m do piso',
      fullInfo: 'Posicionada a 0,30 m de altura para tomadas de uso geral e equipamentos próximos ao piso.',
      color: '#FBBF24',
      shape: 'tom-bai',
      highlightGroup: 'tom-bai'
    },
    {
      code: 'INT',
      name: 'Interruptor Simples',
      detail: 'Comando de iluminação (a, b)',
      fullInfo: 'Chave de comando local instalada junto ao acesso para acionar os circuitos de iluminação.',
      color: '#E2E8F0',
      shape: 'switch',
      highlightGroup: 'switch'
    },
    {
      code: 'FASE',
      name: 'Condutor Fase (Ckt 16)',
      detail: 'Bitola 2,5 mm²',
      fullInfo: 'Condutor energizado que transporta corrente até cargas e pontos de comando; referência Ckt 16 com bitola 2,5 mm².',
      color: '#FF8A1C',
      shape: 'phase',
      highlightGroup: 'conduits'
    },
    {
      code: 'NEUTRO',
      name: 'Condutor Neutro',
      detail: 'Referência de neutro (127/220V)',
      fullInfo: 'Condutor de retorno de corrente desequilibrada em circuitos com neutro, viabilizando cargas em 127V.',
      color: '#38BDF8',
      shape: 'neutral',
      highlightGroup: 'conduits'
    },
    {
      code: 'TERRA',
      name: 'Condutor Terra',
      detail: 'Aterramento de proteção PE',
      fullInfo: 'Condutor de proteção (PE) ligado às massas metálicas, bancadas inox e carcaças de equipamentos para segurança.',
      color: '#22C55E',
      shape: 'ground',
      highlightGroup: 'conduits'
    },
    {
      code: 'RETORNO',
      name: 'Condutor Retorno',
      detail: 'Ligação interruptor → luminária',
      fullInfo: 'Liga o borne do interruptor simples até o ponto de iluminação quando o circuito é fechado.',
      color: '#C084FC',
      shape: 'return',
      highlightGroup: 'conduits'
    }
  ];

  function symbolSvgHtml(item) {
    var c = item.color;
    if (item.shape === 'pole') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><line x1="14" y1="4" x2="14" y2="24" stroke="' + c + '" stroke-width="2.2"/><line x1="8" y1="8" x2="20" y2="8" stroke="' + c + '" stroke-width="2"/><circle cx="14" cy="8" r="2.5" fill="' + c + '"/></svg>';
    }
    if (item.shape === 'entry') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><circle cx="14" cy="14" r="9" fill="none" stroke="' + c + '" stroke-width="2"/><line x1="5" y1="14" x2="23" y2="14" stroke="' + c + '" stroke-width="2"/><line x1="14" y1="5" x2="14" y2="23" stroke="' + c + '" stroke-width="2"/></svg>';
    }
    if (item.shape === 'qpg') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><rect x="5" y="6" width="18" height="16" fill="none" stroke="' + c + '" stroke-width="2"/><line x1="5" y1="22" x2="23" y2="6" stroke="' + c + '" stroke-width="2"/></svg>';
    }
    if (item.shape === 'qdc') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><rect x="5" y="6" width="18" height="16" fill="' + c + '" fill-opacity="0.2" stroke="' + c + '" stroke-width="2"/></svg>';
    }
    if (item.shape === 'light') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><circle cx="14" cy="14" r="8" fill="none" stroke="' + c + '" stroke-width="2"/><line x1="8" y1="8" x2="20" y2="20" stroke="' + c + '" stroke-width="1.8"/><line x1="20" y1="8" x2="8" y2="20" stroke="' + c + '" stroke-width="1.8"/></svg>';
    }
    if (item.shape === 'dj1') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><circle cx="14" cy="14" r="8" fill="none" stroke="' + c + '" stroke-width="2"/><line x1="14" y1="6" x2="14" y2="22" stroke="' + c + '" stroke-width="2"/></svg>';
    }
    if (item.shape === 'dj2') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><circle cx="14" cy="14" r="8" fill="none" stroke="' + c + '" stroke-width="2"/><line x1="11" y1="6" x2="11" y2="22" stroke="' + c + '" stroke-width="2"/><line x1="17" y1="6" x2="17" y2="22" stroke="' + c + '" stroke-width="2"/></svg>';
    }
    if (item.shape === 'dj3') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><circle cx="14" cy="14" r="8" fill="none" stroke="' + c + '" stroke-width="2"/><line x1="9" y1="7" x2="9" y2="21" stroke="' + c + '" stroke-width="1.8"/><line x1="14" y1="7" x2="14" y2="21" stroke="' + c + '" stroke-width="1.8"/><line x1="19" y1="7" x2="19" y2="21" stroke="' + c + '" stroke-width="1.8"/></svg>';
    }
    if (item.shape === 'tom-alta') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><polygon points="14,5 23,21 5,21" fill="none" stroke="' + c + '" stroke-width="2"/></svg>';
    }
    if (item.shape === 'tom-med') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><polygon points="14,5 23,21 5,21" fill="' + c + '" fill-opacity="0.25" stroke="' + c + '" stroke-width="2"/></svg>';
    }
    if (item.shape === 'tom-bai') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><polygon points="14,7 23,21 5,21" fill="' + c + '" stroke="' + c + '" stroke-width="1.5"/></svg>';
    }
    if (item.shape === 'switch') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><circle cx="9" cy="18" r="3" fill="' + c + '"/><line x1="9" y1="18" x2="21" y2="9" stroke="' + c + '" stroke-width="2"/></svg>';
    }
    if (item.shape === 'phase') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><line x1="14" y1="4" x2="14" y2="24" stroke="' + c + '" stroke-width="2.2"/><line x1="9" y1="16" x2="19" y2="8" stroke="' + c + '" stroke-width="2"/></svg>';
    }
    if (item.shape === 'neutral') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><line x1="14" y1="4" x2="14" y2="24" stroke="' + c + '" stroke-width="2.2"/><line x1="9" y1="12" x2="19" y2="12" stroke="' + c + '" stroke-width="2"/></svg>';
    }
    if (item.shape === 'ground') {
      return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><line x1="14" y1="4" x2="14" y2="18" stroke="' + c + '" stroke-width="2.2"/><line x1="7" y1="18" x2="21" y2="18" stroke="' + c + '" stroke-width="2"/><line x1="10" y1="21" x2="18" y2="21" stroke="' + c + '" stroke-width="2"/><line x1="12.5" y1="24" x2="15.5" y2="24" stroke="' + c + '" stroke-width="2"/></svg>';
    }
    return '<svg viewBox="0 0 28 28" class="w-6 h-6 shrink-0"><line x1="14" y1="4" x2="14" y2="24" stroke="' + c + '" stroke-width="2.2"/><line x1="14" y1="11" x2="22" y2="11" stroke="' + c + '" stroke-width="2"/></svg>';
  }

  var eletricoStage = null, showEletrodutos = true, selectedSymbolGroup = null;

  function renderEletricoSymbols() {
    var listEl = document.getElementById('eletrico-symbols-list');
    if (!listEl) return;
    listEl.innerHTML = '';

    SIMBOLOGIA_ELETRICA.forEach(function (sym) {
      var row = document.createElement('button');
      row.type = 'button';
      var isSelected = selectedSymbolGroup === sym.highlightGroup && row.getAttribute('data-sym-code') === sym.code;
      row.setAttribute('data-sym-code', sym.code);
      row.className = 'w-full text-left px-2.5 py-2 rounded-lg border flex items-center gap-2.5 transition-colors ' +
        (isSelected
          ? 'bg-dark-primary/15 border-dark-primary'
          : 'bg-dark-surface-container-low border-dark-outline-variant hover:border-dark-primary');

      row.innerHTML =
        symbolSvgHtml(sym) +
        '<div class="min-w-0">' +
          '<span class="block font-body text-label-sm text-dark-on-surface font-semibold truncate">' + sym.name + '</span>' +
          '<span class="block font-mono text-[10px] text-dark-on-surface-variant truncate">' + sym.detail + '</span>' +
        '</div>';

      row.addEventListener('click', function () {
        selectedSymbolGroup = sym.highlightGroup;
        var t = document.getElementById('eletrico-inspector-title');
        var m = document.getElementById('eletrico-inspector-meta');
        if (t) t.textContent = sym.name + ' (' + sym.code + ') · ' + sym.detail;
        if (m) m.textContent = sym.fullInfo;
        buildEletricoKonva();
        document.querySelectorAll('#eletrico-symbols-list button').forEach(function (btn) {
          var match = btn.getAttribute('data-sym-code') === sym.code;
          btn.classList.toggle('bg-dark-primary/15', match);
          btn.classList.toggle('border-dark-primary', match);
          btn.classList.toggle('bg-dark-surface-container-low', !match);
          btn.classList.toggle('border-dark-outline-variant', !match);
        });
      });

      listEl.appendChild(row);
    });
  }

  var CIRCUITOS_GROUPS = [
    {
      id: 'FORNOS', nome: 'Quadro dos Fornos (QDC-01)', cor: '#FF8A1C',
      resumo: 'Alimentação dedicada 220V Trifásico para cocção pesada',
      circuitos: [
        { ckt: 'Ckt 02', desc: 'Alimentação Geral Quadro dos Fornos', tensao: '220V 3F' },
        { ckt: 'Ckt 06', desc: 'Fornos de Lastro - 1', tensao: '220V 3F' },
        { ckt: 'Ckt 07', desc: 'Fornos de Lastro - 2', tensao: '220V 3F' },
        { ckt: 'Ckt 08', desc: 'Fornos de Lastro - 3', tensao: '220V 3F' },
        { ckt: 'Ckt 09', desc: 'Fornos Turbo', tensao: '220V 3F' }
      ]
    },
    {
      id: 'CLIMA', nome: 'Quadro Ar-Condicionado (QDC-02)', cor: '#63DCFF',
      resumo: 'Climatização térmica do ambiente de produção (220V)',
      circuitos: [
        { ckt: 'Ckt 03', desc: 'Alimentação Geral Ar-Condicionado', tensao: '220V 2F' },
        { ckt: 'Ckt 10', desc: 'Ar-Condicionado - 1', tensao: '220V 2F' },
        { ckt: 'Ckt 11', desc: 'Ar-Condicionado - 2', tensao: '220V 2F' }
      ]
    },
    {
      id: 'AMASSADEIRAS', nome: 'Quadro Amassadeiras (QDC-03)', cor: '#FBBF24',
      resumo: 'Força dedicada para batedeiras e amassadeiras industriais',
      circuitos: [
        { ckt: 'Ckt 04', desc: 'Alimentação Geral Quadro Amassadeiras', tensao: '220V 2F' },
        { ckt: 'Ckt 12', desc: 'Amassadeira - 1', tensao: '220V 2F' },
        { ckt: 'Ckt 13', desc: 'Amassadeira - 2', tensao: '220V 2F' }
      ]
    },
    {
      id: 'TUG_LUZ', nome: 'Quadro Iluminação e Tomadas (QDC-04)', cor: '#2DD4BF',
      resumo: 'Bancadas B1 a B4 (127V/220V), TUGs e iluminação geral',
      circuitos: [
        { ckt: 'Ckt 05', desc: 'Alimentação Quadro de Distribuição TUG/Luz', tensao: '127/220V' },
        { ckt: 'Ckt 14', desc: 'Tomadas 220V (Geral)', tensao: '220V' },
        { ckt: 'Ckt 15', desc: 'Tomadas 127V (Geral)', tensao: '127V' },
        { ckt: 'Ckt 16', desc: 'Tomadas 220V - Bancada B1', tensao: '220V' },
        { ckt: 'Ckt 17', desc: 'Tomadas 127V - Bancada B1', tensao: '127V' },
        { ckt: 'Ckt 18', desc: 'Tomadas 220V - Bancada B2', tensao: '220V' },
        { ckt: 'Ckt 19', desc: 'Tomadas 127V - Bancada B2', tensao: '127V' },
        { ckt: 'Ckt 20', desc: 'Tomadas 220V - Bancada B3', tensao: '220V' },
        { ckt: 'Ckt 21', desc: 'Tomadas 127V - Bancada B3', tensao: '127V' },
        { ckt: 'Ckt 22', desc: 'Tomadas 220V - Bancada B4', tensao: '220V' },
        { ckt: 'Ckt 23', desc: 'Tomadas 127V - Bancada B4', tensao: '127V' },
        { ckt: 'Ckt 24', desc: 'Iluminação Geral do Laboratório', tensao: '127V' }
      ]
    }
  ];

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

  function buildEletricoKonva() {
    var wrap = document.getElementById('konva-eletrico-wrap');
    if (!wrap || typeof Konva === 'undefined') return;
    var w = wrap.clientWidth || 840;
    var h = wrap.clientHeight || 460;
    if (eletricoStage) eletricoStage.destroy();

    eletricoStage = new Konva.Stage({ container: 'konva-eletrico-wrap', width: w, height: h });
    var layer = new Konva.Layer();
    eletricoStage.add(layer);

    var scale = Math.min(w / 860, h / 480);
    var rootGroup = new Konva.Group({
      x: (w - 860 * scale) / 2,
      y: (h - 480 * scale) / 2,
      scaleX: scale,
      scaleY: scale
    });
    layer.add(rootGroup);

    rootGroup.add(new Konva.Rect({
      x: 24, y: 20, width: 812, height: 420,
      stroke: '#487BA8', strokeWidth: 2.5, fill: 'rgba(11, 28, 51, 0.5)'
    }));

    EQUIPAMENTOS_DATA.forEach(function (eq) {
      eq.boxes.forEach(function (b) {
        rootGroup.add(new Konva.Rect({
          x: b.x, y: b.y, width: b.w, height: b.h,
          stroke: 'rgba(169, 191, 212, 0.32)', strokeWidth: 1, fill: 'rgba(9, 24, 43, 0.55)'
        }));
      });
    });

    var ceilingNodes = [
      { x: 230, y: 125 }, { x: 420, y: 125 },
      { x: 230, y: 235 }, { x: 420, y: 235 }, { x: 615, y: 235 },
      { x: 230, y: 335 }, { x: 420, y: 335 }, { x: 615, y: 335 }
    ];

    // Eletrodutos por circuito/setor
    if (showEletrodutos) {
      var conduitsByCircuit = [
        { ckt: 'Ckt 24 · Luz', color: '#63DCFF', pts: [230, 125, 420, 125, 420, 235, 230, 235, 230, 125] },
        { ckt: 'Ckt 14–23 · TUGs/Bancadas', color: '#2DD4BF', pts: [230, 235, 420, 235, 615, 235, 615, 335, 420, 335, 230, 335, 230, 235] },
        { ckt: 'Ckt 02 · Ramal Fornos', color: '#FF8A1C', pts: [490, 440, 24, 340, 24, 215] },
        { ckt: 'Ckt 03–05 · Alimentação Quadros', color: '#FBBF24', pts: [490, 440, 420, 335, 636, 140, 836, 225] }
      ];

      conduitsByCircuit.forEach(function (c) {
        var activeCkt = selectedSymbolGroup === 'conduits';
        var line = new Konva.Line({
          points: c.pts,
          stroke: c.color,
          strokeWidth: activeCkt ? 3.5 : 2,
          opacity: activeCkt ? 1 : 0.78,
          tension: 0.25
        });
        line.on('click tap', function () {
          var t = document.getElementById('eletrico-inspector-title');
          var m = document.getElementById('eletrico-inspector-meta');
          if (t) t.textContent = 'Eletroduto: ' + c.ckt;
          if (m) m.textContent = 'Condutores Fase, Neutro, Terra e Retorno conforme dimensionamento em CAD';
        });
        rootGroup.add(line);
      });
    }

    // Pontos de Iluminação no teto
    var lightActive = selectedSymbolGroup === 'luz';
    ceilingNodes.forEach(function (n, idx) {
      var g = new Konva.Group({ x: n.x, y: n.y });
      g.add(new Konva.Circle({
        radius: lightActive ? 16 : 13,
        fill: '#0B1C33',
        stroke: lightActive ? '#FF8A1C' : '#63DCFF',
        strokeWidth: lightActive ? 3 : 2
      }));
      g.add(new Konva.Line({ points: [-6, -6, 6, 6], stroke: '#63DCFF', strokeWidth: 1.4, listening: false }));
      g.add(new Konva.Line({ points: [6, -6, -6, 6], stroke: '#63DCFF', strokeWidth: 1.4, listening: false }));
      g.add(new Konva.Text({ x: -12, y: 15, width: 24, text: 'L' + (idx + 1), fontSize: 9, fontFamily: 'monospace', fill: '#A9BFD4', align: 'center', listening: false }));
      g.on('click tap', function () {
        var t = document.getElementById('eletrico-inspector-title');
        var m = document.getElementById('eletrico-inspector-meta');
        if (t) t.textContent = 'Ponto de Iluminação L' + (idx + 1) + ' (Circuito 24 · 127V)';
        if (m) m.textContent = 'Luminária de teto com comando por interruptor simples e condutor de retorno';
      });
      rootGroup.add(g);
    });

    // Tomadas (alta/média/baixa) e interruptores simples
    var outlets = [
      { x: 115, y: 125, group: 'tom-alta', color: '#63DCFF', label: 'TA', desc: 'Tomada Alta (2,1 m) — Ponto superior esquerdo', meta: 'Altura 2,10 m do piso · Ponto elevado de parede' },
      { x: 320, y: 125, group: 'tom-med', color: '#2DD4BF', label: 'TM', desc: 'Tomada Média (1,2 m) — Bancada superior', meta: 'Altura 1,20 m do piso · Atendimento de bancada' },
      { x: 520, y: 125, group: 'tom-med', color: '#2DD4BF', label: 'TM', desc: 'Tomada Média (1,2 m) — Preparo de massas', meta: 'Altura 1,20 m do piso · Área de preparo' },
      { x: 145, y: 235, group: 'tom-med', color: '#2DD4BF', label: 'TM', desc: 'Tomada Média (1,2 m) — Modelagem', meta: 'Altura 1,20 m do piso · Área de modelagem' },
      { x: 520, y: 235, group: 'tom-med', color: '#2DD4BF', label: 'TM', desc: 'Tomada Média (1,2 m) — Bancadas B1–B4', meta: 'Altura 1,20 m do piso · Bancadas em aço inox' },
      { x: 145, y: 335, group: 'tom-bai', color: '#FBBF24', label: 'TB', desc: 'Tomada Baixa (0,3 m) — Fornos / apoio', meta: 'Altura 0,30 m do piso · Ponto baixo de parede' },
      { x: 520, y: 335, group: 'tom-bai', color: '#FBBF24', label: 'TB', desc: 'Tomada Baixa (0,3 m) — Cadeia de frio', meta: 'Altura 0,30 m do piso · Ponto baixo de parede' },
      { x: 740, y: 215, group: 'switch', color: '#E2E8F0', label: 'INT', desc: 'Interruptor Simples — Comando de iluminação', meta: 'Acionamento local do circuito de iluminação (Ckt 24)' }
    ];

    outlets.forEach(function (pt) {
      var isHi = selectedSymbolGroup === pt.group;
      var tri = new Konva.RegularPolygon({
        x: pt.x, y: pt.y, sides: 3, radius: isHi ? 10 : 7.5,
        fill: pt.color,
        stroke: isHi ? '#FFFFFF' : '#07111F',
        strokeWidth: isHi ? 2.2 : 1.2
      });
      var tag = new Konva.Text({
        x: pt.x - 16, y: pt.y - 20, width: 32,
        text: pt.label, fontSize: 9, fontFamily: 'monospace',
        fontStyle: isHi ? 'bold' : 'normal',
        fill: isHi ? '#FFFFFF' : pt.color,
        align: 'center', listening: false
      });
      tri.on('click tap', function () {
        var t = document.getElementById('eletrico-inspector-title');
        var m = document.getElementById('eletrico-inspector-meta');
        if (t) t.textContent = pt.desc;
        if (m) m.textContent = pt.meta;
      });
      rootGroup.add(tri);
      rootGroup.add(tag);
    });

    // Quadros de distribuição e proteção na planta
    var quadrosPlanta = [
      { x: 472, y: 432, w: 36, h: 14, group: 'qpg', label: 'QPG Geral', color: '#FF8A1C', info: 'Quadro de Proteção Geral 127/220V alimentado pelo Padrão de Entrada · Origem dos quadros setoriais' },
      { x: 18, y: 315, w: 12, h: 38, group: 'qdc', label: 'QDC Fornos', color: '#FF8A1C', info: 'Quadro dos Fornos · Circuitos 06, 07, 08 e 09 (220V Trifásico · disjuntores 50A/40A)' },
      { x: 18, y: 195, w: 12, h: 38, group: 'qdc', label: 'QDC Ar-Cond.', color: '#63DCFF', info: 'Quadro Ar-Condicionado · Circuitos 10 e 11 (220V · disjuntor 40A / geral 80A)' },
      { x: 630, y: 120, w: 12, h: 38, group: 'qdc', label: 'QDC Amassad.', color: '#FBBF24', info: 'Quadro Amassadeiras · Circuitos 12 e 13 (220V · motores e preparo)' },
      { x: 830, y: 205, w: 12, h: 42, group: 'qdc', label: 'QDC TUG/Luz', color: '#2DD4BF', info: 'Quadro Iluminação e Tomadas · Circuitos 14 a 24 (127/220V · bancadas B1–B4, TUGs e luz)' }
    ];

    quadrosPlanta.forEach(function (qp) {
      var isHi = selectedSymbolGroup === qp.group;
      var r = new Konva.Rect({
        x: qp.x, y: qp.y, width: qp.w, height: qp.h,
        fill: qp.color,
        stroke: isHi ? '#FF8A1C' : '#EDF7FF',
        strokeWidth: isHi ? 3 : 1.5,
        cornerRadius: 2
      });
      r.on('click tap', function () {
        var t = document.getElementById('eletrico-inspector-title');
        var m = document.getElementById('eletrico-inspector-meta');
        if (t) t.textContent = qp.label;
        if (m) m.textContent = qp.info;
      });
      r.on('mouseenter', function () { document.body.style.cursor = 'pointer'; });
      r.on('mouseleave', function () { document.body.style.cursor = 'default'; });
      rootGroup.add(r);
    });

    // Poste da Concessionária + Padrão de Entrada
    var entryHi = selectedSymbolGroup === 'entrada';
    rootGroup.add(new Konva.Line({ points: [165, 474, 245, 472, 490, 440], stroke: '#2DD4BF', strokeWidth: entryHi ? 3.5 : 2.5, tension: 0.25 }));
    rootGroup.add(new Konva.Circle({ x: 165, y: 474, radius: entryHi ? 8 : 6, fill: '#63DCFF', stroke: '#07111F', strokeWidth: 1.2 }));
    rootGroup.add(new Konva.Text({ x: 35, y: 465, text: 'Poste Concessionária', fontSize: 10.5, fontFamily: 'monospace', fill: '#63DCFF' }));
    rootGroup.add(new Konva.Circle({ x: 245, y: 472, radius: entryHi ? 14 : 11, stroke: entryHi ? '#FF8A1C' : '#2DD4BF', strokeWidth: 2.2, fill: '#0B1C33' }));
    rootGroup.add(new Konva.Text({ x: 205, y: 448, text: 'Padrão de Entrada', fontSize: 10.5, fontFamily: 'monospace', fill: '#2DD4BF' }));

    layer.draw();
  }

  var toggleEletBtn = document.getElementById('toggle-eletrodutos-btn');
  if (toggleEletBtn) {
    toggleEletBtn.addEventListener('click', function () {
      showEletrodutos = !showEletrodutos;
      toggleEletBtn.textContent = showEletrodutos ? 'Eletrodutos: Visíveis' : 'Eletrodutos: Ocultos';
      buildEletricoKonva();
    });
  }

  var circuitosStage = null, selectedQuadroId = 'ALL';

  function renderCircuitosList(quadroId) {
    selectedQuadroId = quadroId || 'ALL';
    var listEl = document.getElementById('circuitos-detail-list');
    var titleEl = document.getElementById('ckt-panel-title');
    var subEl = document.getElementById('ckt-panel-sub');
    if (!listEl) return;
    listEl.innerHTML = '';

    var groups = selectedQuadroId === 'ALL'
      ? CIRCUITOS_GROUPS
      : CIRCUITOS_GROUPS.filter(function (g) { return g.id === selectedQuadroId; });

    if (titleEl && subEl) {
      if (selectedQuadroId === 'ALL') {
        titleEl.textContent = 'Todos os Circuitos (Ckt 02 a 24)';
        subEl.textContent = 'Ramal de Entrada 127/220V → Quadro Geral';
      } else if (groups[0]) {
        titleEl.textContent = groups[0].nome;
        subEl.textContent = groups[0].resumo;
      }
    }

    groups.forEach(function (g) {
      g.circuitos.forEach(function (c) {
        var row = document.createElement('div');
        row.className = 'px-3 py-2 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant flex items-center justify-between gap-2';
        row.innerHTML =
          '<div class="flex items-center gap-2 min-w-0">' +
          '<span class="px-2 py-0.5 rounded font-mono text-xs font-bold shrink-0" style="background: rgba(99,220,255,0.14); color:' + g.cor + ';">' + c.ckt + '</span>' +
          '<span class="font-body text-label-sm text-dark-on-surface truncate">' + c.desc + '</span>' +
          '</div>' +
          '<span class="font-mono text-[11px] text-dark-on-surface-variant shrink-0">' + c.tensao + '</span>';
        listEl.appendChild(row);
      });
    });
  }

  function buildCircuitosKonva() {
    var wrap = document.getElementById('konva-circuitos-wrap');
    if (!wrap || typeof Konva === 'undefined') return;
    var w = wrap.clientWidth || 860;
    var h = wrap.clientHeight || 460;
    if (circuitosStage) circuitosStage.destroy();

    circuitosStage = new Konva.Stage({ container: 'konva-circuitos-wrap', width: w, height: h });
    var layer = new Konva.Layer();
    circuitosStage.add(layer);

    var scale = Math.min(w / 880, h / 460);
    var rootGroup = new Konva.Group({
      x: (w - 880 * scale) / 2,
      y: (h - 460 * scale) / 2,
      scaleX: scale,
      scaleY: scale
    });
    layer.add(rootGroup);

    rootGroup.add(new Konva.Rect({ x: 310, y: 24, width: 260, height: 64, fill: '#0F233B', stroke: '#63DCFF', strokeWidth: 2.5, cornerRadius: 8 }));
    rootGroup.add(new Konva.Text({ x: 310, y: 36, width: 260, text: 'QUADRO DE PROTEÇÃO GERAL', fontSize: 13, fontFamily: 'monospace', fontStyle: 'bold', fill: '#63DCFF', align: 'center' }));
    rootGroup.add(new Konva.Text({ x: 310, y: 56, width: 260, text: 'Ramal de Entrada 127 / 220V', fontSize: 12, fontFamily: 'sans-serif', fill: '#EDF7FF', align: 'center' }));

    rootGroup.add(new Konva.Line({ points: [440, 88, 440, 130], stroke: '#63DCFF', strokeWidth: 2.5 }));
    rootGroup.add(new Konva.Line({ points: [115, 130, 765, 130], stroke: '#63DCFF', strokeWidth: 2.5 }));

    var cardPositions = [
      { x: 25,  center: 115, group: CIRCUITOS_GROUPS[0] },
      { x: 240, center: 330, group: CIRCUITOS_GROUPS[1] },
      { x: 455, center: 545, group: CIRCUITOS_GROUPS[2] },
      { x: 670, center: 765, group: CIRCUITOS_GROUPS[3] }
    ];

    cardPositions.forEach(function (cp) {
      var g = cp.group;
      var isSelected = selectedQuadroId === g.id;
      rootGroup.add(new Konva.Line({ points: [cp.center, 130, cp.center, 168], stroke: g.cor, strokeWidth: 2.5 }));

      var box = new Konva.Rect({
        x: cp.x, y: 168, width: 185, height: 262,
        fill: isSelected ? 'rgba(99, 220, 255, 0.16)' : 'rgba(15, 34, 57, 0.94)',
        stroke: isSelected ? '#FFFFFF' : g.cor, strokeWidth: isSelected ? 2.5 : 2, cornerRadius: 8
      });

      var header = new Konva.Text({ x: cp.x + 8, y: 180, width: 169, text: g.nome, fontSize: 12, fontFamily: 'monospace', fontStyle: 'bold', fill: g.cor, align: 'center' });
      var countBadge = new Konva.Text({ x: cp.x + 8, y: 214, width: 169, text: g.circuitos.length + ' circuitos', fontSize: 11, fontFamily: 'sans-serif', fill: '#A9BFD4', align: 'center' });
      var previewList = g.circuitos.slice(0, 6).map(function (c) { return c.ckt + ' · ' + c.desc; }).join('\n');
      if (g.circuitos.length > 6) previewList += '\n... +' + (g.circuitos.length - 6) + ' circuitos B2–B4/Luz';

      var bodyTxt = new Konva.Text({ x: cp.x + 10, y: 242, width: 165, text: previewList, fontSize: 10.5, fontFamily: 'sans-serif', lineHeight: 1.45, fill: '#EDF7FF' });

      box.on('click tap', function () {
        renderCircuitosList(g.id);
        buildCircuitosKonva();
      });
      box.on('mouseenter', function () { document.body.style.cursor = 'pointer'; });
      box.on('mouseleave', function () { document.body.style.cursor = 'default'; });

      rootGroup.add(box);
      rootGroup.add(header);
      rootGroup.add(countBadge);
      rootGroup.add(bodyTxt);
    });

    layer.draw();
  }

  var resetCktBtn = document.getElementById('ckt-reset-btn');
  if (resetCktBtn) {
    resetCktBtn.addEventListener('click', function () {
      renderCircuitosList('ALL');
      buildCircuitosKonva();
    });
  }

  var STAGE_META = [
    { kicker: '01 · PLANEJAMENTO · PROJETO INTEGRADO LABORATÓRIO DE ALIMENTOS', title: '1. Layout dos Equipamentos (Edificações)', progress: 'Quadro 1 de 4 · Base Arquitetônica & Demanda' },
    { kicker: '01 · PLANEJAMENTO · DIMENSIONAMENTO ELÉTRICO (PAG. 01/03)', title: '2. Quadro de Cargas (Eletrotécnica)', progress: 'Quadro 2 de 4 · Potências, Correntes e Proteções' },
    { kicker: '01 · PLANEJAMENTO · INFRAESTRUTURA EM PLANTA (PAG. 02/03)', title: '3. Layout Elétrico & Simbologia', progress: 'Quadro 3 de 4 · Eletrodutos, Quadros e Pontos' },
    { kicker: '01 · PLANEJAMENTO · DIAGRAMA UNIFILAR (PAG. 03/03)', title: '4. Distribuição & Divisão de Circuitos', progress: 'Quadro 4 de 4 · 4 Quadros Setoriais e 24 Circuitos' }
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
    if (e.key === 'ArrowRight') setPlanStage(activeStageIndex + 1);
    else if (e.key === 'ArrowLeft') setPlanStage(activeStageIndex - 1);
    else if (e.key === 'Escape') window.location.href = '../index.html';
  });

  renderEquipLegend();
  renderEletricoSymbols();
  renderQuadroCargas('ALL');
  renderCircuitosList('ALL');
  setPlanStage(0);
})();