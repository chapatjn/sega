/* Shared behaviour for every page: footer year, GA4 click events (see below), custom cursor on fine pointers.
   On content pages (body.pg) also the nav + mobile menu. */
(function () {
  var doc = document.documentElement;
  doc.classList.add('js');
  document.querySelectorAll('[data-current-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* GA4 events: contact_email, contact_whatsapp, client_site_click, contact_cta_click,
     social_click, project_click, service_click (each with cta_location). Form events
     live with the forms: generate_lead (home), review_submit (/resena). */
  function track(name, params) { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); }
  window.morfoTrack = track;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    /* where on the page the click happened: nav, hero, footer, the closing CTA block, or the page body */
    var where = a.closest('.nav-mobile') || a.closest('nav.top') || a.closest('nav:not([aria-label])') ? 'nav'
      : a.closest('footer') ? 'footer'
      : a.closest('.hero, .pg-hero') ? 'hero'
      : a.closest('.pg-cta, .contact-section') ? 'cta' : 'page';
    var text = (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    var base = { link_url: href, link_text: text, cta_location: where };
    var path = href.replace(/^https?:\/\/(www\.)?morfo\.dev/, '').split(/[?#]/)[0].replace(/\/$/, '');
    if (href.indexOf('mailto:') === 0) track('contact_email', base);
    else if (href.indexOf('https://wa.me/') === 0) track('contact_whatsapp', base);
    else if (a.hasAttribute('data-client-site')) track('client_site_click', { link_url: href, client: a.getAttribute('data-client-site'), cta_location: where });
    else if (/#contact$/.test(href)) track('contact_cta_click', base);
    else if (href.indexOf('instagram.com') !== -1) track('social_click', { link_url: href, network: 'instagram', cta_location: where });
    else if (/^(\/en)?\/(nantipa|vrtx|blue-zones)$/.test(path)) track('project_click', { link_url: href, project: path.split('/').pop(), cta_location: where });
    else if (/^(\/en\/services|\/servicios)(\/|$)/.test(path) || /^(\/en)?\/(diseno-web-para-hoteles|diseno-web-para-abogados|hotel-web-design|law-firm-web-design)$/.test(path)) track('service_click', { link_url: href, service: path || '/', cta_location: where });
  });

  /* content pages (body.pg): nav + mobile menu. Static pages keep their own. */
  if (document.body.classList.contains('pg')) (function () {
  var nav = document.querySelector('nav.top');
  function onScroll() { nav && nav.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var burger = document.querySelector('.nav-burger');
  if (burger) {
    var close = function () { document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); };
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', String(open));
    });
    document.querySelectorAll('.nav-mobile a').forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { close(); burger.focus(); } });
  }
  })();

  /* custom cursor (every page): only with a fine pointer; the ring loop runs only while it is catching up */
  if (!window.matchMedia('(pointer: fine)').matches) return;
  var cur = document.getElementById('cur'), ring = document.getElementById('cur-ring');
  if (!cur || !ring) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mx = 0, my = 0, rx = 0, ry = 0, running = false;
  function tick() {
    var f = reduced.matches ? 1 : 0.18;
    rx += (mx - rx) * f; ry += (my - ry) * f;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    if (Math.abs(mx - rx) > 0.3 || Math.abs(my - ry) > 0.3) requestAnimationFrame(tick); else running = false;
  }
  document.addEventListener('mousemove', function (e) {
    mx = e.clientX; my = e.clientY; cur.style.left = mx + 'px'; cur.style.top = my + 'px';
    if (!doc.classList.contains('cursor-on')) { rx = mx; ry = my; doc.classList.add('cursor-on'); }
    if (!running) { running = true; requestAnimationFrame(tick); }
  });
  document.querySelectorAll('a,button').forEach(function (el) {
    el.addEventListener('mouseenter', function () { document.body.classList.add('cg'); });
    el.addEventListener('mouseleave', function () { document.body.classList.remove('cg'); });
  });
})();
