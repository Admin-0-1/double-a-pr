import { createPublicClient } from '@/lib/supabase/server'
import { getLatest } from '@/lib/press_releases'
import { siteUrl, absUrl } from '@/lib/site'

export const revalidate = 3600
export const dynamic = 'force-dynamic'

export async function GET() {
  const supabase = createPublicClient()
  const releases = await getLatest(supabase, { limit: 50 })
  const base = siteUrl()

  const itemsXml = releases
    .map((r) => {
      const image = absUrl(r.cover_image_url)
      const content = (r.content || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
      return `
    <item>
      <title><![CDATA[${r.title}]]></title>
      <link>${base}/press-releases/${r.slug}</link>
      <guid isPermaLink="false">${base}/press-releases/${r.slug}</guid>
      <pubDate>${new Date(r.published_at || r.created_at).toUTCString()}</pubDate>
      <dc:creator><![CDATA[${r.author_name}]]></dc:creator>
      <description><![CDATA[${r.excerpt}]]></description>
      <content:encoded><![CDATA[${content}${image ? `<br/><br/><img src="${image}" alt="${r.title}" />` : ''}]]></content:encoded>
      <category>${r.category}</category>
    </item>`
    })
    .join('')

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0"
     xmlns:content="http://purl.org/rss/1.0/modules/content/"
     xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Shiko PR — Press Releases</title>
    <link>${base}</link>
    <description>Latest press releases and announcements from Shiko PR and our clients.</description>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <language>en-KE</language>
    ${itemsXml}
  </channel>
</rss>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
