'use client'

import { useState } from 'react'
import { useActionState } from 'react'
import { submitInquiryAction } from '@/lib/inquiry-actions'
import styles from './ContactForm.module.css'

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitInquiryAction, null)

  return (
    <form action={formAction} className={styles.form}>
      {state?.error && (
        <div className="alert alertError" role="alert">{state.error}</div>
      )}
      {state?.success && (
        <div className="alert alertSuccess" role="status">{state.success}</div>
      )}

      <h2 className="sectionTitle" style={{ fontSize: 24 }}>Send us a message</h2>
      <p style={{ color: 'var(--muted)', marginBottom: 22 }}>
        Media inquiries, partnership proposals, and client questions. We respond within one business day.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
        <label className="field">
          <span>Full name</span>
          <input className="input" type="text" name="name" required maxLength="120" />
        </label>
        <label className="field">
          <span>Email address</span>
          <input className="input" type="email" name="email" required maxLength="180" />
        </label>
      </div>

      <label className="field">
        <span>Subject</span>
        <input className="input" type="text" name="subject" required maxLength="160" placeholder="e.g. Media kit request" />
      </label>

      <label className="field">
        <span>Message</span>
        <textarea className="textarea big" name="message" required maxLength="3000" placeholder="Tell us about your PR needs…" />
      </label>

      <button className="btn btnPrimary" type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Send message'}
      </button>

      <p style={{ marginTop: 14, fontSize: 13, color: 'var(--muted)' }}>
        Or email us directly: <a href="mailto:hello@shikopr.com" style={{ color: 'var(--brand-2)', fontWeight: 600 }}>hello@shikopr.com</a>
      </p>
    </form>
  )
}
