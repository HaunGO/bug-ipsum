import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { PageHeader } from '@/components/ui/PageHeader'
import { BUILDER_HREF } from '@/lib/site-nav'

export const metadata: Metadata = {
  title: 'Docs — Bug Ipsum',
  description: 'Get started with Bug Ipsum placeholder images.',
}

const ORIGIN = 'https://bugipsum.com'

const steps = [
  {
    title: 'Drop in an image',
    body: 'Use a Bug Ipsum URL anywhere an image goes. This one shows a random bug each time the page loads.',
    path: '/api/600/400',
    preview: '/api/600/400?image=25',
    code: `<img src="${ORIGIN}/api/600/400" alt="Placeholder" />`,
  },
  {
    title: 'Keep the same specimen',
    body: 'Add an image number when you want the same photograph every time. Numbers match the gallery.',
    path: '/api/600/400?image=10',
    preview: '/api/600/400?image=10',
    code: `<img src="${ORIGIN}/api/600/400?image=10" alt="Beetle on a leaf" />`,
  },
  {
    title: 'Style it in the URL',
    body: 'Chain effects with & to match the mood of your layout.',
    path: '/api/600/400?image=14&saturation=1&contrast=4',
    preview: '/api/600/400?image=14&saturation=1&contrast=4',
    code: `<img src="${ORIGIN}/api/600/400?image=14&saturation=1&contrast=4" alt="Jumping spider" />`,
  },
  {
    title: 'Use it as a background',
    body: 'A soft blur and a tint make a quiet backdrop for text.',
    path: '/api/1200/800?image=4&blur=6&tint=4ecdc4',
    preview: '/api/600/400?image=4&blur=6&tint=4ecdc4',
    code: `.hero {\n  background-image: url("${ORIGIN}/api/1200/800?image=4&blur=6&tint=4ecdc4");\n}`,
  },
]

export default function DocsPage() {
  return (
    <>
      <PageHeader kicker="Docs" title="Getting" emphasis="started.">
        <p>Four quick recipes for putting real bug photography into your mockups and prototypes.</p>
      </PageHeader>
      <div className="fg-shell pb-8 lg:pb-24">
        <ol className="grid grid-cols-1 gap-y-8 md:grid-cols-2 md:gap-x-6 lg:grid-cols-1 lg:gap-y-14">
          {steps.map((step, index) => (
            <li key={step.title} className="flex min-w-0 flex-col justify-between gap-3 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center lg:gap-12">
              <div className="min-w-0">
                <p className="fg-kicker">Step {String(index + 1).padStart(2, '0')}</p>
                <h2 className="type-subsection mt-2 lg:mt-3">{step.title}</h2>
                <p className="mt-2 max-w-xl text-base leading-snug lg:mt-3 lg:text-lg lg:leading-7">{step.body}</p>
                <pre className="fg-code mt-3 lg:mt-5"><code>{step.code}</code></pre>
              </div>
              <a href={step.path} target="_blank" rel="noopener noreferrer" className="motion-lift -mx-4 block overflow-hidden bg-card sm:-mx-6 md:mx-0 md:rounded-plate lg:rounded-[14px]">
                <Image
                  src={step.preview}
                  alt={`Example result for “${step.title}”`}
                  width={600}
                  height={400}
                  unoptimized
                  className="h-auto w-full"
                />
              </a>
            </li>
          ))}
        </ol>
        <div className="fg-rule mt-8 flex flex-wrap items-center gap-2 border-t pt-5 lg:mt-16 lg:gap-3 lg:pt-10">
          <Button asChild><Link href={BUILDER_HREF}>Build a Bug</Link></Button>
          <Button asChild variant="outline"><Link href="/reference">Read the API reference</Link></Button>
        </div>
      </div>
    </>
  )
}
