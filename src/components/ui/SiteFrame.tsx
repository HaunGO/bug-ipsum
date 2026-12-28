'use client'

import { usePathname } from 'next/navigation'

import { Footer } from '@/components/ui/Footer'
import { Navigation } from '@/components/ui/Navigation'

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const standalone =
    pathname === '/mark-studies' || pathname === '/plate' || pathname === '/logo-marks'

  if (standalone) return <main id="main">{children}</main>

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
