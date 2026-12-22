import Link from 'next/link'
import { getLatest } from '@/lib/blogs'
import { sectionSeo, siteUrl, absUrl, fallbackCoverImage } from '@/lib/site'
import BlogCard from '@/components/BlogCard'
import styles from '@/app/page.module.css'

export const revalidate = 86400

export async function generateMetadata({ params }) {
  const { category } = await params
  const items = await getLatest({ limit: 1, category }).then((r) => r[0] || null)
  const seo = sectionSeo(category)
  const image = absUrl(items?.cover_image_url) || fallbackCoverImage()

  return {
    title: { absolute: seo.title },
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: `/category/${category}` },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `/category/${category}`,
      siteName: 'Double A Public Relations',
      type: 'website',
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: items?.title || 'Double A Public Relations' }] } : {}),
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: seo.title, description: seo.description, ...(image ? { images: [image] } : {}) },
  }
}

export default async function CategoryPage({ params }) {
  const { category } = await params
  const items = await getLatest({ limit: 24, category })
  const seo = sectionSeo(category)

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true"> / </span>
        <span>{seo.title}</span>
      </nav>

      <section>
        <div className={styles.sectionHead}>
          <h2>{seo.title}</h2>
          <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--muted)' }}>{seo.intro}</p>
        </div>

        {items.length > 0 ? (
          <div className={styles.grid3}>
            {items.map((r) => (
              <BlogCard key={r.id} blog={r} variant="card" />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h3>No blogs in this category yet</h3>
            <p>Check back soon — new blogs will appear here.</p>
          </div>
        )}
      </section>
    </div>
  )
}
