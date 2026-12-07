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

  var DASHBOARD_PRESETS = {
    ALL: {
      nAntes: 113,
      nDepois: 52,
      intAntes: 3.39,
      intDepois: 3.94,
      satisfacaoPct: 73.1,
      satisfacaoMedia: 4.02,
      assimetriaPp: 35.9,
      satFornecedor: 95.2,
      satCliente: 59.3,
      cronogramaPct: 75.0,
      likertAntes: { n1: 9.7, n2: 11.5, n3: 31.9, n4: 27.4, n5: 19.5 },
      likertDepois: { n1: 5.8, n2: 7.7, n3: 19.2, n4: 42.3, n5: 25.0 },
      skills: [
        { name: 'Trabalho em Equipe', antes: 69.0, depois: 80.8 },
        { name: 'Comunicação Interdisciplinar', antes: 42.5, depois: 46.2 },
        { name: 'Gestão de Conflitos', antes: 11.5, depois: 34.6 },
        { name: 'Negociação e Liderança', antes: 38.9, depois: 25.0 },
        { name: 'Resolução de Problemas', antes: 60.2, depois: 38.5 }
      ],
      assimetria: [
        { metric: 'Tempo Adequado\npara Entregas', cli: 74.1, forn: 81.0 },
        { metric: 'Percepção de Integração\n(Notas 4 ou 5)', cli: 44.4, forn: 95.2 },
        { metric: 'Satisfação Geral\n(Notas 4 ou 5)', cli: 59.3, forn: 95.2 }
      ]
    }
  };

  var HEATMAP_COURSES = ['Eletrotécnica\n(n=18)', 'Alimentos\n(n=14)', 'Confeitaria Noite\n(n=12)', 'Panificação\n(n=8)'];
  var HEATMAP_GARGALOS = ['Comunicação /\nAlinhamento', 'Sem grandes\ndificuldades', 'Prazos /\nHorários', 'Clareza na\nOrdem Serviço', 'Falta de\nInsumos'];
  var HEATMAP_DATA = [
    [0, 0, 50], [1, 0, 44], [2, 0, 6],  [3, 0, 0],  [4, 0, 0],
    [0, 1, 36], [1, 1, 21], [2, 1, 21], [3, 1, 21], [4, 1, 0],
    [0, 2, 17], [1, 2, 25], [2, 2, 42], [3, 2, 8],  [4, 2, 8],
    [0, 3, 25], [1, 3, 38], [2, 3, 12], [3, 3, 12], [4, 3, 12]
  ];

  var charts = {};
  var rawRows = [];
  var currentOptions = {};
  var spotlightOptions = {};

  function initCharts() {
    if (typeof echarts === 'undefined') return;
    var el1 = document.getElementById('chart-integracao');
    var el2 = document.getElementById('chart-habilidades');
    var el3 = document.getElementById('chart-assimetria');
    var el4 = document.getElementById('chart-gargalos');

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
    if (!rawRows || rawRows.length === 0) return DASHBOARD_PRESETS.ALL;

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

    if (f1.length === 0 || f2.length === 0) return DASHBOARD_PRESETS.ALL;

    function avgCol(arr, col) {
      var nums = arr.map(function (r) { return parseNumber(r[col]); }).filter(function (n) { return !isNaN(n); });
      if (!nums.length) return 0;
      return nums.reduce(function (a, b) { return a + b; }, 0) / nums.length;
    }

    function pctCol(arr, fn) {
      if (!arr.length) return 0;
      var c = arr.filter(fn).length;
      return (c / arr.length) * 100;
    }

    function likertDist(arr) {
      var counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
      var total = 0;
      arr.forEach(function (r) {
        var v = Math.round(parseNumber(r.nivel_integracao_1_a_5));
        if (v >= 1 && v <= 5) {
          counts[v] += 1;
          total += 1;
        }
      });
      if (!total) return { n1: 0, n2: 0, n3: 0, n4: 0, n5: 0 };
      return {
        n1: Number(((counts[1] / total) * 100).toFixed(1)),
        n2: Number(((counts[2] / total) * 100).toFixed(1)),
        n3: Number(((counts[3] / total) * 100).toFixed(1)),
        n4: Number(((counts[4] / total) * 100).toFixed(1)),
        n5: Number(((counts[5] / total) * 100).toFixed(1))
      };
    }

    var cli = f2.filter(function (r) { return String(r.papel_turma || '').trim() === 'Cliente'; });
    var forn = f2.filter(function (r) { return String(r.papel_turma || '').trim() === 'Fornecedor'; });

    var intAntes = avgCol(f1, 'nivel_integracao_1_a_5');
    var intDepois = avgCol(f2, 'nivel_integracao_1_a_5');
    var satisfacaoPct = pctCol(f2, function (r) { return parseNumber(r.satisfacao_geral_1_a_5) >= 4; });
    var satisfacaoMedia = avgCol(f2, 'satisfacao_geral_1_a_5');
    var satCli = pctCol(cli, function (r) { return parseNumber(r.satisfacao_geral_1_a_5) >= 4; });
    var satForn = pctCol(forn, function (r) { return parseNumber(r.satisfacao_geral_1_a_5) >= 4; });
    var cronogramaPct = pctCol(f2, function (r) {
      return String(r.avaliacao_duracao_2_form || '').indexOf('Adequado') === 0;
    });

    var habMap = [
      { label: 'Trabalho em Equipe', col: 'hab_trabalho_equipe' },
      { label: 'Comunicação Interdisciplinar', col: 'hab_comunicacao_interdisciplinar' },
      { label: 'Gestão de Conflitos', col: 'hab_gestao_conflitos' },
      { label: 'Negociação e Liderança', col: 'hab_negociacao_lideranca' },
      { label: 'Resolução de Problemas', col: 'hab_resolucao_problemas' }
    ];

    var skills = habMap.map(function (h) {
      return {
        name: h.label,
        antes: Number(pctCol(f1, function (r) { return toBoolFlag(r[h.col]); }).toFixed(1)),
        depois: Number(pctCol(f2, function (r) { return toBoolFlag(r[h.col]); }).toFixed(1))
      };
    });

    var assimetria = [
      {
        metric: 'Tempo Adequado\npara Entregas',
        cli: Number(pctCol(cli, function (r) { return String(r.avaliacao_duracao_2_form || '').indexOf('Adequado') === 0; }).toFixed(1)),
        forn: Number(pctCol(forn, function (r) { return String(r.avaliacao_duracao_2_form || '').indexOf('Adequado') === 0; }).toFixed(1))
      },
      {
        metric: 'Percepção de Integração\n(Notas 4 ou 5)',
        cli: Number(pctCol(cli, function (r) { return parseNumber(r.nivel_integracao_1_a_5) >= 4; }).toFixed(1)),
        forn: Number(pctCol(forn, function (r) { return parseNumber(r.nivel_integracao_1_a_5) >= 4; }).toFixed(1))
      },
      {
        metric: 'Satisfação Geral\n(Notas 4 ou 5)',
        cli: Number(satCli.toFixed(1)),
        forn: Number(satForn.toFixed(1))
      }
    ];

    return {
      nAntes: f1.length,
      nDepois: f2.length,
      intAntes: Number(intAntes.toFixed(2)),
      intDepois: Number(intDepois.toFixed(2)),
      satisfacaoPct: Number(satisfacaoPct.toFixed(1)),
      satisfacaoMedia: Number(satisfacaoMedia.toFixed(2)),
      assimetriaPp: Number((satForn - satCli).toFixed(1)),
      satFornecedor: Number(satForn.toFixed(1)),
      satCliente: Number(satCli.toFixed(1)),
      cronogramaPct: Number(cronogramaPct.toFixed(1)),
      likertAntes: likertDist(f1),
      likertDepois: likertDist(f2),
      skills: skills,
      assimetria: assimetria
    };
  }

  function makeLikertOption(d, isSpotlight) {
    var a1 = d.likertAntes.n1, a2 = d.likertAntes.n2, a3 = d.likertAntes.n3, a4 = d.likertAntes.n4, a5 = d.likertAntes.n5;
    var p1 = d.likertDepois.n1, p2 = d.likertDepois.n2, p3 = d.likertDepois.n3, p4 = d.likertDepois.n4, p5 = d.likertDepois.n5;

    var barW = isSpotlight ? 36 : 24;
    var lblSize = isSpotlight ? 11.5 : 10;
    var axisSize = isSpotlight ? 12 : 10.5;
    var minThreshold = isSpotlight ? 7.5 : 11;

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: '#0F2239',
        borderColor: '#63DCFF',
        textStyle: { color: '#EDF7FF', fontSize: 12 },
        formatter: function (params) {
          var raw = params.data && params.data.rawPct !== undefined ? params.data.rawPct : Math.abs(params.value).toFixed(1);
          return '<strong>' + params.name + '</strong><br/>' + params.seriesName + ': <strong>' + raw + '%</strong>';
        }
      },
      legend: {
        bottom: 2,
        textStyle: { color: '#A9BFD4', fontSize: isSpotlight ? 12 : 11 },
        data: ['Nota 1 (Isolado)', 'Nota 2', 'Nota 3 (Neutro)', 'Nota 4', 'Nota 5 (Integrado)']
      },
      grid: { left: 105, right: 86, top: isSpotlight ? 24 : 16, bottom: isSpotlight ? 52 : 46 },
      xAxis: {
        type: 'value',
        min: -60,
        max: 78,
        axisLabel: {
          color: '#A9BFD4',
          fontSize: axisSize,
          formatter: function (v) { return Math.abs(v) + '%'; }
        },
        splitLine: { lineStyle: { color: '#1E426B', type: 'dashed' } }
      },
      yAxis: {
        type: 'category',
        data: ['Antes\n(n=' + d.nAntes + ')', 'Depois\n(n=' + d.nDepois + ')'],
        axisLabel: { color: '#EDF7FF', fontSize: axisSize, fontWeight: 'bold' },
        axisLine: { lineStyle: { color: '#325D84' } }
      },
      series: [
        {
          name: 'Nota 1 (Isolado)',
          type: 'bar',
          stack: 'likert',
          barWidth: barW,
          itemStyle: { color: '#E11D48' },
          label: {
            show: true,
            position: 'inside',
            color: '#FFFFFF',
            fontSize: lblSize,
            fontWeight: 'bold',
            formatter: function (p) { return p.data.rawPct >= minThreshold ? p.data.rawPct + '%' : ''; }
          },
          data: [{ value: -a1, rawPct: a1 }, { value: -p1, rawPct: p1 }]
        },
        {
          name: 'Nota 2',
          type: 'bar',
          stack: 'likert',
          barWidth: barW,
          itemStyle: { color: '#FB7185' },
          label: {
            show: true,
            position: 'inside',
            color: '#07111F',
            fontSize: lblSize,
            fontWeight: 'bold',
            formatter: function (p) { return p.data.rawPct >= minThreshold ? p.data.rawPct + '%' : ''; }
          },
          data: [{ value: -a2, rawPct: a2 }, { value: -p2, rawPct: p2 }]
        },
        {
          name: 'Nota 3 (Neutro)',
          type: 'bar',
          stack: 'likert',
          barWidth: barW,
          itemStyle: { color: '#94A3B8' },
          label: {
            show: true,
            position: 'inside',
            color: '#07111F',
            fontSize: lblSize,
            fontWeight: 'bold',
            formatter: function (p) { return p.data.rawPct >= minThreshold ? p.data.rawPct + '%' : ''; }
          },
          data: [{ value: -a3, rawPct: a3 }, { value: -p3, rawPct: p3 }]
        },
        {
          name: 'Nota 4',
          type: 'bar',
          stack: 'likert',
          barWidth: barW,
          itemStyle: { color: '#2DD4BF' },
          label: {
            show: true,
            position: 'inside',
            color: '#07111F',
            fontSize: lblSize,
            fontWeight: 'bold',
            formatter: function (p) { return p.data.rawPct >= minThreshold ? p.data.rawPct + '%' : ''; }
          },
          data: [{ value: a4, rawPct: a4 }, { value: p4, rawPct: p4 }]
        },
        {
          name: 'Nota 5 (Integrado)',
          type: 'bar',
          stack: 'likert',
          barWidth: barW,
          itemStyle: { color: '#0D9488' },
          label: {
            show: true,
            position: 'right',
            color: '#73F1BD',
            fontWeight: 'bold',
            fontSize: isSpotlight ? 12 : 10.5,
            formatter: function (params) {
              var totalAlta = params.dataIndex === 0 ? (a4 + a5) : (p4 + p5);
              return totalAlta.toFixed(1) + '% alta';
            }
          },
          data: [{ value: a5, rawPct: a5 }, { value: p5, rawPct: p5 }]
        }
      ]
    };
  }

  function makeSkillsOption(d, isSpotlight) {
    var skillNames = d.skills.map(function (s) { return s.name; }).reverse();
    var skillAntes = d.skills.map(function (s) { return s.antes; }).reverse();
    var skillDepois = d.skills.map(function (s) { return s.depois; }).reverse();

    var dumbbellLines = skillNames.map(function (_, idx) {
      return [{ coord: [skillAntes[idx], idx] }, { coord: [skillDepois[idx], idx] }];
    });

    var symSize = isSpotlight ? 14 : 10;
    var lblSize = isSpotlight ? 11.5 : 10;
    var axisSize = isSpotlight ? 12 : 10.5;

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: '#0F2239',
        borderColor: '#63DCFF',
        textStyle: { color: '#EDF7FF', fontSize: 12 },
        formatter: function (params) {
          if (!params.value || !Array.isArray(params.value)) return params.name;
          var idx = params.value[1];
          var diff = (skillDepois[idx] - skillAntes[idx]).toFixed(1);
          var sgn = diff > 0 ? '+' : '';
          return '<strong>' + skillNames[idx] + '</strong><br/>' +
            params.seriesName + ': <strong>' + params.value[0] + '%</strong><br/>' +
            'Variação: <strong>' + sgn + diff + ' p.p.</strong>';
        }
      },
      legend: {
        bottom: 2,
        textStyle: { color: '#A9BFD4', fontSize: isSpotlight ? 12 : 11 },
        data: ['Expectativa (Antes)', 'Realidade (Depois)']
      },
      grid: { left: 165, right: 52, top: isSpotlight ? 22 : 14, bottom: isSpotlight ? 50 : 46 },
      xAxis: {
        type: 'value',
        min: 0,
        max: 100,
        axisLabel: { color: '#A9BFD4', fontSize: axisSize, formatter: '{value}%' },
        splitLine: { lineStyle: { color: '#1E426B', type: 'dashed' } }
      },
      yAxis: {
        type: 'category',
        data: skillNames,
        axisLabel: { color: '#EDF7FF', fontSize: axisSize },
        axisLine: { lineStyle: { color: '#325D84' } }
      },
      series: [
        {
          name: 'Expectativa (Antes)',
          type: 'scatter',
          symbolSize: symSize,
          itemStyle: { color: '#94A3B8' },
          markLine: { silent: true, symbol: 'none', lineStyle: { color: '#63DCFF', width: isSpotlight ? 2.5 : 2 }, data: dumbbellLines },
          label: { show: true, position: 'top', distance: isSpotlight ? 7 : 5, color: '#CBD5E1', fontSize: lblSize, formatter: function (p) { return p.value[0] + '%'; } },
          data: skillAntes.map(function (v, i) { return [v, i]; })
        },
        {
          name: 'Realidade (Depois)',
          type: 'scatter',
          symbolSize: symSize + 1,
          itemStyle: { color: '#38BDF8' },
          label: {
            show: true,
            position: 'bottom',
            distance: isSpotlight ? 7 : 5,
            color: '#63DCFF',
            fontWeight: 'bold',
            fontSize: lblSize,
            formatter: function (p) {
              var diff = (p.value[0] - skillAntes[p.value[1]]).toFixed(1);
              var sgn = diff > 0 ? '+' : '';
              return p.value[0] + '% (' + sgn + diff + ')';
            }
          },
          data: skillDepois.map(function (v, i) { return [v, i]; })
        }
      ]
    };
  }

  function makeAsymmetryOption(d, isSpotlight) {
    var asymLabels = d.assimetria.map(function (a) { return a.metric; });
    var asymCli = d.assimetria.map(function (a) { return a.cli; });
    var asymForn = d.assimetria.map(function (a) { return a.forn; });

    var asymLines = asymLabels.map(function (_, idx) {
      return [{ coord: [asymCli[idx], idx] }, { coord: [asymForn[idx], idx] }];
    });

    var symSize = isSpotlight ? 14 : 11;
    var lblSize = isSpotlight ? 11.5 : 10;
    var axisSize = isSpotlight ? 12 : 10.5;

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        backgroundColor: '#0F2239',
        borderColor: '#63DCFF',
        textStyle: { color: '#EDF7FF', fontSize: 12 },
        formatter: function (params) {
          if (!params.value || !Array.isArray(params.value)) return params.name;
          var idx = params.value[1];
          var gap = (asymForn[idx] - asymCli[idx]).toFixed(1);
          return '<strong>' + asymLabels[idx].replace('\n', ' ') + '</strong><br/>' +
            params.seriesName + ': <strong>' + params.value[0] + '%</strong><br/>' +
            'Gap Fornecedor vs. Cliente: <strong>+' + gap + ' p.p.</strong>';
        }
      },
      legend: {
        bottom: 2,
        textStyle: { color: '#A9BFD4', fontSize: isSpotlight ? 12 : 11 },
        data: ['Cliente (Solicitante)', 'Fornecedor (Executor)']
      },
      grid: { left: 155, right: 56, top: isSpotlight ? 24 : 18, bottom: isSpotlight ? 50 : 46 },
      xAxis: {
        type: 'value',
        min: 30,
        max: 108,
        axisLabel: { color: '#A9BFD4', fontSize: axisSize, formatter: '{value}%' },
        splitLine: { lineStyle: { color: '#1E426B', type: 'dashed' } }
      },
      yAxis: {
        type: 'category',
        data: asymLabels,
        axisLabel: { color: '#EDF7FF', fontSize: axisSize },
        axisLine: { lineStyle: { color: '#325D84' } }
      },
      series: [
        {
          name: 'Cliente (Solicitante)',
          type: 'scatter',
          symbolSize: symSize,
          itemStyle: { color: '#FF8A1C' },
          markLine: { silent: true, symbol: 'none', lineStyle: { color: '#F59E0B', width: isSpotlight ? 2.5 : 2, type: 'dashed' }, data: asymLines },
          label: { show: true, position: 'top', distance: isSpotlight ? 7 : 5, color: '#FF9F38', fontWeight: 'bold', fontSize: lblSize, formatter: function (p) { return p.value[0] + '%'; } },
          data: asymCli.map(function (v, i) { return [v, i]; })
        },
        {
          name: 'Fornecedor (Executor)',
          type: 'scatter',
          symbolSize: symSize + 1,
          itemStyle: { color: '#14B8A6' },
          label: {
            show: true,
            position: 'bottom',
            distance: isSpotlight ? 7 : 5,
            color: '#73F1BD',
            fontWeight: 'bold',
            fontSize: lblSize,
            formatter: function (p) {
              var gap = (p.value[0] - asymCli[p.value[1]]).toFixed(1);
              return p.value[0] + '% (Gap +' + gap + ')';
            }
          },
          data: asymForn.map(function (v, i) { return [v, i]; })
        }
      ]
    };
  }

  function makeHeatmapOption(isSpotlight) {
    var lblSize = isSpotlight ? 13 : 10.5;
    var axisSize = isSpotlight ? 11.5 : 9.5;

    return {
      backgroundColor: 'transparent',
      tooltip: {
        position: 'top',
        backgroundColor: '#0F2239',
        borderColor: '#63DCFF',
        textStyle: { color: '#EDF7FF', fontSize: 12 },
        formatter: function (params) {
          var cName = HEATMAP_COURSES[3 - params.value[1]].replace('\n', ' ');
          var gName = HEATMAP_GARGALOS[params.value[0]].replace('\n', ' ');
          return '<strong>' + cName + '</strong><br/>' + gName + ': <strong>' + params.value[2] + '%</strong>';
        }
      },
      grid: { left: 115, right: 20, top: isSpotlight ? 16 : 10, bottom: isSpotlight ? 58 : 50 },
      xAxis: {
        type: 'category',
        data: HEATMAP_GARGALOS,
        axisLabel: { color: '#EDF7FF', fontSize: axisSize, interval: 0 },
        splitArea: { show: false }
      },
      yAxis: {
        type: 'category',
        data: HEATMAP_COURSES.slice().reverse(),
        axisLabel: { color: '#EDF7FF', fontSize: isSpotlight ? 12 : 10 },
        splitArea: { show: false }
      },
      visualMap: {
        min: 0,
        max: 50,
        show: false,
        inRange: { color: ['#0C1D34', '#1E3A5F', '#D97706', '#DC2626'] }
      },
      series: [
        {
          name: 'Gargalo (%)',
          type: 'heatmap',
          data: HEATMAP_DATA.map(function (item) {
            return [item[0], 3 - item[1], item[2]];
          }),
          itemStyle: { borderColor: '#07111F', borderWidth: 2, borderRadius: 4 },
          label: {
            show: true,
            color: '#FFFFFF',
            fontWeight: 'bold',
            fontSize: lblSize,
            formatter: function (p) { return p.value[2] + '%'; }
          }
        }
      ]
    };
  }

  function updateDashboard(courseFilter) {
    var d = computeFromRows(courseFilter || 'ALL');

    var deltaPct = d.intAntes > 0 ? (((d.intDepois - d.intAntes) / d.intAntes) * 100).toFixed(1) : '16.2';
    var kpiInt = document.getElementById('kpi-integracao');
    var kpiIntSub = document.getElementById('kpi-integracao-sub');
    var kpiSat = document.getElementById('kpi-satisfacao');
    var kpiSatSub = document.getElementById('kpi-satisfacao-sub');
    var kpiAss = document.getElementById('kpi-assimetria');
    var kpiAssSub = document.getElementById('kpi-assimetria-sub');
    var kpiCro = document.getElementById('kpi-cronograma');
    var subBase = document.getElementById('sub-base-label');

    if (kpiInt) kpiInt.textContent = d.intAntes.toFixed(2).replace('.', ',') + ' → ' + d.intDepois.toFixed(2).replace('.', ',');
    if (kpiIntSub) kpiIntSub.textContent = '+' + deltaPct.replace('.', ',') + '% na média (escala 1–5)';
    if (kpiSat) kpiSat.textContent = d.satisfacaoPct.toFixed(1).replace('.', ',') + '%';
    if (kpiSatSub) kpiSatSub.textContent = 'Avaliaram com nota 4 ou 5 (Média ' + d.satisfacaoMedia.toFixed(2).replace('.', ',') + ')';

    var sign = d.assimetriaPp >= 0 ? '+' : '';
    if (kpiAss) kpiAss.textContent = sign + d.assimetriaPp.toFixed(1).replace('.', ',') + ' p.p.';
    if (kpiAssSub) kpiAssSub.textContent = 'Fornecedor (' + d.satFornecedor.toFixed(1).replace('.', ',') + '%) vs. Cliente (' + d.satCliente.toFixed(1).replace('.', ',') + '%)';
    if (kpiCro) kpiCro.textContent = d.cronogramaPct.toFixed(1).replace('.', ',') + '%';

    if (subBase) {
      subBase.textContent =
        'Base Pareada (4 Cursos Piloto: Eletrotécnica, Alimentos, Confeitaria Noite e Panificação) · Antes (n=' +
        d.nAntes + ') vs. Depois (n=' + d.nDepois + ')';
    }

    currentOptions.c1 = makeLikertOption(d, false);
    currentOptions.c2 = makeSkillsOption(d, false);
    currentOptions.c3 = makeAsymmetryOption(d, false);
    currentOptions.c4 = makeHeatmapOption(false);

    spotlightOptions.c1 = makeLikertOption(d, true);
    spotlightOptions.c2 = makeSkillsOption(d, true);
    spotlightOptions.c3 = makeAsymmetryOption(d, true);
    spotlightOptions.c4 = makeHeatmapOption(true);

    Object.keys(charts).forEach(function (k) {
      if (charts[k] && currentOptions[k]) {
        charts[k].setOption(currentOptions[k], true);
      }
    });

    if (spotlightChart && activeSpotlightKey && spotlightOptions[activeSpotlightKey]) {
      spotlightChart.setOption(spotlightOptions[activeSpotlightKey], true);
      spotlightChart.resize();
    }
  }

  var CHART_META = {
    c1: {
      title: '1. Deslocamento da Percepção de Integração (Likert)',
      subtitle: 'Comparação entre isolamento (notas 1–2) e integração alta (notas 4–5) antes e depois do piloto.'
    },
    c2: {
      title: '2. Gap de Habilidades: Expectativa vs. Prática',
      subtitle: 'Diferença em pontos percentuais (p.p.) entre expectativa inicial e desenvolvimento real.'
    },
    c3: {
      title: '3. Assimetria de Experiência: Cliente vs. Fornecedor',
      subtitle: 'Comparação entre turmas executoras (Fornecedor) e solicitantes (Cliente).'
    },
    c4: {
      title: '4. Mapa de Calor: Gargalos por Curso (%)',
      subtitle: 'Percentual de respostas por gargalo operacional em cada turma do piloto.'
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
    Papa.parse('../data/escola_integradora_dados_compilados.csv', {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        if (results && Array.isArray(results.data) && results.data.length > 0) {
          rawRows = results.data;
          updateDashboard(filterSelect ? filterSelect.value : 'ALL');
          if (badgeEl) badgeEl.textContent = 'CSV Carregado · Offline';
        }
      },
      error: function () {
        if (badgeEl) badgeEl.textContent = 'Base Consolidada · Offline';
      }
    });
  }
})();