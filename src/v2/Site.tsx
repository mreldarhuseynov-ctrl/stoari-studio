import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react'
import { BRAND, COPY, LANGS, WORK_MEDIA, type Copy, type Lang } from '../content'
import { OFFER, type Service } from '../offer'
import { FILMS, FILMS_COPY, filmPoster, filmSrc, type Film, type Kind } from '../films'
import { EnquiryRequestError, sendEnquiry, type EnquiryFailure } from '../enquiryRequest'
import { updateMetadata } from '../seo'
import { LEGAL_COPY } from '../legalCopy'
import { useDialogFocus } from '../useDialogFocus'
import { chooseHeroVariant, type HeroVariant } from '../heroMedia'
import { V2, type V2Copy } from './copy'
import { Arrow, Close, Mark, Play, Plus } from './icons'
import { initMotion, type Motion } from './motion'
import { SECTORS, sectorPath, type SectorId } from '../sectors'
import { guidesHubPath } from '../guides'

/**
 * The second layout: one long editorial page in the order a buyer reads it —
 * the films first, then the work, who we are, what we do, what it costs, the
 * questions, every film, and a way to write. Words come from copy.ts (new
 * blocks) and from content.ts, offer.ts and films.ts (everything that already
 * existed), so prices and services can never differ between layouts.
 */

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

// Same viewing-shape rule as the first layout: phones held upright get the
// vertical cut, narrow panels and touch tablets the 720p one.
const heroKind = () =>
  chooseHeroVariant(
    matchMedia('(max-width: 820px)').matches,
    matchMedia('(orientation: portrait)').matches,
    matchMedia('(pointer: coarse)').matches,
  )
/**
 * The hero is a generated shot (no AI mark anywhere on the site, Eldar's rule
 * since 3 Dec 2026): La Concha with the
 * STOARI wordmark behind the ridge, a jet and two yachts crossing. The clip
 * plays once from the moment the curtain lifts, then the calm-sea loop of the
 * same view takes over. The clip's last frame is the loop's last frame, so the
 * hand-over has no jump. The vertical cut has its own crop and a larger word.
 */
const heroClip = (variant: HeroVariant) => asset(`v2/hero-concha${variant}.mp4`)
const heroLoop = (variant: HeroVariant) => asset(`v2/hero-concha-loop${variant}.mp4`)
const heroPoster = (variant: HeroVariant) => asset(`v2/hero-concha-poster${variant}.jpg`)
// Showreel v14 (7 Dec 2026, built in RDP-Editing-Studio-v2/projects/stoari/showreel-sito): the version query makes browsers
// that cached Eldar's first cut fetch the new files.
const REEL_V = '?v=20261207'
const REEL = { src: asset(`v2/hero-montage.mp4${REEL_V}`), poster: asset(`v2/hero-montage-poster.webp${REEL_V}`) }

type WorkMedia = (typeof WORK_MEDIA)[number]
/**
 * The projects this layout shows, in order. 01 (a visualisation) and 06 (an
 * agent film) stay in content.ts for the first layout only.
 */
const SHOWN_WORK = ['07', '04', '08', '05', '03']
const WORK = SHOWN_WORK.map((n) => {
  const index = WORK_MEDIA.findIndex((m) => m.n === n)
  return { m: WORK_MEDIA[index], index }
})
/**
 * Card media in the card's own shape: 3:2 on wide screens (2160 x 1440, sharp
 * on a retina laptop) and 4:5 on phones (1200 x 1500), where the CSS
 * switches. Built by scripts/sharpen-cards.py.
 */
const PHONE = '(max-width: 767px)'
const cardMedia = (m: WorkMedia, phone: boolean) => {
  const base = asset(`v2/card-${m.n}-${phone ? 'tall' : 'wide'}`)
  // The server lets browsers keep these a week: a new cut needs a new address.
  return { img: `${base}.webp?v=20261217c`, clip: `${base}.mp4?v=20261217c` }
}
const workFrames = (m: WorkMedia, caps: string[]) => m.frames.map((src, i) => ({ src, cap: caps[i] }))

const serviceShot = (n: string, lang: Lang) =>
  ({
    '01': { src: asset('v2/svc-social.webp') },
    '02': { src: asset('works/03-alfa-interiors.webp') },
    '03': { src: asset('works/04-marina.webp') },
    '04': { src: asset('works/01-madronal.webp'), ai: true },
    '05': { src: asset(`services/crm-workflow-${lang}.svg`), diagram: true },
  })[n] ?? { src: asset('works/02-alfa.webp') }

/** The sectors in the order copy.ts lists them under «What we film». */
const SECTOR_ORDER: SectorId[] = ['real-estate', 'cars', 'yachts', 'brands']

/** The first six films a visitor sees: real footage, every kind of shoot. */
const FEATURED = ['la-frizione', 'villa-nora', 'de-1948-a-hoy', 'fpv-villa', 'marbella-reel', 'la-entrega']
const ORDERED = [...FILMS].sort((a, b) => rank(a) - rank(b))
function rank(film: Film) {
  const featured = FEATURED.indexOf(film.id)
  return featured === -1 ? 100 + FILMS.indexOf(film) : featured
}
const KINDS = (['villas', 'cars', 'luxury', 'fpv', 'agents', 'build', 'ai'] as Kind[]).filter((k) =>
  FILMS.some((film) => film.kind === k),
)

/** Artur's picture is cut from his character sheet (made by AI from his photos), so it carries the AI mark. */
const TEAM = [
  { name: 'Eldar', img: 'team/eldar.webp', ai: false },
  { name: 'Robert', img: 'team/robert.webp', ai: false },
  { name: 'Artur', img: 'team/artur.webp' },
]
const INSTAGRAM = 'https://www.instagram.com/stoaristudio/'
const waLink = (text: string) => `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(text)}`
/** The shared copy shouts some labels (`BOOK A MEETING`); this layout speaks in sentence case. */
const tidy = (text: string) =>
  (text === text.toUpperCase() ? text.charAt(0) + text.slice(1).toLowerCase() : text).replace(/whatsapp/i, 'WhatsApp')

function initialLang(): Lang {
  // A language page (/es/, /en/, /ru/) wins over everything else.
  const fromPath = location.pathname.match(/^\/(en|es|ru)(?:\/|$)/)?.[1]
  if (fromPath) return fromPath as Lang
  try {
    const saved = localStorage.getItem('stoari.lang')
    if (saved && (LANGS as readonly string[]).includes(saved)) return saved as Lang
  } catch {
    /* private mode */
  }
  const l = navigator.language?.toLowerCase() ?? ''
  if (l.startsWith('ru')) return 'ru'
  if (l.startsWith('es')) return 'es'
  return 'en'
}

/** Button text that rolls up to a copy of itself on hover. */
function Roll({ t }: { t: string }) {
  return (
    <span className="roll">
      <span>
        {t}
        <span aria-hidden="true">{t}</span>
      </span>
    </span>
  )
}

function Odo({ n }: { n: number }) {
  return (
    <span className="odo">
      <span className="sr">{n}</span>
      {String(n)
        .split('')
        .map(Number)
        .map((d, i) => (
          <span className="odo-col" aria-hidden="true" key={i}>
            <span data-d={d} style={{ transform: `translateY(${-(10 + d) * 5}%)` }}>
              {Array.from({ length: 20 }, (_, k) => (
                <span key={k}>{k % 10}</span>
              ))}
            </span>
          </span>
        ))}
    </span>
  )
}

type PlayerState = { kind: 'films'; ids: string[]; index: number } | { kind: 'reel' }

export default function Site() {
  const [lang, setLang] = useState<Lang>(initialLang)
  const [menu, setMenu] = useState(false)
  const [project, setProject] = useState<number | null>(null)
  const [player, setPlayer] = useState<PlayerState | null>(null)
  const [service, setService] = useState('')
  const [heroVariant, setHeroVariant] = useState(heroKind)
  const [phone, setPhone] = useState(() => matchMedia(PHONE).matches)
  const [heroPaused, setHeroPaused] = useState(false)
  const [heroShown, setHeroShown] = useState(false)
  const [heroLooping, setHeroLooping] = useState(false)
  const [heroLoopLive, setHeroLoopLive] = useState(false)
  const [filmKind, setFilmKind] = useState<Kind | 'all'>('all')
  const [allFilms, setAllFilms] = useState(false)
  const [faqOpen, setFaqOpen] = useState<number | null>(0)
  const root = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const heroVideo = useRef<HTMLVideoElement>(null)
  const heroLoopVideo = useRef<HTMLVideoElement>(null)
  const heroMedia = useRef<HTMLDivElement>(null)
  const motion = useRef<Motion | null>(null)

  const v = V2[lang]
  const c = COPY[lang]
  const o = OFFER[lang]
  const fc = FILMS_COPY[lang]
  const legal = LEGAL_COPY[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('stoari.lang', lang)
    } catch {
      /* private mode */
    }
    updateMetadata(lang)
    // On a language page, switching language moves to that language's page.
    if (/^\/(en|es|ru)\/?$/.test(location.pathname) && location.pathname !== `/${lang}/`) {
      history.replaceState(null, '', `/${lang}/${location.hash}`)
    }
    const id = requestAnimationFrame(() => motion.current?.refresh())
    return () => cancelAnimationFrame(id)
  }, [lang])

  useLayoutEffect(() => {
    if (!root.current) return
    const m = initMotion(root.current, () => setHeroShown(true))
    motion.current = m
    return () => {
      m.destroy()
      motion.current = null
    }
  }, [])

  // Accordions and the film grid change the page height: re-measure the scroll.
  useEffect(() => {
    const el = root.current
    if (!el) return
    let timer = 0
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => motion.current?.refresh(), 160)
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    const queries = ['(max-width: 820px)', '(orientation: portrait)', '(pointer: coarse)'].map((q) => matchMedia(q))
    const update = () => setHeroVariant(heroKind())
    queries.forEach((q) => q.addEventListener('change', update))
    return () => queries.forEach((q) => q.removeEventListener('change', update))
  }, [])

  // The work cards swap to their 4:5 cut where the CSS does.
  useEffect(() => {
    const query = matchMedia(PHONE)
    const update = () => setPhone(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // The giant title is set to fill the column exactly, in every language.
  useLayoutEffect(() => {
    const h1 = title.current
    if (!h1) return
    const fit = () => {
      h1.style.fontSize = '100px'
      const widest = Math.max(...[...h1.querySelectorAll<HTMLElement>('.line > span')].map((s) => s.offsetWidth))
      if (!widest || !h1.clientWidth) return
      h1.style.fontSize = `${Math.min((100 * h1.clientWidth) / widest, window.innerHeight * 0.24)}px`
    }
    fit()
    document.fonts?.ready.then(fit)
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [lang])

  // Films play only while on screen; reduced motion shows the poster.
  useEffect(() => {
    const el = root.current
    if (!el) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          const film = target as HTMLVideoElement
          // Posters of the films further down arrive with them, not with the first screen.
          if (isIntersecting && film.dataset.poster && !film.getAttribute('poster')) film.poster = film.dataset.poster
          if (isIntersecting && !still && film.dataset.paused !== 'true') film.play().catch(() => undefined)
          else film.pause()
        }),
      { rootMargin: '160px 0px' },
    )
    el.querySelectorAll('video[data-autoplay]').forEach((film) => observer.observe(film))
    return () => observer.disconnect()
    // phone: the card films are different elements once the layout switches shape.
  }, [heroVariant, phone])

  // The hero clip starts when the curtain lifts and plays once, then the loop
  // takes over. Whichever is on plays only on screen and not when paused;
  // reduced motion keeps the poster.
  useEffect(() => {
    const media = heroMedia.current
    const film = heroLooping ? heroLoopVideo.current : heroVideo.current
    if (!media || !film) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && heroShown && !heroPaused && !still) film.play().catch(() => undefined)
      else film.pause()
    })
    observer.observe(media)
    return () => observer.disconnect()
  }, [heroVariant, heroShown, heroLooping, heroPaused])

  const dialogOpen = menu || project !== null || player !== null
  useEffect(() => {
    if (!dialogOpen) return
    motion.current?.pause()
    // Nothing keeps playing behind an open film or project.
    const playing = [...document.querySelectorAll<HTMLVideoElement>('main video')].filter((film) => !film.paused)
    playing.forEach((film) => film.pause())
    const html = document.documentElement
    const previous = html.style.overflow
    html.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenu(false)
      setProject(null)
      setPlayer(null)
    }
    // Capture: the film's own controls keep Escape to themselves otherwise.
    document.addEventListener('keydown', onKey, true)
    return () => {
      html.style.overflow = previous
      motion.current?.resume()
      playing.forEach((film) => film.play().catch(() => undefined))
      document.removeEventListener('keydown', onKey, true)
    }
  }, [dialogOpen])

  useDialogFocus(menu, '.menu')
  useDialogFocus(project !== null, '.dialog')
  useDialogFocus(player !== null, '.player')

  const go = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    const hash = e.currentTarget.getAttribute('href')
    if (!hash?.startsWith('#')) return
    e.preventDefault()
    setMenu(false)
    setProject(null)
    window.setTimeout(() => motion.current?.scrollTo(hash === '#top' ? 0 : hash), 40)
  }

  const request = (name: string) => {
    setService(name)
    motion.current?.scrollTo('#contact')
  }

  const toggleHero = () => setHeroPaused((paused) => !paused)

  const links = [
    { href: '#work', label: v.nav.work },
    { href: '#films', label: v.nav.films },
    { href: '#services', label: v.nav.services },
    { href: '#prices', label: v.nav.prices },
    { href: '#contact', label: v.nav.contact },
  ]

  const visibleFilms =
    filmKind === 'all' ? (allFilms ? ORDERED : ORDERED.slice(0, 6)) : FILMS.filter((film) => film.kind === filmKind)

  return (
    <div className="v2" ref={root}>
      <a className="skip" href="#main">
        {legal.skip}
      </a>

      <div className="preloader" aria-hidden="true">
        <div className="pre-top">
          <Mark className="pre-mark" />
          <span className="mono">{v.descriptor}</span>
        </div>
        <div>
          <div className="pre-count">
            <span className="pre-num">0</span>
            <span>%</span>
          </div>
          <div className="pre-bar">
            <i />
          </div>
        </div>
      </div>

      <header className="nav">
        <a className="nav-logo" href="#top" onClick={go} aria-label="STOARI">
          <Mark className="nav-mark" />
          <img className="nav-word" src={asset('logo/word-280.png')} alt="" width={1540} height={280} />
        </a>
        <nav className="nav-links" aria-label="STOARI">
          {links.slice(0, 4).map((l) => (
            <a key={l.href} href={l.href} onClick={go}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <div className="lang" role="group" aria-label="Language">
            {LANGS.map((l) => (
              <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l}
              </button>
            ))}
          </div>
          <a className="btn btn--sm nav-cta" href="#contact" onClick={go}>
            <Roll t={v.nav.contact} />
            <span className="dot">
              <Arrow />
            </span>
          </a>
          <button
            type="button"
            className="nav-burger"
            aria-expanded={menu}
            aria-controls="menu"
            onClick={() => setMenu(true)}
          >
            {v.nav.menu}
            <span className="burger" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <div
        className="menu"
        id="menu"
        data-open={menu}
        role="dialog"
        aria-modal="true"
        aria-label={v.nav.menu}
        aria-hidden={!menu}
        inert={!menu}
        onClick={(e) => e.target === e.currentTarget && setMenu(false)}
      >
        <div className="menu-panel" data-lenis-prevent>
          <div className="menu-top">
            <Mark className="nav-mark" />
            <button type="button" className="close" onClick={() => setMenu(false)}>
              <Close />
              {v.nav.close}
            </button>
          </div>
          <nav className="menu-links" aria-label={v.nav.menu}>
            {links.map((l, i) => (
              <a key={l.href} href={l.href} onClick={go}>
                <span className="mono">0{i + 1}</span>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="menu-card">
            <img src={asset('works/04-marina.webp')} alt="" loading="lazy" />
            <div>
              <span className="mono">{v.contact.direct}</span>
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
              <a href={waLink(c.contact.waText)} target="_blank" rel="noreferrer">
                WhatsApp {BRAND.whatsappLabel}
              </a>
            </div>
          </div>
        </div>
      </div>

      <main id="main">
        {/* ---------- hero ---------- */}
        <section className="hero" id="top">
          <h1 className="hero-title" ref={title}>
            <span className="sr">{v.hero.title.join(' ')}</span>
            {v.hero.title.map((t, i) => (
              <span className="line" aria-hidden="true" key={i}>
                <span>{t}</span>
              </span>
            ))}
          </h1>
          <div className="hero-row">
            <p className="label hero-label">{v.hero.label}</p>
            <p className="hero-lead">
              {v.hero.lead}{' '}
              <span className="words" aria-hidden="true">
                <span>
                  {[...v.hero.words, v.hero.words[0]].map((w, i) => (
                    <span key={i}>{w}</span>
                  ))}
                </span>
              </span>
              <span className="sr">{v.hero.words.join(' ')}</span>
            </p>
            <ul className="hero-services">
              {v.hero.services.map((s, i) => (
                <li key={i}>
                  <span className="mono">0{i + 1}</span>
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-media" ref={heroMedia}>
            <div className="hero-films">
              <video
                key={`loop${heroVariant}`}
                ref={heroLoopVideo}
                muted
                loop
                playsInline
                // Waits for the curtain: the clip in front is what the first screen needs.
                preload={heroShown ? 'auto' : 'none'}
                aria-hidden="true"
                onPlaying={() => setHeroLoopLive(true)}
              >
                <source src={heroLoop(heroVariant)} type="video/mp4" />
              </video>
              <video
                key={`clip${heroVariant}`}
                ref={heroVideo}
                className="hero-clip"
                data-done={heroLoopLive || undefined}
                muted
                playsInline
                // Metadata only until the curtain lifts: the poster has the line to itself meanwhile.
                preload={heroShown ? 'auto' : 'metadata'}
                poster={heroPoster(heroVariant)}
                aria-hidden="true"
                onEnded={() => setHeroLooping(true)}
              >
                <source src={heroClip(heroVariant)} type="video/mp4" />
              </video>
            </div>
            <div className="hero-media-foot">
              <span className="scroll-cue mono">
                <i />
                {v.hero.scroll}
              </span>
              <div className="hero-media-tools">
                <button type="button" className="chip" onClick={toggleHero}>
                  {heroPaused ? legal.play : legal.pause}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- what we film ---------- */}
        <section className="what" aria-labelledby="what-title">
          <div className="what-head">
            <div>
              <p className="label">{v.what.label}</p>
              <h2 className="h-md" id="what-title">
                {v.what.title}
              </h2>
            </div>
            <span className="mono muted">{String(v.what.items.length).padStart(2, '0')}</span>
          </div>
          {/* Two lines of big words, each with a frame of our own footage. They slide with the scroll, never by themselves. */}
          <div className="what-rows">
            {[v.what.items.slice(0, 5), v.what.items.slice(5)].map((row, r) => (
              <ul className="what-row" key={r}>
                {row.map((item) => (
                  <li key={item.icon}>
                    <span className="what-word">{item.t}</span>
                    <span className="sr">{item.d}</span>
                    <span className="what-pill">
                      <img src={asset(`v2/what-${item.icon}.webp`)} alt="" decoding="async" width="480" height="254" />
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <ul className="what-sectors">
            {v.what.sectors.map((sector, i) => (
              <li key={sector.t}>
                <h3>
                  <a href={sectorPath(SECTORS.find((s) => s.id === SECTOR_ORDER[i])!, lang)}>{sector.t}</a>
                </h3>
                <p>{sector.d}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- work ---------- */}
        <section className="section work" id="work">
          <div className="section-head">
            <h2 className="h-xxl work-title" data-lines>
              {v.work.title.map((t, i) => (
                <span className="line" key={i}>
                  <span>{t}</span>
                </span>
              ))}
            </h2>
            <div className="work-side" data-reveal>
              <p className="label">{v.work.label}</p>
              <p className="text-lg">{v.work.text}</p>
              <span className="mono work-year">
                {v.work.year} — {String(WORK.length).padStart(2, '0')}
              </span>
            </div>
          </div>
          <ul className="work-list">
            {WORK.map(({ m, index }, i) => {
              const item = c.works.items[index]
              const media = cardMedia(m, phone)
              return (
                <li className="work-item" key={m.n}>
                  <button
                    type="button"
                    className="work-card"
                    onClick={() => setProject(index)}
                    aria-label={`${item.t}, ${item.k} — ${v.work.hover}`}
                  >
                    <span className="work-media">
                      <img src={media.img} alt={item.alt} loading="lazy" width={phone ? 1200 : 2160} height={phone ? 1500 : 1440} />
                      <video
                        key={media.clip}
                        data-autoplay
                        muted
                        loop
                        playsInline
                        preload="none"
                        src={media.clip}
                        aria-hidden="true"
                      />
                      <span className="work-tags">
                        <span className="chip">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="chip">{item.s}</span>
                      </span>
                    </span>
                    <span className="work-meta">
                      <span className="work-name">{item.t}</span>
                      <span className="mono work-kind">{item.k}</span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="work-foot">
            <a className="btn" href="#films" onClick={go}>
              <Roll t={v.work.all} />
              <span className="dot">
                <Arrow />
              </span>
            </a>
          </div>
        </section>

        {/* ---------- why ---------- */}
        <section className="section why" id="why">
          <div className="section-head">
            <div>
              <p className="label">{v.why.label}</p>
              <h2 className="h-lg" data-reveal>
                {v.why.title}
              </h2>
            </div>
          </div>
          <div className="why-grid">
            <div className="card why-team" data-reveal>
              <div className="orbit" aria-hidden="true">
                <div className="orbit-ring">
                  {TEAM.map((member, i) => (
                    <span className="orbit-av" key={member.name} style={{ '--a': `${i * 120}deg` } as CSSProperties}>
                      <span>
                        <img src={asset(member.img)} alt="" />
                      </span>
                    </span>
                  ))}
                </div>
                <div className="orbit-core">
                  <Mark />
                </div>
              </div>
              <div>
                <p className="card-cap">{v.why.team}</p>
                <div className="orbit-names">
                  {TEAM.map((member) => (
                    <span key={member.name}>{member.name}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="card why-chat" data-reveal>
              <p className="label">{v.why.chatLabel}</p>
              <div className="chat">
                <p className="bubble them">{v.why.them[0]}</p>
                <p className="bubble us">
                  <small>STOARI</small>
                  {v.why.us[0]}
                </p>
                <p className="bubble them">{v.why.them[1]}</p>
                <p className="bubble us">
                  <small>STOARI</small>
                  {v.why.us[1]}
                </p>
              </div>
            </div>
            <div className="card why-cta" data-reveal>
              <Mark className="why-mark" />
              <p className="h-md">{v.why.cta}</p>
              <a className="btn btn--light" href="#contact" onClick={go}>
                <Roll t={v.why.ctaButton} />
                <span className="dot">
                  <Arrow />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ---------- about ---------- */}
        <section className="section about" id="about">
          <div className="about-top">
            <p className="label">{v.about.label}</p>
            <h2 className="h-lg" data-reveal>
              {v.about.title}
            </h2>
          </div>
          {/* No film here: it was a cut of the showreel, which plays in full further down (Robert, 6 Dec 2026). */}
          <div className="about-body">
            <figure data-reveal>
              <blockquote className="quote">{v.about.quote}</blockquote>
              <figcaption className="quote-by">
                <span className="quote-mark" aria-hidden="true">
                  <Mark />
                </span>
                <span>
                  <strong>{v.about.author}</strong>
                  <span>{v.about.role}</span>
                </span>
              </figcaption>
            </figure>
            <div className="about-paras" data-reveal>
              {v.about.paras.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <a className="btn" href="#contact" onClick={go}>
                <Roll t={v.about.button} />
                <span className="dot">
                  <Arrow />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* ---------- services ---------- */}
        <section className="services" id="services">
          <div className="services-card">
            <div className="services-head">
              <div>
                <h2 className="h-xxl" data-lines>
                  <span className="line">
                    <span>{v.services.title}</span>
                  </span>
                </h2>
              </div>
              <a className="btn btn--light" href="#contact" onClick={go}>
                <Roll t={v.services.button} />
                <span className="dot">
                  <Arrow />
                </span>
              </a>
            </div>
            <ol className="svc-list">
              {c.services.rows.map((row) => {
                const shot = serviceShot(row.n, lang)
                return (
                  <li className="svc" key={row.n} data-reveal>
                    <span className="mono svc-n">{row.n}</span>
                    <h3 className="svc-t">{row.t}</h3>
                    <div className="svc-body">
                      <p className="svc-d">{row.d}</p>
                      <ul className="svc-tags">
                        {(v.services.tags[row.n] ?? []).map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                    <span className={shot.diagram ? 'svc-img svc-img--diagram' : 'svc-img'}>
                      <img src={shot.src} alt="" loading="lazy" />
                    </span>
                  </li>
                )
              })}
            </ol>
            <p className="services-keep mono">
              <span>{v.services.keep}</span>
              <span aria-hidden="true">↓</span>
            </p>
          </div>
        </section>

        {/* ---------- showreel ---------- */}
        <section className="reel" aria-label={v.reel.right}>
          <div className="reel-sticky">
            <div className="reel-row">
              <span className="reel-word" aria-hidden="true">
                {v.reel.left}
              </span>
              <div className="reel-media">
                <video
                  data-autoplay
                  muted
                  loop
                  playsInline
                  preload="none"
                  data-poster={REEL.poster}
                  src={asset(`v2/hero-montage-landscape.mp4${REEL_V}`)}
                  aria-hidden="true"
                />
                <button type="button" className="reel-cta" onClick={() => setPlayer({ kind: 'reel' })}>
                  <span className="reel-play">
                    <Play />
                  </span>
                  <span className="reel-cta-text">{v.reel.play}</span>
                </button>
              </div>
              <span className="reel-word" aria-hidden="true">
                {v.reel.right}
              </span>
            </div>
          </div>
        </section>

        {/* ---------- prices ---------- */}
        <section className="section prices" id="prices">
          <div className="section-head">
            <div>
              <p className="label">{v.prices.label}</p>
              <h2 className="h-xl" data-lines>
                <span className="line">
                  <span>{o.prices.title[0]}</span>
                </span>
              </h2>
            </div>
            <p className="text-lg muted" data-reveal>
              {o.prices.lede}
            </p>
          </div>
          <div className="price-grid">
            <PriceCard s={o.prices.main} main included={o.prices.included} actions={o.prices.actions} onRequest={request} />
            {o.prices.singles.map((s) => (
              <PriceCard key={s.t} s={s} included={o.prices.included} actions={o.prices.actions} onRequest={request} />
            ))}
            <article className="price-card price-crm" id="crm" data-reveal>
              <span className="chip pc-tag">{o.prices.crm.eyebrow}</span>
              <h3 className="pc-t">{o.prices.crm.t}</h3>
              <p className="muted">{o.prices.crm.lede}</p>
              <ul className="crm-rows">
                {o.prices.crm.rows.map((row) => (
                  <li key={row}>{row}</li>
                ))}
              </ul>
              <p className="crm-price">{o.prices.crm.price}</p>
              <div className="pc-actions">
                <a className="btn" href={waLink(o.prices.crm.wa)} target="_blank" rel="noreferrer">
                  <Roll t={tidy(o.prices.crm.book)} />
                  <span className="dot">
                    <Arrow />
                  </span>
                </a>
              </div>
            </article>
          </div>
          <p className="vat mono">{o.vat}</p>
          <div className="numbers">
            {v.prices.numbers.map((x, i) => (
              <div className="num" key={i} data-reveal>
                <Odo n={i === 0 ? FILMS.length : x.n} />
                <p>{x.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- faq ---------- */}
        <section className="section faq" id="faq">
          <div className="faq-side">
            <p className="label">{v.faq.label}</p>
            <h2 className="h-xl" data-lines>
              {v.faq.title.map((t, i) => (
                <span className="line" key={i}>
                  <span>{t}</span>
                </span>
              ))}
            </h2>
            <p className="muted">{v.faq.sub}</p>
            <div className="faq-img">
              <img src={asset('works/02-alfa-b.webp')} alt="" loading="lazy" />
            </div>
          </div>
          <div className="faq-list">
            {o.faq.items.map((item, i) => (
              <div className="faq-item" key={i} data-open={faqOpen === i}>
                <h3>
                  <button
                    type="button"
                    className="faq-q"
                    id={`faq-q-${i}`}
                    aria-expanded={faqOpen === i}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  >
                    {item.q}
                    <span className="faq-icon" aria-hidden="true">
                      <Plus />
                    </span>
                  </button>
                </h3>
                <div className="faq-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- films ---------- */}
        <section className="section films" id="films">
          <div className="section-head">
            <div>
              <p className="label">{v.films.label}</p>
              <h2 className="h-xl" data-lines>
                <span className="line">
                  <span>{fc.title[0]}</span>
                </span>
              </h2>
            </div>
            <p className="text-lg muted" data-reveal>
              {fc.lede}
            </p>
          </div>
          <div className="film-tabs" role="group" aria-label={fc.title[0]}>
            {(['all', ...KINDS] as (Kind | 'all')[]).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={filmKind === k}
                onClick={() => {
                  setFilmKind(k)
                  setAllFilms(false)
                }}
              >
                {k === 'all' ? fc.all : fc.kinds[k]}
                <span>{k === 'all' ? FILMS.length : FILMS.filter((film) => film.kind === k).length}</span>
              </button>
            ))}
          </div>
          <ul className="films-grid">
            {visibleFilms.map((film, i) => (
              <li key={film.id}>
                <button
                  type="button"
                  className="film-card"
                  onClick={() => setPlayer({ kind: 'films', ids: visibleFilms.map((f) => f.id), index: i })}
                  aria-label={`${film.title} — ${fc.lines[film.id]}`}
                >
                  <span className="film-media">
                    <img src={filmPoster(film.id)} alt={`${film.title}, ${fc.lines[film.id]}`} loading="lazy" width={film.vertical ? 720 : 1280} height={film.vertical ? 1280 : 720} />
                    <span className="work-tags">
                      <span className="chip">{film.ratio ?? (film.vertical ? '9:16' : '16:9')}</span>
                    </span>
                    <span className="film-play" aria-hidden="true">
                      <Play />
                    </span>
                  </span>
                  <span className="film-meta">
                    <span className="mono film-kind">{fc.kinds[film.kind]}</span>
                    <span className="film-title">{film.title}</span>
                    <span className="film-line">{fc.lines[film.id]}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {filmKind === 'all' && (
            <div className="films-more">
              <button type="button" className="btn btn--ghost" onClick={() => setAllFilms(!allFilms)}>
                <Roll t={allFilms ? v.films.less : v.films.more.replace('{n}', String(FILMS.length))} />
              </button>
            </div>
          )}
        </section>

        {/* ---------- contact ---------- */}
        <section className="section contact" id="contact">
          <p className="label">{v.contact.label}</p>
          <h2 className="h-xxl contact-title" data-lines style={{ marginTop: '1.25rem' }}>
            {v.contact.title.map((t, i) => (
              <span className="line" key={i}>
                <span>{t}</span>
              </span>
            ))}
          </h2>
          <div className="contact-grid">
            <div className="contact-side" data-reveal>
              <p className="text-lg">{c.form.lede}</p>
              <p className="mono muted">{v.contact.direct}</p>
              <ul className="direct-list">
                <li>
                  <a href={waLink(c.contact.waText)} target="_blank" rel="noreferrer">
                    <span className="mono">{v.contact.whatsapp}</span>
                    <strong>{BRAND.whatsappLabel}</strong>
                    <Arrow />
                  </a>
                </li>
                <li>
                  <a href={BRAND.phoneHref}>
                    <span className="mono">{v.contact.call}</span>
                    <strong>{BRAND.phone}</strong>
                    <Arrow />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${BRAND.email}`}>
                    <span className="mono">{v.contact.email}</span>
                    <strong>{BRAND.email}</strong>
                    <Arrow />
                  </a>
                </li>
              </ul>
              <div className="people">
                <img src={asset('team/eldar.webp')} alt="Eldar" width={256} height={256} loading="lazy" />
                <img src={asset('team/robert.webp')} alt="Robert" width={256} height={256} loading="lazy" />
                <span>Eldar &amp; Robert</span>
              </div>
            </div>
            <Enquiry c={c} service={service} clearService={() => setService('')} />
          </div>
        </section>
      </main>

      {/* ---------- footer ---------- */}
      <footer className="footer">
        <div className="footer-card">
          <div className="footer-top">
            <div className="footer-intro">
              <Mark className="footer-mark" />
              <p className="h-md">{v.descriptor}</p>
            </div>
            <div className="footer-col">
              <p className="mono">{v.footer.pages}</p>
              <ul>
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} onClick={go}>
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={guidesHubPath(lang)}>{v.footer.guides}</a>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <p className="mono">{v.footer.follow}</p>
              <ul>
                <li>
                  <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                    Instagram ↗
                  </a>
                </li>
                <li>
                  <a href={waLink(c.contact.waText)} target="_blank" rel="noreferrer">
                    WhatsApp ↗
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <p className="mono">{v.footer.write}</p>
              <ul>
                <li>
                  <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
                </li>
                <li>
                  <a href={BRAND.phoneHref}>{BRAND.phone}</a>
                </li>
              </ul>
            </div>
          </div>
          <img className="footer-word" src={asset('logo/word-280.png')} alt="STOARI" width={1540} height={280} loading="lazy" />
          <div className="footer-bottom mono">
            <span>© {new Date().getFullYear()} Robert Di Gaetano</span>
            <span className="footer-legal">
              <a href="/legal/">{legal.legal}</a>
              <a href={BRAND.privacyUrl}>{legal.privacy}</a>
              <a href="/cookies/">{legal.cookies}</a>
            </span>
            <a href="#top" onClick={go}>
              {v.footer.top} ↑
            </a>
          </div>
        </div>
      </footer>

      <div className="pblur" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="cursor-pill" aria-hidden="true">
        {v.work.hover}
        <Arrow />
      </div>

      {project !== null && <ProjectDialog index={project} c={c} v={v} onClose={() => setProject(null)} go={go} />}
      {player !== null && <Player state={player} setState={setPlayer} v={v} lang={lang} />}
    </div>
  )
}

function PriceCard({
  s,
  main = false,
  included,
  actions,
  onRequest,
}: {
  s: Service
  main?: boolean
  included: string
  actions: { wa: string; form: string }
  onRequest: (name: string) => void
}) {
  return (
    <article className={main ? 'price-card price-main' : 'price-card'} data-reveal>
      {main && <img className="price-bg" src={asset('works/02-alfa-c.webp')} alt="" loading="lazy" />}
      <span className="chip pc-tag">{s.tag}</span>
      <h3 className="pc-t">{s.t}</h3>
      {s.d && <p className="pc-d">{s.d}</p>}
      <p className="pc-price">
        {s.price.pre && <small>{s.price.pre}</small>}
        <strong>{s.price.amount}</strong>
        {s.price.per && <small>{s.price.per}</small>}
      </p>
      {s.rows && (
        <div>
          {main && <p className="mono" style={{ marginBottom: '0.75rem', opacity: 0.7 }}>{included}</p>}
          <ul className="pc-rows">
            {s.rows.map((row) => (
              <li key={row}>{row}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="pc-actions">
        <a className={main ? 'btn btn--light' : 'btn'} href={waLink(s.wa)} target="_blank" rel="noreferrer">
          <Roll t={tidy(actions.wa)} />
          <span className="dot">
            <Arrow />
          </span>
        </a>
        <button type="button" className="btn btn--ghost" onClick={() => onRequest(s.t)}>
          <Roll t={tidy(actions.form)} />
        </button>
      </div>
    </article>
  )
}

function ProjectDialog({
  index,
  c,
  v,
  onClose,
  go,
}: {
  index: number
  c: Copy
  v: V2Copy
  onClose: () => void
  go: (e: ReactMouseEvent<HTMLAnchorElement>) => void
}) {
  const m = WORK_MEDIA[index]
  const item = c.works.items[index]
  const frames = workFrames(m, item.caps)
  return (
    <div
      className="dialog"
      role="dialog"
      aria-modal="true"
      aria-label={item.t}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="dialog-panel" data-lenis-prevent>
        <button type="button" className="close" onClick={onClose}>
          <Close />
          {v.work.close}
        </button>
        <div className="project-head">
          <div>
            <p className="label">
              {item.s} <span className="muted">{item.k}</span>
            </p>
            <h3 className="h-xl">{item.t}</h3>
          </div>
          <p className="text-lg">
            {item.d}
          </p>
        </div>
        <div className="project-frames" style={{ '--n': frames.length } as CSSProperties}>
          {frames.map((frame) => (
            <figure key={frame.src}>
              <img src={frame.src} alt={frame.cap} loading="lazy" />
              <figcaption>{frame.cap}</figcaption>
            </figure>
          ))}
        </div>
        <div className="project-foot">
          <a className="btn" href="#contact" onClick={go}>
            <Roll t={v.work.start} />
            <span className="dot">
              <Arrow />
            </span>
          </a>
          <a className="btn btn--ghost" href="#films" onClick={go}>
            <Roll t={v.work.all} />
          </a>
        </div>
      </div>
    </div>
  )
}

function Player({
  state,
  setState,
  v,
  lang,
}: {
  state: PlayerState
  setState: (s: PlayerState | null) => void
  v: V2Copy
  lang: Lang
}) {
  const fc = FILMS_COPY[lang]
  const film = state.kind === 'films' ? FILMS.find((f) => f.id === state.ids[state.index]) : undefined
  const src = film ? filmSrc(film.id) : REEL.src
  const poster = film ? filmPoster(film.id) : REEL.poster
  const step = (by: number) => {
    if (state.kind !== 'films') return
    setState({ ...state, index: (state.index + by + state.ids.length) % state.ids.length })
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLMediaElement) return
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  return (
    <div
      className="player"
      role="dialog"
      aria-modal="true"
      aria-label={film ? film.title : v.reel.right}
      onClick={(e) => e.target === e.currentTarget && setState(null)}
    >
      <div className="player-top">
        <div className="player-cap">
          <span className="mono">
            {film ? fc.kinds[film.kind] : 'STOARI'}
          </span>
          <strong>{film ? film.title : v.reel.right}</strong>
          {film && <span className="muted">{fc.lines[film.id]}</span>}
        </div>
        <button type="button" className="close" onClick={() => setState(null)}>
          <Close />
          {tidy(fc.close)}
        </button>
      </div>
      <div className="player-stage" onClick={(e) => e.target === e.currentTarget && setState(null)}>
        <video key={src} src={src} poster={poster} controls autoPlay playsInline />
      </div>
      {state.kind === 'films' && state.ids.length > 1 && (
        <div className="player-nav">
          <button type="button" onClick={() => step(-1)}>
            {tidy(fc.prev)}
          </button>
          <button type="button" onClick={() => step(1)}>
            {tidy(fc.next)}
          </button>
        </div>
      )}
    </div>
  )
}

function Enquiry({ c, service, clearService }: { c: Copy; service: string; clearService: () => void }) {
  const [sent, setSent] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle')
  const [failure, setFailure] = useState<EnquiryFailure>('unavailable')
  const statusRef = useRef<HTMLDivElement>(null)
  const [f, setF] = useState({ name: '', email: '', company: '', object: '', when: '' })
  useEffect(() => {
    if (sent === 'done' || sent === 'failed') statusRef.current?.focus({ preventScroll: true })
  }, [sent])
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((p) => ({ ...p, [k]: e.target.value }))

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (sent === 'sending') return
    const botField = new FormData(e.currentTarget).get('bot-field')
    const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT || `${import.meta.env.BASE_URL}api/enquiry.php`
    setSent('sending')
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 20000)
    try {
      await sendEnquiry(
        endpoint,
        {
          'form-name': 'enquiry',
          ...Object.fromEntries(Object.entries(f).map(([key, value]) => [key, value.trim()])),
          service,
          'bot-field': String(botField || ''),
        },
        controller.signal,
      )
    } catch (error) {
      setFailure(error instanceof EnquiryRequestError ? error.kind : 'unavailable')
      setSent('failed')
      return
    } finally {
      window.clearTimeout(timeout)
    }
    setSent('done')
  }

  // Whatever they typed travels into the WhatsApp draft, so nothing is said twice.
  const draft = [service, f.name, f.company, f.object, f.when].filter(Boolean).join(', ')
  const wa = waLink(draft || c.contact.waText)

  if (sent === 'done')
    return (
      <div className="form form-done" role="status" tabIndex={-1} ref={statusRef}>
        <strong>{c.form.done}</strong>
        <p className="muted">{c.form.doneNote}</p>
        <a className="btn" href={wa} target="_blank" rel="noreferrer">
          <Roll t={tidy(c.form.wa)} />
          <span className="dot">
            <Arrow />
          </span>
        </a>
      </div>
    )

  const label = sent === 'sending' ? c.form.sending : sent === 'failed' ? c.form.retry : c.form.submit
  return (
    <form className="form" name="enquiry" onSubmit={submit} aria-busy={sent === 'sending'} data-reveal>
      <input type="hidden" name="form-name" value="enquiry" />
      <p className="hp" aria-hidden="true">
        <label>
          Leave empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <p className="mono muted">{c.form.required}</p>
      {service && (
        <div className="form-service">
          <p>
            {c.form.serviceLabel}: <strong>{service}</strong>
          </p>
          <button type="button" onClick={clearService} disabled={sent === 'sending'}>
            {c.form.clearService}
          </button>
        </div>
      )}
      <fieldset disabled={sent === 'sending'} aria-label={c.form.title.join(' ').trim()}>
        <div className="form-row">
          <label className="field" htmlFor="enquiry-name">
            {c.form.name} *
            <input id="enquiry-name" name="name" required maxLength={120} autoComplete="name" value={f.name} onChange={set('name')} />
          </label>
          <label className="field" htmlFor="enquiry-email">
            {c.form.email} *
            <input
              id="enquiry-email"
              name="email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              value={f.email}
              onChange={set('email')}
            />
          </label>
        </div>
        <label className="field" htmlFor="enquiry-object">
          {c.form.object} *
          <textarea
            id="enquiry-object"
            name="object"
            required
            maxLength={2000}
            rows={4}
            placeholder={c.form.objectExample}
            value={f.object}
            onChange={set('object')}
          />
        </label>
        <details className="form-optional">
          <summary>{c.form.optional}</summary>
          <div className="form-row">
            <label className="field" htmlFor="enquiry-company">
              {c.form.company}
              <input
                id="enquiry-company"
                name="company"
                maxLength={120}
                autoComplete="organization"
                value={f.company}
                onChange={set('company')}
              />
            </label>
            <label className="field" htmlFor="enquiry-when">
              {c.form.when}
              <input id="enquiry-when" name="when" maxLength={120} value={f.when} onChange={set('when')} />
            </label>
          </div>
        </details>
      </fieldset>
      {sent === 'failed' && (
        <div className="form-error" role="alert" tabIndex={-1} ref={statusRef}>
          <p>
            {failure === 'rate-limit'
              ? c.form.failedRateLimit
              : failure === 'validation'
                ? c.form.failedValidation
                : c.form.failed}
          </p>
          <p>{c.form.failedNote}</p>
          <a href={wa} target="_blank" rel="noreferrer">
            {tidy(c.form.wa)}
          </a>
        </div>
      )}
      <button type="submit" className="btn" disabled={sent === 'sending'}>
        <Roll t={tidy(label)} />
        <span className="dot">
          <Arrow />
        </span>
      </button>
      <p className="form-note">
        {c.form.note}{' '}
        {BRAND.privacyUrl && (
          <a href={BRAND.privacyUrl} target="_blank" rel="noreferrer">
            {c.form.privacy}
          </a>
        )}
      </p>
    </form>
  )
}
