import type { Lang } from './content'

/**
 * One page per luxury sector and language (scripts/prerender-pages.mjs builds
 * them as static HTML). Prices, steps and the common questions come from
 * offer.ts; films from films.ts. Nothing here may promise more than the main
 * page does: no clients, numbers or permits we cannot show.
 */
export type SectorId = 'real-estate' | 'cars' | 'yachts' | 'brands'

export type SectorCopy = {
  /** Page <title> and search description. */
  title: string
  description: string
  /** Short name for links, menus and the breadcrumb. */
  name: string
  h1: string
  /** Answer first: what, where, for whom. */
  lead: string
  doesTitle: string
  does: string[]
  filmsTitle: string
  faq: { q: string; a: string }[]
}

export type Sector = {
  id: SectorId
  slug: Record<Lang, string>
  /** Films from films.ts, in the order shown. */
  films: string[]
  /** The looping film beside the heading, when the first film's preview does not show the sector. */
  hero?: { src: string; poster: string }
  copy: Record<Lang, SectorCopy>
}

export const SECTORS: Sector[] = [
  {
    id: 'real-estate',
    slug: { es: 'video-inmobiliario-lujo-marbella', en: 'luxury-real-estate-video-marbella', ru: 'video-elitnoy-nedvizhimosti-marbella' },
    films: ['villa-nora', 'villa-alfa-tour', 'fuengirola-1', 'fuengirola-2', 'fpv-villa', 'puente-romano', 'villa-hd', 'project-3', 'villa-desde-el-plano'],
    copy: {
      es: {
        title: 'Vídeo inmobiliario de lujo en Marbella | STOARI',
        description: 'Vídeo, fotografía, dron y FPV para villas y obra nueva de lujo en Marbella y la Costa del Sol. Entrega en cinco días laborables y precios en la página.',
        name: 'Inmobiliaria de lujo',
        h1: 'Vídeo inmobiliario de lujo en Marbella',
        lead: 'Grabamos villas, apartamentos y obra nueva de lujo en Marbella y en toda la Costa del Sol, con cámara, dron y FPV, y hacemos la fotografía profesional del anuncio. Si la casa todavía no existe, la mostramos con IA a partir de los planos. El material llega en cinco días laborables, listo para el anuncio y para las redes.',
        doesTitle: 'Qué grabamos',
        does: [
          'El recorrido completo de la propiedad, de día y de noche',
          'Un vuelo FPV que atraviesa la casa en una sola toma',
          'La parcela, la piscina y las vistas al mar desde el dron',
          'Fotografía profesional de interiores y exteriores',
          'La casa que aún no está construida, con IA y desde tus planos',
          'Reels verticales con el agente para Instagram y TikTok',
        ],
        filmsTitle: 'Villas que hemos grabado',
        faq: [
          { q: '¿Grabáis casas que todavía no están construidas?', a: 'Sí. Con los planos levantamos la casa sobre la parcela con IA, con la luz real del sitio, para venderla antes de terminarla.' },
          { q: '¿Qué conviene más, dron o FPV?', a: 'El dron enseña la parcela, la zona y las vistas. El FPV entra por una ventana y recorre la casa en una toma. En una villa grande solemos hacer los dos.' },
        ],
      },
      en: {
        title: 'Luxury Real Estate Video in Marbella | STOARI',
        description: 'Film, photography, drone and FPV for luxury villas and new developments in Marbella and the Costa del Sol. Delivered in five working days, prices on the page.',
        name: 'Luxury real estate',
        h1: 'Luxury real estate video in Marbella',
        lead: 'We film luxury villas, apartments and new developments in Marbella and across the Costa del Sol with camera, drone and FPV, and take the professional photographs for the listing. If the house is not built yet, we show it with AI from the plans. The material arrives in five working days, ready for the listing and for social media.',
        doesTitle: 'What we film',
        does: [
          'The full tour of the property, by day and by night',
          'One FPV flight through the house in a single take',
          'The plot, the pool and the sea views from the drone',
          'Professional photography of interiors and exteriors',
          'The house that is not built yet, with AI and from your plans',
          'Vertical reels with the agent for Instagram and TikTok',
        ],
        filmsTitle: 'Villas we have filmed',
        faq: [
          { q: 'Do you film houses that are not built yet?', a: 'Yes. From the plans we raise the house on its plot with AI, in the real light of the site, so it can be sold before it is finished.' },
          { q: 'Drone or FPV?', a: 'The drone shows the plot, the area and the views. FPV flies in through a window and through the house in one take. For a large villa we usually do both.' },
        ],
      },
      ru: {
        title: 'Видеосъёмка элитной недвижимости в Марбелье | STOARI',
        description: 'Видео, фото, дрон и FPV для элитных вилл и новостроек в Марбелье и на Коста-дель-Соль. Готово за пять рабочих дней, цены на странице.',
        name: 'Элитная недвижимость',
        h1: 'Видеосъёмка элитной недвижимости в Марбелье',
        lead: 'Снимаем элитные виллы, апартаменты и новостройки в Марбелье и по всему Коста-дель-Соль: камера, дрон и FPV, плюс профессиональные фотографии для объявления. Если дом ещё не построен, показываем его с помощью ИИ по чертежам. Материал готов за пять рабочих дней, для объявления и для соцсетей.',
        doesTitle: 'Что мы снимаем',
        does: [
          'Полный тур по объекту, днём и вечером',
          'FPV-пролёт через весь дом одним дублем',
          'Участок, бассейн и вид на море с дрона',
          'Профессиональные фото интерьеров и экстерьеров',
          'Дом, которого ещё нет, с помощью ИИ по вашим чертежам',
          'Вертикальные ролики с агентом для Instagram и TikTok',
        ],
        filmsTitle: 'Виллы, которые мы сняли',
        faq: [
          { q: 'Вы снимаете дома, которые ещё не построены?', a: 'Да. По чертежам мы ставим дом на участок с помощью ИИ, при реальном освещении места, чтобы продать его до окончания стройки.' },
          { q: 'Что лучше, дрон или FPV?', a: 'Дрон показывает участок, район и виды. FPV влетает в окно и проходит через дом одним дублем. Для большой виллы обычно делаем и то, и другое.' },
        ],
      },
    },
  },
  {
    id: 'yachts',
    slug: { es: 'video-yates-marbella', en: 'yacht-video-marbella', ru: 'video-yakht-marbella' },
    films: ['yacht-rey', 'lina-marina', 'marbella-reel'],
    // La Concha with yachts crossing, the opening of the main page.
    hero: { src: '/v2/hero-concha-loop.mp4', poster: '/v2/hero-concha-poster.jpg' },
    copy: {
      es: {
        title: 'Vídeo de yates en Marbella y Puerto Banús | STOARI',
        description: 'Vídeo, fotografía y dron para yates en Puerto Banús y la Costa del Sol, para venta, chárter y redes sociales. Precios en la página.',
        name: 'Yates',
        h1: 'Vídeo de yates en Marbella y Puerto Banús',
        lead: 'Grabamos yates para venta, chárter y redes sociales en Puerto Banús y a lo largo de la Costa del Sol: el barco navegando desde el aire, la cubierta, los interiores y la vida a bordo. Lo hace el mismo equipo que graba villas de lujo, con cámara, dron y FPV.',
        doesTitle: 'Qué grabamos',
        does: [
          'El yate navegando, desde el dron',
          'Cubierta, salones y camarotes con luz natural',
          'Fotografía para el anuncio de venta o de chárter',
          'Reels de la vida a bordo para Instagram',
          'El yate amarrado en Puerto Banús, al atardecer',
        ],
        filmsTitle: 'Trabajos relacionados',
        faq: [
          { q: '¿Se puede volar el dron en Puerto Banús?', a: 'El puerto y parte de la costa tienen restricciones para drones. Antes del rodaje miramos dónde se puede volar; donde no se puede, grabamos desde el muelle o desde el agua.' },
          { q: '¿Grabáis también yates para chárter?', a: 'Sí. Para chárter suele bastar un vídeo corto del barco navegando, la cubierta y los camarotes, y las fotos para la ficha.' },
        ],
      },
      en: {
        title: 'Yacht Video Production in Marbella & Puerto Banús | STOARI',
        description: 'Film, photography and drone for yachts in Puerto Banús and on the Costa del Sol, for sale, charter and social media. Prices on the page.',
        name: 'Yachts',
        h1: 'Yacht video in Marbella and Puerto Banús',
        lead: 'We film yachts for sale, charter and social media in Puerto Banús and along the Costa del Sol: the boat under way from the air, the deck, the interiors and life on board. The same crew that films luxury villas, with camera, drone and FPV.',
        doesTitle: 'What we film',
        does: [
          'The yacht under way, from the drone',
          'Deck, saloons and cabins in natural light',
          'Photography for the sale or charter listing',
          'Reels of life on board for Instagram',
          'The yacht moored in Puerto Banús at sunset',
        ],
        filmsTitle: 'Related work',
        faq: [
          { q: 'Can the drone fly in Puerto Banús?', a: 'The port and parts of the coast have drone restrictions. Before the shoot we check where flying is allowed; where it is not, we film from the quay or from the water.' },
          { q: 'Do you film charter yachts too?', a: 'Yes. For charter a short film of the boat under way, the deck and the cabins, plus the photographs for the listing, is usually enough.' },
        ],
      },
      ru: {
        title: 'Видеосъёмка яхт в Марбелье и Пуэрто-Банусе | STOARI',
        description: 'Видео, фото и дрон для яхт в Пуэрто-Банусе и на Коста-дель-Соль: для продажи, чартера и соцсетей. Цены на странице.',
        name: 'Яхты',
        h1: 'Видеосъёмка яхт в Марбелье и Пуэрто-Банусе',
        lead: 'Снимаем яхты для продажи, чартера и соцсетей в Пуэрто-Банусе и вдоль Коста-дель-Соль: яхта на ходу с воздуха, палуба, интерьеры и жизнь на борту. Это та же команда, что снимает элитные виллы, с камерой, дроном и FPV.',
        doesTitle: 'Что мы снимаем',
        does: [
          'Яхта на ходу, с дрона',
          'Палуба, салоны и каюты при естественном свете',
          'Фото для объявления о продаже или чартере',
          'Ролики о жизни на борту для Instagram',
          'Яхта у причала в Пуэрто-Банусе на закате',
        ],
        filmsTitle: 'Похожие работы',
        faq: [
          { q: 'Можно ли летать на дроне в Пуэрто-Банусе?', a: 'В порту и на части побережья есть ограничения для дронов. Перед съёмкой мы проверяем, где можно летать; где нельзя, снимаем с причала или с воды.' },
          { q: 'Вы снимаете чартерные яхты?', a: 'Да. Для чартера обычно хватает короткого ролика: яхта на ходу, палуба, каюты, и фотографий для карточки.' },
        ],
      },
    },
  },
  {
    id: 'cars',
    slug: { es: 'video-coches-lujo-marbella', en: 'supercar-video-marbella', ru: 'video-superkarov-marbella' },
    films: ['la-frizione', 'de-1948-a-hoy', 'la-entrega', 'roadster', 'revuelto-nieve'],
    // The Mission S sliding on the gravel above the sea, the first work card.
    hero: { src: '/v2/card-07-wide.mp4?v=20261206', poster: '/v2/card-07-wide.webp?v=20261206' },
    copy: {
      es: {
        title: 'Vídeo de coches de lujo y superdeportivos en Marbella | STOARI',
        description: 'Vídeos para concesionarios, coleccionistas y marcas de coches en Marbella: el coche en carretera, con dron y en películas con IA.',
        name: 'Superdeportivos',
        h1: 'Vídeo de coches de lujo y superdeportivos en Marbella',
        lead: 'Hacemos vídeos de coches para concesionarios, coleccionistas y marcas en Marbella y la Costa del Sol: el coche en carretera, desde el aire y en detalle. Cuando la historia pide algo que no se puede rodar, como un taller de 1948 o un salón del automóvil de 1964, la contamos con IA.',
        doesTitle: 'Qué hacemos',
        does: [
          'El coche en carretera y desde el aire',
          'Los detalles: faros, interior, motor y materiales',
          'Entregas de llaves y presentaciones para clientes',
          'Películas de marca con IA sobre la historia de un modelo',
          'Reels verticales para las redes del concesionario',
        ],
        filmsTitle: 'Películas de coches',
        faq: [
          { q: '¿Qué necesitáis para grabar un coche?', a: 'El coche limpio, las llaves y una franja horaria. Nosotros proponemos la carretera, la hora y la luz.' },
          { q: '¿Las películas con IA sirven para una marca real?', a: 'Sí, para contar la historia de un modelo o de una casa. Las escenas de otra época se hacen con IA y los planos de hoy pueden ser reales.' },
        ],
      },
      en: {
        title: 'Supercar & Luxury Car Video in Marbella | STOARI',
        description: 'Films for dealers, collectors and car brands in Marbella: the car on the road, from the air and in AI films.',
        name: 'Supercars',
        h1: 'Supercar and luxury car video in Marbella',
        lead: 'We make car films for dealers, collectors and brands in Marbella and on the Costa del Sol: the car on the road, from the air and in detail. When the story needs something that cannot be filmed, like a 1948 workshop or a 1964 motor show, we tell it with AI.',
        doesTitle: 'What we make',
        does: [
          'The car on the road and from the air',
          'The details: lights, interior, engine and materials',
          'Key handovers and client presentations',
          'Brand films with AI about the history of a model',
          'Vertical reels for the dealer’s social media',
        ],
        filmsTitle: 'Car films',
        faq: [
          { q: 'What do you need to film a car?', a: 'The car clean, the keys and a time slot. We suggest the road, the hour and the light.' },
          { q: 'Do AI films work for a real brand?', a: 'Yes, to tell the story of a model or a marque. Scenes from another era are made with AI and today’s shots can be real.' },
        ],
      },
      ru: {
        title: 'Видеосъёмка суперкаров и люксовых автомобилей в Марбелье | STOARI',
        description: 'Ролики для дилеров, коллекционеров и автомобильных брендов в Марбелье: машина на дороге, с дрона и в фильмах с ИИ.',
        name: 'Суперкары',
        h1: 'Видеосъёмка суперкаров и люксовых автомобилей в Марбелье',
        lead: 'Снимаем автомобили для дилеров, коллекционеров и брендов в Марбелье и на Коста-дель-Соль: машина на дороге, с воздуха и в деталях. Если история требует того, что нельзя снять, например мастерскую 1948 года или автосалон 1964-го, мы рассказываем её с помощью ИИ.',
        doesTitle: 'Что мы делаем',
        does: [
          'Машина на дороге и с воздуха',
          'Детали: фары, салон, мотор и материалы',
          'Передача ключей и презентации для клиентов',
          'Имиджевые фильмы с ИИ об истории модели',
          'Вертикальные ролики для соцсетей дилера',
        ],
        filmsTitle: 'Фильмы об автомобилях',
        faq: [
          { q: 'Что нужно для съёмки машины?', a: 'Чистая машина, ключи и время. Дорогу, час и свет предлагаем мы.' },
          { q: 'Подходят ли фильмы с ИИ для настоящего бренда?', a: 'Да, чтобы рассказать историю модели или марки. Сцены другой эпохи делаются с ИИ, а сегодняшние кадры могут быть настоящими.' },
        ],
      },
    },
  },
  {
    id: 'brands',
    slug: { es: 'video-marcas-lujo-ia', en: 'luxury-brand-ai-video', ru: 'ii-video-lyuksovykh-brendov' },
    films: ['de-1948-a-hoy', 'la-frizione', 'marbella-reel', 'toro-negro', 'zaceni-balam', 'puerto-banus'],
    copy: {
      es: {
        title: 'Vídeo para marcas de lujo y vídeo con IA en Marbella | STOARI',
        description: 'Películas de marca, campañas, contenido para redes y vídeo con IA para marcas de lujo en Marbella y la Costa del Sol.',
        name: 'Marcas de lujo',
        h1: 'Vídeo para marcas de lujo y películas con IA',
        lead: 'Hacemos vídeos que cambian cómo se ve una marca: películas de marca, campañas y contenido mensual para redes, para marcas de lujo en Marbella y la Costa del Sol. Cuando una toma no se puede rodar, la hacemos con IA: otra época, un lugar que no existe o un producto que aún no está terminado.',
        doesTitle: 'Qué hacemos',
        does: [
          'Películas de marca para la web y las redes',
          'Campañas y contenido mensual, con textos y publicación',
          'Películas con IA: otra época, otro lugar, un producto que aún no existe',
          'IA y rodaje real mezclados en la misma pieza',
          'Reels verticales y stories cada mes',
        ],
        filmsTitle: 'Películas de marca y con IA',
        faq: [
          { q: '¿Qué necesitáis para empezar?', a: 'La marca, lo que queréis contar y las referencias que os gustan. Con eso preparamos la propuesta y el precio.' },
          { q: '¿Hacéis solo IA o también rodaje real?', a: 'Las dos cosas, y a menudo en la misma pieza: el producto real grabado por nosotros y, alrededor, lo que no se puede rodar hecho con IA.' },
        ],
      },
      en: {
        title: 'Luxury Brand Video & AI Films in Marbella | STOARI',
        description: 'Brand films, campaigns, social content and AI video for luxury brands in Marbella and on the Costa del Sol.',
        name: 'Luxury brands',
        h1: 'Video for luxury brands and AI films',
        lead: 'We make films that change how a brand is seen: brand films, campaigns and monthly social content for luxury brands in Marbella and on the Costa del Sol. When a shot cannot be filmed, we make it with AI: another era, a place that does not exist or a product that is not finished yet.',
        doesTitle: 'What we make',
        does: [
          'Brand films for the website and social media',
          'Campaigns and monthly content, with copywriting and publishing',
          'AI films: another era, another place, a product that does not exist yet',
          'AI and real footage mixed in the same piece',
          'Vertical reels and stories every month',
        ],
        filmsTitle: 'Brand and AI films',
        faq: [
          { q: 'What do you need to start?', a: 'The brand, what you want to say and the references you like. With that we prepare the proposal and the price.' },
          { q: 'Only AI, or real filming too?', a: 'Both, and often in the same piece: the real product filmed by us and, around it, what cannot be filmed made with AI.' },
        ],
      },
      ru: {
        title: 'Видео для люксовых брендов и фильмы с ИИ в Марбелье | STOARI',
        description: 'Имиджевые фильмы, кампании, контент для соцсетей и видео с ИИ для люксовых брендов в Марбелье и на Коста-дель-Соль.',
        name: 'Люксовые бренды',
        h1: 'Видео для люксовых брендов и фильмы с ИИ',
        lead: 'Делаем видео, которые меняют восприятие бренда: имиджевые фильмы, кампании и ежемесячный контент для соцсетей для люксовых брендов в Марбелье и на Коста-дель-Соль. Если кадр невозможно снять, мы делаем его с ИИ: другая эпоха, место, которого нет, или продукт, который ещё не готов.',
        doesTitle: 'Что мы делаем',
        does: [
          'Имиджевые фильмы для сайта и соцсетей',
          'Кампании и ежемесячный контент, с текстами и публикацией',
          'Фильмы с ИИ: другая эпоха, другое место, продукт, которого ещё нет',
          'ИИ и настоящая съёмка в одном ролике',
          'Вертикальные ролики и сторис каждый месяц',
        ],
        filmsTitle: 'Имиджевые фильмы и фильмы с ИИ',
        faq: [
          { q: 'Что нужно, чтобы начать?', a: 'Бренд, что вы хотите сказать, и примеры, которые вам нравятся. По ним мы готовим предложение и цену.' },
          { q: 'Только ИИ или настоящая съёмка тоже?', a: 'И то и другое, часто в одном ролике: настоящий продукт снимаем мы, а то, что снять нельзя, делаем вокруг него с ИИ.' },
        ],
      },
    },
  },
]

/** Words around the sector pages that are not sector-specific. */
export const SECTOR_UI: Record<Lang, { home: string; sectors: string; prices: string; vat: string; contact: string; write: string; other: string; lang: string }> = {
  es: { home: 'Inicio', sectors: 'Sectores', prices: 'Precios', vat: 'Precios sin IVA.', contact: 'Escríbenos', write: 'Cuéntanos qué quieres grabar y te enviamos el presupuesto el mismo día.', other: 'Otros sectores', lang: 'Idioma' },
  en: { home: 'Home', sectors: 'Sectors', prices: 'Prices', vat: 'Prices exclude VAT.', contact: 'Get in touch', write: 'Tell us what you want to film and we send the quote the same day.', other: 'Other sectors', lang: 'Language' },
  ru: { home: 'Главная', sectors: 'Направления', prices: 'Цены', vat: 'Цены без НДС.', contact: 'Написать нам', write: 'Расскажите, что хотите снять, и мы пришлём смету в тот же день.', other: 'Другие направления', lang: 'Язык' },
}

export const sectorPath = (sector: Sector, lang: Lang) => `/${lang}/${sector.slug[lang]}/`
