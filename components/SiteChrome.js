'use client'

import { usePathname } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const CHROMELESS_PREFIXES = ['/dashboard', '/admin', '/login', '/auth']

export default function SiteChromeClient({ children, contact, socials }) {
  const pathname = usePathname() || '/'
  const chromeless = CHROMELESS_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  )

  if (chromeless) return children

  return (
    <>
      <Header contact={contact} socials={socials} />
      <main>{children}</main>
      <Footer contact={contact} socials={socials} />
    </>
  )
}
