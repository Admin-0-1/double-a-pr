'use server'

import crypto from 'node:crypto'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth'
import { dbGet, dbRun, dbTransaction } from '@/lib/db'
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

  if (op === 'delete') {
    const existing = await dbGet('SELECT slug FROM blogs WHERE id = ?', [id])
    if (!existing) go('/admin', { error: 'Blog not found.' })
    await dbRun('DELETE FROM blogs WHERE id = ?', [id])
    if (existing.slug) await pingIndexNow([`/blogs/${existing.slug}`])
    go('/admin', { ok: 'Blog deleted.' })
  }

  if (op === 'publish' || op === 'unpublish') {
    const existing = await dbGet('SELECT slug, published_at FROM blogs WHERE id = ?', [id])
    if (!existing) go('/admin', { error: 'Blog not found.' })

    if (op === 'publish') {
      const publishedAt = existing.published_at || new Date().toISOString()
      await dbRun(
        "UPDATE blogs SET status = 'published', published_at = ?, updated_at = ? WHERE id = ?",
        [publishedAt, new Date().toISOString(), id]
      )
    } else {
      await dbRun(
        "UPDATE blogs SET status = 'draft', updated_at = ? WHERE id = ?",
        [new Date().toISOString(), id]
      )
    }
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

  const existing = await dbGet('SELECT id FROM users WHERE email = ?', [email])
  if (existing) go('/admin/users', { error: 'A user with that email already exists.' })

  const now = new Date().toISOString()
  await dbRun(
    'INSERT INTO users (id, email, full_name, password_hash, role, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [crypto.randomUUID(), email, fullName, hashPassword(password), role, now, now]
  )

  go('/admin/users', { ok: `User ${email} created.` })
}

/** Admin-only: remove a user (not yourself, and never the last admin). */
export async function deleteUserAction(formData) {
  const { profile } = await requireAdmin('/admin/users')
  const id = String(formData.get('id') || '')

  if (id === profile.id) go('/admin/users', { error: 'You cannot delete your own account.' })

  const target = await dbGet('SELECT id, email, role FROM users WHERE id = ?', [id])
  if (!target) go('/admin/users', { error: 'User not found.' })

  if (target.role === 'admin') {
    const { n } = await dbGet("SELECT COUNT(*) AS n FROM users WHERE role = 'admin'")
    if (n <= 1) go('/admin/users', { error: 'You cannot delete the last admin.' })
  }

  await dbTransaction((db) => {
    db.run('DELETE FROM sessions WHERE user_id = ?', [id])
    db.run('DELETE FROM users WHERE id = ?', [id])
  })
  clearSessionCache()

  go('/admin/users', { ok: `User ${target.email} deleted.` })
}

/** Admin-only: set a new password for a user. */
export async function setUserPasswordAction(formData) {
  const { profile } = await requireAdmin('/admin/users')
  const id = String(formData.get('id') || '')
  const password = String(formData.get('password') || '')

  if (password.length < 8) go('/admin/users', { error: 'Password must be at least 8 characters.' })

  const target = await dbGet('SELECT id, email FROM users WHERE id = ?', [id])
  if (!target) go('/admin/users', { error: 'User not found.' })

  await dbTransaction((db) => {
    db.run('UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?', [
      hashPassword(password),
      new Date().toISOString(),
      id,
    ])
    if (id !== profile.id) {
      db.run('DELETE FROM sessions WHERE user_id = ?', [id])
    }
  })
  clearSessionCache()

  go('/admin/users', { ok: `Password updated for ${target.email}.` })
}
