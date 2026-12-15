import Link from 'next/link'
import { createPublicClient } from '@/lib/supabase/server'
import { getLatest } from '@/lib/press_releases'
import { sectionSeo, siteUrl, absUrl, fallbackCoverImage } from '@/lib/site'
import PressReleaseCard from '@/components/PressReleaseCard'
import styles from '@/app/page.module.css'

export const revalidate = 3600

export async function generateMetadata() {
  const supabase = createPublicClient()
  const items = await getLatest(supabase, { limit: 1 })
  const lead = items[0] || null
  const title = 'Press Releases — Shiko PR'
  const description = 'Latest press releases and announcements from Shiko PR and our clients.'
  const image = absUrl(lead?.cover_image_url) || fallbackCoverImage()

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: '/press-releases' },
    openGraph: {
      title,
      description,
      url: '/press-releases',
      siteName: 'Shiko PR',
      type: 'website',
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: lead?.title || 'Shiko PR' }] } : {}),
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, ...(image ? { images: [image] } : {}) },
  }
}

export default async function PressReleasesIndex() {
  const supabase = createPublicClient()
  const items = await getLatest(supabase, { limit: 24 })

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true"> / </span>
        <span>Press releases</span>
      </nav>

      <section>
        <div className={styles.sectionHead}>
          <h2>Press releases</h2>
          <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--muted)' }}>
            Official statements, launches, and announcements from Shiko PR and our clients.
          </p>
        </div>

        {items.length > 0 ? (
          <div className={styles.grid3}>
            {items.map((r) => (
              <PressReleaseCard key={r.id} release={r} variant="card" />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h3>No press releases yet</h3>
            <p>Check back soon — new releases will appear here.</p>
          </div>
        )}
      </section>
    </div>
  )
}
