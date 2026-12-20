import { requireUser } from '@/lib/auth'
import BlogForm from '@/components/BlogForm'
import { createBlogAction } from '@/app/dashboard/actions'
import styles from '@/app/dashboard/DashboardPage.module.css'

export const dynamic = 'force-dynamic'

export default async function NewBlogPage() {
  const { profile, pathname } = await requireUser('/dashboard')
  const isAdmin = profile.role === 'admin'

  return (
    <div className={`${styles.container} ${styles.containerNarrow}`}>
        <header className={styles.pageHeader}>
          <div>
            <h1 className={styles.title}>New blog</h1>
            <p className={styles.subtitle}>Write a new blog post</p>
          </div>
        </header>

        <section className={styles.section}>
          <BlogForm mode="create" action={createBlogAction} isAdmin={isAdmin} />
        </section>
    </div>
  )
}
