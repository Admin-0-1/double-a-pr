import { NextResponse } from 'next/server'
import { getSessionProfile } from '@/lib/security'

export const dynamic = 'force-dynamic'

export async function GET() {
  const profile = await getSessionProfile()
  return NextResponse.json(
    { profile: profile ? { full_name: profile.full_name, role: profile.role } : null },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}
