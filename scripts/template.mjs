// HTML shell for content pages + the shared footer used on every page.
import { ORG, pages } from './site.mjs';

export const pathOf = (id, lang) => {
  const p = pages.find((x) => x.id === id);
  if (!p) throw new Error(`unknown page id ${id}`);
  return p[lang];
};
const home = (lang, hash) => (lang === 'es' ? '/' : '/en') + hash;

export const UI = {
  es: {
    skip: 'Saltar al contenido',
    services: 'Servicios', projects: 'Proyectos', contact: 'Contacto', about: 'Nosotros',
    openMenu: 'Abrir menú', menu: 'Menú de navegación', breadcrumb: 'Ruta de navegación',
    footerNav: 'Pie de página', studio: 'Estudio', industries: 'Por industria',
    process: 'Proceso', faq: 'Preguntas frecuentes', allServices: 'Todos los servicios',
    hotels: 'Diseño web para hoteles', lawyers: 'Diseño web para abogados',
    tagline: 'Estudio de diseño web', rights: 'Todos los derechos reservados.',
    ctaTitle: '¿Tenés un proyecto en mente?',
    ctaText: 'Contanos qué necesitás y te respondemos con una propuesta. Escribinos por WhatsApp, por correo o desde el formulario.',
    whatsapp: 'Escribinos por WhatsApp', form: 'Ir al formulario',
    related: 'Proyectos relacionados', relatedLabel: 'Trabajo real'
  },
  en: {
    skip: 'Skip to content',
    services: 'Services', projects: 'Projects', contact: 'Contact', about: 'About',
    openMenu: 'Open menu', menu: 'Navigation menu', breadcrumb: 'Breadcrumb',
    footerNav: 'Footer', studio: 'Studio', industries: 'By industry',
    process: 'Process', faq: 'FAQ', allServices: 'All services',
    hotels: 'Hotel web design', lawyers: 'Law firm web design',
    tagline: 'Web design studio', rights: 'All rights reserved.',
    ctaTitle: 'Have a project in mind?',
    ctaText: 'Tell us what you need and we’ll reply with a proposal. Message us on WhatsApp, by email, or through the form.',
    whatsapp: 'Message us on WhatsApp', form: 'Go to the form',
    related: 'Related projects', relatedLabel: 'Real work'
  }
};

export function footer(lang, theme = 'light') {
  const t = UI[lang];
  const li = (href, label, extra = '') => `<li><a href="${href}"${extra}>${label}</a></li>`;
  const ext = ' target="_blank" rel="noopener noreferrer"';
  return `<!-- build:footer -->
  <footer class="site-foot${theme === 'dark' ? ' dark' : ''}">
    <div class="foot-top">
      <div>
        <a class="foot-logo" href="${home(lang, '')}">morfo</a>
        <address class="foot-meta">${t.tagline}<br>San José, Costa Rica</address>
      </div>
      <div class="foot-cols" role="navigation" aria-label="${t.footerNav}">
        <div>
          <p class="foot-h">${t.services}</p>
          <ul>
            ${li(pathOf('svc-web', lang), lang === 'es' ? 'Diseño web' : 'Web design')}
            ${li(pathOf('svc-redesign', lang), lang === 'es' ? 'Rediseño web' : 'Website redesign')}
            ${li(pathOf('svc-seo', lang), lang === 'es' ? 'SEO técnico' : 'Technical SEO')}
            ${li(pathOf('svc-brand', lang), lang === 'es' ? 'Identidad de marca' : 'Brand identity')}
            ${li(pathOf('hotels', lang), t.hotels)}
            ${li(pathOf('lawyers', lang), t.lawyers)}
          </ul>
        </div>
        <div>
          <p class="foot-h">${t.projects}</p>
          <ul>
            ${li(pathOf('nantipa', lang), 'Nantipa')}
            ${li(pathOf('blue', lang), 'Blue Zones Nicoya')}
            ${li(pathOf('vrtx', lang), 'VRTX Legal')}
          </ul>
        </div>
        <div>
          <p class="foot-h">${t.studio}</p>
          <ul>
            ${li(pathOf('services', lang), t.allServices)}
            ${li(pathOf('process', lang), t.process)}
            ${li(pathOf('faq', lang), t.faq)}
            ${li(home(lang, '#about'), t.about)}
          </ul>
        </div>
        <div>
          <p class="foot-h">${t.contact}</p>
          <ul>
            ${li(`mailto:${ORG.email}`, ORG.email)}
            ${li(ORG.whatsapp, 'WhatsApp +506 6055 8813', ext)}
            ${li(ORG.instagram, 'Instagram', ext)}
          </ul>
        </div>
      </div>
    </div>
    <div class="foot-bottom">
      <p class="foot-copy">© <span data-current-year>2026</span> morfo. ${t.rights}</p>
      <p class="foot-copy">San José, Costa Rica</p>
    </div>
  </footer>
  <!-- /build:footer -->`;
}

export function crumbs(page, lang) {
  const t = UI[lang];
  const trail = [{ name: lang === 'es' ? 'Inicio' : 'Home', href: home(lang, '') }];
  if (page.parent) {
    const parent = pages.find((p) => p.id === page.parent);
    trail.push({ name: parent.crumb[lang], href: parent[lang] });
  }
  trail.push({ name: page.crumb[lang] });
  return `<nav aria-label="${t.breadcrumb}"><ol class="pg-crumbs">${trail
    .map((c) => (c.href ? `<li><a href="${c.href}">${c.name}</a></li>` : `<li aria-current="page">${c.name}</li>`))
    .join('')}</ol></nav>`;
}

export function cta(lang) {
  const t = UI[lang];
  return `<section class="pg-cta" aria-labelledby="cta-title">
      <h2 class="cta-hl" id="cta-title">${t.ctaTitle}</h2>
      <p>${t.ctaText}</p>
      <div class="pg-actions">
        <a class="btn light" href="${ORG.whatsapp}" target="_blank" rel="noopener noreferrer"><span>${t.whatsapp}</span><span aria-hidden="true">→</span></a>
        <a class="link-u" href="mailto:${ORG.email}">${ORG.email}</a>
        <a class="link-u" href="${home(lang, '#contact')}">${t.form}</a>
      </div>
    </section>`;
}

export function shell({ page, lang, main, langSwitch }) {
  const t = UI[lang];
  const navItem = (href, label, current) =>
    `<li><a href="${href}"${current ? ' aria-current="page"' : ''}>${label}</a></li>`;
  const servicesActive = page.id === 'services' || page.parent === 'services';
  const links = [
    navItem(pathOf('services', lang), t.services, servicesActive),
    navItem(home(lang, '#work'), t.projects),
    navItem(home(lang, '#contact'), t.contact)
  ].join('\n        ');
  return `<!DOCTYPE html>
<html lang="${lang === 'es' ? 'es-CR' : 'en'}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-X02JHQ15D1"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-X02JHQ15D1');
  </script>
  <!-- build:head -->
  <!-- /build:head -->
  <meta name="theme-color" content="#F4F3EF">
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/brand/favicon-32.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/brand/favicon.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/brand/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="preload" href="/assets/fonts/general-sans/fonts/GeneralSans-Variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/fonts/general-sans/css/general-sans.css">
  <link rel="stylesheet" href="/assets/css/site.css">
</head>
<body class="pg" data-page="${page.id}">
  <a class="skip-link" href="#main">${t.skip}</a>
  <div id="cur" aria-hidden="true"></div>
  <div id="cur-ring" aria-hidden="true"></div>

  <nav class="top" aria-label="${t.menu}">
    <a class="nav-home" href="${home(lang, '')}" aria-label="morfo — ${lang === 'es' ? 'inicio' : 'home'}"><span class="nav-logo">morfo</span></a>
    <div class="nav-actions">
      <ul class="nav-links">
        ${links}
      </ul>
      <button class="nav-burger" type="button" aria-label="${t.openMenu}" aria-expanded="false" aria-controls="navMobile"><span></span><span></span><span></span></button>
      ${langSwitch}
    </div>
  </nav>
  <ul class="nav-mobile" id="navMobile" aria-label="${t.menu}">
        ${links}
  </ul>

  <main id="main">
    <header class="pg-hero">
      ${crumbs(page, lang)}
      <h1 class="pg-title">${page.h1[lang]}</h1>
      <p class="pg-lead">${page.lead[lang]}</p>
    </header>
${main}
    ${page.noCta ? '' : cta(lang)}
  </main>

  ${footer(lang)}

  <script src="/assets/js/site.js" defer></script>
</body>
</html>
`;
}

// ── content helpers ───────────────────────────────────────────────────
export const qa = (n, q, body, tag = 'h2') => `
      <div class="qa">
        <span class="qa-no" aria-hidden="true">${String(n).padStart(2, '0')}</span>
        <${tag}>${q}</${tag}>
        <div class="qa-body">${body}</div>
      </div>`;

export const section = (title, label, inner, id = '') => `
    <section class="pg-sec"${id ? ` id="${id}"` : ''}>
      <div class="sec-head"><h2 class="sec-title">${title}</h2>${label ? `<span class="sec-label">${label}</span>` : ''}</div>
      ${inner}
    </section>`;

// section whose rows are the H2s (the questions) — the head is a plain label
export const qaSection = (label, sublabel, items) => `
    <section class="pg-sec">
      <div class="sec-head"><p class="sec-title">${label}</p>${sublabel ? `<span class="sec-label">${sublabel}</span>` : ''}</div>
      <div style="margin-top:44px">${items.join('')}
      </div>
    </section>`;

export const rows = (items) => `<ul class="rows">${items
  .map((it, i) => `
        <li><a class="row-link" href="${it.href}">
          <span class="row-no" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <span><span class="row-name">${it.name}</span><span class="row-desc">${it.desc}</span></span>
          <span class="row-arrow" aria-hidden="true">→</span>
        </a></li>`)
  .join('')}
      </ul>`;
