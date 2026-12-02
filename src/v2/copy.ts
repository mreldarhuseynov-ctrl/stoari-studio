import type { Lang } from '../content'

/**
 * Words for the second layout (an editorial one-pager: big type, a framed
 * hero film, a 3D work list, a dark services card and a scroll-driven reel).
 *
 * Everything that already exists in `content.ts`, `offer.ts` and `films.ts`
 * — prices, services, FAQ, projects, the form — is read from there, so the
 * two layouts can never quote different numbers. Only the new blocks live
 * here.
 *
 * Same rule as the rest of the site: every claim must be answerable with
 * "yes, here is the file". No client logos, no invented testimonials, no
 * statistics we cannot show. AI footage is always marked "AI".
 */

export type IconName =
  | 'house'
  | 'sofa'
  | 'drone'
  | 'fpv'
  | 'agent'
  | 'crane'
  | 'camera'
  | 'reel'
  | 'car'
  | 'yacht'

export type V2Copy = {
  descriptor: string
  nav: {
    work: string
    films: string
    services: string
    prices: string
    contact: string
    menu: string
    close: string
  }
  hero: {
    title: [string, string]
    label: string
    lead: string
    words: [string, string, string]
    services: [string, string, string, string]
    scroll: string
  }
  what: { label: string; title: string; items: { t: string; d: string; icon: IconName }[] }
  work: {
    title: [string, string]
    label: string
    text: string
    year: string
    hover: string
    all: string
    close: string
    start: string
  }
  why: {
    label: string
    title: string
    team: string
    chatLabel: string
    them: [string, string]
    us: [string, string]
    cta: string
    ctaButton: string
  }
  about: {
    label: string
    title: string
    paras: string[]
    quote: string
    author: string
    role: string
    button: string
  }
  services: {
    title: string
    /** Keyed by the row number in COPY.services.rows. */
    tags: Record<string, string[]>
    button: string
    keep: string
  }
  reel: { left: string; right: string; play: string }
  /** The first number is replaced by the live film count. */
  prices: { label: string; numbers: { n: number; d: string }[] }
  faq: { label: string; title: [string, string]; sub: string }
  /** `{n}` is replaced with the number of films in the catalogue. */
  films: { label: string; more: string; less: string }
  contact: {
    label: string
    title: [string, string]
    direct: string
    whatsapp: string
    call: string
    email: string
  }
  footer: { pages: string; follow: string; write: string; top: string; ai: string }
}

export const V2: Record<Lang, V2Copy> = {
  en: {
    descriptor: 'Real estate media · Marbella',
    nav: {
      work: 'Work',
      films: 'Films',
      services: 'Services',
      prices: 'Prices',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
    },
    hero: {
      title: ['We film the', 'impossible'],
      label: 'We are STOARI',
      lead: 'Filmed',
      words: ['through windows', 'over the sea', 'before it’s built'],
      services: ['Property films', 'FPV in one take', 'Drone & photo', 'AI visualisation'],
      scroll: 'Scroll to see it',
    },
    what: {
      label: 'STOARI',
      title: 'What we film',
      items: [
        { t: 'Villas', d: 'Tours and details', icon: 'house' },
        { t: 'Interiors', d: 'In natural light', icon: 'sofa' },
        { t: 'Drone', d: 'Over the sea', icon: 'drone' },
        { t: 'FPV', d: 'Through windows, one take', icon: 'fpv' },
        { t: 'Agents', d: 'Films with the agent', icon: 'agent' },
        { t: 'New builds', d: 'Before it’s built · AI', icon: 'crane' },
        { t: 'Photography', d: 'Villas and apartments', icon: 'camera' },
        { t: 'Social', d: 'Reels every month', icon: 'reel' },
        { t: 'Cars', d: 'Speed and detail', icon: 'car' },
        { t: 'Yachts', d: 'From the water and the air', icon: 'yacht' },
      ],
    },
    work: {
      title: ['Selected', 'Work'],
      label: 'Projects',
      text: 'Villas, marinas and houses that are not built yet. Open a project to see the frames and what the client needed.',
      year: '©26',
      hover: 'View project',
      all: 'All films',
      close: 'Close',
      start: 'Start a project',
    },
    why: {
      label: 'Why STOARI',
      title: 'The shot nobody else gets, from one small crew',
      team: 'Small crew, every tool in-house',
      chatLabel: 'On WhatsApp',
      them: ['Hi! Can you film our villa this week?', 'Could the FPV fly through the house?'],
      us: ['Yes. FPV inside, drone over the sea.', 'Ready to post in five working days.'],
      cta: 'Name the shot you think is impossible',
      ctaButton: 'Get in touch',
    },
    about: {
      label: 'About us',
      title: 'A real estate media studio in Marbella\u00a0— film, drone, FPV and AI under one roof',
      paras: [
        'A listing video shows the house. We film the reason to buy it.',
        'We shoot villas, apartments and new developments across the Costa del Sol: on camera, from the air and in one FPV flight through the house.',
        'What is not built yet, we show with AI, made from your plans. It is always labelled AI and never passed off as real footage.',
        'You talk to the people who film: one small crew from the first message to the last post.',
      ],
      quote: '“If a shot looks impossible, that is the one we want to film”',
      author: 'The STOARI team',
      role: 'Eldar, Robert and Artur',
      button: 'Start a project',
    },
    services: {
      title: 'Services',
      tags: {
        '01': ['Reels', 'Campaigns', 'Stories', 'Publishing', 'Copywriting'],
        '02': ['Villas', 'Apartments', 'Interiors', 'Five working days'],
        '03': ['Aerials', 'One-take FPV', 'Over the sea', '30–60 seconds'],
        '04': ['From your plans', 'Plot to house', 'Stills and film', 'Labelled AI'],
        '05': ['Properties', 'Leads', 'WhatsApp bot', 'AI calls'],
      },
      button: 'Get in touch',
      keep: 'Keep scrolling',
    },
    reel: { left: '©2026', right: 'Showreel', play: 'Play the showreel' },
    prices: {
      label: 'Prices',
      numbers: [
        { n: 15, d: 'Films on this page' },
        { n: 5, d: 'Working days from the shoot to delivery' },
        { n: 3, d: 'Ways to film the impossible' },
      ],
    },
    faq: { label: 'FAQ', title: ['Before', 'you ask'], sub: 'What clients ask before the first shoot' },
    films: { label: 'Films', more: 'All {n} films', less: 'Show fewer' },
    contact: {
      label: 'Contact',
      title: ['Let’s film', 'the impossible'],
      direct: 'Or write directly',
      whatsapp: 'WhatsApp',
      call: 'Call',
      email: 'Email',
    },
    footer: {
      pages: 'Pages',
      follow: 'Follow',
      write: 'Write to us',
      top: 'Back to top',
      ai: 'Footage marked AI is generated digitally. Everything else is filmed for real.',
    },
  },

  es: {
    descriptor: 'Medios inmobiliarios · Marbella',
    nav: {
      work: 'Trabajos',
      films: 'Vídeos',
      services: 'Servicios',
      prices: 'Precios',
      contact: 'Contacto',
      menu: 'Menú',
      close: 'Cerrar',
    },
    hero: {
      title: ['Filmamos', 'lo imposible'],
      label: 'Somos STOARI',
      lead: 'Filmado',
      words: ['a través de ventanas', 'sobre el mar', 'antes de construirse'],
      services: ['Vídeo inmobiliario', 'FPV en una toma', 'Dron y foto', 'Visualización IA'],
      scroll: 'Desliza para verlo',
    },
    what: {
      label: 'STOARI',
      title: 'Lo que filmamos',
      items: [
        { t: 'Villas', d: 'Recorridos y detalles', icon: 'house' },
        { t: 'Interiores', d: 'Con luz natural', icon: 'sofa' },
        { t: 'Dron', d: 'Sobre el mar', icon: 'drone' },
        { t: 'FPV', d: 'Entre ventanas, en una toma', icon: 'fpv' },
        { t: 'Agentes', d: 'Vídeos con el agente', icon: 'agent' },
        { t: 'Obra nueva', d: 'Antes de construirse · AI', icon: 'crane' },
        { t: 'Fotografía', d: 'Villas y apartamentos', icon: 'camera' },
        { t: 'Redes', d: 'Reels cada mes', icon: 'reel' },
        { t: 'Coches', d: 'Velocidad y detalle', icon: 'car' },
        { t: 'Yates', d: 'Desde el agua y el aire', icon: 'yacht' },
      ],
    },
    work: {
      title: ['Trabajos', 'elegidos'],
      label: 'Proyectos',
      text: 'Villas, puertos y casas que aún no existen. Abre un proyecto para ver los fotogramas y lo que necesitaba el cliente.',
      year: '©26',
      hover: 'Ver proyecto',
      all: 'Todos los vídeos',
      close: 'Cerrar',
      start: 'Empezar un proyecto',
    },
    why: {
      label: 'Por qué STOARI',
      title: 'La toma que nadie más consigue, de un equipo pequeño',
      team: 'Equipo pequeño, todo en casa',
      chatLabel: 'Por WhatsApp',
      them: ['¡Hola! ¿Podéis grabar nuestra villa esta semana?', '¿El FPV puede volar por dentro de la casa?'],
      us: ['Sí. FPV por dentro y dron sobre el mar.', 'Listo para publicar en cinco días laborables.'],
      cta: 'Dinos qué toma crees que es imposible',
      ctaButton: 'Escríbenos',
    },
    about: {
      label: 'Sobre nosotros',
      title: 'Un estudio de medios inmobiliarios en Marbella\u00a0— vídeo, dron, FPV e IA bajo un mismo techo',
      paras: [
        'Un vídeo de anuncio enseña la casa. Nosotros filmamos la razón para comprarla.',
        'Grabamos villas, apartamentos y obra nueva en toda la Costa del Sol: con cámara, desde el aire y en un solo vuelo FPV por la casa.',
        'Lo que aún no está construido lo mostramos con IA, a partir de tus planos. Siempre lleva la etiqueta AI y nunca se presenta como grabación real.',
        'Hablas con quienes graban: un equipo pequeño del primer mensaje a la última publicación.',
      ],
      quote: '“Si una toma parece imposible, es la que queremos filmar”',
      author: 'Equipo STOARI',
      role: 'Eldar, Robert y Artur',
      button: 'Empezar un proyecto',
    },
    services: {
      title: 'Servicios',
      tags: {
        '01': ['Reels', 'Campañas', 'Stories', 'Publicación', 'Textos'],
        '02': ['Villas', 'Apartamentos', 'Interiores', 'Cinco días laborables'],
        '03': ['Aéreas', 'FPV en una toma', 'Sobre el mar', '30–60 segundos'],
        '04': ['A partir de planos', 'De la parcela a la casa', 'Imágenes y vídeo', 'Etiqueta AI'],
        '05': ['Inmuebles', 'Leads', 'Bot de WhatsApp', 'Llamadas con IA'],
      },
      button: 'Escríbenos',
      keep: 'Sigue bajando',
    },
    reel: { left: '©2026', right: 'Showreel', play: 'Ver el showreel' },
    prices: {
      label: 'Precios',
      numbers: [
        { n: 15, d: 'Vídeos en esta página' },
        { n: 5, d: 'Días laborables del rodaje a la entrega' },
        { n: 3, d: 'Formas de filmar lo imposible' },
      ],
    },
    faq: {
      label: 'Preguntas',
      title: ['Antes de', 'que preguntes'],
      sub: 'Lo que preguntan los clientes antes del primer rodaje',
    },
    films: { label: 'Vídeos', more: 'Los {n} vídeos', less: 'Ver menos' },
    contact: {
      label: 'Contacto',
      title: ['Filmemos', 'lo imposible'],
      direct: 'O escríbenos directamente',
      whatsapp: 'WhatsApp',
      call: 'Llamar',
      email: 'Email',
    },
    footer: {
      pages: 'Páginas',
      follow: 'Síguenos',
      write: 'Escríbenos',
      top: 'Volver arriba',
      ai: 'Las imágenes marcadas AI están generadas digitalmente. Todo lo demás está grabado de verdad.',
    },
  },

  ru: {
    descriptor: 'Медиа для недвижимости · Марбелья',
    nav: {
      work: 'Работы',
      films: 'Фильмы',
      services: 'Услуги',
      prices: 'Цены',
      contact: 'Контакты',
      menu: 'Меню',
      close: 'Закрыть',
    },
    hero: {
      title: ['Снимаем', 'невозможное'],
      label: 'Мы\u00a0— STOARI',
      lead: 'Снято',
      words: ['сквозь окна', 'над морем', 'до того, как построено'],
      services: ['Фильмы о недвижимости', 'FPV одним дублем', 'Дрон и фото', 'ИИ-визуализация'],
      scroll: 'Листайте вниз',
    },
    what: {
      label: 'STOARI',
      title: 'Что мы снимаем',
      items: [
        { t: 'Виллы', d: 'Туры и детали', icon: 'house' },
        { t: 'Интерьеры', d: 'При дневном свете', icon: 'sofa' },
        { t: 'Дрон', d: 'Над морем', icon: 'drone' },
        { t: 'FPV', d: 'Сквозь окна, одним дублем', icon: 'fpv' },
        { t: 'Агенты', d: 'Фильмы с агентом', icon: 'agent' },
        { t: 'Новостройки', d: 'До того, как построено · AI', icon: 'crane' },
        { t: 'Фото', d: 'Виллы и апартаменты', icon: 'camera' },
        { t: 'Соцсети', d: 'Рилсы каждый месяц', icon: 'reel' },
        { t: 'Машины', d: 'Скорость и детали', icon: 'car' },
        { t: 'Яхты', d: 'С воды и с воздуха', icon: 'yacht' },
      ],
    },
    work: {
      title: ['Избранные', 'работы'],
      label: 'Проекты',
      text: 'Виллы, марины и дома, которых ещё нет. Откройте проект, чтобы увидеть кадры и задачу клиента.',
      year: '©26',
      hover: 'Смотреть',
      all: 'Все фильмы',
      close: 'Закрыть',
      start: 'Начать проект',
    },
    why: {
      label: 'Почему STOARI',
      title: 'Кадр, который не снимет никто другой,\u00a0— от одной небольшой команды',
      team: 'Небольшая команда, всё своё',
      chatLabel: 'В WhatsApp',
      them: ['Здравствуйте! Снимете нашу виллу на этой неделе?', 'А FPV может пролететь через дом?'],
      us: ['Да. FPV внутри, дрон над морем.', 'Готово к публикации через пять рабочих дней.'],
      cta: 'Назовите кадр, который считаете невозможным',
      ctaButton: 'Написать нам',
    },
    about: {
      label: 'О нас',
      title: 'Студия медиа для недвижимости в Марбелье\u00a0— кино, дрон, FPV и ИИ под одной крышей',
      paras: [
        'Видео для объявления показывает дом. Мы снимаем причину его купить.',
        'Снимаем виллы, апартаменты и новостройки по всему Коста-дель-Соль: на камеру, с воздуха и одним FPV-пролётом через дом.',
        'То, что ещё не построено, показываем с помощью ИИ по вашим чертежам. Такие кадры всегда помечены AI, и мы никогда не выдаём их за съёмку.',
        'Вы говорите с теми, кто снимает: одна небольшая команда от первого сообщения до последнего поста.',
      ],
      quote: '«Если кадр кажется невозможным\u00a0— именно его мы и хотим снять»',
      author: 'Команда STOARI',
      role: 'Эльдар, Роберт и Артур',
      button: 'Начать проект',
    },
    services: {
      title: 'Услуги',
      tags: {
        '01': ['Рилсы', 'Кампании', 'Сторис', 'Публикация', 'Тексты'],
        '02': ['Виллы', 'Апартаменты', 'Интерьеры', 'Пять рабочих дней'],
        '03': ['Аэросъёмка', 'FPV одним дублем', 'Над морем', '30–60 секунд'],
        '04': ['По вашим чертежам', 'От участка до дома', 'Кадры и видео', 'Метка AI'],
        '05': ['Объекты', 'Лиды', 'WhatsApp-бот', 'ИИ-звонки'],
      },
      button: 'Написать нам',
      keep: 'Листайте дальше',
    },
    reel: { left: '©2026', right: 'Шоурил', play: 'Смотреть шоурил' },
    prices: {
      label: 'Цены',
      numbers: [
        { n: 15, d: 'фильмов на этой странице' },
        { n: 5, d: 'рабочих дней от съёмки до сдачи' },
        { n: 3, d: 'способа снять невозможное' },
      ],
    },
    faq: {
      label: 'Вопросы',
      title: ['Прежде чем', 'вы спросите'],
      sub: 'О чём клиенты спрашивают перед первой съёмкой',
    },
    films: { label: 'Фильмы', more: 'Все {n} фильмов', less: 'Свернуть' },
    contact: {
      label: 'Контакты',
      title: ['Снимем', 'невозможное'],
      direct: 'Или напишите напрямую',
      whatsapp: 'WhatsApp',
      call: 'Позвонить',
      email: 'Почта',
    },
    footer: {
      pages: 'Страницы',
      follow: 'Мы в соцсетях',
      write: 'Написать нам',
      top: 'Наверх',
      ai: 'Кадры с меткой AI созданы цифровым способом. Всё остальное снято по-настоящему.',
    },
  },
}
