'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

import {
  HERO_DEFAULT_SPECIMEN_INDEX,
  randomSpecimenIndex,
  specimenPhotoPath,
} from '@/lib/homepage-specimens'
import { filenameToLabel } from '@/lib/specimen-labels'
import { getImageByIndex } from '@/lib/bug-images'
import { Button } from '@/components/ui/button'
import { Navigation } from '@/components/ui/Navigation'

const photoCornerPositions = [
  'left-0 top-0',
  'right-0 top-0 rotate-90',
  'bottom-0 right-0 rotate-180',
  'bottom-0 left-0 -rotate-90',
] as const

function PhotoCorners() {
  return (
    <div className="ha-anchor__corners" aria-hidden>
      {photoCornerPositions.map((position) => (
        <svg key={position} viewBox="0 0 84 84" className={`ha-anchor__corner ${position}`}>
          <path fill="currentColor" d="M0 24 A24 24 0 0 1 24 0 L80 0 A140 140 0 0 1 0 80 Z" />
        </svg>
      ))}
    </div>
  )
}

export function EditorialHero() {
  const [index, setIndex] = useState(HERO_DEFAULT_SPECIMEN_INDEX)

  useEffect(() => {
    setIndex(randomSpecimenIndex())
  }, [])

  const file = getImageByIndex(index)
  const plate = String(index).padStart(3, '0')
  const name = filenameToLabel(file)
  const photoSrc = specimenPhotoPath(index)

  return (
    <section id="hero" className="ha-shell shrink-0 scroll-mt-0">
      <Navigation />
      <div className="ha-body px-6 py-8 lg:px-14 lg:pb-16 lg:pt-8">
        <figure className="ha-anchor" aria-labelledby="ha-specimen-title">
          <div className="ha-anchor__media">
            <img
              src={photoSrc}
              alt={`${name} — natural macro photograph from the BugIpsum collection`}
              width={776}
              height={960}
              decoding="async"
              fetchPriority="high"
            />
            <PhotoCorners />
          </div>
          <figcaption className="ha-anchor__meta mt-4 flex shrink-0 flex-col gap-4 border-t border-border pt-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em]">Photograph no. {plate}</p>
              <p
                id="ha-specimen-title"
                className="truncate font-editorial text-[clamp(1.25rem,4vw,2.15rem)] italic leading-none tracking-[-0.025em]"
              >
                {name}
              </p>
            </div>
            <dl className="space-y-1 font-mono text-sm sm:min-w-72 sm:shrink-0">
              <div className="flex justify-between gap-6">
                <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Source</dt>
                <dd>BugIpsum collection</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Original</dt>
                <dd>?image={index} · JPEG</dd>
              </div>
            </dl>
          </figcaption>
        </figure>

        <div className="ha-copy min-h-0">
          <div className="flex items-center gap-6">
            <p className="font-mono text-sm uppercase tracking-[0.14em]">No. {plate}</p>
            <span aria-hidden className="h-px w-40 bg-border" />
          </div>
          <h1 className="mt-8 font-editorial text-foreground">
            <span className="block font-normal leading-[0.76] tracking-[-0.045em] text-[6.75rem] sm:text-[8.5rem] md:text-[10rem] lg:text-[7.5rem] xl:text-[8.5rem] min-[1440px]:text-[11rem]">
              Bugs
            </span>
            <span className="mt-2 block font-normal italic leading-[0.9] tracking-[-0.028em] text-[2.25rem] sm:text-[3rem] lg:text-[3.25rem] xl:text-[3.75rem] min-[1440px]:text-[4.25rem]">
              on demand.
            </span>
          </h1>
          <p className="mt-8 max-w-[34rem] font-text text-2xl leading-7 text-foreground">
            A simple, flexible API for placeholder images featuring real insect photography. Perfect for
            prototypes, demos, design mockups and more.
          </p>
          <div className="mt-8 flex flex-wrap gap-6">
            <Button asChild className="min-h-[55px] bg-foreground px-6 text-background hover:bg-foreground/90">
              <Link href={`/api/640/640?image=${index}`}>Build a URL →</Link>
            </Button>
            <Button asChild variant="outline" className="min-h-[55px] px-6">
              <Link href="/contact-sheet">View Examples</Link>
            </Button>
          </div>
          <p className="mt-8 font-mono text-[10.5px] uppercase tracking-[0.14em]">
            Free to use&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;No API key&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;High-quality photos
          </p>
        </div>
      </div>
    </section>
  )
}