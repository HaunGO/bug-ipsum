import type { Metadata } from 'next'
import { StyleGuideShell } from '@/components/styleguide/StyleGuideShell'
import { FoundationsSection } from '@/components/styleguide/sections/FoundationsSection'
import { ColorsSection } from '@/components/styleguide/sections/ColorsSection'
import { TypographySection } from '@/components/styleguide/sections/TypographySection'
import { SpacingSection } from '@/components/styleguide/sections/SpacingSection'
import { BordersSection } from '@/components/styleguide/sections/BordersSection'
import { ButtonsSection } from '@/components/styleguide/sections/ButtonsSection'
import { FormsSection } from '@/components/styleguide/sections/FormsSection'
import { ComponentsSection } from '@/components/styleguide/sections/ComponentsSection'
import { AnchorSystemSection } from '@/components/styleguide/sections/AnchorSystemSection'
import { ChromeControlsSection } from '@/components/styleguide/sections/ChromeControlsSection'
import { ImagerySection } from '@/components/styleguide/sections/ImagerySection'
import { PatternsSection } from '@/components/styleguide/sections/PatternsSection'
import { AuditSection } from '@/components/styleguide/sections/AuditSection'

export const metadata: Metadata = {
  title: 'Style guide — Bug Ipsum',
  description:
    'Foundational design system: plate and cabinet tokens, field-guide layout, chrome controls, bug photography rules, and component patterns.',
}

export default function StyleGuidePage() {
  return (
    <StyleGuideShell>
      <FoundationsSection />
      <ColorsSection />
      <TypographySection />
      <SpacingSection />
      <BordersSection />
      <ButtonsSection />
      <FormsSection />
      <ComponentsSection />
      <AnchorSystemSection />
      <ChromeControlsSection />
      <ImagerySection />
      <PatternsSection />
      <AuditSection />
    </StyleGuideShell>
  )
}