'use server'

import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { requireAdmin } from '@/lib/auth'
import { getSupabaseAdmin, throwIfSupabaseError } from '@/lib/db'

const SETTINGS_KEY = 'site_config'

function go(path, params = {}) {
  const qs = new URLSearchParams(params).toString()
  revalidatePath('/', 'layout')
  revalidatePath('/admin/settings', 'layout')
  redirect(qs ? `${path}?${qs}` : path)
}

function getDefaultConfig() {
  return {
    email: 'doubleapublicrelations@gmail.com',
    phone: '0726134512',
    phoneHref: 'tel:+254726134512',
    location: 'Nairobi, Kenya',
    linkedin: 'https://www.linkedin.com/company/double-a-public-relations',
    twitter: '',
    facebook: '',
    instagram: '',
    youtube: '',
  }
}

async function readConfigForm(formData) {
  const config = {
    email: String(formData.get('email') || '').trim(),
    phone: String(formData.get('phone') || '').trim(),
    phoneHref: String(formData.get('phoneHref') || '').trim(),
    location: String(formData.get('location') || '').trim(),
    linkedin: String(formData.get('linkedin') || '').trim(),
    twitter: String(formData.get('twitter') || '').trim(),
    facebook: String(formData.get('facebook') || '').trim(),
    instagram: String(formData.get('instagram') || '').trim(),
    youtube: String(formData.get('youtube') || '').trim(),
  }

  if (config.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email)) {
    return { error: 'Enter a valid email address.' }
  }
  if (config.phoneHref && !/^tel:/i.test(config.phoneHref)) {
    return { error: 'Phone href must start with tel:.' }
  }
  const urlFields = ['linkedin', 'twitter', 'facebook', 'instagram', 'youtube']
  for (const field of urlFields) {
    const value = config[field]
    if (value && !/^https?:\/\//i.test(value)) {
      return { error: `${field} must start with http:// or https://.` }
    }
  }

  return { config }
}

export async function updateSiteConfigAction(formData) {
  await requireAdmin('/admin/settings')

  const parsed = await readConfigForm(formData)
  if (parsed.error) go('/admin/settings', { error: parsed.error })

  const supabase = getSupabaseAdmin()
  const { error } = await supabase
    .from('settings')
    .upsert({
      key: SETTINGS_KEY,
      value: parsed.config,
      updated_at: new Date().toISOString(),
    })
  throwIfSupabaseError(error, 'Could not save site settings')

  go('/admin/settings', { ok: 'Site settings updated.' })
}
