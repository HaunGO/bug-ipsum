import Link from 'next/link'

import { siteNav } from '@/lib/site-nav'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { BrandLockup } from '@/components/ui/Wordmark'

export function Footer() {
  return (
    <footer className="fg-shell">
      <div className="fg-rule grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-3 border-t py-4 lg:flex lg:h-20 lg:justify-between lg:gap-5 lg:py-0">
        <BrandLockup size="footer" />
        <nav aria-label="Footer" className="order-last col-span-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 lg:order-none lg:gap-x-7 lg:gap-y-2">
          {siteNav.map((item) => (
            <Link key={item.href} href={item.href} className="fg-nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="-mr-2 flex items-center gap-1 lg:gap-2">
          <a
            href="https://github.com/HaunGO/bug-ipsum"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Bug Ipsum on GitHub"
            className="inline-flex size-10 items-center justify-center rounded-plate text-foreground transition-opacity hover:opacity-65"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor">
              <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
            </svg>
          </a>
          <ThemeToggle />
        </div>
      </div>
    </footer>
  )
}
