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
      <div className="grid gap-6 py-10 text-center md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
        {parts.map(({ icon: Icon, title, body }, i) => (
          <Fragment key={title}>
            {i > 0 ? (
              <span aria-hidden className="font-display text-4xl font-bold leading-none">
                +
              </span>
            ) : null}
            <div>
              <Icon aria-hidden strokeWidth={1.4} className="mx-auto size-9" />
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-black leading-none tracking-[-0.02em]">
                {title}
              </h2>
              <p className="mx-auto mt-2.5 max-w-[15rem] text-lg font-medium italic leading-snug">{body}</p>
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  )
}
