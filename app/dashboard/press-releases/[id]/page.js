import { notFound } from 'next/navigation'
import Link from 'next/link'
import { requireUser } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/server'
import PressReleaseForm from '@/components/PressReleaseForm'
import { updateReleaseAction, deleteReleaseAction } from '@/app/dashboard/actions'
import styles from '@/app/page.module.css'

export const dynamic = 'force-dynamic'

export default async function EditReleasePage({ params }) {
  const { profile } = await requireUser('/dashboard')
  const isAdmin = profile.role === 'admin'
  const admin = createAdminClient()

  const { data: release, error } = await admin
    .from('press_releases')
    .select('*')
    .eq('id', params.id)
    .maybeSingle()
  if (error || !release) notFound()

  return (
    <div className={styles.page}>
      <h1 className="sectionTitle" style={{ fontSize: 28 }}>Edit release</h1>
      <PressReleaseForm mode="edit" action={updateReleaseAction} release={release} isAdmin={isAdmin} />
      <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
        <form action={deleteReleaseAction} style={{ display: 'inline' }}>
          <input type="hidden" name="id" value={release.id} />
          <button
            className="btn btnDanger btnSmall"
            type="submit"
            onClick={(e) => {
              if (!confirm('Delete this release? This cannot be undone.')) e.preventDefault()
            }}
          >
            Delete release
          </button>
        </form>
        <Link href={`/press-releases/${release.slug}`} className="btn btnOutline btnSmall">
          View on site
        </Link>
        <Link href="/dashboard/press-releases" className="btn btnGhost btnSmall">
          Back to list
        </Link>
      </div>
    </div>
  )
}
