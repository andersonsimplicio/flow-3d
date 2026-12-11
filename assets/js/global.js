(function () {
  var scene = null;
  var camera = null;
  var renderer = null;
  var starPoints = null;
  var starSpeeds = null;
  var burstPoints = null;
  var burstVelocities = null;
  var burstLife = 0;
  var destroyerGroup = null;
  var destroyerEngines = [];
  var destroyerState = {
    active: false,
    startTime: 0,
    duration: 16000,
    nextPassAt: 0,
    startPos: null,
    endPos: null,
    bankAngle: 0
  };
  var enterpriseGroup = null;
  var enterpriseEngines = [];
  var enterpriseState = {
    active: false,
    startTime: 0,
    duration: 17000,
    nextPassAt: 0,
    startPos: null,
    endPos: null,
    bankAngle: 0
  };

  var SHIPS_STORAGE_KEY = 'escuderia_bg_ships_enabled';
  var shipsEnabled = true;
  try {
    shipsEnabled = localStorage.getItem(SHIPS_STORAGE_KEY) !== '0';
  } catch (e) {}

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

  function createStarDestroyer(glowTexture) {
    var group = new THREE.Group();
    var engines = [];

    var hullMat = new THREE.MeshPhongMaterial({
      color: 0x263f5c,
      emissive: 0x091729,
      specular: 0x63dcff,
      shininess: 38,
      flatShading: true
    });
    var trimMat = new THREE.MeshPhongMaterial({
      color: 0x192e47,
      emissive: 0x071322,
      specular: 0x63dcff,
      shininess: 30,
      flatShading: true
    });
    var edgeMat = new THREE.LineBasicMaterial({
      color: 0x63dcff,
      transparent: true,
      opacity: 0.24
    });
    var windowMat = new THREE.MeshBasicMaterial({
      color: 0xdff6ff,
      transparent: true,
      opacity: 0.72
    });
    var engineCoreMat = new THREE.MeshBasicMaterial({
      color: 0x9beeff
    });

    // Casco principal em cunha triangular (nariz em +Z, popa em -Z)
    var vNose = [0, 0, 15.5];
    var vTopStern = [0, 1.85, -11.5];
    var vBotStern = [0, -1.2, -11.5];
    var vLeftStern = [-8.6, -0.1, -11.5];
    var vRightStern = [8.6, -0.1, -11.5];

    var hullVerts = new Float32Array([
      // Face superior esquerda
      vNose[0], vNose[1], vNose[2],
      vTopStern[0], vTopStern[1], vTopStern[2],
      vLeftStern[0], vLeftStern[1], vLeftStern[2],
      // Face superior direita
      vNose[0], vNose[1], vNose[2],
      vRightStern[0], vRightStern[1], vRightStern[2],
      vTopStern[0], vTopStern[1], vTopStern[2],
      // Face inferior esquerda
      vNose[0], vNose[1], vNose[2],
      vLeftStern[0], vLeftStern[1], vLeftStern[2],
      vBotStern[0], vBotStern[1], vBotStern[2],
      // Face inferior direita
      vNose[0], vNose[1], vNose[2],
      vBotStern[0], vBotStern[1], vBotStern[2],
      vRightStern[0], vRightStern[1], vRightStern[2],
      // Popa (2 triângulos)
      vTopStern[0], vTopStern[1], vTopStern[2],
      vRightStern[0], vRightStern[1], vRightStern[2],
      vBotStern[0], vBotStern[1], vBotStern[2],
      vTopStern[0], vTopStern[1], vTopStern[2],
      vBotStern[0], vBotStern[1], vBotStern[2],
      vLeftStern[0], vLeftStern[1], vLeftStern[2]
    ]);

    var hullGeo = new THREE.BufferGeometry();
    hullGeo.setAttribute('position', new THREE.BufferAttribute(hullVerts, 3));
    hullGeo.computeVertexNormals();

    var hullMesh = new THREE.Mesh(hullGeo, hullMat);
    group.add(hullMesh);

    if (typeof THREE.EdgesGeometry === 'function' && typeof THREE.LineSegments === 'function') {
      group.add(new THREE.LineSegments(new THREE.EdgesGeometry(hullGeo), edgeMat));
    }

    // Convés escalonado superior
    var deck1 = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.85, 8.2), trimMat);
    deck1.position.set(0, 1.35, -6.2);
    group.add(deck1);

    var deck2 = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.8, 5.4), hullMat);
    deck2.position.set(0, 2.05, -7.2);
    group.add(deck2);

    // Pescoço e ponte de comando em T
    var neck = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.1, 1.7), trimMat);
    neck.position.set(0, 3.1, -8.3);
    group.add(neck);

    var bridge = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.9, 1.25), hullMat);
    bridge.position.set(0, 4.15, -8.3);
    group.add(bridge);

    var bridgeWindow = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.16, 0.12), windowMat);
    bridgeWindow.position.set(0, 4.18, -7.65);
    group.add(bridgeWindow);

    // Domos geradores de escudo defletor sobre a ponte
    var domeGeo = new THREE.SphereGeometry(0.48, 8, 6);
    var leftDome = new THREE.Mesh(domeGeo, trimMat);
    leftDome.position.set(-1.55, 4.82, -8.3);
    group.add(leftDome);

    var rightDome = new THREE.Mesh(domeGeo, trimMat);
    rightDome.position.set(1.55, 4.82, -8.3);
    group.add(rightDome);

    // Propulsores iônicos na popa (3 principais + 2 auxiliares)
    var thrusterSpecs = [
      { x: -2.7, y: 0.1, r: 0.82, glow: 5.2 },
      { x: 0, y: 0.15, r: 0.92, glow: 5.8 },
      { x: 2.7, y: 0.1, r: 0.82, glow: 5.2 },
      { x: -4.8, y: 0.0, r: 0.42, glow: 2.8 },
      { x: 4.8, y: 0.0, r: 0.42, glow: 2.8 }
    ];

    thrusterSpecs.forEach(function (spec) {
      var nozzle = new THREE.Mesh(new THREE.CylinderGeometry(spec.r, spec.r * 1.15, 0.7, 10), trimMat);
      nozzle.rotation.x = Math.PI / 2;
      nozzle.position.set(spec.x, spec.y, -11.55);
      group.add(nozzle);

      var core = new THREE.Mesh(new THREE.CylinderGeometry(spec.r * 0.72, spec.r * 0.72, 0.25, 10), engineCoreMat);
      core.rotation.x = Math.PI / 2;
      core.position.set(spec.x, spec.y, -11.88);
      group.add(core);

      if (typeof THREE.Sprite === 'function' && typeof THREE.SpriteMaterial === 'function') {
        var spriteMat = new THREE.SpriteMaterial({
          map: glowTexture,
          color: 0x63dcff,
          transparent: true,
          opacity: 0.78,
          depthWrite: false,
          blending: THREE.AdditiveBlending
        });
        var sprite = new THREE.Sprite(spriteMat);
        sprite.position.set(spec.x, spec.y, -12.15);
        sprite.scale.set(spec.glow, spec.glow, 1);
        sprite.userData = { baseScale: spec.glow };
        group.add(sprite);
        engines.push(sprite);
      }
    });

    group.visible = false;
    return { group: group, engines: engines };
  }

  function createSenaiHullTexture() {
    var c = document.createElement('canvas');
    c.width = 256;
    c.height = 64;
    var ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 64);

    // Linhas discretas de acabamento técnico no casco
    ctx.strokeStyle = 'rgba(99, 220, 255, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(14, 10);
    ctx.lineTo(242, 10);
    ctx.moveTo(14, 54);
    ctx.lineTo(242, 54);
    ctx.stroke();

    ctx.font = '700 34px "Red Hat Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(223, 246, 255, 0.82)';
    ctx.fillText('SENAI', 128, 33);

    var tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  function createStarTrekShip(glowTexture) {
    var group = new THREE.Group();
    var engines = [];

    var hullMat = new THREE.MeshPhongMaterial({
      color: 0x2c4766,
      emissive: 0x09182b,
      specular: 0x63dcff,
      shininess: 42,
      flatShading: false
    });
    var trimMat = new THREE.MeshPhongMaterial({
      color: 0x1b324d,
      emissive: 0x071322,
      specular: 0x63dcff,
      shininess: 32
    });
    var edgeMat = new THREE.LineBasicMaterial({
      color: 0x63dcff,
      transparent: true,
      opacity: 0.22
    });
    var deflectorMat = new THREE.MeshBasicMaterial({
      color: 0x63dcff,
      transparent: true,
      opacity: 0.85
    });
    var bussardMat = new THREE.MeshBasicMaterial({
      color: 0xff8a1c,
      transparent: true,
      opacity: 0.88
    });
    var warpStripMat = new THREE.MeshBasicMaterial({
      color: 0x63dcff,
      transparent: true,
      opacity: 0.65
    });

    // Disco principal (Seção Saucer em +Z)
    var saucerGeo = new THREE.CylinderGeometry(5.5, 5.8, 0.7, 28);
    var saucer = new THREE.Mesh(saucerGeo, hullMat);
    saucer.position.set(0, 0.9, 5.2);
    group.add(saucer);

    if (typeof THREE.EdgesGeometry === 'function' && typeof THREE.LineSegments === 'function') {
      var saucerRing = new THREE.LineSegments(new THREE.EdgesGeometry(saucerGeo, 28), edgeMat);
      saucerRing.position.copy(saucer.position);
      group.add(saucerRing);
    }

    var upperBridge = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.95, 0.45, 16), trimMat);
    upperBridge.position.set(0, 1.42, 5.2);
    group.add(upperBridge);

    var lowerDome = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 0.95, 0.35, 16), trimMat);
    lowerDome.position.set(0, 0.38, 5.2);
    group.add(lowerDome);

    // Pescoço dorsal inclinado conectando disco ao casco secundário
    var neck = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.75, 2.2), trimMat);
    neck.position.set(0, -0.35, 1.45);
    neck.rotation.x = 0.38;
    group.add(neck);

    // Casco secundário cilíndrico de engenharia
    var secondaryHull = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.2, 9.2, 18), hullMat);
    secondaryHull.rotation.x = Math.PI / 2;
    secondaryHull.position.set(0, -1.65, -2.0);
    group.add(secondaryHull);

    // Prato defletor frontal
    var deflector = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.55, 0.38, 16), deflectorMat);
    deflector.rotation.x = Math.PI / 2;
    deflector.position.set(0, -1.65, 2.68);
    group.add(deflector);

    // Marcação discreta "SENAI" nas duas laterais do casco secundário
    if (typeof THREE.PlaneGeometry === 'function') {
      var senaiTex = createSenaiHullTexture();
      var senaiMat = new THREE.MeshBasicMaterial({
        map: senaiTex,
        transparent: true,
        opacity: 0.86,
        depthWrite: false
      });

      var rightLabel = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.25), senaiMat);
      rightLabel.position.set(1.46, -1.65, -1.85);
      rightLabel.rotation.y = Math.PI / 2;
      group.add(rightLabel);

      var leftLabel = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.25), senaiMat);
      leftLabel.position.set(-1.46, -1.65, -1.85);
      leftLabel.rotation.y = -Math.PI / 2;
      group.add(leftLabel);
    }

    // Pilares angulados e duas naceles de dobra (Warp Nacelles)
    [-1, 1].forEach(function (side) {
      var pylon = new THREE.Mesh(new THREE.BoxGeometry(0.32, 4.5, 1.45), trimMat);
      pylon.position.set(side * 2.25, 0.1, -3.7);
      pylon.rotation.z = -side * 0.68;
      group.add(pylon);

      var nacelle = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.56, 10.6, 14), hullMat);
      nacelle.rotation.x = Math.PI / 2;
      nacelle.position.set(side * 3.7, 1.65, -5.8);
      group.add(nacelle);

      // Coletor Bussard frontal âmbar
      var bussard = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), bussardMat);
      bussard.position.set(side * 3.7, 1.65, -0.5);
      group.add(bussard);

      // Faixa lateral de dobra em ciano
      var warpStrip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 7.2), warpStripMat);
      warpStrip.position.set(side * 4.32, 1.65, -6.0);
      group.add(warpStrip);

      // Brilho discreto na popa da nacele
      if (typeof THREE.Sprite === 'function' && typeof THREE.SpriteMaterial === 'function') {
        var spriteMat = new THREE.SpriteMaterial({
          map: glowTexture,
          color: 0x63dcff,
          transparent: true,
          opacity: 0.7,
          depthWrite: false,
          blending: THREE.AdditiveBlending
        });
        var sprite = new THREE.Sprite(spriteMat);
        sprite.position.set(side * 3.7, 1.65, -11.3);
        sprite.scale.set(3.6, 3.6, 1);
        sprite.userData = { baseScale: 3.6 };
        group.add(sprite);
        engines.push(sprite);
      }
    });

    group.visible = false;
    return { group: group, engines: engines };
  }

  function scheduleNextShipPass(state, group, now, minDelayMs, maxDelayMs) {
    state.active = false;
    state.nextPassAt = now + minDelayMs + Math.random() * (maxDelayMs - minDelayMs);
    if (group) group.visible = false;
  }

  function launchShipPass(state, group, now, scaleMin, scaleRange) {
    if (!group) return;

    var fromLeft = Math.random() < 0.5;
    var depthStart = -185 + Math.random() * 80;
    var depthEnd = depthStart + (Math.random() - 0.5) * 45;
    var yStart = (Math.random() - 0.5) * 140;
    var yEnd = yStart + (Math.random() - 0.5) * 75;
    var xSpan = 310 + Math.abs(depthStart) * 0.55;

    state.startPos = new THREE.Vector3(fromLeft ? -xSpan : xSpan, yStart, depthStart);
    state.endPos = new THREE.Vector3(fromLeft ? xSpan : -xSpan, yEnd, depthEnd);
    state.startTime = now;
    state.duration = 15000 + Math.random() * 6000;
    state.bankAngle = (fromLeft ? -1 : 1) * (0.1 + Math.random() * 0.14);
    state.active = true;

    var shipScale = scaleMin + Math.random() * scaleRange;
    group.scale.set(shipScale, shipScale, shipScale);
    group.position.copy(state.startPos);
    group.lookAt(state.endPos);
    group.rotateZ(state.bankAngle);
    group.visible = true;
  }

  function updateBackgroundShip(state, group, engines, otherState, now, scaleMin, scaleRange) {
    if (!group) return;

    if (!shipsEnabled || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      group.visible = false;
      state.active = false;
      return;
    }

    if (!state.active) {
      if (now >= state.nextPassAt) {
        if (otherState && otherState.active) {
          state.nextPassAt = now + 3500;
          return;
        }
        launchShipPass(state, group, now, scaleMin, scaleRange);
      }
      return;
    }

    var progress = (now - state.startTime) / state.duration;
    if (progress >= 1) {
      scheduleNextShipPass(state, group, now, 18000, 30000);
      return;
    }

    group.position.lerpVectors(state.startPos, state.endPos, progress);
    group.lookAt(state.endPos);
    group.rotateZ(state.bankAngle + Math.sin(progress * Math.PI * 2) * 0.03);

    for (var i = 0; i < engines.length; i++) {
      var sprite = engines[i];
      var pulse = 0.9 + Math.sin(now * 0.012 + i * 1.1) * 0.12;
      var s = sprite.userData.baseScale * pulse;
      sprite.scale.set(s, s, 1);
      sprite.material.opacity = 0.62 + pulse * 0.2;
    }
  }

  function scheduleNextDestroyerPass(now, isInitial) {
    scheduleNextShipPass(
      destroyerState,
      destroyerGroup,
      now,
      isInitial ? 4000 : 18000,
      isInitial ? 7000 : 30000
    );
  }

  function scheduleNextEnterprisePass(now, isInitial) {
    scheduleNextShipPass(
      enterpriseState,
      enterpriseGroup,
      now,
      isInitial ? 14000 : 18000,
      isInitial ? 20000 : 30000
    );
  }

  function updateStarDestroyer(now) {
    updateBackgroundShip(destroyerState, destroyerGroup, destroyerEngines, enterpriseState, now, 0.95, 0.45);
  }

  function updateStarTrekShip(now) {
    updateBackgroundShip(enterpriseState, enterpriseGroup, enterpriseEngines, destroyerState, now, 0.95, 0.4);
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

    // Iluminação dedicada para a silhueta 3D do Star Destroyer ao fundo
    if (typeof THREE.AmbientLight === 'function') {
      scene.add(new THREE.AmbientLight(0x63dcff, 0.55));
    }
    if (typeof THREE.DirectionalLight === 'function') {
      var keyLight = new THREE.DirectionalLight(0xedf7ff, 1.15);
      keyLight.position.set(120, 180, 140);
      scene.add(keyLight);

      var rimLight = new THREE.DirectionalLight(0x2fc0ff, 0.65);
      rimLight.position.set(-140, -60, -120);
      scene.add(rimLight);
    }

    var builtDestroyer = createStarDestroyer(glowTexture);
    destroyerGroup = builtDestroyer.group;
    destroyerEngines = builtDestroyer.engines;
    scene.add(destroyerGroup);
    scheduleNextDestroyerPass(performance.now(), true);

    var builtEnterprise = createStarTrekShip(glowTexture);
    enterpriseGroup = builtEnterprise.group;
    enterpriseEngines = builtEnterprise.engines;
    scene.add(enterpriseGroup);
    scheduleNextEnterprisePass(performance.now(), true);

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

    var now = performance.now();
    updateStarDestroyer(now);
    updateStarTrekShip(now);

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

  function updateShipsButtonUI() {
    var btn = document.getElementById('btn-toggle-ships');
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(shipsEnabled));
    btn.classList.toggle('border-dark-primary', shipsEnabled);
    btn.classList.toggle('text-dark-primary', shipsEnabled);
    btn.classList.toggle('border-dark-outline-variant', !shipsEnabled);
    btn.classList.toggle('text-dark-on-surface', !shipsEnabled);
    btn.classList.toggle('opacity-60', !shipsEnabled);
    btn.title = shipsEnabled ? 'Desativar naves ao fundo (N)' : 'Ativar naves ao fundo (N)';
  }

  function setShipsEnabled(enabled) {
    shipsEnabled = !!enabled;
    try {
      localStorage.setItem(SHIPS_STORAGE_KEY, shipsEnabled ? '1' : '0');
    } catch (e) {}

    if (!shipsEnabled) {
      destroyerState.active = false;
      enterpriseState.active = false;
      if (destroyerGroup) destroyerGroup.visible = false;
      if (enterpriseGroup) enterpriseGroup.visible = false;
    } else {
      var now = performance.now();
      scheduleNextDestroyerPass(now, true);
      scheduleNextEnterprisePass(now, true);
    }

    updateShipsButtonUI();
  }

  function toggleBackgroundShips() {
    setShipsEnabled(!shipsEnabled);
  }

  function bindShipsToggleButton() {
    updateShipsButtonUI();
    var btn = document.getElementById('btn-toggle-ships');
    if (btn) {
      btn.addEventListener('click', toggleBackgroundShips);
    }
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'n' || e.key === 'N') {
      var tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag !== 'input' && tag !== 'textarea') {
        toggleBackgroundShips();
      }
    }
  });

  window.BackgroundShips = {
    isEnabled: function () { return shipsEnabled; },
    enable: function () { setShipsEnabled(true); },
    disable: function () { setShipsEnabled(false); },
    toggle: toggleBackgroundShips
  };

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
    bindShipsToggleButton();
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