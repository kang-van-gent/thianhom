import type { Localized } from '~/utils/locale'

export type ServiceId = 'thai' | 'oil' | 'relaxation' | 'deep' | 'foot' | 'back' | 'sports'
export type ConcernId = 'neck' | 'backTension' | 'legs' | 'stress' | 'muscle' | 'stiffness'

export interface Service {
  id: ServiceId
  slug: Localized
  /** The owner has confirmed that the salon offers this. */
  approved: boolean
  /** Ready for the live site. Only counts when `approved` is also true. */
  published: boolean
  icon: string
  /** Background at the top of the page. Use a wide photo, about 1100px or more. */
  hero: string
  /** Card photo, then the photo further down the page. */
  images: [string, string]
  /** `people: 2` marks a duo price (two people at the same time). */
  prices: { durationMinutes: number; amountEUR: number; people?: 2 }[]
  concernIds: ConcernId[]
}

const s = (nl: string, en: string): Localized => ({ nl, en, th: en })
const pending = { approved: false, published: false, prices: [] }
const confirmed = { approved: true, published: true }
/** From the salon's own price list (December 2026). */
const standard = [{ durationMinutes: 60, amountEUR: 70 }, { durationMinutes: 90, amountEUR: 100 }, { durationMinutes: 120, amountEUR: 130 }]
const duo = { durationMinutes: 60, amountEUR: 130, people: 2 as const }

export const services: Service[] = [
  { id: 'thai', slug: s('thaise-massage', 'thai-massage'), ...pending, icon: 'hand', hero: 'window-treatment', images: ['window-bed', 'watpho-diagram'], concernIds: ['stiffness', 'neck'] },
  { id: 'oil', slug: s('oliemassage', 'oil-massage'), ...confirmed, prices: [...standard, duo], icon: 'droplets', hero: 'frangipani', images: ['bowls', 'oil-burners'], concernIds: ['stress', 'legs', 'stiffness'] },
  { id: 'relaxation', slug: s('ontspanningsmassage', 'relaxation-massage'), ...pending, icon: 'flower', hero: 'lotus-pink', images: ['towel-lotus', 'towel-lotus'], concernIds: ['stress', 'neck', 'backTension', 'legs', 'muscle', 'stiffness'] },
  { id: 'deep', slug: s('deep-tissue-massage', 'deep-tissue-massage'), ...confirmed, prices: [...standard, duo], icon: 'waves', hero: 'silk-diamond', images: ['thai-room-bed', 'thai-room-bed'], concernIds: ['muscle', 'backTension'] },
  { id: 'foot', slug: s('voetmassage', 'foot-massage'), ...pending, icon: 'footprints', hero: 'foot-hands', images: ['foot-hands', 'canal-day'], concernIds: ['legs'] },
  { id: 'back', slug: s('rug-nek-schoudermassage', 'back-neck-shoulder-massage'), ...confirmed, prices: standard, icon: 'person', hero: 'treatment-beds', images: ['treatment-beds', 'neck-laptop'], concernIds: ['neck', 'backTension'] },
  { id: 'sports', slug: s('sportmassage', 'sports-massage'), ...pending, icon: 'activity', hero: 'park-run', images: ['stretch-floor', 'stretch-floor'], concernIds: ['muscle'] },
]

export interface Concern {
  id: ConcernId
  slug: Localized
  icon: string
  image: string
  serviceIds: ServiceId[]
}

export const concerns: Concern[] = [
  { id: 'neck', slug: s('nek-schouders', 'neck-shoulder-tension'), icon: 'person', image: 'neck-laptop', serviceIds: ['back', 'relaxation', 'thai'] },
  { id: 'backTension', slug: s('rug', 'back-tension'), icon: 'armchair', image: 'shoulder-senior', serviceIds: ['back', 'relaxation', 'deep'] },
  { id: 'legs', slug: s('benen-voeten', 'tired-legs-feet'), icon: 'footprints', image: 'senior-walk', serviceIds: ['foot', 'relaxation', 'oil'] },
  { id: 'stress', slug: s('stress', 'stress-relaxation'), icon: 'wind', image: 'lotus-pond', serviceIds: ['relaxation', 'oil'] },
  { id: 'muscle', slug: s('spiervermoeidheid', 'muscle-fatigue'), icon: 'activity', image: 'park-run', serviceIds: ['sports', 'relaxation', 'deep'] },
  { id: 'stiffness', slug: s('stijfheid', 'general-stiffness'), icon: 'sprout', image: 'stretch-senior', serviceIds: ['thai', 'oil', 'relaxation'] },
]
