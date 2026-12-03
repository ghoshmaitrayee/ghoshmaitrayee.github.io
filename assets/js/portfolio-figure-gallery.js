const galleryMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const galleryInterval = 8000;

document.querySelectorAll('.portfolio-figure-gallery').forEach(gallery => {
  const controls = gallery.querySelector('.portfolio-figure-buttons');
  const figures = [...gallery.querySelectorAll('figure')];
  const buttons = [...controls.querySelectorAll('button')];
  let current = 0;
  let timer;
  let inView = false;
  let paused = false;

  function showFigure(index) {
    current = index;
    figures.forEach((figure, slide) => {
      const selected = slide === index;
      figure.hidden = !selected;
      buttons[slide].setAttribute('aria-pressed', String(selected));
    });
  }

  function scheduleRotation() {
    window.clearTimeout(timer);
    if (!inView || paused || galleryMotion.matches || document.hidden ||
        gallery.matches(':hover, :focus-within')) {
      return;
    }

    timer = window.setTimeout(() => {
      showFigure((current + 1) % figures.length);
      scheduleRotation();
    }, galleryInterval);
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      showFigure(index);
      scheduleRotation();
    });
  });

  showFigure(0);
  controls.hidden = false;
  if (figures.length < 2) return;

  const rotation = document.createElement('button');
  rotation.type = 'button';
  rotation.className = 'btn';
  rotation.textContent = 'Pause slideshow';
  rotation.hidden = galleryMotion.matches;
  rotation.addEventListener('click', () => {
    paused = !paused;
    rotation.textContent = paused ? 'Resume slideshow' : 'Pause slideshow';
    scheduleRotation();
  });
  controls.append(rotation);

  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    scheduleRotation();
  });
  observer.observe(gallery);

  gallery.addEventListener('mouseenter', scheduleRotation);
  gallery.addEventListener('mouseleave', scheduleRotation);
  gallery.addEventListener('focusin', scheduleRotation);
  gallery.addEventListener('focusout', () => queueMicrotask(scheduleRotation));
  document.addEventListener('visibilitychange', scheduleRotation);
  galleryMotion.addEventListener('change', () => {
    rotation.hidden = galleryMotion.matches;
    scheduleRotation();
  });
});
