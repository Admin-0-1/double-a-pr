import Link from 'next/link'
import { getClients } from '@/lib/press_releases'
import { createPublicClient } from '@/lib/supabase/server'
import ClientsGrid from '@/components/ClientsGrid'
import styles from '@/app/page.module.css'

export const revalidate = 86400

export async function generateMetadata() {
  return {
    title: 'Clients — Shiko PR',
    description: 'Brands and organisations Shiko PR works with across fintech, agriculture, legal, and logistics in Kenya.',
  }
}

export default async function ClientsPage() {
  const supabase = createPublicClient()
  const clients = await getClients(supabase, { featured: false, limit: 48 })

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true"> / </span>
        <span>Clients</span>
      </nav>

      <section>
        <h1 className="sectionTitle" style={{ fontSize: 32 }}>Our clients</h1>
        <p style={{ fontSize: 16, color: 'var(--muted)', marginBottom: 26, maxWidth: 700 }}>
          Brands we’ve helped earn media coverage, shape their narrative, and grow their public profile.
        </p>
        <ClientsGrid clients={clients} />
      </section>
    </div>
  )
}
