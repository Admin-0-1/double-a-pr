'use server'

import crypto from 'node:crypto'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth'
import { getSupabaseAdmin, throwIfSupabaseError } from '@/lib/db'

function go(path, params = {}) {
  const qs = new URLSearchParams(params).toString()
  revalidatePath('/', 'layout')
  redirect(qs ? `${path}?${qs}` : path)
}

function readTestimonialForm(formData) {
  const quote = String(formData.get('quote') || '').trim()
  const authorName = String(formData.get('author_name') || '').trim()
  const authorTitle = String(formData.get('author_title') || '').trim()
  const company = String(formData.get('company') || '').trim()
  const avatarUrl = String(formData.get('avatar_url') || '').trim()
  const published = formData.get('published') === 'on'
  const orderRaw = String(formData.get('sort_order') || '').trim()
  const sortOrder = orderRaw === '' ? 0 : Number(orderRaw)

  if (!quote) return { error: 'Enter the testimonial quote.' }
  if (quote.length > 2000) return { error: 'Quote must be 2,000 characters or fewer.' }
  if (!authorName) return { error: 'Enter the author name.' }
  if (authorName.length > 120) return { error: 'Author name must be 120 characters or fewer.' }
  if (authorTitle.length > 160) return { error: 'Author title must be 160 characters or fewer.' }
  if (company.length > 160) return { error: 'Company must be 160 characters or fewer.' }
  if (avatarUrl && !/^(https?:\/\/|\/)/i.test(avatarUrl)) {
    return { error: 'Avatar URL must start with http://, https:// or /.' }
  }
  if (avatarUrl.length > 500) return { error: 'Avatar URL must be 500 characters or fewer.' }
  if (!Number.isInteger(sortOrder) || sortOrder < -100000 || sortOrder > 100000) {
    return { error: 'Display order must be a whole number between -100000 and 100000.' }
  }

  return {
    values: {
      quote,
      author_name: authorName,
      author_title: authorTitle,
      company,
      avatar_url: avatarUrl || null,
      published,
      sort_order: sortOrder,
    },
  }
}

export async function createTestimonialAction(formData) {
  await requireAdmin('/admin/testimonials')

  const parsed = readTestimonialForm(formData)
  if (parsed.error) go('/admin/testimonials', { error: parsed.error })

  const now = new Date().toISOString()
  const { error } = await getSupabaseAdmin().from('testimonials').insert({
    id: crypto.randomUUID(),
    ...parsed.values,
    created_at: now,
    updated_at: now,
  })
  throwIfSupabaseError(error, 'Could not add the testimonial')

  go('/admin/testimonials', { ok: 'Testimonial added.' })
}

export async function updateTestimonialAction(formData) {
  await requireAdmin('/admin/testimonials')

  const id = String(formData.get('id') || '')
  const parsed = readTestimonialForm(formData)
  if (parsed.error) go(`/admin/testimonials/${id}`, { error: parsed.error })

  const supabase = getSupabaseAdmin()
  const { data: existing, error: existingError } = await supabase
    .from('testimonials')
    .select('id')
    .eq('id', id)
    .maybeSingle()
  throwIfSupabaseError(existingError, 'Could not load the testimonial')
  if (!existing) go('/admin/testimonials', { error: 'Testimonial not found.' })

  const { error } = await supabase
    .from('testimonials')
    .update({ ...parsed.values, updated_at: new Date().toISOString() })
    .eq('id', id)
  throwIfSupabaseError(error, 'Could not update the testimonial')

  go(`/admin/testimonials/${id}`, { ok: 'Testimonial updated.' })
}

export async function toggleTestimonialPublishedAction(formData) {
  await requireAdmin('/admin/testimonials')

  const id = String(formData.get('id') || '')
  const supabase = getSupabaseAdmin()
  const { data: existing, error: existingError } = await supabase
    .from('testimonials')
    .select('id, published')
    .eq('id', id)
    .maybeSingle()
  throwIfSupabaseError(existingError, 'Could not load the testimonial')
  if (!existing) go('/admin/testimonials', { error: 'Testimonial not found.' })

  const nextPublished = !existing.published
  const { error } = await supabase
    .from('testimonials')
    .update({ published: nextPublished, updated_at: new Date().toISOString() })
    .eq('id', id)
  throwIfSupabaseError(error, 'Could not update the testimonial')

  go('/admin/testimonials', {
    ok: nextPublished ? 'Testimonial published.' : 'Testimonial hidden from the site.',
  })
}

export async function deleteTestimonialAction(formData) {
  await requireAdmin('/admin/testimonials')

  const id = String(formData.get('id') || '')
  const supabase = getSupabaseAdmin()
  const { data: existing, error: existingError } = await supabase
    .from('testimonials')
    .select('id')
    .eq('id', id)
    .maybeSingle()
  throwIfSupabaseError(existingError, 'Could not load the testimonial')
  if (!existing) go('/admin/testimonials', { error: 'Testimonial not found.' })

  const { error } = await supabase.from('testimonials').delete().eq('id', id)
  throwIfSupabaseError(error, 'Could not delete the testimonial')

  go('/admin/testimonials', { ok: 'Testimonial deleted.' })
}
