import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export const dynamic = 'force-dynamic'

export async function middleware(request) {
  // Public auth routes are handled by page components; this middleware only
  // exists so Next.js recognises route protection boundaries. Auth checks are
  // performed server-side in each layout via requireUser / requireAdmin.
  return null
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*'],
}
