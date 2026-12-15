'use client'

import { useActionState, useFormStatus } from 'react'
import { resetPasswordAction } from '@/lib/auth-actions'

function SubmitButton() {
  const { pending } = useFormStatus()
  return <button className="btn btnPrimary" type="submit" disabled={pending}>{pending ? 'Sending…' : 'Send reset link'}</button>
}

export default function ResetPasswordForm() {
  const [state, formAction, pending] = useActionState(resetPasswordAction, null)

  return (
    <form action={formAction}>
      {state?.error && <div className="alert alertError" role="alert">{state.error}</div>}
      {state?.success && <div className="alert alertSuccess" role="status">{state.success}</div>}

      <label className="field">
        <span>Email address</span>
        <input className="input" type="email" name="email" required autoComplete="email" />
      </label>

      <SubmitButton />
    </form>
  )
}
