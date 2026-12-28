'use client'

import { useCallback, useEffect, useState } from 'react'

const VIEWS = [
  { id: 'hero', label: 'Hero' },
  { id: 'collection', label: 'Collection' },
  { id: 'features', label: 'Features' },
] as const

export function HomepageViewNavigator() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const elements = VIEWS.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const id = visible[0]?.target.id
        if (!id) return
        const idx = VIEWS.findIndex((view) => view.id === id)
        if (idx >= 0) setActiveIndex(idx)
      },
      { rootMargin: '-20% 0px -45% 0px', threshold: [0, 0.15, 0.4, 0.65] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const nextIndex = (activeIndex + 1) % VIEWS.length
  const next = VIEWS[nextIndex]

  const goToNext = useCallback(() => {
    const target = document.getElementById(next.id)
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActiveIndex(nextIndex)
  }, [next.id, nextIndex])

  return (
    <nav aria-label="Next homepage view" className="ha-view-control">
      <span className="ha-view-control__status" aria-live="polite" aria-atomic="true">
        View {activeIndex + 1} of {VIEWS.length}: {VIEWS[activeIndex].label}
      </span>
      <button type="button" className="ha-view-control__action" onClick={goToNext}>
        <span className="ha-view-control__label">Next view</span>
        <span className="ha-view-control__target" aria-hidden>
          {next.label}
        </span>
        <span className="ha-view-control__arrow" aria-hidden>
          →
        </span>
      </button>
    </nav>
  )
}