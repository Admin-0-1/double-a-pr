import Link from 'next/link'
import { requireUser } from '@/lib/auth'
import { createPageClient } from '@/lib/supabase/server'
import { getLatest } from '@/lib/press_releases'
import { relativeTime } from '@/lib/site'
import styles from '@/components/Dashboard.module.css'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const { profile, supabase } = await requireUser('/dashboard')
  const releases = await getLatest(supabase, { limit: 8 })

  return (
    <>
      <h1 className={styles.sectionTitle}>Overview</h1>
      <p className="sub">
        Signed in as {profile.email} · {profile.role} · manage your press releases below.
      </p>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <div className={styles.statNum}>{releases.length}</div>
          <div className={styles.statLabel}>Recent releases</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statNum}>{releases.filter((r) => r.status === 'published').length}</div>
          <div className={styles.statLabel}>Published</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statNum}>{releases.filter((r) => r.status === 'draft').length}</div>
          <div className={styles.statLabel}>Drafts</div>
        </div>
      </div>

      <section style={{ marginTop: 24 }}>
        <h2 className="sectionTitle" style={{ fontSize: 20 }}>Recent press releases</h2>
        {releases.length === 0 ? (
          <div className="empty">
            <h3>No press releases yet</h3>
            <p>Create your first release to get started.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 12 }}>
            {releases.map((r) => (
              <Link key={r.id} href={`/dashboard/press-releases/${r.id}`} className={styles.listItem}>
                <div style={{ fontWeight: 600, color: 'var(--ink)' }}>{r.title}</div>
                <div style={{ fontSize: 12.5, color: 'var(--muted)' }}>
                  {r.category} · {r.status} · {relativeTime(r.created_at)}
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <div style={{ marginTop: 30, display: 'flex', gap: 10 }}>
        <Link href="/dashboard/press-releases/new" className="btn btnPrimary">
          New press release
        </Link>
        {profile.role === 'admin' && <Link href="/admin" className="btn btnOutline">Admin panel</Link>}
      </div>
    </>
  )
}
