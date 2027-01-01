import { readFileSync } from 'node:fs';
import { PAGE_DEFINITIONS, PROJECT_PAGES, pagePath, HOME_CONTENT } from '../src/seoPages.js';
import { LINKS } from '../src/content.js';

const ORIGIN = 'https://nexora-techsolutions-palestine.com';
const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const languages = ['ar', 'en'];
const basePath = (path) => `${process.env.GITHUB_ACTIONS ? '/NexoraWebsite' : ''}${path}`;
const canonical = (page, lang) => `${ORIGIN}${pagePath(page, lang)}`;

function renderPage(page, lang) {
  const t = page[lang];
  const ar = lang === 'ar';
  const other = ar ? 'en' : 'ar';
  const links = [...PAGE_DEFINITIONS, ...PROJECT_PAGES].filter((p) => p !== page).map((p) => `<a class="related-link" href="${basePath(pagePath(p, lang))}"><span>${escape(p[lang].title)}</span><span aria-hidden="true">${ar ? '←' : '→'}</span></a>`).join('');
  const project = PROJECT_PAGES.includes(page);
  const preview = project ? `<img class="project-preview" src="${basePath(`/project-previews/${page.image}`)}" alt="${escape(t.title)}" width="1280" loading="lazy"><a class="cta" href="${escape(LINKS[page.project])}" target="_blank" rel="noopener">${ar ? 'زيارة موقع المشروع' : 'Visit project website'}</a>` : '';
  const structuredData = page.path === 'about' ? `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'AboutPage', url: canonical(page, lang),
    mainEntity: { '@type': 'Organization', '@id': `${ORIGIN}/#organization`, name: 'Nexora Tech Solutions', url: `${ORIGIN}/`,
      founder: { '@type': 'Person', name: 'إسراء مزارعة', alternateName: 'Israa Mazaraa', jobTitle: ar ? 'مهندسة برمجيات ومؤسسة Nexora Tech Solutions' : 'Software engineer and founder of Nexora Tech Solutions' } },
  })}</script>` : '';
  return `<!doctype html>
<html lang="${lang}" dir="${ar ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(t.title)} | Nexora Tech Solutions</title><meta name="description" content="${escape(t.description)}">
<link rel="canonical" href="${canonical(page, lang)}"><link rel="alternate" hreflang="ar" href="${canonical(page, 'ar')}"><link rel="alternate" hreflang="en" href="${canonical(page, 'en')}">
${structuredData}<style>
*{box-sizing:border-box}body{margin:0;background:#e6f0f1;color:#092127;font:1.06rem/1.85 "Segoe UI",Tahoma,Arial,sans-serif}
a{color:#0f5f6b;text-underline-offset:4px}a:focus-visible{outline:3px solid #0f5f6b;outline-offset:4px}
header,main,footer{width:min(920px,calc(100% - 32px));margin-inline:auto}
header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 0}
.brand{display:flex;align-items:center;gap:10px;font-weight:700;color:#092127;text-decoration:none;line-height:1.3}
.brand img{width:42px;height:42px;object-fit:contain;border-radius:50%}
.actions{display:flex;align-items:center;gap:10px}.lang,.close{display:grid;place-items:center;min-height:42px;border:1px solid #a8c4c8;border-radius:24px;padding:0 15px;text-decoration:none;font-weight:600;color:#092127;background:#fff}
.close{width:42px;padding:0;background:#092127;color:white;border-color:#092127}.close svg{width:20px;height:20px}
main{background:#fff;border:1px solid #d0dfe0;border-radius:24px;overflow:hidden;box-shadow:0 12px 40px #0921270d}
.lead{padding:clamp(24px,5vw,52px);background:linear-gradient(125deg,#e3f2f3,#fff 75%);border-bottom:1px solid #d0dfe0}
.eyebrow{display:inline-block;color:#0f5f6b;font-weight:700;font-size:.85rem;letter-spacing:.04em;margin-bottom:8px}
h1{font-size:clamp(1.8rem,5vw,3rem);line-height:1.35;margin:0;overflow-wrap:anywhere}p{margin:8px 0 0;color:#34555b}
.sections{padding:0 clamp(24px,5vw,52px)}section{padding:22px 0;border-bottom:1px solid #dce7e7}section:last-child{border:0}
h2{font-size:1.3rem;margin:0;color:#092127}.cta{display:inline-flex;align-items:center;justify-content:center;background:#092127;color:white;text-decoration:none;border-radius:30px;padding:10px 24px;font-weight:700;margin:8px clamp(24px,5vw,52px) 30px}
footer{padding:26px 0 40px}footer h2{margin-bottom:12px}nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:10px}
.related-link{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;background:white;border:1px solid #c6dbdd;border-radius:14px;text-decoration:none;font-weight:600;color:#0b4e58}
.related-link:hover,.lang:hover{background:#d1e9eb}.close:hover,.cta:hover{background:#0f5f6b}
.project-preview{display:block;width:calc(100% - 48px);height:auto;max-height:420px;object-fit:cover;object-position:top;margin:24px auto;border:1px solid #d0dfe0;border-radius:14px}
@media(max-width:480px){header{padding:12px 0}.brand{font-size:.88rem}.brand img{width:34px;height:34px}.actions{gap:6px}.lang{padding:0 10px}main{border-radius:18px}}
.page-shell{min-height:100svh;display:flex;flex-direction:column;justify-content:center;padding:12px 0}
.page-shell header,.page-shell main,.page-shell footer{width:min(1100px,calc(100% - 36px))}
.page-shell header{padding:8px 0 14px}.page-shell main{margin:0 auto;flex:none}
.page-shell .lead{padding:clamp(20px,3vw,36px)}
.page-shell .sections{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:0 clamp(20px,3vw,36px);gap:20px}
.page-shell section{border:0;padding:20px 0 12px}.page-shell section h2{font-size:1.15rem}
.page-shell .cta{margin:8px clamp(20px,3vw,36px) 20px}
.page-shell footer{padding:14px 0 4px}.page-shell footer h2{font-size:1rem;margin-bottom:6px}
.page-shell nav{grid-template-columns:repeat(3,minmax(0,1fr))}.page-shell .related-link{padding:9px 12px;font-size:.92rem}
.section-tabs{display:none}
@media(max-width:700px){
 .page-shell .sections{display:block;padding:0 20px}
 .page-shell .section-tabs{display:flex;gap:6px;padding-top:14px;flex-wrap:wrap}
 .section-tabs button{font:inherit;font-size:.85rem;border:1px solid #b9d2d5;border-radius:20px;padding:4px 11px;background:#fff;color:#0f5f6b;cursor:pointer}
 .section-tabs button[aria-selected="true"]{background:#092127;color:#fff;border-color:#092127}
 .page-shell section{padding:12px 0}.page-shell nav{grid-template-columns:1fr}
 .page-shell .related-link{padding:6px 12px}.page-shell footer{padding-top:10px}
 .page-shell .lead{padding:20px}.page-shell .lead p,.page-shell section p{font-size:.95rem;line-height:1.65}
 .page-shell .cta{padding:7px 18px;margin-bottom:14px}
}
</style>
</head><body><div class="page-shell"><header><a class="brand" href="${basePath('/')}"><img src="${basePath('/nexora-emblem.png')}" alt="">Nexora Tech Solutions</a>
<div class="actions"><a class="lang" href="${basePath(pagePath(page, other))}" lang="${other}">${ar ? 'English' : 'العربية'}</a>
<a class="close" href="${basePath('/')}" aria-label="${ar ? 'إغلاق والعودة للرئيسية' : 'Close and return home'}" title="${ar ? 'العودة للرئيسية' : 'Back to home'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></a></div></header>
<main><div class="lead"><span class="eyebrow">${ar ? 'NEXORA / معرفة أكثر' : 'NEXORA / Insights'}</span><h1>${escape(t.title)}</h1><p>${escape(t.description)}</p></div>${preview}
<div class="sections"><div class="section-tabs" aria-label="${ar ? 'أقسام الصفحة' : 'Page sections'}"></div>${t.sections.map(([heading, body], i) => `<section id="section-${i}"><h2>${escape(heading)}</h2><p>${escape(body)}</p></section>`).join('')}</div>
<a class="cta" href="${basePath('/#quote')}">${ar ? 'اطلب عرض سعر' : 'Request a quote'}</a></main>
<footer><h2>${ar ? 'استكشف المزيد' : 'Explore more'}</h2><nav aria-label="${ar ? 'صفحات Nexora' : 'Nexora pages'}">${links}</nav></footer></div>
<script>
const tabs=document.querySelector('.section-tabs'), panels=[...document.querySelectorAll('.sections section')], mobile=matchMedia('(max-width:700px)');
const buttons=panels.map((panel,i)=>{const b=document.createElement('button');b.type='button';b.textContent=panel.querySelector('h2').textContent;b.id='tab-'+i;b.setAttribute('aria-controls',panel.id);tabs.append(b);b.addEventListener('click',()=>select(i));return b});
let active=0;
function select(i){active=i;panels.forEach((p,n)=>{p.hidden=mobile.matches&&n!==i;if(mobile.matches){p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',buttons[n].id)}else{p.removeAttribute('role');p.removeAttribute('aria-labelledby')}});buttons.forEach((b,n)=>{b.setAttribute('role','tab');b.setAttribute('aria-selected',String(n===i));b.tabIndex=n===i?0:-1});tabs.setAttribute('role','tablist')}
buttons.forEach((b,i)=>b.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?buttons.length-1:(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;select(n);buttons[n].focus()}));
select(active);mobile.addEventListener('change',()=>select(active));
</script></body></html>`;
}

function homeFallback() {
  const t = HOME_CONTENT.ar;
  return `<div id="root"><main><h1>${escape(t.hero.title)}</h1><p>${escape(t.hero.sub)}</p><h2>عن Nexora Tech Solutions</h2><p>${escape(t.about.statement)}</p><p>${escape(t.about.note)}</p><nav>${[...PAGE_DEFINITIONS, ...PROJECT_PAGES].map((p) => `<a href="${basePath(pagePath(p, 'ar'))}">${escape(p.ar.title)}</a>`).join(' · ')}</nav></main></div>`;
}

export function seoPlugin() {
  return {
    name: 'nexora-search-pages',
    transformIndexHtml: { order: 'post', handler(html) { return html.replace('<div id="root"></div>', homeFallback()); } },
    generateBundle() {
      for (const page of PROJECT_PAGES) {
        this.emitFile({ type: 'asset', fileName: `project-previews/${page.image}`, source: readFileSync(new URL(`../src/assets/work/${page.image}`, import.meta.url)) });
      }
      for (const page of [...PAGE_DEFINITIONS, ...PROJECT_PAGES]) for (const lang of languages) {
        this.emitFile({ type: 'asset', fileName: `${lang === 'en' ? 'en/' : ''}${page.path}/index.html`, source: renderPage(page, lang) });
      }
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url || '').split('?')[0];
        const preview = PROJECT_PAGES.find((p) => pathname === `/project-previews/${p.image}`);
        if (preview) {
          res.setHeader('Content-Type', 'image/webp');
          res.end(readFileSync(new URL(`../src/assets/work/${preview.image}`, import.meta.url)));
          return;
        }
        for (const page of [...PAGE_DEFINITIONS, ...PROJECT_PAGES]) for (const lang of languages) {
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
