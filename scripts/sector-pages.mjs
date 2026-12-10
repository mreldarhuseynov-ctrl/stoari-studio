// The sector pages: one per luxury sector and language, plain HTML.
//
//     node --experimental-strip-types scripts/sector-pages.mjs   (after prerender-pages.mjs)
//
// Each page answers one search («vídeo de yates Marbella», «supercar video
// Marbella»…) with the words, films, prices and questions of the main site.
// Copy in src/sectors.ts; prices, steps and common questions in src/offer.ts;
// films in src/films.ts. No JavaScript: the page is complete as served, which
// is what crawlers and AI answer engines read. Styles in public/sector.css.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { SECTORS, SECTOR_UI, sectorPath } from '../src/sectors.ts'
import { OFFER } from '../src/offer.ts'
import { FILMS, FILMS_COPY } from '../src/films.ts'
import { GUIDES, GUIDES_UI, guidePath, guidesHubPath } from '../src/guides.ts'

const SITE = 'https://stoari.com'
const LANGS = ['es', 'en', 'ru']
const LOCALE = { en: 'en_GB', es: 'es_ES', ru: 'ru_RU' }
const CONTACT = { email: 'info@stoari.com', phone: '+34 610 826 619', tel: '+34610826619', wa: '34610826619' }
const INSTAGRAM = 'https://www.instagram.com/stoaristudio/'
const YOUTUBE = 'https://www.youtube.com/@stoaristudio'
const ADDED = {
  'villa-nora': '2026-12-02', 'puente-romano': '2026-12-02', roadster: '2026-12-02',
  'la-frizione': '2026-12-06', 'de-1948-a-hoy': '2026-12-06', 'la-entrega': '2026-12-06', 'marbella-reel': '2026-12-06',
  'revuelto-nieve': '2026-12-10', 'villa-desde-el-plano': '2026-12-10',
}
// Common questions from offer.ts that hold for every sector: delivery, ownership, travel, payment, weather.
const COMMON_FAQ = [0, 3, 5, 6, 7]

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const price = (p) => [p.pre, p.amount, p.per].filter(Boolean).join(' ')
const iso = (seconds) => `PT${Math.floor(seconds / 60)}M${Math.round(seconds % 60)}S`
const amount = (p) => {
  const n = [...p.amount.replace(/[.,\s](?=\d{3})/g, '').matchAll(/\d+/g)].map((m) => Number(m[0]))
  return n.length > 1 ? { minPrice: n[0], maxPrice: n[1] } : p.pre ? { minPrice: n[0] } : { price: n[0] }
}
const film = (id) => FILMS.find((f) => f.id === id)

function jsonLd(sector, lang, url) {
  const c = sector.copy[lang]
  const o = OFFER[lang]
  const fc = FILMS_COPY[lang]
  const offers = [o.prices.main, ...o.prices.singles].map((s) => ({
    '@type': 'Offer',
    name: s.t,
    priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'EUR', ...amount(s.price) },
  }))
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#page`, url, name: c.title, description: c.description, inLanguage: lang, isPartOf: { '@id': `${SITE}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` } },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'STOARI', item: `${SITE}/${lang}/` },
          { '@type': 'ListItem', position: 2, name: c.name, item: url },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: c.h1,
        serviceType: c.name,
        description: c.lead,
        url,
        provider: { '@id': `${SITE}/#studio` },
        areaServed: [{ '@type': 'City', name: 'Marbella' }, { '@type': 'Place', name: 'Costa del Sol' }],
        offers,
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: [...c.faq, ...COMMON_FAQ.map((i) => o.faq.items[i])].map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })),
      },
      ...sector.films.map(film).map((f) => ({
        '@type': 'VideoObject',
        name: f.title,
        description: fc.lines[f.id],
        thumbnailUrl: `${SITE}/films/${f.id}.webp`,
        contentUrl: `${SITE}/films/${f.id}.mp4`,
        uploadDate: ADDED[f.id] ?? '2026-10-06',
        duration: iso(f.duration),
        inLanguage: lang,
        isPartOf: { '@id': `${url}#page` },
        publisher: { '@id': `${SITE}/#studio` },
      })),
    ],
  }
}

function page(sector, lang) {
  const c = sector.copy[lang]
  const ui = SECTOR_UI[lang]
  const o = OFFER[lang]
  const fc = FILMS_COPY[lang]
  const url = `${SITE}${sectorPath(sector, lang)}`
  const hero = film(sector.films[0])
  const wa = `https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(c.h1)}`
  const alternates = [
    ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${sectorPath(sector, l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}${sectorPath(sector, 'en')}" />`,
  ].join('\n    ')
  const nav = SECTORS.map((s) => `<a href="${sectorPath(s, lang)}"${s.id === sector.id ? ' aria-current="page"' : ''}>${esc(s.copy[lang].name)}</a>`).join('')
  const langs = LANGS.map((l) => `<a href="${sectorPath(sector, l)}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${l.toUpperCase()}</a>`).join('')
  const films = sector.films.map(film).map((f) => `
        <figure class="s-film${f.vertical ? ' is-vertical' : ''}">
          <video controls preload="none" playsinline poster="/films/${f.id}.webp" src="/films/${f.id}.mp4"></video>
          <figcaption><strong>${esc(f.title)}</strong> ${esc(fc.lines[f.id])}</figcaption>
        </figure>`).join('')
  const faq = [...c.faq, ...COMMON_FAQ.map((i) => o.faq.items[i])]
    .map((q) => `<details><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join('\n        ')
  // The guides written for this sector (src/guides.ts), and the way to all of them.
  const guides = [
    ...GUIDES.filter((g) => g.sectors.includes(sector.id) && g.copy[lang]).map((g) => `<li><a href="${guidePath(g, lang)}">${esc(g.copy[lang].h1)}</a></li>`),
    `<li><a href="${guidesHubPath(lang)}">${esc(GUIDES_UI[lang].all)}</a></li>`,
  ].join('')
  const card = (s, main) => `
        <article class="s-price${main ? ' is-main' : ''}">
          <h3>${esc(s.t)}</h3>
          <p class="s-amount">${esc(price(s.price))}</p>
          ${s.d ? `<p>${esc(s.d)}</p>` : ''}
          ${s.rows ? `<ul>${s.rows.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
        </article>`
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f8f7f3" />
    <title>${esc(c.title)}</title>
    <meta name="description" content="${esc(c.description)}" />
    <link rel="canonical" href="${url}" />
    ${alternates}
    <meta name="robots" content="index,follow,max-image-preview:large,max-video-preview:-1" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="STOARI" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(c.title)}" />
    <meta property="og:description" content="${esc(c.description)}" />
    <meta property="og:image" content="${SITE}/films/${hero.id}.webp" />
    <meta property="og:locale" content="${LOCALE[lang]}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="/favicon.ico?v=stoari-20261006" sizes="16x16 32x32 48x48" />
    <link rel="icon" type="image/svg+xml" sizes="any" href="/stoari-favicon.svg" />
    <link rel="apple-touch-icon" sizes="180x180" href="/stoari-apple-touch-icon.png" />
    <link rel="stylesheet" href="/fonts.css" />
    <link rel="stylesheet" href="/sector.css?v=20261206" />
    <script type="application/ld+json">${JSON.stringify(jsonLd(sector, lang, url)).replace(/</g, '\\u003c')}</script>
  </head>
  <body>
    <a class="s-skip" href="#main">${lang === 'es' ? 'Ir al contenido' : lang === 'ru' ? 'К содержанию' : 'Skip to content'}</a>
    <header class="s-top">
      <a class="s-logo" href="/${lang}/">STOARI</a>
      <nav class="s-nav" aria-label="${esc(ui.sectors)}">${nav}</nav>
      <nav class="s-langs" aria-label="${esc(ui.lang)}">${langs}</nav>
    </header>
    <main id="main">
      <nav class="s-crumb" aria-label="breadcrumb"><a href="/${lang}/">STOARI</a> <span aria-hidden="true">/</span> <span>${esc(c.name)}</span></nav>
      <section class="s-hero">
        <div class="s-hero-text">
          <p class="s-eyebrow">${esc(c.name)}</p>
          <h1>${esc(c.h1)}</h1>
          <p class="s-lead">${esc(c.lead)}</p>
          <p class="s-actions"><a class="s-btn" href="${wa}">WhatsApp</a> <a class="s-btn is-ghost" href="mailto:${CONTACT.email}">${CONTACT.email}</a></p>
        </div>
        <div class="s-hero-media${hero.vertical && !sector.hero ? ' is-vertical' : ''}">
          <video autoplay muted loop playsinline preload="metadata" poster="${sector.hero?.poster ?? `/films/${hero.id}.webp`}" src="${sector.hero?.src ?? `/films/${hero.id}-preview.mp4`}" aria-hidden="true"></video>
        </div>
      </section>
      <section class="s-block">
        <h2>${esc(c.doesTitle)}</h2>
        <ul class="s-does">${c.does.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
      </section>
      <section class="s-block">
        <h2>${esc(c.filmsTitle)}</h2>
        <div class="s-films">${films}
        </div>
      </section>
      <section class="s-block">
        <h2>${esc(o.how.title.filter(Boolean).join(' '))}</h2>
        <ol class="s-steps">${o.how.steps.map((s) => `<li><strong>${esc(s.st)}</strong> ${esc(s.sd)}</li>`).join('')}</ol>
      </section>
      <section class="s-block">
        <h2>${esc(ui.prices)}</h2>
        <div class="s-prices">${card(o.prices.main, true)}${o.prices.singles.map((s) => card(s, false)).join('')}
        </div>
        <p class="s-note">${esc(ui.vat)}</p>
      </section>
      <section class="s-block">
        <h2>${esc(o.faq.title.filter(Boolean).join(' '))}</h2>
        ${faq}
      </section>
      <section class="s-block">
        <h2>${esc(GUIDES_UI[lang].hub)}</h2>
        <ul class="s-others">${guides}</ul>
      </section>
      <section class="s-block">
        <h2>${esc(ui.other)}</h2>
        <ul class="s-others">${SECTORS.filter((s) => s.id !== sector.id).map((s) => `<li><a href="${sectorPath(s, lang)}">${esc(s.copy[lang].h1)}</a></li>`).join('')}</ul>
      </section>
      <section class="s-cta">
        <h2>${esc(ui.contact)}</h2>
        <p>${esc(ui.write)}</p>
        <p class="s-actions"><a class="s-btn is-light" href="${wa}">WhatsApp</a> <a class="s-btn is-ghost-light" href="tel:${CONTACT.tel}">${CONTACT.phone}</a> <a class="s-btn is-ghost-light" href="mailto:${CONTACT.email}">${CONTACT.email}</a></p>
      </section>
    </main>
    <footer class="s-foot">
      <p><a href="/${lang}/">STOARI</a>, Marbella, Costa del Sol. <a href="${INSTAGRAM}" rel="noreferrer">Instagram</a> <a href="${YOUTUBE}" rel="noreferrer">YouTube</a></p>
      <p><a href="/legal/">Legal</a> <a href="/privacy/">Privacy</a> <a href="/cookies/">Cookies</a></p>
    </footer>
  </body>
</html>
`
}

const written = []
for (const sector of SECTORS) {
  for (const lang of LANGS) {
    const dir = `dist${sectorPath(sector, lang)}`
    await mkdir(dir, { recursive: true })
    await writeFile(`${dir}index.html`, page(sector, lang))
    written.push(sectorPath(sector, lang))
  }
}

// The sitemap from prerender-pages.mjs gains the sector pages, with their alternates.
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const entries = SECTORS.flatMap((sector) => LANGS.map((lang) => {
  const alt = LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${sectorPath(sector, l)}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${sectorPath(sector, 'en')}"/>`
  return `  <url><loc>${SITE}${sectorPath(sector, lang)}</loc><lastmod>2026-12-10</lastmod>${alt}</url>`
}))
await writeFile('dist/sitemap.xml', sitemap.replace('</urlset>', `${entries.join('\n')}\n</urlset>`))
console.log(`sector pages: ${written.length} written`)
