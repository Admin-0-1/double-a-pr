import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/auth'
import { getSupabaseAdmin, throwIfSupabaseError } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  const ctx = await requireAdmin('/api/admin/inquiries/unread-count')
  if (!ctx.profile || ctx.profile.role !== 'admin') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = getSupabaseAdmin()
  const { count, error } = await supabase
    .from('media_inquiries')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'new')

  throwIfSupabaseError(error, 'Could not count unread inquiries')

  return NextResponse.json({ count: count || 0 })
}