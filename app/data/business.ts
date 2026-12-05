/**
 * Single source of truth for business facts.
 * `null` means "waiting for the owner": the site then shows a "call us" text.
 * Never fill these in from directory sites, because their data conflicts.
 */
export interface OpeningHours { days: string[]; opens: string; closes: string }

export const business = {
  name: 'Thianhom Massage',
  street: 'Maalse Steenweg 34',
  postalCode: '8310',
  city: { nl: 'Brugge', en: 'Bruges', th: 'บรูจส์ (Brugge)' },
  country: 'BE',
  phoneDisplay: '+32 465 02 96 90',
  phoneLocal: '0465 02 96 90',
  phoneUri: 'tel:+32465029690',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Thianhom%20Massage%20Maalse%20Steenweg%2034%208310%20Brugge',
  mapEmbedUrl: 'https://www.google.com/maps?q=Maalse%20Steenweg%2034%2C%208310%20Brugge&output=embed',
  /** Schema.org day names, e.g. { days: ['Monday'], opens: '10:00', closes: '20:00' } */
  openingHours: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '20:00' }] as OpeningHours[] | null,
  legal: null as { entity: string; enterpriseNumber: string; email: string } | null,
  /** Set to true after the owner or a legal reviewer signs off the legal pages. */
  legalPagesApproved: false,
}
