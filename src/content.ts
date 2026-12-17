/**
 * Every string on the page, in every language. Swap this for a CMS query
 * later — nothing else needs to change.
 *
 * NOTE ON CLAIMS: every number and guarantee on this page has to survive the
 * moment a client overlays the image on their plan. The earlier copy promised
 * `1:1 SURVEY ACCURATE`, `8K DELIVERY`, `72h FIRST DRAFT` and geometry "locked
 * to the drawings" — a CAD pipeline the studio does not run. Replaced with what
 * the studio actually does: fast generative work, referenced to the drawings
 * and the real site, delivered vertical. Sell the speed, not a survey.
 *
 * Anything added here must be answerable with "yes, here is the file".
 *
 * ADDING A LANGUAGE: add the code to LANGS, then add one block to COPY with
 * the same shape. Nothing else in the app has to change. Spanish is the
 * obvious next one — the money on this coast is English, Russian and Spanish,
 * in that order.
 */

export const BRAND = {
  name: 'STOARI',
  /**
   * The descriptor. Plain, not clever: it names the business in the words a
   * developer already uses. The name carries the distinctiveness — this only
   * removes the guessing. Kept in one place so the nav, the loader and the
   * particle field cannot drift apart.
   */
  descriptor: 'REAL ESTATE MEDIA',
  email: 'info@stoari.com',
  /** Digits only, country code first — that is the format wa.me expects. */
  whatsapp: '34610826619',
  whatsappLabel: '+34 610 826 619',
  /**
   * The same number again, as something to ring. This coast does business on
   * the phone, and until now the site offered no way to make one: mail and
   * WhatsApp only.
   */
  phone: '+34 610 826 619',
  phoneHref: 'tel:+34610826619',
  robertPhone: '+34 695 811 830',
  robertPhoneHref: 'tel:+34695811830',
  /**
   * The enquiry form collects a name, a company and a property from visitors
   * in Spain, which makes it personal data under the GDPR and the LOPDGDD: it
   * needs a notice at the point of collection saying who holds it and on what
   * basis. Until that page exists this stays empty, and the form prints its
   * one-line notice without a link rather than pointing at a 404.
   */
  privacyUrl: '/privacy/',
} as const

export const LANGS = ['en', 'es', 'ru'] as const
export type Lang = (typeof LANGS)[number]

export type Section = {
  id: string
  rev?: boolean
  hero?: boolean
  /** Full-bleed column: the card grids and the work grid need the width. */
  wide?: boolean
  /** index into SHAPES in field.ts */
  shape: number
}

/**
 * The field's horizontal push per section is NOT set here — it lives in
 * `OFFSETS` in field.ts, indexed by position in this array. Add or reorder a
 * section here and that array has to be updated to match, or the point cloud
 * ends up behind the text.
 */
export const SECTIONS: Section[] = [
  { id: 'index', hero: true, shape: 0 },
  // Work before services: a visual studio is believed by what it has made, not
  // by what it lists. Proof first, offer second.
  { id: 'work', wide: true, shape: 1 },
  // Prices second. A visitor who came to find out what this costs should meet
  // the answer on the third screen, not the fifth.
  { id: 'packages', rev: true, wide: true, shape: 2 },
  // Full films third, right after the prices: a buyer who has just read what
  // it costs wants to see what that money buys, whole and with sound.
  { id: 'films', wide: true, shape: 5 },
  { id: 'services', rev: true, shape: 4 },
  { id: 'how', shape: 4 },
  { id: 'faq', shape: 3 },
  { id: 'contact', rev: true, shape: 0 },
]

/**
 * Media is shared across languages — only the words change. Captions live in
 * COPY and are matched to these frames by position, so the two arrays must
 * stay the same length.
 */
/**
 * Media paths go through the build's base URL rather than starting with `/`.
 * A root-relative path only works when the site is served from the domain root;
 * the moment it is opened anywhere else — a preview link, a subfolder — every
 * image and every clip on the page 404s at once. That is exactly how the work
 * cards went blank on the first preview link.
 */
const w = (file: string) => `${import.meta.env.BASE_URL}works/${file}`

export const WORK_MEDIA = [
  {
    n: '01',
    img: w('01-madronal.webp'),
    clip: w('01-madronal-loop.mp4'),
    frames: [
      w('01-madronal-a.webp'),
      w('01-madronal-b.webp'),
      w('01-madronal-c.webp'),
      w('01-madronal-d.webp'),
    ],
  },
  {
    n: '02',
    img: w('02-alfa.webp'),
    clip: w('02-alfa-loop.mp4'),
    frames: [
      w('02-alfa-a.webp'),
      w('02-alfa-b.webp'),
      w('02-alfa-c.webp'),
      w('02-alfa-d.webp'),
    ],
  },
  {
    n: '03',
    img: w('03-alfa-interiors.webp'),
    clip: w('03-alfa-interiors-loop.mp4'),
    frames: [
      w('03-alfa-interiors-a.webp'),
      w('03-alfa-interiors-b.webp'),
      w('03-alfa-interiors-c.webp'),
      w('03-alfa-interiors-d.webp'),
    ],
  },
  {
    n: '04',
    img: w('04-yacht-rey.webp'),
    clip: w('04-yacht-rey-loop.mp4'),
    frames: [
      w('04-yacht-rey-a.webp'),
      w('04-yacht-rey-b.webp'),
      w('04-yacht-rey-c.webp'),
      w('04-yacht-rey-d.webp'),
    ],
  },
  {
    n: '05',
    img: w('05-fuengirola.webp'),
    clip: w('05-fuengirola-loop.mp4'),
    frames: [
      w('05-fuengirola-a.webp'),
      w('05-fuengirola-b.webp'),
      w('05-fuengirola-c.webp'),
      w('05-fuengirola-d.webp'),
    ],
  },
  {
    n: '06',
    img: w('06-agent.webp'),
    clip: w('06-agent-loop.mp4'),
    frames: [
      w('06-agent-a.webp'),
      w('06-agent-b.webp'),
      w('06-agent-c.webp'),
      w('06-agent-d.webp'),
    ],
  },
  {
    n: '07',
    img: w('07-costa.webp'),
    clip: `${import.meta.env.BASE_URL}v2/card-07-tall.mp4`,
    frames: [w('07-costa-a.webp'), w('07-costa-b.webp'), w('07-costa-c.webp'), w('07-costa-d.webp')],
  },
  {
    n: '08',
    img: w('08-frizione.webp'),
    clip: `${import.meta.env.BASE_URL}v2/card-08-tall.mp4`,
    frames: [w('08-frizione-a.webp'), w('08-frizione-b.webp'), w('08-frizione-c.webp'), w('08-frizione-d.webp')],
  },
]

export type Copy = {
  nav: { label: string; href: string }[]
  cta: string
  /** Sits in the corner from the hero down — one tap to the form, anywhere. */
  stickyCta: string
  labels: string[]
  /**
   * The enquiry form. It did not exist until now, and that was the largest hole
   * in the site: a developer arriving from a cold email could read the prices
   * and then had nothing to press. Four fields and no more — every extra field
   * costs replies.
   */
  form: {
    title: [string, string]
    lede: string
    name: string
    email: string
    company: string
    optional: string
    required: string
    objectExample: string
    object: string
    when: string
    submit: string
    sending: string
    note: string
    /** Label for the privacy notice link. Only rendered if BRAND.privacyUrl is set. */
    privacy: string
    done: string
    doneNote: string
    /** Submission failures keep the visitor’s entries available for retry. */
    failed: string
    failedNote: string
    failedRateLimit: string
    failedValidation: string
    serviceLabel: string
    clearService: string
    retry: string
    wa: string
  }
  hero: {
    eyebrow: string
    title: [string, string]
    lede: string
    /** Who this is for and what it starts at — the anchor, right under the title. */
    audience: string
    /** Their move, and it is the right one: the hero points at the prices. */
    cta: string
    cue: string
  }
  services: {
    eyebrow: string
    title: [string, string]
    lede: string
    rows: { n: string; t: string; d: string }[]
  }
  works: {
    eyebrow: string
    title: [string, string]
    lede: string
    more: string
    items: { alt: string; t: string; k: string; s: string; d: string; caps: string[] }[]
  }
  method: {
    eyebrow: string
    title: [string, string]
    steps: { sn: string; st: string; sd: string }[]
  }
  contact: {
    eyebrow: string
    title: [string, string]
    meta: string[]
    /** Pre-filled into the WhatsApp draft so the first message is not blank. */
    waText: string
    waLabel: string
  }
  close: string
}

export const COPY: Record<Lang, Copy> = {
  en: {
    nav: [
      { label: 'WORK', href: '#work' },
      { label: 'PRICES', href: '#packages' },
      { label: 'CRM', href: '#crm' },
      { label: 'QUESTIONS', href: '#faq' },
    ],
    cta: 'START A PROJECT',
    stickyCta: 'CONTACT US',
    form: {
      title: ['Request a quote', ''],
      lede: 'Tell us about the content you need or how your agency handles enquiries. We’ll discuss the scope and prepare a quote.',
      name: 'Your name',
      email: 'Email',
      company: 'Company',
      optional: 'Add company or timing (optional)',
      required: '* Required fields',
      objectExample: 'A property video, monthly content, a CRM to follow up on enquiries…',
      object: 'What do you need?',
      when: 'When do you need it',
      submit: 'Request my quote',
      sending: 'SENDING…',
      note: 'Robert Di Gaetano uses these details to answer your enquiry. Read the privacy notice for recipients, retention and your rights.',
      privacy: 'How we handle your data',
      done: 'Got it.',
      doneNote: 'Your enquiry has been submitted. You can also contact us on WhatsApp.',
      failed: 'We couldn’t confirm your request.',
      failedNote: 'Your details are still here. Try again or send them directly on WhatsApp.',
      failedRateLimit: 'Too many attempts. Wait ten minutes or contact us on WhatsApp.',
      failedValidation: 'Check your name, email and project details, then try again.',
      serviceLabel: 'Selected service',
      clearService: 'Clear selection',
      retry: 'TRY AGAIN',
      wa: 'CONTINUE ON WHATSAPP',
    },
    labels: ['INDEX', 'WORK', 'PRICES', 'FILMS', 'SERVICES', 'HOW IT WORKS', 'QUESTIONS', 'CONTACT'],
    hero: {
      eyebrow: 'REAL ESTATE MEDIA, COSTA DEL SOL',
      title: ['Make them want it', 'before they see it'],
      lede: 'Film, photography and drone on the Costa del Sol. CRM to manage your agency’s enquiries.',
      audience: 'For estate agents and developers. Based in Marbella.',
      cta: 'SEE THE PRICES',
      cue: 'SCROLL',
    },
    services: {
      eyebrow: '04 — SERVICES',
      title: ['What we do', ''],
      lede: 'Photography, film and drone footage for your properties. Content for your social media and a CRM to manage enquiries.',
      rows: [
        {
          n: '01',
          t: 'Content & social',
          d: 'Reels, campaigns and Stories, created and published every month.',
        },
        {
          n: '02',
          t: 'Photography',
          d: 'Professional property photography, delivered in five working days.',
        },
        {
          n: '03',
          t: 'Drone & FPV',
          d: 'Aerial views and FPV tours through the property in one flight.',
        },
        {
          n: '04',
          t: 'Visualisation',
          d: 'Images and films of your unbuilt project, made from your plans.',
        },
        {
          n: '05',
          t: 'Agency CRM',
          d: 'Properties, leads and prospecting, with a WhatsApp bot and AI calls.',
        },
      ],
    },
    works: {
      eyebrow: '01 — WORK',
      title: ['Selected projects', ''],
      lede: 'Open one to see the frames and what the client needed from it.',
      more: 'VIEW PROJECT',
      items: [
        {
          alt: 'Villa Madronal — the plot and the visualised house',
          t: 'Villa Madronal',
          k: 'Plot 121, in-house',
          s: 'VISUALISATION',
          d: 'A bare plot filmed from the air, then the house standing on it: one locked shot, from excavation to finished volume.',
          caps: [
            'Setting out, on the pad',
            'Excavation complete',
            'Massing, same camera',
            'Finished volume, evening sun',
          ],
        },
        {
          alt: 'The garage opening at night, the car lit inside',
          t: 'Villa Alfa',
          k: 'Marbella',
          s: 'FILM',
          d: 'A completed residence at dusk and after dark: the garage opening on the car, the stair, the terraces and the approach, all on available light.',
          caps: [
            'The garage opens, car lit inside',
            'Stair, raking light',
            'Terrace at dusk',
            'Approach, last light',
          ],
        },
        {
          alt: 'Villa Alfa, interiors and terraces',
          t: 'Villa Alfa, interiors',
          k: 'Marbella',
          s: 'FILM',
          d: 'Interior sequence through living space, bedrooms, spa and pool, cut to the daylight the house actually gets.',
          caps: ['Terrace, midday', 'Living space', 'Principal bedroom', 'Indoor pool'],
        },
        {
          alt: 'A white yacht at sea seen from a drone, with a woman on the bow',
          t: 'Yacht REY',
          k: 'Puerto Banús',
          s: 'YACHT',
          d: 'A Ferretti 680 out of Puerto Banús, filmed from the water and from the air: the coast, the bow in the sun, the wake and the open sea.',
          caps: ['Leaving the coast', 'On the bow', 'Out at sea', 'The wake, from the air'],
        },
        {
          alt: 'Two presenters in a bright living room with a walnut wall, in a new apartment in Fuengirola',
          t: 'Apartments Fuengirola',
          k: 'Fuengirola',
          s: 'APARTMENTS',
          d: 'A walk through the new apartments of Pelit Marítimo in Fuengirola: the entrance, the kitchen, the living space and the roof terrace, with the two people who sell them.',
          caps: ['The entrance', 'The kitchen', 'Living space', 'The roof terrace'],
        },
        {
          alt: 'An estate agent filmed through a modern villa',
          t: 'Ricardo Ignacio',
          k: 'Marbella',
          s: 'AGENT FILM',
          d: 'A personal film for an estate agent: the agent, the house and the pitch cut into twenty seconds.',
          caps: [
            'Approach, hard midday sun',
            'Through the house',
            'Terrace and pool',
            'The property from the air',
          ],
        },
        {
          alt: 'A silver sports car sliding on a gravel viewpoint above the sea',
          t: 'Mission S',
          k: 'Our own concept',
          s: 'CONCEPT FILM',
          d: 'A sports car in two eras: the first one built by hand in a sawmill in 1948, and its descendant on a coast road today. Made with AI, from the first drawing to the last drone shot.',
          caps: ['The first drawing, 1948', 'Out of the sawmill', 'The coast road, today', 'From above'],
        },
        {
          alt: 'A green 1960s coupé unveiled at a motor show',
          t: 'La frizione',
          k: 'Our own concept',
          s: 'CONCEPT FILM',
          d: 'A tractor maker is told to go back to his tractors, so he builds his own car. From the workshop to the 1964 motor show, and to the same country road today. Made with AI.',
          caps: ['The tractor works, 1963', 'The test drive', 'The motor show, 1964', 'The same road, today'],
        },
      ],
    },
    method: {
      eyebrow: 'FOUR PASSES',
      title: ['How we create', 'your visualisation'],
      steps: [
        {
          sn: '01',
          st: 'Intake',
          sd: 'Drawings, survey, site photographs and material schedule are collected before any modelling starts.',
        },
        {
          sn: '02',
          st: 'Massing',
          sd: 'The volume is built against your plans and sent back for sign-off. Nothing downstream moves until you confirm it.',
        },
        {
          sn: '03',
          st: 'Light & material',
          sd: 'Sun position from the real coordinates and orientation of the plot. Finishes matched to your schedule.',
        },
        {
          sn: '04',
          st: 'Delivery',
          sd: 'Stills and film in the formats agreed in your proposal, ready for the selected channels.',
        },
      ],
    },
    contact: {
      eyebrow: '08 — CONTACT',
      title: ['Let’s discuss content', 'or your agency CRM.'],
      meta: ['ELDAR HUSEYNOV', 'REAL ESTATE MEDIA', 'COSTA DEL SOL'],
      waText: 'Hi, I found STOARI online. I’d like a quote for a project on the Costa del Sol.',
      waLabel: 'Prefer WhatsApp? Write to us',
    },
    close: 'CLOSE',
  },

  es: {
    nav: [
      { label: 'TRABAJOS', href: '#work' },
      { label: 'PRECIOS', href: '#packages' },
      { label: 'CRM', href: '#crm' },
      { label: 'PREGUNTAS', href: '#faq' },
    ],
    cta: 'EMPEZAR UN PROYECTO',
    stickyCta: 'CONTACTAR',
    form: {
      title: ['Pide un presupuesto', ''],
      lede: 'Cuéntanos qué contenido necesitas o cómo gestionas las consultas de tu agencia. Concretamos el alcance y te preparamos un presupuesto.',
      name: 'Tu nombre',
      email: 'Email',
      company: 'Empresa',
      optional: 'Añadir empresa o fecha (opcional)',
      required: '* Campos obligatorios',
      objectExample: 'Un vídeo de un inmueble, contenido mensual, un CRM para dar seguimiento a las consultas…',
      object: '¿Qué necesitas?',
      when: '¿Para cuándo lo necesitas?',
      submit: 'Recibir mi presupuesto',
      sending: 'ENVIANDO…',
      note: 'Robert Di Gaetano utiliza estos datos para responder a tu consulta. Consulta la política de privacidad para conocer los destinatarios, la conservación y tus derechos.',
      privacy: 'Cómo tratamos tus datos',
      done: 'Recibido.',
      doneNote: 'Tu consulta se ha enviado. También puedes contactarnos por WhatsApp.',
      failed: 'No hemos podido confirmar el envío.',
      failedNote: 'Tus datos siguen aquí. Reintenta o envíalos directamente por WhatsApp.',
      failedRateLimit: 'Demasiados intentos. Espera diez minutos o contáctanos por WhatsApp.',
      failedValidation: 'Revisa tu nombre, email y los detalles del proyecto antes de reintentar.',
      serviceLabel: 'Servicio elegido',
      clearService: 'Quitar selección',
      retry: 'REINTENTAR',
      wa: 'SEGUIR POR WHATSAPP',
    },
    labels: ['INICIO', 'TRABAJOS', 'PRECIOS', 'PELÍCULAS', 'SERVICIOS', 'CÓMO FUNCIONA', 'PREGUNTAS', 'CONTACTO'],
    hero: {
      eyebrow: 'MARKETING INMOBILIARIO, COSTA DEL SOL',
      title: ['Que lo quieran', 'antes de visitarlo'],
      lede: 'Vídeo, fotografía y dron en la Costa del Sol. CRM para gestionar las consultas de tu inmobiliaria.',
      audience: 'Para agentes inmobiliarios y promotores. Con base en Marbella.',
      cta: 'VER LOS PRECIOS',
      cue: 'BAJAR',
    },
    services: {
      eyebrow: '04 — SERVICIOS',
      title: ['Nuestros servicios', ''],
      lede: 'Fotografía, vídeo y dron para tus inmuebles. Contenido para tus redes y un CRM para gestionar las consultas.',
      rows: [
        {
          n: '01',
          t: 'Contenido y redes',
          d: 'Reels, campañas y Stories: creación y publicación mensual.',
        },
        {
          n: '02',
          t: 'Fotografía',
          d: 'Fotografía profesional de inmuebles. Entrega en cinco días laborables.',
        },
        {
          n: '03',
          t: 'Dron y FPV',
          d: 'Vistas aéreas y recorridos FPV en un solo vuelo.',
        },
        {
          n: '04',
          t: 'Visualización',
          d: 'Imágenes y vídeo del proyecto a partir de tus planos.',
        },
        {
          n: '05',
          t: 'CRM inmobiliario',
          d: 'Inmuebles, contactos y captación, con bot de WhatsApp y llamadas con IA.',
        },
      ],
    },
    works: {
      eyebrow: '01 — TRABAJOS',
      title: ['Proyectos seleccionados', ''],
      lede: 'Abre un proyecto para ver los fotogramas y lo que el cliente necesitaba.',
      more: 'VER PROYECTO',
      items: [
        {
          alt: 'Villa Madronal — la parcela y la casa visualizada',
          t: 'Villa Madronal',
          k: 'Parcela 121, trabajo propio',
          s: 'VISUALIZACIÓN',
          d: 'Una parcela vacía desde el aire y después la casa levantada sobre ella: un solo plano fijo, del vaciado al volumen terminado.',
          caps: [
            'Replanteo sobre la plataforma',
            'Vaciado terminado',
            'Volumen, misma cámara',
            'Casa terminada, sol de tarde',
          ],
        },
        {
          alt: 'El garaje abriéndose de noche con el coche iluminado dentro',
          t: 'Villa Alfa',
          k: 'Marbella',
          s: 'VÍDEO',
          d: 'Una residencia terminada al anochecer y de noche: el garaje abriéndose sobre el coche, la escalera, las terrazas y el acceso, todo con luz disponible.',
          caps: [
            'El garaje abre, coche iluminado',
            'Escalera, luz rasante',
            'Terraza al anochecer',
            'Acceso, última luz',
          ],
        },
        {
          alt: 'Villa Alfa, interiores y terrazas',
          t: 'Villa Alfa, interiores',
          k: 'Marbella',
          s: 'VÍDEO',
          d: 'Recorrido por salón, dormitorios, spa y piscina, montado sobre la luz que la casa recibe de verdad.',
          caps: ['Terraza, mediodía', 'Salón', 'Dormitorio principal', 'Piscina interior'],
        },
        {
          alt: 'Un yate blanco en el mar visto desde un dron, con una mujer en la proa',
          t: 'Yacht REY',
          k: 'Puerto Banús',
          s: 'YATE',
          d: 'Un Ferretti 680 desde Puerto Banús, rodado desde el agua y desde el aire: la costa, la proa al sol, la estela y el mar abierto.',
          caps: ['Saliendo de la costa', 'En la proa', 'En alta mar', 'La estela, desde el aire'],
        },
        {
          alt: 'Dos presentadores en un salón luminoso con pared de nogal, en un apartamento nuevo de Fuengirola',
          t: 'Apartments Fuengirola',
          k: 'Fuengirola',
          s: 'APARTAMENTOS',
          d: 'Un recorrido por los apartamentos nuevos de Pelit Marítimo en Fuengirola: la entrada, la cocina, el salón y la azotea, con las dos personas que los venden.',
          caps: ['La entrada', 'La cocina', 'El salón', 'La azotea'],
        },
        {
          alt: 'Un agente inmobiliario filmado en una villa moderna',
          t: 'Ricardo Ignacio',
          k: 'Marbella',
          s: 'VÍDEO DE AGENTE',
          d: 'Un vídeo personal para un agente inmobiliario: el agente, la casa y su discurso en veinte segundos.',
          caps: [
            'Llegada, sol duro de mediodía',
            'Recorrido por la casa',
            'Terraza y piscina',
            'La propiedad desde el aire',
          ],
        },
        {
          alt: 'Un deportivo plateado derrapando en un mirador de grava sobre el mar',
          t: 'Mission S',
          k: 'Concepto propio',
          s: 'PELÍCULA CONCEPTO',
          d: 'Un deportivo en dos épocas: el primero, hecho a mano en un aserradero en 1948, y su heredero hoy en una carretera de costa. Hecho con IA, del primer dibujo al último plano de dron.',
          caps: ['El primer dibujo, 1948', 'Fuera del aserradero', 'La carretera de costa, hoy', 'Desde arriba'],
        },
        {
          alt: 'Un cupé verde de los años sesenta presentado en un salón del automóvil',
          t: 'La frizione',
          k: 'Concepto propio',
          s: 'PELÍCULA CONCEPTO',
          d: 'A un fabricante de tractores le dicen que vuelva a sus tractores, y construye su propio coche. Del taller al salón de 1964, y a la misma carretera hoy. Hecho con IA.',
          caps: ['La fábrica de tractores, 1963', 'La prueba en carretera', 'El salón, 1964', 'La misma carretera, hoy'],
        },
      ],
    },
    method: {
      eyebrow: 'CUATRO PASADAS',
      title: ['Cómo preparamos', 'tu visualización'],
      steps: [
        {
          sn: '01',
          st: 'Recepción',
          sd: 'Reunimos planos, mediciones, fotos de la parcela y la memoria de calidades. El modelado empieza después de eso.',
        },
        {
          sn: '02',
          st: 'Volumen',
          sd: 'Levantamos el volumen según tus planos y te lo enviamos para aprobación. Hasta que lo confirmes, no seguimos.',
        },
        {
          sn: '03',
          st: 'Luz y materiales',
          sd: 'El sol se coloca por las coordenadas y la orientación reales de la parcela. Los acabados, según tu memoria de calidades.',
        },
        {
          sn: '04',
          st: 'Entrega',
          sd: 'Imágenes y vídeo en los formatos acordados en la propuesta, listos para los canales elegidos.',
        },
      ],
    },
    contact: {
      eyebrow: '08 — CONTACTO',
      title: ['Hablemos de contenido', 'o CRM para tu agencia.'],
      meta: ['ELDAR HUSEYNOV', 'CONTENIDO INMOBILIARIO', 'COSTA DEL SOL'],
      waText: 'Hola, os escribo desde la web de STOARI. Quiero un presupuesto para un proyecto en la Costa del Sol.',
      waLabel: '¿Prefieres WhatsApp? Escríbenos',
    },
    close: 'CERRAR',
  },

  ru: {
    nav: [
      { label: 'РАБОТЫ', href: '#work' },
      { label: 'ЦЕНЫ', href: '#packages' },
      { label: 'CRM', href: '#crm' },
      { label: 'ВОПРОСЫ', href: '#faq' },
    ],
    cta: 'НАЧАТЬ ПРОЕКТ',
    stickyCta: 'СВЯЗАТЬСЯ С НАМИ',
    form: {
      title: ['Запросить стоимость', ''],
      lede: 'Расскажите, какой контент вам нужен или как вы обрабатываете заявки в агентстве. Обсудим объём работ и подготовим предложение.',
      name: 'Как вас зовут',
      email: 'Email',
      company: 'Компания',
      optional: 'Добавить компанию или сроки (необязательно)',
      required: '* Обязательные поля',
      objectExample: 'Видео объекта, контент на месяц, CRM для работы с заявками…',
      object: 'Что вам нужно?',
      when: 'К какому сроку нужно',
      submit: 'Запросить стоимость',
      sending: 'ОТПРАВЛЯЕМ…',
      note: 'Robert Di Gaetano использует эти данные для ответа на ваш запрос. Получатели, сроки хранения и ваши права описаны в политике конфиденциальности.',
      privacy: 'Как мы обращаемся с данными',
      done: 'Получили.',
      doneNote: 'Ваш запрос отправлен. Вы также можете написать нам в WhatsApp.',
      failed: 'Не удалось подтвердить отправку.',
      failedNote: 'Ваши данные сохранены в форме. Попробуйте ещё раз или отправьте их в WhatsApp.',
      failedRateLimit: 'Слишком много попыток. Подождите десять минут или напишите нам в WhatsApp.',
      failedValidation: 'Проверьте имя, email и описание проекта, затем попробуйте ещё раз.',
      serviceLabel: 'Выбранная услуга',
      clearService: 'Убрать выбор',
      retry: 'ПОПРОБОВАТЬ СНОВА',
      wa: 'ПРОДОЛЖИТЬ В WHATSAPP',
    },
    labels: ['ГЛАВНАЯ', 'РАБОТЫ', 'ЦЕНЫ', 'ФИЛЬМЫ', 'УСЛУГИ', 'КАК ЭТО УСТРОЕНО', 'ВОПРОСЫ', 'КОНТАКТ'],
    hero: {
      eyebrow: 'МАРКЕТИНГ НЕДВИЖИМОСТИ',
      title: ['Захотят', 'ещё до показа'],
      lede: 'Видео, фото и съёмка с дрона на Коста-дель-Соль. CRM для работы с заявками вашего агентства.',
      audience: 'Для агентов и застройщиков. Работаем из Марбельи.',
      cta: 'СМОТРЕТЬ ЦЕНЫ',
      cue: 'ВНИЗ',
    },
    services: {
      eyebrow: '04 — УСЛУГИ',
      title: ['Наши услуги', ''],
      lede: 'Фото, видео и съёмка с дрона для ваших объектов. Контент для соцсетей и CRM для работы с заявками.',
      rows: [
        {
          n: '01',
          t: 'Контент и соцсети',
          d: 'Reels, кампании и Stories: создаём и публикуем каждый месяц.',
        },
        {
          n: '02',
          t: 'Фотосъёмка',
          d: 'Профессиональные фото объектов. Готово за пять рабочих дней.',
        },
        {
          n: '03',
          t: 'Дрон и FPV',
          d: 'Виды с воздуха и FPV-тур по дому одним непрерывным пролётом.',
        },
        {
          n: '04',
          t: 'Визуализация',
          d: 'Изображения и видео будущего проекта по вашим чертежам.',
        },
        {
          n: '05',
          t: 'CRM для агентств',
          d: 'Объекты, лиды и привлечение клиентов, с ботом WhatsApp и звонками с ИИ.',
        },
      ],
    },
    works: {
      eyebrow: '01 — РАБОТЫ',
      title: ['Избранные проекты', ''],
      lede: 'Откройте любой: внутри кадры и задача, с которой пришёл клиент.',
      more: 'СМОТРЕТЬ ПРОЕКТ',
      items: [
        {
          alt: 'Вилла Мадрональ — участок и визуализация дома',
          t: 'Villa Madronal',
          k: 'Участок 121, своя работа',
          s: 'ВИЗУАЛИЗАЦИЯ',
          d: 'Пустой участок с воздуха, а затем дом, стоящий на нём — один неподвижный кадр от котлована до готового объёма.',
          caps: [
            'Разбивка на площадке',
            'Котлован готов',
            'Объём, та же камера',
            'Готовый дом, вечернее солнце',
          ],
        },
        {
          alt: 'Ворота гаража открываются ночью, машина освещена внутри',
          t: 'Villa Alfa',
          k: 'Марбелья',
          s: 'СЪЁМКА',
          d: 'Готовая резиденция в сумерках и ночью — открывающийся гараж с машиной внутри, лестница, террасы и подъезд, всё при доступном свете.',
          caps: [
            'Гараж открывается, машина в свете',
            'Лестница, скользящий свет',
            'Терраса в сумерках',
            'Подъезд, последний свет',
          ],
        },
        {
          alt: 'Вилла Альфа — интерьеры и террасы',
          t: 'Villa Alfa, интерьеры',
          k: 'Марбелья',
          s: 'СЪЁМКА',
          d: 'Проход по гостиной, спальням, спа и бассейну, смонтированный под тот свет, который дом получает на самом деле.',
          caps: ['Терраса, полдень', 'Гостиная', 'Главная спальня', 'Крытый бассейн'],
        },
        {
          alt: 'Белая яхта в море, вид с дрона, на носу девушка',
          t: 'Yacht REY',
          k: 'Пуэрто-Банус',
          s: 'ЯХТА',
          d: 'Ferretti 680 из Пуэрто-Бануса, снятая с воды и с воздуха: берег, нос на солнце, кильватерный след и открытое море.',
          caps: ['Выход от берега', 'На носу', 'В открытом море', 'След за кормой, с воздуха'],
        },
        {
          alt: 'Двое ведущих в светлой гостиной с ореховой стеной в новой квартире в Фуэнхироле',
          t: 'Apartments Fuengirola',
          k: 'Фуэнхирола',
          s: 'АПАРТАМЕНТЫ',
          d: 'Прогулка по новым апартаментам Pelit Marítimo в Фуэнхироле: вход, кухня, гостиная и терраса на крыше, с двумя людьми, которые их продают.',
          caps: ['Вход', 'Кухня', 'Гостиная', 'Терраса на крыше'],
        },
        {
          alt: 'Агент по недвижимости, снятый в современной вилле',
          t: 'Ricardo Ignacio',
          k: 'Марбелья',
          s: 'СЪЁМКА АГЕНТА',
          d: 'Персональный ролик для агента по недвижимости — агент, дом и его подача, уложенные в двадцать секунд.',
          caps: [
            'Подход, жёсткое полуденное солнце',
            'Проход по дому',
            'Терраса и бассейн',
            'Объект с воздуха',
          ],
        },
        {
          alt: 'Серебристый спорткар в заносе на смотровой площадке над морем',
          t: 'Mission S',
          k: 'Собственный концепт',
          s: 'КОНЦЕПТ-ФИЛЬМ',
          d: 'Спорткар в двух эпохах: первый собран вручную на лесопилке в 1948 году, его наследник сегодня едет по дороге над морем. Сделано с ИИ, от первого эскиза до последнего кадра с дрона.',
          caps: ['Первый эскиз, 1948', 'У лесопилки', 'Дорога над морем, сегодня', 'Сверху'],
        },
        {
          alt: 'Зелёное купе 1960-х на автосалоне после снятия чехла',
          t: 'La frizione',
          k: 'Собственный концепт',
          s: 'КОНЦЕПТ-ФИЛЬМ',
          d: 'Производителю тракторов советуют вернуться к тракторам, и он строит собственный автомобиль. От мастерской до автосалона 1964 года и той же дороги сегодня. Сделано с ИИ.',
          caps: ['Тракторный завод, 1963', 'Пробная поездка', 'Автосалон, 1964', 'Та же дорога, сегодня'],
        },
      ],
    },
    method: {
      eyebrow: 'ЧЕТЫРЕ ПРОХОДА',
      title: ['Как мы создаём', 'визуализацию'],
      steps: [
        {
          sn: '01',
          st: 'Приём материалов',
          sd: 'Собираем чертежи, обмеры, фотографии участка и спецификацию отделки. Моделирование начинается только после этого.',
        },
        {
          sn: '02',
          st: 'Объём',
          sd: 'Строим объём по вашим планам и присылаем на согласование. Пока вы не подтвердили — дальше не идём.',
        },
        {
          sn: '03',
          st: 'Свет и материалы',
          sd: 'Солнце ставим по реальным координатам и ориентации участка. Отделку — по вашей спецификации.',
        },
        {
          sn: '04',
          st: 'Сдача',
          sd: 'Передаём изображения и видео в форматах, согласованных в предложении, для выбранных каналов публикации.',
        },
      ],
    },
    contact: {
      eyebrow: '08 — КОНТАКТ',
      title: ['Обсудим контент', 'или CRM для агентства.'],
      meta: ['ЭЛЬДАР ХУСЕЙНОВ', 'МЕДИА ДЛЯ НЕДВИЖИМОСТИ', 'КОСТА-ДЕЛЬ-СОЛЬ'],
      waText: 'Здравствуйте! Пишу с сайта STOARI. Хочу узнать стоимость проекта на Коста-дель-Соль.',
      waLabel: 'Удобнее в WhatsApp? Напишите нам',
    },
    close: 'ЗАКРЫТЬ',
  },
}
