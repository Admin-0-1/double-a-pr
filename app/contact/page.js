import Link from 'next/link'
import ContactForm from '@/components/ContactForm'
import {
  SITE_EMAIL,
  SITE_PHONE,
  SITE_PHONE_HREF,
  SITE_LOCATION,
  SITE_LINKEDIN,
} from '@/lib/site'

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Double A Public Relations in Nairobi, Kenya. Email doubleapublicrelations@gmail.com or call 0726134512.',
}

export default function ContactPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="page-title">
        <div className="container">
          <span className="about-tag animate-fade-up">GET IN TOUCH</span>
          <h1 id="page-title" className="page-title animate-fade-up delay-1">Let&apos;s Start a Conversation</h1>
          <p className="page-desc animate-fade-up delay-2">
            We welcome conversations with organisations looking for a communications partner who can understand their objectives and translate them into thoughtful, well-executed communication.
          </p>
        </div>
      </section>

      <section id="consultation" className="section" aria-labelledby="contact-title">
        <div className="container">
          <div className="contact-grid">
            <div>
              <h2 id="contact-title" className="animate-fade-up" style={{ marginBottom: '1.5rem' }}>Send Us a Message</h2>
              <p className="lead animate-fade-up delay-1 mt-2">
                Tell us about your communication needs. We will get back to you.
              </p>

              <div className="animate-fade-up delay-2 mt-4">
                <ContactForm />
              </div>
            </div>

            <div className="animate-fade-up delay-3">
              <div style={{ background: 'var(--bg-teal-light)', borderRadius: 'var(--radius-lg)', padding: '2.5rem' }}>
                <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Contact Details</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: 'var(--bg-teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--text-white)' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="M22 6l-10 7L2 6"/></svg>
                    </div>
                    <div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Email</p>
                      <a href={`mailto:${SITE_EMAIL}`} style={{ fontWeight: 600, color: 'var(--text)' }}>{SITE_EMAIL}</a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: 'var(--bg-teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--text-white)' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    </div>
                    <div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Telephone</p>
                      <a href={SITE_PHONE_HREF} style={{ fontWeight: 600, color: 'var(--text)' }}>{SITE_PHONE}</a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: 'var(--bg-teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--text-white)' }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                    </div>
                    <div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Location</p>
                      <address style={{ fontStyle: 'normal', fontWeight: 600, color: 'var(--text)', lineHeight: 1.6 }}>
                        {SITE_LOCATION}
                      </address>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: 'var(--bg-teal)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--text-white)' }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    </div>
                    <div>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>LinkedIn</p>
                      <a href={SITE_LINKEDIN} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600, color: 'var(--text)' }}>Double A Public Relations</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section section" aria-labelledby="cta-title">
        <div className="cta-inner">
          <h2 id="cta-title" className="cta-title animate-fade-up">Let&apos;s Build Something Impactful</h2>
          <p className="cta-desc animate-fade-up delay-1">
            Let&apos;s put your work, your ideas and your story in front of the people who need to hear them.
          </p>
          <div className="cta-actions animate-fade-up delay-2">
            <a href={`mailto:${SITE_EMAIL}`} className="btn btn-white">{SITE_EMAIL}</a>
            <a href={SITE_PHONE_HREF} className="btn btn-outline-white">{SITE_PHONE}</a>
          </div>
        </div>
      </section>
    </>
  )
}
