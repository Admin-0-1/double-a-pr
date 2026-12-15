import Link from 'next/link'
import { relativeTime } from '@/lib/site'
import styles from './Stories.module.css'

export default function MediaCoverageGrid({ coverage }) {
  if (!coverage || coverage.length === 0) {
    return <div className="empty"><h3>No media coverage yet</h3><p>Coverage will appear here as placements are logged.</p></div>
  }

  return (
    <section aria-label="Media coverage">
      <h2 className="sectionTitle" style={{ fontSize: 24 }}>As seen in</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
        {coverage.map((c) => (
          <article key={c.id} className={styles.card} style={{ border: '1px solid var(--line)', borderRadius: 8, overflow: 'hidden', background: 'var(--paper)', display: 'flex', flexDirection: 'column' }}>
            {c.cover_image_url ? (
              <img src={c.cover_image_url} alt={c.outlet} style={{ width: '100%', height: 150, objectFit: 'cover', display: 'block' }} />
            ) : (
              <div style={{ height: 150, background: 'var(--chip)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--muted)', fontSize: 16 }}>{c.outlet.charAt(0)}</div>
            )}
            <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
              <p style={{ margin: 0, fontSize: 12.5, fontWeight: 700, color: 'var(--brand)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{c.outlet}</p>
              <h3 style={{ margin: 0, fontSize: 16, lineHeight: 1.3, color: 'var(--ink)', fontFamily: 'var(--serif)' }}>{c.title}</h3>
              {c.published_at && <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)' }}>{relativeTime(c.published_at)}</p>}
              <Link href={c.url} target="_blank" rel="noopener noreferrer" style={{ marginTop: 'auto', fontSize: 13, color: 'var(--brand-2)', fontWeight: 600 }}>
                Read the story →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
