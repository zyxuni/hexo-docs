/* Reuses Stellar's configured built-in Hero renderer; no extra CDN or plugin required. */
(() => {
  'use strict';
  if (window.zyxuinBackground) return;
  window.zyxuinBackground = true;
  const scriptUrl = document.currentScript.src;
  const canvas = document.getElementById('welcome-effect');
  const configElement = document.getElementById('welcome-effect-config');
  if (!canvas || !configElement) return;
  const settings = JSON.parse(configElement.textContent);
  if (document.body.classList.contains('welcome-page')) {
    document.body.style.setProperty('--welcome-background', settings.background);
  } else if (settings.background) {
    document.body.style.setProperty('--reading-background', settings.background);
  }
  if (!settings.enabled) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = { x: 0.5, y: 0.5, active: false };
  let renderer, frame = 0, last = 0, elapsed = 0, lastPaint = 0;
  function resize() {
    // Cap resolution to control GPU work, especially on mobile devices.
    const ratio = Math.min(devicePixelRatio || 1, 0.75);
    renderer?.resize({width: innerWidth * ratio, height: innerHeight * ratio}, 1);
    renderer?.render(elapsed, pointer);
  }
  function draw(now) {
    elapsed += Math.min(now - (last || now), 50);
    last = now;
    if (now - lastPaint >= 33) {
      renderer.render(elapsed, pointer);
      lastPaint = now;
    }
    frame = requestAnimationFrame(draw);
  }
  function sync() {
    cancelAnimationFrame(frame); frame = 0; last = 0;
    if (!renderer) return;
    const enabled = document.body.classList.contains('welcome-page') || document.documentElement.dataset.readingTheme === 'cosmic';
    if (enabled && !motion.matches && !document.hidden) frame = requestAnimationFrame(draw);
    else renderer.render(elapsed, pointer);
  }
  import(new URL(settings.resource.module.replace(/^\//, '../'), scriptUrl).href)
    .then(module => {
      renderer = module.createRenderer(canvas, settings.options, settings.resource.defaults);
      if (!renderer) throw new Error('WebGL unavailable');
      resize(); sync();
    }).catch(error => {
      console.warn("Welcome background could not load:", error);
      // Match the built-in Hero's static fallback when WebGL is unavailable.
      canvas.hidden = true;
    });
  addEventListener('resize', resize);
  addEventListener('pointermove', event => {
    pointer.x = event.clientX / innerWidth;
    pointer.y = event.clientY / innerHeight;
    pointer.active = true;
  }, {passive:true});
  document.addEventListener('pointerleave', () => {pointer.active = false;});
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('reading-theme-change', sync);
  motion.addEventListener('change', sync);
  addEventListener('pagehide', () => {cancelAnimationFrame(frame);frame = 0;});
  addEventListener('pageshow', sync);
})();
