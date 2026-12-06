import type { GoogleReviews } from '~~/shared/reviews'

/**
 * Google reviews in the page language. They load in the browser after the page appears, never
 * during the build: Google doesn't allow storing its reviews, and this way they stay up to date.
 */
export function useGoogleReviews() {
  const { locale } = useSite()
  const lang = locale.value
  const result = useFetch<GoogleReviews>('/api/google-reviews', { key: `google-reviews-${lang}`, query: { lang }, server: false, lazy: true })

  // The reviews make the page taller, so scroll effects below them need new positions.
  watch(result.data, () => nextTick(() => ScrollTrigger.refresh()))
  return result
}
