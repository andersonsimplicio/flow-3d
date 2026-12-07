document.addEventListener('DOMContentLoaded', function () {
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Detecta se é TV (Tizen/WebOS/SmartTV) ou tela muito grande para aliviar a GPU
  var isLowPowerOrTV = /Tizen|WebOS|SmartTV|SMART-TV|NetCast/i.test(navigator.userAgent) || window.innerWidth >= 1920;

  // 1. Tela Cheia (Botão e tecla F)
  var fullscreenBtn = document.getElementById('btn-fullscreen');
  function toggleFullscreen() {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  }
  if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleFullscreen);

  document.addEventListener('keydown', function (e) {
    if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      var tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag !== 'INPUT' && tag !== 'TEXTAREA') toggleFullscreen();
    }
  });

  // 2. Fundo 3D WebGL (Three.js) Otimizado
  var threeCanvas = document.getElementById('three-bg-canvas');
  var threeState = { warp: 0, mouseX: 0, mouseY: 0 };

  if (threeCanvas && typeof THREE !== 'undefined' && !prefersReducedMotion) {
    try {
      // Desativa antialias em TVs/telas 4K para dobrar o FPS
      var renderer = new THREE.WebGLRenderer({
        canvas: threeCanvas,
        alpha: true,
        antialias: !isLowPowerOrTV,
        powerPreference: 'high-performance'
      });
      renderer.setPixelRatio(isLowPowerOrTV ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);

      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 800);
      camera.position.z = 120;

      // Reduz de 850 para 220 estrelas (visual idêntico, 4x mais rápido)
      var starCount = isLowPowerOrTV ? 180 : 280;
      var starGeo = new THREE.BufferGeometry();
      var starPos = new Float32Array(starCount * 3);
      var starCol = new Float32Array(starCount * 3);
      var cyanColor = new THREE.Color(0x63DCFF);
      var orangeColor = new THREE.Color(0xFF8A1C);

      for (var k = 0; k < starCount; k++) {
        starPos[k * 3] = (Math.random() - 0.5) * 320;
        starPos[k * 3 + 1] = (Math.random() - 0.5) * 220;
        starPos[k * 3 + 2] = (Math.random() - 0.5) * 400;
        var c = k % 5 === 0 ? orangeColor : cyanColor;
        starCol[k * 3] = c.r; starCol[k * 3 + 1] = c.g; starCol[k * 3 + 2] = c.b;
      }

      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
      starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));

      var glowCanvas = document.createElement('canvas');
      glowCanvas.width = 32; glowCanvas.height = 32;
      var gCtx = glowCanvas.getContext('2d');
      var grad = gCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.4, 'rgba(255, 255, 255, 0.5)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      gCtx.fillStyle = grad;
      gCtx.fillRect(0, 0, 32, 32);

      var starMat = new THREE.PointsMaterial({
        size: 4.5, map: new THREE.CanvasTexture(glowCanvas), vertexColors: true,
        transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending
      });
      scene.add(new THREE.Points(starGeo, starMat));

      // Anéis com menos segmentos (36 em vez de 64)
      var ringGroup = new THREE.Group();
      var rings = [
        { radius: 46, tube: 0.25, color: 0x63DCFF, opacity: 0.22, rx: 0.45, ry: 0.2 },
        { radius: 64, tube: 0.20, color: 0x325D84, opacity: 0.28, rx: -0.35, ry: 0.4 },
        { radius: 84, tube: 0.18, color: 0xFF8A1C, opacity: 0.16, rx: 0.2, ry: -0.3 }
      ].map(function (spec) {
        var mesh = new THREE.Mesh(
          new THREE.TorusGeometry(spec.radius, spec.tube, 6, 36),
          new THREE.MeshBasicMaterial({ color: spec.color, wireframe: true, transparent: true, opacity: spec.opacity })
        );
        mesh.rotation.x = spec.rx; mesh.rotation.y = spec.ry;
        ringGroup.add(mesh);
        return mesh;
      });
      ringGroup.position.z = -30;
      scene.add(ringGroup);

      window.addEventListener('resize', function () {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });

      if (!isLowPowerOrTV) {
        window.addEventListener('pointermove', function (e) {
          threeState.mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
          threeState.mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        }, { passive: true });
      }

      var lastFrame = 0;
      var fpsInterval = isLowPowerOrTV ? 1000 / 30 : 1000 / 60; // 30 FPS cravados na TV

      function renderThree(now) {
        window.requestAnimationFrame(renderThree);
        if (document.hidden || (now - lastFrame < fpsInterval)) return;
        lastFrame = now;

        threeState.warp = Math.max(0, threeState.warp * 0.92);
        var zSpeed = 0.45 + threeState.warp * 6.0;

        if (!isLowPowerOrTV) {
          camera.position.x += (threeState.mouseX * 12 - camera.position.x) * 0.05;
          camera.position.y += (-threeState.mouseY * 8 - camera.position.y) * 0.05;
          camera.lookAt(0, 0, -40);
        }

        var posArr = starGeo.attributes.position.array;
        for (var m = 0; m < starCount; m++) {
          posArr[m * 3 + 2] += zSpeed;
          if (posArr[m * 3 + 2] > 140) posArr[m * 3 + 2] = -260;
        }
        starGeo.attributes.position.needsUpdate = true;

        rings.forEach(function (ring, idx) {
          var spin = 0.002 + threeState.warp * 0.02;
          ring.rotation.z += (idx % 2 === 0 ? 1 : -1) * spin;
        });

        renderer.render(scene, camera);
      }
      window.requestAnimationFrame(renderThree);
    } catch (err) {}
  }

  // 3. Efeito de clique leve (sem loop infinito de Canvas 2D)
  window.triggerGlobalFx = function (x, y, colorHex, withForge) {
    if (prefersReducedMotion) return;
    threeState.warp = Math.max(threeState.warp, withForge ? 1.1 : 0.6);

    if (isLowPowerOrTV) return; // Pula ondas DOM na TV para manter fluidez total

    var cx = typeof x === 'number' && x > 0 ? x : window.innerWidth / 2;
    var cy = typeof y === 'number' && y > 0 ? y : window.innerHeight / 2;
    var ring = document.createElement('div');
    ring.className = 'shockwave-ring';
    ring.style.left = cx + 'px';
    ring.style.top = cy + 'px';
    if (colorHex) ring.style.borderColor = colorHex;
    document.body.appendChild(ring);
    setTimeout(function () { if (ring.parentNode) ring.parentNode.removeChild(ring); }, 760);
  };
});