(() => {
  const buttons = [...document.querySelectorAll('[data-lang-button]')];
  const copies = [...document.querySelectorAll('[data-copy]')];

  function setLanguage(lang) {
    document.documentElement.lang = lang;
    copies.forEach((node) => { node.hidden = node.dataset.copy !== lang; });
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.langButton === lang));
    });
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.langButton));
  });

  setLanguage('tr');
})();
