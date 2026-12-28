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
      <div className="fg-shell relative z-10 grid gap-4 py-5 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-center lg:gap-10 lg:py-14 xl:pl-[11rem]">
        <div className="md:grid md:grid-cols-2 md:items-end md:gap-x-8 lg:block">
          <div>
            <div className="flex items-center gap-4">
              <p className="fg-kicker">The collection</p>
              <span aria-hidden className="h-px w-20 bg-foreground opacity-60" />
            </div>
            <h2
              id="collection-title"
              className="mt-2.5 font-display text-[clamp(2.4rem,9vw,3.25rem)] font-black leading-[0.92] tracking-[-0.03em] lg:mt-4 lg:text-[clamp(2.75rem,4vw,3.6rem)] lg:leading-[0.9]"
            >
              A diverse{' '}
              <br className="hidden md:inline" />
              collection{' '}
              <br className="lg:inline" />
              of <span className="italic">bugs.</span>
            </h2>
          </div>
          <div>
            <p className="mt-2.5 max-w-md text-[15px] leading-snug md:mt-0 lg:mt-5 lg:max-w-sm lg:text-base lg:leading-snug">
              Beetles, bees, wasps, flies and more. Real specimens, real photography, endlessly useful.
            </p>
            <Button asChild variant="outline" className="mt-3 lg:mt-6">
              <Link href="/gallery">
                Browse the Gallery <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </Button>
          </div>
        </div>

        <ul className="-mx-4 grid grid-cols-2 gap-1 sm:-mx-6 lg:mx-0 lg:grid-cols-4 lg:gap-4">
          {HOMEPAGE_COLLECTION_TILES.map((index) => {
            const label = getSpecimenLabel(index)
            return (
              <li key={index}>
                <Link
                  href={builderHref(index)}
                  className="motion-lift group relative block aspect-[4/5] overflow-hidden bg-card md:aspect-square lg:aspect-[2/3] lg:rounded-[14px]"
                >
                  <Image
                    src={specimenPhotoPath(index)}
                    alt={`${label} — specimen ${index} in the Bug Ipsum catalog`}
                    fill
                    sizes="(min-width: 1024px) 18vw, 50vw"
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