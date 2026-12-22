'use server'

import { createMediaInquiry } from '@/lib/blogs'
import { sendInquiryNotification } from '@/lib/inquiries'

export async function submitInquiryAction(prevState, formData) {
  const name = String(formData.get('name') || '').trim()
  const email = String(formData.get('email') || '').trim().toLowerCase()
  const subject = String(formData.get('subject') || '').trim()
  const message = String(formData.get('message') || '').trim()

  if (!name) return { error: 'Please enter your name.' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Enter a valid email address.' }
  if (!subject) return { error: 'Please enter a subject.' }
  if (!message) return { error: 'Please enter a message.' }

  let saved
  try {
    saved = (await createMediaInquiry({ name, email, subject, message })).data
  } catch (err) {
    return { error: `Could not send message: ${err.message}` }
  }

  await sendInquiryNotification(saved)

  return { success: 'Message sent. We will get back to you within one business day.' }
}
