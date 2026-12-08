(function () {
  var scene = null;
  var camera = null;
  var renderer = null;
  var starPoints = null;
  var starSpeeds = null;
  var burstPoints = null;
  var burstVelocities = null;
  var burstLife = 0;

  var pointerNorm = { x: 0, y: 0 };
  var pointerSmooth = { x: 0, y: 0 };

  // Apenas brilho luminoso radial suave (sem figura geométrica definida)
  function createGlowTexture() {
    var c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    var ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 64, 64);

    var grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.22, 'rgba(220, 248, 255, 0.85)');
    grad.addColorStop(0.55, 'rgba(99, 220, 255, 0.25)');
    grad.addColorStop(1.0, 'rgba(99, 220, 255, 0.0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);

    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function initStarfieldThree() {
    var canvas = document.getElementById('three-bg-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    var w = window.innerWidth || document.documentElement.clientWidth || 1280;
    var h = window.innerHeight || document.documentElement.clientHeight || 720;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(65, w / Math.max(1, h), 0.1, 1000);
    camera.position.z = 160;

    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'default'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    renderer.setClearColor(0x000000, 0);

    var glowTexture = createGlowTexture();

    var starCount = 460;
    var positions = new Float32Array(starCount * 3);
    var colors = new Float32Array(starCount * 3);
    starSpeeds = new Float32Array(starCount);

    var cCyan = new THREE.Color('#63DCFF');
    var cTeal = new THREE.Color('#2DD4BF');
    var cAmber = new THREE.Color('#FF8A1C');
    var cWhite = new THREE.Color('#EDF7FF');

    for (var i = 0; i < starCount; i++) {
      var i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 480;
      positions[i3 + 1] = (Math.random() - 0.5) * 320;
      positions[i3 + 2] = (Math.random() * 420) - 260;

      // Velocidades variadas para sensação de viagem em profundidade
      starSpeeds[i] = 0.65 + Math.random() * 1.45;

      var pick = Math.random();
      var chosen = pick < 0.55 ? cCyan : (pick < 0.78 ? cWhite : (pick < 0.92 ? cTeal : cAmber));
      colors[i3] = chosen.r;
      colors[i3 + 1] = chosen.g;
      colors[i3 + 2] = chosen.b;
    }

    var starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    var starMat = new THREE.PointsMaterial({
      size: 6.5,
      map: glowTexture,
      alphaTest: 0.01,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    // Brilho de pulso ao interagir
    var burstCount = 50;
    var burstPos = new Float32Array(burstCount * 3);
    burstVelocities = new Float32Array(burstCount * 3);
    for (var b = 0; b < burstCount * 3; b++) {
      burstPos[b] = 9999;
      burstVelocities[b] = 0;
    }

    var burstGeo = new THREE.BufferGeometry();
    burstGeo.setAttribute('position', new THREE.BufferAttribute(burstPos, 3));

    var burstMat = new THREE.PointsMaterial({
      size: 9.5,
      map: glowTexture,
      alphaTest: 0.01,
      color: '#63DCFF',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    burstPoints = new THREE.Points(burstGeo, burstMat);
    scene.add(burstPoints);

    animateStarfield();
  }

  function animateStarfield() {
    requestAnimationFrame(animateStarfield);
    if (!renderer || !scene || !camera) return;

    pointerSmooth.x += (pointerNorm.x - pointerSmooth.x) * 0.05;
    pointerSmooth.y += (pointerNorm.y - pointerSmooth.y) * 0.05;

    if (starPoints && starSpeeds) {
      var posAttr = starPoints.geometry.getAttribute('position');
      var arr = posAttr.array;

      for (var i = 0, s = 0; i < arr.length; i += 3, s++) {
        // Viagem contínua em direção ao observador (+Z)
        arr[i + 2] += starSpeeds[s];
        // Leve deriva lateral acompanhando o movimento da viagem
        arr[i] += pointerSmooth.x * 0.35 * (starSpeeds[s] * 0.6);
        arr[i + 1] -= pointerSmooth.y * 0.25 * (starSpeeds[s] * 0.6);

        // Recicla ao passar pela câmera para manter viagem infinita
        if (arr[i + 2] > 175) {
          arr[i] = (Math.random() - 0.5) * 480;
          arr[i + 1] = (Math.random() - 0.5) * 320;
          arr[i + 2] = -260;
        }
      }

      posAttr.needsUpdate = true;
      starPoints.rotation.z += 0.0004;
    }

    if (burstPoints && burstLife > 0) {
      burstLife = Math.max(0, burstLife - 0.025);
      var bPos = burstPoints.geometry.getAttribute('position');
      var bArr = bPos.array;

      for (var j = 0; j < bArr.length; j += 3) {
        bArr[j] += burstVelocities[j];
        bArr[j + 1] += burstVelocities[j + 1];
        bArr[j + 2] += burstVelocities[j + 2];
      }

      bPos.needsUpdate = true;
      burstPoints.material.opacity = burstLife * 0.85;
    }

    renderer.render(scene, camera);
  }

  function resizeStarfieldThree() {
    if (!renderer || !camera) return;
    var w = window.innerWidth || document.documentElement.clientWidth || 1280;
    var h = window.innerHeight || document.documentElement.clientHeight || 720;
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
  }

  window.triggerGlobalFx = function (clientX, clientY, hexColor) {
    if (!burstPoints || !burstVelocities) return;
    var w = window.innerWidth || 1280;
    var h = window.innerHeight || 720;
    var nx = typeof clientX === 'number' ? ((clientX / w) - 0.5) * 220 : 0;
    var ny = typeof clientY === 'number' ? -((clientY / h) - 0.5) * 140 : 0;

    if (hexColor) {
      burstPoints.material.color.set(hexColor);
    }

    var bPos = burstPoints.geometry.getAttribute('position');
    var bArr = bPos.array;

    for (var i = 0; i < bArr.length; i += 3) {
      bArr[i] = nx;
      bArr[i + 1] = ny;
      bArr[i + 2] = 30;

      var angle = Math.random() * Math.PI * 2;
      var speed = 0.9 + Math.random() * 2.2;
      burstVelocities[i] = Math.cos(angle) * speed;
      burstVelocities[i + 1] = Math.sin(angle) * speed;
      burstVelocities[i + 2] = 0.6 + Math.random() * 1.4;
    }

    bPos.needsUpdate = true;
    burstLife = 1.0;
  };

  function applyViewportGuard() {
    document.documentElement.style.overflowX = 'clip';
    document.documentElement.style.maxWidth = '100%';
    document.body.style.overflowX = 'clip';
    document.body.style.maxWidth = '100%';

    var w = window.innerWidth || document.documentElement.clientWidth || 1280;
    var h = window.innerHeight || document.documentElement.clientHeight || 720;

    var baseFontPx = 16;
    if (w >= 2560 || h >= 1440) {
      baseFontPx = Math.min(24, Math.max(18, Math.round(w / 140)));
    } else if (w >= 1920) {
      baseFontPx = 17;
    } else if (w <= 1366) {
      baseFontPx = 15;
    }
    document.documentElement.style.fontSize = baseFontPx + 'px';

    var containers = document.querySelectorAll('main, section, article, header, footer');
    containers.forEach(function (el) {
      if (!el.style.minWidth) {
        el.style.minWidth = '0';
      }
    });

    resizeStarfieldThree();

    window.dispatchEvent(new CustomEvent('escuderia:viewport-adjusted', {
      detail: { width: w, height: h, fontSize: baseFontPx }
    }));
  }

  function bindFullscreenButton() {
    var btn = document.getElementById('btn-fullscreen');
    if (!btn) return;

    btn.addEventListener('click', function () {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(function () {});
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      }
    });
  }

  window.addEventListener('pointermove', function (e) {
    var w = window.innerWidth || 1280;
    var h = window.innerHeight || 720;
    pointerNorm.x = (e.clientX / w) * 2 - 1;
    pointerNorm.y = (e.clientY / h) * 2 - 1;
  }, { passive: true });

  document.addEventListener('DOMContentLoaded', function () {
    initStarfieldThree();
    applyViewportGuard();
    bindFullscreenButton();
  });

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(applyViewportGuard, 80);
  });

  document.addEventListener('fullscreenchange', function () {
    setTimeout(applyViewportGuard, 120);
  });
})();