// Site facts + page registry for scripts/build.mjs.
// Only facts confirmed by the founders go here — no invented values.

import { hub, web, redesign, seo, brand } from './content/services.mjs';
import { hotels, lawyers } from './content/industries.mjs';
import { faq } from './content/faq.mjs';
import { process } from './content/process.mjs';

export const SITE = 'https://www.morfo.dev';

export const ORG = {
  name: 'morfo',
  alternateName: 'morfo.dev',
  email: 'hola@morfo.dev',
  telephone: '+506 6055 8813',
  whatsapp: 'https://wa.me/50660558813',
  instagram: 'https://www.instagram.com/morfo.web/',
  founders: ['Joaquin Segares', 'Sebastian Segares'],
  city: 'San José',
  country: 'CR',
  logo: '/assets/brand/favicon.png'
};

// Each page: id, Spanish path, English path, the source it is built from,
// and per-language <title> / meta description.
// kind 'static' = hand-written Spanish HTML at `src`; English is generated from it.
export const pages = [
  {
    id: 'home', kind: 'static', src: 'index.html', es: '/', en: '/en',
    og: '/assets/images/og/morfo.png', type: 'website',
    title: {
      es: 'morfo — Diseño web con criterio',
      en: 'morfo — Web design with purpose'
    },
    desc: {
      es: 'morfo es un estudio de diseño web con base en Costa Rica. Creamos sitios que posicionan, convierten y dejan huella — diseño, desarrollo y SEO.',
      en: 'morfo is a web design studio based in Costa Rica. We create websites that position brands, convert visitors, and leave a lasting impression.'
    }
  },
  {
    id: 'blue', kind: 'static', footer: 'dark',
    crumb: { es: 'Blue Zones Nicoya', en: 'Blue Zones Nicoya' },
    caseStudy: { name: 'Blue Zones Nicoya', client: 'Blue Zones Nicoya', clientUrl: 'https://bluenicoya.com/', year: '2026' }, src: 'blue-zones/index.html', es: '/blue-zones', en: '/en/blue-zones',
    og: '/assets/images/og/blue-zones-nicoya.jpg', type: 'article',
    title: {
      es: 'Blue Zones Nicoya — Proyecto web de portafolio por morfo',
      en: 'Blue Zones Nicoya — Web project by morfo'
    },
    desc: {
      es: 'Rediseño web para Blue Zones Nicoya, marca costarricense de superalimentos de la Península de Nicoya, con UX/UI y desarrollo frontend.',
      en: 'Website redesign for Blue Zones Nicoya featuring an immersive experience, interactive mapping, UX/UI, and frontend development.'
    }
  },
  {
    id: 'nantipa', kind: 'static', footer: 'dark',
    crumb: { es: 'Nantipa', en: 'Nantipa' },
    caseStudy: { name: 'Nantipa', client: 'Nantipa', clientUrl: 'https://www.nantipa.com/', year: '2026' }, src: 'nantipa/index.html', es: '/nantipa', en: '/en/nantipa',
    og: '/assets/images/og/nantipa.jpg', type: 'article',
    title: {
      es: 'Nantipa Hotel — Proyecto web de portafolio por morfo',
      en: 'Nantipa Hotel — Web project by morfo'
    },
    desc: {
      es: 'Rediseño web para Nantipa, hotel boutique en Santa Teresa, con UX/UI, desarrollo frontend, SEO técnico y una experiencia inmersiva.',
      en: 'Website redesign for Nantipa, a boutique hotel in Santa Teresa, featuring UX/UI, frontend development, technical SEO, and an immersive experience.'
    }
  },
  {
    id: 'vrtx', kind: 'static', footer: 'dark',
    crumb: { es: 'VRTX Legal', en: 'VRTX Legal' },
    caseStudy: { name: 'VRTX Legal', client: 'VRTX Legal', clientUrl: 'https://vrtxlegal.com/', year: '2026' }, src: 'vrtx/index.html', es: '/vrtx', en: '/en/vrtx',
    og: '/assets/images/og/vrtx-legal.jpg', type: 'article',
    title: {
      es: 'VRTX Legal — Proyecto web de portafolio por morfo',
      en: 'VRTX Legal — Web project by morfo'
    },
    desc: {
      es: 'Identidad de marca y sitio web bilingüe para VRTX Legal, firma boutique de abogados en Escazú, con diseño UX/UI y desarrollo frontend.',
      en: 'Brand identity and a bilingual website for VRTX Legal, a boutique law firm in Escazú, with UX/UI design and frontend development.'
    }
  },
  hub, web, redesign, seo, brand, hotels, lawyers, faq, process
];
