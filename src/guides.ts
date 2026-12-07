import type { Lang } from './content'
import type { SectorId } from './sectors'

/**
 * The guides: one page per question a client types before booking a shoot,
 * built as plain HTML by scripts/guide-pages.mjs (no JavaScript), with the
 * hub at /es/guias/, /en/guides/ and /ru/gidy/.
 *
 * Same rule as the rest of the site: every price comes from offer.ts (the
 * build refuses a euro figure that is not there), and every claim must be
 * answerable with "yes, here is the file": no clients, statistics, laws or
 * promises the main page does not already make. The Russian guide is written
 * in Russian, not translated from the Spanish one.
 *
 * Links inside paragraphs and lists: [words](home), [words](hub),
 * [words](sector:<id>) or [words](guide:<id>), resolved per language.
 */
export type GuideId = 'villa-video-cost' | 'drone-fpv-gimbal' | 'yacht-shoot-prep' | 'ai-off-plan' | 'russian-buyers'

export type GuideCopy = {
  slug: string
  /** Page <title> and search description. */
  title: string
  description: string
  /** Short name for the breadcrumb. */
  name: string
  /** The question, as someone would type it. */
  h1: string
  /** The answer, in two or three sentences. */
  answer: string
  /** Four to six points that each make sense on their own. */
  short: string[]
  sections: { h: string; p: string[]; list?: string[]; after?: string[] }[]
  /** Answers of 40 to 90 words, no links (they go into the structured data as they are). */
  faq: { q: string; a: string }[]
}

export type Guide = {
  id: GuideId
  /** Sector pages that link here; the guide links back to all of them. */
  sectors: SectorId[]
  /** Films from films.ts shown as examples. */
  films: string[]
  /** First publication and last change to the words, ISO dates. */
  published: string
  updated: string
  /** A guide exists in the languages it has copy for. */
  copy: Partial<Record<Lang, GuideCopy>>
}

export const GUIDES: Guide[] = [
  {
    id: 'villa-video-cost',
    sectors: ['real-estate'],
    films: ['villa-alfa-tour', 'ultimo-llamada'],
    published: '2026-12-07',
    updated: '2026-12-07',
    copy: {
      es: {
        slug: 'cuanto-cuesta-video-villa-lujo-marbella',
        title: '¿Cuánto cuesta un vídeo de una villa de lujo en Marbella? | STOARI',
        description: 'Precios de STOARI sin IVA: fotografía de una villa de 200 € a 250 €, vuelo FPV desde 450 € y contenido mensual por 1.500 €. Qué cambia el presupuesto.',
        name: 'Cuánto cuesta el vídeo de una villa',
        h1: '¿Cuánto cuesta un vídeo de una villa de lujo en Marbella?',
        answer: 'En STOARI, la fotografía profesional de una villa cuesta de 200 € a 250 €, un vuelo FPV de 30 a 60 segundos sale desde 450 € y el paquete mensual de contenido y marketing cuesta 1.500 € al mes, todo sin IVA. El vídeo completo de una villa, con recorrido, dron y FPV, se presupuesta casa por casa: nos mandas la dirección o el enlace del anuncio y te enviamos el precio el mismo día.',
        short: [
          'La fotografía profesional de una villa o un apartamento cuesta de 200 € a 250 €, sin IVA.',
          'Un vuelo con dron FPV de 30 a 60 segundos cuesta desde 450 €, sin IVA, y lo que se entrega se fija en la propuesta.',
          'El paquete de contenido y marketing cuesta 1.500 € al mes, sin IVA, con cuatro reels, grabación con dron, foto y vídeo, publicación y textos.',
          'El vídeo completo de una villa no tiene precio fijo en la web: se presupuesta para cada casa y la respuesta llega el mismo día.',
          'Se paga la mitad al reservar el día de rodaje y la otra mitad a la entrega, cinco días laborables después.',
          'Si la casa está fuera de la Costa del Sol, los vuelos y el alojamiento se cobran a coste.',
        ],
        sections: [
          {
            h: 'Los precios de la web, uno por uno',
            p: ['Son los tres servicios con precio publicado en stoari.com. Ninguno incluye IVA.'],
            list: [
              'Fotografía profesional, de 200 € a 250 €: fotos de una villa o un apartamento hechas con cámara profesional.',
              'Dron FPV, desde 450 €: un vuelo de 30 a 60 segundos. Los entregables y los formatos se acuerdan en la propuesta.',
              'Contenido y marketing, 1.500 € al mes: cuatro vídeos Reels, la gestión de una campaña, ayuda con las Stories de Instagram, grabación aérea con dron, foto y vídeo, publicación en redes, textos y soporte en un grupo de WhatsApp. La inversión en publicidad se detalla en la propuesta.',
            ],
          },
          {
            h: 'Por qué el vídeo completo de una villa no tiene precio fijo',
            p: [
              'Porque cada casa pide un rodaje distinto. El precio cambia con lo que se graba y lo que se entrega: si el recorrido es solo de día o también de noche, si hay vuelo FPV por dentro, cuántas versiones verticales se montan para redes, si entran las fotos.',
              'Por eso trabajamos con presupuesto. Nos mandas la dirección, el enlace del anuncio o los planos y te respondemos el mismo día. Lo que entra queda por escrito antes de reservar nada, así sabes qué vas a recibir y cuánto te va a costar.',
            ],
          },
          {
            h: 'Qué incluye el día de rodaje',
            p: [
              'Venimos con un plan y un guion. Por tu parte basta con el acceso, las llaves y una franja horaria. El material llega cinco días laborables después del rodaje, en los formatos acordados antes de grabar, y es tuyo: si queremos enseñarlo en nuestro portfolio, te pedimos permiso aparte y por escrito.',
            ],
          },
          {
            h: 'Lo que puede sumar al precio y lo que no',
            p: [
              'Si la casa está fuera de la Costa del Sol, los vuelos y el alojamiento se facturan a coste. Si la casa todavía no existe y hay que enseñarla con IA a partir de los planos, eso es una visualización: incluye dos rondas de correcciones y lo que venga después se presupuesta aparte. Lo explicamos en la guía sobre [vídeo con IA de una promoción sobre plano](guide:ai-off-plan).',
              'Lo que no suma es cambiar el día por mal tiempo. El rodaje se mueve sin coste si nos avisas el día antes.',
            ],
          },
          {
            h: 'Cómo pedir el presupuesto',
            p: [
              'Escríbenos por WhatsApp o a info@stoari.com con la dirección o el enlace del anuncio y lo que te gustaría tener: vídeo, fotos, vuelo FPV o el paquete mensual. Te respondemos el mismo día.',
              'Si antes quieres ver qué grabamos en una villa, en la página de [vídeo inmobiliario de lujo en Marbella](sector:real-estate) están los vídeos y los precios, y en la [página principal](home) tienes todos nuestros trabajos.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Los precios incluyen IVA?',
            a: 'No. Todos los precios publicados en la web de STOARI son sin IVA: de 200 € a 250 € la fotografía profesional de una villa o un apartamento, desde 450 € el vuelo FPV de 30 a 60 segundos y 1.500 € al mes el paquete de contenido y marketing. El IVA se añade a esas cifras en la factura.',
          },
          {
            q: '¿Cuánto se tarda en recibir el vídeo?',
            a: 'Cinco días laborables después del día de rodaje, en los formatos que hayamos acordado antes de grabar. Si la casa todavía no existe y hay que visualizarla con IA a partir de los planos, la primera vista llega en siete días, y el trabajo incluye dos rondas de correcciones: una al aprobar el volumen y otra después de la luz y los materiales.',
          },
          {
            q: '¿Cómo se paga?',
            a: 'La mitad al reservar el día de rodaje y la otra mitad a la entrega. El paquete mensual de contenido y marketing se factura cada mes. Si el día del rodaje hace mal tiempo, la fecha se cambia sin coste siempre que nos avises el día antes, así que no pagas por un día perdido.',
          },
          {
            q: '¿Y si la casa está fuera de la Costa del Sol?',
            a: 'Trabajamos con base en la Costa del Sol y nos desplazamos. Fuera de ella, los vuelos y el alojamiento se facturan a coste, es decir, por lo que cuesten, sin recargo. Las fechas y lo que entra en el trabajo quedan por escrito antes de reservar nada, igual que en un rodaje en Marbella.',
          },
        ],
      },
      en: {
        slug: 'luxury-villa-video-cost-marbella',
        title: 'How much does a luxury villa video cost in Marbella? | STOARI',
        description: "STOARI's prices before VAT: villa photography €200 to €250, an FPV flight from €450 and monthly content for €1,500. What changes a quote.",
        name: 'What a villa video costs',
        h1: 'How much does a luxury villa video cost in Marbella?',
        answer: 'At STOARI, professional photography of a villa costs €200 to €250, an FPV flight of 30 to 60 seconds starts at €450, and the monthly content and marketing package is €1,500 a month, all before VAT. A full villa film, with the tour, drone and FPV, is quoted house by house: send us the address or the listing link and the price comes back the same day.',
        short: [
          'Professional photography of a villa or an apartment costs €200 to €250, before VAT.',
          'An FPV drone flight of 30 to 60 seconds starts at €450 before VAT, and what is delivered is set in the proposal.',
          'The content and marketing package is €1,500 a month before VAT, with four Reels, drone aerials, photo and video, publishing and copywriting.',
          'A full villa film has no fixed price on the site: each house is quoted on its own, and the quote arrives the same day.',
          'Half is paid when the shoot day is booked and half on delivery, five working days after the shoot.',
          'If the house is outside the Costa del Sol, flights and accommodation are billed at cost.',
        ],
        sections: [
          {
            h: 'The prices on the site, one by one',
            p: ['These are the three services with a published price on stoari.com. None of them includes VAT.'],
            list: [
              'Professional photography, €200 to €250: photographs of a villa or an apartment taken with a professional camera.',
              'FPV drone, from €450: one flight of 30 to 60 seconds. Deliverables and formats are agreed in the proposal.',
              'Content and marketing, €1,500 a month: four Reels videos, management of one campaign, help with Instagram Stories, drone aerials, photo and video, publishing on social media, copywriting and support in a WhatsApp group. The advertising budget is detailed in the proposal.',
            ],
          },
          {
            h: 'Why a full villa film has no fixed price',
            p: [
              'Because every house needs a different shoot. The price changes with what we film and what we deliver: a tour by day only or by night as well, an FPV flight through the house or not, how many vertical cuts for social media, whether the photographs are included.',
              'So we work from a quote. Send us the address, the listing link or the drawings and you get an answer the same day. We put what is included in writing before anything is booked, so you know what you will receive and what it will cost.',
            ],
          },
          {
            h: 'What the shoot day includes',
            p: [
              'We arrive with a plan and a script. All you need to give us is access, the keys and a time slot. The material arrives five working days after the shoot, in the formats agreed before filming, and it belongs to you: if we want to show the work in our portfolio, we ask you separately, in writing.',
            ],
          },
          {
            h: 'What can add to the price, and what does not',
            p: [
              'If the house is outside the Costa del Sol, flights and accommodation are billed at cost. If the house is not built yet and has to be shown with AI from the drawings, that is visualisation: it includes two rounds of revisions, and anything after that is quoted separately. The guide on [AI video of an off-plan development](guide:ai-off-plan) explains how it works.',
              'Moving the day because of bad weather does not add anything. The shoot moves at no cost if you tell us the day before.',
            ],
          },
          {
            h: 'How to ask for a quote',
            p: [
              'Write to us on WhatsApp or at info@stoari.com with the address or the listing link and what you would like: film, photographs, an FPV flight or the monthly package. You get an answer the same day.',
              'To see what we film in a villa first, the [luxury real estate video in Marbella](sector:real-estate) page has the films and the prices, and the [home page](home) has all our work.',
            ],
          },
        ],
        faq: [
          {
            q: 'Do the prices include VAT?',
            a: 'No. Every price published on the STOARI site is before VAT: €200 to €250 for professional photography of a villa or an apartment, from €450 for an FPV flight of 30 to 60 seconds, and €1,500 a month for the content and marketing package. VAT is added to those figures on the invoice.',
          },
          {
            q: 'How long does delivery take?',
            a: 'Five working days after the shoot day, in the formats agreed before filming. If the house is not built yet and has to be visualised with AI from the drawings, the first view comes back in seven days, and the work includes two rounds of revisions: one when the massing is agreed and one after light and materials.',
          },
          {
            q: 'How is it paid?',
            a: 'Half when you book the shoot day and half on delivery. The monthly content and marketing package is billed every month. If the weather is bad on the day, the shoot moves at no cost as long as you tell us the day before, so you do not pay for a lost day.',
          },
          {
            q: 'What if the house is outside the Costa del Sol?',
            a: 'We are based on the Costa del Sol and we travel. Beyond it, flights and accommodation are billed at cost, meaning what they actually cost, with nothing added. The dates and what the job includes are put in writing before anything is booked, just as for a shoot in Marbella.',
          },
        ],
      },
    },
  },
  {
    id: 'drone-fpv-gimbal',
    sectors: ['real-estate'],
    films: ['fpv-villa', 'villa-hd'],
    published: '2026-12-07',
    updated: '2026-12-07',
    copy: {
      es: {
        slug: 'dron-fpv-o-estabilizador-villa',
        title: 'Dron, FPV o estabilizador: qué usar para grabar una villa | STOARI',
        description: 'El dron enseña la parcela y las vistas, el FPV recorre la casa en una toma y el estabilizador muestra los interiores con calma. Cuándo conviene cada uno.',
        name: 'Dron, FPV o estabilizador',
        h1: '¿Dron, FPV o estabilizador? Qué usar para grabar una villa',
        answer: 'Depende de lo que tenga que entender quien vea el vídeo. El dron enseña la parcela, la zona y las vistas; el FPV entra por una ventana y recorre la casa en una sola toma; el estabilizador lleva la cámara en la mano, a la altura de los ojos, para enseñar estancias y materiales sin prisa. En una villa grande solemos combinar dron y FPV, y los interiores se completan con cámara.',
        short: [
          'El dron sitúa la casa: enseña desde arriba la parcela, la zona, la piscina y las vistas al mar.',
          'El FPV es un dron pequeño y rápido que se pilota en primera persona y puede entrar por una ventana y recorrer la casa en una sola toma.',
          'El estabilizador sujeta la cámara en la mano y da planos suaves a la altura de los ojos, buenos para interiores, materiales y detalles.',
          'Para un vuelo FPV, las puertas y ventanas del recorrido tienen que estar abiertas y nadie puede cruzarse en el camino.',
          'Algunas zonas de la costa tienen restricciones para drones, así que antes del rodaje se comprueba dónde se puede volar.',
          'En STOARI, un vuelo FPV de 30 a 60 segundos cuesta desde 450 €, sin IVA.',
        ],
        sections: [
          {
            h: 'Para qué sirve el dron',
            p: [
              'Un dron con cámara vuela alto y despacio. Enseña lo que no se ve desde dentro: el tamaño de la parcela, la orientación, la piscina, a qué distancia queda el mar y cómo es la zona. Al principio de un vídeo coloca la casa en su sitio antes de entrar.',
              'Las tomas de dron lucen más con luz baja, a primera hora o al atardecer, cuando las fachadas y el agua tienen relieve. Al mediodía todo queda más plano.',
            ],
          },
          {
            h: 'El FPV, toda la casa en una toma',
            p: [
              'FPV quiere decir vista en primera persona: el piloto lleva unas gafas y ve lo que ve la cámara del dron. Es un dron pequeño y ágil que puede pasar por una ventana, cruzar el salón, subir la escalera y salir a la terraza sin un solo corte. Quien lo ve entiende cómo se pasa de una estancia a otra, algo que con tomas sueltas cuesta más.',
              'En FPV Villa, el vídeo que tienes más abajo, el vuelo entra sobre la piscina a mediodía, recorre las estancias y vuelve sobre la villa iluminada de noche. Un vuelo así necesita la casa preparada: puertas y ventanas abiertas, luces encendidas, ventiladores de techo apagados, cortinas quietas y nadie cruzando por el recorrido.',
            ],
          },
          {
            h: 'Cuándo conviene el estabilizador',
            p: [
              'El estabilizador, o gimbal, sujeta la cámara y corrige el movimiento de las manos. Con él se camina por la casa a la altura de los ojos, que es como la verá el comprador cuando vaya a visitarla. Va bien para los interiores, los materiales y los detalles: la piedra de una encimera, la luz que entra por un ventanal, un baño que el FPV cruzaría demasiado rápido.',
              'También es cómodo cuando el agente sale en el vídeo y habla mientras recorre la casa, como en los reels verticales para Instagram y TikTok.',
            ],
          },
          {
            h: 'Qué combinación elegir',
            p: ['Depende de la casa. Como punto de partida:'],
            list: [
              'Un apartamento: estabilizador para los interiores y, si las vistas lo merecen y se puede volar, unas tomas de dron.',
              'Una villa con parcela y vistas: dron para situarla, estabilizador para los interiores y, si la distribución lo permite, un vuelo FPV que lo una todo.',
              'Una casa que todavía no existe: dron sobre la parcela real y la casa añadida con IA a partir de los planos. Lo contamos en la guía de [vídeo con IA de una promoción sobre plano](guide:ai-off-plan).',
            ],
            after: [
              'En la página de [vídeo inmobiliario de lujo en Marbella](sector:real-estate) están las villas que hemos grabado, y en la guía sobre [cuánto cuesta un vídeo de una villa](guide:villa-video-cost) los precios.',
            ],
          },
        ],
        faq: [
          {
            q: '¿Qué es mejor para una villa, dron o FPV?',
            a: 'Hacen cosas distintas, así que no compiten. El dron enseña la parcela, la zona y las vistas desde arriba, con calma. El FPV entra por una ventana y recorre la casa en una toma, y quien lo ve entiende la distribución sin mirar el plano. En una villa grande solemos hacer los dos, y los interiores se completan con cámara.',
          },
          {
            q: '¿Se puede volar un dron en cualquier sitio de la Costa del Sol?',
            a: 'No. Hay zonas con restricciones para drones, por ejemplo el puerto de Puerto Banús y parte de la costa. Antes de cada rodaje comprobamos dónde se puede volar. Donde no se puede, las tomas se hacen desde el suelo con cámara o, si se trata de un barco, desde el muelle o desde el agua.',
          },
          {
            q: '¿Cuánto dura y cuánto cuesta un vuelo FPV?',
            a: 'El servicio de dron FPV de STOARI es un vuelo de 30 a 60 segundos y cuesta desde 450 €, sin IVA. Los entregables y los formatos, por ejemplo una versión horizontal para el anuncio y otra vertical para redes, se acuerdan en la propuesta antes de reservar el día. El material llega cinco días laborables después del rodaje.',
          },
          {
            q: '¿Qué hay que preparar en la casa para un vuelo FPV?',
            a: 'Puertas y ventanas del recorrido abiertas, luces encendidas, ventiladores de techo apagados y cortinas quietas. Conviene recoger objetos personales, cables y cosas sueltas, porque el FPV pasa muy cerca y se ve todo. Durante el vuelo nadie debe cruzarse en el camino. Nosotros proponemos el recorrido; por tu parte bastan el acceso, las llaves y la franja horaria.',
          },
        ],
      },
      en: {
        slug: 'drone-fpv-or-gimbal-villa',
        title: 'Drone, FPV or gimbal: what to use to film a villa | STOARI',
        description: 'A drone shows the plot and the views, FPV flies through the house in one take and a gimbal shows the interiors calmly. When each one makes sense for a villa.',
        name: 'Drone, FPV or gimbal',
        h1: 'Drone, FPV or gimbal: what should you use to film a villa?',
        answer: 'It depends on what the viewer needs to understand. A drone shows the plot, the area and the views; FPV flies in through a window and through the house in a single take; a gimbal holds the camera at eye level to show rooms and materials at an unhurried pace. For a large villa we usually combine drone and FPV, and the interiors are filmed with a camera.',
        short: [
          'A drone places the house: from above it shows the plot, the area, the pool and the sea views.',
          'FPV is a small, fast drone flown from a first-person view; it can fly in through a window and through the whole house in one take.',
          'A gimbal holds the camera in the hand and gives smooth shots at eye level, good for interiors, materials and details.',
          'For an FPV flight, the doors and windows on the route must be open and nobody can cross its path.',
          'Some parts of the coast have drone restrictions, so where flying is allowed is checked before the shoot.',
          'At STOARI an FPV flight of 30 to 60 seconds starts at €450 before VAT.',
        ],
        sections: [
          {
            h: 'What the drone is for',
            p: [
              'A camera drone flies high and slowly. It shows what you cannot see from inside: the size of the plot, the orientation, the pool, how far away the sea is and what the area is like. At the start of a film it puts the house in its place before going in.',
              'Drone shots look best in low light, early in the morning or at sunset, when facades and water have depth. At midday everything looks flatter.',
            ],
          },
          {
            h: 'FPV, the whole house in one take',
            p: [
              'FPV stands for first-person view: the pilot wears goggles and sees what the drone camera sees. It is a small, agile drone that can come in through a window, cross the living room, climb the stairs and go out onto the terrace without a single cut. The viewer understands how one room leads to the next, something separate shots struggle to show.',
              'In FPV Villa, the film further down this page, the flight comes in over the pool at midday, goes room by room and ends back over the villa lit at night. A flight like that needs the house ready: doors and windows open, lights on, ceiling fans off, curtains still and nobody crossing the route.',
            ],
          },
          {
            h: 'When a gimbal makes sense',
            p: [
              'A gimbal holds the camera and cancels out the movement of the hands. With it you walk through the house at eye level, which is how a buyer will see it on a viewing. It suits interiors, materials and details: the stone of a worktop, the light through a large window, a bathroom that FPV would cross too fast.',
              'It is also handy when the agent appears in the film and talks while walking through the house, as in vertical reels for Instagram and TikTok.',
            ],
          },
          {
            h: 'Which combination to choose',
            p: ['It depends on the house. As a starting point:'],
            list: [
              'An apartment: a gimbal for the interiors and, if the views deserve it and flying is allowed, a few drone shots.',
              'A villa with a plot and views: a drone to place it, a gimbal for the interiors and, if the layout allows it, an FPV flight that ties it all together.',
              'A house that does not exist yet: a drone over the real plot and the house added with AI from the drawings. The guide on [AI video of an off-plan development](guide:ai-off-plan) explains it.',
            ],
            after: [
              'The [luxury real estate video in Marbella](sector:real-estate) page shows villas we have filmed, and the guide on [what a villa video costs](guide:villa-video-cost) has the prices.',
            ],
          },
        ],
        faq: [
          {
            q: 'Which is better for a villa, a drone or FPV?',
            a: 'They do different jobs, so they do not compete. A drone shows the plot, the area and the views from above, calmly. FPV flies in through a window and through the house in one take, and the viewer understands the layout without looking at a floor plan. For a large villa we usually do both, and the interiors are filmed with a camera.',
          },
          {
            q: 'Can you fly a drone anywhere on the Costa del Sol?',
            a: 'No. Some places have drone restrictions, for example the port of Puerto Banús and parts of the coast. Before every shoot we check where flying is allowed. Where it is not, the shots are taken from the ground with a camera or, for a boat, from the quay or from the water.',
          },
          {
            q: 'How long is an FPV flight, and what does it cost?',
            a: "STOARI's FPV drone service is a flight of 30 to 60 seconds and starts at €450 before VAT. The deliverables and formats, for example a horizontal version for the listing and a vertical one for social media, are agreed in the proposal before the day is booked. The material arrives five working days after the shoot.",
          },
          {
            q: 'What needs to be ready in the house for an FPV flight?',
            a: 'Doors and windows on the route open, lights on, ceiling fans off and curtains still. It helps to put away personal things, cables and anything loose, because FPV flies very close and everything shows. Nobody should cross the route during the flight. We plan the route; all you need to give us is access, the keys and a time slot.',
          },
        ],
      },
    },
  },
  {
    id: 'yacht-shoot-prep',
    sectors: ['yachts'],
    // No yacht film on the site yet: the guide goes without examples rather than borrow an unrelated one.
    films: [],
    published: '2026-12-07',
    updated: '2026-12-07',
    copy: {
      es: {
        slug: 'como-preparar-yate-rodaje',
        title: 'Cómo preparar un yate para un rodaje de vídeo y fotos | STOARI',
        description: 'Qué hacer antes de grabar un yate en Puerto Banús o en la Costa del Sol: limpieza, cubierta y camarotes, tripulación, dron y plan para el mal tiempo.',
        name: 'Cómo preparar un yate para el rodaje',
        h1: '¿Cómo se prepara un yate para un rodaje de vídeo y fotos?',
        answer: 'Como una casa en venta: limpio, recogido y con buena luz. Si además hay que grabarlo navegando, hacen falta el patrón o la tripulación y un día de poco viento. Antes del rodaje miramos dónde se puede volar el dron, porque el puerto y parte de la costa tienen restricciones.',
        short: [
          'El casco, la cubierta, los cristales y el acero tienen que estar limpios, porque el dron y la cámara de cerca enseñan cada marca.',
          'Cubierta y camarotes recogidos, sin objetos personales a la vista, con las camas hechas y los cojines puestos.',
          'Para grabar el barco navegando hacen falta el patrón o la tripulación y una ruta pensada para la luz.',
          'El puerto y parte de la costa tienen restricciones para drones; donde no se puede volar, se graba desde el muelle o desde el agua.',
          'Si hace mal tiempo, el rodaje se cambia de día sin coste avisando el día antes.',
          'Para un chárter suele bastar un vídeo corto del barco navegando, la cubierta y los camarotes, más las fotos de la ficha.',
        ],
        sections: [
          {
            h: 'Primero, qué quieres enseñar',
            p: [
              'Un yate en venta y uno de chárter no se graban igual. Para la venta interesa un recorrido completo: el barco navegando desde el aire, la cubierta, los salones, los camarotes y los detalles. Para chárter suele bastar un vídeo corto y las fotos para la ficha. Y para redes, reels de la vida a bordo.',
              'Con eso se decide el plan: qué tomas, a qué hora, si el barco sale a navegar o se graba amarrado. Si el rodaje es en el pantalán, conviene preguntar antes a la marina si pide algún permiso para grabar.',
            ],
          },
          {
            h: 'La limpieza del día antes',
            p: ['En vídeo se ve todo, y el dron se acerca mucho. Esta es la lista que conviene repasar:'],
            list: [
              'Casco, cubierta y teca limpios; cristales y acero inoxidable sin marcas de agua.',
              'Cojines y colchonetas puestos, fundas quitadas y toldos abiertos o recogidos según la luz y la toma.',
              'Cabos adujados y defensas recogidas para las tomas navegando.',
              'Camarotes con las camas hechas, toallas limpias y nada personal a la vista.',
              'Luces de cubierta e interiores funcionando, por si se graba al atardecer.',
              'Combustible y agua suficientes para la ruta si el barco va a salir.',
            ],
          },
          {
            h: 'El día del rodaje',
            p: [
              'Si el barco navega, el patrón lleva el yate y nosotros lo grabamos desde el aire con el dron, a velocidad constante y con la costa detrás. Las horas buenas son las primeras de la mañana y la última luz de la tarde. Al final del día queda la toma del barco amarrado en Puerto Banús al atardecer.',
              'En el puerto y en parte de la costa hay restricciones para drones. Antes del rodaje miramos dónde se puede volar; donde no se puede, grabamos desde el muelle o desde el agua.',
            ],
          },
          {
            h: 'Si cambia el tiempo',
            p: [
              'Con viento fuerte el dron vuela peor, y con mar de fondo el barco no luce: las tomas a bordo se mueven y el agua sale revuelta. En esos casos es mejor cambiar el día, y se hace sin coste si nos avisas el día antes.',
            ],
          },
          {
            h: 'Qué recibes',
            p: [
              'El material llega cinco días laborables después del rodaje, en los formatos acordados antes de grabar: el vídeo horizontal para el anuncio, versiones verticales para redes y las fotos para la ficha, según lo que hayamos pactado. Es tuyo. Hay más en la página de [vídeo de yates en Marbella y Puerto Banús](sector:yachts) y en la [página principal](home).',
            ],
          },
        ],
        faq: [
          {
            q: '¿Se puede volar el dron en Puerto Banús?',
            a: 'El puerto y parte de la costa tienen restricciones para drones. Antes del rodaje miramos dónde se puede volar y en qué condiciones. Donde no se puede, grabamos el yate desde el muelle o desde el agua, y las tomas aéreas se hacen con el barco navegando en una zona donde volar está permitido.',
          },
          {
            q: '¿Hace falta la tripulación el día del rodaje?',
            a: 'Si quieres tomas del barco navegando, sí: alguien tiene que llevar el yate mientras el dron graba desde el aire, y el patrón conoce el barco y la zona. Para grabar la cubierta y los camarotes con el yate amarrado bastan el acceso, las llaves y una franja horaria con buena luz.',
          },
          {
            q: '¿Qué vídeo necesita un yate de chárter?',
            a: 'Para chárter suele bastar un vídeo corto del barco navegando, la cubierta y los camarotes, y las fotos para la ficha. A quien alquila le interesa ver dónde va a dormir, dónde se come y cómo es la cubierta al sol. Para la venta conviene un recorrido más completo, con los salones, los detalles y el barco desde el aire.',
          },
          {
            q: '¿Qué pasa si hace viento o hay mala mar?',
            a: 'Se cambia el día, sin coste, si nos avisas el día antes. Con viento fuerte el dron vuela peor, y con mar de fondo las tomas a bordo se mueven y el barco no se ve bien. Es mejor esperar a un día tranquilo que grabar uno malo y tener que repetirlo.',
          },
        ],
      },
      en: {
        slug: 'prepare-yacht-for-video-shoot',
        title: 'How to prepare a yacht for a video and photo shoot | STOARI',
        description: 'What to do before filming a yacht in Puerto Banús or on the Costa del Sol: cleaning, deck and cabins, crew, the drone and a plan for bad weather.',
        name: 'Preparing a yacht for a shoot',
        h1: 'How do you prepare a yacht for a video and photo shoot?',
        answer: 'Like a house that is for sale: clean, tidy and in good light. If the boat is also filmed under way, you need the captain or the crew and a day with little wind. Before the shoot we check where the drone can fly, because the port and parts of the coast have restrictions.',
        short: [
          'Hull, deck, glass and stainless steel need to be clean, because the drone and close-up shots show every mark.',
          'Deck and cabins tidy, nothing personal in sight, beds made and cushions out.',
          'Filming the boat under way needs the captain or the crew and a route planned around the light.',
          'The port and parts of the coast have drone restrictions; where flying is not allowed, the boat is filmed from the quay or from the water.',
          'If the weather is bad, the shoot moves to another day at no cost when you tell us the day before.',
          'For charter, a short film of the boat under way, the deck and the cabins, plus the photographs for the listing, is usually enough.',
        ],
        sections: [
          {
            h: 'First, what you want to show',
            p: [
              'A yacht for sale and a charter yacht are not filmed the same way. A sale needs a full tour: the boat under way from the air, the deck, the saloons, the cabins and the details. For charter, a short film and the photographs for the listing are usually enough. For social media, reels of life on board.',
              'That decides the plan: which shots, at what time, whether the boat goes out or is filmed at its berth. If the shoot is on the pontoon, it is worth asking the marina beforehand whether it needs any permission for filming.',
            ],
          },
          {
            h: 'Cleaning the day before',
            p: ['On camera everything shows, and the drone gets very close. This is the list worth going through:'],
            list: [
              'Hull, deck and teak clean; glass and stainless steel free of water marks.',
              'Cushions and sunpads out, covers off, and biminis open or stowed depending on the light and the shot.',
              'Lines coiled and fenders in for the shots under way.',
              'Cabins with the beds made, clean towels and nothing personal in sight.',
              'Deck and interior lights working, in case of filming at sunset.',
              'Enough fuel and water for the route if the boat is going out.',
            ],
          },
          {
            h: 'On the day',
            p: [
              'If the boat goes out, the captain drives and we film it from the air with the drone, at a steady speed and with the coast behind. The best hours are early morning and the last light of the afternoon. At the end of the day there is the shot of the boat moored in Puerto Banús at sunset.',
              'The port and parts of the coast have drone restrictions. Before the shoot we check where flying is allowed; where it is not, we film from the quay or from the water.',
            ],
          },
          {
            h: 'If the weather changes',
            p: [
              'In strong wind the drone flies worse, and in a swell the boat does not look its best: shots on board move and the water looks rough. Then it is better to move the day, and that costs nothing if you tell us the day before.',
            ],
          },
          {
            h: 'What you receive',
            p: [
              'The material arrives five working days after the shoot, in the formats agreed before filming: the horizontal film for the listing, vertical cuts for social media and the photographs for the listing, depending on what was agreed. It belongs to you. There is more on the [yacht video in Marbella and Puerto Banús](sector:yachts) page and on the [home page](home).',
            ],
          },
        ],
        faq: [
          {
            q: 'Can the drone fly in Puerto Banús?',
            a: 'The port and parts of the coast have drone restrictions. Before the shoot we check where flying is allowed and on what conditions. Where it is not, we film the yacht from the quay or from the water, and the aerial shots are taken with the boat under way in an area where flying is permitted.',
          },
          {
            q: 'Does the crew need to be there on the day?',
            a: 'If you want shots of the boat under way, yes: someone has to drive the yacht while the drone films from the air, and the captain knows the boat and the waters. To film the deck and the cabins with the yacht moored, access, the keys and a time slot with good light are enough.',
          },
          {
            q: 'What film does a charter yacht need?',
            a: 'For charter, a short film of the boat under way, the deck and the cabins, plus the photographs for the listing, is usually enough. People who charter want to see where they will sleep, where they will eat and what the deck is like in the sun. A sale needs a fuller tour, with the saloons, the details and the boat from the air.',
          },
          {
            q: 'What happens if it is windy or the sea is rough?',
            a: 'The day moves, at no cost, if you tell us the day before. In strong wind the drone flies worse, and in a swell the shots on board move and the boat does not look right. Waiting for a calm day is better than filming a bad one and having to do it again.',
          },
        ],
      },
    },
  },
  {
    id: 'ai-off-plan',
    sectors: ['real-estate', 'brands'],
    films: ['madronal', 'project-3'],
    published: '2026-12-07',
    updated: '2026-12-07',
    copy: {
      es: {
        slug: 'video-ia-promocion-sobre-plano',
        title: 'Vídeo con IA de una promoción sobre plano: qué se puede mostrar | STOARI',
        description: 'Cómo enseñar con IA una casa o una promoción que aún no está construida: qué se puede mostrar, qué no, qué hace falta para empezar y cuántas correcciones incluye.',
        name: 'Vídeo con IA de una promoción sobre plano',
        h1: '¿Qué se puede mostrar en un vídeo con IA de una promoción que aún no existe?',
        answer: 'Lo que está en el proyecto: la casa levantada sobre su parcela real a partir de los planos, con el sol donde lo ponen las coordenadas del terreno y con los acabados de la memoria de calidades. Lo que no está en los planos no debería aparecer, ni vistas que la parcela no tiene ni materiales que no se van a poner. Y conviene que el propio vídeo diga que es una visualización.',
        short: [
          'Con IA se puede enseñar una casa antes de construirla, a partir de los planos, el levantamiento, las fotos de la parcela y la memoria de calidades.',
          'La luz sale de las coordenadas reales de la parcela, así que el sol aparece donde estará de verdad.',
          'No se deben enseñar vistas, materiales, jardines o zonas comunes que el proyecto no tiene.',
          'El vídeo debería decir que es una visualización, por ejemplo con una línea en pantalla y en el anuncio.',
          'En STOARI la primera vista llega en siete días y el trabajo incluye dos rondas de correcciones.',
        ],
        sections: [
          {
            h: 'Qué se puede mostrar',
            p: [
              'Todo lo que sale del proyecto. El volumen y la distribución, de los planos. Los acabados, de la memoria de calidades. La parcela y lo que la rodea, de las fotos del terreno o de tomas reales con dron. Y la luz, de las coordenadas: si el salón mira al sur, el sol entra como entrará cuando la casa exista.',
              'En Villa Madronal, un trabajo propio, la parcela vacía se grabó desde el aire y, en el mismo plano fijo, la casa se levanta sobre ella, del vaciado al volumen terminado. El terreno es el real; lo que se añade es lo que dicen los planos.',
              'La decoración, la hora del día y las personas que aparecen están ahí para dar ambiente. Conviene que se distinga bien qué es decoración y qué se vende con la casa.',
            ],
          },
          {
            h: 'Qué no se debe mostrar',
            p: ['Nada que el comprador no vaya a encontrar cuando le den las llaves. Algunos ejemplos:'],
            list: [
              'Vistas que la parcela no tiene, o el edificio de al lado borrado para que se vea el mar.',
              'Materiales, equipamiento o una piscina distintos de los de la memoria de calidades.',
              'Un jardín con árboles que tardarán años en crecer, presentado como el de la entrega.',
              'Zonas comunes o servicios que la promoción no incluye.',
              'La playa o el centro más cerca de lo que están por un truco de montaje.',
            ],
            after: [
              'Una visualización tampoco sustituye a los planos: enseña cómo será la casa, pero las medidas están en el proyecto.',
              'La publicidad de vivienda tiene sus propias normas. Los textos legales del anuncio debe revisarlos tu abogado; nosotros trabajamos con lo que está en los planos y en la memoria de calidades.',
            ],
          },
          {
            h: 'Cómo decir que es una visualización',
            p: [
              'Basta una línea clara al principio o al final del vídeo, y la misma en el texto del anuncio. Por ejemplo: «Visualización realizada a partir del proyecto. Imagen no contractual». No estropea el vídeo y evita malentendidos cuando el comprador visita la obra.',
            ],
          },
          {
            h: 'Cómo se trabaja en STOARI',
            p: [
              'Antes de empezar a modelar reunimos los planos, el levantamiento, las fotos de la parcela y la memoria de calidades. Primero levantamos el volumen según los planos y te lo enviamos para que lo apruebes; después vienen la luz y los materiales. Son dos rondas de correcciones, una en cada paso, y lo que venga después se presupuesta aparte. La primera vista llega en siete días.',
              'Una vez aprobado el volumen, mover muros ya no es una corrección sino un presupuesto nuevo, porque cambia la base de todo lo que viene detrás. Hay más sobre este servicio en la página de [vídeo inmobiliario de lujo en Marbella](sector:real-estate), y sobre películas con IA para marcas en la de [vídeo para marcas de lujo](sector:brands).',
            ],
          },
        ],
        faq: [
          {
            q: '¿Es legal anunciar una promoción con imágenes hechas con IA?',
            a: 'Las promociones sobre plano se anuncian con recreaciones desde hace años, y la IA es otra forma de hacerlas. Lo importante es que la imagen se ajuste al proyecto y que quede claro que es una visualización. La publicidad de vivienda tiene sus propias normas, así que los textos legales del anuncio debe revisarlos tu abogado.',
          },
          {
            q: '¿Qué necesitáis para empezar?',
            a: 'Los planos, el levantamiento de la parcela, fotos del solar y la memoria de calidades, todo antes de empezar a modelar, porque la casa se levanta a partir de esos documentos y la luz sale de las coordenadas reales del terreno. Con los planos ya podemos enviarte el presupuesto el mismo día, y la primera vista llega en siete días.',
          },
          {
            q: '¿Cuántas correcciones incluye?',
            a: 'Dos rondas. La primera, cuando aprobamos contigo el volumen de la casa; la segunda, después de la luz y los materiales. Lo que venga después se presupuesta aparte. Una vez aprobado el volumen, mover muros ya no cuenta como corrección: es un presupuesto nuevo, porque cambia la base de todo lo que viene detrás.',
          },
          {
            q: '¿Se pueden mezclar imágenes reales e IA en el mismo vídeo?',
            a: 'Sí, y cuando la parcela ya existe es lo más honesto: el terreno, el entorno y las vistas se graban de verdad y la casa se añade a partir de los planos. En Villa Madronal la parcela vacía se grabó desde el aire y, en el mismo plano, la casa se levanta sobre ella, del vaciado al volumen terminado.',
          },
          {
            q: '¿Pueden salir personas en el vídeo?',
            a: 'Sí. Pueden ser personas generadas que no se parezcan a nadie real, o personas reales grabadas con su permiso. Lo que no se debe hacer es usar la cara de alguien sin su consentimiento. Las personas dan escala y ayudan a imaginar la casa habitada, pero no deberían tapar lo que se vende, que es la casa.',
          },
        ],
      },
      en: {
        slug: 'ai-video-off-plan-development',
        title: 'AI video of an off-plan development: what you can show | STOARI',
        description: 'How to show a house or a development that is not built yet with AI: what you can show, what you should not, what is needed to start and how many revisions are included.',
        name: 'AI video of an off-plan development',
        h1: 'What can you show in an AI video of a development that is not built yet?',
        answer: 'What is in the project: the house raised on its real plot from the drawings, with the sun where the coordinates of the site put it and with the finishes from the material schedule. What is not in the drawings should not appear, whether that is views the plot does not have or materials that will not be used. And the film itself should say that it is a visualisation.',
        short: [
          'With AI a house can be shown before it is built, from the drawings, the survey, photographs of the plot and the material schedule.',
          'The light comes from the real coordinates of the plot, so the sun appears where it will actually be.',
          'Views, materials, gardens or shared areas that the project does not have should not be shown.',
          'The film should say that it is a visualisation, for example with one line on screen and in the listing.',
          'At STOARI the first view comes back in seven days and the work includes two rounds of revisions.',
        ],
        sections: [
          {
            h: 'What you can show',
            p: [
              'Everything that comes from the project. The volume and the layout, from the drawings. The finishes, from the material schedule. The plot and its surroundings, from photographs of the site or real drone footage. And the light, from the coordinates: if the living room faces south, the sun comes in the way it will once the house exists.',
              'In Villa Madronal, one of our own projects, the empty plot was filmed from the air and, in the same locked shot, the house rises on it, from the excavation to the finished volume. The ground is real; what is added is what the drawings say.',
              'Furniture, the time of day and the people in the film are there for atmosphere. It should be easy to tell what is decoration and what comes with the house.',
            ],
          },
          {
            h: 'What you should not show',
            p: ['Anything the buyer will not find when they get the keys. Some examples:'],
            list: [
              'Views the plot does not have, or the building next door removed so the sea shows.',
              'Materials, fittings or a pool that differ from the material schedule.',
              'A garden with trees that will take years to grow, shown as if it came with the handover.',
              'Shared areas or services the development does not include.',
              'The beach or the town centre made to look closer than they are with an editing trick.',
            ],
            after: [
              'A visualisation does not replace the drawings either: it shows what the house will look like, while the measurements are in the project.',
              'Property advertising has its own rules. The legal wording of the listing should be checked by your lawyer; we work from what is in the drawings and the material schedule.',
            ],
          },
          {
            h: 'How to say it is a visualisation',
            p: [
              'One clear line at the start or the end of the film is enough, with the same line in the listing text. For example: "Visualisation based on the project. Not contractual." It does not spoil the film, and it avoids misunderstandings when the buyer visits the site.',
            ],
          },
          {
            h: 'How we work at STOARI',
            p: [
              'Before any modelling starts we collect the drawings, the survey, photographs of the plot and the material schedule. First we build the volume from the drawings and send it to you for sign-off; then come light and materials. That makes two rounds of revisions, one at each step, and anything after that is quoted separately. The first view comes back in seven days.',
              'Once the volume is signed off, moving walls is no longer a revision but a new quote, because it changes the base of everything that follows. There is more about this service on the [luxury real estate video in Marbella](sector:real-estate) page, and about AI films for brands on the [video for luxury brands](sector:brands) page.',
            ],
          },
        ],
        faq: [
          {
            q: 'Is it legal to advertise a development with AI images?',
            a: 'Off-plan developments have been sold with visualisations for years, and AI is another way of making them. What matters is that the image matches the project and that it is clear it is a visualisation. Property advertising has its own rules, so the legal wording of the listing should be checked by your lawyer.',
          },
          {
            q: 'What do you need to start?',
            a: 'The drawings, the survey of the plot, photographs of the site and the material schedule, all before modelling starts, because the house is built from those documents and the light comes from the real coordinates of the site. With the drawings we can already send you a quote the same day, and the first view comes back in seven days.',
          },
          {
            q: 'How many revisions are included?',
            a: 'Two rounds. The first when we agree the volume of the house with you; the second after light and materials. Anything after that is quoted separately. Once the volume is signed off, moving walls no longer counts as a revision: it is a new quote, because it changes the base of everything that comes after.',
          },
          {
            q: 'Can real footage and AI be mixed in the same film?',
            a: 'Yes, and when the plot already exists it is the most honest way to do it: the ground, the surroundings and the views are filmed for real and the house is added from the drawings. In Villa Madronal the empty plot was filmed from the air and, in the same shot, the house rises on it, from the excavation to the finished volume.',
          },
          {
            q: 'Can people appear in the film?',
            a: "Yes. They can be generated people who do not look like anyone real, or real people filmed with their permission. What you should not do is use someone's face without their consent. People give scale and help the viewer picture the house lived in, but they should not hide what is for sale, which is the house.",
          },
        ],
      },
    },
  },
  {
    id: 'russian-buyers',
    sectors: ['real-estate'],
    films: ['villa-alfa-tour', 'villa-alfa-agent'],
    published: '2026-12-07',
    updated: '2026-12-07',
    copy: {
      es: {
        slug: 'video-inmobiliario-compradores-habla-rusa-marbella',
        title: 'Vídeo inmobiliario para compradores de habla rusa en Marbella | STOARI',
        description: 'Qué necesita ver un comprador de habla rusa que elige casa en Marbella a distancia: el recorrido entero, la zona desde el aire y los textos en ruso.',
        name: 'Vídeo para compradores de habla rusa',
        h1: '¿Cómo debe ser el vídeo de una casa para compradores de habla rusa en Marbella?',
        answer: 'Tiene que servir para entender la casa sin estar en ella: un recorrido seguido por dentro, la parcela y la zona desde el aire, y la luz real de día y de noche. Los textos en pantalla, los subtítulos o la voz van en ruso, escritos o revisados por alguien que lo habla. Y conviene una versión vertical corta que se pueda reenviar por WhatsApp o Telegram.',
        short: [
          'Quien compra a distancia necesita entender la distribución, y un recorrido seguido la explica mejor que muchas tomas sueltas.',
          'El dron sitúa la casa: enseña la parcela, la zona y las vistas.',
          'Los textos, los subtítulos o la voz en ruso deben escribirlos o revisarlos personas que hablen ruso, con los nombres de lugares en su forma rusa.',
          'Grabar de día y de noche ayuda a imaginar la casa a cualquier hora.',
          'De un mismo rodaje salen el recorrido horizontal para el anuncio y versiones verticales cortas para redes y mensajería.',
        ],
        sections: [
          {
            h: 'Lo que necesita ver quien compra a distancia',
            p: [
              'Un comprador que no está en Marbella ve la casa primero en una pantalla, y ese vídeo puede decidir si viaja a visitarla. Necesita entender cómo es por dentro: por dónde se entra, cómo se pasa del salón a la terraza, qué se ve desde el dormitorio. Un recorrido seguido, con estabilizador o con un vuelo FPV, lo explica mejor que una serie de tomas bonitas sin orden.',
              'Fuera de la casa, el dron enseña la parcela, la zona y las vistas. Y las tomas de noche, con la casa iluminada, completan lo que una visita de día no enseña.',
            ],
          },
          {
            h: 'Subtítulos, voz o textos en ruso',
            p: [
              'Hay tres formas de llevar el vídeo al ruso: subtítulos sobre el montaje, textos en pantalla que nombran cada estancia o una voz que cuenta la casa. Se pueden combinar. Si en el vídeo habla un agente en español o en inglés, los subtítulos en ruso permiten mantener su voz.',
              'Lo que más pesa es la calidad del texto. Una traducción automática suele reconocerse enseguida, así que conviene que lo escriba o lo revise alguien que hable ruso. Los nombres de lugares tienen su forma rusa: Марбелья, Пуэрто-Банус, Коста-дель-Соль. Y la tipografía de los textos en pantalla tiene que incluir el alfabeto cirílico.',
            ],
          },
          {
            h: 'Qué formatos preparar',
            p: [
              'De un mismo rodaje salen varias piezas: el recorrido horizontal para el anuncio y YouTube, y versiones verticales cortas para Instagram, TikTok y para reenviar por mensajería. En nuestra web se ve con Villa Alfa, que tiene un recorrido horizontal de tres minutos y tres versiones verticales: una con el agente, otra de detalles y una corta.',
              'En las versiones verticales, el texto funciona mejor dentro de la imagen, para que se entiendan también sin sonido.',
            ],
          },
          {
            h: 'Cómo lo hacemos en STOARI',
            p: [
              'Nuestra web, los precios y las preguntas frecuentes están en español, inglés y ruso. Grabamos con cámara, dron y FPV, y el material llega en cinco días laborables, en los formatos que se acuerdan antes del rodaje. El recorrido completo de una villa se presupuesta para cada casa, y el presupuesto llega el mismo día.',
              'Hay más detalles en la página de [vídeo inmobiliario de lujo en Marbella](sector:real-estate), en la guía sobre [cuánto cuesta un vídeo de una villa](guide:villa-video-cost) y en la [página principal](home).',
            ],
          },
        ],
        faq: [
          {
            q: '¿Subtítulos o voz en ruso?',
            a: 'Depende de cómo se vaya a ver. Los subtítulos sirven para cualquier vídeo, se añaden sobre el montaje terminado y permiten mantener la voz del agente si habla en español o en inglés. La voz en ruso cuenta la casa de principio a fin y encaja bien en el recorrido largo. En las versiones verticales conviene que el texto vaya dentro de la imagen.',
          },
          {
            q: '¿Hay que grabar un vídeo distinto para cada idioma?',
            a: 'No hace falta volver a grabar. Con el mismo rodaje se monta el recorrido y se preparan las versiones: con subtítulos, con textos en pantalla o con voz en cada idioma. Lo que cambia es el texto, que conviene que escriba o revise alguien que hable ruso, para que suene natural y los nombres de lugares estén bien escritos.',
          },
          {
            q: '¿Qué vídeo se manda por WhatsApp o Telegram?',
            a: 'Una versión vertical corta, de menos de un minuto, con los textos en ruso dentro de la imagen para que se entienda sin sonido. El recorrido horizontal completo se comparte mejor como enlace, al anuncio o a YouTube. Así el comprador ve primero lo esencial en el móvil y después, si le interesa, la casa entera.',
          },
          {
            q: '¿Cuánto cuesta?',
            a: 'Los precios públicos de STOARI, sin IVA, son de 200 € a 250 € la fotografía profesional de una villa o un apartamento, desde 450 € el vuelo FPV de 30 a 60 segundos y 1.500 € al mes el paquete de contenido y marketing. El recorrido completo de una villa se presupuesta para cada casa: mándanos la dirección o el enlace del anuncio y te respondemos el mismo día.',
          },
        ],
      },
      en: {
        slug: 'property-video-russian-speaking-buyers-marbella',
        title: 'Property video for Russian-speaking buyers in Marbella | STOARI',
        description: 'What a Russian-speaking buyer choosing a home in Marbella from abroad needs to see: the full tour, the area from the air and the text in Russian.',
        name: 'Video for Russian-speaking buyers',
        h1: 'How should you film a property for Russian-speaking buyers in Marbella?',
        answer: 'It has to make the house clear to someone who is not there: one continuous walk through the inside, the plot and the area from the air, and the real light by day and by night. On-screen text, subtitles or voice-over go in Russian, written or checked by someone who speaks it. And a short vertical version that can be forwarded on WhatsApp or Telegram is worth having.',
        short: [
          'A buyer at a distance needs to understand the layout, and one continuous tour explains it better than many separate shots.',
          'The drone places the house: it shows the plot, the area and the views.',
          'Russian text, subtitles or voice-over should be written or checked by Russian speakers, with place names in their Russian form.',
          'Filming by day and by night helps the buyer picture the house at any hour.',
          'One shoot produces the horizontal tour for the listing and short vertical versions for social media and messaging apps.',
        ],
        sections: [
          {
            h: 'What a buyer at a distance needs to see',
            p: [
              'A buyer who is not in Marbella sees the house on a screen first, and that film can decide whether they fly out for a viewing. They need to understand the inside: where you come in, how the living room opens onto the terrace, what you see from the bedroom. One continuous walk, on a gimbal or as an FPV flight, explains that better than a string of pretty shots in no particular order.',
              'Outside, the drone shows the plot, the area and the views. Night shots, with the house lit, add what a daytime viewing does not show.',
            ],
          },
          {
            h: 'Subtitles, voice-over or on-screen text in Russian',
            p: [
              'There are three ways to bring a film into Russian: subtitles over the edit, on-screen text naming each room, or a voice-over that walks the viewer through the house. They can be combined. If an agent speaks Spanish or English in the film, Russian subtitles let you keep their own voice.',
              'The quality of the text matters most. Machine translation is usually easy to spot, so it is worth having it written or checked by someone who speaks Russian. Place names have their Russian form: Марбелья, Пуэрто-Банус, Коста-дель-Соль. And the typeface for on-screen text needs Cyrillic characters.',
            ],
          },
          {
            h: 'Which formats to prepare',
            p: [
              'One shoot produces several pieces: the horizontal tour for the listing and YouTube, and short vertical versions for Instagram, TikTok and forwarding in messaging apps. You can see it on our site with Villa Alfa: a three-minute horizontal tour and three vertical versions, one with the agent, one of details and a short one.',
              'In the vertical versions the text works better inside the picture, so they make sense without sound too.',
            ],
          },
          {
            h: 'How we do it at STOARI',
            p: [
              'Our site, prices and common questions are in Spanish, English and Russian. We film with camera, drone and FPV, and the material arrives in five working days, in the formats agreed before the shoot. A full villa tour is quoted house by house, and the quote arrives the same day.',
              'There is more on the [luxury real estate video in Marbella](sector:real-estate) page, in the guide on [what a villa video costs](guide:villa-video-cost) and on the [home page](home).',
            ],
          },
        ],
        faq: [
          {
            q: 'Subtitles or a Russian voice-over?',
            a: "It depends on how the film will be watched. Subtitles work for any film, go over the finished edit and keep the agent's own voice if they speak Spanish or English. A Russian voice-over walks the viewer through the house from start to finish and suits the long tour. In the vertical versions, it is worth putting the text inside the picture.",
          },
          {
            q: 'Do you need a separate film for each language?',
            a: 'There is no need to film again. From the same shoot the tour is edited and the versions are prepared: with subtitles, with on-screen text or with a voice in each language. What changes is the text, which should be written or checked by someone who speaks Russian, so that it sounds natural and the place names are spelled correctly.',
          },
          {
            q: 'What should you send on WhatsApp or Telegram?',
            a: 'A short vertical version, under a minute, with the Russian text inside the picture so it makes sense without sound. The full horizontal tour is better shared as a link, to the listing or to YouTube. That way the buyer sees the essentials on the phone first and then, if interested, the whole house.',
          },
          {
            q: 'What does it cost?',
            a: "STOARI's public prices, before VAT, are €200 to €250 for professional photography of a villa or an apartment, from €450 for an FPV flight of 30 to 60 seconds and €1,500 a month for the content and marketing package. A full villa tour is quoted house by house: send us the address or the listing link and you get an answer the same day.",
          },
        ],
      },
      ru: {
        slug: 'video-dlya-russkoyazychnyh-pokupateley-marbella',
        title: 'Видео виллы для русскоязычного покупателя в Марбелье | STOARI',
        description: 'Что нужно увидеть покупателю, который выбирает виллу в Марбелье издалека: дом целиком, участок с дрона, текст на русском и короткую версию для телефона.',
        name: 'Видео для русскоязычного покупателя',
        h1: 'Какое видео нужно, чтобы продать виллу в Марбелье русскоязычному покупателю?',
        answer: 'Такое, по которому дом понятен без поездки: непрерывный проход по комнатам, участок и окрестности с дрона и дом при дневном и вечернем свете. Титры, субтитры или озвучка нужны на грамотном русском, без машинного перевода. И к основному ролику стоит сделать короткую вертикальную версию, которую удобно переслать в WhatsApp или Telegram.',
        short: [
          'Покупатель, который смотрит дом издалека, должен понять планировку, и один непрерывный проход объясняет её лучше набора отдельных кадров.',
          'Дрон показывает, где стоит дом: участок, район и вид.',
          'Вечерние кадры с подсветкой показывают то, чего не видно на дневном просмотре.',
          'Титры, субтитры и озвучку должен писать или проверять человек, для которого русский родной.',
          'С одной съёмки получаются горизонтальный тур для объявления и короткие вертикальные версии для соцсетей и мессенджеров.',
          'Цены STOARI без НДС: профессиональная фотосъёмка от 200 € до 250 €, FPV-полёт от 450 €, пакет «Контент и маркетинг» 1 500 € в месяц.',
        ],
        sections: [
          {
            h: 'Что должен увидеть покупатель, который выбирает издалека',
            p: [
              'Человек, который живёт не в Марбелье, сначала видит дом на экране, и от этого видео может зависеть, полетит ли он на просмотр. Ему нужно понять дом изнутри: где вход, как гостиная выходит на террасу, что видно из спальни. Лучше всего это объясняет один непрерывный проход по дому, снятый со стабилизатором или FPV-дроном. Подборка красивых, но разрозненных кадров с этим справляется хуже.',
              'Снаружи дрон показывает участок, район и вид. Вечерние кадры с подсветкой добавляют то, чего не увидишь на дневном просмотре.',
            ],
          },
          {
            h: 'Субтитры, озвучка или титры на русском',
            p: [
              'Перевести ролик на русский можно тремя способами: субтитры поверх готового монтажа, титры с названиями комнат или закадровый голос. Их можно сочетать. Если в ролике агент говорит по-испански или по-английски, русские субтитры сохраняют его живую речь.',
              'Главное здесь качество текста. Машинный перевод русскоязычный зритель обычно замечает сразу, поэтому текст должен писать или проверять носитель языка. И для титров нужен шрифт с кириллицей: не каждый шрифт, который хорошо смотрится на латинице, её поддерживает.',
            ],
          },
          {
            h: 'Какие форматы подготовить',
            p: [
              'С одной съёмки получается несколько роликов: горизонтальный тур для объявления и YouTube и короткие вертикальные версии для Instagram, TikTok и мессенджеров. На нашем сайте это видно на примере Villa Alfa: у неё есть трёхминутный горизонтальный тур и три вертикальные версии, с агентом, с деталями и короткая.',
              'В вертикальных версиях текст лучше ставить прямо в кадр, чтобы ролик был понятен и без звука.',
            ],
          },
          {
            h: 'Как это сделать со STOARI',
            p: [
              'Наш сайт, цены и ответы на частые вопросы есть на русском. Снимаем камерой, дроном и FPV, материал сдаём через пять рабочих дней в форматах, которые согласуем до съёмки. Полный тур по вилле считаем под каждый объект: пришлите адрес или ссылку на объявление, и смета придёт в тот же день.',
              'Подробнее на странице [о видеосъёмке элитной недвижимости в Марбелье](sector:real-estate) и на [главной странице](home).',
            ],
          },
        ],
        faq: [
          {
            q: 'Что лучше: субтитры или озвучка на русском?',
            a: 'Зависит от того, где ролик будут смотреть. Субтитры подходят к любому видео, накладываются на готовый монтаж и сохраняют голос агента, если он говорит по-испански или по-английски. Русская озвучка ведёт зрителя по дому от начала до конца и хорошо ложится на длинный тур. В вертикальных версиях текст лучше ставить прямо в кадр.',
          },
          {
            q: 'Нужно ли снимать отдельное видео для русскоязычных покупателей?',
            a: 'Переснимать не нужно. Из одной съёмки монтируется тур, а потом готовятся версии: с субтитрами, с титрами или с озвучкой на каждом языке. Меняется только текст, и его стоит писать или проверять носителю русского языка, чтобы он звучал естественно, а названия мест были написаны так, как их пишут по-русски: Марбелья, Пуэрто-Банус, Коста-дель-Соль.',
          },
          {
            q: 'Какое видео отправлять в WhatsApp или Telegram?',
            a: 'Короткую вертикальную версию, до минуты, с русским текстом прямо в кадре, чтобы её можно было понять без звука. Полный горизонтальный тур удобнее отправлять ссылкой на объявление или на YouTube. Так покупатель сначала видит главное в телефоне, а потом, если дом его заинтересовал, смотрит его целиком.',
          },
          {
            q: 'Сколько это стоит?',
            a: 'Цены STOARI указаны без НДС: профессиональная фотосъёмка виллы или апартаментов от 200 € до 250 €, FPV-полёт длительностью от 30 до 60 секунд от 450 €, пакет «Контент и маркетинг» за 1 500 € в месяц. Полный тур по вилле рассчитываем под каждый объект: пришлите адрес или ссылку на объявление, и смета придёт в тот же день.',
          },
        ],
      },
    },
  },
]

/** Words around the guides that are not guide-specific. */
export const GUIDES_UI: Record<
  Lang,
  {
    hub: string
    hubTitle: string
    hubDescription: string
    hubH1: string
    hubLead: string
    guide: string
    short: string
    updated: string
    by: string
    films: string
    faq: string
    more: string
    all: string
    /** On the hub, above the guides that exist only in English. */
    inEnglish: string
  }
> = {
  es: {
    hub: 'Guías',
    hubTitle: 'Guías para grabar villas y yates en Marbella | STOARI',
    hubDescription: 'Antes de un rodaje en Marbella: cuánto cuesta el vídeo de una villa, dron o FPV, cómo preparar un yate, vídeo con IA sobre plano y compradores de habla rusa.',
    hubH1: 'Guías para grabar villas, yates y obra nueva en Marbella',
    hubLead: 'Lo que conviene saber antes de un rodaje: precios, equipo, preparación y vídeo con IA. Cada guía responde a una pregunta y usa solo los precios y los datos que publicamos en esta web.',
    guide: 'Guía',
    short: 'En resumen',
    updated: 'Actualizado el',
    by: 'Escrito por el equipo de STOARI.',
    films: 'Vídeos de ejemplo',
    faq: 'Preguntas frecuentes',
    more: 'Seguir leyendo',
    all: 'Todas las guías',
    inEnglish: 'En inglés',
  },
  en: {
    hub: 'Guides',
    hubTitle: 'Guides to filming villas and yachts in Marbella | STOARI',
    hubDescription: 'Before a shoot in Marbella: what a villa video costs, drone or FPV, preparing a yacht, AI video of off-plan developments and Russian-speaking buyers.',
    hubH1: 'Guides to filming villas, yachts and new developments in Marbella',
    hubLead: 'What is worth knowing before a shoot: prices, equipment, preparation and AI video. Each guide answers one question and uses only the prices and facts published on this site.',
    guide: 'Guide',
    short: 'In short',
    updated: 'Updated',
    by: 'Written by the STOARI team.',
    films: 'Example films',
    faq: 'Common questions',
    more: 'Keep reading',
    all: 'All guides',
    inEnglish: 'In English',
  },
  ru: {
    hub: 'Гиды',
    hubTitle: 'Гиды по видеосъёмке недвижимости в Марбелье | STOARI',
    hubDescription: 'Перед съёмкой в Марбелье: какое видео нужно русскоязычному покупателю виллы. Остальные гиды на испанском и английском.',
    hubH1: 'Гиды по видеосъёмке недвижимости в Марбелье',
    hubLead: 'Короткие ответы на вопросы, которые стоит задать до съёмки. На русском есть один гид, остальные на английском и испанском.',
    guide: 'Гид',
    short: 'Коротко',
    updated: 'Обновлено',
    by: 'Текст: команда STOARI.',
    films: 'Примеры',
    faq: 'Частые вопросы',
    more: 'Читать дальше',
    all: 'Все гиды',
    inEnglish: 'На английском',
  },
}

/** The hub of each language; kept apart from GUIDES so the home page can link it without bundling the guides. */
const HUB_SLUG: Record<Lang, string> = { es: 'guias', en: 'guides', ru: 'gidy' }

export const guidesHubPath = (lang: Lang) => `/${lang}/${HUB_SLUG[lang]}/`

export const guideLangs = (guide: Guide) => (['es', 'en', 'ru'] as Lang[]).filter((lang) => guide.copy[lang])

export const guidePath = (guide: Guide, lang: Lang) => {
  const copy = guide.copy[lang]
  if (!copy) throw new Error(`guide ${guide.id} has no ${lang} version`)
  return `${guidesHubPath(lang)}${copy.slug}/`
}
