import Link from 'next/link'
import { createAdminClient } from '@/lib/supabase/server'
import { moderateRelease } from '@/app/admin/actions'
import { updateReleaseAction, deleteReleaseAction } from '@/app/dashboard/actions'
import { relativeTime } from '@/lib/site'
import styles from './AdminTable.module.css'

export default function PressReleasesTable({ releases, isAdmin = false, canEdit = () => true }) {
  if (releases.length === 0) {
    return (
      <div className="empty">
        <h3>No press releases yet</h3>
        <p>Publish your first release from the dashboard.</p>
      </div>
    )
  }

  return (
    <div className="tableWrap">
      <table className="table">
        <thead>
          <tr>
            <th>Release</th>
            <th>Author</th>
            <th>Category</th>
            <th>Status</th>
            <th style={{ textAlign: 'right', width: 220 }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {releases.map((r) => {
            const own = canEdit(r.id)
            return (
              <tr key={r.id}>
                <td style={{ minWidth: 260 }}>
                  <strong style={{ fontFamily: 'var(--serif)' }}>{r.title}</strong>
                  {r.is_featured && <span className="badge badgeAdmin" style={{ marginLeft: 8, fontSize: 11 }}>Featured</span>}
                  {r.is_breaking && <span className="badge" style={{ background: 'var(--live)', color: '#fff', marginLeft: 6, fontSize: 11 }}>Breaking</span>}
                </td>
                <td>{r.author_name}</td>
                <td>{r.category}</td>
                <td>
                  <span className={`badge badge${r.status.charAt(0).toUpperCase() + r.status.slice(1)}`}>{r.status}</span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {isAdmin && (
                      <>
                        <form action={moderateRelease} style={{ display: 'contents' }}>
                          <input type="hidden" name="id" value={r.id} />
                          <input type="hidden" name="op" value="publish" />
                          <button className="btn btnSmall btnGhost" type="submit" disabled={r.status === 'published'}>
                            Publish
                          </button>
                        </form>
                        <form action={moderateRelease} style={{ display: 'contents' }}>
                          <input type="hidden" name="id" value={r.id} />
                          <input type="hidden" name="op" value="unpublish" />
                          <button className="btn btnSmall btnGhost" type="submit" disabled={r.status !== 'published'}>
                            Unpublish
                          </button>
                        </form>
                      </>
                    )}
                    {own && (
                      <Link href={`/dashboard/press-releases/${r.id}`} className="btn btnSmall btnGhost">
                        Edit
                      </Link>
                    )}
                    <Link href={`/press-releases/${r.slug}`} className="btn btnSmall btnOutline" target="_blank" rel="noopener noreferrer">
                      View
                    </Link>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
