'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOutAction } from '@/lib/auth-actions'
import { SITE_NAME } from '@/lib/site'

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const pathname = usePathname()
  const [profile, setProfile] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    let active = true
    fetch('/api/session', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { profile: null }))
      .then((data) => {
        if (!active) return
        setProfile(data.profile ? { full_name: data.profile.full_name, role: data.profile.role } : false)
      })
      .catch(() => {
        if (active) setProfile(false)
      })
    return () => {
      active = false
    }
    // Only check once per full page load, not on every client navigation.
  }, [])

  useEffect(() => {
    function onDocClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false)
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  function closeMenu() { setMenuOpen(false) }

  const firstName = profile ? (profile.full_name || '').split(' ')[0] || 'Account' : ''

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`} role="banner" ref={menuRef}>
      <div className="header-inner">
        <Link href="/" className="logo" aria-label={`${SITE_NAME} home`}>
          <span className="logo-mark large" aria-hidden="true">
            <img src="/logo-mark.png" alt="" width="48" height="48" />
          </span>
          <span>{SITE_NAME}</span>
        </Link>

        <nav id="main-nav" className={`nav ${menuOpen ? 'open' : ''}`} role="navigation" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href)) ? 'active' : ''}`}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
          {profile === false && (
            <Link href="/login" className="btn btn-primary nav-cta">Sign In</Link>
          )}
          {profile && (
            <div className="nav-user">
              <span className="nav-user-name">{firstName}</span>
              <Link href="/dashboard" className="btn btn-secondary">Dashboard</Link>
              <form action={signOutAction}>
                <button type="submit" className="btn btn-ghost" aria-label="Sign out">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                    <polyline points="16 17 21 12 16 7"/>
                    <line x1="21" y1="12" x2="9" y2="12"/>
                  </svg>
                </button>
              </form>
            </div>
          )}
        </nav>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-controls="main-nav"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {menuOpen ? (
              <path d="M6 18L18 6M6 6l12 12"/>
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18"/>
            )}
          </svg>
        </button>
      </div>
    </header>
  )
}
