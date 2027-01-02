import Link from 'next/link'
import {
  SITE_NAME,
  SITE_DESCRIPTION,
  SITE_TAGLINE,
} from '@/lib/site'
import { getSiteContact } from '@/lib/site'
import { SERVICES } from '@/app/services/page'
import { getPublishedTestimonials } from '@/lib/testimonials'

export const revalidate = 86400

export async function generateMetadata() {
  return {
    title: { absolute: `${SITE_NAME} — ${SITE_TAGLINE}` },
    description: SITE_DESCRIPTION,
    alternates: { canonical: '/' },
    openGraph: {
      title: `${SITE_NAME} — ${SITE_TAGLINE}`,
      description: SITE_DESCRIPTION,
      url: '/',
      siteName: SITE_NAME,
      type: 'website',
    },
    twitter: { card: 'summary_large_image' },
  }
}

const APPROACH = [
  {
    step: '01',
    title: 'Discover',
    desc: 'We start by understanding the organisation, its work, objectives, audiences and existing communication environment. This stage helps us identify the actual communication needs rather than assume what the organisation requires.',
  },
  {
    step: '02',
    title: 'Strategise',
    desc: 'Using the information gathered, we develop an appropriate communication strategy and define the messages, audiences, channels, activities and expected outcomes.',
  },
  {
    step: '03',
    title: 'Create',
    desc: 'We translate the strategy into practical communication materials. This may involve developing written content, designing campaign materials, producing photographs and videos or preparing media communication assets.',
  },
  {
    step: '04',
    title: 'Amplify',
    desc: 'We put the communication plan into action. This includes engaging relevant media, publishing content, coordinating campaigns and using appropriate channels to reach the intended audiences.',
  },
  {
    step: '05',
    title: 'Measure',
    desc: 'We assess the performance of the communication activities against agreed objectives. Through monitoring, feedback and reporting, we identify what worked, what needs improvement and where further opportunities exist.',
  },
]

const WHY_AAPR = [
  {
    title: 'A Strategic Perspective',
    desc: 'We look beyond individual communication tasks to understand how they contribute to broader organisational objectives.',
    icon: 'target',
  },
  {
    title: 'An Understanding of Media',
    desc: 'Our background in journalism and public relations informs how we approach stories, media engagement, news value and public communication.',
    icon: 'newspaper',
  },
  {
    title: 'Sector Awareness',
    desc: 'We appreciate the different communication demands of corporate institutions, nonprofits, development organisations and emerging businesses.',
    icon: 'map',
  },
  {
    title: 'Integrated Services',
    desc: 'Clients can access strategy, content development, public relations, digital communication and media production through one communications partner.',
    icon: 'handshake',
  },
  {
    title: 'Practical Solutions',
    desc: 'We develop communication approaches that consider the client\u2019s objectives, resources, operating environment and available opportunities.',
    icon: 'flag',
  },
  {
    title: 'Personalised Engagement',
    desc: 'We recognise that no two organisations have exactly the same communication requirements. Our work is guided by the specific needs of each assignment.',
    icon: 'user',
  },
]

const INDUSTRIES = [
  'Non-Governmental Organisations',
  'International Development Organisations',
  'Climate and Environmental Organisations',
  'Corporate Organisations',
  'Financial Institutions',
  'Government Agencies and Public Institutions',
  'Startups and Emerging Businesses',
  'Technology Companies',
  'Educational Institutions',
  'Healthcare Organisations',
  'Women and Youth Organisations',
  'Small and Medium-Sized Enterprises',
]

export default async function HomePage() {
  let testimonials = []
  try {
    testimonials = await getPublishedTestimonials({ limit: 6 })
  } catch {
    testimonials = []
  }

  const contact = await getSiteContact()

  return (
    <>
      {/* Hero Section */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-inner">
          <span className="hero-tag animate-fade-up">Nairobi, Kenya · Strategic Communications &amp; Public Relations</span>
          <h1 id="hero-title" className="hero-title animate-fade-up delay-1">
            Strategic Communications. <span className="highlight">Purposeful Storytelling.</span> Lasting Impact.
          </h1>
          <p className="hero-desc animate-fade-up delay-2">
            Double A Public Relations is a boutique strategic communications and public relations consultancy. We work with organisations that understand how they communicate, how they are perceived and how they engage with the people who matter to their work.
          </p>
          <div className="hero-actions animate-fade-up delay-3">
            <Link href="/contact" className="btn btn-primary">Let&apos;s Talk</Link>
            <Link href="/services" className="btn btn-secondary">Explore Our Services</Link>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="about section" aria-labelledby="about-title">
        <div className="about-inner">
          <div className="about-text">
            <span className="about-tag animate-fade-up">WHO WE ARE</span>
            <h2 id="about-title" className="about-title animate-fade-up delay-1">Communication that serves the work.</h2>
            <p className="about-desc animate-fade-up delay-2">
              We provide strategic communications, public relations, media relations, digital communications and media production services to organisations across different sectors. Our work covers both the thinking behind communication and the practical work required to bring it to life.
            </p>
            <p className="about-desc animate-fade-up delay-3">
              Organisations have different communication needs. We take time to understand the organisation, its audience and the environment in which it operates before we develop communication solutions. From a communications strategy to a documentary, media relations or livestreaming a corporate event, we bring the necessary skills and perspective to every assignment.
            </p>
            <Link href="/about" className="about-link animate-fade-up delay-4">
              Learn More About Us
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
          <div className="about-mark animate-fade-up delay-5" aria-hidden="true">
            <img src="/Double A logo.png" alt="" style={{ width: '70%', height: 'auto', aspectRatio: '1 / 1', objectFit: 'contain', display: 'block', borderRadius: 'var(--radius-lg)' }} />
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="expertise section" aria-labelledby="expertise-title">
        <div className="expertise-header">
          <span className="about-tag animate-fade-up">WHAT WE DO</span>
          <h2 id="expertise-title" className="expertise-title animate-fade-up delay-1">Services for every stage of communication</h2>
          <p className="expertise-subtitle animate-fade-up delay-2">
            Our services cover the different stages of organisational communication, from planning and positioning to content production, media engagement and performance evaluation.
          </p>
        </div>
        <div className="expertise-grid">
          {SERVICES.map((service, i) => (
            <article key={service.slug} className="service-card animate-fade-up" style={{ animationDelay: `${(i + 1) * 80}ms` }}>
              <div className="service-icon">
                {getServiceIcon(service.icon)}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.shortDesc}</p>
            </article>
          ))}
        </div>
        <div style={{ maxWidth: 'var(--max-width)', margin: '2.5rem auto 0', textAlign: 'center' }}>
          <Link href="/services" className="btn btn-white">View All Services</Link>
        </div>
      </section>

      {/* Our Approach */}
      <section className="section" aria-labelledby="approach-title" style={{ background: 'var(--bg)' }}>
        <div className="why-header">
          <span className="about-tag animate-fade-up">OUR APPROACH</span>
          <h2 id="approach-title" className="why-title animate-fade-up delay-1">We begin with the organisation, not a package</h2>
          <p className="why-subtitle animate-fade-up delay-2">
            Our process allows us to understand the assignment, establish priorities and develop solutions that are relevant to the client&apos;s objectives.
          </p>
        </div>
        <div className="expertise-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
          {APPROACH.map((item, i) => (
            <article key={item.step} className="pillar-card animate-fade-up" style={{ animationDelay: `${(i + 1) * 90}ms` }}>
              <span className="portfolio-category">Step {item.step}</span>
              <h3 className="pillar-title">{item.title}</h3>
              <p className="pillar-desc">{item.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Why Organisations Choose AAPR */}
      <section className="why-double-a section" aria-labelledby="why-title">
        <div className="why-header">
          <span className="about-tag animate-fade-up">WHY ORGANISATIONS CHOOSE AAPR</span>
          <h2 id="why-title" className="why-title animate-fade-up delay-1">Strategic thinking. Practical execution.</h2>
          <p className="why-subtitle animate-fade-up delay-2">
            Organisations need people who can understand their work, interpret their communication needs and represent their interests professionally.
          </p>
        </div>
        <div className="why-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          {WHY_AAPR.map((pillar, i) => (
            <article key={pillar.title} className="pillar-card animate-fade-up" style={{ animationDelay: `${(i + 1) * 80}ms` }}>
              <div className="pillar-icon">
                {getPillarIcon(pillar.icon)}
              </div>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="testimonials section" aria-labelledby="testimonials-title">
          <div className="container">
            <div className="why-header">
              <span className="about-tag animate-fade-up">CLIENT TESTIMONIALS</span>
              <h2 id="testimonials-title" className="why-title animate-fade-up delay-1">What our clients say</h2>
              <p className="why-subtitle animate-fade-up delay-2">
                The trust our clients place in us is built through thoughtful work, clear communication and dependable delivery.
              </p>
            </div>
            <div className="testimonials-grid">
              {testimonials.map((testimonial, i) => (
                <article key={testimonial.id} className="testimonial-card animate-fade-up" style={{ animationDelay: `${(i + 1) * 80}ms` }}>
                  <span className="testimonial-mark" aria-hidden="true">&ldquo;</span>
                  <blockquote className="testimonial-quote">{testimonial.quote}</blockquote>
                  <footer className="testimonial-footer">
                    {testimonial.avatar_url ? (
                      <img src={testimonial.avatar_url} alt={testimonial.author_name} className="testimonial-avatar" loading="lazy" />
                    ) : (
                      <span className="testimonial-avatar testimonial-avatar-initials" aria-hidden="true">
                        {getInitials(testimonial.author_name)}
                      </span>
                    )}
                    <div>
                      <div className="testimonial-name">{testimonial.author_name}</div>
                      {(testimonial.author_title || testimonial.company) && (
                        <div className="testimonial-role">
                          {[testimonial.author_title, testimonial.company].filter(Boolean).join(' · ')}
                        </div>
                      )}
                    </div>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Industries */}
      <section className="section" aria-labelledby="industries-title" style={{ background: 'var(--paper)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 2.5rem' }}>
            <span className="about-tag animate-fade-up">INDUSTRIES WE SERVE</span>
            <h2 id="industries-title" className="animate-fade-up delay-1">Sectors we work with</h2>
            <p className="lead animate-fade-up delay-2 mt-2" style={{ margin: '1rem auto 0' }}>
              Communication requirements differ depending on the nature of an organisation, its operating environment and the audiences it serves.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', maxWidth: '900px', margin: '0 auto' }}>
            {INDUSTRIES.map((industry) => (
              <span key={industry} style={{ background: 'var(--bg-teal-light)', color: 'var(--brand)', border: '1px solid var(--line-strong)', padding: '0.55rem 1.15rem', borderRadius: '999px', fontWeight: 700, fontSize: '0.9rem' }}>
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="case-study section" aria-labelledby="founder-title">
        <div className="case-study-inner">
          <div>
            <span className="case-tag animate-fade-up">FOUNDER AND LEADERSHIP</span>
            <h2 id="founder-title" className="case-title animate-fade-up delay-1">Ann Wanjiru Kinyua</h2>
            <p className="case-desc animate-fade-up delay-2">
              Founder and Lead Communications Strategist. Ann is a communications professional with a background in journalism, media studies, public relations and strategic communications. She has worked across communications strategy, brand positioning, media relations, content development, digital communication and public engagement.
            </p>
            <p className="case-desc animate-fade-up delay-2">
              She established Double A Public Relations to bring this expertise together and provide organisations with practical, professional communication support.
            </p>
            <Link href="/about" className="btn btn-white animate-fade-up delay-3">
              Meet Our Founder
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
          <div className="animate-fade-up delay-4" style={{ borderRadius: 'var(--radius-lg)', background: 'rgba(255,253,249,0.06)', border: '1px solid rgba(255,253,249,0.14)', padding: '2.25rem', color: 'var(--text-white)' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#f0a3c8' }}>Our Vision</span>
            <p style={{ color: 'rgba(255,253,249,0.78)', fontFamily: 'var(--font-display)', fontSize: '1.2rem', lineHeight: 1.5, margin: '0.85rem 0 1.5rem' }}>
              To become a leading African strategic communications consultancy, recognised for helping organisations communicate effectively, build credible brands and strengthen their influence.
            </p>
            <span style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#f0a3c8' }}>Our Mission</span>
            <p style={{ color: 'rgba(255,253,249,0.78)', fontSize: '1.2rem', lineHeight: 1.5, marginTop: '0.75rem' }}>
              To provide thoughtful, practical and effective communication solutions that help organisations build relationships, strengthen their reputation, reach the right audiences and advance their objectives.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section" aria-labelledby="cta-title">
        <div className="cta-inner">
          <h2 id="cta-title" className="cta-title animate-fade-up">Let&apos;s build something impactful</h2>
          <p className="cta-desc animate-fade-up delay-1">
            Let&apos;s put your work, your ideas and your story in front of the people who need to hear them.
          </p>
          <div className="cta-actions animate-fade-up delay-2">
            <Link href="/contact" className="btn btn-white">Let&apos;s Talk</Link>
            <Link href="/services" className="btn btn-outline-white">Our Services</Link>
          </div>
          <p className="animate-fade-up delay-3" style={{ marginTop: '1.75rem', color: 'var(--on-brand)', fontSize: '0.9375rem' }}>
            <a href={`mailto:${contact.email}`} style={{ textDecoration: 'underline' }}>{contact.email}</a>
            {' · '}
            <a href={contact.phoneHref} style={{ textDecoration: 'underline' }}>{contact.phone}</a>
            {' · '}{contact.location}
          </p>
        </div>
      </section>
    </>
  )
}

function getInitials(name) {
  return String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('') || 'A'
}

function getServiceIcon(name) {
  const icons = {
    megaphone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5.682V19a2 2 0 0 1-2 2H4l-3 3 3-3h-.5a2 2 0 0 1-2-2v-.5c0-.37.02-.73.06-1.08a10.074 10.074 0 0 1 4.72-10.47.5.5 0 0 1 .86.42 8.955 8.955 0 0 0 3.38 9.63.5.5 0 0 0 .86-.42c1.76-2.47 4.07-4.5 6.86-5.59A2 2 0 0 1 22 8.704V19a2 2 0 0 1-2 2h-2.5a2 2 0 0 0-2 2v.5H20"/></svg>,
    building: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="21" width="18" height="1" rx="0.5"/><path d="M7 21V12a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v9"/><path d="M9 15h.01"/><path d="M9 19h.01"/><path d="M13 15h.01"/><path d="M13 19h.01"/><path d="M17 15h.01"/><path d="M17 19h.01"/></svg>,
    shield: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    newspaper: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h2"/><path d="M18 14H4"/><path d="M16 18H4"/><path d="M10 10H4"/><path d="M18 10h-8"/></svg>,
    user: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    alert: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    globe: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    mic: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="7" rx="3"/></svg>,
    video: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="14" height="14" rx="2"/><polygon points="16 10 22 7 22 17 16 14"/></svg>,
    share: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
    pen: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>,
    calendar: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    heart: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  }
  return icons[name] || icons.megaphone
}

function getPillarIcon(name) {
  const icons = {
    target: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="8"/><circle cx="16" cy="16" r="4"/></svg>,
    newspaper: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 26h18a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H10a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2"/><path d="M20 16H12M18 20h-6M14 12H12"/></svg>,
    handshake: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 22h16M8 22l4-8 4 8M16 14v8"/></svg>,
    map: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="16" cy="16" r="12"/><path d="M16 4v8M16 20v8M4 16h8M20 16h8"/><circle cx="16" cy="16" r="4"/></svg>,
    flag: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 4v24M8 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8"/></svg>,
    user: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M24 28v-3a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v3"/><circle cx="16" cy="10" r="5"/></svg>,
  }
  return icons[name] || icons.target
}
