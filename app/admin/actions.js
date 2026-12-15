'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/server'
import { pingIndexNow } from '@/lib/indexnow'

function go(path, params = {}) {
  const qs = new URLSearchParams(params).toString()
  revalidatePath('/', 'layout')
  redirect(qs ? `${path}?${qs}` : path)
}

export async function moderateRelease(formData) {
  await requireAdmin('/admin/articles')
  const id = String(formData.get('id') || '')
  const op = String(formData.get('op') || '')
  const admin = createAdminClient()

  if (op === 'delete') {
    const { data: existing } = await admin
      .from('press_releases')
      .select('slug')
      .eq('id', id)
      .maybeSingle()
    const { error } = await admin.from('press_releases').delete().eq('id', id)
    if (!error && existing?.slug) await pingIndexNow([`/press-releases/${existing.slug}`])
    go('/admin', error ? { error: error.message } : { ok: 'Release deleted.' })
  }

  if (op === 'publish' || op === 'unpublish') {
    const patch =
      op === 'publish'
        ? { status: 'published', published_at: new Date().toISOString() }
        : { status: 'draft' }
    const { data: updated, error } = await admin
      .from('press_releases')
      .update(patch)
      .eq('id', id)
      .select('slug')
      .single()
    if (!error && updated?.slug) {
      await pingIndexNow([`/press-releases/${updated.slug}`])
    }
    go('/admin', error ? { error: error.message } : { ok: `Release ${op}ed.` })
  }

  go('/admin')
}
