import { qa, qaSection } from '../template.mjs';
import { related, L, waLink, mailLink } from './common.mjs';

// ── /diseno-web-para-hoteles ───────────────────────────────────────────
export const hotels = {
  id: 'hotels', kind: 'content', src: 'scripts/content/industries.mjs', es: '/diseno-web-para-hoteles', en: '/en/hotel-web-design',
  og: '/assets/images/og/nantipa.jpg', type: 'website',
  crumb: { es: 'Diseño web para hoteles', en: 'Hotel web design' },
  service: { name: { es: 'Diseño web para hoteles', en: 'Hotel website design' } },
  title: {
    es: 'Diseño web para hoteles en Costa Rica | morfo',
    en: 'Hotel website design in Costa Rica | morfo'
  },
  desc: {
    es: 'Diseño web para hoteles boutique en Costa Rica: sitios bilingües, rápidos en celular y pensados para reservas directas. Como Nantipa, en Santa Teresa.',
    en: 'Website design for boutique hotels in Costa Rica: bilingual, fast on mobile and built for direct bookings. We did it for Nantipa, in Santa Teresa.'
  },
  h1: { es: 'Diseño web para hoteles en Costa Rica', en: 'Hotel website design in Costa Rica' },
  lead: {
    es: 'Sitios para hoteles boutique, villas y alojamientos que quieren más reservas directas: bilingües, rápidos en el celular y con la misma calma que se siente en el lugar. Lo hicimos para Nantipa, en Santa Teresa.',
    en: 'Websites for boutique hotels, villas and stays that want more direct bookings: bilingual, fast on mobile and with the same calm guests feel on site. We did it for Nantipa, in Santa Teresa.'
  },
  main(lang) {
    const es = lang === 'es';
    const items = es ? [
      qa(1, '¿Qué necesita el sitio web de un hotel?', `
        <p class="short">Que un huésped entienda en segundos cómo se siente quedarse ahí, y que llegue a reservar sin perderse en el camino.</p>
        <ul>
          <li>Fotos grandes y un diseño que transmita la atmósfera del lugar.</li>
          <li>Habitaciones o villas con la información que el huésped busca antes de decidir.</li>
          <li>Un camino corto y claro hacia la reserva, en cada página.</li>
          <li>Versión en inglés (y otros idiomas si tu público lo pide), cada una con su propia dirección.</li>
          <li>Carga rápida en el celular, incluso con mala señal.</li>
          <li>Ubicación y cómo llegar, explicados sin vueltas.</li>
          <li>Espacio para lo que te hace distinto: restaurante, bienestar, experiencias.</li>
        </ul>`),
      qa(2, '¿Por qué importan las reservas directas?', `
        <p class="short">Porque cada reserva que entra por tu sitio es una reserva sin comisión de intermediario y con un huésped que ya conoce tu marca.</p>
        <p>Las plataformas de reservas son útiles para que te descubran, pero cobran comisión por cada estadía y controlan cómo se presenta tu hotel. Tu sitio es el único lugar donde decidís la experiencia completa: las fotos, el tono, lo que destacás y cómo te contactan. Un sitio claro y rápido le da al huésped una razón para reservar directo.</p>`),
      qa(3, '¿Cómo fue el proyecto de Nantipa?', `
        <p class="short">Rediseñamos el sitio de un hotel boutique en Santa Teresa para convertir visitantes en huéspedes, sin perder su esencia cálida y orgánica.</p>
        <p>Nantipa ofrece una auténtica experiencia de playa tica en uno de los destinos más buscados de Costa Rica. Reorganizamos la arquitectura de información para que el usuario llegue a reservar con la menor fricción posible y diseñamos una experiencia mobile-first que refleja el ritmo tranquilo de Santa Teresa. El sitio presenta sus villas frente al mar, su restaurante, su propuesta de bienestar y sus experiencias, en español, inglés y portugués, con SEO técnico desde la base. <a href="${L('nantipa', lang)}">Ver el proyecto completo</a>.</p>`),
      qa(4, '¿Trabajan con hoteles en Guanacaste, Nosara o Santa Teresa?', `
        <p class="short">Sí. Trabajamos de forma remota con negocios en todo Costa Rica, y ya hicimos un hotel en Santa Teresa.</p>
        <p>Destinos como Santa Teresa, Nosara o las playas de Guanacaste reciben muchos huéspedes que buscan y reservan en inglés desde fuera del país, y muchos hoteles de la zona tienen dueños extranjeros. Por eso un sitio bilingüe, rápido y bien indexado en ambos idiomas no es un lujo: es la vitrina principal del hotel.</p>`),
      qa(5, '¿En qué idiomas debería estar el sitio de un hotel?', `
        <p class="short">Como mínimo en español e inglés; agregá otros idiomas si una parte importante de tus huéspedes los habla.</p>
        <p>Nantipa, por ejemplo, está en español, inglés y portugués. Lo importante es que cada idioma tenga su propia página, conectada con etiquetas hreflang, para que Google le muestre a cada persona la versión correcta. Lo explicamos en detalle en <a href="${L('svc-seo', lang)}">SEO técnico</a>.</p>`),
      qa(6, '¿Cómo empezamos?', `
        <p class="short">Con una conversación sobre tu hotel, tus huéspedes y cómo reservan hoy; después te mandamos una propuesta con precio y calendario.</p>
        <p>Si ya tenés sitio, mandanos el enlace y lo revisamos antes de hablar. Podés ver <a href="${L('process', lang)}">nuestro proceso</a> o escribirnos por ${waLink(lang)} o a ${mailLink}.</p>`)
    ] : [
      qa(1, 'What does a hotel website need?', `
        <p class="short">To let a guest understand in seconds what staying there feels like, and to get them to the booking step without losing them along the way.</p>
        <ul>
          <li>Large photos and a design that conveys the atmosphere of the place.</li>
          <li>Rooms or villas with the information guests look for before deciding.</li>
          <li>A short, clear path to booking from every page.</li>
          <li>An English version (and other languages if your guests need them), each at its own address.</li>
          <li>Fast loading on mobile, even on a weak signal.</li>
          <li>Location and how to get there, explained plainly.</li>
          <li>Room for what makes you different: restaurant, wellness, experiences.</li>
        </ul>`),
      qa(2, 'Why do direct bookings matter?', `
        <p class="short">Because every booking that comes through your own site carries no middleman commission and brings a guest who already knows your brand.</p>
        <p>Booking platforms help people discover you, but they charge a commission on every stay and control how your hotel is presented. Your website is the one place where you decide the whole experience: the photos, the tone, what you highlight and how guests reach you. A clear, fast site gives guests a reason to book direct.</p>`),
      qa(3, 'How did the Nantipa project go?', `
        <p class="short">We redesigned a Santa Teresa boutique hotel’s website to turn visitors into guests, without losing its warm, organic feel.</p>
        <p>Nantipa offers an authentic Costa Rican beach experience in one of the country’s most sought-after destinations. We reorganized the information architecture so guests reach the booking step with as little friction as possible and designed a mobile-first experience that reflects Santa Teresa’s relaxed pace. The site presents its oceanfront villas, restaurant, wellness offering and experiences in Spanish, English and Portuguese, with technical SEO from the ground up. <a href="${L('nantipa', lang)}">See the full project</a>.</p>`),
      qa(4, 'Do you work with hotels in Guanacaste, Nosara or Santa Teresa?', `
        <p class="short">Yes. We work remotely with businesses all over Costa Rica, and we’ve already built a hotel site in Santa Teresa.</p>
        <p>Destinations like Santa Teresa, Nosara and the Guanacaste beaches get many guests who search and book in English from abroad, and many hotels in the area have foreign owners. That makes a bilingual, fast site that’s properly indexed in both languages more than a nice-to-have: it’s the hotel’s main shop window.</p>`),
      qa(5, 'Which languages should a hotel website be in?', `
        <p class="short">At least Spanish and English; add more if a significant share of your guests speak them.</p>
        <p>Nantipa, for example, is in Spanish, English and Portuguese. What matters is that each language has its own page, linked with hreflang tags, so Google shows each person the right version. We explain it in detail under <a href="${L('svc-seo', lang)}">technical SEO</a>.</p>`),
      qa(6, 'How do we get started?', `
        <p class="short">With a conversation about your hotel, your guests and how they book today; then we send you a proposal with price and timeline.</p>
        <p>If you already have a site, send us the link and we’ll review it before we talk. See <a href="${L('process', lang)}">our process</a> or message us on ${waLink(lang)} or at ${mailLink}.</p>`)
    ];
    return qaSection(es ? 'Sitios web para hoteles' : 'Hotel websites', es ? 'Preguntas frecuentes' : 'Common questions', items)
      + related(lang, ['nantipa']);
  }
};

// ── /diseno-web-para-abogados ──────────────────────────────────────────
export const lawyers = {
  id: 'lawyers', kind: 'content', src: 'scripts/content/industries.mjs', es: '/diseno-web-para-abogados', en: '/en/law-firm-web-design',
  og: '/assets/images/og/vrtx-legal.jpg', type: 'website',
  crumb: { es: 'Diseño web para abogados', en: 'Law firm web design' },
  service: { name: { es: 'Diseño web para abogados', en: 'Law firm website design' } },
  title: {
    es: 'Diseño web para abogados en Costa Rica | morfo',
    en: 'Law firm website design in Costa Rica | morfo'
  },
  desc: {
    es: 'Diseño web para firmas de abogados en Costa Rica: sitios bilingües con marca propia, áreas de práctica claras y blog de Insights. Lo hicimos para VRTX Legal.',
    en: 'Website design for law firms in Costa Rica: bilingual sites with their own brand, clear practice areas and an Insights blog. We did it for VRTX Legal in Escazú.'
  },
  h1: { es: 'Diseño web para firmas de abogados en Costa Rica', en: 'Website design for law firms in Costa Rica' },
  lead: {
    es: 'Sitios bilingües para despachos y firmas boutique que necesitan transmitir solidez y criterio desde la primera pantalla. Lo hicimos para VRTX Legal, en Escazú.',
    en: 'Bilingual websites for boutique practices and law firms that need to convey authority and judgment from the very first screen. We did it for VRTX Legal, in Escazú.'
  },
  main(lang) {
    const es = lang === 'es';
    const items = es ? [
      qa(1, '¿Qué busca un cliente en el sitio de una firma de abogados?', `
        <p class="short">Confianza: saber quiénes son, en qué son expertos y cómo contactarlos, sin tener que buscar.</p>
        <p>Antes de escribirle a una firma, una persona o una empresa quiere entender si ese despacho resuelve su tipo de caso, quién lo va a atender y qué experiencia tiene. Un sitio claro responde esas preguntas en pocos segundos y hace que el siguiente paso, escribir o llamar, sea obvio.</p>`),
      qa(2, '¿Qué páginas debería tener?', `
        <p class="short">Las que responden esas preguntas, en este orden de importancia.</p>
        <ul>
          <li>Áreas de práctica, cada una explicada en lenguaje claro.</li>
          <li>Equipo y liderazgo, con trayectoria real.</li>
          <li>Enfoque de la firma: cómo trabajan y por qué es distinto.</li>
          <li>Insights o publicaciones, donde la firma comparte su criterio.</li>
          <li>Contacto directo, visible en todas las páginas.</li>
        </ul>`),
      qa(3, '¿Por qué un sitio bilingüe?', `
        <p class="short">Porque muchas firmas en Costa Rica atienden clientes e inversionistas que buscan y leen en inglés.</p>
        <p>Para una firma que asesora inversión extranjera, fusiones y adquisiciones o desarrollo inmobiliario, la versión en inglés no es una traducción opcional: es la puerta de entrada para buena parte de sus clientes. Cada idioma debe tener su propia dirección para que Google lo muestre a quien corresponde.</p>`),
      qa(4, '¿Para qué sirve un blog de Insights?', `
        <p class="short">Para demostrar criterio antes de la primera reunión, y darle a Google contenido sobre los temas que la firma domina.</p>
        <p>Un artículo bien escrito sobre un cambio normativo o un tipo de operación muestra cómo piensa la firma mejor que cualquier eslogan. Además, cada publicación es una página más que puede aparecer cuando alguien busca ese tema. Por eso el sitio de VRTX Legal incluye un blog de Insights.</p>`),
      qa(5, '¿Cómo fue el proyecto de VRTX Legal?', `
        <p class="short">Creamos la marca desde cero y un sitio bilingüe (ES/EN) con blog de Insights para una firma boutique de abogados en Escazú.</p>
        <p>VRTX Legal está liderada por Eduardo Zúñiga, ex socio director de Dentons en Costa Rica, y asesora en fusiones y adquisiciones, desarrollo inmobiliario, y derecho corporativo e inversión extranjera. El reto era transmitir la solidez de una firma internacional con la cercanía de un despacho boutique. Diseñamos logo, brandbook y papelería, y un sitio que alterna secciones oscuras y claras con un acento naranja y una “V” animada como firma visual. <a href="${L('vrtx', lang)}">Ver el proyecto</a>.</p>`),
      qa(6, '¿El sitio ayuda a que me encuentren en Google?', `
        <p class="short">Sí, si está bien construido: cada área de práctica con su propia página, en cada idioma, y con SEO técnico desde la base.</p>
        <p>Una página clara por área de práctica le permite a Google mostrar tu firma cuando alguien busca ese tema específico. Sumado a un blog de Insights, la versión en inglés con su propia dirección y un perfil de empresa en Google con los mismos datos que el sitio, la firma tiene más formas de aparecer. Más detalle en <a href="${L('svc-seo', lang)}">SEO técnico</a>.</p>`),
      qa(7, '¿Cómo empezamos?', `
        <p class="short">Con una conversación sobre tu firma, tus áreas de práctica y tus clientes; después te mandamos una propuesta con precio y calendario.</p>
        <p>Si tu firma todavía no tiene una marca definida, podemos diseñarla junto con el sitio: mirá <a href="${L('svc-brand', lang)}">identidad de marca</a>. Escribinos por ${waLink(lang)} o a ${mailLink}.</p>`)
    ] : [
      qa(1, 'What does a client look for on a law firm’s website?', `
        <p class="short">Trust: knowing who you are, what you’re expert in and how to reach you, without having to dig.</p>
        <p>Before contacting a firm, a person or company wants to know whether it handles their kind of matter, who will look after them and what experience they have. A clear site answers those questions in seconds and makes the next step — writing or calling — obvious.</p>`),
      qa(2, 'Which pages should it have?', `
        <p class="short">The ones that answer those questions, in this order of importance.</p>
        <ul>
          <li>Practice areas, each explained in plain language.</li>
          <li>Team and leadership, with real track records.</li>
          <li>The firm’s approach: how you work and why it’s different.</li>
          <li>Insights or publications, where the firm shares its thinking.</li>
          <li>Direct contact, visible on every page.</li>
        </ul>`),
      qa(3, 'Why a bilingual website?', `
        <p class="short">Because many firms in Costa Rica serve clients and investors who search and read in English.</p>
        <p>For a firm advising on foreign investment, mergers and acquisitions or real estate development, the English version isn’t an optional translation: it’s the front door for a large share of its clients. Each language should have its own address so Google shows it to the right people.</p>`),
      qa(4, 'What is an Insights blog for?', `
        <p class="short">To show judgment before the first meeting, and to give Google content on the topics the firm knows best.</p>
        <p>A well-written article about a regulatory change or a type of transaction shows how a firm thinks better than any slogan. And every post is one more page that can appear when someone searches for that topic. That’s why the VRTX Legal site includes an Insights blog.</p>`),
      qa(5, 'How did the VRTX Legal project go?', `
        <p class="short">We created the brand from scratch and a bilingual (ES/EN) website with an Insights blog for a boutique law firm in Escazú.</p>
        <p>VRTX Legal is led by Eduardo Zúñiga, former managing partner of Dentons Costa Rica, and advises on mergers and acquisitions, real estate development, and corporate and foreign investment. The challenge was to convey the strength of an international firm with the closeness of a boutique practice. We designed the logo, brandbook and stationery, and a site that alternates dark and light sections with an orange accent and an animated “V” as its visual signature. <a href="${L('vrtx', lang)}">See the project</a>.</p>`),
      qa(6, 'Will the site help people find us on Google?', `
        <p class="short">Yes, if it’s built properly: each practice area on its own page, in each language, with technical SEO from the ground up.</p>
        <p>A clear page per practice area lets Google show your firm when someone searches for that specific topic. Add an Insights blog, an English version at its own address and a Google Business Profile with the same details as the site, and the firm has more ways to show up. More detail under <a href="${L('svc-seo', lang)}">technical SEO</a>.</p>`),
      qa(7, 'How do we get started?', `
        <p class="short">With a conversation about your firm, your practice areas and your clients; then we send you a proposal with price and timeline.</p>
        <p>If your firm doesn’t have a defined brand yet, we can design it alongside the website: see <a href="${L('svc-brand', lang)}">brand identity</a>. Message us on ${waLink(lang)} or at ${mailLink}.</p>`)
    ];
    return qaSection(es ? 'Sitios web para firmas' : 'Law firm websites', es ? 'Preguntas frecuentes' : 'Common questions', items)
      + related(lang, ['vrtx']);
  }
};
