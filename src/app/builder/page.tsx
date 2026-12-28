import type { Metadata } from 'next'

import { BugBuilder } from '@/components/ui/BugBuilder'
import { PageHeader } from '@/components/ui/PageHeader'
import { SpecimenProvider } from '@/components/ui/SpecimenContext'
import { SPECIMEN_COUNT } from '@/lib/bug-images'
import { HERO_DEFAULT_SPECIMEN_INDEX } from '@/lib/homepage-specimens'

export const metadata: Metadata = {
  title: 'Build a Bug — Bug Ipsum',
  description: 'Pick a specimen, set the size and effects, and copy a Bug Ipsum image URL.',
}

export default async function BuilderPage({
  searchParams,
}: {
  searchParams: Promise<{ image?: string | string[] }>
}) {
  const { image } = await searchParams
  const requested = typeof image === 'string' && /^\d+$/.test(image) ? Number(image) : NaN
  const initial = requested >= 0 && requested < SPECIMEN_COUNT ? requested : HERO_DEFAULT_SPECIMEN_INDEX

  return (
    <>
      <PageHeader kicker="The bench" title="Build a" emphasis="Bug.">
        <p>Pick a specimen, set the size and effects, copy the URL. The preview is the real image your URL returns.</p>
      </PageHeader>
      <SpecimenProvider key={initial} initialIndex={initial}>
        <BugBuilder />
      </SpecimenProvider>
    </>
  )
}
