import { requireAdmin } from '@/lib/auth'
import { getSettings } from '@/lib/blogs'
import { updateSiteConfigAction } from '@/app/admin/settings/actions'
import styles from '@/app/dashboard/DashboardPage.module.css'

export const dynamic = 'force-dynamic'

export const metadata = { title: 'Site Settings — Admin' }

const DEFAULT_CONFIG = {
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

export default async function AdminSettingsPage({ searchParams }) {
  await requireAdmin('/admin/settings')
  const sp = await searchParams
  const errorMsg = sp.error ? String(sp.error).slice(0, 300) : null
  const okMsg = sp.ok ? String(sp.ok).slice(0, 300) : null

  const allSettings = await getSettings()
  const raw = allSettings.site_config || {}
  const config = { ...DEFAULT_CONFIG, ...raw }

  return (
    <div className={`${styles.container} ${styles.containerNarrow}`}>
      <header className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Site Settings</h1>
          <p className={styles.subtitle}>Manage contact information and social links displayed across the website</p>
        </div>
      </header>

      {errorMsg && <div className={`${styles.alert} ${styles.alertError}`} role="alert">{errorMsg}</div>}
      {okMsg && <div className={`${styles.alert} ${styles.alertSuccess}`} role="status">{okMsg}</div>}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Contact Information</h2>
        <p className={styles.sectionDesc}>These details appear in the footer, contact page, and page metadata.</p>
        <form action={updateSiteConfigAction} style={{ display: 'grid', gap: '1.125rem' }}>
          <label className="field">
            <span>Email address <span className="hint">(required)</span></span>
            <input className="input" type="email" name="email" required maxLength="180" defaultValue={config.email} />
          </label>
          <label className="field">
            <span>Phone number</span>
            <input className="input" type="text" name="phone" maxLength="30" defaultValue={config.phone} placeholder="0726134512" />
          </label>
          <label className="field">
            <span>Phone href <span className="hint">(for tel: links)</span></span>
            <input className="input" type="text" name="phoneHref" maxLength="50" defaultValue={config.phoneHref} placeholder="tel:+254726134512" />
          </label>
          <label className="field">
            <span>Location</span>
            <input className="input" type="text" name="location" maxLength="120" defaultValue={config.location} placeholder="Nairobi, Kenya" />
          </label>

          <h2 className={styles.sectionTitle} style={{ marginTop: '2rem', marginBottom: '0.75rem' }}>Social Links</h2>
          <p className={styles.sectionDesc}>Leave empty to hide a link. All links must start with http:// or https://.</p>
          <label className="field">
            <span>LinkedIn</span>
            <input className="input" type="url" name="linkedin" maxLength="300" defaultValue={config.linkedin} placeholder="https://www.linkedin.com/company/..." />
          </label>
          <label className="field">
            <span>Twitter / X</span>
            <input className="input" type="url" name="twitter" maxLength="300" defaultValue={config.twitter} placeholder="https://twitter.com/..." />
          </label>
          <label className="field">
            <span>Facebook</span>
            <input className="input" type="url" name="facebook" maxLength="300" defaultValue={config.facebook} placeholder="https://facebook.com/..." />
          </label>
          <label className="field">
            <span>Instagram</span>
            <input className="input" type="url" name="instagram" maxLength="300" defaultValue={config.instagram} placeholder="https://instagram.com/..." />
          </label>
          <label className="field">
            <span>YouTube</span>
            <input className="input" type="url" name="youtube" maxLength="300" defaultValue={config.youtube} placeholder="https://youtube.com/..." />
          </label>

          <button className={`${styles.btn} ${styles.btnPrimary}`} type="submit">Save Settings</button>
        </form>
      </section>
    </div>
  )
}
