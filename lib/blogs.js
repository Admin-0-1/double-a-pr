/** Blog, client, media coverage, settings and inquiry queries. */

import crypto from 'node:crypto'
import { getSupabaseAdmin, throwIfSupabaseError } from '@/lib/db'

export function slugify(text) {
  return (
    String(text || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[^\w\s-]/g, '')
      .trim()
      .replace(/[\s_]+/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 80) || 'blog'
  )
}

const BLOG_FIELDS =
  'id, author_id, author_name, title, slug, excerpt, content, cover_image_url, category, status, is_featured, is_breaking, views, published_at, created_at, updated_at'

function mapBlog(row) {
  if (!row) return null
  return {
    ...row,
    is_featured: Boolean(row.is_featured),
    is_breaking: Boolean(row.is_breaking),
    views: Number(row.views || 0),
  }
}

function mapClient(row) {
  if (!row) return null
  return { ...row, featured: Boolean(row.featured) }
}

function mapCoverage(row) {
  if (!row) return null
  return { ...row, featured: Boolean(row.featured) }
}

/** Unique slug check against Supabase. */
export async function uniqueSlug(base, excludeId = null) {
  const supabase = getSupabaseAdmin()
  const stem = slugify(base)
  let candidate = stem

  for (let i = 2; i < 50; i++) {
    let query = supabase.from('blogs').select('id').eq('slug', candidate)
    if (excludeId) query = query.neq('id', excludeId)
    const { data, error } = await query.maybeSingle()
    throwIfSupabaseError(error, 'Could not check blog slug')
    if (!data) return candidate
    candidate = `${stem}-${i}`
  }

  return `${stem}-${Date.now()}`
}

// ---------- blogs ----------

export async function getFeatured() {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('blogs')
    .select(BLOG_FIELDS)
    .eq('status', 'published')
    .order('is_featured', { ascending: false })
    .order('published_at', { ascending: false, nullsFirst: false })
    .limit(1)
    .maybeSingle()
  throwIfSupabaseError(error, 'Could not load featured blog')
  return mapBlog(data)
}

export async function getBreaking() {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('blogs')
    .select(BLOG_FIELDS)
    .eq('status', 'published')
    .eq('is_breaking', true)
    .order('published_at', { ascending: false, nullsFirst: false })
    .limit(1)
    .maybeSingle()
  throwIfSupabaseError(error, 'Could not load breaking blog')
  return mapBlog(data)
}

export async function getLatest({ limit = 6, exclude = [], category = null } = {}) {
  const supabase = getSupabaseAdmin()
  let query = supabase.from('blogs').select(BLOG_FIELDS).eq('status', 'published')
  if (category) query = query.eq('category', category)

  const { data, error } = await query
    .order('published_at', { ascending: false, nullsFirst: false })
    .limit(limit + exclude.length)
  throwIfSupabaseError(error, 'Could not load latest blogs')

  const excluded = new Set(exclude)
  return (data || [])
    .map(mapBlog)
    .filter((a) => !excluded.has(a.id))
    .slice(0, limit)
}

export async function getByCategory(category, { limit = 12 } = {}) {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('blogs')
    .select(BLOG_FIELDS)
    .eq('status', 'published')
    .eq('category', category)
    .order('published_at', { ascending: false, nullsFirst: false })
    .limit(limit)
  throwIfSupabaseError(error, 'Could not load category blogs')
  return (data || []).map(mapBlog)
}

export async function getMostRead({ limit = 5 } = {}) {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('blogs')
    .select(BLOG_FIELDS)
    .eq('status', 'published')
    .order('views', { ascending: false })
    .order('published_at', { ascending: false, nullsFirst: false })
    .limit(limit)
  throwIfSupabaseError(error, 'Could not load most-read blogs')
  return (data || []).map(mapBlog)
}

export async function getBlogBySlug(slug) {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('blogs')
    .select(BLOG_FIELDS)
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle()
  throwIfSupabaseError(error, 'Could not load blog')
  return mapBlog(data)
}

export async function getBlogById(id) {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('blogs')
    .select(BLOG_FIELDS)
    .eq('id', id)
    .maybeSingle()
  throwIfSupabaseError(error, 'Could not load blog')
  return mapBlog(data)
}

/** Blogs for the dashboard: admins see all, authors see their own. */
export async function listBlogs({ profile, limit = 100 } = {}) {
  const supabase = getSupabaseAdmin()
  let query = supabase.from('blogs').select(BLOG_FIELDS)
  if (profile && profile.role !== 'admin') query = query.eq('author_id', profile.id)

  const { data, error } = await query
    .order('updated_at', { ascending: false })
    .limit(limit)
  throwIfSupabaseError(error, 'Could not load blogs')
  return (data || []).map(mapBlog)
}

export async function searchBlogs(q, { limit = 20 } = {}) {
  const raw = String(q || '').trim()
  if (!raw) return []

  const safe = raw.replace(/[,():"]/g, ' ').replace(/\s+/g, ' ').trim()
  if (!safe) return []

  const term = `%${safe}%`
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('blogs')
    .select(BLOG_FIELDS)
    .eq('status', 'published')
    .or(`title.ilike.${term},excerpt.ilike.${term},content.ilike.${term}`)
    .order('published_at', { ascending: false, nullsFirst: false })
    .limit(limit)
  throwIfSupabaseError(error, 'Could not search blogs')
  return (data || []).map(mapBlog)
}

// ---------- clients (portfolio) ----------

export async function getClients({ featured = false, limit = 24 } = {}) {
  const supabase = getSupabaseAdmin()
  let query = supabase.from('clients').select('*')
  if (featured) query = query.eq('featured', true)

  const { data, error } = await query
    .order('featured', { ascending: false })
    .order('name', { ascending: true })
    .limit(limit)
  throwIfSupabaseError(error, 'Could not load clients')
  return (data || []).map(mapClient)
}

export async function getClientBySlug(slug) {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('clients')
    .select('*')
    .eq('slug', slug)
    .maybeSingle()
  throwIfSupabaseError(error, 'Could not load client')
  return mapClient(data)
}

// ---------- media coverage ----------

export async function getMediaCoverage({ featured = false, limit = 24 } = {}) {
  const supabase = getSupabaseAdmin()
  let query = supabase.from('media_coverage').select('*')
  if (featured) query = query.eq('featured', true)

  const { data, error } = await query
    .order('published_at', { ascending: false, nullsFirst: false })
    .limit(limit)
  throwIfSupabaseError(error, 'Could not load media coverage')
  return (data || []).map(mapCoverage)
}

// ---------- settings ----------

export async function getSettings() {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase.from('settings').select('key, value')
  throwIfSupabaseError(error, 'Could not load settings')

  const out = {}
  for (const row of data || []) {
    if (row.value && typeof row.value === 'object') {
      out[row.key] = row.value
      continue
    }
    try {
      out[row.key] = JSON.parse(row.value)
    } catch {
      out[row.key] = row.value
    }
  }
  return out
}

// ---------- media inquiries (contact form) ----------

export async function createMediaInquiry({ name, email, subject, message }) {
  const supabase = getSupabaseAdmin()
  const { error } = await supabase.from('media_inquiries').insert({
    id: crypto.randomUUID(),
    name,
    email,
    subject,
    message,
    status: 'new',
    created_at: new Date().toISOString(),
  })
  throwIfSupabaseError(error, 'Could not save inquiry')
  return { data: { name, email, subject, message }, error: null }
}
