import { Camera, Layers, SlidersHorizontal, Zap } from 'lucide-react'

const features = [
  {
    icon: Camera,
    title: 'Real Photography',
    description: 'Original insect photos, not generated images.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Full Control',
    description: 'Customize size, specimen, saturation, contrast, blur and tint.',
  },
  {
    icon: Layers,
    title: 'Easy to Integrate',
    description: 'A simple, consistent API designed for developers and designers.',
  },
  {
    icon: Zap,
    title: 'Fast & Reliable',
    description: 'Lightweight, cache-friendly and ready for any project.',
  },
] as const

export function FeatureStrip() {
  return (
    <section id="features" aria-label="Why Bug Ipsum" className="fg-shell relative z-10">
      <ul className="fg-rule grid border-y py-4 sm:grid-cols-2 lg:grid-cols-4 lg:py-6">
        {features.map(({ icon: Icon, title, description }) => (
          <li
            key={title}
            className="fg-rule flex flex-col items-center px-6 py-6 text-center lg:border-l lg:py-2 lg:first:border-l-0"
          >
            <Icon aria-hidden strokeWidth={1.4} className="size-9" />
            <h2 className="mt-3 font-display text-[1.5rem] font-black leading-tight tracking-[-0.025em]">
              {title}
            </h2>
            <p className="mt-2 max-w-[17rem] text-base leading-snug">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
