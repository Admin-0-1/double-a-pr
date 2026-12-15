'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { getMostRead } from '@/lib/press_releases'
import PressReleaseCard from '@/components/PressReleaseCard'

export default function MostRead({ limit = 5 }) {
  const [items, setItems] = useState([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (loaded) return
    const supabase = createClient()
    getMostRead(supabase, { limit }).then((rows) => {
      setItems(rows)
      setLoaded(true)
    })
  }, [limit, loaded])

  if (!loaded) return null

  return (
    <section aria-label="Most read">
      <h2 className="sectionTitle" style={{ fontSize: 20 }}>Most read</h2>
      <div style={{ display: 'grid', gap: 16 }}>
        {items.map((r) => (
          <PressReleaseCard key={r.id} release={r} variant="small" />
        ))}
      </div>
    </section>
  )
}
