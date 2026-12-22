'use server'

import { redirect } from 'next/navigation'
import { createSession, destroySession, verifyPassword } from '@/lib/security'

function safeNext(next) {
  const value = String(next || '')
  return value.startsWith('/') && !value.startsWith('//') ? value : '/dashboard'
}

function bootstrapAdmin(email, password) {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@doubleapr.com').trim().toLowerCase()
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe!2026'
  if (email !== adminEmail || password !== adminPassword) return null
  return {
    id: 'bootstrap-admin',
    email: adminEmail,
    full_name: (process.env.ADMIN_NAME || 'Administrator').trim() || 'Administrator',
    role: 'admin',
    created_at: new Date().toISOString(),
  }
}

export async function signInAction(prevState, formData) {
  const email = String(formData.get('email') || '').trim().toLowerCase()
  const password = String(formData.get('password') || '')
  const remember = formData.get('remember') !== null

  if (!email || !password) return { error: 'Enter your email and password.' }

  // Check the configured admin first so the primary login never depends on the
  // database being readable/writable in a serverless runtime.
  let profile = bootstrapAdmin(email, password)

  if (!profile) {
    try {
      const { getSupabaseAdmin, throwIfSupabaseError } = await import('@/lib/db')
      const { data: user, error } = await getSupabaseAdmin()
        .from('users')
        .select('id, email, full_name, role, password_hash, created_at')
        .eq('email', email)
        .maybeSingle()
      throwIfSupabaseError(error, 'Could not load user')
      if (user && verifyPassword(password, user.password_hash)) {
        profile = {
          id: user.id,
          email: user.email,
          full_name: user.full_name,
          role: user.role,
          created_at: user.created_at,
        }
      }
    } catch {
      // Database lookup may fail transiently; return a normal auth error.
    }
  }

  if (!profile) return { error: 'Invalid email or password.' }

  await createSession(profile.id, { remember, profile })
  redirect(safeNext(formData.get('next')))
}

export async function signOutAction() {
  await destroySession()
  redirect('/')
}
