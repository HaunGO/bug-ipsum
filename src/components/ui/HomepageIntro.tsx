'use client'

import { useState } from 'react'

import { EditorialHero } from '@/components/ui/EditorialHero'
import { HomepageUrlBand } from '@/components/ui/HomepageUrlBand'

/** Hero and URL band share the chosen specimen; `children` render between them. */
export function HomepageIntro({ initialIndex, children }: { initialIndex: number; children?: React.ReactNode }) {
  const [index, setIndex] = useState(initialIndex)

  return (
    <>
      <EditorialHero initialIndex={initialIndex} specimenIndex={index} onSpecimenChange={setIndex} />
      {children}
      <HomepageUrlBand specimenIndex={index} />
    </>
  )
}
