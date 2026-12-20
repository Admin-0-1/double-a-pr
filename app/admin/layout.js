import { requireAdmin } from '@/lib/auth'
import DashboardShell from '@/components/DashboardShell'

export const dynamic = 'force-dynamic'

export default async function AdminLayout({ children }) {
  const ctx = await requireAdmin('/admin')
  return <DashboardShell profile={ctx.profile} pathname={ctx.pathname}>{children}</DashboardShell>
}
