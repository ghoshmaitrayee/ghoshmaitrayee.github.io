const ironGallery = document.querySelector('.iron-figure-gallery');
const ironFigureControls = ironGallery.querySelector('.iron-figure-buttons');
const ironFigures = [...ironGallery.querySelectorAll('figure')];
const ironFigureButtons = [...ironFigureControls.querySelectorAll('button')];

function showIronFigure(index) {
  ironFigures.forEach((figure, slide) => {
    const selected = slide === index;
    figure.hidden = !selected;
    ironFigureButtons[slide].setAttribute('aria-pressed', String(selected));
  });
}

ironFigureButtons.forEach((button, index) => {
  button.addEventListener('click', () => showIronFigure(index));
});

showIronFigure(0);
ironFigureControls.hidden = false;
