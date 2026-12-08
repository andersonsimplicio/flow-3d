(function () {
  var STORAGE_KEY = 'escuderia_intro_played';

  // Se já foi exibida nesta sessão do navegador, não mostra novamente
  try {
    if (sessionStorage.getItem(STORAGE_KEY) === '1') {
      return;
    }
  } catch (e) {}

  var PIECES = [
    {
      index: '01',
      title: 'INTEGRAÇÃO',
      centerAngle: -90,
      accent: '#2DD4BF',
      tx: 0,
      ty: -155,
      rot: -8,
      delay: '0s'
    },
    {
      index: '02',
      title: 'PLANEJAMENTO',
      centerAngle: -18,
      accent: '#F59E0B',
      tx: 150,
      ty: -52,
      rot: 10,
      delay: '0.25s'
    },
    {
      index: '03',
      title: 'INOVAÇÃO',
      centerAngle: 54,
      accent: '#EF4444',
      tx: 98,
      ty: 132,
      rot: -9,
      delay: '0.5s'
    },
    {
      index: '04',
      title: 'COLABORAÇÃO',
      centerAngle: 126,
      accent: '#3B82F6',
      tx: -98,
      ty: 132,
      rot: 9,
      delay: '0.35s'
    },
    {
      index: '05',
      title: 'RESULTADOS',
      centerAngle: 198,
      accent: '#63DCFF',
      tx: -150,
      ty: -52,
      rot: -10,
      delay: '0.15s'
    }
  ];

  function polarToCartesian(cx, cy, r, deg) {
    var rad = (deg * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  }

  function buildIntroOverlay() {
    var overlay = document.createElement('div');
    overlay.id = 'intro-disc-overlay';
    overlay.className = 'intro-disc-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Abertura Escola Técnica Integradora');

    var stageWrap = document.createElement('div');
    stageWrap.className = 'intro-stage-wrap';

    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 640 640');
    svg.setAttribute('class', 'intro-svg');

    // Onda de choque no clique
    var shock = document.createElementNS(NS, 'circle');
    shock.setAttribute('cx', '320');
    shock.setAttribute('cy', '320');
    shock.setAttribute('r', '210');
    shock.setAttribute('fill', 'none');
    shock.setAttribute('stroke', '#63DCFF');
    shock.setAttribute('stroke-width', '4');
    shock.setAttribute('class', 'intro-shockwave');
    svg.appendChild(shock);

    // Anel externo de travamento do disco
    var outerRing = document.createElementNS(NS, 'circle');
    outerRing.setAttribute('cx', '320');
    outerRing.setAttribute('cy', '320');
    outerRing.setAttribute('r', '302');
    outerRing.setAttribute('fill', 'none');
    outerRing.setAttribute('stroke', '#63DCFF');
    outerRing.setAttribute('stroke-width', '2.5');
    outerRing.setAttribute('stroke-dasharray', '10 6');
    outerRing.setAttribute('class', 'intro-outer-lock-ring');
    svg.appendChild(outerRing);

    var cx = 320;
    var cy = 320;
    var rIn = 122;
    var rOut = 290;
    var halfAngle = 34.2; // Deixa um fino canal técnico entre as fatias unidas

    PIECES.forEach(function (piece) {
      var g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'intro-wedge-group');
      g.style.setProperty('--tx', piece.tx + 'px');
      g.style.setProperty('--ty', piece.ty + 'px');
      g.style.setProperty('--rot', piece.rot + 'deg');
      g.style.setProperty('--float-delay', piece.delay);
      g.style.transform = 'translate(' + piece.tx + 'px, ' + piece.ty + 'px) rotate(' + piece.rot + 'deg) scale(0.95)';

      var a1 = piece.centerAngle - halfAngle;
      var a2 = piece.centerAngle + halfAngle;

      var p1 = polarToCartesian(cx, cy, rIn, a1);
      var p2 = polarToCartesian(cx, cy, rIn, a2);
      var p3 = polarToCartesian(cx, cy, rOut, a1);
      var p4 = polarToCartesian(cx, cy, rOut, a2);

      var d = [
        'M', p1.x.toFixed(2), p1.y.toFixed(2),
        'L', p3.x.toFixed(2), p3.y.toFixed(2),
        'A', rOut, rOut, 0, 0, 1, p4.x.toFixed(2), p4.y.toFixed(2),
        'L', p2.x.toFixed(2), p2.y.toFixed(2),
        'A', rIn, rIn, 0, 0, 0, p1.x.toFixed(2), p1.y.toFixed(2),
        'Z'
      ].join(' ');

      var wedgePath = document.createElementNS(NS, 'path');
      wedgePath.setAttribute('d', d);
      wedgePath.setAttribute('fill', '#0D213A');
      wedgePath.setAttribute('stroke', piece.accent);
      wedgePath.setAttribute('stroke-width', '2.5');
      g.appendChild(wedgePath);

      // Arco de destaque na borda externa da fatia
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

      // Número e Título dentro de cada fatia
      var numPos = polarToCartesian(cx, cy, 178, piece.centerAngle);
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

      var titlePos = polarToCartesian(cx, cy, 224, piece.centerAngle);
      var titleText = document.createElementNS(NS, 'text');
      titleText.setAttribute('x', titlePos.x.toFixed(1));
      titleText.setAttribute('y', titlePos.y.toFixed(1));
      titleText.setAttribute('text-anchor', 'middle');
      titleText.setAttribute('dominant-baseline', 'central');
      titleText.setAttribute('fill', '#EDF7FF');
      titleText.setAttribute('font-family', 'sans-serif');
      titleText.setAttribute('font-weight', 'bold');
      titleText.setAttribute('font-size', '14');
      titleText.setAttribute('letter-spacing', '1.2');
      titleText.textContent = piece.title;
      g.appendChild(titleText);

      svg.appendChild(g);
    });

    stageWrap.appendChild(svg);

    // Botão central com a Logo
    var centerBtn = document.createElement('button');
    centerBtn.type = 'button';
    centerBtn.id = 'intro-logo-trigger';
    centerBtn.className = 'intro-center-trigger';
    centerBtn.setAttribute('aria-label', 'Integrar os cursos e iniciar apresentação');
    centerBtn.innerHTML = '<img src="assets/img/logo.png" alt="Escuderia Full Tech" class="w-full h-full object-contain pointer-events-none">';
    stageWrap.appendChild(centerBtn);

    overlay.appendChild(stageWrap);

    // Legenda orientativa abaixo do conjunto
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

      // Une as 5 partes no centro
      overlay.classList.add('is-assembling');

      // Após o encaixe completo (1.15s), dissolve para revelar o disco real
      setTimeout(function () {
        overlay.classList.add('is-finished');
        setTimeout(function () {
          if (overlay && overlay.parentNode) {
            overlay.parentNode.removeChild(overlay);
          }
        }, 600);
      }, 1180);
    }

    centerBtn.addEventListener('click', triggerAssembly);
    centerBtn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerAssembly(e);
      }
    });
  }

  // Atalho opcional de ensaio: Shift + R limpa a flag da sessão e recarrega a abertura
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