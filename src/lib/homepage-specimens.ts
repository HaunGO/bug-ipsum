import { getImageByIndex, SPECIMEN_COUNT, bugImages } from '@/lib/bug-images'

/** Default specimen for the URL builder — beetle on a leaf (`bugImages[10]`). */
export const HERO_DEFAULT_SPECIMEN_INDEX = 10

/** Photos approved to open the homepage hero; one is picked at random per load. */
export const APPROVED_HERO_SPECIMENS = [
  10, // Beetle on a leaf
  6, // Ladybug softy
  14, // Jumping spider
  0, // Leaf footed bug on a window 2
  1, // Black widow underbelly
  2, // Leaf footed bug on a window 1
  12, // Little green leaf bug
] as const

/** Fig. callout, as [x, y] percentages of the uncropped hero plate. */
export type HeroCallout = { label: [number, number]; anchor: [number, number]; from?: [number, number] }

export const HERO_CALLOUT: Partial<Record<number, HeroCallout>> = {
  10: { label: [15, 5], anchor: [32, 27] },
  6: { label: [13, 5], anchor: [29.5, 37] },
  14: { label: [14, 7], anchor: [28, 25] },
  0: { label: [9, 12], anchor: [33, 50] },
  1: { label: [12, 7], from: [27, 14], anchor: [31.5, 56] },
  2: { label: [8, 6], from: [29, 13], anchor: [32, 47] },
  12: { label: [10, 7], anchor: [32, 42] },
}

export function randomHeroSpecimen(): number {
  return APPROVED_HERO_SPECIMENS[Math.floor(Math.random() * APPROVED_HERO_SPECIMENS.length)]
}

export function heroCalloutFor(index: number): HeroCallout | null {
  return HERO_CALLOUT[index] ?? null
}

/** Collection band tiles on the homepage (indices into `bugImages`). */
export const HOMEPAGE_COLLECTION_TILES = [10, 4, 6, 20] as const

export function specimenPhotoPath(index: number): string {
  return `/images/bugs/only/${getImageByIndex(index)}`
}

/** Homepage hero plate — insect cut out with paper dissolve (`scripts/hero-plates/build.mjs`). */
export function heroPlatePath(index: number): string {
  return `/images/hero/${specimenNumber(index)}.webp`
}

/** Phone hero plate — the same cutout, filling a square frame. */
export function heroMobilePlatePath(index: number): string {
  return `/images/hero/mobile/${specimenNumber(index)}.webp`
}

export function specimenNumber(index: number): string {
  return String(index).padStart(3, '0')
}

export { bugImages, SPECIMEN_COUNT }