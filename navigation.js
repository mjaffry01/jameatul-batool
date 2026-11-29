(() => {
  const nav = document.querySelector('.site-nav');
  const toggle = document.querySelector('.site-menu-toggle');
  const header = toggle.closest('header');
  const phone = matchMedia('(max-width: 700px)');

  function closeMenu(restoreFocus = false) {
    if (toggle.getAttribute('aria-expanded') !== 'true') return;
    toggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toggle.focus();
  }

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
  });
  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link) closeMenu(link.getAttribute('href').startsWith('#'));
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu(true);
  });
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) closeMenu(nav.contains(document.activeElement));
  });
  phone.addEventListener('change', () => closeMenu());
  window.addEventListener('pageshow', () => closeMenu());

  header.classList.add('site-menu-ready');
  toggle.hidden = false;
})();
