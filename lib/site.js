export const SITE_NAME = 'Shiko PR'
export const SITE_TAGLINE = 'Public relations that gets you heard.'
export const SITE_DESCRIPTION =
  'Strategic public relations for Kenyan brands. Press releases, media coverage, client storytelling, and media relations — from Nairobi to the world.'

export const CATEGORIES = [
  { slug: 'press-release', label: 'Press Releases' },
  { slug: 'media-coverage', label: 'Media Coverage' },
  { slug: 'client-news', label: 'Client News' },
  { slug: 'industry-insight', label: 'Industry Insight' },
]

export function categoryLabel(slug) {
  return CATEGORIES.find((c) => c.slug === slug)?.label || 'News'
}

export const SECTION_SEO = {
  'press-release': {
    title: 'Press Releases — Shiko PR',
    description: 'Latest press releases from Shiko PR and our clients. Official statements, launches, and announcements.',
    keywords: ['press release kenya', 'shiko pr', 'press release nairobi', 'public relations kenya'],
    intro: 'Official press releases and announcements from Shiko PR and our clients across Kenya and East Africa.',
  },
  'media-coverage': {
    title: 'Media Coverage — Shiko PR',
    description: 'Where Shiko PR clients have been featured: Business Daily, The Standard, Nation Africa and more.',
    keywords: ['media coverage kenya', 'shiko pr media', 'press coverage kenya', 'kenya media mentions'],
    intro: 'Third-party media coverage earned for Shiko PR clients — print, online, and broadcast.',
  },
  'client-news': {
    title: 'Client News — Shiko PR',
    description: 'Updates and announcements from Shiko PR clients across fintech, agriculture, legal, and logistics.',
    keywords: ['client news kenya', 'shiko pr clients', 'kenya business updates', 'client announcements'],
    intro: 'Company news and announcements from the Shiko PR client portfolio.',
  },
  'industry-insight': {
    title: 'Industry Insight — Shiko PR',
    description: 'Thought leadership and analysis on Kenyan business, communications, and public relations.',
    keywords: ['industry insight kenya', 'pr insights kenya', 'kenya communications', 'thought leadership kenya'],
    intro: 'Thought leadership on public relations, communications, and the Kenyan business landscape.',
  },
}

export function sectionSeo(slug) {
  const fallback = categoryLabel(slug)
  return (
    SECTION_SEO[slug] || {
      title: `${fallback} — Shiko PR`,
      description: `The latest ${fallback} from Shiko PR.`,
      keywords: [`${fallback} kenya`],
      intro: '',
    }
  )
}

export function siteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')
}

export function absUrl(src) {
  if (!src) return null
  if (/^https?:\/\//i.test(src)) return src
  return siteUrl() + (src.startsWith('/') ? src : '/' + src)
}

export function fallbackCoverImage() {
  return process.env.NEXT_PUBLIC_FALLBACK_COVER_IMAGE_URL || null
}

export function coverImageUrl(src) {
  return absUrl(src) || fallbackCoverImage()
}

export function formatDate(iso) {
  if (!iso) return ''
  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'long',
    timeZone: 'Africa/Nairobi',
  }).format(new Date(iso))
}

export function relativeTime(iso) {
  if (!iso) return ''
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (diff < 60) return 'just now'
  if (diff < 3600) {
    const m = Math.floor(diff / 60)
    return `${m} min ago`
  }
  if (diff < 86400) {
    const h = Math.floor(diff / 3600)
    return h === 1 ? '1 hr ago' : `${h} hrs ago`
  }
  if (diff < 86400 * 7) {
    const d = Math.floor(diff / 86400)
    return d === 1 ? '1 day ago' : `${d} days ago`
  }
  return formatDate(iso)
}
