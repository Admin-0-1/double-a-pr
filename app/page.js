import Link from 'next/link'
import { createPublicClient, createAdminClient } from '@/lib/supabase/server'
import {
  getFeatured,
  getLatest,
  getByCategory,
} from '@/lib/press_releases'
import { getClients, getMediaCoverage } from '@/lib/press_releases'
import { SITE_NAME, SITE_DESCRIPTION, siteUrl, absUrl, fallbackCoverImage } from '@/lib/site'
import PressReleaseCard from '@/components/PressReleaseCard'
import ClientsGrid from '@/components/ClientsGrid'
import MediaCoverageGrid from '@/components/MediaCoverageGrid'
import BreakingStrip from '@/components/BreakingStrip'
import styles from '@/app/page.module.css'

export const revalidate = 3600 // homepage ISR: rebuild once an hour

export async function generateMetadata() {
  const supabase = createPublicClient()
  const featured = await getFeatured(supabase)
  const lead = featured || (await getLatest(supabase, { limit: 1 }))[0] || null
  const title = `${SITE_NAME} — Strategic PR for Kenyan Brands`
  const description = SITE_DESCRIPTION
  const image = absUrl(lead?.cover_image_url) || fallbackCoverImage()

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: '/' },
    openGraph: {
      title,
      description,
      url: '/',
      siteName: SITE_NAME,
      type: 'website',
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: lead?.title || SITE_NAME }] } : {}),
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, ...(image ? { images: [image] } : {}) },
  }
}

function SectionHead({ title, href, count }) {
  return (
    <div className={styles.sectionHead}>
      <h2>{title}</h2>
      {count && <span className={styles.count}>({count})</span>}
      {href && <Link href={href} className={styles.more}>View all →</Link>}
    </div>
  )
}

export default async function HomePage() {
  const supabase = createPublicClient()
  const admin = createAdminClient()

  const [featured, breaking, latest, clients, coverage] = await Promise.all([
    getFeatured(supabase),
    getLatest(supabase, { limit: 1, category: undefined }).then((r) => r[0] || null),
    getLatest(supabase, { limit: 6 }),
    getClients(admin, { featured: true, limit: 6 }),
    getMediaCoverage(admin, { featured: true, limit: 6 }),
  ])

  const breakingItems = []
  if (breaking) breakingItems.push({ href: `/press-releases/${breaking.slug}`, title: breaking.title })
  latest.slice(0, 3).forEach((a) => {
    if (a.id !== breaking?.id) breakingItems.push({ href: `/press-releases/${a.slug}`, title: a.title })
  })

  return (
    <div className={styles.page}>
      {breakingItems.length > 0 && (
        <div className={styles.breakingWrap}><BreakingStrip items={breakingItems} /></div>
      )}

      <section className={styles.hero}>
        <div className={styles.heroBody}>
          {featured ? (
            <>
              <span className={styles.heroKicker}>Featured press release</span>
              <h1 className={styles.heroTitle}>{featured.title}</h1>
              <p className={styles.heroDesc}>{featured.excerpt}</p>
              <Link href={`/press-releases/${featured.slug}`} className={styles.heroBtn}>Read the release →</Link>
            </>
          ) : (
            <>
              <span className={styles.heroKicker}>Shiko PR</span>
              <h1 className={styles.heroTitle}>Strategic PR for Kenyan brands</h1>
              <p className={styles.heroDesc}>{SITE_DESCRIPTION}</p>
              <Link href="/press-releases" className={styles.heroBtn}>View all releases →</Link>
            </>
          )}
        </div>
      </section>

      <section className={styles.section}>
        <SectionHead title="Latest press releases" href="/press-releases" count={latest.length} />
        <div className={styles.grid3}>
          {latest.map((r) => (
            <PressReleaseCard key={r.id} release={r} variant="card" />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <SectionHead title="Client portfolio" href="/clients" count={clients.length} />
        <ClientsGrid clients={clients} />
      </section>

      <section className={styles.section}>
        <SectionHead title="Media coverage" href="/media-coverage" count={coverage.length} />
        <MediaCoverageGrid coverage={coverage} />
      </section>

      <section className={`${styles.section} ${styles.cta}`}>
        <div className={styles.ctaBox}>
          <h2>Ready to get your story out?</h2>
          <p>We help Kenyan brands secure press coverage, write compelling releases, and manage media relations.</p>
          <Link href="/contact" className={styles.ctaBtn}>Get in touch →</Link>
        </div>
      </section>
    </div>
  )
}
