import Link from 'next/link'
import { SITE_NAME } from '@/lib/site'

export const metadata = {
  title: 'About Us',
  description: 'Double A Public Relations (AAPR) is a boutique strategic communications and public relations consultancy in Nairobi, Kenya, founded by Ann Wanjiru Kinyua.',
}

const VALUES = [
  {
    title: 'Excellence',
    desc: 'We pay attention to the quality of our work, from the initial communication strategy to the final product. We value accuracy, professionalism and attention to detail.',
    icon: 'target',
  },
  {
    title: 'Integrity',
    desc: 'We approach our work with honesty and accountability. We understand that communication involves trust, and we take our responsibility to clients and their audiences seriously.',
    icon: 'shield',
  },
  {
    title: 'Innovation',
    desc: 'Communication environments continue to change. We remain open to new ideas, emerging technologies and creative approaches that help our clients remain relevant.',
    icon: 'spark',
  },
  {
    title: 'Collaboration',
    desc: 'We believe effective communication begins with understanding. We listen to our clients, involve relevant stakeholders and work collaboratively towards shared objectives.',
    icon: 'handshake',
  },
  {
    title: 'Impact',
    desc: 'We want our work to contribute to something meaningful. We focus on communication that supports organisational goals, informs audiences and encourages constructive engagement.',
    icon: 'flag',
  },
]

const ENGAGEMENT = [
  { step: '1', title: 'Initial Consultation', desc: 'We meet with the client to understand the organisation, its objectives and the communication support required.' },
  { step: '2', title: 'Needs Assessment', desc: 'Where necessary, we review the client\u2019s existing communication materials, platforms, activities and challenges.' },
  { step: '3', title: 'Proposal and Scope of Work', desc: 'We prepare a proposal outlining the recommended services, deliverables, timelines and professional fees.' },
  { step: '4', title: 'Strategy and Planning', desc: 'Once an assignment is approved, we agree on the work plan, communication priorities, responsibilities and implementation schedule.' },
  { step: '5', title: 'Implementation', desc: 'We undertake the agreed activities, maintain communication with the client and provide updates on progress.' },
  { step: '6', title: 'Monitoring and Evaluation', desc: 'We assess the work against agreed deliverables and performance indicators.' },
  { step: '7', title: 'Reporting and Continued Support', desc: 'We provide the relevant reports and recommendations and, where required, establish the next phase of engagement.' },
]

export default function AboutPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="page-title">
        <div className="container">
          <span className="about-tag animate-fade-up">ABOUT US</span>
          <h1 id="page-title" className="page-title animate-fade-up delay-1">About Double A Public Relations</h1>
          <p className="page-desc animate-fade-up delay-2">
            Strategic Communications. Purposeful Storytelling. Lasting Impact.
          </p>
        </div>
      </section>

      {/* About */}
      <section className="section" aria-labelledby="about-title">
        <div className="container">
          <div className="about-inner">
            <div>
              <span className="about-tag animate-fade-up">01. ABOUT US</span>
              <h2 id="about-title" className="animate-fade-up delay-1">A boutique strategic communications consultancy</h2>
              <p className="lead animate-fade-up delay-2 mt-2">
                Double A Public Relations (AAPR) is a boutique strategic communications and public relations consultancy working with organisations that understand the importance of how they communicate, how they are perceived and how they engage with the people who matter to their work.
              </p>
              <p className="animate-fade-up delay-3 mt-4">
                We provide strategic communications, public relations, media relations, digital communications and media production services to organisations across different sectors. Our work covers both the thinking behind communication and the practical work required to bring it to life.
              </p>
              <p className="animate-fade-up delay-4 mt-4">
                Organisations have different communication needs. A development organisation may need to make its work more accessible to communities and donors. A corporate institution may need to strengthen its reputation. A growing business may need to establish a recognisable brand and find its place in a competitive market. These are different challenges, and they require more than a standard communications package.
              </p>
              <p className="animate-fade-up delay-4 mt-4">
                We take time to understand the organisation, its audience and the environment in which it operates before developing communication solutions. We combine professional expertise, sound judgement, creative thinking and an understanding of the media landscape to help clients communicate more effectively.
              </p>
            </div>
            <div className="about-mark animate-fade-up delay-5" aria-hidden="true">
              <svg viewBox="0 0 64 64" fill="none">
                <path d="M6 52 L21 10 L36 52" stroke="#F7F2E8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12.5 37 H29.5" stroke="#F7F2E8" strokeWidth="4.5" strokeLinecap="round"/>
                <path d="M29 52 L44 10 L59 52" stroke="#F7F2E8" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M35.5 37 H52.5" stroke="#F7F2E8" strokeWidth="4.5" strokeLinecap="round"/>
                <circle cx="61" cy="50" r="4.2" fill="#FF7A45"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section" style={{ background: 'var(--paper)' }} aria-labelledby="story-title">
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <span className="about-tag animate-fade-up">02. OUR STORY</span>
            <h2 id="story-title" className="animate-fade-up delay-1">Why we exist</h2>
            <p className="lead animate-fade-up delay-2 mt-2">
              Double A Public Relations was established from a practical understanding of the role communication plays in the growth and credibility of organisations.
            </p>
            <p className="animate-fade-up delay-3 mt-4">
              Across different sectors, businesses, institutions and development organisations undertake important work every day. They implement programmes, introduce new ideas, build partnerships and deliver services. Yet the value of this work is not always reflected in how it is communicated to the outside world.
            </p>
            <p className="animate-fade-up delay-4 mt-4">
              Sometimes the challenge is a lack of visibility. In other instances, organisations struggle to reach the right audiences, maintain consistent messaging, engage the media or communicate their achievements in a way that people can understand and relate to.
            </p>
            <p className="animate-fade-up delay-4 mt-4">
              We saw an opportunity to address this gap. AAPR was built to provide organisations with access to strategic communication expertise and practical media solutions. We bring together experience in public relations, journalism, corporate communications, digital content and development communication to address the communication needs of our clients.
            </p>
            <p className="animate-fade-up delay-4 mt-4">
              Our work is guided by the understanding that good communication requires both professional judgement and thoughtful execution. A well-written message matters, but so does its timing, the audience receiving it, the channel through which it is delivered and the response it generates.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section" aria-labelledby="vision-title">
        <div className="container">
          <div className="why-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
            <article className="pillar-card animate-fade-up">
              <span className="portfolio-category">03. Our Vision</span>
              <h2 id="vision-title" style={{ fontSize: '1.4rem', margin: '0.4rem 0 0.75rem' }}>Our Vision</h2>
              <p className="pillar-desc" style={{ fontSize: '1rem' }}>
                To become a leading African strategic communications consultancy, recognised for helping organisations communicate effectively, build credible brands and strengthen their influence.
              </p>
            </article>
            <article className="pillar-card animate-fade-up delay-1">
              <span className="portfolio-category">04. Our Mission</span>
              <h2 style={{ fontSize: '1.4rem', margin: '0.4rem 0 0.75rem' }}>Our Mission</h2>
              <p className="pillar-desc" style={{ fontSize: '1rem' }}>
                To provide thoughtful, practical and effective communication solutions that help organisations build relationships, strengthen their reputation, reach the right audiences and advance their objectives.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section" style={{ background: 'var(--bg-teal-light)' }} aria-labelledby="values-title">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem' }}>
            <span className="about-tag animate-fade-up">05. OUR CORE VALUES</span>
            <h2 id="values-title" className="animate-fade-up delay-1 mt-2">What We Stand For</h2>
          </div>
          <div className="why-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            {VALUES.map((value, i) => (
              <article key={value.title} className="pillar-card animate-fade-up" style={{ animationDelay: `${(i + 1) * 90}ms` }}>
                <div className="pillar-icon">{getPillarIcon(value.icon)}</div>
                <h3 className="pillar-title">{value.title}</h3>
                <p className="pillar-desc">{value.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section" aria-labelledby="team-title">
        <div className="container">
          <div style={{ maxWidth: '820px', margin: '0 auto' }}>
            <span className="about-tag animate-fade-up">12. FOUNDER AND LEADERSHIP</span>
            <h2 id="team-title" className="animate-fade-up delay-1 mt-2">Ann Wanjiru Kinyua</h2>
            <p className="lead animate-fade-up delay-1 mt-2" style={{ color: 'var(--brand-orange)', fontWeight: 700 }}>
              Founder and Lead Communications Strategist
            </p>
            <p className="animate-fade-up delay-2 mt-4">
              Double A Public Relations is founded by Ann Wanjiru Kinyua, a communications professional with a background in journalism, media studies, public relations and strategic communications.
            </p>
            <p className="animate-fade-up delay-3 mt-4">
              Her professional experience spans nonprofit organizations, corporate institutions and digital media. She has worked across communications strategy, brand positioning, media relations, content development, digital communication and public engagement.
            </p>
            <p className="animate-fade-up delay-4 mt-4">
              Her work has included communicating development programs, documenting the experiences of communities, coordinating media engagement, and developing content that helps organizations explain their work to different audiences.
            </p>
            <p className="animate-fade-up delay-4 mt-4">
              Through her experience in the media and communications sector, Ann has developed an appreciation for the relationship between good storytelling, responsible reporting, organizational reputation and public trust. She established Double A Public Relations to bring these areas of expertise together and provide organizations with practical, professional communication support.
            </p>
            <p className="animate-fade-up delay-4 mt-4">
              As Founder and Lead Communications Strategist, she provides strategic direction to the consultancy and oversees its approach to client engagement and communication assignments.
            </p>
          </div>
        </div>
      </section>

      {/* Engagement Process */}
      <section className="section" style={{ background: 'var(--paper)' }} aria-labelledby="process-title">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem' }}>
            <span className="about-tag animate-fade-up">11. OUR ENGAGEMENT PROCESS</span>
            <h2 id="process-title" className="animate-fade-up delay-1 mt-2">How we work with clients</h2>
            <p className="lead animate-fade-up delay-2 mt-2" style={{ margin: '1rem auto 0' }}>
              Our engagement process is designed to establish clear expectations and ensure that every assignment has an agreed direction.
            </p>
          </div>
          <div className="why-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {ENGAGEMENT.map((item, i) => (
              <article key={item.step} className="pillar-card animate-fade-up" style={{ animationDelay: `${(i + 1) * 70}ms` }}>
                <span className="portfolio-category">Step {item.step}</span>
                <h3 className="pillar-title" style={{ marginTop: '0.4rem' }}>{item.title}</h3>
                <p className="pillar-desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="section" aria-labelledby="commitment-title">
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <span className="about-tag animate-fade-up">13. OUR COMMITMENT</span>
            <h2 id="commitment-title" className="animate-fade-up delay-1">Our commitment to you</h2>
            <p className="animate-fade-up delay-2 mt-4">
              We understand that every organisation has objectives to meet, relationships to maintain and responsibilities to the people it serves. Our commitment is to approach each assignment with the attention, professionalism and understanding it deserves.
            </p>
            <p className="animate-fade-up delay-3 mt-4">
              We value clear communication with our clients, respect for their organisational identity and careful handling of the information and stories entrusted to us. We also believe in being accountable for the work we undertake. This means agreeing on deliverables, maintaining professional standards and evaluating our work against the objectives established at the beginning of an assignment.
            </p>
            <p className="animate-fade-up delay-4 mt-4">
              We want every engagement with AAPR to be grounded in trust, professionalism, and a shared understanding of what needs to be achieved.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-section section" aria-labelledby="cta-title">
        <div className="cta-inner">
          <h2 id="cta-title" className="cta-title animate-fade-up">Let&apos;s Build Something Impactful</h2>
          <p className="cta-desc animate-fade-up delay-1">
            Good organisations deserve to be communicated about as well as they are doing their work.
          </p>
          <div className="cta-actions animate-fade-up delay-2">
            <Link href="/contact" className="btn btn-white">Start a Conversation</Link>
            <Link href="/services" className="btn btn-outline-white">Explore Our Services</Link>
          </div>
        </div>
      </section>
    </>
  )
}

function getPillarIcon(name) {
  const icons = {
    flag: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 4v24M8 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8"/></svg>,
    target: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="8"/><circle cx="16" cy="16" r="4"/></svg>,
    shield: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 28s12-6 12-15V5l-12-4.5-12 4.5v7c0 9 12 15 12 15z"/></svg>,
    handshake: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 22h16M8 22l4-8 4 8M16 14v8"/></svg>,
    spark: <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4l3.5 8.5L28 16l-8.5 3.5L16 28l-3.5-8.5L4 16l8.5-3.5z"/></svg>,
  }
  return icons[name] || icons.flag
}
