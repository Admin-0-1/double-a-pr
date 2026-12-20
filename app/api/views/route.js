import { NextResponse } from 'next/server'
import { dbRun } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function POST(request) {
  try {
    const body = await request.json()
    const slug = typeof body?.slug === 'string' ? body.slug : ''
    if (slug) {
      await dbRun(
        "UPDATE blogs SET views = views + 1 WHERE slug = ? AND status = 'published'",
        [slug]
      )
    }
  } catch {
    // best effort only
  }
  return NextResponse.json({ ok: true })
}
