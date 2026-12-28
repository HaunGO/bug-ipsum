import { SPECIMEN_COUNT } from '@/lib/bug-images'

export function EditorialTypeFeature() {
  const indexPad = String(SPECIMEN_COUNT - 1).padStart(3, '0')

  return (
    <section className="ha-type-feature" aria-labelledby="ha-type-feature-title">
      <div className="ha-type-feature__inner">
        <div className="ha-type-feature__meta">
          <p className="specimen-label">Catalog index</p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            000 — {indexPad} · natural macro
          </p>
        </div>
        <div className="ha-type-feature__display">
          <p
            id="ha-type-feature-title"
            className="ha-type-feature__count font-editorial text-foreground"
            aria-hidden
          >
            {SPECIMEN_COUNT}
          </p>
          <p className="ha-type-feature__statement font-editorial italic text-muted-foreground">
            living
            <span className="block text-foreground not-italic">photographs</span>
          </p>
        </div>
        <p className="ha-type-feature__lede font-text text-lg leading-relaxed text-muted-foreground sm:max-w-xs">
          Every placeholder URL serves an original insect photograph—not generated filler, not stock.
        </p>
      </div>
    </section>
  )
}