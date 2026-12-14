import { pathOf, rows, section, UI } from '../template.mjs';

const CASES = {
  nantipa: {
    name: 'Nantipa',
    es: 'Rediseño web para un hotel boutique en Santa Teresa: arquitectura pensada para reservar, experiencia mobile-first y SEO técnico desde la base.',
    en: 'Website redesign for a boutique hotel in Santa Teresa: architecture built around booking, a mobile-first experience and technical SEO from the ground up.'
  },
  blue: {
    name: 'Blue Zones Nicoya',
    es: 'Rediseño web para una marca costarricense de superalimentos de la Península de Nicoya, con cartografía satelital interactiva y catálogo de productos.',
    en: 'Website redesign for a Costa Rican superfood brand from the Nicoya Peninsula, with interactive satellite mapping and a product catalog.'
  },
  vrtx: {
    name: 'VRTX Legal',
    es: 'Identidad de marca y sitio bilingüe para una firma boutique de abogados en Escazú, con un blog de Insights.',
    en: 'Brand identity and a bilingual website for a boutique law firm in Escazú, with an Insights blog.'
  }
};

export function related(lang, ids) {
  const t = UI[lang];
  return section(t.related, t.relatedLabel, rows(ids.map((id) => ({
    href: pathOf(id, lang), name: CASES[id].name, desc: CASES[id][lang]
  }))));
}

export const L = pathOf;
export const WA = 'https://wa.me/50660558813';
export const waLink = (lang) => `<a href="${WA}" target="_blank" rel="noopener noreferrer">WhatsApp (+506 6055 8813)</a>`;
export const mailLink = '<a href="mailto:hola@morfo.dev">hola@morfo.dev</a>';
