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

  function attachImageFallback(img, fallbackText, subText) {
    if (!img) return;
    img.addEventListener('error', function () {
      img.style.display = 'none';
      var box = img.parentElement;
      if (!box || box.querySelector('.integracao-img-placeholder')) return;

      var ph = document.createElement('div');
      ph.className = 'integracao-img-placeholder integracao-photo-fallback';
      ph.style.display = 'flex';
      ph.innerHTML =
        '<span>' + fallbackText + '</span>' +
        (subText ? '<small>' + subText + '</small>' : '');
      box.appendChild(ph);
    });
  }

  function initImageFallbacks() {
    attachImageFallback(
      document.getElementById('foto-demandante'),
      'Foto: Técnico em Alimentos',
      'assets/img/integracao/alimentos-laboratorio.jpg'
    );
    attachImageFallback(
      document.getElementById('foto-solucionadora'),
      'Foto: Técnico em Eletrotécnica',
      'assets/img/integracao/eletrotecnica-painel.jpg'
    );
    attachImageFallback(
      document.getElementById('foto-aprendizado'),
      'Foto',
      ''
    );
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      window.location.href = '../index.html';
    }
  });

  drawBackdropDisc();
  initImageFallbacks();
})();