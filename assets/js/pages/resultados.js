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
      path.setAttribute('fill', '#0F233B');
      path.setAttribute('stroke', '#487BA8');
      path.setAttribute('stroke-width', '2');
      layer.appendChild(path);
    });
  }

  drawBackdropDisc();

  // Valores consolidados da base atualizada (55 respostas pós-piloto + 113 pareadas)
  var FALLBACK_DATA = {
    intAntes: 3.39,
    intDepois: 3.95,
    satisfacaoPct: 74.5,
    satisfacaoMedia: 4.04,
    satisfacaoSlices: [
      { name: 'Satisfeitos (Notas 4 e 5)', value: 74.5, color: '#2DD4BF' },
      { name: 'Neutros (Nota 3)', value: 16.4, color: '#63DCFF' },
      { name: 'Insatisfeitos (Notas 1 e 2)', value: 9.1, color: '#FF8A1C' }
    ],
    integracaoGrupos: {
      categorias: ['Baixa Integração\n(Notas 1 e 2)', 'Neutra\n(Nota 3)', 'Alta Integração\n(Notas 4 e 5)'],
      antes: [21.2, 31.9, 46.9],
      depois: [12.7, 20.0, 67.3]
    },
    habilidades: [
      { name: 'Trabalho em Equipe', pct: 81.8 },
      { name: 'Comunicação Interdisciplinar', pct: 45.5 },
      { name: 'Resolução de Problemas', pct: 41.8 },
      { name: 'Gestão de Conflitos', pct: 32.7 },
      { name: 'Negociação e Liderança', pct: 23.6 }
    ],
    melhoriasSlices: [
      { name: 'Pequenos ajustes melhoram', value: 52.7, color: '#63DCFF' },
      { name: 'Não tenho opinião formada', value: 18.2, color: '#A855F7' },
      { name: 'Sem melhorias significativas', value: 14.5, color: '#2DD4BF' },
      { name: 'Melhorias importantes', value: 12.7, color: '#FF8A1C' },
      { name: 'Mais tempo para fazer', value: 1.8, color: '#F43F5E' }
    ]
  };

  var charts = {};
  var rawRows = [];
  var currentOptions = {};
  var spotlightOptions = {};

  function initCharts() {
    if (typeof echarts === 'undefined') return;
    var el1 = document.getElementById('chart-integracao-barras');
    var el2 = document.getElementById('chart-habilidades-barras');
    var el3 = document.getElementById('chart-satisfacao-pizza');
    var el4 = document.getElementById('chart-melhorias-pizza');

    if (el1) charts.c1 = echarts.init(el1, null, { renderer: 'canvas' });
    if (el2) charts.c2 = echarts.init(el2, null, { renderer: 'canvas' });
    if (el3) charts.c3 = echarts.init(el3, null, { renderer: 'canvas' });
    if (el4) charts.c4 = echarts.init(el4, null, { renderer: 'canvas' });

   window.addEventListener('resize', function () {
      Object.keys(charts).forEach(function (k) {
        if (charts[k]) charts[k].resize();
      });
    });
  }

  function toBoolFlag(val) {
    if (typeof val === 'boolean') return val;
    if (typeof val === 'number') return val === 1;
    if (!val) return false;
    var s = String(val).trim().toLowerCase();
    return s === '1' || s === 'true' || s === 'sim' || s === 'yes';
  }

  function parseNumber(val) {
    if (val === null || val === undefined || val === '') return NaN;
    var n = Number(String(val).replace(',', '.'));
    return isNaN(n) ? NaN : n;
  }

  function computeFromRows(courseFilter) {
    if (!rawRows || rawRows.length === 0) return FALLBACK_DATA;

    var f1 = rawRows.filter(function (r) {
      var etapa = String(r.etapa_formulario || '');
      var isPiloto = String(r.participou_piloto_2_form || '').trim() === 'Sim';
      var cursoOk = courseFilter === 'ALL' || String(r.curso || '').trim() === courseFilter;
      return etapa.indexOf('1º') === 0 && isPiloto && cursoOk;
    });

    var f2 = rawRows.filter(function (r) {
      var etapa = String(r.etapa_formulario || '');
      var cursoOk = courseFilter === 'ALL' || String(r.curso || '').trim() === courseFilter;
      return etapa.indexOf('2º') === 0 && cursoOk;
    });

    if (f1.length === 0 || f2.length === 0) return FALLBACK_DATA;

    function avgCol(arr, col) {
      var nums = arr.map(function (r) { return parseNumber(r[col]); }).filter(function (n) { return !isNaN(n); });
      if (!nums.length) return 0;
      return nums.reduce(function (a, b) { return a + b; }, 0) / nums.length;
    }

    function pctCol(arr, fn) {
      if (!arr.length) return 0;
      return Number(((arr.filter(fn).length / arr.length) * 100).toFixed(1));
    }

    var intAntes = Number(avgCol(f1, 'nivel_integracao_1_a_5').toFixed(2));
    var intDepois = Number(avgCol(f2, 'nivel_integracao_1_a_5').toFixed(2));
    var satisfacaoMedia = Number(avgCol(f2, 'satisfacao_geral_1_a_5').toFixed(2));

    var satAlta = pctCol(f2, function (r) { return parseNumber(r.satisfacao_geral_1_a_5) >= 4; });
    var satNeutra = pctCol(f2, function (r) { return Math.round(parseNumber(r.satisfacao_geral_1_a_5)) === 3; });
    var satBaixa = pctCol(f2, function (r) { return parseNumber(r.satisfacao_geral_1_a_5) <= 2; });

    var intBaixaAntes = pctCol(f1, function (r) { return parseNumber(r.nivel_integracao_1_a_5) <= 2; });
    var intNeutraAntes = pctCol(f1, function (r) { return Math.round(parseNumber(r.nivel_integracao_1_a_5)) === 3; });
    var intAltaAntes = pctCol(f1, function (r) { return parseNumber(r.nivel_integracao_1_a_5) >= 4; });

    var intBaixaDepois = pctCol(f2, function (r) { return parseNumber(r.nivel_integracao_1_a_5) <= 2; });
    var intNeutraDepois = pctCol(f2, function (r) { return Math.round(parseNumber(r.nivel_integracao_1_a_5)) === 3; });
    var intAltaDepois = pctCol(f2, function (r) { return parseNumber(r.nivel_integracao_1_a_5) >= 4; });

    var habMap = [
      { name: 'Trabalho em Equipe', col: 'hab_trabalho_equipe' },
      { name: 'Comunicação Interdisciplinar', col: 'hab_comunicacao_interdisciplinar' },
      { name: 'Resolução de Problemas', col: 'hab_resolucao_problemas' },
      { name: 'Gestão de Conflitos', col: 'hab_gestao_conflitos' },
      { name: 'Negociação e Liderança', col: 'hab_negociacao_lideranca' }
    ];

    var habilidades = habMap.map(function (h) {
      return {
        name: h.name,
        pct: pctCol(f2, function (r) { return toBoolFlag(r[h.col]); })
      };
    }).sort(function (a, b) { return b.pct - a.pct; });

    var melhoriaCategorias = [
      { label: 'Pequenos ajustes melhoram', match: 'Pequenos ajustes', color: '#63DCFF' },
      { label: 'Não tenho opinião formada', match: 'Não tenho opinião formada', color: '#A855F7' },
      { label: 'Sem melhorias significativas', match: 'Não há necessidade de melhorias', color: '#2DD4BF' },
      { label: 'Melhorias importantes', match: 'melhorias importantes', color: '#FF8A1C' },
      { label: 'Mais tempo para fazer', match: 'Mais tempo', color: '#F43F5E' }
    ];

    var melhoriasSlices = melhoriaCategorias.map(function (mc) {
      return {
        name: mc.label,
        value: pctCol(f2, function (r) {
          return String(r.necessidade_melhorias || '').indexOf(mc.match) !== -1;
        }),
        color: mc.color
      };
    }).filter(function (item) { return item.value > 0; });

    return {
      intAntes: intAntes,
      intDepois: intDepois,
      satisfacaoPct: satAlta,
      satisfacaoMedia: satisfacaoMedia,
      satisfacaoSlices: [
        { name: 'Satisfeitos (Notas 4 e 5)', value: satAlta, color: '#2DD4BF' },
        { name: 'Neutros (Nota 3)', value: satNeutra, color: '#63DCFF' },
        { name: 'Insatisfeitos (Notas 1 e 2)', value: satBaixa, color: '#FF8A1C' }
      ].filter(function (s) { return s.value > 0; }),
      integracaoGrupos: {
        categorias: ['Baixa Integração\n(Notas 1 e 2)', 'Neutra\n(Nota 3)', 'Alta Integração\n(Notas 4 e 5)'],
        antes: [intBaixaAntes, intNeutraAntes, intAltaAntes],
        depois: [intBaixaDepois, intNeutraDepois, intAltaDepois]
      },
      habilidades: habilidades,
      melhoriasSlices: melhoriasSlices
    };
  }

  // Gráfico 1: Rosca (Pizza) Animada — Satisfação Geral
  function makeSatisfacaoPieOption(d, isSpotlight) {
    return {
      backgroundColor: 'transparent',
      animation: true,
      animationType: 'scale',
      animationEasing: 'elasticOut',
      animationDuration: 1000,
      animationDelay: function (idx) { return idx * 140; },
      tooltip: {
        trigger: 'item',
        backgroundColor: '#0F2239',
        borderColor: '#63DCFF',
        textStyle: { color: '#EDF7FF', fontSize: 12 },
        formatter: '<strong>{b}</strong><br/>Participantes: <strong>{c}%</strong>'
      },
      legend: {
        orient: 'vertical',
        right: isSpotlight ? 24 : 8,
        top: 'middle',
        itemWidth: 12,
        itemHeight: 12,
        textStyle: { color: '#EDF7FF', fontSize: isSpotlight ? 13 : 11 }
      },
      series: [
        {
          name: 'Satisfação',
          type: 'pie',
          radius: isSpotlight ? ['46%', '74%'] : ['44%', '72%'],
          center: isSpotlight ? ['34%', '50%'] : ['30%', '50%'],
          avoidLabelOverlap: true,
          itemStyle: {
            borderRadius: 6,
            borderColor: '#0B1C33',
            borderWidth: 2
          },
          label: {
            show: true,
            color: '#EDF7FF',
            fontWeight: 'bold',
            fontSize: isSpotlight ? 13 : 11,
            formatter: '{c}%'
          },
          labelLine: {
            length: isSpotlight ? 14 : 8,
            length2: isSpotlight ? 12 : 8,
            lineStyle: { color: '#63DCFF' }
          },
          data: d.satisfacaoSlices.map(function (s) {
            return {
              name: s.name,
              value: s.value,
              itemStyle: { color: s.color }
            };
          })
        }
      ]
    };
  }

  // Gráfico 2: Barras Agrupadas Animadas — Antes vs. Depois
  function makeIntegracaoBarsOption(d, isSpotlight) {
    var fontSize = isSpotlight ? 12.5 : 10.5;
    return {
      backgroundColor: 'transparent',
      animation: true,
      animationDuration: 950,
      animationEasing: 'cubicOut',
      animationDelay: function (idx) { return idx * 120; },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: '#0F2239',
        borderColor: '#63DCFF',
        textStyle: { color: '#EDF7FF', fontSize: 12 },
        formatter: function (params) {
          var title = params[0].axisValue.replace('\n', ' ');
          return '<strong>' + title + '</strong><br/>' +
            params.map(function (p) { return p.marker + ' ' + p.seriesName + ': <strong>' + p.value + '%</strong>'; }).join('<br/>');
        }
      },
      legend: {
        bottom: 2,
        textStyle: { color: '#EDF7FF', fontSize: isSpotlight ? 12.5 : 11 },
        data: ['Antes do Piloto', 'Depois do Piloto']
      },
      grid: { left: 46, right: 20, top: isSpotlight ? 28 : 22, bottom: isSpotlight ? 54 : 48 },
      xAxis: {
        type: 'category',
        data: d.integracaoGrupos.categorias,
        axisLabel: { color: '#EDF7FF', fontSize: fontSize, interval: 0 },
        axisLine: { lineStyle: { color: '#325D84' } }
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 85,
        axisLabel: { color: '#A9BFD4', fontSize: fontSize, formatter: '{value}%' },
        splitLine: { lineStyle: { color: '#1E426B', type: 'dashed' } }
      },
      series: [
        {
          name: 'Antes do Piloto',
          type: 'bar',
          barMaxWidth: isSpotlight ? 38 : 26,
          itemStyle: { color: '#64748B', borderRadius: [6, 6, 0, 0] },
          label: {
            show: true,
            position: 'top',
            color: '#CBD5E1',
            fontWeight: 'bold',
            fontSize: fontSize,
            formatter: '{c}%'
          },
          data: d.integracaoGrupos.antes
        },
        {
          name: 'Depois do Piloto',
          type: 'bar',
          barMaxWidth: isSpotlight ? 38 : 26,
          itemStyle: { color: '#2DD4BF', borderRadius: [6, 6, 0, 0] },
          label: {
            show: true,
            position: 'top',
            color: '#73F1BD',
            fontWeight: 'bold',
            fontSize: fontSize,
            formatter: '{c}%'
          },
          data: d.integracaoGrupos.depois
        }
      ]
    };
  }

  // Gráfico 3: Barras Horizontais Animadas — Habilidades Desenvolvidas
  function makeHabilidadesBarsOption(d, isSpotlight) {
    var items = d.habilidades.slice().reverse();
    var names = items.map(function (h) { return h.name; });
    var vals = items.map(function (h) { return h.pct; });
    var fontSize = isSpotlight ? 12.5 : 10.5;

    return {
      backgroundColor: 'transparent',
      animation: true,
      animationDuration: 1000,
      animationEasing: 'cubicOut',
      animationDelay: function (idx) { return idx * 110; },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        backgroundColor: '#0F2239',
        borderColor: '#63DCFF',
        textStyle: { color: '#EDF7FF', fontSize: 12 },
        formatter: '<strong>{b}</strong><br/>Desenvolvida por: <strong>{c}%</strong> dos alunos'
      },
      grid: { left: isSpotlight ? 185 : 162, right: 54, top: 12, bottom: 26 },
      xAxis: {
        type: 'value',
        min: 0,
        max: 100,
        axisLabel: { color: '#A9BFD4', fontSize: fontSize, formatter: '{value}%' },
        splitLine: { lineStyle: { color: '#1E426B', type: 'dashed' } }
      },
      yAxis: {
        type: 'category',
        data: names,
        axisLabel: { color: '#EDF7FF', fontSize: fontSize },
        axisLine: { lineStyle: { color: '#325D84' } }
      },
      series: [
        {
          name: 'Alunos (%)',
          type: 'bar',
          barWidth: isSpotlight ? 22 : 15,
          itemStyle: {
            borderRadius: [0, 6, 6, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#0284C7' },
              { offset: 1, color: '#63DCFF' }
            ])
          },
          label: {
            show: true,
            position: 'right',
            color: '#63DCFF',
            fontWeight: 'bold',
            fontSize: fontSize,
            formatter: '{c}%'
          },
          data: vals
        }
      ]
    };
  }

  // Gráfico 4: Pizza Animada — Necessidades de Melhoria
  function makeMelhoriasPieOption(d, isSpotlight) {
    return {
      backgroundColor: 'transparent',
      animation: true,
      animationType: 'expansion',
      animationEasing: 'cubicOut',
      animationDuration: 1050,
      tooltip: {
        trigger: 'item',
        backgroundColor: '#0F2239',
        borderColor: '#63DCFF',
        textStyle: { color: '#EDF7FF', fontSize: 12 },
        formatter: '<strong>{b}</strong><br/>Participantes: <strong>{c}%</strong>'
      },
      legend: {
        orient: 'vertical',
        right: isSpotlight ? 20 : 6,
        top: 'middle',
        itemWidth: 11,
        itemHeight: 11,
        textStyle: { color: '#EDF7FF', fontSize: isSpotlight ? 12.5 : 10.5 }
      },
      series: [
        {
          name: 'Necessidades de Melhoria',
          type: 'pie',
          radius: isSpotlight ? '72%' : '68%',
          center: isSpotlight ? ['33%', '50%'] : ['28%', '50%'],
          itemStyle: {
            borderRadius: 5,
            borderColor: '#0B1C33',
            borderWidth: 2
          },
          label: {
            show: true,
            color: '#EDF7FF',
            fontWeight: 'bold',
            fontSize: isSpotlight ? 12.5 : 10.5,
            formatter: function (p) { return p.value >= 5 ? p.value + '%' : ''; }
          },
          labelLine: {
            length: isSpotlight ? 12 : 7,
            length2: isSpotlight ? 10 : 6,
            lineStyle: { color: '#A9BFD4' }
          },
          data: d.melhoriasSlices.map(function (s) {
            return {
              name: s.name,
              value: s.value,
              itemStyle: { color: s.color }
            };
          })
        }
      ]
    };
  }

  function updateDashboard(courseFilter) {
    var d = computeFromRows(courseFilter || 'ALL');

    var deltaPct = d.intAntes > 0 ? (((d.intDepois - d.intAntes) / d.intAntes) * 100).toFixed(1) : '16.4';
    var kpiInt = document.getElementById('kpi-integracao');
    var kpiIntSub = document.getElementById('kpi-integracao-sub');
    var kpiSat = document.getElementById('kpi-satisfacao');
    var kpiSatSub = document.getElementById('kpi-satisfacao-sub');

    if (kpiInt) kpiInt.textContent = d.intAntes.toFixed(2).replace('.', ',') + ' → ' + d.intDepois.toFixed(2).replace('.', ',');
    if (kpiIntSub) kpiIntSub.textContent = '+' + deltaPct.replace('.', ',') + '% de avanço na média (escala de 1 a 5)';
    if (kpiSat) kpiSat.textContent = d.satisfacaoPct.toFixed(1).replace('.', ',') + '%';
    if (kpiSatSub) kpiSatSub.textContent = 'Avaliaram a experiência com nota 4 ou 5 (Média ' + d.satisfacaoMedia.toFixed(2).replace('.', ',') + ')';

    currentOptions.c1 = makeIntegracaoBarsOption(d, false);
    currentOptions.c2 = makeHabilidadesBarsOption(d, false);
    currentOptions.c3 = makeSatisfacaoPieOption(d, false);
    currentOptions.c4 = makeMelhoriasPieOption(d, false);

    spotlightOptions.c1 = makeIntegracaoBarsOption(d, true);
    spotlightOptions.c2 = makeHabilidadesBarsOption(d, true);
    spotlightOptions.c3 = makeSatisfacaoPieOption(d, true);
    spotlightOptions.c4 = makeMelhoriasPieOption(d, true);

    Object.keys(charts).forEach(function (k) {
      if (charts[k] && currentOptions[k]) {
        charts[k].clear();
        charts[k].setOption(currentOptions[k], true);
      }
    });

    if (spotlightChart && activeSpotlightKey && spotlightOptions[activeSpotlightKey]) {
      spotlightChart.clear();
      spotlightChart.setOption(spotlightOptions[activeSpotlightKey], true);
      spotlightChart.resize();
    }
  }

  var CHART_META = {
    c1: {
      title: '1. Percepção de Integração: Antes vs. Depois',
      subtitle: 'Evolução da percepção de integração entre os cursos do início ao fim do projeto.'
    },
    c2: {
      title: '2. Habilidades Desenvolvidas na Prática (%)',
      subtitle: 'Principais competências desenvolvidas pelos alunos durante as entregas entre turmas.'
    },
    c3: {
      title: '3. Satisfação Geral com a Experiência',
      subtitle: 'Percentual de alunos satisfeitos (notas 4 e 5), neutros (nota 3) e insatisfeitos (notas 1 e 2).'
    },
    c4: {
      title: '4. Necessidades de Melhoria (%)',
      subtitle: 'Avaliação dos alunos sobre a necessidade de ajustes nos próximos projetos integradores.'
    }
  };

  var modalEl = document.getElementById('chart-spotlight-modal');
  var panelEl = document.getElementById('spotlight-panel');
  var closeBtnEl = document.getElementById('spotlight-close-btn');
  var titleEl = document.getElementById('spotlight-title');
  var subtitleEl = document.getElementById('spotlight-subtitle');
  var spotlightChart = null;
  var activeSpotlightKey = null;

  function openChartSpotlight(key) {
    var canvasEl = document.getElementById('spotlight-chart-canvas');
    if (!modalEl || !canvasEl || !spotlightOptions[key] || typeof echarts === 'undefined') return;

    var meta = CHART_META[key];
    activeSpotlightKey = key;

    if (titleEl && meta) titleEl.textContent = meta.title;
    if (subtitleEl && meta) subtitleEl.textContent = meta.subtitle;

    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');

    if (panelEl) {
      panelEl.classList.remove('spotlight-card-anim');
      void panelEl.offsetWidth;
      panelEl.classList.add('spotlight-card-anim');
    }

    if (!spotlightChart) {
      spotlightChart = echarts.init(canvasEl, null, { renderer: 'canvas' });
    }
    if (!spotlightChart) return;

    // Limpa e reaplica para disparar a animação de entrada ao ampliar
    spotlightChart.clear();
    spotlightChart.setOption(spotlightOptions[key], true);
    requestAnimationFrame(function () {
      if (spotlightChart) spotlightChart.resize();
    });

    if (window.triggerGlobalFx) window.triggerGlobalFx(null, null, '#63DCFF', false);
  }

  function closeChartSpotlight() {
    if (!modalEl || !activeSpotlightKey) return;
    activeSpotlightKey = null;
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
  }

  document.querySelectorAll('.chart-trigger-card').forEach(function (card) {
    var key = card.getAttribute('data-chart-key');
    card.addEventListener('click', function () {
      openChartSpotlight(key);
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openChartSpotlight(key);
      }
    });
  });

  if (closeBtnEl) closeBtnEl.addEventListener('click', closeChartSpotlight);
  if (modalEl) {
    modalEl.addEventListener('click', function (e) {
      if (e.target === modalEl) closeChartSpotlight();
    });
  }

  window.addEventListener('resize', function () {
    if (spotlightChart && activeSpotlightKey) spotlightChart.resize();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && activeSpotlightKey) {
      e.stopImmediatePropagation();
      closeChartSpotlight();
    } else if (e.key === 'Escape') {
      window.location.href = '../index.html';
    }
  }, true);

  initCharts();
  updateDashboard('ALL');

  var filterSelect = document.getElementById('filter-curso');
  if (filterSelect) {
    filterSelect.addEventListener('change', function (e) {
      updateDashboard(e.target.value);
      if (window.triggerGlobalFx) window.triggerGlobalFx(null, null, '#63DCFF', false);
    });
  }

  var badgeEl = document.getElementById('data-source-badge');

  if (typeof Papa !== 'undefined') {
    Papa.parse('../data/escola_integradora_dados_compilados_final.csv', {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        if (results && Array.isArray(results.data) && results.data.length > 0) {
          rawRows = results.data;
          updateDashboard(filterSelect ? filterSelect.value : 'ALL');
          if (badgeEl) badgeEl.textContent = 'Dados Atualizados · Offline';
        }
      },
      error: function () {
        if (badgeEl) badgeEl.textContent = 'Base Consolidada · Offline';
      }
    });
  }
})();