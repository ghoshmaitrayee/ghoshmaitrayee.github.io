document.querySelectorAll('.pub-exports').forEach(exports => {
  const toggles = exports.querySelectorAll('.pub-export-button');

  toggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const opening = toggle.getAttribute('aria-expanded') === 'false';
      toggles.forEach(button => {
        const expanded = opening && button === toggle;
        button.setAttribute('aria-expanded', String(expanded));
        document.getElementById(button.getAttribute('aria-controls')).hidden = !expanded;
      });
    });
  });

  exports.querySelectorAll('.pub-copy-button').forEach(button => {
    button.addEventListener('click', async () => {
      const panel = button.closest('.pub-export-panel');
      const code = panel.querySelector('code');
      const status = panel.querySelector('.pub-copy-status');
      try {
        await navigator.clipboard.writeText(code.textContent);
        status.textContent = 'Copied.';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = 'Citation selected. Use your copy shortcut.';
      }
    });
  });
});

document.querySelectorAll('.portfolio-cite-button').forEach(button => {
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  button.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', String(!panel.hidden));
  });
  button.hidden = false;
});
