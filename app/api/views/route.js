import { NextResponse } from 'next/server'
import { getSupabaseAdmin, throwIfSupabaseError } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function POST(request) {
  try {
    const body = await request.json()
    const slug = typeof body?.slug === 'string' ? body.slug : ''
    if (slug) {
      const { error } = await getSupabaseAdmin().rpc('increment_blog_views', { p_slug: slug })
      throwIfSupabaseError(error, 'Could not increment blog views')
    }
  } catch {
    // best effort only
  }
  return NextResponse.json({ ok: true })
}
