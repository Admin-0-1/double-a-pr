import Link from 'next/link'
import { notFound } from 'next/navigation'
import { requireAdmin } from '@/lib/auth'
import { getInquiryById, updateInquiryStatus } from '@/lib/inquiries'
import { updateInquiryStatusAction } from '@/app/admin/inquiries/actions'
import DeleteInquiryForm from '@/components/DeleteInquiryForm'
import InquiryReplyLink from '@/components/InquiryReplyLink'
import styles from '@/app/dashboard/DashboardPage.module.css'
import pageStyles from '../Inquiries.module.css'

export const dynamic = 'force-dynamic'

export const metadata = { title: 'Contact inquiry — Admin' }

const STATUS_OPTIONS = [
  { value: 'new', label: 'New' },
  { value: 'read', label: 'Read' },
  { value: 'replied', label: 'Replied' },
  { value: 'archived', label: 'Archived' },
]

function formatReceived(iso) {
  if (!iso) return '—'
  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'Africa/Nairobi',
  }).format(new Date(iso))
}

export default async function AdminInquiryPage({ params, searchParams }) {
  const { id } = await params
  await requireAdmin('/admin/inquiries')
  const sp = await searchParams
  const errorMsg = sp.error ? String(sp.error).slice(0, 300) : null
  const okMsg = sp.ok ? String(sp.ok).slice(0, 300) : null

  let inquiry = await getInquiryById(id)
  if (!inquiry) notFound()

  // Automatically mark unread inquiries as read when opened
  if (inquiry.status === 'new') {
    await updateInquiryStatus(id, 'read')
    inquiry = { ...inquiry, status: 'read' }
  }

  return (
    <div className={`${styles.container} ${styles.containerNarrow}`}>
      <header className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Contact inquiry</h1>
          <p className={styles.subtitle}>{inquiry.subject}</p>
        </div>
        <div className={styles.headerActions}>
          <Link href="/admin/inquiries" className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSmall}`}>
            All inquiries
          </Link>
          <InquiryReplyLink
            id={inquiry.id}
            email={inquiry.email}
            subject={inquiry.subject}
            currentStatus={inquiry.status}
            className={`${styles.btn} ${styles.btnPrimary} ${styles.btnSmall}`}
          >
            Reply by email
          </InquiryReplyLink>
        </div>
      </header>

      {errorMsg && <div className={`${styles.alert} ${styles.alertError}`} role="alert">{errorMsg}</div>}
      {okMsg && <div className={`${styles.alert} ${styles.alertSuccess}`} role="status">{okMsg}</div>}

      <section className={styles.section}>
        <div className={pageStyles.metaGrid}>
          <div className={pageStyles.metaItem}>
            <span className={pageStyles.metaLabel}>From</span>
            <span className={pageStyles.metaValue}>{inquiry.name}</span>
            <a href={`mailto:${inquiry.email}`} style={{ fontSize: '0.875rem', color: 'var(--brand)', overflowWrap: 'anywhere' }}>
              {inquiry.email}
            </a>
          </div>
          <div className={pageStyles.metaItem}>
            <span className={pageStyles.metaLabel}>Received</span>
            <span className={pageStyles.metaValue}>{formatReceived(inquiry.created_at)}</span>
          </div>
          <div className={pageStyles.metaItem}>
            <span className={pageStyles.metaLabel}>Status</span>
            <span className={pageStyles.metaValue} style={{ textTransform: 'capitalize' }}>{inquiry.status}</span>
          </div>
        </div>

        <h2 className={styles.sectionTitle} style={{ marginBottom: '0.75rem' }}>Message</h2>
        <p className={pageStyles.messageBox}>{inquiry.message}</p>
      </section>

      <section className={styles.section} aria-labelledby="inquiry-status-title">
        <h2 id="inquiry-status-title" className={styles.sectionTitle}>Update status</h2>
        <p className={styles.sectionDesc}>
          Status updates automatically to <strong>Read</strong> when you open an inquiry and <strong>Replied</strong> when you click Reply. You can override it here if needed.
        </p>
        <form action={updateInquiryStatusAction} className={pageStyles.statusForm}>
          <input type="hidden" name="id" value={inquiry.id} />
          <label className="field" style={{ marginBottom: 0 }}>
            <span>Status</span>
            <select className="select" name="status" defaultValue={inquiry.status}>
              {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </label>
          <button className={`${styles.btn} ${styles.btnPrimary}`} type="submit">
            Save status
          </button>
        </form>
      </section>

      <section className={styles.dangerSection} aria-label="Delete inquiry">
        <h2 className={styles.dangerTitle}>Delete inquiry</h2>
        <p className={styles.dangerDesc}>This permanently removes the message from the backend. This cannot be undone.</p>
        <DeleteInquiryForm id={inquiry.id} className={`${styles.btn} ${styles.btnDanger}`} />
      </section>
    </div>
  )
}
