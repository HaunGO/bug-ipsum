import { BotanicalEngraving } from '@/components/ui/BotanicalEngraving'

export function PageHeader({
  kicker,
  title,
  emphasis,
  children,
}: {
  kicker: string
  title: string
  emphasis?: string
  children?: React.ReactNode
}) {
  return (
    <header className="relative isolate overflow-hidden">
      <BotanicalEngraving name="top" className="absolute right-[4%] top-0 -z-10 hidden w-[460px] xl:block" />
      <div className="fg-shell pb-5 pt-5 lg:pb-14 lg:pt-16">
        <div className="flex items-center gap-4">
          <p className="fg-kicker shrink-0">{kicker}</p>
          <span aria-hidden className="h-px w-24 min-w-0 bg-foreground opacity-60" />
        </div>
        <h1 className="mt-2.5 max-w-3xl text-balance font-display text-[clamp(2.5rem,10vw,3.75rem)] font-extrabold leading-[0.92] tracking-[-0.03em] lg:mt-5 lg:text-[clamp(2.75rem,6vw,5rem)] lg:leading-[0.9]">
          {title} {emphasis ? <span className="italic">{emphasis}</span> : null}
        </h1>
        {children ? <div className="mt-2.5 max-w-2xl text-base leading-snug sm:text-lg lg:mt-5 lg:text-xl lg:leading-7">{children}</div> : null}
      </div>
    </header>
  )
}
