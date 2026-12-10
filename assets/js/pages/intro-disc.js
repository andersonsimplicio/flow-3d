(function () {
  var STORAGE_KEY = 'escuderia_intro_played';

  try {
    if (sessionStorage.getItem(STORAGE_KEY) === '1') {
      return;
    }
  } catch (e) {}

  var PIECES = [
    {
      index: '01',
      title: 'COLABORAÇÃO',
      centerAngle: -90,
      accent: '#1D4ED8',
      tx: 0,
      ty: -135,
      rot: -6,
      delay: '0s'
    },
    {
      index: '02',
      title: 'INOVAÇÃO',
      centerAngle: -18,
      accent: '#DC2626',
      tx: 132,
      ty: -44,
      rot: 7,
      delay: '0.2s'
    },
    {
      index: '03',
      title: 'INTEGRAÇÃO',
      centerAngle: 54,
      accent: '#16A34A',
      tx: 84,
      ty: 115,
      rot: -7,
      delay: '0.4s'
    },
    {
      index: '04',
      title: 'PLANEJAMENTO',
      centerAngle: 126,
      accent: '#F59E0B',
      tx: -84,
      ty: 115,
      rot: 7,
      delay: '0.3s'
    },
    {
      index: '05',
      title: 'RESULTADOS',
      centerAngle: 198,
      accent: '#63DCFF',
      tx: -132,
      ty: -44,
      rot: -7,
      delay: '0.1s'
    }
  ];

  function polarToCartesian(cx, cy, r, deg) {
    var rad = (deg * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  }

  function buildWedgePath(cx, cy, rIn, rOut, a1, a2) {
    var p1 = polarToCartesian(cx, cy, rIn, a1);
    var p2 = polarToCartesian(cx, cy, rIn, a2);
    var p3 = polarToCartesian(cx, cy, rOut, a1);
    var p4 = polarToCartesian(cx, cy, rOut, a2);

    return [
      'M', p1.x.toFixed(2), p1.y.toFixed(2),
      'L', p3.x.toFixed(2), p3.y.toFixed(2),
      'A', rOut, rOut, 0, 0, 1, p4.x.toFixed(2), p4.y.toFixed(2),
      'L', p2.x.toFixed(2), p2.y.toFixed(2),
      'A', rIn, rIn, 0, 0, 0, p1.x.toFixed(2), p1.y.toFixed(2),
      'Z'
    ].join(' ');
  }

  function buildIntroOverlay() {
    var overlay = document.createElement('div');
    overlay.id = 'intro-disc-overlay';
    overlay.className = 'intro-disc-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Abertura Escola Técnica Integradora');

    var particlesLayer = document.createElement('div');
    particlesLayer.className = 'intro-particles-layer';
    particlesLayer.setAttribute('aria-hidden', 'true');

    var pColors = ['#63DCFF', '#2DD4BF', '#F59E0B', '#EDF7FF', '#3B82F6'];
    var particleCount = 36;

    for (var pIdx = 0; pIdx < particleCount; pIdx++) {
      var dot = document.createElement('span');
      dot.className = 'intro-particle';

      var angle = (pIdx / particleCount) * Math.PI * 2 + (pIdx % 3) * 0.18;
      var radius = 175 + ((pIdx * 37) % 240);
      var px = Math.round(Math.cos(angle) * radius);
      var py = Math.round(Math.sin(angle) * radius * 0.72);
      var size = 4 + (pIdx % 5) * 2;
      var dur = (3.2 + (pIdx % 6) * 0.55).toFixed(2) + 's';
      var delay = ((pIdx % 8) * -0.45).toFixed(2) + 's';
      var alpha = (0.45 + (pIdx % 4) * 0.14).toFixed(2);

      dot.style.setProperty('--px', px + 'px');
      dot.style.setProperty('--py', py + 'px');
      dot.style.setProperty('--p-size', size + 'px');
      dot.style.setProperty('--p-color', pColors[pIdx % pColors.length]);
      dot.style.setProperty('--p-dur', dur);
      dot.style.setProperty('--p-delay', delay);
      dot.style.setProperty('--p-alpha', alpha);

      particlesLayer.appendChild(dot);
    }

    overlay.appendChild(particlesLayer);

    var stageWrap = document.createElement('div');
    stageWrap.className = 'intro-stage-wrap';

    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 640 640');
    svg.setAttribute('class', 'intro-svg');

    var defs = document.createElementNS(NS, 'defs');
    var bevelGrad = document.createElementNS(NS, 'linearGradient');
    bevelGrad.setAttribute('id', 'wedge3dSurface');
    bevelGrad.setAttribute('x1', '0%');
    bevelGrad.setAttribute('y1', '0%');
    bevelGrad.setAttribute('x2', '100%');
    bevelGrad.setAttribute('y2', '100%');

    var stop1 = document.createElementNS(NS, 'stop');
    stop1.setAttribute('offset', '0%');
    stop1.setAttribute('stop-color', '#183A61');
    var stop2 = document.createElementNS(NS, 'stop');
    stop2.setAttribute('offset', '60%');
    stop2.setAttribute('stop-color', '#0D213A');
    var stop3 = document.createElementNS(NS, 'stop');
    stop3.setAttribute('offset', '100%');
    stop3.setAttribute('stop-color', '#071222');

    bevelGrad.appendChild(stop1);
    bevelGrad.appendChild(stop2);
    bevelGrad.appendChild(stop3);
    defs.appendChild(bevelGrad);
    svg.appendChild(defs);

    var shock = document.createElementNS(NS, 'circle');
    shock.setAttribute('cx', '320');
    shock.setAttribute('cy', '320');
    shock.setAttribute('r', '210');
    shock.setAttribute('fill', 'none');
    shock.setAttribute('stroke', '#63DCFF');
    shock.setAttribute('stroke-width', '4');
    shock.setAttribute('class', 'intro-shockwave');
    svg.appendChild(shock);

    var outerRing = document.createElementNS(NS, 'circle');
    outerRing.setAttribute('cx', '320');
    outerRing.setAttribute('cy', '320');
    outerRing.setAttribute('r', '298');
    outerRing.setAttribute('fill', 'none');
    outerRing.setAttribute('stroke', '#63DCFF');
    outerRing.setAttribute('stroke-width', '2.5');
    outerRing.setAttribute('stroke-dasharray', '10 6');
    outerRing.setAttribute('class', 'intro-outer-lock-ring');
    svg.appendChild(outerRing);

    var cx = 320;
    var cy = 320;
    var rIn = 122;
    var rOut = 288;
    var halfAngle = 35.2;

    PIECES.forEach(function (piece) {
      var g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'intro-wedge-group');
      g.style.setProperty('--tx', piece.tx + 'px');
      g.style.setProperty('--ty', piece.ty + 'px');
      g.style.setProperty('--rot', piece.rot + 'deg');
      g.style.setProperty('--float-delay', piece.delay);

      var a1 = piece.centerAngle - halfAngle;
      var a2 = piece.centerAngle + halfAngle;

      var basePath = document.createElementNS(NS, 'path');
      basePath.setAttribute('d', buildWedgePath(cx + 3, cy + 5, rIn, rOut, a1, a2));
      basePath.setAttribute('fill', '#050E1A');
      basePath.setAttribute('opacity', '0.85');
      g.appendChild(basePath);

      var wedgePath = document.createElementNS(NS, 'path');
      wedgePath.setAttribute('d', buildWedgePath(cx, cy, rIn, rOut, a1, a2));
      wedgePath.setAttribute('fill', 'url(#wedge3dSurface)');
      wedgePath.setAttribute('stroke', piece.accent);
      wedgePath.setAttribute('stroke-width', '2.5');
      g.appendChild(wedgePath);

      var innerBevel = document.createElementNS(NS, 'path');
      innerBevel.setAttribute('d', buildWedgePath(cx, cy, rIn + 4, rOut - 4, a1 + 0.8, a2 - 0.8));
      innerBevel.setAttribute('fill', 'none');
      innerBevel.setAttribute('stroke', 'rgba(237, 247, 255, 0.16)');
      innerBevel.setAttribute('stroke-width', '1.2');
      g.appendChild(innerBevel);

      var arcOuter1 = polarToCartesian(cx, cy, rOut - 6, a1 + 2);
      var arcOuter2 = polarToCartesian(cx, cy, rOut - 6, a2 - 2);
      var arcD = [
        'M', arcOuter1.x.toFixed(2), arcOuter1.y.toFixed(2),
        'A', rOut - 6, rOut - 6, 0, 0, 1, arcOuter2.x.toFixed(2), arcOuter2.y.toFixed(2)
      ].join(' ');
      var arcLine = document.createElementNS(NS, 'path');
      arcLine.setAttribute('d', arcD);
      arcLine.setAttribute('fill', 'none');
      arcLine.setAttribute('stroke', piece.accent);
      arcLine.setAttribute('stroke-width', '4');
      arcLine.setAttribute('stroke-linecap', 'round');
      g.appendChild(arcLine);

      var numPos = polarToCartesian(cx, cy, 176, piece.centerAngle);
      var numText = document.createElementNS(NS, 'text');
      numText.setAttribute('x', numPos.x.toFixed(1));
      numText.setAttribute('y', numPos.y.toFixed(1));
      numText.setAttribute('text-anchor', 'middle');
      numText.setAttribute('dominant-baseline', 'central');
      numText.setAttribute('fill', piece.accent);
      numText.setAttribute('font-family', 'monospace');
      numText.setAttribute('font-weight', 'bold');
      numText.setAttribute('font-size', '18');
      numText.textContent = piece.index;
      g.appendChild(numText);

      var titlePos = polarToCartesian(cx, cy, 222, piece.centerAngle);
      var titleText = document.createElementNS(NS, 'text');
      titleText.setAttribute('x', titlePos.x.toFixed(1));
      titleText.setAttribute('y', titlePos.y.toFixed(1));
      titleText.setAttribute('text-anchor', 'middle');
      titleText.setAttribute('dominant-baseline', 'central');
      titleText.setAttribute('fill', '#EDF7FF');
      titleText.setAttribute('font-family', 'sans-serif');
      titleText.setAttribute('font-weight', 'bold');
      titleText.setAttribute('font-size', '13.5');
      titleText.setAttribute('letter-spacing', '1.1');
      titleText.textContent = piece.title;
      g.appendChild(titleText);

      svg.appendChild(g);
    });

    stageWrap.appendChild(svg);

    var centerBtn = document.createElement('button');
    centerBtn.type = 'button';
    centerBtn.id = 'intro-logo-trigger';
    centerBtn.className = 'intro-center-trigger';
    centerBtn.setAttribute('aria-label', 'Integrar os cursos e iniciar apresentação');
    centerBtn.innerHTML = '<img src="assets/img/logo.png" alt="Escuderia Full Tech" class="w-full h-full object-contain pointer-events-none">';
    stageWrap.appendChild(centerBtn);

    overlay.appendChild(stageWrap);

    var caption = document.createElement('div');
    caption.className = 'intro-caption px-4 space-y-1.5';
    caption.innerHTML =
      '<span class="inline-block px-3 py-1 rounded-full bg-dark-primary/15 border border-dark-primary/40 font-mono text-xs md:text-sm uppercase tracking-widest text-dark-primary">SENAI · Escola Técnica Integradora</span>' +
      '<p class="font-headline text-lg md:text-2xl text-dark-on-surface">Clique no escudo central para integrar os pilares</p>';
    overlay.appendChild(caption);

    document.body.appendChild(overlay);

    var isTriggered = false;

    function triggerAssembly(e) {
      if (isTriggered) return;
      isTriggered = true;

      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch (err) {}

      if (window.triggerGlobalFx) {
        var cxPos = e && typeof e.clientX === 'number' ? e.clientX : window.innerWidth / 2;
        var cyPos = e && typeof e.clientY === 'number' ? e.clientY : window.innerHeight / 2;
        window.triggerGlobalFx(cxPos, cyPos, '#63DCFF');
      }

      overlay.classList.add('is-assembling');

      setTimeout(function () {
        overlay.classList.add('is-locking');
      }, 1950);

      setTimeout(function () {
        overlay.classList.add('is-finished');
        setTimeout(function () {
          if (overlay && overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
          }
        }, 520);
      }, 2350);
    }

    centerBtn.addEventListener('click', triggerAssembly);
    centerBtn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerAssembly(e);
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.shiftKey && (e.key === 'R' || e.key === 'r')) {
      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch (err) {}
      window.location.reload();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildIntroOverlay);
  } else {
    buildIntroOverlay();
  }
})();