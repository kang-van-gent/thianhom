import { business } from '../../app/data/business'
import type { GoogleReviews } from '../../shared/reviews'

/**
 * Reviews of the salon from the Google Places API (New).
 *
 * The browser asks for this after the page loads, so the API key stays on the server and visitors
 * never connect to Google. Google returns at most 5 reviews, chosen by Google ("most relevant").
 * Vercel's CDN keeps each language's answer for CACHE_HOURS, which keeps the number of paid calls low.
 */
const CACHE_HOURS = 12
const LANGUAGES = ['nl', 'en', 'th']
const API = 'https://places.googleapis.com/v1'

interface LocalizedText { text: string; languageCode: string }
interface Place {
  id: string
  rating?: number
  userRatingCount?: number
  googleMapsUri?: string
  reviews?: {
    rating?: number
    text?: LocalizedText
    originalText?: LocalizedText
    relativePublishTimeDescription?: string
    publishTime?: string
    authorAttribution?: { displayName?: string; uri?: string }
  }[]
}

/** Found once per server instance when NUXT_GOOGLE_PLACE_ID is not set. "IDs only" text searches are free. */
let foundPlaceId: string | undefined

async function findPlaceId(key: string) {
  const result = await $fetch<{ places?: { id: string }[] }>(`${API}/places:searchText`, {
    method: 'POST',
    headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'places.id' },
    body: { textQuery: `${business.name}, ${business.street}, ${business.postalCode} ${business.city.nl}`, regionCode: 'BE' },
  })
  return result.places?.[0]?.id
}

export default defineEventHandler(async (event): Promise<GoogleReviews> => {
  const { googlePlacesApiKey: key, googlePlaceId } = useRuntimeConfig(event)
  if (!key) throw createError({ statusCode: 503, statusMessage: 'Google reviews are not set up' })

  const lang = String(getQuery(event).lang ?? '')
  const languageCode = LANGUAGES.includes(lang) ? lang : 'nl'

  try {
    const id = googlePlaceId || (foundPlaceId ??= await findPlaceId(key))
    if (!id) throw new Error('Place not found')

    const place = await $fetch<Place>(`${API}/places/${encodeURIComponent(id)}`, {
      query: { languageCode, regionCode: 'BE' },
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': 'id,rating,userRatingCount,googleMapsUri,reviews' },
    })

    setHeader(event, 'cache-control', `public, max-age=0, s-maxage=${CACHE_HOURS * 3600}, stale-while-revalidate=86400`)
    return {
      rating: place.rating ?? null,
      count: place.userRatingCount ?? 0,
      url: place.googleMapsUri ?? business.directionsUrl,
      writeUrl: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(place.id)}`,
      reviews: (place.reviews ?? [])
        .filter(review => review.text?.text || review.originalText?.text)
        .map(review => ({
          author: review.authorAttribution?.displayName ?? 'Google',
          authorUrl: review.authorAttribution?.uri,
          rating: review.rating ?? 0,
          text: (review.text ?? review.originalText)!.text,
          translated: !!review.text && !!review.originalText && review.text.languageCode !== review.originalText.languageCode,
          when: review.relativePublishTimeDescription ?? '',
          publishTime: review.publishTime,
        })),
    }
  }
  catch (error) {
    console.error('[google-reviews]', error)
    throw createError({ statusCode: 502, statusMessage: 'Google reviews are unavailable' })
  }
})
