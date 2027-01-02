import Link from 'next/link'
import { requireAdmin } from '@/lib/auth'
import { listInquiries } from '@/lib/inquiries'
import DeleteInquiryForm from '@/components/DeleteInquiryForm'
import InquiryReplyLink from '@/components/InquiryReplyLink'
import styles from '@/app/dashboard/DashboardPage.module.css'

export const dynamic = 'force-dynamic'

export const metadata = { title: 'Inquiries — Admin' }

const STATUS_META = {
  new: { label: 'New', className: 'badgePending' },
  read: { label: 'Read', className: 'badgePublished' },
  replied: { label: 'Replied', className: 'badgeRoleAuthor' },
  archived: { label: 'Archived', className: 'badgeDraft' },
}

function formatReceived(iso) {
  if (!iso) return '—'
  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Africa/Nairobi',
  }).format(new Date(iso))
}

function excerpt(text, max = 150) {
  const value = String(text || '').replace(/\s+/g, ' ').trim()
  return value.length > max ? `${value.slice(0, max)}…` : value
}

export default async function AdminInquiriesPage({ searchParams }) {
  await requireAdmin('/admin/inquiries')
  const sp = await searchParams
  const errorMsg = sp.error ? String(sp.error).slice(0, 300) : null
  const okMsg = sp.ok ? String(sp.ok).slice(0, 300) : null

  const inquiries = await listInquiries()
  const newCount = inquiries.filter((item) => item.status === 'new').length

  return (
    <div className={styles.container}>
      <header className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Inquiries</h1>
          <p className={styles.subtitle}>Messages sent through the website contact form</p>
        </div>
      </header>

      {errorMsg && <div className={`${styles.alert} ${styles.alertError}`} role="alert">{errorMsg}</div>}
      {okMsg && <div className={`${styles.alert} ${styles.alertSuccess}`} role="status">{okMsg}</div>}

      <section className={styles.section} aria-labelledby="inquiries-list-title">
        <div className={styles.sectionHeader}>
          <h2 id="inquiries-list-title" className={styles.sectionTitle}>
            All inquiries ({inquiries.length})
          </h2>
          <span className={styles.subtitle}>{newCount} new</span>
        </div>

        {inquiries.length === 0 ? (
          <div className={styles.emptyState}>
            <h3>No inquiries yet</h3>
            <p>Messages submitted through the contact form will appear here.</p>
          </div>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>From</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Received</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inquiry) => {
                  const meta = STATUS_META[inquiry.status] || STATUS_META.new
                  return (
                    <tr key={inquiry.id}>
                      <td>
                        <span className={styles.cellStrong} style={{ display: 'block' }}>{inquiry.name}</span>
                        <a
                          href={`mailto:${inquiry.email}`}
                          className={styles.cellMuted}
                          style={{ color: 'var(--muted)', fontSize: '0.8125rem' }}
                        >
                          {inquiry.email}
                        </a>
                      </td>
                      <td style={{ maxWidth: 380 }}>
                        <span className={styles.cellStrong} style={{ display: 'block', marginBottom: 2 }}>
                          {inquiry.subject}
                        </span>
                        <span style={{ display: 'block', color: 'var(--muted)', fontSize: '0.8125rem', lineHeight: 1.5 }}>
                          {excerpt(inquiry.message)}
                        </span>
                      </td>
                      <td>
                        <span className={`${styles.badge} ${styles[meta.className]}`}>{meta.label}</span>
                      </td>
                      <td className={styles.cellMuted} style={{ whiteSpace: 'normal', minWidth: 140 }}>
                        {formatReceived(inquiry.created_at)}
                      </td>
                      <td>
                        <div className={styles.cellActions}>
                          <Link
                            href={`/admin/inquiries/${inquiry.id}`}
                            className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSmall}`}
                          >
                            View
                          </Link>
                          <InquiryReplyLink
                            id={inquiry.id}
                            email={inquiry.email}
                            subject={inquiry.subject}
                            currentStatus={inquiry.status}
                            className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSmall}`}
                          >
                            Reply
                          </InquiryReplyLink>
                          <DeleteInquiryForm
                            id={inquiry.id}
                            className={`${styles.btn} ${styles.btnDanger} ${styles.btnSmall}`}
                          />
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
