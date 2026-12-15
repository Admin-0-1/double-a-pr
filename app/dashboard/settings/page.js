import { requireUser } from '@/lib/auth'
import { createPageClient } from '@/lib/supabase/server'
import styles from '@/app/page.module.css'

export const dynamic = 'force-dynamic'

export default async function SettingsPage() {
  const { profile } = await requireUser('/dashboard')
  const supabase = await createPageClient()

  return (
    <div className={styles.page}>
      <h1 className="sectionTitle" style={{ fontSize: 28 }}>Settings</h1>
      <p style={{ color: 'var(--muted)', marginBottom: 24 }}>
        Manage your account and preferences.
      </p>

      <div style={{ border: '1px solid var(--line)', borderRadius: 8, padding: 24, background: 'var(--surface)', maxWidth: 560 }}>
        <h2 style={{ margin: '0 0 16px', fontSize: 18, color: 'var(--ink)' }}>Account</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>Full name</label>
            <p style={{ margin: 0, color: 'var(--ink)' }}>{profile.full_name || '—'}</p>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>Email</label>
            <p style={{ margin: 0, color: 'var(--ink)' }}>{profile.email}</p>
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>Role</label>
            <p style={{ margin: 0, color: 'var(--ink)' }}>{profile.role}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
