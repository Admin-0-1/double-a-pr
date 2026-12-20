import { notFound } from 'next/navigation'
import Link from 'next/link'
import { SERVICES } from '@/app/services/page'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const service = SERVICES.find((item) => item.slug === slug)
  if (!service) return { title: 'Service not found' }
  return {
    title: service.title,
    description: service.shortDesc,
  }
}

export default async function ServicePage({ params }) {
  const { slug } = await params
  const service = SERVICES.find((item) => item.slug === slug)
  if (!service) notFound()

  return (
    <>
      <section className="page-hero" aria-labelledby="page-title">
        <div className="container">
          <span className="about-tag">OUR EXPERTISE</span>
          <h1 id="page-title" className="page-title">{service.title}</h1>
          <p className="page-desc">{service.shortDesc}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <p className="lead">{service.longDesc}</p>
            <h2 className="sectionTitle mt-4">Capabilities</h2>
            <ul style={{ display: 'grid', gap: '0.75rem', margin: '0 0 2rem', paddingLeft: '1.25rem' }}>
              {service.capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn btn-primary">Start a Conversation</Link>
              <Link href="/services" className="btn btn-secondary">All Services</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
