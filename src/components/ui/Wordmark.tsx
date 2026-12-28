import Image from 'next/image'
import Link from 'next/link'

import { cn } from '@/lib/utils'

const presets = {
  nav: {
    mark: 40,
    gap: 'gap-3',
    stack: 'text-[1.35rem] leading-[0.92] sm:text-[1.5rem]',
  },
  footer: {
    mark: 34,
    gap: 'gap-2.5',
    stack: 'text-[1.25rem] leading-[0.92]',
  },
  plate: {
    mark: 44,
    gap: 'gap-3',
    stack: 'text-[1.75rem] leading-[0.92]',
  },
} as const

function BeetleMark({ size }: { size: number }) {
  return (
    <Image
      src="/botanical/mark.svg"
      alt=""
      width={size}
      height={size}
      aria-hidden
      className="shrink-0 dark:invert"
    />
  )
}

export function Wordmark({
  className,
  size = 'nav',
  showRule = false,
  href = '/',
}: {
  className?: string
  size?: keyof typeof presets
  showRule?: boolean
  href?: string
}) {
  const { mark, gap, stack } = presets[size]

  return (
    <Link href={href} className={cn('inline-flex items-center text-foreground', gap, className)}>
      <BeetleMark size={mark} />
      <span aria-hidden className="h-9 w-px shrink-0 bg-current opacity-45" />
      <span className={cn('flex flex-col font-display font-black tracking-[-0.03em]', stack)}>
        <span>Bug</span>
        <span className="italic">Ipsum</span>
      </span>
      {showRule ? (
        <span aria-hidden className="ml-1 hidden h-8 w-px shrink-0 bg-current opacity-30 sm:block" />
      ) : null}
    </Link>
  )
}

export function BrandLockup({ size = 'nav' }: { size?: 'nav' | 'footer' }) {
  return (
    <div className="flex min-w-0 items-center gap-4 sm:gap-5">
      <Wordmark size={size} />
      <span aria-hidden className="hidden h-7 w-px bg-foreground opacity-50 md:block lg:hidden xl:block" />
      <p
        className={cn(
          'fg-kicker hidden whitespace-nowrap font-bold tracking-[0.18em] md:block lg:hidden xl:block',
          size === 'nav' ? 'text-base' : 'text-sm',
        )}
      >
        A buggy little API.
      </p>
    </div>
  )
}