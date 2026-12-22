/** Contact form inquiry queries and email notifications. */

import { getSupabaseAdmin, throwIfSupabaseError } from '@/lib/db'
import { SITE_EMAIL } from '@/lib/site'

export const INQUIRY_STATUSES = ['new', 'read', 'replied', 'archived']

const INQUIRY_FIELDS = 'id, name, email, subject, message, status, created_at'

export async function listInquiries() {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('media_inquiries')
    .select(INQUIRY_FIELDS)
    .order('created_at', { ascending: false })
  throwIfSupabaseError(error, 'Could not load inquiries')
  return data || []
}

export async function getInquiryById(id) {
  const supabase = getSupabaseAdmin()
  const { data, error } = await supabase
    .from('media_inquiries')
    .select(INQUIRY_FIELDS)
    .eq('id', id)
    .maybeSingle()
  throwIfSupabaseError(error, 'Could not load inquiry')
  return data || null
}

export async function updateInquiryStatus(id, status) {
  if (!INQUIRY_STATUSES.includes(status)) throw new Error('Invalid inquiry status.')
  const supabase = getSupabaseAdmin()
  const { error } = await supabase
    .from('media_inquiries')
    .update({ status })
    .eq('id', id)
  throwIfSupabaseError(error, 'Could not update inquiry')
}

export async function deleteInquiryById(id) {
  const supabase = getSupabaseAdmin()
  const { error } = await supabase
    .from('media_inquiries')
    .delete()
    .eq('id', id)
  throwIfSupabaseError(error, 'Could not delete inquiry')
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
  ))
}

/**
 * Email a copy of a contact inquiry to the site inbox using Resend.
 * Optional: skipped when RESEND_API_KEY is not configured. Never throws, so a
 * notification failure cannot lose a message that is already saved in Supabase.
 */
export async function sendInquiryNotification(inquiry) {
  const apiKey = (process.env.RESEND_API_KEY || '').trim()
  if (!apiKey) return { sent: false, skipped: true }

  const to = (process.env.CONTACT_NOTIFICATION_EMAIL || SITE_EMAIL).trim()
  const from = (process.env.CONTACT_FROM_EMAIL || 'Double A PR Website <onboarding@resend.dev>').trim()
  const received = inquiry.created_at
    ? new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Nairobi' }).format(new Date(inquiry.created_at))
    : ''

  const text = [
    'New contact form message from the Double A Public Relations website.',
    '',
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Subject: ${inquiry.subject}`,
    `Received: ${received}`,
    '',
    'Message:',
    inquiry.message,
  ].join('\n')

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1a1a1a;">
      <h2 style="margin: 0 0 16px;">New contact form message</h2>
      <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(inquiry.name)}</p>
      <p style="margin: 0 0 8px;"><strong>Email:</strong> ${escapeHtml(inquiry.email)}</p>
      <p style="margin: 0 0 8px;"><strong>Subject:</strong> ${escapeHtml(inquiry.subject)}</p>
      <p style="margin: 0 0 16px;"><strong>Received:</strong> ${escapeHtml(received)}</p>
      <div style="padding: 16px; border-left: 3px solid #e0521f; background: #faf8f5; white-space: pre-wrap;">${escapeHtml(inquiry.message)}</div>
    </div>
  `.trim()

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: inquiry.email,
        subject: `New contact message: ${inquiry.subject}`,
        text,
        html,
      }),
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) {
      const detail = await response.text().catch(() => '')
      console.error('Inquiry email notification failed:', response.status, detail.slice(0, 300))
      return { sent: false, error: `Resend responded with ${response.status}` }
    }
    return { sent: true }
  } catch (err) {
    console.error('Inquiry email notification failed:', err?.message || err)
    return { sent: false, error: err?.message || 'Email request failed' }
  }
}
