import dns from 'node:dns/promises';
import net from 'node:net';

const MAX_HTML_BYTES = 2_000_000;
const FETCH_TIMEOUT_MS = 18_000;
const PSI_TIMEOUT_MS = 55_000;

function round(value) { return Math.max(0, Math.min(100, Math.round(value))); }
function average(values) {
  const valid = values.filter(value => Number.isFinite(value));
  return valid.length ? valid.reduce((sum,value) => sum + value, 0) / valid.length : null;
}

function isPublicIp(address) {
  const version = net.isIP(address);
  if (version === 4) {
    const parts = address.split('.').map(Number);
    const [a,b,c] = parts;
    if (a === 0 || a === 10 || a === 127 || a >= 224) return false;
    if (a === 100 && b >= 64 && b <= 127) return false;
    if (a === 169 && b === 254) return false;
    if (a === 172 && b >= 16 && b <= 31) return false;
    if (a === 192 && b === 168) return false;
    if (a === 192 && b === 0 && (c === 0 || c === 2)) return false;
    if (a === 198 && (b === 18 || b === 19 || b === 51)) return false;
    if (a === 203 && b === 0 && c === 113) return false;
    return true;
  }
  if (version === 6) {
    const normalized = address.toLowerCase();
    if (normalized === '::' || normalized === '::1') return false;
    if (normalized.startsWith('fc') || normalized.startsWith('fd')) return false;
    if (/^fe[89ab]/.test(normalized)) return false;
    if (normalized.startsWith('2001:db8:')) return false;
    if (normalized.startsWith('::ffff:')) return isPublicIp(normalized.slice(7));
    return true;
  }
  return false;
}

async function validatePublicUrl(input) {
  const url = new URL(input);
  if (!['http:','https:'].includes(url.protocol)) throw new Error('Only HTTP and HTTPS URLs are allowed.');
  if (url.username || url.password) throw new Error('URLs with credentials are not allowed.');
  if (url.port && !['80','443'].includes(url.port)) throw new Error('Only standard web ports are allowed.');
  const hostname = url.hostname.replace(/^\[|\]$/g,'');
  if (hostname === 'localhost' || hostname.endsWith('.local') || hostname.endsWith('.internal')) throw new Error('Private hosts are not allowed.');
  if (net.isIP(hostname)) {
    if (!isPublicIp(hostname)) throw new Error('Private IP addresses are not allowed.');
  } else {
    const addresses = await dns.lookup(hostname,{all:true,verbatim:true});
    if (!addresses.length || addresses.some(({address}) => !isPublicIp(address))) throw new Error('The host does not resolve to a public address.');
  }
  return url;
}

async function readLimited(response, maxBytes = MAX_HTML_BYTES) {
  const reader = response.body?.getReader();
  if (!reader) return '';
  const chunks = [];
  let size = 0;
  while (true) {
    const {done,value} = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) { await reader.cancel(); throw new Error('The response is too large to audit safely.'); }
    chunks.push(value);
  }
  const merged = new Uint8Array(size);
  let offset = 0;
  chunks.forEach(chunk => { merged.set(chunk,offset); offset += chunk.byteLength; });
  return new TextDecoder().decode(merged);
}

async function safeFetch(input,{maxBytes=MAX_HTML_BYTES,accept='text/html,application/xhtml+xml'}={}) {
  let current = await validatePublicUrl(input);
  for (let redirect = 0; redirect <= 4; redirect += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    let response;
    try {
      response = await fetch(current,{
        redirect:'manual',signal:controller.signal,
        headers:{'User-Agent':'morfo-free-audit/1.0 (+https://morfo.dev)','Accept':accept}
      });
    } finally { clearTimeout(timeout); }
    if ([301,302,303,307,308].includes(response.status)) {
      const location = response.headers.get('location');
      if (!location) throw new Error('The website returned an invalid redirect.');
      current = await validatePublicUrl(new URL(location,current).href);
      continue;
    }
    const body = await readLimited(response,maxBytes);
    return {url:current.href,status:response.status,headers:response.headers,body};
  }
  throw new Error('The website redirected too many times.');
}

function matchTag(html,pattern) { return pattern.test(html); }
function extractTags(html,tag) { return [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`,`gi`))].map(match => match[0]); }
function extractText(html,tag) {
  const match = html.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`,'i'));
  return match ? match[1].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim() : '';
}

async function checkDiscoveryFiles(pageUrl) {
  const origin = new URL(pageUrl).origin;
  const [robots,sitemap] = await Promise.allSettled([
    safeFetch(`${origin}/robots.txt`,{maxBytes:300_000,accept:'text/plain,*/*'}),
    safeFetch(`${origin}/sitemap.xml`,{maxBytes:500_000,accept:'application/xml,text/xml,*/*'})
  ]);
  const robotsResult = robots.status === 'fulfilled' ? robots.value : null;
  const sitemapResult = sitemap.status === 'fulfilled' ? sitemap.value : null;
  return {
    robots: Boolean(robotsResult && robotsResult.status >= 200 && robotsResult.status < 400 && robotsResult.body.trim()),
    sitemap: Boolean(sitemapResult && sitemapResult.status >= 200 && sitemapResult.status < 400 && /<urlset\b|<sitemapindex\b/i.test(sitemapResult.body))
  };
}

async function runPageSpeed(target,strategy) {
  const endpoint = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
  endpoint.searchParams.set('url',target);
  endpoint.searchParams.set('strategy',strategy);
  endpoint.searchParams.set('category','performance');
  endpoint.searchParams.set('locale','en');
  if (process.env.PAGESPEED_API_KEY) endpoint.searchParams.set('key',process.env.PAGESPEED_API_KEY);
  const response = await fetch(endpoint,{signal:AbortSignal.timeout(PSI_TIMEOUT_MS)});
  if (!response.ok) throw new Error(`PageSpeed ${strategy} failed with ${response.status}.`);
  const data = await response.json();
  const lighthouse = data.lighthouseResult || {};
  const audits = lighthouse.audits || {};
  const lighthouseScoreValue = Number(lighthouse.categories?.performance?.score) * 100;
  const metricScores = [
    Number(audits['largest-contentful-paint']?.score) * 100,
    Number(audits['cumulative-layout-shift']?.score) * 100,
    Number(audits['total-blocking-time']?.score) * 100
  ].filter(Number.isFinite);
  const webVitalsScore = metricScores.length === 3 ? average(metricScores) : lighthouseScoreValue;
  const field = data.loadingExperience?.metrics || {};
  return {
    score:Number.isFinite(webVitalsScore)?round(webVitalsScore):null,
    lighthouseScore:Number.isFinite(lighthouseScoreValue)?round(lighthouseScoreValue):null,
    metrics:{
      lcp:audits['largest-contentful-paint']?.displayValue || null,
      cls:audits['cumulative-layout-shift']?.displayValue || null,
      tbt:audits['total-blocking-time']?.displayValue || null,
      inpPercentile:field.INTERACTION_TO_NEXT_PAINT?.percentile ?? null
    }
  };
}

function auditSeo(html,discovery) {
  const title = extractText(html,'title');
  const descriptionMatch = html.match(/<meta\b[^>]*name=["']description["'][^>]*>/i) || html.match(/<meta\b[^>]*content=["'][^"']+["'][^>]*name=["']description["'][^>]*>/i);
  const canonical = matchTag(html,/<link\b[^>]*rel=["'][^"']*canonical[^"']*["'][^>]*>/i);
  const headings = [...html.matchAll(/<h([1-6])\b/gi)].map(match => Number(match[1]));
  const h1Count = headings.filter(level => level === 1).length;
  const noSkips = headings.every((level,index) => index === 0 || level <= headings[index-1] + 1);
  const checks = {
    title:title.length >= 10 && title.length <= 70,
    description:Boolean(descriptionMatch),canonical,h1:h1Count === 1,headings:headings.length > 0 && noSkips,
    robots:discovery.robots,sitemap:discovery.sitemap
  };
  const weights = {title:15,description:15,canonical:15,h1:15,headings:10,robots:15,sitemap:15};
  const score = Object.entries(weights).reduce((sum,[key,weight]) => sum + (checks[key] ? weight : 0),0);
  const missingEs = [];
  const missingEn = [];
  if (!checks.title) {missingEs.push('título optimizado');missingEn.push('an optimized title');}
  if (!checks.description) {missingEs.push('meta descripción');missingEn.push('a meta description');}
  if (!checks.canonical) {missingEs.push('canonical');missingEn.push('a canonical tag');}
  if (!checks.h1) {missingEs.push('un H1 único');missingEn.push('a single H1');}
  if (!checks.robots) {missingEs.push('robots.txt');missingEn.push('robots.txt');}
  if (!checks.sitemap) {missingEs.push('sitemap.xml');missingEn.push('sitemap.xml');}
  return {score,details:checks,notes:{
    es:missingEs.length ? `Conviene corregir: ${missingEs.join(', ')}.` : 'La base técnica de SEO está bien configurada.',
    en:missingEn.length ? `Worth fixing: ${missingEn.join(', ')}.` : 'The technical SEO foundation is configured well.'
  }};
}

function auditSecurity(url,headers) {
  const checks = {
    https:new URL(url).protocol === 'https:',
    csp:Boolean(headers.get('content-security-policy')),
    hsts:Boolean(headers.get('strict-transport-security')),
    frame:Boolean(headers.get('x-frame-options') || /frame-ancestors/i.test(headers.get('content-security-policy') || ''))
  };
  const score = (checks.https?40:0)+(checks.csp?20:0)+(checks.hsts?20:0)+(checks.frame?20:0);
  const missing = Object.entries(checks).filter(([,value])=>!value).map(([key])=>key.toUpperCase());
  return {score,details:checks,notes:{
    es:missing.length ? `Faltan protecciones detectables: ${missing.join(', ')}.` : 'HTTPS y los encabezados de seguridad principales están presentes.',
    en:missing.length ? `Detectable protections missing: ${missing.join(', ')}.` : 'HTTPS and the main security headers are present.'
  }};
}

function parseColor(value) {
  const input = value.trim().toLowerCase();
  const short = input.match(/^#([0-9a-f]{3})$/i);
  if (short) return short[1].split('').map(char => parseInt(char+char,16));
  const hex = input.match(/^#([0-9a-f]{6})$/i);
  if (hex) return [0,2,4].map(index => parseInt(hex[1].slice(index,index+2),16));
  const rgb = input.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  return rgb ? rgb.slice(1,4).map(Number) : null;
}
function luminance(rgb) {
  const values = rgb.map(value => {const channel=value/255;return channel<=.03928?channel/12.92:Math.pow((channel+.055)/1.055,2.4)});
  return .2126*values[0]+.7152*values[1]+.0722*values[2];
}
function contrastRatio(a,b) { const [light,dark]=[luminance(a),luminance(b)].sort((x,y)=>y-x);return (light+.05)/(dark+.05); }
function contrastSamples(html) {
  const embedded = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map(match=>match[1]).join('\n');
  const inline = [...html.matchAll(/\bstyle\s*=\s*(["'])(.*?)\1/gi)].map(match=>`{${match[2]}}`).join('\n');
  const css = embedded + '\n' + inline;
  const samples=[];
  for (const block of css.matchAll(/\{([^{}]+)\}/g)) {
    const color = block[1].match(/(?:^|;)\s*color\s*:\s*([^;!]+)/i)?.[1];
    const background = block[1].match(/(?:^|;)\s*background(?:-color)?\s*:\s*([^;!]+)/i)?.[1];
    const foregroundRgb=color&&parseColor(color),backgroundRgb=background&&parseColor(background);
    if(foregroundRgb&&backgroundRgb)samples.push(contrastRatio(foregroundRgb,backgroundRgb));
  }
  return samples.slice(0,100);
}

function auditAccessibility(html) {
  const images = extractTags(html,'img');
  const withAlt = images.filter(tag => /\balt\s*=\s*(["'])[\s\S]*?\1/i.test(tag)).length;
  const altCoverage = images.length ? withAlt/images.length : 1;
  const viewport = /<meta\b[^>]*name=["']viewport["'][^>]*>/i.test(html);
  const contrasts = contrastSamples(html);
  const contrastCoverage = contrasts.length ? contrasts.filter(ratio=>ratio>=4.5).length/contrasts.length : .65;
  const score = round(altCoverage*50 + (viewport?25:0) + contrastCoverage*25);
  const concernsEs=[],concernsEn=[];
  if(altCoverage<1){concernsEs.push(`${images.length-withAlt} imagen(es) sin atributo alt`);concernsEn.push(`${images.length-withAlt} image(s) without an alt attribute`);}
  if(!viewport){concernsEs.push('falta viewport móvil');concernsEn.push('the mobile viewport is missing');}
  if(contrasts.length&&contrastCoverage<1){concernsEs.push('hay combinaciones de color con contraste bajo');concernsEn.push('some color combinations have low contrast');}
  return {score,details:{images:images.length,altCoverage:round(altCoverage*100),viewport,contrastSamples:contrasts.length,contrastPassRate:round(contrastCoverage*100)},notes:{
    es:concernsEs.length?`Revisión básica: ${concernsEs.join('; ')}.`:'Las comprobaciones básicas de accesibilidad no detectaron problemas evidentes.',
    en:concernsEn.length?`Basic review: ${concernsEn.join('; ')}.`:'The basic accessibility checks found no obvious issues.'
  }};
}

function auditDesign(html,accessibility,speed) {
  const viewport = accessibility.details.viewport;
  const hasNavigation = /<nav\b/i.test(html);
  const hasMain = /<main\b/i.test(html);
  const score = round(45 + (viewport?15:0) + (hasNavigation?10:0) + (hasMain?10:0) + ((speed ?? 50)/100)*20);
  return {score,automated:false,todo:true,details:{viewport,semanticNavigation:hasNavigation,semanticMain:hasMain},notes:{
    es:'Puntaje heurístico inicial. TODO: validar jerarquía visual, claridad, conversión y experiencia móvil con revisión humana.',
    en:'Initial heuristic score. TODO: validate visual hierarchy, clarity, conversion, and mobile experience through human review.'
  }};
}

function auditBackend(url,headers,speed) {
  const cache = Boolean(headers.get('cache-control'));
  const compression = Boolean(headers.get('content-encoding'));
  const hidesRuntime = !headers.get('x-powered-by');
  const https = new URL(url).protocol === 'https:';
  const score = round(35+(https?15:0)+(cache?15:0)+(compression?10:0)+(hidesRuntime?10:0)+((speed??50)/100)*15);
  return {score,automated:false,todo:true,details:{https,cacheControl:cache,compression,runtimeHeaderHidden:hidesRuntime},notes:{
    es:'Puntaje heurístico basado en encabezados y rendimiento. TODO: revisar hosting, caché, arquitectura, base de datos y observabilidad.',
    en:'Heuristic score based on headers and performance. TODO: review hosting, caching, architecture, database, and observability.'
  }};
}

export async function auditWebsite(input) {
  const normalized = (await validatePublicUrl(input)).href;
  const [pageResult,mobileResult,desktopResult] = await Promise.allSettled([
    safeFetch(normalized),runPageSpeed(normalized,'mobile'),runPageSpeed(normalized,'desktop')
  ]);
  if(pageResult.status==='rejected')throw pageResult.reason;
  const page=pageResult.value;
  if(page.status<200||page.status>=400)throw new Error(`The website returned HTTP ${page.status}.`);
  if(!/<html\b|<!doctype\s+html/i.test(page.body))throw new Error('The URL did not return an HTML page.');
  const discovery=await checkDiscoveryFiles(page.url);
  const mobile=mobileResult.status==='fulfilled'?mobileResult.value:null;
  const desktop=desktopResult.status==='fulfilled'?desktopResult.value:null;
  const speedScore=average([mobile?.score,desktop?.score]);
  const speed={score:speedScore===null?null:round(speedScore),details:{mobile,desktop,pageSpeedAvailable:Boolean(mobile||desktop)},notes:{
    es:speedScore===null?'Google PageSpeed no estuvo disponible; repetí la auditoría más tarde.':`PageSpeed: móvil ${mobile?.score??'—'}/100 y escritorio ${desktop?.score??'—'}/100.`,
    en:speedScore===null?'Google PageSpeed was unavailable; run the audit again later.':`PageSpeed: mobile ${mobile?.score??'—'}/100 and desktop ${desktop?.score??'—'}/100.`
  }};
  const seo=auditSeo(page.body,discovery);
  const security=auditSecurity(page.url,page.headers);
  const accessibility=auditAccessibility(page.body);
  const design=auditDesign(page.body,accessibility,speed.score);
  const backend=auditBackend(page.url,page.headers,speed.score);
  const categories={speed,seo,design,security,backend,accessibility};
  const weights={speed:25,seo:20,design:15,security:15,backend:10,accessibility:15};
  const available=Object.entries(categories).filter(([,category])=>Number.isFinite(category.score));
  const totalWeight=available.reduce((sum,[key])=>sum+weights[key],0);
  const overallScore=round(available.reduce((sum,[key,category])=>sum+category.score*weights[key],0)/totalWeight);
  return {url:page.url,overallScore,categories,generatedAt:new Date().toISOString(),methodologyVersion:'1.0'};
}

export { validatePublicUrl };
