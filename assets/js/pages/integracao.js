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

  var tabs = document.querySelectorAll('.pilot-tab');
  var stepCards = document.querySelectorAll('[data-step-card]');

  function setPilotStep(stepIndex) {
    var idx = Number(stepIndex) || 0;
    tabs.forEach(function (tab) {
      var isSelected = Number(tab.getAttribute('data-pilot-step')) === idx;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    });

    stepCards.forEach(function (card) {
      card.classList.toggle('is-highlighted', Number(card.getAttribute('data-step-card')) === idx);
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { setPilotStep(tab.getAttribute('data-pilot-step')); });
  });

  stepCards.forEach(function (card) {
    card.addEventListener('click', function () { setPilotStep(card.getAttribute('data-step-card')); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') window.location.href = '../index.html';
  });
})();