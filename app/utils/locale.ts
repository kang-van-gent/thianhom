export type Locale = 'nl' | 'en' | 'th'
export type Localized = Record<Locale, string>

export const LOCALES: Locale[] = ['nl', 'en', 'th']
export const LANGUAGE_TAG: Localized = { nl: 'nl-BE', en: 'en', th: 'th-TH' }

/** The URL prefix decides the language. Anything unknown falls back to Dutch. */
export function localeFromPath(path: string): Locale {
  const first = path.split('/')[1] as Locale
  return LOCALES.includes(first) ? first : 'nl'
}
