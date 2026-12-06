import type { Lang } from './content'

export const META = {
  en: { title: 'STOARI | Media Agency for Luxury Brands in Marbella', description: 'Brand films, AI video, photography and social content for luxury brands in Marbella: luxury real estate, supercars, yachts and premium brands on the Costa del Sol.', locale: 'en_GB' },
  es: { title: 'STOARI | Agencia de medios para marcas de lujo en Marbella', description: 'Vídeo de marca, vídeo con IA, fotografía y redes sociales para marcas de lujo en Marbella: inmobiliaria de lujo, superdeportivos, yates y marcas premium en la Costa del Sol.', locale: 'es_ES' },
  ru: { title: 'STOARI | Медиаагентство для люксовых брендов в Марбелье', description: 'Имиджевые фильмы, видео с ИИ, фото и контент для соцсетей для люксовых брендов в Марбелье: элитная недвижимость, суперкары, яхты и премиальные бренды на Коста-дель-Соль.', locale: 'ru_RU' },
}

export function updateMetadata(lang: Lang) {
  const m = META[lang]
  document.title = m.title
  const set = (selector: string, value: string) => document.querySelector(selector)?.setAttribute('content', value)
  set('meta[name="description"]', m.description)
  set('meta[property="og:title"]', m.title)
  set('meta[property="og:description"]', m.description)
  set('meta[property="og:locale"]', m.locale)
  set('meta[name="twitter:title"]', m.title)
  set('meta[name="twitter:description"]', m.description)
}
