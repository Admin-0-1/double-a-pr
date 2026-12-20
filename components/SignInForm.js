'use client'

import { useState } from 'react'
import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import Link from 'next/link'
import { Eye, EyeOff, ArrowRight } from 'lucide-react'
import { signInAction } from '@/lib/auth-actions'
import styles from './AuthForm.module.css'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button className={`${styles.btn} ${styles.btnPrimary}`} type="submit" disabled={pending}>
      {pending ? 'Signing in…' : 'Sign in'}
      <ArrowRight className="submitIcon" />
    </button>
  )
}

export default function SignInForm({ next }) {
  const [state, formAction, pending] = useActionState(signInAction, null)
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.logo}>
            <svg width="42" height="42" viewBox="0 0 64 64" fill="none" aria-hidden="true">
              <rect width="64" height="64" rx="15" fill="#0E3B2E"/>
              <path d="M11 47 L21.5 17 L32 47" stroke="#F7F2E8" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M15.8 36.5 H27.2" stroke="#F7F2E8" strokeWidth="4.2" strokeLinecap="round"/>
              <path d="M28 47 L38.5 17 L49 47" stroke="#F7F2E8" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M32.8 36.5 H44.2" stroke="#F7F2E8" strokeWidth="4.2" strokeLinecap="round"/>
              <circle cx="53" cy="46" r="3.6" fill="#E0521F"/>
            </svg>
            <span>Double A PR</span>
          </div>
          <h1 className={styles.title}>Welcome back</h1>
          <p className={styles.subtitle}>Sign in to your Double A PR dashboard</p>
        </div>

        <form action={formAction} className={styles.form} noValidate>
          <input type="hidden" name="next" value={next || '/dashboard'} />

          {state?.error && (
            <div className={`${styles.alert} ${styles.alertError}`} role="alert">
              {state.error}
            </div>
          )}

          <div className={styles.fieldGroup}>
            <label htmlFor="email" className={styles.label}>
              <span>Email address</span>
            </label>
            <input
              className={styles.input}
              type="email"
              id="email"
              name="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              disabled={pending}
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="password" className={styles.label}>
              <span>Password</span>
            </label>
            <div className={styles.passwordWrapper}>
              <input
                className={styles.input}
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                required
                autoComplete="current-password"
                placeholder="••••••••"
                disabled={pending}
              />
              <button
                type="button"
                className={styles.togglePassword}
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
              >
                {showPassword ? <EyeOff size={18} strokeWidth={1.5} /> : <Eye size={18} strokeWidth={1.5} />}
              </button>
            </div>
          </div>

          <div className={styles.formRow}>
            <label className={styles.checkboxLabel}>
              <input type="checkbox" name="remember" defaultChecked />
              <span>Remember me</span>
            </label>
          </div>

          <SubmitButton />

          <p className={styles.signupPrompt}>
            Need an account? Ask an administrator to create one for you.
          </p>
        </form>
      </div>

      <p className={styles.brandNote}>
        Double A Public Relations — Strategic communications for African impact.
      </p>
    </div>
  )
}
