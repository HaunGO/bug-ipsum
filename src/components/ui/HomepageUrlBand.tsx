'use client'

import { useEffect, useState } from 'react'

import { CopyUrlField } from '@/components/ui/CopyUrlField'

export function HomepageUrlBand({ specimenIndex }: { specimenIndex: number }) {
  const [origin, setOrigin] = useState('https://bugipsum.com')
  const path = `/api/640/640?image=${specimenIndex}`

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  return (
    <section aria-labelledby="url-band-title" className="fg-shell relative z-10 py-10">
      <div className="grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center lg:gap-12">
        <h2
          id="url-band-title"
          className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-black leading-[0.95] tracking-[-0.03em]"
        >
          One URL.
          <br />
          <span className="italic">Paste it anywhere.</span>
        </h2>
        <CopyUrlField origin={origin} path={path} className="min-w-0 lg:pt-5" />
      </div>
    </section>
  )
}