import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { getSessionProfile } from '@/lib/security'

/** Returns { user, profile, pathname } or redirects to /login. */
export async function requireUser(nextPath = '/dashboard') {
  const profile = await getSessionProfile()
  if (!profile) redirect(`/login?next=${encodeURIComponent(nextPath)}`)

  const headersList = await headers()
  const referer = headersList.get('referer')
  let pathname = '/dashboard'
  if (referer) {
    try {
      pathname = new URL(referer).pathname
    } catch {
      // ignore
    }
  }

  return { user: { id: profile.id, email: profile.email }, profile, pathname }
}

/** Admin only — everyone else is sent to their own area. */
export async function requireAdmin(nextPath = '/admin') {
  const ctx = await requireUser(nextPath)
  if (ctx.profile.role !== 'admin') redirect('/dashboard')
  return ctx
}
