import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

/**
 * Everything that moves on the second layout. React renders the markup once;
 * this file owns transforms, scroll-linked tweens and the smooth scroll, so
 * the two never write the same property.
 *
 * Lenis drives the window scroll and ScrollTrigger reads it on the same GSAP
 * tick. Reduced motion gets native scrolling, no preloader and no tweens: the
 * page is complete without any of this.
 */
export type Motion = {
  scrollTo: (target: string | HTMLElement | number) => void
  pause: () => void
  resume: () => void
  refresh: () => void
  destroy: () => void
}

type Cleanup = (() => void) | void

const viewportWidth = () => document.documentElement.clientWidth
const viewportHeight = () => window.innerHeight

/** onHeroShown runs when the curtain lifts off the hero film (at once without the preloader). */
export function initMotion(root: HTMLElement, onHeroShown?: () => void): Motion {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  let lenis: Lenis | null = null
  const tick = (time: number) => lenis?.raf(time * 1000)

  if (!reduce) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
  }

  const ctx = gsap.context(() => {
    intro(root, reduce, lenis, onHeroShown)
    const mm = gsap.matchMedia()
    mm.add(
      {
        desktop: '(min-width: 992px)',
        reduce: '(prefers-reduced-motion: reduce)',
        fine: '(hover: hover) and (pointer: fine)',
      },
      (context) => {
        const { desktop, reduce: still, fine } = context.conditions as Record<string, boolean>
        if (still) return
        const cleanups: Cleanup[] = [
          reveals(root),
          heroDrift(root),
          workTilt(root, desktop),
          fine ? cursorPill(root) : undefined,
          chat(root),
          desktop ? showreel(root) : undefined,
          odometers(root),
        ]
        return () => cleanups.forEach((fn) => fn?.())
      },
    )
    // The block above only runs when one of its three conditions holds, which a
    // touch phone never meets. This one is light enough for every screen.
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => whatRows(root))
    mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => whatWords(root))
  }, root)

  return {
    scrollTo(target) {
      const el = typeof target === 'string' ? root.querySelector<HTMLElement>(target) : target
      if (el === null) return
      if (lenis) lenis.scrollTo(el, { duration: 1.4 })
      else if (typeof el === 'number') window.scrollTo({ top: el })
      else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
    },
    pause: () => lenis?.stop(),
    resume: () => lenis?.start(),
    refresh: () => ScrollTrigger.refresh(),
    destroy() {
      ctx.revert()
      gsap.ticker.remove(tick)
      lenis?.destroy()
    },
  }
}

/** Counter to 100, the curtain lifts, the title rises, the film opens up. */
function intro(root: HTMLElement, reduce: boolean, lenis: Lenis | null, onShown?: () => void) {
  const pre = root.querySelector<HTMLElement>('.preloader')
  const num = pre?.querySelector<HTMLElement>('.pre-num')
  const bar = pre?.querySelector<HTMLElement>('.pre-bar i')
  const lines = root.querySelectorAll('.hero-title .line > span')
  const rest = root.querySelectorAll('.hero-row > *')
  const media = root.querySelector<HTMLElement>('.hero-media')
  if (!pre || !num || !bar || reduce) {
    if (pre) gsap.set(pre, { display: 'none' })
    onShown?.()
    return
  }
  lenis?.stop()
  const count = { v: 0 }
  gsap
    .timeline({ onComplete: () => lenis?.start() })
    .set(lines, { yPercent: 140 })
    .set(rest, { y: 28, opacity: 0 })
    .set(media, { clipPath: 'inset(16% 12% 0% 12% round 24px)' })
    .to(count, {
      v: 100,
      // Kept short: the counter stands between the visitor and the first frame.
      duration: 0.55,
      ease: 'power2.inOut',
      onUpdate: () => {
        num.textContent = String(Math.round(count.v))
      },
    })
    .to(bar, { scaleX: 1, duration: 0.55, ease: 'power2.inOut' }, 0)
    .to(pre, { yPercent: -100, duration: 0.75, ease: 'expo.inOut' }, '+=0.05')
    .to(lines, { yPercent: 0, duration: 1.25, ease: 'expo.out', stagger: 0.09 }, '-=0.42')
    .to(rest, { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.06 }, '<0.15')
    .to(media, { clipPath: 'inset(0% 0% 0% 0% round 24px)', duration: 1.5, ease: 'expo.out' }, '<')
    .call(() => onShown?.(), undefined, '<')
    .set(pre, { display: 'none' })
    .set(media, { clearProps: 'clipPath' })
}

function reveals(root: HTMLElement): Cleanup {
  gsap.utils.toArray<HTMLElement>('[data-reveal]', root).forEach((el) => {
    gsap.from(el, {
      y: 48,
      opacity: 0,
      duration: 1.15,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    })
  })
  gsap.utils.toArray<HTMLElement>('[data-lines]', root).forEach((el) => {
    gsap.from(el.querySelectorAll('.line > span'), {
      yPercent: 140,
      duration: 1.25,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    })
  })
}

/**
 * The hero film sinks a little and grows as the page moves over it. The tween
 * moves the wrapper, which outlives the clip-to-loop hand-over and the swap of
 * cuts when a phone is turned.
 */
function heroDrift(root: HTMLElement): Cleanup {
  const media = root.querySelector('.hero-media')
  const films = media?.querySelector('.hero-films')
  if (!media || !films) return
  gsap.fromTo(
    films,
    { yPercent: 0, scale: 1.02 },
    {
      yPercent: 9,
      scale: 1.1,
      ease: 'none',
      scrollTrigger: { trigger: media, start: 'top 40%', end: 'bottom top', scrub: true },
    },
  )
}

/** The two lines of «What we film» slide against each other as the page moves past them. */
function whatRows(root: HTMLElement): Cleanup {
  gsap.utils.toArray<HTMLElement>('.what-row', root).forEach((row, i) => {
    const spare = () => Math.max(0, row.scrollWidth - window.innerWidth)
    gsap.fromTo(
      row,
      // The first line leaves to the left; the second starts on its last words and comes back.
      { x: () => (i === 0 ? 0 : -spare()) },
      {
        x: () => (i === 0 ? -spare() : 0),
        ease: 'none',
        scrollTrigger: { trigger: row.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.4, invalidateOnRefresh: true },
      },
    )
  })
}

/** On a phone the words of «What we film» wrap; they rise in one after the other instead of sliding. */
function whatWords(root: HTMLElement): Cleanup {
  const words = gsap.utils.toArray<HTMLElement>('.what-row li', root)
  if (!words.length) return
  gsap.from(words, {
    y: 26,
    opacity: 0,
    duration: 0.8,
    ease: 'expo.out',
    stagger: 0.05,
    scrollTrigger: { trigger: words[0].closest('.what-rows'), start: 'top 85%', once: true },
  })
}

/** Cards arrive tipped back, top edge away, and lie flat as they reach the eye line. */
function workTilt(root: HTMLElement, desktop: boolean): Cleanup {
  gsap.utils.toArray<HTMLElement>('.work-card', root).forEach((card) => {
    gsap.fromTo(
      card,
      { rotateX: desktop ? 34 : 16, scale: desktop ? 1.1 : 1.04, transformOrigin: '50% 100%' },
      {
        rotateX: 0,
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: card, start: 'top bottom', end: desktop ? 'top 30%' : 'top 45%', scrub: true },
      },
    )
  })
}

/** A pill that follows the pointer over the work and says what a click does. */
function cursorPill(root: HTMLElement): Cleanup {
  const pill = root.querySelector<HTMLElement>('.cursor-pill')
  if (!pill) return
  gsap.set(pill, { xPercent: -50, yPercent: -50, scale: 0, x: viewportWidth() / 2, y: viewportHeight() / 2 })
  const xTo = gsap.quickTo(pill, 'x', { duration: 0.55, ease: 'power3' })
  const yTo = gsap.quickTo(pill, 'y', { duration: 0.55, ease: 'power3' })
  const move = (e: PointerEvent) => {
    xTo(e.clientX)
    yTo(e.clientY)
  }
  const show = () => gsap.to(pill, { scale: 1, duration: 0.45, ease: 'back.out(2)', overwrite: 'auto' })
  const hide = () => gsap.to(pill, { scale: 0, duration: 0.3, ease: 'power2.in', overwrite: 'auto' })
  const cards = gsap.utils.toArray<HTMLElement>('.work-card', root)
  window.addEventListener('pointermove', move, { passive: true })
  cards.forEach((card) => {
    card.addEventListener('pointerenter', show)
    card.addEventListener('pointerleave', hide)
  })
  return () => {
    window.removeEventListener('pointermove', move)
    cards.forEach((card) => {
      card.removeEventListener('pointerenter', show)
      card.removeEventListener('pointerleave', hide)
    })
  }
}

/** The WhatsApp thread plays out one message at a time. */
function chat(root: HTMLElement): Cleanup {
  const thread = root.querySelector('.chat')
  if (!thread) return
  gsap.from(thread.querySelectorAll('.bubble'), {
    opacity: 0,
    y: 18,
    scale: 0.94,
    transformOrigin: (_: number, el: Element) => (el.classList.contains('us') ? '100% 100%' : '0% 100%'),
    duration: 0.6,
    ease: 'back.out(1.6)',
    stagger: 0.6,
    scrollTrigger: { trigger: thread, start: 'top 82%', once: true },
  })
}

/**
 * The showreel starts as a small frame between "©2026" and "Showreel" and
 * grows to fill the screen, pushing both words out to the edges. Pure layout:
 * the words sit in the same flex row, so the frame shoves them aside.
 */
function showreel(root: HTMLElement): Cleanup {
  const reel = root.querySelector<HTMLElement>('.reel')
  const media = reel?.querySelector<HTMLElement>('.reel-media')
  const cta = reel?.querySelector<HTMLElement>('.reel-cta')
  const words = reel?.querySelectorAll<HTMLElement>('.reel-word')
  if (!reel || !media || !cta || !words) return
  gsap
    .timeline({
      scrollTrigger: { trigger: reel, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true },
    })
    .fromTo(
      media,
      { width: () => viewportWidth() * 0.13, height: () => viewportWidth() * 0.08 },
      { width: () => viewportWidth() - 24, height: () => viewportHeight() - 24, ease: 'power1.inOut', duration: 1 },
    )
    // By now the words are mostly off screen; fade them so no sliver of a
    // letter is left in the margin around the full-size frame.
    .to(words, { opacity: 0, duration: 0.14, ease: 'none' }, 0.78)
    .fromTo(cta, { opacity: 0 }, { opacity: 1, duration: 0.18 }, 0.86)
    .to({}, { duration: 0.22 })
}

/** Numbers roll up like a meter when they come into view. */
function odometers(root: HTMLElement): Cleanup {
  gsap.utils.toArray<HTMLElement>('.odo', root).forEach((odo) => {
    odo.querySelectorAll<HTMLElement>('.odo-col > span').forEach((strip, i) => {
      const digit = Number(strip.dataset.d)
      gsap.fromTo(
        strip,
        { y: 0, yPercent: 0 },
        {
          yPercent: -(10 + digit) * 5,
          duration: 2.2 + i * 0.25,
          ease: 'expo.out',
          scrollTrigger: { trigger: odo, start: 'top 88%', once: true },
        },
      )
    })
  })
}
