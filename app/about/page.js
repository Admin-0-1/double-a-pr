import Link from 'next/link'
import { getSettings } from '@/lib/press_releases'
import { createPublicClient } from '@/lib/supabase/server'
import styles from '@/app/page.module.css'

export const revalidate = 86400 // settings change rarely

export async function generateMetadata() {
  return {
    title: 'About — Shiko PR',
    description: 'Who we are, what we do, and how Shiko PR helps Kenyan brands earn media coverage.',
  }
}

export default async function AboutPage() {
  const supabase = createPublicClient()
  const settings = await getSettings(supabase)
  const site = settings.site || {}

  return (
    <div className={styles.page}>
      <section>
        <h1 className="sectionTitle" style={{ fontSize: 32 }}>About Shiko PR</h1>
        <p style={{ fontSize: 17, lineHeight: 1.7, color: 'var(--ink)', maxWidth: 700, marginBottom: 22 }}>
          {(site && site.description) || 'Strategic public relations for Kenyan brands. We write and distribute press releases, build media relationships, and help our clients tell their stories to the right audiences.'}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, marginTop: 24 }}>
          <div style={{ border: '1px solid var(--line)', borderRadius: 8, padding: 20, background: 'var(--surface)' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: 17, color: 'var(--ink)' }}>Press releases</h3>
            <p style={{ margin: 0, fontSize: 14.5, color: 'var(--muted)', lineHeight: 1.6 }}>
              Newsworthy announcements written for journalists and published across Kenyan media.
            </p>
          </div>
          <div style={{ border: '1px solid var(--line)', borderRadius: 8, padding: 20, background: 'var(--surface)' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: 17, color: 'var(--ink)' }}>Media relations</h3>
            <p style={{ margin: 0, fontSize: 14.5, color: 'var(--muted)', lineHeight: 1.6 }}>
              Direct outreach to editors and reporters at Business Daily, The Standard, Nation and beyond.
            </p>
          </div>
          <div style={{ border: '1px solid var(--line)', borderRadius: 8, padding: 20, background: 'var(--surface)' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: 17, color: 'var(--ink)' }}>Client storytelling</h3>
            <p style={{ margin: 0, fontSize: 14.5, color: 'var(--muted)', lineHeight: 1.6 }}>
              Owned-content programs that position your brand as an authority in its sector.
            </p>
          </div>
        </div>

        {(site && site.email) && (
          <div style={{ marginTop: 32, padding: 20, border: '1px solid var(--line)', borderRadius: 8, background: 'var(--surface)' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: 17, color: 'var(--ink)' }}>Get in touch</h3>
            <p style={{ margin: '0 0 8px', fontSize: 14.5, color: 'var(--ink)' }}>
              <a href={`mailto:${site.email}`} style={{ color: 'var(--brand-2)', fontWeight: 600 }}>{site.email}</a>
            </p>
            {(site && site.phone) && (
              <p style={{ margin: 0, fontSize: 14.5, color: 'var(--ink)' }}>
                <a href={`tel:${site.phone}`} style={{ color: 'var(--brand-2)', fontWeight: 600 }}>{site.phone}</a>
              </p>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
