import Link from 'next/link'
import { requireAdmin } from '@/lib/auth'
import { listTestimonials } from '@/lib/testimonials'
import { toggleTestimonialPublishedAction } from '@/app/admin/testimonials/actions'
import TestimonialForm from '@/components/TestimonialForm'
import DeleteTestimonialForm from '@/components/DeleteTestimonialForm'
import styles from '@/app/dashboard/DashboardPage.module.css'

export const dynamic = 'force-dynamic'

export const metadata = { title: 'Testimonials — Admin' }

export default async function AdminTestimonialsPage({ searchParams }) {
  await requireAdmin('/admin/testimonials')
  const sp = await searchParams
  const errorMsg = sp.error ? String(sp.error).slice(0, 300) : null
  const okMsg = sp.ok ? String(sp.ok).slice(0, 300) : null

  const testimonials = await listTestimonials()
  const publishedCount = testimonials.filter((t) => t.published).length

  return (
    <div className={styles.container}>
      <header className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Testimonials</h1>
          <p className={styles.subtitle}>Add and manage client testimonials shown on the homepage</p>
        </div>
      </header>

      {errorMsg && <div className={`${styles.alert} ${styles.alertError}`} role="alert">{errorMsg}</div>}
      {okMsg && <div className={`${styles.alert} ${styles.alertSuccess}`} role="status">{okMsg}</div>}

      <section className={styles.section} aria-labelledby="add-testimonial-title">
        <h2 id="add-testimonial-title" className={styles.sectionTitle}>Add a testimonial</h2>
        <p className={styles.sectionDesc}>
          Published testimonials appear in the testimonials section on the homepage.
        </p>
        <TestimonialForm mode="create" />
      </section>

      <section className={styles.section} aria-labelledby="testimonials-list-title">
        <div className={styles.sectionHeader}>
          <h2 id="testimonials-list-title" className={styles.sectionTitle}>
            All testimonials ({testimonials.length})
          </h2>
          <span className={styles.subtitle}>{publishedCount} published</span>
        </div>

        {testimonials.length === 0 ? (
          <div className={styles.emptyState}>
            <h3>No testimonials yet</h3>
            <p>Add your first testimonial above and it will show up on the homepage.</p>
          </div>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Testimonial</th>
                  <th>Author</th>
                  <th>Status</th>
                  <th>Order</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {testimonials.map((testimonial) => (
                  <tr key={testimonial.id}>
                    <td style={{ maxWidth: 400 }}>
                      <span style={{ display: 'block', lineHeight: 1.55 }}>
                        “{testimonial.quote.length > 180 ? `${testimonial.quote.slice(0, 180)}…` : testimonial.quote}”
                      </span>
                    </td>
                    <td>
                      <span className={styles.cellStrong} style={{ display: 'block' }}>{testimonial.author_name}</span>
                      <span className={styles.cellMuted} style={{ whiteSpace: 'normal' }}>
                        {[testimonial.author_title, testimonial.company].filter(Boolean).join(' · ') || '—'}
                      </span>
                    </td>
                    <td>
                      <span className={`${styles.badge} ${testimonial.published ? styles.badgePublished : styles.badgeDraft}`}>
                        {testimonial.published ? 'Published' : 'Hidden'}
                      </span>
                    </td>
                    <td className={styles.cellMuted}>{testimonial.sort_order}</td>
                    <td>
                      <div className={styles.cellActions}>
                        <Link
                          href={`/admin/testimonials/${testimonial.id}`}
                          className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSmall}`}
                        >
                          Edit
                        </Link>
                        <form action={toggleTestimonialPublishedAction} style={{ display: 'inline' }}>
                          <input type="hidden" name="id" value={testimonial.id} />
                          <button className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSmall}`} type="submit">
                            {testimonial.published ? 'Unpublish' : 'Publish'}
                          </button>
                        </form>
                        <DeleteTestimonialForm
                          id={testimonial.id}
                          className={`${styles.btn} ${styles.btnDanger} ${styles.btnSmall}`}
                        />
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
