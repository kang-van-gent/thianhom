/**
 * Turns the salon photos in app/assets/images into responsive AVIF and WebP files.
 * Run `npm run images` after changing a photo or a crop.
 *
 * The photos are AI-retouched previews, 1122 × 1402 pixels. Some crops deliberately leave out
 * things the retouching invented. Keep those parts out:
 *   08: two oil bottles with made-up labels and product claims
 *   03: garbled lettering ("rty") on the left-hand screen
 */
import { mkdir, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const WIDTHS = [480, 768, 1024, 1440]
const source = file => new URL(`../app/assets/images/${file}`, import.meta.url).pathname
const output = new URL('../public/images/salon/', import.meta.url).pathname

/** name: [file, crop [left, top, width, height] or null for the whole photo, saturation] */
const images = {
  'thai-room': ['01.png', null, 0.9],
  'thai-room-bed': ['01.png', [0, 880, 696, 522], 0.88],
  'window-treatment': ['02.png', null, 0.94],
  'hero-salon': ['02.png', [0, 560, 1122, 631], 0.94], // first frame of public/video/salon.mp4
  'window-bed': ['02.png', [0, 330, 714, 536], 0.92],
  'thai-interior': ['03.png', [338, 240, 784, 980], 0.92],
  'brand-lounge': ['04.png', null, 0.95],
  'treatment-space': ['05.png', null, 0.92],
  'treatment-beds': ['05.png', [0, 540, 1122, 842], 0.92],
  'towel-lotus': ['05.png', [230, 890, 680, 510], 0.9],
  'storefront': ['06.png', [0, 490, 1122, 842], 0.84],
  'waiting-area': ['07.png', null, 0.94],
  'oil-burners': ['08.png', [0, 170, 840, 1050], 0.94],
  'bowls': ['08.png', [0, 812, 1122, 590], 0.94],
}

await mkdir(output, { recursive: true })
const manifest = {}
for (const [name, [file, crop, saturation]] of Object.entries(images)) {
  let image = sharp(source(file))
  if (crop) image = image.extract({ left: crop[0], top: crop[1], width: crop[2], height: crop[3] })
  const { data, info } = await image.modulate({ saturation }).png().toBuffer({ resolveWithObject: true })
  // Never enlarge: use the standard widths that fit, plus the full width.
  const sizes = [...WIDTHS.filter(width => width < info.width), info.width]
  for (const width of sizes) {
    const resized = sharp(data).resize(width)
    await resized.clone().avif({ quality: 54 }).toFile(`${output}${name}-${width}.avif`)
    await resized.clone().webp({ quality: 74 }).toFile(`${output}${name}-${width}.webp`)
  }
  manifest[`salon/${name}`] = { w: info.width, h: info.height, sizes }
}
await writeFile(new URL('../app/data/salon-media.json', import.meta.url), `${JSON.stringify(manifest, null, 1)}\n`)

// Picture used when the site is shared on social media.
await sharp(source('02.png')).extract({ left: 0, top: 800, width: 1122, height: 589 }).resize(1200, 630).jpeg({ quality: 84 }).toFile(`${output}og.jpg`)
