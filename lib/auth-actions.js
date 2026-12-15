'use server'

import { redirect } from 'next/navigation'
import { createAdminClient } from '@/lib/supabase/server'

export async function signInAction(prevState, formData) {
  const email = String(formData.get('email') || '').trim().toLowerCase()
  const password = String(formData.get('password') || '')
  const next = String(formData.get('next') || '/dashboard')

  if (!email || !password) return { error: 'Enter your email and password.' }

  // Use the page client (cookie-based) so the session is set on the visitor.
  const { createPageClient } = await import('@/lib/supabase/server')
  const supabase = await createPageClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) return { error: error.message || 'Invalid email or password.' }

  redirect(next)
}

export async function signUpAction(prevState, formData) {
  const email = String(formData.get('email') || '').trim().toLowerCase()
  const password = String(formData.get('password') || '')
  const fullName = String(formData.get('full_name') || '').trim()
  const next = String(formData.get('next') || '/dashboard')

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Enter a valid email address.' }
  if (password.length < 6) return { error: 'Password must be at least 6 characters.' }
  if (!fullName) return { error: 'Enter your full name.' }

  const { createPageClient } = await import('@/lib/supabase/server')
  const supabase = await createPageClient()
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  })
  if (error) return { error: error.message || 'Could not create account.' }

  redirect(next)
}

export async function resetPasswordAction(prevState, formData) {
  const email = String(formData.get('email') || '').trim().toLowerCase()
  if (!email) return { error: 'Enter your email address.' }

  const { createPageClient } = await import('@/lib/supabase/server')
  const supabase = await createPageClient()
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/auth/reset-password-callback`,
  })
  if (error) return { error: error.message || 'Could not send reset link.' }
  return { success: 'If an account exists, a reset link has been sent.' }
}

export async function signOutAction() {
  const { createPageClient } = await import('@/lib/supabase/server')
  const supabase = await createPageClient()
  await supabase.auth.signOut({ scope: 'local' })
  redirect('/')
}
