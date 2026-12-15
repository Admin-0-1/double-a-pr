import Link from 'next/link'
import { categoryLabel } from '@/lib/site'
import styles from './Stories.module.css'

export default function ClientsGrid({ clients }) {
  if (!clients || clients.length === 0) {
    return <div className="empty"><h3>No clients yet</h3><p>Add clients in the admin panel.</p></div>
  }

  return (
    <section aria-label="Client portfolio">
      <h2 className="sectionTitle" style={{ fontSize: 24 }}>Trusted by</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 24 }}>
        {clients.map((c) => (
          <div key={c.id} className={styles.card} style={{ border: '1px solid var(--line)', padding: 20, borderRadius: 8, background: 'var(--paper)' }}>
            {c.logo_url ? (
              <img src={c.logo_url} alt={c.name} style={{ maxHeight: 50, marginBottom: 12, opacity: 0.7 }} />
            ) : (
              <div style={{ width: 50, height: 50, borderRadius: 6, background: 'var(--chip)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--muted)', marginBottom: 12 }}>
                {c.name.charAt(0)}
              </div>
            )}
            <h3 style={{ margin: '0 0 6px', fontSize: 16, color: 'var(--ink)' }}>{c.name}</h3>
            {c.category && <p style={{ fontSize: 12, color: 'var(--muted)', margin: '0 0 8px' }}>{c.category}</p>}
            {c.website_url && (
              <Link href={c.website_url} target="_blank" rel="noopener noreferrer" style={{ fontSize: 13, color: 'var(--brand-2)', fontWeight: 600 }}>
                Visit website →
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
