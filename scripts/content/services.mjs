import { qa, qaSection, rows, section } from '../template.mjs';
import { related, L, waLink, mailLink } from './common.mjs';

const OG = '/assets/images/og/morfo.png';

// ── /servicios ─────────────────────────────────────────────────────────
export const hub = {
  id: 'services', kind: 'content', src: 'scripts/content/services.mjs', es: '/servicios', en: '/en/services', og: OG, type: 'website',
  crumb: { es: 'Servicios', en: 'Services' },
  title: {
    es: 'Servicios de diseño web en Costa Rica | morfo',
    en: 'Web design services in Costa Rica | morfo'
  },
  desc: {
    es: 'Diseño web a medida, rediseño, SEO técnico e identidad de marca para negocios en Costa Rica. Un estudio de dos hermanos en San José, en español e inglés.',
    en: 'Custom web design, redesigns, technical SEO and brand identity for businesses in Costa Rica. A studio run by two brothers in San José, in Spanish and English.'
  },
  h1: { es: 'Servicios de diseño web en Costa Rica', en: 'Web design services in Costa Rica' },
  lead: {
    es: 'Somos morfo, un estudio de dos hermanos en San José. Diseñamos, programamos y posicionamos sitios web para negocios de todo Costa Rica, en español y en inglés. Acá está lo que hacemos y para quién tiene sentido cada servicio.',
    en: 'We are morfo, a studio run by two brothers in San José. We design, build and position websites for businesses across Costa Rica, in Spanish and English. Here is what we do and who each service is for.'
  },
  main(lang) {
    const es = lang === 'es';
    const list = rows([
      { href: L('svc-web', lang), name: es ? 'Diseño web' : 'Web design',
        desc: es ? 'Sitios diseñados desde cero para tu negocio, sin plantillas, rápidos y pensados primero para el celular.' : 'Websites designed from scratch for your business, no templates, fast and built mobile-first.' },
      { href: L('svc-redesign', lang), name: es ? 'Rediseño web' : 'Website redesign',
        desc: es ? 'Para sitios que ya existen pero se ven viejos, cargan lento o no traen consultas. Como Nantipa y Blue Zones Nicoya.' : 'For existing sites that look dated, load slowly or don’t bring in enquiries. Like Nantipa and Blue Zones Nicoya.' },
      { href: L('svc-seo', lang), name: es ? 'SEO técnico' : 'Technical SEO',
        desc: es ? 'La base para que Google encuentre, entienda y muestre tu sitio: estructura, velocidad, metadatos e idiomas.' : 'The groundwork that lets Google find, understand and show your site: structure, speed, metadata and languages.' },
      { href: L('svc-brand', lang), name: es ? 'Identidad de marca' : 'Brand identity',
        desc: es ? 'Logo, sistema visual, brandbook y papelería, diseñados junto con el sitio. Como VRTX Legal.' : 'Logo, visual system, brandbook and stationery, designed alongside the website. Like VRTX Legal.' }
    ]);
    const industries = rows([
      { href: L('hotels', lang), name: es ? 'Hoteles' : 'Hotels',
        desc: es ? 'Sitios bilingües para hoteles boutique y alojamientos que quieren más reservas directas.' : 'Bilingual websites for boutique hotels and stays that want more direct bookings.' },
      { href: L('lawyers', lang), name: es ? 'Abogados' : 'Law firms',
        desc: es ? 'Sitios bilingües para firmas y despachos boutique que necesitan transmitir solidez.' : 'Bilingual websites for law firms and boutique practices that need to convey authority.' }
    ]);
    const items = es ? [
      qa(1, '¿Qué hace morfo exactamente?', `
        <p class="short">Diseñamos y construimos sitios web completos: la estructura, el diseño, el código, el SEO técnico y la puesta en línea.</p>
        <p>Nos encargamos de todo nosotros dos. Las mismas personas que te escuchan en la primera conversación son las que diseñan las pantallas, escriben el código y conectan el dominio el día del lanzamiento. Eso hace que nada se pierda entre un vendedor, un diseñador y un programador, y que las decisiones se tomen rápido.</p>
        <p>También diseñamos identidades de marca cuando el proyecto lo necesita, y trabajamos UX/UI, motion y estrategia digital como parte del mismo proceso, no como servicios sueltos.</p>`),
      qa(2, '¿Con qué tipo de negocios trabajan?', `
        <p class="short">Con negocios de Costa Rica que necesitan que su sitio web trabaje para ellos: hoteles, marcas de producto y firmas profesionales.</p>
        <p>Hasta ahora hicimos el sitio de un hotel boutique en Santa Teresa (<a href="${L('nantipa', lang)}">Nantipa</a>), de una marca de superalimentos de la Península de Nicoya (<a href="${L('blue', lang)}">Blue Zones Nicoya</a>) y la marca y el sitio de una firma de abogados en Escazú (<a href="${L('vrtx', lang)}">VRTX Legal</a>). Lo que tienen en común: un negocio con algo real que contar y un sitio que no estaba a la altura.</p>`),
      qa(3, '¿Trabajan solo en San José?', `
        <p class="short">No. Nuestra base está en San José, pero trabajamos de forma remota con negocios de todo Costa Rica.</p>
        <p>Las reuniones se hacen por videollamada y el día a día por WhatsApp o correo. Nantipa está en Santa Teresa, Blue Zones Nicoya en la Península de Nicoya y VRTX Legal en Escazú: la distancia no cambia el proceso.</p>`),
      qa(4, '¿Por qué un estudio pequeño y no una agencia grande?', `
        <p class="short">Porque tomamos pocos proyectos a la vez y nos metemos de lleno en cada uno.</p>
        <p>Hablás directamente con quienes hacen el trabajo, sin intermediarios. Eso significa respuestas claras, menos reuniones y un sitio pensado para tu negocio en particular, no armado en serie. Nos importa que el sitio quede bien hecho y que de verdad te funcione, no solo que se vea lindo.</p>`),
      qa(5, '¿Cómo empezamos?', `
        <p class="short">Con una conversación corta por llamada o WhatsApp; después te mandamos una propuesta por escrito.</p>
        <p>La propuesta incluye el alcance, las páginas, los idiomas, el precio y el calendario. Podés ver cada paso en <a href="${L('process', lang)}">nuestro proceso</a> y las dudas más comunes en <a href="${L('faq', lang)}">preguntas frecuentes</a>. Para escribirnos: ${waLink(lang)} o ${mailLink}.</p>`),
      qa(6, '¿Atienden en inglés?', `
        <p class="short">Sí. Trabajamos en español y en inglés, y hacemos sitios en los dos idiomas.</p>
        <p>Muchos negocios en Costa Rica tienen dueños o clientes que hablan inglés: hoteles en zonas de playa, firmas que asesoran inversión extranjera, marcas que exportan. Podemos llevar todo el proyecto en inglés y construir un sitio donde cada idioma tiene su propia dirección, para que Google lo muestre a quien corresponde.</p>`)
    ] : [
      qa(1, 'What exactly does morfo do?', `
        <p class="short">We design and build complete websites: the structure, the design, the code, the technical SEO and the launch.</p>
        <p>The two of us handle everything. The same people who listen to you on the first call design the screens, write the code and connect the domain on launch day. Nothing gets lost between a salesperson, a designer and a developer, and decisions get made quickly.</p>
        <p>We also design brand identities when a project needs one, and we treat UX/UI, motion and digital strategy as part of the same process rather than separate services.</p>`),
      qa(2, 'What kind of businesses do you work with?', `
        <p class="short">Businesses in Costa Rica that need their website to work for them: hotels, product brands and professional firms.</p>
        <p>So far we’ve built the site for a boutique hotel in Santa Teresa (<a href="${L('nantipa', lang)}">Nantipa</a>), for a superfood brand from the Nicoya Peninsula (<a href="${L('blue', lang)}">Blue Zones Nicoya</a>), and the brand and site for a law firm in Escazú (<a href="${L('vrtx', lang)}">VRTX Legal</a>). What they share: a business with something real to say and a website that wasn’t living up to it.</p>`),
      qa(3, 'Do you only work in San José?', `
        <p class="short">No. We’re based in San José, but we work remotely with businesses all over Costa Rica.</p>
        <p>Meetings happen over video call and day-to-day work over WhatsApp or email. Nantipa is in Santa Teresa, Blue Zones Nicoya on the Nicoya Peninsula and VRTX Legal in Escazú — distance doesn’t change the process.</p>`),
      qa(4, 'Why a small studio instead of a big agency?', `
        <p class="short">Because we take on a few projects at a time and fully commit to each one.</p>
        <p>You talk directly to the people doing the work, with no middlemen. That means clear answers, fewer meetings and a site built for your business specifically, not assembled on a production line. We care about the site being built properly and genuinely working for you, not just looking good.</p>`),
      qa(5, 'How do we get started?', `
        <p class="short">With a short call or WhatsApp chat; then we send you a written proposal.</p>
        <p>The proposal covers scope, pages, languages, price and timeline. You can see every step in <a href="${L('process', lang)}">our process</a> and common questions in the <a href="${L('faq', lang)}">FAQ</a>. To reach us: ${waLink(lang)} or ${mailLink}.</p>`),
      qa(6, 'Do you work in English?', `
        <p class="short">Yes. We work in Spanish and English, and we build sites in both languages.</p>
        <p>Many businesses in Costa Rica have owners or clients who speak English: beach-town hotels, firms advising on foreign investment, brands that export. We can run the whole project in English and build a site where each language has its own address, so Google shows it to the right people.</p>`)
    ];
    return section(es ? 'Lo que hacemos' : 'What we do', es ? '04 servicios' : '04 services', list)
      + section(es ? 'Por industria' : 'By industry', es ? 'Experiencia real' : 'Real experience', industries)
      + qaSection(es ? 'Preguntas sobre el estudio' : 'Questions about the studio', '', items);
  }
};

// ── /servicios/diseno-web ──────────────────────────────────────────────
export const web = {
  id: 'svc-web', kind: 'content', src: 'scripts/content/services.mjs', parent: 'services', es: '/servicios/diseno-web', en: '/en/services/web-design', og: OG, type: 'website',
  crumb: { es: 'Diseño web', en: 'Web design' },
  service: { name: { es: 'Diseño web a medida', en: 'Custom web design' } },
  title: {
    es: 'Diseño web a medida en Costa Rica | morfo',
    en: 'Custom web design in Costa Rica | morfo'
  },
  desc: {
    es: 'Diseño web a medida en Costa Rica: sitios hechos desde cero, rápidos en celular, bilingües si hace falta y con SEO técnico desde la base. Estudio en San José.',
    en: 'Custom web design in Costa Rica: sites built from scratch, fast on mobile, bilingual when you need it and with technical SEO from day one. Studio in San José.'
  },
  h1: { es: 'Diseño web a medida en Costa Rica', en: 'Custom web design in Costa Rica' },
  lead: {
    es: 'Un sitio web hecho para tu negocio, no adaptado de una plantilla. Lo diseñamos desde cero, lo construimos pensando primero en el celular y lo dejamos listo para que Google lo encuentre.',
    en: 'A website made for your business, not adapted from a template. We design it from scratch, build it mobile-first and set it up so Google can find it.'
  },
  main(lang) {
    const es = lang === 'es';
    const items = es ? [
      qa(1, '¿Qué significa que un sitio web sea “a medida”?', `
        <p class="short">Que la estructura, el diseño y el contenido salen de tu negocio y de tus clientes, no de un tema prediseñado.</p>
        <p>Empezamos por entender quién visita tu sitio, qué necesita encontrar y qué querés que haga: reservar, escribirte, comprar o agendar una cita. A partir de eso definimos las páginas, el orden de la información y el sistema visual. El resultado es un sitio que se parece a tu marca y que guía a cada visitante hacia la acción que te importa.</p>
        <p>Una plantilla obliga a acomodar tu negocio a un diseño que se pensó para otro. Un sitio a medida hace lo contrario.</p>`),
      qa(2, '¿Qué incluye un proyecto de diseño web?', `
        <p class="short">Todo lo necesario para que el sitio salga en línea y funcione: estructura, diseño, desarrollo, SEO técnico y lanzamiento.</p>
        <ul>
          <li>Arquitectura de contenido: qué páginas hacen falta y qué va en cada una.</li>
          <li>Diseño UX/UI de cada página, en celular y en computadora.</li>
          <li>Desarrollo frontend, con animaciones donde suman y no estorban.</li>
          <li>SEO técnico base: URLs limpias, títulos y descripciones, datos estructurados y sitemap.</li>
          <li>Versión en inglés u otros idiomas, si tu negocio la necesita.</li>
          <li>Formas de contacto claras: formulario, correo o WhatsApp.</li>
          <li>Configuración de hosting, dominio, Search Console y analítica, todo a tu nombre.</li>
        </ul>`),
      qa(3, '¿Con qué tecnología construyen los sitios?', `
        <p class="short">Elegimos la herramienta según lo que necesita cada proyecto.</p>
        <p>El sitio de <a href="${L('nantipa', lang)}">Nantipa</a> está construido con Astro, un framework moderno que genera páginas muy livianas, ideales para velocidad y SEO. El de <a href="${L('vrtx', lang)}">VRTX Legal</a> está hecho en Framer. Para decidir pensamos en la velocidad, la cantidad de contenido, los idiomas y en quién va a actualizar el sitio después del lanzamiento.</p>`),
      qa(4, '¿Por qué es tan importante que funcione bien en el celular?', `
        <p class="short">Porque la mayoría de la gente va a conocer tu negocio desde el teléfono, y Google evalúa tu sitio a partir de su versión móvil.</p>
        <p>Por eso diseñamos primero para pantallas pequeñas: textos que se leen sin hacer zoom, botones fáciles de tocar, imágenes livianas y la información importante arriba. Después adaptamos el diseño a pantallas grandes. En Nantipa, la experiencia mobile-first fue parte central del rediseño.</p>`),
      qa(5, '¿Cuánto cuesta y cuánto tarda un sitio a medida?', `
        <p class="short">Los sitios empiezan desde US$500; el precio final depende de la cantidad de páginas, idiomas y funciones. Después de una primera conversación te mandamos una propuesta con precio y calendario definidos.</p>
        <p>No hay un precio único porque un sitio de una página y uno bilingüe con catálogo no se parecen en nada. La forma de pago es 50 % al empezar y 50 % al lanzar. Más detalles en <a href="${L('faq', lang)}">preguntas frecuentes</a>.</p>`),
      qa(6, '¿Qué pasa después del lanzamiento?', `
        <p class="short">El sitio, el dominio y las cuentas quedan a tu nombre, y vos elegís cómo mantenerlo.</p>
        <p>Podés tener un plan mensual en el que nosotros nos encargamos de los cambios, pagar por cada cambio cuando lo necesitás, o hacer los cambios vos mismo. Escribinos por ${waLink(lang)} o a ${mailLink} si querés hablar de tu proyecto.</p>`)
    ] : [
      qa(1, 'What does a “custom” website actually mean?', `
        <p class="short">That the structure, the design and the content come from your business and your customers, not from a pre-made theme.</p>
        <p>We start by understanding who visits your site, what they need to find and what you want them to do: book, write to you, buy or schedule a meeting. From there we define the pages, the order of information and the visual system. The result is a site that looks like your brand and guides every visitor toward the action that matters to you.</p>
        <p>A template forces your business to fit a design that was made for someone else. A custom site does the opposite.</p>`),
      qa(2, 'What does a web design project include?', `
        <p class="short">Everything needed for the site to go live and work: structure, design, development, technical SEO and launch.</p>
        <ul>
          <li>Content architecture: which pages you need and what goes on each one.</li>
          <li>UX/UI design for every page, on mobile and desktop.</li>
          <li>Frontend development, with animation where it adds rather than distracts.</li>
          <li>Technical SEO groundwork: clean URLs, titles and descriptions, structured data and a sitemap.</li>
          <li>An English or other-language version, if your business needs one.</li>
          <li>Clear ways to get in touch: form, email or WhatsApp.</li>
          <li>Hosting, domain, Search Console and analytics set up, all in your name.</li>
        </ul>`),
      qa(3, 'What technology do you build with?', `
        <p class="short">We pick the tool based on what each project needs.</p>
        <p>The <a href="${L('nantipa', lang)}">Nantipa</a> site is built with Astro, a modern framework that produces very light pages — great for speed and SEO. <a href="${L('vrtx', lang)}">VRTX Legal</a> is built in Framer. To decide, we look at speed, the amount of content, languages and who will update the site after launch.</p>`),
      qa(4, 'Why does mobile matter so much?', `
        <p class="short">Because most people will first meet your business on their phone, and Google evaluates your site based on its mobile version.</p>
        <p>So we design for small screens first: text you can read without zooming, buttons that are easy to tap, light images and the important information at the top. Then we adapt the design to larger screens. At Nantipa, the mobile-first experience was central to the redesign.</p>`),
      qa(5, 'How much does a custom website cost, and how long does it take?', `
        <p class="short">Sites start at US$500; the final price depends on the number of pages, languages and features. After a first conversation we send you a proposal with a fixed price and timeline.</p>
        <p>There’s no single price because a one-page site and a bilingual site with a catalog have little in common. Payment is 50% to start and 50% at launch. More details in the <a href="${L('faq', lang)}">FAQ</a>.</p>`),
      qa(6, 'What happens after launch?', `
        <p class="short">The site, the domain and the accounts are in your name, and you choose how to maintain it.</p>
        <p>You can have a monthly plan where we handle changes, pay per change when you need one, or make changes yourself. Message us on ${waLink(lang)} or at ${mailLink} to talk about your project.</p>`)
    ];
    return qaSection(es ? 'Diseño web, paso a paso' : 'Web design, step by step', es ? 'Preguntas frecuentes' : 'Common questions', items)
      + related(lang, ['nantipa', 'vrtx', 'blue']);
  }
};

// ── /servicios/rediseno-web ────────────────────────────────────────────
export const redesign = {
  id: 'svc-redesign', kind: 'content', src: 'scripts/content/services.mjs', parent: 'services', es: '/servicios/rediseno-web', en: '/en/services/website-redesign', og: OG, type: 'website',
  crumb: { es: 'Rediseño web', en: 'Website redesign' },
  service: { name: { es: 'Rediseño web', en: 'Website redesign' } },
  title: {
    es: 'Rediseño web en Costa Rica | morfo',
    en: 'Website redesign in Costa Rica | morfo'
  },
  desc: {
    es: 'Rediseño web para negocios en Costa Rica que ya tienen sitio pero se ve viejo, carga lento o no trae clientes. Sin perder lo que Google ya conoce de tu sitio.',
    en: 'Website redesign for Costa Rican businesses whose site looks dated, loads slowly or doesn’t bring in clients, without losing what Google already knows.'
  },
  h1: { es: 'Rediseño web para negocios que ya tienen sitio', en: 'Website redesign for businesses that already have a site' },
  lead: {
    es: 'Si tu sitio ya existe pero no se parece a tu negocio de hoy, es lento o no te trae consultas, un rediseño lo pone al día. Es lo que hicimos con Nantipa y con Blue Zones Nicoya.',
    en: 'If your site exists but doesn’t look like your business today, is slow, or doesn’t bring in enquiries, a redesign brings it up to date. That’s what we did for Nantipa and Blue Zones Nicoya.'
  },
  main(lang) {
    const es = lang === 'es';
    const items = es ? [
      qa(1, '¿Cuándo conviene rediseñar un sitio web?', `
        <p class="short">Cuando el sitio ya no representa a tu negocio o le está costando clientes.</p>
        <p>Algunas señales claras:</p>
        <ul>
          <li>Se ve viejo y no refleja la calidad de lo que ofrecés.</li>
          <li>En el celular cuesta leerlo o tocar los botones.</li>
          <li>Tarda en cargar, sobre todo con señal débil.</li>
          <li>La gente te escribe para preguntar cosas que deberían estar en el sitio.</li>
          <li>No aparece en Google cuando buscan lo que hacés.</li>
          <li>Agregaste servicios, idiomas o productos y el sitio no da para más.</li>
        </ul>`),
      qa(2, '¿Qué cambia en un rediseño?', `
        <p class="short">Todo lo que haga falta: no es solo una mano de pintura, es revisar estructura, diseño, código y SEO.</p>
        <p>Primero entendemos qué funciona y qué no del sitio actual. Después reorganizamos la información para que cada visitante encuentre rápido lo que busca, diseñamos un sistema visual a la altura de la marca y lo construimos de nuevo, liviano y pensado para el celular. Lo que sí sirve, como textos, fotos o páginas que ya posicionan, lo aprovechamos.</p>`),
      qa(3, '¿Cómo fue el rediseño de Nantipa?', `
        <p class="short">Convertimos el sitio de un hotel boutique en Santa Teresa en una herramienta para conseguir reservas, sin perder su esencia cálida y orgánica.</p>
        <p>Rediseñamos la arquitectura de información para que el usuario llegue a reservar con la menor fricción posible, con jerarquía visual clara y una experiencia mobile-first que refleja el ritmo tranquilo de Santa Teresa. Todo con SEO técnico desde la base: URLs limpias, metadatos optimizados y velocidad de carga priorizada. <a href="${L('nantipa', lang)}">Ver el proyecto de Nantipa</a>.</p>`),
      qa(4, '¿Y el de Blue Zones Nicoya?', `
        <p class="short">Transformamos la presencia digital de una marca de superalimentos de Nicoya en una experiencia cinematográfica, informativa y profundamente costarricense.</p>
        <p>El sitio usa cartografía satelital interactiva, narrativa visual y un catálogo de productos detallado para contar la misión de la empresa. La paleta dorada, los fondos nocturnos y la tipografía serif fueron elegidos para posicionar a la marca como embajadora de la Península de Nicoya, una de las cinco zonas azules del planeta. <a href="${L('blue', lang)}">Ver el proyecto de Blue Zones Nicoya</a>.</p>`),
      qa(5, '¿Se pierde el posicionamiento en Google al rediseñar?', `
        <p class="short">No tiene por qué, si se planifica: la clave es mantener o redirigir cada URL que ya recibe visitas.</p>
        <p>Antes de cambiar nada revisamos qué páginas tienen tráfico y desde qué búsquedas. Si una dirección cambia, la redirigimos de forma permanente (301) a la nueva. Mantenemos el contenido que funciona, actualizamos el sitemap y lo enviamos en Google Search Console para que Google entienda el cambio lo antes posible. Más sobre esto en <a href="${L('svc-seo', lang)}">SEO técnico</a>.</p>`),
      qa(6, '¿Cuánto cuesta y cuánto tarda un rediseño?', `
        <p class="short">Depende de cuánto hay que cambiar. Te mandamos una propuesta con precio y calendario después de revisar tu sitio actual.</p>
        <p>La forma de pago es 50 % al empezar y 50 % al lanzar. Si querés que veamos tu sitio, mandanos el enlace por ${waLink(lang)} o a ${mailLink}.</p>`)
    ] : [
      qa(1, 'When does it make sense to redesign a website?', `
        <p class="short">When the site no longer represents your business, or is costing you customers.</p>
        <p>Some clear signs:</p>
        <ul>
          <li>It looks dated and doesn’t reflect the quality of what you offer.</li>
          <li>On a phone it’s hard to read or to tap the buttons.</li>
          <li>It’s slow to load, especially on a weak signal.</li>
          <li>People message you to ask things that should be on the site.</li>
          <li>It doesn’t show up on Google when people search for what you do.</li>
          <li>You’ve added services, languages or products and the site can’t keep up.</li>
        </ul>`),
      qa(2, 'What changes in a redesign?', `
        <p class="short">Whatever needs to: it isn’t a fresh coat of paint, it’s a review of structure, design, code and SEO.</p>
        <p>First we understand what works and what doesn’t on the current site. Then we reorganize the information so every visitor quickly finds what they’re looking for, design a visual system worthy of the brand and rebuild it — light and mobile-first. Whatever still works, like copy, photos or pages that already rank, we keep.</p>`),
      qa(3, 'How did the Nantipa redesign go?', `
        <p class="short">We turned a Santa Teresa boutique hotel’s website into a tool for getting bookings, without losing its warm, organic feel.</p>
        <p>We redesigned the information architecture so guests reach the booking step with as little friction as possible, with clear visual hierarchy and a mobile-first experience that reflects Santa Teresa’s relaxed pace. All of it backed by technical SEO from the ground up: clean URLs, optimized metadata and prioritized load speed. <a href="${L('nantipa', lang)}">See the Nantipa project</a>.</p>`),
      qa(4, 'And Blue Zones Nicoya?', `
        <p class="short">We turned a Nicoya superfood brand’s online presence into a cinematic, informative and deeply Costa Rican experience.</p>
        <p>The site uses interactive satellite mapping, visual storytelling and a detailed product catalog to tell the company’s mission. The gold palette, night-time backgrounds and serif typography were chosen to position the brand as an ambassador for the Nicoya Peninsula, one of the world’s five blue zones. <a href="${L('blue', lang)}">See the Blue Zones Nicoya project</a>.</p>`),
      qa(5, 'Will a redesign hurt my Google rankings?', `
        <p class="short">It doesn’t have to, if it’s planned: the key is to keep or redirect every URL that already gets visits.</p>
        <p>Before changing anything we check which pages get traffic and from which searches. If an address changes, we redirect it permanently (301) to the new one. We keep the content that works, update the sitemap and submit it in Google Search Console so Google picks up the change as soon as possible. More on this under <a href="${L('svc-seo', lang)}">technical SEO</a>.</p>`),
      qa(6, 'How much does a redesign cost, and how long does it take?', `
        <p class="short">It depends on how much needs to change. We send a proposal with price and timeline after reviewing your current site.</p>
        <p>Payment is 50% to start and 50% at launch. If you’d like us to take a look, send the link on ${waLink(lang)} or to ${mailLink}.</p>`)
    ];
    return qaSection(es ? 'Rediseño web' : 'Website redesign', es ? 'Preguntas frecuentes' : 'Common questions', items)
      + related(lang, ['nantipa', 'blue']);
  }
};

// ── /servicios/seo-tecnico ─────────────────────────────────────────────
export const seo = {
  id: 'svc-seo', kind: 'content', src: 'scripts/content/services.mjs', parent: 'services', es: '/servicios/seo-tecnico', en: '/en/services/technical-seo', og: OG, type: 'website',
  crumb: { es: 'SEO técnico', en: 'Technical SEO' },
  service: { name: { es: 'SEO técnico', en: 'Technical SEO' } },
  title: {
    es: 'SEO técnico para sitios web en Costa Rica | morfo',
    en: 'Technical SEO for websites in Costa Rica | morfo'
  },
  desc: {
    es: 'SEO técnico en Costa Rica: indexación, URLs, velocidad, datos estructurados y sitios bilingües con hreflang, para que Google encuentre y entienda tu sitio web.',
    en: 'Technical SEO in Costa Rica: indexing, URLs, speed, structured data and bilingual sites with hreflang, so Google can find and understand your website.'
  },
  h1: { es: 'SEO técnico: que Google entienda tu sitio', en: 'Technical SEO: help Google understand your site' },
  lead: {
    es: 'El SEO técnico es la base que permite que Google encuentre, lea y muestre tu sitio. En morfo lo trabajamos desde el código, como parte del diseño, no como un agregado al final.',
    en: 'Technical SEO is the groundwork that lets Google find, read and show your site. At morfo we build it into the code as part of the design, not as an add-on at the end.'
  },
  main(lang) {
    const es = lang === 'es';
    const items = es ? [
      qa(1, '¿Qué es el SEO técnico?', `
        <p class="short">Es todo lo que hace que un buscador pueda rastrear, entender e indexar tu sitio sin trabas.</p>
        <p>El SEO tiene tres partes: el contenido (lo que decís), la autoridad (quién habla de vos) y la parte técnica (cómo está construido el sitio). Si la parte técnica falla, el mejor contenido no aparece. Por eso la resolvemos primero.</p>`),
      qa(2, '¿Qué revisamos y corregimos?', `
        <p class="short">La estructura, la velocidad y las señales que Google lee en cada página.</p>
        <ul>
          <li>Indexación: robots.txt, sitemap y URL canónica en cada página.</li>
          <li>URLs limpias y redirecciones 301 cuando algo cambia de lugar.</li>
          <li>Títulos y descripciones únicos, con un solo H1 por página.</li>
          <li>Datos estructurados (schema.org) para que Google entienda quién sos y qué ofrecés.</li>
          <li>Velocidad y Core Web Vitals: imágenes livianas, código mínimo y carga prioritaria.</li>
          <li>Versiones por idioma con hreflang.</li>
          <li>Experiencia en celular, que es la versión que Google evalúa.</li>
        </ul>`),
      qa(3, '¿Por qué importa en un sitio bilingüe?', `
        <p class="short">Porque cada idioma necesita su propia dirección para que Google pueda mostrarlo a quien busca en ese idioma.</p>
        <p>Muchos sitios cambian el idioma con un botón que solo reemplaza el texto en pantalla; para Google, esa versión en inglés no existe. Lo correcto es tener páginas separadas (por ejemplo, <code>/en/</code>) conectadas entre sí con etiquetas hreflang. Para negocios en Costa Rica que reciben clientes extranjeros, como hoteles o firmas que asesoran inversión extranjera, esto marca la diferencia.</p>`),
      qa(4, '¿Cómo lo aplicamos en Nantipa?', `
        <p class="short">Lo construimos desde la base del rediseño: estructura de URLs limpia, metadatos optimizados y velocidad de carga priorizada.</p>
        <p>El sitio de Nantipa está disponible en español, inglés y portugués, con cada idioma en su propia dirección y conectado con hreflang. El objetivo era que el hotel fuera tan fácil de encontrar como de enamorarse. <a href="${L('nantipa', lang)}">Ver el proyecto</a>.</p>`),
      qa(5, '¿El SEO técnico garantiza el primer lugar en Google?', `
        <p class="short">No. Nadie puede garantizar posiciones en Google, y conviene desconfiar de quien lo promete.</p>
        <p>Lo que sí hace el SEO técnico es quitar las barreras que impiden que tu sitio compita. Después influyen el contenido, la competencia en tu zona, las reseñas, tu perfil de empresa en Google y los enlaces de otros sitios. Te explicamos qué depende de nosotros y qué no.</p>`),
      qa(6, '¿Cómo sé si mi sitio tiene problemas técnicos?', `
        <p class="short">Dos herramientas gratuitas de Google te dan una primera idea: Search Console y PageSpeed Insights.</p>
        <p>Search Console muestra qué páginas están indexadas y cuáles tienen errores; PageSpeed Insights mide la velocidad en celular. Si los resultados no son claros, mandanos el enlace de tu sitio por ${waLink(lang)} o a ${mailLink}.</p>`),
      qa(7, '¿Qué son los datos estructurados y para qué sirven?', `
        <p class="short">Son una descripción de tu negocio en un formato que las máquinas leen sin adivinar: nombre, ubicación, servicios, contacto.</p>
        <p>Se agregan al código del sitio con el vocabulario de schema.org. Ayudan a que Google, y también los asistentes de inteligencia artificial que buscan en la web, entiendan con certeza quién sos y qué ofrecés, en lugar de deducirlo del texto. Son especialmente útiles cuando hay otros negocios con un nombre parecido al tuyo.</p>`)
    ] : [
      qa(1, 'What is technical SEO?', `
        <p class="short">It’s everything that lets a search engine crawl, understand and index your site without obstacles.</p>
        <p>SEO has three parts: content (what you say), authority (who talks about you) and the technical side (how the site is built). If the technical side fails, even the best content won’t show up. That’s why we solve it first.</p>`),
      qa(2, 'What do we check and fix?', `
        <p class="short">The structure, the speed and the signals Google reads on every page.</p>
        <ul>
          <li>Indexing: robots.txt, sitemap and a canonical URL on every page.</li>
          <li>Clean URLs and 301 redirects when something moves.</li>
          <li>Unique titles and descriptions, with a single H1 per page.</li>
          <li>Structured data (schema.org) so Google understands who you are and what you offer.</li>
          <li>Speed and Core Web Vitals: light images, minimal code and prioritized loading.</li>
          <li>Language versions with hreflang.</li>
          <li>The mobile experience, which is the version Google evaluates.</li>
        </ul>`),
      qa(3, 'Why does it matter for a bilingual site?', `
        <p class="short">Because each language needs its own address so Google can show it to people searching in that language.</p>
        <p>Many sites switch languages with a button that only swaps the text on screen; to Google, that English version doesn’t exist. The right way is separate pages (for example, <code>/en/</code>) linked to each other with hreflang tags. For Costa Rican businesses with foreign clients, like hotels or firms advising on foreign investment, this makes the difference.</p>`),
      qa(4, 'How did we apply it at Nantipa?', `
        <p class="short">We built it into the redesign from the start: clean URL structure, optimized metadata and prioritized load speed.</p>
        <p>The Nantipa site is available in Spanish, English and Portuguese, with each language at its own address and linked with hreflang. The goal was for the hotel to be as easy to find as it is to fall in love with. <a href="${L('nantipa', lang)}">See the project</a>.</p>`),
      qa(5, 'Does technical SEO guarantee the top spot on Google?', `
        <p class="short">No. Nobody can guarantee Google rankings, and you should be wary of anyone who promises them.</p>
        <p>What technical SEO does is remove the barriers that stop your site from competing. After that, content, local competition, reviews, your Google Business Profile and links from other sites all play a part. We’ll tell you what depends on us and what doesn’t.</p>`),
      qa(6, 'How do I know if my site has technical problems?', `
        <p class="short">Two free Google tools give you a first idea: Search Console and PageSpeed Insights.</p>
        <p>Search Console shows which pages are indexed and which have errors; PageSpeed Insights measures mobile speed. If the results aren’t clear, send us your site’s link on ${waLink(lang)} or to ${mailLink}.</p>`),
      qa(7, 'What is structured data, and what is it for?', `
        <p class="short">It’s a description of your business in a format machines can read without guessing: name, location, services, contact.</p>
        <p>It’s added to the site’s code using the schema.org vocabulary. It helps Google — and AI assistants that search the web — understand for certain who you are and what you offer, instead of inferring it from the text. It’s especially useful when other businesses have a name similar to yours.</p>`)
    ];
    return qaSection(es ? 'SEO técnico' : 'Technical SEO', es ? 'Preguntas frecuentes' : 'Common questions', items)
      + related(lang, ['nantipa']);
  }
};

// ── /servicios/identidad-de-marca ──────────────────────────────────────
export const brand = {
  id: 'svc-brand', kind: 'content', src: 'scripts/content/services.mjs', parent: 'services', es: '/servicios/identidad-de-marca', en: '/en/services/brand-identity', og: OG, type: 'website',
  crumb: { es: 'Identidad de marca', en: 'Brand identity' },
  service: { name: { es: 'Identidad de marca', en: 'Brand identity' } },
  title: {
    es: 'Identidad de marca y diseño web en Costa Rica | morfo',
    en: 'Brand identity and web design in Costa Rica | morfo'
  },
  desc: {
    es: 'Identidad de marca en Costa Rica: logo, sistema visual, brandbook y papelería, diseñados junto con tu sitio web para que la marca se vea sólida en todos lados.',
    en: 'Brand identity in Costa Rica: logo, visual system, brandbook and stationery, designed together with your website so the brand looks solid everywhere it appears.'
  },
  h1: { es: 'Identidad de marca, pensada junto con tu sitio', en: 'Brand identity, designed together with your website' },
  lead: {
    es: 'Logo, sistema visual, brandbook y papelería diseñados al mismo tiempo que el sitio web, para que tu marca se vea igual de sólida en pantalla que en papel. Así trabajamos con VRTX Legal.',
    en: 'Logo, visual system, brandbook and stationery designed at the same time as the website, so your brand looks just as solid on screen as on paper. That’s how we worked with VRTX Legal.'
  },
  main(lang) {
    const es = lang === 'es';
    const items = es ? [
      qa(1, '¿Qué incluye la identidad de marca?', `
        <p class="short">Las piezas que hacen que tu negocio se reconozca siempre igual, en cualquier lugar.</p>
        <ul>
          <li>Logo y las versiones que tu marca necesite.</li>
          <li>Paleta de colores y tipografías.</li>
          <li>Brandbook: el manual que explica cómo usar todo lo anterior.</li>
          <li>Papelería: tarjetas, hojas membretadas y documentos.</li>
          <li>La aplicación de la marca en el sitio web.</li>
        </ul>`),
      qa(2, '¿Por qué hacer la marca y el sitio al mismo tiempo?', `
        <p class="short">Porque hoy la mayoría de la gente conoce una marca primero en pantalla, y ahí es donde se tiene que ver mejor.</p>
        <p>Cuando la marca y el sitio se diseñan juntos, los colores, la tipografía y las animaciones se prueban desde el inicio en su contexto real. Se evitan logos que no se leen en un celular o paletas que no funcionan en fondo oscuro. Y todo sale con un solo lenguaje visual.</p>`),
      qa(3, '¿Cómo fue la marca de VRTX Legal?', `
        <p class="short">Construimos la marca desde cero —logo, brandbook y papelería— y un sitio bilingüe con un blog de Insights.</p>
        <p>VRTX Legal es una firma boutique de abogados en Escazú, liderada por Eduardo Zúñiga, ex socio director de Dentons en Costa Rica. El reto era transmitir la solidez de una firma internacional con la cercanía de un despacho boutique. El sitio alterna secciones oscuras y claras, usa un acento naranja para guiar la lectura y abre con una “V” animada que funciona como firma visual de la marca. <a href="${L('vrtx', lang)}">Ver el proyecto</a>.</p>`),
      qa(4, '¿Necesito una marca nueva para tener un sitio web?', `
        <p class="short">No. Muchos proyectos arrancan con una marca que ya existe y funciona.</p>
        <p>Si tu logo y tus colores ya te representan, diseñamos el sitio a partir de ellos. Si a la marca le faltan piezas para funcionar bien en digital, lo hablamos en la primera conversación y lo incluimos en la propuesta solo si hace falta. Ver también <a href="${L('svc-web', lang)}">diseño web a medida</a>.</p>`),
      qa(5, '¿Cómo es el proceso para crear una marca?', `
        <p class="short">El mismo que para un sitio: conversación, propuesta, diseño con rondas de revisión y entrega.</p>
        <p>Primero entendemos qué hace tu negocio, cómo querés que te perciban y frente a quién competís. Con eso exploramos direcciones visuales, las revisamos juntos y ajustamos hasta llegar a una marca que te represente. Al final documentamos todo en el brandbook para que cualquier persona que trabaje con tu marca la use bien, desde una imprenta hasta un fotógrafo.</p>`),
      qa(6, '¿Qué hace que una marca funcione bien en digital?', `
        <p class="short">Que se lea bien en tamaños chicos, en fondos claros y oscuros, y que tenga versiones para cada uso.</p>
        <p>Un logo hoy aparece como ícono de una pestaña del navegador, como foto de perfil en Instagram y en la portada de un sitio a pantalla completa. Por eso lo probamos en todos esos tamaños desde el principio, cuidamos el contraste de los colores para que el texto se lea y definimos una tipografía que funcione igual de bien en pantalla que en papel.</p>`),
      qa(7, '¿Cuánto cuesta una identidad de marca?', `
        <p class="short">Depende de cuántas piezas necesitás. Te mandamos una propuesta con precio y calendario después de una conversación.</p>
        <p>La forma de pago es 50 % al empezar y 50 % al entregar. Escribinos por ${waLink(lang)} o a ${mailLink}.</p>`)
    ] : [
      qa(1, 'What does brand identity include?', `
        <p class="short">The pieces that make your business recognizable the same way, everywhere.</p>
        <ul>
          <li>Logo and the versions your brand needs.</li>
          <li>Color palette and typefaces.</li>
          <li>Brandbook: the guide that explains how to use all of the above.</li>
          <li>Stationery: business cards, letterheads and documents.</li>
          <li>Applying the brand across the website.</li>
        </ul>`),
      qa(2, 'Why design the brand and the website at the same time?', `
        <p class="short">Because most people now meet a brand on a screen first, and that’s where it has to look its best.</p>
        <p>When brand and site are designed together, colors, type and animation are tested from the start in their real context. You avoid logos that can’t be read on a phone or palettes that fail on a dark background. And everything comes out speaking one visual language.</p>`),
      qa(3, 'How did the VRTX Legal brand come together?', `
        <p class="short">We built the brand from scratch — logo, brandbook and stationery — plus a bilingual website with an Insights blog.</p>
        <p>VRTX Legal is a boutique law firm in Escazú led by Eduardo Zúñiga, former managing partner of Dentons Costa Rica. The challenge was to convey the strength of an international firm with the closeness of a boutique practice. The site alternates dark and light sections, uses an orange accent to guide the eye and opens with an animated “V” that acts as the brand’s visual signature. <a href="${L('vrtx', lang)}">See the project</a>.</p>`),
      qa(4, 'Do I need a new brand to get a website?', `
        <p class="short">No. Many projects start with a brand that already exists and works.</p>
        <p>If your logo and colors already represent you, we design the site around them. If the brand is missing pieces it needs to work well online, we talk about it in the first conversation and include it in the proposal only if it’s needed. See also <a href="${L('svc-web', lang)}">custom web design</a>.</p>`),
      qa(5, 'What is the process for creating a brand?', `
        <p class="short">The same as for a website: conversation, proposal, design with review rounds, and delivery.</p>
        <p>First we understand what your business does, how you want to be seen and who you compete with. From there we explore visual directions, review them together and refine until the brand truly represents you. Finally we document everything in the brandbook so anyone who works with your brand — from a printer to a photographer — uses it correctly.</p>`),
      qa(6, 'What makes a brand work well online?', `
        <p class="short">Being legible at small sizes, on light and dark backgrounds, with versions for each use.</p>
        <p>A logo today shows up as a browser-tab icon, as an Instagram profile picture and full-screen on a website’s homepage. So we test it at all those sizes from the start, check color contrast so text stays readable and choose typefaces that work as well on screen as on paper.</p>`),
      qa(7, 'How much does a brand identity cost?', `
        <p class="short">It depends on how many pieces you need. We send a proposal with price and timeline after a conversation.</p>
        <p>Payment is 50% to start and 50% on delivery. Message us on ${waLink(lang)} or at ${mailLink}.</p>`)
    ];
    return qaSection(es ? 'Identidad de marca' : 'Brand identity', es ? 'Preguntas frecuentes' : 'Common questions', items)
      + related(lang, ['vrtx']);
  }
};
