import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createPublicClient } from '@/lib/supabase/server'
import {
  getPressReleaseBySlug,
  getByCategory,
  getLatest,
} from '@/lib/press_releases'
import {
  sectionSeo,
  siteUrl,
  absUrl,
  fallbackCoverImage,
  coverImageUrl,
  formatDate,
  categoryLabel,
} from '@/lib/site'
import PressReleaseBody from '@/components/PressReleaseBody'
import ViewTracker from '@/components/ViewTracker'
import PressReleaseCard from '@/components/PressReleaseCard'
import MostRead from '@/components/MostRead'
import CoverImage from '@/components/CoverImage'
import styles from '@/app/press.module.css'

export const revalidate = 300

export async function generateMetadata({ params }) {
  const { slug } = await params
  const supabase = createPublicClient()
  const release = await getPressReleaseBySlug(supabase, slug)
  if (!release) return { title: 'Release not found' }

  const image = coverImageUrl(release.cover_image_url)
  const url = `/press-releases/${release.slug}`
  const description =
    release.excerpt ||
    String(release.content || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 155)

  return {
    title: release.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: release.title,
      description: release.excerpt || description,
      url,
      type: 'article',
      publishedTime: release.published_at || undefined,
      authors: [release.author_name],
      section: categoryLabel(release.category),
      ...(image ? { images: [{ url: image, width: 1200, height: 675, alt: release.title }] } : {}),
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title: release.title,
      description: release.excerpt || description,
      ...(image ? { images: [image] } : {}),
    },
  }
}

export default async function PressReleasePage({ params }) {
  const { slug } = await params
  const supabase = createPublicClient()
  const release = await getPressReleaseBySlug(supabase, slug)
  if (!release) notFound()

  const [related, mostRead] = await Promise.all([
    getByCategory(supabase, release.category, { limit: 3 }).then((rows) =>
      rows.filter((a) => a.id !== release.id).slice(0, 3)
    ),
    getLatest(supabase, { limit: 4 }).catch(() => []),
  ])

  const image = coverImageUrl(release.cover_image_url)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: release.title,
    description: release.excerpt,
    keywords: [categoryLabel(release.category)],
    datePublished: release.published_at || release.created_at,
    dateModified: release.updated_at,
    articleSection: categoryLabel(release.category),
    author: { '@type': 'Person', name: release.author_name },
    publisher: {
      '@type': 'Organization',
      name: 'Shiko PR',
      url: siteUrl(),
      logo: { '@type': 'ImageObject', url: `${siteUrl()}/logo.svg` },
    },
    mainEntityOfPage: `${siteUrl()}/press-releases/${release.slug}`,
    ...(image ? { image: [image] } : {}),
  }

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl() },
      {
        '@type': 'ListItem',
        position: 2,
        name: categoryLabel(release.category),
        item: `${siteUrl()}/category/${release.category}`,
      },
      { '@type': 'ListItem', position: 3, name: release.title },
    ],
  }

  return (
    <div className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <ViewTracker slug={release.slug} />

      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link href={`/category/${release.category}`}>{categoryLabel(release.category)}</Link>
        <span aria-hidden="true"> / </span>
        <span>{release.title}</span>
      </nav>

      <h1 className={styles.headline}>
        {release.is_breaking && <span className="breakingChip" style={{ marginRight: 10 }}>Breaking</span>}
        {release.title}
      </h1>
      <p className={styles.standfirst}>{release.excerpt}</p>

      <div className={styles.byline}>
        <span>By <strong>{release.author_name}</strong></span>
        <span aria-hidden="true"> · </span>
        <time dateTime={release.published_at || release.created_at}>
          {formatDate(release.published_at || release.created_at)}
        </time>
        <span aria-hidden="true"> · </span>
        <span>{categoryLabel(release.category)}</span>
      </div>

      {image && (
        <figure className={styles.hero}>
          <CoverImage src={image} alt={release.title} className={styles.heroImg} />
        </figure>
      )}

      <div className={styles.layout}>
        <div>
          <div className={styles.body}>
            <PressReleaseBody content={release.content} />
          </div>
          <div className={styles.tags}>
            <Link href={`/category/${release.category}`} className={styles.tag}>
              {categoryLabel(release.category)}
            </Link>
            <Link href="/" className={styles.tag}>
              Home
            </Link>
            <span className={`${styles.tag} ${styles.share}`} style={{ borderStyle: 'dashed' }}>
              Copy this page’s link to share it
            </span>
          </div>
        </div>

        <aside className={styles.aside}>
          {related.length > 0 && (
            <section aria-label="Related releases">
              <h2 className="sectionTitle" style={{ fontSize: 20 }}>Related releases</h2>
              <div style={{ display: 'grid', gap: 20 }}>
                {related.map((r) => (
                  <PressReleaseCard key={r.id} release={r} variant="small" />
                ))}
              </div>
            </section>
          )}
          <MostRead client={null} />
        </aside>
      </div>
    </div>
  )
}
