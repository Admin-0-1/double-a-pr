'use server'

import crypto from 'node:crypto'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { requireUser } from '@/lib/auth'
import { dbGet, dbRun, dbTransaction } from '@/lib/db'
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
    saved = await dbTransaction((db) => {
      const id = crypto.randomUUID()
      const slug = uniqueSlug(db, title)
      db.run(
        `INSERT INTO blogs
          (id, author_id, author_name, title, slug, excerpt, content, cover_image_url, category, status, published_at, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          profile.id,
          profile.full_name || profile.email,
          title,
          slug,
          excerpt,
          content,
          coverUrl,
          category,
          finalStatus,
          finalStatus === 'published' ? now : null,
          now,
          now,
        ]
      )
      return { id, slug }
    })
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

  const existing = await dbGet(
    'SELECT id, author_id, status, slug, published_at FROM blogs WHERE id = ?',
    [id]
  )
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

  await dbRun(
    `UPDATE blogs
     SET title = ?, excerpt = ?, content = ?, cover_image_url = ?, category = ?, status = ?, published_at = ?, updated_at = ?
     WHERE id = ?`,
    [title, excerpt, content, coverUrl, category, finalStatus, publishedAt, now, id]
  )

  revalidatePath('/', 'layout')
  revalidatePath('/blogs', 'layout')
  revalidatePath(`/blogs/${existing.slug}`)
  redirect(`/dashboard/blogs/${id}?ok=Blog updated.`)
}

export async function deleteBlogAction(formData) {
  const { profile } = await requireUser('/dashboard')

  const id = String(formData.get('id') || '')
  const existing = await dbGet('SELECT author_id, slug FROM blogs WHERE id = ?', [id])
  if (!existing) redirect('/dashboard/blogs?error=Blog%20not%20found.')
  if (existing.author_id !== profile.id && profile.role !== 'admin') {
    redirect('/dashboard/blogs?error=You%20can%20only%20delete%20your%20own%20blogs.')
  }

  await dbRun('DELETE FROM blogs WHERE id = ?', [id])

  revalidatePath('/', 'layout')
  revalidatePath('/blogs', 'layout')
  redirect('/dashboard/blogs?ok=Blog deleted.')
}
