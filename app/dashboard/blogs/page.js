import Link from 'next/link'
import { requireUser } from '@/lib/auth'
import { listBlogs } from '@/lib/blogs'
import { relativeTime } from '@/lib/site'
import BlogsTable from '@/components/BlogsTable'
import styles from '@/app/dashboard/DashboardPage.module.css'

export const dynamic = 'force-dynamic'

export default async function BlogsListPage() {
  const { profile } = await requireUser('/dashboard')
  const blogs = await listBlogs({ profile, limit: 100 })

  return (
    <div className={styles.container}>
        <header className={styles.pageHeader}>
          <div>
            <h1 className={styles.title}>Blogs</h1>
            <p className={styles.subtitle}>Manage all your blogs</p>
          </div>
          <Link href="/dashboard/blogs/new" className={`${styles.btn} ${styles.btnPrimary}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19"/>
              <line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            New blog
          </Link>
        </header>

        <section className={styles.section} aria-label="All blogs">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>All blogs ({blogs.length})</h2>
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
              <Link href="/dashboard/blogs/new" className={`${styles.btn} ${styles.btnPrimary}`} style={{ marginTop: 16 }}>
                Create your first blog
              </Link>
            </div>
          ) : (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">Title</th>
                    <th scope="col">Category</th>
                    <th scope="col">Status</th>
                    <th scope="col">Created</th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {blogs.map((r) => (
                    <tr key={r.id}>
                      <td className={styles.blogTitleCell}>
                        <Link href={`/dashboard/blogs/${r.id}`} className={styles.blogTitleLink}>
                          {r.title}
                        </Link>
                      </td>
                      <td className={styles.blogCategoryCell}>
                        <span className={styles.categoryBadge}>{r.category}</span>
                      </td>
                      <td className={styles.blogStatusCell}>
                        {r.status === 'published' && <span className={`${styles.badge} ${styles.badgePublished}`}>Published</span>}
                        {r.status === 'draft' && <span className={`${styles.badge} ${styles.badgeDraft}`}>Draft</span>}
                        {r.status === 'pending' && <span className={`${styles.badge} ${styles.badgePending}`}>Pending</span>}
                        {r.status === 'rejected' && <span className={`${styles.badge} ${styles.badgeRejected}`}>Rejected</span>}
                      </td>
                      <td className={styles.blogDateCell}>
                        {relativeTime(r.created_at)}
                      </td>
                      <td className={styles.blogActionsCell}>
                        <div className={styles.cellActions}>
                          <Link href={`/dashboard/blogs/${r.id}`} className={`${styles.btn} ${styles.btnGhost} ${styles.btnSmall}`}>
                            Edit
                          </Link>
                          <Link href={`/blogs/${r.slug}`} target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btnOutline} ${styles.btnSmall}`}>
                            View
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
    </div>
  )
}
