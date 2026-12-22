'use client'

import { deleteTestimonialAction } from '@/app/admin/testimonials/actions'

export default function DeleteTestimonialForm({ id, className }) {
  return (
    <form action={deleteTestimonialAction} style={{ display: 'inline' }}>
      <input type="hidden" name="id" value={id} />
      <button
        className={className}
        type="submit"
        onClick={(e) => {
          if (!confirm('Delete this testimonial? This cannot be undone.')) e.preventDefault()
        }}
      >
        Delete
      </button>
    </form>
  )
}
