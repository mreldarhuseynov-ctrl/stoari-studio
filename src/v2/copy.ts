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
 * statistics we cannot show. No "AI" label anywhere on the site, footer
 * included (Eldar, 3 Dec 2026).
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
  what: {
    label: string
    title: string
    items: { t: string; d: string; icon: IconName }[]
    /** The four sectors in words a search engine and a buyer both read. */
    sectors: { t: string; d: string }[]
  }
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
  footer: { pages: string; guides: string; follow: string; write: string; top: string }
}

export const V2: Record<Lang, V2Copy> = {
  en: {
    descriptor: 'Media agency for luxury brands in Marbella',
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
      label: 'Media agency for luxury brands',
      lead: 'Filmed',
      words: ['through windows', 'over the sea', 'before it’s built'],
      services: ['Villas & property', 'Supercars', 'Yachts', 'Luxury brands'],
      scroll: 'Scroll to see it',
    },
    what: {
      label: 'STOARI',
      title: 'What we film',
      items: [
        { t: 'Villas', d: 'Tours and details', icon: 'house' },
        { t: 'Cars', d: 'Speed and detail', icon: 'car' },
        { t: 'Yachts', d: 'From the water and the air', icon: 'yacht' },
        { t: 'Interiors', d: 'In natural light', icon: 'sofa' },
        { t: 'Drone', d: 'Over the sea', icon: 'drone' },
        { t: 'FPV', d: 'Through windows, one take', icon: 'fpv' },
        { t: 'Agents', d: 'Films with the agent', icon: 'agent' },
        { t: 'New builds', d: 'Before it’s built', icon: 'crane' },
        { t: 'Photography', d: 'Villas and apartments', icon: 'camera' },
        { t: 'Social', d: 'Reels every month', icon: 'reel' },
      ],
      sectors: [
        { t: 'Luxury real estate', d: 'Films, photography, drone and FPV for villas, new developments and the agencies that sell them.' },
        { t: 'Supercars', d: 'Films for dealers, collectors and car brands, on the road and from the air.' },
        { t: 'Yachts', d: 'The yacht from the water and from the air, in Puerto Banús and along the coast.' },
        { t: 'Luxury brands', d: 'Brand films, campaigns and social content that lift how a brand is seen, and films made with AI when a shot cannot be filmed.' },
      ],
    },
    work: {
      title: ['Selected', 'Work'],
      label: 'Projects',
      text: 'Villas, supercars, FPV flights and houses that are not built yet. Open a project to see the frames and what the client needed.',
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
      title: 'A media agency in Marbella for luxury brands: villas, supercars, yachts and the companies that sell them',
      paras: [
        'We film what makes someone want that villa, that car or that yacht.',
        'We work across the Costa del Sol with camera, drone and FPV, which flies through the house in one take.',
        'What is not built yet, we show with AI, made from your plans.',
        'There are three of us, and you always talk to the person who films.',
      ],
      quote: '"If a shot looks impossible, that is the one we want to film"',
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
        '04': ['From your plans', 'Plot to house', 'Stills and film'],
        '05': ['Properties', 'Leads', 'WhatsApp bot', 'AI calls'],
      },
      button: 'Get in touch',
      keep: 'Keep scrolling',
    },
    reel: { left: '©2026', right: 'Showreel', play: 'Play the showreel' },
    prices: {
      label: 'Prices',
      numbers: [
        { n: 22, d: 'Films on this page' },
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
      guides: 'Guides',
      follow: 'Follow',
      write: 'Write to us',
      top: 'Back to top',
    },
  },

  es: {
    descriptor: 'Agencia de medios para marcas de lujo en Marbella',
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
      label: 'Agencia de medios para marcas de lujo',
      lead: 'Filmado',
      words: ['a través de ventanas', 'sobre el mar', 'antes de construirse'],
      services: ['Villas e inmuebles', 'Superdeportivos', 'Yates', 'Marcas de lujo'],
      scroll: 'Desliza para verlo',
    },
    what: {
      label: 'STOARI',
      title: 'Lo que filmamos',
      items: [
        { t: 'Villas', d: 'Recorridos y detalles', icon: 'house' },
        { t: 'Coches', d: 'Velocidad y detalle', icon: 'car' },
        { t: 'Yates', d: 'Desde el agua y el aire', icon: 'yacht' },
        { t: 'Interiores', d: 'Con luz natural', icon: 'sofa' },
        { t: 'Dron', d: 'Sobre el mar', icon: 'drone' },
        { t: 'FPV', d: 'Entre ventanas, en una toma', icon: 'fpv' },
        { t: 'Agentes', d: 'Vídeos con el agente', icon: 'agent' },
        { t: 'Obra nueva', d: 'Antes de construirse', icon: 'crane' },
        { t: 'Fotografía', d: 'Villas y apartamentos', icon: 'camera' },
        { t: 'Redes', d: 'Reels cada mes', icon: 'reel' },
      ],
      sectors: [
        { t: 'Inmobiliaria de lujo', d: 'Vídeo, fotografía, dron y FPV para villas, obra nueva y las agencias que las venden.' },
        { t: 'Superdeportivos', d: 'Vídeos para concesionarios, coleccionistas y marcas de coches, en carretera y desde el aire.' },
        { t: 'Yates', d: 'El yate desde el agua y desde el aire, en Puerto Banús y en toda la costa.' },
        { t: 'Marcas de lujo', d: 'Vídeos de marca, campañas y contenido para redes que suben la percepción de una marca, y vídeos con IA cuando una toma no se puede rodar.' },
      ],
    },
    work: {
      title: ['Trabajos', 'elegidos'],
      label: 'Proyectos',
      text: 'Villas, superdeportivos, vuelos FPV y casas que aún no existen. Abre un proyecto para ver los fotogramas y lo que necesitaba el cliente.',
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
      title: 'Una agencia de medios en Marbella para marcas de lujo: villas, superdeportivos, yates y las empresas que los venden',
      paras: [
        'Grabamos lo que hace que alguien quiera esa villa, ese coche o ese yate.',
        'Trabajamos en toda la Costa del Sol con cámara, dron y FPV, que recorre la casa en un solo vuelo.',
        'Lo que aún no está construido lo mostramos con IA, a partir de tus planos.',
        'Somos tres, y hablas siempre con quien graba.',
      ],
      quote: '«Si una toma parece imposible, es la que queremos filmar»',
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
        '04': ['A partir de planos', 'De la parcela a la casa', 'Imágenes y vídeo'],
        '05': ['Inmuebles', 'Contactos', 'Bot de WhatsApp', 'Llamadas con IA'],
      },
      button: 'Escríbenos',
      keep: 'Sigue bajando',
    },
    reel: { left: '©2026', right: 'Showreel', play: 'Ver el showreel' },
    prices: {
      label: 'Precios',
      numbers: [
        { n: 22, d: 'Vídeos en esta página' },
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
      guides: 'Guías',
      follow: 'Síguenos',
      write: 'Escríbenos',
      top: 'Volver arriba',
    },
  },

  ru: {
    descriptor: 'Медиаагентство для люксовых брендов в Марбелье',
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
      label: 'Медиаагентство для люксовых брендов',
      lead: 'Снято',
      words: ['сквозь окна', 'над морем', 'до того, как построено'],
      services: ['Виллы и недвижимость', 'Суперкары', 'Яхты', 'Люксовые бренды'],
      scroll: 'Листайте вниз',
    },
    what: {
      label: 'STOARI',
      title: 'Что мы снимаем',
      items: [
        { t: 'Виллы', d: 'Туры и детали', icon: 'house' },
        { t: 'Машины', d: 'Скорость и детали', icon: 'car' },
        { t: 'Яхты', d: 'С воды и с воздуха', icon: 'yacht' },
        { t: 'Интерьеры', d: 'При дневном свете', icon: 'sofa' },
        { t: 'Дрон', d: 'Над морем', icon: 'drone' },
        { t: 'FPV', d: 'Сквозь окна, одним дублем', icon: 'fpv' },
        { t: 'Агенты', d: 'Фильмы с агентом', icon: 'agent' },
        { t: 'Новостройки', d: 'До того, как построено', icon: 'crane' },
        { t: 'Фото', d: 'Виллы и апартаменты', icon: 'camera' },
        { t: 'Соцсети', d: 'Рилсы каждый месяц', icon: 'reel' },
      ],
      sectors: [
        { t: 'Элитная недвижимость', d: 'Видео, фото, дрон и FPV для вилл, новостроек и агентств, которые их продают.' },
        { t: 'Суперкары', d: 'Ролики для дилеров, коллекционеров и автомобильных брендов, на дороге и с воздуха.' },
        { t: 'Яхты', d: 'Яхта с воды и с воздуха, в Пуэрто-Банусе и вдоль всего побережья.' },
        { t: 'Люксовые бренды', d: 'Имиджевые фильмы, кампании и контент для соцсетей, которые поднимают восприятие бренда, и фильмы с ИИ, когда кадр невозможно снять.' },
      ],
    },
    work: {
      title: ['Избранные', 'работы'],
      label: 'Проекты',
      text: 'Виллы, суперкары, FPV-полёты и дома, которых ещё нет. Откройте проект, чтобы увидеть кадры и задачу клиента.',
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
      title: 'Медиаагентство в Марбелье для люксовых брендов: виллы, суперкары, яхты и компании, которые их продают',
      paras: [
        'Мы снимаем то, из-за чего человек захочет именно эту виллу, машину или яхту.',
        'Работаем по всему побережью Коста-дель-Соль с камерой, дроном и FPV, который пролетает через дом одним дублем.',
        'То, что ещё не построено, показываем с помощью ИИ по вашим чертежам.',
        'Нас трое, и вы всегда говорите с тем, кто снимает.',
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
        '04': ['По вашим чертежам', 'От участка до дома', 'Кадры и видео'],
        '05': ['Объекты', 'Лиды', 'WhatsApp-бот', 'ИИ-звонки'],
      },
      button: 'Написать нам',
      keep: 'Листайте дальше',
    },
    reel: { left: '©2026', right: 'Шоурил', play: 'Смотреть шоурил' },
    prices: {
      label: 'Цены',
      numbers: [
        { n: 22, d: 'фильмов на этой странице' },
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
      guides: 'Гиды',
      follow: 'Мы в соцсетях',
      write: 'Написать нам',
      top: 'Наверх',
    },
  },
}
