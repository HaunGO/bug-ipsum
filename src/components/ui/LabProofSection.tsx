import type { LabProof } from '@/lib/lab-proofs';
import { ProofPlate } from './ProofPlate';

interface LabProofSectionProps {
  proof: LabProof;
  number: string;
}

export function LabProofSection({ proof, number }: LabProofSectionProps) {
  const headingId = `proof-${proof.id}`;

  return (
    <article aria-labelledby={headingId} className="grid gap-3 lg:grid-cols-12 lg:gap-12">
      <header className="lg:col-span-3">
        <p className="specimen-label">Proof {number}</p>
        <h3 id={headingId} className="type-subsection mt-1">
          {proof.title}
        </h3>
        <code className="mt-1.5 block font-mono text-sm text-primary lg:mt-2">{proof.syntax}</code>
        <p className="type-lede mt-1.5 max-w-xl text-base leading-snug lg:mt-3 lg:max-w-sm lg:text-lg lg:leading-relaxed">{proof.description}</p>
      </header>

      {proof.layout === 'justified' ? (
        <div className="-mx-4 flex flex-wrap items-start gap-x-1 gap-y-3 sm:-mx-6 md:flex-nowrap lg:col-span-9 lg:mx-0 lg:gap-3">
          {proof.plates.map((plate) => (
            <ProofPlate
              key={plate.src}
              plate={plate}
              className="fg-proof-justified min-w-0"
              style={{ flex: `${plate.width / plate.height} 1 0%` }}
            />
          ))}
        </div>
      ) : (
        <div className="relative -mx-4 flex snap-x gap-1 overflow-x-auto pb-1 sm:-mx-6 lg:col-span-9 lg:mx-0 lg:gap-2 lg:overflow-visible lg:pb-0">
          {proof.plates.map((plate) => (
            <ProofPlate key={plate.src} plate={plate} className="w-[58%] shrink-0 snap-start sm:w-[36%] md:w-[28%] lg:w-auto lg:min-w-0 lg:flex-1" />
          ))}
        </div>
      )}
    </article>
  );
}
