document.querySelectorAll('.home-image-carousel').forEach(carousel => {
  const slides = [...carousel.querySelectorAll('.home-image-slides img')];
  const controls = carousel.querySelector('.home-image-controls');
  const dots = [...controls.querySelectorAll('button')];
  const status = controls.querySelector('[role="status"]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let currentSlide = 0;
  let timer;

  function showSlide(index) {
    slides[currentSlide].hidden = true;
    dots[currentSlide].removeAttribute('aria-current');
    currentSlide = index;
    dots[currentSlide].setAttribute('aria-current', 'true');
    slides[currentSlide].hidden = false;
  }

  function pause() {
    window.clearInterval(timer);
  }

  dots.forEach((button, index) => {
    button.addEventListener('click', () => {
      pause();
      showSlide(index);
      status.textContent = slides[currentSlide].alt;
    });
  });

  carousel.querySelector('figcaption').addEventListener('focusin', pause);
  reducedMotion.addEventListener('change', event => {
    if (event.matches) pause();
  });

  controls.hidden = false;
  if (!reducedMotion.matches) {
    timer = window.setInterval(() => {
      if (!document.hidden) showSlide((currentSlide + 1) % slides.length);
    }, Number(carousel.dataset.rotationMs ?? 6000));
  }
});
