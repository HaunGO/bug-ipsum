import { Section } from '../Section'

const TOKENS = [
  ['--ha-nav-block', 'Reserved height for nav inside hero shell'],
  ['--ha-body-height', 'calc(100dvh - nav block)'],
  ['--ha-copy-reserve', 'Minimum width kept for headline column'],
  ['--ha-anchor-width', 'Specimen panel width (clamped to dvw)'],
  ['--ha-corner-size', 'Photo mount corner SVG size'],
  ['--ha-copy-max', 'Max width of hero copy column'],
  ['--ha-grid-gap', 'Copy ↔ anchor gap at lg+'],
] as const

const CLASSES = [
  ['.ha-page', 'Homepage wrapper — no horizontal overflow'],
  ['.ha-shell', '100dvh hero shell'],
  ['.ha-body', 'Hero grid / positioning context'],
  ['.ha-anchor', 'Top-right specimen panel (always in DOM)'],
  ['.ha-copy', 'Headline column; overflow-y inside body height'],
  ['.ha-feature-specimen', 'Feature strip catalog thumbnail frame'],
] as const

export function AnchorSystemSection() {
  return (
    <Section
      id="anchor-system"
      kicker="08 — Layout"
      title="Homepage anchor system (ha-*)"
      lede="Viewport caps beat content preferences. The specimen panel is absolutely positioned top-right below lg, then grid column two at lg+. All sizing uses dvw/dvh-aware CSS variables on :root."
    >
      <div className="space-y-10">
        <div>
          <h3 className="font-mono text-sm text-foreground">CSS variables</h3>
          <ul className="mt-4 divide-y divide-border border-y border-border font-mono text-xs">
            {TOKENS.map(([name, note]) => (
              <li key={name} className="grid gap-2 py-3 sm:grid-cols-[12rem_1fr]">
                <code className="text-foreground">{name}</code>
                <span className="text-muted-foreground">{note}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-sm text-foreground">Utility classes</h3>
          <ul className="mt-4 divide-y divide-border border-y border-border font-mono text-xs">
            {CLASSES.map(([name, note]) => (
              <li key={name} className="grid gap-2 py-3 sm:grid-cols-[12rem_1fr]">
                <code className="text-foreground">{name}</code>
                <span className="text-muted-foreground">{note}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="font-text text-sm text-muted-foreground">
          Reference implementation: <code className="font-mono text-xs">EditorialHero.tsx</code>,{' '}
          <code className="font-mono text-xs">globals.css</code> (<code className="font-mono text-xs">@layer components</code>
          ). Homepage specimens: <code className="font-mono text-xs">src/lib/homepage-specimens.ts</code>.
        </p>
      </div>
    </Section>
  )
}