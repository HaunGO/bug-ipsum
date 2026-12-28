import Link from 'next/link'

import { Button } from '@/components/ui/button'

const EDITION = '2026.12'

export function StyleGuideHero() {
  return (
    <header className="styleguide-hero-band">
      <div className="mx-auto max-w-[1440px] px-4 pb-8 pt-6 sm:px-6 lg:px-14 lg:pb-20 lg:pt-16">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Ref. BI·SG·000 · Edition {EDITION}
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
            Foundations first · plate ↔ cabinet
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,22rem)] lg:items-end lg:gap-16">
          <div>
            <h1 className="font-display text-foreground">
              <span className="block text-5xl font-normal leading-[0.92] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                Style
              </span>
              <span className="mt-1 block text-5xl font-normal italic leading-[0.92] tracking-[-0.04em] text-muted-foreground sm:text-6xl lg:text-7xl">
                guide.
              </span>
            </h1>
            <p className="type-lede-hero mt-5 max-w-2xl text-base leading-snug sm:text-lg lg:mt-8 lg:text-xl lg:leading-7">
              The right and proper reference for Bug Ipsum: typography, color, spacing, the field-guide layout,
              the theme control, natural bug photography, and component patterns—grounded in{' '}
              <code className="rounded-sm bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">globals.css</code> and{' '}
              <code className="font-mono text-sm text-foreground">docs/STYLE_GUIDE.md</code>
              .
            </p>
          </div>

          <aside className="styleguide-panel min-w-0 space-y-5 p-4 lg:p-6">
            <p className="specimen-label">Document map</p>
            <ol className="list-decimal space-y-2 pl-4 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground marker:text-accent">
              <li>Foundations & tokens</li>
              <li>Type, color, space</li>
              <li>fg-* field-guide layout</li>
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