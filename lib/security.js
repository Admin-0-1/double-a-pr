import crypto from 'node:crypto'
import { cache } from 'react'
import { cookies } from 'next/headers'
import { dbGet, dbRun } from '@/lib/db'
import { hashPassword, verifyPassword } from '@/lib/password'

export { hashPassword, verifyPassword }

export const SESSION_COOKIE = 'dapr_session'

// Profile lookups are cached in memory for a few seconds so every page and
// layout does not need a database query. Logout and admin actions clear it.
const PROFILE_TTL_MS = 10000
const profileCache = new Map()

export function clearSessionCache() {
  profileCache.clear()
}

function cacheGet(tokenHash, now) {
  const entry = profileCache.get(tokenHash)
  if (!entry) return null
  if (entry.until <= now) {
    profileCache.delete(tokenHash)
    return null
  }
  return entry.profile
}

function cacheSet(tokenHash, profile, now) {
  if (profileCache.size > 500) {
    for (const [key, entry] of profileCache) {
      if (entry.until <= now) profileCache.delete(key)
    }
  }
  profileCache.set(tokenHash, { profile, until: now + PROFILE_TTL_MS })
}

export function hashToken(token) {
  return crypto.createHash('sha256').update(String(token)).digest('hex')
}

/** Creates a session row and sets the HTTP-only session cookie. */
export async function createSession(userId, { remember = true } = {}) {
  const token = crypto.randomBytes(32).toString('hex')
  const expires = new Date(Date.now() + (remember ? 30 : 1) * 86400000)
  const now = new Date().toISOString()

  await dbRun(
    'INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)',
    [hashToken(token), userId, expires.toISOString(), now]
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

  const tokenHash = hashToken(token)
  const now = Date.now()
  const cached = cacheGet(tokenHash, now)
  if (cached) return cached

  const row = await dbGet(
    `SELECT u.id, u.email, u.full_name, u.role, u.created_at, s.expires_at
     FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ?`,
    [tokenHash]
  )
  if (!row) return null

  if (new Date(row.expires_at).getTime() < now) {
    profileCache.delete(tokenHash)
    await dbRun('DELETE FROM sessions WHERE token_hash = ?', [tokenHash])
    return null
  }

  const profile = { id: row.id, email: row.email, full_name: row.full_name, role: row.role, created_at: row.created_at }
  cacheSet(tokenHash, profile, now)
  return profile
})

/** Deletes the current session and clears the cookie. */
export async function destroySession() {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (token) {
    profileCache.delete(hashToken(token))
    await dbRun('DELETE FROM sessions WHERE token_hash = ?', [hashToken(token)])
  }
  cookieStore.delete(SESSION_COOKIE)
}
