// One page per language, readable without JavaScript.
//
//     node --experimental-strip-types scripts/prerender-pages.mjs   (after vite build)
//
// The site is one React page, so a crawler that does not run JavaScript (most
// AI answer engines, and Google before it renders) used to see an empty
// <div id="root">. This writes dist/en/, dist/es/ and dist/ru/ with the head,
// structured data and the words of the page already in the HTML, rewrites the
// root page the same way, and writes the sitemap with the language alternates.
//
// Every sentence comes from the same copy files the page renders (src/v2/copy.ts,
// src/offer.ts, src/films.ts, src/seo.ts), so the static text and the page can
// never say different things. React replaces the static block when it starts;
// the stylesheet hides it from the first paint when scripting is on.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { V2 } from '../src/v2/copy.ts'
import { OFFER } from '../src/offer.ts'
import { FILMS, FILMS_COPY } from '../src/films.ts'
import { META } from '../src/seo.ts'
import { SECTORS, sectorPath } from '../src/sectors.ts'
import { GUIDES, GUIDES_UI, guidePath, guidesHubPath } from '../src/guides.ts'

const SECTOR_ORDER = ['real-estate', 'cars', 'yachts', 'brands']

const SITE = 'https://stoari.com'
const LANGS = ['en', 'es', 'ru']
const LOCALE = { en: 'en_GB', es: 'es_ES', ru: 'ru_RU' }
const INSTAGRAM = 'https://www.instagram.com/stoaristudio/'
const YOUTUBE = 'https://www.youtube.com/@stoaristudio'
const CONTACT = { email: 'info@stoari.com', phone: '+34 610 826 619', tel: '+34610826619', wa: '34610826619' }
// When each film went on the site (src/films.ts records the same dates).
const ADDED = {
  'villa-nora': '2026-12-02', 'puente-romano': '2026-12-02', roadster: '2026-12-02',
  'la-frizione': '2026-12-06', 'de-1948-a-hoy': '2026-12-06', 'la-entrega': '2026-12-06', 'marbella-reel': '2026-12-06',
  'revuelto-nieve': '2026-12-10', 'villa-desde-el-plano': '2026-12-10',
}
const LASTMOD = '2026-12-10'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const pageUrl = (lang) => (lang ? `${SITE}/${lang}/` : `${SITE}/`)
const price = (p) => [p.pre, p.amount, p.per].filter(Boolean).join(' ')
const iso = (seconds) => `PT${Math.floor(seconds / 60)}M${Math.round(seconds % 60)}S`
const amount = (p) => {
  const n = [...p.amount.replace(/[.,](?=\d{3})/g, '').matchAll(/\d+/g)].map((m) => Number(m[0]))
  return n.length > 1 ? { minPrice: n[0], maxPrice: n[1] } : p.pre ? { minPrice: n[0] } : { price: n[0] }
}

function body(lang) {
  const v = V2[lang]
  const o = OFFER[lang]
  const fc = FILMS_COPY[lang]
  const main = o.prices.main
  const out = []
  out.push(`<div class="prerender">`)
  out.push(`<p>${LANGS.map((l) => `<a href="/${l}/" hreflang="${l}">${l.toUpperCase()}</a>`).join(' ')}</p>`)
  out.push(`<h1>${esc(v.hero.title.join(' '))}</h1>`)
  out.push(`<p><strong>STOARI. ${esc(v.hero.label)}.</strong> ${esc(v.about.title)}.</p>`)
  for (const para of v.about.paras) out.push(`<p>${esc(para)}</p>`)
  out.push(`<h2>${esc(v.what.title)}</h2>`)
  v.what.sectors.forEach((s, i) => {
    const page = sectorPath(SECTORS.find((x) => x.id === SECTOR_ORDER[i]), lang)
    out.push(`<h3><a href="${page}">${esc(s.t)}</a></h3><p>${esc(s.d)}</p>`)
  })
  out.push(`<p>${esc(v.what.items.map((i) => `${i.t}: ${i.d}`).join('. '))}.</p>`)
  const guides = GUIDES.filter((g) => g.copy[lang]).map((g) => `<li><a href="${guidePath(g, lang)}">${esc(g.copy[lang].h1)}</a></li>`)
  out.push(`<h2>${esc(GUIDES_UI[lang].hub)}</h2><ul>${guides.join('')}<li><a href="${guidesHubPath(lang)}">${esc(GUIDES_UI[lang].all)}</a></li></ul>`)
  out.push(`<h2>${esc(o.prices.title.filter(Boolean).join(' '))}</h2>`)
  out.push(`<h3>${esc(main.t)}: ${esc(price(main.price))}</h3><ul>${main.rows.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>`)
  for (const s of o.prices.singles) {
    out.push(`<h3>${esc(s.t)}: ${esc(price(s.price))}</h3>`)
    if (s.d) out.push(`<p>${esc(s.d)}</p>`)
    if (s.rows) out.push(`<ul>${s.rows.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>`)
  }
  out.push(`<h2>${esc(o.faq.title.filter(Boolean).join(' '))}</h2>`)
  for (const q of o.faq.items) out.push(`<h3>${esc(q.q)}</h3><p>${esc(q.a)}</p>`)
  out.push(`<h2>${esc(fc.title.filter(Boolean).join(' '))}</h2><p>${esc(fc.lede)}</p><ul>`)
  for (const film of FILMS) out.push(`<li><a href="/films/${film.id}.mp4">${esc(film.title)}</a>: ${esc(fc.lines[film.id])}</li>`)
  out.push(`</ul>`)
  out.push(`<h2>${esc(v.contact.title.join(' '))}</h2>`)
  out.push(`<p><a href="mailto:${CONTACT.email}">${CONTACT.email}</a>, <a href="tel:${CONTACT.tel}">${CONTACT.phone}</a>, <a href="https://wa.me/${CONTACT.wa}">WhatsApp</a>, <a href="${INSTAGRAM}">Instagram</a>, <a href="${YOUTUBE}">YouTube</a>. Marbella, Costa del Sol.</p>`)
  out.push(`<p><a href="/legal/">Legal</a> <a href="/privacy/">Privacy</a> <a href="/cookies/">Cookies</a></p>`)
  out.push(`</div>`)
  return out.join('\n')
}

function graph(lang, url) {
  const m = META[lang]
  const v = V2[lang]
  const o = OFFER[lang]
  const fc = FILMS_COPY[lang]
  const offers = [o.prices.main, ...o.prices.singles].map((s) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: s.t, ...(s.d ? { description: s.d } : {}) },
    priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'EUR', ...amount(s.price) },
  }))
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE}/#studio`,
        name: 'STOARI',
        legalName: 'Robert Di Gaetano',
        slogan: v.hero.label,
        description: m.description,
        url: `${SITE}/`,
        logo: `${SITE}/logo/avatar-512.png`,
        image: `${SITE}/og-villa-logo-20261009.jpg`,
        email: CONTACT.email,
        telephone: CONTACT.tel,
        address: { '@type': 'PostalAddress', streetAddress: 'Calle Aragón 7, bajo', addressLocality: 'Benalmádena', addressRegion: 'Málaga', addressCountry: 'ES' },
        areaServed: [{ '@type': 'City', name: 'Marbella' }, { '@type': 'Place', name: 'Costa del Sol' }],
        knowsAbout: v.what.sectors.map((s) => s.t),
        sameAs: [INSTAGRAM, YOUTUBE],
        hasOfferCatalog: { '@type': 'OfferCatalog', name: o.prices.title.filter(Boolean).join(' '), itemListElement: offers },
      },
      { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'STOARI', inLanguage: LANGS, publisher: { '@id': `${SITE}/#studio` } },
      { '@type': 'WebPage', '@id': `${url}#page`, url, name: m.title, description: m.description, inLanguage: lang, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': `${SITE}/#studio` } },
      ...FILMS.map((film) => ({
        '@type': 'VideoObject',
        name: film.title,
        description: fc.lines[film.id],
        thumbnailUrl: `${SITE}/films/${film.id}.webp`,
        contentUrl: `${SITE}/films/${film.id}.mp4`,
        uploadDate: ADDED[film.id] ?? '2026-10-06',
        duration: iso(film.duration),
        inLanguage: lang,
        isPartOf: { '@id': `${url}#page` },
        publisher: { '@id': `${SITE}/#studio` },
      })),
    ],
  }
}

function page(template, lang, root) {
  const m = META[lang]
  const url = pageUrl(root ? null : lang)
  const alternates = [...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${pageUrl(l)}" />`), `<link rel="alternate" hreflang="x-default" href="${SITE}/" />`].join('\n    ')
  let html = template
  const swap = (re, to) => {
    if (!re.test(html)) throw new Error(`prerender: ${re} not found in dist/index.html`)
    html = html.replace(re, to)
  }
  swap(/<html lang="[^"]*">/, `<html lang="${lang}">`)
  swap(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`)
  swap(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(m.description)}$2`)
  swap(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />\n    ${alternates}`)
  swap(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
  swap(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(m.title)}$2`)
  swap(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(m.description)}$2`)
  swap(/<meta property="og:locale" content="[^"]*" \/>\s*<meta property="og:locale:alternate" content="[^"]*" \/>\s*<meta property="og:locale:alternate" content="[^"]*" \/>/,
    [LOCALE[lang], ...LANGS.filter((l) => l !== lang).map((l) => LOCALE[l])].map((loc, i) => `<meta property="og:locale${i ? ':alternate' : ''}" content="${loc}" />`).join('\n    '))
  swap(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(m.title)}$2`)
  swap(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(m.description)}$2`)
  swap(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(graph(lang, url)).replace(/</g, '\\u003c')}</script>`)
  swap(/<noscript>[\s\S]*?<\/noscript>\s*/, '')
  swap(/<div id="root"><\/div>/, `<div id="root">\n${body(lang)}\n</div>`)
  return html
}

const template = await readFile('dist/index.html', 'utf8')
await writeFile('dist/index.html', page(template, 'en', true))
for (const lang of LANGS) {
  await mkdir(`dist/${lang}`, { recursive: true })
  await writeFile(`dist/${lang}/index.html`, page(template, lang, false))
}
const links = LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${pageUrl(l)}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>`
const urls = [`${SITE}/`, ...LANGS.map(pageUrl)].map((u) => `  <url><loc>${u}</loc><lastmod>${LASTMOD}</lastmod>${links}</url>`)
for (const p of ['legal', 'privacy', 'cookies']) urls.push(`  <url><loc>${SITE}/${p}/</loc></url>`)
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`)
console.log(`prerender: / and ${LANGS.map((l) => `/${l}/`).join(' ')} written, sitemap with ${urls.length} URLs`)
