'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { categoryLabel, relativeTime, coverImageUrl, fallbackCoverImage } from '@/lib/site'
import styles from './Stories.module.css'

function Meta({ release }) {
  return (
    <div className={`meta ${styles.metaRow}`}>
      <span className="time">{relativeTime(release.published_at || release.created_at)}</span>
      <span className="sep">|</span>
      <Link href={`/press-releases/${release.category}`}>{categoryLabel(release.category)}</Link>
    </div>
  )
}

export default function PressReleaseCard({ release, variant = 'card' }) {
  const href = `/press-releases/${release.slug}`
  const showImage = variant === 'lead' || variant === 'card'
  const src = coverImageUrl(release.cover_image_url)
  const fb = fallbackCoverImage()
  const imgRef = useRef(null)

  useEffect(() => {
    if (!imgRef.current || !fb) return
    const timer = setTimeout(() => {
      if (imgRef.current && !imgRef.current.complete && imgRef.current.src !== fb) {
        imgRef.current.src = fb
      }
    }, 3000)
    return () => clearTimeout(timer)
  }, [src, fb])

  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      {showImage && src && (
        <Link href={href} className={styles.cardMedia} tabIndex={-1} aria-hidden="true">
          <img ref={imgRef} src={src} alt={release.title} loading={variant === 'lead' ? 'eager' : 'lazy'} referrerPolicy="no-referrer" onError={(e) => { if (fb && e.target.src !== fb) e.target.src = fb }} />
        </Link>
      )}
      {release.is_breaking && variant === 'lead' && (
        <span className="breakingChip" style={{ marginBottom: 8 }}>Breaking</span>
      )}
      <h3 className={styles.cardTitle}>
        <Link href={href}>{release.title}</Link>
      </h3>
      {release.excerpt && variant !== 'compact' && variant !== 'small' && (
        <p className={styles.cardExcerpt}>{release.excerpt}</p>
      )}
      <Meta release={release} />
    </article>
  )
}
