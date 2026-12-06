import { concerns, services } from '../../app/data/services'

const LOCALES = ['nl', 'en', 'th'] as const
const TAGS = { nl: 'nl-BE', en: 'en', th: 'th-TH' }
type Paths = Record<(typeof LOCALES)[number], string>

const same = (nl: string, other: string): Paths => ({ nl: `/nl/${nl}`, en: `/en/${other}`, th: `/th/${other}` })

/** Lists only indexable pages, so it stays empty in preview or without a domain. */
export default defineEventHandler((event) => {
  const { siteStage, siteUrl } = useRuntimeConfig(event).public
  const base = siteUrl.replace(/\/$/, '')
  const published = services.filter(s => s.approved && s.published)

  const pages: Paths[] = siteStage === 'live' && base
    ? [
        same('', ''), same('massages/', 'massages/'), same('klachten/', 'body-concerns/'), same('over-ons/', 'about/'), same('contact/', 'contact/'), same('reviews/', 'reviews/'),
        ...(published.some(s => s.prices.length) ? [same('prijzen/', 'prices/')] : []),
        ...published.map(s => same(`massages/${s.slug.nl}/`, `massages/${s.slug.en}/`)),
        ...concerns.map(c => same(`klachten/${c.slug.nl}/`, `body-concerns/${c.slug.en}/`)),
      ]
    : []

  const urls = pages.flatMap((paths) => {
    const links = [
      ...LOCALES.map(l => `<xhtml:link rel="alternate" hreflang="${TAGS[l]}" href="${base}${paths[l]}"/>`),
      `<xhtml:link rel="alternate" hreflang="x-default" href="${base}${paths.nl}"/>`,
    ].join('')
    return LOCALES.map(l => `<url><loc>${base}${paths[l]}</loc>${links}</url>`)
  })

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
})
