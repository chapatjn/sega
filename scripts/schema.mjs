// JSON-LD for every page, emitted inside the managed <head> block.
// Only confirmed facts: no foundingDate, no reviews (none were given).
// Price: "desde US$500" was confirmed by the founders (Dec 17, 2026), same as the FAQ.

import { SITE, ORG, pages } from './site.mjs';

export const ORG_ID = `${SITE}/#organization`;
export const WEBSITE_ID = `${SITE}/#website`;
const abs = (p) => SITE + p;
const inLang = (lang) => (lang === 'es' ? 'es-CR' : 'en');

export function organization(lang) {
  const services = pages.filter((p) => p.service);
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: ORG.name,
    alternateName: ORG.alternateName,
    url: `${SITE}/`,
    logo: { '@type': 'ImageObject', url: abs(ORG.logo), width: 192, height: 192 },
    image: abs('/assets/images/og/morfo.png'),
    description: lang === 'es'
      ? 'Estudio de diseño web en San José, Costa Rica. Diseño web a medida, UX/UI, desarrollo frontend y SEO técnico para negocios en Costa Rica, en español e inglés.'
      : 'Web design studio in San José, Costa Rica. Custom web design, UX/UI, frontend development and technical SEO for businesses in Costa Rica, in Spanish and English.',
    email: ORG.email,
    telephone: ORG.telephone,
    address: { '@type': 'PostalAddress', addressLocality: ORG.city, addressCountry: ORG.country },
    areaServed: { '@type': 'Country', name: 'Costa Rica' },
    founder: ORG.founders.map((name) => ({ '@type': 'Person', name })),
    knowsLanguage: ['es', 'en'],
    priceRange: lang === 'es' ? 'Desde US$500' : 'From US$500',
    sameAs: [ORG.instagram],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: ORG.email,
      telephone: ORG.telephone,
      availableLanguage: ['Spanish', 'English']
    },
    ...(services.length && {
      makesOffer: services.map((p) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: p.service.name[lang], url: abs(p[lang]) }
      }))
    })
  };
}

function website() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE}/`,
    name: 'morfo',
    inLanguage: ['es-CR', 'en'],
    publisher: { '@id': ORG_ID }
  };
}

function webPage(page, lang, type = 'WebPage') {
  return {
    '@type': type,
    '@id': `${abs(page[lang])}#webpage`,
    url: abs(page[lang]),
    name: page.title[lang],
    description: page.desc[lang],
    inLanguage: inLang(lang),
    isPartOf: { '@id': WEBSITE_ID }
  };
}

export function breadcrumbs(page, lang) {
  const home = pages.find((p) => p.id === 'home');
  const trail = [home];
  if (page.parent) trail.push(pages.find((p) => p.id === page.parent));
  trail.push(page);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(page[lang])}#breadcrumb`,
    itemListElement: trail.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.crumb ? p.crumb[lang] : (lang === 'es' ? 'Inicio' : 'Home'),
      item: abs(p[lang])
    }))
  };
}

export function schemaFor(page, lang) {
  const graph = [];
  if (page.id === 'home') {
    graph.push(organization(lang), website(), { ...webPage(page, lang), about: { '@id': ORG_ID } });
  } else {
    const wp = webPage(page, lang);
    wp.breadcrumb = { '@id': `${abs(page[lang])}#breadcrumb` };
    graph.push(wp, breadcrumbs(page, lang));
  }
  if (page.caseStudy) {
    const c = page.caseStudy;
    graph.push({
      '@type': 'CreativeWork',
      '@id': `${abs(page[lang])}#work`,
      name: c.name,
      headline: page.title[lang],
      description: page.desc[lang],
      url: abs(page[lang]),
      image: abs(page.og),
      inLanguage: inLang(lang),
      dateCreated: c.year,
      creator: { '@id': ORG_ID },
      about: { '@type': 'Organization', name: c.client, url: c.clientUrl },
      mainEntityOfPage: { '@id': `${abs(page[lang])}#webpage` }
    });
  }
  if (page.service) {
    graph.push({
      '@type': 'Service',
      '@id': `${abs(page[lang])}#service`,
      name: page.service.name[lang],
      serviceType: page.service.name[lang],
      description: page.desc[lang],
      url: abs(page[lang]),
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'Costa Rica' },
      availableLanguage: ['es', 'en']
    });
  }
  if (page.faq) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${abs(page[lang])}#faq`,
      inLanguage: inLang(lang),
      mainEntity: page.faq(lang).map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a }
      }))
    });
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)
    .replace(/</g, '\\u003c');
  return `\n  <script type="application/ld+json">\n${json}\n  </script>`;
}
