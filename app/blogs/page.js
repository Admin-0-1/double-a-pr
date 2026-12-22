import Link from 'next/link'
import { getLatest } from '@/lib/blogs'
import { sectionSeo, siteUrl, absUrl, fallbackCoverImage } from '@/lib/site'
import BlogCard from '@/components/BlogCard'
import styles from '@/app/page.module.css'

export const revalidate = 86400

export async function generateMetadata() {
  const items = await getLatest({ limit: 1 })
  const lead = items[0] || null
  const title = 'Blogs — Double A Public Relations'
  const description = 'Latest stories, guides, and updates from Double A Public Relations and our clients.'
  const image = absUrl(lead?.cover_image_url) || fallbackCoverImage()

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: '/blogs' },
    openGraph: {
      title,
      description,
      url: '/blogs',
      siteName: 'Double A Public Relations',
      type: 'website',
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: lead?.title || 'Double A Public Relations' }] } : {}),
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, ...(image ? { images: [image] } : {}) },
  }
}

export default async function BlogsIndex() {
  const items = await getLatest({ limit: 24 })

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true"> / </span>
        <span>Blogs</span>
      </nav>

      <section>
        <div className={styles.sectionHead}>
          <h2>Blogs</h2>
          <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--muted)' }}>
            Stories, guides, and updates from Double A Public Relations and our clients.
          </p>
        </div>

        {items.length > 0 ? (
          <div className={styles.grid3}>
            {items.map((r) => (
              <BlogCard key={r.id} blog={r} variant="card" />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h3>No blogs yet</h3>
            <p>Check back soon — new blogs will appear here.</p>
          </div>
        )}
      </section>
    </div>
  )
}
