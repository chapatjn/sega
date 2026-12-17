import { qa, qaSection } from '../template.mjs';
import { L, waLink, mailLink } from './common.mjs';

// Each answer: a short direct answer first, then detail. The same text feeds
// the visible page and the FAQPage JSON-LD, so they always match.
function items(lang) {
  const es = lang === 'es';
  const short = (s) => `<p class="short">${s}</p>`;
  return es ? [
    { q: '¿Cuánto cuesta una página web en Costa Rica?',
      a: short('Nuestros sitios web empiezan desde US$500. El precio final depende del alcance, y lo cotizamos después de una conversación corta.') +
        `<p>Lo que más influye es la cantidad de páginas, los idiomas, las funciones especiales (blog, catálogo, mapas, formularios) y si también necesitás identidad de marca. Con esa información te mandamos una propuesta por escrito con un precio cerrado, sin sorpresas.</p>` },
    { q: '¿Cuánto tarda en estar listo un sitio web?',
      a: short('Depende del tamaño del proyecto; en la propuesta te damos un calendario con fechas para cada etapa.') +
        `<p>Lo que más mueve los tiempos es tener listos los textos y las fotos, la cantidad de páginas e idiomas, y qué tan rápido damos las vueltas de revisión juntos.</p>` },
    { q: '¿Qué incluye el diseño de un sitio web?',
      a: short('Estructura, diseño UX/UI para celular y computadora, desarrollo, SEO técnico base y la puesta en línea.') +
        `<p>También configuramos el hosting, el dominio, Google Search Console y la analítica, y dejamos claras las formas de contacto (formulario, correo o WhatsApp). Si lo necesitás, sumamos versión en inglés e identidad de marca. Más detalle en <a href="${L('svc-web', lang)}">diseño web a medida</a>.</p>` },
    { q: '¿Quién se encarga del hosting y el dominio?',
      a: short('Nosotros los configuramos, pero quedan a tu nombre: el dominio y las cuentas son tuyos.') +
        `<p>Así nunca dependés de nosotros para acceder a tu propio sitio. Te ayudamos a elegir el hosting adecuado, conectamos el dominio y dejamos todo funcionando el día del lanzamiento.</p>` },
    { q: '¿Ofrecen mantenimiento después del lanzamiento?',
      a: short('Sí. Podés elegir un plan mensual en el que nos encargamos nosotros, pagar por cada cambio cuando lo necesitás, o hacer los cambios vos mismo.') +
        `<p>Cada opción tiene sentido para un tipo de negocio distinto: el plan mensual para quien actualiza seguido, el pago por cambio para quien casi no toca el sitio.</p>` },
    { q: '¿Puedo editar el sitio yo mismo?',
      a: short('Sí, si es lo que preferís.') +
        `<p>Algunos clientes quieren cambiar textos o fotos por su cuenta y otros prefieren que nos encarguemos nosotros. Lo hablamos desde la propuesta para que el sitio quede armado según cómo lo vas a usar.</p>` },
    { q: '¿Hacen sitios bilingües?',
      a: short('Sí. Trabajamos en español e inglés y hacemos sitios en los dos idiomas, o en más si hace falta.') +
        `<p>El sitio de <a href="${L('vrtx', lang)}">VRTX Legal</a> está en español e inglés, y el de <a href="${L('nantipa', lang)}">Nantipa</a> en español, inglés y portugués. Cada idioma tiene su propia dirección para que Google lo pueda mostrar a quien busca en ese idioma.</p>` },
    { q: '¿Cómo es el proceso de trabajo?',
      a: short('Son cinco pasos: conversación, propuesta, diseño, desarrollo y lanzamiento.') +
        `<p>Empezamos entendiendo tu negocio, te mandamos una propuesta por escrito, diseñamos y revisamos juntos, construimos el sitio y lo ponemos en línea. Cada paso está explicado en <a href="${L('process', lang)}">nuestro proceso</a>.</p>` },
    { q: '¿Cuáles son las formas de pago?',
      a: short('50 % al empezar y 50 % al lanzar. Aceptamos SINPE Móvil o transferencia bancaria, en colones o en dólares.') +
        `<p>Las condiciones exactas quedan por escrito en la propuesta antes de empezar.</p>` },
    { q: '¿Trabajan con negocios fuera de San José?',
      a: short('Sí. Nuestra base está en San José, pero trabajamos de forma remota con negocios de todo Costa Rica.') +
        `<p>Hicimos proyectos para un hotel en Santa Teresa, una marca de la Península de Nicoya y una firma en Escazú. Las reuniones son por videollamada y el día a día por WhatsApp o correo.</p>` },
    { q: '¿Pueden rediseñar el sitio que ya tengo?',
      a: short('Sí. Revisamos qué funciona y qué no, y lo rediseñamos sin perder lo que Google ya conoce de tu sitio.') +
        `<p>Es lo que hicimos con Nantipa y Blue Zones Nicoya. Más detalle en <a href="${L('svc-redesign', lang)}">rediseño web</a>.</p>` },
    { q: '¿Cómo los contacto?',
      a: short(`Por ${waLink(lang)}, por correo a ${mailLink} o desde el formulario de la página de inicio.`) +
        `<p>Contanos brevemente qué hace tu negocio y qué necesitás; te respondemos para coordinar una conversación.</p>` }
  ] : [
    { q: 'How much does a website cost in Costa Rica?',
      a: short('Our websites start at US$500. The final price depends on scope, and we quote it after a short conversation.') +
        `<p>The biggest factors are the number of pages, languages, special features (blog, catalog, maps, forms) and whether you also need a brand identity. With that information we send you a written proposal with a fixed price, no surprises.</p>` },
    { q: 'How long does a website take?',
      a: short('It depends on the size of the project; the proposal includes a timeline with dates for each stage.') +
        `<p>What moves the timeline most is having copy and photos ready, the number of pages and languages, and how quickly we go through review rounds together.</p>` },
    { q: 'What does website design include?',
      a: short('Structure, UX/UI design for mobile and desktop, development, technical SEO groundwork and launch.') +
        `<p>We also set up hosting, the domain, Google Search Console and analytics, and make the ways to contact you clear (form, email or WhatsApp). If you need them, we add an English version and a brand identity. More detail under <a href="${L('svc-web', lang)}">custom web design</a>.</p>` },
    { q: 'Who takes care of hosting and the domain?',
      a: short('We set them up, but they’re in your name: the domain and the accounts belong to you.') +
        `<p>That way you never depend on us to access your own site. We help you choose the right hosting, connect the domain and have everything working on launch day.</p>` },
    { q: 'Do you offer maintenance after launch?',
      a: short('Yes. You can choose a monthly plan where we handle it, pay per change when you need one, or make changes yourself.') +
        `<p>Each option suits a different kind of business: the monthly plan for those who update often, pay-per-change for those who rarely touch the site.</p>` },
    { q: 'Can I edit the site myself?',
      a: short('Yes, if that’s what you prefer.') +
        `<p>Some clients want to change copy or photos on their own and others prefer that we handle it. We talk about it in the proposal so the site is set up for how you’ll actually use it.</p>` },
    { q: 'Do you build bilingual websites?',
      a: short('Yes. We work in Spanish and English and build sites in both languages, or more if needed.') +
        `<p>The <a href="${L('vrtx', lang)}">VRTX Legal</a> site is in Spanish and English, and <a href="${L('nantipa', lang)}">Nantipa</a> is in Spanish, English and Portuguese. Each language has its own address so Google can show it to people searching in that language.</p>` },
    { q: 'What is your process?',
      a: short('Five steps: conversation, proposal, design, development and launch.') +
        `<p>We start by understanding your business, send a written proposal, design and review together, build the site and put it live. Each step is explained in <a href="${L('process', lang)}">our process</a>.</p>` },
    { q: 'How do payments work?',
      a: short('50% to start and 50% at launch. We accept SINPE Móvil or bank transfer, in colones or US dollars.') +
        `<p>The exact terms are set out in writing in the proposal before we begin.</p>` },
    { q: 'Do you work with businesses outside San José?',
      a: short('Yes. We’re based in San José, but we work remotely with businesses all over Costa Rica.') +
        `<p>We’ve done projects for a hotel in Santa Teresa, a brand from the Nicoya Peninsula and a firm in Escazú. Meetings happen over video call and day-to-day work over WhatsApp or email.</p>` },
    { q: 'Can you redesign the site I already have?',
      a: short('Yes. We review what works and what doesn’t, and redesign it without losing what Google already knows about your site.') +
        `<p>That’s what we did for Nantipa and Blue Zones Nicoya. More detail under <a href="${L('svc-redesign', lang)}">website redesign</a>.</p>` },
    { q: 'How do I contact you?',
      a: short(`On ${waLink(lang)}, by email at ${mailLink} or through the form on the home page.`) +
        `<p>Tell us briefly what your business does and what you need; we’ll reply to set up a conversation.</p>` }
  ];
}

export const faq = {
  id: 'faq', kind: 'content', src: 'scripts/content/faq.mjs', es: '/preguntas-frecuentes', en: '/en/faq',
  og: '/assets/images/og/morfo.png', type: 'website',
  crumb: { es: 'Preguntas frecuentes', en: 'FAQ' },
  title: {
    es: 'Preguntas frecuentes sobre diseño web | morfo',
    en: 'Web design FAQ: cost, timing, hosting | morfo'
  },
  desc: {
    es: 'Cuánto cuesta una página web en Costa Rica, cuánto tarda, qué incluye, hosting, mantenimiento, sitios bilingües y formas de pago. Respuestas claras de morfo.',
    en: 'How much a website costs in Costa Rica, how long it takes, what’s included, hosting, maintenance, bilingual sites and payment. Straight answers from morfo.'
  },
  h1: { es: 'Preguntas frecuentes sobre diseño web', en: 'Web design FAQ' },
  lead: {
    es: 'Las dudas que más nos hacen antes de empezar un proyecto, con respuestas directas. Si la tuya no está acá, escribinos.',
    en: 'The questions we hear most before starting a project, with straight answers. If yours isn’t here, get in touch.'
  },
  faq: (lang) => items(lang).map(({ q, a }) => ({ q, a: a.replace(/ class="short"/g, '').replace(/ target="_blank" rel="noopener noreferrer"/g, '') })),
  main(lang) {
    const list = items(lang).map((it, i) => qa(i + 1, it.q, it.a));
    return qaSection(lang === 'es' ? 'Respuestas' : 'Answers', lang === 'es' ? `${list.length} preguntas` : `${list.length} questions`, list);
  }
};
