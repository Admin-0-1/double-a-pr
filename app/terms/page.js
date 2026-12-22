import { getSiteContact } from '@/lib/site'

export const metadata = {
  title: 'Terms & Conditions — Double A Public Relations',
  description: 'Terms for using the Double A Public Relations website and services.',
}

export default async function TermsPage() {
  const contact = await getSiteContact()
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="about-tag">LEGAL</span>
          <h1 className="page-title">Terms &amp; Conditions</h1>
          <p className="page-desc">Terms for using this website and our services.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '760px', margin: '0 auto', display: 'grid', gap: '1.25rem' }}>
            <p>The content on this website is provided for general information about Double A Public Relations and our work.</p>
            <p>You may not copy or reuse our content without written permission. Case studies describe past work and do not guarantee future results.</p>
            <p>Questions about these terms can be sent to <a href={`mailto:${contact.email}`} style={{ color: 'var(--brand)', fontWeight: 600 }}>{contact.email}</a>.</p>
          </div>
        </div>
      </section>
    </>
  )
}
