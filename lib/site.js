export const SITE_NAME = 'Double A Public Relations'
export const SITE_TAGLINE = 'Strategic Communications. Purposeful Storytelling. Lasting Impact.'
export const SITE_DESCRIPTION =
  'Double A Public Relations is a boutique strategic communications and public relations consultancy in Nairobi, Kenya. We provide strategic communications, public relations, media relations, digital communications and media production services.'

export const SITE_EMAIL = 'doubleapublicrelations@gmail.com'
export const SITE_PHONE = '0726134512'
export const SITE_PHONE_HREF = 'tel:+254726134512'
export const SITE_LOCATION = 'Nairobi, Kenya'
export const SITE_LINKEDIN = 'https://www.linkedin.com/company/double-a-public-relations'

export const CATEGORIES = [
  { slug: 'blog', label: 'Blogs' },
  { slug: 'media-coverage', label: 'Media Coverage' },
  { slug: 'client-news', label: 'Client News' },
  { slug: 'industry-insight', label: 'Industry Insight' },
]

export function categoryLabel(slug) {
  return CATEGORIES.find((c) => c.slug === slug)?.label || 'News'
}

export const SECTION_SEO = {
  'blog': {
    title: 'Blogs — Double A Public Relations',
    description: 'Stories, guides, and updates from Double A Public Relations.',
    keywords: ['blog kenya', 'double a public relations', 'public relations kenya', 'strategic communications kenya'],
    intro: 'Stories, guides, and updates from Double A Public Relations.',
  },
  'media-coverage': {
    title: 'Media Coverage — Double A Public Relations',
    description: 'Media coverage and mentions earned for Double A Public Relations clients.',
    keywords: ['media coverage kenya', 'double a pr media', 'press coverage kenya'],
    intro: 'Media coverage earned for Double A Public Relations clients.',
  },
  'client-news': {
    title: 'Client News — Double A Public Relations',
    description: 'Updates and announcements from Double A Public Relations clients.',
    keywords: ['client news kenya', 'double a pr clients'],
    intro: 'Updates and announcements from Double A Public Relations clients.',
  },
  'industry-insight': {
    title: 'Industry Insight — Double A Public Relations',
    description: 'Thought leadership on communications, media and public relations.',
    keywords: ['pr insights kenya', 'communications kenya', 'thought leadership'],
    intro: 'Thought leadership on public relations, communications and the media landscape.',
  },
}

export function sectionSeo(slug) {
  const fallback = categoryLabel(slug)
  return (
    SECTION_SEO[slug] || {
      title: `${fallback} — Double A Public Relations`,
      description: `The latest ${fallback} from Double A Public Relations.`,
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
