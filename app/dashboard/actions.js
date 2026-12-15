'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { requireUser } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/server'
import { slugify } from '@/lib/press_releases'

export async function createReleaseAction(prevState, formData) {
  const { profile } = await requireUser('/dashboard')
  const admin = createAdminClient()

  const title = String(formData.get('title') || '').trim()
  const category = String(formData.get('category') || 'press-release')
  const status = String(formData.get('status') || 'draft')
  const excerpt = String(formData.get('excerpt') || '').trim()
  const content = String(formData.get('content') || '').trim()
  const cover_url = String(formData.get('cover_url') || '').trim() || null
  const intent = String(formData.get('intent') || 'draft')

  if (!title) return { error: 'Enter a headline.' }
  if (!content) return { error: 'Enter the release body.' }

  // Only admins may publish directly; authors submit as draft or pending.
  let finalStatus = status
  if (profile.role !== 'admin' && intent === 'published') {
    finalStatus = 'pending'
  } else if (intent === 'published' && profile.role === 'admin') {
    finalStatus = 'published'
  }

  const slug = slugify(title)
  const { data, error } = await admin
    .from('press_releases')
    .insert({
      author_id: profile.id,
      author_name: profile.full_name || profile.email,
      title,
      slug,
      excerpt,
      content,
      cover_image_url: cover_url,
      category,
      status: finalStatus,
      ...(finalStatus === 'published' ? { published_at: new Date().toISOString() } : {}),
    })
    .select('id, slug')
    .single()

  if (error) return { error: `Could not save release: ${error.message}` }

  revalidatePath('/', 'layout')
  revalidatePath('/press-releases', 'layout')
  redirect(`/dashboard/press-releases/${data.id}?ok=Release ${finalStatus === 'published' ? 'published' : 'saved'}.`)
}

export async function updateReleaseAction(prevState, formData) {
  await requireUser('/dashboard')
  const admin = createAdminClient()

  const id = String(formData.get('id') || '')
  const title = String(formData.get('title') || '').trim()
  const category = String(formData.get('category') || 'press-release')
  const status = String(formData.get('status') || 'draft')
  const excerpt = String(formData.get('excerpt') || '').trim()
  const content = String(formData.get('content') || '').trim()
  const cover_url = String(formData.get('cover_url') || '').trim() || null
  const intent = String(formData.get('intent') || 'draft')

  if (!title) return { error: 'Enter a headline.' }
  if (!content) return { error: 'Enter the release body.' }

  const { data: existing } = await admin
    .from('press_releases')
    .select('author_id, status, slug')
    .eq('id', id)
    .maybeSingle()
  if (!existing) return { error: 'Release not found.' }

  const { data, error } = await admin
    .from('press_releases')
    .update({
      title,
      slug: slugify(title),
      excerpt,
      content,
      cover_image_url: cover_url,
      category,
      status: intent === 'published' ? 'published' : status,
      ...(intent === 'published' && existing.status !== 'published' ? { published_at: new Date().toISOString() } : {}),
    })
    .eq('id', id)
    .select('id, slug')
    .single()

  if (error) return { error: `Could not update release: ${error.message}` }

  revalidatePath('/', 'layout')
  revalidatePath('/press-releases', 'layout')
  revalidatePath(`/press-releases/${data.slug}`)
  redirect(`/dashboard/press-releases/${data.id}?ok=Release updated.`)
}

export async function deleteReleaseAction(formData) {
  await requireUser('/dashboard')
  const admin = createAdminClient()

  const id = String(formData.get('id') || '')
  const { error } = await admin.from('press_releases').delete().eq('id', id)
  if (error) redirect(`/dashboard/press-releases?error=${encodeURIComponent(error.message)}`)

  revalidatePath('/', 'layout')
  revalidatePath('/press-releases', 'layout')
  redirect('/dashboard/press-releases?ok=Release deleted.')
}
