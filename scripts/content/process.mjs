import { qa, qaSection } from '../template.mjs';
import { L, waLink, mailLink } from './common.mjs';

export const process = {
  id: 'process', kind: 'content', src: 'scripts/content/process.mjs', es: '/proceso', en: '/en/process',
  og: '/assets/images/og/morfo.png', type: 'website',
  crumb: { es: 'Proceso', en: 'Process' },
  title: {
    es: 'Cómo trabajamos: proceso de diseño web | morfo',
    en: 'How we work: our web design process | morfo'
  },
  desc: {
    es: 'El proceso de morfo para diseñar tu sitio web en cinco pasos: conversación, propuesta, diseño, desarrollo y lanzamiento. Qué pasa en cada etapa y qué necesitás.',
    en: 'morfo’s five-step web design process: conversation, proposal, design, development and launch. What happens at each stage and what you need to have ready.'
  },
  h1: { es: 'Cómo trabajamos, paso a paso', en: 'How we work, step by step' },
  lead: {
    es: 'Cinco pasos, de la primera conversación al sitio en línea. Siempre hablás con las mismas dos personas, y en cada etapa sabés qué sigue.',
    en: 'Five steps, from the first conversation to a live website. You always talk to the same two people, and at every stage you know what comes next.'
  },
  main(lang) {
    const es = lang === 'es';
    const steps = es ? [
      qa(1, 'Conversación', `
        <p class="short">Hablamos por llamada o WhatsApp para entender tu negocio, tus objetivos y a quién le querés hablar.</p>
        <p>Nos interesa saber qué hace tu negocio, quiénes son tus clientes, qué tiene que lograr el sitio y qué no funciona del que tenés hoy, si ya existe. No hace falta que llegues con todo definido: para eso es esta conversación.</p>`, 'h2'),
      qa(2, 'Propuesta', `
        <p class="short">Te enviamos por escrito el alcance: qué páginas, en qué idiomas, el precio y el calendario.</p>
        <p>Así sabés exactamente qué vas a recibir y cuándo, antes de comprometerte. Si estás de acuerdo, arrancamos con el 50 % del pago, por SINPE Móvil o transferencia, en colones o en dólares.</p>`, 'h2'),
      qa(3, 'Diseño', `
        <p class="short">Definimos la estructura y el diseño visual, y lo revisamos juntos en rondas de comentarios.</p>
        <p>Primero acordamos qué va en cada página y en qué orden. Después diseñamos cómo se ve, en celular y en computadora. Te mostramos el avance, escuchamos tus comentarios y ajustamos hasta que el diseño represente bien a tu negocio.</p>`, 'h2'),
      qa(4, 'Desarrollo', `
        <p class="short">Construimos el sitio con código a medida, pensado primero para el celular, con SEO técnico y versión bilingüe si hace falta.</p>
        <p>En esta etapa el diseño se convierte en un sitio real: rápido, accesible y listo para Google, con URLs limpias, metadatos y datos estructurados.</p>`, 'h2'),
      qa(5, 'Lanzamiento', `
        <p class="short">Conectamos el dominio y el hosting a tu nombre, configuramos Search Console y la analítica, y ponemos el sitio en línea.</p>
        <p>Con el lanzamiento se paga el 50 % restante. Después elegís cómo seguir: un plan mensual en el que nos encargamos de los cambios, pago por cada cambio, o hacer los cambios vos mismo.</p>`, 'h2')
    ] : [
      qa(1, 'Conversation', `
        <p class="short">We talk by phone or WhatsApp to understand your business, your goals and who you want to reach.</p>
        <p>We want to know what your business does, who your customers are, what the site needs to achieve and what isn’t working on your current one, if you have one. You don’t need to arrive with everything figured out: that’s what this conversation is for.</p>`, 'h2'),
      qa(2, 'Proposal', `
        <p class="short">We send you the scope in writing: which pages, in which languages, the price and the timeline.</p>
        <p>You know exactly what you’ll get and when before committing. If you agree, we start with 50% of the payment, via SINPE Móvil or bank transfer, in colones or US dollars.</p>`, 'h2'),
      qa(3, 'Design', `
        <p class="short">We define the structure and the visual design, and review it together in rounds of feedback.</p>
        <p>First we agree on what goes on each page and in what order. Then we design how it looks, on mobile and desktop. We show you progress, listen to your feedback and adjust until the design represents your business well.</p>`, 'h2'),
      qa(4, 'Development', `
        <p class="short">We build the site with custom code, mobile-first, with technical SEO and a bilingual version if needed.</p>
        <p>At this stage the design becomes a real website: fast, accessible and ready for Google, with clean URLs, metadata and structured data.</p>`, 'h2'),
      qa(5, 'Launch', `
        <p class="short">We connect the domain and hosting in your name, set up Search Console and analytics, and put the site live.</p>
        <p>The remaining 50% is due at launch. Then you choose how to continue: a monthly plan where we handle changes, pay per change, or make changes yourself.</p>`, 'h2')
    ];
    const more = es ? [
      qa(0, '¿Por qué empezar con una conversación y no con un cotizador en línea?', `
        <p class="short">Porque el precio y el calendario dependen de lo que tu negocio necesita, y eso no cabe en un formulario.</p>
        <p>Dos sitios con la misma cantidad de páginas pueden ser proyectos muy distintos: uno necesita versión en inglés, otro un catálogo, otro una marca nueva. Una conversación de unos minutos nos deja mandarte una propuesta precisa, con un precio cerrado, en lugar de un rango que después cambia.</p>`, 'h2'),
      qa(1, '¿Qué necesito tener listo antes de empezar?', `
        <p class="short">Nada obligatorio para la primera conversación; para el diseño ayuda tener tu logo, textos y fotos.</p>
        <p>Si todavía no tenés logo o tu marca no está definida, podemos diseñarla junto con el sitio: mirá <a href="${L('svc-brand', lang)}">identidad de marca</a>. Si ya tenés dominio, tené a mano el acceso para conectarlo en el lanzamiento.</p>`, 'h2'),
      qa(2, '¿Cuánto tiempo me va a tomar a mí?', `
        <p class="short">Poco, y concentrado en momentos clave: la primera conversación, las revisiones del diseño y la revisión final.</p>
        <p>Nosotros nos encargamos del resto. Entre etapas te mantenemos al tanto por WhatsApp o correo. Si tenés dudas, mirá las <a href="${L('faq', lang)}">preguntas frecuentes</a> o escribinos por ${waLink(lang)} o a ${mailLink}.</p>`, 'h2'),
      qa(3, '¿Tenemos que reunirnos en persona?', `
        <p class="short">No hace falta. Trabajamos de forma remota con negocios de todo Costa Rica.</p>
        <p>Las conversaciones importantes son por videollamada y el día a día por WhatsApp o correo. Así trabajamos con Nantipa en Santa Teresa, Blue Zones Nicoya en la Península de Nicoya y VRTX Legal en Escazú.</p>`, 'h2'),
      qa(4, '¿De quién es el sitio cuando termina el proyecto?', `
        <p class="short">Tuyo. El dominio, el hosting y las cuentas quedan a tu nombre desde el lanzamiento.</p>
        <p>Nunca dependés de nosotros para acceder a tu propio sitio. Si después querés que sigamos a cargo de los cambios, lo hacemos con un plan mensual o por cambio; si preferís hacerlos vos, también podés.</p>`, 'h2')
    ] : [
      qa(0, 'Why start with a conversation instead of an online quote form?', `
        <p class="short">Because price and timeline depend on what your business needs, and that doesn’t fit in a form.</p>
        <p>Two sites with the same number of pages can be very different projects: one needs an English version, another a catalog, another a new brand. A short conversation lets us send you a precise proposal with a fixed price, instead of a range that changes later.</p>`, 'h2'),
      qa(1, 'What do I need to have ready before we start?', `
        <p class="short">Nothing for the first conversation; for design, it helps to have your logo, copy and photos.</p>
        <p>If you don’t have a logo yet or your brand isn’t defined, we can design it together with the site: see <a href="${L('svc-brand', lang)}">brand identity</a>. If you already own a domain, keep the login handy so we can connect it at launch.</p>`, 'h2'),
      qa(2, 'How much of my time will it take?', `
        <p class="short">Not much, and focused on key moments: the first conversation, design reviews and the final review.</p>
        <p>We handle the rest. Between stages we keep you posted over WhatsApp or email. If you have questions, see the <a href="${L('faq', lang)}">FAQ</a> or message us on ${waLink(lang)} or at ${mailLink}.</p>`, 'h2'),
      qa(3, 'Do we need to meet in person?', `
        <p class="short">No need. We work remotely with businesses all over Costa Rica.</p>
        <p>Important conversations happen over video call and day-to-day work over WhatsApp or email. That’s how we worked with Nantipa in Santa Teresa, Blue Zones Nicoya on the Nicoya Peninsula and VRTX Legal in Escazú.</p>`, 'h2'),
      qa(4, 'Who owns the site when the project ends?', `
        <p class="short">You do. The domain, hosting and accounts are in your name from launch.</p>
        <p>You never depend on us to access your own site. If you want us to keep handling changes, we do it on a monthly plan or per change; if you’d rather make them yourself, you can.</p>`, 'h2')
    ];
    return qaSection(es ? 'Los cinco pasos' : 'The five steps', '01 → 05', steps)
      + qaSection(es ? 'Antes de empezar' : 'Before we start', '', more.map((s, i) => s.replace(/qa-no" aria-hidden="true">\d+</, `qa-no" aria-hidden="true">${String(i + 1).padStart(2, '0')}<`)));
  }
};
