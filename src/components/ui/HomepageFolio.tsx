import { SPECIMEN_COUNT } from '@/lib/homepage-specimens'

/** Masthead line under the hero. True facts only: no invented dates or issue numbers. */
export function HomepageFolio() {
  return (
    <div className="fg-shell relative z-10 pt-3">
      <hr className="fg-rule-double" />
      <p className="fg-kicker fg-num flex flex-wrap justify-center gap-x-10 gap-y-2 py-3.5 text-xs font-bold md:justify-between">
        <span>{SPECIMEN_COUNT} original photographs</span>
        <span>Any size to 5000 px</span>
        <span>Served by URL</span>
      </p>
    </div>
  )
}
