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
      <div className="fg-shell pb-16 lg:pb-24">
        <ol className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {bugImages.map((filename, index) => {
            const label = filenameToLabel(filename)
            return (
              <li key={filename}>
                <Link href={builderHref(index)} className="motion-lift group block">
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-[14px] bg-card">
                    <Image
                      src={specimenPhotoPath(index)}
                      alt={label}
                      fill
                      priority={index < 4}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                      className="object-cover"
                    />
                  </span>
                  <span className="fg-kicker mt-3 block text-[10px]">No. {specimenNumber(index)}</span>
                  <span className="mt-1.5 block text-lg italic leading-tight underline-offset-4 group-hover:underline">
                    {label}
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
