import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHeader } from '@/components/ui/PageHeader'
import { SPECIMEN_COUNT } from '@/lib/bug-images'

export const metadata: Metadata = {
  title: 'API reference — Bug Ipsum',
  description: 'Endpoints and query parameters for the Bug Ipsum image API.',
}

const endpoints = [
  {
    path: '/api/{width}/{height}',
    example: '/api/640/480',
    detail: 'A JPEG cropped to fill that size. Each side can be 1–5000 pixels.',
  },
  {
    path: '/api',
    example: '/api',
    detail: 'A random 300 × 300 bug on every request.',
  },
]

const params = [
  {
    name: 'image',
    range: `0–${SPECIMEN_COUNT - 1}`,
    detail: 'Picks a specific specimen. Leave it out for a random bug on every load.',
  },
  { name: 'saturation', range: '1–9', detail: 'Colour intensity, from nearly grey to vivid.' },
  { name: 'contrast', range: '1–9', detail: 'Tonal range, from flat to harsh.' },
  { name: 'blur', range: '1–9', detail: 'Softness, from a slight haze to a heavy blur.' },
  { name: 'tint', range: 'hex', detail: 'A 3- or 6-digit hex colour wash. The # is optional.' },
]

const example = '/api/800/600?image=10&saturation=7&contrast=6&tint=ff6b6b'

export default function ReferencePage() {
  return (
    <>
      <PageHeader kicker="API reference" title="One URL," emphasis="any bug.">
        <p>Every image is a plain GET request. No key, no account, no SDK.</p>
      </PageHeader>
      <div className="fg-shell space-y-8 pb-8 lg:space-y-14 lg:pb-24">
        <section aria-labelledby="endpoints">
          <h2 id="endpoints" className="type-subsection">Endpoints</h2>
          <dl className="fg-rule mt-3 border-t lg:mt-6">
            {endpoints.map((endpoint) => (
              <div key={endpoint.path} className="grid gap-1 border-b border-border py-3 md:gap-2 lg:py-5 md:grid-cols-[18rem_1fr_auto] md:items-baseline md:gap-8">
                <dt><code className="text-sm">GET {endpoint.path}</code></dt>
                <dd className="text-base lg:text-lg lg:leading-7">{endpoint.detail}</dd>
                <dd>
                  <a href={endpoint.example} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-primary underline underline-offset-4">
                    Try it<span className="sr-only">: {endpoint.example}</span>
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="parameters">
          <h2 id="parameters" className="type-subsection">Query parameters</h2>
          <div className="mt-3 overflow-x-auto lg:mt-6">
            <table className="w-full text-left">
              <thead className="fg-rule border-y">
                <tr>
                  <th scope="col" className="fg-kicker py-2.5 pr-3 lg:py-3 lg:pr-6">Name</th>
                  <th scope="col" className="fg-kicker py-2.5 pr-3 lg:py-3 lg:pr-6">Values</th>
                  <th scope="col" className="fg-kicker py-2.5 lg:py-3">Effect</th>
                </tr>
              </thead>
              <tbody>
                {params.map((param) => (
                  <tr key={param.name} className="border-b border-border align-baseline">
                    <th scope="row" className="py-2.5 pr-3 font-mono text-xs font-normal text-primary sm:text-sm lg:py-4 lg:pr-6">{param.name}</th>
                    <td className="whitespace-nowrap py-2.5 pr-3 font-mono text-xs sm:text-sm lg:py-4 lg:pr-6">{param.range}</td>
                    <td className="py-2.5 text-[15px] leading-snug sm:text-base lg:py-4 lg:text-lg">{param.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-muted-foreground lg:mt-4">
            All parameters are optional. Combine them with <code>&amp;</code>.
          </p>
          <pre className="fg-code mt-3 lg:mt-6">
            <a href={example} target="_blank" rel="noopener noreferrer" className="hover:underline">{example}</a>
          </pre>
        </section>

        <section aria-labelledby="caching">
          <h2 id="caching" className="type-subsection">Caching</h2>
          <p className="mt-2.5 max-w-2xl text-base lg:mt-4 lg:text-lg">
            Requests that name an <code>image</code> are cached for 24 hours. Random requests are never cached, so
            each load can bring a different bug.
          </p>
          <p className="mt-2.5 text-base lg:mt-4 lg:text-lg">
            <Link href="/examples" className="underline underline-offset-4">See every parameter in action</Link>
          </p>
        </section>
      </div>
    </>
  )
}
