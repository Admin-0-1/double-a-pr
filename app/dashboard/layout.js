import { requireUser } from '@/lib/auth'
import DashboardShell from '@/components/DashboardShell'

export const dynamic = 'force-dynamic'

export default async function DashboardLayout({ children }) {
  const ctx = await requireUser('/dashboard')
  return <DashboardShell profile={ctx.profile} pathname={ctx.pathname}>{children}</DashboardShell>
}
