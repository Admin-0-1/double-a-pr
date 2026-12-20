import Link from 'next/link'
import { SITE_NAME } from '@/lib/site'

export const metadata = {
  title: 'Our Services',
  description: 'Double A Public Relations offers strategic communications, public relations, corporate communications, media relations, digital communications, social media management, content development, NGO and development communications, event communications, photography, videography and livestreaming, and crisis communication.',
}

export const SERVICES = [
  {
    slug: 'strategic-communications',
    title: 'Strategic Communications',
    shortDesc: 'Practical communication strategies that connect your work to your objectives.',
    longDesc: 'Communication is most effective when it is connected to an organisation\u2019s objectives. We help clients establish what they need to communicate, who they need to reach and how best to achieve their communication goals. We assess communication needs and develop practical strategies that provide direction for an organisation\u2019s internal and external communication activities.',
    capabilities: [
      'Communication strategy development',
      'Communication audits and assessments',
      'Campaign planning and implementation',
      'Messaging frameworks and key messages',
      'Stakeholder communication strategies',
      'Internal communication planning',
      'Communication policies and guidelines',
      'Communication monitoring and evaluation',
    ],
    icon: 'megaphone',
  },
  {
    slug: 'public-relations',
    title: 'Public Relations',
    shortDesc: 'Build credibility and maintain positive public engagement.',
    longDesc: 'An organisation\u2019s reputation is shaped by its actions, its communication and the relationships it maintains with the public. We help clients manage these relationships through deliberate public relations planning and execution. Our work focuses on building credibility, maintaining positive public engagement and ensuring organisations communicate consistently across different situations.',
    capabilities: [
      'Public relations strategy and planning',
      'Press releases and media statements',
      'Media outreach and publicity',
      'Press conference planning and coordination',
      'Publicity campaigns',
      'Media monitoring and reporting',
      'Reputation management',
      'Public engagement initiatives',
    ],
    icon: 'building',
  },
  {
    slug: 'corporate-communications',
    title: 'Corporate Communications',
    shortDesc: 'Clear, relevant and consistent communication for every stakeholder.',
    longDesc: 'Organisations communicate with employees, management, partners, investors, customers and other stakeholders. These audiences need information that is clear, relevant and consistent. We support institutions in developing communication systems and materials that strengthen their corporate identity and maintain effective relationships with their stakeholders.',
    capabilities: [
      'Corporate communication strategies',
      'Corporate messaging and positioning',
      'Executive and leadership communication',
      'Internal communication materials',
      'Organisational announcements',
      'Corporate profiles and presentations',
      'Annual communication planning',
      'Corporate reports and publications',
    ],
    icon: 'shield',
  },
  {
    slug: 'media-relations',
    title: 'Media Relations',
    shortDesc: 'Purposeful media outreach built on relevant stories and strong materials.',
    longDesc: 'The media remains an important channel through which organisations share information, contribute to public conversations and establish credibility. We help clients engage journalists, editors, broadcasters and other media professionals through relevant stories, well-developed media materials and purposeful media outreach. Our approach is based on understanding what makes a story relevant to a particular audience and why it deserves media attention.',
    capabilities: [
      'Media relations strategy',
      'Media pitching and outreach',
      'Interview planning and coordination',
      'Media briefings and press conferences',
      'Opinion articles and expert commentary',
      'Feature story development and placement',
      'Media training and interview preparation',
      'Media monitoring and coverage reports',
    ],
    icon: 'newspaper',
  },
  {
    slug: 'digital-communications',
    title: 'Digital Communications',
    shortDesc: 'Digital communication that serves a clear purpose in your strategy.',
    longDesc: 'Digital platforms have changed how organisations share information and interact with their audiences. A website, email communication or online campaign should serve a clear purpose within the wider communication strategy. We help organisations develop and manage digital communication that is consistent with their identity, objectives and audience needs.',
    capabilities: [
      'Digital communication strategies',
      'Website content development',
      'Email communication and newsletters',
      'Online communication campaigns',
      'Digital brand positioning',
      'Audience engagement',
      'Online reputation monitoring',
      'Digital content planning',
    ],
    icon: 'globe',
  },
  {
    slug: 'social-media-management',
    title: 'Social Media Management',
    shortDesc: 'Planned content, audience engagement and performance monitoring.',
    longDesc: 'Social media requires more than regular posting. Organisations need to understand their audiences, identify relevant conversations and maintain a consistent presence across the platforms they use. We help clients manage their social media platforms through planned content, audience engagement and performance monitoring.',
    capabilities: [
      'Social media strategy development',
      'Platform management',
      'Content calendars and scheduling',
      'Social media copywriting',
      'Community management',
      'Campaign development and execution',
      'Social media analytics and reporting',
      'Brand monitoring and audience engagement',
    ],
    icon: 'share',
  },
  {
    slug: 'content-development',
    title: 'Content Development',
    shortDesc: 'Accurate, well-presented written communication for your audiences.',
    longDesc: 'The quality of an organisation\u2019s communication is closely linked to the quality of its content. Information needs to be accurate, well presented and appropriate for the people it is intended to reach. We develop written communication materials for organisations that need to explain their work, share knowledge, document progress or communicate with specific audiences.',
    capabilities: [
      'Articles and feature stories',
      'Website copy and blog content',
      'Corporate and organisational profiles',
      'Case studies',
      'Project reports and publications',
      'Newsletters',
      'Thought leadership articles',
      'Speeches and presentation content',
      'Press releases and media materials',
      'Editing and proofreading',
    ],
    icon: 'pen',
  },
  {
    slug: 'ngo-development-communications',
    title: 'NGO and Development Communications',
    shortDesc: 'Communicate programmes, document work and present results.',
    longDesc: 'Development organisations work in environments where communication serves several important purposes. It informs communities, documents programme activities, demonstrates accountability to donors and partners, and brings attention to issues that require public engagement. We understand the importance of communicating development work accurately, respectfully and in ways that reflect the experiences of the people involved.',
    capabilities: [
      'Donor and stakeholder communication',
      'Programme communication strategies',
      'Project visibility and documentation',
      'Beneficiary and community storytelling',
      'Advocacy and public awareness campaigns',
      'Annual reports and programme publications',
      'Success stories and case studies',
      'Impact reports',
      'Development documentaries',
      'Campaign content and communication materials',
    ],
    icon: 'heart',
  },
  {
    slug: 'event-communications',
    title: 'Event Communications',
    shortDesc: 'Communication support before, during and after your events.',
    longDesc: 'Events create opportunities for organisations to engage stakeholders, introduce initiatives, exchange ideas and communicate important developments. The communication surrounding an event is therefore just as important as the event itself. We support clients with the planning and execution of communication activities before, during and after their events.',
    capabilities: [
      'Event communication planning',
      'Event publicity and promotion',
      'Media invitations and coordination',
      'Event branding and communication materials',
      'Live event updates',
      'Stakeholder communication',
      'Post-event stories and reports',
      'Event documentation',
    ],
    icon: 'calendar',
  },
  {
    slug: 'media-production',
    title: 'Photography, Videography and Livestreaming',
    shortDesc: 'Professional visual documentation and media production.',
    longDesc: 'Some stories are best communicated through images and video. Visual media also provides organisations with a lasting record of their activities, events, programmes and achievements. Whether documenting a corporate event, capturing a development project or broadcasting a conference to a wider audience, we focus on producing material that serves a clear communication purpose.',
    capabilities: [
      'Corporate and institutional photography',
      'Event photography',
      'Corporate and promotional videography',
      'Conference and event videography',
      'Documentary and feature production',
      'Project and programme documentation',
      'Interviews and executive profiles',
      'Livestreaming of conferences and events',
      'Hybrid event production',
      'Video editing and post-production',
    ],
    icon: 'video',
  },
  {
    slug: 'crisis-communication',
    title: 'Crisis Communication',
    shortDesc: 'Preparation, clear messaging and support when circumstances are sensitive.',
    longDesc: 'An organisation\u2019s ability to respond during a difficult situation can have a lasting effect on its reputation and stakeholder relationships. Crisis communication requires preparation, clear messaging and an understanding of how information should be handled when circumstances are sensitive or rapidly changing. We help organisations prepare for communication challenges and develop appropriate responses when their reputation, operations or stakeholder relationships are at risk.',
    capabilities: [
      'Crisis communication planning',
      'Crisis response strategies',
      'Holding statements and media responses',
      'Stakeholder communication during crises',
      'Executive messaging',
      'Media management',
      'Reputation recovery communication',
      'Crisis communication advisory',
    ],
    icon: 'alert',
  },
]

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="page-title">
        <div className="container">
          <span className="about-tag animate-fade-up">WHAT WE DO</span>
          <h1 id="page-title" className="page-title animate-fade-up delay-1">Our Services</h1>
          <p className="page-desc animate-fade-up delay-2">
            Our services cover the different stages of organisational communication, from planning and positioning to content production, media engagement and performance evaluation.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <div className="expertise-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
            {SERVICES.map((service, i) => (
              <article key={service.slug} className="service-card animate-fade-up" style={{
                animationDelay: `${(i + 1) * 80}ms`,
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                border: '1px solid var(--line)',
              }}>
                <div className="service-icon" style={{ flexShrink: 0 }}>
                  {getServiceIcon(service.icon)}
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc" style={{ flex: 1 }}>{service.shortDesc}</p>
                  <Link href={`/services/${service.slug}`} className="portfolio-link mt-3" style={{ alignSelf: 'flex-start' }}>
                    View Details
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section section" aria-labelledby="cta-title">
        <div className="cta-inner">
          <h2 id="cta-title" className="cta-title animate-fade-up">Need Something Specific?</h2>
          <p className="cta-desc animate-fade-up delay-1">
            Every engagement is custom. Let&apos;s discuss your communication challenge and design the right approach.
          </p>
          <div className="cta-actions animate-fade-up delay-2">
            <Link href="/contact" className="btn btn-white">Start a Conversation</Link>
          </div>
        </div>
      </section>
    </>
  )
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
