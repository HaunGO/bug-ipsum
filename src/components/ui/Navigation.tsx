'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, Menu, X } from 'lucide-react'

import { BUILDER_HREF, siteNav } from '@/lib/site-nav'
import { Button } from '@/components/ui/button'
import { BrandLockup } from '@/components/ui/Wordmark'

export function Navigation() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fg-shell relative z-30">
      <div className="fg-rule flex h-16 items-center lg:h-[72px] justify-between gap-2 sm:gap-6 border-b">
        <BrandLockup />
        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {siteNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className="fg-nav-link"
            >
              {item.label}
            </Link>
          ))}
          <Button asChild size="sm">
            <Link href={BUILDER_HREF}>
              Build a Bug <ArrowRight aria-hidden className="size-3.5" />
            </Link>
          </Button>
        </nav>
        <button
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-plate lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fg-rule absolute inset-x-0 top-16 flex flex-col gap-0 border-b bg-background px-4 pb-4 pt-2 shadow-lg sm:px-6 lg:hidden"
        >
          {siteNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className="fg-nav-link py-2 text-lg"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild className="mt-2">
            <Link href={BUILDER_HREF} onClick={() => setOpen(false)}>
              Build a Bug <ArrowRight aria-hidden className="size-4" />
            </Link>
          </Button>
        </nav>
      ) : null}
    </header>
  )
}
