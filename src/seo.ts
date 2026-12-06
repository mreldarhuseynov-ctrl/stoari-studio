import type { Lang } from './content'

const meta = {
  en: { title: 'STOARI | Luxury Video in Marbella: Property, Supercars, Yachts', description: 'Film, photography, drone and FPV for luxury property, supercars and yachts in Marbella and the Costa del Sol.', locale: 'en_GB' },
  es: { title: 'STOARI | Vídeo de lujo en Marbella: inmuebles, superdeportivos y yates', description: 'Vídeo, fotografía, dron y FPV para inmuebles de lujo, superdeportivos y yates en Marbella y la Costa del Sol.', locale: 'es_ES' },
  ru: { title: 'STOARI | Видео для люкс-сегмента в Марбелье: недвижимость, суперкары, яхты', description: 'Видео, фотография, дрон и FPV для элитной недвижимости, суперкаров и яхт в Марбелье и на Коста-дель-Соль.', locale: 'ru_RU' },
}

export function updateMetadata(lang: Lang) {
  const m = meta[lang]
  document.title = m.title
  const set = (selector: string, value: string) => document.querySelector(selector)?.setAttribute('content', value)
  set('meta[name="description"]', m.description)
  set('meta[property="og:title"]', m.title)
  set('meta[property="og:description"]', m.description)
  set('meta[property="og:locale"]', m.locale)
  set('meta[name="twitter:title"]', m.title)
  set('meta[name="twitter:description"]', m.description)
}
