import Link from 'next/link'
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_EMAIL,
  SITE_PHONE,
  SITE_PHONE_HREF,
  SITE_LOCATION,
  SITE_LINKEDIN,
} from '@/lib/site'

const FOOTER_NAV = {
  company: [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/services', label: 'Our Services' },
    { href: '/contact', label: 'Contact Us' },
  ],
  resources: [
    { href: '/blogs', label: 'Blogs' },
    { href: '/contact#consultation', label: 'Book Consultation' },
  ],
}

const SOCIAL_LINKS = [
  {
    href: SITE_LINKEDIN,
    label: 'LinkedIn',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="footer-logo" aria-label={`${SITE_NAME} home`}>
            <img src="/logo-light.svg" alt={SITE_NAME} width="42" height="42" />
            <span>{SITE_NAME}</span>
          </Link>
          <p className="footer-tagline">
            {SITE_TAGLINE} A boutique strategic communications and public relations consultancy based in {SITE_LOCATION}.
          </p>
          <p className="footer-tagline" style={{ marginBottom: '0.4rem' }}>
            <a href={`mailto:${SITE_EMAIL}`} style={{ color: 'rgba(255,253,249,0.82)' }}>{SITE_EMAIL}</a>
          </p>
          <p className="footer-tagline" style={{ marginBottom: '0.4rem' }}>
            <a href={SITE_PHONE_HREF} style={{ color: 'rgba(255,253,249,0.82)' }}>{SITE_PHONE}</a>
          </p>
          <p className="footer-tagline">{SITE_LOCATION}</p>
          <div className="footer-social">
            {SOCIAL_LINKS.map((social) => (
              <Link key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                {social.icon}
              </Link>
            ))}
          </div>
        </div>

        <nav className="footer-nav" aria-label="Company">
          <h4>Company</h4>
          <ul>
            {FOOTER_NAV.company.map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav className="footer-nav" aria-label="Resources">
          <h4>Resources</h4>
          <ul>
            {FOOTER_NAV.resources.map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
        <div className="footer-legal">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
        </div>
      </div>
    </footer>
  )
}
