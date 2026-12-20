import Link from 'next/link'
import { moderateBlog } from '@/app/admin/actions'
import styles from '@/app/dashboard/DashboardPage.module.css'

export default function BlogsTable({ blogs, isAdmin = false, canEdit = () => true }) {
  if (blogs.length === 0) {
    return (
      <div className={styles.emptyState}>
        <h3>No blogs yet</h3>
        <p>Publish your first blog from the dashboard.</p>
      </div>
    )
  }

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Blog</th>
            <th>Author</th>
            <th>Category</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {blogs.map((r) => {
            const own = canEdit(r.id)
            return (
              <tr key={r.id}>
                <td>
                  <Link href={`/dashboard/blogs/${r.id}`} className={styles.blogTitleLink} style={{ maxWidth: 340 }}>
                    {r.title}
                  </Link>
                  {(r.is_featured || r.is_breaking) && (
                    <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                      {r.is_featured && <span className={`${styles.badge} ${styles.badgeRoleAdmin}`}>Featured</span>}
                      {r.is_breaking && <span className={`${styles.badge} ${styles.badgeRejected}`}>Breaking</span>}
                    </div>
                  )}
                </td>
                <td className={styles.cellMuted}>{r.author_name}</td>
                <td className={styles.blogCategoryCell}>
                  <span className={styles.badgeRoleAuthor}>{r.category}</span>
                </td>
                <td className={styles.blogStatusCell}>
                  {r.status === 'published' && <span className={`${styles.badge} ${styles.badgePublished}`}>Published</span>}
                  {r.status === 'draft' && <span className={`${styles.badge} ${styles.badgeDraft}`}>Draft</span>}
                  {r.status === 'pending' && <span className={`${styles.badge} ${styles.badgePending}`}>Pending</span>}
                  {r.status === 'rejected' && <span className={`${styles.badge} ${styles.badgeRejected}`}>Rejected</span>}
                </td>
                <td className={styles.blogActionsCell}>
                  <div className={styles.cellActions}>
                    {isAdmin && (
                      <>
                        <form action={moderateBlog} style={{ display: 'contents' }}>
                          <input type="hidden" name="id" value={r.id} />
                          <input type="hidden" name="op" value="publish" />
                          <button className={`${styles.btn} ${styles.btnGhost} ${styles.btnSmall}`} type="submit" disabled={r.status === 'published'}>
                            Publish
                          </button>
                        </form>
                        <form action={moderateBlog} style={{ display: 'contents' }}>
                          <input type="hidden" name="id" value={r.id} />
                          <input type="hidden" name="op" value="unpublish" />
                          <button className={`${styles.btn} ${styles.btnGhost} ${styles.btnSmall}`} type="submit" disabled={r.status !== 'published'}>
                            Unpublish
                          </button>
                        </form>
                      </>
                    )}
                    {(own || isAdmin) && (
                      <Link href={`/dashboard/blogs/${r.id}`} className={`${styles.btn} ${styles.btnGhost} ${styles.btnSmall}`}>
                        Edit
                      </Link>
                    )}
                    <Link href={`/blogs/${r.slug}`} className={`${styles.btn} ${styles.btnOutline} ${styles.btnSmall}`} target="_blank" rel="noopener noreferrer">
                      View
                    </Link>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
