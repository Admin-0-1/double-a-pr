import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getBlogBySlug, getByCategory } from '@/lib/blogs'
import {
  sectionSeo,
  siteUrl,
  absUrl,
  fallbackCoverImage,
  coverImageUrl,
  formatDate,
  categoryLabel,
} from '@/lib/site'
import BlogBody from '@/components/BlogBody'
import ViewTracker from '@/components/ViewTracker'
import BlogCard from '@/components/BlogCard'
import MostRead from '@/components/MostRead'
import CoverImage from '@/components/CoverImage'
import styles from '@/app/blog.module.css'

export const revalidate = 3600

export async function generateMetadata({ params }) {
  const { slug } = await params
  const blog = await getBlogBySlug(slug)
  if (!blog) return { title: 'Blog not found' }

  const image = coverImageUrl(blog.cover_image_url)
  const url = `/blogs/${blog.slug}`
  const description =
    blog.excerpt ||
    String(blog.content || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 155)

  return {
    title: blog.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: blog.title,
      description: blog.excerpt || description,
      url,
      type: 'article',
      publishedTime: blog.published_at || undefined,
      authors: [blog.author_name],
      section: categoryLabel(blog.category),
      ...(image ? { images: [{ url: image, width: 1200, height: 675, alt: blog.title }] } : {}),
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title: blog.title,
      description: blog.excerpt || description,
      ...(image ? { images: [image] } : {}),
    },
  }
}

export default async function BlogPage({ params }) {
  const { slug } = await params
  const blog = await getBlogBySlug(slug)
  if (!blog) notFound()

  const related = await getByCategory(blog.category, { limit: 4 }).then((rows) =>
    rows.filter((a) => a.id !== blog.id).slice(0, 3)
  )

  const image = coverImageUrl(blog.cover_image_url)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: blog.title,
    description: blog.excerpt,
    keywords: [categoryLabel(blog.category)],
    datePublished: blog.published_at || blog.created_at,
    dateModified: blog.updated_at,
    articleSection: categoryLabel(blog.category),
    author: { '@type': 'Person', name: blog.author_name },
    publisher: {
      '@type': 'Organization',
      name: 'Double A Public Relations',
      url: siteUrl(),
      logo: { '@type': 'ImageObject', url: `${siteUrl()}/Double A logo.png` },
    },
    mainEntityOfPage: `${siteUrl()}/blogs/${blog.slug}`,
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
        name: categoryLabel(blog.category),
        item: `${siteUrl()}/category/${blog.category}`,
      },
      { '@type': 'ListItem', position: 3, name: blog.title },
    ],
  }

  return (
    <div className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <ViewTracker slug={blog.slug} />

      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link href={`/category/${blog.category}`}>{categoryLabel(blog.category)}</Link>
        <span aria-hidden="true"> / </span>
        <span>{blog.title}</span>
      </nav>

      <h1 className={styles.headline}>
        {blog.is_breaking && <span className="breakingChip" style={{ marginRight: 10 }}>Breaking</span>}
        {blog.title}
      </h1>
      <p className={styles.standfirst}>{blog.excerpt}</p>

      <div className={styles.byline}>
        <span>By <strong>{blog.author_name}</strong></span>
        <span aria-hidden="true"> · </span>
        <time dateTime={blog.published_at || blog.created_at}>
          {formatDate(blog.published_at || blog.created_at)}
        </time>
        <span aria-hidden="true"> · </span>
        <span>{categoryLabel(blog.category)}</span>
      </div>

      {image && (
        <figure className={styles.hero}>
          <CoverImage src={image} alt={blog.title} className={styles.heroImg} />
        </figure>
      )}

      <div className={styles.layout}>
        <div>
          <div className={styles.body}>
            <BlogBody content={blog.content} />
          </div>
          <div className={styles.tags}>
            <Link href={`/category/${blog.category}`} className={styles.tag}>
              {categoryLabel(blog.category)}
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
            <section aria-label="Related blogs">
              <h2 className="sectionTitle" style={{ fontSize: 20 }}>Related blogs</h2>
              <div style={{ display: 'grid', gap: 20 }}>
                {related.map((r) => (
                  <BlogCard key={r.id} blog={r} variant="small" />
                ))}
              </div>
            </section>
          )}
          <MostRead limit={5} />
        </aside>
      </div>
    </div>
  )
}
