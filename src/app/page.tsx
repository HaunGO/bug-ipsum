import { CollectionBand } from '@/components/ui/CollectionBand'
import { FeatureStrip } from '@/components/ui/FeatureStrip'
import { HomepageClosingBand } from '@/components/ui/HomepageClosingBand'
import { HomepageEssenceBand } from '@/components/ui/HomepageEssenceBand'
import { HomepageEtymologyBand } from '@/components/ui/HomepageEtymologyBand'
import { HomepageFolio } from '@/components/ui/HomepageFolio'
import { HomepageIntro } from '@/components/ui/HomepageIntro'
import { randomHeroSpecimen } from '@/lib/homepage-specimens'

// Rendered per request so each load can open on a different approved specimen.
export const dynamic = 'force-dynamic'

export default function HomePage() {
  const initialIndex = randomHeroSpecimen()

  return (
    <>
      <HomepageIntro initialIndex={initialIndex}>
        <HomepageFolio />
        <FeatureStrip />
      </HomepageIntro>
      <CollectionBand />
      <HomepageEssenceBand />
      <HomepageEtymologyBand />
      <HomepageClosingBand />
    </>
  )
}