import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { PageHeader } from '@/components/ui/PageHeader'
import { bugImages, specimenNumber, specimenPhotoPath } from '@/lib/homepage-specimens'
import { builderHref } from '@/lib/site-nav'
import { filenameToLabel } from '@/lib/specimen-labels'

export const metadata: Metadata = {
  title: 'Gallery — Bug Ipsum',
  description: 'Every photograph in the Bug Ipsum collection.',
}

export default function GalleryPage() {
  return (
    <>
      <PageHeader kicker={`The collection · ${bugImages.length} specimens`} title="A diverse collection of" emphasis="bugs.">
        <p>Every photograph the API serves. Choose one to open it in Build a Bug.</p>
      </PageHeader>
      <div className="fg-shell pb-8 lg:pb-24">
        <ol className="-mx-4 grid grid-cols-2 gap-1 sm:-mx-6 sm:grid-cols-3 lg:mx-0 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-8">
          {bugImages.map((filename, index) => {
            const label = filenameToLabel(filename)
            return (
              <li key={filename}>
                <Link href={builderHref(index)} className="motion-lift group relative block">
                  <span className="relative block aspect-[4/5] overflow-hidden bg-card lg:rounded-[14px]">
                    <Image
                      src={specimenPhotoPath(index)}
                      alt={label}
                      fill
                      priority={index < 4}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                      className="object-cover"
                    />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 block bg-gradient-to-t from-black/75 to-transparent px-2.5 pb-2 pt-8 text-white lg:static lg:bg-none lg:p-0 lg:text-inherit">
                    <span className="fg-kicker block text-[9px] text-white lg:mt-3 lg:text-[10px] lg:text-foreground">
                      No. {specimenNumber(index)}
                    </span>
                    <span className="mt-1 block text-sm italic leading-tight underline-offset-4 group-hover:underline sm:text-base lg:mt-1.5 lg:text-lg lg:leading-tight">
                      {label}
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </div>
    </>
  )
}
