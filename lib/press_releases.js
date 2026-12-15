/** Press release queries + slug helpers. All take a Supabase client (RLS applies). */

export function slugify(text) {
  return (
    String(text || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[^\w\s-]/g, '')
      .trim()
      .replace(/[\s_]+/g, '-')
      .replace(/-+/g, '-')
      .slice(0, 80) || 'press-release'
  )
}

export async function uniqueSlug(client, base, excludeId = null) {
  const stem = slugify(base)
  let candidate = stem
  for (let i = 2; i < 50; i++) {
    let q = client.from('press_releases').select('id').eq('slug', candidate).limit(1)
    if (excludeId) q = q.neq('id', excludeId)
    const { data } = await q
    if (!data || data.length === 0) return candidate
    candidate = `${stem}-${i}`
  }
  return `${stem}-${Date.now()}`
}

// Only the fields needed for list pages — keeps Supabase response payload small
// (saves egress bandwidth on the free tier).
export const LIST_FIELDS =
  'id, title, slug, excerpt, cover_image_url, category, author_name, published_at, created_at, updated_at, views, is_featured, is_breaking, status, author_id'

async function emptyOr(client, fn, def = null) {
  if (!client) return def
  try {
    return await fn(client)
  } catch {
    return def
  }
}

export async function getFeatured(client) {
  return emptyOr(client, async (c) => {
    const { data } = await c
      .from('press_releases')
      .select(LIST_FIELDS)
      .eq('status', 'published')
      .order('is_featured', { ascending: false })
      .order('published_at', { ascending: false })
      .limit(1)
    return data?.[0] || null
  })
}

export async function getBreaking(client) {
  return emptyOr(client, async (c) => {
    const { data } = await c
      .from('press_releases')
      .select(LIST_FIELDS)
      .eq('status', 'published')
      .eq('is_breaking', true)
      .order('published_at', { ascending: false })
      .limit(1)
    return data?.[0] || null
  })
}

export async function getLatest(client, { limit = 6, exclude = [], category = null } = {}) {
  return emptyOr(
    client,
    async (c) => {
      let q = c
        .from('press_releases')
        .select(LIST_FIELDS)
        .eq('status', 'published')
        .order('published_at', { ascending: false })
        .limit(limit + exclude.length)
      if (category) q = q.eq('category', category)
      const { data } = await q
      const excluded = new Set(exclude)
      return (data || []).filter((a) => !excluded.has(a.id)).slice(0, limit)
    },
    []
  )
}

export async function getByCategory(client, category, { limit = 12 } = {}) {
  return emptyOr(
    client,
    async (c) => {
      const { data } = await c
        .from('press_releases')
        .select(LIST_FIELDS)
        .eq('status', 'published')
        .eq('category', category)
        .order('published_at', { ascending: false })
        .limit(limit)
      return data || []
    },
    []
  )
}

export async function getMostRead(client, { limit = 5 } = {}) {
  return emptyOr(
    client,
    async (c) => {
      const { data } = await c
        .from('press_releases')
        .select(LIST_FIELDS)
        .eq('status', 'published')
        .order('views', { ascending: false })
        .order('published_at', { ascending: false })
        .limit(limit)
      return data || []
    },
    []
  )
}

export async function getPressReleaseBySlug(client, slug) {
  return emptyOr(client, async (c) => {
    const { data } = await c
      .from('press_releases')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle()
    return data || null
  })
}

export async function searchPressReleases(client, q, { limit = 20 } = {}) {
  return emptyOr(
    client,
    async (c) => {
      const term = `%${String(q).replace(/[%_,()]/g, ' ').trim()}%`
      const { data } = await c
        .from('press_releases')
        .select(LIST_FIELDS)
        .eq('status', 'published')
        .or(`title.ilike.${term},excerpt.ilike.${term},content.ilike.${term}`)
        .order('published_at', { ascending: false })
        .limit(limit)
      return data || []
    },
    []
  )
}

// ---------- clients (portfolio) ----------

export async function getClients(client, { featured = false, limit = 24 } = {}) {
  return emptyOr(
    client,
    async (c) => {
      let q = c
        .from('clients')
        .select('*')
        .order('featured', { ascending: false })
        .order('name', { ascending: true })
        .limit(limit)
      if (featured) q = q.eq('featured', true)
      const { data } = await q
      return data || []
    },
    []
  )
}

export async function getClientBySlug(client, slug) {
  return emptyOr(client, async (c) => {
    const { data } = await c.from('clients').select('*').eq('slug', slug).maybeSingle()
    return data || null
  })
}

// ---------- media coverage ----------

export async function getMediaCoverage(client, { featured = false, limit = 24 } = {}) {
  return emptyOr(
    client,
    async (c) => {
      let q = c
        .from('media_coverage')
        .select('*')
        .order('published_at', { ascending: false })
        .limit(limit)
      if (featured) q = q.eq('featured', true)
      const { data } = await q
      return data || []
    },
    []
  )
}

// ---------- settings ----------

export async function getSettings(client) {
  return emptyOr(
    client,
    async (c) => {
      const { data } = await c.from('settings').select('key, value')
      if (!data) return {}
      const out = {}
      for (const row of data) out[row.key] = row.value
      return out
    },
    {}
  )
}

// ---------- media inquiries (contact form) ----------

export async function createMediaInquiry(admin, { name, email, subject, message }) {
  if (!admin) return { data: null, error: new Error('Database not configured') }
  const { data, error } = await admin
    .from('media_inquiries')
    .insert({ name, email, subject, message })
    .select()
    .single()
  return { data, error }
}
