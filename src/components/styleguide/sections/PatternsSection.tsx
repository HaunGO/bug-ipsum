import { Section } from '../Section'

const PATTERNS = [
  {
    name: 'Navigation',
    source: 'Navigation.tsx, site-nav.ts',
    rule: 'Header: Examples + Gallery only. Style Guide is footer-only.',
  },
  {
    name: 'Wordmark',
    source: 'Wordmark.tsx',
    rule: 'Presets nav | footer | plate — Fraunces Bug + italic Ipsum.',
  },
  {
    name: 'Hero',
    source: 'EditorialHero.tsx + ha-*',
    rule: 'Specimen anchor + copy; frozen headline scale unless product asks.',
  },
  {
    name: 'Typographic feature',
    source: 'EditorialTypeFeature.tsx + .ha-type-feature',
    rule: 'Oversized catalog count + editorial statement between hero and collection.',
  },
  {
    name: 'Collection band',
    source: 'CollectionBand.tsx',
    rule: 'Catalog tiles from HOMEPAGE_COLLECTION_TILES only.',
  },
  {
    name: 'Feature strip',
    source: 'FeatureStrip.tsx',
    rule: 'One catalog photograph per feature via ha-feature-specimen.',
  },
  {
    name: 'Buttons',
    source: 'button.tsx',
    rule: 'Default = ink fill on plate; outline for secondary.',
  },
] as const

export function PatternsSection() {
  return (
    <Section
      id="patterns"
      kicker="11 — Patterns"
      title="Component patterns"
      lede="Prefer extending these surfaces over new one-off layouts. When Figma and code disagree, record the departure in docs or the audit section."
    >
      <ul className="divide-y divide-border border-y border-border">
        {PATTERNS.map((row) => (
          <li key={row.name} className="grid gap-2 py-4 font-mono text-xs sm:grid-cols-[8rem_10rem_1fr]">
            <span className="text-sm text-foreground">{row.name}</span>
            <code className="text-muted-foreground">{row.source}</code>
            <span className="text-muted-foreground">{row.rule}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}