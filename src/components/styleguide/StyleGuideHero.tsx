import Link from 'next/link'

import { Button } from '@/components/ui/button'

const EDITION = '2026.12'

export function StyleGuideHero() {
  return (
    <header className="styleguide-hero-band">
      <div className="mx-auto max-w-[1440px] px-6 pb-14 pt-10 lg:px-14 lg:pb-20 lg:pt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Ref. BI·SG·000 · Edition {EDITION}
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Foundations first · plate ↔ cabinet
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,22rem)] lg:items-end lg:gap-16">
          <div>
            <h1 className="font-display text-foreground">
              <span className="block text-5xl font-normal leading-[0.92] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                Style
              </span>
              <span className="mt-1 block text-5xl font-normal italic leading-[0.92] tracking-[-0.04em] text-muted-foreground sm:text-6xl lg:text-7xl">
                guide.
              </span>
            </h1>
            <p className="type-lede-hero mt-8 max-w-2xl">
              The right and proper reference for Bug Ipsum: typography, color, spacing, the homepage anchor system,
              theme and view controls, natural bug photography, and component patterns—grounded in{' '}
              <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">globals.css</code> and{' '}
              <code className="font-mono text-sm text-foreground">docs/STYLE_GUIDE.md</code>
              .
            </p>
          </div>

          <aside className="styleguide-panel space-y-5 p-6">
            <p className="specimen-label">Document map</p>
            <ol className="list-decimal space-y-2 pl-4 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground marker:text-accent">
              <li>Foundations & tokens</li>
              <li>Type, color, space</li>
              <li>ha-* anchor layout</li>
              <li>Chrome & photography</li>
              <li>Patterns & audit</li>
            </ol>
            <Button asChild variant="outline" className="w-full border-border font-mono text-xs uppercase tracking-[0.12em]">
              <Link href="/">See it on the homepage →</Link>
            </Button>
          </aside>
        </div>
      </div>
    </header>
  )
}