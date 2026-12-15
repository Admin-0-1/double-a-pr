import { requireAdmin } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export default function AdminShell({ children }) {
  return <>{children}</>
}

// Re-export so pages can import requireAdmin from here if desired.
export { requireAdmin }
