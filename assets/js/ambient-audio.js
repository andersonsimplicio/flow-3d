(function () {
  var AUDIO_SRC = (typeof window !== 'undefined' && window.location && window.location.pathname.indexOf('/pages/') !== -1)
    ? '../assets/audio/choral-chambers.mp3'
    : 'assets/audio/choral-chambers.mp3';
  var TARGET_VOLUME = 0.35; // Volume um pouco mais alto para TV touch (ajuste entre 0.25 e 0.5)

  var audioEl = null;
  var isPlaying = false;
  var fadeTimer = null;

  function ensureAudio() {
    if (audioEl) return audioEl;
    audioEl = new Audio(AUDIO_SRC);
    audioEl.loop = true;
    audioEl.preload = 'auto';
    audioEl.volume = 0;
    return audioEl;
  }

  function fadeTo(targetVol, durationMs, onComplete) {
    var el = ensureAudio();
    clearInterval(fadeTimer);

    var startVol = el.volume;
    var startTime = performance.now();

    fadeTimer = setInterval(function () {
      var elapsed = performance.now() - startTime;
      var progress = Math.min(1, elapsed / durationMs);
      el.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * progress));

      if (progress >= 1) {
        clearInterval(fadeTimer);
        if (typeof onComplete === 'function') onComplete();
      }
    }, 30);
  }

  function start() {
    var el = ensureAudio();
    el.play().then(function () {
      isPlaying = true;
      fadeTo(TARGET_VOLUME, 1000);
      updateButtonUI();
    }).catch(function () {
      isPlaying = false;
      updateButtonUI();
    });
  }

  function stop() {
    if (!audioEl) return;
    isPlaying = false;
    fadeTo(0, 600, function () {
      audioEl.pause();
    });
    updateButtonUI();
  }

  function toggle() {
    if (isPlaying) {
      stop();
    } else {
      start();
    }
  }

  function updateButtonUI() {
    var btn = document.getElementById('btn-ambient-audio');
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(isPlaying));
    btn.classList.toggle('border-dark-primary', isPlaying);
    btn.classList.toggle('text-dark-primary', isPlaying);
    btn.title = isPlaying ? 'Pausar música (M)' : 'Ativar música (M)';
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'm' || e.key === 'M') {
      var tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag !== 'input' && tag !== 'textarea') {
        toggle();
      }
    }
  });

  window.AmbientAudio = {
    toggle: toggle,
    start: start,
    stop: stop
  };

  document.addEventListener('DOMContentLoaded', function () {
    ensureAudio();
    var btn = document.getElementById('btn-ambient-audio');
    if (btn) {
      btn.addEventListener('click', function () {
        AmbientAudio.toggle();
      });
    }
  });
})();