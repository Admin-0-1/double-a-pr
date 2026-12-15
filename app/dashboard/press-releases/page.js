import Link from 'next/link'
import { requireUser } from '@/lib/auth'
import { createPageClient } from '@/lib/supabase/server'
import { getLatest } from '@/lib/press_releases'
import { relativeTime } from '@/lib/site'
import PressReleasesTable from '@/components/PressReleasesTable'
import styles from '@/app/page.module.css'

export const dynamic = 'force-dynamic'

export default async function PressReleasesListPage() {
  const { profile, supabase } = await requireUser('/dashboard')
  const isAdmin = profile.role === 'admin'
  const releases = await getLatest(supabase, { limit: 100 })

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/dashboard">Dashboard</Link>
        <span aria-hidden="true"> / </span>
        <span>Press releases</span>
      </nav>

      <section>
        <div className={styles.sectionHead}>
          <h2>Press releases</h2>
        </div>
        <PressReleasesTable
          releases={releases}
          isAdmin={isAdmin}
          canEdit={(id) => isAdmin || releases.some((r) => r.id === id && r.author_id === profile.id)}
        />
      </section>
    </div>
  )
}
