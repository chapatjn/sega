// Site facts + page registry for scripts/build.mjs.
// Only facts confirmed by the founders go here — no invented values.

import { hub, web, redesign, seo, brand } from './content/services.mjs';
import { hotels, lawyers } from './content/industries.mjs';
import { faq } from './content/faq.mjs';
import { process } from './content/process.mjs';
import { review } from './content/review.mjs';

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
      es: 'Diseño web en Costa Rica — Estudio en San José | morfo',
      en: 'Web design in Costa Rica — Studio in San José | morfo'
    },
    desc: {
      es: 'Estudio de diseño web en San José, Costa Rica. Diseñamos sitios a medida, bilingües y con SEO técnico para hoteles, firmas y marcas de todo el país.',
      en: 'Web design studio in San José, Costa Rica. We build custom, bilingual websites with technical SEO for hotels, firms and brands across the country.'
    }
  },
  {
    id: 'blue', kind: 'static', footer: 'dark',
    crumb: { es: 'Blue Zones Nicoya', en: 'Blue Zones Nicoya' },
    caseStudy: { name: 'Blue Zones Nicoya', client: 'Blue Zones Nicoya', clientUrl: 'https://bluenicoya.com/', year: '2026' }, src: 'blue-zones/index.html', es: '/blue-zones', en: '/en/blue-zones',
    og: '/assets/images/og/blue-zones-nicoya.jpg', type: 'article',
    title: {
      es: 'Blue Zones Nicoya — Sitio web para marca de Nicoya | morfo',
      en: 'Blue Zones Nicoya — Superfood brand website | morfo'
    },
    desc: {
      es: 'Rediseño web de Blue Zones Nicoya, marca costarricense de superalimentos de la Península de Nicoya, con mapas satelitales interactivos y catálogo de productos.',
      en: 'Website redesign for Blue Zones Nicoya, a Costa Rican superfood brand from the Nicoya Peninsula, with interactive satellite mapping and a product catalog.'
    }
  },
  {
    id: 'nantipa', kind: 'static', footer: 'dark',
    crumb: { es: 'Nantipa', en: 'Nantipa' },
    caseStudy: { name: 'Nantipa', client: 'Nantipa', clientUrl: 'https://nantipa.com/', year: '2026' }, src: 'nantipa/index.html', es: '/nantipa', en: '/en/nantipa',
    og: '/assets/images/og/nantipa.jpg', type: 'article',
    title: {
      es: 'Nantipa — Diseño web para hotel en Santa Teresa | morfo',
      en: 'Nantipa — Boutique hotel web design in Santa Teresa | morfo'
    },
    desc: {
      es: 'Rediseño web de Nantipa, hotel boutique en Santa Teresa, Puntarenas: arquitectura pensada para reservar, diseño mobile-first y SEO técnico en tres idiomas.',
      en: 'Website redesign for Nantipa, a boutique hotel in Santa Teresa, Costa Rica: booking-focused structure, mobile-first design and technical SEO in three languages.'
    }
  },
  {
    id: 'vrtx', kind: 'static', footer: 'dark',
    crumb: { es: 'VRTX Legal', en: 'VRTX Legal' },
    caseStudy: { name: 'VRTX Legal', client: 'VRTX Legal', clientUrl: 'https://vrtxlegal.com/', year: '2026' }, src: 'vrtx/index.html', es: '/vrtx', en: '/en/vrtx',
    og: '/assets/images/og/vrtx-legal.jpg', type: 'article',
    title: {
      es: 'VRTX Legal — Diseño web para abogados en Escazú | morfo',
      en: 'VRTX Legal — Law firm web design in Escazú | morfo'
    },
    desc: {
      es: 'Marca y sitio bilingüe para VRTX Legal, firma boutique de abogados en Escazú, Costa Rica, especializada en fusiones y adquisiciones e inversión extranjera.',
      en: 'Brand identity and a bilingual website for VRTX Legal, a boutique law firm in Escazú, Costa Rica, focused on M&A, real estate and foreign investment.'
    }
  },
  hub, web, redesign, seo, brand, hotels, lawyers, faq, process, review
];
