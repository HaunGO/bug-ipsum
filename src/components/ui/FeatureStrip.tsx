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
      <ul className="fg-rule grid grid-cols-2 border-y lg:grid-cols-4 lg:py-6">
        {features.map(({ icon: Icon, title, description }) => (
          <li
            key={title}
            className="fg-rule flex flex-col items-start px-3 py-3.5 odd:pl-0 even:border-l even:pr-0 [&:nth-child(n+3)]:border-t sm:px-5 lg:items-center lg:border-l lg:px-6 lg:py-2 lg:text-center lg:first:border-l-0 lg:odd:pl-6 lg:even:pr-6 lg:[&:nth-child(n+3)]:border-t-0"
          >
            <Icon aria-hidden strokeWidth={1.4} className="size-6 lg:size-9" />
            <h2 className="mt-2 font-display text-[1.15rem] font-black leading-tight tracking-[-0.025em] sm:text-[1.35rem] lg:mt-3 lg:text-[1.5rem] lg:leading-tight">
              {title}
            </h2>
            <p className="mt-1 max-w-[17rem] text-sm leading-snug sm:max-w-none sm:text-[15px] lg:mt-2 lg:max-w-[17rem] lg:text-base lg:leading-snug">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
