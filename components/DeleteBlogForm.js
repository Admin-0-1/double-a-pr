'use client'

import { deleteBlogAction } from '@/app/dashboard/actions'

export default function DeleteBlogForm({ id, className }) {
  return (
    <form action={deleteBlogAction} style={{ display: 'inline' }}>
      <input type="hidden" name="id" value={id} />
      <button
        className={className}
        type="submit"
        onClick={(e) => {
          if (!confirm('Delete this blog? This cannot be undone.')) e.preventDefault()
        }}
      >
        Delete blog
      </button>
    </form>
  )
}
