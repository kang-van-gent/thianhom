import media from '~/data/media.json'
import { isSalonImage, salonImages } from '~/data/salon'
import { previewApproved } from '~/data/salon-approval'
import salonMedia from '~/data/salon-media.json'

interface Media { w: number; h: number; sizes: number[] }
const files: Record<string, Media> = { ...media, ...salonMedia }

/** Decides which picture may be shown. All pictures go through here. */
export function useImages() {
  const { copy, locale, isLive } = useSite()

  /** Returns `null` when the picture must stay hidden. */
  function resolve(name: string) {
    if (!isSalonImage(name)) return { file: name, media: files[name]!, alt: copy.value.alt[name] ?? '', focus: '50% 50%', stock: true }
    const image = salonImages[name]
    const salonFile = isLive && !previewApproved[image.photo] ? image.original : image.preview
    if (salonFile) return { file: salonFile, media: files[salonFile]!, alt: image.alt[locale.value], focus: image.focus, stock: false }
    if (!image.fallback) return null
    return { file: image.fallback, media: files[image.fallback]!, alt: copy.value.alt[image.fallback] ?? '', focus: '50% 50%', stock: true }
  }

  return { resolve, available: (name: string) => resolve(name) !== null, isStock: (name: string) => resolve(name)?.stock === true }
}
