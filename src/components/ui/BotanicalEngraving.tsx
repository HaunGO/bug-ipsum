import Image from 'next/image'

import { cn } from '@/lib/utils'

const SOURCES = {
  top: { src: '/botanical/top.webp', width: 1140, height: 528, alt: '' },
  side: { src: '/botanical/side.webp', width: 528, height: 1140, alt: '' },
  stag: { src: '/botanical/stag.webp', width: 620, height: 750, alt: '' },
} as const

export function BotanicalEngraving({
  name,
  className,
  priority,
}: {
  name: keyof typeof SOURCES
  className?: string
  priority?: boolean
}) {
  const asset = SOURCES[name]
  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      priority={priority}
      aria-hidden={!asset.alt}
      className={cn(
        'pointer-events-none select-none opacity-60 dark:opacity-40 dark:invert dark:hue-rotate-180',
        className,
      )}
    />
  )
}