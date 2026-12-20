import { requireUser } from '@/lib/auth'
import styles from '@/app/dashboard/DashboardPage.module.css'

export const dynamic = 'force-dynamic'

export default async function SettingsPage() {
  const { profile } = await requireUser('/dashboard')

  return (
    <div className={`${styles.container} ${styles.containerNarrow}`}>
      <header className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Settings</h1>
          <p className={styles.subtitle}>Manage your account and preferences</p>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="account-title">
        <h2 id="account-title" className={styles.sectionTitle}>Account</h2>
        <p className={styles.sectionDesc}>Your profile details. Ask an admin to change your email or role.</p>
        <div className={styles.settingsList}>
          <div className={styles.settingsRow}>
            <label className={styles.settingsLabel}>Full name</label>
            <p className={styles.settingsValue}>{profile.full_name || '—'}</p>
          </div>
          <div className={styles.settingsRow}>
            <label className={styles.settingsLabel}>Email</label>
            <p className={styles.settingsValue}>{profile.email}</p>
          </div>
          <div className={styles.settingsRow}>
            <label className={styles.settingsLabel}>Role</label>
            <div>
              <span className={`${styles.badge} ${profile.role === 'admin' ? styles.badgeRoleAdmin : styles.badgeRoleAuthor}`}>
                {profile.role}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="preferences-title">
        <h2 id="preferences-title" className={styles.sectionTitle}>Preferences</h2>
        <p className={styles.sectionDesc}>Choose which emails you want to receive.</p>
        <div className={styles.preferenceList}>
          <label className={styles.preferenceItem}>
            <input type="checkbox" defaultChecked />
            <span className={styles.preferenceText}>
              <span className={styles.preferenceTitle}>Email notifications for new blogs</span>
              <span className={styles.preferenceDesc}>Get an email when a new blog is published.</span>
            </span>
          </label>
          <label className={styles.preferenceItem}>
            <input type="checkbox" defaultChecked />
            <span className={styles.preferenceText}>
              <span className={styles.preferenceTitle}>Weekly digest email</span>
              <span className={styles.preferenceDesc}>A short summary of activity every week.</span>
            </span>
          </label>
          <label className={styles.preferenceItem}>
            <input type="checkbox" />
            <span className={styles.preferenceText}>
              <span className={styles.preferenceTitle}>Marketing updates</span>
              <span className={styles.preferenceDesc}>News about Double A PR products and services.</span>
            </span>
          </label>
        </div>
      </section>

      <section className={styles.dangerSection} aria-labelledby="danger-title">
        <h2 id="danger-title" className={styles.dangerTitle}>Danger zone</h2>
        <p className={styles.dangerDesc}>
          Once you delete your account, there is no going back. Please be certain.
        </p>
        <button className={`${styles.btn} ${styles.btnDanger}`} type="button">
          Delete account
        </button>
      </section>
    </div>
  )
}
