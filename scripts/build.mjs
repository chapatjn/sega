#!/usr/bin/env node
// Static build for morfo.dev — no dependencies. Run: node scripts/build.mjs
//
// What it does:
//  1. Rewrites the managed <head> block (between <!-- build:head --> markers)
//     and the language switcher in every Spanish source page.
//  2. Writes the English version of every page to /en/... by swapping
//     [data-i18n*] content with scripts/strings.mjs and rewriting internal links.
//  3. Writes sitemap.xml with es-CR / en / x-default alternates.
// The output is committed, so Vercel keeps serving plain static files.

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { copy } from './strings.mjs';
import { SITE, pages } from './site.mjs';
import { schemaFor } from './schema.mjs';
import { shell, footer } from './template.mjs';
import { reviews } from './content/reviews.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const write = (f, s) => {
  fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, f), s);
};

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const attr = (s) => esc(s).replace(/"/g, '&quot;');
export const fileFor = (p) => (p === '/' ? 'index.html' : p.replace(/^\//, '') + '/index.html');
const abs = (p) => SITE + p;

// ── head ──────────────────────────────────────────────────────────────
function headBlock(page, lang, extra = '') {
  const other = lang === 'es' ? 'en' : 'es';
  const url = abs(page[lang]);
  const lines = [
    `<title>${esc(page.title[lang])}</title>`,
    `<meta name="description" content="${attr(page.desc[lang])}">`,
    ...(page.noindex ? ['<meta name="robots" content="noindex">'] : []),
    `<link rel="canonical" href="${url}">`,
    `<link rel="alternate" hreflang="es-CR" href="${abs(page.es)}">`,
    `<link rel="alternate" hreflang="en" href="${abs(page.en)}">`,
    `<link rel="alternate" hreflang="x-default" href="${abs(page.es)}">`,
    `<meta property="og:type" content="${page.type}">`,
    `<meta property="og:site_name" content="morfo">`,
    `<meta property="og:locale" content="${lang === 'es' ? 'es_CR' : 'en_US'}">`,
    `<meta property="og:locale:alternate" content="${other === 'es' ? 'es_CR' : 'en_US'}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${attr(page.title[lang])}">`,
    `<meta property="og:description" content="${attr(page.desc[lang])}">`,
    `<meta property="og:image" content="${abs(page.og)}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${attr(page.title[lang])}">`,
    `<meta name="twitter:description" content="${attr(page.desc[lang])}">`,
    `<meta name="twitter:image" content="${abs(page.og)}">`
  ];
  return `<!-- build:head -->\n  ${lines.join('\n  ')}${extra}\n  <!-- /build:head -->`;
}

function replaceHead(html, block) {
  const re = /<!-- build:head -->[\s\S]*?<!-- \/build:head -->/;
  if (!re.test(html)) throw new Error('missing <!-- build:head --> block');
  return html.replace(re, () => block);
}

// ── language switcher: real links to the other-language URL ────────────
function langSwitch(esPath, enPath, lang) {
  const a = (code, href, label) => {
    const active = code === lang;
    return `<a class="lang-btn${active ? ' active' : ''}" href="${href}" hreflang="${code === 'es' ? 'es-CR' : 'en'}" lang="${code}"${active ? ' aria-current="page"' : ''}>${code.toUpperCase()}</a>`;
  };
  return `<div class="lang-switch" role="group" aria-label="Language / Idioma">
        ${a('en', enPath, 'English')}
        <span class="lang-separator" aria-hidden="true">|</span>
        ${a('es', esPath, 'Español')}
      </div>`;
}
const replaceLangSwitch = (html, sw) =>
  html.replace(/<div class="lang-switch"[^>]*>[\s\S]*?<\/div>/, () => sw);

// ── translation of [data-i18n*] elements ───────────────────────────────
function closingIndex(html, tag, from) {
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
  re.lastIndex = from;
  let depth = 1, m;
  while ((m = re.exec(html))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return m.index;
  }
  throw new Error(`unclosed <${tag}> at ${from}`);
}

export function translate(html, dict, srcName = '') {
  const missing = (k) => { throw new Error(`${srcName}: no English string for "${k}"`); };
  // attributes first (they never change offsets of other matches' content)
  html = html.replace(/<[^>]*\sdata-i18n-(aria-label|alt)="([^"]+)"[^>]*>/g, (tag, which, key) => {
    const val = dict[key] ?? missing(key);
    const name = which === 'alt' ? 'alt' : 'aria-label';
    return tag.replace(new RegExp(`\\s${name}="[^"]*"`), ` ${name}="${attr(val)}"`);
  });
  const open = /<([a-zA-Z][a-zA-Z0-9]*)\b[^>]*\sdata-i18n(-html)?="([^"]+)"[^>]*>/g;
  const hits = [];
  let m;
  while ((m = open.exec(html))) {
    const start = m.index + m[0].length;
    hits.push({ start, end: closingIndex(html, m[1], start), isHtml: !!m[2], key: m[3] });
  }
  for (const h of hits.reverse()) {
    const val = dict[h.key] ?? missing(h.key);
    html = html.slice(0, h.start) + (h.isHtml ? val : esc(val)) + html.slice(h.end);
  }
  return html;
}

// ── internal links ES → EN ─────────────────────────────────────────────
export function linkMap() {
  const map = new Map();
  for (const p of pages) map.set(p.es, p.en);
  return map;
}
export function rewriteLinks(html, map) {
  return html.replace(/href="(\/[^"#?]*)([#?][^"]*)?"/g, (all, p, rest = '') => {
    if (p.startsWith('/assets/') || p.startsWith('/en')) return all;
    const to = map.get(p);
    if (!to) return all;
    return `href="${to}${rest}"`;
  });
}

// ── build ──────────────────────────────────────────────────────────────
function lastmod(file) {
  try {
    const dirty = execSync(`git status --porcelain -- "${file}"`, { cwd: ROOT }).toString().trim();
    if (!dirty) {
      const d = execSync(`git log -1 --format=%cs -- "${file}"`, { cwd: ROOT }).toString().trim();
      if (d) return d;
    }
  } catch (_) {}
  return new Date().toISOString().slice(0, 10);
}

const replaceFooter = (html, block) => {
  const re = /<!-- build:footer -->[\s\S]*?<!-- \/build:footer -->|<footer[\s\S]*?<\/footer>/;
  if (!re.test(html)) throw new Error('no footer to replace');
  return html.replace(re, () => block);
};


// ── client reviews (home): rendered only when scripts/content/reviews.mjs has entries
const REVIEW_UI = {
  es: { title: 'Lo que dicen los clientes', label: 'Reseñas', project: 'Ver proyecto' },
  en: { title: 'What clients say', label: 'Reviews', project: 'View project' }
};
const PROJECT_PATHS = { nantipa: { es: '/nantipa', en: '/en/nantipa' }, vrtx: { es: '/vrtx', en: '/en/vrtx' }, blue: { es: '/blue-zones', en: '/en/blue-zones' } };

export function reviewsBlock(lang, list = reviews) {
  if (!list.length) return '<!-- build:reviews --><!-- /build:reviews -->';
  const t = REVIEW_UI[lang];
  const items = list.map((r) => {
    const quote = r.quote[lang] || r.quote[r.lang];
    const quoteLang = r.quote[lang] ? '' : ` lang="${r.lang}"`;
    const role = r.role ? `${esc(r.role[lang] || r.role.es)}, ` : '';
    const proj = r.project && PROJECT_PATHS[r.project]
      ? ` · <a href="${PROJECT_PATHS[r.project][lang]}">${t.project}</a>` : '';
    return `
      <figure class="review rv">
        <blockquote${quoteLang}><p>${esc(quote)}</p></blockquote>
        <figcaption><span class="review-name">${esc(r.name)}</span><span class="review-meta">${role}${esc(r.company)}${proj}</span></figcaption>
      </figure>`;
  }).join('');
  return `<!-- build:reviews -->
  <section class="reviews" id="reviews" aria-labelledby="reviews-title">
    <div class="sec-head rv">
      <h2 class="sec-title" id="reviews-title">${t.title}</h2>
      <span class="sec-label">${t.label}</span>
    </div>
    <div class="reviews-grid">${items}
    </div>
  </section>
  <!-- /build:reviews -->`;
}
const replaceReviews = (html, lang) => {
  const re = /<!-- build:reviews -->[\s\S]*?<!-- \/build:reviews -->/;
  return re.test(html) ? html.replace(re, () => reviewsBlock(lang)) : html;
};

function buildStatic(page, map) {
  let es = read(page.src);
  es = es.replace(/<html lang="[^"]*">/, '<html lang="es-CR">');
  es = replaceHead(es, headBlock(page, 'es', schemaFor(page, 'es')));
  es = replaceLangSwitch(es, langSwitch(page.es, page.en, 'es'));
  es = replaceFooter(es, footer('es', page.footer || 'light'));
  es = replaceReviews(es, 'es');
  write(page.src, es);

  let en = translate(es, copy.en, page.src);
  en = en.replace(/<html lang="[^"]*">/, '<html lang="en">');
  en = replaceHead(en, headBlock(page, 'en', schemaFor(page, 'en')));
  en = rewriteLinks(en, map);
  en = replaceLangSwitch(en, langSwitch(page.es, page.en, 'en'));
  en = replaceFooter(en, footer('en', page.footer || 'light'));
  en = replaceReviews(en, 'en');
  write(fileFor(page.en), en);
  return [page.src, fileFor(page.en)];
}

function buildContent(page) {
  const out = [];
  for (const lang of ['es', 'en']) {
    let html = shell({ page, lang, main: page.main(lang), langSwitch: langSwitch(page.es, page.en, lang) });
    html = replaceHead(html, headBlock(page, lang, schemaFor(page, lang)));
    write(fileFor(page[lang]), html);
    out.push(fileFor(page[lang]));
  }
  return out;
}

function build404() {
  let s = read('404.html');
  s = replaceLangSwitch(s, langSwitch('/', '/en', 'es'));
  write('404.html', s);
}

function sitemap(entries) {
  const urls = entries.flatMap(({ page, mod }) => ['es', 'en'].map((lang) => `  <url>
    <loc>${abs(page[lang])}</loc>
    <lastmod>${mod}</lastmod>
    <xhtml:link rel="alternate" hreflang="es-CR" href="${abs(page.es)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(page.en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(page.es)}"/>
  </url>`));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

export const builders = { static: buildStatic, content: buildContent };

export function run() {
  const map = linkMap();
  const entries = [];
  for (const page of pages) {
    const builder = builders[page.kind];
    if (!builder) throw new Error(`unknown kind ${page.kind}`);
    const files = builder(page, map);
    entries.push({ page, mod: lastmod(page.src || files[0]) });
  }
  build404();
  write('sitemap.xml', sitemap(entries.filter((e) => !e.page.noindex)));
  console.log(`built ${entries.length} pages × 2 languages + sitemap`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) run();
