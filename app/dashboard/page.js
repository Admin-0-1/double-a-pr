import Link from 'next/link'
import { requireUser } from '@/lib/auth'
import { listBlogs } from '@/lib/blogs'
import { getSupabaseAdmin, throwIfSupabaseError } from '@/lib/db'
import { relativeTime } from '@/lib/site'
import styles from './DashboardPage.module.css'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const { profile } = await requireUser('/dashboard')
  let blogs = []
  let teamCount = 1

  try {
    const supabase = getSupabaseAdmin()
    const [blogRows, teamResult] = await Promise.all([
      listBlogs({ profile, limit: 8 }),
      supabase.from('users').select('*', { count: 'exact', head: true }),
    ])
    throwIfSupabaseError(teamResult.error, 'Could not count users')
    blogs = blogRows
    teamCount = teamResult.count || 1
  } catch {
    // Keep the dashboard usable if the database is temporarily unavailable.
  }

  return (
    <div className={styles.container}>
        <header className={styles.pageHeader}>
          <div>
            <h1 className={styles.title}>Overview</h1>
            <p className={styles.subtitle}>Welcome back, {profile.full_name || profile.email.split('@')[0]}</p>
          </div>
          <Link href="/dashboard/blogs/new" className={`${styles.btn} ${styles.btnPrimary}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            New blog
          </Link>
        </header>

        <section className={styles.statsGrid} aria-label="Statistics">
          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
            </div>
            <div className={styles.statContent}>
              <div className={styles.statValue}>{blogs.length}</div>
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
              <div className={styles.statValue}>{blogs.filter((r) => r.status === 'published').length}</div>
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
              <div className={styles.statValue}>{blogs.filter((r) => r.status === 'draft').length}</div>
              <div className={styles.statLabel}>Drafts</div>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
              </svg>
            </div>
            <div className={styles.statContent}>
              <div className={styles.statValue}>{teamCount}</div>
              <div className={styles.statLabel}>Team members</div>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-label="Recent blogs">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Recent blogs</h2>
            <Link href="/dashboard/blogs" className={styles.viewAll}>
              View all
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>

          {blogs.length === 0 ? (
            <div className={styles.emptyState}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="16" y2="17"/>
                <line x1="8" y1="13" x2="8" y2="17"/>
              </svg>
              <h3>No blogs yet</h3>
              <p>Create your first blog to get started.</p>
              <Link href="/dashboard/blogs/new" className={`${styles.btn} ${styles.btnPrimary}`}>
                Create your first blog
              </Link>
            </div>
          ) : (
            <div className={styles.blogsList}>
              {blogs.map((r) => (
                <Link key={r.id} href={`/dashboard/blogs/${r.id}`} className={styles.blogItem}>
                  <div className={styles.blogIcon}>
                    {r.status === 'published' && <span className={`${styles.badge} ${styles.badgePublished}`}>Published</span>}
                    {r.status === 'draft' && <span className={`${styles.badge} ${styles.badgeDraft}`}>Draft</span>}
                    {r.status === 'pending' && <span className={`${styles.badge} ${styles.badgePending}`}>Pending</span>}
                    {r.status === 'rejected' && <span className={`${styles.badge} ${styles.badgeRejected}`}>Rejected</span>}
                  </div>
                  <div className={styles.blogContent}>
                    <div className={styles.blogTitle}>{r.title}</div>
                    <div className={styles.blogMeta}>
                      <span>{r.category}</span>
                      <span>{relativeTime(r.created_at)}</span>
                    </div>
                  </div>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              ))}
            </div>
          )}
        </section>
    </div>
  )
}
