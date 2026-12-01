document.querySelectorAll('.home-image-carousel').forEach(carousel => {
  const slides = [...carousel.querySelectorAll('.home-image-slides img')];
  const controls = carousel.querySelector('.home-image-controls');
  const dots = [...controls.querySelectorAll('button')];
  const status = controls.querySelector('[role="status"]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const caption = carousel.querySelector('figcaption');
  const rotationMs = Number(carousel.dataset.rotationMs ?? 6000);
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

  function restartRotation() {
    pause();
    if (reducedMotion.matches) return;

    timer = window.setInterval(() => {
      if (!document.hidden && !caption.contains(document.activeElement)) {
        showSlide((currentSlide + 1) % slides.length);
      }
    }, rotationMs);
  }

  dots.forEach((button, index) => {
    button.addEventListener('click', () => {
      showSlide(index);
      restartRotation();
      status.textContent = slides[currentSlide].alt;
    });
  });

  reducedMotion.addEventListener('change', restartRotation);

  controls.hidden = false;
  restartRotation();
});
