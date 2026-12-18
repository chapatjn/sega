// Review form: a page Morfo sends to clients after a project. It is not linked
// from the nav and stays out of search (noindex, left out of the sitemap).
// Submissions go to the same Formspree inbox as the home contact form, with
// their own subject line. Nothing shows on the site until a review is copied
// by hand into scripts/content/reviews.mjs.
const FORM = 'https://formspree.io/f/xlgyqeal';

const T = {
  es: {
    subject: 'Nueva reseña desde morfo.dev',
    name: 'Nombre', company: 'Empresa', role: 'Cargo (opcional)',
    project: '¿Qué proyecto hicimos juntos? (opcional)',
    rating: 'Calificación', star: (n) => `${n} de 5 estrellas`,
    review: 'Tu reseña', email: 'Correo (opcional, solo por si tenemos una pregunta)',
    consent: 'Pueden publicar esta reseña con mi nombre, cargo y empresa en morfo.dev.',
    send: 'Enviar reseña', sending: 'Enviando…',
    ok: '¡Gracias! Recibimos tu reseña. La revisamos antes de publicarla.',
    err: 'No se pudo enviar. Probá de nuevo o escribinos a hola@morfo.dev.'
  },
  en: {
    subject: 'New review from morfo.dev',
    name: 'Name', company: 'Company', role: 'Role (optional)',
    project: 'Which project did we work on? (optional)',
    rating: 'Rating', star: (n) => `${n} out of 5 stars`,
    review: 'Your review', email: 'Email (optional, only if we have a question)',
    consent: 'You may publish this review with my name, role and company on morfo.dev.',
    send: 'Send review', sending: 'Sending…',
    ok: 'Thank you! We got your review. We read it before it goes on the site.',
    err: 'It didn’t send. Please try again or email us at hola@morfo.dev.'
  }
};

export const review = {
  id: 'review', kind: 'content', src: 'scripts/content/review.mjs', es: '/resena', en: '/en/review',
  noindex: true, noCta: true,
  og: '/assets/images/og/morfo.png', type: 'website',
  crumb: { es: 'Reseña', en: 'Review' },
  title: { es: 'Dejá tu reseña | morfo', en: 'Leave a review | morfo' },
  desc: {
    es: 'Contanos cómo fue trabajar con morfo. Leemos cada reseña antes de publicarla.',
    en: 'Tell us what it was like to work with morfo. We read every review before it goes on the site.'
  },
  h1: { es: 'Contanos cómo te fue', en: 'Tell us how it went' },
  lead: {
    es: 'Si trabajamos juntos, nos ayuda mucho saber qué te pareció. Leemos cada reseña y solo la publicamos si nos das permiso.',
    en: 'If we worked together, it helps us a lot to hear what you thought. We read every review and only publish it with your permission.'
  },
  main(lang) {
    const t = T[lang];
    const fg = (id, name, label, { type = 'text', required = false, auto = 'off', area = false } = {}) => area
      ? `<div class="fg"><textarea id="${id}" name="${name}" placeholder=" "${required ? ' required' : ''}></textarea><label for="${id}">${label}</label></div>`
      : `<div class="fg"><input type="${type}" id="${id}" name="${name}" placeholder=" " autocomplete="${auto}"${required ? ' required' : ''}><label for="${id}">${label}</label></div>`;
    return `
    <section class="pg-sec">
      <form class="form review-form" id="reviewForm" method="POST" action="${FORM}" data-ok="${t.ok}" data-err="${t.err}" data-sending="${t.sending}">
        <input type="hidden" name="_subject" value="${t.subject}">
        <input type="hidden" name="idioma" value="${lang}">
        <input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        ${fg('rn', 'nombre', t.name, { required: true, auto: 'name' })}
        ${fg('rc', 'empresa', t.company, { required: true, auto: 'organization' })}
        ${fg('rr', 'cargo', t.role, { auto: 'organization-title' })}
        ${fg('rp', 'proyecto', t.project)}
        <fieldset class="stars">
          <legend>${t.rating}</legend>
          <div class="stars-row">${[5, 4, 3, 2, 1].map((n) => `<input type="radio" id="rs${n}" name="calificacion" value="${n}" required><label for="rs${n}" title="${t.star(n)}"><span class="sr-only">${t.star(n)}</span><span aria-hidden="true">★</span></label>`).join('')}</div>
        </fieldset>
        ${fg('rm', 'resena', t.review, { required: true, area: true })}
        ${fg('re', '_replyto', t.email, { type: 'email', auto: 'email' })}
        <label class="consent"><input type="checkbox" name="permiso_publicar" value="si" required> <span>${t.consent}</span></label>
        <button type="submit" class="btn-send"><span class="btn-label">${t.send}</span><span aria-hidden="true">→</span></button>
        <p class="form-status" role="status" aria-live="polite"></p>
      </form>
      <script>
      (function () {
        var f = document.getElementById('reviewForm'); if (!f || !window.fetch) return;
        var s = f.querySelector('.form-status'), b = f.querySelector('.btn-send'), l = f.querySelector('.btn-label'), txt = l.textContent;
        f.addEventListener('submit', function (e) {
          e.preventDefault(); b.disabled = true; l.textContent = f.dataset.sending; s.textContent = '';
          fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } })
            .then(function (r) { if (!r.ok) throw r; f.reset(); s.textContent = f.dataset.ok; if (window.morfoTrack) window.morfoTrack('review_submit'); })
            .catch(function () { s.textContent = f.dataset.err; })
            .then(function () { b.disabled = false; l.textContent = txt; });
        });
      })();
      </script>
    </section>`;
  }
};
