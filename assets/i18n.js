(function () {
  const copy = {
    es: {
      'nav.projects': 'Proyectos',
      'nav.about': 'Nosotros',
      'nav.contact': 'Contacto',
      'nav.freeAudit': 'Auditoría gratis',
      'nav.openMenu': 'Abrir menú',
      'nav.menuLabel': 'Menú de navegación',
      'common.project': 'Proyecto',
      'common.webDesign': 'Diseño Web',
      'common.development': 'Desarrollo',
      'common.frontend': 'Desarrollo Frontend',
      'common.brandIdentity': 'Identidad de marca',
      'common.technicalSeo': 'SEO Técnico',
      'common.digitalStrategy': 'Estrategia Digital',
      'common.motionAnimation': 'Motion &amp; Animación',
      'common.aboutProject': 'Sobre el proyecto',
      'common.client': 'Cliente',
      'common.year': 'Año',
      'common.services': 'Servicios',
      'common.website': 'Sitio',
      'common.liveSite': 'El sitio en vivo',
      'common.visit': 'Visitá',
      'common.nextProject': 'Siguiente proyecto',
      'common.rights': 'Todos los derechos reservados.',
      'home.heroTitle': '<span class="line"><span class="word">Diseño&nbsp;web</span></span><span class="line"><span class="word">con&nbsp;criterio.</span></span>',
      'home.heroDesc': 'Somos morfo, estudio de diseño web con base en Costa Rica. Creamos sitios que posicionan, convierten y dejan huella.',
      'home.projectsCount': '03 proyectos',
      'home.blueDesc': 'Rediseño completo del sitio de Blue Zones Nicoya — superalimentos de la Península de Nicoya, posicionando la marca como embajadora de una de las cinco zonas azules del planeta.',
      'home.nantipaDesc': 'Rediseño completo del sitio de Nantipa, hotel boutique en Santa Teresa — más intuitivo, inmersivo y optimizado para convertir visitantes en huéspedes, con SEO técnico desde la base.',
      'home.blueTags': 'Diseño · UX/UI · Desarrollo',
      'home.nantipaTags': 'Diseño · UX/UI · Desarrollo · SEO',
      'home.vrtxDesc': 'Identidad de marca y sitio web bilingüe para VRTX Legal, firma boutique de abogados en Escazú especializada en M&A, desarrollo inmobiliario e inversión extranjera.',
      'home.vrtxTags': 'Identidad de marca · Diseño · UX/UI · Desarrollo',
      'home.viewSite': 'Ver sitio',
      'home.aboutHeadline': 'Dos hermanos,<br>un estudio<br>de diseño web.',
      'home.delivered': 'Proyectos entregados',
      'home.experience': 'Años de experiencia',
      'home.satisfaction': '% satisfacción',
      'home.aboutP1': 'Somos morfo: dos hermanos haciendo sitios web desde Costa Rica. Tomamos pocos proyectos a la vez para meternos de lleno en cada uno.',
      'home.aboutP2': 'Nos encargamos de todo — diseño, desarrollo y SEO. Nos importa que el sitio quede bien hecho y que de verdad le funcione al cliente, no solo que se vea lindo.',
      'home.letsTalk': 'Hablemos',
      'home.available': 'Disponibles para nuevos proyectos',
      'home.contactHeadline': '¿Tenés un proyecto en mente?',
      'home.contactSub': 'Nos encanta escuchar ideas nuevas. Ya sea un sitio web, un rediseño o algo que todavía no sabés cómo describir — escribinos.',
      'home.name': 'Nombre',
      'home.email': 'Correo electrónico',
      'home.projectType': 'Tipo de proyecto',
      'home.tellMore': 'Contame más',
      'home.send': 'Enviar mensaje',
      'form.invalid': 'Revisá los campos marcados para poder enviar el mensaje.',
      'form.sending': 'Enviando…',
      'form.mailOpened': 'Intentamos abrir tu aplicación de correo. Si no se abrió, escribinos directo a hola@morfo.dev.',
      'form.sent': '¡Mensaje enviado!',
      'form.thanks': 'Gracias, te responderemos pronto.',
      'form.error': 'Error al enviar',
      'form.errorMessage': 'No pudimos enviar el mensaje. Intentá de nuevo o escribinos a hola@morfo.dev.',
      'form.connectionError': 'Error de conexión',
      'form.connectionMessage': 'No pudimos conectar. Intentá de nuevo o escribinos a hola@morfo.dev.',
      'blue.p1': 'Blue Zones Nicoya es una empresa 100% costarricense dedicada a investigar y promover los alimentos ancestrales de la Península de Nicoya — una de las cinco zonas azules del planeta donde las personas viven rutinariamente más de 100 años.',
      'blue.p2': 'El desafío era transformar su presencia digital en una experiencia que estuviera a la altura de la marca: cinematográfica, informativa y profundamente costarricense. Construimos un sitio que usa cartografía satelital interactiva, narrativa visual inmersiva y un catálogo de productos detallado para comunicar la misión de la empresa con el peso que merece.',
      'blue.p3': 'Cada decisión de diseño — desde la paleta dorada y los fondos nocturnos hasta la tipografía serif que evoca longevidad — fue tomada para posicionar a Blue Zones Nicoya como embajadora cultural de la Península.',
      'blue.ctaSub': 'Explorá la experiencia completa — la historia, los productos y las zonas azules de la Península de Nicoya.',
      'nantipa.p1': 'Nantipa es un hotel boutique ubicado en Santa Teresa, Puntarenas, reconocido por ofrecer una auténtica experiencia de playa tica en uno de los destinos más codiciados de Costa Rica.',
      'nantipa.p2': 'El objetivo era claro: transformar su sitio web en una herramienta real de conversión sin perder la esencia cálida y orgánica de la marca. Rediseñamos la arquitectura de información para que el usuario llegue a reservar con la menor fricción posible, con un diseño más intuitivo, jerarquía visual clara y una experiencia mobile-first que refleja el ritmo tranquilo de Santa Teresa.',
      'nantipa.p3': 'Todo respaldado por SEO técnico desde la base — estructura de URLs limpia, metadatos optimizados y velocidad de carga priorizada — para que Nantipa sea tan fácil de encontrar como de enamorarse.',
      'nantipa.ctaSub': 'Explorá la experiencia completa del hotel, sus villas frente al mar y la propuesta boutique en Santa Teresa.',
      'vrtx.p1': 'VRTX Legal es una firma boutique de abogados en Escazú, liderada por Eduardo Zúñiga, ex socio director de Dentons en Costa Rica. Asesora en fusiones y adquisiciones, desarrollo inmobiliario, y derecho corporativo e inversión extranjera.',
      'vrtx.p2': 'Construimos la marca desde cero — logo, brandbook y papelería — y un sitio bilingüe (ES/EN) con un blog de Insights donde la firma comparte su criterio. El reto era transmitir la solidez de una firma internacional con la cercanía de un despacho boutique.',
      'vrtx.p3': 'El sitio alterna secciones oscuras y claras, usa un acento naranja para guiar la lectura y abre con una “V” animada que funciona como firma visual de la marca.',
      'vrtx.ctaSub': 'Explorá el sitio completo — las áreas de práctica, el enfoque de la firma y sus Insights.',
      '404.message': 'Página no encontrada',
      '404.sub': 'La página que buscás no existe o fue movida.',
      '404.back': '← Volver al inicio',
      '404.homeLabel': 'morfo — inicio'
    },
    en: {
      'nav.projects': 'Projects',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'nav.freeAudit': 'Free audit',
      'nav.openMenu': 'Open menu',
      'nav.menuLabel': 'Navigation menu',
      'common.project': 'Project',
      'common.webDesign': 'Web Design',
      'common.development': 'Development',
      'common.frontend': 'Frontend Development',
      'common.brandIdentity': 'Brand Identity',
      'common.technicalSeo': 'Technical SEO',
      'common.digitalStrategy': 'Digital Strategy',
      'common.motionAnimation': 'Motion &amp; Animation',
      'common.aboutProject': 'About the project',
      'common.client': 'Client',
      'common.year': 'Year',
      'common.services': 'Services',
      'common.website': 'Website',
      'common.liveSite': 'The live website',
      'common.visit': 'Visit',
      'common.nextProject': 'Next project',
      'common.rights': 'All rights reserved.',
      'home.heroTitle': '<span class="line"><span class="word">Web&nbsp;design</span></span><span class="line"><span class="word">with&nbsp;purpose.</span></span>',
      'home.heroDesc': 'We are morfo, a web design studio based in Costa Rica. We create websites that position brands, convert visitors, and leave a lasting impression.',
      'home.projectsCount': '03 projects',
      'home.blueDesc': 'A complete redesign of the Blue Zones Nicoya website — superfoods from the Nicoya Peninsula, positioning the brand as an ambassador for one of the world’s five blue zones.',
      'home.nantipaDesc': 'A complete redesign of Nantipa’s website, a boutique hotel in Santa Teresa — more intuitive, immersive, and optimized to turn visitors into guests, with technical SEO built in from the start.',
      'home.blueTags': 'Design · UX/UI · Development',
      'home.nantipaTags': 'Design · UX/UI · Development · SEO',
      'home.vrtxDesc': 'Brand identity and a bilingual website for VRTX Legal, a boutique law firm in Escazú focused on M&A, real estate development, and foreign investment.',
      'home.vrtxTags': 'Brand identity · Design · UX/UI · Development',
      'home.viewSite': 'View site',
      'home.aboutHeadline': 'Two brothers,<br>one web design<br>studio.',
      'home.delivered': 'Projects delivered',
      'home.experience': 'Years of experience',
      'home.satisfaction': '% satisfaction',
      'home.aboutP1': 'We are morfo: two brothers building websites from Costa Rica. We take on a small number of projects at a time so we can fully immerse ourselves in each one.',
      'home.aboutP2': 'We handle everything — design, development, and SEO. We care about building each site properly and making it genuinely useful for the client, not just making it look good.',
      'home.letsTalk': 'Let’s talk',
      'home.available': 'Available for new projects',
      'home.contactHeadline': 'Have a project in mind?',
      'home.contactSub': 'We love hearing new ideas. Whether it’s a website, a redesign, or something you’re not quite sure how to describe yet — get in touch.',
      'home.name': 'Name',
      'home.email': 'Email address',
      'home.projectType': 'Project type',
      'home.tellMore': 'Tell us more',
      'home.send': 'Send message',
      'form.invalid': 'Please review the highlighted fields before sending your message.',
      'form.sending': 'Sending…',
      'form.mailOpened': 'We tried to open your email app. If it did not open, email us directly at hola@morfo.dev.',
      'form.sent': 'Message sent!',
      'form.thanks': 'Thank you. We’ll get back to you soon.',
      'form.error': 'Could not send',
      'form.errorMessage': 'We could not send your message. Please try again or email hola@morfo.dev.',
      'form.connectionError': 'Connection error',
      'form.connectionMessage': 'We could not connect. Please try again or email hola@morfo.dev.',
      'blue.p1': 'Blue Zones Nicoya is a 100% Costa Rican company dedicated to researching and promoting the ancestral foods of the Nicoya Peninsula — one of the world’s five blue zones, where people routinely live beyond 100.',
      'blue.p2': 'The challenge was to transform its digital presence into an experience worthy of the brand: cinematic, informative, and deeply Costa Rican. We built a website that uses interactive satellite mapping, immersive visual storytelling, and a detailed product catalog to communicate the company’s mission with the weight it deserves.',
      'blue.p3': 'Every design decision — from the gold palette and nocturnal backgrounds to the serif typography that evokes longevity — was made to position Blue Zones Nicoya as a cultural ambassador for the Peninsula.',
      'blue.ctaSub': 'Explore the complete experience — the story, the products, and the blue zones of the Nicoya Peninsula.',
      'nantipa.p1': 'Nantipa is a boutique hotel in Santa Teresa, Puntarenas, known for offering an authentic Costa Rican beach experience in one of the country’s most sought-after destinations.',
      'nantipa.p2': 'The goal was clear: turn its website into a true conversion tool without losing the brand’s warm, organic essence. We redesigned the information architecture to help users book with as little friction as possible, using a more intuitive design, clear visual hierarchy, and a mobile-first experience that reflects Santa Teresa’s relaxed pace.',
      'nantipa.p3': 'Everything is supported by technical SEO from the ground up — clean URL structure, optimized metadata, and prioritized loading speed — making Nantipa as easy to find as it is to fall in love with.',
      'nantipa.ctaSub': 'Explore the complete hotel experience, its oceanfront villas, and its boutique offering in Santa Teresa.',
      'vrtx.p1': 'VRTX Legal is a boutique law firm in Escazú led by Eduardo Zúñiga, former managing partner of Dentons Costa Rica. It advises on mergers and acquisitions, real estate development, and corporate and foreign investment.',
      'vrtx.p2': 'We built the brand from scratch — logo, brandbook, and stationery — along with a bilingual (ES/EN) website and an Insights blog where the firm shares its thinking. The challenge was to convey the strength of an international firm with the closeness of a boutique practice.',
      'vrtx.p3': 'The site alternates dark and light sections, uses an orange accent to guide the eye, and opens with an animated “V” that acts as the brand’s visual signature.',
      'vrtx.ctaSub': 'Explore the full site — the practice areas, the firm’s approach, and its Insights.',
      '404.message': 'Page not found',
      '404.sub': 'The page you’re looking for does not exist or has been moved.',
      '404.back': '← Back to home',
      '404.homeLabel': 'morfo — home'
    }
  };

  const metadata = {
    home: {
      es: ['morfo — Diseño web, UX/UI y desarrollo frontend en Costa Rica', 'Estudio de diseño web en Costa Rica. Creamos sitios estratégicos, intuitivos y optimizados para posicionar marcas, convertir visitantes y dejar huella.'],
      en: ['morfo — Web design, UX/UI, and frontend development in Costa Rica', 'Web design studio in Costa Rica. We create strategic, intuitive, and optimized websites that position brands, convert visitors, and leave a lasting impression.']
    },
    blue: {
      es: ['Blue Zones Nicoya — Proyecto web de portafolio por morfo', 'Rediseño web para Blue Zones Nicoya, con experiencia inmersiva, cartografía interactiva, UX/UI y desarrollo frontend.'],
      en: ['Blue Zones Nicoya — Web project by morfo', 'Website redesign for Blue Zones Nicoya featuring an immersive experience, interactive mapping, UX/UI, and frontend development.']
    },
    vrtx: {
      es: ['VRTX Legal — Proyecto web de portafolio por morfo', 'Identidad de marca y sitio web bilingüe para VRTX Legal, firma boutique de abogados en Escazú, con diseño UX/UI y desarrollo frontend.'],
      en: ['VRTX Legal — Web project by morfo', 'Brand identity and a bilingual website for VRTX Legal, a boutique law firm in Escazú, with UX/UI design and frontend development.']
    },
    nantipa: {
      es: ['Nantipa Hotel — Proyecto web de portafolio por morfo', 'Rediseño web para Nantipa, hotel boutique en Santa Teresa, con UX/UI, desarrollo frontend, SEO técnico y una experiencia inmersiva.'],
      en: ['Nantipa Hotel — Web project by morfo', 'Website redesign for Nantipa, a boutique hotel in Santa Teresa, featuring UX/UI, frontend development, technical SEO, and an immersive experience.']
    },
    '404': {
      es: ['Página no encontrada — error 404 en morfo Costa Rica', 'La página que buscás no existe o fue movida. Volvé al inicio de morfo.'],
      en: ['Page not found — 404 error at morfo Costa Rica', 'The page you’re looking for does not exist or has been moved. Return to morfo’s homepage.']
    }
  };

  let language = 'es';
  try {
    const saved = localStorage.getItem('morfo-language');
    if (saved === 'en' || saved === 'es') language = saved;
  } catch (_) {}

  function t(key) {
    return copy[language][key] || copy.es[key] || key;
  }

  function applyLanguage(nextLanguage, persist) {
    language = nextLanguage === 'en' ? 'en' : 'es';
    document.documentElement.lang = language;
    if (persist) {
      try { localStorage.setItem('morfo-language', language); } catch (_) {}
    }

    document.querySelectorAll('[data-i18n]').forEach(function (element) {
      element.textContent = t(element.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (element) {
      element.innerHTML = t(element.dataset.i18nHtml);
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (element) {
      element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
    });
    document.querySelectorAll('[data-lang]').forEach(function (button) {
      const active = button.dataset.lang === language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    const page = document.body.dataset.page;
    const pageMetadata = metadata[page] && metadata[page][language];
    if (pageMetadata) {
      document.title = pageMetadata[0];
      document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach(function (meta) {
        meta.setAttribute('content', pageMetadata[1]);
      });
      document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach(function (meta) {
        meta.setAttribute('content', pageMetadata[0]);
      });
    }

    if (document.readyState !== 'loading') {
      document.querySelectorAll('.hero-title .word').forEach(function (word) { word.classList.add('up'); });
    }
    window.dispatchEvent(new CustomEvent('morfo:languagechange', { detail: { language: language } }));
  }

  document.querySelectorAll('[data-lang]').forEach(function (button) {
    button.addEventListener('click', function () { applyLanguage(button.dataset.lang, true); });
  });

  window.morfoI18n = {
    get language() { return language; },
    t: t,
    setLanguage: function (nextLanguage) { applyLanguage(nextLanguage, true); }
  };
  applyLanguage(language, false);
})();
