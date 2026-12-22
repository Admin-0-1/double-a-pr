#!/usr/bin/env node
/**
 * Egress monitoring script for Supabase
 * Run periodically (e.g., daily via cron) to track usage
 *
 * Usage:
 *   node scripts/check-egress.js
 *
 * Requires in .env:
 *   NEXT_PUBLIC_SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 */

import 'dotenv/config'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!url || !key) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
  process.exit(1)
}

async function checkEgress() {
  try {
    // Note: Supabase Management API doesn't expose egress metrics directly.
    // This would need to use the Supabase Management API or check the dashboard.
    // For now, we log a reminder to check the dashboard.
    console.log('=== Egress Check ===')
    console.log('Check Supabase Dashboard > Usage for current egress.')
    console.log('Free Plan limit: 5 GB/month')
    console.log('Warning threshold: 4 GB (80%)')
    console.log('')
    console.log('If over 4 GB, consider:')
    console.log('  - Increasing ISR revalidate times')
    console.log('  - Verifying Cache-Control headers are working')
    console.log('  - Checking Netlify Analytics for cache hit rates')

    // Could also query storage.objects size if needed
    const res = await fetch(`${url}/storage/v1/object/list/testimonial-avatars`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prefix: '', limit: 100 }),
    })

    if (res.ok) {
      const objects = await res.json()
      const totalBytes = objects.reduce((sum, obj) => sum + (obj.metadata?.contentLength || 0), 0)
      console.log(`\nStorage bucket 'testimonial-avatars': ${objects.length} objects, ${(totalBytes / 1024 / 1024).toFixed(2)} MB`)
    }
  } catch (err) {
    console.error('Egress check failed:', err.message)
  }
}

checkEgress()