import type { Copy } from '~/content/nl'
import type { Concern, ConcernId, Service, ServiceId } from '~/data/services'
import { business } from '~/data/business'
import { concerns, services } from '~/data/services'

const loaders: Record<Locale, () => Promise<Copy>> = {
  nl: () => import('~/content/nl').then(m => m.nl),
  en: () => import('~/content/en').then(m => m.en),
  th: () => import('~/content/th').then(m => m.th),
}
// The copy never changes after loading, so sharing it between server requests is safe.
const cache: Partial<Record<Locale, Copy>> = {}

export async function loadCopy(locale: Locale) {
  cache[locale] ??= await loaders[locale]()
}

/**
 * Copy, links and published content for the current page.
 *
 * The language comes from the route. Inside a page, Nuxt keeps `useRoute()` fixed
 * to that page, so its text does not change language while the page animates out.
 */
export function useSite() {
  const route = useRoute()
  const localePath = useLocalePath()
  const routeBaseName = useRouteBaseName()
  const { siteStage } = useRuntimeConfig().public

  const isLive = siteStage === 'live'
  const locale = computed(() => localeFromPath(route.path))
  const copy = computed(() => cache[locale.value]!)

  const visibleServices: Service[] = isLive ? services.filter(s => s.approved && s.published) : services
  const showLegalPages = !isLive || business.legalPagesApproved

  function pathFor(name: string, slug?: string, target: Locale = locale.value) {
    const path = localePath({ name, params: slug ? { slug } : {} } as any, target)
    return path.endsWith('/') ? path : `${path}/`
  }
  const servicePath = (service: Service) => pathFor('massages-slug', service.slug[locale.value])
  const concernPath = (concern: Concern) => pathFor('concerns-slug', concern.slug[locale.value])

  /** The same page in another language. Falls back to that language's home page. */
  function alternatePath(target: Locale) {
    const name = routeBaseName(route)?.toString()
    if (!name) return pathFor('index', undefined, target)
    const slug = route.params.slug?.toString()
    if (!slug) return pathFor(name, undefined, target)
    const list: { slug: Localized }[] = name === 'massages-slug' ? visibleServices : concerns
    const match = list.find(item => item.slug[locale.value] === slug)
    return match ? pathFor(name, match.slug[target], target) : pathFor('index', undefined, target)
  }

  const servicesById = (ids: ServiceId[]) => ids.flatMap(id => visibleServices.find(s => s.id === id) ?? [])
  const concernsById = (ids: ConcernId[]) => ids.flatMap(id => concerns.find(c => c.id === id) ?? [])

  return { locale, copy, isLive, business, concerns, visibleServices, showLegalPages, pathFor, servicePath, concernPath, alternatePath, servicesById, concernsById }
}
