import Link from 'next/link'

import { siteNav } from '@/lib/site-nav'
import { BrandLockup } from '@/components/ui/Wordmark'

export function Footer() {
  return (
    <footer className="fg-shell">
      <div className="fg-rule flex flex-col gap-3 border-t py-4 lg:h-20 lg:flex-row lg:items-center lg:justify-between lg:gap-5 lg:py-0">
        <BrandLockup size="footer" />
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-1.5 lg:gap-x-7 lg:gap-y-2">
          {siteNav.map((item) => (
            <Link key={item.href} href={item.href} className="fg-nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
