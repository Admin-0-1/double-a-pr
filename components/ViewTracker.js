'use client'

import { useEffect } from 'react'

export default function ViewTracker({ slug }) {
  useEffect(() => {
    if (!slug) return
    fetch('/api/views', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug }),
      keepalive: true,
    }).catch(() => {})
  }, [slug])

  return null
}
