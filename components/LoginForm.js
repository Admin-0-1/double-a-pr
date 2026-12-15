'use client'

import { useState } from 'react'
import { useActionState, useFormStatus } from 'react'
import Link from 'next/link'
import { signInAction } from '@/lib/auth-actions'
import styles from './LoginForm.module.css'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button className="btn btnPrimary" type="submit" disabled={pending}>
      {pending ? 'Signing in…' : 'Sign in'}
    </button>
  )
}

export default function LoginForm({ next }) {
  const [state, formAction, pending] = useActionState(signInAction, null)
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <form action={formAction} className={styles.form}>
          <input type="hidden" name="next" value={next || '/dashboard'} />

          {state?.error && (
            <div className="alert alertError" role="alert">{state.error}</div>
          )}

          <h2 className={styles.title}>Sign in</h2>
          <p className={styles.sub}>Access your Shiko PR dashboard.</p>

          <label className="field">
            <span>Email address</span>
            <input className="input" type="email" name="email" required autoComplete="email" />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              className="input"
              type={showPassword ? 'text' : 'password'}
              name="password"
              required
              autoComplete="current-password"
            />
            <button
              type="button"
              className={styles.togglePw}
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? '🙈' : '👁'}
            </button>
          </label>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <label className={styles.remember}>
              <input type="checkbox" name="remember" defaultChecked /> Remember me
            </label>
            <Link href="/auth/reset-password" className={styles.forgot}>Forgot password?</Link>
          </div>

          <SubmitButton />

          <p className={styles.divider}><span>or</span></p>

          <p className={styles.noAccount}>
            Don't have an account?{' '}
            <Link href="/auth/sign-up">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
