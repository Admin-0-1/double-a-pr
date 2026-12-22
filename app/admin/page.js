import { requireAdmin } from '@/lib/auth'
import { getSupabaseAdmin, throwIfSupabaseError } from '@/lib/db'
import BlogsTable from '@/components/BlogsTable'
import styles from '@/app/dashboard/DashboardPage.module.css'

export const dynamic = 'force-dynamic'

export default async function AdminOverviewPage({ searchParams }) {
  await requireAdmin('/admin')
  const sp = await searchParams

  const supabase = getSupabaseAdmin()
  const [totalRes, publishedRes, pendingCountRes, draftRes, pendingRes] = await Promise.all([
    supabase.from('blogs').select('*', { count: 'exact', head: true }),
    supabase.from('blogs').select('*', { count: 'exact', head: true }).eq('status', 'published'),
    supabase.from('blogs').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('blogs').select('*', { count: 'exact', head: true }).eq('status', 'draft'),
    supabase
      .from('blogs')
      .select(
        'id, author_id, title, slug, author_name, category, status, is_featured, is_breaking, created_at, updated_at'
      )
      .eq('status', 'pending')
      .order('updated_at', { ascending: false })
      .limit(8),
  ])
  for (const result of [totalRes, publishedRes, pendingCountRes, draftRes, pendingRes]) {
    throwIfSupabaseError(result.error, 'Could not load admin overview')
  }

  const total = totalRes.count ?? 0
  const published = publishedRes.count ?? 0
  const pendingCount = pendingCountRes.count ?? 0
  const drafts = draftRes.count ?? 0
  const pending = pendingRes.data || []

  const errorMsg = sp.error ? String(sp.error).slice(0, 300) : null
  const okMsg = sp.ok ? String(sp.ok).slice(0, 300) : null

  return (
    <div className={styles.container}>
        <header className={styles.pageHeader}>
          <div>
            <h1 className={styles.title}>Admin overview</h1>
            <p className={styles.subtitle}>Manage everything on the site</p>
          </div>
        </header>

        {errorMsg && <div className={`${styles.alert} ${styles.alertError}`} role="alert">{errorMsg}</div>}
        {okMsg && <div className={`${styles.alert} ${styles.alertSuccess}`} role="status">{okMsg}</div>}

        <section className={styles.statsGrid} aria-label="Statistics">
          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
            </div>
            <div className={styles.statContent}>
              <div className={styles.statValue}>{total}</div>
              <div className={styles.statLabel}>Total blogs</div>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="16" y2="17"/>
                <line x1="8" y1="13" x2="8" y2="17"/>
              </svg>
            </div>
            <div className={styles.statContent}>
              <div className={styles.statValue}>{published}</div>
              <div className={styles.statLabel}>Published</div>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={`${styles.statIcon} ${styles.statIconOrange}`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="12" y1="18" x2="12.01" y2="18"/>
              </svg>
            </div>
            <div className={styles.statContent}>
              <div className={styles.statValue}>{pendingCount}</div>
              <div className={styles.statLabel}>Awaiting review</div>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="12" y1="18" x2="12.01" y2="18"/>
              </svg>
            </div>
            <div className={styles.statContent}>
              <div className={styles.statValue}>{drafts}</div>
              <div className={styles.statLabel}>Drafts</div>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-label="Awaiting review">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              Awaiting review{pendingCount > 0 ? ` (${pendingCount})` : ''}
            </h2>
          </div>

          {pending.length === 0 ? (
            <div className={styles.emptyState}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="16" y2="17"/>
                <line x1="8" y1="13" x2="8" y2="17"/>
              </svg>
              <h3>Review queue is clear</h3>
              <p>Stories submitted by authors will show up here for publishing.</p>
            </div>
          ) : (
            <BlogsTable
              blogs={pending}
              isAdmin
              canEdit={() => true}
            />
          )}
        </section>
    </div>
  )
}
