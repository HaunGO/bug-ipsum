'use client'

import { Section } from '../Section'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

export function ChromeControlsSection() {
  return (
    <Section
      id="chrome-controls"
      kicker="09 — Controls"
      title="Theme & view chrome"
      lede="Fixed controls sit above ha-anchor (z-index 50). They must reflect real state: plate/cabinet on html, and homepage sections for view navigation."
    >
      <div className="space-y-8">
        <div className="rounded-plate border border-border bg-background p-6">
          <h3 className="font-mono text-sm text-foreground">Theme control</h3>
          <p className="mt-2 max-w-xl font-text text-sm text-muted-foreground">
            Class <code className="font-mono text-xs">.theme-control</code> —{' '}
            <code className="font-mono text-xs">role="switch"</code>, <code className="font-mono text-xs">aria-checked</code>{' '}
            mirrors <code className="font-mono text-xs">resolvedTheme</code>. Persists to{' '}
            <code className="font-mono text-xs">localStorage.theme</code>. Right inset includes{' '}
            <code className="font-mono text-xs">+ 1.5em</code> for scrollbar clearance.
          </p>
          <p className="mt-4 specimen-label">Live specimen (page corner keeps working copy)</p>
          <div className="relative mt-3 inline-block rounded-plate border border-dashed border-border p-8">
            <ThemeToggle />
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              Demo frame — production control is fixed to the viewport
            </p>
          </div>
        </div>

        <div className="rounded-plate border border-border bg-background p-6">
          <h3 className="font-mono text-sm text-foreground">View navigator</h3>
          <p className="mt-2 max-w-xl font-text text-sm text-muted-foreground">
            Class <code className="font-mono text-xs">.ha-view-control</code> on the homepage only. Cycles{' '}
            <code className="font-mono text-xs">#hero</code> → <code className="font-mono text-xs">#collection</code> →{' '}
            <code className="font-mono text-xs">#features</code> via <code className="font-mono text-xs">scrollIntoView</code>.
            IntersectionObserver tracks the active view for the next target label.
          </p>
          <ul className="mt-4 space-y-2 font-mono text-xs text-muted-foreground">
            <li>
              <code className="text-foreground">.ha-view-control__action</code> — primary button
            </li>
            <li>
              <code className="text-foreground">.ha-view-control__target</code> — next section name
            </li>
          </ul>
        </div>
      </div>
    </Section>
  )
}