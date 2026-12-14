document.documentElement.classList.add('js');

(function () {
  const copy = {
    es: {
      back:'Volver',eyebrow:'Auditoría web gratis',title:'Tu sitio<br>bajo la lupa.',
      intro:'Descubrí qué está funcionando, qué te está frenando y dónde están las oportunidades más claras de mejora.',
      nameLabel:'Nombre',namePlaceholder:'Tu nombre',emailPlaceholder:'vos@empresa.com',urlLabel:'Sitio web',urlPlaceholder:'tusitio.com',noSite:'Todavía no tengo sitio web',
      submitAudit:'Analizar mi sitio',submitNoSite:'Enviar',urlHelp:'Sin costo. Sin tarjeta. Resultados en aproximadamente un minuto.',noSiteHelp:'Sin costo. Te escribimos para conversar sobre lo que necesitás.',
      analysisEyebrow:'Análisis en curso',analysisTitle:'Estamos mirando<br>debajo del capó.',analysisNote:'PageSpeed analiza las versiones móvil y escritorio. Esto puede tomar hasta un minuto.',
      waiting:'En espera',running:'Analizando',done:'Listo',catSpeed:'Velocidad',catSeo:'SEO técnico',catDesign:'Diseño & UX',catSecurity:'Seguridad',catBackend:'Backend & infraestructura',catAccessibility:'Accesibilidad',
      emailLabel:'Correo electrónico',consent:'Acepto recibir mi reporte y que morfo me contacte sobre mi sitio.',
      doneEyebrow:'Recibimos tus datos',doneTitle:'Empecemos<br>desde cero.',doneText:'Sin sitio todavía no hay nada que auditar, pero sí mucho por construir. Te escribimos a {email} para conversar sobre tu proyecto.',doneInstagram:'Escribinos por Instagram',doneWork:'Ver nuestros proyectos',
      resultsEyebrow:'Resultado general',resultsTitle:'Así está tu sitio<br>hoy.',methodNote:'Diseño & UX y Backend & infraestructura usan una primera evaluación heurística. Requieren revisión humana para un diagnóstico completo.',
      nextStep:'Siguiente paso',lockedTitle:'El puntaje dice qué.<br>Nosotros te ayudamos con el cómo.',lockedText:'Te mostramos las prioridades, el impacto de cada cambio y una ruta clara para mejorar.',detailCta:'Quiero el detalle',newSiteCta:'Necesito un sitio nuevo',rights:'Todos los derechos reservados.',
      invalidUrl:'Ingresá una URL válida, por ejemplo: tusitio.com',auditError:'No pudimos analizar ese sitio. Revisá la URL e intentá de nuevo.',invalidName:'Ingresá tu nombre.',invalidEmail:'Ingresá un correo válido.',consentError:'Necesitamos tu autorización para contactarte.',saving:'Enviando…',leadError:'No pudimos guardar tus datos. Intentá de nuevo.',
      localNotice:'Modo local: el guardado y el email están pendientes de configurar. Los resultados se muestran solo para probar el flujo.',scoreGood:'Buen punto de partida',scoreMid:'Hay oportunidades claras',scoreLow:'Necesita atención',copied:'Contexto copiado — abrimos Instagram'
    },
    en: {
      back:'Back',eyebrow:'Free website audit',title:'Your website<br>under the lens.',
      intro:'Discover what is working, what is holding you back, and where the clearest opportunities for improvement are.',
      nameLabel:'Name',namePlaceholder:'Your name',emailPlaceholder:'you@company.com',urlLabel:'Website',urlPlaceholder:'yourwebsite.com',noSite:'I don’t have a website yet',
      submitAudit:'Analyze my website',submitNoSite:'Send',urlHelp:'Free. No card required. Results in about a minute.',noSiteHelp:'Free. We’ll reach out to talk about what you need.',
      analysisEyebrow:'Analysis in progress',analysisTitle:'We’re looking<br>under the hood.',analysisNote:'PageSpeed analyzes both mobile and desktop. This may take up to a minute.',
      waiting:'Waiting',running:'Analyzing',done:'Done',catSpeed:'Speed',catSeo:'Technical SEO',catDesign:'Design & UX',catSecurity:'Security',catBackend:'Backend & infrastructure',catAccessibility:'Accessibility',
      emailLabel:'Email address',consent:'I agree to receive my report and to be contacted by morfo about my website.',
      doneEyebrow:'We got your details',doneTitle:'Let’s start<br>from scratch.',doneText:'With no website yet there’s nothing to audit, but plenty to build. We’ll write to {email} to talk about your project.',doneInstagram:'Message us on Instagram',doneWork:'See our work',
      resultsEyebrow:'Overall result',resultsTitle:'Here’s where your<br>website stands today.',methodNote:'Design & UX and Backend & infrastructure use an initial heuristic assessment. They require human review for a complete diagnosis.',
      nextStep:'Next step',lockedTitle:'The score tells you what.<br>We help you with how.',lockedText:'We’ll show you the priorities, the impact of each change, and a clear path forward.',detailCta:'I want the details',newSiteCta:'I need a new website',rights:'All rights reserved.',
      invalidUrl:'Enter a valid URL, for example: yourwebsite.com',auditError:'We could not analyze that website. Check the URL and try again.',invalidName:'Enter your name.',invalidEmail:'Enter a valid email address.',consentError:'We need your permission to contact you.',saving:'Sending…',leadError:'We could not save your details. Please try again.',
      localNotice:'Local mode: lead storage and email delivery are not configured yet. Results are shown only to test the flow.',scoreGood:'A strong starting point',scoreMid:'Clear opportunities ahead',scoreLow:'Needs attention',copied:'Context copied — opening Instagram'
    }
  };

  const categoryOrder = ['speed','seo','design','security','backend','accessibility'];
  const categoryCopy = {speed:'catSpeed',seo:'catSeo',design:'catDesign',security:'catSecurity',backend:'catBackend',accessibility:'catAccessibility'};
  let language = 'es';
  let report = null;
  let auditedUrl = '';
  let lead = null;
  let progressTimer = null;

  const queryLanguage = new URLSearchParams(location.search).get('lang');
  if (queryLanguage === 'en' || queryLanguage === 'es') language = queryLanguage;
  else {
    try { const saved = localStorage.getItem('morfo-language'); if (saved === 'en' || saved === 'es') language = saved; } catch (_) {}
  }

  function t(key) { return copy[language][key] || key; }
  function applyLanguage(next) {
    language = next === 'en' ? 'en' : 'es';
    document.documentElement.lang = language;
    try { localStorage.setItem('morfo-language', language); } catch (_) {}
    document.querySelectorAll('[data-copy]').forEach(el => { el.textContent = t(el.dataset.copy); });
    document.querySelectorAll('[data-copy-html]').forEach(el => { el.innerHTML = t(el.dataset.copyHtml); });
    document.querySelectorAll('[data-copy-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.copyAria)); });
    document.querySelectorAll('[data-copy-placeholder]').forEach(el => { el.placeholder = t(el.dataset.copyPlaceholder); });
    syncNoSite();
    if (lead) document.getElementById('doneText').textContent = t('doneText').replace('{email}', lead.email);
    document.querySelectorAll('[data-lang]').forEach(button => {
      const active = button.dataset.lang === language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('#checklist li').forEach(item => {
      const state = item.querySelector('.row-state');
      if (item.classList.contains('is-done')) state.textContent = t('done');
      else if (item.classList.contains('is-running')) state.textContent = t('running');
    });
    document.title = language === 'en' ? 'Free website audit — morfo' : 'Auditoría web gratis — morfo';
    const description = language === 'en'
      ? 'Get a free analysis of your website’s speed, SEO, experience, security, and accessibility with morfo.'
      : 'Analizá gratis la velocidad, SEO, experiencia, seguridad y accesibilidad de tu sitio web con morfo.';
    document.querySelectorAll('meta[name="description"],meta[property="og:description"]').forEach(meta => meta.content = description);
    if (report) renderReport();
  }

  const form = document.getElementById('urlForm');
  const noSite = document.getElementById('noSite');
  const siteInput = document.getElementById('siteUrl');
  function syncNoSite() {
    const off = noSite.checked;
    siteInput.disabled = off;
    siteInput.required = !off;
    document.getElementById('siteField').classList.toggle('is-off', off);
    document.getElementById('submitLabel').textContent = t(off ? 'submitNoSite' : 'submitAudit');
    document.getElementById('formHelp').textContent = t(off ? 'noSiteHelp' : 'urlHelp');
  }
  noSite.addEventListener('change', () => { syncNoSite(); if (!noSite.checked) siteInput.focus(); });

  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));
  applyLanguage(language);
  document.getElementById('year').textContent = new Date().getFullYear();

  function switchStage(id) {
    document.querySelectorAll('.audit-stage').forEach(stage => {
      const active = stage.id === id;
      stage.hidden = !active;
      stage.classList.toggle('is-active', active);
    });
    scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  }

  function normalizeUrl(value) {
    let candidate = value.trim();
    if (!/^https?:\/\//i.test(candidate)) candidate = 'https://' + candidate;
    const parsed = new URL(candidate);
    if (!['http:','https:'].includes(parsed.protocol) || !parsed.hostname || parsed.username || parsed.password) throw new Error('invalid');
    return parsed.href;
  }

  function resetChecklist() {
    clearTimeout(progressTimer);
    document.querySelectorAll('#checklist li').forEach(item => {
      item.classList.remove('is-running','is-done');
      item.querySelector('.row-state').textContent = t('waiting');
    });
  }

  function runChecklist(index = 0) {
    const items = [...document.querySelectorAll('#checklist li')];
    if (index >= items.length - 1) {
      items[items.length - 1].classList.add('is-running');
      items[items.length - 1].querySelector('.row-state').textContent = t('running');
      return;
    }
    const item = items[index];
    item.classList.add('is-running');
    item.querySelector('.row-state').textContent = t('running');
    progressTimer = setTimeout(() => {
      item.classList.remove('is-running'); item.classList.add('is-done');
      item.querySelector('.row-state').textContent = t('done');
      runChecklist(index + 1);
    }, 850);
  }

  function completeChecklist() {
    clearTimeout(progressTimer);
    document.querySelectorAll('#checklist li').forEach(item => {
      item.classList.remove('is-running'); item.classList.add('is-done');
      item.querySelector('.row-state').textContent = t('done');
    });
  }

  const isLocal = ['localhost','127.0.0.1'].includes(location.hostname);

  function fail(message, input, key) {
    form.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
    message.textContent = t(key);
    if (input) { input.setAttribute('aria-invalid','true'); input.focus(); }
  }

  // Saves the lead. Returns true when saved, or when running locally without providers (503).
  async function saveLead(payload) {
    const response = await fetch('/api/lead', {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)
    });
    if (response.ok) return {ok:true};
    if (isLocal && response.status === 503) return {ok:true, local:true};
    return {ok:false};
  }

  function showLocalNotice(container) {
    if (container.querySelector('.local-mode')) return;
    const notice = document.createElement('p'); notice.className = 'local-mode'; notice.textContent = t('localNotice');
    container.appendChild(notice);
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const message = document.getElementById('urlMessage');
    const nameInput = document.getElementById('leadName');
    const emailInput = document.getElementById('leadEmail');
    const consent = document.getElementById('consent');
    const submit = document.getElementById('leadSubmit');
    message.textContent = '';
    form.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const hasWebsite = !noSite.checked;
    if (!name) return fail(message, nameInput, 'invalidName');
    if (!/^\S+@\S+\.\S+$/.test(email)) return fail(message, emailInput, 'invalidEmail');
    let url = '';
    if (hasWebsite) {
      try { url = normalizeUrl(siteInput.value); }
      catch (_) { return fail(message, siteInput, 'invalidUrl'); }
    }
    if (!consent.checked) return fail(message, consent, 'consentError');

    lead = {name, email, hasWebsite, url: url || null, language};
    submit.disabled = true;

    // No website: save the lead and show the closing screen, no audit.
    if (!hasWebsite) {
      message.textContent = t('saving');
      try {
        const saved = await saveLead({...lead, timestamp:new Date().toISOString()});
        if (!saved.ok) throw new Error('lead_failed');
        message.textContent = '';
        document.getElementById('doneText').textContent = t('doneText').replace('{email}', email);
        switchStage('noSiteDone');
        if (saved.local) showLocalNotice(document.querySelector('.done-copy'));
      } catch (error) {
        console.error(error);
        message.textContent = t('leadError');
      } finally { submit.disabled = false; }
      return;
    }

    // Website: run the audit (reuse the last report if the URL did not change), then save the lead with the scores.
    try {
      if (!report || auditedUrl !== url) {
        auditedUrl = url;
        report = null;
        resetChecklist();
        document.getElementById('analyzingUrl').textContent = auditedUrl;
        switchStage('analyzing');
        runChecklist();
        try {
          const response = await fetch('/api/audit', {
            method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({url:auditedUrl})
          });
          const payload = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(payload.error || 'audit_failed');
          report = payload;
          auditedUrl = url; // keep the typed URL as the cache key; the report carries the final URL
          completeChecklist();
          await new Promise(resolve => setTimeout(resolve, 650));
        } catch (error) {
          console.error(error);
          clearTimeout(progressTimer);
          report = null;
          switchStage('landing');
          message.textContent = t('auditError');
          siteInput.setAttribute('aria-invalid','true');
          return;
        }
      }
      const saved = await saveLead({...lead, url:report.url || auditedUrl, scores:report.categories, overallScore:report.overallScore, timestamp:new Date().toISOString()})
        .catch(() => ({ok:false}));
      if (!saved.ok) {
        switchStage('landing');
        message.textContent = t('leadError');
        return;
      }
      renderReport();
      switchStage('results');
      if (saved.local) showLocalNotice(document.querySelector('.results-head>div:first-child'));
    } finally { submit.disabled = false; }
  });

  function scoreClass(score) {
    if (score == null) return 'score-low';
    if (score >= 80) return 'score-good';
    if (score >= 55) return 'score-mid';
    return 'score-low';
  }

  function renderReport() {
    if (!report) return;
    const shownUrl = report.url || auditedUrl;
    document.getElementById('resultsUrl').textContent = shownUrl;
    document.getElementById('overallScore').textContent = report.overallScore ?? '—';
    const overall = report.overallScore ?? 0;
    document.getElementById('overallLabel').textContent = t(overall >= 80 ? 'scoreGood' : overall >= 55 ? 'scoreMid' : 'scoreLow');
    document.getElementById('overallLabel').className = scoreClass(overall);
    document.getElementById('resultList').innerHTML = categoryOrder.map((key,index) => {
      const category = report.categories[key] || {};
      const score = category.score;
      const notes = category.notes || {};
      const note = notes[language] || notes.es || notes.en || '';
      return `<article class="result-row"><span class="row-no">0${index+1}</span><h3 class="result-name">${t(categoryCopy[key])}</h3><p class="result-score ${scoreClass(score)}">${score ?? '—'} <small>/100</small></p><p class="result-note">${escapeHtml(note)}</p></article>`;
    }).join('');
    const who = lead?.name ? (language === 'en' ? `, I’m ${lead.name}` : `, soy ${lead.name}`) : '';
    const context = language === 'en'
      ? `Hi morfo${who}. I completed the free audit for ${shownUrl} and scored ${report.overallScore ?? 'N/A'}/100. I’d like to discuss the details.`
      : `Hola morfo${who}. Completé la auditoría gratis de ${shownUrl} y obtuve ${report.overallScore ?? 'N/D'}/100. Quiero conversar sobre el detalle.`;
    document.getElementById('detailCta').dataset.context = context;
    document.getElementById('newSiteCta').href = `/?auditUrl=${encodeURIComponent(shownUrl)}&auditScore=${encodeURIComponent(report.overallScore ?? '')}#contact`;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[character]));
  }

  document.getElementById('detailCta').addEventListener('click', async event => {
    const context = event.currentTarget.dataset.context;
    if (!context) return;
    try {
      await navigator.clipboard.writeText(context);
      event.currentTarget.querySelector('span:first-child').textContent = t('copied');
    } catch (_) {}
  });

  const nav = document.getElementById('nav');
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 60), {passive:true});
  const cur = document.getElementById('cur'), ring = document.getElementById('cur-ring');
  let mx=0,my=0,rx=0,ry=0;
  addEventListener('mousemove', event => {mx=event.clientX;my=event.clientY;cur.style.left=mx+'px';cur.style.top=my+'px';document.documentElement.classList.add('cursor-on');},{passive:true});
  (function tick(){rx+=(mx-rx)*.1;ry+=(my-ry)*.1;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(tick)})();
  document.querySelectorAll('a,button,input').forEach(element => {
    element.addEventListener('mouseenter',()=>document.body.classList.add('cg'));
    element.addEventListener('mouseleave',()=>document.body.classList.remove('cg'));
  });
})();
