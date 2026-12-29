import { PAGE_DEFINITIONS, pagePath, HOME_CONTENT } from '../src/seoPages.js';

const ORIGIN = 'https://nexora-techsolutions-palestine.com';
const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const languages = ['ar', 'en'];
const basePath = (path) => `${process.env.GITHUB_ACTIONS ? '/NexoraWebsite' : ''}${path}`;
const canonical = (page, lang) => `${ORIGIN}${pagePath(page, lang)}`;

function renderPage(page, lang) {
  const t = page[lang];
  const ar = lang === 'ar';
  const other = ar ? 'en' : 'ar';
  const links = PAGE_DEFINITIONS.map((p) => `<a href="${basePath(pagePath(p, lang))}">${escape(p[lang].title)}</a>`).join('');
  const structuredData = page.path === 'about' ? `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'AboutPage', url: canonical(page, lang),
    mainEntity: { '@type': 'Organization', '@id': `${ORIGIN}/#organization`, name: 'Nexora Tech Solutions', url: `${ORIGIN}/`,
      founder: { '@type': 'Person', name: 'إسراء مزارعة', alternateName: 'Israa Mazaraa', jobTitle: ar ? 'مهندسة برمجيات ومؤسسة Nexora Tech Solutions' : 'Software engineer and founder of Nexora Tech Solutions' } },
  })}</script>` : '';
  return `<!doctype html>
<html lang="${lang}" dir="${ar ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(t.title)} | Nexora Tech Solutions</title><meta name="description" content="${escape(t.description)}">
<link rel="canonical" href="${canonical(page, lang)}"><link rel="alternate" hreflang="ar" href="${canonical(page, 'ar')}"><link rel="alternate" hreflang="en" href="${canonical(page, 'en')}">
${structuredData}<style> *{box-sizing:border-box}body{margin:0;background:#f2f4f3;color:#092127;font:1.05rem/1.85 Arial,sans-serif}header,main,footer{max-width:900px;margin:auto;padding:24px}header,nav{display:flex;align-items:center;gap:18px;flex-wrap:wrap}header{justify-content:space-between}a{color:#0f5f6b;text-underline-offset:4px}main{background:white;border-radius:20px;margin:16px auto;padding:clamp(24px,5vw,56px)}h1{font-size:clamp(2rem,5vw,3rem);line-height:1.35;margin:0}h2{font-size:1.35rem;margin-bottom:0}p{margin-top:8px}.brand{font-weight:bold;color:#092127;text-decoration:none}nav{margin-top:20px}footer{font-size:.95rem} </style>
</head><body><header><a class="brand" href="${basePath('/')}">Nexora Tech Solutions</a><a href="${basePath(pagePath(page, other))}" lang="${other}">${ar ? 'English' : 'العربية'}</a></header>
<main><h1>${escape(t.title)}</h1><p>${escape(t.description)}</p>${t.sections.map(([heading, body]) => `<section><h2>${escape(heading)}</h2><p>${escape(body)}</p></section>`).join('')}
<p><a href="${basePath('/#quote')}">${ar ? 'اطلب عرض سعر' : 'Request a quote'}</a></p></main>
<footer><nav aria-label="${ar ? 'صفحات Nexora' : 'Nexora pages'}">${links}</nav></footer></body></html>`;
}

function homeFallback() {
  const t = HOME_CONTENT.ar;
  return `<div id="root"><main><h1>${escape(t.hero.title)}</h1><p>${escape(t.hero.sub)}</p><h2>عن Nexora Tech Solutions</h2><p>${escape(t.about.statement)}</p><p>${escape(t.about.note)}</p><nav>${PAGE_DEFINITIONS.map((p) => `<a href="${basePath(pagePath(p, 'ar'))}">${escape(p.ar.title)}</a>`).join(' · ')}</nav></main></div>`;
}

export function seoPlugin() {
  return {
    name: 'nexora-search-pages',
    transformIndexHtml: { order: 'post', handler(html) { return html.replace('<div id="root"></div>', homeFallback()); } },
    generateBundle() {
      for (const page of PAGE_DEFINITIONS) for (const lang of languages) {
        this.emitFile({ type: 'asset', fileName: `${lang === 'en' ? 'en/' : ''}${page.path}/index.html`, source: renderPage(page, lang) });
      }
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || '').split('?')[0];
        for (const page of PAGE_DEFINITIONS) for (const lang of languages) {
          if (pathname === pagePath(page, lang)) {
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(renderPage(page, lang));
            return;
          }
        }
        next();
      });
    },
  };
}
