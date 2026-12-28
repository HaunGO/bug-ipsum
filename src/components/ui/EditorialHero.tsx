'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { BotanicalEngraving } from '@/components/ui/BotanicalEngraving'
import {
  SPECIMEN_COUNT,
  heroCalloutFor,
  heroPlatePath,
  specimenNumber,
} from '@/lib/homepage-specimens'
import { getSpecimenLabel } from '@/lib/specimen-labels'
import { builderHref } from '@/lib/site-nav'
import { Button } from '@/components/ui/button'

const PREVIEW_SIZE = 640
const PLATE_WIDTH = 1800
const PLATE_HEIGHT = 1216

export function EditorialHero({
  initialIndex,
  specimenIndex: controlledIndex,
  onSpecimenChange,
}: {
  initialIndex: number
  specimenIndex?: number
  onSpecimenChange?: (index: number) => void
}) {
  const [uncontrolledIndex, setUncontrolledIndex] = useState(initialIndex)
  const index = controlledIndex ?? uncontrolledIndex

  const setIndex = (updater: number | ((current: number) => number)) => {
    const next = typeof updater === 'function' ? updater(index) : updater
    if (onSpecimenChange) onSpecimenChange(next)
    else setUncontrolledIndex(next)
  }

  const plate = specimenNumber(index)
  const total = specimenNumber(SPECIMEN_COUNT)
  const name = getSpecimenLabel(index)
  const callout = heroCalloutFor(index)

  const step = (delta: number) =>
    setIndex((current) => (current + delta + SPECIMEN_COUNT) % SPECIMEN_COUNT)

  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div className="fg-shell relative xl:grid xl:min-h-[640px] xl:grid-cols-[minmax(0,1fr)_auto] xl:items-center">
        <div className="relative z-10 pb-6 pt-10 xl:py-8">
          <div className="flex items-center gap-4">
            <p className="fg-kicker fg-num">No. {plate}</p>
            <span aria-hidden className="h-px w-28 bg-foreground opacity-60" />
          </div>
          <h1
            id="hero-title"
            className="mt-6 whitespace-nowrap font-display text-[clamp(3.25rem,16.5vw,8.5rem)] font-black leading-[0.95] tracking-[-0.03em] md:text-[clamp(5.25rem,10vw,7rem)] xl:text-[clamp(6rem,7.9vw,7.5rem)]"
          >
            Bugs
            <br />
            <span className="italic">on demand.</span>
          </h1>
          <p className="mt-6 max-w-[27rem] text-lg font-medium leading-snug md:max-w-[36rem] md:text-xl md:leading-[1.3] xl:max-w-[27rem]">
            A simple little API for placeholder content and bug pics. Perfect for prototypes, demos, design mockups, etc.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild className="min-h-12 px-6 text-lg">
              <Link href={builderHref(index)}>
                Build a Bug <ArrowRight aria-hidden className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="min-h-12 px-6 text-lg">
              <Link href="/examples">View Examples</Link>
            </Button>
          </div>
          <ul className="fg-kicker mt-8 flex flex-wrap items-center gap-y-2 text-[11px] tracking-[0.14em]">
            {['Free to use', 'No API key', 'High-quality photos'].map((item) => (
              <li
                key={item}
                className="mr-3 border-r border-foreground pr-3 last:mr-0 last:border-r-0 last:pr-0"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative -mx-5 sm:-mx-8 md:-mt-[9%] lg:-mx-12 xl:static xl:m-0">
          <div className="fg-hero-plate">
            <BotanicalEngraving name="top" priority className="absolute right-[7%] top-0 hidden w-[46%] xl:block" />
            <Image
              key={index}
              src={heroPlatePath(index)}
              alt={`${name} — photograph ${index} from the Bug Ipsum collection`}
              width={PLATE_WIDTH}
              height={PLATE_HEIGHT}
              priority={index === initialIndex}
              sizes="(min-width: 1280px) 1100px, (min-width: 768px) 100vw, 150vw"
              className="fg-hero-plate__photo motion-plate-settle"
            />
            {callout ? (
              <div aria-hidden className="pointer-events-none absolute inset-0 z-10 hidden xl:block">
                <div className="absolute" style={{ left: `${callout.label[0]}%`, top: `${callout.label[1]}%` }}>
                  <p className="fg-kicker fg-num">Fig. {plate}</p>
                  <p className="mt-1.5 whitespace-nowrap text-base font-medium italic leading-none">{name}</p>
                </div>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
                  <line
                    x1={callout.from?.[0] ?? callout.label[0] + 8}
                    y1={callout.from?.[1] ?? callout.label[1] + 7}
                    x2={callout.anchor[0]}
                    y2={callout.anchor[1]}
                    stroke="currentColor"
                    strokeWidth={1.25}
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <span
                  className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground ring-2 ring-background"
                  style={{ left: `${callout.anchor[0]}%`, top: `${callout.anchor[1]}%` }}
                />
              </div>
            ) : null}
          </div>

          <aside
            aria-label="Featured specimen"
            className="fg-specimen-card relative z-10 mx-5 -mt-16 mb-8 sm:mx-auto sm:w-[340px] md:absolute md:right-8 md:top-1/2 md:m-0 md:w-[290px] md:-translate-y-1/2 lg:right-12 xl:static xl:w-[300px] xl:translate-y-0 min-[1400px]:w-[316px]"
          >
            <div className="fg-specimen-card__inner">
              <div aria-live="polite">
                <p className="fg-kicker fg-num">Specimen No. {plate}</p>
                <p className="mt-3 flex min-h-[3.4rem] items-center font-display text-[1.65rem] font-bold italic leading-[1.05] tracking-[-0.02em]">
                  {name}
                </p>
                <dl className="fg-rule mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2.5 border-y py-4 text-[15px]">
                  <dt className="fg-kicker self-center">Format</dt>
                  <dd>JPEG</dd>
                  <dt className="fg-kicker self-center">Dimensions</dt>
                  <dd>
                    <a
                      href={`/api/${PREVIEW_SIZE}/${PREVIEW_SIZE}?image=${index}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:underline"
                    >
                      {PREVIEW_SIZE} × {PREVIEW_SIZE}
                    </a>
                  </dd>
                  <dt className="fg-kicker self-center">Collection</dt>
                  <dd className="fg-num">
                    {index} / {SPECIMEN_COUNT}
                  </dd>
                </dl>
                <p className="fg-rule flex items-baseline justify-between border-b py-4">
                  <span className="font-display text-[4.25rem] font-black leading-none tracking-[-0.03em] fg-num xl:text-[4.5rem]">
                    {plate}
                  </span>
                  <span className="fg-num text-lg font-semibold">/ {total}</span>
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous specimen"
                  className="-ml-2 inline-flex size-9 items-center justify-center rounded-plate transition-colors hover:bg-card"
                >
                  <ArrowLeft aria-hidden className="size-4" />
                </button>
                <Link href="/gallery" className="fg-kicker underline-offset-4 hover:underline">
                  Explore specimens
                </Link>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next specimen"
                  className="-mr-2 inline-flex size-9 items-center justify-center rounded-plate transition-colors hover:bg-card"
                >
                  <ArrowRight aria-hidden className="size-4" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}