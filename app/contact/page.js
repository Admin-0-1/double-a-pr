import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import { getSettings } from '@/lib/press_releases'
import { createPublicClient } from '@/lib/supabase/server'
import styles from '@/app/page.module.css'

export const revalidate = 86400

export async function generateMetadata() {
  return {
    title: 'Contact — Shiko PR',
    description: 'Media inquiries, partnership proposals, and client questions. Reach Shiko PR in Nairobi, Kenya.',
  }
}

export default async function ContactPage() {
  const supabase = createPublicClient()
  const settings = await getSettings(supabase)
  const site = settings.site || {}

  return (
    <div className={styles.page}>
      <section style={{ maxWidth: 760 }}>
        <h1 className="sectionTitle" style={{ fontSize: 32 }}>Contact us</h1>
        <p style={{ fontSize: 16, color: 'var(--muted)', marginBottom: 26 }}>
          Media inquiries, partnership proposals, and client questions. We respond within one business day.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 26, marginBottom: 30 }}>
          <div style={{ border: '1px solid var(--line)', borderRadius: 8, padding: 20, background: 'var(--surface)' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: 16, color: 'var(--ink)' }}>Email</h3>
            <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink)' }}>
              <a href={`mailto:${site.email || 'hello@shikopr.com'}`} style={{ color: 'var(--brand-2)', fontWeight: 600 }}>{site.email || 'hello@shikopr.com'}</a>
            </p>
          </div>
          {(site && site.phone) && (
            <div style={{ border: '1px solid var(--line)', borderRadius: 8, padding: 20, background: 'var(--surface)' }}>
              <h3 style={{ margin: '0 0 8px', fontSize: 16, color: 'var(--ink)' }}>Phone</h3>
              <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink)' }}>
                <a href={`tel:${site.phone}`} style={{ color: 'var(--brand-2)', fontWeight: 600 }}>{site.phone}</a>
              </p>
            </div>
          )}
          {(site && site.address) && (
            <div style={{ border: '1px solid var(--line)', borderRadius: 8, padding: 20, background: 'var(--surface)' }}>
              <h3 style={{ margin: '0 0 8px', fontSize: 16, color: 'var(--ink)' }}>Location</h3>
              <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink)' }}>{site.address}</p>
            </div>
          )}
        </div>

        <ContactForm />
      </section>
    </div>
  )
}
