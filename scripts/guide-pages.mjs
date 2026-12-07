// The guides: answers to the questions clients ask before a shoot, plain HTML.
//
//     node --experimental-strip-types scripts/guide-pages.mjs   (after sector-pages.mjs)
//
// One page per guide and language, and a hub per language (/es/guias/,
// /en/guides/, /ru/gidy/). Copy in src/guides.ts, films from src/films.ts,
// header, footer and styles shared with the sector pages (public/sector.css).
// No JavaScript: the answer is in the HTML, which is what crawlers and AI
// answer engines read. The pages go into the sitemap with their language
// alternates and into llms.txt.
//
// The build stops when a guide quotes a euro figure that is not a price in
// src/offer.ts, or uses the middle dot, the em dash or curly quotes.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { GUIDES, GUIDES_UI, guideLangs, guidePath, guidesHubPath } from '../src/guides.ts'
import { SECTORS, SECTOR_UI, sectorPath } from '../src/sectors.ts'
import { OFFER } from '../src/offer.ts'
import { FILMS, FILMS_COPY } from '../src/films.ts'
import { V2 } from '../src/v2/copy.ts'

const SITE = 'https://stoari.com'
const LANGS = ['es', 'en', 'ru']
const LOCALE = { en: 'en_GB', es: 'es_ES', ru: 'ru_RU' }
const DATE_LOCALE = { en: 'en-GB', es: 'es-ES', ru: 'ru-RU' }
const CONTACT = { email: 'info@stoari.com', phone: '+34 610 826 619', tel: '+34610826619', wa: '34610826619' }
const INSTAGRAM = 'https://www.instagram.com/stoaristudio/'
const YOUTUBE = 'https://www.youtube.com/@stoaristudio'
const CSS = '/sector.css?v=20261207'
const STUDIO = { '@type': 'Organization', '@id': `${SITE}/#studio`, name: 'STOARI', url: `${SITE}/` }

const fail = (message) => {
  throw new Error(`guide-pages: ${message}`)
}
// On the page a figure never wraps away from its euro sign or its thousands (250 €, 1 500 €).
const tie = (s) => s.replace(/(\d) (?=€|\d{3}(?!\d))/g, '$1 ')
const esc = (s) => tie(String(s)).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const json = (data) => JSON.stringify(data).replace(/</g, '\\u003c')
const film = (id) => FILMS.find((f) => f.id === id) ?? fail(`film ${id} is not in src/films.ts`)
const longDate = (iso, lang) =>
  new Intl.DateTimeFormat(DATE_LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`))

// Every euro figure in a guide must be a price the main page publishes.
const numbers = (s) => [...s.replace(/(\d)[.,\s](?=\d{3}(?!\d))/g, '$1').matchAll(/\d+/g)].map((m) => Number(m[0]))
const PRICES = new Set(LANGS.flatMap((l) => [OFFER[l].prices.main, ...OFFER[l].prices.singles]).flatMap((s) => numbers(s.price.amount)))
const EURO = /€\s?\d(?:[\d.,\s]*\d)?|\d(?:[\d.,\s]*\d)?\s?€/g
for (const guide of GUIDES) {
  for (const lang of guideLangs(guide)) {
    const text = JSON.stringify(guide.copy[lang])
    for (const [figure] of text.matchAll(EURO)) {
      for (const n of numbers(figure)) if (!PRICES.has(n)) fail(`${guide.id} (${lang}) quotes «${figure}», not a price in src/offer.ts`)
    }
  }
}
// The marks of generated copy (see the humanizer notes): one search, before anything is written.
for (const [where, text] of [['src/guides.ts GUIDES', JSON.stringify(GUIDES)], ['src/guides.ts GUIDES_UI', JSON.stringify(GUIDES_UI)]]) {
  const hit = text.match(/.{0,30}[·—“”‘’].{0,30}/)
  if (hit) fail(`${where} has a middle dot, an em dash or a curly quote: «${hit[0]}»`)
}

// Links inside the copy: [words](home), [words](hub), [words](sector:<id>), [words](guide:<id>).
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g
function href(ref, lang) {
  if (ref === 'home') return `/${lang}/`
  if (ref === 'hub') return guidesHubPath(lang)
  const [kind, id] = ref.split(':')
  if (kind === 'sector') return sectorPath(SECTORS.find((s) => s.id === id) ?? fail(`unknown sector ${id}`), lang)
  if (kind === 'guide') return guidePath(GUIDES.find((g) => g.id === id) ?? fail(`unknown guide ${id}`), lang)
  return fail(`unknown link ${ref}`)
}
function rich(text, lang) {
  let out = ''
  let at = 0
  for (const m of text.matchAll(LINK)) {
    out += `${esc(text.slice(at, m.index))}<a href="${href(m[2], lang)}">${esc(m[1])}</a>`
    at = m.index + m[0].length
  }
  return out + esc(text.slice(at))
}
const plain = (text) => text.replace(LINK, '$1')

function head({ lang, title, description, url, alternates, type, image, extra = '', ld }) {
  return `<!doctype html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f8f7f3" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="canonical" href="${url}" />
    ${alternates}
    <meta name="robots" content="index,follow,max-image-preview:large,max-video-preview:-1" />
    <meta property="og:type" content="${type}" />
    <meta property="og:site_name" content="STOARI" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:locale" content="${LOCALE[lang]}" />${extra}
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="/favicon.ico?v=stoari-20261006" sizes="16x16 32x32 48x48" />
    <link rel="icon" type="image/svg+xml" sizes="any" href="/stoari-favicon.svg" />
    <link rel="apple-touch-icon" sizes="180x180" href="/stoari-apple-touch-icon.png" />
    <link rel="stylesheet" href="/fonts.css" />
    <link rel="stylesheet" href="${CSS}" />
    <script type="application/ld+json">${json(ld)}</script>
  </head>`
}

function top(lang, langs, pathFor) {
  const ui = SECTOR_UI[lang]
  const nav = SECTORS.map((s) => `<a href="${sectorPath(s, lang)}">${esc(s.copy[lang].name)}</a>`).join('')
  const switcher = langs
    .map((l) => `<a href="${pathFor(l)}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${l.toUpperCase()}</a>`)
    .join('')
  return `<a class="s-skip" href="#main">${lang === 'es' ? 'Ir al contenido' : lang === 'ru' ? 'К содержанию' : 'Skip to content'}</a>
    <header class="s-top">
      <a class="s-logo" href="/${lang}/">STOARI</a>
      <nav class="s-nav" aria-label="${esc(ui.sectors)}">${nav}</nav>
      <nav class="s-langs" aria-label="${esc(ui.lang)}">${switcher}</nav>
    </header>`
}

function bottom(lang, waText) {
  const ui = SECTOR_UI[lang]
  const wa = `https://wa.me/${CONTACT.wa}${waText ? `?text=${encodeURIComponent(waText)}` : ''}`
  return `<section class="s-cta">
          <h2>${esc(ui.contact)}</h2>
          <p>${esc(ui.write)}</p>
          <p class="s-actions"><a class="s-btn is-light" href="${wa}">WhatsApp</a> <a class="s-btn is-ghost-light" href="tel:${CONTACT.tel}">${CONTACT.phone}</a> <a class="s-btn is-ghost-light" href="mailto:${CONTACT.email}">${CONTACT.email}</a></p>
        </section>
      </div>
    </main>
    <footer class="s-foot">
      <p><a href="/${lang}/">STOARI</a>, Marbella, Costa del Sol. <a href="${INSTAGRAM}" rel="noreferrer">Instagram</a> <a href="${YOUTUBE}" rel="noreferrer">YouTube</a></p>
      <p><a href="/legal/">Legal</a> <a href="/privacy/">Privacy</a> <a href="/cookies/">Cookies</a></p>
    </footer>
  </body>
</html>
`
}

const alternatesFor = (langs, pathFor) =>
  [
    ...langs.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE}${pathFor(l)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}${pathFor(langs.includes('en') ? 'en' : langs[0])}" />`,
  ].join('\n    ')

function guidePage(guide, lang) {
  const c = guide.copy[lang]
  const ui = GUIDES_UI[lang]
  const langs = guideLangs(guide)
  const pathFor = (l) => guidePath(guide, l)
  const url = `${SITE}${pathFor(lang)}`
  const hub = `${SITE}${guidesHubPath(lang)}`
  const films = guide.films.map(film)
  const image = films.length ? `${SITE}/films/${films[0].id}.webp` : `${SITE}/og-villa-logo-20261009.jpg`
  const sectors = guide.sectors.map((id) => SECTORS.find((s) => s.id === id) ?? fail(`${guide.id}: unknown sector ${id}`))
  const others = GUIDES.filter((g) => g !== guide && g.copy[lang])
  const date = longDate(guide.updated, lang)
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#page`, url, name: c.title, description: c.description, inLanguage: lang, isPartOf: { '@id': `${SITE}/#website` }, breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#article` } },
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: c.h1,
        description: c.description,
        abstract: c.answer,
        inLanguage: lang,
        datePublished: guide.published,
        dateModified: guide.updated,
        author: STUDIO,
        publisher: { ...STUDIO, logo: { '@type': 'ImageObject', url: `${SITE}/logo/avatar-512.png` } },
        mainEntityOfPage: { '@id': `${url}#page` },
        image: [image],
        about: sectors.map((s) => ({ '@type': 'Service', name: s.copy[lang].h1, url: `${SITE}${sectorPath(s, lang)}` })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'STOARI', item: `${SITE}/${lang}/` },
          { '@type': 'ListItem', position: 2, name: ui.hub, item: hub },
          { '@type': 'ListItem', position: 3, name: c.name, item: url },
        ],
      },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: c.faq.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })) },
    ],
  }
  const sections = c.sections
    .map((s) => {
      const body = [
        ...s.p.map((p) => `<p>${rich(p, lang)}</p>`),
        ...(s.list ? [`<ul>${s.list.map((li) => `<li>${rich(li, lang)}</li>`).join('')}</ul>`] : []),
        ...(s.after ?? []).map((p) => `<p>${rich(p, lang)}</p>`),
      ]
      return `
            <section>
              <h2>${esc(s.h)}</h2>
              ${body.join('\n              ')}
            </section>`
    })
    .join('')
  const filmBlock = films.length
    ? `
            <section>
              <h2>${esc(ui.films)}</h2>
              <div class="s-films">${films
                .map(
                  (f) => `
                <figure class="s-film${f.vertical ? ' is-vertical' : ''}">
                  <video controls preload="none" playsinline poster="/films/${f.id}.webp" src="/films/${f.id}.mp4"></video>
                  <figcaption><strong>${esc(f.title)}</strong> ${esc(FILMS_COPY[lang].lines[f.id])}</figcaption>
                </figure>`,
                )
                .join('')}
              </div>
            </section>`
    : ''
  const more = [
    ...sectors.map((s) => `<li><a href="${sectorPath(s, lang)}">${esc(s.copy[lang].h1)}</a></li>`),
    ...others.map((g) => `<li><a href="${guidePath(g, lang)}">${esc(g.copy[lang].h1)}</a></li>`),
    `<li><a href="/${lang}/">${esc(V2[lang].descriptor)}</a></li>`,
  ].join('')
  return `${head({
    lang,
    title: c.title,
    description: c.description,
    url,
    alternates: alternatesFor(langs, pathFor),
    type: 'article',
    image,
    extra: `
    <meta property="article:published_time" content="${guide.published}" />
    <meta property="article:modified_time" content="${guide.updated}" />`,
    ld,
  })}
  <body>
    ${top(lang, langs, pathFor)}
    <main id="main">
      <div class="g-wrap">
        <nav class="s-crumb" aria-label="breadcrumb"><a href="/${lang}/">STOARI</a> <span aria-hidden="true">/</span> <a href="${guidesHubPath(lang)}">${esc(ui.hub)}</a> <span aria-hidden="true">/</span> <span>${esc(c.name)}</span></nav>
        <article>
          <header class="g-head">
            <p class="s-eyebrow">${esc(ui.guide)}</p>
            <h1>${esc(c.h1)}</h1>
            <p class="g-answer">${esc(c.answer)}</p>
            <p class="g-meta">${esc(ui.updated)} <time datetime="${guide.updated}">${esc(date)}</time>${date.endsWith('.') ? '' : '.'} ${esc(ui.by)}</p>
          </header>
          <section class="g-short" aria-labelledby="g-short">
            <h2 id="g-short">${esc(ui.short)}</h2>
            <ul>${c.short.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          </section>
          <div class="g-body">${sections}${filmBlock}
            <section class="g-faq">
              <h2>${esc(ui.faq)}</h2>
              ${c.faq.map((q) => `<h3>${esc(q.q)}</h3>\n              <p>${esc(q.a)}</p>`).join('\n              ')}
            </section>
          </div>
        </article>
        <section class="g-more">
          <h2>${esc(ui.more)}</h2>
          <ul class="s-others">${more}</ul>
        </section>
        ${bottom(lang, c.h1)}`
}

function hubPage(lang) {
  const ui = GUIDES_UI[lang]
  const pathFor = (l) => guidesHubPath(l)
  const url = `${SITE}${pathFor(lang)}`
  const mine = GUIDES.filter((g) => g.copy[lang])
  // Where a language has fewer guides, the English ones follow, marked as English.
  const english = lang === 'en' ? [] : GUIDES.filter((g) => !g.copy[lang] && g.copy.en)
  const item = (g, l) => {
    const c = g.copy[l]
    const other = l !== lang ? ` hreflang="${l}" lang="${l}"` : ''
    return `<li${l !== lang ? ` lang="${l}"` : ''}><h2><a href="${guidePath(g, l)}"${other}>${esc(c.h1)}</a></h2><p>${esc(c.description)}</p></li>`
  }
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#page`,
        url,
        name: ui.hubTitle,
        description: ui.hubDescription,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE}/#website` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: mine.map((g, i) => ({ '@type': 'ListItem', position: i + 1, name: g.copy[lang].h1, url: `${SITE}${guidePath(g, lang)}` })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'STOARI', item: `${SITE}/${lang}/` },
          { '@type': 'ListItem', position: 2, name: ui.hub, item: url },
        ],
      },
    ],
  }
  const firstFilm = GUIDES.flatMap((g) => g.films)[0]
  return `${head({
    lang,
    title: ui.hubTitle,
    description: ui.hubDescription,
    url,
    alternates: alternatesFor(LANGS, pathFor),
    type: 'website',
    image: `${SITE}/films/${firstFilm}.webp`,
    ld,
  })}
  <body>
    ${top(lang, LANGS, pathFor)}
    <main id="main">
      <div class="g-wrap">
        <nav class="s-crumb" aria-label="breadcrumb"><a href="/${lang}/">STOARI</a> <span aria-hidden="true">/</span> <span>${esc(ui.hub)}</span></nav>
        <header class="g-head">
          <p class="s-eyebrow">${esc(ui.hub)}</p>
          <h1>${esc(ui.hubH1)}</h1>
          <p class="g-answer">${esc(ui.hubLead)}</p>
        </header>
        <ul class="g-hub">${mine.map((g) => item(g, lang)).join('')}</ul>${
          english.length
            ? `
        <h2 class="g-also">${esc(ui.inEnglish)}</h2>
        <ul class="g-hub">${english.map((g) => item(g, 'en')).join('')}</ul>`
            : ''
        }
        <section class="g-more">
          <h2>${esc(SECTOR_UI[lang].sectors)}</h2>
          <ul class="s-others">${SECTORS.map((s) => `<li><a href="${sectorPath(s, lang)}">${esc(s.copy[lang].h1)}</a></li>`).join('')}<li><a href="/${lang}/">${esc(V2[lang].descriptor)}</a></li></ul>
        </section>
        ${bottom(lang, null)}`
}

const written = []
for (const lang of LANGS) {
  const dir = `dist${guidesHubPath(lang)}`
  await mkdir(dir, { recursive: true })
  await writeFile(`${dir}index.html`, hubPage(lang))
  written.push(guidesHubPath(lang))
}
for (const guide of GUIDES) {
  for (const lang of guideLangs(guide)) {
    const dir = `dist${guidePath(guide, lang)}`
    await mkdir(dir, { recursive: true })
    await writeFile(`${dir}index.html`, guidePage(guide, lang))
    written.push(guidePath(guide, lang))
  }
}

// The sitemap gains the hubs and the guides, each with its language alternates.
const sitemapEntry = (path, lastmod, langs, pathFor) => {
  const alt = langs.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${pathFor(l)}"/>`).join('') +
    `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${pathFor(langs.includes('en') ? 'en' : langs[0])}"/>`
  return `  <url><loc>${SITE}${path}</loc><lastmod>${lastmod}</lastmod>${alt}</url>`
}
const newest = GUIDES.map((g) => g.updated).sort().at(-1)
const entries = [
  ...LANGS.map((lang) => sitemapEntry(guidesHubPath(lang), newest, LANGS, guidesHubPath)),
  ...GUIDES.flatMap((g) => guideLangs(g).map((lang) => sitemapEntry(guidePath(g, lang), g.updated, guideLangs(g), (l) => guidePath(g, l)))),
]
const hubs = LANGS.map((lang) => `${SITE}${guidesHubPath(lang)}`)
const sitemap = (await readFile('dist/sitemap.xml', 'utf8'))
  .split('\n')
  .filter((line) => !hubs.some((h) => line.includes(`<loc>${h}`))) // running twice must not list a guide twice
  .join('\n')
await writeFile('dist/sitemap.xml', sitemap.replace('</urlset>', `${entries.join('\n')}\n</urlset>`))

// llms.txt (copied from public/ by vite) gains the guides, written from the same copy as the pages.
const llms = (await readFile('dist/llms.txt', 'utf8')).replace(/## Guides\n[\s\S]*?(?=\n## |$)/, '').trimEnd()
const guideLines = LANGS.flatMap((lang) =>
  GUIDES.filter((g) => g.copy[lang]).map((g) => `- [${g.copy[lang].h1}](${SITE}${guidePath(g, lang)}): ${plain(g.copy[lang].description)}`),
)
const hubLinks = LANGS.map((lang) => `[${GUIDES_UI[lang].hub}](${SITE}${guidesHubPath(lang)})`).join(', ')
const section = `## Guides\n- ${hubLinks}\n${guideLines.join('\n')}\n`
await writeFile('dist/llms.txt', llms.includes('\n## Contact') ? llms.replace('\n## Contact', `\n${section}\n## Contact`) + '\n' : `${llms}\n\n${section}`)

console.log(`guide pages: ${written.length} written (${LANGS.length} hubs), sitemap +${entries.length}, llms.txt +${guideLines.length}`)
