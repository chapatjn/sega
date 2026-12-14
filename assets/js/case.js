/* Case-study pages (/nantipa, /blue-zones, /vrtx and /en/...):
   nav state, hero title reveal, scroll reveal, hero gallery motion.
   The custom cursor and analytics live in site.js. */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* NAV */
  var nav = document.getElementById('nav');
  function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 60); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* HERO TITLE — per-word (Blue Zones, VRTX) or per-letter (Nantipa) reveal.
     Skipped under reduced motion; the real text stays in the h1 for everyone. */
  var title = document.getElementById('heroTitle');
  if (title && title.dataset.split === 'chars' && !reduced.matches) {
    var txt = title.textContent;
    title.textContent = '';
    Array.prototype.forEach.call(txt, function (ch) {
      var s = document.createElement('span');
      s.className = 'char'; s.textContent = ch; s.setAttribute('aria-hidden', 'true');
      title.appendChild(s);
    });
  }
  var parts = document.querySelectorAll('.hero-title .word, .hero-title .char');
  if (reduced.matches) {
    parts.forEach(function (el) { el.classList.add('up', 'in'); });
  } else {
    Promise.race([
      'fonts' in document ? document.fonts.ready : Promise.resolve(),
      new Promise(function (r) { setTimeout(r, 500); })
    ]).then(function () {
      parts.forEach(function (el, i) {
        var step = el.classList.contains('char') ? 70 : 140;
        setTimeout(function () { el.classList.add('up', 'in'); }, 120 + i * step);
      });
    });
  }

  /* SCROLL REVEAL — small elements only, triggered before they enter the viewport */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px 15% 0px' });
  document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });

  /* HERO GALLERY — parallax on scroll; marquee paused when the hero is off-screen or the tab is hidden */
  var hero = document.querySelector('.hero');
  var gallery = hero && hero.querySelector('.mq, .hmq');
  if (!hero || !gallery) return;
  var heroVisible = true;
  new IntersectionObserver(function (entries) {
    heroVisible = entries[0].isIntersecting;
    hero.classList.toggle('paused', !heroVisible || document.hidden);
  }).observe(hero);
  document.addEventListener('visibilitychange', function () {
    hero.classList.toggle('paused', !heroVisible || document.hidden);
  });
  var ticking = false;
  function update() {
    ticking = false;
    if (reduced.matches || !heroVisible) { if (reduced.matches) { gallery.style.transform = ''; gallery.style.opacity = ''; } return; }
    var p = Math.max(0, Math.min(1, window.scrollY / window.innerHeight));
    gallery.style.transform = 'translateY(' + (-p * 55) + 'px) scale(' + (1 + p * 0.055) + ')';
    gallery.style.opacity = String(1 - p * 0.28);
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
