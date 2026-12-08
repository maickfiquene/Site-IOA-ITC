(() => {
  const { $, $$, icon, esc, trap } = IOA.ui;
  const C = IOA.CFG;
  const NAV = [
    ['index', 'index.html', 'Início'],
    ['especializacoes', 'especializacoes.html', 'Cursos IOA'],
    ['itc', 'treinamento-itc.html', 'Treinamento ITC'],
    ['estrutura', 'estrutura.html', 'Estrutura'],
    ['clinica', 'clinica.html', 'Clínica'],
    ['institucional', 'institucional.html', 'Institucional'],
    ['contato', 'contato.html', 'Contato']
  ];
  const page = document.body.dataset.page;
  const MBAR = [
    ['index', 'index.html', 'home', 'Início'],
    ['especializacoes', 'especializacoes.html', 'book', 'IOA'],
    ['itc', 'treinamento-itc.html', 'flask', 'ITC'],
    ['clinica', 'clinica.html', 'tooth', 'Clínica']
  ];
  const links = cls => NAV.map(([k, h, t]) =>
    `<li><a class="${cls}" href="${h}"${k === page ? ' aria-current="page"' : ''}>${t}</a></li>`).join('');
  const cur = page === 'portal' ? ' aria-current="page"' : '';
  const portalBtn = cls => `<a class="${cls}" href="portal.html"${cur}>Portal do aluno <span class="soon">em breve</span></a>`;

  /* Logo por tema: logo.png no claro, logo-ioa-itc-escuro.png no escuro */
  const LOGOS = { light: ['assets/img/logo.png', 781, 250], dark: ['assets/img/logo-ioa-itc-escuro.png', 956, 301] };
  const curLogo = () => LOGOS[document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'];
  const logoAttrs = () => { const [src, w, h] = curLogo(); return `src="${src}" width="${w}" height="${h}" data-logo`; };
  const syncLogos = () => {
    const [src, w, h] = curLogo();
    $$('img[data-logo]').forEach(img => { if (img.getAttribute('src') !== src) { img.src = src; img.width = w; img.height = h; } });
  };

  const themeIco = '<span class="theme-ico" aria-hidden="true"><svg class="theme-sun" viewBox="0 0 24 24" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="theme-moon" viewBox="0 0 24 24" focusable="false"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg></span>';

  const header = $('#site-header');
  if (header) {
    header.outerHTML = `
    <a class="skip" href="#main">Pular para o conteúdo</a>
    <header class="site-header" id="top">
      <div class="container site-header__in">
        <a class="brand" href="index.html" aria-label="IOA | ITC São Luís · página inicial">
          <img ${logoAttrs()} alt="IOA | ITC São Luís">
        </a>
        <nav class="nav" aria-label="Principal"><ul>${links('nav__link')}</ul></nav>
        <div class="site-header__cta">
          ${portalBtn('btn btn--ghost btn--sm portal-btn')}
          <button type="button" class="icon-btn theme-toggle" aria-label="Modo escuro" aria-pressed="false">${themeIco}</button>
          <a class="btn btn--green btn--sm" href="${IOA.wa()}" target="_blank" rel="noopener">${icon('wa')}<span>Falar no WhatsApp</span></a>
          <button class="icon-btn menu-btn" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="mnav">${icon('menu')}</button>
        </div>
      </div>
    </header>
    <div class="mnav" id="mnav" role="dialog" aria-modal="true" aria-label="Menu" hidden>
      <div class="mnav__head">
        <img ${logoAttrs()} alt="">
        <button class="icon-btn" type="button" data-mclose aria-label="Fechar menu">${icon('close')}</button>
      </div>
      <ul class="mnav__list">${links('mnav__link')}</ul>
      ${portalBtn('mnav__portal')}
      <button type="button" class="mnav__theme theme-toggle" aria-pressed="false">${themeIco}<span>Modo escuro</span></button>
      <a class="btn btn--green btn--block" href="${IOA.wa()}" target="_blank" rel="noopener">${icon('wa')} Falar no WhatsApp</a>
    </div>`;
  }

  const footer = $('#site-footer');
  if (footer) {
    footer.outerHTML = `
    <footer class="site-footer">
      <div class="container site-footer__grid">
        <div>
          <span class="plate"><img ${logoAttrs()} alt="IOA | ITC São Luís" loading="lazy"></span>
          <p class="site-footer__txt">IOA · ITC São Luís. Formação avançada em saúde orofacial e treinamento com cadáveres frescos em São Luís.</p>
        </div>
        <nav aria-label="Rodapé"><h2 class="foot-h">Navegação</h2><ul class="foot-list">${links('')}<li><a href="portal.html"${cur}>Portal do aluno</a></li></ul></nav>
        <div><h2 class="foot-h">Áreas</h2><ul class="foot-list">${Object.entries(IOA.AREAS).map(([k, v]) =>
          `<li><a href="especializacoes.html?area=${k}">${esc(v)}</a></li>`).join('')}</ul></div>
        <div><h2 class="foot-h">Contato</h2><ul class="foot-list foot-list--ico">
          <li><a href="${IOA.wa()}" target="_blank" rel="noopener">${icon('wa')} ${C.whatsDisplay}</a></li>
          <li><a href="${C.phoneHref}">${icon('phone')} ${C.phone}</a></li>
          <li><a href="https://instagram.com/${C.instagram}" target="_blank" rel="noopener">${icon('ig')} @${C.instagram}</a></li>
          <li><a href="${IOA.mapsUrl()}" target="_blank" rel="noopener">${icon('pin')} ${C.street}<br>${C.city}</a></li>
        </ul></div>
      </div>
      <div class="container site-footer__base">
        <p><a href="privacidade.html">Política de privacidade</a> · Razão social e CNPJ: a informar</p>
        <p>Protótipo acadêmico · conteúdo sujeito a validação pela instituição</p>
      </div>
      <div class="container site-footer__sign">
        <p><small>Site desenvolvido por <a href="https://www.linkedin.com/in/maick-brahim-fiquene-46214335a" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn de Maick Brahim Fiquene (abre em nova aba)">Maick Brahim Fiquene</a></small></p>
      </div>
    </footer>
    <nav class="mbar" aria-label="Ações rápidas">${MBAR.map(([k, h, ico, t]) =>
      `<a href="${k === 'index' && page === 'index' ? '#' : h}"${k === page ? ' aria-current="page"' : ''}>${icon(ico)}<span>${t}</span></a>`).join('')}
    </nav>`;
  }

  const mnav = $('#mnav'), mbtn = $('.menu-btn');
  let release;
  const closeMenu = () => {
    if (mnav.hidden) return;
    mnav.hidden = true; mbtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll'); release && release();
  };
  if (mnav) {
    mbtn.addEventListener('click', () => {
      mnav.hidden = false; mbtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
      release = trap(mnav, closeMenu);
      $('.mnav__link', mnav).focus();
    });
    mnav.addEventListener('click', e => { if (e.target.closest('[data-mclose]')) closeMenu(); });
    matchMedia('(min-width: 1280px)').addEventListener('change', e => e.matches && closeMenu());
  }

  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const stored = () => { try { return localStorage.getItem('ioa_theme'); } catch (e) { return null; } };
  const syncThemeColor = () => {
    let m = document.querySelector('meta[name="theme-color"]');
    if (!m) { m = document.createElement('meta'); m.name = 'theme-color'; document.head.append(m); }
    m.content = getComputedStyle(root).getPropertyValue('--surface').trim() || '#ffffff';
  };
  const syncTheme = () => { $$('.theme-toggle').forEach(b => b.setAttribute('aria-pressed', root.dataset.theme === 'dark')); syncThemeColor(); };
  const applyTheme = (t, save) => {
    if (!reduceMotion.matches) { root.classList.add('theme-anim'); setTimeout(() => root.classList.remove('theme-anim'), 350); }
    root.setAttribute('data-theme', t);
    syncTheme();
    syncLogos();
    if (save) { try { localStorage.setItem('ioa_theme', t); } catch (e) {} }
  };
  document.addEventListener('click', e => {
    if (e.target.closest('.theme-toggle')) applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => { if (!stored()) applyTheme(e.matches ? 'dark' : 'light', false); });
  syncTheme();

  $$('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon) + ' '));
  $$('[data-icon-after]').forEach(el => el.insertAdjacentHTML('beforeend', ' ' + icon(el.dataset.iconAfter)));
  $$('[data-text]').forEach(el => (el.textContent = IOA.TEXTOS[el.dataset.text] || ''));
  $$('[data-wa]').forEach(el => { el.href = IOA.wa(el.dataset.wa || undefined); el.target = '_blank'; el.rel = 'noopener'; });
  IOA.ui.reveal();
  IOA.ui.counters();

  const ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: 'IOA/ITC São Luís',
    telephone: '+55-98-2106-9100', sameAs: [`https://instagram.com/${C.instagram}`],
    address: { '@type': 'PostalAddress', streetAddress: 'R. Carutapera, 5 – Jardim Renascença', addressLocality: 'São Luís', addressRegion: 'MA', postalCode: '65075-670', addressCountry: 'BR' }
  });
  document.head.append(ld);
})();
