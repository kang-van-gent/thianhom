import type { Localized } from '~/utils/locale'
import type { PhotoId } from './salon-approval'

export type SalonImageName =
  | 'thai-room' | 'thai-room-bed' | 'window-treatment' | 'hero-salon' | 'window-bed' | 'thai-interior' | 'brand-lounge' | 'treatment-space'
  | 'treatment-beds' | 'towel-lotus' | 'storefront' | 'waiting-area' | 'oil-burners' | 'bowls'

export interface SalonImage {
  photo: PhotoId
  /** AI-retouched version. Live only after the owner approves the photo. */
  preview: string
  /** Unedited version, if supplied. The live site uses it by default. */
  original: string | null
  /** Licensed stock photo for the live site when neither version can be used. `null` hides the picture. */
  fallback: string | null
  /** CSS object-position: the part to keep in view when the picture is cropped. */
  focus: string
  alt: Localized
}

const image = (photo: PhotoId, name: SalonImageName, focus: string, fallback: string | null, nl: string, en: string, th: string): SalonImage =>
  ({ photo, preview: `salon/${name}`, original: null, fallback, focus, alt: { nl, en, th } })

export const salonImages: Record<SalonImageName, SalonImage> = {
  'thai-room': image('01-thai-room', 'thai-room', '50% 58%', 'thai-tables', 'Navy kamer met een oranje stoel, Thaise doeken en een massagetafel', 'Navy room with an orange chair, Thai textiles and a massage bed', 'ห้องสีกรมท่า มีเก้าอี้สีส้ม ผ้าไทย และเตียงนวด'),
  'thai-room-bed': image('01-thai-room', 'thai-room-bed', '40% 60%', 'silk-diamond', 'Massagetafel met een kleurrijke doek, een paarse handdoek en een lotusbloem', 'Massage bed with a colourful cloth, a purple towel and a lotus flower', 'เตียงนวดปูผ้าลายสีสดใส พร้อมผ้าขนหนูสีม่วงและดอกบัว'),
  'window-treatment': image('02-window-treatment', 'window-treatment', '50% 85%', 'thai-tables', 'Massageruimte bij Thianhom met handdoeken gevouwen als zwanen', 'Massage room at Thianhom with towels folded into swans', 'ห้องนวดของ Thianhom มีผ้าขนหนูพับเป็นรูปหงส์'),
  'hero-salon': image('02-window-treatment', 'hero-salon', '62% 50%', null, 'Massagetafel bij Thianhom met handdoeken gevouwen als zwanen', 'Massage bed at Thianhom with towels folded into swans', 'เตียงนวดของ Thianhom พร้อมผ้าขนหนูพับเป็นรูปหงส์'),
  'window-bed': image('02-window-treatment', 'window-bed', '40% 60%', 'thai-tables', 'Massagetafel met een rood-gouden Thaise doek naast een warme lamp', 'Massage bed with a red and gold Thai cloth beside a warm lamp', 'เตียงนวดปูผ้าไทยสีแดงทองข้างโคมไฟแสงอุ่น'),
  'thai-interior': image('03-thai-interior', 'thai-interior', '45% 50%', null, 'Houten kamerscherm met rode Thaise doeken en een wand met gouden motieven', 'Wooden screen with red Thai textiles and a wall with golden patterns', 'ฉากไม้แขวนผ้าไทยสีแดงและผนังลวดลายสีทอง'),
  'brand-lounge': image('04-brand-lounge', 'brand-lounge', '45% 32%', 'lotus-pink', 'Zithoek met twee stoelen en het verlichte logo van Thianhom', 'Seating area with two chairs and the illuminated Thianhom logo', 'มุมที่นั่งมีเก้าอี้สองตัวและป้ายไฟโลโก้ Thianhom'),
  'treatment-space': image('05-treatment-space', 'treatment-space', '60% 60%', 'thai-tables', 'Massageruimte met gordijnen, houten balken en een blauwe zetel', 'Massage space with curtains, timber beams and a blue sofa', 'พื้นที่นวดมีผ้าม่าน คานไม้ และโซฟาสีน้ำเงิน'),
  'treatment-beds': image('05-treatment-space', 'treatment-beds', '60% 50%', 'neck-laptop', 'Twee massagetafels, met een blauwe zetel op de achtergrond', 'Two massage beds with a blue sofa in the background', 'เตียงนวดสองเตียงและโซฟาสีน้ำเงินด้านหลัง'),
  'towel-lotus': image('05-treatment-space', 'towel-lotus', '60% 60%', 'lotus-pink', 'Gevouwen witte handdoek met een roze lotusbloem', 'Folded white towel with a pink lotus flower', 'ผ้าขนหนูสีขาวพับวางพร้อมดอกบัวสีชมพู'),
  'storefront': image('06-storefront', 'storefront', '50% 38%', 'kruispoort', 'Bakstenen gevel van Thianhom met twee grote ramen en bloembakken', 'Brick front of Thianhom with two large windows and flower boxes', 'ด้านหน้าร้าน Thianhom ผนังอิฐ มีหน้าต่างบานใหญ่สองบานและกระถางดอกไม้'),
  'waiting-area': image('07-waiting-area', 'waiting-area', '45% 62%', 'lotus-pink', 'Twee grijze stoelen met Thaise kussens bij een zachte lamp', 'Two grey chairs with Thai cushions beside a soft lamp', 'เก้าอี้สีเทาสองตัวพร้อมหมอนลายไทยข้างโคมไฟแสงนวล'),
  'oil-burners': image('08-massage-tools', 'oil-burners', '40% 40%', 'lotus-pink', 'Twee oliebranders met kaarslicht en houten massagestokjes', 'Two candlelit oil burners and wooden massage sticks', 'เตาน้ำมันหอมจุดเทียนสองใบและไม้นวด'),
  'bowls': image('08-massage-tools', 'bowls', '85% 40%', 'frangipani', 'Twee aardewerken schaaltjes en een witte bloem', 'Two ceramic bowls and a white flower', 'ถ้วยเซรามิกสองใบและดอกไม้สีขาว'),
}

export const isSalonImage = (name: string): name is SalonImageName => name in salonImages
