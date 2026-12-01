/**
 * Has the owner confirmed that the retouched photo shows the salon as it really is?
 * Change a photo to `true` only after the owner approves it. This file has no imports,
 * so nuxt.config.ts can use it to leave unapproved files out of live builds.
 */
export const previewApproved = {
  '01-thai-room': false,
  '02-window-treatment': false,
  '03-thai-interior': false,
  '04-brand-lounge': false, // Also check the logo.
  '05-treatment-space': false,
  '06-storefront': false, // Also check the window posters. An original photo is best for directions.
  '07-waiting-area': false,
  '08-massage-tools': false, // Shown without the two oil bottles, because their labels are made up.
}

export type PhotoId = keyof typeof previewApproved

/**
 * Pictures and videos made from each photo, without the width or file type. Used to clean up live builds.
 * Keep old names here while their files are still in public/images/salon (oil-burners-wide is unused).
 */
export const previewFiles: Record<PhotoId, string[]> = {
  '01-thai-room': ['thai-room', 'thai-room-bed'],
  '02-window-treatment': ['window-treatment', 'hero-salon', 'window-bed', 'og', 'salon', 'salon-sm'],
  '03-thai-interior': ['thai-interior'],
  '04-brand-lounge': ['brand-lounge'],
  '05-treatment-space': ['treatment-space', 'treatment-beds', 'towel-lotus'],
  '06-storefront': ['storefront'],
  '07-waiting-area': ['waiting-area'],
  '08-massage-tools': ['oil-burners', 'oil-burners-wide', 'bowls'],
}
