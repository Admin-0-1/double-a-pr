'use server'

import { redirect } from 'next/navigation'
import { dbGet } from '@/lib/db'
import { createSession, destroySession, verifyPassword } from '@/lib/security'

function safeNext(next) {
  const value = String(next || '')
  return value.startsWith('/') && !value.startsWith('//') ? value : '/dashboard'
}

export async function signInAction(prevState, formData) {
  const email = String(formData.get('email') || '').trim().toLowerCase()
  const password = String(formData.get('password') || '')
  const remember = formData.get('remember') !== null

  if (!email || !password) return { error: 'Enter your email and password.' }

  const user = await dbGet('SELECT id, password_hash FROM users WHERE email = ?', [email])
  if (!user || !verifyPassword(password, user.password_hash)) {
    return { error: 'Invalid email or password.' }
  }

  await createSession(user.id, { remember })
  redirect(safeNext(formData.get('next')))
}

export async function signOutAction() {
  await destroySession()
  redirect('/')
}
