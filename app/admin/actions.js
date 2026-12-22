'use server'

import crypto from 'node:crypto'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth'
import { getSupabaseAdmin, throwIfSupabaseError } from '@/lib/db'
import { hashPassword } from '@/lib/password'
import { clearSessionCache } from '@/lib/security'
import { pingIndexNow } from '@/lib/indexnow'

function go(path, params = {}) {
  const qs = new URLSearchParams(params).toString()
  revalidatePath('/', 'layout')
  redirect(qs ? `${path}?${qs}` : path)
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function moderateBlog(formData) {
  await requireAdmin('/admin')
  const id = String(formData.get('id') || '')
  const op = String(formData.get('op') || '')
  const supabase = getSupabaseAdmin()

  if (op === 'delete') {
    const { data: existing, error } = await supabase
      .from('blogs')
      .select('slug')
      .eq('id', id)
      .maybeSingle()
    throwIfSupabaseError(error, 'Could not load the blog')
    if (!existing) go('/admin', { error: 'Blog not found.' })
    const { error: deleteError } = await supabase.from('blogs').delete().eq('id', id)
    throwIfSupabaseError(deleteError, 'Could not delete the blog')
    if (existing.slug) await pingIndexNow([`/blogs/${existing.slug}`])
    go('/admin', { ok: 'Blog deleted.' })
  }

  if (op === 'publish' || op === 'unpublish') {
    const { data: existing, error } = await supabase
      .from('blogs')
      .select('slug, published_at')
      .eq('id', id)
      .maybeSingle()
    throwIfSupabaseError(error, 'Could not load the blog')
    if (!existing) go('/admin', { error: 'Blog not found.' })

    const now = new Date().toISOString()
    let updateError
    if (op === 'publish') {
      const publishedAt = existing.published_at || now
      const { error: err } = await supabase
        .from('blogs')
        .update({ status: 'published', published_at: publishedAt, updated_at: now })
        .eq('id', id)
      updateError = err
    } else {
      const { error: err } = await supabase
        .from('blogs')
        .update({ status: 'draft', updated_at: now })
        .eq('id', id)
      updateError = err
    }
    throwIfSupabaseError(updateError, 'Could not update the blog')

    if (existing.slug) await pingIndexNow([`/blogs/${existing.slug}`])
    go('/admin', { ok: `Blog ${op}ed.` })
  }

  go('/admin')
}

/** Admin-only: create a user account (there is no public sign-up). */
export async function createUserAction(formData) {
  await requireAdmin('/admin/users')

  const fullName = String(formData.get('full_name') || '').trim()
  const email = String(formData.get('email') || '').trim().toLowerCase()
  const password = String(formData.get('password') || '')
  const role = String(formData.get('role') || 'author')

  if (!fullName) go('/admin/users', { error: 'Enter the full name.' })
  if (!EMAIL_RE.test(email)) go('/admin/users', { error: 'Enter a valid email address.' })
  if (password.length < 8) go('/admin/users', { error: 'Password must be at least 8 characters.' })
  if (!['admin', 'author'].includes(role)) go('/admin/users', { error: 'Choose a valid role.' })

  const supabase = getSupabaseAdmin()
  const { data: existing, error: existingError } = await supabase
    .from('users')
    .select('id')
    .eq('email', email)
    .maybeSingle()
  throwIfSupabaseError(existingError, 'Could not check the email address')
  if (existing) go('/admin/users', { error: 'A user with that email already exists.' })

  const now = new Date().toISOString()
  const { error } = await supabase.from('users').insert({
    id: crypto.randomUUID(),
    email,
    full_name: fullName,
    password_hash: hashPassword(password),
    role,
    created_at: now,
    updated_at: now,
  })
  throwIfSupabaseError(error, 'Could not create the user')

  go('/admin/users', { ok: `User ${email} created.` })
}

/** Admin-only: remove a user (not yourself, and never the last admin). */
export async function deleteUserAction(formData) {
  const { profile } = await requireAdmin('/admin/users')
  const id = String(formData.get('id') || '')
  const supabase = getSupabaseAdmin()

  if (id === profile.id) go('/admin/users', { error: 'You cannot delete your own account.' })

  const { data: target, error: targetError } = await supabase
    .from('users')
    .select('id, email, role')
    .eq('id', id)
    .maybeSingle()
  throwIfSupabaseError(targetError, 'Could not load the user')
  if (!target) go('/admin/users', { error: 'User not found.' })

  if (target.role === 'admin') {
    const { count, error: countError } = await supabase
      .from('users')
      .select('*', { count: 'exact', head: true })
      .eq('role', 'admin')
    throwIfSupabaseError(countError, 'Could not count admins')
    if ((count || 0) <= 1) go('/admin/users', { error: 'You cannot delete the last admin.' })
  }

  const { error: sessionError } = await supabase.from('sessions').delete().eq('user_id', id)
  throwIfSupabaseError(sessionError, 'Could not clear user sessions')
  const { error: deleteError } = await supabase.from('users').delete().eq('id', id)
  throwIfSupabaseError(deleteError, 'Could not delete the user')
  clearSessionCache()

  go('/admin/users', { ok: `User ${target.email} deleted.` })
}

/** Admin-only: set a new password for a user. */
export async function setUserPasswordAction(formData) {
  const { profile } = await requireAdmin('/admin/users')
  const id = String(formData.get('id') || '')
  const password = String(formData.get('password') || '')
  const supabase = getSupabaseAdmin()

  if (password.length < 8) go('/admin/users', { error: 'Password must be at least 8 characters.' })

  const { data: target, error: targetError } = await supabase
    .from('users')
    .select('id, email')
    .eq('id', id)
    .maybeSingle()
  throwIfSupabaseError(targetError, 'Could not load the user')
  if (!target) go('/admin/users', { error: 'User not found.' })

  const { error: updateError } = await supabase
    .from('users')
    .update({ password_hash: hashPassword(password), updated_at: new Date().toISOString() })
    .eq('id', id)
  throwIfSupabaseError(updateError, 'Could not update the password')

  if (id !== profile.id) {
    const { error: sessionError } = await supabase.from('sessions').delete().eq('user_id', id)
    throwIfSupabaseError(sessionError, 'Could not clear user sessions')
  }
  clearSessionCache()

  go('/admin/users', { ok: `Password updated for ${target.email}.` })
}
