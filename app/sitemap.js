import { createPublicClient } from '@/lib/supabase/server'
import { getLatest } from '@/lib/press_releases'
import { getClients } from '@/lib/press_releases'
import { getMediaCoverage } from '@/lib/press_releases'
import { siteUrl } from '@/lib/site'

export const revalidate = 3600
export const dynamic = 'force-dynamic'

export default async function sitemap() {
  const supabase = createPublicClient()
  const base = siteUrl()

  const staticRoutes = [
    '',
    '/about',
    '/press-releases',
    '/clients',
    '/contact',
    '/category/press-release',
    '/category/media-coverage',
    '/category/client-news',
    '/category/industry-insight',
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8,
  }))

  const [releases, clients, coverage] = await Promise.all([
    getLatest(supabase, { limit: 1000 }),
    getClients(supabase, { limit: 500 }),
    getMediaCoverage(supabase, { limit: 500 }),
  ])

  const releaseRoutes = releases.map((r) => ({
    url: `${base}/press-releases/${r.slug}`,
    lastModified: new Date(r.updated_at || r.created_at).toISOString(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticRoutes, ...releaseRoutes]
}
