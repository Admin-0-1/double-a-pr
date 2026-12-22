import { requireAdmin } from '@/lib/auth'
import { getSupabaseAdmin, throwIfSupabaseError } from '@/lib/db'
import { createUserAction, deleteUserAction, setUserPasswordAction } from '@/app/admin/actions'
import { formatDate } from '@/lib/site'
import styles from '@/app/dashboard/DashboardPage.module.css'

export const dynamic = 'force-dynamic'

export const metadata = { title: 'Users — Admin' }

export default async function AdminUsersPage({ searchParams }) {
  const { profile } = await requireAdmin('/admin/users')
  const sp = await searchParams
  const errorMsg = sp.error ? String(sp.error).slice(0, 300) : null
  const okMsg = sp.ok ? String(sp.ok).slice(0, 300) : null

  const { data: users, error } = await getSupabaseAdmin()
    .from('users')
    .select('id, email, full_name, role, created_at')
    .order('created_at', { ascending: true })
  throwIfSupabaseError(error, 'Could not load users')

  return (
    <div className={styles.container}>
      <header className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Users</h1>
          <p className={styles.subtitle}>Add and manage the people who can sign in to the dashboard</p>
        </div>
      </header>

      {errorMsg && <div className={`${styles.alert} ${styles.alertError}`} role="alert">{errorMsg}</div>}
      {okMsg && <div className={`${styles.alert} ${styles.alertSuccess}`} role="status">{okMsg}</div>}

      <section className={styles.section} aria-labelledby="add-user-title">
        <h2 id="add-user-title" className={styles.sectionTitle}>Add a user</h2>
        <p className={styles.sectionDesc}>
          Only admins can create accounts. Share the email and temporary password with the new user.
        </p>
        <form action={createUserAction} noValidate>
          <div className={styles.formGrid}>
            <label className="field">
              <span>Full name</span>
              <input className="input" type="text" name="full_name" required maxLength={120} placeholder="Jane Doe" />
            </label>
            <label className="field">
              <span>Email address</span>
              <input className="input" type="email" name="email" required maxLength={180} placeholder="jane@doubleapr.com" />
            </label>
            <label className="field">
              <span>Temporary password</span>
              <input className="input" type="password" name="password" required minLength={8} autoComplete="new-password" placeholder="At least 8 characters" />
            </label>
            <label className="field">
              <span>Role</span>
              <select className="select" name="role" defaultValue="author">
                <option value="author">Author</option>
                <option value="admin">Admin</option>
              </select>
            </label>
          </div>
          <div className={styles.formActions}>
            <button className={`${styles.btn} ${styles.btnPrimary}`} type="submit">
              Create user
            </button>
          </div>
        </form>
      </section>

      <section className={styles.section} aria-labelledby="team-title">
        <div className={styles.sectionHeader}>
          <h2 id="team-title" className={styles.sectionTitle}>Team ({users.length})</h2>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td className={styles.cellStrong}>
                    {user.full_name || '—'}
                    {user.id === profile.id && (
                      <span className={`${styles.badge} ${styles.badgeRoleAdmin} ${styles.youBadge}`}>You</span>
                    )}
                  </td>
                  <td className={styles.cellMuted}>{user.email}</td>
                  <td>
                    <span className={`${styles.badge} ${user.role === 'admin' ? styles.badgeRoleAdmin : styles.badgeRoleAuthor}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className={styles.cellMuted}>{formatDate(user.created_at)}</td>
                  <td>
                    <div className={styles.rowActions}>
                      <form action={setUserPasswordAction} className={styles.passwordForm}>
                        <input type="hidden" name="id" value={user.id} />
                        <input
                          className={`input ${styles.passwordInput}`}
                          type="password"
                          name="password"
                          required
                          minLength={8}
                          autoComplete="new-password"
                          placeholder="New password"
                          aria-label={`New password for ${user.email}`}
                        />
                        <button className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSmall}`} type="submit">
                          Set password
                        </button>
                      </form>
                      {user.id !== profile.id && (
                        <form action={deleteUserAction}>
                          <input type="hidden" name="id" value={user.id} />
                          <button className={`${styles.btn} ${styles.btnDanger} ${styles.btnSmall}`} type="submit">
                            Delete user
                          </button>
                        </form>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
