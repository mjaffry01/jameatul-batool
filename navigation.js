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
  if (!document.querySelector('#marifat-lecture')) return;
  const sections = [...document.querySelectorAll('.lecture-section')];
  const controls = document.createElement('div');
  controls.className = 'lecture-pager';
  controls.innerHTML = '<button>‹</button><select></select><button>›</button>';
  const [back, menu, next] = controls.children;
  sections[0].before(controls);
  function render(index) {
    const ur = document.documentElement.lang === 'ur';
    menu.replaceChildren(...sections.map((section,i) => new Option((i+1)+' / '+sections.length+' · '+section.querySelector('h2 .' + (ur?'ur':'en') + '-copy').textContent)));
    menu.selectedIndex = index;
    menu.setAttribute('aria-label',ur?'حصہ':'Section');
    back.setAttribute('aria-label',ur?'پچھلا حصہ':'Previous section');
    next.setAttribute('aria-label',ur?'اگلا حصہ':'Next section');
    back.disabled = index === 0;
    next.disabled = index === sections.length - 1;
    sections.forEach((section,i) => section.classList.toggle('selected',i===index));
  }
  menu.onchange = () => render(menu.selectedIndex);
  back.onclick = () => render(menu.selectedIndex-1);
  next.onclick = () => render(menu.selectedIndex+1);
  render(0);
  new MutationObserver(menu.onchange).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
