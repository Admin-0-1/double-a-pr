import { getMostRead } from '@/lib/blogs'
import BlogCard from '@/components/BlogCard'

export default async function MostRead({ limit = 5 }) {
  const items = await getMostRead({ limit })
  if (items.length === 0) return null

  return (
    <section aria-label="Most read">
      <h2 className="sectionTitle" style={{ fontSize: 20 }}>Most read</h2>
      <div style={{ display: 'grid', gap: 16 }}>
        {items.map((r) => (
          <BlogCard key={r.id} blog={r} variant="small" />
        ))}
      </div>
    </section>
  )
}
