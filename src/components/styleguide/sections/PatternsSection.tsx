import { Section } from '../Section'

const PATTERNS = [
  { name: 'Navigation', source: 'Navigation.tsx, site-nav.ts', rule: 'API, Docs, Examples, Gallery and Style Guide in both header and footer.' },
  { name: 'Wordmark', source: 'Wordmark.tsx', rule: 'Traced mark.svg, vertical rule, stacked Bug / italic Ipsum.' },
  { name: 'Hero', source: 'EditorialHero.tsx', rule: 'Headline on paper, hero plate WebP, specimen card cycles the catalog.' },
  { name: 'Feature strip', source: 'FeatureStrip.tsx', rule: 'Four centred features, each with a line icon.' },
  { name: 'Collection band', source: 'CollectionBand.tsx', rule: 'Catalog tiles from HOMEPAGE_COLLECTION_TILES, each opening the builder.' },
  { name: 'Page header', source: 'PageHeader.tsx', rule: 'Kicker, headline with an italic emphasis, and a short lede.' },
  { name: 'Buttons', source: 'button.tsx', rule: 'Default = ink fill on paper; outline for secondary.' },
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