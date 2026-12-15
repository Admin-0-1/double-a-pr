'use server'

import { createAdminClient } from '@/lib/supabase/server'

export async function submitInquiryAction(prevState, formData) {
  const name = String(formData.get('name') || '').trim()
  const email = String(formData.get('email') || '').trim().toLowerCase()
  const subject = String(formData.get('subject') || '').trim()
  const message = String(formData.get('message') || '').trim()

  if (!name) return { error: 'Please enter your name.' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Enter a valid email address.' }
  if (!subject) return { error: 'Please enter a subject.' }
  if (!message) return { error: 'Please enter a message.' }

  const admin = createAdminClient()
  const { error } = await admin.from('media_inquiries').insert({ name, email, subject, message })
  if (error) return { error: `Could not send message: ${error.message}` }

  return { success: 'Message sent. We will get back to you within one business day.' }
}
