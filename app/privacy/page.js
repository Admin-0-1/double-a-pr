import { getSiteContact } from '@/lib/site'

export const metadata = {
  title: 'Privacy Policy — Double A Public Relations',
  description: 'How Double A Public Relations handles information submitted through this website.',
}

export default async function PrivacyPage() {
  const contact = await getSiteContact()
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="about-tag">LEGAL</span>
          <h1 className="page-title">Privacy Policy</h1>
          <p className="page-desc">How we handle information submitted through this website.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '760px', margin: '0 auto', display: 'grid', gap: '1.25rem' }}>
            <p>Double A Public Relations collects the name, email address, and message you submit through our contact form so we can respond to your inquiry.</p>
            <p>We use this information only to reply to you and manage our client and media relationships. We do not sell your information.</p>
            <p>To request access to or deletion of your information, email <a href={`mailto:${contact.email}`} style={{ color: 'var(--brand)', fontWeight: 600 }}>{contact.email}</a>.</p>
          </div>
        </div>
      </section>
    </>
  )
}
