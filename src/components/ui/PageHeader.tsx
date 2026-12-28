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
      <BotanicalEngraving name="top" className="absolute right-[4%] top-0 -z-10 hidden w-[460px] lg:block" />
      <div className="fg-shell pb-10 pt-12 lg:pb-14 lg:pt-16">
        <div className="flex items-center gap-4">
          <p className="fg-kicker">{kicker}</p>
          <span aria-hidden className="h-px w-24 bg-foreground opacity-60" />
        </div>
        <h1 className="mt-5 max-w-3xl text-balance font-display text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.9] tracking-[-0.03em]">
          {title} {emphasis ? <span className="italic">{emphasis}</span> : null}
        </h1>
        {children ? <div className="mt-5 max-w-2xl text-lg leading-snug lg:text-xl">{children}</div> : null}
      </div>
    </header>
  )
}
