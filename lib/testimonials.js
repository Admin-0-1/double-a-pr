/** Testimonial queries and avatar storage helpers. */

import crypto from 'node:crypto'
import { getSupabaseAdmin, throwIfSupabaseError } from '@/lib/db'

const TESTIMONIAL_FIELDS =
  'id, quote, author_name, author_title, company, avatar_url, published, sort_order, created_at, updated_at'

const AVATAR_BUCKET = 'testimonial-avatars'
export const MAX_AVATAR_BYTES = 5 * 1024 * 1024
const AVATAR_EXTENSIONS = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
}

function mapTestimonial(row) {
  if (!row) return null
  return { ...row, published: Boolean(row.published) }
}

export function validateTestimonialAvatarFile(file) {
  if (!file || typeof file === 'string' || typeof file.arrayBuffer !== 'function') return null
  if (file.size === 0) return null
  if (!AVATAR_EXTENSIONS[file.type]) return 'Upload a JPG, PNG, WebP or GIF image.'
  if (file.size > MAX_AVATAR_BYTES) return 'Avatar image must be 5 MB or smaller.'
  return null
}

export async function uploadTestimonialAvatar(file) {
  const problem = validateTestimonialAvatarFile(file)
  if (problem) throw new Error(problem)
  if (!file || file.size === 0) return null

  const extension = AVATAR_EXTENSIONS[file.type]
  const path = `${crypto.randomUUID()}.${extension}`
  const bytes = Buffer.from(await file.arrayBuffer())
  const supabase = getSupabaseAdmin()
  const { error } = await supabase.storage.from(AVATAR_BUCKET).upload(path, bytes, {
    contentType: file.type,
    upsert: false,
  })
  if (error) throw new Error(`Could not upload the image: ${error.message}`)

  const { data } = supabase.storage.from(AVATAR_BUCKET).getPublicUrl(path)
  return { url: data.publicUrl, path }
}

export async function deleteTestimonialAvatarByUrl(url) {
  if (!url) return
  const marker = `/storage/v1/object/public/${AVATAR_BUCKET}/`
  const value = String(url)
  const markerIndex = value.indexOf(marker)
  if (markerIndex === -1) return

  const path = decodeURIComponent(value.slice(markerIndex + marker.length).split('?')[0])
  if (!path) return

  try {
    await getSupabaseAdmin().storage.from(AVATAR_BUCKET).remove([path])
  } catch {
    // Avatar cleanup should never block saving or deleting a testimonial.
  }
}

export async function getPublishedTestimonials({ limit = 6 } = {}) {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('testimonials')
    .select(TESTIMONIAL_FIELDS)
    .eq('published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })
    .limit(limit)
  throwIfSupabaseError(error, 'Could not load testimonials')
  return (data || []).map(mapTestimonial)
}

export async function listTestimonials() {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('testimonials')
    .select(TESTIMONIAL_FIELDS)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false })
  throwIfSupabaseError(error, 'Could not load testimonials')
  return (data || []).map(mapTestimonial)
}

export async function getTestimonialById(id) {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('testimonials')
    .select(TESTIMONIAL_FIELDS)
    .eq('id', id)
    .maybeSingle()
  throwIfSupabaseError(error, 'Could not load testimonial')
  return mapTestimonial(data)
}
