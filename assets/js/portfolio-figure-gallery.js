const galleryMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const galleryInterval = 8000 / 1.5;

document.querySelectorAll('.portfolio-figure-gallery').forEach(gallery => {
  const interval = Number(gallery.dataset.rotationMs) || galleryInterval;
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
    }, Number(figures[current].dataset.rotationMs) || interval);
  }

  function stopRotation() {
    paused = true;
    window.clearTimeout(timer);
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      stopRotation();
      showFigure(index);
    });
  });

  showFigure(0);
  controls.hidden = false;
  if (figures.length < 2) return;

  figures.forEach(figure => {
    figure.addEventListener('click', stopRotation);
  });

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
  galleryMotion.addEventListener('change', scheduleRotation);
});

const ironPhasePlot = document.querySelector('.iron-phase-plot[data-animation-src]');
if (ironPhasePlot && !galleryMotion.matches && 'IntersectionObserver' in window) {
  ironPhasePlot.src = ironPhasePlot.dataset.openingSrc;
  const phaseObserver = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < 0.5 || galleryMotion.matches) return;

    ironPhasePlot.loading = 'eager';
    ironPhasePlot.src = ironPhasePlot.dataset.animationSrc;
    phaseObserver.disconnect();
  }, { threshold: 0.5 });
  phaseObserver.observe(ironPhasePlot);
}
