document.addEventListener('DOMContentLoaded', function () {
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  // 2. Canvas 2D de Partículas e Faíscas de Forja
  var fxCanvas = document.getElementById('bg-fx-canvas');
  var forgeCanvas = document.getElementById('forge-fx-canvas');
  var ctx = fxCanvas ? fxCanvas.getContext('2d') : null;
  var forgeCtx = forgeCanvas ? forgeCanvas.getContext('2d') : null;
  var particles = [], sparks = [], forgeSparks = [], forgeFlashes = [];
  var boostLevel = 0;

  function resize2d() {
    if (fxCanvas) { fxCanvas.width = window.innerWidth; fxCanvas.height = window.innerHeight; }
    if (forgeCanvas) { forgeCanvas.width = window.innerWidth; forgeCanvas.height = window.innerHeight; }
  }

  if (fxCanvas && !prefersReducedMotion) {
    resize2d();
    for (var i = 0; i < 42; i++) {
      particles.push({
        x: Math.random() * fxCanvas.width,
        y: Math.random() * fxCanvas.height,
        vx: 0.35 + Math.random() * 0.85,
        vy: -0.15 + Math.random() * 0.3,
        size: 1.2 + Math.random() * 2.2,
        color: i % 4 === 0 ? '255, 138, 28' : '99, 220, 255',
        alpha: 0.25 + Math.random() * 0.45
      });
    }
  }

  window.triggerGlobalFx = function (x, y, colorHex, withForge) {
    if (prefersReducedMotion) return;
    var cx = typeof x === 'number' && x > 0 ? x : window.innerWidth / 2;
    var cy = typeof y === 'number' && y > 0 ? y : window.innerHeight / 2;

    var ring = document.createElement('div');
    ring.className = 'shockwave-ring';
    ring.style.left = cx + 'px';
    ring.style.top = cy + 'px';
    if (colorHex) ring.style.borderColor = colorHex;
    document.body.appendChild(ring);
    setTimeout(function () { if (ring.parentNode) ring.parentNode.removeChild(ring); }, 780);

    boostLevel = 1;
    threeState.warp = Math.max(threeState.warp, withForge ? 1.2 : 0.65);

    if (withForge && forgeCtx) {
      forgeFlashes.push({ x: cx, y: cy, radius: 14, maxRadius: 68, life: 1 });
      for (var i = 0; i < 44; i++) {
        var angle = Math.random() * Math.PI * 2;
        var speed = 3.2 + Math.random() * 11.5;
        var isHeavy = i % 5 === 0;
        forgeSparks.push({
          x: cx, y: cy, prevX: cx, prevY: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (1.8 + Math.random() * 2.8),
          gravity: isHeavy ? 0.34 : 0.24 + Math.random() * 0.12,
          drag: isHeavy ? 0.985 : 0.968 + Math.random() * 0.015,
          life: 1,
          decay: isHeavy ? 0.014 + Math.random() * 0.01 : 0.02 + Math.random() * 0.022,
          width: isHeavy ? 2.6 : 1.3 + Math.random() * 1.4
        });
      }
    }

    var rgb = colorHex === '#FF8A1C' || colorHex === '#F59E0B' ? '255, 138, 28' : '99, 220, 255';
    for (var s = 0; s < 18; s++) {
      var a = (Math.PI * 2 * s) / 18 + (Math.random() * 0.25);
      var sp = 2.4 + Math.random() * 4.6;
      sparks.push({
        x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
        life: 1, decay: 0.024 + Math.random() * 0.02, size: 1.8 + Math.random() * 2.2,
        rgb: s % 3 === 0 ? '255, 138, 28' : rgb
      });
    }
  };

  function animate2d() {
    if (prefersReducedMotion) return;
    if (ctx && fxCanvas) {
      ctx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
      boostLevel = Math.max(0, boostLevel * 0.94);
      var speedMult = 1 + boostLevel * 5.5;

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx * speedMult; p.y += p.vy * speedMult;
        if (p.x > fxCanvas.width + 20) p.x = -20;
        if (p.y < -20) p.y = fxCanvas.height + 20;
        if (p.y > fxCanvas.height + 20) p.y = -20;

        if (boostLevel > 0.12) {
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(' + p.color + ', ' + (p.alpha * 0.75) + ')';
          ctx.lineWidth = p.size * 0.85;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * speedMult * 6, p.y - p.vy * speedMult * 6);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.fillStyle = 'rgba(' + p.color + ', ' + p.alpha + ')';
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (var j = sparks.length - 1; j >= 0; j--) {
        var s = sparks[j];
        s.x += s.vx; s.y += s.vy; s.vx *= 0.96; s.vy *= 0.96; s.life -= s.decay;
        if (s.life <= 0) { sparks.splice(j, 1); continue; }
        ctx.beginPath();
        ctx.fillStyle = 'rgba(' + s.rgb + ', ' + s.life + ')';
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (forgeCtx && forgeCanvas) {
      forgeCtx.clearRect(0, 0, forgeCanvas.width, forgeCanvas.height);
      if (forgeFlashes.length > 0 || forgeSparks.length > 0) {
        forgeCtx.save();
        forgeCtx.globalCompositeOperation = 'lighter';
        for (var f = forgeFlashes.length - 1; f >= 0; f--) {
          var fl = forgeFlashes[f];
          fl.radius += (fl.maxRadius - fl.radius) * 0.25;
          fl.life -= 0.085;
          if (fl.life <= 0) { forgeFlashes.splice(f, 1); continue; }
          var fGrad = forgeCtx.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, fl.radius);
          fGrad.addColorStop(0, 'rgba(255, 250, 224, ' + (fl.life * 0.9) + ')');
          fGrad.addColorStop(0.35, 'rgba(255, 165, 38, ' + (fl.life * 0.55) + ')');
          fGrad.addColorStop(1, 'rgba(255, 90, 10, 0)');
          forgeCtx.fillStyle = fGrad;
          forgeCtx.beginPath();
          forgeCtx.arc(fl.x, fl.y, fl.radius, 0, Math.PI * 2);
          forgeCtx.fill();
        }
        forgeCtx.lineCap = 'round';
        for (var k = forgeSparks.length - 1; k >= 0; k--) {
          var fs = forgeSparks[k];
          fs.prevX = fs.x; fs.prevY = fs.y;
          fs.vx *= fs.drag; fs.vy = fs.vy * fs.drag + fs.gravity;
          fs.x += fs.vx; fs.y += fs.vy; fs.life -= fs.decay;
          if (fs.life <= 0) { forgeSparks.splice(k, 1); continue; }
          var col = fs.life > 0.72 ? '255, 248, 214' : fs.life > 0.42 ? '255, 192, 56' : fs.life > 0.18 ? '255, 108, 20' : '210, 46, 12';
          forgeCtx.strokeStyle = 'rgba(' + col + ', ' + Math.min(1, fs.life * 1.15) + ')';
          forgeCtx.lineWidth = fs.width * (0.45 + fs.life * 0.55);
          forgeCtx.beginPath();
          forgeCtx.moveTo(fs.prevX, fs.prevY);
          forgeCtx.lineTo(fs.x, fs.y);
          forgeCtx.stroke();
        }
        forgeCtx.restore();
      }
    }
    window.requestAnimationFrame(animate2d);
  }
  if (!prefersReducedMotion) window.requestAnimationFrame(animate2d);

  // 3. Fundo 3D WebGL (Three.js)
  var threeCanvas = document.getElementById('three-bg-canvas');
  var threeState = { warp: 0, targetFov: 60, mouseX: 0, mouseY: 0 };

  if (threeCanvas && typeof THREE !== 'undefined' && !prefersReducedMotion) {
    try {
      var renderer = new THREE.WebGLRenderer({ canvas: threeCanvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight);

      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 120;

      var starCount = 400;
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
      glowCanvas.width = 64; glowCanvas.height = 64;
      var gCtx = glowCanvas.getContext('2d');
      var grad = gCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.25, 'rgba(255, 255, 255, 0.85)');
      grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.25)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      gCtx.fillStyle = grad;
      gCtx.fillRect(0, 0, 64, 64);

      var starMat = new THREE.PointsMaterial({
        size: 4.2, map: new THREE.CanvasTexture(glowCanvas), vertexColors: true,
        transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending
      });
      scene.add(new THREE.Points(starGeo, starMat));

      var ringGroup = new THREE.Group();
      var rings = [
        { radius: 46, tube: 0.25, color: 0x63DCFF, opacity: 0.22, rx: 0.45, ry: 0.2 },
        { radius: 64, tube: 0.20, color: 0x325D84, opacity: 0.28, rx: -0.35, ry: 0.4 },
        { radius: 84, tube: 0.18, color: 0xFF8A1C, opacity: 0.16, rx: 0.2, ry: -0.3 }
      ].map(function (spec) {
        var mesh = new THREE.Mesh(
          new THREE.TorusGeometry(spec.radius, spec.tube, 8, 64),
          new THREE.MeshBasicMaterial({ color: spec.color, wireframe: true, transparent: true, opacity: spec.opacity })
        );
        mesh.rotation.x = spec.rx; mesh.rotation.y = spec.ry;
        ringGroup.add(mesh);
        return mesh;
      });
      ringGroup.position.z = -30;
      scene.add(ringGroup);

      window.addEventListener('resize', function () {
        resize2d();
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });

      window.addEventListener('pointermove', function (e) {
        threeState.mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        threeState.mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      });

      function renderThree() {
        threeState.warp = Math.max(0, threeState.warp * 0.945);
        var zSpeed = 0.35 + threeState.warp * 6.8;

        camera.fov += (threeState.targetFov - camera.fov) * 0.08;
        camera.updateProjectionMatrix();
        camera.position.x += (threeState.mouseX * 14 - camera.position.x) * 0.05;
        camera.position.y += (-threeState.mouseY * 10 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, -40);

        var posArr = starGeo.attributes.position.array;
        for (var m = 0; m < starCount; m++) {
          posArr[m * 3 + 2] += zSpeed;
          if (posArr[m * 3 + 2] > 140) posArr[m * 3 + 2] = -260;
        }
        starGeo.attributes.position.needsUpdate = true;

        rings.forEach(function (ring, idx) {
          var spin = 0.002 + threeState.warp * 0.025;
          ring.rotation.z += (idx % 2 === 0 ? 1 : -1) * spin;
          ring.rotation.x += spin * 0.35;
        });

        renderer.render(scene, camera);
        window.requestAnimationFrame(renderThree);
      }
      window.requestAnimationFrame(renderThree);
    } catch (err) {}
  }

  document.addEventListener('pointerdown', function (e) {
    if (!e.target.closest('button') && !e.target.closest('.puzzle-wedge')) {
      window.triggerGlobalFx(e.clientX, e.clientY, '#63DCFF', false);
    }
  });
});