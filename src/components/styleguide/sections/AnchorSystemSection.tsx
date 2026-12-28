import { Section } from '../Section'

const CLASSES = [
  ['.fg-shell', 'Shared 1440px page column for the header, footer and pages'],
  ['.fg-kicker', 'Small tracked serif capitals for specimen labels'],
  ['.fg-rule', 'Ink rule used between sections'],
  ['.fg-hero-plate', 'Precomposed hero plate WebP (subject + paper dissolve)'],
  ['.fg-specimen-card', 'Double-ruled specimen card'],
  ['BotanicalEngraving', 'Traced engravings from branding refs (`public/botanical/*.webp`)'],
  ['.fg-code', 'Code sample block'],
] as const

export function AnchorSystemSection() {
  return (
    <Section
      id="anchor-system"
      kicker="08 — Layout"
      title="Field-guide layout (fg-*)"
      lede="Pages sit on warm paper inside one shared column. Photographs carry the colour, and fine ink rules divide the sections."
    >
      <ul className="divide-y divide-border border-y border-border font-mono text-xs">
        {CLASSES.map(([name, note]) => (
          <li key={name} className="grid gap-2 py-3 sm:grid-cols-[12rem_1fr]">
            <code className="text-foreground">{name}</code>
            <span className="text-muted-foreground">{note}</span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
