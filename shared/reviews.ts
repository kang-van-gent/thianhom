/** What /api/google-reviews sends to the browser. */
export interface GoogleReview {
  author: string
  /** The reviewer's Google Maps profile. */
  authorUrl?: string
  rating: number
  text: string
  /** True when Google translated the text into the page language. */
  translated: boolean
  /** "2 weken geleden", already in the page language. */
  when: string
  publishTime?: string
}

export interface GoogleReviews {
  rating: number | null
  count: number
  /** The salon on Google Maps. */
  url: string
  /** Opens Google's "write a review" form for the salon. */
  writeUrl: string
  reviews: GoogleReview[]
}
