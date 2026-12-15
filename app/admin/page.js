import { requireAdmin } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/server'
import { moderateRelease } from '@/app/admin/actions'
import { relativeTime } from '@/lib/site'
import PressReleasesTable from '@/components/PressReleasesTable'
import styles from '@/components/Dashboard.module.css'

export const dynamic = 'force-dynamic'

export default async function AdminOverviewPage({ searchParams }) {
  const { profile, supabase } = await requireAdmin('/admin')
  const admin = createAdminClient()
  const sp = searchParams

  const [counts, pending] = await Promise.all([
    Promise.all([
      supabase.from('press_releases').select('id', { count: 'exact', head: true }),
      supabase.from('press_releases').select('id', { count: 'exact', head: true }).eq('status', 'published'),
      supabase.from('press_releases').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('press_releases').select('id', { count: 'exact', head: true }).eq('status', 'draft'),
    ]),
    supabase
      .from('press_releases')
      .select('id, title, slug, author_name, category, created_at, updated_at')
      .eq('status', 'pending')
      .order('updated_at', { ascending: false })
      .limit(8),
  ])

  const total = counts[0].count ?? 0
  const published = counts[1].count ?? 0
  const pendingCount = counts[2].count ?? 0
  const drafts = counts[3].count ?? 0

  const errorMsg = sp.error ? String(sp.error).slice(0, 300) : null
  const okMsg = sp.ok ? String(sp.ok).slice(0, 300) : null

  return (
    <>
      <h1 className={styles.sectionTitle}>Admin overview</h1>
      <p className="sub">Signed in as {profile.email} · everything on the site, at a glance.</p>

      {errorMsg && <div className="alert alertError" role="alert">{errorMsg}</div>}
      {okMsg && <div className="alert alertSuccess" role="status">{okMsg}</div>}

      <div className={styles.stats}>
        <div className={styles.stat}>
          <div className={styles.statNum}>{total}</div>
          <div className={styles.statLabel}>Total releases</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statNum}>{published}</div>
          <div className={styles.statLabel}>Published</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statNum}>{pendingCount}</div>
          <div className={styles.statLabel}>Awaiting review</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statNum}>{drafts}</div>
          <div className={styles.statLabel}>Drafts</div>
        </div>
      </div>

      <section aria-label="Awaiting review" style={{ marginTop: 24 }}>
        <h2 className="sectionTitle" style={{ fontSize: 20 }}>
          Awaiting review{pendingCount > 0 ? ` (${pendingCount})` : ''}
        </h2>
        {(pending.data || []).length === 0 ? (
          <div className="empty">
            <h3>Review queue is clear</h3>
            <p>Stories submitted by authors will show up here for publishing.</p>
          </div>
        ) : (
          <PressReleasesTable
            releases={pending.data || []}
            isAdmin
            canEdit={() => true}
          />
        )}
      </section>
    </>
  )
}
