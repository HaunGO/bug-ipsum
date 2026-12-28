import { Section } from '../Section'

export function ChromeControlsSection() {
  return (
    <Section
      id="chrome-controls"
      kicker="09 — Controls"
      title="Theme"
      lede="Plate (light) and cabinet (dark) share the same semantic tokens."
    >
      <div className="rounded-plate border border-border bg-background p-6">
        <p className="max-w-xl font-text text-sm text-muted-foreground">
          <code className="font-mono text-xs">ThemeProvider</code> paints{' '}
          <code className="font-mono text-xs">html.light</code> or{' '}
          <code className="font-mono text-xs">html.dark</code>. A saved choice persists to{' '}
          <code className="font-mono text-xs">localStorage.theme</code>.
        </p>
      </div>
    </Section>
  )
}
