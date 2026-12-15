'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import styles from './DashboardShell.module.css'

export default function DashboardShell({ profile, children }) {
  const [navOpen, setNavOpen] = useState(false)

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar} aria-label="Dashboard navigation">
        <div className={styles.brand}>
          <Link href="/dashboard" style={{ fontWeight: 700, fontSize: 18, fontFamily: 'var(--serif)', color: 'var(--ink)' }}>
            Shiko PR
          </Link>
          <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted)', marginTop: 4 }}>
            Dashboard · {profile.role}
          </div>
        </div>
        <nav className={styles.nav}>
          <Link href="/dashboard" className={styles.navLink}>Overview</Link>
          <Link href="/dashboard/press-releases" className={styles.navLink}>Press releases</Link>
          <Link href="/dashboard/press-releases/new" className={styles.navLink}>New release</Link>
          {profile.role === 'admin' && (
            <>
              <Link href="/admin" className={styles.navLink}>Admin panel</Link>
              <Link href="/admin/users" className={styles.navLink}>Users</Link>
            </>
          )}
          <Link href="/dashboard/settings" className={styles.navLink}>Settings</Link>
        </nav>
        <div style={{ marginTop: 'auto', padding: 16 }}>
          <Link href="/" className={styles.navLink} style={{ fontSize: 13, color: 'var(--muted)' }}>
            Visit site →
          </Link>
        </div>
      </aside>

      <div className={styles.body}>
        <header className={styles.topBar}>
          <button
            type="button"
            className={styles.toggleBtn}
            onClick={() => setNavOpen((v) => !v)}
            aria-label={navOpen ? 'Close navigation' : 'Open navigation'}
          >
            ≡
          </button>
          <div className={styles.userInfo}>
            <span style={{ fontWeight: 600, color: 'var(--ink)' }}>{profile.full_name || profile.email}</span>
            <span style={{ fontSize: 12, color: 'var(--muted)', marginLeft: 8 }}>{profile.role}</span>
          </div>
        </header>
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  )
}
