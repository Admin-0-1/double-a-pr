'use client'

import { usePathname } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const CHROMELESS_PREFIXES = ['/dashboard', '/admin', '/login', '/auth']

export default function SiteChrome({ children }) {
  const pathname = usePathname() || '/'
  const chromeless = CHROMELESS_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  )

  if (chromeless) return children

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}
