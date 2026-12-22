import { getLatest, getClients, getMediaCoverage } from '@/lib/blogs'
import { siteUrl } from '@/lib/site'

export const revalidate = 86400
export const dynamic = 'force-dynamic'

export default async function sitemap() {
  const base = siteUrl()

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/blogs',
    '/contact',
    '/category/blog',
    '/category/media-coverage',
    '/category/client-news',
    '/category/industry-insight',
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }))

  const [blogs] = await Promise.all([
    getLatest({ limit: 1000 }),
    getClients({ limit: 500 }),
    getMediaCoverage({ limit: 500 }),
  ])

  const blogRoutes = blogs.map((r) => ({
    url: `${base}/blogs/${r.slug}`,
    lastModified: new Date(r.updated_at || r.created_at).toISOString(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticRoutes, ...blogRoutes]
}
