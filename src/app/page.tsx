import { CollectionBand } from '@/components/ui/CollectionBand'
import { EditorialHero } from '@/components/ui/EditorialHero'
import { EditorialTypeFeature } from '@/components/ui/EditorialTypeFeature'
import { FeatureStrip } from '@/components/ui/FeatureStrip'
import { HomepageViewNavigator } from '@/components/ui/HomepageViewNavigator'

export default function HomePage() {
  return (
    <div className="ha-page">
      <HomepageViewNavigator />
      <EditorialHero />
      <EditorialTypeFeature />
      <CollectionBand />
      <FeatureStrip />
    </div>
  )
}
