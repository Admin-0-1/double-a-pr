/** Blog, client, media coverage, settings and inquiry queries. */

import crypto from 'node:crypto'
import { dbAll, dbGet, dbRun } from '@/lib/db'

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

/** Unique slug check inside a transaction API. Synchronous. */
export function uniqueSlug(db, base, excludeId = null) {
  const stem = slugify(base)
  let candidate = stem
  for (let i = 2; i < 50; i++) {
    const row = excludeId
      ? db.get('SELECT id FROM blogs WHERE slug = ? AND id <> ?', [candidate, excludeId])
      : db.get('SELECT id FROM blogs WHERE slug = ?', [candidate])
    if (!row) return candidate
    candidate = `${stem}-${i}`
  }
  return `${stem}-${Date.now()}`
}

// ---------- blogs ----------

export async function getFeatured() {
  const row = await dbGet(
    `SELECT ${BLOG_FIELDS} FROM blogs WHERE status = 'published' ORDER BY is_featured DESC, published_at DESC LIMIT 1`
  )
  return mapBlog(row)
}

export async function getBreaking() {
  const row = await dbGet(
    `SELECT ${BLOG_FIELDS} FROM blogs WHERE status = 'published' AND is_breaking = 1 ORDER BY published_at DESC LIMIT 1`
  )
  return mapBlog(row)
}

export async function getLatest({ limit = 6, exclude = [], category = null } = {}) {
  const params = []
  let sql = `SELECT ${BLOG_FIELDS} FROM blogs WHERE status = 'published'`
  if (category) {
    sql += ' AND category = ?'
    params.push(category)
  }
  sql += ' ORDER BY published_at DESC LIMIT ?'
  params.push(limit + exclude.length)
  const rows = await dbAll(sql, params)
  const excluded = new Set(exclude)
  return rows
    .map(mapBlog)
    .filter((a) => !excluded.has(a.id))
    .slice(0, limit)
}

export async function getByCategory(category, { limit = 12 } = {}) {
  const rows = await dbAll(
    `SELECT ${BLOG_FIELDS} FROM blogs WHERE status = 'published' AND category = ? ORDER BY published_at DESC LIMIT ?`,
    [category, limit]
  )
  return rows.map(mapBlog)
}

export async function getMostRead({ limit = 5 } = {}) {
  const rows = await dbAll(
    `SELECT ${BLOG_FIELDS} FROM blogs WHERE status = 'published' ORDER BY views DESC, published_at DESC LIMIT ?`,
    [limit]
  )
  return rows.map(mapBlog)
}

export async function getBlogBySlug(slug) {
  const row = await dbGet(
    `SELECT ${BLOG_FIELDS} FROM blogs WHERE slug = ? AND status = 'published'`,
    [slug]
  )
  return mapBlog(row)
}

export async function getBlogById(id) {
  const row = await dbGet(`SELECT ${BLOG_FIELDS} FROM blogs WHERE id = ?`, [id])
  return mapBlog(row)
}

/** Blogs for the dashboard: admins see all, authors see their own. */
export async function listBlogs({ profile, limit = 100 } = {}) {
  const rows =
    profile && profile.role !== 'admin'
      ? await dbAll(
          `SELECT ${BLOG_FIELDS} FROM blogs WHERE author_id = ? ORDER BY updated_at DESC LIMIT ?`,
          [profile.id, limit]
        )
      : await dbAll(
          `SELECT ${BLOG_FIELDS} FROM blogs ORDER BY updated_at DESC LIMIT ?`,
          [limit]
        )
  return rows.map(mapBlog)
}

export async function searchBlogs(q, { limit = 20 } = {}) {
  const term = `%${String(q || '').trim()}%`
  if (term === '%%') return []
  const rows = await dbAll(
    `SELECT ${BLOG_FIELDS} FROM blogs
     WHERE status = 'published' AND (title LIKE ? OR excerpt LIKE ? OR content LIKE ?)
     ORDER BY published_at DESC LIMIT ?`,
    [term, term, term, limit]
  )
  return rows.map(mapBlog)
}

// ---------- clients (portfolio) ----------

export async function getClients({ featured = false, limit = 24 } = {}) {
  const params = []
  let sql = 'SELECT * FROM clients'
  if (featured) sql += ' WHERE featured = 1'
  sql += ' ORDER BY featured DESC, name ASC LIMIT ?'
  params.push(limit)
  const rows = await dbAll(sql, params)
  return rows.map(mapClient)
}

export async function getClientBySlug(slug) {
  return mapClient(await dbGet('SELECT * FROM clients WHERE slug = ?', [slug]))
}

// ---------- media coverage ----------

export async function getMediaCoverage({ featured = false, limit = 24 } = {}) {
  const params = []
  let sql = 'SELECT * FROM media_coverage'
  if (featured) sql += ' WHERE featured = 1'
  sql += ' ORDER BY published_at DESC LIMIT ?'
  params.push(limit)
  const rows = await dbAll(sql, params)
  return rows.map(mapCoverage)
}

// ---------- settings ----------

export async function getSettings() {
  const rows = await dbAll('SELECT key, value FROM settings')
  const out = {}
  for (const row of rows) {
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
  await dbRun(
    'INSERT INTO media_inquiries (id, name, email, subject, message, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [crypto.randomUUID(), name, email, subject, message, 'new', new Date().toISOString()]
  )
  return { data: { name, email, subject, message }, error: null }
}
