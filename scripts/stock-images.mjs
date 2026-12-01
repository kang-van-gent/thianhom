/**
 * Makes AVIF versions and a 768px size for the stock photos listed in app/data/media.json.
 * It uses the largest WebP of each photo. Run `npm run images` after adding or replacing one.
 */
import { readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const folder = new URL('../public/images/', import.meta.url).pathname
const list = new URL('../app/data/media.json', import.meta.url)
const media = JSON.parse(await readFile(list, 'utf8'))

for (const [name, image] of Object.entries(media)) {
  const largest = Math.max(...image.sizes)
  const source = await readFile(`${folder}${name}-${largest}.webp`)
  image.sizes = [...new Set([...image.sizes, ...(largest > 768 ? [768] : [])])].sort((a, b) => a - b)
  for (const width of image.sizes) {
    await sharp(source).resize(width).avif({ quality: 50 }).toFile(`${folder}${name}-${width}.avif`)
    if (width === 768) await sharp(source).resize(width).webp({ quality: 74 }).toFile(`${folder}${name}-${width}.webp`)
  }
}
await writeFile(list, `${JSON.stringify(media, null, 1)}\n`)
