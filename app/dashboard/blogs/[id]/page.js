import { notFound } from 'next/navigation'
import Link from 'next/link'
import { requireUser } from '@/lib/auth'
import { getBlogById } from '@/lib/blogs'
import BlogForm from '@/components/BlogForm'
import DeleteBlogForm from '@/components/DeleteBlogForm'
import { updateBlogAction } from '@/app/dashboard/actions'
import styles from '@/app/dashboard/DashboardPage.module.css'

export const dynamic = 'force-dynamic'

export default async function EditBlogPage({ params }) {
  const { id } = await params
  const { profile, pathname } = await requireUser('/dashboard')
  const isAdmin = profile.role === 'admin'

  const blog = await getBlogById(id)
  if (!blog) notFound()
  if (blog.author_id !== profile.id && !isAdmin) notFound()

  return (
    <div className={`${styles.container} ${styles.containerNarrow}`}>
        <header className={styles.pageHeader}>
          <div>
            <h1 className={styles.title}>Edit blog</h1>
            <p className={styles.subtitle}>{blog.title}</p>
          </div>
          <div className={styles.headerActions}>
            <Link href={`/blogs/${blog.slug}`} target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSmall}`}>
              View on site
            </Link>
          </div>
        </header>

        <section className={styles.section}>
          <BlogForm mode="edit" action={updateBlogAction} blog={blog} isAdmin={isAdmin} />
        </section>

      <section className={styles.dangerSection} aria-label="Delete blog">
        <h2 className={styles.dangerTitle}>Delete blog</h2>
        <p className={styles.dangerDesc}>This removes the blog from the site. This cannot be undone.</p>
        <DeleteBlogForm id={blog.id} className={`${styles.btn} ${styles.btnDanger}`} />
      </section>
    </div>
  )
}
