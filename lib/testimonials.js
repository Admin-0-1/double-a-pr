/** Testimonial queries. */

import { getSupabaseAdmin, throwIfSupabaseError } from '@/lib/db'

const TESTIMONIAL_FIELDS =
  'id, quote, author_name, author_title, company, avatar_url, published, sort_order, created_at, updated_at'

function mapTestimonial(row) {
  if (!row) return null
  return { ...row, published: Boolean(row.published) }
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
