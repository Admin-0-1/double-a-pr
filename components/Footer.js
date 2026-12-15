import Link from 'next/link'
import { CATEGORIES, SITE_NAME } from '@/lib/site'
import PreferredSource from './PreferredSource'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} aria-label={`${SITE_NAME} home`}>
          <div className={styles.logoText}>
            <div className={styles.brandName}>{SITE_NAME}</div>
            <div className={styles.brandDesc}>{SITE_NAME} — strategic PR for Kenyan brands.</div>
          </div>
        </Link>

        <nav className={styles.cols} aria-label="Footer">
          <div>
            <h3>Sections</h3>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/press-releases">Press Releases</Link>
            <Link href="/clients">Clients</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <h3>{SITE_NAME}</h3>
            <Link href="/search">Search</Link>
            <Link href="/login">Sign in</Link>
            <Link href="/dashboard">Contributor dashboard</Link>
            <Link href="/dashboard/press-releases/new">Publish a release</Link>
          </div>
          <div>
            <h3>For newsrooms</h3>
            <Link href="/media-kit">Media kit</Link>
            <Link href="/press-releases">Latest releases</Link>
            <Link href="/contact">Media inquiries</Link>
          </div>
          <div>
            <h3>Legal</h3>
            <Link href="/terms">Terms &amp; policy</Link>
            <Link href="/cookies">Cookies policy</Link>
            <Link href="/privacy">Privacy notice</Link>
          </div>
        </nav>

        <PreferredSource />
      </div>
      <div className={styles.bottom}>
        <div className="container">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
