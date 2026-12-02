  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Treatments dropdown */
  const dd = document.querySelector('.dd'), ddBtn = dd.querySelector('.dd-btn');
  ddBtn.addEventListener('click', () => { const o = dd.classList.toggle('open'); ddBtn.setAttribute('aria-expanded', o); });
  document.addEventListener('click', e => { if (!dd.contains(e.target)) { dd.classList.remove('open'); ddBtn.setAttribute('aria-expanded', false); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { dd.classList.remove('open'); ddBtn.setAttribute('aria-expanded', false); closeMenu(); } });

  /* Mobile menu */
  const mBtn = document.querySelector('.menu-btn'), panel = document.getElementById('mpanel');
  panel.querySelectorAll('.it').forEach((el, i) => el.style.transitionDelay = Math.min(i * 40, 400) + 'ms');
  function closeMenu(){ panel.classList.remove('open'); mBtn.setAttribute('aria-expanded', false); mBtn.setAttribute('aria-label','Open menu'); document.body.classList.remove('locked'); }
  mBtn.addEventListener('click', () => {
    const o = !panel.classList.contains('open');
    panel.classList.toggle('open', o); mBtn.setAttribute('aria-expanded', o);
    mBtn.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); document.body.classList.toggle('locked', o);
  });
  panel.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  /* Sections rise and fade in once */
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.rv').forEach(el => rio.observe(el));

  /* Tagline: words brighten one at a time on scroll */
  document.querySelectorAll('[data-reveal]').forEach(el => {
    el.innerHTML = el.innerHTML.split(/(<br>)/).map(part => part === '<br>' ? part :
      part.split(/\s+/).filter(Boolean).map(w => `<span class="w">${w}</span>`).join(' ')).join(' ');
    if (reduce) return;
    el.querySelectorAll('.w').forEach(w => {
      w.style.color = 'rgba(243,234,216,.3)';
      new IntersectionObserver(([e], o) => { if (e.isIntersecting) { w.style.color = ''; o.disconnect(); } }, { rootMargin: '0px 0px -40% 0px' }).observe(w);
    });
  });

  /* Location tabs: click, or arrow keys between tabs */
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  function selectTab(t){
    tabs.forEach(x => {
      const on = x === t;
      x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length]; selectTab(n); n.focus();
    });
  });
