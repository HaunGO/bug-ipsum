import type { Metadata } from 'next'

import { LabProofSection } from '@/components/ui/LabProofSection'
import { PageHeader } from '@/components/ui/PageHeader'
import { labProofs } from '@/lib/lab-proofs'

export const metadata: Metadata = {
  title: 'Examples — Bug Ipsum',
  description: 'Live examples of every Bug Ipsum image parameter.',
}

export default function ExamplesPage() {
  return (
    <>
      <PageHeader kicker="Lab proofs" title="Every parameter," emphasis="proven.">
        <p>Each plate is a live request to the API. Select one to open its exact URL.</p>
      </PageHeader>
      <div className="fg-shell space-y-16 pb-16 lg:space-y-24 lg:pb-24">
        {labProofs.map((proof, index) => (
          <LabProofSection key={proof.id} proof={proof} number={String(index + 1).padStart(2, '0')} />
        ))}
      </div>
    </>
  )
}
