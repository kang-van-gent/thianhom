interface PageSeo { title: string; description: string; noindex?: boolean }

export function usePageSeo(seo: PageSeo) {
  const { locale, isLive, alternatePath } = useSite()
  const { isStock } = useImages()
  const shareImage = isStock('window-treatment') ? '/images/og.jpg' : '/images/salon/og.jpg'
  const route = useRoute()
  const siteUrl = useRuntimeConfig().public.siteUrl.replace(/\/$/, '')
  const path = route.path.endsWith('/') ? route.path : `${route.path}/`

  useSeoMeta({
    title: seo.title,
    description: seo.description,
    robots: isLive && !seo.noindex ? 'index, follow' : 'noindex, nofollow',
    ogTitle: seo.title,
    ogDescription: seo.description,
    ogType: 'website',
    ogSiteName: 'Thianhom Massage',
    ogLocale: ({ nl: 'nl_BE', en: 'en_GB', th: 'th_TH' } as const)[locale.value],
    ogUrl: siteUrl ? siteUrl + path : undefined,
    ogImage: siteUrl ? siteUrl + shareImage : undefined,
    twitterCard: 'summary_large_image',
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
