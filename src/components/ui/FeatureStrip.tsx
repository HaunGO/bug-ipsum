import { filenameToLabel } from '@/lib/specimen-labels'
import { getImageByIndex } from '@/lib/bug-images'
import { HOMEPAGE_FEATURE_SPECIMENS, specimenPhotoPath } from '@/lib/homepage-specimens'

function FeatureSpecimen({ index }: { index: number }) {
  const file = getImageByIndex(index)
  const label = filenameToLabel(file)
  return (
    <div className="ha-feature-specimen">
      <img
        src={specimenPhotoPath(index)}
        alt=""
        width={88}
        height={88}
        className="ha-feature-specimen__img"
        loading="lazy"
        decoding="async"
      />
      <span className="sr-only">Specimen: {label}</span>
    </div>
  )
}

const features = [
  {
    title: 'Real Photography',
    description: 'Every image is an original macro photograph from the BugIpsum insect catalog.',
    specimenIndex: HOMEPAGE_FEATURE_SPECIMENS[0],
  },
  {
    title: 'Full Control',
    description: 'Customize size, specimen, saturation, contrast, blur and tint on real bug photos.',
    specimenIndex: HOMEPAGE_FEATURE_SPECIMENS[1],
  },
  {
    title: 'Easy to Integrate',
    description: 'A simple, consistent API — same catalog photos at any width or height.',
    specimenIndex: HOMEPAGE_FEATURE_SPECIMENS[2],
  },
  {
    title: 'Fast & Reliable',
    description: 'Lightweight, cache-friendly delivery of natural specimen photography.',
    specimenIndex: HOMEPAGE_FEATURE_SPECIMENS[3],
  },
] as const

export function FeatureStrip() {
  return (
    <section id="features" className="scroll-mt-8 border-y border-border">
      <ul className="mx-auto grid max-w-[1360px] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-border">
        {features.map((feature) => (
          <li key={feature.title} className="flex flex-col items-start px-6 py-8 text-left lg:px-8 lg:py-10">
            <FeatureSpecimen index={feature.specimenIndex} />
            <h3 className="mt-3 font-editorial text-[2rem] leading-[1.15]">{feature.title}</h3>
            <p className="mt-2 font-text text-[1.15rem] leading-[1.15]">{feature.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}