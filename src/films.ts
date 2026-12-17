import type { Lang } from './content'

/**
 * Film catalogue. Cards and the player share the same web export, without a
 * playback time limit. The first 15 full web exports were verified on 6 October
 * 2026; Villa Nora, Puente Romano and Ryan Mille were added on 2 December 2026
 * (scripts/export-films.py: same three files, logo title and end cards trimmed).
 * Badges read the actual media duration; the expected catalogue durations
 * below also let packaging reject accidentally restored excerpts.
 * See docs/film-exports.md for the authenticated release download.
 */

export type Kind = 'villas' | 'fpv' | 'cars' | 'luxury' | 'agents' | 'build' | 'ai'

export type Film = {
  id: string
  kind: Kind
  vertical: boolean
  /** Expected full-export duration; badges use actual media metadata. */
  duration: number
  /** Films cut in 4:3; the badge reads this instead of guessing 16:9. */
  ratio?: '4:3'
  /** Explicit for supplied excerpts, including before media metadata loads. */
  excerpt?: boolean
  /** Proper name — the same in every language. */
  title: string
}

export const FILMS: Film[] = [
  { id: 'villa-alfa-tour', kind: 'villas', vertical: false, duration: 180, title: 'Villa Alfa' },
  { id: 'villa-nora', kind: 'villas', vertical: false, duration: 51.7, title: 'Villa Nora' },
  { id: 'cin-lento', kind: 'villas', vertical: true, duration: 58, title: 'Cin Lento' },
  { id: 'villa-alfa-agent', kind: 'villas', vertical: true, duration: 49, title: 'Villa Alfa' },
  { id: 'villa-hd', kind: 'villas', vertical: false, duration: 54, title: 'Villa' },
  { id: 'puente-romano', kind: 'villas', vertical: false, duration: 27.1, title: 'Puente Romano' },
  { id: 'villa-alfa-detail', kind: 'villas', vertical: true, duration: 38, title: 'Villa Alfa' },
  { id: 'villa-alfa-short', kind: 'villas', vertical: true, duration: 29, title: 'Villa Alfa' },
  { id: 'fpv-villa', kind: 'fpv', vertical: false, duration: 77, title: 'FPV Villa' },
  { id: 'ultimo-llamada', kind: 'fpv', vertical: true, duration: 56, title: 'Última llamada' },
  { id: 'roadster', kind: 'cars', vertical: false, duration: 40.6, title: 'Roadster' },
  // Added 6 Dec 2026 (scripts/make-luxury-media.py): three generated car films and Robert's Marbella reel.
  { id: 'la-frizione', kind: 'cars', vertical: false, duration: 82.3, title: 'La frizione' },
  { id: 'de-1948-a-hoy', kind: 'cars', vertical: false, ratio: '4:3', duration: 42.9, title: 'Mission S' },
  { id: 'la-entrega', kind: 'cars', vertical: false, ratio: '4:3', duration: 35.8, title: 'La entrega' },
  // Added 10 Dec 2026 (scripts/make-luxury-media.py): two films made from Blender guides with AI.
  { id: 'revuelto-nieve', kind: 'cars', vertical: true, duration: 17.3, title: 'Revuelto' },
  { id: 'marbella-reel', kind: 'luxury', vertical: true, duration: 41, title: 'Marbella' },
  // Added 17 Dec 2026: the Yacht REY charter film (Ferretti 680, Puerto Banús), 1080p, from the 4K export.
  { id: 'yacht-rey', kind: 'luxury', vertical: false, duration: 84, title: 'Yacht REY' },
  { id: 'lina-marina', kind: 'luxury', vertical: true, duration: 25.9, title: 'Lina in the Marina' },
  // Added 17 Dec 2026: Pelit Marítimo, Fuengirola (Laura's apartments), English-subtitled cut and Spanish cut.
  { id: 'fuengirola-1', kind: 'build', vertical: false, duration: 31.7, title: 'Apartments Fuengirola' },
  { id: 'fuengirola-2', kind: 'build', vertical: false, duration: 33.7, title: 'Apartments Fuengirola ES' },
  { id: 'ignazio', kind: 'agents', vertical: true, duration: 20, title: 'Ignazio' },
  { id: 'madronal', kind: 'build', vertical: true, duration: 44, title: 'Madronal' },
  { id: 'project-3', kind: 'build', vertical: false, duration: 47, title: 'Project 3.0' },
  { id: 'mr-eh', kind: 'build', vertical: false, duration: 90, title: 'By Mr. E.H.' },
  { id: 'villa-desde-el-plano', kind: 'build', vertical: false, ratio: '4:3', duration: 32.3, title: 'Desde el plano' },
  { id: 'toro-negro', kind: 'ai', vertical: true, duration: 31, title: 'El Toro Negro' },
  { id: 'puerto-banus', kind: 'ai', vertical: true, duration: 34, title: 'Puerto Banús' },
  { id: 'zaceni-balam', kind: 'ai', vertical: true, duration: 35, title: 'Zaceni Balam' },
]

/** Same base-URL rule as the work cards: nothing on this site starts with `/`. */
const f = (file: string) => `${import.meta.env.BASE_URL}films/${file}`
// A new URL also replaces the old 15-second files in returning visitors' caches.
export const filmSrc = (id: string) => f(`${id}.mp4?v=full-20261006`)
export const filmPoster = (id: string) => f(`${id}.webp`)

export const fmtTime = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`

type FilmsCopy = {
  eyebrow: string
  title: [string, string]
  lede: string
  all: string
  kinds: Record<Kind, string>
  /** One line under each title, by film id. */
  lines: Record<string, string>
  close: string
  prev: string
  next: string
  excerpt: string
}

export const FILMS_COPY: Record<Lang, FilmsCopy> = {
  en: {
    eyebrow: '03 — FILMS',
    title: ['The films', ''],
    lede: 'Property tours, supercars, FPV flights and films with agents. Open a video for sound and playback controls.',
    all: 'All',
    kinds: {
      villas: 'Villas',
      fpv: 'FPV',
      cars: 'Cars',
      luxury: 'Lifestyle',
      agents: 'Agents',
      build: 'Before it is built',
      ai: 'Concept films',
    },
    lines: {
      'villa-alfa-tour': 'The property tour',
      'villa-nora': 'From the mountains to the sea',
      'puente-romano': 'An apartment for an open house',
      roadster: 'A car in motion',
      'la-frizione': 'The farmer who answered with a car. AI film',
      'de-1948-a-hoy': 'A sports car, then and now. AI film',
      'la-entrega': 'The handover, in 1954 and today. AI film',
      'revuelto-nieve': 'A supercar assembles itself in the snow. AI film',
      'marbella-reel': 'Supercars, a jet and the port',
      'yacht-rey': 'A charter on a Ferretti 680',
      'lina-marina': 'Your yacht, earning an income',
      'fuengirola-1': 'New apartments, room by room. English subtitles',
      'fuengirola-2': 'The same apartments, in Spanish',
      'cin-lento': 'Slow cinema',
      'villa-alfa-agent': 'With the agent',
      'villa-hd': 'Interiors',
      'villa-alfa-detail': 'Details',
      'villa-alfa-short': 'The short cut',
      'fpv-villa': 'One flight through the whole house',
      'ultimo-llamada': 'FPV, vertical',
      ignazio: 'An agent film',
      madronal: 'From the plot to the house',
      'project-3': 'A villa that does not exist yet',
      'mr-eh': 'Handing over the key',
      'villa-desde-el-plano': 'The house from its floor plan, room by room. AI film',
      'toro-negro': 'AI film',
      'puerto-banus': 'AI film',
      'zaceni-balam': 'AI film',
    },
    close: 'CLOSE',
    prev: 'PREVIOUS',
    next: 'NEXT',
    excerpt: 'Extract',
  },
  es: {
    eyebrow: '03 — PELÍCULAS',
    title: ['Los vídeos', ''],
    lede: 'Recorridos de inmuebles, superdeportivos, vuelos FPV y vídeos con agentes. Abre un vídeo para activar el sonido y los controles.',
    all: 'Todo',
    kinds: {
      villas: 'Villas',
      fpv: 'FPV',
      cars: 'Coches',
      luxury: 'Lifestyle',
      agents: 'Agentes',
      build: 'Antes de construir',
      ai: 'Conceptos visuales',
    },
    lines: {
      'villa-alfa-tour': 'El recorrido del inmueble',
      'villa-nora': 'De la montaña al mar',
      'puente-romano': 'Un apartamento para un open house',
      roadster: 'Un coche en movimiento',
      'la-frizione': 'El agricultor que respondió con un coche. Película IA',
      'de-1948-a-hoy': 'Un deportivo, antes y ahora. Película IA',
      'la-entrega': 'La entrega, en 1954 y hoy. Película IA',
      'revuelto-nieve': 'Un superdeportivo que se monta solo en la nieve. Película IA',
      'marbella-reel': 'Superdeportivos, un jet y el puerto',
      'yacht-rey': 'Un chárter en un Ferretti 680',
      'lina-marina': 'Tu yate, generando ingresos',
      'fuengirola-1': 'Apartamentos nuevos, estancia a estancia. Subtítulos en inglés',
      'fuengirola-2': 'Los mismos apartamentos, en español',
      'cin-lento': 'Cine lento',
      'villa-alfa-agent': 'Con el agente',
      'villa-hd': 'Interiores',
      'villa-alfa-detail': 'Detalles',
      'villa-alfa-short': 'La versión corta',
      'fpv-villa': 'Un solo vuelo por toda la casa',
      'ultimo-llamada': 'FPV, en vertical',
      ignazio: 'Vídeo de agente',
      madronal: 'De la parcela a la casa',
      'project-3': 'Una villa que todavía no existe',
      'mr-eh': 'La entrega de llaves',
      'villa-desde-el-plano': 'La casa desde su plano, habitación por habitación. Película IA',
      'toro-negro': 'Película IA',
      'puerto-banus': 'Película IA',
      'zaceni-balam': 'Película IA',
    },
    close: 'CERRAR',
    prev: 'ANTERIOR',
    next: 'SIGUIENTE',
    excerpt: 'Extracto',
  },
  ru: {
    eyebrow: '03 — ФИЛЬМЫ',
    title: ['Фильмы', ''],
    lede: 'Туры по объектам, суперкары, FPV-пролёты и видео с агентами. Откройте видео, чтобы включить звук и управление воспроизведением.',
    all: 'Все',
    kinds: {
      villas: 'Виллы',
      fpv: 'FPV',
      cars: 'Машины',
      luxury: 'Лайфстайл',
      agents: 'Агенты',
      build: 'До стройки',
      ai: 'Концептуальные фильмы',
    },
    lines: {
      'villa-alfa-tour': 'Тур по объекту',
      'villa-nora': 'От гор до моря',
      'puente-romano': 'Апартаменты к дню открытых дверей',
      roadster: 'Машина в движении',
      'la-frizione': 'Фермер, который ответил автомобилем. ИИ-фильм',
      'de-1948-a-hoy': 'Спорткар тогда и сейчас. ИИ-фильм',
      'la-entrega': 'Передача ключей: 1954 и сегодня. ИИ-фильм',
      'revuelto-nieve': 'Суперкар собирается сам на снегу. ИИ-фильм',
      'marbella-reel': 'Суперкары, джет и порт',
      'yacht-rey': 'Чартер на Ferretti 680',
      'lina-marina': 'Ваша яхта приносит доход',
      'fuengirola-1': 'Новые апартаменты, комната за комнатой. Субтитры на английском',
      'fuengirola-2': 'Те же апартаменты, на испанском',
      'cin-lento': 'Медленное кино',
      'villa-alfa-agent': 'С агентом',
      'villa-hd': 'Интерьеры',
      'villa-alfa-detail': 'Детали',
      'villa-alfa-short': 'Короткая версия',
      'fpv-villa': 'Один полёт через весь дом',
      'ultimo-llamada': 'FPV, вертикально',
      ignazio: 'Ролик агента',
      madronal: 'От участка до дома',
      'project-3': 'Вилла, которой ещё нет',
      'mr-eh': 'Передача ключа',
      'villa-desde-el-plano': 'Дом по чертежу, комната за комнатой. ИИ-фильм',
      'toro-negro': 'ИИ-фильм',
      'puerto-banus': 'ИИ-фильм',
      'zaceni-balam': 'ИИ-фильм',
    },
    close: 'ЗАКРЫТЬ',
    prev: 'НАЗАД',
    next: 'ДАЛЬШЕ',
    excerpt: 'Фрагмент',
  },
}
