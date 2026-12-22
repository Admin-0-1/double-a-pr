import { createTestimonialAction, updateTestimonialAction } from '@/app/admin/testimonials/actions'
import styles from '@/app/dashboard/DashboardPage.module.css'

export default function TestimonialForm({ mode, testimonial = null }) {
  const isEdit = mode === 'edit'
  const action = isEdit ? updateTestimonialAction : createTestimonialAction

  return (
    <form action={action} noValidate>
      {isEdit && <input type="hidden" name="id" value={testimonial.id} />}
      <div className={styles.formGrid}>
        <label className="field" style={{ gridColumn: '1 / -1' }}>
          <span>Quote</span>
          <textarea
            className="textarea"
            name="quote"
            required
            maxLength={2000}
            defaultValue={testimonial?.quote || ''}
            placeholder="What did the client say about working with Double A PR?"
          />
        </label>
        <label className="field">
          <span>Author name</span>
          <input
            className="input"
            type="text"
            name="author_name"
            required
            maxLength={120}
            defaultValue={testimonial?.author_name || ''}
            placeholder="Jane Doe"
          />
        </label>
        <label className="field">
          <span>Role / title</span>
          <input
            className="input"
            type="text"
            name="author_title"
            maxLength={160}
            defaultValue={testimonial?.author_title || ''}
            placeholder="Communications Manager"
          />
        </label>
        <label className="field">
          <span>Company / organisation</span>
          <input
            className="input"
            type="text"
            name="company"
            maxLength={160}
            defaultValue={testimonial?.company || ''}
            placeholder="Organisation name"
          />
        </label>
        <label className="field">
          <span>Avatar image URL <span className="hint">(optional)</span></span>
          <input
            className="input"
            type="url"
            name="avatar_url"
            maxLength={500}
            defaultValue={testimonial?.avatar_url || ''}
            placeholder="https://..."
          />
        </label>
        <label className="field">
          <span>Display order</span>
          <input
            className="input"
            type="number"
            name="sort_order"
            step="1"
            min="-100000"
            max="100000"
            defaultValue={testimonial?.sort_order ?? 0}
          />
          <span className="hint">Lower numbers appear first.</span>
        </label>
        <label className={styles.preferenceItem} style={{ gridColumn: '1 / -1', marginBottom: '1.125rem' }}>
          <input
            type="checkbox"
            name="published"
            defaultChecked={isEdit ? Boolean(testimonial?.published) : true}
          />
          <span className={styles.preferenceText}>
            <span className={styles.preferenceTitle}>Show on the website</span>
            <span className={styles.preferenceDesc}>Published testimonials appear on the homepage.</span>
          </span>
        </label>
      </div>
      <div className={styles.formActions}>
        <button className={`${styles.btn} ${styles.btnPrimary}`} type="submit">
          {isEdit ? 'Save changes' : 'Add testimonial'}
        </button>
      </div>
    </form>
  )
}
