import { createClient } from '@supabase/supabase-js'

let supabaseAdmin = null

function readSupabaseConfig() {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '').trim()
  const serviceRoleKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim()

  if (
    !url ||
    !serviceRoleKey ||
    url.includes('your-project') ||
    serviceRoleKey.startsWith('your-')
  ) {
    throw new Error(
      'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.'
    )
  }

  return { url, serviceRoleKey }
}

/**
 * Server-side Supabase client. Uses the service role key because the app's
 * tables have RLS enabled and all reads/writes happen in server components,
 * server actions and route handlers.
 */
export function getSupabaseAdmin() {
  if (!supabaseAdmin) {
    const { url, serviceRoleKey } = readSupabaseConfig()
    supabaseAdmin = createClient(url, serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    })
  }

  return supabaseAdmin
}

export function throwIfSupabaseError(error, context = 'Database request failed') {
  if (!error) return
  const detail = error.message || error.details || error.hint || 'Unknown Supabase error'
  throw new Error(`${context}: ${detail}`)
}
