(() => {
  const carousel = document.querySelector('.home-planet-carousel');
  const slides = [...carousel.querySelectorAll('.home-planet-slides img')];
  const controls = carousel.querySelector('.home-planet-controls');
  const rotationButton = controls.querySelector('[data-planet-rotation]');
  const rotationIcon = rotationButton.querySelector('span');
  const status = controls.querySelector('[role="status"]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let currentSlide = 0;
  let timer;

  function showSlide(step) {
    slides[currentSlide].hidden = true;
    currentSlide = (currentSlide + step + slides.length) % slides.length;
    slides[currentSlide].hidden = false;
  }

  function pause() {
    window.clearInterval(timer);
    timer = undefined;
    rotationButton.setAttribute('aria-label', 'Play planet slideshow');
    rotationButton.title = 'Play slideshow';
    rotationIcon.textContent = '▶';
  }

  function play() {
    timer = window.setInterval(() => {
      if (!document.hidden) showSlide(1);
    }, 6000);
    rotationButton.setAttribute('aria-label', 'Pause planet slideshow');
    rotationButton.title = 'Pause slideshow';
    rotationIcon.textContent = 'Ⅱ';
  }

  rotationButton.addEventListener('click', () => {
    if (timer) pause();
    else play();
  });

  controls.querySelectorAll('[data-planet-step]').forEach(button => {
    button.addEventListener('click', () => {
      pause();
      showSlide(Number(button.dataset.planetStep));
      status.textContent = slides[currentSlide].alt;
    });
  });

  carousel.querySelector('figcaption').addEventListener('focusin', pause);
  reducedMotion.addEventListener('change', event => {
    if (event.matches) pause();
  });

  controls.hidden = false;
  if (reducedMotion.matches) pause();
  else play();
})();
