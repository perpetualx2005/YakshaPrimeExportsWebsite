(() => {
  const intro = document.getElementById('brand-intro');
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let timer;

  function finish() {
    clearTimeout(timer);
    root.classList.remove('intro-active');
    root.classList.add('intro-complete');
  }

  function start() {
    clearTimeout(timer);
    root.classList.remove('intro-complete');
    root.classList.add('intro-active');
    timer = setTimeout(finish, reducedMotion.matches ? 380 : 1400);
  }

  intro.addEventListener('animationend', event => {
    if (event.target === intro && event.animationName === 'splash-fade') finish();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && root.classList.contains('intro-active')) finish();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) start();
  });

  start();
})();
