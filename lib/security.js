import crypto from 'node:crypto'
import { cache } from 'react'
import { cookies } from 'next/headers'

export const SESSION_COOKIE = 'dapr_session'

// Kept for code that clears the old in-memory session cache.
export function clearSessionCache() {}

// Stateless signed sessions work on serverless platforms where the local
// filesystem or blob store may not be writable during a request.
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  process.env.ADMIN_PASSWORD ||
  'double-a-pr-session-secret-change-me'
const SESSION_TTL_SECONDS = 30 * 86400

function b64url(value) {
  return Buffer.from(value).toString('base64url')
}

function sign(payload) {
  return crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url')
}

function encodeSession(profile, expiresAt) {
  const payload = b64url(
    JSON.stringify({
      id: profile.id,
      email: profile.email,
      full_name: profile.full_name || 'Administrator',
      role: profile.role || 'admin',
      created_at: profile.created_at || new Date().toISOString(),
      exp: Math.floor(expiresAt.getTime() / 1000),
    })
  )
  return `${payload}.${sign(payload)}`
}

function decodeSession(token) {
  try {
    const [payload, signature] = String(token).split('.')
    if (!payload || !signature) return null
    const expected = sign(payload)
    const a = Buffer.from(signature)
    const b = Buffer.from(expected)
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
    if (!data?.email || !data?.exp || data.exp * 1000 < Date.now()) return null
    return {
      id: data.id,
      email: data.email,
      full_name: data.full_name,
      role: data.role,
      created_at: data.created_at,
    }
  } catch {
    return null
  }
}

/** Creates a signed, HTTP-only session cookie. No database write is required. */
export async function createSession(userId, { remember = true, profile = null } = {}) {
  const expires = new Date(Date.now() + (remember ? SESSION_TTL_SECONDS : 86400) * 1000)
  const token = encodeSession(
    profile && profile.email
      ? { ...profile, id: profile.id || userId }
      : { id: userId, email: userId, full_name: 'Administrator', role: 'admin' },
    expires
  )

  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires,
  })
}

/** Returns the signed-in user's profile, or null. */
export const getSessionProfile = cache(async () => {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (!token) return null
  return decodeSession(token)
})

/** Deletes the current session cookie. */
export async function destroySession() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
}

export { hashPassword, verifyPassword } from '@/lib/password'
