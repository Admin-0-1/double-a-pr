import { notFound } from 'next/navigation'
import Link from 'next/link'
import { requireAdmin } from '@/lib/auth'
import { getTestimonialById } from '@/lib/testimonials'
import TestimonialForm from '@/components/TestimonialForm'
import DeleteTestimonialForm from '@/components/DeleteTestimonialForm'
import styles from '@/app/dashboard/DashboardPage.module.css'

export const dynamic = 'force-dynamic'

export const metadata = { title: 'Edit testimonial — Admin' }

export default async function EditTestimonialPage({ params, searchParams }) {
  const { id } = await params
  await requireAdmin('/admin/testimonials')
  const sp = await searchParams
  const errorMsg = sp.error ? String(sp.error).slice(0, 300) : null
  const okMsg = sp.ok ? String(sp.ok).slice(0, 300) : null

  const testimonial = await getTestimonialById(id)
  if (!testimonial) notFound()

  return (
    <div className={`${styles.container} ${styles.containerNarrow}`}>
      <header className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Edit testimonial</h1>
          <p className={styles.subtitle}>{testimonial.author_name}</p>
        </div>
        <div className={styles.headerActions}>
          <Link href="/admin/testimonials" className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSmall}`}>
            All testimonials
          </Link>
        </div>
      </header>

      {errorMsg && <div className={`${styles.alert} ${styles.alertError}`} role="alert">{errorMsg}</div>}
      {okMsg && <div className={`${styles.alert} ${styles.alertSuccess}`} role="status">{okMsg}</div>}

      <section className={styles.section}>
        <TestimonialForm mode="edit" testimonial={testimonial} />
      </section>

      <section className={styles.dangerSection} aria-label="Delete testimonial">
        <h2 className={styles.dangerTitle}>Delete testimonial</h2>
        <p className={styles.dangerDesc}>This removes the testimonial from the backend and the site. This cannot be undone.</p>
        <DeleteTestimonialForm id={testimonial.id} className={`${styles.btn} ${styles.btnDanger}`} />
      </section>
    </div>
  )
}
