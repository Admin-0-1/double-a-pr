'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './DashboardShell.module.css'

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Overview', icon: 'home' },
  { href: '/dashboard/blogs', label: 'Blogs', icon: 'document' },
  { href: '/dashboard/blogs/new', label: 'New blog', icon: 'plus' },
]

const ADMIN_ITEMS = [
  { href: '/admin', label: 'Admin panel', icon: 'shield' },
  { href: '/admin/inquiries', label: 'Inquiries', icon: 'mail' },
  { href: '/admin/testimonials', label: 'Testimonials', icon: 'quote' },
  { href: '/admin/settings', label: 'Contacts', icon: 'mail' }, // force rebuild
  { href: '/admin/users', label: 'Users', icon: 'users' },
]

function isActive(pathname, href) {
  if (href === '/dashboard' || href === '/admin') return pathname === href
  if (href === '/dashboard/blogs') {
    return pathname.startsWith('/dashboard/blogs') && pathname !== '/dashboard/blogs/new'
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

function pageTitle(pathname) {
  if (pathname === '/admin') return 'Admin overview'
  if (pathname === '/admin/inquiries') return 'Inquiries'
  if (pathname.startsWith('/admin/inquiries/')) return 'Contact inquiry'
  if (pathname === '/admin/testimonials') return 'Testimonials'
  if (pathname.startsWith('/admin/testimonials/')) return 'Edit testimonial'
  if (pathname.startsWith('/admin/users')) return 'Users'
  if (pathname === '/dashboard') return 'Overview'
  if (pathname === '/dashboard/blogs') return 'Blogs'
  if (pathname === '/dashboard/blogs/new') return 'New blog'
  if (pathname.startsWith('/dashboard/blogs/')) return 'Edit blog'
  if (pathname.startsWith('/dashboard/settings')) return 'Contacts'
  return 'Dashboard'
}

export default function DashboardShell({ profile, children, pathname: initialPathname }) {
  const [navOpen, setNavOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const pathname = usePathname() || initialPathname || ''

  useEffect(() => {
    async function fetchUnreadCount() {
      try {
        const res = await fetch('/api/admin/inquiries/unread-count', { cache: 'no-store' })
        if (res.ok) {
          const data = await res.json()
          setUnreadCount(data.count || 0)
        }
      } catch {
        // Silently fail, badge will show 0
      }
    }

    fetchUnreadCount()
    const interval = setInterval(fetchUnreadCount, 30000) // Poll every 30s
    return () => clearInterval(interval)
  }, [pathname])

  return (
    <div className={styles.shell}>
      <aside className={`${styles.sidebar} ${navOpen ? styles.open : ''}`} aria-label="Dashboard navigation">
        <div className={styles.brand}>
          <Link href="/dashboard" className={styles.logoLink} aria-label="Double A PR Dashboard">
            <span className="logo-mark" aria-hidden="true">
              <img src="/logo-mark.png" alt="" width="42" height="42" />
            </span>
            <span>Double A PR</span>
          </Link>
          <div className={styles.brandTag}>Dashboard · {profile.role}</div>
        </div>

        <nav className={styles.nav}>
          <div className={styles.navSection}>
            <span className={styles.navSectionLabel}>Main</span>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${isActive(pathname, item.href) ? styles.navLinkActive : ''}`}
                onClick={() => setNavOpen(false)}
              >
                {getNavIcon(item.icon)}
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {profile.role === 'admin' && (
            <div className={styles.navSection}>
              <span className={styles.navSectionLabel}>Admin</span>
              {ADMIN_ITEMS.map((item) => {
                const showBadge = item.href === '/admin/inquiries' && unreadCount > 0
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`${styles.navLink} ${isActive(pathname, item.href) ? styles.navLinkActive : ''}`}
                    onClick={() => setNavOpen(false)}
                  >
                    {getNavIcon(item.icon)}
                    <span>{item.label}</span>
                    {showBadge && <span className={styles.navBadge}>{unreadCount > 99 ? '99+' : unreadCount}</span>}
                  </Link>
                )
              })}
            </div>
          )}

          <div className={styles.navSection}>
            <span className={styles.navSectionLabel}>Account</span>
            <Link
              href="/dashboard/settings"
              className={`${styles.navLink} ${isActive(pathname, '/dashboard/settings') ? styles.navLinkActive : ''}`}
              onClick={() => setNavOpen(false)}
            >
              {getNavIcon('settings')}
              <span>Settings</span>
            </Link>
          </div>
        </nav>

        <div className={styles.footer}>
          <Link href="/" className={styles.siteLink} onClick={() => setNavOpen(false)}>
            {getNavIcon('external')}
            <span>View site</span>
          </Link>
        </div>
      </aside>

      {navOpen && (
        <button
          type="button"
          className={styles.backdrop}
          aria-label="Close navigation"
          onClick={() => setNavOpen(false)}
        />
      )}

      <div className={styles.body}>
        <header className={styles.topBar}>
          <div className={styles.topBarLeft}>
            <button
              type="button"
              className={styles.toggleBtn}
              onClick={() => setNavOpen(!navOpen)}
              aria-label={navOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={navOpen}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {navOpen ? (
                  <path d="M6 18 18 6M6 6l12 12"/>
                ) : (
                  <path d="M3 12h18M3 6h18M3 18h18"/>
                )}
              </svg>
            </button>
            <span className={styles.topBarTitle}>{pageTitle(pathname)}</span>
          </div>

          <div className={styles.userInfo}>
            <div className={styles.userAvatar}>
              {profile.full_name ? profile.full_name.charAt(0).toUpperCase() : profile.email.charAt(0).toUpperCase()}
            </div>
            <div className={styles.userDetails}>
              <span className={styles.userName}>{profile.full_name || profile.email}</span>
              <span className={styles.userRole}>{profile.role}</span>
            </div>
          </div>
        </header>

        <main className={styles.main}>{children}</main>
      </div>
    </div>
  )
}

function getNavIcon(name) {
  const icons = {
    home: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    document: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
    plus: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    shield: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    users: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    mail: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
    quote: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2-2-2H4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2-2-2h-4c-1.25 0-2 .75-2 2v6c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>,
    settings: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83 1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 1 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    external: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
  }
  return icons[name] || icons.home
}
