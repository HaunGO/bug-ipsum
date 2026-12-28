import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { BotanicalEngraving } from '@/components/ui/BotanicalEngraving'
import { HOMEPAGE_COLLECTION_TILES, specimenNumber, specimenPhotoPath } from '@/lib/homepage-specimens'
import { getSpecimenLabel } from '@/lib/specimen-labels'
import { builderHref } from '@/lib/site-nav'
import { Button } from '@/components/ui/button'

export function CollectionBand() {
  return (
    <section id="collection" aria-labelledby="collection-title" className="relative isolate overflow-hidden">
      <BotanicalEngraving
        name="side"
        className="absolute -left-[min(10vw,72px)] top-0 z-0 hidden w-[min(200px,22vw)] xl:block min-[1500px]:left-[calc((100vw-1440px)/2-48px)]"
      />
      <div className="fg-shell relative z-10 grid gap-10 py-12 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-center lg:gap-10 lg:py-14 xl:pl-[11rem]">
        <div>
          <div className="flex items-center gap-4">
            <p className="fg-kicker">The collection</p>
            <span aria-hidden className="h-px w-20 bg-foreground opacity-60" />
          </div>
          <h2
            id="collection-title"
            className="mt-4 font-display text-[clamp(2.75rem,4vw,3.6rem)] font-black leading-[0.9] tracking-[-0.03em]"
          >
            A diverse
            <br />
            collection
            <br />
            of <span className="italic">bugs.</span>
          </h2>
          <p className="mt-5 max-w-sm text-base leading-snug">
            Beetles, bees, wasps, flies and more. Real specimens, real photography, endlessly useful.
          </p>
          <Button asChild variant="outline" className="mt-6">
            <Link href="/gallery">
              Browse the Gallery <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          </Button>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {HOMEPAGE_COLLECTION_TILES.map((index) => {
            const label = getSpecimenLabel(index)
            return (
              <li key={index}>
                <Link
                  href={builderHref(index)}
                  className="motion-lift group relative block aspect-[2/3] overflow-hidden rounded-[14px] bg-card"
                >
                  <Image
                    src={specimenPhotoPath(index)}
                    alt={`${label} — specimen ${index} in the Bug Ipsum catalog`}
                    fill
                    sizes="(min-width: 1024px) 18vw, (min-width: 640px) 25vw, 50vw"
                    className="object-cover"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-3 pb-3 pt-10 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.18em]">
                      No. {specimenNumber(index)}
                    </span>
                    <span className="mt-1 block text-sm italic leading-tight">{label}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}