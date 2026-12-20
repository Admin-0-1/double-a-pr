import Link from 'next/link'
import styles from './Stories.module.css'

export default function BreakingStrip({ items }) {
  if (!items || items.length === 0) return null
  return (
    <div className={styles.breakingStrip || 'breakingStrip'} style={{
      background: 'var(--live)',
      color: '#fff',
      padding: 8,
      overflow: 'hidden',
    }}>
      <div style={{ display: 'inline-block', whiteSpace: 'nowrap', animation: 'ticker 20s linear infinite' }}>
        <strong style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.08em', marginRight: 10 }}>Breaking</strong>
        {items.map((i, idx) => (
          <span key={idx} style={{ margin: '0 16px', fontSize: 14, fontWeight: 600 }}>
            <Link href={i.href} style={{ color: '#fff', textDecoration: 'underline' }}>{i.title}</Link>
          </span>
        ))}
        <span style={{ margin: '0 16px', fontSize: 14, fontWeight: 600 }}>{items[0]?.title}</span>
      </div>
    </div>
  )
  function ticker() { return null; }
}
