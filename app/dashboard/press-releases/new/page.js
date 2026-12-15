import { requireUser } from '@/lib/auth'
import { createPageClient } from '@/lib/supabase/server'
import PressReleaseForm from '@/components/PressReleaseForm'
import { createReleaseAction } from '@/app/dashboard/actions'
import styles from '@/app/page.module.css'

export const dynamic = 'force-dynamic'

export default async function NewReleasePage() {
  const { profile, supabase } = await requireUser('/dashboard')
  const isAdmin = profile.role === 'admin'

  return (
    <div className={styles.page}>
      <h1 className="sectionTitle" style={{ fontSize: 28 }}>New press release</h1>
      <PressReleaseForm mode="create" action={createReleaseAction} isAdmin={isAdmin} />
    </div>
  )
}
