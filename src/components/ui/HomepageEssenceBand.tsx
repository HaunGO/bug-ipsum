import { Fragment } from 'react'
import { ImageIcon, Layers, Link2 } from 'lucide-react'

const parts = [
  { icon: ImageIcon, title: 'IMG', body: 'A real photograph from the collection.' },
  { icon: Link2, title: 'BUG IPSUM', body: 'A simple, memorable API for placeholder images.' },
  { icon: Layers, title: 'DATA', body: 'Full control over size, specimen, tint and more.' },
] as const

export function HomepageEssenceBand() {
  return (
    <section aria-label="What Bug Ipsum combines" className="fg-shell">
      <hr className="fg-rule-double" />
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1.25fr)_auto_minmax(0,1fr)] items-start gap-x-1 py-5 text-center sm:gap-x-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center md:gap-6 lg:py-10">
        {parts.map(({ icon: Icon, title, body }, i) => (
          <Fragment key={title}>
            {i > 0 ? (
              <span aria-hidden className="pt-7 font-display text-xl font-bold leading-none md:pt-0 md:text-4xl md:leading-none">
                +
              </span>
            ) : null}
            <div>
              <Icon aria-hidden strokeWidth={1.4} className="mx-auto size-6 md:size-9" />
              <h2 className="mt-1.5 font-display whitespace-nowrap text-[clamp(0.95rem,4.2vw,1.9rem)] font-black leading-none tracking-[-0.02em] md:mt-3 md:whitespace-normal md:text-[clamp(1.9rem,3vw,2.6rem)] md:leading-none">
                {title}
              </h2>
              <p className="mx-auto mt-1.5 max-w-[15rem] text-[13px] font-medium italic leading-snug sm:text-base md:mt-2.5 md:text-lg md:leading-snug">{body}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  )
}
