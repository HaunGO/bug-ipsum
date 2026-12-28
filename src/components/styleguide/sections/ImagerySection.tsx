import { Section } from '../Section'
import {
  APPROVED_HERO_SPECIMENS,
  HERO_DEFAULT_SPECIMEN_INDEX,
  HOMEPAGE_COLLECTION_TILES,
  SPECIMEN_COUNT,
} from '@/lib/homepage-specimens'
import { filenameToLabel, formatPlateNumber } from '@/lib/specimen-labels'
import { getImageByIndex } from '@/lib/bug-images'

const RULES = [
  'Use only files listed in bugImages — order is part of the public API.',
  'Serve marketing stills from /images/bugs/only/; dynamic sizing via /api/...?image=N.',
  'Homepage defaults live in homepage-specimens.ts — do not hardcode paths in components.',
  'Alt text: common name + catalog context; decorative repeats use sr-only labels.',
  'Never use stock URLs, picsum, or AI-generated insect stand-ins on product UI.',
] as const

export function ImagerySection() {
  const heroFile = getImageByIndex(HERO_DEFAULT_SPECIMEN_INDEX)
  const heroLabel = filenameToLabel(heroFile)

  return (
    <Section
      id="imagery"
      kicker="10 — Photography"
      title="Bug photography & catalog"
      lede="Bug Ipsum is a photography service. The catalog is the brand. UI chrome stays neutral so specimens carry color."
    >
      <div className="space-y-8">
        <ul className="space-y-3 font-text text-sm leading-relaxed text-muted-foreground">
          {RULES.map((rule) => (
            <li key={rule} className="border-l-2 border-accent/40 pl-4">
              {rule}
            </li>
          ))}
        </ul>

        <div className="rounded-plate border border-border bg-background p-6 font-mono text-xs">
          <p className="specimen-label">Catalog</p>
          <p className="mt-3 text-sm text-foreground">{SPECIMEN_COUNT} photographs · index 0–{SPECIMEN_COUNT - 1}</p>
          <p className="mt-2 text-muted-foreground">
            Module: <code>src/lib/bug-images.ts</code> · homepage map: <code>src/lib/homepage-specimens.ts</code>
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <figure className="rounded-plate border border-border bg-muted/20 p-5">
            <figcaption className="specimen-label">Default specimen</figcaption>
            <p className="mt-2 font-display text-xl italic">{heroLabel}</p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              {formatPlateNumber(HERO_DEFAULT_SPECIMEN_INDEX)} · {heroFile}
            </p>
            <img
              src={`/images/hero/${String(HERO_DEFAULT_SPECIMEN_INDEX).padStart(3, '0')}.webp`}
              alt=""
              className="mt-4 aspect-[1800/1216] w-full max-w-[14rem] rounded-plate border border-border object-cover"
            />
          </figure>
          <div className="rounded-plate border border-border bg-background p-5 font-mono text-xs">
            <p className="specimen-label">Homepage indices</p>
            <dl className="mt-3 space-y-2 text-muted-foreground">
              <div>
                <dt className="text-foreground">Hero, random per load</dt>
                <dd>{APPROVED_HERO_SPECIMENS.join(', ')}</dd>
              </div>
              <div>
                <dt className="text-foreground">Collection tiles</dt>
                <dd>{HOMEPAGE_COLLECTION_TILES.join(', ')}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </Section>
  )
}