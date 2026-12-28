import { SPECIMEN_COUNT } from '@/lib/homepage-specimens'

/** Masthead line under the hero. True facts only: no invented dates or issue numbers. */
export function HomepageFolio() {
  return (
    <div className="fg-shell relative z-10 lg:pt-3">
      <hr className="fg-rule-double hidden lg:block" />
      <p className="fg-kicker fg-num flex justify-between gap-x-2 py-2.5 whitespace-nowrap text-[10px] font-bold tracking-[0.1em] max-[359px]:text-[9px] max-[359px]:tracking-[0.06em] sm:text-[11px] sm:tracking-[0.16em] lg:gap-x-10 lg:py-3.5 lg:text-xs lg:leading-4 lg:tracking-[0.2em]">
        <span>{SPECIMEN_COUNT} original photographs</span>
        <span>Any size to 5000 px</span>
        <span className="hidden sm:inline">Served by URL</span>
      </p>
    </div>
  )
}
