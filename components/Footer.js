import Link from 'next/link'
import PalettePicker from './PalettePicker'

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

function socialIcon(name) {
  const icons = {
    linkedin: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
    ),
    twitter: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4a4.5 4.5 0 0 0 1.5 7.5 4.5 4.5 0 0 1-1.5-2.5v.1a4.5 4.5 0 0 0 3.6 4.5 4.5 0 0 1-1.8-.05 4.5 4.5 0 0 0 4.2 3.1 9 9 0 0 1-5.5 1.8 12.7 12.7 0 0 0 6.9 2c8.3 0 12.8-6.9 12.8-12.8 0-.2 0-.4 0-.6A9 9 0 0 0 23 3z"/></svg>
    ),
    facebook: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
    ),
    instagram: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
    ),
    youtube: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
    ),
  }
  return icons[name] || icons.linkedin
}

function getSocialLinks(socials) {
  const links = []
  if (socials.linkedin) links.push({ href: socials.linkedin, label: 'LinkedIn', icon: socialIcon('linkedin') })
  if (socials.twitter) links.push({ href: socials.twitter, label: 'Twitter', icon: socialIcon('twitter') })
  if (socials.facebook) links.push({ href: socials.facebook, label: 'Facebook', icon: socialIcon('facebook') })
  if (socials.instagram) links.push({ href: socials.instagram, label: 'Instagram', icon: socialIcon('instagram') })
  if (socials.youtube) links.push({ href: socials.youtube, label: 'YouTube', icon: socialIcon('youtube') })
  return links
}

export default function Footer({ contact, socials, tagline = 'Strategic Communications. Purposeful Storytelling. Lasting Impact.' }) {
  const socialLinks = getSocialLinks(socials)

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-main">
        <div className="footer-brand">
          <Link href="/" className="footer-logo" aria-label={`${contact?.name || 'Double A Public Relations'} home`}>
            <span className="logo-mark large" aria-hidden="true">
              <img src="/logo-mark.png" alt="" width="56" height="56" />
            </span>
            <span>{contact?.name || 'Double A Public Relations'}</span>
          </Link>
          <p className="footer-tagline">
            {tagline} A boutique strategic communications and public relations consultancy based in {contact?.location || 'Nairobi, Kenya'}.
          </p>
          <p className="footer-tagline" style={{ marginBottom: '0.4rem' }}>
            <a href={`mailto:${contact?.email || 'doubleapublicrelations@gmail.com'}`} style={{ color: 'rgba(255,253,249,0.82)' }}>{contact?.email || 'doubleapublicrelations@gmail.com'}</a>
          </p>
          <p className="footer-tagline" style={{ marginBottom: '0.4rem' }}>
            <a href={contact?.phoneHref || 'tel:+254726134512'} style={{ color: 'rgba(255,253,249,0.82)' }}>{contact?.phone || '0726134512'}</a>
          </p>
          <p className="footer-tagline">{contact?.location || 'Nairobi, Kenya'}</p>
          <div className="footer-social">
            {socialLinks.map((social) => (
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
        <p className="footer-copyright">© {new Date().getFullYear()} {contact?.name || 'Double A Public Relations'}. All rights reserved.</p>
        <div className="footer-legal">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms &amp; Conditions</Link>
        </div>
        <PalettePicker />
      </div>
    </footer>
  )
}
