'use client'

import { useState } from 'react'
import { getImageProps } from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { BotanicalEngraving } from '@/components/ui/BotanicalEngraving'
import {
  SPECIMEN_COUNT,
  heroCalloutFor,
  heroMobilePlatePath,
  heroPlatePath,
  specimenNumber,
} from '@/lib/homepage-specimens'
import { getSpecimenLabel } from '@/lib/specimen-labels'
import { builderHref } from '@/lib/site-nav'
import { Button } from '@/components/ui/button'

const PREVIEW_SIZE = 640
const PLATE_WIDTH = 1800
const PLATE_HEIGHT = 1216
const MOBILE_PLATE_SIZE = 1080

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

  const photo = {
    alt: `${name} — photograph ${index} from the Bug Ipsum collection`,
    priority: index === initialIndex,
    fetchPriority: index === initialIndex ? ('high' as const) : undefined,
    className: 'fg-hero-plate__photo motion-plate-settle',
  }
  const {
    props: { srcSet: desktopSrcSet, sizes: desktopSizes, ...photoProps },
  } = getImageProps({
    ...photo,
    src: heroPlatePath(index),
    width: PLATE_WIDTH,
    height: PLATE_HEIGHT,
    sizes: '(min-width: 1024px) 1100px, 120vw',
  })
  const {
    props: { srcSet: mobileSrcSet, sizes: mobileSizes, src: mobileSrc },
  } = getImageProps({
    ...photo,
    src: heroMobilePlatePath(index),
    width: MOBILE_PLATE_SIZE,
    height: MOBILE_PLATE_SIZE,
    sizes: '100vw',
  })

  const step = (delta: number) =>
    setIndex((current) => (current + delta + SPECIMEN_COUNT) % SPECIMEN_COUNT)

  return (
    <section id="hero" aria-labelledby="hero-title" className="fg-hero relative isolate overflow-hidden">
      <div className="fg-hero__scaler">
        <div className="fg-shell fg-hero__stage relative flex flex-col md:block lg:grid lg:min-h-[640px] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
          <div className="relative z-10 contents md:grid md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-x-8 md:py-6 lg:block lg:py-8">
            <div className="relative z-10 pb-1 pt-4 md:static md:p-0">
              <div className="flex items-center gap-4">
                <p className="fg-kicker fg-num">No. {plate}</p>
                <span aria-hidden className="h-px w-28 bg-foreground opacity-60" />
              </div>
              <h1
                id="hero-title"
                className="mt-3 whitespace-nowrap font-display text-[clamp(3rem,15.5vw,6rem)] font-black leading-[0.92] tracking-[-0.03em] md:text-[clamp(4.25rem,8.6vw,6.5rem)] md:leading-[0.92] lg:mt-6 lg:leading-[0.95] lg:text-[101px] xl:text-[clamp(6rem,7.9vw,7.5rem)]"
              >
                Bugs
                <br />
                <span className="italic">on demand.</span>
              </h1>
            </div>
            <div className="order-last min-w-0 py-4 md:order-none md:py-0">
              <p className="max-w-[36rem] text-base font-medium leading-snug md:text-lg md:leading-snug lg:mt-6 lg:max-w-[27rem] lg:text-xl lg:leading-[1.3]">
                A simple little API for placeholder content and bug pics. Perfect for prototypes, demos, design mockups, etc.
              </p>
              <div className="mt-4 flex gap-2 md:flex-wrap lg:mt-7 lg:gap-3">
                <Button asChild className="flex-1 px-3 max-[359px]:px-2 md:flex-none md:px-5 lg:min-h-12 lg:px-6 lg:text-lg lg:leading-7">
                  <Link href={builderHref(index)}>
                    Build a Bug <ArrowRight aria-hidden className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="flex-1 px-3 max-[359px]:px-2 md:flex-none md:px-5 lg:min-h-12 lg:px-6 lg:text-lg lg:leading-7">
                  <Link href="/examples">View Examples</Link>
                </Button>
              </div>
              <ul className="fg-kicker mt-3 flex flex-wrap items-center gap-y-2 text-[10px] tracking-[0.1em] md:text-[11px] md:leading-none md:tracking-[0.06em] lg:mt-8 lg:tracking-[0.14em]">
                {['Free to use', 'No API key', 'High-quality photos'].map((item) => (
                  <li
                    key={item}
                    className="border-r border-foreground last:border-r-0 [&:not(:last-child)]:mr-2 [&:not(:last-child)]:pr-2 md:[&:not(:last-child)]:mr-1.5 md:[&:not(:last-child)]:pr-1.5 lg:[&:not(:last-child)]:mr-3 lg:[&:not(:last-child)]:pr-3"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative -mx-4 -mt-2 sm:-mx-6 md:mt-0 lg:static lg:m-0">
            <div className="fg-hero-plate">
              <BotanicalEngraving name="top" priority className="absolute right-[7%] top-0 hidden w-[46%] lg:block" />
              <picture key={index}>
                <source media="(min-width: 768px)" srcSet={desktopSrcSet} sizes={desktopSizes} />
                <img {...photoProps} alt={photo.alt} src={mobileSrc} srcSet={mobileSrcSet} sizes={mobileSizes} />
              </picture>
              {callout ? (
                <div aria-hidden className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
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
              className="fg-specimen-card relative z-10 lg:w-[300px] min-[1400px]:w-[316px]"
            >
              <div className="fg-specimen-card__inner flex items-center gap-3 lg:block">
                <div aria-live="polite" className="min-w-0 flex-1">
                  <div className="min-w-0">
                    <p className="fg-kicker fg-num text-[10px] lg:text-[11px] lg:leading-none">Specimen No. {plate}</p>
                    <p className="mt-1.5 truncate font-display text-xl font-bold italic leading-[1.15] tracking-[-0.02em] md:text-2xl md:leading-[1.15] lg:mt-3 lg:flex lg:min-h-[3.4rem] lg:items-center lg:whitespace-normal lg:text-[1.65rem] lg:leading-[1.05]">
                      {name}
                    </p>
                  </div>
                  <dl className="fg-rule mt-1 flex gap-x-2 text-sm [&>dd+dt+dd]:before:mr-2 [&>dd+dt+dd]:before:content-['·'] whitespace-nowrap md:gap-x-3 md:text-[15px] lg:whitespace-normal lg:leading-normal lg:[&>dd+dt+dd]:before:content-none lg:mt-4 lg:grid lg:grid-cols-[auto_1fr] lg:gap-x-6 lg:gap-y-2.5 lg:border-y lg:py-4">
                    <dt className="fg-kicker sr-only self-center lg:not-sr-only">Format</dt>
                    <dd>JPEG</dd>
                    <dt className="fg-kicker sr-only self-center lg:not-sr-only">Dimensions</dt>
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
                    <dt className="fg-kicker sr-only self-center lg:not-sr-only">Collection</dt>
                    <dd className="fg-num hidden md:block">
                      {index} / {SPECIMEN_COUNT}
                    </dd>
                  </dl>
                  <p className="fg-rule hidden items-baseline justify-between border-b py-4 lg:flex">
                    <span className="font-display font-black leading-none tracking-[-0.03em] fg-num text-[4.5rem]">
                      {plate}
                    </span>
                    <span className="fg-num text-lg font-semibold">/ {total}</span>
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1 md:gap-3 lg:mt-3 lg:justify-between lg:gap-0">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous specimen"
                    className="inline-flex size-10 items-center justify-center rounded-plate border border-foreground transition-colors hover:bg-card lg:-ml-2 lg:size-9 lg:border-0"
                  >
                    <ArrowLeft aria-hidden className="size-4" />
                  </button>
                  <Link href="/gallery" className="fg-kicker hidden underline-offset-4 hover:underline md:inline">
                    Explore specimens
                  </Link>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next specimen"
                    className="inline-flex size-10 items-center justify-center rounded-plate border border-foreground transition-colors hover:bg-card lg:-mr-2 lg:size-9 lg:border-0"
                  >
                    <ArrowRight aria-hidden className="size-4" />
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}