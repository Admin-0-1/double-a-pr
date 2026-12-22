'use server'

import crypto from 'node:crypto'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { requireUser } from '@/lib/auth'
import { getSupabaseAdmin, throwIfSupabaseError } from '@/lib/db'
import { uniqueSlug } from '@/lib/blogs'

const VALID_STATUSES = ['draft', 'pending', 'published', 'rejected']

export async function createBlogAction(prevState, formData) {
  const { profile } = await requireUser('/dashboard')

  const title = String(formData.get('title') || '').trim()
  const category = String(formData.get('category') || 'blog')
  const excerpt = String(formData.get('excerpt') || '').trim()
  const content = String(formData.get('content') || '').trim()
  const coverUrl = String(formData.get('cover_url') || '').trim() || null
  const intent = String(formData.get('intent') || 'draft')
  const statusInput = String(formData.get('status') || 'draft')

  if (!title) return { error: 'Enter a headline.' }
  if (!content) return { error: 'Enter the blog body.' }

  let finalStatus = VALID_STATUSES.includes(statusInput) ? statusInput : 'draft'
  if (profile.role === 'admin') {
    if (intent === 'published') finalStatus = 'published'
    else if (intent === 'pending') finalStatus = 'pending'
  } else {
    // Authors may only save drafts or submit for review.
    finalStatus = intent === 'pending' ? 'pending' : 'draft'
  }

  const now = new Date().toISOString()
  let saved
  try {
    const supabase = getSupabaseAdmin()
    const id = crypto.randomUUID()
    const slug = await uniqueSlug(title)
    const { error } = await supabase.from('blogs').insert({
      id,
      author_id: profile.id,
      author_name: profile.full_name || profile.email,
      title,
      slug,
      excerpt,
      content,
      cover_image_url: coverUrl,
      category,
      status: finalStatus,
      published_at: finalStatus === 'published' ? now : null,
      created_at: now,
      updated_at: now,
    })
    throwIfSupabaseError(error, 'Could not save the blog')
    saved = { id, slug }
  } catch (err) {
    return { error: err?.message || 'Could not save the blog. Please try again.' }
  }

  revalidatePath('/', 'layout')
  revalidatePath('/blogs', 'layout')
  redirect(
    `/dashboard/blogs/${saved.id}?ok=Blog ${finalStatus === 'published' ? 'published' : 'saved'}.`
  )
}

export async function updateBlogAction(prevState, formData) {
  const { profile } = await requireUser('/dashboard')

  const id = String(formData.get('id') || '')
  const title = String(formData.get('title') || '').trim()
  const category = String(formData.get('category') || 'blog')
  const excerpt = String(formData.get('excerpt') || '').trim()
  const content = String(formData.get('content') || '').trim()
  const coverUrl = String(formData.get('cover_url') || '').trim() || null
  const intent = String(formData.get('intent') || 'draft')
  const statusInput = String(formData.get('status') || '')

  if (!title) return { error: 'Enter a headline.' }
  if (!content) return { error: 'Enter the blog body.' }

  const supabase = getSupabaseAdmin()
  const { data: existing, error: existingError } = await supabase
    .from('blogs')
    .select('id, author_id, status, slug, published_at')
    .eq('id', id)
    .maybeSingle()
  throwIfSupabaseError(existingError, 'Could not load the blog')
  if (!existing) return { error: 'Blog not found.' }
  if (existing.author_id !== profile.id && profile.role !== 'admin') {
    return { error: 'You can only edit your own blogs.' }
  }

  let finalStatus = existing.status
  if (profile.role === 'admin') {
    const requested = VALID_STATUSES.includes(statusInput) ? statusInput : existing.status
    if (intent === 'published') finalStatus = 'published'
    else if (intent === 'pending') finalStatus = 'pending'
    else finalStatus = requested
  } else if (intent === 'pending') {
    finalStatus = 'pending'
  } else if (intent === 'draft' && existing.status !== 'published') {
    finalStatus = 'draft'
  }

  const now = new Date().toISOString()
  const publishedAt =
    finalStatus === 'published' ? existing.published_at || now : existing.published_at

  const { error } = await supabase
    .from('blogs')
    .update({
      title,
      excerpt,
      content,
      cover_image_url: coverUrl,
      category,
      status: finalStatus,
      published_at: publishedAt,
      updated_at: now,
    })
    .eq('id', id)
  throwIfSupabaseError(error, 'Could not update the blog')

  revalidatePath('/', 'layout')
  revalidatePath('/blogs', 'layout')
  revalidatePath(`/blogs/${existing.slug}`)
  redirect(`/dashboard/blogs/${id}?ok=Blog updated.`)
}

export async function deleteBlogAction(formData) {
  const { profile } = await requireUser('/dashboard')

  const id = String(formData.get('id') || '')
  const supabase = getSupabaseAdmin()
  const { data: existing, error: existingError } = await supabase
    .from('blogs')
    .select('author_id, slug')
    .eq('id', id)
    .maybeSingle()
  throwIfSupabaseError(existingError, 'Could not load the blog')
  if (!existing) redirect('/dashboard/blogs?error=Blog%20not%20found.')
  if (existing.author_id !== profile.id && profile.role !== 'admin') {
    redirect('/dashboard/blogs?error=You%20can%20only%20delete%20your%20own%20blogs.')
  }

  const { error } = await supabase.from('blogs').delete().eq('id', id)
  throwIfSupabaseError(error, 'Could not delete the blog')

  revalidatePath('/', 'layout')
  revalidatePath('/blogs', 'layout')
  redirect('/dashboard/blogs?ok=Blog deleted.')
}
