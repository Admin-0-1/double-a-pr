import Link from 'next/link'
import { createPublicClient } from '@/lib/supabase/server'
import { getLatest } from '@/lib/press_releases'
import { sectionSeo, siteUrl, absUrl, fallbackCoverImage } from '@/lib/site'
import PressReleaseCard from '@/components/PressReleaseCard'
import styles from '@/app/page.module.css'

export const revalidate = 3600

export async function generateMetadata({ params }) {
  const { category } = params
  const supabase = createPublicClient()
  const items = await getLatest(supabase, { limit: 1, category }).then((r) => r[0] || null)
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
      siteName: 'Shiko PR',
      type: 'website',
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: items?.title || 'Shiko PR' }] } : {}),
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: seo.title, description: seo.description, ...(image ? { images: [image] } : {}) },
  }
}

export default async function CategoryPage({ params, searchParams }) {
  const { category } = params
  const supabase = createPublicClient()
  const items = await getLatest(supabase, { limit: 24, category })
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
              <PressReleaseCard key={r.id} release={r} variant="card" />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h3>No releases in this category yet</h3>
            <p>Check back soon — new releases will appear here.</p>
          </div>
        )}
      </section>
    </div>
  )
}
