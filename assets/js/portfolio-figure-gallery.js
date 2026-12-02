document.querySelectorAll('.portfolio-figure-gallery').forEach(gallery => {
  const controls = gallery.querySelector('.portfolio-figure-buttons');
  const figures = [...gallery.querySelectorAll('figure')];
  const buttons = [...controls.querySelectorAll('button')];

  function showFigure(index) {
    figures.forEach((figure, slide) => {
      const selected = slide === index;
      figure.hidden = !selected;
      buttons[slide].setAttribute('aria-pressed', String(selected));
    });
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => showFigure(index));
  });

  showFigure(0);
  controls.hidden = false;
});
