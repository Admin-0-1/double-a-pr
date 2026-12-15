import ResetPasswordForm from '@/components/ResetPasswordForm'

export const metadata = { title: 'Reset password — Shiko PR' }
export const dynamic = 'force-dynamic'

export default function ResetPasswordPage() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', padding: '24px var(--gutter)' }}>
      <div style={{ width: 100, maxWidth: 420, border: '1px solid var(--line)', borderRadius: 10, background: 'var(--paper)', padding: 32 }}>
        <h2 style={{ fontFamily: 'var(--serif)', fontWeight: 700, fontSize: 26, margin: '0 0 8px', color: 'var(--ink)' }}>Reset password</h2>
        <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 22 }}>Enter your email and we’ll send a reset link.</p>
        <ResetPasswordForm />
      </div>
    </div>
  )
}
