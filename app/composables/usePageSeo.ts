interface PageSeo {
  /** The page part only. The shop name is always added in front: "Thianhom Massage | <title>". */
  title: string
  description: string
  noindex?: boolean
}

export const BRAND = 'Thianhom Massage'
export const brandTitle = (title?: string) => title ? `${BRAND} | ${title}` : BRAND

export function usePageSeo(seo: PageSeo) {
  const { locale, isLive, alternatePath } = useSite()
  const { isStock } = useImages()
  const shareImage = isStock('window-treatment') ? '/images/og.jpg' : '/images/salon/og.jpg'
  const route = useRoute()
  const siteUrl = useRuntimeConfig().public.siteUrl.replace(/\/$/, '')
  const path = route.path.endsWith('/') ? route.path : `${route.path}/`

  const title = brandTitle(seo.title)
  useSeoMeta({
    title,
    description: seo.description,
    robots: isLive && !seo.noindex ? 'index, follow' : 'noindex, nofollow',
    ogTitle: title,
    ogDescription: seo.description,
    ogType: 'website',
    ogSiteName: BRAND,
    ogLocale: ({ nl: 'nl_BE', en: 'en_GB', th: 'th_TH' } as const)[locale.value],
    ogUrl: siteUrl ? siteUrl + path : undefined,
    ogImage: siteUrl ? siteUrl + shareImage : undefined,
    ogImageAlt: BRAND,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: seo.description,
  })

  // Canonical and hreflang must be absolute, so they need the final domain.
  if (siteUrl) {
    useHead({
      link: [
        { rel: 'canonical', href: siteUrl + path },
        ...LOCALES.map(code => ({ rel: 'alternate' as const, hreflang: LANGUAGE_TAG[code], href: siteUrl + alternatePath(code) })),
        { rel: 'alternate', hreflang: 'x-default', href: siteUrl + alternatePath('nl') },
      ],
    })
  }
}
