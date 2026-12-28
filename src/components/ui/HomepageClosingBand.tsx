import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { SPECIMEN_COUNT } from '@/lib/homepage-specimens'
import { Button } from '@/components/ui/button'

export function HomepageClosingBand() {
  return (
    <section
      aria-label="Closing"
      className="relative overflow-hidden bg-[var(--ink-950)] py-8 text-center text-[var(--ink-100)] lg:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 60% at 50% 100%, color-mix(in srgb, var(--pin-300) 35%, transparent), transparent)',
        }}
      />
      <div className="fg-shell relative">
        <p className="font-display text-[clamp(2.5rem,11vw,4rem)] lg:text-[clamp(2.6rem,7vw,5.75rem)] lg:leading-[0.95] font-black leading-[0.95] tracking-[-0.03em]">
          It&apos;s not a Bug..
          <br />
          <span className="italic">.. it&apos;s a Feature.</span>
        </p>
        <div className="mt-5 flex flex-col items-center gap-3 lg:mt-10 lg:gap-4">
          <Button
            asChild
            variant="outline"
            className="min-h-12 border-[var(--ink-100)] bg-transparent px-8 text-base text-[var(--ink-100)] hover:bg-[var(--ink-900)]"
          >
            <Link href="/gallery">
              Explore the collection <ArrowRight aria-hidden className="size-4" />
            </Link>
          </Button>
          <p className="fg-kicker fg-num text-[var(--ink-400)]">
            {SPECIMEN_COUNT} specimens in the collection
          </p>
        </div>
      </div>
    </section>
  )
}