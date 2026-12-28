'use client'

import { Section } from '../Section'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

export function ChromeControlsSection() {
  return (
    <Section
      id="chrome-controls"
      kicker="09 — Controls"
      title="Theme control"
      lede="The butterfly in the footer switches between plate (light) and cabinet (dark)."
    >
      <div className="rounded-plate border border-border bg-background p-6">
        <p className="max-w-xl font-text text-sm text-muted-foreground">
          <code className="font-mono text-xs">role=&quot;switch&quot;</code> with{' '}
          <code className="font-mono text-xs">aria-checked</code> mirrors{' '}
          <code className="font-mono text-xs">resolvedTheme</code>. The choice persists to{' '}
          <code className="font-mono text-xs">localStorage.theme</code>.
        </p>
        <div className="mt-4 inline-block rounded-plate border border-dashed border-border p-4">
          <ThemeToggle />
        </div>
      </div>
    </Section>
  )
}
