'use client'

import { deleteInquiryAction } from '@/app/admin/inquiries/actions'

export default function DeleteInquiryForm({ id, className }) {
  return (
    <form action={deleteInquiryAction} style={{ display: 'inline' }}>
      <input type="hidden" name="id" value={id} />
      <button
        className={className}
        type="submit"
        onClick={(e) => {
          if (!confirm('Delete this inquiry? This cannot be undone.')) e.preventDefault()
        }}
      >
        Delete
      </button>
    </form>
  )
}
