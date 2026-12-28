import { getImageByIndex, SPECIMEN_COUNT, bugImages } from '@/lib/bug-images'

/** Figma hero default — beetle on a leaf (`bugImages[10]`). */
export const HERO_DEFAULT_SPECIMEN_INDEX = 10

/** Collection band tiles on the homepage (all catalog photographs). */
export const HOMEPAGE_COLLECTION_TILES = [10, 25, 6, 14] as const

/** One real specimen per feature card (indices into `bugImages`). */
export const HOMEPAGE_FEATURE_SPECIMENS = [
  10, // Real Photography — beetle on a leaf
  15, // Full Control — jumping spider
  26, // Easy to Integrate — bumble bee
  7, // Fast & Reliable — easter-bugs-1 (catalog macro)
] as const

export function specimenPhotoPath(index: number): string {
  return `/images/bugs/only/${getImageByIndex(index)}`
}

export function randomSpecimenIndex(): number {
  const limit = Math.floor(0x100000000 / SPECIMEN_COUNT) * SPECIMEN_COUNT
  const buf = new Uint32Array(1)
  let value = 0
  do {
    crypto.getRandomValues(buf)
    value = buf[0]
  } while (value >= limit)
  return value % SPECIMEN_COUNT
}

export { bugImages, SPECIMEN_COUNT }